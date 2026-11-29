/* =========================================================
   Voz
   Lee en inglés con la voz del navegador (speechSynthesis).
   ========================================================= */
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var S = IDC.estado.S;
  var toast = IDC.util.toast;

  var synth = window.speechSynthesis || null;
  var voice = null;
  function pickVoice(){
    if(!synth) return;
    var all = synth.getVoices();
    if(!all || !all.length) return;
    var en = all.filter(function(v){ return /^en[-_]US/i.test(v.lang); });
    if(!en.length) en = all.filter(function(v){ return /^en/i.test(v.lang); });
    var prefs = [/natural/i, /google us english/i, /aria|jenny|guy|zira|samantha|alex|david|mark/i];
    for(var i = 0; i < prefs.length; i++){
      var found = en.filter(function(v){ return prefs[i].test(v.name); });
      if(found.length){ voice = found[0]; return; }
    }
    voice = en[0] || null;
  }
  if(synth){
    pickVoice();
    if('onvoiceschanged' in synth) synth.onvoiceschanged = pickVoice;
  }
  function utter(text, rate){
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    if(voice) u.voice = voice;
    u.rate = rate || S.rate;
    return u;
  }
  function noVoice(){ toast('Tu navegador no tiene voz en inglés. Prueba con Microsoft Edge o Google Chrome.'); }
  function speak(text, rate, node){
    if(!synth){ noVoice(); return; }
    synth.cancel();
    var u = utter(text, rate);
    if(node){
      node.classList.add('speaking');
      u.onend = u.onerror = function(){ node.classList.remove('speaking'); };
    }
    synth.speak(u);
  }
  function speakList(nodes){
    if(!synth){ noVoice(); return; }
    synth.cancel();
    nodes.forEach(function(n){
      var u = utter(n.getAttribute('data-say') || n.textContent);
      u.onstart = function(){ n.classList.add('speaking'); };
      u.onend = u.onerror = function(){ n.classList.remove('speaking'); };
      synth.speak(u);
    });
  }

  /* lo que este módulo ofrece a los demás */
  IDC.voz = {
    synth: synth, utter: utter, noVoice: noVoice, speak: speak, speakList: speakList
  };
})(window.IDC);
