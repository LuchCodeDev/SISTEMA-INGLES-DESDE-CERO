/* =========================================================
   Libro 3 · Unidad 4 · Food for thought
   Student's Book p.30–37 (Review 3–4: p.38–39) · Workbook p.140–145
   ========================================================= */
(function(){
var U = { n: 4, title: 'Food for thought', es: 'Comida para pensar', color: '#3B7BF6', sb: 'p.30–39', wb: 'p.140–145', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u4-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de comida con mucho más vocabulario, decir que algo es demasiado o no suficiente, describir cómo sabe la comida, explicar reglas, buscar datos rápido en un texto, contrastar ideas e invitar o rechazar una invitación con cortesía.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li><i>too, too many, too much, (not) enough</i></li><li><i>have to, don't have to, can't</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Comida y bebida (2)</li><li>Adjetivos para la comida</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Las vocales de <i>too much sugar</i></li><li>El acento de la oración</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Scanning (buscar un dato)</li><li><i>but, however, although</i></li><li>Invitar y responder</li><li>Sonar amable</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">4A</span><span class="lt"><b>Sweet, but dangerous</b><span>Dulce, pero peligroso</span></span><span class="lp">SB p.30</span></div>
    <div class="lesson"><span class="lc">4B</span><span class="lt"><b>Ice cream university</b><span>La universidad del helado</span></span><span class="lp">SB p.32</span></div>
    <div class="lesson"><span class="lc">4C</span><span class="lt"><b>You have to eat your vegetables!</b><span>¡Tienes que comerte las verduras!</span></span><span class="lp">SB p.34</span></div>
    <div class="lesson"><span class="lc">4D</span><span class="lt"><b>First dates</b><span>Primeras citas</span></span><span class="lp">SB p.36</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Comida</b> y <b>much / many</b> (Libro 1, 7A y 7C).</li>
      <li><b>Scanning</b> (Libro 1, 3B) y <b>but</b> (Libro 1, 2D).</li>
      <li><b>have to / don't have to</b> (Libro 2, 3A) y <b>can't</b> para lo prohibido (Libro 1, 5C).</li>
      <li><b>Invitaciones</b> (Libro 1, 3D; Libro 2, 4D).</li>
    </ul>
  </div>`
});

/* ---------- 4A Comida y bebida ---------- */
U.pages.push({
  id: 'b3u4-comida', lesson: '4A', skill: 'Vocabulario', title: 'Comida y bebida (2)',
  html: `
<p class="lead">En 4A lees sobre un hombre que comió solo productos "saludables" durante 60 días y engordó (SB p.30). Vocabulary practice (SB p.97) amplía la comida que viste en el Libro 1 (7A).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Grupo</th><th>Palabras</th></tr></thead>
  <tbody>
    <tr><td><b>Carne</b> (meat)</td><td><span class="en">beef</span> res · <span class="en">lamb</span> cordero · <span class="en">turkey</span> pavo</td></tr>
    <tr><td><b>Pescado y mariscos</b></td><td><span class="en">salmon</span> salmón · <span class="en">tuna</span> atún · <span class="en">shrimp</span> camarón</td></tr>
    <tr><td><b>Fruta</b></td><td><span class="en">peach</span> durazno · <span class="en">pineapple</span> piña · <span class="en">strawberry</span> fresa · <span class="en">coconut</span> coco</td></tr>
    <tr><td><b>Verduras</b></td><td><span class="en">cabbage</span> repollo · <span class="en">cucumber</span> pepino · <span class="en">lettuce</span> lechuga · <span class="en">peppers</span> chiles pimientos · <span class="en">eggplant</span> berenjena</td></tr>
    <tr><td><b>Otros</b></td><td><span class="en">cereal</span> · <span class="en">flour</span> harina · <span class="en">fruit juice</span> jugo · <span class="en">tomato sauce</span> salsa de tomate · <span class="en">apple pie</span> pay de manzana</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado</div><p><b>flour</b> (harina) y <b>flower</b> (flor) suenan igual. <b>shrimp</b> no cambia en plural: <span class="en">I ate ten shrimp.</span></p></div>`
});

/* ---------- 4A too / enough ---------- */
U.pages.push({
  id: 'b3u4-too', lesson: '4A', skill: 'Gramática', title: '<i>too, too many, too much, (not) enough</i>',
  html: `
<p class="lead">Para decir que algo es <b>más</b> de lo necesario, <b>lo justo</b> o <b>menos</b> de lo necesario (cuadro Grammar de SB p.31 y Grammar practice p.82).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma</th><th>Con…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>too</b></td><td>adjetivo o adverbio</td><td><span class="en">This soup is too salty.</span></td></tr>
    <tr><td><b>too many</b></td><td>sustantivos contables</td><td><span class="en">I ate too many tamales.</span></td></tr>
    <tr><td><b>too much</b></td><td>incontables (o solo, después del verbo)</td><td><span class="en">You drink too much soda.</span><br><span class="en">He works too much.</span></td></tr>
    <tr><td><b>enough</b></td><td><b>antes</b> del sustantivo</td><td><span class="en">Do we have enough rice?</span></td></tr>
    <tr><td><b>enough</b></td><td><b>después</b> del adjetivo o adverbio</td><td><span class="en">The coffee isn't hot enough.</span></td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · Libro 1, 7C</div><p>Como <i>how many</i> y <i>how much</i>: <b>many</b> con lo que se cuenta, <b>much</b> con lo que no.</p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>The tea is too much sweet.</span></span><span class="right">The tea is too sweet.</span></div>
  <div class="pair"><span class="wrong"><span>I don't have money enough.</span></span><span class="right">I don't have enough money.</span></div>
  <div class="pair"><span class="wrong"><span>She isn't enough tall.</span></span><span class="right">She isn't tall enough.</span></div>
</div>
<h3>Pronunciación: too much sugar (SB p.31, ejercicio 7)</h3>
<p>Tres vocales que en español no distinguimos:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sonido</th><th>Palabras</th></tr></thead>
  <tbody>
    <tr><td>/uː/ "u" larga</td><td><span class="en">too · food · soup · use</span></td></tr>
    <tr><td>/ʌ/ "a" corta</td><td><span class="en">much · cup · enough · blood</span></td></tr>
    <tr><td>/ʊ/ "u" corta</td><td><span class="en">sugar · cook · put · should</span></td></tr>
  </tbody>
</table></div>`
});

/* ---------- 4B Scanning ---------- */
U.pages.push({
  id: 'b3u4-scanning', lesson: '4B', skill: 'Lectura', title: 'Scanning: buscar un dato rápido',
  html: `
<p class="lead">En 4B, una periodista toma un curso en una universidad del helado en Italia (SB p.32–33). Scanning es <b>repaso</b> del Libro 1 (3B); el cuadro Skill de SB p.32 agrega:</p>
<ol>
  <li>Identifica las <b>palabras clave</b> de la pregunta.</li>
  <li>Busca esas palabras en el texto, rápido. Puedes usar el <b>dedo</b>.</li>
  <li><b>Detente</b> cuando las encuentres. Si el dato no está ahí, sigue buscando hasta que la palabra vuelva a aparecer.</li>
</ol>
<div class="reading">
  <div class="rtitle">The chocolate museum in my town</div>
  <p><span class="en">The chocolate museum in my town opened in 2011, and it attracts thousands of visitors every year.</span> <span class="en">Entry to the museum is free, but if you want to make your own chocolate, the workshop costs about 200 quetzales.</span> <span class="en">The workshop lasts two hours, and classes are in English and Spanish.</span> <span class="en">You learn how the Maya made a hot chocolate drink with cacao, water, and chili.</span> <span class="en">At the end, you take home the chocolate bars you made.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Busca el dato', note: 'No leas todo: busca la palabra clave.', items: [
      { id: 'b3u4-r1', k: 'write', instr: 'Busca "opened". ¿En qué año abrió?', q: 'When did the museum open?', a: ['2011', 'in 2011'], show: '2011', why: '"opened in 2011".' },
      { id: 'b3u4-r2', k: 'write', instr: 'Busca "costs". ¿Cuánto cuesta el taller?', q: 'How much is the workshop?', a: ['200', '200 quetzales', 'Q200', 'about 200 quetzales'], show: 'about 200 quetzales', why: '"costs about 200 quetzales".' },
      { id: 'b3u4-r3', k: 'write', instr: 'Busca "lasts". ¿Cuánto dura?', q: 'How long is the workshop?', a: ['two hours', '2 hours'], show: 'two hours', why: '"lasts two hours".' },
      { id: 'b3u4-r4', k: 'mc', q: 'How much does it cost to enter the museum?', o: ['Nothing.', '200 quetzales.', 'Two dollars.'], a: 'Nothing.', why: '"Entry to the museum is free" (free = gratis).' }
    ]}
  ]
});

