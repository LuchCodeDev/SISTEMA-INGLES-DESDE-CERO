/* =========================================================
   Libro 4 · Unidad 5 · Money and shopping
   Student's Book p.40–47 · Workbook p.146–151
   ========================================================= */
(function(){
var U = { n: 5, title: 'Money and shopping', es: 'Dinero y compras', color: '#E5489A', sb: 'p.40–47', wb: 'p.146–151', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u5-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de dinero y de compras, decir qué pasa siempre o qué pasará si ocurre algo, hacer predicciones con distintos grados de seguridad, encontrar opiniones en un texto y devolver algo en una tienda con cortesía y firmeza.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Condicional cero y primero</li><li>Cláusulas de tiempo futuro</li><li>Predicciones: <i>will, going to, may, might</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>El dinero</li><li>Las compras</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>La entonación</li><li>El acento de <i>probably</i> y <i>definitely</i></li></ul></div>
    <div class="skill"><b>Lectura y conversación</b><ul><li>Identificar opiniones</li><li><i>even, just</i></li><li>Explicar qué está mal</li><li>Devolver algo en una tienda</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">5A</span><span class="lt"><b>Spend, spend, spend</b><span>Gastar, gastar, gastar</span></span><span class="lp">SB p.40</span></div>
    <div class="lesson"><span class="lc">5B</span><span class="lt"><b>Black Friday</b><span>El Black Friday</span></span><span class="lp">SB p.42</span></div>
    <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Tomorrow's world of shopping</b><span>Las compras del futuro</span></span><span class="lp">SB p.44</span></div>
    <div class="lesson"><span class="lc">5D</span><span class="lt"><b>It's not working</b><span>No funciona</span></span><span class="lp">SB p.46</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li>El <b>primer condicional</b> (Libro 3, 1C) y los conectores de tiempo <i>as soon as, until</i> (Libro 4, 2D).</li>
      <li><b>will, may, might</b> para predecir (Libro 2, 8A) y <b>be going to</b> (Libro 2, 3C).</li>
      <li>Verbos del dinero y de las compras (Libro 3, 5A y 5B).</li>
      <li>Opinión y actitud (Libro 3, 5B) y comprar ropa (Libro 1, 5D).</li>
    </ul>
  </div>`
});

/* ---------- 5A El dinero ---------- */
U.pages.push({
  id: 'b4u5-dinero', lesson: '5A', skill: 'Vocabulario', title: 'El dinero',
  html: `
<p class="lead">En 5A haces un quiz: ¿eres de los que gastan o de los que ahorran? (SB p.40). Los verbos del dinero son <b>repaso</b> (Libro 3, 5A); Vocabulary practice (SB p.99) agrega estos:</p>
<div class="vgrid">
  <div class="vcard"><span class="en">cash</span><span class="es">efectivo</span></div>
  <div class="vcard"><span class="en">coins</span><span class="es">monedas</span></div>
  <div class="vcard"><span class="en">bills</span><span class="es">billetes; también cuentas por pagar</span></div>
  <div class="vcard"><span class="en">credit card</span><span class="es">tarjeta de crédito</span></div>
  <div class="vcard"><span class="en">ATM</span><span class="es">cajero automático</span></div>
  <div class="vcard"><span class="en">savings account</span><span class="es">cuenta de ahorro</span></div>
  <div class="vcard"><span class="en">loan</span><span class="es">préstamo</span></div>
  <div class="vcard"><span class="en">mortgage</span><span class="es">hipoteca</span></div>
  <div class="vcard"><span class="en">taxes</span><span class="es">impuestos</span></div>
  <div class="vcard"><span class="en">wealthy</span><span class="es">adinerado</span></div>
  <div class="vcard"><span class="en">broke</span><span class="es">sin un centavo</span></div>
  <div class="vcard"><span class="en">save up (for)</span><span class="es">ahorrar (para algo)</span></div>
</div>
<h3>Verbos con preposición (SB p.99, ejercicio 2)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>lend money <b>to</b> · borrow money <b>from</b></td><td><span class="en">I borrowed Q100 from my brother.</span></td></tr>
    <tr><td>pay <b>by</b> credit card · pay <b>for</b> something</td><td><span class="en">Can I pay by card?</span> · <span class="en">I paid for the tickets.</span></td></tr>
    <tr><td>spend / waste money <b>on</b></td><td><span class="en">He wastes money on lottery tickets.</span></td></tr>
    <tr><td>take money <b>out</b> · pay money <b>into</b> an account</td><td><span class="en">I took out Q500 from the ATM.</span></td></tr>
    <tr><td>pay someone <b>back</b></td><td><span class="en">I'll pay you back on Friday.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">pay by card, no "with card"</div><p>Se dice <span class="en">pay by credit card</span> y <span class="en">pay in cash</span> (o <i>pay cash</i>).</p></div>`
});

/* ---------- 5A Condicionales y cláusulas de tiempo ---------- */
U.pages.push({
  id: 'b4u5-condicionales', lesson: '5A', skill: 'Gramática', title: 'Condicional cero y primero; cláusulas de tiempo futuro',
  html: `
<p class="lead">El primer condicional es <b>repaso</b> (Libro 3, 1C). El cuadro Grammar de SB p.41 y Grammar practice p.84 agregan el condicional cero, <b>unless</b> y las cláusulas de tiempo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tipo</th><th>Forma</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>cero</b></td><td>if + presente, presente</td><td>lo que siempre pasa</td><td><span class="en">If I feel stressed, I go for a walk.</span></td></tr>
    <tr><td><b>primero</b></td><td>if + presente, will + verbo</td><td>algo posible en el futuro y su resultado</td><td><span class="en">If it doesn't rain, we'll go to the lake.</span></td></tr>
    <tr><td><b>cláusula de tiempo</b></td><td>when / as soon as / until / before / after + presente, will + verbo</td><td>dos hechos futuros conectados</td><td><span class="en">As soon as I get paid, I'll pay you back.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Look!: unless = if … not</div><p><span class="en">Unless it rains, I'll go.</span> = <span class="en">If it doesn't rain, I'll go.</span></p></div>
<div class="note imp"><div class="nt">Look!: después de when, until, as soon as… va presente</div>
  <div class="pair"><span class="wrong"><span>I'll call you when I will arrive.</span></span><span class="right">I'll call you when I arrive.</span></div>
</div>
<div class="note tip"><div class="nt">if o when</div><p><b>if</b> = quizás pasa. <b>when</b> = seguro pasa.<br><span class="en">If I find a job, I'll buy a car.</span> · <span class="en">When I finish school, I'll look for a job.</span></p></div>`
});

/* ---------- 5A Entonación ---------- */
U.pages.push({
  id: 'b4u5-pron-entonacion', lesson: '5A', skill: 'Pronunciación', title: 'La entonación en los condicionales',
  html: `
<p class="lead">En SB p.41 (ejercicio 6): en las oraciones condicionales la voz <b>baja</b> al final ⤵. Si la oración empieza con <i>if</i> o <i>unless</i>, la voz sube un poco en la coma y baja al final.</p>
<ul class="ex-list">
  <li><span class="en">If it rains, ⤴ I take the bus. ⤵</span></li>
  <li><span class="en">I won't go unless you come with me. ⤵</span></li>
  <li><span class="en">If my sister has a cold, ⤴ I usually catch it. ⤵</span></li>
</ul>`
});

/* ---------- 5B Opiniones ---------- */
U.pages.push({
  id: 'b4u5-opiniones', lesson: '5B', skill: 'Lectura', title: 'Identificar opiniones',
  html: `
<p class="lead">En 5B un periodista pregunta a tres compradores qué piensan del Black Friday (SB p.42–43). Distinguir hechos y opiniones es <b>repaso</b> (Libro 1, 5B; Libro 3, 5B). El cuadro Skill de SB p.42 dice qué buscar:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Busca…</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>frases que introducen una opinión</td><td><span class="en">it seems to me that</span> · <span class="en">as far as I'm concerned</span> · <span class="en">if you ask me</span> · <span class="en">personally</span> · <span class="en">from my point of view</span></td></tr>
    <tr><td>adjetivos de opinión</td><td>amazing · disappointing · successful · disgusting · awful</td></tr>
    <tr><td>opiniones indirectas o con <b>like</b></td><td><span class="en">People aren't that polite.</span> (= son maleducados)<br><span class="en">It's like watching paint dry.</span> (= es aburridísimo)</td></tr>
  </tbody>
</table></div>
<div class="reading paras">
  <div class="rtitle">Should we have a "no shopping" day?</div>
  <p><span class="en" data-n="1">Marta, 45: "If you ask me, it's a great idea. We buy so many things we don't need. Personally, I think one day without shopping is good for the planet and for our wallets."</span><span class="en" data-n="2">Diego, 22: "As far as I'm concerned, it's a waste of time. People will just buy everything the next day. Trying to stop people from shopping is like trying to stop the rain."</span><span class="en" data-n="3">Lucía, 31: "I own a small clothes store, so for me it would be awful. One day without sales is a big problem for small businesses."</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '¿Quién opina qué?', note: 'Busca las frases y los adjetivos de opinión.', items: [
      { id: 'b4u5-r1', k: 'mc', keepOrder: true, q: 'Who thinks the idea is good?', o: ['Marta', 'Diego', 'Lucía'], a: 'Marta', why: '"it\'s a great idea".' },
      { id: 'b4u5-r2', k: 'mc', keepOrder: true, q: "Who thinks the idea won't work?", o: ['Marta', 'Diego', 'Lucía'], a: 'Diego', why: '"like trying to stop the rain" = imposible.' },
      { id: 'b4u5-r3', k: 'mc', keepOrder: true, q: 'Who uses an adjective to give a negative opinion?', o: ['Marta', 'Diego', 'Lucía'], a: 'Lucía', why: '"awful".' },
      { id: 'b4u5-r4', k: 'mc', instr: '¿Qué significa?', q: 'Trying to stop people from shopping is like trying to stop the rain.', o: ["It's impossible.", "It's easy.", "It's a good idea."], a: "It's impossible.", why: 'Una opinión con like.' }
    ]}
  ]
});

/* ---------- 5B even, just ---------- */
U.pages.push({
  id: 'b4u5-even-just', lesson: '5B', skill: 'Lectura', title: '<i>even</i> y <i>just</i>',
  html: `
<p class="lead">El Text builder de SB p.42:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td rowspan="3"><b>even</b> (incluso, aún)</td><td>algo sorprendente</td><td><span class="en">She speaks Spanish, English, and even K'iche'.</span></td></tr>
    <tr><td>reforzar una comparación</td><td><span class="en">The new phone is even faster than the old one.</span></td></tr>
    <tr><td>reforzar una negación</td><td><span class="en">He didn't even say goodbye.</span></td></tr>
    <tr><td rowspan="3"><b>just</b></td><td>solo</td><td><span class="en">There's just one bank in my town.</span></td></tr>
    <tr><td>exactamente</td><td><span class="en">This jacket is just my size.</span></td></tr>
    <tr><td>simplemente</td><td><span class="en">I just called to say hi.</span></td></tr>
  </tbody>
</table></div>`
});

/* ---------- 5C Las compras ---------- */
U.pages.push({
  id: 'b4u5-compras', lesson: '5C', skill: 'Vocabulario', title: 'Las compras',
  html: `
<p class="lead">En 5C lees cómo podríamos comprar en el futuro (SB p.44). Vocabulary practice (SB p.99, 5C) agrega estas palabras. <i>sale, refund, receipt</i> son <b>repaso</b> (Libro 3, 5B).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td>in-store shopping</td><td>comprar en la tienda (no por internet)</td></tr>
    <tr><td>browse</td><td>ver, curiosear productos</td></tr>
    <tr><td>salesclerk</td><td>dependiente, vendedor</td></tr>
    <tr><td>special offer</td><td>oferta especial</td></tr>
    <tr><td>reasonable</td><td>razonable (precio justo)</td></tr>
    <tr><td>in stock · sold out</td><td>disponible · agotado</td></tr>
    <tr><td>order (online)</td><td>pedir, encargar</td></tr>
    <tr><td>return</td><td>devolver</td></tr>
    <tr><td>item · products</td><td>artículo · productos</td></tr>
    <tr><td>delivery</td><td>entrega, envío</td></tr>
    <tr><td>cart · checkout</td><td>carrito · caja (para pagar)</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">The jacket was sold out, so I ordered it online.</span><span class="es">La chumpa estaba agotada, así que la pedí por internet.</span></li>
  <li><span class="en">I like to browse before I buy.</span><span class="es">Me gusta ver bien antes de comprar.</span></li>
</ul>`
});

/* ---------- 5C Predicciones ---------- */
U.pages.push({
  id: 'b4u5-predicciones', lesson: '5C', skill: 'Gramática', title: 'Predicciones: <i>will, be going to, may, might</i>',
  html: `
<p class="lead"><i>will, may, might</i> son <b>repaso</b> (Libro 2, 8A). El cuadro Grammar de SB p.45 y Grammar practice p.85 los comparan con <b>be going to</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Usa</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>will / won't</b></td><td>una predicción basada en tu opinión</td><td><span class="en">I think robots will do the housework.</span><br><span class="en">I don't think it will be expensive.</span></td></tr>
    <tr><td><b>be going to</b></td><td>una predicción basada en lo que ves ahora</td><td><span class="en">Look at those clouds! It's going to rain.</span></td></tr>
    <tr><td><b>may / might</b></td><td>algo posible, no seguro</td><td><span class="en">It may be cold later.</span><br><span class="en">Ana might come to dinner.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Look!: probably y definitely</div><p>Hacen la predicción menos o más segura. Van <b>después de will</b> pero <b>antes de won't</b>:<br><span class="en">He'll probably be late.</span> · <span class="en">He probably won't come.</span> · <span class="en">It's definitely going to rain.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I think I won't go.</span></span><span class="right">I don't think I'll go.</span></div>
  <div class="pair"><span class="wrong"><span>We maybe go.</span></span><span class="right">We may go. / Maybe we'll go.</span></div>
</div>`
});

/* ---------- 5C Acento de palabra ---------- */
U.pages.push({
  id: 'b4u5-pron-palabra', lesson: '5C', skill: 'Pronunciación', title: '<i>probably</i> y <i>definitely</i> al hablar rápido',
  html: `
<p class="lead">En SB p.45 (ejercicio 5): al hablar rápido, <b>probably</b> suena con dos sílabas ("<b>PROB</b>-ly") y <b>definitely</b> con tres ("<b>DEF</b>-nit-ly"). El acento va en la primera sílaba.</p>
<ul class="ex-list stress">
  <li><span class="en">He'll <b>prob</b>ably be <b>late</b>.</span></li>
  <li><span class="en">I'll <b>def</b>initely <b>call</b> you.</span></li>
  <li><span class="en">It's <b>def</b>initely not going to <b>snow</b>.</span></li>
</ul>`
});

/* ---------- 5D Devolver algo ---------- */
U.pages.push({
  id: 'b4u5-devolver', lesson: '5D', skill: 'Conversación', title: 'Explicar qué está mal y devolver algo',
  html: `
<p class="lead">En 5D, en Learning Curve, un cliente devuelve un visor de realidad virtual (SB p.46–47). El Conversation builder (SB p.46):</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Problema</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>aparatos eléctricos</b></td><td><span class="en">I can't get it to work / turn on.</span><br><span class="en">It's not working. / It won't work.</span><br><span class="en">It keeps crashing.</span><br><span class="en">There's something missing.</span><br><span class="en">There's something wrong with the…</span></td></tr>
    <tr><td><b>ropa y otras cosas</b></td><td><span class="en">It's too big / small / tight / baggy.</span><br><span class="en">It doesn't fit.</span><br><span class="en">It's broken / scratched / torn.</span><br><span class="en">It's the wrong size / model / color.</span><br><span class="en">I've changed my mind.</span></td></tr>
  </tbody>
</table></div>
<h3>Pedir con cortesía y firmeza (Skill, SB p.47)</h3>
<ul>
  <li>Usa <b>I'd like</b> y <b>Could I</b>: <span class="en">I'd like to exchange it.</span> · <span class="en">Could I return it, please?</span></li>
  <li>Suaviza con <b>I think, just, if that's possible</b>: <span class="en">I think I'd like a refund, if that's possible.</span></li>
  <li>Si no te convence la solución, sé claro con <b>to be honest</b> y <b>actually</b>: <span class="en">Actually, I'd prefer a refund.</span></li>
</ul>
<div class="dialog" data-dlg="dlg-b4u5">
  <div class="dl"><span class="who">Vendedor</span><span class="says"><span class="en">Good morning. Can I help you?</span><span class="es">Buenos días. ¿En qué le puedo ayudar?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Hi. I bought these headphones yesterday, but I can't get them to work. Could I return them, please?</span><span class="es">Hola. Compré estos audífonos ayer, pero no logro que funcionen. ¿Los puedo devolver?</span></span></div>
  <div class="dl"><span class="who">Vendedor</span><span class="says"><span class="en">Of course. Can I have a look? Yes, there's something wrong with the cable. Would you like to exchange them?</span><span class="es">Claro. ¿Puedo verlos? Sí, algo anda mal con el cable. ¿Quiere cambiarlos?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Actually, I think I'd prefer a refund, if that's possible.</span><span class="es">La verdad, creo que preferiría un reembolso, si se puede.</span></span></div>
  <div class="dl"><span class="who">Vendedor</span><span class="says"><span class="en">No problem. Could I have your receipt?</span><span class="es">No hay problema. ¿Me da su factura?</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b4u5">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u5-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">5A</span><span class="lt"><b>Seis cláusulas</b><span>Escribe seis oraciones con cláusulas de tiempo futuro y palabras del dinero.</span></span><span class="lp">SB p.41</span></div>
  <div class="lesson"><span class="lc">5B</span><span class="lt"><b>Tu opinión</b><span>Imagina que estuviste en la tienda el Black Friday. Escribe un párrafo con tu opinión.</span></span><span class="lp">SB p.43</span></div>
  <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Tres predicciones</b><span>Completa: Next week…, Next year…, In five years…</span></span><span class="lp">SB p.45</span></div>
  <div class="lesson"><span class="lc">5D</span><span class="lt"><b>En la tienda</b><span>Escribe una conversación en la que devuelves algo que no funciona.</span></span><span class="lp">SB p.47</span></div>
</div>
<h3>Verbos nuevos de la Unidad 5</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">save up</span></td><td>saved up</td><td>saved up</td><td>ahorrar</td></tr>
    <tr><td><span class="en">waste</span></td><td>wasted</td><td>wasted</td><td>desperdiciar</td></tr>
    <tr><td><span class="en">browse</span></td><td>browsed</td><td>browsed</td><td>curiosear, ver</td></tr>
    <tr><td><span class="en">order</span></td><td>ordered</td><td>ordered</td><td>pedir, encargar</td></tr>
    <tr><td><span class="en">return</span></td><td>returned</td><td>returned</td><td>devolver</td></tr>
    <tr><td><span class="en">exchange</span></td><td>exchanged</td><td>exchanged</td><td>cambiar</td></tr>
    <tr><td><span class="en">tear</span></td><td>tore</td><td>torn</td><td>romper, rasgar</td></tr>
    <tr><td><span class="en">crash</span></td><td>crashed</td><td>crashed</td><td>bloquearse, chocar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u5-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: condicionales, predicciones y even/just',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Condicionales y cláusulas de tiempo', items: [
      { id: 'b4u5-g01', k: 'mc', q: 'If you heat ice, it ___.', o: ['melts', 'will melt', 'melted'], a: 'melts', why: 'Siempre pasa: condicional cero.' },
      { id: 'b4u5-g02', k: 'mc', q: "If I see Ana tomorrow, I ___ her.", o: ["'ll tell", 'tell', 'told'], a: "'ll tell", why: 'Futuro posible: will.' },
      { id: 'b4u5-g03', k: 'mc', q: "I'll call you as soon as I ___ home.", o: ['get', "'ll get", 'got'], a: 'get', why: 'Después de as soon as: presente.' },
      { id: 'b4u5-g04', k: 'mc', q: "___ you hurry, you'll miss the bus.", o: ['Unless', 'If', 'When'], a: 'Unless', why: 'Unless = if … not.' },
      { id: 'b4u5-g05', k: 'blank', q: "We won't start dinner until Dad ___ (arrive).", a: ['arrives'], why: 'until + presente.' },
      { id: 'b4u5-g06', k: 'write', instr: 'Escribe la misma idea con unless:', q: "If you don't study, you won't pass.", a: ["Unless you study, you won't pass", 'Unless you study you will not pass', "You won't pass unless you study"], show: "Unless you study, you won't pass.", why: 'unless + afirmativo.' }
    ]},
    { title: 'B. Predicciones', items: [
      { id: 'b4u5-g07', k: 'mc', q: "Look at that man on the ladder! He ___ fall.", o: ["'s going to", "'ll", 'might not'], a: "'s going to", why: 'Lo ves ahora: going to.' },
      { id: 'b4u5-g08', k: 'mc', q: "I'm not sure, but I ___ go to the party.", o: ['might', 'will definitely', "'m going to"], a: 'might', why: 'No seguro: might.' },
      { id: 'b4u5-g09', k: 'mc', instr: '¿Cuál es correcta?', o: ["He probably won't come.", "He won't probably come.", 'He probably not will come.'], a: "He probably won't come.", why: "probably va antes de won't." },
      { id: 'b4u5-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ["I don't think it'll rain.", "I think it won't rain.", "I don't think it rains."], a: "I don't think it'll rain.", why: "Se niega think: I don't think…" }
    ]},
    { title: 'C. even y just', items: [
      { id: 'b4u5-g11', k: 'mc', q: "He didn't ___ say thank you!", o: ['even', 'just', 'only'], a: 'even', why: 'Refuerza la negación.' },
      { id: 'b4u5-g12', k: 'mc', q: 'This bag is ___ what I was looking for.', o: ['just', 'even', 'already'], a: 'just', why: 'just = exactamente.' },
      { id: 'b4u5-g13', k: 'mc', q: 'The new mall is ___ bigger than the old one.', o: ['even', 'just', 'yet'], a: 'even', why: 'Refuerza una comparación.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u5-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: dinero, compras y devoluciones',
  html: `<p class="lead">Vocabulario y frases de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. El dinero', items: [
      { id: 'b4u5-v01', k: 'mc', q: "I can't go out tonight. I'm completely ___.", o: ['broke', 'wealthy', 'cash'], a: 'broke', why: 'broke = sin dinero.' },
      { id: 'b4u5-v02', k: 'mc', q: 'I need some cash. Is there an ___ near here?', o: ['ATM', 'loan', 'mortgage'], a: 'ATM', why: 'ATM = cajero.' },
      { id: 'b4u5-v03', k: 'mc', q: 'Can I pay ___ credit card?', o: ['by', 'with', 'in'], a: 'by', why: 'pay by credit card.' },
      { id: 'b4u5-v04', k: 'blank', q: "Don't waste your money ___ things you don't need.", a: ['on'], why: 'waste money on.' },
      { id: 'b4u5-v05', k: 'write', instr: 'Traduce al inglés:', q: 'Estoy ahorrando para una bicicleta.', a: ["I'm saving up for a bike", 'I am saving up for a bike', "I'm saving up for a bicycle", "I'm saving for a bike"], show: "I'm saving up for a bike.", why: 'save up for.' }
    ]},
    { title: 'B. Las compras', items: [
      { id: 'b4u5-v06', k: 'mc', q: "Sorry, that model is ___. We don't have any more.", o: ['sold out', 'in stock', 'reasonable'], a: 'sold out', why: 'sold out = agotado.' },
      { id: 'b4u5-v07', k: 'mc', q: "I'm just ___, thanks.", o: ['browsing', 'ordering', 'returning'], a: 'browsing', why: 'Solo estoy viendo.' },
      { id: 'b4u5-v08', k: 'mc', q: 'The price is very ___. Only Q150.', o: ['reasonable', 'sold out', 'in-store'], a: 'reasonable', why: 'reasonable = razonable.' },
      { id: 'b4u5-v09', k: 'blank', q: 'Free ___ for orders over Q300! (envío)', a: ['delivery'], why: 'delivery = envío.' }
    ]},
    { title: 'C. Devolver algo', items: [
      { id: 'b4u5-v10', k: 'mc', q: "These pants are too small. They don't ___.", o: ['fit', 'work', 'match'], a: 'fit', why: "It doesn't fit." },
      { id: 'b4u5-v11', k: 'mc', q: 'My laptop keeps ___. I have to restart it all the time.', o: ['crashing', 'tearing', 'fitting'], a: 'crashing', why: 'It keeps crashing.' },
      { id: 'b4u5-v12', k: 'mc', instr: '¿Cuál es la forma más cortés?', o: ["I'd like to exchange it, if that's possible.", 'Change it.', 'I want another one now.'], a: "I'd like to exchange it, if that's possible.", why: "I'd like + if that's possible." },
      { id: 'b4u5-v13', k: 'mc', instr: 'No te convence la solución. Dices:', o: ["Actually, I'd prefer a refund.", 'OK, fine.', 'Whatever.'], a: "Actually, I'd prefer a refund.", why: 'Firme pero cortés: actually.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5A ---------- */
U.pages.push({
  id: 'b4u5-ewb-5a', lesson: 'eWorkbook', skill: '5A · Language', title: 'Como en tu eWorkbook: 5A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 5), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: completa con el cuadro', note: 'Como en la plataforma: completa con los verbos del cuadro.', bank: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], items: [
      { id: 'b4u5-w001', k: 'drop', q: "I'll wash your car every week if you ___ me.", o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: 'pay', why: 'if + presente (you pay).' },
      { id: 'b4u5-w002', k: 'drop', q: 'If you ___ hard, you usually get good grades.', o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: 'study', why: 'Condicional cero.' },
      { id: 'b4u5-w003', k: 'drop', q: 'You can have my old bike as soon as Dad ___ me a new one.', o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: 'buys', why: 'as soon as + presente.' },
      { id: 'b4u5-w004', k: 'drop', q: "If the store doesn't lower the price, I ___ it.", o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: "won't buy", why: 'Resultado futuro: will.' },
      { id: 'b4u5-w005', k: 'drop', q: 'Ana ___ her exams unless she starts studying.', o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: "won't pass", why: 'Resultado futuro.' },
      { id: 'b4u5-w006', k: 'drop', q: 'If she ___ in the evening, she always feels tired the next day.', o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: 'studies', why: 'Condicional cero, she: studies.' },
      { id: 'b4u5-w007', k: 'drop', q: "If you need money for the bus, you can ___ some from me.", o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: 'borrow', why: 'borrow from = pedir prestado.' },
      { id: 'b4u5-w008', k: 'drop', q: "When my brother ___ me back, I'll buy a new phone.", o: ['borrow', 'buys', 'pay', 'pays', 'studies', 'study', "won't buy", "won't pass"], a: 'pays', why: 'when + presente.' }
    ]},
    { title: '2 · Grammar: escribe la oración', note: 'Como en la plataforma: escribe un condicional o una cláusula de tiempo. Usa comas cuando haga falta.', items: [
      { id: 'b4u5-w009', k: 'write', q: 'I / not call you / unless / you / need me', a: ["I won't call you unless you need me", 'I will not call you unless you need me'], show: "I won't call you unless you need me.", why: 'will + unless + presente.' },
      { id: 'b4u5-w010', k: 'write', q: 'If you / not have / an umbrella / I / lend you mine', a: ["If you don't have an umbrella, I'll lend you mine", "If you don't have an umbrella, I will lend you mine", 'If you do not have an umbrella, I will lend you mine'], show: "If you don't have an umbrella, I'll lend you mine.", why: 'Primer condicional.' },
      { id: 'b4u5-w011', k: 'write', q: 'If / you / mix / blue and yellow / you / get / green', a: ['If you mix blue and yellow, you get green', 'If you mix blue and yellow you get green'], show: 'If you mix blue and yellow, you get green.', why: 'Condicional cero: siempre pasa.' },
      { id: 'b4u5-w012', k: 'write', q: 'As soon as / I / get paid / I / buy / new shoes', a: ["As soon as I get paid, I'll buy new shoes", 'As soon as I get paid, I will buy new shoes'], show: "As soon as I get paid, I'll buy new shoes.", why: 'as soon as + presente, will.' },
      { id: 'b4u5-w013', k: 'write', q: 'We / not leave / until / the rain / stop', a: ["We won't leave until the rain stops", 'We will not leave until the rain stops'], show: "We won't leave until the rain stops.", why: 'until + presente.' },
      { id: 'b4u5-w014', k: 'write', q: 'If / my dog / see / a cat / it / bark', a: ['If my dog sees a cat, it barks', 'If my dog sees a cat it barks'], show: 'If my dog sees a cat, it barks.', why: 'Condicional cero.' }
    ]},
    { title: '3 · Pronunciation: ¿cero o primero?', note: 'En la plataforma grabas tu voz. Aquí escucha, decide qué condicional es y repite con la voz bajando al final.', items: [
      { id: 'b4u5-w015', k: 'mc', keepOrder: true, say: "If we go out, it's usually to the movies.", q: "If we go out, it's usually to the movies.", o: ['Zero (siempre)', 'First (futuro posible)'], a: 'Zero (siempre)', why: 'Lo que pasa normalmente.' },
      { id: 'b4u5-w016', k: 'mc', keepOrder: true, say: "We'll be late if you don't hurry.", q: "We'll be late if you don't hurry.", o: ['Zero (siempre)', 'First (futuro posible)'], a: 'First (futuro posible)', why: 'will: futuro.' },
      { id: 'b4u5-w017', k: 'mc', keepOrder: true, say: "I won't go to the party unless Ana goes.", q: "I won't go to the party unless Ana goes.", o: ['Zero (siempre)', 'First (futuro posible)'], a: 'First (futuro posible)', why: "won't: futuro." },
      { id: 'b4u5-w018', k: 'mc', keepOrder: true, say: "If it's too hot, I open the window.", q: "If it's too hot, I open the window.", o: ['Zero (siempre)', 'First (futuro posible)'], a: 'Zero (siempre)', why: 'Una costumbre.' },
      { id: 'b4u5-w019', k: 'mc', keepOrder: true, say: "If you call me tonight, I'll tell you the news.", q: "If you call me tonight, I'll tell you the news.", o: ['Zero (siempre)', 'First (futuro posible)'], a: 'First (futuro posible)', why: "tonight + I'll." },
      { id: 'b4u5-w020', k: 'mc', keepOrder: true, say: 'My sister gets angry if we use her phone.', q: 'My sister gets angry if we use her phone.', o: ['Zero (siempre)', 'First (futuro posible)'], a: 'Zero (siempre)', why: 'Siempre pasa.' }
    ]},
    { title: '4 · Vocabulary: el dinero', note: 'Como en la plataforma: elige la palabra del cuadro que significa lo mismo.', bank: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], items: [
      { id: 'b4u5-w021', k: 'drop', q: 'My uncle pays me in paper and metal money. → ___', o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'cash', why: 'cash = efectivo.' },
      { id: 'b4u5-w022', k: 'drop', q: "They're very rich: two houses and a farm. → ___", o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'wealthy', why: 'wealthy = adinerado.' },
      { id: 'b4u5-w023', k: 'drop', q: 'The machine only takes pieces of metal money. → ___', o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'coins', why: 'coins = monedas.' },
      { id: 'b4u5-w024', k: 'drop', q: "Money from the bank that you pay back later. → ___", o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'loan', why: 'loan = préstamo.' },
      { id: 'b4u5-w025', k: 'drop', q: "I can't go to the movies. I have no money at all. → ___", o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'broke', why: 'broke = sin dinero.' },
      { id: 'b4u5-w026', k: 'drop', q: 'Money that everyone pays to the government. → ___', o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'taxes', why: 'taxes = impuestos.' },
      { id: 'b4u5-w027', k: 'drop', q: 'A loan from the bank to buy a house. → ___', o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'mortgage', why: 'mortgage = hipoteca.' },
      { id: 'b4u5-w028', k: 'drop', q: 'The electricity and phone payments arrived today. → ___', o: ['bills', 'broke', 'cash', 'coins', 'loan', 'mortgage', 'taxes', 'wealthy'], a: 'bills', why: 'bills = cuentas por pagar.' }
    ]},
    { title: '5 · Vocabulary: lo mismo con otras palabras', note: 'Como en la plataforma: completa la segunda oración para que signifique lo mismo.', items: [
      { id: 'b4u5-w029', k: 'blank', q: 'Eva let Kris have Q50 until Friday. → Eva ___ Kris Q50 until Friday.', a: ['lent'], why: 'lend → lent.' },
      { id: 'b4u5-w030', k: 'blank', q: 'Pedro got Q200 from the ATM. → Pedro ___ out Q200 from the ATM.', a: ['took'], why: 'take out → took out.' },
      { id: 'b4u5-w031', k: 'blank', q: 'Rosa bought pizza for all of us. → Rosa ___ for our pizzas.', a: ['paid'], why: 'pay for → paid for.' },
      { id: 'b4u5-w032', k: 'blank', q: 'Luis lent Ana the bus fare. → Ana ___ the bus fare from Luis.', a: ['borrowed'], why: 'borrow from.' },
      { id: 'b4u5-w033', k: 'blank', q: 'Carla gave Juan the money she owed him. → Carla paid Juan ___.', a: ['back'], why: 'pay back.' },
      { id: 'b4u5-w034', k: 'blank', q: 'I bought the shoes with my credit card. → I paid for the shoes ___ credit card.', a: ['by'], why: 'pay by credit card.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5B ---------- */
U.pages.push({
  id: 'b4u5-ewb-5b', lesson: 'eWorkbook', skill: '5B · Skills', title: 'Como en tu eWorkbook: 5B',
  html: `<p class="lead">Un periodista pregunta qué piensan de un día sin compras.</p>
<div class="reading paras">
  <div class="rtitle">No Shopping Saturday</div>
  <p><span class="en" data-n="A">Have you heard about "No Shopping Saturday"? I hadn't, until a friend sent me a message about it last week. The idea is simple: for one day, nobody buys anything. I went to a shopping mall in Zone 10 to ask people what they think.</span><span class="en" data-n="B">Sofía, 19, a student: "If you ask me, it's a brilliant idea. My friends and I buy clothes every month, and we don't even need them. One day without shopping won't change the world, but it might make people think."</span><span class="en" data-n="C">Andrés, 40, a salesclerk: "Personally, I think it's a bit silly. People will just buy everything on Sunday. And for workers like me, a day with no customers is like watching paint dry!"</span><span class="en" data-n="D">Teresa, 65, retired: "It seems to me that young people buy too much these days. When I was young, we just bought what we needed. But I'm not going to stop shopping on Saturday. It's when I buy food for the week!"</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: lee rápido', note: 'Como en la plataforma: lee rápido. ¿Verdadero o falso?', items: [
      { id: 'b4u5-w035', k: 'mc', keepOrder: true, q: 'The writer knew about the day for a long time.', o: ['True', 'False'], a: 'False', why: 'Se enteró la semana pasada.' },
      { id: 'b4u5-w036', k: 'mc', keepOrder: true, q: 'The writer went to a mall to talk to people.', o: ['True', 'False'], a: 'True', why: 'Párrafo A.' },
      { id: 'b4u5-w037', k: 'mc', keepOrder: true, q: 'Everyone in the article loves the idea.', o: ['True', 'False'], a: 'False', why: 'Andrés cree que es una tontería.' },
      { id: 'b4u5-w038', k: 'mc', keepOrder: true, q: 'One of the people works in a store.', o: ['True', 'False'], a: 'True', why: 'Andrés es salesclerk.' }
    ]},
    { title: '2 · Reading: ¿quién opina eso?', note: 'Como en la plataforma: elige la persona. Si nadie lo dice, elige Nobody.', items: [
      { id: 'b4u5-w039', k: 'mc', keepOrder: true, q: "It's a good idea.", o: ['Sofía', 'Andrés', 'Teresa', 'Nobody'], a: 'Sofía', why: '"it\'s a brilliant idea".' },
      { id: 'b4u5-w040', k: 'mc', keepOrder: true, q: "The day won't change how people shop.", o: ['Sofía', 'Andrés', 'Teresa', 'Nobody'], a: 'Andrés', why: '"People will just buy everything on Sunday."' },
      { id: 'b4u5-w041', k: 'mc', keepOrder: true, q: 'People in the past bought less.', o: ['Sofía', 'Andrés', 'Teresa', 'Nobody'], a: 'Teresa', why: '"we just bought what we needed".' },
      { id: 'b4u5-w042', k: 'mc', keepOrder: true, q: 'Malls should close on Saturdays.', o: ['Sofía', 'Andrés', 'Teresa', 'Nobody'], a: 'Nobody', why: 'Nadie lo dice.' },
      { id: 'b4u5-w043', k: 'mc', keepOrder: true, q: 'A day without customers is very boring.', o: ['Sofía', 'Andrés', 'Teresa', 'Nobody'], a: 'Andrés', why: '"like watching paint dry".' },
      { id: 'b4u5-w044', k: 'mc', keepOrder: true, q: "She'll go shopping anyway.", o: ['Sofía', 'Andrés', 'Teresa', 'Nobody'], a: 'Teresa', why: '"I\'m not going to stop shopping on Saturday".' }
    ]},
    { title: '3 · Reading: even y just', note: 'Como en la plataforma: une cada oración con el significado de even o just.', items: [
      { id: 'b4u5-w045', k: 'match', pairs: [['Wait here just for one minute.', 'only'], ['Paula is rich, but her brother is even richer.', 'emphasizing a comparison'], ["He took my pen and didn't even ask.", 'emphasizing a negative']], why: 'just = solo; even refuerza.' },
      { id: 'b4u5-w046', k: 'match', pairs: [['We all climbed the volcano – even Grandpa!', 'surprise'], ['This sweater is just what I need.', 'exactly'], ['To turn it on, you just press this button.', 'simply']], why: 'even = sorpresa; just = exactamente, simplemente.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5C ---------- */
U.pages.push({
  id: 'b4u5-ewb-5c', lesson: 'eWorkbook', skill: '5C · Language', title: 'Como en tu eWorkbook: 5C',
  html: `<p class="lead">Predicciones, <i>probably</i> y <i>definitely</i>, y el vocabulario de las compras, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: une la situación con la predicción', note: 'Como en la plataforma: une cada situación con su predicción.', items: [
      { id: 'b4u5-w047', k: 'match', pairs: [["It's impossible for our team to win now.", "We're not going to win."], ['Our team is playing better than I expected.', 'We might win.']], why: 'Evidencia clara: going to; posible: might.' },
      { id: 'b4u5-w048', k: 'match', pairs: [["There's one minute left, and we're winning 3–0.", "We're going to win."], ['The other team has better players this year.', "I don't think we'll win."]], why: 'Evidencia: going to; opinión: will.' }
    ]},
    { title: '2 · Grammar: el festival', note: 'Como en la plataforma: completa con will, won\'t, going to o might. A veces hay más de una respuesta.', items: [
      { id: 'b4u5-w049', k: 'blank', q: 'A: Everyone has worked so hard. The festival is definitely ___ (be) a success!', a: ['going to be'], why: 'is definitely going to be.' },
      { id: 'b4u5-w050', k: 'blank', q: "A: We've sold so many tickets that we ___ (not have) enough chairs.", a: ["won't have", 'will not have', 'might not have', "aren't going to have", 'are not going to have'], show: "won't have", why: 'Predicción negativa.' },
      { id: 'b4u5-w051', k: 'blank', q: "B: Don't worry. I think it ___ (be) fine.", a: ["'ll be", 'will be'], show: "'ll be", why: 'Opinión: I think + will.' },
      { id: 'b4u5-w052', k: 'blank', q: 'A: The forecast says it ___ (rain) in the afternoon.', a: ['might rain', 'may rain', 'will rain', "'s going to rain", 'is going to rain'], show: 'might rain', why: 'Posible: might.' },
      { id: 'b4u5-w053', k: 'blank', q: 'B: Look at those black clouds! It ___ (rain) any minute!', a: ["'s going to rain", 'is going to rain'], show: "'s going to rain", why: 'Evidencia: going to.' },
      { id: 'b4u5-w054', k: 'blank', q: 'A: I ___ (probably / buy) some umbrellas, then.', a: ["'ll probably buy", 'will probably buy'], show: "'ll probably buy", why: 'will + probably + verbo.' }
    ]},
    { title: '3 · Pronunciation: probably y definitely', note: 'En la plataforma grabas tu voz. Aquí escucha: ¿cuántas sílabas tiene la palabra al hablar rápido? Después repite.', items: [
      { id: 'b4u5-w055', k: 'mc', keepOrder: true, say: "She probably won't answer.", q: 'probably', o: ['2', '3'], a: '2', why: '"PROB-ly".' },
      { id: 'b4u5-w056', k: 'mc', keepOrder: true, say: "You'll definitely pass your exams.", q: 'definitely', o: ['2', '3'], a: '3', why: '"DEF-nit-ly".' },
      { id: 'b4u5-w057', k: 'mc', keepOrder: true, say: 'The weather will probably get better.', q: 'probably', o: ['2', '3'], a: '2', why: '"PROB-ly".' },
      { id: 'b4u5-w058', k: 'mc', keepOrder: true, say: "Dad definitely won't like it.", q: 'definitely', o: ['2', '3'], a: '3', why: '"DEF-nit-ly".' },
      { id: 'b4u5-w059', k: 'mc', keepOrder: true, say: 'Becky is probably going to come later.', q: 'probably', o: ['2', '3'], a: '2', why: '"PROB-ly".' },
      { id: 'b4u5-w060', k: 'mc', keepOrder: true, say: "It's definitely going to be sunny.", q: 'definitely', o: ['2', '3'], a: '3', why: '"DEF-nit-ly".' }
    ]},
    { title: '4 · Vocabulary: las compras', note: 'Como en la plataforma: completa con las palabras del cuadro.', bank: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], items: [
      { id: 'b4u5-w061', k: 'drop', q: 'If something is ___, the store has it right now.', o: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], a: 'in stock', why: 'in stock = disponible.' },
      { id: 'b4u5-w062', k: 'drop', q: 'A ___ helps customers in a store.', o: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], a: 'salesclerk', why: 'salesclerk = vendedor.' },
      { id: 'b4u5-w063', k: 'drop', q: 'A ___ price is not too high.', o: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], a: 'reasonable', why: 'reasonable = razonable.' },
      { id: 'b4u5-w064', k: 'drop', q: "When things are cheaper than usual, they're on ___.", o: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], a: 'sale', why: 'on sale = en oferta.' },
      { id: 'b4u5-w065', k: 'drop', q: "When there are none left, the product is ___.", o: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], a: 'sold out', why: 'sold out = agotado.' },
      { id: 'b4u5-w066', k: 'drop', q: 'Going to a real store is called ___ shopping.', o: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], a: 'in-store', why: 'in-store shopping.' },
      { id: 'b4u5-w067', k: 'drop', q: 'You pay for your things at the ___.', o: ['checkout', 'in stock', 'in-store', 'reasonable', 'sale', 'salesclerk', 'sold out'], a: 'checkout', why: 'checkout = caja.' }
    ]},
    { title: '5 · Vocabulary: comprar por internet', note: 'Como en la plataforma: la primera letra ya está; escribe el resto. Las oraciones van en orden.', items: [
      { id: 'b4u5-w068', k: 'blank', q: 'A: I love sitting at home and I b___ online stores for hours.', a: ['rowse', 'browse'], show: 'browse', why: 'browse = ver, curiosear.' },
      { id: 'b4u5-w069', k: 'blank', q: 'A: I usually o___ three sizes and keep the one that fits.', a: ['rder', 'order'], show: 'order', why: 'order = pedir.' },
      { id: 'b4u5-w070', k: 'blank', q: 'B: But then you have to r___ the others!', a: ['eturn', 'return'], show: 'return', why: 'return = devolver.' },
      { id: 'b4u5-w071', k: 'blank', q: "A: The d___ is free, so it's easy.", a: ['elivery', 'delivery'], show: 'delivery', why: 'delivery = envío.' },
      { id: 'b4u5-w072', k: 'blank', q: 'B: I put things in my c___ and then I never buy them!', a: ['art', 'cart'], show: 'cart', why: 'cart = carrito.' },
      { id: 'b4u5-w073', k: 'blank', q: 'A: Then go to the c___ and pay!', a: ['heckout', 'checkout'], show: 'checkout', why: 'checkout = caja.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5D ---------- */
U.pages.push({
  id: 'b4u5-ewb-5d', lesson: 'eWorkbook', skill: '5D · Skills', title: 'Como en tu eWorkbook: 5D',
  html: `<p class="lead">Mariela trabaja en una tienda de ropa y atiende a dos clientes.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: completa las oraciones', note: 'Como en la plataforma: escucha y escribe la palabra que falta.', audio: { label: 'In the clothing store', say: ['Good afternoon. Can I help you?', "Yes, I bought this T-shirt last week, but it doesn't fit. It's too baggy.", "I'm sorry. Would you like a smaller size?", "Actually, I'd prefer a refund, if that's possible.", 'Do you have your receipt?', "Oh no, I don't. I think I threw it away.", "I'm afraid we can't give you a refund without a receipt, but you can exchange it.", "OK, then. I'll take a medium, please.", 'Next, please. Hello, sir.', "Hi. I'd like to return this jacket. It's torn on the inside, look.", "Oh, you're right. Would you like another one?", 'Yes, please. The same model in black.'] }, items: [
      { id: 'b4u5-w074', k: 'blank', q: "The woman's T-shirt doesn't ___.", a: ['fit'], why: '"it doesn\'t fit".' },
      { id: 'b4u5-w075', k: 'blank', q: "It's too ___.", a: ['baggy'], why: '"It\'s too baggy."' },
      { id: 'b4u5-w076', k: 'blank', q: 'Mariela offers her a smaller ___.', a: ['size'], why: '"a smaller size".' },
      { id: 'b4u5-w077', k: 'blank', q: 'The woman asks for a ___.', a: ['refund'], why: '"I\'d prefer a refund".' },
      { id: 'b4u5-w078', k: 'blank', q: "She doesn't have her ___.", a: ['receipt'], why: '"Do you have your receipt?"' },
      { id: 'b4u5-w079', k: 'blank', q: 'She agrees to ___ the T-shirt.', a: ['exchange'], why: '"you can exchange it".' },
      { id: 'b4u5-w080', k: 'blank', q: 'The man would like to ___ a jacket.', a: ['return'], why: '"I\'d like to return this jacket."' },
      { id: 'b4u5-w081', k: 'blank', q: 'The jacket is ___ on the inside.', a: ['torn'], why: '"It\'s torn on the inside".' }
    ]},
    { title: '2 · Speaking: ¿qué cosa tiene el problema?', note: 'Como en la plataforma: une cada problema con el objeto.', items: [
      { id: 'b4u5-w082', k: 'match', pairs: [["It's scratched.", 'sunglasses'], ['It keeps crashing.', 'laptop'], ["There's something wrong with the brakes.", 'bicycle']], why: 'scratched = rayado; crash = bloquearse.' },
      { id: 'b4u5-w083', k: 'match', pairs: [["They're too tight.", 'jeans'], ['There are some pieces missing.', 'jigsaw puzzle']], why: 'tight = apretado; missing = faltan.' }
    ]},
    { title: '3 · Speaking: completa la conversación', note: 'Como en la plataforma: completa con las palabras del cuadro. Sobran tres.', bank: ['broken', 'Could', "doesn't", 'exchange', 'missing', 'model', 'refund', 'return', 'wrong'], items: [
      { id: 'b4u5-w084', k: 'drop', q: 'B: ___ I return this camera, please?', o: ['broken', 'Could', "doesn't", 'exchange', 'missing', 'model', 'refund', 'return', 'wrong'], a: 'Could', why: 'Could I…? suena cortés.' },
      { id: 'b4u5-w085', k: 'drop', q: "B: It ___ work. I can't get it to turn on.", o: ['broken', 'Could', "doesn't", 'exchange', 'missing', 'model', 'refund', 'return', 'wrong'], a: "doesn't", why: "It doesn't work." },
      { id: 'b4u5-w086', k: 'drop', q: "B: I think there's something ___ with the button.", o: ['broken', 'Could', "doesn't", 'exchange', 'missing', 'model', 'refund', 'return', 'wrong'], a: 'wrong', why: "There's something wrong with…" },
      { id: 'b4u5-w087', k: 'drop', q: "A: Let me see. Yes, it's ___.", o: ['broken', 'Could', "doesn't", 'exchange', 'missing', 'model', 'refund', 'return', 'wrong'], a: 'broken', why: 'broken = roto.' },
      { id: 'b4u5-w088', k: 'drop', q: 'A: Would you like to ___ it for a new one?', o: ['broken', 'Could', "doesn't", 'exchange', 'missing', 'model', 'refund', 'return', 'wrong'], a: 'exchange', why: 'exchange it for = cambiarlo por.' },
      { id: 'b4u5-w089', k: 'drop', q: "B: To be honest, I'd prefer a ___.", o: ['broken', 'Could', "doesn't", 'exchange', 'missing', 'model', 'refund', 'return', 'wrong'], a: 'refund', why: 'refund = reembolso.' }
    ]},
    { title: '4 · Speaking: explica el problema', note: 'En la plataforma escribes tus propias frases. Aquí elige la mejor; después inventa otra y dila en voz alta.', items: [
      { id: 'b4u5-w090', k: 'mc', q: "I'm returning these headphones. ___", o: ["One side doesn't work.", 'They are headphones.', 'Hello.'], a: "One side doesn't work.", why: 'Explica qué está mal.' },
      { id: 'b4u5-w091', k: 'mc', q: "I'd like to return this jacket. ___", o: ["It's too big.", 'I like jackets.', "It's a jacket."], a: "It's too big.", why: 'Explica qué está mal.' },
      { id: 'b4u5-w092', k: 'mc', q: 'Could I return this video game? ___', o: ['It keeps crashing.', "It's fun.", "It's new."], a: 'It keeps crashing.', why: 'Explica qué está mal.' },
      { id: 'b4u5-w093', k: 'mc', instr: 'El vendedor ofrece repararlo, pero quieres tu dinero. Dices:', o: ["Actually, I'd prefer a refund, if that's possible.", 'Give me my money.', 'OK, repair it.'], a: "Actually, I'd prefer a refund, if that's possible.", why: 'Firme y cortés.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 5 ---------- */
U.pages.push({
  id: 'b4u5-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 5', title: 'Como en tu eWorkbook: Review 5',
  html: `<p class="lead">Paola cuenta un problema de dinero con un compañero de apartamento. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: las oraciones correctas', note: 'Como en la plataforma: escucha y marca las oraciones correctas.', audio: { label: 'Podcast: Money and friends', say: ["Today's topic is money and friends. Our guest, Paola, had a problem with a roommate. Paola, tell us about it.", "When I was at university, I shared an apartment with two friends, Lucía and Mateo. Mateo was always broke. He said he didn't have money for food, so Lucía and I often lent him money. But he never paid us back.", 'Did you say anything?', "Not at first. I felt guilty because he never had anything to eat. Then one day we saw photos online of Mateo at an expensive restaurant!", 'Oh no! What did you do?', "We talked to him that night. He was very embarrassed. In the end, he got a job at a café, and he paid us back every quetzal."] }, items: [
      { id: 'b4u5-w094', k: 'check', q: 'Which sentences are correct? (1)', o: ['Mateo said he had no money.', 'Paola and Lucía never lent Mateo money.', 'Paola and Lucía often gave Mateo money.'], a: ['Mateo said he had no money.', 'Paola and Lucía often gave Mateo money.'], why: 'Le prestaban seguido.' },
      { id: 'b4u5-w095', k: 'check', q: 'Which sentences are correct? (2)', o: ["Paola told Mateo's parents about the problem.", 'In the end, Mateo paid back the money.'], a: ['In the end, Mateo paid back the money.'], why: 'Hablaron con él, no con sus papás.' }
    ]},
    { title: '2 · Listening: una o dos palabras', note: 'Como en la plataforma: escucha otra vez y completa.', items: [
      { id: 'b4u5-w096', k: 'blank', q: 'Paola shared an apartment when she was at ___.', a: ['university'], why: '"When I was at university".' },
      { id: 'b4u5-w097', k: 'blank', q: 'Mateo was always ___.', a: ['broke'], why: '"Mateo was always broke."' },
      { id: 'b4u5-w098', k: 'blank', q: "He said he didn't have money for ___.", a: ['food'], why: '"money for food".' },
      { id: 'b4u5-w099', k: 'blank', q: 'Paola felt ___ because he never had anything to eat.', a: ['guilty'], why: '"I felt guilty".' },
      { id: 'b4u5-w100', k: 'blank', q: 'They saw photos of Mateo at an expensive ___.', a: ['restaurant'], why: '"an expensive restaurant".' },
      { id: 'b4u5-w101', k: 'blank', q: 'In the end, Mateo got a job at a ___.', a: ['café', 'cafe'], show: 'café', why: '"a job at a café".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 5 (lectura) ---------- */
U.pages.push({
  id: 'b4u5-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 5', title: 'Como en tu eWorkbook: Review 5 (lectura)',
  html: `<p class="lead">Lee el blog de Andrés sobre sus metas de dinero.</p>
<div class="reading paras">
  <div class="rtitle">My money goals for this year</div>
  <p><span class="en" data-n="1">It's February, so I'm a little late with my New Year's resolutions, but here they are! This year, I'm going to change my spending habits. It won't be easy for someone like me, but I'm going to try.</span><span class="en" data-n="2">Goal 1: Make a budget. Every month, I'm going to write down how much I earn and how much I spend. If I know where my money goes, I'll probably spend less.</span><span class="en" data-n="3">Goal 2: Save up for a trip. I want to visit my cousins in Mexico in December. I've opened a savings account, and I'm going to put Q300 into it every month.</span><span class="en" data-n="4">Goal 3: Stop wasting money on coffee. I buy two coffees a day on the way to work. That's more than Q600 a month! From now on, I'll make coffee at home.</span><span class="en" data-n="5">Will I succeed? I might not, but at least I'm going to try. I'll tell you how it's going in a few months!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen.', items: [
      { id: 'b4u5-w102', k: 'mc', q: 'Which is the best summary?', o: ['Andrés explains his plans to manage his money better this year.', 'Andrés explains how he became rich.', 'Andrés describes his trip to Mexico.'], a: 'Andrés explains his plans to manage his money better this year.', why: 'Son sus metas de dinero.' }
    ]},
    { title: '2 · Reading: elige la opción correcta', note: 'Como en la plataforma: elige según el blog.', items: [
      { id: 'b4u5-w103', k: 'mc', q: 'Andrés wrote his resolutions ___', o: ['a little late.', 'in December.', 'on January 1st.'], a: 'a little late.', why: '"It\'s February, so I\'m a little late".' },
      { id: 'b4u5-w104', k: 'mc', q: 'Every month, he is going to write down ___', o: ['what he earns and spends.', 'his shopping list.', "his cousins' addresses."], a: 'what he earns and spends.', why: 'Goal 1.' },
      { id: 'b4u5-w105', k: 'mc', q: 'He wants to save money for ___', o: ['a trip to Mexico.', 'a new car.', 'a house.'], a: 'a trip to Mexico.', why: 'Goal 2.' },
      { id: 'b4u5-w106', k: 'mc', q: 'Every month, he will put ___ into his savings account.', o: ['Q300', 'Q600', 'Q200'], a: 'Q300', why: '"Q300 into it every month".' },
      { id: 'b4u5-w107', k: 'mc', q: 'He spends more than Q600 a month on ___', o: ['coffee.', 'lunch.', 'taxis.'], a: 'coffee.', why: 'Goal 3.' },
      { id: 'b4u5-w108', k: 'mc', q: 'Andrés is ___ that he will succeed.', o: ['not sure', 'completely sure', 'sure'], a: 'not sure', why: '"I might not".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u5-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.40 · 5A</td><td>1, 2</td><td>el quiz; dinero</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.99 · Vocabulary practice 5A</td><td>1, 2</td><td>dinero; preposiciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.40–41 · 5A</td><td>5A, 5B, 7A, 8</td><td>condicionales; cláusulas de tiempo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.84 · Grammar practice 5A</td><td>1, 2, 3</td><td>condicionales</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.42–43 · 5B</td><td>2, 3A, 3B, 4, 5, 6</td><td>opiniones; even, just</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.44 · 5C</td><td>1A, 3A</td><td>compras; predicciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.99 · Vocabulary practice 5C</td><td>1, 2</td><td>compras</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.45 · 5C</td><td>4, 6, 7</td><td>predicciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.85 · Grammar practice 5C</td><td>1, 2</td><td>predicciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.46–47 · 5D</td><td>1, 4, 7, 8, 9</td><td>explicar qué está mal; devolver algo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.146 · 5A</td><td>1, 2, 3, 4</td><td>condicionales; dinero</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.147 · 5B</td><td>1, 2, 3</td><td>opiniones; even, just</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.148 · 5C</td><td>1, 2, 3, 4</td><td>predicciones; compras</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.149 · 5D</td><td>2, 3, 4</td><td>devolver algo</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.150–151</td><td>Review and Practice 5</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.40, ejercicios 3–4 (5.3–5.4); SB p.41, ejercicio 6 (5.6); SB p.45, ejercicio 5 (5.10); SB p.46–47, ejercicios 3, 5 y 6 (Learning Curve, 5.11–5.13); WB p.146 ej. 5, p.148 ej. 5 y p.149 ej. 1.</li>
  <li><b>Communication practice</b> (SB p.109, p.110 y p.116) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u5-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Dinero</b></td><td>cash · coins · loan · mortgage · broke · wealthy · pay by card · waste money on</td></tr>
    <tr><td><b>Condicionales</b></td><td>cero: if + presente, presente · primero: if + presente, will · unless = if not</td></tr>
    <tr><td><b>Cláusulas de tiempo</b></td><td>when / as soon as / until + presente (nunca will)</td></tr>
    <tr><td><b>Opiniones</b></td><td>if you ask me · as far as I'm concerned · it seems to me · like…</td></tr>
    <tr><td><b>even / just</b></td><td>even = incluso, aún · just = solo, exactamente, simplemente</td></tr>
    <tr><td><b>Compras</b></td><td>browse · in stock · sold out · order · return · delivery · checkout</td></tr>
    <tr><td><b>Predicciones</b></td><td>will (opinión) · going to (evidencia) · may / might (posible) · probably, definitely</td></tr>
    <tr><td><b>Devoluciones</b></td><td>It doesn't fit · It keeps crashing · I'd like a refund, if that's possible</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 6, <i>Work and education</i>, trae el presente perfecto con <i>already, yet, recently</i>, el presente perfecto continuo, el vocabulario del trabajo y la educación, entender información específica y cómo escribir una carta de presentación para un empleo.</p>
<button class="cta next-unit" type="button" data-goto="b4u6-inicio">Ir a la Unidad 6</button>`,
  checklist: [
    'Uso el vocabulario del dinero: cash, loan, broke, savings account.',
    'Uso pay by, spend on, borrow from, lend to, pay back.',
    'Distingo el condicional cero del primero.',
    'Uso unless = if … not.',
    'Uso presente después de when, as soon as y until.',
    'Encuentro opiniones en un texto: frases, adjetivos y comparaciones.',
    'Uso even y just.',
    'Uso el vocabulario de las compras: browse, sold out, order, return.',
    'Predigo con will, going to, may y might, y pongo bien probably y definitely.',
    'Explico qué está mal y pido un cambio o reembolso con cortesía.'
  ]
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
