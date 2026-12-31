/* Work card media taken from Nandita's "portfolio v2" project (30 Dec):
   planner = real recording in a phone, insurance = before/after slider (redrawn, sample data),
   freshers = slider through the stages of UI design. Each card takes the colour of its media. */
(function () {
  var A = window.ART = window.ART || {};
  A.protovideo = '<div class="cm cm-vid cm-full"><div class="cm-vbox">' +
    '<video src="video/planner.mp4" poster="video/planner.jpg" muted loop playsinline autoplay preload="metadata" aria-label="Recording of the working lesson planner: a volunteer answers one question at a time and gets a finished plan on fractions"></video></div>' +
    '<button type="button" class="cm-pp" aria-label="Pause the video"><svg class="pa" width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg><svg class="pl" width="16" height="16" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M4 2l12 7-12 7z"/></svg></button></div>';
  A.beforeafter = '<div class="cm cm-ba"><div class="cm-tags" aria-hidden="true"><span>Before</span><span>After</span></div><div class="cmp">' +
    '<div class="s after" aria-hidden="true"><div class="t">Claim inquiry</div><div class="q"><span><small>Policyholder name</small>Sharma</span><b>Search</b></div><div class="rows">' +
    '<div><b>CLM-48213</b><span>R. Sharma</span><span class="bd ok">✓ Paid</span></div><div><b>CLM-48190</b><span>R. Sharma</span><span class="bd wa">! Pending</span></div><div><b>CLM-47731</b><span>Rakesh Sharma</span><span class="bd ok">✓ Closed</span></div><div><b>CLM-45877</b><span>R. Sharman</span><span class="bd er">! Failed</span></div></div></div>' +
    '<div class="s before" aria-hidden="true"><div class="t">CLMINQ01  CLAIM INQUIRY</div><div class="q"><span>NAME ==&gt; SHARMA__</span><span>PF3=EXIT</span></div><div class="rows">' +
    '<div><span>48213</span><span>R SHARMA</span><span>ST=PD</span></div><div><span>48190</span><span>R SHARMA</span><span>ST=PP</span></div><div><span>47731</span><span>RAKESH SHARMA</span><span>ST=CL</span></div><div><span>45877</span><span>R SHARMAN</span><span>ST=PF</span></div></div></div>' +
    '<input type="range" min="0" max="100" value="50" aria-label="Drag to compare: the old mainframe claim search with codes, and the new one with clear fields and worded statuses">' +
    '<div class="bar"><i><svg width="22" height="14" viewBox="0 0 26 16" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M8 2L2 8l6 6M18 2l6 6-6 6"/></svg></i></div></div>' +
    '<p class="cm-note">Redrawn with sample data</p></div>';
  var P = function (n, w) { return '<div class="p"><span class="av">' + n[0] + '</span><div><b>' + n + '</b><small>' + w + '</small></div><button type="button" disabled aria-label="Ask ' + n + '">Ask</button></div>'; };
  A.stages = '<div class="cm cm-st"><div class="stg" data-s="0" role="group" aria-label="Concept screen"><h3>Who can help me?</h3><div class="chips"><span class="on">Client calls</span><span>Excel</span><span>Reports</span></div>' +
    P('Meera', '10 min free today') + P('Arjun', '15 min free tomorrow') + P('Farah', '10 min free Friday') + '<div class="toast" role="status"></div></div>' +
    '<div class="steps"><input type="range" min="0" max="3" step="1" value="0" aria-label="Design stage" aria-valuetext="Sketch"><ol><li><button type="button" aria-pressed="true">Sketch</button></li><li><button type="button" aria-pressed="false">Wireframe</button></li><li><button type="button" aria-pressed="false">UI design</button></li><li><button type="button" aria-pressed="false">Prototype</button></li></ol></div>' +
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg></div>';

  // interactions (the cards are drawn later by the template, so listen on the document)
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function inMedia(e) { return e.target.closest && e.target.closest('.cm-ba .cmp, .cm-st, .cm-pp'); }
  ['click', 'pointerdown', 'keydown'].forEach(function (t) { document.addEventListener(t, function (e) { if (inMedia(e)) e.stopPropagation(); }, true); });
  // capture-phase stopPropagation above would also stop our own handlers, so handle them here
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.closest('.cm-ba .cmp')) t.closest('.cmp').style.setProperty('--x', t.value + '%');
    if (t.closest('.cm-st .steps')) stage(t.closest('.cm-st'), +t.value);
  }, true);
  document.addEventListener('click', function (e) {
    var t = e.target, st = t.closest && t.closest('.cm-st');
    if (st) {
      var sb = [].slice.call(st.querySelectorAll('.steps ol button')), i = sb.indexOf(t.closest('.steps ol button'));
      if (i > -1) stage(st, i);
      var ask = t.closest('.stg .p button');
      if (ask && !ask.disabled) { clear(st); ask.classList.add('ok'); ask.textContent = 'Asked'; var to = st.querySelector('.toast'); to.textContent = ask.parentNode.querySelector('b').textContent + ' will see your question.'; st.querySelector('.stg').classList.add('sent'); }
    }
    var pp = t.closest && t.closest('.cm-pp');
    if (pp) { var v = pp.parentNode.querySelector('video'); pp.dataset.held = v.paused ? '' : '1'; if (v.paused) v.play().catch(function () {}); else v.pause(); }
  }, true);
  // drag anywhere on the before/after picture (not only the hidden range input), with pointer capture
  document.addEventListener('pointerdown', function (e) {
    var cm = e.target.closest && e.target.closest('.cm-ba .cmp'); if (!cm) return;
    e.preventDefault(); var inp = cm.querySelector('input');
    function at(ev) { var r = cm.getBoundingClientRect(), v = Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100)); inp.value = Math.round(v); cm.style.setProperty('--x', v + '%'); }
    at(e); try { cm.setPointerCapture(e.pointerId); } catch (x) {}
    function mv(ev) { at(ev); } function up() { cm.removeEventListener('pointermove', mv); cm.removeEventListener('pointerup', up); cm.removeEventListener('pointercancel', up); inp.focus({ preventScroll: true }); }
    cm.addEventListener('pointermove', mv); cm.addEventListener('pointerup', up); cm.addEventListener('pointercancel', up);
  }, true);
  // stage slider: the same, snapping to the four stages
  document.addEventListener('pointerdown', function (e) {
    var si = e.target.closest && e.target.closest('.cm-st .steps input'); if (!si) return;
    e.preventDefault(); var st = si.closest('.cm-st');
    function at(ev) { var r = si.getBoundingClientRect(), v = Math.round(Math.max(0, Math.min(1, (ev.clientX - r.left - 11) / (r.width - 22))) * 3); if (+si.value !== v || st.querySelector('.stg').dataset.s != v) stage(st, v); }
    at(e); try { si.setPointerCapture(e.pointerId); } catch (x) {}
    function mv(ev) { at(ev); } function up() { si.removeEventListener('pointermove', mv); si.removeEventListener('pointerup', up); si.removeEventListener('pointercancel', up); si.focus({ preventScroll: true }); }
    si.addEventListener('pointermove', mv); si.addEventListener('pointerup', up); si.addEventListener('pointercancel', up);
  }, true);
  function clear(st) { st.querySelector('.stg').classList.remove('sent'); st.querySelectorAll('.stg .p button').forEach(function (b) { b.classList.remove('ok'); b.textContent = 'Ask'; }); }
  function stage(st, n) {
    var g = st.querySelector('.stg'), si = st.querySelector('.steps input'), sb = st.querySelectorAll('.steps ol button');
    g.dataset.s = n; si.value = n; si.setAttribute('aria-valuetext', sb[n].textContent);
    sb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === n ? 'true' : 'false'); });
    clear(st); g.querySelectorAll('.p button').forEach(function (b) { b.disabled = n < 3; });
  }
  // video: plays only while visible, honours reduced motion, keeps its pause button label right
  function wire() {
    document.querySelectorAll('.cm-vid video').forEach(function (v) {
      if (v.dataset.w) return; v.dataset.w = 1; var box = v.closest('.cm-vid'), pb = box.querySelector('.cm-pp');
      /* 31 Dec (Nandita): always starts by itself. muted must be set as a property: the attribute alone is ignored when the video is added with innerHTML, and browsers block unmuted autoplay. The pause button stays for anyone who wants it still. */
      v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.autoplay = true;
      var lab = function () { box.classList.toggle('off', v.paused); pb.setAttribute('aria-label', v.paused ? 'Play the video' : 'Pause the video'); };
      v.addEventListener('play', lab); v.addEventListener('pause', lab); lab();
      new IntersectionObserver(function (e) { if (!e[0].isIntersecting) v.pause(); else if (!pb.dataset.held) v.play().catch(function () {}); }, { threshold: .25 }).observe(box);
    });
  }
  setInterval(wire, 1000);
})();
