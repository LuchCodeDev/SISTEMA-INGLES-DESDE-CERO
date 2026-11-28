/* =========================================================
   Libro 3 · Unidad 5 · Money and shopping
   Student's Book p.40–47 · Workbook p.146–151
   ========================================================= */
(function(){
var U = { n: 5, title: 'Money and shopping', es: 'Dinero y compras', color: '#E5489A', sb: 'p.40–47', wb: 'p.146–151', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u5-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás contar cómo era tu vida antes (<i>I used to…</i>), hablar de dinero y de compras, entender la opinión de quien habla, decir dónde se hace o quién hizo algo con la voz pasiva, y escribir un correo formal para quejarte.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li><i>used to</i></li><li>La voz pasiva: presente y pasado</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Verbos del dinero</li><li>Las compras</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>used to / use to</i></li><li>El acento de la oración</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Identificar actitud y opinión</li><li>Muletillas</li><li>Un correo formal</li><li>Sustantivos que vienen de verbos</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">5A</span><span class="lt"><b>He used to be poor</b><span>Antes era pobre</span></span><span class="lp">SB p.40</span></div>
    <div class="lesson"><span class="lc">5B</span><span class="lt"><b>What a bargain!</b><span>¡Qué ganga!</span></span><span class="lp">SB p.42</span></div>
    <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Going, going, gone!</b><span>¡A la una, a las dos, vendido!</span></span><span class="lp">SB p.44</span></div>
    <div class="lesson"><span class="lc">5D</span><span class="lt"><b>I'd like a refund!</b><span>¡Quiero un reembolso!</span></span><span class="lp">SB p.46</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Pasado simple</b> (Libro 1, 8A y 8C) y <b>participios</b> (Libro 2, 4C; apéndice de verbos irregulares).</li>
      <li><b>Comprar ropa</b> (Libro 1, 5D) y <b>earn / win</b> (Libro 2, 5C).</li>
      <li>El <b>correo informal</b> (Libro 3, 1D): aquí lo comparas con el formal.</li>
    </ul>
  </div>`
});

/* ---------- 5A used to ---------- */
U.pages.push({
  id: 'b3u5-used-to', lesson: '5A', skill: 'Gramática', title: '<i>used to</i>',
  html: `
<p class="lead">En 5A lees la historia del fundador de una gran tienda de ropa, que de niño era pobre (SB p.40). <b>used to</b> + verbo base habla de lo que <b>era verdad antes</b> o <b>pasaba seguido</b>, pero ya no (cuadro Grammar de SB p.41 y Grammar practice p.84). En español: "antes…" o el imperfecto ("vivía", "jugaba").</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">My grandfather used to work on a coffee farm.</span><br><span class="es">Mi abuelo trabajaba en una finca de café.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">I didn't use to like vegetables.</span><br><span class="es">Antes no me gustaban las verduras.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">Did you use to play soccer?</span><br><span class="es">Yes, I did. / No, I didn't.</span><br><span class="en">Where did you use to live?</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">used to o use to</div><p>En afirmativo: <b>used to</b>. Con <i>did / didn't</i>: <b>use to</b> (sin d), porque <i>did</i> ya marca el pasado.</p></div>
<div class="note tip"><div class="nt">El cuadro Look!</div><p>Para algo que pasó <b>una sola vez</b>, pasado simple: <span class="en">I bought a car last year.</span> (no "I used to buy a car last year").</p></div>
<div class="note err"><div class="nt">Error común</div>
  <div class="pair"><span class="wrong"><span>I use to go to the gym every day. (hablando del pasado)</span></span><span class="right">I used to go to the gym every day.</span></div>
  <p>Para hábitos de <b>ahora</b>, usa el presente simple: <span class="en">I usually go to the gym.</span></p>
</div>
<h3>Pronunciación (SB p.41, ejercicio 5)</h3>
<p><b>used to</b> y <b>use to</b> suenan <b>igual</b>: "iústa", con <b>s</b> (no z).</p>
<ul class="ex-list">
  <li><span class="en">We used to live in Zone 5.</span><span class="es">Antes vivíamos en la zona 5.</span></li>
  <li><span class="en">Did you use to walk to school?</span><span class="es">¿Antes caminabas a la escuela?</span></li>
</ul>`
});

/* ---------- 5A Verbos del dinero ---------- */
U.pages.push({
  id: 'b3u5-dinero', lesson: '5A', skill: 'Vocabulario', title: 'Verbos del dinero',
  html: `
<p class="lead">El texto de 5A tiene muchos verbos del dinero (SB p.41, ejercicio 6). Vocabulary practice (SB p.99) da la lista completa.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><span class="en">earn</span> · <span class="en">get paid</span></td><td>ganar (por trabajar) · recibir el pago</td></tr>
    <tr><td><span class="en">spend</span> · <span class="en">waste</span></td><td>gastar · desperdiciar</td></tr>
    <tr><td><span class="en">save</span></td><td>ahorrar</td></tr>
    <tr><td><span class="en">cost</span> · <span class="en">charge</span></td><td>costar · cobrar</td></tr>
    <tr><td><span class="en">can afford</span></td><td>poder pagar, alcanzar el dinero</td></tr>
    <tr><td><span class="en">be worth</span></td><td>valer</td></tr>
    <tr><td><span class="en">own</span></td><td>ser dueño de</td></tr>
    <tr><td><span class="en">borrow</span> · <span class="en">lend</span></td><td>pedir prestado · prestar</td></tr>
    <tr><td><span class="en">owe</span> · <span class="en">pay back</span></td><td>deber · devolver el dinero</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">borrow ≠ lend</div>
  <p><b>borrow</b> = tú recibes: <span class="en">Can I borrow 50 quetzales?</span></p>
  <p><b>lend</b> = tú das: <span class="en">Can you lend me 50 quetzales?</span></p>
</div>
<ul class="ex-list">
  <li><span class="en">I can't afford a new phone right now.</span><span class="es">No me alcanza para un teléfono nuevo ahora.</span></li>
  <li><span class="en">I still owe my brother 200 quetzales.</span><span class="es">Todavía le debo 200 quetzales a mi hermano.</span></li>
</ul>`
});

/* ---------- 5B Compras ---------- */
U.pages.push({
  id: 'b3u5-compras', lesson: '5B', skill: 'Vocabulario', title: 'Las compras',
  html: `
<p class="lead">En 5B, Learning Curve cuenta la historia de los centros comerciales (SB p.42). Vocabulary practice (SB p.99) da palabras para ir de compras; amplía lo que viste en el Libro 1 (5D).</p>
<div class="vgrid">
  <div class="vcard"><span class="en">a bargain</span><span class="es">una ganga</span></div>
  <div class="vcard"><span class="en">a discount</span><span class="es">un descuento</span></div>
  <div class="vcard"><span class="en">the sales</span><span class="es">las rebajas</span></div>
  <div class="vcard"><span class="en">a receipt</span><span class="es">un recibo, ticket</span></div>
  <div class="vcard"><span class="en">a refund</span><span class="es">un reembolso</span></div>
  <div class="vcard"><span class="en">cash</span><span class="es">efectivo</span></div>
  <div class="vcard"><span class="en">the cash register</span><span class="es">la caja</span></div>
  <div class="vcard"><span class="en">a line</span><span class="es">una fila, cola</span></div>
  <div class="vcard"><span class="en">a dressing room</span><span class="es">un probador</span></div>
  <div class="vcard"><span class="en">a department store</span><span class="es">una tienda departamental</span></div>
  <div class="vcard"><span class="en">a shopping center / mall</span><span class="es">un centro comercial</span></div>
  <div class="vcard"><span class="en">window shopping</span><span class="es">ver vitrinas sin comprar</span></div>
</div>
<h3>Verbos (SB p.99, ejercicio 1)</h3>
<ul class="ex-list">
  <li><span class="en">Can I pay by credit card, or do I have to pay in cash?</span><span class="es">¿Puedo pagar con tarjeta o tengo que pagar en efectivo?</span></li>
  <li><span class="en">I'd like to return these shoes. Can I exchange them for a bigger size?</span><span class="es">Quiero devolver estos zapatos. ¿Los puedo cambiar por una talla más grande?</span></li>
  <li><span class="en">Can I try on this shirt? I want to see how it fits.</span><span class="es">¿Me puedo probar esta camisa? Quiero ver cómo me queda.</span></li>
</ul>`
});

/* ---------- 5B Actitud y opinión ---------- */
U.pages.push({
  id: 'b3u5-actitud', lesson: '5B', skill: 'Escucha', title: 'Identificar la actitud y la opinión',
  html: `
<p class="lead">El cuadro Skill de 5B (SB p.43) explica cómo descubrir lo que alguien <b>piensa</b> o <b>siente</b> al hablar:</p>
<ul>
  <li>Frases para opinar: <span class="en">I think…</span> · <span class="en">I'd say…</span> · <span class="en">to be honest…</span></li>
  <li>Adjetivos de sentimientos: <span class="en">boring, excited, upset, annoyed, pleased</span></li>
  <li>Verbos de actitud: <span class="en">look forward to, prefer, love, have to</span></li>
</ul>
<div class="note tip"><div class="nt">Listening builder (SB p.43): muletillas</div>
  <p>Al hablar, la gente usa palabras de relleno para pensar; no significan nada. No te preocupes por ellas:</p>
  <p><span class="en">well · you know · I mean · like · kind of · er · you see · I guess</span></p>
  <p><span class="en">Well, I bought this phone, like, a month ago, and, er, I mean, it kind of stopped working.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '¿Qué piensa?', note: 'Busca opiniones, adjetivos y verbos de actitud.', items: [
      { id: 'b3u5-e01', k: 'listen', instr: '¿Le gustan los centros comerciales? Escribe yes o no.', say: "To be honest, I find shopping malls really boring. I prefer small local stores.", a: ['no'], why: '"really boring" y "I prefer small local stores".' },
      { id: 'b3u5-e02', k: 'listen', instr: '¿Cómo se siente? Escribe el adjetivo.', say: "Well, you know, I waited in line for an hour, and they didn't have my size. I'm really annoyed.", a: ['annoyed'], why: '"I\'m really annoyed". Well y you know son muletillas.' },
      { id: 'b3u5-e03', k: 'listen', instr: '¿Qué espera con ganas? Escribe la palabra en inglés.', say: "I'm really looking forward to the sales next week. I want to buy a new jacket.", a: ['the sales', 'sales'], show: 'the sales', why: '"looking forward to the sales".' }
    ]}
  ]
});

