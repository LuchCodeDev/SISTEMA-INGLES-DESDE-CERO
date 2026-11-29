/* =========================================================
   Índice lateral
   Cajón con las unidades y su avance, voz, sonido y reinicio del progreso.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var B = window.BIBLIOTECA;
  var S = IDC.estado.S, bookState = IDC.estado.bookState, save = IDC.estado.save;
  var ICON = IDC.util.ICON, el = IDC.util.el;
  var speak = IDC.voz.speak;
  var R = IDC.lector.R;

  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  var tocBtn = document.getElementById('tocBtn');
  var closeToc = document.getElementById('closeToc');
  var tocBody = document.getElementById('tocBody');
  var drawerSub = document.getElementById('drawerSub');
  IDC.ui.unitProg = {};
  IDC.ui.drawerOpen = false;
  drawer.inert = true;

  function tocLink(tag, title, pageIdx){
    var b = el('button', 'dlink');
    b.type = 'button';
    b.setAttribute('data-page', String(pageIdx + 1));
    b.innerHTML = '<span class="dtag">' + tag + '</span><span>' + title + '</span><span class="dn">' + (pageIdx + 1) + '</span>';
    return b;
  }
  function buildToc(book){
    tocBody.innerHTML = '';
    IDC.ui.unitProg = {};
    drawerSub.textContent = 'Libro ' + book.n + ' · Nivel ' + book.level;
    var g = el('div', 'dgroup u');
    g.style.setProperty('--u', book.color);
    g.appendChild(el('div', 'dunit', '<span class="dot2">' + ICON.star + '</span><span class="dt"><b>' + B.name + '</b><span>Libro ' + book.n + ' · ' + book.source + '</span></span>'));
    g.appendChild(tocLink('', 'Página de título', 0));
    g.appendChild(tocLink('', 'Índice', 1));
    book.intro.forEach(function(s){ g.appendChild(tocLink(s.skill || '', s.title, s.startPage)); });
    tocBody.appendChild(g);
    book.plan.forEach(function(pu){
      var unit = book.units.filter(function(x){ return x.n === pu.n; })[0];
      var grp = el('div', 'dgroup u');
      grp.style.setProperty('--u', pu.color);
      if(unit){
        var row = el('div', 'dunit', '<span class="dot2">' + pu.n + '</span><span class="dt"><b>Unidad ' + pu.n + ' · ' + pu.title + '</b><span>' + pu.es + '</span></span>');
        var prog = el('span', 'dprog', '');
        row.appendChild(prog);
        IDC.ui.unitProg[pu.n] = prog;
        grp.appendChild(row);
        grp.appendChild(tocLink('Portada', 'Unidad ' + pu.n, book.unitStart[pu.n]));
        unit.pages.forEach(function(s){
          grp.appendChild(tocLink(s.type === 'opener' ? 'Inicio' : (s.lesson || ''), s.type === 'opener' ? 'En esta unidad' : s.title, s.startPage));
        });
      } else {
        grp.appendChild(el('div', 'dunit locked', '<span class="dot2">' + pu.n + '</span><span class="dt"><b>Unidad ' + pu.n + ' · ' + pu.title + '</b><span>' + pu.es + ' · próximamente</span></span>' + ICON.lock));
      }
      tocBody.appendChild(grp);
    });
  }
  function openDrawer(){
    IDC.ui.drawerOpen = true;
    scrim.hidden = false;
    drawer.inert = false;
    drawer.setAttribute('aria-hidden', 'false');
    tocBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function(){ scrim.classList.add('open'); drawer.classList.add('open'); });
    var cur = tocBody.querySelector('.dlink.current');
    if(cur) cur.scrollIntoView({ block: 'center' });
    setTimeout(function(){ closeToc.focus(); }, 60);
  }
  function closeDrawer(){
    if(!IDC.ui.drawerOpen) return;
    IDC.ui.drawerOpen = false;
    scrim.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    tocBtn.setAttribute('aria-expanded', 'false');
    drawer.inert = true;
    setTimeout(function(){ if(!IDC.ui.drawerOpen) scrim.hidden = true; }, 260);
  }
  tocBtn.addEventListener('click', function(){ IDC.ui.drawerOpen ? closeDrawer() : openDrawer(); });
  closeToc.addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);

  var rateNormal = document.getElementById('rateNormal');
  var rateSlow = document.getElementById('rateSlow');
  function paintRate(){
    rateNormal.classList.toggle('on', S.rate >= 0.85);
    rateSlow.classList.toggle('on', S.rate < 0.85);
  }
  rateNormal.addEventListener('click', function(){ S.rate = 0.9; save(); paintRate(); speak('This is the normal speed.'); });
  rateSlow.addEventListener('click', function(){ S.rate = 0.65; save(); paintRate(); speak('This is the slow speed.'); });
  paintRate();

  var resetBtn = document.getElementById('resetBtn');
  IDC.ui.armed = false;
  resetBtn.addEventListener('click', function(){
    if(!R.book) return;
    if(!IDC.ui.armed){
      IDC.ui.armed = true;
      resetBtn.textContent = '¿Seguro? Toca otra vez';
      resetBtn.classList.add('armed');
      setTimeout(function(){ IDC.ui.armed = false; resetBtn.textContent = 'Reiniciar progreso'; resetBtn.classList.remove('armed'); }, 4000);
      return;
    }
    delete S.books[R.book.id];
    bookState(R.book.id).migrated = true;
    save();
    location.reload();
  });

  /* lo que este módulo ofrece a los demás */
  IDC.indice = {
    buildToc: buildToc, closeDrawer: closeDrawer
  };
})(window.IDC);
