/* =========================================================
   Ir a una página
   Escribe el número de página y el libro salta a ella.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var el = IDC.util.el, toast = IDC.util.toast, reduced = IDC.util.reduced;
  var R = IDC.lector.R, goPage = IDC.lector.goPage;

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

  /* lo que este módulo ofrece a los demás */
  IDC.irAPagina = {
    gotoInput: gotoInput
  };
})(window.IDC);
