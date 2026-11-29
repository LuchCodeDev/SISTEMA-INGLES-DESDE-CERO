/* =========================================================
   Arranque
   Eventos generales (teclado, rueda, botones) y apertura inicial.
   Se carga al final, cuando ya existen todos los módulos.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var B = window.BIBLIOTECA;
  var S = IDC.estado.S, bookState = IDC.estado.bookState, save = IDC.estado.save;
  var applyTheme = IDC.tema.applyTheme;
  var speak = IDC.voz.speak, speakList = IDC.voz.speakList;
  var SFX = IDC.sonidos.SFX, applySound = IDC.sonidos.applySound;
  var isReady = IDC.bloques.isReady, buildBook = IDC.bloques.buildBook;
  var library = IDC.lector.library, reader = IDC.lector.reader, desk = IDC.lector.desk,
      spreadEl = IDC.lector.spreadEl, cornerPrev = IDC.lector.cornerPrev,
      cornerNext = IDC.lector.cornerNext, prevBtn = IDC.lector.prevBtn, nextBtn = IDC.lector.nextBtn,
      R = IDC.lector.R, findMark = IDC.lector.findMark, turn = IDC.lector.turn,
      goPage = IDC.lector.goPage, goSection = IDC.lector.goSection, goUnit = IDC.lector.goUnit,
      relayout = IDC.lector.relayout;
  var closeDrawer = IDC.indice.closeDrawer;
  var updateScores = IDC.puntaje.updateScores;
  var whenFonts = IDC.abrirLibro.whenFonts, openBook = IDC.abrirLibro.openBook;
  var buildShelf = IDC.estante.buildShelf, layoutShelf = IDC.estante.layoutShelf,
      select = IDC.estante.select, renderInfo = IDC.estante.renderInfo,
      openFromShelf = IDC.estante.openFromShelf;
  var MK = IDC.marcas;

  prevBtn.addEventListener('click', function(){ turn(-1); });
  nextBtn.addEventListener('click', function(){ turn(1); });
  cornerPrev.addEventListener('click', function(){ turn(-1); });
  cornerNext.addEventListener('click', function(){ turn(1); });

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && IDC.ui.drawerOpen){ closeDrawer(); return; }
    var t = e.target;
    var inField = t && t.closest && t.closest('input, textarea, select');
    if((e.key === 'Enter' || e.key === ' ') && t && t.classList && t.classList.contains('en')){
      e.preventDefault();
      speak(t.getAttribute('data-say') || t.textContent, S.rate, t);
      return;
    }
    if(inField || IDC.ui.drawerOpen) return;
    if(!reader.hidden){
      if(e.key === 'ArrowRight'){ e.preventDefault(); turn(1); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); turn(-1); }
    } else if(!library.hidden){
      if(e.key === 'ArrowRight'){ e.preventDefault(); select(IDC.ui.sel + 1); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); select(IDC.ui.sel - 1); }
    }
  });

  /* rueda del ratón en el libro: hacia abajo pasa a la página siguiente, hacia arriba regresa */
  (function(){
    var acc = 0, lastTurn = 0, lastEvt = 0, armed = true;
    desk.addEventListener('wheel', function(e){
      if(reader.hidden || IDC.ui.drawerOpen || !R.book) return;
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
    IDC.ui.sel = B.libros.indexOf(B.libro(m[1]));
    library.hidden = true;
    openBook(B.libro(m[1]), null);
  } else {
    layoutShelf();
    renderInfo();
    whenFonts(layoutShelf);
  }
})(window.IDC);