/* ---------- 5C La pasiva ---------- */
U.pages.push({
  id: 'b3u5-pasiva', lesson: '5C', skill: 'Gramática', title: 'La voz pasiva: presente y pasado',
  html: `
<p class="lead">En 5C escuchas sobre objetos famosos que se vendieron en subastas (SB p.44). La <b>voz pasiva</b> pone el foco en la <b>acción</b> o en la <b>cosa</b>, no en quién lo hace (cuadro Grammar de SB p.44 y Grammar practice p.85).</p>
<div class="formula"><span class="f">sujeto</span><span class="op">+</span><span class="f k">am / is / are · was / were</span><span class="op">+</span><span class="f">participio</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Presente pasivo</th><th>Pasado pasivo</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">Coffee is grown in Huehuetenango.</span></td><td><span class="en">This church was built in 1750.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">Cash isn't accepted here.</span></td><td><span class="en">The tickets weren't sold online.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">Where are these shoes made?</span></td><td><span class="en">When was the bridge opened?</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">by (cuadro Look!)</div><p>Para decir <b>quién</b> lo hizo: <span class="en">This song was written by my uncle.</span> Si no se sabe o no importa, no se dice: <span class="en">My phone was stolen.</span> (Me robaron el teléfono.)</p></div>
<div class="note imp"><div class="nt">Activa y pasiva</div>
  <p>Activa: <span class="en">The Maya built Tikal.</span> (foco en los mayas)</p>
  <p>Pasiva: <span class="en">Tikal was built by the Maya.</span> (foco en Tikal)</p>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>The car was make in Japan.</span></span><span class="right">The car was made in Japan.</span></div>
  <div class="pair"><span class="wrong"><span>Spanish speak here.</span></span><span class="right">Spanish is spoken here.</span></div>
</div>
<h3>Pronunciación: el acento (SB p.45, ejercicio 5)</h3>
<p><i>is, are, was, were</i> y <i>by</i> van débiles; lo fuerte es lo importante:</p>
<ul class="ex-list stress">
  <li><span class="en">These <b>bags</b> are <b>made</b> in <b>Mexico</b>.</span></li>
  <li><span class="en">The <b>house</b> was <b>sold</b> in <b>June</b>.</span></li>
</ul>`
});

/* ---------- 5D Correo formal ---------- */
U.pages.push({
  id: 'b3u5-correo-formal', lesson: '5D', skill: 'Escritura', title: 'Un correo formal para quejarte',
  html: `
<p class="lead">En 5D, una clienta escribe a una tienda en línea porque su pedido tuvo problemas (SB p.46). El cuadro Skill (SB p.46) explica el correo <b>formal</b>, para personas de otras empresas u organizaciones.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Regla</th><th>Formal</th><th>Informal (Libro 3, 1D)</th></tr></thead>
  <tbody>
    <tr><td>Saludo formal</td><td><span class="en">Dear Sir/Madam:</span> · <span class="en">Dear Mrs. Pérez:</span></td><td>Hi Ana,</td></tr>
    <tr><td>Sin contracciones</td><td><span class="en">I am writing…</span></td><td>I'm writing…</td></tr>
    <tr><td>Expresiones formales</td><td><span class="en">I contacted…</span> · <span class="en">I would like…</span></td><td>I called… · I want…</td></tr>
    <tr><td>Pasiva para no señalar a nadie</td><td><span class="en">I was told…</span></td><td>They told me…</td></tr>
    <tr><td>Despedida</td><td><span class="en">I look forward to hearing from you. Regards,</span></td><td>See you soon,</td></tr>
  </tbody>
</table></div>
<p>Orden de los párrafos: <b>por qué escribes</b> → <b>qué pasó</b> → <b>qué quieres que hagan</b>.</p>
<div class="email">
  <div class="ehead"><span><b>Para:</b> help@soundzone.com</span><span><b>Asunto:</b> Damaged headphones (order 55821)</span></div>
  <div class="ebody">
    <span class="en"><span class="hl-oc">Dear Sir/Madam:</span></span>
    <span class="en"><span class="hl-cn">I am writing to complain about</span> my order 55821. I ordered a pair of wireless headphones on March 3, and I paid extra for express delivery.</span>
    <span class="en">The headphones arrived ten days later, and the box was damaged. When I opened it, I found that the left side does not work. I contacted your customer service team, and <span class="hl-cn">I was told</span> that someone would call me. However, nobody has contacted me.</span>
    <span class="en"><span class="hl-cn">I would like</span> a full refund, including the delivery charge.</span>
    <span class="en"><span class="hl-oc">I look forward to hearing from you.</span></span>
    <span class="en"><span class="hl-oc">Regards,</span><br>Rubén López</span>
  </div>
</div>`
});

