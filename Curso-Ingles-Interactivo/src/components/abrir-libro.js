/* =========================================================
   Abrir y cerrar un libro
   Paso de la biblioteca al lector y de regreso.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var B = window.BIBLIOTECA;
  var bookState = IDC.estado.bookState;
  var reduced = IDC.util.reduced;
  var synth = IDC.voz.synth;
  var SFX = IDC.sonidos.SFX;
  var buildBook = IDC.bloques.buildBook;
  var paginate = IDC.paginacion.paginate;
  var library = IDC.lector.library, reader = IDC.lector.reader, board = IDC.lector.board,
      readerTitle = IDC.lector.readerTitle, R = IDC.lector.R, computeLayout = IDC.lector.computeLayout,
      applyLayout = IDC.lector.applyLayout, buildTabs = IDC.lector.buildTabs, align = IDC.lector.align,
      render = IDC.lector.render, findMark = IDC.lector.findMark, relayout = IDC.lector.relayout;
  var buildToc = IDC.indice.buildToc, closeDrawer = IDC.indice.closeDrawer;
  var updateScores = IDC.puntaje.updateScores;

  /* de módulos que se cargan después: se buscan en el momento de usarlas */
  function layoutShelf(){ return IDC.estante.layoutShelf.apply(null, arguments); }
  function renderInfo(){ return IDC.estante.renderInfo.apply(null, arguments); }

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
    if(IDC.marcas) IDC.marcas.close();
    closeDrawer();
    if(R.busy && R.finish) R.finish();
    if(synth) synth.cancel();
    SFX.cover();
    showScreen('library');
    document.title = B.name + ' · Biblioteca';
    try{ history.replaceState(null, '', '#biblioteca'); }catch(e){}
    layoutShelf();
    renderInfo();
    var b = IDC.estante.shelfItems[IDC.ui.sel];
    if(b && b.classList.contains('opening')){
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ b.classList.remove('opening'); }); });
    }
  }
  document.getElementById('backBtn').addEventListener('click', closeBook);

  /* lo que este módulo ofrece a los demás */
  IDC.abrirLibro = {
    whenFonts: whenFonts, openBook: openBook
  };
})(window.IDC);
