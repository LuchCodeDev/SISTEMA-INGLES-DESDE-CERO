/* =========================================================
   Sonidos del libro
   Se crean con Web Audio, sin archivos de audio.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var S = IDC.estado.S;
  var ICON = IDC.util.ICON;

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

  /* lo que este módulo ofrece a los demás */
  IDC.sonidos = {
    SFX: SFX, applySound: applySound
  };
})(window.IDC);