/* ---------- 4B Contraste ---------- */
U.pages.push({
  id: 'b3u4-contraste', lesson: '4B', skill: 'Lectura', title: '<i>but, however, although</i>',
  html: `
<p class="lead">El Text builder de 4B (SB p.32) da tres conectores para <b>contrastar</b> dos ideas. Ya conoces <i>but</i> (Libro 1, 2D).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Conector</th><th>Dónde va</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>but</b> (pero)</td><td>entre dos frases, con coma antes</td><td><span class="en">The restaurant is small, but the food is excellent.</span></td></tr>
    <tr><td><b>However</b> (sin embargo)</td><td>al principio de una <b>oración nueva</b>, con coma después</td><td><span class="en">The restaurant is small. However, the food is excellent.</span></td></tr>
    <tr><td><b>although</b> (aunque)</td><td>al principio o en medio; la parte con <i>although</i> es la idea que contrasta</td><td><span class="en">Although the restaurant is small, the food is excellent.</span><br><span class="en">The food is excellent, although the restaurant is small.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Error común en español</div>
  <div class="pair"><span class="wrong"><span>Although it was expensive, but I bought it.</span></span><span class="right">Although it was expensive, I bought it.</span></div>
  <p>Con <i>although</i> no se usa también <i>but</i>.</p>
</div>`
});

/* ---------- 4C Adjetivos para la comida ---------- */
U.pages.push({
  id: 'b3u4-adjetivos', lesson: '4C', skill: 'Vocabulario', title: 'Adjetivos para describir la comida',
  html: `
<p class="lead">En 4C lees sobre un chef famoso que intentó cambiar los almuerzos escolares en Estados Unidos (SB p.34). Vocabulary practice (SB p.98) da adjetivos para la comida.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sabor</th><th>Textura y estado</th><th>Opinión</th></tr></thead>
  <tbody>
    <tr><td><span class="en">sweet</span> dulce</td><td><span class="en">crunchy</span> crujiente</td><td><span class="en">tasty</span> sabroso</td></tr>
    <tr><td><span class="en">salty</span> salado</td><td><span class="en">creamy</span> cremoso</td><td><span class="en">delicious</span> delicioso</td></tr>
    <tr><td><span class="en">sour</span> ácido, agrio</td><td><span class="en">raw</span> crudo</td><td><span class="en">disgusting</span> asqueroso</td></tr>
    <tr><td><span class="en">bitter</span> amargo</td><td><span class="en">fresh</span> fresco</td><td><span class="en">healthy / unhealthy</span> sano / poco sano</td></tr>
    <tr><td><span class="en">spicy</span> picante</td><td><span class="en">burned</span> quemado</td><td><span class="en">vegetarian</span> vegetariano</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Falsos amigos</div><p><b>spicy</b> es "picante" (con chile), no "especiado" en general. <b>sour</b> es lo ácido, como el limón.</p></div>
<ul class="ex-list">
  <li><span class="en">These chips are really crunchy, but they're too salty.</span><span class="es">Estas papitas son muy crujientes, pero están demasiado saladas.</span></li>
  <li><span class="en">My grandmother's pepián is delicious, but a little spicy.</span><span class="es">El pepián de mi abuela es delicioso, pero un poco picante.</span></li>
</ul>`
});

/* ---------- 4C Reglas ---------- */
U.pages.push({
  id: 'b3u4-reglas', lesson: '4C', skill: 'Gramática', title: '<i>have to, don\'t have to, can\'t</i>',
  html: `
<p class="lead">El cuadro Grammar de SB p.35 y Grammar practice p.83 juntan tres formas para hablar de <b>reglas</b>. <i>have to</i> y <i>don't have to</i> son repaso del Libro 2 (3A).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Significado</th><th>Forma</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>Obligación</b></td><td>have to / has to</td><td><span class="en">We have to wear a uniform at work.</span><br><span class="en">Does she have to work on Sundays?</span></td></tr>
    <tr><td><b>No es necesario</b></td><td>don't / doesn't have to</td><td><span class="en">You don't have to bring anything.</span></td></tr>
    <tr><td><b>Prohibido</b></td><td>can't</td><td><span class="en">You can't eat in the library.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">El cuadro Look! (SB p.83)</div><p><b>can't</b> y <b>don't have to</b> son muy distintos: <span class="en">You can't park here.</span> (está prohibido) ≠ <span class="en">You don't have to park here.</span> (no es necesario, puedes elegir).</p></div>
<h3>Pronunciación: el acento (SB p.35, ejercicio 7)</h3>
<ul class="ex-list stress">
  <li><span class="en">You <b>have</b> to <b>show</b> your <b>ID</b>.</span></li>
  <li><span class="en">You <b>don't</b> have to <b>pay</b>.</span></li>
  <li><span class="en">You <b>can't</b> <b>smoke</b> in <b>here</b>.</span></li>
</ul>`
});

