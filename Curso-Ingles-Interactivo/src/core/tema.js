/* =========================================================
   Tema claro / oscuro
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var S = IDC.estado.S;
  var ICON = IDC.util.ICON;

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

  /* lo que este módulo ofrece a los demás */
  IDC.tema = {
    applyTheme: applyTheme
  };
})(window.IDC);
