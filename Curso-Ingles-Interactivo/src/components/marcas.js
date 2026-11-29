/* =========================================================
   Inglés desde Cero · marcas en el libro
   Lápiz, marcador, borrador, figuras (círculo y cuadrado),
   post-its y cuadros de texto. Deshacer, rehacer y borrar.

   Todo se guarda en este navegador (localStorage).
   Cada marca se "ancla" al párrafo, fila o ejercicio que tiene
   debajo: si las páginas se reacomodan, la marca viaja con él.
   ========================================================= */
window.MarcasLibro = function(api){
  'use strict';
  var R = api.R, S = api.S, clamp = api.clamp, el = api.el;
  var spreadEl = api.spread, readerEl = api.reader;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var KEY = 'inglesDesdeCero.marcas.v1';

  /* ---------- colores y medidas ---------- */
  var PEN_COLORS = [['ink', 'Tinta'], ['#2563EB', 'Azul'], ['#E5484D', 'Rojo'], ['#16A34A', 'Verde'], ['#8B5CF6', 'Morado'], ['#F97316', 'Naranja']];
  var MK_COLORS = [['#FFD43B', 'Amarillo'], ['#69DB7C', 'Verde'], ['#FF8CC6', 'Rosa'], ['#74C0FC', 'Celeste'], ['#FFA94D', 'Naranja']];
  var NOTE_COLORS = { y: ['#FFE066', 'Amarillo'], p: ['#FFB3D1', 'Rosa'], b: ['#A5D8FF', 'Celeste'] };
  var NOTE_SIZE = { sq: [150, 150, 'Cuadrado'], rc: [180, 76, 'Rectangular'] };
  var MK_TIPS = { thin: 9, thick: 20 };
  var ER_SIZES = [[7, 'Pequeño'], [14, 'Mediano'], [26, 'Grande']];
  var DEF = {
    pen: { c: 'ink', sw: 3 },
    mk: { c: '#FFD43B', tip: 'thick' },
    er: { r: 14 },
    sh: { k: 'ell', c: '#E5484D', sw: 3 },
    nt: { c: 'y', k: 'sq' },
    tx: { c: 'ink', fs: 18 }
  };
  function fill(t, d){
    Object.keys(d).forEach(function(k){
      if(d[k] && typeof d[k] === 'object') t[k] = fill(t[k] && typeof t[k] === 'object' ? t[k] : {}, d[k]);
      else if(t[k] == null) t[k] = d[k];
    });
    return t;
  }
  var O = S.ink = fill(S.ink && typeof S.ink === 'object' ? S.ink : {}, DEF);

  /* ---------- íconos ---------- */
  function ic(d, extra){ return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (extra || '') + (d ? '<path d="' + d + '"/>' : '') + '</svg>'; }
  var ICON = {
    sel: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.2 3.6l12.3 7.9-5.4 1.4 3 5.6-2.6 1.4-3-5.7-4.2 3.6z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    pen: ic('M14.6 5.6l3.8 3.8M4.5 19.5l1.1-4.6L15.4 5.1a1.8 1.8 0 012.6 0l1 1a1.8 1.8 0 010 2.6L9.1 18.4z'),
    mk: ic('M10.6 14.6l-3.2-3.2 7.8-7.4a1.6 1.6 0 012.3 0l.9.9a1.6 1.6 0 010 2.3zM7.4 11.4l-2.2 4.4 3 3 4.4-2.2', '<path d="M3.5 21h8" stroke-width="2.6"/>'),
    er: ic('M8.6 19.5h11M4.2 14.5l8.6-8.6a2 2 0 012.8 0l3.1 3.1a2 2 0 010 2.8l-7.7 7.7H8.6l-4.4-4.2a.6.6 0 010-.8zM9.2 9.5l5.4 5.4'),
    sh: ic('', '<circle cx="9" cy="9" r="5.4"/><rect x="11.2" y="11.2" width="9.4" height="9.4" rx="2"/>'),
    nt: ic('M5 4h14a1 1 0 011 1v9l-6 6H5a1 1 0 01-1-1V5a1 1 0 011-1zM14 20v-5a1 1 0 011-1h5'),
    tx: ic('M5 7.5V5h14v2.5M12 5v14M9 19h6'),
    undo: ic('M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 010 11H11'),
    redo: ic('M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 000 11H13'),
    trash: ic('M4 7h16M10 11v6M14 11v6M5.6 7l1 12.2a2 2 0 002 1.8h6.8a2 2 0 002-1.8l1-12.2M9 7V4.6A1.6 1.6 0 0110.6 3h2.8A1.6 1.6 0 0115 4.6V7'),
    grip: '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><g fill="currentColor"><circle cx="3" cy="3" r="1.2"/><circle cx="9" cy="3" r="1.2"/><circle cx="3" cy="9" r="1.2"/><circle cx="9" cy="9" r="1.2"/></g></svg>'
  };

  /* ---------- guardado ---------- */
  var store = {};
  try{ store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }catch(e){ store = {}; }
  var saveTimer = null, saveWarned = false;
  function persist(){ clearTimeout(saveTimer); saveTimer = setTimeout(flush, 300); }
  function flush(){
    clearTimeout(saveTimer);
    saveTimer = null;
    try{ localStorage.setItem(KEY, JSON.stringify(store)); saveWarned = false; }
    catch(e){
      if(!saveWarned){ saveWarned = true; api.toast('No se pudieron guardar tus marcas: el navegador no tiene más espacio.'); }
    }
  }
  window.addEventListener('pagehide', flush);
  window.addEventListener('beforeunload', flush);
  document.addEventListener('visibilitychange', function(){ if(document.hidden) flush(); });

  function data(){
    var id = R.book.id, d = store[id];
    if(!d || !Array.isArray(d.items)) d = store[id] = { items: [], z: 0, n: 0 };
    return d;
  }
  function newId(){
    var d = data();
    d.n = (d.n || 0) + 1;
    return 'm' + Date.now().toString(36) + '-' + d.n.toString(36);
  }
  function nextZ(){ var d = data(); d.z = (d.z || 0) + 1; return d.z; }
  function getObj(id){
    var it = data().items;
    for(var i = 0; i < it.length; i++) if(it[i].id === id) return it[i];
    return null;
  }
  function setObj(id, v){
    var it = data().items;
    for(var i = 0; i < it.length; i++){
      if(it[i].id === id){ if(v) it[i] = v; else it.splice(i, 1); return; }
    }
    if(v) it.push(v);
  }
  function copy(o){ return o ? JSON.parse(JSON.stringify(o)) : null; }
  function r1(v){ return Math.round(v * 10) / 10; }
  function col(c){ return c === 'ink' ? 'var(--ink)' : c; }
  function isShape(o){ return o.t === 'rect' || o.t === 'ell'; }
  function isStroke(o){ return o.t === 'pen' || o.t === 'mk'; }

  /* ---------- deshacer / rehacer (por libro, mientras la página esté abierta) ---------- */
  var hist = {};
  function H(){ var id = R.book.id; return hist[id] || (hist[id] = { u: [], r: [] }); }
  function commit(ch){
    ch = ch.filter(function(c){ return JSON.stringify(c.prev) !== JSON.stringify(c.next); });
    if(!ch.length) return;
    var h = H();
    h.u.push(ch);
    if(h.u.length > 150) h.u.shift();
    h.r = [];
    persist();
    paintDock();
  }
  function applyCh(ch, back){ ch.forEach(function(c){ setObj(c.id, copy(back ? c.prev : c.next)); }); }
  function undo(){
    if(!R.book) return;
    blurText();
    var h = H(), ch = h.u.pop();
    if(!ch){ api.toast('No hay nada para deshacer.'); return; }
    applyCh(ch, true);
    h.r.push(ch);
    afterHist(ch, true);
  }
  function redo(){
    if(!R.book) return;
    blurText();
    var h = H(), ch = h.r.pop();
    if(!ch){ api.toast('No hay nada para rehacer.'); return; }
    applyCh(ch, false);
    h.u.push(ch);
    afterHist(ch, false);
  }
  function afterHist(ch, back){
    sel = null;
    persist();
    var vis = visibleIdx(), target = null, seen = false;
    ch.forEach(function(c){
      var o = (back ? c.prev : c.next) || (back ? c.next : c.prev);
      if(!o) return;
      var i = pageOfObj(o);
      if(vis[i]) seen = true;
      else if(target == null) target = i;
    });
    paintVisible();
    paintDock();
    if(flyOpen) renderFly();
    if(!seen && target != null) api.goPage(target);
  }

  /* =========================================================
     ANCLAS: cada marca recuerda el bloque que tiene debajo
     ========================================================= */
  var IX = {}, IXpages = null;
  function keyOf(e){
    var ii = e.getAttribute('data-ii');
    if(ii != null){
      var b = e.closest('[data-sec]');
      if(b) return 'i:' + b.getAttribute('data-sec') + '|' + b.getAttribute('data-bi') + '|' + ii;
    }
    return 'b:' + e.getAttribute('data-sec') + '|' + e.getAttribute('data-bi') + (e.hasAttribute('data-cont') ? '|c' : '');
  }
  function reindex(){
    IX = {};
    IXpages = R.book && R.book.pages;
    if(!IXpages) return;
    IXpages.forEach(function(p, i){
      var ak = p.getAttribute('data-ak');
      if(ak && IX['p:' + ak] == null) IX['p:' + ak] = i;
      p.querySelectorAll('[data-sec], [data-ii]').forEach(function(e){
        var k = keyOf(e);
        if(IX[k] == null) IX[k] = i;
      });
    });
  }
  function ensureIndex(){ if(R.book && IXpages !== R.book.pages) reindex(); }
  function esc(v){ return window.CSS && CSS.escape ? CSS.escape(v) : String(v).replace(/["\\]/g, '\\$&'); }
  function findIn(pg, key){
    var kind = key.slice(0, 2);
    if(kind === 'p:') return pg.getAttribute('data-ak') === key.slice(2) ? pg : null;
    if(kind === 'n:') return null;
    var parts = key.slice(2).split('|');
    var base = '[data-sec="' + esc(parts[0]) + '"][data-bi="' + esc(parts[1]) + '"]';
    if(kind === 'i:') return pg.querySelector(base + ' [data-ii="' + esc(parts[2]) + '"]');
    return pg.querySelector(base + (parts[2] === 'c' ? '[data-cont]' : ':not([data-cont])'));
  }
  /* posición de un elemento dentro de su página (en px del libro, sin escala) */
  function boxIn(e, pg){
    var x = 0, y = 0, n = e;
    while(n && n !== pg){ x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x: x, y: y, w: e.offsetWidth, h: e.offsetHeight };
  }
  function anchorAt(pg, x, y){
    var ak = pg.getAttribute('data-ak');
    if(ak) return { a: 'p:' + ak, ox: 0, oy: 0, w: pg.offsetWidth };
    var best = null, bestA = Infinity, near = null, nearD = Infinity;
    pg.querySelectorAll('[data-sec], [data-ii]').forEach(function(e){
      var b = boxIn(e, pg);
      if(!b.w || !b.h) return;
      if(x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h){
        var ar = b.w * b.h;
        if(ar < bestA){ bestA = ar; best = { e: e, b: b }; }
      }
      if(e.hasAttribute('data-sec')){
        var d = y < b.y ? b.y - y : (y > b.y + b.h ? y - b.y - b.h : 0);
        if(d < nearD){ nearD = d; near = { e: e, b: b }; }
      }
    });
    var pick = best || near;
    if(!pick) return { a: 'n:' + pg.idx, ox: 0, oy: 0, w: pg.offsetWidth };
    return { a: keyOf(pick.e), ox: pick.b.x, oy: pick.b.y, w: pick.b.w };
  }
  function pageOfObj(o){
    ensureIndex();
    var n = R.book.pages.length;
    if(o.a && o.a.slice(0, 2) === 'n:') return clamp(parseInt(o.a.slice(2), 10) || 0, 0, n - 1);
    var i = IX[o.a];
    if(i == null) i = o.p | 0;
    return clamp(i, 0, n - 1);
  }
  function originOf(o, pg){
    var e = o.a && findIn(pg, o.a);
    if(!e){
      if(o.a && o.a.slice(0, 2) === 'n:') return { x: 0, y: 0, k: 1 };
      return { x: o.o ? o.o[0] : 0, y: o.o ? o.o[1] : 0, k: 1 };
    }
    if(e === pg) return { x: 0, y: 0, k: 1 };
    var b = boxIn(e, pg);
    var k = (o.o && o.o[2] && b.w) ? b.w / o.o[2] : 1;
    if(Math.abs(k - 1) < 0.03) k = 1;
    return { x: b.x, y: b.y, k: k };
  }
  /* geometría en la página ↔ geometría guardada (relativa al ancla) */
  function absOf(o, pg, g){
    g = g || originOf(o, pg);
    if(isStroke(o)){
      var p = o.pts, out = new Array(p.length);
      for(var i = 0; i < p.length; i += 2){ out[i] = g.x + p[i] * g.k; out[i + 1] = g.y + p[i + 1]; }
      return { pts: out, g: g };
    }
    return { x: g.x + o.x * g.k, y: g.y + o.y, bw: o.bw * (isShape(o) ? g.k : 1), bh: o.bh, g: g };
  }
  function setRel(o, A, g){
    if(A.pts){
      o.pts = A.pts.map(function(v, i){ return r1(i % 2 ? v - g.y : (v - g.x) / g.k); });
    } else {
      o.x = r1((A.x - g.x) / g.k);
      o.y = r1(A.y - g.y);
      o.bw = r1(A.bw / (isShape(o) ? g.k : 1));
      o.bh = r1(A.bh);
    }
  }
  function setAbs(o, A, pg){
    var cx, cy;
    if(A.pts){ var bb = bbox(A.pts); cx = (bb[0] + bb[2]) / 2; cy = (bb[1] + bb[3]) / 2; }
    else { cx = A.x + A.bw / 2; cy = A.y + A.bh / 2; }
    var an = anchorAt(pg, cx, cy);
    o.a = an.a;
    o.o = [r1(an.ox), r1(an.oy), r1(an.w)];
    o.p = pg.idx;
    setRel(o, A, { x: an.ox, y: an.oy, k: 1 });
  }
  function bbox(p){
    var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for(var i = 0; i < p.length; i += 2){
      if(p[i] < x1) x1 = p[i];
      if(p[i] > x2) x2 = p[i];
      if(p[i + 1] < y1) y1 = p[i + 1];
      if(p[i + 1] > y2) y2 = p[i + 1];
    }
    return [x1, y1, x2, y2];
  }

  /* =========================================================
     DIBUJAR LAS MARCAS SOBRE CADA PÁGINA
     ========================================================= */
  function visiblePages(){
    var out = [];
    if(!R.book || !R.book.pages || !R.L) return out;
    var P = R.book.pages, n = api.step();
    for(var i = R.pos; i < Math.min(R.pos + n, P.length); i++) out.push(P[i]);
    return out;
  }
  function visibleIdx(){ var m = {}; visiblePages().forEach(function(p){ m[p.idx] = 1; }); return m; }
  function byPage(){
    ensureIndex();
    var m = {};
    data().items.forEach(function(o){ var i = pageOfObj(o); (m[i] || (m[i] = [])).push(o); });
    return m;
  }
  function layerOf(pg){
    var L = null;
    for(var c = pg.lastElementChild; c; c = c.previousElementSibling){ if(c.classList.contains('anno')){ L = c; break; } }
    if(!L){ L = el('div', 'anno'); pg.appendChild(L); }
    return L;
  }
  function svgBox(W, H, cls){
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('class', cls);
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    s.setAttribute('aria-hidden', 'true');
    return s;
  }
  function f1(v){ return Math.round(v * 10) / 10; }
  function pathD(p){
    var n = p.length / 2;
    if(n < 1) return '';
    if(n === 1) return 'M' + f1(p[0]) + ' ' + f1(p[1]) + 'l0.01 0';
    if(n === 2) return 'M' + f1(p[0]) + ' ' + f1(p[1]) + 'L' + f1(p[2]) + ' ' + f1(p[3]);
    var d = 'M' + f1(p[0]) + ' ' + f1(p[1]);
    for(var i = 1; i < n - 1; i++){
      var x = p[2 * i], y = p[2 * i + 1];
      d += 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1((x + p[2 * i + 2]) / 2) + ' ' + f1((y + p[2 * i + 3]) / 2);
    }
    return d + 'L' + f1(p[2 * n - 2]) + ' ' + f1(p[2 * n - 1]);
  }
  function strokeStyle(p, c, sw){ p.style.stroke = col(c); p.style.strokeWidth = sw; }
  function setShape(s, t, A){
    if(t === 'rect'){
      s.setAttribute('x', f1(A.x)); s.setAttribute('y', f1(A.y));
      s.setAttribute('width', f1(Math.max(1, A.bw))); s.setAttribute('height', f1(Math.max(1, A.bh)));
      s.setAttribute('rx', f1(Math.min(7, A.bw / 6, A.bh / 6)));
    } else {
      s.setAttribute('cx', f1(A.x + A.bw / 2)); s.setAttribute('cy', f1(A.y + A.bh / 2));
      s.setAttribute('rx', f1(Math.max(0.5, A.bw / 2))); s.setAttribute('ry', f1(Math.max(0.5, A.bh / 2)));
    }
  }
  function drawObj(o, pg, e, W, Hh){
    var A = absOf(o, pg);
    if(isStroke(o)){
      if(!e){ e = svgBox(W, Hh, 'ao ao-' + o.t); e.appendChild(document.createElementNS(SVGNS, 'path')); }
      else e.setAttribute('viewBox', '0 0 ' + W + ' ' + Hh);
      var p = e.firstChild;
      p.setAttribute('d', pathD(A.pts));
      strokeStyle(p, o.c, o.sw);
    } else if(isShape(o)){
      var want = o.t === 'rect' ? 'rect' : 'ellipse';
      if(!e || !e.firstChild || e.firstChild.tagName !== want){
        if(e) e.remove();
        e = svgBox(W, Hh, 'ao ao-shape');
        var s1 = document.createElementNS(SVGNS, want), s2 = document.createElementNS(SVGNS, want);
        s2.setAttribute('class', 'ao-hit');
        e.appendChild(s1);
        e.appendChild(s2);
      } else e.setAttribute('viewBox', '0 0 ' + W + ' ' + Hh);
      setShape(e.childNodes[0], o.t, A);
      setShape(e.childNodes[1], o.t, A);
      strokeStyle(e.childNodes[0], o.c, o.sw);
      e.childNodes[1].style.strokeWidth = o.sw + 14;
    } else if(o.t === 'note'){
      if(!e) e = el('div', 'ao ao-note', '<div class="ao-grip" title="Arrastra para mover"></div><textarea class="ao-ta" spellcheck="false" placeholder="Escribe aquí…" aria-label="Texto del post-it"></textarea>');
      e.style.left = f1(A.x) + 'px';
      e.style.top = f1(A.y) + 'px';
      e.style.width = f1(A.bw) + 'px';
      e.style.height = f1(A.bh) + 'px';
      e.style.setProperty('--nc', NOTE_COLORS[o.c] ? NOTE_COLORS[o.c][0] : NOTE_COLORS.y[0]);
      syncText(e, o);
    } else if(o.t === 'tx'){
      if(!e) e = el('div', 'ao ao-tx', '<div class="ao-grip" title="Arrastra para mover">' + ICON.grip + '<span>Mover</span></div><textarea class="ao-ta" rows="1" spellcheck="false" placeholder="Escribe aquí…" aria-label="Texto escrito en la página"></textarea>');
      e.style.left = f1(A.x) + 'px';
      e.style.top = f1(A.y) + 'px';
      e.style.width = f1(A.bw) + 'px';
      e.style.setProperty('--tfs', o.fs + 'px');
      e.style.setProperty('--tc', col(o.c));
      e.style.setProperty('--tmin', f1(A.bh) + 'px');
      syncText(e, o);
    }
    e.setAttribute('data-id', o.id);
    e.setAttribute('data-t', o.t);
    return e;
  }
  function syncText(e, o){
    var ta = e.querySelector('textarea');
    if(ta && document.activeElement !== ta && ta.value !== (o.txt || '')) ta.value = o.txt || '';
  }
  function fitText(e, o){
    var ta = e.querySelector('textarea');
    if(!ta) return;
    if(o.t === 'tx'){
      ta.style.height = 'auto';
      ta.style.height = Math.max(ta.scrollHeight, o.bh) + 'px';
    } else if(o.t === 'note'){
      var fs = 22;
      ta.style.fontSize = fs + 'px';
      while(ta.scrollHeight > ta.clientHeight + 1 && fs > 11){ fs -= 1; ta.style.fontSize = fs + 'px'; }
    }
  }
  function paintPage(pg, list){
    if(!pg || !R.book) return;
    if(!list) list = byPage()[pg.idx] || [];
    list = list.slice().sort(function(a, b){ return (a.z || 0) - (b.z || 0); });
    var L = layerOf(pg);
    var W = pg.offsetWidth || R.L.pw, Hh = pg.offsetHeight || R.L.ph;
    var have = {};
    Array.prototype.forEach.call(L.children, function(c){ var id = c.getAttribute('data-id'); if(id) have[id] = c; });
    var keep = {}, order = [];
    list.forEach(function(o){
      var e = drawObj(o, pg, have[o.id], W, Hh);
      keep[o.id] = 1;
      order.push(e);
    });
    Object.keys(have).forEach(function(id){ if(!keep[id] && have[id].parentNode) have[id].remove(); });
    var cur = Array.prototype.filter.call(L.children, function(c){ return c.hasAttribute('data-id'); });
    var same = cur.length === order.length && cur.every(function(c, i){ return c === order[i]; });
    if(!same){
      var act = document.activeElement;
      order.forEach(function(e){ if(!(e.parentNode === L && act && e.contains(act))) L.appendChild(e); });
    }
    list.forEach(function(o, i){ if(o.t === 'note' || o.t === 'tx') fitText(order[i], o); });
    paintSel(pg, L);
    if(ring && ring.parentNode === L) L.appendChild(ring);
  }
  var painting = {};
  function schedulePaint(pg){
    var k = pg.idx;
    if(painting[k]) return;
    painting[k] = requestAnimationFrame(function(){ painting[k] = 0; paintPage(pg); });
  }
  function paintVisible(){
    if(!R.book || !R.book.pages || readerEl.hidden) return;
    var m = byPage();
    visiblePages().forEach(function(pg){ paintPage(pg, m[pg.idx] || []); });
  }

  /* marco de selección con sus cuadritos para cambiar el tamaño */
  function selBox(o, pg, L){
    if(o.t === 'note' || o.t === 'tx'){
      var e = L.querySelector('[data-id="' + esc(o.id) + '"]');
      if(e) return { x: e.offsetLeft, y: e.offsetTop, bw: e.offsetWidth, bh: e.offsetHeight };
    }
    return absOf(o, pg);
  }
  function paintSel(pg, L){
    var old = null;
    Array.prototype.forEach.call(L.children, function(c){ if(c.classList.contains('ao-sel')) old = c; });
    var o = sel && getObj(sel);
    if(!o || pageOfObj(o) !== pg.idx){ if(old) old.remove(); return; }
    var b = selBox(o, pg, L);
    var kind = isShape(o) ? 'shape' : o.t;
    var f = old || el('div', 'ao-sel');
    if(f.getAttribute('data-kind') !== kind){
      f.setAttribute('data-kind', kind);
      f.className = 'ao-sel' + (kind === 'shape' ? ' movable' : '');
      var hs = kind === 'tx' ? ['w', 'e'] : kind === 'note' ? ['nw', 'ne', 'sw', 'se'] : ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
      f.innerHTML = hs.map(function(h){ return '<span class="ao-h" data-h="' + h + '"></span>'; }).join('') +
        '<button type="button" class="ao-cfg" aria-label="Color y tamaño" title="Color y tamaño"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="15" cy="7" r="2.4" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="9" cy="17" r="2.4" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button>' +
        '<button type="button" class="ao-x" aria-label="Borrar" title="Borrar (Supr)"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>';
    }
    var pad = kind === 'shape' ? Math.max(4, o.sw / 2 + 3) : 3;
    f.style.left = f1(b.x - pad) + 'px';
    f.style.top = f1(b.y - pad) + 'px';
    f.style.width = f1(b.bw + pad * 2) + 'px';
    f.style.height = f1(b.bh + pad * 2) + 'px';
    if(f.parentNode !== L || L.lastElementChild !== f) L.appendChild(f);
  }

  /* =========================================================
     SELECCIÓN
     ========================================================= */
  var tool = 'sel', sel = null, selPrev = null, flyOpen = false, flyMode = 'tool', G = null, txSnap = null;
  function select(id){
    if(sel === id) return;
    sel = id;
    selPrev = null;
    paintVisible();
    if(flyOpen) renderFly();
  }
  function removeSelected(){
    var o = sel && getObj(sel);
    if(!o) return;
    var prev = copy(o);
    if(txSnap && txSnap.id === o.id){ prev = txSnap.o || prev; txSnap = null; }
    sel = null;
    setObj(o.id, null);
    commit([{ id: o.id, prev: prev, next: null }]);
    paintVisible();
    if(flyOpen) renderFly();
  }
  function blurText(){
    var a = document.activeElement;
    if(a && a.classList && a.classList.contains('ao-ta')) a.blur();
  }

  /* =========================================================
     GESTOS CON EL RATÓN (o el dedo)
     ========================================================= */
  function slotPage(t){
    var pg = t && t.closest ? t.closest('.pg') : null;
    if(!pg) return null;
    var s = pg.parentNode;
    return (s === api.slots[0] || s === api.slots[1]) ? pg : null;
  }
  function mapper(pg){
    var r = pg.getBoundingClientRect();
    var k = pg.offsetWidth / (r.width || 1);
    return function(e){ return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }; };
  }
  function stop(e){ e.preventDefault(); e.stopPropagation(); }
  function track(e, pg, onMove, onUp){
    var pid = e.pointerId, done = false;
    try{ pg.setPointerCapture(pid); }catch(err){}
    function mv(ev){ if(ev.pointerId === pid) onMove(ev); }
    function up(ev){ if(ev.pointerId === pid) finish(ev, false); }
    function finish(ev, discard){
      if(done) return;
      done = true;
      window.removeEventListener('pointermove', mv, true);
      window.removeEventListener('pointerup', up, true);
      window.removeEventListener('pointercancel', up, true);
      try{ pg.releasePointerCapture(pid); }catch(err){}
      spreadEl.classList.remove('mk-drag');
      G = null;
      onUp(ev, discard);
    }
    window.addEventListener('pointermove', mv, true);
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', up, true);
    spreadEl.classList.add('mk-drag');
    G = { cancel: function(){ finish(null, true); } };
  }

  spreadEl.addEventListener('pointerdown', function(e){
    if(!R.book || R.busy || G || !e.isPrimary) return;
    if(e.pointerType === 'mouse' && e.button !== 0) return;
    var t = e.target, pg = slotPage(t);
    if(!pg) return;
    var map = mapper(pg);
    if(t.closest('.ao-x')){ stop(e); removeSelected(); return; }
    if(t.closest('.ao-cfg')){ stop(e); openFly(); return; }
    var hh = t.closest('.ao-h');
    if(hh && sel){ stop(e); startResize(e, pg, map, hh.getAttribute('data-h')); return; }
    var sb = t.closest('.ao-sel');
    if(sb && sel && sb.classList.contains('movable')){ stop(e); startMove(e, pg, map); return; }
    if(tool === 'sel'){
      var ao = t.closest('.ao');
      if(ao){
        select(ao.getAttribute('data-id'));
        if(t.closest('.ao-grip') || t.closest('.ao-hit')){ stop(e); blurText(); startMove(e, pg, map); }
        return;
      }
      if(sel) select(null);
      return;
    }
    stop(e);
    closeFly();
    blurText();
    if(sel) select(null);
    var p = map(e);
    if(tool === 'pen' || tool === 'mk') startStroke(e, pg, map, p);
    else if(tool === 'er') startErase(e, pg, map, p);
    else if(tool === 'sh' || tool === 'tx') startBox(e, pg, map, p);
    else if(tool === 'nt') placeNote(pg, p.x, p.y, O.nt.c, O.nt.k);
  }, true);

  /* --- lápiz y marcador --- */
  function simplify(p, eps){
    var n = p.length / 2;
    if(n < 3) return p.slice();
    var keep = new Uint8Array(n), stack = [[0, n - 1]];
    keep[0] = keep[n - 1] = 1;
    while(stack.length){
      var s = stack.pop(), a = s[0], b = s[1];
      var ax = p[2 * a], ay = p[2 * a + 1], dx = p[2 * b] - ax, dy = p[2 * b + 1] - ay;
      var L2 = dx * dx + dy * dy, md = -1, mi = -1;
      for(var i = a + 1; i < b; i++){
        var px = p[2 * i] - ax, py = p[2 * i + 1] - ay, d;
        if(!L2) d = px * px + py * py;
        else {
          var t = clamp((px * dx + py * dy) / L2, 0, 1), qx = px - t * dx, qy = py - t * dy;
          d = qx * qx + qy * qy;
        }
        if(d > md){ md = d; mi = i; }
      }
      if(mi > 0 && md > eps * eps){ keep[mi] = 1; stack.push([a, mi], [mi, b]); }
    }
    var out = [];
    for(var j = 0; j < n; j++) if(keep[j]) out.push(p[2 * j], p[2 * j + 1]);
    return out;
  }
  function startStroke(e, pg, map, p){
    var mk = tool === 'mk';
    var c = mk ? O.mk.c : O.pen.c, sw = mk ? MK_TIPS[O.mk.tip] || 20 : O.pen.sw;
    var pts = [p.x, p.y];
    var L = layerOf(pg);
    var svg = svgBox(pg.offsetWidth, pg.offsetHeight, 'ao-live ao-' + (mk ? 'mk' : 'pen'));
    var path = document.createElementNS(SVGNS, 'path');
    strokeStyle(path, c, sw);
    svg.appendChild(path);
    L.appendChild(svg);
    var raf = 0;
    function draw(){ raf = 0; path.setAttribute('d', pathD(pts)); }
    draw();
    var minD = mk ? 1.6 : 0.8;
    track(e, pg, function(ev){
      if(ev.shiftKey){ var q = map(ev); pts = [pts[0], pts[1], q.x, q.y]; }
      else {
        var list = ev.getCoalescedEvents ? ev.getCoalescedEvents() : null;
        if(!list || !list.length) list = [ev];
        list.forEach(function(ce){
          var q = map(ce), lx = pts[pts.length - 2], ly = pts[pts.length - 1];
          if(Math.abs(q.x - lx) + Math.abs(q.y - ly) >= minD) pts.push(q.x, q.y);
        });
      }
      if(!raf) raf = requestAnimationFrame(draw);
    }, function(ev, discard){
      if(raf) cancelAnimationFrame(raf);
      svg.remove();
      if(discard) return;
      if(pts.length === 2) pts.push(pts[0] + 0.05, pts[1]);
      var o = { id: newId(), t: mk ? 'mk' : 'pen', c: c, sw: sw, z: nextZ() };
      setAbs(o, { pts: simplify(pts, mk ? 0.7 : 0.3) }, pg);
      setObj(o.id, o);
      commit([{ id: o.id, prev: null, next: copy(o) }]);
      paintPage(pg);
    });
  }

  /* --- borrador: corta los trazos por donde pasa y quita figuras --- */
  function erasePoly(P, cx, cy, Rr){
    var n = P.length / 2, R2 = Rr * Rr, out = [], cur = [], hit = false;
    var bb = bbox(P);
    if(cx < bb[0] - Rr || cx > bb[2] + Rr || cy < bb[1] - Rr || cy > bb[3] + Rr) return null;
    function inside(x, y){ var dx = x - cx, dy = y - cy; return dx * dx + dy * dy <= R2; }
    for(var i = 0; i < n; i++){
      var x = P[2 * i], y = P[2 * i + 1];
      if(i === 0){ if(inside(x, y)) hit = true; else cur.push(x, y); continue; }
      var px = P[2 * i - 2], py = P[2 * i - 1];
      var dx = x - px, dy = y - py, fx = px - cx, fy = py - cy;
      var a = dx * dx + dy * dy, b = 2 * (fx * dx + fy * dy), c = fx * fx + fy * fy - R2;
      var disc = b * b - 4 * a * c;
      if(a < 1e-9 || disc <= 0){
        if(inside(x, y)){ hit = true; if(cur.length >= 4) out.push(cur); cur = []; }
        else cur.push(x, y);
        continue;
      }
      var sq = Math.sqrt(disc), t1 = (-b - sq) / (2 * a), t2 = (-b + sq) / (2 * a);
      if(t2 < 0 || t1 > 1){ cur.push(x, y); continue; }
      hit = true;
      if(t1 > 0) cur.push(px + dx * t1, py + dy * t1);
      if(cur.length >= 4) out.push(cur);
      cur = [];
      if(t2 < 1) cur.push(px + dx * t2, py + dy * t2, x, y);
    }
    if(!hit) return null;
    if(cur.length >= 4) out.push(cur);
    return out;
  }
  function polyLen(p){
    var s = 0;
    for(var i = 2; i < p.length; i += 2) s += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
    return s;
  }
  function segDist(px, py, ax, ay, bx, by){
    var dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
    var t = L2 ? clamp(((px - ax) * dx + (py - ay) * dy) / L2, 0, 1) : 0;
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }
  function nearShape(o, A, x, y, Rr){
    var pts = [];
    if(o.t === 'rect') pts = [A.x, A.y, A.x + A.bw, A.y, A.x + A.bw, A.y + A.bh, A.x, A.y + A.bh, A.x, A.y];
    else {
      var cx = A.x + A.bw / 2, cy = A.y + A.bh / 2;
      for(var i = 0; i <= 48; i++){ var t = i / 48 * Math.PI * 2; pts.push(cx + Math.cos(t) * A.bw / 2, cy + Math.sin(t) * A.bh / 2); }
    }
    for(var j = 2; j < pts.length; j += 2){
      if(segDist(x, y, pts[j - 2], pts[j - 1], pts[j], pts[j + 1]) <= Rr) return true;
    }
    return false;
  }
  function startErase(e, pg, map, p){
    var r = O.er.r, before = {}, created = {}, geo = {};
    (byPage()[pg.idx] || []).forEach(function(o){ if(isStroke(o) || isShape(o)) geo[o.id] = absOf(o, pg); });
    function hitAt(x, y){
      var changed = false;
      Object.keys(geo).forEach(function(id){
        var o = getObj(id), A = geo[id];
        if(!o){ delete geo[id]; return; }
        var gone = false;
        if(isStroke(o)){
          var pieces = erasePoly(A.pts, x, y, r + o.sw / 2);
          if(!pieces) return;
          gone = true;
          pieces.forEach(function(pp){
            if(polyLen(pp) < 0.6) return;
            var n = { id: newId(), t: o.t, c: o.c, sw: o.sw, z: o.z, a: o.a, o: o.o, p: o.p };
            setRel(n, { pts: pp }, A.g);
            setObj(n.id, n);
            created[n.id] = 1;
            geo[n.id] = { pts: pp, g: A.g };
          });
        } else if(nearShape(o, A, x, y, r + o.sw / 2)) gone = true;
        if(gone){
          changed = true;
          if(!(id in before) && !created[id]) before[id] = copy(o);
          setObj(id, null);
          delete geo[id];
          delete created[id];
        }
      });
      return changed;
    }
    var last = p;
    placeRing(pg, p);
    if(hitAt(p.x, p.y)) schedulePaint(pg);
    track(e, pg, function(ev){
      var q = map(ev), dx = q.x - last.x, dy = q.y - last.y;
      var steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / Math.max(2, r / 2))), ch = false;
      for(var i = 1; i <= steps; i++) ch = hitAt(last.x + dx * i / steps, last.y + dy * i / steps) || ch;
      last = q;
      placeRing(pg, q);
      if(ch) schedulePaint(pg);
    }, function(){
      var ch = [];
      Object.keys(before).forEach(function(id){ ch.push({ id: id, prev: before[id], next: copy(getObj(id)) }); });
      Object.keys(created).forEach(function(id){ var o = getObj(id); if(o) ch.push({ id: id, prev: null, next: copy(o) }); });
      commit(ch);
      paintPage(pg);
    });
  }
  var ring = null;
  function placeRing(pg, p){
    var L = layerOf(pg), r = O.er.r;
    if(!ring) ring = el('div', 'er-ring');
    if(ring.parentNode !== L || L.lastElementChild !== ring) L.appendChild(ring);
    ring.style.left = f1(p.x - r) + 'px';
    ring.style.top = f1(p.y - r) + 'px';
    ring.style.width = ring.style.height = (r * 2) + 'px';
  }
  function hideRing(){ if(ring && ring.parentNode) ring.remove(); }
  spreadEl.addEventListener('pointermove', function(e){
    if(tool !== 'er' || G || e.pointerType === 'touch') return;
    var pg = slotPage(e.target);
    if(!pg){ hideRing(); return; }
    placeRing(pg, mapper(pg)(e));
  });
  spreadEl.addEventListener('pointerleave', function(){ if(!G) hideRing(); });

  /* --- figuras y cuadros de texto: se arrastra para dibujar el marco --- */
  function startBox(e, pg, map, p){
    var kind = tool, W = pg.offsetWidth, Hh = pg.offsetHeight;
    var L = layerOf(pg), prev, shp = null;
    if(kind === 'sh'){
      prev = svgBox(W, Hh, 'ao-live ao-shape');
      shp = document.createElementNS(SVGNS, O.sh.k === 'rect' ? 'rect' : 'ellipse');
      strokeStyle(shp, O.sh.c, O.sh.sw);
      prev.appendChild(shp);
    } else {
      prev = el('div', 'ao-live ao-frame');
    }
    L.appendChild(prev);
    var x0 = p.x, y0 = p.y, cur = { x: x0, y: y0, bw: 0, bh: 0 };
    function show(){
      if(shp) setShape(shp, O.sh.k === 'rect' ? 'rect' : 'ell', cur);
      else { prev.style.left = cur.x + 'px'; prev.style.top = cur.y + 'px'; prev.style.width = cur.bw + 'px'; prev.style.height = cur.bh + 'px'; }
    }
    track(e, pg, function(ev){
      var q = map(ev);
      q.x = clamp(q.x, 0, W); q.y = clamp(q.y, 0, Hh);
      var dx = q.x - x0, dy = q.y - y0;
      if(ev.shiftKey && kind === 'sh'){
        var m = Math.max(Math.abs(dx), Math.abs(dy));
        dx = m * (dx < 0 ? -1 : 1);
        dy = m * (dy < 0 ? -1 : 1);
      }
      cur = { x: Math.min(x0, x0 + dx), y: Math.min(y0, y0 + dy), bw: Math.abs(dx), bh: Math.abs(dy) };
      show();
    }, function(ev, discard){
      prev.remove();
      if(discard) return;
      var o;
      if(kind === 'sh'){
        if(cur.bw < 8 && cur.bh < 8) cur = { x: x0 - 45, y: y0 - 45, bw: 90, bh: 90 };
        cur.bw = Math.max(cur.bw, 8);
        cur.bh = Math.max(cur.bh, 8);
        cur.x = clamp(cur.x, -cur.bw / 2, W - cur.bw / 2);
        cur.y = clamp(cur.y, -cur.bh / 2, Hh - cur.bh / 2);
        o = { id: newId(), t: O.sh.k === 'rect' ? 'rect' : 'ell', c: O.sh.c, sw: O.sh.sw, z: nextZ() };
        setAbs(o, cur, pg);
        setObj(o.id, o);
        commit([{ id: o.id, prev: null, next: copy(o) }]);
        sel = o.id;
        paintPage(pg);
      } else {
        var fs = O.tx.fs;
        if(cur.bw < 24 && cur.bh < 14){
          cur = { x: x0, y: y0 - Math.round(fs * 0.8), bw: 240, bh: Math.round(fs * 1.5) };
        } else if(cur.bh <= 72){
          fs = clamp(Math.round(cur.bh * 0.62), 12, 44);
          O.tx.fs = fs;
          api.save();
        }
        cur.bw = Math.max(cur.bw, 60);
        cur.bh = Math.max(cur.bh, Math.round(fs * 1.5));
        cur.x = clamp(cur.x, 0, Math.max(0, W - cur.bw));
        cur.y = clamp(cur.y, 0, Math.max(0, Hh - cur.bh));
        o = { id: newId(), t: 'tx', c: O.tx.c, fs: fs, txt: '', z: nextZ() };
        setAbs(o, cur, pg);
        setObj(o.id, o);
        commit([{ id: o.id, prev: null, next: copy(o) }]);
        setTool('sel', true);
        sel = o.id;
        paintPage(pg);
        focusText(o.id);
      }
    });
  }

  /* --- post-its --- */
  function placeNote(pg, x, y, c, k){
    var sz = NOTE_SIZE[k] || NOTE_SIZE.sq, W = pg.offsetWidth, Hh = pg.offsetHeight;
    var A = { x: clamp(x - sz[0] / 2, 4, W - sz[0] - 4), y: clamp(y - sz[1] / 2, 4, Hh - sz[1] - 4), bw: sz[0], bh: sz[1] };
    var o = { id: newId(), t: 'note', c: NOTE_COLORS[c] ? c : 'y', txt: '', z: nextZ() };
    setAbs(o, A, pg);
    setObj(o.id, o);
    commit([{ id: o.id, prev: null, next: copy(o) }]);
    setTool('sel', true);
    sel = o.id;
    paintPage(pg);
    focusText(o.id);
  }
  function focusText(id){
    requestAnimationFrame(function(){
      var e = spreadEl.querySelector('.slot .ao[data-id="' + esc(id) + '"] textarea');
      if(e){ try{ e.focus({ preventScroll: true }); }catch(err){ e.focus(); } }
    });
  }

  /* --- mover y cambiar tamaño --- */
  function startMove(e, pg, map){
    var o = getObj(sel);
    if(!o) return;
    var prev = copy(o), p0 = map(e), A0 = absOf(o, pg), W = pg.offsetWidth, Hh = pg.offsetHeight, moved = false;
    var bw = A0.bw || 0, bh = A0.bh || 0;
    track(e, pg, function(ev){
      var q = map(ev), dx = q.x - p0.x, dy = q.y - p0.y;
      if(!moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      moved = true;
      var x = clamp(A0.x + dx, -bw / 2, W - bw / 2), y = clamp(A0.y + dy, -bh / 3, Hh - bh / 2);
      setRel(o, { x: x, y: y, bw: bw, bh: bh }, A0.g);
      schedulePaint(pg);
    }, function(){
      if(!moved) return;
      setAbs(o, absOf(o, pg), pg);
      commit([{ id: o.id, prev: prev, next: copy(o) }]);
      paintPage(pg);
    });
  }
  function startResize(e, pg, map, h){
    var o = getObj(sel);
    if(!o) return;
    var prev = copy(o), p0 = map(e), A0 = absOf(o, pg), shape = isShape(o);
    var minW = shape ? 10 : (o.t === 'note' ? 70 : 50), minH = shape ? 10 : (o.t === 'note' ? 44 : o.bh);
    track(e, pg, function(ev){
      var q = map(ev), dx = q.x - p0.x, dy = q.y - p0.y;
      var x1 = A0.x, y1 = A0.y, x2 = A0.x + A0.bw, y2 = A0.y + A0.bh;
      if(h.indexOf('w') >= 0) x1 = Math.min(A0.x + dx, x2 - minW);
      if(h.indexOf('e') >= 0) x2 = Math.max(A0.x + A0.bw + dx, x1 + minW);
      if(o.t !== 'tx'){
        if(h.indexOf('n') >= 0) y1 = Math.min(A0.y + dy, y2 - minH);
        if(h.indexOf('s') >= 0) y2 = Math.max(A0.y + A0.bh + dy, y1 + minH);
      }
      if(shape && ev.shiftKey && h.length === 2){
        var ratio = A0.bw / A0.bh, nw = x2 - x1, nh = y2 - y1;
        if(nw / nh > ratio) nw = nh * ratio; else nh = nw / ratio;
        if(h.indexOf('w') >= 0) x1 = x2 - nw; else x2 = x1 + nw;
        if(h.indexOf('n') >= 0) y1 = y2 - nh; else y2 = y1 + nh;
      }
      setRel(o, { x: x1, y: y1, bw: x2 - x1, bh: y2 - y1 }, A0.g);
      schedulePaint(pg);
    }, function(){
      setAbs(o, absOf(o, pg), pg);
      commit([{ id: o.id, prev: prev, next: copy(o) }]);
      paintPage(pg);
    });
  }

  /* --- escribir dentro de post-its y cuadros de texto --- */
  function isTa(t){ return t && t.classList && t.classList.contains('ao-ta'); }
  spreadEl.addEventListener('input', function(e){
    var ta = e.target;
    if(!isTa(ta)) return;
    var box = ta.closest('.ao'), o = box && getObj(box.getAttribute('data-id'));
    if(!o) return;
    o.txt = ta.value;
    fitText(box, o);
    if(sel === o.id){ var pg = box.closest('.pg'); if(pg) paintSel(pg, layerOf(pg)); }
    persist();
  });
  spreadEl.addEventListener('focusin', function(e){
    var ta = e.target;
    if(!isTa(ta)) return;
    var id = ta.closest('.ao').getAttribute('data-id');
    txSnap = { id: id, o: copy(getObj(id)) };
    if(sel !== id) select(id);
  });
  spreadEl.addEventListener('focusout', function(e){
    var ta = e.target;
    if(!isTa(ta) || !txSnap) return;
    var snap = txSnap;
    txSnap = null;
    if(!R.book) return;
    var o = getObj(snap.id);
    if(!o) return;
    if(o.t === 'tx' && !String(o.txt || '').trim()){
      /* un cuadro de texto vacío no se queda en la página */
      setObj(o.id, null);
      var h = H(), last = h.u[h.u.length - 1];
      if(last && last.length === 1 && last[0].id === o.id && last[0].prev === null) h.u.pop();
      else commit([{ id: o.id, prev: snap.o, next: null }]);
      if(sel === o.id) sel = null;
      persist();
      paintVisible();
      paintDock();
      return;
    }
    if(snap.o && (o.txt || '') !== (snap.o.txt || '')) commit([{ id: o.id, prev: snap.o, next: copy(o) }]);
  });
  /* que el navegador nunca desplace la hoja al escribir cerca del borde */
  spreadEl.addEventListener('scroll', function(e){
    var t = e.target;
    if(t && t.tagName !== 'TEXTAREA' && (t.scrollTop || t.scrollLeft)){ t.scrollTop = 0; t.scrollLeft = 0; }
  }, true);

  /* =========================================================
     BARRA DE HERRAMIENTAS
     ========================================================= */
  var TOOLS = [
    ['sel', 'Seleccionar y mover'],
    ['pen', 'Lápiz'],
    ['mk', 'Marcador'],
    ['er', 'Borrador'],
    ['sh', 'Figuras'],
    ['nt', 'Post-its'],
    ['tx', 'Escribir con el teclado']
  ];
  var dock = el('div', 'dock');
  dock.id = 'dock';
  dock.setAttribute('role', 'toolbar');
  dock.setAttribute('aria-label', 'Herramientas para marcar el libro');
  var dh = '';
  TOOLS.forEach(function(t){
    dh += '<button class="dk" type="button" data-tool="' + t[0] + '" data-tip="' + t[1] + '" aria-label="' + t[1] + '" aria-pressed="false">' + ICON[t[0]] +
      (t[0] === 'sel' || t[0] === 'er' ? '' : '<i class="dk-dot"></i>') + '</button>';
  });
  dh += '<span class="dk-sep" aria-hidden="true"></span>';
  dh += '<button class="dk" type="button" data-act="undo" data-tip="Deshacer (Ctrl+Z)" aria-label="Deshacer">' + ICON.undo + '</button>';
  dh += '<button class="dk" type="button" data-act="redo" data-tip="Rehacer (Ctrl+Y)" aria-label="Rehacer">' + ICON.redo + '</button>';
  dh += '<button class="dk" type="button" data-act="clear" data-tip="Borrar marcas" aria-label="Borrar marcas">' + ICON.trash + '</button>';
  dock.innerHTML = dh;
  var fly = el('div', 'fly');
  fly.hidden = true;
  fly.setAttribute('role', 'group');
  fly.setAttribute('aria-label', 'Opciones de la herramienta');
  dock.appendChild(fly);
  readerEl.insertBefore(dock, readerEl.querySelector('.navbar'));

  function paintDock(){
    dock.querySelectorAll('[data-tool]').forEach(function(b){
      var t = b.getAttribute('data-tool'), on = t === tool;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var dot = b.querySelector('.dk-dot');
      if(!dot) return;
      var c = t === 'pen' ? O.pen.c : t === 'mk' ? O.mk.c : t === 'sh' ? O.sh.c : t === 'tx' ? O.tx.c : (NOTE_COLORS[O.nt.c] || NOTE_COLORS.y)[0];
      dot.style.setProperty('--dc', col(c));
    });
    var h = R.book ? H() : { u: [], r: [] };
    dock.querySelector('[data-act="undo"]').disabled = !h.u.length;
    dock.querySelector('[data-act="redo"]').disabled = !h.r.length;
    dock.querySelector('[data-act="clear"]').classList.toggle('on', flyOpen && flyMode === 'clear');
    dock.classList.toggle('fly-open', flyOpen);
  }
  function setTool(t, quiet){
    if(G) G.cancel();
    if(!quiet && t === tool && flyMode === 'tool'){ flyOpen = !flyOpen; }
    else {
      tool = t;
      flyMode = 'tool';
      flyOpen = !quiet && t !== 'sel';
      var o = selObj(), keep = o && ((t === 'sh' && isShape(o)) || (t === 'nt' && o.t === 'note') || (t === 'tx' && o.t === 'tx'));
      if(t !== 'sel' && sel && !keep){ blurText(); sel = null; paintVisible(); }
    }
    spreadEl.setAttribute('data-ink', tool);
    if(tool !== 'er') hideRing();
    renderFly();
    paintDock();
  }
  function openFly(){
    flyMode = 'tool';
    flyOpen = true;
    renderFly();
    paintDock();
  }
  /* el panel se esconde solo cuando el ratón se va hacia la página */
  var leaveT = null;
  dock.addEventListener('pointerleave', function(e){
    if(e.pointerType !== 'mouse' || !flyOpen) return;
    clearTimeout(leaveT);
    leaveT = setTimeout(function(){
      var a = document.activeElement;
      if(a && fly.contains(a) && a.type === 'color') return;
      if(dock.matches(':hover')) return;
      closeFly();
    }, 1000);
  });
  dock.addEventListener('pointerenter', function(){ clearTimeout(leaveT); });
  function closeFly(){
    if(!flyOpen) return;
    flyOpen = false;
    renderFly();
    paintDock();
  }
  dock.addEventListener('click', function(e){
    if(e.target.closest('.fly')) return;
    var b = e.target.closest('.dk');
    if(!b || b.disabled) return;
    var t = b.getAttribute('data-tool');
    if(t){ setTool(t); return; }
    var a = b.getAttribute('data-act');
    if(a === 'undo') undo();
    else if(a === 'redo') redo();
    else if(a === 'clear'){
      if(flyOpen && flyMode === 'clear') closeFly();
      else { flyMode = 'clear'; flyOpen = true; renderFly(); paintDock(); }
    }
  });
  document.addEventListener('pointerdown', function(e){
    if(!flyOpen || readerEl.hidden) return;
    var t = e.target;
    if(dock.contains(t) || (t.closest && t.closest('.ao, .ao-sel'))) return;
    closeFly();
  }, true);

  /* ---------- panel de opciones ---------- */
  function swatches(key, list, cur, custom){
    var h = '<div class="sw-row">' + list.map(function(c){
      return '<button type="button" class="sw' + (c[0] === cur ? ' on' : '') + '" data-set="' + key + '" data-v="' + c[0] + '" style="--sc:' + col(c[0]) + '" title="' + c[1] + '" aria-label="' + c[1] + '" aria-pressed="' + (c[0] === cur) + '"></button>';
    }).join('');
    if(custom){
      var isCustom = !list.some(function(c){ return c[0] === cur; });
      var v = /^#[0-9a-f]{6}$/i.test(cur) ? cur : '#7C3AED';
      h += '<label class="sw sw-any' + (isCustom ? ' on' : '') + '" title="Elegir cualquier color" style="--sc:' + (isCustom ? cur : 'transparent') + '"><input type="color" data-set="' + key + '" value="' + v + '" aria-label="Elegir cualquier color"></label>';
    }
    return h + '</div>';
  }
  function seg(key, opts, cur){
    return '<div class="seg-row">' + opts.map(function(o){
      return '<button type="button" class="sg' + (String(o[0]) === String(cur) ? ' on' : '') + '" data-set="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (String(o[0]) === String(cur)) + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }
  function range(key, min, max, step, cur, unit){
    return '<div class="rg"><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + cur + '" data-set="' + key + '" aria-label="Tamaño"><output data-out="' + key + '">' + cur + (unit || '') + '</output></div>';
  }
  function lineDemo(c, sw, op){
    return '<div class="pv" data-pv><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path d="M12 26 C 50 6, 80 34, 112 20 S 170 10, 188 22" fill="none" stroke-linecap="round" style="stroke:' + col(c) + ';stroke-width:' + sw + ';opacity:' + (op || 1) + '"/></svg></div>';
  }
  var MINI = {
    ell: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
    rect: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>'
  };
  function selObj(){ return sel ? getObj(sel) : null; }
  function panelHTML(){
    var o = selObj(), h = '';
    if(flyMode === 'clear'){
      var vis = visibleIdx(), nPage = 0, nAll = R.book ? data().items.length : 0;
      if(R.book) data().items.forEach(function(x){ if(vis[pageOfObj(x)]) nPage++; });
      return '<h4>Borrar marcas</h4>' +
        '<button type="button" class="fbtn" data-act="clear-pages"' + (nPage ? '' : ' disabled') + '>Borrar lo de estas páginas <b>' + nPage + '</b></button>' +
        '<button type="button" class="fbtn danger" data-act="clear-book"' + (nAll ? '' : ' disabled') + '>Borrar todo el libro <b>' + nAll + '</b></button>' +
        '<p class="hint">Si te equivocas, toca <b>Deshacer</b> y todo vuelve.</p>';
    }
    var kind = o ? (isShape(o) ? 'sh' : o.t === 'note' ? 'nt' : o.t === 'tx' ? 'tx' : tool) : tool;
    var onSel = o && (isShape(o) || o.t === 'note' || o.t === 'tx');
    if(kind === 'pen'){
      h = '<h4>Lápiz</h4><div class="lbl">Color</div>' + swatches('pen.c', PEN_COLORS, O.pen.c, true) +
        '<div class="lbl">Grosor</div>' + range('pen.sw', 1, 16, 0.5, O.pen.sw, ' px') + lineDemo(O.pen.c, O.pen.sw) +
        '<p class="hint">Escribe o tacha con el ratón. Mantén <kbd>Shift</kbd> para una línea recta.</p>';
    } else if(kind === 'mk'){
      h = '<h4>Marcador</h4><div class="lbl">Color</div>' + swatches('mk.c', MK_COLORS, O.mk.c, true) +
        '<div class="lbl">Punta</div>' + seg('mk.tip', [['thin', 'Delgado'], ['thick', 'Grueso']], O.mk.tip) +
        lineDemo(O.mk.c, MK_TIPS[O.mk.tip], 0.45) +
        '<p class="hint">Pásalo sobre las palabras para resaltarlas. Con <kbd>Shift</kbd> sale recto.</p>';
    } else if(kind === 'er'){
      h = '<h4>Borrador</h4><div class="lbl">Tamaño</div>' + seg('er.r', ER_SIZES.map(function(x){ return [x[0], x[1]]; }), O.er.r) +
        '<p class="hint">Pásalo sobre lo que hiciste con el lápiz o el marcador. Si tocas el borde de una figura, también la quita.</p>';
    } else if(kind === 'sh'){
      var sk = onSel ? (o.t === 'rect' ? 'rect' : 'ell') : O.sh.k, sc = onSel ? o.c : O.sh.c, ss = onSel ? o.sw : O.sh.sw;
      h = '<h4>' + (onSel ? 'Figura elegida' : 'Figuras') + '</h4><div class="lbl">Forma</div>' +
        seg('sh.k', [['ell', MINI.ell + 'Círculo'], ['rect', MINI.rect + 'Cuadrado']], sk) +
        '<div class="lbl">Color</div>' + swatches('sh.c', PEN_COLORS, sc, true) +
        '<div class="lbl">Grosor de la línea</div>' + range('sh.sw', 1, 14, 0.5, ss, ' px') +
        (onSel ? '<button type="button" class="fbtn danger" data-act="del">Quitar esta figura</button>'
               : '<p class="hint">Arrastra sobre la página para dibujarla. Con <kbd>Shift</kbd> queda redonda o cuadrada. Después muévela o usa los cuadritos para cambiar su ancho y alto.</p>');
    } else if(kind === 'nt'){
      var nc = onSel ? o.c : O.nt.c, nk = onSel ? (o.bw / o.bh > 1.6 ? 'rc' : 'sq') : O.nt.k;
      if(onSel){
        h = '<h4>Post-it elegido</h4><div class="lbl">Color</div>' +
          swatches('nt.c', Object.keys(NOTE_COLORS).map(function(k){ return [k, NOTE_COLORS[k][1]]; }).map(function(x){ return [x[0], x[1]]; }), nc, false).replace(/--sc:([ypb])"/g, function(m, k){ return '--sc:' + NOTE_COLORS[k][0] + '"'; }) +
          '<div class="lbl">Forma</div>' + seg('nt.k', [['sq', 'Cuadrado'], ['rc', 'Rectangular']], nk) +
          '<button type="button" class="fbtn danger" data-act="del">Quitar este post-it</button>';
      } else {
        h = '<h4>Post-its</h4><div class="nt-grid">';
        ['sq', 'rc'].forEach(function(k){
          Object.keys(NOTE_COLORS).forEach(function(c){
            var on = c === O.nt.c && k === O.nt.k;
            h += '<button type="button" class="nt-sw ' + k + (on ? ' on' : '') + '" data-c="' + c + '" data-k="' + k + '" style="--nc:' + NOTE_COLORS[c][0] + '" aria-label="Post-it ' + NOTE_SIZE[k][2].toLowerCase() + ' ' + NOTE_COLORS[c][1].toLowerCase() + '" title="Arrástralo a la página"></button>';
          });
        });
        h += '</div><p class="hint">Arrastra un post-it hasta la página, o elige uno y toca la página. Luego escribe dentro. Para moverlo, arrastra su franja de arriba.</p>';
      }
    } else if(kind === 'tx'){
      var tc = onSel ? o.c : O.tx.c, tf = onSel ? o.fs : O.tx.fs;
      h = '<h4>' + (onSel ? 'Texto elegido' : 'Escribir con el teclado') + '</h4><div class="lbl">Color</div>' + swatches('tx.c', PEN_COLORS, tc, true) +
        '<div class="lbl">Tamaño de la letra</div>' + range('tx.fs', 12, 44, 1, tf, ' px') +
        '<div class="pv tx-pv" data-pv style="--tfs:' + tf + 'px;--tc:' + col(tc) + '">Hello!</div>' +
        (onSel ? '<button type="button" class="fbtn danger" data-act="del">Quitar este texto</button>'
               : '<p class="hint">Arrastra sobre la página para dibujar el marco y empieza a escribir. Si dibujas una barrita, su altura decide el tamaño de la letra.</p>');
    } else {
      h = '<h4>Seleccionar y mover</h4><p class="hint">Toca un post-it, un texto o el borde de una figura para elegirlo. Arrástralo para moverlo y usa los cuadritos para cambiar su tamaño. Para quitarlo, toca la <b>×</b> roja o presiona <kbd>Supr</kbd>.</p>' +
        '<p class="hint">Con esta herramienta también puedes responder los ejercicios y escuchar el inglés.</p>';
    }
    return h;
  }
  function renderFly(){
    fly.hidden = !flyOpen;
    if(!flyOpen){ fly.innerHTML = ''; return; }
    fly.innerHTML = panelHTML();
    placeFly();
  }
  function placeFly(){
    if(getComputedStyle(dock).position === 'absolute'){ fly.style.bottom = ''; return; }
    var r = dock.getBoundingClientRect();
    fly.style.bottom = Math.round(window.innerHeight - r.top + 8) + 'px';
  }
  function setOpt(path, v, final){
    var k = path.split('.'), grp = k[0], prop = k[1];
    if(prop === 'sw' || prop === 'fs' || prop === 'r') v = parseFloat(v);
    var o = selObj(), applies = o && ((grp === 'sh' && isShape(o)) || (grp === 'nt' && o.t === 'note') || (grp === 'tx' && o.t === 'tx'));
    O[grp][prop] = v;
    api.save();
    if(applies){
      if(!selPrev) selPrev = copy(o);
      if(grp === 'sh'){
        if(prop === 'c') o.c = v;
        else if(prop === 'sw') o.sw = v;
        else if(prop === 'k') o.t = v === 'rect' ? 'rect' : 'ell';
      } else if(grp === 'nt'){
        if(prop === 'c') o.c = v;
        else if(prop === 'k'){ var sz = NOTE_SIZE[v] || NOTE_SIZE.sq; o.bw = sz[0]; o.bh = sz[1]; }
      } else if(grp === 'tx'){
        if(prop === 'c') o.c = v;
        else if(prop === 'fs'){ o.fs = v; o.bh = Math.max(o.bh, Math.round(v * 1.5)); }
      }
      paintVisible();
      if(final){ commit([{ id: o.id, prev: selPrev, next: copy(o) }]); selPrev = null; }
      else persist();
    }
    if(final) renderFly();
    else liveFly(path, v);
    paintDock();
  }
  function liveFly(path, v){
    var out = fly.querySelector('[data-out="' + path + '"]');
    if(out) out.textContent = v + ' px';
    var pv = fly.querySelector('[data-pv]');
    if(!pv) return;
    var p = pv.querySelector('path');
    if(p && path === 'pen.sw') p.style.strokeWidth = v;
    if(p && path.slice(-2) === '.c') p.style.stroke = col(v);
    if(path === 'tx.fs') pv.style.setProperty('--tfs', v + 'px');
    if(path === 'tx.c') pv.style.setProperty('--tc', col(v));
    var any = fly.querySelector('input[type="color"][data-set="' + path + '"]');
    if(any && any.parentNode) any.parentNode.style.setProperty('--sc', v);
  }
  fly.addEventListener('click', function(e){
    var b = e.target.closest('button[data-set]');
    if(b){ setOpt(b.getAttribute('data-set'), b.getAttribute('data-v'), true); return; }
    var a = e.target.closest('[data-act]');
    if(!a) return;
    var act = a.getAttribute('data-act');
    if(act === 'del'){ removeSelected(); renderFly(); }
    else if(act === 'clear-pages') clearMarks(false);
    else if(act === 'clear-book') clearMarks(true);
  });
  fly.addEventListener('input', function(e){
    var t = e.target;
    if(t.matches('input[data-set]')) setOpt(t.getAttribute('data-set'), t.value, false);
  });
  fly.addEventListener('change', function(e){
    var t = e.target;
    if(t.matches('input[data-set]')) setOpt(t.getAttribute('data-set'), t.value, true);
  });

  /* arrastrar un post-it desde el panel hasta la página */
  fly.addEventListener('pointerdown', function(e){
    var sw = e.target.closest('.nt-sw');
    if(!sw || !R.book) return;
    e.preventDefault();
    var c = sw.getAttribute('data-c'), k = sw.getAttribute('data-k');
    O.nt.c = c;
    O.nt.k = k;
    api.save();
    if(tool !== 'nt'){ tool = 'nt'; spreadEl.setAttribute('data-ink', 'nt'); }
    var sx = e.clientX, sy = e.clientY, pid = e.pointerId, ghost = null;
    function mv(ev){
      if(ev.pointerId !== pid) return;
      if(!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6){
        var sz = NOTE_SIZE[k], s = R.L ? R.L.scale : 1;
        ghost = el('div', 'nt-ghost');
        ghost.style.width = Math.round(sz[0] * s) + 'px';
        ghost.style.height = Math.round(sz[1] * s) + 'px';
        ghost.style.setProperty('--nc', NOTE_COLORS[c][0]);
        document.body.appendChild(ghost);
        flyOpen = false;
        fly.hidden = true;
      }
      if(ghost){ ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
    }
    function up(ev){
      if(ev.pointerId !== pid) return;
      window.removeEventListener('pointermove', mv, true);
      window.removeEventListener('pointerup', up, true);
      window.removeEventListener('pointercancel', up, true);
      if(ghost){
        ghost.remove();
        var pg = slotPage(document.elementFromPoint(ev.clientX, ev.clientY));
        if(pg && !R.busy){ var p = mapper(pg)(ev); placeNote(pg, p.x, p.y, c, k); return; }
        flyOpen = true;
      }
      renderFly();
      paintDock();
    }
    window.addEventListener('pointermove', mv, true);
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', up, true);
  });

  /* ---------- borrar todo (con deshacer) ---------- */
  var tEl = el('div', 'mk-toast');
  tEl.setAttribute('role', 'status');
  document.body.appendChild(tEl);
  var tTimer = null;
  function toastUndo(msg){
    tEl.innerHTML = '<span>' + msg + '</span><button type="button">Deshacer</button>';
    tEl.classList.add('show');
    clearTimeout(tTimer);
    tTimer = setTimeout(function(){ tEl.classList.remove('show'); }, 6500);
    tEl.querySelector('button').onclick = function(){ tEl.classList.remove('show'); undo(); };
  }
  function clearMarks(all){
    if(!R.book) return;
    blurText();
    var vis = visibleIdx(), ch = [];
    data().items.slice().forEach(function(o){
      if(all || vis[pageOfObj(o)]) ch.push({ id: o.id, prev: copy(o), next: null });
    });
    if(!ch.length){ api.toast(all ? 'Este libro no tiene marcas.' : 'No hay marcas en estas páginas.'); return; }
    applyCh(ch, false);
    sel = null;
    commit(ch);
    flush();
    paintVisible();
    closeFly();
    toastUndo(all ? 'Se borraron todas las marcas del libro (' + ch.length + ').' : 'Se borraron las marcas de estas páginas (' + ch.length + ').');
  }

  /* ---------- teclado ---------- */
  document.addEventListener('keydown', function(e){
    if(readerEl.hidden || !R.book) return;
    var t = e.target, typing = t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]');
    var mod = (e.ctrlKey || e.metaKey) && !e.altKey;
    var key = (e.key || '').toLowerCase();
    if(mod && key === 'z'){ if(typing) return; e.preventDefault(); if(e.shiftKey) redo(); else undo(); return; }
    if(mod && key === 'y'){ if(typing) return; e.preventDefault(); redo(); return; }
    if(typing){ if(e.key === 'Escape' && isTa(t)){ e.preventDefault(); t.blur(); } return; }
    if((e.key === 'Delete' || e.key === 'Backspace') && sel){ e.preventDefault(); removeSelected(); return; }
    if(e.key === 'Escape'){
      if(flyOpen) closeFly();
      else if(sel) select(null);
      else if(tool !== 'sel') setTool('sel', true);
    }
  });
  window.addEventListener('resize', function(){ if(flyOpen) placeFly(); });

  spreadEl.setAttribute('data-ink', 'sel');
  paintDock();

  return {
    onPages: function(){
      if(G) G.cancel();
      sel = null;
      selPrev = null;
      hideRing();
      paintVisible();
      paintDock();
      if(flyOpen) renderFly();
    },
    refresh: function(){ paintVisible(); },
    close: function(){
      if(G) G.cancel();
      blurText();
      sel = null;
      closeFly();
      flush();
    },
    drawing: function(){ return tool !== 'sel' || !!G; },
    flush: flush,
    herramienta: function(t){ if(t) setTool(t, true); return tool; },
    deshacer: undo,
    rehacer: redo,
    datos: function(){ return R.book ? data() : null; }
  };
};

/* =========================================================
   Conexión de las marcas con el lector
   Crea las marcas para el libro abierto. Queda en IDC.marcas
   (o null si este archivo no tiene MarcasLibro).
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var S = IDC.estado.S, save = IDC.estado.save;
  var el = IDC.util.el, clamp = IDC.util.clamp, toast = IDC.util.toast;
  var reader = IDC.lector.reader, spreadEl = IDC.lector.spreadEl, slotL = IDC.lector.slotL,
      slotR = IDC.lector.slotR, R = IDC.lector.R, step = IDC.lector.step, goPage = IDC.lector.goPage;

  IDC.marcas = window.MarcasLibro ? window.MarcasLibro({
    R: R, S: S, save: save, toast: toast, el: el, clamp: clamp,
    spread: spreadEl, slots: [slotL, slotR], reader: reader,
    step: step, goPage: function(i){ goPage(i); }
  }) : null;
})(window.IDC);
