/* =========================================================
   Puntaje
   Cuenta los ejercicios resueltos por libro y por unidad.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var B = window.BIBLIOTECA;
  var bookState = IDC.estado.bookState;
  var R = IDC.lector.R;

  /* de módulos que se cargan después: se buscan en el momento de usarlas */
  function renderInfoProgress(){ return IDC.estante.renderInfoProgress.apply(null, arguments); }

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
      Object.keys(IDC.ui.unitProg).forEach(function(n){
        var pu = per[n] || { t: 0, d: 0 };
        IDC.ui.unitProg[n].textContent = pu.d + '/' + pu.t;
      });
    }
    renderInfoProgress();
  }

  /* lo que este módulo ofrece a los demás */
  IDC.puntaje = {
    bookCounts: bookCounts, updateScores: updateScores
  };
})(window.IDC);
