/* =========================================================
   Paginación
   Llena páginas de ancho fijo sin que nada se corte y arma las páginas
   especiales (título, índice, portadillas y frases).
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var B = window.BIBLIOTECA;
  var el = IDC.util.el, strip = IDC.util.strip, pad2 = IDC.util.pad2, clamp = IDC.util.clamp;
  var unitReady = IDC.bloques.unitReady, wireEn = IDC.bloques.wireEn;

  var measureEl = document.getElementById('measure');
  var SPLIT = '.tbl-wrap, ul, ol, .vgrid, .dialog, .lessons, .skillgrid, .gloss, .email, .note, .reading';
  var QUOTES = [
    ['Practice makes progress.', 'La práctica te hace avanzar.'],
    ['Little by little, every day.', 'Poco a poco, cada día.'],
    ['Mistakes help you learn.', 'Los errores te ayudan a aprender.'],
    ['One page at a time.', 'Una página a la vez.'],
    ['You can do it!', '¡Tú puedes!'],
    ['Keep going!', '¡Sigue adelante!'],
    ['Every word counts.', 'Cada palabra cuenta.'],
    ['Learning is a journey.', 'Aprender es un viaje.']
  ];

  function over(c){ return c.scrollHeight > c.clientHeight + 1; }
  function hostOf(b){
    if(b.classList.contains('tbl-wrap')) return b.querySelector('tbody');
    if(b.classList.contains('email')) return b.querySelector('.ebody');
    if(b.classList.contains('reading')){
      if(b.hasAttribute('data-multi') || b.querySelectorAll(':scope > p').length > 1){ b.setAttribute('data-multi', '1'); return b; }
      return b.querySelector('p');
    }
    return b;
  }
  function itemsOf(b){
    var h = hostOf(b);
    return h ? Array.prototype.slice.call(h.children) : [];
  }
  function canSplit(b){ return !!(b.matches && b.matches(SPLIT) && itemsOf(b).length > 1); }
  function shellOf(b, cont){
    var s = b.cloneNode(true);
    var h = hostOf(s);
    while(h.firstChild) h.removeChild(h.firstChild);
    if(cont){
      s.setAttribute('data-cont', '1');
      var t = s.querySelector('.rtitle, .ehead');
      if(t) t.parentNode.removeChild(t);
    }
    return s;
  }
  function split(b, c){
    var items = itemsOf(b);
    var inline = hostOf(b).tagName === 'P';
    var first = shellOf(b, false);
    var fh = hostOf(first);
    c.appendChild(first);
    var k = 0;
    for(; k < items.length; k++){
      if(inline && k > 0) fh.appendChild(document.createTextNode(' '));
      var it = items[k].cloneNode(true);
      fh.appendChild(it);
      if(over(c)){ fh.removeChild(it); break; }
    }
    c.removeChild(first);
    if(k === 0 || k >= items.length) return null;
    if(b.classList.contains('note') && k === 1 && items[0].classList.contains('nt')) return null;
    if(b.classList.contains('reading') && k === 1 && items[0].classList.contains('rtitle')) return null;
    var rest = shellOf(b, true);
    var rh = hostOf(rest);
    for(var j = k; j < items.length; j++){
      if(inline && j > k) rh.appendChild(document.createTextNode(' '));
      rh.appendChild(items[j].cloneNode(true));
    }
    if(rest.hasAttribute('data-multi') && rest.querySelectorAll(':scope > p').length < 2) rest.removeAttribute('data-multi');
    if(b.tagName === 'OL'){
      var st = parseInt(b.getAttribute('start') || '1', 10);
      rest.setAttribute('start', String(st + k));
    }
    return { first: first, rest: rest };
  }
  function shrinkToFit(node, c){
    var z = clamp(Math.floor(c.clientHeight / c.scrollHeight * 100) / 100, 0.5, 1);
    node.style.zoom = String(z);
    var guard = 0;
    while(over(c) && z > 0.5 && guard++ < 8){ z = Math.round((z - 0.05) * 100) / 100; node.style.zoom = String(z); }
  }

  function paginate(book, L){
    var M = measureEl;
    M.className = 'measure' + (L.spread ? '' : ' single');
    M.style.width = L.pw + 'px';
    M.style.height = L.ph + 'px';
    M.style.setProperty('--pw', L.pw + 'px');
    M.style.setProperty('--ph', L.ph + 'px');
    M.style.setProperty('--fs', L.fs + 'px');
    M.innerHTML = '';
    var pages = [];
    var pg = null;
    book.unitStart = {};

    function side(){ return L.spread ? (pages.length % 2 === 0 ? 'pg-l' : 'pg-r') : 'pg-r'; }
    function shell(color, extra, unitN){
      var p = el('div', 'pg u ' + side() + (extra ? ' ' + extra : ''));
      p.style.setProperty('--u', color);
      p.unitN = unitN || 0;
      return p;
    }
    function commit(p){
      if(p.content){
        var c = p.content, last = c.lastElementChild;
        var used = last ? (last.offsetTop + last.offsetHeight - c.offsetTop) : 0;
        p.free = c.clientHeight ? 1 - used / c.clientHeight : 0;
      }
      if(p.parentNode === M) M.removeChild(p);
      pages.push(p);
    }
    function special(p){
      M.appendChild(p);
      var c = p.querySelector('.pg-content');
      if(c){ c.style.zoom = ''; if(over(c)) shrinkToFit(c, c); }
      commit(p);
    }
    function contentPage(sec){
      var p = shell(sec.color, '', sec.unit ? sec.unit.n : 0);
      var inn = el('div', 'pg-in');
      var a = sec.unit ? ('Unidad ' + sec.unit.n + ' · ' + sec.unit.title) : ('Libro ' + book.n + ' · ' + B.name);
      var bt = [sec.lesson, sec.skill].filter(Boolean).join(' · ') || strip(sec.title);
      inn.appendChild(el('div', 'pg-run', '<span class="run-a">' + a + '</span><span class="run-b">' + bt + '</span>'));
      var content = el('div', 'pg-content');
      inn.appendChild(content);
      inn.appendChild(el('div', 'pg-foot', '<span class="folio"></span>'));
      p.appendChild(inn);
      p.content = content;
      p.real = 0;
      p.sec = sec;
      M.appendChild(p);
      return p;
    }
    var curSec = null;
    function nextPage(){ commit(pg); pg = contentPage(curSec); }
    function place(block){
      var c = pg.content;
      c.appendChild(block);
      if(!over(c)){ if(!block.hasAttribute('data-keep')) pg.real++; return; }
      c.removeChild(block);
      if(canSplit(block)){
        var parts = split(block, c);
        if(parts){ c.appendChild(parts.first); pg.real++; nextPage(); place(parts.rest); return; }
      }
      if(pg.real === 0){
        c.appendChild(block);
        pg.real++;
        if(over(c)) shrinkToFit(block, c);
        return;
      }
      var carry = [];
      while(c.lastElementChild && c.lastElementChild.hasAttribute('data-keep')){
        carry.unshift(c.lastElementChild);
        c.removeChild(c.lastElementChild);
      }
      nextPage();
      carry.forEach(function(x){ pg.content.appendChild(x); });
      place(block);
    }
    function flow(sec){
      curSec = sec;
      var last = pages[pages.length - 1];
      /* si la página anterior de la misma unidad tiene bastante espacio libre, la sección empieza ahí */
      if(last && last.content && last.sec && last.sec.unit === sec.unit && sec.type !== 'opener' && last.free >= 0.4){
        pages.pop();
        M.appendChild(last);
        pg = last;
        sec.startPage = pages.length;
      } else {
        sec.startPage = pages.length;
        pg = contentPage(sec);
      }
      sec.blocks.forEach(function(b){ b.style.zoom = ''; place(b); });
      commit(pg);
      pg = null;
    }

    function named(p, key){ p.setAttribute('data-ak', key); return p; }
    special(titlePage(book, named(shell(book.color, 'pg-bleed'), 'title')));
    special(indexPage(book, named(shell(book.color, ''), 'index')));
    book.intro.forEach(flow);
    book.units.forEach(function(u, ui){
      if(L.spread && pages.length % 2 === 1) special(quotePage(named(shell(u.color, 'pg-bleed', u.n), 'quote-' + ui), ui));
      book.unitStart[u.n] = pages.length;
      var dv = named(shell(u.color, 'pg-bleed', u.n), 'div-' + u.n);
      dv.unitDivider = u.n;
      special(dividerPage(book, u, dv));
      u.pages.forEach(flow);
    });
    if(L.spread && pages.length % 2 === 1) special(quotePage(named(shell(book.color, 'pg-bleed'), 'quote-end'), book.units.length));

    pages.forEach(function(p, i){
      p.idx = i;
      var f = p.querySelector('.folio');
      if(f) f.textContent = String(i + 1);
    });
    book.pages = pages;
    book.layoutKey = L.key;
    // números de página en el índice
    var ix = pages[1];
    ix.querySelectorAll('[data-pgfor]').forEach(function(x){
      var v = x.getAttribute('data-pgfor').split(':');
      var pi = v[0] === 'unit' ? book.unitStart[v[1]] : (book.secById[v[1]] ? book.secById[v[1]].startPage : null);
      if(pi != null) x.textContent = 'p. ' + (pi + 1);
    });
    M.innerHTML = '';
  }

  /* páginas especiales */
  function titlePage(book, p){
    p.style.setProperty('--bk', book.color);
    p.style.setProperty('--bi', book.ink);
    var tiles = book.plan.map(function(u){
      return '<i class="' + (unitReady(book, u.n) ? 'on' : '') + '" style="--tc:' + u.color + '"></i>';
    }).join('');
    p.innerHTML =
      '<div class="tp">' +
        '<div class="tp-block">' +
          '<span class="tp-kicker">Libro ' + book.n + ' · Nivel ' + book.level + '</span>' +
          '<div class="tp-num">' + book.n + '</div>' +
          '<div class="tp-name">' + B.name + '</div>' +
          '<div class="tp-dots">' + tiles + '</div>' +
        '</div>' +
        '<div class="tp-body">' +
          '<p>Basado en ' + book.source + ' (American English): Student\'s Book y Workbook.</p>' +
          '<div class="prog"><div class="prog-top"><span>Tu progreso</span><span data-bookprog></span></div><div class="prog-track"><div class="prog-fill" data-bookbar style="width:0"></div></div></div>' +
          '<div class="tp-actions"><button class="cta" type="button" data-resume hidden>Continuar donde lo dejé</button></div>' +
          '<p>Pasa de página con los botones de abajo, la esquina de la hoja, la rueda del ratón, las flechas del teclado o deslizando el dedo.</p>' +
        '</div>' +
      '</div>';
    wireEn(p);
    return p;
  }
  function indexPage(book, p){
    var lines = book.intro.map(function(s){
      return '<button class="toc-line" type="button" data-goto="' + s.id + '"><span>' + s.title + '</span><span class="leader"></span><span class="pgn" data-pgfor="sec:' + s.id + '"></span></button>';
    }).join('');
    var cards = book.plan.map(function(u){
      var ready = unitReady(book, u.n);
      return '<button class="toc-card" type="button" style="--cc:' + u.color + '" ' + (ready ? 'data-goto-unit="' + u.n + '"' : 'disabled') + '>' +
        '<span class="tp-pg" ' + (ready ? 'data-pgfor="unit:' + u.n + '"' : '') + '>' + (ready ? '' : 'Pronto') + '</span>' +
        '<span class="tn">' + pad2(u.n) + '</span>' +
        '<span><b>' + u.title + '</b><span>' + u.es + '</span></span>' +
      '</button>';
    }).join('');
    p.innerHTML =
      '<div class="pg-in"><div class="pg-content">' +
        '<div class="toc-title"><h2>Índice</h2><span>Libro ' + book.n + ' · ' + book.level + '</span></div>' +
        '<div>' + lines + '</div>' +
        '<div class="toc-grid">' + cards + '</div>' +
      '</div><div class="pg-foot"><span class="folio"></span></div></div>';
    return p;
  }
  function dividerPage(book, u, p){
    var lessons = 0;
    u.pages.forEach(function(s){ if(s.lesson && /^\d[A-D]$/.test(s.lesson)) lessons++; });
    p.innerHTML =
      '<div class="dv">' +
        '<span class="dv-kicker">Unidad ' + u.n + '</span>' +
        '<span class="dv-side">Libro ' + book.n + ' · ' + u.title + '</span>' +
        '<div class="dv-num">' + pad2(u.n) + '</div>' +
        '<div class="dv-title">' + u.title + '</div>' +
        '<div class="dv-es">' + u.es + '</div>' +
        '<div class="dv-meta">' + (u.sb ? '<span>SB ' + u.sb + '</span>' : '') + (u.wb ? '<span>WB ' + u.wb + '</span>' : '') + '<span>Lecciones ' + u.n + 'A–' + u.n + 'D</span></div>' +
      '</div>';
    return p;
  }
  function quotePage(p, i){
    var q = QUOTES[i % QUOTES.length];
    p.innerHTML =
      '<div class="quote">' +
        '<span class="q-kicker">Frase para recordar</span>' +
        '<span class="q-mark">“</span>' +
        '<span class="q-en en noicon">' + q[0] + '</span>' +
        '<span class="q-es">' + q[1] + '</span>' +
        '<span class="q-tip">Tócala para escucharla y repítela en voz alta.</span>' +
      '</div>';
    wireEn(p);
    return p;
  }

  /* lo que este módulo ofrece a los demás */
  IDC.paginacion = {
    SPLIT: SPLIT, over: over, itemsOf: itemsOf, paginate: paginate
  };
})(window.IDC);