/* ---------- 5D Sustantivos ---------- */
U.pages.push({
  id: 'b3u5-sustantivos', lesson: '5D', skill: 'Escritura', title: 'Sustantivos que vienen de verbos',
  html: `
<p class="lead">El Text builder de 5D (SB p.47): para no repetir la misma palabra, cambia el verbo por su <b>sustantivo</b>: <i>I ordered… → my order</i>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Terminación</th><th>Verbo → sustantivo</th></tr></thead>
  <tbody>
    <tr><td>Sin cambio</td><td>order → <b>order</b> · answer → <b>answer</b> · return → <b>return</b></td></tr>
    <tr><td><b>-ment</b></td><td>argue → <b>argument</b> · pay → <b>payment</b> · move → <b>movement</b></td></tr>
    <tr><td><b>-y</b></td><td>deliver → <b>delivery</b> · discover → <b>discovery</b></td></tr>
    <tr><td><b>-sion</b></td><td>decide → <b>decision</b> · discuss → <b>discussion</b></td></tr>
    <tr><td><b>-ation</b></td><td>inform → <b>information</b> · explain → <b>explanation</b> · apply → <b>application</b></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">The package was delivered late. The late delivery was a problem.</span><span class="es">El paquete se entregó tarde. La entrega tardía fue un problema.</span></li>
</ul>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u5-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">5A</span><span class="lt"><b>Diez oraciones</b><span>Escribe diez oraciones sobre ti con los verbos del dinero.</span></span><span class="lp">SB p.41</span></div>
  <div class="lesson"><span class="lc">5B</span><span class="lt"><b>Las compras antes y ahora</b><span>Escribe un párrafo sobre cómo han cambiado las compras, con used to.</span></span><span class="lp">SB p.43</span></div>
  <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Un objeto importante</b><span>Escribe sobre un objeto importante para ti y cuánto vale para ti.</span></span><span class="lp">SB p.45</span></div>
  <div class="lesson"><span class="lc">5D</span><span class="lt"><b>La respuesta de la empresa</b><span>Escribe la respuesta formal de la empresa a un correo de queja.</span></span><span class="lp">SB p.47</span></div>
</div>
<h3>Verbos nuevos de la Unidad 5</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">lend</span></td><td>lent</td><td>lent</td><td>prestar</td></tr>
    <tr><td><span class="en">borrow</span></td><td>borrowed</td><td>borrowed</td><td>pedir prestado</td></tr>
    <tr><td><span class="en">owe</span></td><td>owed</td><td>owed</td><td>deber</td></tr>
    <tr><td><span class="en">afford</span></td><td>afforded</td><td>afforded</td><td>poder pagar</td></tr>
    <tr><td><span class="en">own</span></td><td>owned</td><td>owned</td><td>ser dueño</td></tr>
    <tr><td><span class="en">sell</span></td><td>sold</td><td>sold</td><td>vender</td></tr>
    <tr><td><span class="en">steal</span></td><td>stole</td><td>stolen</td><td>robar</td></tr>
    <tr><td><span class="en">build</span></td><td>built</td><td>built</td><td>construir</td></tr>
    <tr><td><span class="en">complain</span></td><td>complained</td><td>complained</td><td>quejarse</td></tr>
    <tr><td><span class="en">exchange</span></td><td>exchanged</td><td>exchanged</td><td>cambiar (un producto)</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u5-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: used to y la pasiva',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. used to', items: [
      { id: 'b3u5-g01', k: 'blank', q: 'When I was a child, I ___ (live) in Escuintla.', a: ['used to live'], why: 'Situación pasada que ya no es verdad: used to.' },
      { id: 'b3u5-g02', k: 'blank', q: 'She ___ (not / like) coffee, but now she drinks three cups a day.', a: ["didn't use to like", 'did not use to like'], why: "didn't + use to (sin d)." },
      { id: 'b3u5-g03', k: 'blank', q: 'Did you ___ to wear a uniform at school?', a: ['use'], why: 'Con did: use to.' },
      { id: 'b3u5-g04', k: 'mc', q: 'Last Saturday, I ___ a new jacket.', o: ['bought', 'used to buy', 'use to buy'], a: 'bought', why: 'Una sola vez: pasado simple.' },
      { id: 'b3u5-g05', k: 'mc', instr: '¿Cuál es correcta?', o: ['We used to play outside every afternoon.', 'We use to play outside every afternoon last year.', 'We used to played outside every afternoon.'], a: 'We used to play outside every afternoon.', why: 'used to + verbo base.' },
      { id: 'b3u5-g06', k: 'write', instr: 'Escribe la pregunta:', q: 'where / you / use to / live', a: ['Where did you use to live'], show: 'Where did you use to live?', why: 'Where + did + you + use to + live.' }
    ]},
    { title: 'B. La pasiva', items: [
      { id: 'b3u5-g07', k: 'blank', q: 'Spanish and K\'iche\' ___ (speak) in my town.', a: ['are spoken'], why: 'Presente pasivo, plural: are + spoken.' },
      { id: 'b3u5-g08', k: 'blank', q: 'This bridge ___ (build) in 1990.', a: ['was built'], why: 'Pasado pasivo: was + built.' },
      { id: 'b3u5-g09', k: 'blank', q: 'The windows ___ (break) during the storm.', a: ['were broken'], why: 'Plural, pasado: were + broken.' },
      { id: 'b3u5-g10', k: 'blank', q: 'Credit cards ___ (not / accept) here. Cash only.', a: ["aren't accepted", 'are not accepted'], why: 'Presente pasivo negativo.' },
      { id: 'b3u5-g11', k: 'mc', q: '"Cien años de soledad" was written ___ García Márquez.', o: ['by', 'from', 'of'], a: 'by', why: 'Quién lo hizo: by.' },
      { id: 'b3u5-g12', k: 'write', instr: 'Cambia a pasiva:', q: 'Someone stole my bike.', a: ['My bike was stolen'], show: 'My bike was stolen.', why: 'No importa quién: My bike was stolen.' },
      { id: 'b3u5-g13', k: 'write', instr: 'Escribe la pregunta en pasiva:', q: 'where / these shoes / make', a: ['Where are these shoes made'], show: 'Where are these shoes made?', why: 'Where + are + shoes + made.' }
    ]},
    { title: 'C. Sustantivos', items: [
      { id: 'b3u5-g14', k: 'blank', q: 'I need to make a ___ (decide) today.', a: ['decision'], why: 'decide → decision.' },
      { id: 'b3u5-g15', k: 'blank', q: 'We received your ___ (pay). Thank you.', a: ['payment'], why: 'pay → payment.' },
      { id: 'b3u5-g16', k: 'blank', q: 'Can you give me more ___ (inform) about the course?', a: ['information'], why: 'inform → information.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u5-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: dinero, compras y correo formal',
  html: `<p class="lead">Vocabulario de la unidad y frases del correo formal. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Dinero', items: [
      { id: 'b3u5-v01', k: 'mc', q: 'Can you ___ me 20 quetzales? I\'ll pay you back tomorrow.', o: ['lend', 'borrow', 'owe'], a: 'lend', why: 'Tú das: lend.' },
      { id: 'b3u5-v02', k: 'mc', q: 'Can I ___ your pen for a minute?', o: ['borrow', 'lend', 'charge'], a: 'borrow', why: 'Tú recibes: borrow.' },
      { id: 'b3u5-v03', k: 'mc', q: "I can't ___ a car. It's too expensive.", o: ['afford', 'own', 'cost'], a: 'afford', why: "can't afford = no me alcanza." },
      { id: 'b3u5-v04', k: 'mc', q: 'This old coin is ___ a lot of money.', o: ['worth', 'cost', 'owe'], a: 'worth', why: 'be worth = valer.' },
      { id: 'b3u5-v05', k: 'mc', q: "Don't ___ your money on things you don't need.", o: ['waste', 'save', 'earn'], a: 'waste', why: 'waste = desperdiciar.' },
      { id: 'b3u5-v06', k: 'blank', q: 'I still ___ the bank 5,000 quetzales.', a: ['owe'], why: 'owe = deber.' }
    ]},
    { title: 'B. Compras', items: [
      { id: 'b3u5-v07', k: 'mc', q: 'Keep the ___. You need it if you want to return something.', o: ['receipt', 'discount', 'line'], a: 'receipt', why: 'receipt = recibo.' },
      { id: 'b3u5-v08', k: 'mc', q: 'You can try on the jeans in the ___.', o: ['dressing room', 'cash register', 'department store'], a: 'dressing room', why: 'dressing room = probador.' },
      { id: 'b3u5-v09', k: 'mc', q: 'Only 50 quetzales for these shoes? What a ___!', o: ['bargain', 'refund', 'receipt'], a: 'bargain', why: 'bargain = ganga.' },
      { id: 'b3u5-v10', k: 'mc', q: 'Can I pay ___ credit card?', o: ['by', 'with in', 'on'], a: 'by', why: 'pay by credit card.' },
      { id: 'b3u5-v11', k: 'write', instr: 'Traduce al inglés:', q: 'reembolso', a: ['refund', 'a refund'], show: 'refund', why: 'refund.' }
    ]},
    { title: 'C. Correo formal', items: [
      { id: 'b3u5-v12', k: 'mc', instr: 'Saludo formal:', o: ['Dear Sir/Madam:', 'Hi there,', "Hey, how's it going?"], a: 'Dear Sir/Madam:', why: 'Saludo formal.' },
      { id: 'b3u5-v13', k: 'mc', instr: '¿Cuál es más formal?', o: ['I was told that my order was on its way.', 'They told me my order was on its way.', 'Some guy said it was coming.'], a: 'I was told that my order was on its way.', why: 'La pasiva evita señalar a alguien.' },
      { id: 'b3u5-v14', k: 'blank', q: 'I look forward to ___ from you.', a: ['hearing'], why: 'I look forward to hearing from you.' },
      { id: 'b3u5-v15', k: 'blank', q: 'I am writing to ___ about my order.', a: ['complain'], why: 'I am writing to complain about…' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5A ---------- */
U.pages.push({
  id: 'b3u5-ewb-5a', lesson: 'eWorkbook', skill: '5A · Language', title: 'Como en tu eWorkbook: 5A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 3 eWorkbook</i>, Unit 5), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: used to', note: 'Como en la plataforma: completa con las palabras del cuadro.', bank: ['use to', 'used to', 'did', 'go', 'went', 'usually'], items: [
      { id: 'b3u5-w001', k: 'drop', keepOrder: true, q: "My dad looks different now. He didn't ___ wear glasses.", o: ['use to', 'used to', 'did', 'go', 'went', 'usually'], a: 'use to', why: "didn't + use to (sin d)." },
      { id: 'b3u5-w002', k: 'drop', keepOrder: true, q: 'Last Sunday, I ___ to the beach for the first time.', o: ['use to', 'used to', 'did', 'go', 'went', 'usually'], a: 'went', why: 'Una sola vez: pasado simple.' },
      { id: 'b3u5-w003', k: 'drop', keepOrder: true, q: '___ you use to play with dolls?', o: ['use to', 'used to', 'did', 'go', 'went', 'usually'], a: 'did', why: 'Did you use to…?' },
      { id: 'b3u5-w004', k: 'drop', keepOrder: true, q: 'We used to ___ to the market every Saturday.', o: ['use to', 'used to', 'did', 'go', 'went', 'usually'], a: 'go', why: 'used to + verbo base.' },
      { id: 'b3u5-w005', k: 'drop', keepOrder: true, q: 'My sister ___ takes the bus to work.', o: ['use to', 'used to', 'did', 'go', 'went', 'usually'], a: 'usually', why: 'Ahora, normalmente: usually.' },
      { id: 'b3u5-w006', k: 'drop', keepOrder: true, q: 'He was a great dancer. He ___ dance every weekend.', o: ['use to', 'used to', 'did', 'go', 'went', 'usually'], a: 'used to', why: 'Hábito en el pasado: used to.' },
      { id: 'b3u5-w007', k: 'drop', keepOrder: true, q: 'Did your grandparents ___ live in the city?', o: ['use to', 'used to', 'did', 'go', 'went', 'usually'], a: 'use to', why: 'Did + use to.' }
    ]},
    { title: '2 · Grammar: used to + verbo', note: 'Como en la plataforma: escribe la forma correcta de used to y el verbo.', items: [
      { id: 'b3u5-w008', k: 'blank', q: 'I never liked math at school. I ___ it. (hate)', a: ['used to hate'], why: 'used to + hate.' },
      { id: 'b3u5-w009', k: 'blank', q: 'Did your mom ___ a teacher? (be)', a: ['use to be'], why: 'Did + use to be.' },
      { id: 'b3u5-w010', k: 'blank', q: 'He ___ soccer every day, but now he plays tennis. (play)', a: ['used to play'], why: 'used to play.' },
      { id: 'b3u5-w011', k: 'blank', q: 'My grandma ___ a TV. (not have)', a: ["didn't use to have", 'did not use to have'], why: "didn't use to have." },
      { id: 'b3u5-w012', k: 'blank', q: 'Did you ___ to school? (walk)', a: ['use to walk'], why: 'Did + use to walk.' },
      { id: 'b3u5-w013', k: 'blank', q: 'I ___ coffee, but now I love it. (not drink)', a: ["didn't use to drink", 'did not use to drink'], why: "didn't use to drink." },
      { id: 'b3u5-w014', k: 'blank', q: 'Where did you ___ on vacation? (go)', a: ['use to go'], why: 'did + use to go.' }
    ]},
    { title: '3 · Pronunciation: used to y use to', note: 'Como en la plataforma: escucha y repite. Suenan igual ("yústa"); escribe lo que oyes con la forma correcta.', items: [
      { id: 'b3u5-w015', k: 'blank', say: 'She used to play the piano.', q: 'She ___ play the piano.', a: ['used to'], why: 'Afirmativo: used to.' },
      { id: 'b3u5-w016', k: 'blank', say: "He didn't use to like fish.", q: "He didn't ___ like fish.", a: ['use to'], why: "Después de didn't: use to." },
      { id: 'b3u5-w017', k: 'blank', say: 'Did you use to walk to school?', q: 'Did you ___ walk to school?', a: ['use to'], why: 'Después de did: use to.' },
      { id: 'b3u5-w018', k: 'blank', say: 'We used to live in Zone 7.', q: 'We ___ live in Zone 7.', a: ['used to'], why: 'Afirmativo: used to.' },
      { id: 'b3u5-w019', k: 'blank', say: 'They used to love dancing.', q: 'They ___ love dancing.', a: ['used to'], why: 'Afirmativo: used to.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras para formar verbos del dinero.', items: [
      { id: 'b3u5-w020', k: 'blank', q: "We can't DORFFA a new car. → ___", a: ['afford'], why: 'afford = alcanzarle a uno.' },
      { id: 'b3u5-w021', k: 'blank', q: 'That taxi driver GREACHD me 100 quetzales! → ___', a: ['charged'], why: 'charge = cobrar.' },
      { id: 'b3u5-w022', k: 'blank', q: 'My sister RANSE more than me. → ___', a: ['earns'], why: 'earn = ganar (por trabajar).' },
      { id: 'b3u5-w023', k: 'blank', q: "Don't forget to YAP CABK the money. → ___", a: ['pay back'], why: 'pay back = devolver dinero.' },
      { id: 'b3u5-w024', k: 'blank', q: "Don't TAWES your money on things you don't need. → ___", a: ['waste'], why: 'waste = desperdiciar.' },
      { id: 'b3u5-w025', k: 'blank', q: 'I still WOE my brother 50 quetzales. → ___', a: ['owe'], why: 'owe = deber.' }
    ]},
    { title: '5 · Vocabulary: verbos del dinero', note: 'Como en la plataforma: escribe el verbo en la forma correcta.', items: [
      { id: 'b3u5-w026', k: 'blank', q: 'Can I ___ your calculator for a minute?', a: ['borrow', 'use'], show: 'borrow', why: 'Tú recibes: borrow.' },
      { id: 'b3u5-w027', k: 'blank', q: 'How much did you ___ on your new shoes?', a: ['spend'], why: 'spend on = gastar en.' },
      { id: 'b3u5-w028', k: 'blank', q: 'My cousin ___ me 200 quetzales last month.', a: ['lent', 'gave'], show: 'lent', why: 'Él da: lend → lent.' },
      { id: 'b3u5-w029', k: 'blank', q: 'This old coin might be ___ a lot of money.', a: ['worth'], why: 'be worth = valer.' },
      { id: 'b3u5-w030', k: 'blank', q: 'How much does this bag ___?', a: ['cost'], why: 'cost = costar.' },
      { id: 'b3u5-w031', k: 'blank', q: "I'm trying to ___ money for a trip to Mexico.", a: ['save'], why: 'save = ahorrar.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5B ---------- */
U.pages.push({
  id: 'b3u5-ewb-5b', lesson: 'eWorkbook', skill: '5B · Skills', title: 'Como en tu eWorkbook: 5B',
  html: `<p class="lead">Pedro y Lucía hablan de cómo les gusta comprar. Los ejercicios 1 a 4 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la conversación.', audio: { label: 'Pedro y Lucía', say: ["So, Lucía, do you shop online?", "Not really. I mean, I like to try things on before I buy them.", "Well, I do most of my shopping online. You see, it's so convenient.", "Convenient? To be honest, I think it's kind of annoying. You have to wait for days!", "I wouldn't say that's a big problem.", "I just love going to the mall. You can, like, see everything and touch it. And I get really fed up waiting for packages.", "So you never buy anything online?", "Uh, sometimes books."] }, items: [
      { id: 'b3u5-w032', k: 'mc', keepOrder: true, q: 'Pedro likes to shop online.', o: ['True', 'False'], a: 'True', why: '"I do most of my shopping online".' },
      { id: 'b3u5-w033', k: 'mc', keepOrder: true, q: 'Lucía prefers online shopping.', o: ['True', 'False'], a: 'False', why: 'Prefiere ir al centro comercial.' },
      { id: 'b3u5-w034', k: 'mc', keepOrder: true, q: 'Pedro thinks online shopping is convenient.', o: ['True', 'False'], a: 'True', why: '"it\'s so convenient".' },
      { id: 'b3u5-w035', k: 'mc', keepOrder: true, q: "Lucía doesn't like going to the mall.", o: ['True', 'False'], a: 'False', why: '"I just love going to the mall".' }
    ]},
    { title: '2 · Listening: ¿opinión, sentimiento o actitud?', note: 'Como en la plataforma: ¿qué expresa cada frase?', items: [
      { id: 'b3u5-w036', k: 'mc', keepOrder: true, q: 'I like to try things on before I buy them.', o: ['Opinion', 'Feeling', 'Attitude'], a: 'Attitude', why: 'Lo que le gusta o prefiere: actitud.' },
      { id: 'b3u5-w037', k: 'mc', keepOrder: true, q: "You see, it's so convenient.", o: ['Opinion', 'Feeling', 'Attitude'], a: 'Opinion', why: 'Lo que piensa: opinión.' },
      { id: 'b3u5-w038', k: 'mc', keepOrder: true, q: "To be honest, I think it's kind of annoying.", o: ['Opinion', 'Feeling', 'Attitude'], a: 'Opinion', why: 'To be honest, I think…: opinión.' },
      { id: 'b3u5-w039', k: 'mc', keepOrder: true, q: "I wouldn't say that's a big problem.", o: ['Opinion', 'Feeling', 'Attitude'], a: 'Opinion', why: "I wouldn't say…: opinión." },
      { id: 'b3u5-w040', k: 'mc', keepOrder: true, q: 'I get really fed up waiting for packages.', o: ['Opinion', 'Feeling', 'Attitude'], a: 'Feeling', why: 'Cómo se siente: sentimiento.' },
      { id: 'b3u5-w041', k: 'mc', keepOrder: true, q: 'I just love going to the mall.', o: ['Opinion', 'Feeling', 'Attitude'], a: 'Attitude', why: 'Lo que le encanta: actitud.' }
    ]},
    { title: '3 · Listening: muletillas en orden', note: 'Como en la plataforma: escucha otra vez. ¿En qué orden (1–6) oyes cada muletilla?', items: [
      { id: 'b3u5-w042', k: 'drop', keepOrder: true, q: 'kind of → ___', o: ['1', '2', '3', '4', '5', '6'], a: '4', why: '"it\'s kind of annoying".' },
      { id: 'b3u5-w043', k: 'drop', keepOrder: true, q: 'I mean → ___', o: ['1', '2', '3', '4', '5', '6'], a: '1', why: '"Not really. I mean…"' },
      { id: 'b3u5-w044', k: 'drop', keepOrder: true, q: 'Uh → ___', o: ['1', '2', '3', '4', '5', '6'], a: '6', why: '"Uh, sometimes books."' },
      { id: 'b3u5-w045', k: 'drop', keepOrder: true, q: 'Well → ___', o: ['1', '2', '3', '4', '5', '6'], a: '2', why: '"Well, I do most of my shopping online."' },
      { id: 'b3u5-w046', k: 'drop', keepOrder: true, q: 'like → ___', o: ['1', '2', '3', '4', '5', '6'], a: '5', why: '"You can, like, see everything".' },
      { id: 'b3u5-w047', k: 'drop', keepOrder: true, q: 'you see → ___', o: ['1', '2', '3', '4', '5', '6'], a: '3', why: '"You see, it\'s so convenient."' }
    ]},
    { title: '4 · Listening: completa con la muletilla', note: 'Como en la plataforma: escribe la muletilla que falta.', items: [
      { id: 'b3u5-w048', k: 'blank', q: 'Not really. ___, I like to try things on.', a: ['I mean'], why: 'I mean = o sea.' },
      { id: 'b3u5-w049', k: 'blank', q: '___, I do most of my shopping online.', a: ['Well'], why: 'Well = bueno.' },
      { id: 'b3u5-w050', k: 'blank', q: "___, it's so convenient.", a: ['You see'], why: 'You see = es que.' },
      { id: 'b3u5-w051', k: 'blank', q: "I think it's ___ annoying.", a: ['kind of', 'sort of'], show: 'kind of', why: 'kind of = medio, algo.' },
      { id: 'b3u5-w052', k: 'blank', q: 'You can, ___, see everything and touch it.', a: ['like'], why: 'like = como (muletilla).' }
    ]},
    { title: '5 · Vocabulary: de compras', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b3u5-w053', k: 'blank', q: "Only 20 quetzales for this shirt? It's a real b___!", a: ['argain', 'bargain'], show: 'bargain', why: 'bargain = ganga.' },
      { id: 'b3u5-w054', k: 'blank', q: "These shoes are on s___. They're half price.", a: ['ale', 'sale'], show: 'sale', why: 'on sale = en oferta.' },
      { id: 'b3u5-w055', k: 'blank', q: 'Students get a 10% d___.', a: ['iscount', 'discount'], show: 'discount', why: 'discount = descuento.' },
      { id: 'b3u5-w056', k: 'blank', q: 'The shirt was too small, so I got a r___.', a: ['efund', 'refund'], show: 'refund', why: 'refund = reembolso.' },
      { id: 'b3u5-w057', k: 'blank', q: 'Can I e___ this jacket for a bigger size?', a: ['xchange', 'exchange'], show: 'exchange', why: 'exchange = cambiar.' },
      { id: 'b3u5-w058', k: 'blank', q: "Here's your r___. Keep it in case you need to return something.", a: ['eceipt', 'receipt'], show: 'receipt', why: 'receipt = recibo.' },
      { id: 'b3u5-w059', k: 'blank', q: "Where's the d___ room? I want to try on these pants.", a: ['ressing', 'dressing'], show: 'dressing', why: 'dressing room = vestidor.' },
      { id: 'b3u5-w060', k: 'blank', q: 'There was a long l___ at the cash register.', a: ['ine', 'line'], show: 'line', why: 'line = fila, cola.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5C ---------- */
U.pages.push({
  id: 'b3u5-ewb-5c', lesson: 'eWorkbook', skill: '5C · Language', title: 'Como en tu eWorkbook: 5C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: la voz pasiva', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b3u5-w061', k: 'mc', q: 'The keys were ___ by a student yesterday.', o: ['found', 'find', 'finding'], a: 'found', why: 'be + participio: were found.' },
      { id: 'b3u5-w062', k: 'mc', q: 'This road ___ by many people.', o: ["isn't used", "isn't using", "doesn't use"], a: "isn't used", why: 'Pasiva en presente: is (not) used.' },
      { id: 'b3u5-w063', k: 'mc', q: 'When was the church ___?', o: ['built', 'building', 'build'], a: 'built', why: 'was + participio.' },
      { id: 'b3u5-w064', k: 'mc', q: 'Breakfast ___ from seven to ten.', o: ['is served', 'served', 'serving'], a: 'is served', why: 'Pasiva en presente.' },
      { id: 'b3u5-w065', k: 'mc', q: 'Two cars ___ last night.', o: ['were stolen', 'was stolen', 'stole'], a: 'were stolen', why: 'Plural: were stolen.' },
      { id: 'b3u5-w066', k: 'mc', q: 'More than 200 guests ___ to the wedding.', o: ['were invited', 'invited', 'was invited'], a: 'were invited', why: 'Plural: were invited.' }
    ]},
    { title: '2 · Grammar: la historia de mi escuela', note: 'Como en la plataforma: usa la pasiva en presente o en pasado.', items: [
      { id: 'b3u5-w067', k: 'blank', q: 'Our school ___ in 1965. (build)', a: ['was built'], why: 'Pasado: was built.' },
      { id: 'b3u5-w068', k: 'blank', q: 'At first, only fifty students ___ there. (teach)', a: ['were taught'], why: 'Pasado, plural: were taught.' },
      { id: 'b3u5-w069', k: 'blank', q: 'The library ___ in 1990. (open)', a: ['was opened'], why: 'Pasado: was opened.' },
      { id: 'b3u5-w070', k: 'blank', q: 'Today, Spanish and Kaqchikel ___ in every class. (speak)', a: ['are spoken'], why: 'Presente, plural: are spoken.' },
      { id: 'b3u5-w071', k: 'blank', q: 'Lunch ___ in the patio every day. (serve)', a: ['is served'], why: 'Presente: is served.' },
      { id: 'b3u5-w072', k: 'blank', q: 'Last year, a new computer room ___. (add)', a: ['was added'], why: 'Pasado: was added.' },
      { id: 'b3u5-w073', k: 'blank', q: 'All the computers ___ by local companies. (donate)', a: ['were donated'], why: 'Pasado, plural: were donated.' }
    ]},
    { title: '3 · Grammar: pasiva con el tiempo indicado', note: 'Como en la plataforma: usa el tiempo que está entre paréntesis.', items: [
      { id: 'b3u5-w074', k: 'blank', q: 'This bread ___ every morning in our bakery. (bake, simple present)', a: ['is baked', "'s baked"], show: 'is baked', why: 'is + participio.' },
      { id: 'b3u5-w075', k: 'blank', q: 'My phone ___ on the bus last week. (steal, simple past)', a: ['was stolen'], why: 'was + stolen.' },
      { id: 'b3u5-w076', k: 'blank', q: 'These photos ___ by my grandfather. (take, simple past)', a: ['were taken'], why: 'were + taken.' },
      { id: 'b3u5-w077', k: 'blank', q: 'The car ___ every Sunday. (wash, simple present)', a: ['is washed', "'s washed"], show: 'is washed', why: 'is + washed.' },
      { id: 'b3u5-w078', k: 'blank', q: 'This song ___ by my cousin. (write, simple past)', a: ['was written'], why: 'was + written.' },
      { id: 'b3u5-w079', k: 'blank', q: 'These bags ___ by hand. (make, simple present)', a: ['are made'], why: 'are + made.' }
    ]},
    { title: '4 · Pronunciation: tres palabras fuertes', note: 'Como en la plataforma: marca las tres palabras que suenan fuertes. Escucha y repite.', items: [
      { id: 'b3u5-w080', k: 'check', keepOrder: true, say: 'This bag is made in Mexico.', q: 'This bag is made in Mexico. (3)', o: ['This', 'bag', 'is', 'made', 'in', 'Mexico'], a: ['bag', 'made', 'Mexico'], why: 'bag, made y Mexico llevan la información.' },
      { id: 'b3u5-w081', k: 'check', keepOrder: true, say: 'The rooms are cleaned by the staff.', q: 'The rooms are cleaned by the staff. (3)', o: ['The', 'rooms', 'are', 'cleaned', 'by', 'the', 'staff'], a: ['rooms', 'cleaned', 'staff'], why: 'rooms, cleaned y staff.' },
      { id: 'b3u5-w082', k: 'check', keepOrder: true, say: 'That bridge was built in 1980.', q: 'That bridge was built in 1980. (3)', o: ['That', 'bridge', 'was', 'built', 'in', '1980'], a: ['bridge', 'built', '1980'], why: 'bridge, built y 1980.' },
      { id: 'b3u5-w083', k: 'check', keepOrder: true, say: 'These cakes were baked by my mom.', q: 'These cakes were baked by my mom. (3)', o: ['These', 'cakes', 'were', 'baked', 'by', 'my', 'mom'], a: ['cakes', 'baked', 'mom'], why: 'cakes, baked y mom.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5D ---------- */
U.pages.push({
  id: 'b3u5-ewb-5d', lesson: 'eWorkbook', skill: '5D · Skills', title: 'Como en tu eWorkbook: 5D',
  html: `<p class="lead">Ricardo escribe un correo formal para quejarse. Elige la opción formal en cada número (1)–(8). La actividad 4 de la plataforma es escribir tu propio correo de queja: hazlo en tu cuaderno.</p>
<div class="email">
  <div class="ehead"><b>To:</b> service@casamuebles.com<br><b>Subject:</b> Order 4471</div>
  <div class="ebody"><p>(1) … ,</p><p>I am writing (2) … the sofa that (3) … to my home on Monday.</p><p>Firstly, (4) … three hours late. Secondly, when I (5) … a hole in the back, the delivery men were extremely rude.</p><p>(6) … sure you will agree that this is (7) … . Could you please arrange for the sofa to be replaced within a week?</p><p>I look forward to hearing from you.</p><p>(8) …,<br>Ricardo Morales</p></div>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: elige la opción formal', note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b3u5-w084', k: 'drop', keepOrder: true, q: '(1) → ___', o: ['Dear Sir/Madam:', 'Hi there'], a: 'Dear Sir/Madam:', why: 'Saludo formal.' },
      { id: 'b3u5-w085', k: 'drop', keepOrder: true, q: '(2) I am writing ___ the sofa', o: ['with regard to', 'to tell you about'], a: 'with regard to', why: 'with regard to = con respecto a (formal).' },
      { id: 'b3u5-w086', k: 'drop', keepOrder: true, q: '(3) the sofa that ___ to my home', o: ['was delivered', 'your guys brought'], a: 'was delivered', why: 'Pasiva para no ser personal.' },
      { id: 'b3u5-w087', k: 'drop', keepOrder: true, q: '(4) Firstly, ___ three hours late.', o: ['the sofa was delivered', 'you brought the sofa'], a: 'the sofa was delivered', why: 'Pasiva para no ser personal.' },
      { id: 'b3u5-w088', k: 'drop', keepOrder: true, q: '(5) when I ___ a hole in the back', o: ['pointed out', 'told them about'], a: 'pointed out', why: 'point out = señalar (más formal).' },
      { id: 'b3u5-w089', k: 'drop', keepOrder: true, q: '(6) ___ sure you will agree', o: ['I am', "I'm"], a: 'I am', why: 'En un correo formal, sin contracciones.' },
      { id: 'b3u5-w090', k: 'drop', keepOrder: true, q: '(7) this is ___', o: ['unacceptable', 'really bad'], a: 'unacceptable', why: 'Palabra formal.' },
      { id: 'b3u5-w091', k: 'drop', keepOrder: true, q: '(8) ___, Ricardo Morales', o: ['Regards', 'See ya'], a: 'Regards', why: 'Despedida formal.' }
    ]},
    { title: '2 · Writing: características del correo formal', note: 'Como en la plataforma: une cada característica con un ejemplo del correo.', items: [
      { id: 'b3u5-w092', k: 'match', pairs: [['full form, not a contraction', 'I am'], ['a formal expression', 'with regard to'], ['a passive, so it is not personal', 'was delivered']], why: 'Son las marcas de un correo formal.' },
      { id: 'b3u5-w093', k: 'match', pairs: [['a formal greeting', 'Dear Sir/Madam:'], ['a formal ending', 'Regards'], ['a formal word', 'unacceptable']], why: 'Son las marcas de un correo formal.' }
    ]},
    { title: '3 · Writing: sustantivos de verbos', note: 'Como en la plataforma: escribe el sustantivo que viene del verbo entre paréntesis.', items: [
      { id: 'b3u5-w094', k: 'blank', q: 'I made the ___ to buy a new sofa. (decide)', a: ['decision'], why: 'decide → decision.' },
      { id: 'b3u5-w095', k: 'blank', q: 'The ___ on your website was wrong. (inform)', a: ['information'], why: 'inform → information.' },
      { id: 'b3u5-w096', k: 'blank', q: 'After a ___ with your manager, I am still not happy. (discuss)', a: ['discussion'], why: 'discuss → discussion.' },
      { id: 'b3u5-w097', k: 'blank', q: 'I expect ___ of a new sofa within a week. (deliver)', a: ['delivery'], why: 'deliver → delivery.' },
      { id: 'b3u5-w098', k: 'blank', q: 'Your company needs to make an ___ in its service. (improve)', a: ['improvement'], why: 'improve → improvement.' },
      { id: 'b3u5-w099', k: 'blank', q: 'I did not want an ___ with your staff. (argue)', a: ['argument'], why: 'argue → argument (sin e).' },
      { id: 'b3u5-w100', k: 'blank', q: 'I was surprised by the price ___. (increase)', a: ['increase'], why: 'increase es verbo y sustantivo.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 5 ---------- */
U.pages.push({
  id: 'b3u5-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 5', title: 'Como en tu eWorkbook: Review 5',
  html: `<p class="lead">Sonia cuenta por qué volvió a vivir con sus papás. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: la oración correcta', note: 'Como en la plataforma: escucha y marca la oración correcta.', audio: { label: 'Podcast: Back home', say: ["One of the happiest days of my life was when I finished college. But then I had a big problem: I had a loan of 30,000 quetzales, and I didn't have a job.", "It took me four months to find a good job, and the salary wasn't very high. I couldn't afford to pay rent, so I moved back in with my parents.", "I pay for the food and the internet, and I'm saving a little every month.", "When I was a teenager, I hated my parents' rules. Now, to be honest, I don't mind them!"] }, items: [
      { id: 'b3u5-w101', k: 'check', q: 'Which sentence is correct?', o: ['Sonia moved back home because she was not earning enough.', "Sonia's parents paid for her college.", 'Sonia left home because of the rules.', "Sonia didn't go to college."], a: ['Sonia moved back home because she was not earning enough.'], why: '"I couldn\'t afford to pay rent".' }
    ]},
    { title: '2 · Listening: completa con una o dos palabras', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b3u5-w102', k: 'blank', q: 'One of the ___ of her life was when she finished college.', a: ['happiest days'], why: '"One of the happiest days of my life".' },
      { id: 'b3u5-w103', k: 'blank', q: 'She had a loan of ___ quetzales.', a: ['30,000', '30000', 'thirty thousand'], show: '30,000', why: '"a loan of 30,000 quetzales".' },
      { id: 'b3u5-w104', k: 'blank', q: 'It took her ___ to find a good job.', a: ['four months', '4 months'], show: 'four months', why: '"four months".' },
      { id: 'b3u5-w105', k: 'blank', q: "She couldn't afford to pay ___.", a: ['rent'], why: '"I couldn\'t afford to pay rent".' },
      { id: 'b3u5-w106', k: 'blank', q: 'She pays for the food and the ___.', a: ['internet'], why: '"the food and the internet".' },
      { id: 'b3u5-w107', k: 'blank', q: "When she was a ___, she hated her parents' rules.", a: ['teenager'], why: '"When I was a teenager".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 5 (lectura) ---------- */
U.pages.push({
  id: 'b3u5-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 5', title: 'Como en tu eWorkbook: Review 5 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Money and couples</div>
  <p><span class="en" data-n="1">Many couples argue about money. Often it's because they have very different attitudes: one person loves to save, and the other loves to spend.</span><span class="en" data-n="2">"The most important thing is to talk about money openly," says Marta, a financial advisor. "Couples should decide together how much to save every month."</span><span class="en" data-n="3">Pablo and Laura learned this the hard way. "I used to buy expensive things without telling her," Pablo says. "We almost broke up!" Now they have a monthly budget, and they don't argue as much.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen.', items: [
      { id: 'b3u5-w108', k: 'mc', q: 'Which is the best summary?', o: ['Couples should talk openly about money.', 'Couples should never spend money.', 'Saving money is always easy.'], a: 'Couples should talk openly about money.', why: 'Es el consejo principal (párrafo 2).' }
    ]},
    { title: '2 · Reading: marca las oraciones correctas', note: 'Como en la plataforma: marca todas las oraciones correctas.', items: [
      { id: 'b3u5-w109', k: 'check', q: 'Which sentences are correct?', o: ['Couples often argue about money.', 'Marta is a teacher.', 'Pablo used to buy expensive things.', 'Pablo and Laura broke up.', 'Now they have a monthly budget.'], a: ['Couples often argue about money.', 'Pablo used to buy expensive things.', 'Now they have a monthly budget.'], why: 'Marta es asesora financiera; casi terminan, pero no.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u5-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.40 · 5A</td><td>1B, 2, 4A, 4B</td><td>la historia; used to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.84 · Grammar practice</td><td>1, 2, 3</td><td>used to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.41 · 5A</td><td>6</td><td>verbos del dinero</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.99 · Vocabulary practice 5A</td><td>1, 2</td><td>verbos del dinero</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.42 · 5B</td><td>1</td><td>las compras</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.99 · Vocabulary practice 5B</td><td>1, 2, 3</td><td>las compras</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.44 · 5C</td><td>4</td><td>la pasiva</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.85 · Grammar practice</td><td>1, 2, 3</td><td>la pasiva</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.45 · 5C</td><td>6, 7A, 9</td><td>la caja perdida; preguntas en pasiva</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.46–47 · 5D</td><td>2, 3, 4A, 4B, 5, 7A, 8</td><td>correo formal; sustantivos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.47 · 5D</td><td>9B</td><td>escribir tu correo de queja</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.146 · 5A</td><td>todos</td><td>used to; dinero</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.147 · 5B</td><td>los que no son de audio</td><td>compras</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.148 · 5C</td><td>todos</td><td>la pasiva</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.149 · 5D</td><td>todos</td><td>correo formal</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.172 · Writing practice</td><td>todos</td><td>correo formal</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.150–151</td><td>Review and Practice 5</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.41, ejercicio 8 (pista 5.4); SB p.42–43, ejercicios 3–7, 9 y 10 (Learning Curve, pistas 5.7–5.10); SB p.44, ejercicios 2–3 (pista 5.11).</li>
  <li><b>Communication practice</b> (SB p.108 y p.113: 5A y 5C) y las actividades en pareja.</li>
  <li><b>SB p.56–57</b> (Review and Practice de las unidades 5 y 6): déjalo para cuando termines la Unidad 6.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u5-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>used to</b></td><td>I used to… · I didn't use to… · Did you use to…? · una vez → pasado simple</td></tr>
    <tr><td><b>Dinero</b></td><td>earn · spend · save · waste · afford · be worth · borrow ≠ lend · owe · pay back</td></tr>
    <tr><td><b>Compras</b></td><td>bargain · discount · receipt · refund · dressing room · pay by card / in cash</td></tr>
    <tr><td><b>Actitud</b></td><td>to be honest · I'd say · annoyed · prefer · look forward to · muletillas</td></tr>
    <tr><td><b>Pasiva</b></td><td>is / are + participio · was / were + participio · by</td></tr>
    <tr><td><b>Correo formal</b></td><td>Dear Sir/Madam: · I am writing to complain about… · I was told… · I look forward to hearing from you.</td></tr>
    <tr><td><b>Sustantivos</b></td><td>order · argument · delivery · decision · information</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 6, <i>Sports and fitness</i>, trae el pasado perfecto, el estilo indirecto (<i>He said that…</i>), los deportes y competencias, las partes del cuerpo, cómo encontrar información en un texto, cómo dar ejemplos y cómo pedir información sobre un servicio.</p>
<button class="cta next-unit" type="button" data-goto="b3u6-inicio">Ir a la Unidad 6</button>`,
  checklist: [
    'Cuento cómo era mi vida antes con used to.',
    'Uso use to (sin d) con did y didn\'t.',
    'Uso el pasado simple para lo que pasó una sola vez.',
    'Distingo borrow de lend y uso afford, owe y be worth.',
    'Hablo de compras: bargain, receipt, refund, dressing room.',
    'Al escuchar, reconozco opiniones y sentimientos, e ignoro las muletillas.',
    'Formo la pasiva en presente y en pasado.',
    'Uso by para decir quién hizo algo.',
    'Escribo un correo formal de queja.',
    'Cambio verbos por sustantivos para no repetir.'
  ]
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
