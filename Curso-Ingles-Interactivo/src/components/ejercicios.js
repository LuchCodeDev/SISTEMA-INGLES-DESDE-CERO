/* =========================================================
   Ejercicios
   Dibuja cada tipo de ejercicio (opción múltiple, espacios, escribir,
   escuchar, fichas, ordenar, parejas, varias respuestas) y lo corrige.
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var S = IDC.estado.S, save = IDC.estado.save;
  var ICON = IDC.util.ICON, el = IDC.util.el, esc = IDC.util.esc, norm = IDC.util.norm;
  var synth = IDC.voz.synth, utter = IDC.voz.utter, noVoice = IDC.voz.noVoice, speak = IDC.voz.speak;

  /* de módulos que se cargan después: se buscan en el momento de usarlas */
  function keepVisible(){ return IDC.lector.keepVisible.apply(null, arguments); }
  function updateScores(){ return IDC.puntaje.updateScores.apply(null, arguments); }

  function withBlank(q){ return String(q).replace('___', '<span class="blank">&nbsp;</span>'); }

  function feedback(box, fb, ok, item, correctText, canRetry, onRetry){
    box.classList.remove('is-ok', 'is-bad');
    box.classList.add(ok ? 'is-ok' : 'is-bad');
    fb.className = 'qfb show ' + (ok ? 'ok' : 'bad');
    if(ok){
      fb.innerHTML = '<span class="fbt">¡Correcto!</span>' + (item.ok ? '<span class="why">' + item.ok + '</span>' : '');
    } else {
      fb.innerHTML = '<span class="fbt">Todavía no. La respuesta correcta es: ' + esc(correctText) + '</span>' +
        (item.why ? '<span class="why">' + item.why + '</span>' : '') +
        (canRetry ? '<button class="retry" type="button">Intentar otra vez</button>' : '<span class="why">Corrige tu respuesta y vuelve a revisar.</span>');
      if(canRetry){
        fb.querySelector('.retry').addEventListener('click', function(){
          box.classList.remove('is-bad');
          fb.className = 'qfb';
          fb.innerHTML = '';
          onRetry();
        });
      }
    }
  }

  /* Opciones en un orden fijo pero mezclado (según el id del ejercicio),
     para que la respuesta no quede siempre en el mismo lugar. */
  function orderOpts(item){
    var o = item.o.slice();
    if(o.length < 3 || item.keepOrder) return o;
    var h = 2166136261;
    for(var i = 0; i < item.id.length; i++){ h ^= item.id.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for(var j = o.length - 1; j > 0; j--){
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      var k = h % (j + 1), t = o[j]; o[j] = o[k]; o[k] = t;
    }
    return o;
  }

  /* Mezcla fija según una semilla (el id), para fichas y opciones. */
  function seeded(arr, seed){
    var o = arr.slice(), h = 2166136261;
    for(var i = 0; i < seed.length; i++){ h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for(var j = o.length - 1; j > 0; j--){
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      var k = h % (j + 1), t = o[j]; o[j] = o[k]; o[k] = t;
    }
    return o;
  }
  function speakTexts(list, rate){
    if(!synth){ noVoice(); return; }
    synth.cancel();
    list.forEach(function(t){ synth.speak(utter(t, rate)); });
  }
  function playRow(say, label){
    var list = Array.isArray(say) ? say : [say];
    var row = el('div', 'qrow');
    var play = el('button', 'qbtn soft', ICON.play + ' ' + (label || 'Escuchar'));
    play.type = 'button';
    play.addEventListener('click', function(){ speakTexts(list, S.rate); });
    var slow = el('button', 'qbtn soft', 'Más lento');
    slow.type = 'button';
    slow.addEventListener('click', function(){ speakTexts(list, 0.6); });
    row.appendChild(play);
    row.appendChild(slow);
    return row;
  }
  function selectOf(options, cls){
    var sel = el('select', cls || 'qsel');
    var o0 = el('option', null, '—'); o0.value = ''; sel.appendChild(o0);
    options.forEach(function(x){ var o = el('option'); o.value = x; o.textContent = x; sel.appendChild(o); });
    return sel;
  }

  function renderItem(item, n, book, BS){
    var box = el('div', 'qi');
    box.setAttribute('data-id', item.id);
    var head = el('div', 'qhead');
    head.appendChild(el('span', 'qn', String(n)));
    var txt = el('div', 'qtext');
    if(item.instr) txt.appendChild(el('div', 'qinstr', item.instr));
    var q = el('div', 'qq');
    txt.appendChild(q);
    head.appendChild(txt);
    box.appendChild(head);
    var fb = el('div', 'qfb');
    var solved = BS.solved[item.id];

    function solve(answer){
      if(!BS.solved[item.id]){ BS.solved[item.id] = String(answer); save(); updateScores(); }
    }

    if(item.k === 'mc'){
      if(item.q) q.innerHTML = withBlank(item.q);
      if(item.say) box.appendChild(playRow(item.say));
      var opts = el('div', 'qopts');
      var buttons = [];
      orderOpts(item).forEach(function(opt){
        var b = el('button', 'opt');
        b.type = 'button';
        b.textContent = opt;
        buttons.push(b);
        opts.appendChild(b);
        b.addEventListener('click', function(){
          var ok = (opt === item.a);
          buttons.forEach(function(x){ x.disabled = true; if(ok && x === b) x.classList.add('ok'); });
          if(ok){
            var bl = q.querySelector('.blank');
            if(bl) bl.textContent = (opt === '(nada)' ? '—' : opt);
            solve(opt);
            feedback(box, fb, true, item);
          } else {
            b.classList.add('bad');
            feedback(box, fb, false, item, item.a, true, function(){
              buttons.forEach(function(x){ x.disabled = false; x.classList.remove('ok', 'bad'); });
            });
          }
          keepVisible(box);
        });
      });
      box.appendChild(opts);
      if(solved){
        buttons.forEach(function(x){ x.disabled = true; if(x.textContent === item.a) x.classList.add('ok'); });
        var bl0 = q.querySelector('.blank');
        if(bl0) bl0.textContent = item.a === '(nada)' ? '—' : item.a;
        feedback(box, fb, true, item);
      }
    } else if(item.k === 'drop'){
      /* Lista desplegable dentro de la oración (como "Dropdown" del eWorkbook). */
      if(item.say) box.appendChild(playRow(item.say));
      var dparts = String(item.q).split('___');
      q.appendChild(document.createTextNode(dparts[0]));
      var dsel = selectOf(orderOpts(item));
      dsel.setAttribute('aria-label', 'Elige una opción');
      q.appendChild(dsel);
      q.appendChild(document.createTextNode(dparts[1] || ''));
      var drow = el('div', 'qrow');
      var dchk = el('button', 'qbtn', 'Revisar'); dchk.type = 'button';
      drow.appendChild(dchk); box.appendChild(drow);
      dchk.addEventListener('click', function(){
        if(!dsel.value){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Elige una opción primero.</span>'; keepVisible(box); return; }
        var ok = dsel.value === item.a;
        if(ok){ solve(dsel.value); dsel.disabled = true; }
        feedback(box, fb, ok, item, item.a, false);
        keepVisible(box);
      });
      if(solved){ dsel.value = item.a; dsel.disabled = true; feedback(box, fb, true, item); }
    } else if(item.k === 'order'){
      /* Ordenar fichas (como "Order the words" del eWorkbook). */
      if(item.q) q.innerHTML = item.q;
      if(item.say) box.appendChild(playRow(item.say));
      var words = item.w.slice();
      var idx = words.map(function(_, i){ return i; });
      var mix = seeded(idx, item.id);
      if(mix.join() === idx.join()) mix.push(mix.shift());
      var line = el('div', 'oline' + (item.lines ? ' lines' : ''));
      var pool = el('div', 'otiles' + (item.lines ? ' lines' : ''));
      var tiles = [];
      mix.forEach(function(i, pos){
        var t = el('button', 'otile' + (item.lines ? ' line' : ''));
        t.type = 'button'; t.textContent = words[i]; t.setAttribute('data-pos', pos);
        t.addEventListener('click', function(){
          if(t.disabled) return;
          if(t.parentNode === pool){ line.appendChild(t); }
          else {
            var after = null;
            Array.prototype.forEach.call(pool.children, function(c){ if(!after && +c.getAttribute('data-pos') > pos) after = c; });
            pool.insertBefore(t, after);
          }
          box.classList.remove('is-bad'); fb.className = 'qfb'; fb.innerHTML = '';
        });
        tiles.push(t); pool.appendChild(t);
      });
      box.appendChild(line); box.appendChild(pool);
      var orow = el('div', 'qrow');
      var ochk = el('button', 'qbtn', 'Revisar'); ochk.type = 'button';
      var oclr = el('button', 'qbtn soft', 'Borrar'); oclr.type = 'button';
      orow.appendChild(ochk); orow.appendChild(oclr); box.appendChild(orow);
      var target = [words.join(' ')].concat(item.alt || []).map(norm);
      oclr.addEventListener('click', function(){
        tiles.slice().sort(function(a, b){ return a.getAttribute('data-pos') - b.getAttribute('data-pos'); })
          .forEach(function(t){ if(!t.disabled) pool.appendChild(t); });
        box.classList.remove('is-bad'); fb.className = 'qfb'; fb.innerHTML = '';
      });
      ochk.addEventListener('click', function(){
        if(pool.children.length){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Usa todas las fichas primero.</span>'; keepVisible(box); return; }
        var built = Array.prototype.map.call(line.children, function(t){ return t.textContent; }).join(' ');
        var ok = target.indexOf(norm(built)) >= 0;
        if(ok){ solve(built); tiles.forEach(function(t){ t.disabled = true; }); }
        feedback(box, fb, ok, item, item.show || words.join(' '), false);
        keepVisible(box);
      });
      if(solved){
        words.forEach(function(w, i){ var t = tiles[mix.indexOf(i)]; line.appendChild(t); t.disabled = true; });
        feedback(box, fb, true, item);
      }
    } else if(item.k === 'match'){
      /* Unir parejas (como "Match" del eWorkbook). */
      if(item.q) q.innerHTML = item.q;
      if(item.say) box.appendChild(playRow(item.say));
      var rights = seeded(item.pairs.map(function(p){ return p[1]; }), item.id);
      var mbox = el('div', 'mlist');
      var sels = item.pairs.map(function(p){
        var r = el('div', 'mrow');
        r.appendChild(el('span', 'mleft', esc(p[0])));
        var ms = selectOf(rights, 'qsel msel');
        ms.setAttribute('aria-label', 'Pareja de ' + p[0]);
        ms.addEventListener('change', function(){ r.classList.remove('ok', 'bad'); });
        r.appendChild(ms); mbox.appendChild(r);
        return { row: r, sel: ms, a: p[1] };
      });
      box.appendChild(mbox);
      var mrow = el('div', 'qrow');
      var mchk = el('button', 'qbtn', 'Revisar'); mchk.type = 'button';
      mrow.appendChild(mchk); box.appendChild(mrow);
      mchk.addEventListener('click', function(){
        if(sels.some(function(x){ return !x.sel.value; })){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Completa todas las parejas primero.</span>'; keepVisible(box); return; }
        var allOk = true;
        sels.forEach(function(x){ var good = x.sel.value === x.a; x.row.classList.toggle('ok', good); x.row.classList.toggle('bad', !good); if(!good) allOk = false; });
        if(allOk){ solve('ok'); sels.forEach(function(x){ x.sel.disabled = true; }); }
        feedback(box, fb, allOk, item, allOk ? '' : 'cambia las parejas marcadas en rojo', false);
        keepVisible(box);
      });
      if(solved){ sels.forEach(function(x){ x.sel.value = x.a; x.sel.disabled = true; x.row.classList.add('ok'); }); feedback(box, fb, true, item); }
    } else if(item.k === 'check'){
      /* Marcar todas las correctas (como "Check" del eWorkbook). */
      if(item.q) q.innerHTML = withBlank(item.q);
      if(item.say) box.appendChild(playRow(item.say));
      var copts = el('div', 'qopts');
      var cbtn = orderOpts(item).map(function(opt){
        var b = el('button', 'opt tog'); b.type = 'button'; b.textContent = opt; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function(){
          var on = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('sel', on); b.classList.remove('bad');
          box.classList.remove('is-bad'); fb.className = 'qfb'; fb.innerHTML = '';
        });
        copts.appendChild(b); return b;
      });
      box.appendChild(copts);
      var crow = el('div', 'qrow');
      var cchk = el('button', 'qbtn', 'Revisar'); cchk.type = 'button';
      crow.appendChild(cchk); box.appendChild(crow);
      cchk.addEventListener('click', function(){
        var picked = cbtn.filter(function(b){ return b.classList.contains('sel'); }).map(function(b){ return b.textContent; });
        if(!picked.length){ fb.className = 'qfb show bad'; fb.innerHTML = '<span class="fbt">Marca por lo menos una opción.</span>'; keepVisible(box); return; }
        var ok = picked.length === item.a.length && picked.every(function(x){ return item.a.indexOf(x) >= 0; });
        cbtn.forEach(function(b){ if(b.classList.contains('sel') && item.a.indexOf(b.textContent) < 0) b.classList.add('bad'); });
        if(ok){ solve(picked.join('|')); cbtn.forEach(function(b){ b.disabled = true; if(b.classList.contains('sel')) b.classList.add('ok'); }); }
        feedback(box, fb, ok, item, item.a.join(', '), false);
        keepVisible(box);
      });
      if(solved){ cbtn.forEach(function(b){ b.disabled = true; if(item.a.indexOf(b.textContent) >= 0){ b.classList.add('sel', 'ok'); } }); feedback(box, fb, true, item); }
    } else {
      var input = el('input', 'qin');
      input.type = 'text';
      input.id = 'in-' + book.id + '-' + item.id;
      input.setAttribute('autocomplete', 'off');
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('spellcheck', 'false');
      input.setAttribute('aria-label', 'Tu respuesta');

      if(item.k === 'blank'){
        var parts = String(item.q).split('___');
        q.appendChild(document.createTextNode(parts[0]));
        input.classList.add('inline');
        q.appendChild(input);
        q.appendChild(document.createTextNode(parts[1] || ''));
      } else if(item.q){
        q.innerHTML = item.q;
      }

      if(item.say && item.k !== 'listen') box.appendChild(playRow(item.say));
      if(item.k === 'listen'){
        var lrow = el('div', 'qrow');
        var play = el('button', 'qbtn soft', ICON.play + ' Escuchar');
        play.type = 'button';
        play.addEventListener('click', function(){ speak(item.say, S.rate); });
        var slow = el('button', 'qbtn soft', 'Más lento');
        slow.type = 'button';
        slow.addEventListener('click', function(){ speak(item.say, 0.6); });
        lrow.appendChild(play);
        lrow.appendChild(slow);
        box.appendChild(lrow);
      }

      var row = el('div', 'qrow');
      if(item.k !== 'blank'){
        input.placeholder = item.ph || 'Escribe tu respuesta';
        row.appendChild(input);
      }
      var check = el('button', 'qbtn', 'Revisar');
      check.type = 'button';
      row.appendChild(check);
      box.appendChild(row);

      var doCheck = function(){
        var val = input.value;
        if(!val.trim()){
          fb.className = 'qfb show bad';
          fb.innerHTML = '<span class="fbt">Escribe una respuesta primero.</span>';
          keepVisible(box);
          return;
        }
        var v = norm(val);
        var ok = item.a.some(function(x){ return norm(x) === v; });
        if(ok) solve(val);
        feedback(box, fb, ok, item, item.show || item.a[0], false);
        keepVisible(box);
      };
      check.addEventListener('click', doCheck);
      input.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); doCheck(); } });

      if(solved){
        input.value = solved;
        feedback(box, fb, true, item);
      }
    }
    box.appendChild(fb);
    return box;
  }

  /* lo que este módulo ofrece a los demás */
  IDC.ejercicios = {
    playRow: playRow, renderItem: renderItem
  };
})(window.IDC);
