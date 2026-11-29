/* =========================================================
   Lector
   Libro de argollas con dos páginas: escala, pestañas de unidades,
   animación de pasar página y navegación.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var bookState = IDC.estado.bookState, save = IDC.estado.save;
  var ICON = IDC.util.ICON, el = IDC.util.el, clamp = IDC.util.clamp, reduced = IDC.util.reduced;
  var synth = IDC.voz.synth;
  var SFX = IDC.sonidos.SFX;
  var unitReady = IDC.bloques.unitReady;
  var over = IDC.paginacion.over, paginate = IDC.paginacion.paginate;

  /* de módulos que se cargan después: se buscan en el momento de usarlas */
  function buildToc(){ return IDC.indice.buildToc.apply(null, arguments); }
  function closeDrawer(){ return IDC.indice.closeDrawer.apply(null, arguments); }
  function updateScores(){ return IDC.puntaje.updateScores.apply(null, arguments); }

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
    IDC.irAPagina.gotoInput.placeholder = String(first);
    if(IDC.marcas) IDC.marcas.onPages();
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
      if(!over(c)){ if(IDC.marcas) IDC.marcas.refresh(); return; }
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

  /* lo que este módulo ofrece a los demás */
  IDC.lector = {
    library: library, reader: reader, desk: desk, board: board, spreadEl: spreadEl, slotL: slotL,
    slotR: slotR, cornerPrev: cornerPrev, cornerNext: cornerNext, prevBtn: prevBtn,
    nextBtn: nextBtn, readerTitle: readerTitle, R: R, computeLayout: computeLayout,
    applyLayout: applyLayout, buildTabs: buildTabs, step: step, align: align, render: render,
    findMark: findMark, turn: turn, goPage: goPage, goSection: goSection, goUnit: goUnit,
    relayout: relayout, keepVisible: keepVisible
  };
})(window.IDC);
