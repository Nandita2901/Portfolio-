/* dc-lite: a tiny renderer for this portfolio's page template.
   Holes like {{name}} in text and attributes are filled from the
   component's renderVals(). <sc-if value="{{x}}"> shows its contents
   when x is true; <sc-for list="{{xs}}" as="x"> repeats them.
   data-html="{{x}}" sets an element's inner HTML. */
(function () {
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g, ONE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  function get(scopes, path) {
    var parts = path.split('.');
    for (var i = 0; i < scopes.length; i++) {
      var s = scopes[i];
      if (s && Object.prototype.hasOwnProperty.call(s, parts[0])) {
        var v = s;
        for (var j = 0; j < parts.length; j++) { if (v == null) return undefined; v = v[parts[j]]; }
        return v;
      }
    }
    return undefined;
  }
  function interp(str, scopes) {
    return str.replace(HOLE, function (_, p) { var v = get(scopes, p); return v == null || v === false ? '' : String(v); });
  }
  function raw(str, scopes) { var m = ONE.exec(str); return m ? get(scopes, m[1]) : interp(str, scopes); }
  var EVT = { onClick: 'click', onChange: 'input', onInput: 'input', onSubmit: 'submit', onKeyDown: 'keydown', onFocus: 'focus', onBlur: 'blur' };

  // compile a node list into update functions
  function compile(root) {
    var ups = [];
    function walk(node) {
      if (node.nodeType === 3) {
        if (node.nodeValue.indexOf('{{') > -1) {
          var t = node.nodeValue, last;
          ups.push(function (sc) { var v = interp(t, sc); if (v !== last) { node.nodeValue = v; last = v; } });
        }
        return;
      }
      if (node.nodeType !== 1) return;
      var tag = node.tagName.toLowerCase();
      if (tag === 'sc-if' || tag === 'sc-for') { ups.push(block(node, tag)); return; }
      Array.prototype.slice.call(node.attributes).forEach(function (a) {
        var name = a.name, val = a.value;
        if (name.indexOf('hint-') === 0) { node.removeAttribute(name); return; }
        if (val.indexOf('{{') < 0) return;
        node.removeAttribute(name);
        var evName = EVT[name] || EVT[Object.keys(EVT).filter(function (k) { return k.toLowerCase() === name; })[0]];
        if (evName) {
          node.__h = node.__h || {};
          if (!node.__h[evName]) node.addEventListener(evName, function (e) { var f = node.__h[evName]; if (typeof f === 'function') f(e); });
          ups.push(function (sc) { node.__h[evName] = raw(val, sc); });
        } else if (name === 'ref') {
          var cur;
          ups.push(function (sc) { var f = raw(val, sc); if (f !== cur) { cur = f; if (typeof f === 'function') f(node); } });
          ups.unmount = ups.unmount || [];
          ups.unmount.push(function () { if (typeof cur === 'function') cur(null); });
        } else if (name === 'data-html') {
          var lastH;
          ups.push(function (sc) { var v = raw(val, sc); v = v == null ? '' : String(v); if (v !== lastH) { node.innerHTML = v; lastH = v; } });
        } else if (name === 'value') {
          ups.push(function (sc) { var v = interp(val, sc); if (node.value !== v) node.value = v; });
        } else {
          var lastA;
          ups.push(function (sc) { var v = interp(val, sc); if (v !== lastA) { node.setAttribute(name, v); lastA = v; } });
        }
      });
      Array.prototype.slice.call(node.childNodes).forEach(walk);
    }
    if (root.nodeType === 11) Array.prototype.slice.call(root.childNodes).forEach(walk); else walk(root);
    return ups;
  }
  function runUnmount(ups) { (ups.unmount || []).forEach(function (f) { f(); }); ups.forEach(function (u) { if (u.unmount) u.unmount(); }); }

  function block(node, tag) {
    var anchor = document.createComment(tag), frag = document.createDocumentFragment();
    while (node.firstChild) frag.appendChild(node.firstChild);
    var expr = node.getAttribute(tag === 'sc-if' ? 'value' : 'list'), as = node.getAttribute('as') || 'item';
    node.parentNode.replaceChild(anchor, node);
    var kids = [], key = null; // kids: [{nodes, ups}]
    function clear() { kids.forEach(function (k) { runUnmount(k.ups); k.nodes.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); }); kids = []; }
    function add(scopes) {
      var c = frag.cloneNode(true), ups = compile(c), nodes = Array.prototype.slice.call(c.childNodes);
      var ref = kids.length ? kids[kids.length - 1].nodes[kids[kids.length - 1].nodes.length - 1] : anchor;
      anchor.parentNode.insertBefore(c, ref.nextSibling);
      var k = { nodes: nodes, ups: ups }; kids.push(k);
      ups.forEach(function (u) { u(scopes); });
      return k;
    }
    var up = function (sc) {
      if (tag === 'sc-if') {
        var on = !!raw(expr, sc);
        if (on && !kids.length) add(sc);
        else if (!on && kids.length) clear();
        else if (on) kids[0].ups.forEach(function (u) { u(sc); });
        return;
      }
      var list = raw(expr, sc) || [];
      var k = JSON.stringify(list, function (kk, v) { return typeof v === 'function' ? undefined : v; }) + '#' + list.length;
      if (k !== key) {
        key = k; clear();
        list.forEach(function (item, i) { var o = {}; o[as] = item; o[as + 'Index'] = i; add([o].concat(sc)); });
      } else {
        list.forEach(function (item, i) { var o = {}; o[as] = item; o[as + 'Index'] = i; kids[i].ups.forEach(function (u) { u([o].concat(sc)); }); });
      }
    };
    up.unmount = clear;
    return up;
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch, cb) {
    var s = this.state || (this.state = {});
    for (var k in patch) s[k] = patch[k];
    if (cb) (this.__cbs || (this.__cbs = [])).push(cb);
    var me = this;
    if (!me.__queued) { me.__queued = true; Promise.resolve().then(function () { me.__queued = false; me.__render(); }); }
  };
  DCLogic.prototype.__render = function () {
    if (!this.__ups) return;
    var vals = this.renderVals(), sc = [vals];
    this.__ups.forEach(function (u) { u(sc); });
    var cbs = this.__cbs || []; this.__cbs = [];
    cbs.forEach(function (f) { f(); });
    if (this.__mounted && this.componentDidUpdate) this.componentDidUpdate();
  };
  window.DCLogic = DCLogic;
  window.dcMount = function (Component, tpl, host, props) {
    var frag = tpl.content.cloneNode(true);
    var c = new Component(props || {});
    c.state = c.state || {};
    c.__ups = compile(frag);
    host.appendChild(frag);
    c.__render();
    c.__mounted = true;
    if (c.componentDidMount) c.componentDidMount();
    return c;
  };
})();
