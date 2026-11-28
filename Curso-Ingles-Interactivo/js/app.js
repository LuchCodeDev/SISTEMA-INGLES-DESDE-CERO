/* =========================================================
   Inglés desde Cero · motor de la biblioteca y del libro
   - estante con libros en 3D (biblioteca)
   - libro de argollas con dos páginas y efecto de pasar página
   - paginación automática: cada página muestra todo su contenido,
     lo que no cabe pasa a la página siguiente (sin barras de scroll)
   - audio con la voz del navegador, ejercicios con corrección
   - tema claro (principal) y oscuro, progreso guardado
   ========================================================= */
(function(){
  'use strict';

  var B = window.BIBLIOTECA;
  if(!B){ return; }

  /* ---------- Progreso guardado ---------- */
  var KEY = 'inglesDesdeCero.v2';
  var S = { theme: 'light', shelf: 0, rate: 0.9, sound: true, books: {} };
  try{
    var raw = localStorage.getItem(KEY);
    if(raw){
      var o = JSON.parse(raw);
      if(o && typeof o === 'object'){
        if(o.theme === 'dark') S.theme = 'dark';
        if(typeof o.shelf === 'number') S.shelf = o.shelf;
        if(typeof o.rate === 'number') S.rate = o.rate;
        if(o.sound === false) S.sound = false;
        if(o.books && typeof o.books === 'object') S.books = o.books;
        if(o.ink && typeof o.ink === 'object') S.ink = o.ink;   /* opciones del lápiz, marcador, etc. */
      }
    }
  }catch(e){}
  function bookState(id){
    var b = S.books[id];
    if(!b || typeof b !== 'object'){ b = S.books[id] = {}; }
    if(!b.solved || typeof b.solved !== 'object') b.solved = {};
    if(!b.checks || typeof b.checks !== 'object') b.checks = {};
    return b;
  }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  /* respuestas de la versión anterior (un solo libro) */
  try{
    var old = localStorage.getItem('inglesDesdeCero.libro1.v1');
    var bs1 = bookState('1');
    if(old && !bs1.migrated){
      var ov = JSON.parse(old) || {};
      Object.keys(ov.solved || {}).forEach(function(k){ bs1.solved[k] = ov.solved[k]; });
      Object.keys(ov.checks || {}).forEach(function(k){ bs1.checks[k] = ov.checks[k]; });
      if(typeof ov.rate === 'number') S.rate = ov.rate;
      bs1.migrated = true;
      save();
    }
  }catch(e){}

  /* ---------- Utilidades ---------- */
  var ICON = {
    play: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9L3.4 9.5l6-.8z" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7L7 17M17 7l1.7-1.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z" fill="currentColor"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.3 5.7a9 9 0 0 1 0 12.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  function el(tag, cls, html){
    var e = document.createElement(tag);
    if(cls) e.className = cls;
    if(html != null) e.innerHTML = html;
    return e;
  }
  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
  }
  function strip(html){ var d = document.createElement('div'); d.innerHTML = html; return d.textContent || ''; }
  function pad2(n){ return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function norm(s){
    return String(s)
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .replace(/[“”"]/g, '')
      .replace(/[-–—_\/]/g, ' ')
      .replace(/[,;:.?!¡¿()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2800);
  }
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Tema claro / oscuro ---------- */
  function applyTheme(){
    document.documentElement.setAttribute('data-theme', S.theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(function(b){
      var dark = S.theme === 'dark';
      b.innerHTML = dark ? ICON.sun : ICON.moon;
      var label = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      b.setAttribute('aria-label', label);
      b.title = label;
    });
  }
  applyTheme();

  /* ---------- Voz ---------- */
  var synth = window.speechSynthesis || null;
  var voice = null;
  function pickVoice(){
    if(!synth) return;
    var all = synth.getVoices();
    if(!all || !all.length) return;
    var en = all.filter(function(v){ return /^en[-_]US/i.test(v.lang); });
    if(!en.length) en = all.filter(function(v){ return /^en/i.test(v.lang); });
    var prefs = [/natural/i, /google us english/i, /aria|jenny|guy|zira|samantha|alex|david|mark/i];
    for(var i = 0; i < prefs.length; i++){
      var found = en.filter(function(v){ return prefs[i].test(v.name); });
      if(found.length){ voice = found[0]; return; }
    }
    voice = en[0] || null;
  }
  if(synth){
    pickVoice();
    if('onvoiceschanged' in synth) synth.onvoiceschanged = pickVoice;
  }
  function utter(text, rate){
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    if(voice) u.voice = voice;
    u.rate = rate || S.rate;
    return u;
  }
  function noVoice(){ toast('Tu navegador no tiene voz en inglés. Prueba con Microsoft Edge o Google Chrome.'); }
  function speak(text, rate, node){
    if(!synth){ noVoice(); return; }
    synth.cancel();
    var u = utter(text, rate);
    if(node){
      node.classList.add('speaking');
      u.onend = u.onerror = function(){ node.classList.remove('speaking'); };
    }
    synth.speak(u);
  }
  function speakList(nodes){
    if(!synth){ noVoice(); return; }
    synth.cancel();
    nodes.forEach(function(n){
      var u = utter(n.getAttribute('data-say') || n.textContent);
      u.onstart = function(){ n.classList.add('speaking'); };
      u.onend = u.onerror = function(){ n.classList.remove('speaking'); };
      synth.speak(u);
    });
  }

  /* ---------- Sonidos del libro (se crean con Web Audio, sin archivos) ---------- */
  var SFX = (function(){
    var ctx = null, master = null, noise = null, papers = null, slides = null, lastSlide = -1;
    function init(){
      if(ctx) return ctx;
      var AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return null;
      try{ ctx = new AC(); }catch(e){ return null; }
      master = ctx.createGain();
      master.gain.value = 0.75;
      master.connect(ctx.destination);
      var len = Math.floor(ctx.sampleRate * 1.6);
      noise = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = noise.getChannelData(0);
      var last = 0;
      for(var i = 0; i < len; i++){
        var w = Math.random() * 2 - 1;
        last = last * 0.55 + w * 0.45;      /* ruido un poco más suave, como papel */
        d[i] = last * 1.6;
      }
      return ctx;
    }
    function unlock(){
      if(!S.sound) return;
      var c = init();
      if(c && c.state === 'suspended') c.resume();
    }
    function ready(){
      if(!S.sound) return null;
      var c = init();
      if(!c) return null;
      if(c.state !== 'running'){ c.resume(); return null; }
      return c;
    }
    function env(g, t, pts){
      g.gain.setValueAtTime(0.0001, t);
      pts.forEach(function(p){ g.gain.linearRampToValueAtTime(p[1], t + p[0]); });
    }
    function noiseBurst(c, t, dur, filterType, f0, f1, f2, Q, pts){
      var s = c.createBufferSource();
      s.buffer = noise;
      var f = c.createBiquadFilter();
      f.type = filterType;
      f.Q.value = Q;
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.35);
      f.frequency.exponentialRampToValueAtTime(f2, t + dur);
      var g = c.createGain();
      env(g, t, pts);
      s.connect(f);
      f.connect(g);
      g.connect(master);
      s.start(t, Math.random() * 0.6);
      s.stop(t + dur + 0.05);
    }
    function thump(c, t, f0, f1, vol, dur){
      var o = c.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      var g = c.createGain();
      env(g, t, [[0.006, vol], [dur, 0.0001]]);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + dur + 0.02);
    }
    /* sonido de hoja de papel: un roce suave con crujidos finos y un leve aleteo al caer */
    function makePaper(c){
      var sr = c.sampleRate, dur = 0.8, len = Math.floor(sr * dur);
      var buf = c.createBuffer(1, len, sr), d = buf.getChannelData(0);
      function swish(t){
        if(t < 0.04) return t / 0.04;
        if(t < 0.26) return 1 - (t - 0.04) / 0.22 * 0.4;
        if(t < 0.42) return 0.6 * (1 - (t - 0.26) / 0.16);
        return 0;
      }
      for(var i = 0; i < len; i++){ d[i] = (Math.random() * 2 - 1) * 0.16 * swish(i / sr); }
      var grains = 80 + Math.floor(Math.random() * 50);
      for(var g = 0; g < grains; g++){
        var tg = Math.random() * 0.42;
        var amp = (0.2 + Math.random() * 0.8) * (0.25 + 0.75 * swish(tg)) * 0.55;
        var L = Math.floor(sr * (0.0005 + Math.random() * 0.0025));
        var s0 = Math.floor(tg * sr);
        for(var n = 0; n < L && s0 + n < len; n++){ d[s0 + n] += (Math.random() * 2 - 1) * amp * Math.exp(-4 * n / L); }
      }
      var sf = Math.floor((0.63 + Math.random() * 0.05) * sr), Lf = Math.floor(sr * 0.05);
      for(var m = 0; m < Lf && sf + m < len; m++){
        var e = m < Lf * 0.12 ? m / (Lf * 0.12) : Math.exp(-5 * (m - Lf * 0.12) / Lf);
        d[sf + m] += (Math.random() * 2 - 1) * 0.22 * e;
      }
      return buf;
    }
    /* libro que se desliza sobre madera: roce granuloso (cartón contra madera) y un "toc" suave al quedar en su lugar */
    function makeSlide(c){
      var sr = c.sampleRate, dur = 0.5, len = Math.floor(sr * dur);
      var buf = c.createBuffer(1, len, sr), d = buf.getChannelData(0);
      var fEnd = 0.24 + Math.random() * 0.04;        /* cuánto dura el roce */
      function rub(t){
        if(t < 0.035) return t / 0.035;
        if(t < fEnd) return 1 - (t - 0.035) / (fEnd - 0.035) * 0.55;
        if(t < fEnd + 0.05) return 0.45 * (1 - (t - fEnd) / 0.05);
        return 0;
      }
      /* roce: ruido oscuro con pequeños tirones (stick-slip) */
      var lp = 0, lp2 = 0, mod = 1, modT = 0;
      for(var i = 0; i < len; i++){
        var t = i / sr;
        if(t >= modT){ mod = 0.55 + Math.random() * 0.45; modT = t + 0.004 + Math.random() * 0.008; }
        var w = Math.random() * 2 - 1;
        lp = lp * 0.82 + w * 0.18;
        lp2 = lp2 * 0.6 + lp * 0.4;
        d[i] = lp2 * 1.15 * rub(t) * mod;
      }
      /* granitos finos del roce */
      var grains = 26 + Math.floor(Math.random() * 14);
      for(var g = 0; g < grains; g++){
        var tg = Math.random() * fEnd;
        var amp = (0.15 + Math.random() * 0.5) * rub(tg) * 0.18;
        var L = Math.floor(sr * (0.0008 + Math.random() * 0.002));
        var s0 = Math.floor(tg * sr);
        for(var n = 0; n < L && s0 + n < len; n++){ d[s0 + n] += (Math.random() * 2 - 1) * amp * Math.exp(-4 * n / L); }
      }
      /* toque de madera al detenerse */
      var k0 = Math.floor((fEnd + 0.015) * sr), kl = Math.floor(sr * 0.16);
      var f1 = 175 + Math.random() * 25, f2 = 590 + Math.random() * 60, f3 = 1250 + Math.random() * 120;
      for(var m = 0; m < kl && k0 + m < len; m++){
        var tk = m / sr;
        var att = Math.min(1, tk / 0.0015);
        var v = Math.sin(2 * Math.PI * f1 * tk) * Math.exp(-tk / 0.035) * 0.34 +
                Math.sin(2 * Math.PI * f2 * tk) * Math.exp(-tk / 0.014) * 0.16 +
                Math.sin(2 * Math.PI * f3 * tk) * Math.exp(-tk / 0.006) * 0.07;
        if(tk < 0.002) v += (Math.random() * 2 - 1) * 0.12 * (1 - tk / 0.002);
        d[k0 + m] += v * att;
      }
      return buf;
    }
    return {
      unlock: unlock,
      paper: makePaper,
      shelfBuf: makeSlide,
      /* hoja que se levanta, roza y cae (sutil) */
      page: function(){
        var c = ready(); if(!c) return;
        if(!papers) papers = [makePaper(c), makePaper(c), makePaper(c), makePaper(c)];
        var s = c.createBufferSource();
        s.buffer = papers[Math.floor(Math.random() * papers.length)];
        s.playbackRate.value = 0.93 + Math.random() * 0.14;
        var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 850; hp.Q.value = 0.5;
        var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7200; lp.Q.value = 0.4;
        var pk = c.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 3400; pk.Q.value = 0.9; pk.gain.value = 2.5;
        var g = c.createGain(); g.gain.value = 0.34;
        s.connect(hp); hp.connect(lp); lp.connect(pk); pk.connect(g); g.connect(master);
        s.start();
      },
      /* el libro se desliza sobre la repisa de madera: un roce corto y un toque suave de madera */
      slide: function(){
        var c = ready(); if(!c) return;
        var now = c.currentTime;
        if(now - lastSlide < 0.09) return;            /* la rueda rápida no amontona sonidos */
        lastSlide = now;
        if(!slides) slides = [makeSlide(c), makeSlide(c), makeSlide(c)];
        var s = c.createBufferSource();
        s.buffer = slides[Math.floor(Math.random() * slides.length)];
        s.playbackRate.value = 0.94 + Math.random() * 0.12;
        var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 90; hp.Q.value = 0.5;
        var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200; lp.Q.value = 0.5;
        var g = c.createGain(); g.gain.value = 0.3;
        s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master);
        s.start();
      },
      /* la tapa del libro se abre (o se cierra) */
      cover: function(){
        var c = ready(); if(!c) return;
        var t = c.currentTime + 0.01;
        noiseBurst(c, t, 0.7, 'lowpass', 600, 2200, 500, 0.6, [[0.1, 0.3], [0.4, 0.2], [0.7, 0.0001]]);
        thump(c, t + 0.68, 110, 55, 0.22, 0.16);
        noiseBurst(c, t + 0.68, 0.16, 'lowpass', 900, 700, 400, 0.5, [[0.01, 0.25], [0.16, 0.0001]]);
      }
    };
  })();
  function applySound(){
    document.querySelectorAll('[data-sound-toggle]').forEach(function(b){
      b.innerHTML = S.sound ? ICON.soundOn : ICON.soundOff;
      var label = S.sound ? 'Silenciar los sonidos del libro' : 'Activar los sonidos del libro';
      b.setAttribute('aria-label', label);
      b.setAttribute('aria-pressed', S.sound ? 'true' : 'false');
      b.title = label;
    });
  }
  applySound();
  ['pointerdown', 'keydown', 'touchend'].forEach(function(ev){
    document.addEventListener(ev, function(){ SFX.unlock(); }, { passive: true, capture: true });
  });

  /* =========================================================
     EJERCICIOS
     ========================================================= */
  function withBlank(q){ return String(q).replace('___', '<span class="blank">&nbsp;</span>'); }

  function feedback(box, fb, ok, item, correctText, canRetry, onRetry){
    box.classList.remove('is-ok', 'is-bad');
    box.classList.add(ok ? 'is-ok' : 'is-bad');
    fb.className = 'qfb show ' + (ok ? 'ok' : 'bad');
    if(ok){
      fb.innerHTML = '<span class="fbt">¡Correcto!</span>' + (item.ok ? '<span class="why">' + item.ok + '</span>' : '');
    } else {
      fb.innerHTML = '<span class="fbt">Todavía no. La respuesta correcta es: ' + esc(correctText) + '</span>' +
        (item.why ? '<span class="why">' + item.why + '</span>' : '') +
        (canRetry ? '<button class="retry" type="button">Intentar otra vez</button>' : '<span class="why">Corrige tu respuesta y vuelve a revisar.</span>');
      if(canRetry){
        fb.querySelector('.retry').addEventListener('click', function(){
          box.classList.remove('is-bad');
          fb.className = 'qfb';
          fb.innerHTML = '';
          onRetry();
        });
      }
    }
  }

  /* Opciones en un orden fijo pero mezclado (según el id del ejercicio),
     para que la respuesta no quede siempre en el mismo lugar. */
  function orderOpts(item){
    var o = item.o.slice();
    if(o.length < 3 || item.keepOrder) return o;
    var h = 2166136261;
    for(var i = 0; i < item.id.length; i++){ h ^= item.id.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for(var j = o.length - 1; j > 0; j--){
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      var k = h % (j + 1), t = o[j]; o[j] = o[k]; o[k] = t;
    }
    return o;
  }

  /* Mezcla fija según una semilla (el id), para fichas y opciones. */
  function seeded(arr, seed){
    var o = arr.slice(), h = 2166136261;
    for(var i = 0; i < seed.length; i++){ h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for(var j = o.length - 1; j > 0; j--){
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      var k = h % (j + 1), t = o[j]; o[j] = o[k]; o[k] = t;
    }
    return o;
  }
  function speakTexts(list, rate){
    if(!synth){ noVoice(); return; }
    synth.cancel();
    list.forEach(function(t){ synth.speak(utter(t, rate)); });
  }
  function playRow(say, label){
    var list = Array.isArray(say) ? say : [say];
    var row = el('div', 'qrow');
    var play = el('button', 'qbtn soft', ICON.play + ' ' + (label || 'Escuchar'));
    play.type = 'button';
    play.addEventListener('click', function(){ speakTexts(list, S.rate); });
    var slow = el('button', 'qbtn soft', 'Más lento');
    slow.type = 'button';
    slow.addEventListener('click', function(){ speakTexts(list, 0.6); });
    row.appendChild(play);
    row.appendChild(slow);
    return row;
  }
  function selectOf(options, cls){
    var sel = el('select', cls || 'qsel');
    var o0 = el('option', null, '—'); o0.value = ''; sel.appendChild(o0);
    options.forEach(function(x){ var o = el('option'); o.value = x; o.textContent = x; sel.appendChild(o); });
    return sel;
  }

  function renderItem(item, n, book, BS){
    var box = el('div', 'qi');
    box.setAttribute('data-id', item.id);
    var head = el('div', 'qhead');
    head.appendChild(el('span', 'qn', String(n)));
    var txt = el('div', 'qtext');
    if(item.instr) txt.appendChild(el('div', 'qinstr', item.instr));
    var q = el('div', 'qq');
    txt.appendChild(q);
    head.appendChild(txt);
    box.appendChild(head);
    var fb = el('div', 'qfb');
    var solved = BS.solved[item.id];

    function solve(answer){
      if(!BS.solved[item.id]){ BS.solved[item.id] = String(answer); save(); updateScores(); }
    }

    if(item.k === 'mc'){
      if(item.q) q.innerHTML = withBlank(item.q);
      if(item.say) box.appendChild(playRow(item.say));
      var opts = el('div', 'qopts');
      var buttons = [];
      orderOpts(item).forEach(function(opt){
        var b = el('button', 'opt');
        b.type = 'button';
        b.textContent = opt;
        buttons.push(b);
        opts.appendChild(b);
        b.addEventListener('click', function(){
          var ok = (opt === item.a);
          buttons.forEach(function(x){ x.disabled = true; if(ok && x === b) x.classList.add('ok'); });
          if(ok){
            var bl = q.querySelector('.blank');
            if(bl) bl.textContent = (opt === '(nada)' ? '—' : opt);
            solve(opt);
            feedback(box, fb, true, item);
          } else {
            b.classList.add('bad');
            feedback(box, fb, false, item, item.a, true, function(){
              buttons.forEach(function(x){ x.disabled = false; x.classList.remove('ok', 'bad'); });
            });
          }
          keepVisible(box);
        });
      });
      box.appendChild(opts);
      if(solved){
        buttons.forEach(function(x){ x.disabled = true; if(x.textContent === item.a) x.classList.add('ok'); });
        var bl0 = q.querySelector('.blank');
        if(bl0) bl0.textContent = item.a === '(nada)' ? '—' : item.a;
        feedback(box, fb, true, item);
      }
    } else if(item.k === 'drop'){
      /* Lista desplegable dentro de la oración (como "Dropdown" del eWorkbook). */
      if(item.say) box.appendChild(playRow(item.say));
      var dparts = String(item.q).split('___');
      q.appendChild(document.createTextNode(dparts[0]));
      var dsel = selectOf(orderOpts(item));
      dsel.setAttribute('aria-label', 'Elige una opción');
      q.appendChild(dsel);
      q.appendChild(document.createTextNode(dparts[1] || ''));
      var drow = el('div', 'qrow');
      var dchk = el('button', 'qbtn', 'Revisar'); dchk.type = 'button';
      drow.appendChild(dchk); box.appendChild(drow);
      dchk.addEventListener('click', function(){
        if(!dsel.value){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Elige una opción primero.</span>'; keepVisible(box); return; }
        var ok = dsel.value === item.a;
        if(ok){ solve(dsel.value); dsel.disabled = true; }
        feedback(box, fb, ok, item, item.a, false);
        keepVisible(box);
      });
      if(solved){ dsel.value = item.a; dsel.disabled = true; feedback(box, fb, true, item); }
    } else if(item.k === 'order'){
      /* Ordenar fichas (como "Order the words" del eWorkbook). */
      if(item.q) q.innerHTML = item.q;
      if(item.say) box.appendChild(playRow(item.say));
      var words = item.w.slice();
      var idx = words.map(function(_, i){ return i; });
      var mix = seeded(idx, item.id);
      if(mix.join() === idx.join()) mix.push(mix.shift());
      var line = el('div', 'oline' + (item.lines ? ' lines' : ''));
      var pool = el('div', 'otiles' + (item.lines ? ' lines' : ''));
      var tiles = [];
      mix.forEach(function(i, pos){
        var t = el('button', 'otile' + (item.lines ? ' line' : ''));
        t.type = 'button'; t.textContent = words[i]; t.setAttribute('data-pos', pos);
        t.addEventListener('click', function(){
          if(t.disabled) return;
          if(t.parentNode === pool){ line.appendChild(t); }
          else {
            var after = null;
            Array.prototype.forEach.call(pool.children, function(c){ if(!after && +c.getAttribute('data-pos') > pos) after = c; });
            pool.insertBefore(t, after);
          }
          box.classList.remove('is-bad'); fb.className = 'qfb'; fb.innerHTML = '';
        });
        tiles.push(t); pool.appendChild(t);
      });
      box.appendChild(line); box.appendChild(pool);
      var orow = el('div', 'qrow');
      var ochk = el('button', 'qbtn', 'Revisar'); ochk.type = 'button';
      var oclr = el('button', 'qbtn soft', 'Borrar'); oclr.type = 'button';
      orow.appendChild(ochk); orow.appendChild(oclr); box.appendChild(orow);
      var target = [words.join(' ')].concat(item.alt || []).map(norm);
      oclr.addEventListener('click', function(){
        tiles.slice().sort(function(a, b){ return a.getAttribute('data-pos') - b.getAttribute('data-pos'); })
          .forEach(function(t){ if(!t.disabled) pool.appendChild(t); });
        box.classList.remove('is-bad'); fb.className = 'qfb'; fb.innerHTML = '';
      });
      ochk.addEventListener('click', function(){
        if(pool.children.length){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Usa todas las fichas primero.</span>'; keepVisible(box); return; }
        var built = Array.prototype.map.call(line.children, function(t){ return t.textContent; }).join(' ');
        var ok = target.indexOf(norm(built)) >= 0;
        if(ok){ solve(built); tiles.forEach(function(t){ t.disabled = true; }); }
        feedback(box, fb, ok, item, item.show || words.join(' '), false);
        keepVisible(box);
      });
      if(solved){
        words.forEach(function(w, i){ var t = tiles[mix.indexOf(i)]; line.appendChild(t); t.disabled = true; });
        feedback(box, fb, true, item);
      }
    } else if(item.k === 'match'){
      /* Unir parejas (como "Match" del eWorkbook). */
      if(item.q) q.innerHTML = item.q;
      if(item.say) box.appendChild(playRow(item.say));
      var rights = seeded(item.pairs.map(function(p){ return p[1]; }), item.id);
      var mbox = el('div', 'mlist');
      var sels = item.pairs.map(function(p){
        var r = el('div', 'mrow');
        r.appendChild(el('span', 'mleft', esc(p[0])));
        var ms = selectOf(rights, 'qsel msel');
        ms.setAttribute('aria-label', 'Pareja de ' + p[0]);
        ms.addEventListener('change', function(){ r.classList.remove('ok', 'bad'); });
        r.appendChild(ms); mbox.appendChild(r);
        return { row: r, sel: ms, a: p[1] };
      });
      box.appendChild(mbox);
      var mrow = el('div', 'qrow');
      var mchk = el('button', 'qbtn', 'Revisar'); mchk.type = 'button';
      mrow.appendChild(mchk); box.appendChild(mrow);
      mchk.addEventListener('click', function(){
        if(sels.some(function(x){ return !x.sel.value; })){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Completa todas las parejas primero.</span>'; keepVisible(box); return; }
        var allOk = true;
        sels.forEach(function(x){ var good = x.sel.value === x.a; x.row.classList.toggle('ok', good); x.row.classList.toggle('bad', !good); if(!good) allOk = false; });
        if(allOk){ solve('ok'); sels.forEach(function(x){ x.sel.disabled = true; }); }
        feedback(box, fb, allOk, item, allOk ? '' : 'cambia las parejas marcadas en rojo', false);
        keepVisible(box);
      });
      if(solved){ sels.forEach(function(x){ x.sel.value = x.a; x.sel.disabled = true; x.row.classList.add('ok'); }); feedback(box, fb, true, item); }
    } else if(item.k === 'check'){
      /* Marcar todas las correctas (como "Check" del eWorkbook). */
      if(item.q) q.innerHTML = withBlank(item.q);
      if(item.say) box.appendChild(playRow(item.say));
      var copts = el('div', 'qopts');
      var cbtn = orderOpts(item).map(function(opt){
        var b = el('button', 'opt tog'); b.type = 'button'; b.textContent = opt; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function(){
          var on = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('sel', on); b.classList.remove('bad');
          box.classList.remove('is-bad'); fb.className = 'qfb'; fb.innerHTML = '';
        });
        copts.appendChild(b); return b;
      });
      box.appendChild(copts);
      var crow = el('div', 'qrow');
      var cchk = el('button', 'qbtn', 'Revisar'); cchk.type = 'button';
      crow.appendChild(cchk); box.appendChild(crow);
      cchk.addEventListener('click', function(){
        var picked = cbtn.filter(function(b){ return b.classList.contains('sel'); }).map(function(b){ return b.textContent; });
        if(!picked.length){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Marca por lo menos una opción.</span>'; keepVisible(box); return; }
        var ok = picked.length === item.a.length && picked.every(function(x){ return item.a.indexOf(x) >= 0; });
        cbtn.forEach(function(b){ if(b.classList.contains('sel') && item.a.indexOf(b.textContent) < 0) b.classList.add('bad'); });
        if(ok){ solve(picked.join('|')); cbtn.forEach(function(b){ b.disabled = true; if(b.classList.contains('sel')) b.classList.add('ok'); }); }
        feedback(box, fb, ok, item, item.a.join(', '), false);
        keepVisible(box);
      });
      if(solved){ cbtn.forEach(function(b){ b.disabled = true; if(item.a.indexOf(b.textContent) >= 0){ b.classList.add('sel', 'ok'); } }); feedback(box, fb, true, item); }
    } else {
      var input = el('input', 'qin');
      input.type = 'text';
      input.id = 'in-' + book.id + '-' + item.id;
      input.setAttribute('autocomplete', 'off');
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('spellcheck', 'false');
      input.setAttribute('aria-label', 'Tu respuesta');

      if(item.k === 'blank'){
        var parts = String(item.q).split('___');
        q.appendChild(document.createTextNode(parts[0]));
        input.classList.add('inline');
        q.appendChild(input);
        q.appendChild(document.createTextNode(parts[1] || ''));
      } else if(item.q){
        q.innerHTML = item.q;
      }

      if(item.say && item.k !== 'listen') box.appendChild(playRow(item.say));
      if(item.k === 'listen'){
        var lrow = el('div', 'qrow');
        var play = el('button', 'qbtn soft', ICON.play + ' Escuchar');
        play.type = 'button';
        play.addEventListener('click', function(){ speak(item.say, S.rate); });
        var slow = el('button', 'qbtn soft', 'Más lento');
        slow.type = 'button';
        slow.addEventListener('click', function(){ speak(item.say, 0.6); });
        lrow.appendChild(play);
        lrow.appendChild(slow);
        box.appendChild(lrow);
      }

      var row = el('div', 'qrow');
      if(item.k !== 'blank'){
        input.placeholder = item.ph || 'Escribe tu respuesta';
        row.appendChild(input);
      }
      var check = el('button', 'qbtn', 'Revisar');
      check.type = 'button';
      row.appendChild(check);
      box.appendChild(row);

      var doCheck = function(){
        var val = input.value;
        if(!val.trim()){
          fb.className = 'qfb show bad';
          fb.innerHTML = '<span class="fbt">Escribe una respuesta primero.</span>';
          keepVisible(box);
          return;
        }
        var v = norm(val);
        var ok = item.a.some(function(x){ return norm(x) === v; });
        if(ok) solve(val);
        feedback(box, fb, ok, item, item.show || item.a[0], false);
        keepVisible(box);
      };
      check.addEventListener('click', doCheck);
      input.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); doCheck(); } });

      if(solved){
        input.value = solved;
        feedback(box, fb, true, item);
      }
    }
    box.appendChild(fb);
    return box;
  }

  /* =========================================================
     CONTENIDO DE CADA LIBRO → bloques
     ========================================================= */
  function isReady(book){ return book.units.length > 0; }
  function unitReady(book, n){ return book.units.some(function(u){ return u.n === n; }); }

  function wireEn(root){
    var list = Array.prototype.slice.call(root.querySelectorAll('.en'));
    if(root.classList && root.classList.contains('en')) list.push(root);
    list.forEach(function(x){
      x.setAttribute('tabindex', '0');
      x.setAttribute('role', 'button');
      x.setAttribute('title', 'Escuchar');
    });
  }

  function makeBlocks(book, s, BS){
    var blocks = [];
    var hero = el('header', 'sec-hero');
    var code = '', tag = s.skill || '';
    if(s.type === 'opener'){ code = pad2(s.unit.n); tag = 'Inicio de unidad'; }
    else if(s.lesson && s.lesson.length <= 3){ code = s.lesson; }
    else if(s.lesson){ tag = s.lesson + (s.skill ? ' · ' + s.skill : ''); }
    hero.innerHTML = '<div class="hero-top">' + (code ? '<span class="hero-code">' + code + '</span>' : '') +
      (tag ? '<span class="hero-tag">' + tag + '</span>' : '') + '</div><h2>' + s.title + '</h2>';
    if(s.sets){ s.scoreEl = el('span', 'sec-score', ''); hero.appendChild(s.scoreEl); }
    blocks.push(hero);

    var tmp = el('div');
    tmp.innerHTML = s.html || '';
    var usedSets = false, usedCheck = false;

    function pushSets(){
      var n = 0;
      s.itemIds = [];
      s.sets.forEach(function(set){
        if(set.title){ var h = el('h4', 'set-title', set.title); h.setAttribute('data-keep', '1'); blocks.push(h); }
        if(set.note){ var p = el('p', 'snote', set.note); p.setAttribute('data-keep', '1'); blocks.push(p); }
        if(set.audio){
          var ab = el('div', 'aclip');
          ab.appendChild(el('span', 'aclip-t', set.audio.label || 'Audio de este ejercicio'));
          ab.appendChild(playRow(set.audio.say, 'Escuchar el audio'));
          blocks.push(ab);
        }
        if(set.bank){
          var wb = el('div', 'wbank', '<span class="wbt">' + (set.bankTitle || 'Palabras') + '</span>' +
            set.bank.map(function(w){ return '<span class="wbw">' + esc(w) + '</span>'; }).join(''));
          wb.setAttribute('data-keep', '1'); blocks.push(wb);
        }
        set.items.forEach(function(item){
          n++;
          s.itemIds.push(item.id);
          book.items.push({ id: item.id, unit: s.unit ? s.unit.n : 0 });
          blocks.push(renderItem(item, n, book, BS));
        });
      });
    }
    function pushChecklist(){
      s.checklist.forEach(function(txt, k){
        var key = s.id + '-c' + k;
        var lab = el('label', 'check-item');
        var cb = el('input');
        cb.type = 'checkbox';
        cb.id = 'chk-' + book.id + '-' + key;
        cb.checked = !!BS.checks[key];
        cb.addEventListener('change', function(){
          if(cb.checked) BS.checks[key] = 1; else delete BS.checks[key];
          save();
        });
        lab.setAttribute('for', cb.id);
        lab.appendChild(cb);
        lab.appendChild(el('span', null, txt));
        blocks.push(lab);
      });
    }

    Array.prototype.slice.call(tmp.children).forEach(function(ch){
      if(ch.hasAttribute('data-sets')){ usedSets = true; if(s.sets) pushSets(); }
      else if(ch.hasAttribute('data-checklist')){ usedCheck = true; if(s.checklist) pushChecklist(); }
      else blocks.push(ch);
    });
    if(s.sets && !usedSets) pushSets();
    if(s.checklist && !usedCheck) pushChecklist();

    blocks.forEach(function(b, i){
      b.setAttribute('data-sec', s.id);
      b.setAttribute('data-bi', String(i));
      /* cada fila, punto o línea lleva su número: las marcas se anclan a ellos */
      if(b.matches(SPLIT)) itemsOf(b).forEach(function(it, k){ it.setAttribute('data-ii', String(k)); });
      if(b.tagName === 'H3' || (b.tagName === 'P' && /:\s*$/.test(b.textContent))) b.setAttribute('data-keep', '1');
      wireEn(b);
    });
    return blocks;
  }

  function buildBook(book){
    if(book.built) return;
    book.built = true;
    var BS = bookState(book.id);
    book.items = [];
    book.sections = [];
    book.secById = {};
    book.units.sort(function(a, b){ return a.n - b.n; });
    book.intro.forEach(function(s){ s.unit = null; s.color = book.color; book.sections.push(s); });
    book.units.forEach(function(u){
      u.pages.forEach(function(s){ s.unit = u; s.color = u.color; book.sections.push(s); });
    });
    book.sections.forEach(function(s){
      book.secById[s.id] = s;
      s.blocks = makeBlocks(book, s, BS);
    });
  }

  /* =========================================================
     PAGINACIÓN: llenar páginas sin que nada se corte
     ========================================================= */
  var measureEl = document.getElementById('measure');
  var SPLIT = '.tbl-wrap, ul, ol, .vgrid, .dialog, .lessons, .skillgrid, .gloss, .email, .note, .reading';
  var QUOTES = [
    ['Practice makes progress.', 'La práctica te hace avanzar.'],
    ['Little by little, every day.', 'Poco a poco, cada día.'],
    ['Mistakes help you learn.', 'Los errores te ayudan a aprender.'],
    ['One page at a time.', 'Una página a la vez.'],
    ['You can do it!', '¡Tú puedes!'],
    ['Keep going!', '¡Sigue adelante!'],
    ['Every word counts.', 'Cada palabra cuenta.'],
    ['Learning is a journey.', 'Aprender es un viaje.']
  ];

  function over(c){ return c.scrollHeight > c.clientHeight + 1; }
  function hostOf(b){
    if(b.classList.contains('tbl-wrap')) return b.querySelector('tbody');
    if(b.classList.contains('email')) return b.querySelector('.ebody');
    if(b.classList.contains('reading')){
      if(b.hasAttribute('data-multi') || b.querySelectorAll(':scope > p').length > 1){ b.setAttribute('data-multi', '1'); return b; }
      return b.querySelector('p');
    }
    return b;
  }
  function itemsOf(b){
    var h = hostOf(b);
    return h ? Array.prototype.slice.call(h.children) : [];
  }
  function canSplit(b){ return !!(b.matches && b.matches(SPLIT) && itemsOf(b).length > 1); }
  function shellOf(b, cont){
    var s = b.cloneNode(true);
    var h = hostOf(s);
    while(h.firstChild) h.removeChild(h.firstChild);
    if(cont){
      s.setAttribute('data-cont', '1');
      var t = s.querySelector('.rtitle, .ehead');
      if(t) t.parentNode.removeChild(t);
    }
    return s;
  }
  function split(b, c){
    var items = itemsOf(b);
    var inline = hostOf(b).tagName === 'P';
    var first = shellOf(b, false);
    var fh = hostOf(first);
    c.appendChild(first);
    var k = 0;
    for(; k < items.length; k++){
      if(inline && k > 0) fh.appendChild(document.createTextNode(' '));
      var it = items[k].cloneNode(true);
      fh.appendChild(it);
      if(over(c)){ fh.removeChild(it); break; }
    }
    c.removeChild(first);
    if(k === 0 || k >= items.length) return null;
    if(b.classList.contains('note') && k === 1 && items[0].classList.contains('nt')) return null;
    if(b.classList.contains('reading') && k === 1 && items[0].classList.contains('rtitle')) return null;
    var rest = shellOf(b, true);
    var rh = hostOf(rest);
    for(var j = k; j < items.length; j++){
      if(inline && j > k) rh.appendChild(document.createTextNode(' '));
      rh.appendChild(items[j].cloneNode(true));
    }
    if(rest.hasAttribute('data-multi') && rest.querySelectorAll(':scope > p').length < 2) rest.removeAttribute('data-multi');
    if(b.tagName === 'OL'){
      var st = parseInt(b.getAttribute('start') || '1', 10);
      rest.setAttribute('start', String(st + k));
    }
    return { first: first, rest: rest };
  }
  function shrinkToFit(node, c){
    var z = clamp(Math.floor(c.clientHeight / c.scrollHeight * 100) / 100, 0.5, 1);
    node.style.zoom = String(z);
    var guard = 0;
    while(over(c) && z > 0.5 && guard++ < 8){ z = Math.round((z - 0.05) * 100) / 100; node.style.zoom = String(z); }
  }

  function paginate(book, L){
    var M = measureEl;
    M.className = 'measure' + (L.spread ? '' : ' single');
    M.style.width = L.pw + 'px';
    M.style.height = L.ph + 'px';
    M.style.setProperty('--pw', L.pw + 'px');
    M.style.setProperty('--ph', L.ph + 'px');
    M.style.setProperty('--fs', L.fs + 'px');
    M.innerHTML = '';
    var pages = [];
    var pg = null;
    book.unitStart = {};

    function side(){ return L.spread ? (pages.length % 2 === 0 ? 'pg-l' : 'pg-r') : 'pg-r'; }
    function shell(color, extra, unitN){
      var p = el('div', 'pg u ' + side() + (extra ? ' ' + extra : ''));
      p.style.setProperty('--u', color);
      p.unitN = unitN || 0;
      return p;
    }
    function commit(p){
      if(p.content){
        var c = p.content, last = c.lastElementChild;
        var used = last ? (last.offsetTop + last.offsetHeight - c.offsetTop) : 0;
        p.free = c.clientHeight ? 1 - used / c.clientHeight : 0;
      }
      if(p.parentNode === M) M.removeChild(p);
      pages.push(p);
    }
    function special(p){
      M.appendChild(p);
      var c = p.querySelector('.pg-content');
      if(c){ c.style.zoom = ''; if(over(c)) shrinkToFit(c, c); }
      commit(p);
    }
    function contentPage(sec){
      var p = shell(sec.color, '', sec.unit ? sec.unit.n : 0);
      var inn = el('div', 'pg-in');
      var a = sec.unit ? ('Unidad ' + sec.unit.n + ' · ' + sec.unit.title) : ('Libro ' + book.n + ' · ' + B.name);
      var bt = [sec.lesson, sec.skill].filter(Boolean).join(' · ') || strip(sec.title);
      inn.appendChild(el('div', 'pg-run', '<span class="run-a">' + a + '</span><span class="run-b">' + bt + '</span>'));
      var content = el('div', 'pg-content');
      inn.appendChild(content);
      inn.appendChild(el('div', 'pg-foot', '<span class="folio"></span>'));
      p.appendChild(inn);
      p.content = content;
      p.real = 0;
      p.sec = sec;
      M.appendChild(p);
      return p;
    }
    var curSec = null;
    function nextPage(){ commit(pg); pg = contentPage(curSec); }
    function place(block){
      var c = pg.content;
      c.appendChild(block);
      if(!over(c)){ if(!block.hasAttribute('data-keep')) pg.real++; return; }
      c.removeChild(block);
      if(canSplit(block)){
        var parts = split(block, c);
        if(parts){ c.appendChild(parts.first); pg.real++; nextPage(); place(parts.rest); return; }
      }
      if(pg.real === 0){
        c.appendChild(block);
        pg.real++;
        if(over(c)) shrinkToFit(block, c);
        return;
      }
      var carry = [];
      while(c.lastElementChild && c.lastElementChild.hasAttribute('data-keep')){
        carry.unshift(c.lastElementChild);
        c.removeChild(c.lastElementChild);
      }
      nextPage();
      carry.forEach(function(x){ pg.content.appendChild(x); });
      place(block);
    }
    function flow(sec){
      curSec = sec;
      var last = pages[pages.length - 1];
      /* si la página anterior de la misma unidad tiene bastante espacio libre, la sección empieza ahí */
      if(last && last.content && last.sec && last.sec.unit === sec.unit && sec.type !== 'opener' && last.free >= 0.4){
        pages.pop();
        M.appendChild(last);
        pg = last;
        sec.startPage = pages.length;
      } else {
        sec.startPage = pages.length;
        pg = contentPage(sec);
      }
      sec.blocks.forEach(function(b){ b.style.zoom = ''; place(b); });
      commit(pg);
      pg = null;
    }

    function named(p, key){ p.setAttribute('data-ak', key); return p; }
    special(titlePage(book, named(shell(book.color, 'pg-bleed'), 'title')));
    special(indexPage(book, named(shell(book.color, ''), 'index')));
    book.intro.forEach(flow);
    book.units.forEach(function(u, ui){
      if(L.spread && pages.length % 2 === 1) special(quotePage(named(shell(u.color, 'pg-bleed', u.n), 'quote-' + ui), ui));
      book.unitStart[u.n] = pages.length;
      var dv = named(shell(u.color, 'pg-bleed', u.n), 'div-' + u.n);
      dv.unitDivider = u.n;
      special(dividerPage(book, u, dv));
      u.pages.forEach(flow);
    });
    if(L.spread && pages.length % 2 === 1) special(quotePage(named(shell(book.color, 'pg-bleed'), 'quote-end'), book.units.length));

    pages.forEach(function(p, i){
      p.idx = i;
      var f = p.querySelector('.folio');
      if(f) f.textContent = String(i + 1);
    });
    book.pages = pages;
    book.layoutKey = L.key;
    // números de página en el índice
    var ix = pages[1];
    ix.querySelectorAll('[data-pgfor]').forEach(function(x){
      var v = x.getAttribute('data-pgfor').split(':');
      var pi = v[0] === 'unit' ? book.unitStart[v[1]] : (book.secById[v[1]] ? book.secById[v[1]].startPage : null);
      if(pi != null) x.textContent = 'p. ' + (pi + 1);
    });
    M.innerHTML = '';
  }

  /* páginas especiales */
  function titlePage(book, p){
    p.style.setProperty('--bk', book.color);
    p.style.setProperty('--bi', book.ink);
    var tiles = book.plan.map(function(u){
      return '<i class="' + (unitReady(book, u.n) ? 'on' : '') + '" style="--tc:' + u.color + '"></i>';
    }).join('');
    p.innerHTML =
      '<div class="tp">' +
        '<div class="tp-block">' +
          '<span class="tp-kicker">Libro ' + book.n + ' · Nivel ' + book.level + '</span>' +
          '<div class="tp-num">' + book.n + '</div>' +
          '<div class="tp-name">' + B.name + '</div>' +
          '<div class="tp-dots">' + tiles + '</div>' +
        '</div>' +
        '<div class="tp-body">' +
          '<p>Basado en ' + book.source + ' (American English): Student\'s Book y Workbook.</p>' +
          '<div class="prog"><div class="prog-top"><span>Tu progreso</span><span data-bookprog></span></div><div class="prog-track"><div class="prog-fill" data-bookbar style="width:0"></div></div></div>' +
          '<div class="tp-actions"><button class="cta" type="button" data-resume hidden>Continuar donde lo dejé</button></div>' +
          '<p>Pasa de página con los botones de abajo, la esquina de la hoja, la rueda del ratón, las flechas del teclado o deslizando el dedo.</p>' +
        '</div>' +
      '</div>';
    wireEn(p);
    return p;
  }
  function indexPage(book, p){
    var lines = book.intro.map(function(s){
      return '<button class="toc-line" type="button" data-goto="' + s.id + '"><span>' + s.title + '</span><span class="leader"></span><span class="pgn" data-pgfor="sec:' + s.id + '"></span></button>';
    }).join('');
    var cards = book.plan.map(function(u){
      var ready = unitReady(book, u.n);
      return '<button class="toc-card" type="button" style="--cc:' + u.color + '" ' + (ready ? 'data-goto-unit="' + u.n + '"' : 'disabled') + '>' +
        '<span class="tp-pg" ' + (ready ? 'data-pgfor="unit:' + u.n + '"' : '') + '>' + (ready ? '' : 'Pronto') + '</span>' +
        '<span class="tn">' + pad2(u.n) + '</span>' +
        '<span><b>' + u.title + '</b><span>' + u.es + '</span></span>' +
      '</button>';
    }).join('');
    p.innerHTML =
      '<div class="pg-in"><div class="pg-content">' +
        '<div class="toc-title"><h2>Índice</h2><span>Libro ' + book.n + ' · ' + book.level + '</span></div>' +
        '<div>' + lines + '</div>' +
        '<div class="toc-grid">' + cards + '</div>' +
      '</div><div class="pg-foot"><span class="folio"></span></div></div>';
    return p;
  }
  function dividerPage(book, u, p){
    var lessons = 0;
    u.pages.forEach(function(s){ if(s.lesson && /^\d[A-D]$/.test(s.lesson)) lessons++; });
    p.innerHTML =
      '<div class="dv">' +
        '<span class="dv-kicker">Unidad ' + u.n + '</span>' +
        '<span class="dv-side">Libro ' + book.n + ' · ' + u.title + '</span>' +
        '<div class="dv-num">' + pad2(u.n) + '</div>' +
        '<div class="dv-title">' + u.title + '</div>' +
        '<div class="dv-es">' + u.es + '</div>' +
        '<div class="dv-meta">' + (u.sb ? '<span>SB ' + u.sb + '</span>' : '') + (u.wb ? '<span>WB ' + u.wb + '</span>' : '') + '<span>Lecciones ' + u.n + 'A–' + u.n + 'D</span></div>' +
      '</div>';
    return p;
  }
  function quotePage(p, i){
    var q = QUOTES[i % QUOTES.length];
    p.innerHTML =
      '<div class="quote">' +
        '<span class="q-kicker">Frase para recordar</span>' +
        '<span class="q-mark">“</span>' +
        '<span class="q-en en noicon">' + q[0] + '</span>' +
        '<span class="q-es">' + q[1] + '</span>' +
        '<span class="q-tip">Tócala para escucharla y repítela en voz alta.</span>' +
      '</div>';
    wireEn(p);
    return p;
  }

  /* =========================================================
     LECTOR
     ========================================================= */
  var library = document.getElementById('library');
  var reader = document.getElementById('reader');
  var desk = document.getElementById('desk');
  var board = document.getElementById('board');
  var spreadEl = document.getElementById('spread');
  var slotL = document.getElementById('slotL');
  var slotR = document.getElementById('slotR');
  var leaf = document.getElementById('leaf');
  var leafFront = document.getElementById('leafFront');
  var leafBack = document.getElementById('leafBack');
  var cornerPrev = document.getElementById('cornerPrev');
  var cornerNext = document.getElementById('cornerNext');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var pagerText = document.getElementById('pagerText');
  var pagerFill = document.getElementById('pagerFill');
  var readerTitle = document.getElementById('readerTitle');
  var live = document.getElementById('live');

  var ringsEl = el('div', 'rings');
  spreadEl.appendChild(ringsEl);
  var tabsEl = el('div', 'tabs');
  board.appendChild(tabsEl);
  var tabEls = [];

  var R = { book: null, L: null, pos: 0, busy: false, finish: null };

  /* El libro se arma con páginas de ancho fijo (así el texto siempre queda igual y
     tus marcas coinciden con las palabras) y luego se escala para llenar la pantalla. */
  var stage = document.getElementById('stage');
  var dockWide = window.matchMedia ? window.matchMedia('(min-width: 761px)') : null;
  function computeLayout(){
    var dw = desk.clientWidth - 20, dh = desk.clientHeight - 10;
    var side = (!dockWide || dockWide.matches) ? 70 : 0;
    var aw = Math.max(160, dw - side * 2), ah = Math.max(160, dh);
    function fit(pw, pages, bd, extra, phMin, phMax, cap){
      var bw = pw * pages + bd * 2 + extra;
      var s = Math.min(aw / bw, cap);
      var ph = clamp(Math.floor((ah / s - bd * 2) / 20) * 20, phMin, phMax);
      s = Math.min(s, ah / (ph + bd * 2));
      return { s: s, ph: ph };
    }
    function make(spread, pw, ph, fs, bd, s){
      return { spread: spread, pw: pw, ph: ph, fs: fs, board: bd, scale: Math.round(s * 1000) / 1000,
        key: (spread ? 's' : 'p') + pw + 'x' + ph + '@' + fs };
    }
    var a = fit(540, 2, 12, 44, 520, 760, 1.25);
    if(a.s >= 0.8) return make(true, 540, a.ph, 15.5, 12, a.s);
    var b = fit(540, 1, 12, 0, 520, 780, 1.25);
    if(b.s >= 0.8) return make(false, 540, b.ph, 15.5, 12, b.s);
    var c = fit(380, 1, 7, 0, 360, 900, 1.3);
    return make(false, 380, c.ph, 15, 7, c.s);
  }
  function applyLayout(L){
    spreadEl.classList.toggle('single', !L.spread);
    board.style.setProperty('--board', L.board + 'px');
    spreadEl.style.setProperty('--pw', L.pw + 'px');
    spreadEl.style.setProperty('--ph', L.ph + 'px');
    spreadEl.style.setProperty('--fs', L.fs + 'px');
    ringsEl.innerHTML = '';
    [0.12, 0.19, 0.26, 0.74, 0.81, 0.88].forEach(function(f){
      var r = el('i', 'ring');
      r.style.top = Math.round(L.ph * f - 6) + 'px';
      ringsEl.appendChild(r);
    });
    var th = Math.floor(Math.min(48, (L.ph - 40) / 9 - 6));
    tabsEl.style.setProperty('--tabh', th + 'px');
    var bw = (L.spread ? L.pw * 2 : L.pw) + L.board * 2, bh = L.ph + L.board * 2;
    stage.style.width = Math.round(bw * L.scale) + 'px';
    stage.style.height = Math.round(bh * L.scale) + 'px';
    stage.style.marginRight = L.spread ? Math.round(44 * L.scale) + 'px' : '0';
    board.style.transform = 'scale(' + L.scale + ')';
  }

  function buildTabs(book){
    tabsEl.innerHTML = '';
    tabEls = [];
    var t0 = el('button', 'tab u', ICON.star);
    t0.type = 'button';
    t0.style.setProperty('--u', book.color);
    t0.setAttribute('data-page', '2');
    t0.setAttribute('data-unit', '0');
    t0.setAttribute('aria-label', 'Índice del libro');
    t0.title = 'Índice';
    tabsEl.appendChild(t0);
    tabEls.push(t0);
    book.plan.forEach(function(u){
      var t = el('button', 'tab u', String(u.n));
      t.type = 'button';
      t.style.setProperty('--u', u.color);
      t.setAttribute('data-unit', String(u.n));
      if(unitReady(book, u.n)){
        t.setAttribute('data-goto-unit', String(u.n));
        t.setAttribute('aria-label', 'Unidad ' + u.n + ': ' + u.title);
        t.title = 'Unidad ' + u.n + ' · ' + u.title;
      } else {
        t.disabled = true;
        t.setAttribute('aria-label', 'Unidad ' + u.n + ': próximamente');
        t.title = 'Unidad ' + u.n + ' · próximamente';
      }
      tabsEl.appendChild(t);
      tabEls.push(t);
    });
  }

  function step(){ return R.L.spread ? 2 : 1; }
  function align(i){ return R.L.spread ? i - (i % 2) : i; }

  function render(anim){
    var P = R.book.pages;
    slotL.innerHTML = '';
    slotR.innerHTML = '';
    if(R.L.spread){
      if(P[R.pos]) slotL.appendChild(P[R.pos]);
      if(P[R.pos + 1]) slotR.appendChild(P[R.pos + 1]);
    } else if(P[R.pos]){
      slotR.appendChild(P[R.pos]);
    }
    if(anim === 'jump' && !reduced){
      spreadEl.classList.remove('jump');
      void spreadEl.offsetWidth;
      spreadEl.classList.add('jump');
    }
    afterChange();
  }

  function captureMark(){
    if(!R.book || !R.book.pages) return null;
    var P = R.book.pages;
    for(var i = R.pos; i < Math.min(R.pos + step(), P.length); i++){
      var blk = P[i].querySelector('[data-sec]');
      if(blk) return { sec: blk.getAttribute('data-sec'), bi: blk.getAttribute('data-bi') };
      if(P[i].unitDivider) return { unit: P[i].unitDivider };
    }
    return null;
  }
  function findMark(book, mark){
    if(!mark || !book.pages) return 0;
    var P = book.pages;
    if(mark.sec){
      for(var i = 0; i < P.length; i++){
        if(P[i].querySelector('[data-sec="' + mark.sec + '"][data-bi="' + mark.bi + '"]')) return i;
      }
      if(book.secById[mark.sec]) return book.secById[mark.sec].startPage;
    }
    if(mark.unit && book.unitStart[mark.unit] != null) return book.unitStart[mark.unit];
    return 0;
  }

  function afterChange(){
    var P = R.book.pages, n = P.length;
    var first = R.pos + 1, last = Math.min(R.pos + step(), n);
    pagerText.textContent = (R.L.spread && last > first) ? ('Páginas ' + first + '–' + last + ' de ' + n) : ('Página ' + first + ' de ' + n);
    pagerFill.style.width = (last / n * 100) + '%';
    prevBtn.disabled = R.pos <= 0;
    nextBtn.disabled = R.pos + step() >= n;
    cornerPrev.disabled = prevBtn.disabled || !R.L.spread;
    cornerNext.disabled = nextBtn.disabled;
    var vis = (R.L.spread ? P[R.pos + 1] : null) || P[R.pos];
    var color = (vis && vis.style.getPropertyValue('--u')) || R.book.color;
    reader.style.setProperty('--u', color);
    var un = 0;
    for(var i = R.pos; i < last; i++){ if(P[i] && P[i].unitN){ un = P[i].unitN; break; } }
    tabEls.forEach(function(t){ t.classList.toggle('current', t.getAttribute('data-unit') === String(un)); });
    document.querySelectorAll('#tocBody .dlink').forEach(function(a){
      var pi = parseInt(a.getAttribute('data-page'), 10) - 1;
      a.classList.toggle('current', pi >= R.pos && pi < last);
    });
    var BS = bookState(R.book.id);
    BS.mark = R.pos === 0 ? null : captureMark();
    save();
    var resume = P[0].querySelector('[data-resume]');
    if(resume) resume.hidden = !BS.mark;
    live.textContent = pagerText.textContent;
    gotoInput.placeholder = String(first);
    if(MK) MK.onPages();
  }

  /* pasar página con animación */
  function turn(dir){
    if(R.busy && R.finish) R.finish();
    if(R.busy || !R.book) return;
    var P = R.book.pages;
    var np = R.pos + dir * step();
    if(np < 0 || np > P.length - 1) return;
    if(synth) synth.cancel();
    SFX.page();
    if(reduced){ R.pos = np; render(); return; }
    R.busy = true;
    leaf.className = 'leaf';
    leafFront.innerHTML = '';
    leafBack.innerHTML = '';
    var done;
    if(R.L.spread){
      if(dir > 0){
        var R0 = P[R.pos + 1], L1 = P[np], R1 = P[np + 1];
        slotR.innerHTML = '';
        if(R1) slotR.appendChild(R1);
        if(R0) leafFront.appendChild(R0);
        if(L1) leafBack.appendChild(L1);
        leaf.classList.add('to-left', 'go-next');
        slotR.classList.add('cast-out');
        done = function(){ slotL.innerHTML = ''; if(L1) slotL.appendChild(L1); };
      } else {
        var L0 = P[R.pos], Lp = P[np], Rp = P[np + 1];
        slotL.innerHTML = '';
        if(Lp) slotL.appendChild(Lp);
        if(L0) leafFront.appendChild(L0);
        if(Rp) leafBack.appendChild(Rp);
        leaf.classList.add('to-right', 'go-prev');
        slotL.classList.add('cast-out');
        done = function(){ slotR.innerHTML = ''; if(Rp) slotR.appendChild(Rp); };
      }
    } else {
      if(dir > 0){
        var cur = P[R.pos], nx = P[np];
        slotR.innerHTML = '';
        slotR.appendChild(nx);
        leafFront.appendChild(cur);
        leaf.classList.add('to-left', 'go-next', 'blank-back');
        slotR.classList.add('cast-out');
        done = function(){};
      } else {
        var pv = P[np];
        leafFront.appendChild(pv);
        leaf.classList.add('to-left', 'go-back', 'blank-back');
        done = function(){ slotR.innerHTML = ''; slotR.appendChild(pv); };
      }
    }
    leaf.hidden = false;
    R.pos = np;
    afterChange();
    var finished = false;
    function finish(e){
      if(e && e.target !== leaf) return;
      if(finished) return;
      finished = true;
      leaf.removeEventListener('animationend', finish);
      done();
      leaf.hidden = true;
      leaf.className = 'leaf';
      leafFront.innerHTML = '';
      leafBack.innerHTML = '';
      slotL.classList.remove('cast-out', 'cast-in');
      slotR.classList.remove('cast-out', 'cast-in');
      R.busy = false;
      R.finish = null;
    }
    R.finish = function(){ finish(); };
    leaf.addEventListener('animationend', finish);
    setTimeout(finish, 1400);
  }
  function goPage(idx, mode){
    if(!R.book) return;
    if(R.busy && R.finish) R.finish();
    var P = R.book.pages;
    idx = clamp(idx | 0, 0, P.length - 1);
    var np = align(idx);
    if(np === R.pos && mode !== 'force') return;
    var d = np - R.pos;
    if(mode !== 'force' && Math.abs(d) === step()){ turn(d > 0 ? 1 : -1); return; }
    R.pos = np;
    if(mode !== 'force') SFX.page();
    render(mode === 'force' ? null : 'jump');
  }
  function goSection(id){
    var s = R.book && R.book.secById[id];
    if(s){ closeDrawer(); goPage(s.startPage); }
  }
  function goUnit(n){
    if(R.book && R.book.unitStart[n] != null){ closeDrawer(); goPage(R.book.unitStart[n]); }
  }

  /* volver a medir si cambia el tamaño de la ventana */
  function relayout(force){
    if(!R.book || reader.hidden) return;
    var L = computeLayout();
    if(!force && R.L && L.key === R.L.key){ R.L = L; applyLayout(L); return; }
    if(R.busy && R.finish) R.finish();
    var mark = captureMark();
    R.L = L;
    applyLayout(L);
    paginate(R.book, L);
    R.pos = align(findMark(R.book, mark));
    render();
    buildToc(R.book);
    updateScores();
  }
  /* si una respuesta hace crecer el ejercicio y ya no cabe, se reacomoda el libro */
  var keepTimer = null;
  function keepVisible(node){
    clearTimeout(keepTimer);
    keepTimer = setTimeout(function(){
      var c = node.closest('.pg-content');
      if(!c || !R.book) return;
      if(!over(c)){ if(MK) MK.refresh(); return; }
      var focusId = document.activeElement && document.activeElement.id;
      if(R.busy && R.finish) R.finish();
      paginate(R.book, R.L);
      var P = R.book.pages, at = R.pos;
      for(var i = 0; i < P.length; i++){ if(P[i].contains(node)){ at = i; break; } }
      R.pos = align(at);
      render();
      buildToc(R.book);
      updateScores();
      if(focusId){ var f = document.getElementById(focusId); if(f) f.focus({ preventScroll: true }); }
    }, 40);
  }

  /* ---------- índice lateral ---------- */
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  var tocBtn = document.getElementById('tocBtn');
  var closeToc = document.getElementById('closeToc');
  var tocBody = document.getElementById('tocBody');
  var drawerSub = document.getElementById('drawerSub');
  var unitProg = {};
  var drawerOpen = false;
  drawer.inert = true;

  function tocLink(tag, title, pageIdx){
    var b = el('button', 'dlink');
    b.type = 'button';
    b.setAttribute('data-page', String(pageIdx + 1));
    b.innerHTML = '<span class="dtag">' + tag + '</span><span>' + title + '</span><span class="dn">' + (pageIdx + 1) + '</span>';
    return b;
  }
  function buildToc(book){
    tocBody.innerHTML = '';
    unitProg = {};
    drawerSub.textContent = 'Libro ' + book.n + ' · Nivel ' + book.level;
    var g = el('div', 'dgroup u');
    g.style.setProperty('--u', book.color);
    g.appendChild(el('div', 'dunit', '<span class="dot2">' + ICON.star + '</span><span class="dt"><b>' + B.name + '</b><span>Libro ' + book.n + ' · ' + book.source + '</span></span>'));
    g.appendChild(tocLink('', 'Página de título', 0));
    g.appendChild(tocLink('', 'Índice', 1));
    book.intro.forEach(function(s){ g.appendChild(tocLink(s.skill || '', s.title, s.startPage)); });
    tocBody.appendChild(g);
    book.plan.forEach(function(pu){
      var unit = book.units.filter(function(x){ return x.n === pu.n; })[0];
      var grp = el('div', 'dgroup u');
      grp.style.setProperty('--u', pu.color);
      if(unit){
        var row = el('div', 'dunit', '<span class="dot2">' + pu.n + '</span><span class="dt"><b>Unidad ' + pu.n + ' · ' + pu.title + '</b><span>' + pu.es + '</span></span>');
        var prog = el('span', 'dprog', '');
        row.appendChild(prog);
        unitProg[pu.n] = prog;
        grp.appendChild(row);
        grp.appendChild(tocLink('Portada', 'Unidad ' + pu.n, book.unitStart[pu.n]));
        unit.pages.forEach(function(s){
          grp.appendChild(tocLink(s.type === 'opener' ? 'Inicio' : (s.lesson || ''), s.type === 'opener' ? 'En esta unidad' : s.title, s.startPage));
        });
      } else {
        grp.appendChild(el('div', 'dunit locked', '<span class="dot2">' + pu.n + '</span><span class="dt"><b>Unidad ' + pu.n + ' · ' + pu.title + '</b><span>' + pu.es + ' · próximamente</span></span>' + ICON.lock));
      }
      tocBody.appendChild(grp);
    });
  }
  function openDrawer(){
    drawerOpen = true;
    scrim.hidden = false;
    drawer.inert = false;
    drawer.setAttribute('aria-hidden', 'false');
    tocBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function(){ scrim.classList.add('open'); drawer.classList.add('open'); });
    var cur = tocBody.querySelector('.dlink.current');
    if(cur) cur.scrollIntoView({ block: 'center' });
    setTimeout(function(){ closeToc.focus(); }, 60);
  }
  function closeDrawer(){
    if(!drawerOpen) return;
    drawerOpen = false;
    scrim.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    tocBtn.setAttribute('aria-expanded', 'false');
    drawer.inert = true;
    setTimeout(function(){ if(!drawerOpen) scrim.hidden = true; }, 260);
  }
  tocBtn.addEventListener('click', function(){ drawerOpen ? closeDrawer() : openDrawer(); });
  closeToc.addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);

  var rateNormal = document.getElementById('rateNormal');
  var rateSlow = document.getElementById('rateSlow');
  function paintRate(){
    rateNormal.classList.toggle('on', S.rate >= 0.85);
    rateSlow.classList.toggle('on', S.rate < 0.85);
  }
  rateNormal.addEventListener('click', function(){ S.rate = 0.9; save(); paintRate(); speak('This is the normal speed.'); });
  rateSlow.addEventListener('click', function(){ S.rate = 0.65; save(); paintRate(); speak('This is the slow speed.'); });
  paintRate();

  var resetBtn = document.getElementById('resetBtn');
  var armed = false;
  resetBtn.addEventListener('click', function(){
    if(!R.book) return;
    if(!armed){
      armed = true;
      resetBtn.textContent = '¿Seguro? Toca otra vez';
      resetBtn.classList.add('armed');
      setTimeout(function(){ armed = false; resetBtn.textContent = 'Reiniciar progreso'; resetBtn.classList.remove('armed'); }, 4000);
      return;
    }
    delete S.books[R.book.id];
    bookState(R.book.id).migrated = true;
    save();
    location.reload();
  });

  /* ---------- puntaje ---------- */
  function bookCounts(book){
    var BS = bookState(book.id), t = 0, d = 0;
    (book.items || []).forEach(function(it){ t++; if(BS.solved[it.id]) d++; });
    return { t: t, d: d };
  }
  function updateScores(){
    var total = 0, done = 0;
    B.libros.forEach(function(book){
      if(!book.built) return;
      var BS = bookState(book.id);
      var c = bookCounts(book);
      total += c.t; done += c.d;
      book.sections.forEach(function(s){
        if(s.scoreEl){
          var d = s.itemIds.filter(function(id){ return BS.solved[id]; }).length;
          s.scoreEl.textContent = d + ' de ' + s.itemIds.length + ' correctas';
        }
      });
      if(book.pages && book.pages[0]){
        var tx = book.pages[0].querySelector('[data-bookprog]');
        var bar = book.pages[0].querySelector('[data-bookbar]');
        if(tx) tx.textContent = c.d + ' de ' + c.t + ' ejercicios';
        if(bar) bar.style.width = (c.t ? c.d / c.t * 100 : 0) + '%';
      }
    });
    document.querySelectorAll('[data-score]').forEach(function(e){ e.textContent = done + '/' + total; });
    if(R.book){
      var BS2 = bookState(R.book.id), per = {};
      R.book.items.forEach(function(it){
        if(!per[it.unit]) per[it.unit] = { t: 0, d: 0 };
        per[it.unit].t++;
        if(BS2.solved[it.id]) per[it.unit].d++;
      });
      Object.keys(unitProg).forEach(function(n){
        var pu = per[n] || { t: 0, d: 0 };
        unitProg[n].textContent = pu.d + '/' + pu.t;
      });
    }
    renderInfoProgress();
  }

  /* ---------- abrir y cerrar un libro ---------- */
  var fontsReady = !(document.fonts && document.fonts.status !== 'loaded');
  function whenFonts(cb){
    if(fontsReady || !document.fonts){ cb(); return; }
    var called = false;
    function go(){ if(called) return; called = true; fontsReady = true; cb(); }
    document.fonts.ready.then(go);
    setTimeout(go, 1600);
  }
  if(document.fonts && !fontsReady){
    document.fonts.ready.then(function(){
      var wasReady = fontsReady;
      fontsReady = true;
      if(wasReady && R.book && !reader.hidden) relayout(true);
    });
  }

  function showScreen(which){
    var from = which === 'reader' ? library : reader;
    var to = which === 'reader' ? reader : library;
    from.hidden = true;
    from.classList.remove('fade-in', 'fade-out');
    to.hidden = false;
    to.classList.remove('fade-out');
    if(!reduced){ to.classList.remove('fade-in'); void to.offsetWidth; to.classList.add('fade-in'); }
  }

  function openBook(book, target){
    buildBook(book);
    R.book = book;
    readerTitle.innerHTML = '<b>' + B.name + '</b><span>Libro ' + book.n + ' · Nivel ' + book.level + '</span>';
    board.style.setProperty('--bk', book.color);
    buildTabs(book);
    showScreen('reader');
    document.title = 'Libro ' + book.n + ' · ' + B.name;
    try{ history.replaceState(null, '', '#libro-' + book.id); }catch(e){}
    whenFonts(function(){
      var L = computeLayout();
      R.L = L;
      applyLayout(L);
      if(book.layoutKey !== L.key) paginate(book, L);
      var idx = 0;
      if(target && target.unit) idx = book.unitStart[target.unit] || 0;
      else if(target && target.sec && book.secById[target.sec]) idx = book.secById[target.sec].startPage;
      else if(target && target.index) idx = 1;
      else idx = findMark(book, bookState(book.id).mark);
      R.pos = align(idx);
      render();
      buildToc(book);
      updateScores();
    });
  }
  function closeBook(){
    if(MK) MK.close();
    closeDrawer();
    if(R.busy && R.finish) R.finish();
    if(synth) synth.cancel();
    SFX.cover();
    showScreen('library');
    document.title = B.name + ' · Biblioteca';
    try{ history.replaceState(null, '', '#biblioteca'); }catch(e){}
    layoutShelf();
    renderInfo();
    var b = shelfItems[sel];
    if(b && b.classList.contains('opening')){
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ b.classList.remove('opening'); }); });
    }
  }
  document.getElementById('backBtn').addEventListener('click', closeBook);

  /* =========================================================
     BIBLIOTECA (estante 3D)
     ========================================================= */
  var shelfEl = document.querySelector('.shelf');
  var shelfVp = document.getElementById('shelfViewport');
  var shelfRow = document.getElementById('shelfRow');
  var shelfPrev = document.getElementById('shelfPrev');
  var shelfNext = document.getElementById('shelfNext');
  var dotsEl = document.getElementById('shelfDots');
  var info = document.getElementById('bookInfo');
  var shelfItems = [];
  var dotEls = [];
  var sel = clamp(S.shelf | 0, 0, B.libros.length - 1);
  var opening = false;
  var swipedAt = 0;
  var bookendL = el('div', 'bookend');
  var bookendR = el('div', 'bookend');

  function coverHTML(book){
    var tiles = book.plan.map(function(u){
      return '<i class="' + (unitReady(book, u.n) ? 'on' : '') + '" style="--tc:' + u.color + '"></i>';
    }).join('');
    return '<span class="cv-top">' + B.name + '</span>' +
      (isReady(book) ? '' : '<span class="cv-ribbon">Próximamente</span>') +
      '<span class="cv-num"><small>Libro</small>' + book.n + '</span>' +
      '<span class="cv-tiles">' + tiles + '</span>' +
      '<span class="cv-foot"><span>' + book.source.replace('Personal Best ', 'PB ') + '</span><span class="cv-level">' + book.level + '</span></span>';
  }
  function buildShelf(){
    shelfRow.appendChild(bookendL);
    shelfRow.appendChild(bookendR);
    B.libros.forEach(function(book, i){
      var b = el('button', 'b3d');
      b.type = 'button';
      b.style.setProperty('--bk', book.color);
      b.style.setProperty('--bi', book.ink);
      b.setAttribute('aria-label', 'Libro ' + book.n + ', nivel ' + book.level + (isReady(book) ? '' : ', próximamente'));
      b.innerHTML =
        '<div class="b3d-body">' +
          '<div class="b3d-face b3d-back"></div>' +
          '<div class="b3d-face b3d-pages"></div>' +
          '<div class="b3d-face b3d-top"></div>' +
          '<div class="b3d-face b3d-spine"><span class="sp-band"></span><span class="sp-title">' + B.name + '</span><span class="sp-level">' + book.level + '</span><span class="sp-num">' + book.n + '</span></div>' +
          '<div class="b3d-face b3d-inside">' + B.name + '<br>Libro ' + book.n + '</div>' +
          '<div class="b3d-cover"><div class="cv-out">' + coverHTML(book) + '</div><div class="cv-in"></div></div>' +
        '</div>';
      b.addEventListener('click', function(e){
        e.stopPropagation();
        if(Date.now() - swipedAt < 350) return;      /* fue un deslizamiento, no un toque */
        if(i === sel) openFromShelf(null);
        else select(i);
      });
      shelfRow.appendChild(b);
      shelfItems.push(b);

      var d = el('button', 'dot');
      d.type = 'button';
      d.style.setProperty('--dc', book.color);
      d.setAttribute('aria-label', 'Libro ' + book.n);
      d.addEventListener('click', function(){ select(i); });
      dotsEl.appendChild(d);
      dotEls.push(d);
    });
  }
  function layoutShelf(){
    if(library.hidden) return;
    var vw = shelfVp.clientWidth;
    var W = clamp(Math.round(vw * 0.23), 140, 212);
    var H = Math.round(W * 1.42);
    var T = Math.round(W * 0.27);
    shelfEl.style.setProperty('--w', W + 'px');
    shelfEl.style.setProperty('--h', H + 'px');
    shelfEl.style.setProperty('--t', T + 'px');
    var gap = 16, extra = Math.round(W * 0.24);
    var x = 0, centers = [];
    shelfItems.forEach(function(b, i){
      var f = (i === sel) ? W + extra * 2 : T;
      centers.push(x + f / 2);
      x += f + gap;
    });
    var total = x - gap;
    var off = vw / 2 - centers[sel];
    shelfItems.forEach(function(b, i){
      b.style.left = (off + centers[i] - W / 2) + 'px';
      b.classList.toggle('sel', i === sel);
      b.setAttribute('aria-current', i === sel ? 'true' : 'false');
    });
    bookendL.style.left = (off - 30) + 'px';
    bookendR.style.left = (off + total + 14) + 'px';
    dotEls.forEach(function(d, i){ d.classList.toggle('on', i === sel); d.setAttribute('aria-selected', i === sel ? 'true' : 'false'); });
    shelfPrev.disabled = sel === 0;
    shelfNext.disabled = sel === B.libros.length - 1;
  }
  function select(i){
    i = clamp(i, 0, B.libros.length - 1);
    if(i === sel || opening) return;
    SFX.slide();
    sel = i;
    S.shelf = sel;
    save();
    layoutShelf();
    renderInfo();
  }
  function renderInfo(){
    var book = B.libros[sel];
    var ready = isReady(book);
    info.style.setProperty('--u', book.color);
    var BS = bookState(book.id);
    var chips = book.plan.map(function(u){
      var r = unitReady(book, u.n);
      return '<button class="chip" type="button" style="--cc:' + u.color + '" ' + (r ? 'data-open-unit="' + u.n + '"' : 'disabled') + '>' +
        '<span class="cn">' + u.n + '</span>' +
        '<span class="ct"><b>' + u.title + '</b><span>' + u.es + (r ? '' : ' · pronto') + '</span></span>' +
      '</button>';
    }).join('');
    var actions = ready
      ? '<div class="prog"><div class="prog-top"><span>Tu progreso</span><span data-infoprog></span></div><div class="prog-track"><div class="prog-fill" data-infobar style="width:0"></div></div></div>' +
        '<div class="info-actions"><button class="cta" type="button" data-open-book>' + (BS.mark ? 'Continuar leyendo' : 'Abrir el libro') + '</button>' +
        '<button class="cta ghost" type="button" data-open-index>Ver el índice</button></div>'
      : '<p class="info-note">Este libro todavía no está preparado. Cuando termines el Libro 1, pídele a Claude que lo arme con sus 8 unidades.</p>';
    info.innerHTML =
      '<div class="info-head">' +
        '<span class="badge solid">Libro ' + book.n + ' · Nivel ' + book.level + '</span>' +
        '<h2>' + B.name + '</h2>' +
        '<p>Basado en ' + book.source + '. 8 unidades' + (ready ? ': ' + book.units.length + ' listas para estudiar.' : '.') + '</p>' +
        actions +
      '</div>' +
      '<div class="chips" aria-label="Unidades del libro ' + book.n + '">' + chips + '</div>';
    renderInfoProgress();
  }
  function renderInfoProgress(){
    var book = B.libros[sel];
    if(!book || !book.built) return;
    var c = bookCounts(book);
    var tx = info.querySelector('[data-infoprog]');
    var bar = info.querySelector('[data-infobar]');
    if(tx) tx.textContent = c.d + ' de ' + c.t + ' ejercicios';
    if(bar) bar.style.width = (c.t ? c.d / c.t * 100 : 0) + '%';
  }
  function openFromShelf(target){
    var book = B.libros[sel];
    if(!isReady(book)){ toast('El Libro ' + book.n + ' estará disponible más adelante.'); return; }
    if(opening) return;
    opening = true;
    SFX.cover();
    var b = shelfItems[sel];
    if(reduced){ opening = false; openBook(book, target); return; }
    b.classList.add('opening');
    setTimeout(function(){
      library.classList.add('fade-out');
      setTimeout(function(){ opening = false; openBook(book, target); }, 300);
    }, 650);
  }

  shelfPrev.addEventListener('click', function(){ select(sel - 1); });
  shelfNext.addEventListener('click', function(){ select(sel + 1); });
  (function(){
    var sx = 0, sy = 0, down = false;
    shelfVp.addEventListener('pointerdown', function(e){ down = true; sx = e.clientX; sy = e.clientY; });
    shelfVp.addEventListener('pointerup', function(e){
      if(!down) return;
      down = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if(Math.abs(dx) > 50 && Math.abs(dy) < 60){ swipedAt = Date.now(); select(sel + (dx < 0 ? 1 : -1)); }
    });
    shelfVp.addEventListener('pointercancel', function(){ down = false; });
    /* un toque en el hueco entre dos lomos elige el libro más cercano */
    shelfVp.addEventListener('click', function(e){
      if(Date.now() - swipedAt < 350 || opening) return;
      var best = -1, bestD = Infinity;
      shelfItems.forEach(function(b, i){
        var face = b.querySelector(i === sel ? '.cv-out' : '.b3d-spine');
        var r = face.getBoundingClientRect();
        if(e.clientY < r.top - 12 || e.clientY > r.bottom + 12) return;
        var dd = e.clientX < r.left ? r.left - e.clientX : (e.clientX > r.right ? e.clientX - r.right : 0);
        if(dd < bestD){ bestD = dd; best = i; }
      });
      if(best >= 0 && bestD <= 14 && best !== sel) select(best);
    });
    /* rueda del ratón (arriba/abajo o de lado) y trackpad: mueven los libros */
    var wheelAcc = 0, wheelLast = 0;
    shelfEl.addEventListener('wheel', function(e){
      var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if(!d) return;
      e.preventDefault();
      if(e.deltaMode === 1) d *= 40;
      else if(e.deltaMode === 2) d *= 400;
      var now = Date.now();
      if(now - wheelLast > 600) wheelAcc = 0;
      wheelAcc += d;
      if(now - wheelLast < 260) return;
      if(Math.abs(wheelAcc) >= 40){
        select(sel + (wheelAcc > 0 ? 1 : -1));
        wheelAcc = 0;
        wheelLast = now;
      }
    }, { passive: false });
  })();

  /* =========================================================
     MARCAS (lápiz, marcador, figuras, post-its, texto) → js/marcas.js
     ========================================================= */
  var MK = window.MarcasLibro ? window.MarcasLibro({
    R: R, S: S, save: save, toast: toast, el: el, clamp: clamp,
    spread: spreadEl, slots: [slotL, slotR], reader: reader,
    step: step, goPage: function(i){ goPage(i); }
  }) : null;

  /* ---------- ir a una página escribiendo su número ---------- */
  var gotoForm = document.getElementById('gotoForm');
  var gotoInput = document.getElementById('gotoInput');
  function flashPage(i){
    setTimeout(function(){
      var p = R.book && R.book.pages[i];
      if(!p || !p.parentNode || !p.parentNode.classList.contains('slot')) return;
      var f = el('div', 'pg-flash');
      p.appendChild(f);
      setTimeout(function(){ f.remove(); }, 1500);
    }, reduced ? 30 : 720);
  }
  gotoInput.addEventListener('input', function(){
    var v = gotoInput.value.replace(/\D/g, '').slice(0, 4);
    if(v !== gotoInput.value) gotoInput.value = v;
  });
  gotoInput.addEventListener('focus', function(){ gotoInput.select(); });
  gotoForm.addEventListener('submit', function(e){
    e.preventDefault();
    if(!R.book || !R.book.pages) return;
    var max = R.book.pages.length;
    var n = parseInt(gotoInput.value, 10);
    if(!n || n < 1 || n > max){
      toast(gotoInput.value ? 'Este libro tiene páginas del 1 al ' + max + '.' : 'Escribe el número de la página (del 1 al ' + max + ').');
      gotoInput.focus();
      return;
    }
    gotoInput.value = '';
    gotoInput.blur();
    goPage(n - 1);
    flashPage(n - 1);
  });

  /* =========================================================
     EVENTOS GENERALES
     ========================================================= */
  prevBtn.addEventListener('click', function(){ turn(-1); });
  nextBtn.addEventListener('click', function(){ turn(1); });
  cornerPrev.addEventListener('click', function(){ turn(-1); });
  cornerNext.addEventListener('click', function(){ turn(1); });

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && drawerOpen){ closeDrawer(); return; }
    var t = e.target;
    var inField = t && t.closest && t.closest('input, textarea, select');
    if((e.key === 'Enter' || e.key === ' ') && t && t.classList && t.classList.contains('en')){
      e.preventDefault();
      speak(t.getAttribute('data-say') || t.textContent, S.rate, t);
      return;
    }
    if(inField || drawerOpen) return;
    if(!reader.hidden){
      if(e.key === 'ArrowRight'){ e.preventDefault(); turn(1); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); turn(-1); }
    } else if(!library.hidden){
      if(e.key === 'ArrowRight'){ e.preventDefault(); select(sel + 1); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); select(sel - 1); }
    }
  });

  /* rueda del ratón en el libro: hacia abajo pasa a la página siguiente, hacia arriba regresa */
  (function(){
    var acc = 0, lastTurn = 0, lastEvt = 0, armed = true;
    desk.addEventListener('wheel', function(e){
      if(reader.hidden || drawerOpen || !R.book) return;
      var d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if(!d) return;
      e.preventDefault();
      if(e.deltaMode === 1) d *= 40;
      else if(e.deltaMode === 2) d *= 400;
      var now = Date.now();
      if(now - lastEvt >= 150) { armed = true; acc = 0; }
      lastEvt = now;
      if(!armed && now - lastTurn >= 650) armed = true;
      if(!armed) return;
      acc += d;
      if(Math.abs(acc) >= 50){
        turn(acc > 0 ? 1 : -1);
        acc = 0;
        armed = false;
        lastTurn = now;
      }
    }, { passive: false });
  })();

  (function(){
    var sx = 0, sy = 0, st = 0, ok = false;
    spreadEl.addEventListener('touchstart', function(e){
      if(e.touches.length !== 1){ ok = false; return; }
      var t = e.touches[0];
      sx = t.clientX; sy = t.clientY; st = Date.now();
      ok = !e.target.closest('input, textarea, .tbl-wrap, .ao, .ao-sel') && !(MK && MK.drawing());
    }, { passive: true });
    spreadEl.addEventListener('touchend', function(e){
      if(!ok) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if(Math.abs(dx) > 60 && Math.abs(dy) < 60 && Date.now() - st < 700) turn(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  document.addEventListener('click', function(e){
    var t = e.target;
    if(t.closest('[data-sound-toggle]')){
      S.sound = !S.sound;
      save();
      applySound();
      if(S.sound){ SFX.unlock(); setTimeout(function(){ SFX.page(); }, 60); }
      return;
    }
    if(t.closest('[data-theme-toggle]')){
      S.theme = S.theme === 'dark' ? 'light' : 'dark';
      save();
      applyTheme();
      return;
    }
    var say = t.closest('.en');
    if(say){ speak(say.getAttribute('data-say') || say.textContent, S.rate, say); return; }
    var all = t.closest('.sayall');
    if(all && R.book){
      var id = all.getAttribute('data-dlg');
      var lines = [];
      R.book.pages.forEach(function(p){
        p.querySelectorAll('.dialog[data-dlg="' + id + '"] .en').forEach(function(x){ lines.push(x); });
      });
      speakList(lines);
      return;
    }
    var pg = t.closest('[data-page]');
    if(pg && R.book){ closeDrawer(); goPage(parseInt(pg.getAttribute('data-page'), 10) - 1); return; }
    var gu = t.closest('[data-goto-unit]');
    if(gu && R.book && !reader.hidden){ goUnit(parseInt(gu.getAttribute('data-goto-unit'), 10)); return; }
    var gs = t.closest('[data-goto]');
    if(gs && R.book){ e.preventDefault(); goSection(gs.getAttribute('data-goto')); return; }
    if(t.closest('[data-resume]') && R.book){ goPage(findMark(R.book, bookState(R.book.id).mark)); return; }
    if(t.closest('[data-open-book]')){ openFromShelf(null); return; }
    if(t.closest('[data-open-index]')){ openFromShelf({ index: true }); return; }
    var ou = t.closest('[data-open-unit]');
    if(ou){ openFromShelf({ unit: parseInt(ou.getAttribute('data-open-unit'), 10) }); return; }
  });

  var resizeTimer = null;
  window.addEventListener('resize', function(){
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function(){
      if(!reader.hidden) relayout(false);
      else layoutShelf();
    }, 180);
  });

  /* acceso para revisar el libro desde la consola del navegador */
  window.InglesDesdeCero = { estado: R, irAPagina: function(i){ goPage(i, 'force'); }, rehacer: function(){ relayout(true); }, sonido: SFX, marcas: MK };

  /* =========================================================
     INICIO
     ========================================================= */
  B.libros.forEach(function(book){ if(isReady(book)) buildBook(book); });
  buildShelf();
  updateScores();
  var h = (location.hash || '').replace('#', '');
  var m = /^libro-(\d+)$/.exec(h);
  if(m && B.libro(m[1]) && isReady(B.libro(m[1]))){
    sel = B.libros.indexOf(B.libro(m[1]));
    library.hidden = true;
    openBook(B.libro(m[1]), null);
  } else {
    layoutShelf();
    renderInfo();
    whenFonts(layoutShelf);
  }
})();
