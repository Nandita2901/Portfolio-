/* Case study page layout "planner" (Lesson Planner) + its live prototype.
   Words live in content.js (the Lesson Planner project's page). The assistant's rules live in proto/planner-prompt.js. */
(function () {
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  // ---------- page ----------
  window.renderCasePage = function (x, i) {
    var P = x.page; if (!P || P.layout !== 'planner') return '';
    var I = P.impact || {}, B = I.big || {}, Pr = P.problem || {}, S = P.solution || {}, F = P.product || {}, R = P.research, Fe = P.featured;
    var h = '';
    // 1. title + impact
    h += '<section class="lp-impact"><div class="lp-in"><div class="lp-hero"><div>' +
      '<span class="lp-kick">' + pad(i + 1) + ' <i>|</i> ' + esc(x.industry || '') + '</span>' +
      '<h1 class="lp-title">' + esc(x.title) + '</h1>' +
      '<a class="lp-jump" href="#lp-try" data-lpjump="1">Try the live prototype ↓</a></div>' +
      '<a class="lp-mini" href="#lp-try" data-lpjump="1" aria-label="Jump to the live prototype"><span class="lp-mini-bar"><i aria-hidden="true">☰</i>Plan a lesson ⌄<i aria-hidden="true">↗</i></span>' +
      '<span class="lp-mini-body"><b>Ready to plan your lesson?</b><span>The lesson-planner skill helps first-time volunteers plan their own lesson, one question at a time.</span></span></a></div>' +
      '<div class="lp-imp"><p class="lp-eyebrow">Impact</p><div class="lp-icards">' +
      (I.cards || []).map(function (c, k) { return '<div class="lp-icard' + (k === 0 ? ' lp-icard-a' : '') + '"><p class="lp-ic-h"><b>' + esc(c.big) + '</b> ' + esc(c.t) + '</p><p class="lp-ic-d">' + esc(c.d) + '</p></div>'; }).join('') + '</div>' +
      (I.note ? '<p class="lp-note">' + esc(I.note) + '</p>' : '') + '</div>' +
      '</div></section>';
    // 2. problem
    h += '<section class="lp-sec lp-problem"><div class="lp-in' + (Pr.photo ? ' lp-has-photo' : '') + '"><div class="lp-ptext"><p class="lp-eyebrow">The problem</p>' +
      '<h2 class="lp-big">' + esc(Pr.statement) + '</h2>' +
      '<ul class="lp-pts">' + (Pr.points || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      (Pr.hmw ? '<p class="lp-hmw">' + esc(Pr.hmw) + '</p>' : '') + '</div>' +
      (Pr.photo ? '<figure class="lp-photo"><img src="' + esc(Pr.photo.src) + '" alt="' + esc(Pr.photo.alt || '') + '" loading="lazy"><figcaption>' + esc(Pr.photo.credit || '') + '</figcaption></figure>' : '') + '</div></section>';
    // 3. process + research
    h += '<section class="lp-sec lp-process"><div class="lp-in"><p class="lp-eyebrow">Process</p><h2 class="lp-h2">From a blank page to a tested skill</h2><div class="lp-proc"><ol class="lp-steps">' +
      (P.process || []).map(function (s, k) { return '<li><span class="lp-dot">' + (k + 1) + '</span><b>' + esc(s.t) + '</b><p>' + esc(s.d) + '</p></li>'; }).join('') + '</ol>' +
      (R ? '<div class="lp-research"><h3 class="lp-h3">' + esc(R.title) + '</h3><div class="lp-finds">' +
        (R.findings || []).map(function (f) { return '<div class="lp-find"><p class="lp-q">' + esc(f.q) + '</p><p>' + esc(f.d) + '</p></div>'; }).join('') + '</div></div>' : '') +
      '</div></div></section>';
    // 4. the big decision
    if (Fe) h += '<section class="lp-sec lp-feat"><div class="lp-in"><p class="lp-eyebrow">' + esc(Fe.eyebrow) + '</p><h2 class="lp-big">' + esc(Fe.title) + '</h2>' +
      '<div class="lp-cmp" role="table" aria-label="App versus skill"><div class="lp-cr lp-ch" role="row"><span role="columnheader"><span class="sr-only">Compared on</span></span><span role="columnheader">An app</span><span role="columnheader">A Claude skill</span></div>' +
      (Fe.compare || []).map(function (c) { return '<div class="lp-cr" role="row"><span role="rowheader">' + esc(c.k) + '</span><span role="cell">' + esc(c.app) + '</span><span role="cell" class="lp-win">' + esc(c.plugin) + '</span></div>'; }).join('') + '</div>' +
      (Fe.why ? '<p class="lp-why">' + esc(Fe.why) + '</p>' : '') + '</div></section>';
    // 5. the rules
    h += '<section class="lp-sec lp-decisions"><div class="lp-in"><p class="lp-eyebrow">Design decisions</p><h2 class="lp-h2">Six rules that shaped the conversation</h2><div class="lp-rules">' +
      (P.decisions || []).map(function (s, k) { return '<div class="lp-rule"><span class="lp-n">' + pad(k + 1) + '</span><div><b>' + esc(s.t) + '</b>' + (s.d ? '<p class="lp-rd">' + esc(s.d) + '</p>' : '') + '</div></div>'; }).join('') + '</div></div></section>';
    // 6. solution
    h += '<section class="lp-sec lp-solution"><div class="lp-in lp-sol">' +
      '<div class="lp-sheet" role="group" aria-label="Example of a finished plan"><p class="lp-sheet-t">Lesson plan · Fractions · Grade 6</p>' +
      (S.plan || []).map(function (r) { return '<div class="lp-row"><b>' + esc(r.h) + '</b><span>' + esc(r.d) + '</span></div>'; }).join('') + '</div>' +
      '<div><p class="lp-eyebrow">The solution</p><h2 class="lp-h2">A short chat that ends in a plan</h2>' +
      '<div class="lp-flow">' + (S.flow || []).map(function (f, k, a) { return '<span class="lp-fl"><span class="lp-chip' + (k === a.length - 1 ? ' lp-chip-end' : '') + '">' + esc(f) + '</span>' + (k < a.length - 1 ? '<i aria-hidden="true">→</i>' : '') + '</span>'; }).join('') + '</div></div></div></section>';
    // 7. feedback
    var Fb = P.feedback;
    if (Fb) h += '<section class="lp-sec lp-fb"><div class="lp-in"><p class="lp-eyebrow">Feedback</p><h2 class="lp-h2">' + esc(Fb.title) + '</h2><div class="lp-fbs">' +
      (Fb.items || []).map(function (f) { return '<div class="lp-fbi"><div class="lp-said"><span>' + esc(f.label || 'They said') + '</span><p>' + esc(f.said) + '</p></div><i aria-hidden="true">↓</i><div class="lp-chg"><span>So I changed</span><p>' + esc(f.changed) + '</p></div></div>'; }).join('') + '</div></div></section>';
    // 8. final product + live prototype
    h += '<section class="lp-sec lp-product" id="lp-try"><div class="lp-in lp-split"><div class="lp-pcol"><div class="lpp-mode" role="group" aria-label="Prototype mode"><button type="button" data-m="replay" aria-pressed="true">Sample chat</button><button type="button" data-m="live" aria-pressed="false">Try it live</button></div><div class="lp-phone"><div class="lp-proto" role="region" aria-label="Live lesson planner prototype"></div></div></div><div class="lp-ptxt"><p class="lp-eyebrow">Final product</p>' +
      '<h2 class="lp-big">' + esc(F.headline) + '</h2>' +
      '<div class="lp-feats">' + (F.features || []).map(function (s) { return '<div class="lp-feat-i"><b>' + esc(s.n).replace(/ /g, '<br>') + '</b><span>' + esc(s.l) + '</span></div>'; }).join('') + '</div>' +
      (F.hint ? '<p class="lp-hint">' + esc(F.hint) + '</p>' : '') + '</div></div></section>';
    if (x.nda) h += '<p class="lp-nda">' + esc(x.nda) + '</p>';
    return h;
  };

  // ---------- tiny, safe Markdown (escape first, then format) ----------
  function inline(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>'); }
  function md(src) {
    var lines = String(src || '').replace(/\r/g, '').split('\n'), out = [], i = 0;
    while (i < lines.length) {
      var l = lines[i];
      if (/^\s*\|.*\|\s*$/.test(l)) {
        var rows = []; while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) { rows.push(lines[i]); i++; }
        rows = rows.filter(function (r) { return !/^\s*\|[\s:|-]+\|\s*$/.test(r); });
        out.push('<div class="lp-tw"><table>' + rows.map(function (r, k) { var c = r.trim().replace(/^\||\|$/g, '').split('|'); return '<tr>' + c.map(function (x) { return k ? '<td>' + inline(x.trim()) + '</td>' : '<th>' + inline(x.trim()) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table></div>');
        continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        var ord = /^\s*\d+\./.test(l), items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) { items.push('<li>' + inline(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, '')) + '</li>'); i++; }
        out.push((ord ? '<ol>' : '<ul>') + items.join('') + (ord ? '</ol>' : '</ul>')); continue;
      }
      if (/^#{1,4}\s/.test(l)) { out.push('<p><b>' + inline(l.replace(/^#+\s*/, '')) + '</b></p>'); i++; continue; }
      if (!l.trim()) { i++; continue; }
      var para = [l]; i++; while (i < lines.length && lines[i].trim() && !/^\s*(\||[-*]\s|\d+\.\s|#)/.test(lines[i])) { para.push(lines[i]); i++; }
      out.push('<p>' + para.map(inline).join('<br>') + '</p>');
    }
    return out.join('');
  }

  // ---------- a sample chat for the replay (used when the live AI can't run) ----------
  var REPLAY = [
    ['u', "Help me plan a lesson"], ['a', "Which subject are you teaching?"], ['u', "Maths"],
    ['a', "What topic?"], ['u', "Fractions"],
    ['a', "Which grade are the children in?"], ['u', "Grade 6"],
    ['a', "Now about the class: is there anything I need to know about them, including where they get stuck? (About the group as a whole, no names.)"], ['u', "Some of them still mix up the top and bottom numbers"],
    ['a', "How many volunteers will teach, and how many children will be there?"], ['u', "2 volunteers, 20 kids"],
    ['a', "How many periods do you have?"], ['u', "One"],
    ['a', "By the end, what should they be able to do?"], ['u', "Show a fraction like 1/4 on a strip and say what the top and bottom mean"],
    ['a', "Here's the Objective: **Children can show a fraction on a paper strip and say what the top and bottom numbers mean.** Is that right?"], ['u', "Yes"],
    ['a', "How would you like to teach it?"], ['u', "Maybe folding paper?"],
    ['a', "Folding paper works. One sheet of waste paper per child, folded into equal strips. Last thing, the level: easy, medium or hard?"], ['u', "Easy"],
    ['a', "**DRAFT** (I assumed a 45-minute period)\n\n**Objective:** Children can show a fraction on a paper strip and say what the top and bottom numbers mean.\n\n**Main Activity:** Folding waste paper into equal strips, used in I Do.\n\n**I Do:** Fold a strip into 4 equal parts and shade 1. Say: \"Look, 4 equal parts. 1 is shaded. So we say one-fourth.\"\n\n**We Do:** Fold into 2, then 8, together. Every child holds up their strip.\n\n**You Do:** In pairs, show 3/4 and 2/8 and tell your partner what the numbers mean.\n\n**Activity and how to measure it**\n\n| Stage and minutes | What happens | How to measure it |\n|---|---|---|\n| **I Do** · 6 min | Fold and shade 1/4 | Children say \"one-fourth\" back |\n| **We Do** · 8 min | 1/2 and 1/8 together | Every strip held up correctly |\n| **You Do** · 12 min | Pairs show 3/4, 2/8 | 8 of 10 pairs right |\n| **Assessment** · 7 min | 4 new fractions | 3 of 4 right |\n\nWhat would you change? Check each section."]
  ];
  var GREET = "Hi! I'll help you plan your lesson, one question at a time. Which subject are you teaching?";

  function mount(box) {
    if (box.dataset.on) return; box.dataset.on = '1';
    var ICM = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h9"/></svg>';
    var ICN = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 3.5l2 2L9 13l-3 1 1-3z"/><path d="M4 6v10h10"/></svg>';
    var ICS = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h12M4 14h12"/><circle cx="8" cy="6" r="2" fill="#fff"/><circle cx="12" cy="14" r="2" fill="#fff"/></svg>';
    var ICU = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 16V4M5 9l5-5 5 5"/></svg>';
    var ICV = '<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8l4 4 4-4"/></svg>';
    box.innerHTML = '<div class="lpp-top"><span class="lpp-ic" aria-hidden="true">' + ICM + '</span><div class="lpp-tt"><b class="lpp-ttl">Plan a lesson ' + ICV + '</b><small class="lpp-st">lesson-planner skill</small></div><button type="button" class="lpp-reset" title="New chat" aria-label="New chat">' + ICN + '</button></div>' +
      '<div class="lpp-log" role="log" aria-live="polite"></div>' +
      '<div class="lpp-chips"></div>' +
      '<form class="lpp-form"><div class="lpp-box"><textarea class="lpp-in" rows="1" placeholder="Reply…" aria-label="Your message"></textarea>' +
      '<div class="lpp-tools"><span class="lpp-plus" aria-hidden="true">+</span><span class="lpp-plus lpp-tl" aria-hidden="true">' + ICS + '</span><span class="lpp-plug" title="Skill in use">lesson-planner</span><span class="lpp-sp"></span><button type="submit" class="lpp-send" aria-label="Send">' + ICU + '</button></div></div></form>';
    var log = box.querySelector('.lpp-log'), form = box.querySelector('.lpp-form'), inp = box.querySelector('.lpp-in'), chips = box.querySelector('.lpp-chips'), st = box.querySelector('.lpp-st');
    var msgs = [], busy = false, sample = null, mode = 'wait', ctl = null, replayT = 0;
    function isPlan(t) { return /\|.*\|/.test(t) && /Objective/i.test(t); }
    function copyBtn(d, text) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'lpp-copy'; b.textContent = 'Copy plan';
      b.onclick = function () { var ok = function () { b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = 'Copy plan'; }, 1800); };
        var fb = function () { try { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } catch (e) {} ok(); };
        try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(ok, fb); return; } } catch (e) {} fb(); };
      d.appendChild(b);
    }
    var ICC = '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="2"/><path d="M13 7V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h2"/></svg>';
    var ICT = '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M7 9l3-6a2 2 0 0 1 2 2v3h4l-1.5 8H7zM7 9H4v8h3"/></svg>';
    var ICR = '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10a6 6 0 1 1-2-4.5M16 3v4h-4"/></svg>';
    function acts(d, text) {
      var r = document.createElement('div'); r.className = 'lpp-acts';
      r.innerHTML = '<button type="button" class="lpp-act" aria-label="Copy">' + ICC + '</button><span class="lpp-act" aria-hidden="true">' + ICT + '</span><span class="lpp-act lpp-dn" aria-hidden="true">' + ICT + '</span><span class="lpp-act" aria-hidden="true">' + ICR + '</span>';
      r.firstChild.onclick = function () { try { navigator.clipboard.writeText(text); } catch (e) {} r.firstChild.classList.add('lpp-ok'); setTimeout(function () { r.firstChild.classList.remove('lpp-ok'); }, 1500); };
      d.appendChild(r);
    }
    function fill(d, text, done) { d.innerHTML = md(text); if (done && isPlan(text)) copyBtn(d, text); if (done && text) acts(d, text); }
    function bubble(who, text, done) { var d = document.createElement('div'); d.className = 'lpp-m lpp-' + who; if (who === 'a') fill(d, text, done); else d.textContent = text; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
    function setChips(list) { chips.innerHTML = ''; (list || []).forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.className = 'lpp-chip'; b.textContent = c; b.onclick = function () { send(c); }; chips.appendChild(b); }); }
    function empty() { log.innerHTML = '<div class="lpp-empty"><p class="lpp-hello">Ready to plan your lesson?</p><p class="lpp-sub2">The <b>lesson-planner</b> skill helps first-time volunteers plan their own lesson, one question at a time.</p></div>'; }
    function start() {
      clearTimeout(replayT); if (ctl) try { ctl.abort(); } catch (e) {}
      msgs = []; busy = false; empty();
      st.textContent = mode === 'replay' ? 'lesson-planner skill · sample chat' : 'lesson-planner skill';
      if (mode === 'replay') { form.style.display = 'none'; setChips(['Watch a sample chat ▸']); chips.firstChild.onclick = replay; }
      else { form.style.display = ''; setChips(['Help me plan a lesson', 'I\u2019m teaching life skills']); }
    }
    function history() {
      var first = window.PLANNER_PROMPT + '\n\n---\nYou are now talking with a volunteer. Their first message:\n\n' + msgs[0].content;
      return [{ role: 'user', content: first }].concat(msgs.slice(1));
    }
    function send(text) {
      text = String(text || '').trim(); if (!text || busy || mode === 'replay') return;
      if (!msgs.length) log.innerHTML = '';
      setChips([]); inp.value = ''; inp.style.height = ''; bubble('u', text); msgs.push({ role: 'user', content: text });
      if (msgs.length === 1) { var u = document.createElement('div'); u.className = 'lpp-skill'; u.innerHTML = '<i aria-hidden="true"></i><span>Using the <b>plan-lesson</b> skill</span><em aria-hidden="true">›</em>'; log.appendChild(u); }
      busy = true; box.classList.add('lpp-busy'); var b = bubble('a', ''); b.classList.add('lpp-typing'); b.innerHTML = '<span class="lpp-spark"></span>';
      ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var opts = { cache: false, modelTier: 'default', onText: function (o) { if (o && o.text && o.text !== 'Thinking...') { b.classList.remove('lpp-typing'); fill(b, o.text, false); log.scrollTop = log.scrollHeight; } } };
      if (ctl) opts.signal = ctl.signal;
      var run = sample ? sample(history(), opts) : fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'planner', messages: msgs }), signal: opts.signal }).then(function (r) {
        if (r.status === 429) throw { code: 'rate_limited' };
        if (!r.ok) throw { code: 'http' };
        if (/json/.test(r.headers.get('content-type') || '')) return r.json();
        if (!r.body || !r.body.getReader) return r.text().then(function (t) { return { text: t }; });
        var rd = r.body.getReader(), dec = new TextDecoder(), acc = '';
        return (function pump() { return rd.read().then(function (c) { if (c.done) { acc += dec.decode(); return { text: acc }; } acc += dec.decode(c.value, { stream: true }); opts.onText({ text: acc }); return pump(); }); })();
      });
      run.then(function (r) { var t = (r && (r.text || r.reply)) || ''; b.classList.remove('lpp-typing'); fill(b, t, true); msgs.push({ role: 'assistant', content: t }); log.scrollTop = log.scrollHeight; })
        .catch(function (e) {
          b.remove(); msgs.pop();
          if (e && e.code === 'rate_limited') { bubble('a', "Lots of people are planning right now. Give it a minute and try again?"); return; }
          if (mode === 'api') { bubble('a', "The live version isn't working right now. You can watch the sample chat instead."); setChips(['Watch the sample chat ▸']); chips.firstChild.onclick = function () { mode = 'replay'; start(); syncTg(); box.dataset.played = '1'; replay(); }; return; }
          mode = 'replay'; start(); syncTg();
        })
        .then(function () { busy = false; box.classList.remove('lpp-busy'); inp.focus({ preventScroll: true }); });
    }
    function replay() {
      setChips([]); log.innerHTML = ''; var k = 0;
      (function step() { if (k === 1) { var u = document.createElement('div'); u.className = 'lpp-skill'; u.innerHTML = '<i aria-hidden="true"></i><span>Using the <b>plan-lesson</b> skill</span><em aria-hidden="true">›</em>'; log.appendChild(u); } if (k >= REPLAY.length) { setChips(['Watch again ↺']); chips.firstChild.onclick = replay; return; } var r = REPLAY[k++]; bubble(r[0], r[1], true); replayT = setTimeout(step, r[0] === 'a' ? 1500 : 900); })();
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); send(inp.value); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
    inp.addEventListener('input', function () { inp.style.height = 'auto'; inp.style.height = Math.min(inp.scrollHeight, 120) + 'px'; });
    box.querySelector('.lpp-reset').onclick = start;
    var host = /claude\.ai|claudeusercontent|claude\.site|localhost|127\.0\.0\.1/.test(location.hostname) || !location.hostname;
    var tg = box.closest('.lp-pcol') && box.closest('.lp-pcol').querySelector('.lpp-mode'), liveMode = null;
    function syncTg() { if (!tg) return; [].forEach.call(tg.children, function (b) { var on = b.dataset.m === 'replay' ? mode === 'replay' : mode !== 'replay'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (b.dataset.m === 'live') { b.disabled = !liveMode; b.title = liveMode ? '' : 'The live version works on the hosted site'; } }); }
    if (tg) tg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; var want = b.dataset.m === 'replay' ? 'replay' : liveMode; if (!want || want === mode) return; mode = want; start(); syncTg(); if (mode === 'replay') { box.dataset.played = '1'; replay(); } });
    var settled = false, settle = function (s) { if (settled) return; settled = true; sample = s || null; liveMode = s ? 'live' : (host ? null : 'api'); mode = 'replay'; start(); syncTg();
      // the sample chat plays by itself the first time the phone comes into view
      var go = function () { if (mode === 'replay' && !box.dataset.played) { box.dataset.played = '1'; replay(); } };
      if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); go(); } }, { threshold: .35 }); io.observe(box); } else go(); };
    if (window.claude && window.claude.use) { window.claude.use('sample').then(settle, function () { settle(null); }); setTimeout(function () { settle(null); }, 8000); }
    else settle(null);
    if (!settled) { mode = 'wait'; empty(); form.style.display = ''; }
  }
  function scan() { var b = document.querySelectorAll('.lp-proto:not([data-on])'); for (var k = 0; k < b.length; k++) mount(b[k]); }
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-lpjump]'); if (!a) return; e.preventDefault(); var t = document.getElementById('lp-try'), c = document.querySelector('.cpage'); if (t && c) c.scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' }); });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') scan(); else document.addEventListener('DOMContentLoaded', scan);
})();
