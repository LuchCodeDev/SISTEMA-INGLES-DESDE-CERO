/* =========================================================
   Contenido de cada libro → bloques
   Convierte las unidades de src/data en bloques listos para paginar.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var bookState = IDC.estado.bookState, save = IDC.estado.save;
  var el = IDC.util.el, esc = IDC.util.esc, pad2 = IDC.util.pad2;
  var playRow = IDC.ejercicios.playRow, renderItem = IDC.ejercicios.renderItem;

  /* de módulos que se cargan después: se buscan en el momento de usarlas */
  function itemsOf(){ return IDC.paginacion.itemsOf.apply(null, arguments); }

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
      if(b.matches(IDC.paginacion.SPLIT)) itemsOf(b).forEach(function(it, k){ it.setAttribute('data-ii', String(k)); });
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

  /* lo que este módulo ofrece a los demás */
  IDC.bloques = {
    isReady: isReady, unitReady: unitReady, wireEn: wireEn, buildBook: buildBook
  };
})(window.IDC);