/* ---------- 4D Invitaciones ---------- */
U.pages.push({
  id: 'b3u4-invitaciones', lesson: '4D', skill: 'Habla', title: 'Invitar, responder y sonar amable',
  html: `
<p class="lead">En 4D, Jack quiere invitar a Eleanor a una primera cita (SB p.36–37). Ya invitaste en el Libro 1 (3D) y por escrito en el Libro 2 (4D). El Conversation builder (SB p.36) agrega frases:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Invitar</th><th>Aceptar</th><th>Rechazar</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Would you like to…?</span><br><span class="en">Would you be interested in…?</span><br><span class="en">Do you want to…?</span><br><span class="en">Do you feel like…?</span></td><td><span class="en">I'd love to. Thank you.</span><br><span class="en">Thanks, that sounds great!</span><br><span class="en">That's very kind of you.</span><br><span class="en">That would be wonderful.</span></td><td><span class="en">That's really nice of you, but I'm sorry, I can't.</span><br><span class="en">I'm afraid I already have plans.</span><br><span class="en">I really appreciate the invitation, but…</span><br><span class="en">Sorry, I think I'm busy that evening.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Cuidado con la forma del verbo</div><p><b>Would you like to</b> + verbo base. <b>Would you be interested in</b> y <b>Do you feel like</b> + <b>-ing</b>: <span class="en">Do you feel like going out?</span></p></div>
<h3>Sonar amable (cuadro Skill, SB p.37)</h3>
<ul>
  <li>Usa una <b>entonación</b> con energía: la voz plana puede sonar grosera.</li>
  <li><b>Discúlpate</b> antes de decir algo negativo.</li>
  <li>Usa frases <b>más largas</b> y da <b>explicaciones</b>.</li>
</ul>
<div class="dialog" data-dlg="dlg-b3u4">
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Hi, Sofía! Would you like to have lunch with me on Friday?</span><span class="es">¡Hola, Sofía! ¿Te gustaría almorzar conmigo el viernes?</span></span></div>
  <div class="dl"><span class="who">Sofía</span><span class="says"><span class="en">That's really nice of you, but I'm afraid I already have plans. I'm visiting my aunt in Cobán.</span><span class="es">Qué amable, pero me temo que ya tengo planes. Voy a visitar a mi tía en Cobán.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">No problem. Do you feel like going for coffee next week, then?</span><span class="es">No hay problema. ¿Tienes ganas de ir por un café la próxima semana, entonces?</span></span></div>
  <div class="dl"><span class="who">Sofía</span><span class="says"><span class="en">Thanks, that sounds great! How about Tuesday?</span><span class="es">¡Gracias, suena genial! ¿Qué tal el martes?</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b3u4">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u4-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">4A</span><span class="lt"><b>Tus platillos favoritos</b><span>Escribe la lista de ingredientes de tres de tus platillos favoritos.</span></span><span class="lp">SB p.31</span></div>
  <div class="lesson"><span class="lc">4B</span><span class="lt"><b>Tu escuela</b><span>Escribe un párrafo sobre tu escuela o universidad con conectores de contraste.</span></span><span class="lp">SB p.33</span></div>
  <div class="lesson"><span class="lc">4C</span><span class="lt"><b>Reglas</b><span>Escribe las reglas de tu trabajo o escuela. ¿Cómo las cambiarías para mejorarlas?</span></span><span class="lp">SB p.35</span></div>
  <div class="lesson"><span class="lc">4D</span><span class="lt"><b>Otra invitación</b><span>Escribe otro diálogo: invita, la otra persona rechaza con cortesía, invitas a otra cosa y acepta.</span></span><span class="lp">SB p.37</span></div>
</div>
<h3>Verbos nuevos de la Unidad 4</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">add</span></td><td>added</td><td>added</td><td>agregar</td></tr>
    <tr><td><span class="en">contain</span></td><td>contained</td><td>contained</td><td>contener</td></tr>
    <tr><td><span class="en">gain (weight)</span></td><td>gained</td><td>gained</td><td>subir (de peso)</td></tr>
    <tr><td><span class="en">freeze</span></td><td>froze</td><td>frozen</td><td>congelar(se)</td></tr>
    <tr><td><span class="en">serve</span></td><td>served</td><td>served</td><td>servir</td></tr>
    <tr><td><span class="en">sign up</span></td><td>signed up</td><td>signed up</td><td>inscribirse</td></tr>
    <tr><td><span class="en">appreciate</span></td><td>appreciated</td><td>appreciated</td><td>agradecer, valorar</td></tr>
    <tr><td><span class="en">refuse</span></td><td>refused</td><td>refused</td><td>rechazar, negarse</td></tr>
    <tr><td><span class="en">taste</span></td><td>tasted</td><td>tasted</td><td>saber (a), probar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u4-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: too, enough, reglas y contraste',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. too, too many, too much, enough', items: [
      { id: 'b3u4-g01', k: 'mc', q: 'I can\'t sleep. I drank ___ coffee.', o: ['too much', 'too many', 'too'], a: 'too much', why: 'coffee es incontable: too much.' },
      { id: 'b3u4-g02', k: 'mc', q: 'There are ___ cars in the city.', o: ['too many', 'too much', 'enough of'], a: 'too many', why: 'cars se cuentan: too many.' },
      { id: 'b3u4-g03', k: 'mc', q: "I can't wear these shoes. They're ___ small.", o: ['too', 'too much', 'enough'], a: 'too', why: 'Antes de adjetivo: too.' },
      { id: 'b3u4-g04', k: 'blank', q: "We don't have ___ chairs for everybody.", a: ['enough'], why: 'enough antes del sustantivo.' },
      { id: 'b3u4-g05', k: 'blank', q: "He isn't old ___ to drive.", a: ['enough'], why: 'enough después del adjetivo.' },
      { id: 'b3u4-g06', k: 'write', instr: 'Corrige la oración:', q: 'The soup is too much hot.', a: ['The soup is too hot'], show: 'The soup is too hot.', why: 'Con adjetivo: too, sin much.' }
    ]},
    { title: 'B. have to, don\'t have to, can\'t', items: [
      { id: 'b3u4-g07', k: 'mc', q: "It's free. You ___ pay.", o: ["don't have to", "can't", 'have to'], a: "don't have to", why: 'No es necesario.' },
      { id: 'b3u4-g08', k: 'mc', q: 'You ___ use your phone during the exam. It\'s not allowed.', o: ["can't", "don't have to", 'have to'], a: "can't", why: 'Prohibido: can\'t.' },
      { id: 'b3u4-g09', k: 'mc', q: 'All visitors ___ show their ID at the door.', o: ['have to', "don't have to", "can't"], a: 'have to', why: 'Obligación: have to.' },
      { id: 'b3u4-g10', k: 'blank', q: 'My brother ___ to wear a suit to work.', a: ['has'], why: 'he → has to.' },
      { id: 'b3u4-g11', k: 'blank', q: '___ you have to work tomorrow?', a: ['Do'], why: 'Pregunta: Do you have to…?' }
    ]},
    { title: 'C. but, however, although', items: [
      { id: 'b3u4-g12', k: 'mc', q: 'The hotel was old. ___, the rooms were very clean.', o: ['However', 'Although', 'But'], a: 'However', why: 'Oración nueva + coma: However,' },
      { id: 'b3u4-g13', k: 'mc', q: '___ it was raining, we went to the market.', o: ['Although', 'However', 'But'], a: 'Although', why: 'Al principio, con una frase: Although…' },
      { id: 'b3u4-g14', k: 'write', instr: 'Corrige la oración:', q: 'Although I was tired, but I finished the work.', a: ['Although I was tired, I finished the work', 'Although I was tired I finished the work'], show: 'Although I was tired, I finished the work.', why: 'No se usa but con although.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u4-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: comida, sabores e invitaciones',
  html: `<p class="lead">Vocabulario de la unidad y frases para invitar. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Comida y bebida', items: [
      { id: 'b3u4-v01', k: 'mc', q: 'You need ___ to make bread or tortillas de harina.', o: ['flour', 'flower', 'cabbage'], a: 'flour', why: 'flour = harina.' },
      { id: 'b3u4-v02', k: 'mc', q: '¿Cuál es un marisco?', o: ['shrimp', 'lamb', 'turkey'], a: 'shrimp', why: 'shrimp = camarón.' },
      { id: 'b3u4-v03', k: 'mc', q: '¿Cuál es una fruta?', o: ['pineapple', 'eggplant', 'lettuce'], a: 'pineapple', why: 'pineapple = piña.' },
      { id: 'b3u4-v04', k: 'write', instr: 'Traduce al inglés:', q: 'fresa', a: ['strawberry', 'a strawberry'], show: 'strawberry', why: 'strawberry.' },
      { id: 'b3u4-v05', k: 'write', instr: 'Traduce al inglés:', q: 'pepino', a: ['cucumber', 'a cucumber'], show: 'cucumber', why: 'cucumber.' }
    ]},
    { title: 'B. ¿Cómo sabe?', items: [
      { id: 'b3u4-v06', k: 'mc', q: 'Lemons are ___.', o: ['sour', 'sweet', 'creamy'], a: 'sour', why: 'El limón es ácido: sour.' },
      { id: 'b3u4-v07', k: 'mc', q: 'Sushi is often made with ___ fish.', o: ['raw', 'burned', 'crunchy'], a: 'raw', why: 'raw = crudo.' },
      { id: 'b3u4-v08', k: 'mc', q: 'I can\'t eat this. It has too much chili. It\'s very ___.', o: ['spicy', 'bitter', 'fresh'], a: 'spicy', why: 'Con chile: spicy.' },
      { id: 'b3u4-v09', k: 'mc', q: 'Black coffee without sugar is ___.', o: ['bitter', 'salty', 'creamy'], a: 'bitter', why: 'bitter = amargo.' },
      { id: 'b3u4-v10', k: 'mc', q: 'I left the toast too long. Now it\'s ___.', o: ['burned', 'raw', 'sour'], a: 'burned', why: 'burned = quemado.' }
    ]},
    { title: 'C. Invitaciones', items: [
      { id: 'b3u4-v11', k: 'mc', q: 'Would you be interested in ___ to the concert?', o: ['coming', 'come', 'to come'], a: 'coming', why: 'interested in + -ing.' },
      { id: 'b3u4-v12', k: 'mc', instr: 'Para rechazar con cortesía dices…', o: ["I'm afraid I already have plans.", 'No.', "I don't want."], a: "I'm afraid I already have plans.", why: 'Disculpa + explicación.' },
      { id: 'b3u4-v13', k: 'blank', q: 'Thanks, that sounds ___!', a: ['great', 'wonderful'], show: 'great', why: 'Aceptar: that sounds great!' },
      { id: 'b3u4-v14', k: 'blank', q: 'I really ___ the invitation, but I\'m busy.', a: ['appreciate'], why: 'I really appreciate the invitation, but…' },
      { id: 'b3u4-v15', k: 'listen', instr: 'Escucha. ¿Acepta o rechaza? Escribe accept o refuse.', say: "That's really kind of you, but I'm sorry, I can't. I have to work late.", a: ['refuse', 'refuses'], show: 'refuse', why: 'Rechaza con cortesía: "I\'m sorry, I can\'t".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4A ---------- */
U.pages.push({
  id: 'b3u4-ewb-4a', lesson: 'eWorkbook', skill: '4A · Language', title: 'Como en tu eWorkbook: 4A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 3 eWorkbook</i>, Unit 4), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: une las parejas', note: 'Como en la plataforma: une cada situación con su explicación.', items: [
      { id: 'b3u4-w001', k: 'match', pairs: [['My phone bill is huge.', 'I make too many calls.'], ['This soup tastes strange.', "There's too much salt in it."], ["I can't carry this box.", "It's too heavy."]], why: 'too + adjetivo; too many + contable; too much + incontable.' },
      { id: 'b3u4-w002', k: 'match', pairs: [["We can't all sit at the table.", "There aren't enough chairs."], ['He failed the test.', "He didn't study enough."], ["I can't reach the top shelf.", "I'm not tall enough."]], why: 'enough va antes del sustantivo y después del adjetivo.' },
      { id: 'b3u4-w003', k: 'match', pairs: [["She's always stressed.", 'She has too many jobs.'], ["We're going to be late.", "We don't have enough time."]], why: 'too many jobs; enough time.' }
    ]},
    { title: '2 · Grammar: too, too many, too much o enough', note: 'Como en la plataforma: completa la conversación.', items: [
      { id: 'b3u4-w004', k: 'blank', q: "A: I'm worried about the party. We haven't bought ___ food.", a: ['enough'], why: 'enough + sustantivo.' },
      { id: 'b3u4-w005', k: 'blank', q: 'B: And I think we invited ___ people!', a: ['too many'], why: 'people es contable: too many.' },
      { id: 'b3u4-w006', k: 'blank', q: "A: I'm ___ tired to cook tonight.", a: ['too'], why: 'too + adjetivo.' },
      { id: 'b3u4-w007', k: 'blank', q: "B: The kitchen isn't big ___ for two cooks, anyway.", a: ['enough'], why: 'adjetivo + enough.' },
      { id: 'b3u4-w008', k: 'blank', q: "A: There's ___ noise in here. I can't think!", a: ['too much'], why: 'noise es incontable: too much.' },
      { id: 'b3u4-w009', k: 'blank', q: 'B: We have ___ chairs. We need ten more.', a: ['not enough'], why: 'Faltan: not enough.' },
      { id: 'b3u4-w010', k: 'blank', q: "A: Don't worry ___. It will be fine!", a: ['too much'], why: "Don't worry too much." }
    ]},
    { title: '3 · Pronunciation: tres vocales', note: 'Como en la plataforma: escucha la palabra en MAYÚSCULAS y elige su vocal. Repite.', items: [
      { id: 'b3u4-w011', k: 'mc', keepOrder: true, q: 'This JUICE is cold.', say: 'This juice is cold.', o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/uː/ (food)', why: 'juice: "u" larga.' },
      { id: 'b3u4-w012', k: 'mc', keepOrder: true, q: "Let's have LUNCH.", say: "Let's have lunch.", o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/ʌ/ (cup)', why: 'lunch: como en cup.' },
      { id: 'b3u4-w013', k: 'mc', keepOrder: true, q: 'This is a GOOD book.', say: 'This is a good book.', o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/ʊ/ (cook)', why: 'good: "u" corta.' },
      { id: 'b3u4-w014', k: 'mc', keepOrder: true, q: 'I eat a lot of FRUIT.', say: 'I eat a lot of fruit.', o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/uː/ (food)', why: 'fruit: "u" larga.' },
      { id: 'b3u4-w015', k: 'mc', keepOrder: true, q: 'How MUCH is it?', say: 'How much is it?', o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/ʌ/ (cup)', why: 'much: como en cup.' },
      { id: 'b3u4-w016', k: 'mc', keepOrder: true, q: 'Do you take SUGAR?', say: 'Do you take sugar?', o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/ʊ/ (cook)', why: 'sugar: "u" corta.' },
      { id: 'b3u4-w017', k: 'mc', keepOrder: true, q: 'My BROTHER cooks on Sundays.', say: 'My brother cooks on Sundays.', o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/ʌ/ (cup)', why: 'brother: como en cup.' },
      { id: 'b3u4-w018', k: 'mc', keepOrder: true, q: 'LOOK at this cake!', say: 'Look at this cake!', o: ['/uː/ (food)', '/ʌ/ (cup)', '/ʊ/ (cook)'], a: '/ʊ/ (cook)', why: 'look: "u" corta.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: la primera letra ya está; ordena las demás.', items: [
      { id: 'b3u4-w019', k: 'blank', q: 'l___ (MBA)', a: ['amb', 'lamb'], show: 'lamb', why: 'lamb = cordero.' },
      { id: 'b3u4-w020', k: 'blank', q: 't___ (RUKEY)', a: ['urkey', 'turkey'], show: 'turkey', why: 'turkey = pavo, chompipe.' },
      { id: 'b3u4-w021', k: 'blank', q: 't___ (NAU)', a: ['una', 'tuna'], show: 'tuna', why: 'tuna = atún.' },
      { id: 'b3u4-w022', k: 'blank', q: 's___ (RAWBERRYT)', a: ['trawberry', 'strawberry'], show: 'strawberry', why: 'strawberry = fresa.' },
      { id: 'b3u4-w023', k: 'blank', q: 'c___ (CONOUT)', a: ['oconut', 'coconut'], show: 'coconut', why: 'coconut = coco.' },
      { id: 'b3u4-w024', k: 'blank', q: 'c___ (GABBEA)', a: ['abbage', 'cabbage'], show: 'cabbage', why: 'cabbage = repollo.' },
      { id: 'b3u4-w025', k: 'blank', q: 'l___ (TUTECE)', a: ['ettuce', 'lettuce'], show: 'lettuce', why: 'lettuce = lechuga.' },
      { id: 'b3u4-w026', k: 'blank', q: 'c___ (LEERA)', a: ['ereal', 'cereal'], show: 'cereal', why: 'cereal = cereal.' },
      { id: 'b3u4-w027', k: 'blank', q: 'f___ (ROLU)', a: ['lour', 'flour'], show: 'flour', why: 'flour = harina.' },
      { id: 'b3u4-w028', k: 'blank', q: 'b___ (FEE)', a: ['eef', 'beef'], show: 'beef', why: 'beef = carne de res.' }
    ]},
    { title: '5 · Vocabulary: adivina la palabra', note: 'En la plataforma es un crucigrama. Aquí lee la pista y escribe la palabra. El número dice cuántas letras tiene.', items: [
      { id: 'b3u4-w029', k: 'write', q: 'A yellow fruit with a hard skin and green leaves on top. (9)', a: ['pineapple'], why: 'pineapple = piña.' },
      { id: 'b3u4-w030', k: 'write', q: 'A long green vegetable that you eat in salads. (8)', a: ['cucumber'], why: 'cucumber = pepino.' },
      { id: 'b3u4-w031', k: 'write', q: 'A big fish with pink meat. (6)', a: ['salmon'], why: 'salmon = salmón.' },
      { id: 'b3u4-w032', k: 'write', q: 'A dessert made with apples. (5 + 3)', a: ['apple pie'], why: 'apple pie = pay de manzana.' },
      { id: 'b3u4-w033', k: 'write', q: 'A dark purple vegetable. (8)', a: ['eggplant'], why: 'eggplant = berenjena.' },
      { id: 'b3u4-w034', k: 'write', q: 'Small sea animals that turn pink when you cook them. (6)', a: ['shrimp'], why: 'shrimp = camarón.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4B ---------- */
U.pages.push({
  id: 'b3u4-ewb-4b', lesson: 'eWorkbook', skill: '4B · Skills', title: 'Como en tu eWorkbook: 4B',
  html: `<p class="lead">Busca rápido la información (scanning). Las tres actividades usan este blog.</p>
<div class="reading paras">
  <div class="rtitle">Pizza made of … what?</div>
  <p><span class="en" data-n="1">I always say I know my food. Give me any dish, and I can tell you what's in it. So when my friend Andrea invited me for dinner last Friday, I wasn't worried.</span><span class="en" data-n="2">Andrea is a vegan, so she doesn't eat meat, fish, eggs, milk, or any other animal products. She became a vegan three years ago. I expected a big salad, but she served pizza!</span><span class="en" data-n="3">It was delicious and crunchy, but I couldn't guess what the base was made of. "It's cauliflower," Andrea said. "You just mix it with a little flour and water."</span><span class="en" data-n="4">For dessert, she gave me chocolate cake. Although I'd tried vegan cakes before, I'd never liked them. However, this one was amazing. The secret? Avocado!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: busca la respuesta', note: 'Como en la plataforma: busca rápido en el texto y elige.', items: [
      { id: 'b3u4-w035', k: 'mc', q: 'What did Andrea invite the writer for?', o: ['dinner', 'lunch', 'dessert'], a: 'dinner', why: 'Párrafo 1: "invited me for dinner".' },
      { id: 'b3u4-w036', k: 'mc', q: "What don't vegans eat?", o: ['any animal products', 'only meat', 'only milk'], a: 'any animal products', why: 'Párrafo 2.' },
      { id: 'b3u4-w037', k: 'mc', q: 'What did the writer expect to eat?', o: ['a big salad', 'pizza', 'cake'], a: 'a big salad', why: 'Párrafo 2: "I expected a big salad".' },
      { id: 'b3u4-w038', k: 'mc', q: 'What was the pizza base made of?', o: ['cauliflower', 'bread', 'beans'], a: 'cauliflower', why: 'Párrafo 3.' }
    ]},
    { title: '2 · Reading: True, False o Not enough information', note: 'Como en la plataforma: si el texto no lo dice, elige Not enough information.', items: [
      { id: 'b3u4-w039', k: 'mc', keepOrder: true, q: 'The writer is a vegan.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no lo dice.' },
      { id: 'b3u4-w040', k: 'mc', keepOrder: true, q: 'Andrea has always been a vegan.', o: ['True', 'False', 'Not enough information'], a: 'False', why: '"She became a vegan three years ago".' },
      { id: 'b3u4-w041', k: 'mc', keepOrder: true, q: 'The pizza was crunchy.', o: ['True', 'False', 'Not enough information'], a: 'True', why: '"delicious and crunchy".' },
      { id: 'b3u4-w042', k: 'mc', keepOrder: true, q: 'This was the first vegan cake the writer tried.', o: ['True', 'False', 'Not enough information'], a: 'False', why: '"I\'d tried vegan cakes before".' },
      { id: 'b3u4-w043', k: 'mc', keepOrder: true, q: 'Andrea learned the recipe from her mother.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no lo dice.' }
    ]},
    { title: '3 · Reading: but, although, however', note: 'Como en la plataforma: marca el conector correcto. A veces hay más de uno.', items: [
      { id: 'b3u4-w044', k: 'check', q: "___ I don't usually like vegan food, I loved the pizza.", o: ['Although', 'However', 'But'], a: ['Although'], why: 'Although + oración, oración.' },
      { id: 'b3u4-w045', k: 'check', q: "I liked the cake. ___, I didn't want a second piece.", o: ['But', 'However', 'Although'], a: ['However'], why: 'However va al principio, con coma.' },
      { id: 'b3u4-w046', k: 'check', q: "I tried to guess the ingredients, ___ I couldn't.", o: ['but', 'however', 'although'], a: ['but'], why: 'but une dos oraciones.' },
      { id: 'b3u4-w047', k: 'check', q: "The cake was sweet, ___ it wasn't too sweet.", o: ['but', 'although', 'however'], a: ['but', 'although'], why: 'but y although sirven en medio de la oración.' },
      { id: 'b3u4-w048', k: 'check', q: "I don't usually cook. ___, I want to try this recipe.", o: ['However', 'Although', 'But'], a: ['However', 'But'], why: 'Al inicio de una oración nueva: However, o But (informal).' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4C ---------- */
U.pages.push({
  id: 'b3u4-ewb-4c', lesson: 'eWorkbook', skill: '4C · Language', title: 'Como en tu eWorkbook: 4C',
  html: `<div data-sets></div>`,
  sets: [
    { title: "1 · Grammar: have to, don't have to, can't", note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b3u4-w049', k: 'mc', q: "You ___ eat all the rice if you're full.", o: ["don't have to", 'have to', "can't"], a: "don't have to", why: "No es necesario: don't have to." },
      { id: 'b3u4-w050', k: 'mc', q: "To get a driver's license, you ___ pass a test.", o: ['have to', "can't", "don't have to"], a: 'have to', why: 'Es obligatorio: have to.' },
      { id: 'b3u4-w051', k: 'mc', q: 'You ___ use your phone during the exam.', o: ["can't", 'have to', "don't have to"], a: "can't", why: "Está prohibido: can't." },
      { id: 'b3u4-w052', k: 'mc', q: 'Ana ___ take her medicine twice a day.', o: ['has to', 'have to', "can't"], a: 'has to', why: 'she → has to.' },
      { id: 'b3u4-w053', k: 'mc', q: 'Do we ___ bring our own plates?', o: ['have to', "can't", "don't have to"], a: 'have to', why: 'Do we have to…?' },
      { id: 'b3u4-w054', k: 'mc', q: 'I ___ be late. My boss gets angry!', o: ["can't", "don't have to", 'have to'], a: "can't", why: "No puedo: can't." },
      { id: 'b3u4-w055', k: 'mc', q: 'My office is next door, so I ___ take the bus.', o: ["don't have to", "can't", 'have to'], a: "don't have to", why: "No es necesario: don't have to." },
      { id: 'b3u4-w056', k: 'mc', q: 'If the alarm rings, you ___ leave the building.', o: ['have to', "can't", "don't have to"], a: 'have to', why: 'Es obligatorio: have to.' }
    ]},
    { title: "2 · Grammar: completa", note: "Como en la plataforma: escribe can't o la forma correcta de (not) have to.", items: [
      { id: 'b3u4-w057', k: 'blank', q: "We're going to the market, but you ___ come if you're busy.", a: ["don't have to", 'do not have to'], why: "No es necesario: don't have to." },
      { id: 'b3u4-w058', k: 'blank', q: "It's a dangerous area, so you ___ lock your car.", a: ['have to'], why: 'Es necesario: have to.' },
      { id: 'b3u4-w059', k: 'blank', q: 'Does Lucía ___ wear a uniform at school?', a: ['have to'], why: 'Does + sujeto + have to…?' },
      { id: 'b3u4-w060', k: 'blank', q: "You ___ swim in this river. It's too fast.", a: ["can't", 'cannot'], why: "Está prohibido: can't." },
      { id: 'b3u4-w061', k: 'blank', q: "Don Luis is retired, so he ___ work.", a: ["doesn't have to", 'does not have to'], why: "he → doesn't have to." },
      { id: 'b3u4-w062', k: 'blank', q: 'Pedro ___ leave now. His class starts at six.', a: ['has to'], why: 'he → has to.' },
      { id: 'b3u4-w063', k: 'blank', q: "You can come in. You ___ knock.", a: ["don't have to", 'do not have to'], why: "No es necesario: don't have to." }
    ]},
    { title: '3 · Pronunciation: la palabra fuerte', note: 'En la plataforma grabas tu voz. Aquí escucha, elige la palabra más fuerte y repite.', items: [
      { id: 'b3u4-w064', k: 'mc', keepOrder: true, q: 'You have to wear a helmet.', say: 'You have to wear a helmet.', o: ['You', 'have'], a: 'have', why: 'El verbo modal es fuerte.' },
      { id: 'b3u4-w065', k: 'mc', keepOrder: true, q: 'Do we have to pay?', say: 'Do we have to pay?', o: ['we', 'have'], a: 'have', why: 'have es fuerte.' },
      { id: 'b3u4-w066', k: 'mc', keepOrder: true, q: "She can't park here.", say: "She can't park here.", o: ['She', "can't"], a: "can't", why: "can't es fuerte." },
      { id: 'b3u4-w067', k: 'mc', keepOrder: true, q: "You don't have to wait.", say: "You don't have to wait.", o: ['You', "don't"], a: "don't", why: "don't es fuerte." },
      { id: 'b3u4-w068', k: 'mc', keepOrder: true, q: 'He has to leave at nine.', say: 'He has to leave at nine.', o: ['He', 'has'], a: 'has', why: 'has es fuerte.' }
    ]},
    { title: '4 · Vocabulary: adjetivos para la comida', note: 'Como en la plataforma: completa con los adjetivos del cuadro.', bank: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], items: [
      { id: 'b3u4-w069', k: 'drop', keepOrder: true, q: "Eat more fruit and vegetables. It's a ___ diet.", o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'healthy', why: 'healthy = saludable.' },
      { id: 'b3u4-w070', k: 'drop', keepOrder: true, q: "Grandma's pepián is absolutely ___!", o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'delicious', why: 'absolutely + delicious.' },
      { id: 'b3u4-w071', k: 'drop', keepOrder: true, q: 'These chips are very ___. I need some water.', o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'salty', why: 'salty = salado.' },
      { id: 'b3u4-w072', k: 'drop', keepOrder: true, q: 'Fresh carrots are ___.', o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'crunchy', why: 'crunchy = crujiente.' },
      { id: 'b3u4-w073', k: 'drop', keepOrder: true, q: 'This coffee is too ___. Add some sugar.', o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'bitter', why: 'bitter = amargo.' },
      { id: 'b3u4-w074', k: 'drop', keepOrder: true, q: 'Kids love ___ things like candy.', o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'sweet', why: 'sweet = dulce.' },
      { id: 'b3u4-w075', k: 'drop', keepOrder: true, q: "This soup has milk in it. It's really ___.", o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'creamy', why: 'creamy = cremoso.' },
      { id: 'b3u4-w076', k: 'drop', keepOrder: true, q: 'Lemons are very ___.', o: ['healthy', 'delicious', 'salty', 'crunchy', 'bitter', 'sweet', 'creamy', 'sour'], a: 'sour', why: 'sour = ácido.' }
    ]},
    { title: '5 · Vocabulary: completa el adjetivo', note: 'Como en la plataforma: escribe las letras que faltan.', items: [
      { id: 'b3u4-w077', k: 'blank', q: "There's too much chili in it. It's very s___.", a: ['picy', 'spicy'], show: 'spicy', why: 'spicy = picante.' },
      { id: 'b3u4-w078', k: 'blank', q: 'I forgot the bread in the oven, and now it\'s b___.', a: ['urned', 'burned', 'urnt', 'burnt'], show: 'burned', why: 'burned = quemado.' },
      { id: 'b3u4-w079', k: 'blank', q: "Don't eat that chicken. It's still r___.", a: ['aw', 'raw'], show: 'raw', why: 'raw = crudo.' },
      { id: 'b3u4-w080', k: 'blank', q: 'Fast food is often un___y.', a: ['health', 'unhealthy'], show: 'unhealthy', why: 'unhealthy = poco saludable.' },
      { id: 'b3u4-w081', k: 'blank', q: 'This bean soup is very t___y.', a: ['ast', 'tasty'], show: 'tasty', why: 'tasty = sabroso.' },
      { id: 'b3u4-w082', k: 'blank', q: 'We buy f___ vegetables at the market every day.', a: ['resh', 'fresh'], show: 'fresh', why: 'fresh = fresco.' },
      { id: 'b3u4-w083', k: 'blank', q: 'Cold coffee with salt? That sounds d___ing!', a: ['isgust', 'disgusting'], show: 'disgusting', why: 'disgusting = asqueroso.' },
      { id: 'b3u4-w084', k: 'blank', q: "Do you have any v___ian dishes? I don't eat meat.", a: ['egetar', 'vegetarian'], show: 'vegetarian', why: 'vegetarian = vegetariano.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4D ---------- */
U.pages.push({
  id: 'b3u4-ewb-4d', lesson: 'eWorkbook', skill: '4D · Skills', title: 'Como en tu eWorkbook: 4D',
  html: `<p class="lead">Carla invita a Sofía a cenar. Los ejercicios 1 y 2 usan la misma conversación.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: completa las frases', note: 'Como en la plataforma: escucha y completa.', audio: { label: 'Carla y Sofía', say: ["Do you feel like going to the new Thai restaurant tonight?", "I'm afraid I already have plans. I'm having dinner with my parents. But would you be interested in going another day?", "Sure. Do you want to go on Friday?", "Oh, sorry, I think I'm busy on Friday. What about Saturday?", "That would be great, but I have to leave early. I start work at seven on Sunday.", "No problem. Would you like to come to my place first? We can walk to the restaurant together.", "That's very kind of you. Thanks!"] }, items: [
      { id: 'b3u4-w085', k: 'blank', q: 'Do you ___ going to the new Thai restaurant tonight?', a: ['feel like'], why: 'Do you feel like + -ing?' },
      { id: 'b3u4-w086', k: 'blank', q: "I'm ___ I already have plans.", a: ['afraid'], why: "I'm afraid… para decir que no con amabilidad." },
      { id: 'b3u4-w087', k: 'blank', q: 'Would you be ___ going another day?', a: ['interested in'], why: 'Would you be interested in + -ing?' },
      { id: 'b3u4-w088', k: 'blank', q: 'Do you ___ go on Friday?', a: ['want to'], why: 'Do you want to…?' },
      { id: 'b3u4-w089', k: 'blank', q: "Oh, ___, I think I'm busy on Friday.", a: ['sorry'], why: 'Primero pide perdón.' },
      { id: 'b3u4-w090', k: 'blank', q: 'That would be ___, but I have to leave early.', a: ['great', 'wonderful'], show: 'great', why: 'That would be great.' },
      { id: 'b3u4-w091', k: 'blank', q: '___ to come to my place first?', a: ['Would you like'], why: 'Would you like to…?' },
      { id: 'b3u4-w092', k: 'blank', q: "That's very ___ of you.", a: ['kind', 'nice'], show: 'kind', why: "That's very kind of you." }
    ]},
    { title: '2 · Speaking: ¿invitar, aceptar o rechazar?', note: 'Como en la plataforma: elige para qué se usa cada frase.', items: [
      { id: 'b3u4-w093', k: 'mc', keepOrder: true, q: 'Do you feel like going to the new Thai restaurant?', o: ['Inviting', 'Accepting', 'Refusing'], a: 'Inviting', why: 'Invitación.' },
      { id: 'b3u4-w094', k: 'mc', keepOrder: true, q: "I'm afraid I already have plans.", o: ['Inviting', 'Accepting', 'Refusing'], a: 'Refusing', why: 'Rechazo amable.' },
      { id: 'b3u4-w095', k: 'mc', keepOrder: true, q: 'Would you be interested in going another day?', o: ['Inviting', 'Accepting', 'Refusing'], a: 'Inviting', why: 'Invitación.' },
      { id: 'b3u4-w096', k: 'mc', keepOrder: true, q: "Oh, sorry, I think I'm busy on Friday.", o: ['Inviting', 'Accepting', 'Refusing'], a: 'Refusing', why: 'Rechazo amable.' },
      { id: 'b3u4-w097', k: 'mc', keepOrder: true, q: 'That would be great, but I have to leave early.', o: ['Inviting', 'Accepting', 'Refusing'], a: 'Accepting', why: 'Acepta, con una condición.' },
      { id: 'b3u4-w098', k: 'mc', keepOrder: true, q: "That's very kind of you. Thanks!", o: ['Inviting', 'Accepting', 'Refusing'], a: 'Accepting', why: 'Acepta.' }
    ]},
    { title: '3 · Speaking: ¿cómo rechaza?', note: 'Como en la plataforma: escucha a cada persona y marca lo que hace.', items: [
      { id: 'b3u4-w099', k: 'check', say: "Oh, I'm sorry, I can't. I have to work late.", o: ['Apologizes first', 'Gives a reason'], a: ['Apologizes first', 'Gives a reason'], why: '"I\'m sorry" y "I have to work late".' },
      { id: 'b3u4-w100', k: 'check', say: "No, I can't. I have a test tomorrow.", o: ['Apologizes first', 'Gives a reason'], a: ['Gives a reason'], why: 'No pide perdón, pero da una razón.' },
      { id: 'b3u4-w101', k: 'check', say: "Sorry, I can't.", o: ['Apologizes first', 'Gives a reason'], a: ['Apologizes first'], why: 'Pide perdón, pero no da razón.' },
      { id: 'b3u4-w102', k: 'check', say: "I'm afraid I can't. My grandparents are visiting.", o: ['Apologizes first', 'Gives a reason'], a: ['Apologizes first', 'Gives a reason'], why: '"I\'m afraid" suaviza, y da una razón.' }
    ]},
    { title: '4 · Speaking: la mejor respuesta', note: 'En la plataforma completas y dices la respuesta. Aquí escucha la invitación y elige la mejor respuesta.', items: [
      { id: 'b3u4-w103', k: 'mc', say: 'Would you be interested in going to the movies on Saturday?', o: ["I'm sorry, I can't. My cousin is getting married.", 'No.', "Yes, I'm busy."], a: "I'm sorry, I can't. My cousin is getting married.", why: 'Pide perdón y da una razón.' },
      { id: 'b3u4-w104', k: 'mc', say: 'Oh, I understand. Do you feel like going another night?', o: ['That would be great! How about Sunday?', 'No, thanks.', 'Do you feel like it?'], a: 'That would be great! How about Sunday?', why: 'Acepta y propone un día.' },
      { id: 'b3u4-w105', k: 'mc', say: 'Great. Would you like to come to my place for dinner first?', o: ["That's very kind of you. I'll bring dessert!", "I'm afraid not.", 'Would you like to?'], a: "That's very kind of you. I'll bring dessert!", why: 'Acepta con amabilidad.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 4 ---------- */
U.pages.push({
  id: 'b3u4-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 4', title: 'Como en tu eWorkbook: Review 4',
  html: `<p class="lead">Ana habla de su forma de comer. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: el mejor resumen', note: 'Como en la plataforma: escucha y elige.', audio: { label: 'Podcast: My diet', say: ["My name's Ana, and I have to be honest: my diet has never been very healthy.", "When I was a kid, my mom used to cook a lot of vegetables, but I didn't like green vegetables at all. My brother loved them!", "Now I live alone, and I eat a lot of fast food. I don't eat enough fruit, and I eat too much salt. I know it's bad.", "I love eating chips when I watch movies. And fish? I can't stand it.", "I'm trying to change, though. Last week, I made a salad with raw carrots and cucumber, and it was delicious!"] }, items: [
      { id: 'b3u4-w106', k: 'mc', q: 'Which is the best summary?', o: ["Ana's diet has never been very healthy.", "Ana's diet is healthy now, but it wasn't before.", 'Ana and her brother both have unhealthy diets.'], a: "Ana's diet has never been very healthy.", why: '"my diet has never been very healthy".' }
    ]},
    { title: '2 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b3u4-w107', k: 'mc', keepOrder: true, q: "Ana's mom used to cook a lot of vegetables.", o: ['True', 'False'], a: 'True', why: '"my mom used to cook a lot of vegetables".' },
      { id: 'b3u4-w108', k: 'mc', keepOrder: true, q: 'Ana liked green vegetables as a child.', o: ['True', 'False'], a: 'False', why: '"I didn\'t like green vegetables at all".' },
      { id: 'b3u4-w109', k: 'mc', keepOrder: true, q: "Ana's brother didn't like vegetables.", o: ['True', 'False'], a: 'False', why: '"My brother loved them!"' },
      { id: 'b3u4-w110', k: 'mc', keepOrder: true, q: 'Ana lives alone now.', o: ['True', 'False'], a: 'True', why: '"Now I live alone".' },
      { id: 'b3u4-w111', k: 'mc', keepOrder: true, q: 'Ana eats enough fruit.', o: ['True', 'False'], a: 'False', why: '"I don\'t eat enough fruit".' },
      { id: 'b3u4-w112', k: 'mc', keepOrder: true, q: 'Ana eats chips when she watches movies.', o: ['True', 'False'], a: 'True', why: '"I love eating chips when I watch movies".' },
      { id: 'b3u4-w113', k: 'mc', keepOrder: true, q: 'Ana loves fish.', o: ['True', 'False'], a: 'False', why: '"I can\'t stand it".' },
      { id: 'b3u4-w114', k: 'mc', keepOrder: true, q: 'Ana made a salad with raw vegetables.', o: ['True', 'False'], a: 'True', why: '"raw carrots and cucumber".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 4 (lectura) ---------- */
U.pages.push({
  id: 'b3u4-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 4', title: 'Como en tu eWorkbook: Review 4 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Perfect rice in five steps</div>
  <p><span class="en" data-n="1">First, read the whole recipe before you start. You don't want to find out at the end that you need something you don't have!</span><span class="en" data-n="2">Wash the rice in cold water two or three times, so it isn't sticky.</span><span class="en" data-n="3">Heat a little oil in a pan and add the rice. Stir it for two minutes, but don't let it burn.</span><span class="en" data-n="4">Add twice as much water as rice, and a little salt. When the water boils, turn the heat down and cover the pan.</span><span class="en" data-n="5">Now, don't touch it! Wait twenty minutes, and don't answer your phone. If you do, you'll forget the rice, and it will burn.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué recomienda?', note: 'Como en la plataforma: elige la mejor respuesta.', items: [
      { id: 'b3u4-w115', k: 'mc', q: 'What does the blog suggest?', o: ['Read the recipe and follow each step carefully.', 'Cook rice as fast as you can.', 'Always use a lot of oil.'], a: 'Read the recipe and follow each step carefully.', why: 'Son pasos con cuidado.' }
    ]},
    { title: '2 · Reading: elige la opción correcta', note: 'Como en la plataforma: según el blog.', items: [
      { id: 'b3u4-w116', k: 'mc', q: 'Before you start, you should ___', o: ['read the whole recipe.', 'wash the pan.', 'turn on the oven.'], a: 'read the whole recipe.', why: 'Paso 1.' },
      { id: 'b3u4-w117', k: 'mc', q: 'You wash the rice so it ___', o: ["isn't sticky.", 'cooks faster.', 'tastes salty.'], a: "isn't sticky.", why: 'Paso 2.' },
      { id: 'b3u4-w118', k: 'mc', q: 'You add ___', o: ['twice as much water as rice.', 'the same amount of water.', 'no salt.'], a: 'twice as much water as rice.', why: 'Paso 4.' },
      { id: 'b3u4-w119', k: 'mc', q: 'When the water boils, you should ___', o: ['turn the heat down and cover the pan.', 'add more rice.', 'stir it for ten minutes.'], a: 'turn the heat down and cover the pan.', why: 'Paso 4.' },
      { id: 'b3u4-w120', k: 'mc', q: 'If you answer your phone, ___', o: ['the rice might burn.', 'the rice will be sticky.', 'you have to start again.'], a: 'the rice might burn.', why: 'Paso 5.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u4-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.30 · 4A</td><td>1, 3, 4</td><td>comida; el azúcar escondido</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.97 · Vocabulary practice 4A</td><td>1, 2</td><td>comida y bebida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.31 · 4A</td><td>6A, 6B</td><td>too, enough</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.82 · Grammar practice</td><td>1, 2, 3</td><td>too, too many, too much, enough</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.32–33 · 4B</td><td>2, 3, 4, 5A, 5B</td><td>scanning; contraste</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.98 · Vocabulary practice 4C</td><td>1, 2</td><td>adjetivos para la comida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.34–35 · 4C</td><td>3, 5A, 5B, 6</td><td>have to, don't have to, can't</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.83 · Grammar practice</td><td>1, 2</td><td>have to, don't have to, can't</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.36–37 · 4D</td><td>1, 6B</td><td>invitar y responder</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.140 · 4A</td><td>todos</td><td>too, enough; comida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.141 · 4B</td><td>todos</td><td>scanning</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.142 · 4C</td><td>todos</td><td>reglas; adjetivos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.143 · 4D</td><td>los que no son de audio</td><td>invitaciones</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.38–39</td><td>Review and Practice 3–4</td><td>repaso de las unidades 3 y 4</td><td><span class="prio p2">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.144–145</td><td>Review and Practice 4</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al terminar</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.31, ejercicio 9 (pista 4.6); SB p.34, ejercicio 1 (pista 4.7); SB p.36–37, ejercicios 3, 4, 6A, 7 y 8 (Learning Curve, pistas 4.11–4.15).</li>
  <li><b>Communication practice</b> (SB p.107 y p.112: 4A; p.108 y p.113: 4C y 4D) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso unidades 3 y 4 ---------- */
U.pages.push({
  id: 'b3u4-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 3 y 4',
  html: `
<p class="lead">El repaso del libro está en SB p.38–39. Aquí tienes ejercicios propios que mezclan las unidades 3 y 4, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.39)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. ¿Cuál NO es correcta?', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b3u4-rp01', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['Have you eaten already yet?', 'Have you eaten yet?', "I've already eaten."], a: 'Have you eaten already yet?', why: 'No se juntan already y yet.' },
      { id: 'b3u4-rp02', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['We have too many homework.', 'We have too much homework.', "We don't have enough time."], a: 'We have too many homework.', why: 'homework es incontable: too much.' },
      { id: 'b3u4-rp03', k: 'mc', instr: '¿Cuál NO es correcta?', o: ["He don't have to come.", "He doesn't have to come.", "He can't come."], a: "He don't have to come.", why: 'he → doesn\'t have to.' },
      { id: 'b3u4-rp04', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['Although it was raining, but we went out.', 'Although it was raining, we went out.', 'It was raining, but we went out.'], a: 'Although it was raining, but we went out.', why: 'although no va con but.' }
    ]},
    { title: 'B. Completa', items: [
      { id: 'b3u4-rp05', k: 'blank', q: "Is the pizza ready? — No, it hasn't finished cooking ___.", a: ['yet'], why: 'Negativo: yet al final.' },
      { id: 'b3u4-rp06', k: 'blank', q: "I've known Ana ___ we were in elementary school.", a: ['since'], why: 'Punto en el tiempo: since.' },
      { id: 'b3u4-rp07', k: 'blank', q: "This coffee isn't sweet ___. Can I have some sugar?", a: ['enough'], why: 'Adjetivo + enough.' },
      { id: 'b3u4-rp08', k: 'blank', q: "You ___ smoke in the hospital. It's not allowed.", a: ["can't", 'cannot'], why: 'Prohibido: can\'t.' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b3u4-rp09', k: 'mc', q: 'cabbage · cucumber · lettuce · salmon', o: ['salmon', 'cabbage', 'cucumber', 'lettuce'], a: 'salmon', why: 'salmon es pescado; los otros, verduras.' },
      { id: 'b3u4-rp10', k: 'mc', q: 'raw · creamy · spicy · rush hour', o: ['rush hour', 'raw', 'creamy', 'spicy'], a: 'rush hour', why: 'rush hour es del tráfico; los otros describen comida.' },
      { id: 'b3u4-rp11', k: 'mc', q: 'fountain · statue · bench · flour', o: ['flour', 'fountain', 'statue', 'bench'], a: 'flour', why: 'flour es comida; los otros están en la calle.' },
      { id: 'b3u4-rp12', k: 'mc', q: "Would you like to…? · Do you feel like…? · Would you be interested in…? · I'm afraid I already have plans.", o: ["I'm afraid I already have plans.", 'Would you like to…?', 'Do you feel like…?', 'Would you be interested in…?'], a: "I'm afraid I already have plans.", why: 'Es para rechazar; las otras son para invitar.' }
    ]}
  ],
  checklist: [
    '3A · Escribo una pregunta con yet y la respondo.',
    '3A · Nombro cinco cosas que veo en la calle.',
    '3B · Digo cuatro formas de ir al trabajo.',
    '3C · Pregunto con How long y respondo con since.',
    '3C · Escribo tres oraciones sobre mí o mi familia con for.',
    '3D · Digo tres frases para dar mi opinión.',
    '4A · Nombro cinco frutas.',
    '4A · Escribo una oración con enough y otra con too.',
    '4B · Escribo una oración con although.',
    '4C · Nombro cinco adjetivos para la comida.',
    '4C · Escribo tres reglas de mi casa.',
    '4D · Digo dos frases para aceptar una invitación y dos para rechazarla.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u4-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Comida</b></td><td>beef · shrimp · salmon · peach · pineapple · cabbage · lettuce · flour</td></tr>
    <tr><td><b>too / enough</b></td><td>too + adjetivo · too many + contable · too much + incontable · enough + sustantivo · adjetivo + enough</td></tr>
    <tr><td><b>Scanning</b></td><td>palabra clave → busca → detente</td></tr>
    <tr><td><b>Contraste</b></td><td>…, but … · However, … · Although …, …</td></tr>
    <tr><td><b>Sabores</b></td><td>sweet · salty · sour · bitter · spicy · crunchy · creamy · raw · burned</td></tr>
    <tr><td><b>Reglas</b></td><td>have to (obligación) · don't have to (no necesario) · can't (prohibido)</td></tr>
    <tr><td><b>Invitaciones</b></td><td>Would you be interested in…? · Do you feel like…? · I'm afraid I already have plans.</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Antes de seguir, haz el repaso de las unidades 3 y 4 (la sección anterior y SB p.38–39). Según el índice del libro, la Unidad 5, <i>Money and shopping</i>, trae <i>used to</i>, la voz pasiva en presente y pasado, verbos sobre el dinero, las compras, cómo identificar la actitud de quien habla y cómo escribir un correo formal para quejarte.</p>
<button class="cta next-unit" type="button" data-goto="b3u5-inicio">Ir a la Unidad 5</button>`,
  checklist: [
    'Nombro carnes, mariscos, frutas y verduras nuevas.',
    'Uso too, too many y too much correctamente.',
    'Pongo enough antes del sustantivo y después del adjetivo.',
    'Distingo las vocales de too, much y sugar.',
    'Busco un dato rápido con la palabra clave.',
    'Contrasto ideas con but, however y although.',
    'Describo cómo sabe la comida.',
    'Uso have to, don\'t have to y can\'t para hablar de reglas.',
    'Invito, acepto y rechazo con cortesía.'
  ]
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
