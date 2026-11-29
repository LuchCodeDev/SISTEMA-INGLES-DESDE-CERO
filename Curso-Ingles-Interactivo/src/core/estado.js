/* =========================================================
   Progreso guardado
   Lee y guarda en el navegador (localStorage) el tema, el libro elegido,
   la voz, el sonido y las respuestas de cada libro.
   La clave "inglesDesdeCero.v2" no cambia: así se conserva tu progreso.
   ========================================================= */
(function(IDC){
  'use strict';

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

  /* lo que este módulo ofrece a los demás */
  IDC.estado = {
    S: S, bookState: bookState, save: save
  };
})(window.IDC);
