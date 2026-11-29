/* =========================================================
   Biblioteca (estante 3D)
   Estante con los libros y la ficha del libro elegido.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var B = window.BIBLIOTECA;
  var S = IDC.estado.S, bookState = IDC.estado.bookState, save = IDC.estado.save;
  var el = IDC.util.el, clamp = IDC.util.clamp, toast = IDC.util.toast, reduced = IDC.util.reduced;
  var SFX = IDC.sonidos.SFX;
  var isReady = IDC.bloques.isReady, unitReady = IDC.bloques.unitReady;
  var library = IDC.lector.library;
  var bookCounts = IDC.puntaje.bookCounts;
  var openBook = IDC.abrirLibro.openBook;

  var shelfEl = document.querySelector('.shelf');
  var shelfVp = document.getElementById('shelfViewport');
  var shelfRow = document.getElementById('shelfRow');
  var shelfPrev = document.getElementById('shelfPrev');
  var shelfNext = document.getElementById('shelfNext');
  var dotsEl = document.getElementById('shelfDots');
  var info = document.getElementById('bookInfo');
  var shelfItems = [];
  var dotEls = [];
  IDC.ui.sel = clamp(S.shelf | 0, 0, B.libros.length - 1);
  var opening = false;
  var swipedAt = 0;
  var bookendL = el('div', 'bookend');
  var bookendR = el('div', 'bookend');

  function coverHTML(book){
    var tiles = book.plan.map(function(u){
      return '<i class="' + (unitReady(book, u.n) ? 'on' : '') + '" style="--tc:' + u.color + '"></i>';
    }).join('');
    return '<span class="cv-top">' + B.name + '</span>' +
      (isReady(book) ? '' : '<span class="cv-ribbon">Próximamente</span>') +
      '<span class="cv-num"><small>Libro</small>' + book.n + '</span>' +
      '<span class="cv-tiles">' + tiles + '</span>' +
      '<span class="cv-foot"><span>' + book.source.replace('Personal Best ', 'PB ') + '</span><span class="cv-level">' + book.level + '</span></span>';
  }
  function buildShelf(){
    shelfRow.appendChild(bookendL);
    shelfRow.appendChild(bookendR);
    B.libros.forEach(function(book, i){
      var b = el('button', 'b3d');
      b.type = 'button';
      b.style.setProperty('--bk', book.color);
      b.style.setProperty('--bi', book.ink);
      b.setAttribute('aria-label', 'Libro ' + book.n + ', nivel ' + book.level + (isReady(book) ? '' : ', próximamente'));
      b.innerHTML =
        '<div class="b3d-body">' +
          '<div class="b3d-face b3d-back"></div>' +
          '<div class="b3d-face b3d-pages"></div>' +
          '<div class="b3d-face b3d-top"></div>' +
          '<div class="b3d-face b3d-spine"><span class="sp-band"></span><span class="sp-title">' + B.name + '</span><span class="sp-level">' + book.level + '</span><span class="sp-num">' + book.n + '</span></div>' +
          '<div class="b3d-face b3d-inside">' + B.name + '<br>Libro ' + book.n + '</div>' +
          '<div class="b3d-cover"><div class="cv-out">' + coverHTML(book) + '</div><div class="cv-in"></div></div>' +
        '</div>';
      b.addEventListener('click', function(e){
        e.stopPropagation();
        if(Date.now() - swipedAt < 350) return;      /* fue un deslizamiento, no un toque */
        if(i === IDC.ui.sel) openFromShelf(null);
        else select(i);
      });
      shelfRow.appendChild(b);
      shelfItems.push(b);

      var d = el('button', 'dot');
      d.type = 'button';
      d.style.setProperty('--dc', book.color);
      d.setAttribute('aria-label', 'Libro ' + book.n);
      d.addEventListener('click', function(){ select(i); });
      dotsEl.appendChild(d);
      dotEls.push(d);
    });
  }
  function layoutShelf(){
    if(library.hidden) return;
    var vw = shelfVp.clientWidth;
    var W = clamp(Math.round(vw * 0.23), 140, 212);
    var H = Math.round(W * 1.42);
    var T = Math.round(W * 0.27);
    shelfEl.style.setProperty('--w', W + 'px');
    shelfEl.style.setProperty('--h', H + 'px');
    shelfEl.style.setProperty('--t', T + 'px');
    var gap = 16, extra = Math.round(W * 0.24);
    var x = 0, centers = [];
    shelfItems.forEach(function(b, i){
      var f = (i === IDC.ui.sel) ? W + extra * 2 : T;
      centers.push(x + f / 2);
      x += f + gap;
    });
    var total = x - gap;
    var off = vw / 2 - centers[IDC.ui.sel];
    shelfItems.forEach(function(b, i){
      b.style.left = (off + centers[i] - W / 2) + 'px';
      b.classList.toggle('sel', i === IDC.ui.sel);
      b.setAttribute('aria-current', i === IDC.ui.sel ? 'true' : 'false');
    });
    bookendL.style.left = (off - 30) + 'px';
    bookendR.style.left = (off + total + 14) + 'px';
    dotEls.forEach(function(d, i){ d.classList.toggle('on', i === IDC.ui.sel); d.setAttribute('aria-selected', i === IDC.ui.sel ? 'true' : 'false'); });
    shelfPrev.disabled = IDC.ui.sel === 0;
    shelfNext.disabled = IDC.ui.sel === B.libros.length - 1;
  }
  function select(i){
    i = clamp(i, 0, B.libros.length - 1);
    if(i === IDC.ui.sel || opening) return;
    SFX.slide();
    IDC.ui.sel = i;
    S.shelf = IDC.ui.sel;
    save();
    layoutShelf();
    renderInfo();
  }
  function renderInfo(){
    var book = B.libros[IDC.ui.sel];
    var ready = isReady(book);
    info.style.setProperty('--u', book.color);
    var BS = bookState(book.id);
    var chips = book.plan.map(function(u){
      var r = unitReady(book, u.n);
      return '<button class="chip" type="button" style="--cc:' + u.color + '" ' + (r ? 'data-open-unit="' + u.n + '"' : 'disabled') + '>' +
        '<span class="cn">' + u.n + '</span>' +
        '<span class="ct"><b>' + u.title + '</b><span>' + u.es + (r ? '' : ' · pronto') + '</span></span>' +
      '</button>';
    }).join('');
    var actions = ready
      ? '<div class="prog"><div class="prog-top"><span>Tu progreso</span><span data-infoprog></span></div><div class="prog-track"><div class="prog-fill" data-infobar style="width:0"></div></div></div>' +
        '<div class="info-actions"><button class="cta" type="button" data-open-book>' + (BS.mark ? 'Continuar leyendo' : 'Abrir el libro') + '</button>' +
        '<button class="cta ghost" type="button" data-open-index>Ver el índice</button></div>'
      : '<p class="info-note">Este libro todavía no está preparado. Cuando termines el Libro 1, pídele a Claude que lo arme con sus 8 unidades.</p>';
    info.innerHTML =
      '<div class="info-head">' +
        '<span class="badge solid">Libro ' + book.n + ' · Nivel ' + book.level + '</span>' +
        '<h2>' + B.name + '</h2>' +
        '<p>Basado en ' + book.source + '. 8 unidades' + (ready ? ': ' + book.units.length + ' listas para estudiar.' : '.') + '</p>' +
        actions +
      '</div>' +
      '<div class="chips" aria-label="Unidades del libro ' + book.n + '">' + chips + '</div>';
    renderInfoProgress();
  }
  function renderInfoProgress(){
    var book = B.libros[IDC.ui.sel];
    if(!book || !book.built) return;
    var c = bookCounts(book);
    var tx = info.querySelector('[data-infoprog]');
    var bar = info.querySelector('[data-infobar]');
    if(tx) tx.textContent = c.d + ' de ' + c.t + ' ejercicios';
    if(bar) bar.style.width = (c.t ? c.d / c.t * 100 : 0) + '%';
  }
  function openFromShelf(target){
    var book = B.libros[IDC.ui.sel];
    if(!isReady(book)){ toast('El Libro ' + book.n + ' estará disponible más adelante.'); return; }
    if(opening) return;
    opening = true;
    SFX.cover();
    var b = shelfItems[IDC.ui.sel];
    if(reduced){ opening = false; openBook(book, target); return; }
    b.classList.add('opening');
    setTimeout(function(){
      library.classList.add('fade-out');
      setTimeout(function(){ opening = false; openBook(book, target); }, 300);
    }, 650);
  }

  shelfPrev.addEventListener('click', function(){ select(IDC.ui.sel - 1); });
  shelfNext.addEventListener('click', function(){ select(IDC.ui.sel + 1); });
  (function(){
    var sx = 0, sy = 0, down = false;
    shelfVp.addEventListener('pointerdown', function(e){ down = true; sx = e.clientX; sy = e.clientY; });
    shelfVp.addEventListener('pointerup', function(e){
      if(!down) return;
      down = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if(Math.abs(dx) > 50 && Math.abs(dy) < 60){ swipedAt = Date.now(); select(IDC.ui.sel + (dx < 0 ? 1 : -1)); }
    });
    shelfVp.addEventListener('pointercancel', function(){ down = false; });
    /* un toque en el hueco entre dos lomos elige el libro más cercano */
    shelfVp.addEventListener('click', function(e){
      if(Date.now() - swipedAt < 350 || opening) return;
      var best = -1, bestD = Infinity;
      shelfItems.forEach(function(b, i){
        var face = b.querySelector(i === IDC.ui.sel ? '.cv-out' : '.b3d-spine');
        var r = face.getBoundingClientRect();
        if(e.clientY < r.top - 12 || e.clientY > r.bottom + 12) return;
        var dd = e.clientX < r.left ? r.left - e.clientX : (e.clientX > r.right ? e.clientX - r.right : 0);
        if(dd < bestD){ bestD = dd; best = i; }
      });
      if(best >= 0 && bestD <= 14 && best !== IDC.ui.sel) select(best);
    });
    /* rueda del ratón (arriba/abajo o de lado) y trackpad: mueven los libros */
    var wheelAcc = 0, wheelLast = 0;
    shelfEl.addEventListener('wheel', function(e){
      var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if(!d) return;
      e.preventDefault();
      if(e.deltaMode === 1) d *= 40;
      else if(e.deltaMode === 2) d *= 400;
      var now = Date.now();
      if(now - wheelLast > 600) wheelAcc = 0;
      wheelAcc += d;
      if(now - wheelLast < 260) return;
      if(Math.abs(wheelAcc) >= 40){
        select(IDC.ui.sel + (wheelAcc > 0 ? 1 : -1));
        wheelAcc = 0;
        wheelLast = now;
      }
    }, { passive: false });
  })();

  /* lo que este módulo ofrece a los demás */
  IDC.estante = {
    shelfItems: shelfItems, buildShelf: buildShelf, layoutShelf: layoutShelf, select: select,
    renderInfo: renderInfo, renderInfoProgress: renderInfoProgress, openFromShelf: openFromShelf
  };
})(window.IDC);
