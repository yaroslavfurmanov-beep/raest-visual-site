/* RAEST VISUAL — page behaviour (no dependencies).
   The 3D card lives in js/card.bundle.js and is loaded after the first paint. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = matchMedia('(min-width: 768px)');
  var secs = $$('.sec');

  /* a reload always starts from the first screen, without an animated jump */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);
  addEventListener('load', function () { setTimeout(function () { document.documentElement.classList.add('ready'); }, 60); });
  addEventListener('beforeunload', function () { document.documentElement.classList.remove('ready'); });

  /* ---------- reveal: stagger index per section, start when a third is visible ---------- */
  secs.forEach(function (sec) {
    $$('.ln > i, [data-rv], .ph', sec).forEach(function (el, i) { el.style.setProperty('--i', Math.min(i, 14)); });
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: desktop.matches ? 0.42 : 0.12 });
    secs.forEach(function (s) { io.observe(s); });
    requestAnimationFrame(function () { secs[0].classList.add('in'); });
  } else { secs.forEach(function (s) { s.classList.add('in'); }); }

  /* ---------- header: theme by section, hide on scroll down ---------- */
  var hdr = $('#hdr'), lastY = 0;
  function onScroll() {
    var y = window.scrollY, probe = y + 40, theme = 'light';
    for (var i = 0; i < secs.length; i++) {
      var t = secs[i].offsetTop;
      if (probe >= t && probe < t + secs[i].offsetHeight) { theme = secs[i].dataset.theme; break; }
    }
    hdr.classList.toggle('on-dark', theme !== 'light'); hdr.classList.toggle('on-pink', theme === 'pink');
    document.documentElement.classList.toggle('at-top', y < innerHeight * 0.55);
    hdr.classList.toggle('is-hide', y > lastY && y > 200 && !document.documentElement.classList.contains('menu-open'));
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- mobile menu ---------- */
  var burger = $('#burger');
  function menu(open) {
    document.documentElement.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open); $('#mmenu').setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { menu(!document.documentElement.classList.contains('menu-open')); });
  $$('#mmenu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  $$('a[data-todo]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });

  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function swap(els, fn) { /* soft cross-fade for slider text */
    els.forEach(function (e) { e.style.transition = 'opacity .3s, transform .3s'; e.style.opacity = 0; e.style.transform = 'translateY(.8rem)'; });
    setTimeout(function () { fn(); els.forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; }); }, reduce ? 0 : 300);
  }

  /* ---------- portfolio: the current project in the middle, blurred neighbours at the sides.
     The cover is 4:3 (1440x1080): img = picture (also the poster of a video and the blurred side/first-screen cards), video = optional mp4,
     mk = colour of the marker strokes behind the cover. Cases without a cover are grey stand-ins ---------- */
  var CASES = [
    { t: 'ad banners<br>65 creatives', cat: 'design', time: '\u2014', price: '\u2014', d: '65 ad creatives for shops and services. Every idea comes in three formats: 9:16, 4:5 and 1:1', f: ['design'], mk: '#f02061', img: 'assets/img/projects/banners_cover.jpg', video: 'assets/video/banners_cover.mp4' },
    { t: 'bfix automated<br>sales funnel', cat: 'package solution', time: '10 days', price: '1000$', d: 'I created a website and an Instagram content management system for BFIX', f: ['packages', 'development'], mk: '#ff904b', img: '' },
    { t: 'case 03<br>placeholder', cat: 'design', time: '—', price: '—', d: 'Case description placeholder', f: ['design'], mk: '#f02061', img: '' },
    { t: 'case 04<br>placeholder', cat: 'package solution', time: '—', price: '—', d: 'Case description placeholder', f: ['packages'], mk: '#1f1f1f', img: '' },
  ];
  var PJ_MK = '';
  var pjs = $('#pjs'), fList = CASES.slice(), fi = 0, pjEls = [];
  function pjBuild() {
    pjs.innerHTML = '';
    pjEls = fList.map(function (c, i) {
      var e = document.createElement('div'); e.className = 'pj';
      e.innerHTML = '<div class="pj__s">' + PJ_MK + '<div class="pj__f"><div class="pj__w" data-ph="case ' + pad(CASES.indexOf(c) + 1) + '"></div></div></div>';
      e.style.setProperty('--mk', c.mk);
      var w = e.querySelector('.pj__w');
      if (c.img) w.style.backgroundImage = 'url(' + c.img + ')';
      if (c.video) { var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); if (c.img) v.poster = c.img; v.dataset.src = c.video; w.appendChild(v); }
      e.addEventListener('click', function () { if (i !== fi) { var n = fList.length, d = (i - fi + n) % n === 1 ? 1 : -1; fi = i; folio(d); } });
      pjs.appendChild(e); return e;
    });
  }
  /* desktop: the cover of the current project rides on the 3D card. The card gives the corners of its face every frame (covDraw). */
  var cov = document.createElement('div'), covV = document.createElement('video'), covC = null;
  cov.className = 'pjcov'; cov.setAttribute('aria-hidden', 'true'); covV.muted = true; covV.loop = true; covV.playsInline = true; covV.preload = 'none';
  covV.setAttribute('muted', ''); covV.setAttribute('playsinline', ''); cov.appendChild(covV); document.body.appendChild(cov);
  function covSet(c) {
    covC = c; cov.style.backgroundImage = c.img ? 'url(' + c.img + ')' : ''; cov.dataset.ph = c.img || c.video ? '' : 'case ' + pad(CASES.indexOf(c) + 1);
    if (c.video) { covV.style.display = ''; if (c.img) covV.poster = c.img; if (covV.dataset.src !== c.video) { covV.dataset.src = c.video; covV.removeAttribute('src'); } }
    else { covV.pause(); covV.style.display = 'none'; covV.dataset.src = ''; covV.removeAttribute('src'); }
    pjVideo();
  }
  function covDraw(q, a) { /* q = TL, TR, BR, BL of the face on screen; maps the 720x499 box onto them */
    if (!q || a < .004) { if (cov.style.visibility !== 'hidden') cov.style.visibility = 'hidden'; return; }
    var w = 720, h = 499, x0 = q[0], y0 = q[1], x1 = q[2], y1 = q[3], x2 = q[4], y2 = q[5], x3 = q[6], y3 = q[7];
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, den = dx1 * dy2 - dx2 * dy1;
    var g = (dx3 * dy2 - dx2 * dy3) / den, k = (dx1 * dy3 - dx3 * dy1) / den;
    cov.style.transform = 'matrix3d(' + [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',') + ')';
    cov.style.opacity = a.toFixed(3); cov.style.visibility = 'visible';
  }
  function pjPlace(dir) { /* dir: 1 = next, -1 = previous, 0 = no animation */
    var n = fList.length, next = pjEls.map(function (e, i) {
      var r = (i - fi + n) % n, was = e.dataset.k || '';
      if (r === 0) return 'is-c';
      if (r === 1) return 'is-n';
      if (r === n - 1) return 'is-p';
      return was === 'is-p' || was === 'is-pp' ? 'is-pp' : was === 'is-n' || was === 'is-nn' ? 'is-nn' : r <= n / 2 ? 'is-nn' : 'is-pp';
    });
    pjEls.forEach(function (e, i) { /* a picture that enters from outside starts just beyond its side, so it never flies across the block */
      var was = e.dataset.k || '', k = next[i];
      if (!dir) e.className = 'pj no-t ' + k;
      else if (k === 'is-n' && was !== 'is-c' && was !== 'is-nn') e.className = 'pj no-t is-nn';
      else if (k === 'is-p' && was !== 'is-c' && was !== 'is-pp') e.className = 'pj no-t is-pp';
    });
    void pjs.offsetWidth;
    pjEls.forEach(function (e, i) { e.className = 'pj ' + next[i]; e.dataset.k = next[i]; });
  }
  function folio(dir) {
    var c = fList[fi]; pjPlace(dir || 0);
    var set = function () {
      $('#folioT').innerHTML = c.t; $('#folioCat').textContent = c.cat; $('#folioTime').textContent = c.time; $('#folioPrice').textContent = c.price; $('#folioD').textContent = c.d;
      $('#folioN').textContent = pad(fi + 1); $('#folioTot').textContent = pad(fList.length);
    };
    if (dir) swap([$('#folioT'), $('#folioCat'), $('#folioD')], set); else set();
    var C = window.__card; /* the card turns over once and comes back with the next cover */
    if (dir && C && desktop.matches && C.rigs.a.fd > .5) { C.flipCover(dir); setTimeout(function () { covSet(fList[fi]); }, 470); }
    else covSet(c);
  }
  /* only the cover in the middle plays, and only while the block is on screen; the file is fetched on first use */
  var pjSeen = false;
  function pjVideo() {
    var on3d = desktop.matches && !!window.__card;
    pjEls.forEach(function (e, i) {
      var v = e.querySelector('video'); if (!v) return;
      if (!on3d && i === fi && pjSeen && !reduce) { if (!v.getAttribute('src')) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
    if (on3d && pjSeen && !reduce && covV.dataset.src) { if (!covV.getAttribute('src')) covV.src = covV.dataset.src; var p2 = covV.play(); if (p2 && p2.catch) p2.catch(function () {}); }
    else covV.pause();
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { pjSeen = en[0].isIntersecting; pjVideo(); }, { rootMargin: '25% 0px' }).observe($('#portfolio'));
  else pjSeen = true;
  function pjK() { pjs.style.setProperty('--K', (parseFloat(getComputedStyle(document.documentElement).fontSize) / 10 * (desktop.matches ? 1 : .409)).toFixed(4)); }
  pjK(); addEventListener('resize', pjK);
  $('#folioL').addEventListener('click', function () { fi = (fi - 1 + fList.length) % fList.length; folio(-1); });
  $('#folioR').addEventListener('click', function () { fi = (fi + 1) % fList.length; folio(1); });
  $('#folioBtn').addEventListener('click', function (e) { e.preventDefault(); }); /* project pages do not exist yet */
  $$('.folio__filter button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.folio__filter button').forEach(function (x) { x.classList.remove('is-on', 'pill--dark'); });
      b.classList.add('is-on', 'pill--dark');
      var f = b.dataset.f; fList = CASES.filter(function (c) { return f === 'all' || c.f.indexOf(f) > -1; }); fi = 0; pjBuild(); folio(0);
    });
  });
  pjBuild(); folio(0);

  /* ---------- first screen: project cards on a slow ring behind the main cards (covers = CASES[i].img), they drift a little with the pointer ---------- */
  var hbg = $('.hero__bg'), pcr = $('#pcr');
  if (pcr) for (var pi = 0; pi < 16; pi++) {
    var pc = document.createElement('span'), pim = CASES[pi % CASES.length].img; pc.className = 'pc'; pc.style.setProperty('--i', pi);
    pc.appendChild(document.createElement('i')); if (pim) pc.firstChild.style.backgroundImage = 'url(' + pim + ')';
    pcr.appendChild(pc);
  }
  if (hbg && !reduce && matchMedia('(hover:hover)').matches) addEventListener('pointermove', function (e) {
    hbg.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3)); hbg.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3));
  }, { passive: true });

  /* ---------- process (step 02 is from the layout, the rest are drafts) ---------- */
  var STEPS = [
    ['Brief', '1 day', 'A short written brief, no calls', 'You tell me about the product, the audience and the goal. I send back the scope, the price and the timeline.'],
    ['Analysis and design', '2 days', 'Analysis and initial design solutions', 'I await payment of 30% and will then proceed with the analysis based on the information you provided in the first stage'],
    ['Structure and copy', '2 days', 'Page structure and texts', 'I build the page logic around your offer and write the texts that lead to the request.'],
    ['Design', '3 days', 'Visual concept and all screens', 'You see the full design on desktop and mobile. Two rounds of revisions are included.'],
    ['Development', '4 days', 'Front end, back end and forms', 'I build the page, connect the forms and the CMS in Telegram, and test the speed on phones.'],
    ['Launch and support', '2 days', 'Go live and 7 days of care', 'I publish the page and for 7 days check and fix everything for free.']
  ];
  var pi = 1;
  function proc() {
    var s = STEPS[pi];
    swap([$('#procT'), $('#procTime'), $('#procS'), $('#procD'), $('#procImg')], function () {
      $('#procT').textContent = s[0]; $('#procTime').textContent = s[1]; $('#procS').textContent = s[2]; $('#procD').textContent = s[3];
      $('#procN').textContent = pad(pi + 1); $('#procImg').dataset.ph = 'step ' + pad(pi + 1);
    });
  }
  $('#procL').addEventListener('click', function () { pi = (pi + 5) % 6; proc(); });
  $('#procR').addEventListener('click', function () { pi = (pi + 1) % 6; proc(); });
  proc();

  /* ---------- reviews (placeholders from the layout) ---------- */
  var track = $('#revTrack'), ri = 0, RN = 6;
  for (var r = 0; r < RN; r++) {
    track.insertAdjacentHTML('beforeend', '<article class="rev t14"><div class="rev__hd"><div class="rev__av"></div><div><b>bogdan</b><span class="mute">ukraine</span></div><span></span><span class="rev__role">Owner of bfix</span></div>' +
      '<p>Every review links to the person who wrote it Every review links to the person who wrote it Every review links to the person who wrote it Every review links to the person who wrote it</p></article>');
  }
  function rev() {
    var w = track.children[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
    track.style.transform = 'translate3d(' + (-ri * w) + 'px,0,0)';
    $('#revN').textContent = pad(ri + 1); $('#revTot').textContent = pad(RN);
  }
  $('#revL').addEventListener('click', function () { ri = (ri + RN - 1) % RN; rev(); });
  $('#revR').addEventListener('click', function () { ri = (ri + 1) % RN; rev(); });
  $$('.revs__reg button').forEach(function (b) { b.addEventListener('click', function () { $$('.revs__reg button').forEach(function (x) { x.classList.remove('is-on'); }); b.classList.add('is-on'); ri = 0; rev(); }); });
  addEventListener('resize', rev); rev();

  /* ---------- FAQ: one open at a time, animated height ---------- */
  $$('#faqList details').forEach(function (d) {
    $('summary', d).addEventListener('click', function (e) {
      e.preventDefault();
      var open = !d.classList.contains('is-open');
      $$('#faqList details').forEach(function (x) { x.classList.remove('is-open'); if (x !== d) setTimeout(function () { if (!x.classList.contains('is-open')) x.open = false; }, 700); });
      if (open) { d.open = true; requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('is-open'); }); }); }
      else setTimeout(function () { if (!d.classList.contains('is-open')) d.open = false; }, 700);
    });
  });

  /* ---------- lead form (NOT wired to a backend yet) ---------- */
  function sendLead(data) {
    /* TODO: POST to the Google Sheet / Telegram endpoint when it exists */
    console.log('[lead]', data);
    return Promise.resolve();
  }
  var form = $('#leadForm');
  /* services list: custom control, value lives in the hidden input */
  var sel = $('#svcSel'), selBtn = $('.sel__btn', sel), selVal = $('.sel__val', sel), selIn = $('input', sel), selOpts = $$('li', sel), selAct = -1, SEL0 = selVal.textContent;
  function selOpen(o) { sel.classList.toggle('is-open', o); selBtn.setAttribute('aria-expanded', o); if (!o) selMark(-1); }
  function selMark(i) { selAct = i; selOpts.forEach(function (li, j) { li.classList.toggle('is-act', j === i); }); }
  function selPick(i) {
    selOpts.forEach(function (li, j) { li.setAttribute('aria-selected', j === i); });
    selIn.value = i < 0 ? '' : selOpts[i].textContent; selVal.textContent = i < 0 ? SEL0 : selOpts[i].textContent;
    if (i >= 0) sel.classList.remove('err'); selOpen(false);
  }
  selBtn.addEventListener('click', function () { selOpen(!sel.classList.contains('is-open')); });
  selOpts.forEach(function (li, i) { li.addEventListener('click', function () { selPick(i); selBtn.focus(); }); });
  document.addEventListener('click', function (e) { if (!sel.contains(e.target)) selOpen(false); });
  selBtn.addEventListener('keydown', function (e) {
    var open = sel.classList.contains('is-open');
    if (e.key === 'Escape') { selOpen(false); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!open) selOpen(true);
      selMark((selAct + (e.key === 'ArrowDown' ? 1 : -1) + selOpts.length) % selOpts.length);
    } else if ((e.key === 'Enter' || e.key === ' ') && open && selAct >= 0) { e.preventDefault(); selPick(selAct); }
  });
  form.addEventListener('reset', function () { selPick(-1); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $$('[required]', form).forEach(function (f) {
      var bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest('.fld').classList.toggle('err', bad); if (bad) ok = false;
    });
    if (!ok) { $('#formMsg').textContent = 'please fill in the marked fields'; return; }
    var data = {}; new FormData(form).forEach(function (v, k) { data[k] = v; });
    sendLead(data).then(function () { form.reset(); $('#formMsg').textContent = 'thank you. I will reply within 48 hours'; });
  });

  /* ---------- quiz ---------- */
  var QUIZ = [
    { q: 'What do you need?', k: 'need', o: ['Landing page', 'Website', 'Ad banners', 'AI content', 'Profile packaging', 'Whole package'] },
    { q: 'What do you sell?', k: 'business', o: ['Services', 'Online store', 'Info product', 'Local business', 'App or SaaS', 'Other'] },
    { q: 'When do you need it?', k: 'when', o: ['In a week', 'In 2 weeks', 'This month', 'Just exploring'] },
    { q: 'Where should I send the plan and the price?', k: 'contact', f: true }
  ];
  var quiz = $('#quiz'), qi = 0, ans = {};
  function qRender() {
    var s = QUIZ[qi], h = '<div class="quiz__q">' + s.q + '</div>';
    if (s.f) h += '<div class="quiz__f"><input id="qName" placeholder="YOUR NAME..." autocomplete="name"><input id="qContact" placeholder="E-MAIL, TELEGRAM OR WHATSAPP..."></div>';
    else h += '<div class="quiz__opts">' + s.o.map(function (o) { return '<button type="button" class="' + (ans[s.k] === o ? 'is-on' : '') + '">' + o + '</button>'; }).join('') + '</div>';
    h += '<p class="quiz__hint t14" id="qHint"></p>';
    $('#quizBody').innerHTML = h;
    $('#quizBar').style.width = ((qi + 1) / QUIZ.length * 100) + '%';
    $('#quizBack').style.visibility = qi ? 'visible' : 'hidden';
    $('#quizNext').textContent = qi === QUIZ.length - 1 ? 'send' : 'next';
    $$('.quiz__opts button').forEach(function (b) {
      b.addEventListener('click', function () { ans[s.k] = b.textContent; $$('.quiz__opts button').forEach(function (x) { x.classList.remove('is-on'); }); b.classList.add('is-on'); setTimeout(qNext, 250); });
    });
  }
  function qNext() {
    var s = QUIZ[qi];
    if (s.f) {
      var n = $('#qName').value.trim(), c = $('#qContact').value.trim();
      if (!n || !c) { $('#qHint').textContent = 'please leave your name and a contact'; return; }
      ans.name = n; ans.contact = c;
      sendLead(Object.assign({ source: 'quiz' }, ans)).then(function () {
        $('#quizBody').innerHTML = '<div class="quiz__q">Thank you.<br>I will reply within 48 hours</div>';
        $('.quiz__nav').style.display = 'none';
      });
      return;
    }
    if (!ans[s.k]) { $('#qHint').textContent = 'please choose an option'; return; }
    qi++; qRender();
  }
  function qOpen(o) {
    quiz.classList.toggle('is-open', o); quiz.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : '';
    if (o) { qi = 0; ans = {}; $('.quiz__nav').style.display = ''; qRender(); }
  }
  $('#quizOpen').addEventListener('click', function () { qOpen(true); });
  $('#quizX').addEventListener('click', function () { qOpen(false); });
  quiz.addEventListener('click', function (e) { if (e.target === quiz) qOpen(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') { qOpen(false); menu(false); } });
  $('#quizNext').addEventListener('click', qNext);
  $('#quizBack').addEventListener('click', function () { if (qi) { qi--; qRender(); } });

  /* ---------- 3D card: load after first paint, skip when motion is reduced or WebGL is missing ---------- */
  function load3d() {
    if (reduce) return;
    try { var c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return; } catch (e) { return; }
    var s = document.createElement('script'); s.src = 'js/card.bundle.js'; s.async = true; document.head.appendChild(s);
  }
  /* ---------- light cast by the cards (reads their position from js/card.bundle.js) ---------- */
  var lights = ['a', 'b'].map(function () {
    var l = document.createElement('div'); l.className = 'clight'; l.innerHTML = '<i class="g"></i><i class="p"></i>'; document.body.appendChild(l); return l;
  });
  /* ---------- page background: one WebGL canvas draws the colour of every block, with an ink edge
     where two colours meet. Without WebGL or with reduced motion the plain CSS backgrounds stay. ---------- */
  var BG = { light: [.933, .933, .933], dark: [.125, .125, .13], pink: [.941, .125, .38] };
  var bg = null, bgOn = !reduce, bgSecs = $$('.sec'), bgY = new Float32Array(3), bgC = new Float32Array(12), bgLast = -1;
  function bgInit() {
    var box = document.createElement('div'); box.className = 'bgfx'; var cv = document.createElement('canvas'); box.appendChild(cv);
    var gl; try { gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); } catch (e) { gl = null; }
    if (!gl) return false;
    function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, [
      'precision highp float;uniform vec2 r;uniform float t,s;uniform float Y[3];uniform vec3 C[4];',
      'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
      'float fbm(vec2 p){float a=.5,v=0.;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}',
      /* ink edge: a = colour above the seam, b = below, d = distance below the seam in screen heights */
      'vec3 seam(float d,float x,vec3 a,vec3 b){',
      ' if(abs(d)>.42||length(a-b)<.02)return d>0.?b:a;',
      ' float e=d+(fbm(vec2(x*6.,t*.1))-.5)*.25+(fbm(vec2(x*18.,3.))-.5)*.07;',
      ' return mix(a,b,smoothstep(-.005,.005,e)*.92+smoothstep(-.045,.008,e)*.08);}',
      'void main(){float x=gl_FragCoord.x/r.x,yt=r.y-gl_FragCoord.y;vec3 c=C[0];',
      ' for(int i=0;i<3;i++){c=seam((yt-Y[i])/r.y,x,c,C[i+1]);}',
      ' c+=(h(gl_FragCoord.xy+fract(t))-.5)*.012;', /* dither */
      ' gl_FragColor=vec4(c,1.);}'].join('\n')));
    gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    document.body.insertBefore(box, document.body.firstChild);
    document.documentElement.classList.add('glbg'); /* from here the blocks are transparent and the canvas is the background */
    var u = {}; ['r', 't', 's', 'Y', 'C'].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
    return { cv: cv, gl: gl, u: u };
  }
  var fxT0 = performance.now(), fxN = 0, bgSig = '';
  var pjF = 1, pjOn = false, pjW = false, lgK = [0, 0], lgT = 0;
  function fxTick(now) {
    requestAnimationFrame(fxTick);
    if (document.hidden) return;
    var vw = innerWidth, vh = innerHeight, sy = window.scrollY; fxN++;
    if (bgOn && (fxN % 4 === 0 || sy !== bgLast)) { /* while scrolling every frame (the edge stays glued to the blocks); at rest only if an edge is on screen, about 15 times a second */
      if (bg === null) bg = bgInit();
      if (bg) {
        var k = 1.5, w = Math.round(vw / k), h = Math.round(vh / k), gl = bg.gl; bgLast = sy;
        if (bg.cv.width !== w || bg.cv.height !== h) { bg.cv.width = w; bg.cv.height = h; gl.viewport(0, 0, w, h); }
        var rc = bgSecs.map(function (e) { return e.getBoundingClientRect(); }), i0 = 0;
        while (i0 < bgSecs.length - 1 && rc[i0].bottom < -vh * .6) i0++;
        for (var j = 0; j < 4; j++) {
          var c = BG[bgSecs[Math.min(bgSecs.length - 1, i0 + j)].dataset.theme] || BG.light;
          bgC[j * 3] = c[0]; bgC[j * 3 + 1] = c[1]; bgC[j * 3 + 2] = c[2];
          if (j < 3) bgY[j] = i0 + j < bgSecs.length - 1 ? rc[i0 + j].bottom / k : 1e6;
        }
        var seamOn = false, sig = w + ':' + h + ':' + i0;
        for (j = 0; j < 3; j++) {
          sig += ':' + Math.round(bgY[j]);
          if (bgY[j] > -h * .45 && bgY[j] < h * 1.45 && (bgC[j * 3] !== bgC[j * 3 + 3] || bgC[j * 3 + 1] !== bgC[j * 3 + 4])) seamOn = true;
        }
        if (seamOn || sig !== bgSig) { /* a plain block with no edge in view is drawn once and left alone */
          bgSig = sig;
          gl.uniform2f(bg.u.r, w, h); gl.uniform1f(bg.u.t, (now - fxT0) / 1000);
          gl.uniform1fv(bg.u.Y, bgY); gl.uniform3fv(bg.u.C, bgC); gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      }
    }
    var C = window.__card; if (!C) return;
    if (!C.onCover) { C.onCover = covDraw; pjVideo(); }
    /* portfolio: the card dissolves into the project picture (fd comes from the data-fade anchor; phones have no card there) */
    var d3 = desktop.matches, fd = d3 && C.rigs.a.fd !== undefined ? C.rigs.a.fd : 1;
    if (d3 !== pjW) { pjW = d3; pjs.classList.toggle('w3d', d3); }
    if (Math.abs(fd - pjF) > .002) { pjF = fd; pjs.style.setProperty('--f', fd.toFixed(3)); }
    if (fd > .8 && !pjOn) { pjOn = true; pjs.classList.add('on'); } else if (fd < .15 && pjOn) { pjOn = false; pjs.classList.remove('on'); }
    var lgF = 1 - Math.exp(-Math.min(.05, (now - lgT) / 1000) * 1.7); lgT = now;
    ['a', 'b'].forEach(function (id, i) {
      var g = C.rigs[id].card, l = lights[i];
      if (!g.visible) { l.style.opacity = 0; return; }
      var x = g.position.x + vw / 2, y = vh / 2 - g.position.y;
      var probe = document.elementFromPoint(Math.max(1, Math.min(vw - 1, x)), Math.max(1, Math.min(vh - 1, y)));
      var sec = probe && probe.closest ? probe.closest('.sec') : null, dk = sec && sec.dataset.theme !== 'light' ? 1 : 0;
      var glow = sec && sec.dataset.glow !== undefined ? +sec.dataset.glow : dk; /* pink only where the block allows it */
      l.style.opacity = 1; l.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      lgK[i] += (dk - lgK[i]) * lgF;
      l.style.setProperty('--h', g.scale.x.toFixed(0) + 'px'); l.style.setProperty('--d', (glow * (C.rigs[id].dk || 0)).toFixed(3)); l.style.setProperty('--k', lgK[i].toFixed(3));
    });
  }
  requestAnimationFrame(fxTick);

  if (document.readyState === 'complete') setTimeout(load3d, 200);
  else addEventListener('load', function () { (window.requestIdleCallback || setTimeout)(load3d, { timeout: 1200 }); });
})();
