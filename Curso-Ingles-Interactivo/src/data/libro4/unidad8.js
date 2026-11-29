/* =========================================================
   Libro 4 · Unidad 8 · Sport and health
   Student's Book p.66–75 · Workbook p.164–169
   ========================================================= */
(function(){
var U = { n: 8, title: 'Sport and health', es: 'Deporte y salud', color: '#FF8A3D', sb: 'p.66–75', wb: 'p.164–169', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u8-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de deportes y de salud, comprobar información con <i>tag questions</i>, decir qué es obligatorio, qué está prohibido y qué conviene hacer, entender cifras al escuchar y escribir un reporte con recomendaciones.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li><i>Tag questions</i></li><li>Modales de obligación y consejo</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Deportes, lugares y equipo</li><li>Frases de salud y ejercicio</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>La entonación de las <i>tag questions</i></li><li>El acento de la oración</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Entender datos y cifras</li><li>Escribir un reporte</li><li>Agregar información</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">8A</span><span class="lt"><b>On the field, in the pool</b><span>En la cancha, en la piscina</span></span><span class="lp">SB p.66</span></div>
    <div class="lesson"><span class="lc">8B</span><span class="lt"><b>So many ways to get in shape</b><span>Tantas formas de ponerse en forma</span></span><span class="lp">SB p.68</span></div>
    <div class="lesson"><span class="lc">8C</span><span class="lt"><b>Is there an app for that?</b><span>¿Hay una app para eso?</span></span><span class="lp">SB p.70</span></div>
    <div class="lesson"><span class="lc">8D</span><span class="lt"><b>Sports in my country</b><span>Los deportes en mi país</span></span><span class="lp">SB p.72</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li>Los deportes y <i>win / beat</i> (Libro 3, 6A).</li>
      <li><b>have to, don't have to, can't</b> (Libro 2, 3A; Libro 3, 4C) y <b>should</b> (Libro 3, 1A).</li>
      <li>Los números, fechas y precios al escuchar (Libro 1, 8B) y los datos y cifras (Libro 3, 3B).</li>
      <li>Los <b>auxiliares</b> do, does, did, have, will (Libro 4, 1A).</li>
    </ul>
  </div>`
});

/* ---------- 8A Deportes, lugares y equipo ---------- */
U.pages.push({
  id: 'b4u8-deportes', lesson: '8A', skill: 'Vocabulario', title: 'Deportes, lugares y equipo',
  html: `
<p class="lead">En 8A escuchas sobre deportes poco comunes (SB p.66). Los deportes son <b>repaso</b> (Libro 3, 6A). Vocabulary practice (SB p.104) agrega el equipo y los lugares:</p>
<h3>El equipo</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">ball</span><span class="es">pelota</span></div>
  <div class="vcard"><span class="en">bat</span><span class="es">bate</span></div>
  <div class="vcard"><span class="en">racket</span><span class="es">raqueta</span></div>
  <div class="vcard"><span class="en">stick</span><span class="es">palo (de hockey)</span></div>
  <div class="vcard"><span class="en">skates</span><span class="es">patines</span></div>
  <div class="vcard"><span class="en">helmet</span><span class="es">casco</span></div>
  <div class="vcard"><span class="en">goggles</span><span class="es">lentes de natación</span></div>
  <div class="vcard"><span class="en">net</span><span class="es">red</span></div>
  <div class="vcard"><span class="en">goal</span><span class="es">portería; también gol</span></div>
</div>
<h3>Los lugares (SB p.104, ejercicio 3)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Lugar</th><th>Deportes</th></tr></thead>
  <tbody>
    <tr><td><span class="en">court</span> (cancha con líneas)</td><td>basketball · volleyball · tennis</td></tr>
    <tr><td><span class="en">field</span> (campo de grama)</td><td>soccer · baseball · football</td></tr>
    <tr><td><span class="en">rink</span> (pista de hielo)</td><td>ice skating · hockey</td></tr>
    <tr><td><span class="en">pool</span> (piscina)</td><td>swimming · diving (clavados)</td></tr>
    <tr><td><span class="en">track</span> (pista de atletismo)</td><td>track and field (atletismo)</td></tr>
    <tr><td><span class="en">circuit</span> (circuito)</td><td>auto racing (carreras de autos)</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">football no es fútbol</div><p>En Estados Unidos <b>football</b> es el fútbol americano (balón ovalado). El fútbol de Guatemala es <b>soccer</b>.</p></div>`
});

/* ---------- 8A Tag questions ---------- */
U.pages.push({
  id: 'b4u8-tags', lesson: '8A', skill: 'Gramática', title: '<i>Tag questions</i>',
  html: `
<p class="lead">Nuevo en este libro. El cuadro Grammar de SB p.67 y Grammar practice p.90. Una <b>tag question</b> es una preguntita al final de una oración, como "¿verdad?" o "¿no?". Se usa para <b>comprobar</b> algo que crees saber o para <b>empezar una conversación</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Oración</th><th>Tag</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>afirmativa (+)</td><td>negativa (–)</td><td><span class="en">You're from Xela, aren't you?</span><br><span class="en">It will be sunny later, won't it?</span></td></tr>
    <tr><td>negativa (–)</td><td>afirmativa (+)</td><td><span class="en">We aren't late, are we?</span><br><span class="en">They didn't come, did they?</span></td></tr>
  </tbody>
</table></div>
<h3>Cómo se forma: auxiliar + pronombre</h3>
<ul>
  <li>Si la oración tiene auxiliar o modal (<i>be, have, will, can, should</i>…), se repite: <span class="en">Tim hasn't lived here long, has he?</span> · <span class="en">Sara can't come, can she?</span></li>
  <li>Con presente o pasado simple se usa <b>do, does, did</b>: <span class="en">The coach speaks English, doesn't he?</span> · <span class="en">You liked the game, didn't you?</span></li>
</ul>
<div class="note err"><div class="nt">Look!: solo pronombres en la tag</div>
  <div class="pair"><span class="wrong"><span>Juan plays soccer, doesn't Juan?</span></span><span class="right">Juan plays soccer, doesn't he?</span></div>
</div>
<div class="note tip"><div class="nt">Para empezar a platicar</div><p><span class="en">It's a hot day, isn't it?</span> · <span class="en">The bus is pretty late, isn't it?</span></p></div>`
});

/* ---------- 8A Entonación ---------- */
U.pages.push({
  id: 'b4u8-pron-entonacion', lesson: '8A', skill: 'Pronunciación', title: 'La entonación de las <i>tag questions</i>',
  html: `
<p class="lead">En SB p.67 (ejercicio 5): la entonación de la <i>tag</i> cambia el significado.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Entonación</th><th>Significa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>baja</b> ⤵</td><td>estás casi seguro; solo compruebas o comentas</td><td><span class="en">It's a beautiful day, isn't it? ⤵</span></td></tr>
    <tr><td><b>sube</b> ⤴</td><td>no estás seguro; es una pregunta real</td><td><span class="en">You can't come tonight, can you? ⤴</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Practica en voz alta</div><p>Di la misma oración de las dos formas: <span class="en">Your sister has a car, doesn't she?</span> ⤵ (lo sabes) y ⤴ (lo preguntas de verdad).</p></div>`
});

/* ---------- 8B Salud y ejercicio ---------- */
U.pages.push({
  id: 'b4u8-salud', lesson: '8B', skill: 'Vocabulario', title: 'Frases de salud y ejercicio',
  html: `
<p class="lead">En 8B, Learning Curve habla de las formas de ponerse en forma (SB p.68). Vocabulary practice (SB p.105) usa <b>get, be</b> y <b>have</b>:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>have</b></td><td><span class="en">have a healthy / unhealthy lifestyle</span> (estilo de vida) · <span class="en">have bad habits</span> (malos hábitos) · <span class="en">have a balanced diet</span> (dieta balanceada)</td></tr>
    <tr><td><b>get</b></td><td><span class="en">get exercise</span> (hacer ejercicio) · <span class="en">get stressed (out)</span> (estresarse) · <span class="en">get in shape</span> (ponerse en forma) · <span class="en">get a good night's sleep</span> (dormir bien)</td></tr>
    <tr><td><b>be</b></td><td><span class="en">be in shape / out of shape</span> (estar en forma / fuera de forma) · <span class="en">be overweight / underweight</span> (tener sobrepeso / estar bajo de peso) · <span class="en">be on a diet</span> (estar a dieta)</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">diet no siempre es "dieta para bajar de peso"</div><p><b>a balanced diet</b> = lo que comes normalmente. <b>be on a diet</b> = comer menos para bajar de peso.</p></div>`
});

/* ---------- 8B Datos y cifras ---------- */
U.pages.push({
  id: 'b4u8-datos', lesson: '8B', skill: 'Escucha', title: 'Entender datos y cifras; la entonación de las frases',
  html: `
<p class="lead">El cuadro Skill de SB p.68. Entender datos es <b>repaso</b> (Libro 1, 8B; Libro 3, 3B); aquí se agregan las estadísticas.</p>
<ul>
  <li>Antes de escuchar, piensa <b>qué tipo de dato</b> buscas: un número, una persona, una hora, un lugar…</li>
  <li>Usa el contexto para saber <b>cuándo</b> vienen números: horas, fechas, distancias, precios, porcentajes.</li>
  <li>Reconoce las palabras que acompañan a los números: <span class="en">percent</span>, <span class="en">point</span> (punto decimal), <span class="en">one in four people</span> (una de cada cuatro), <span class="en">a third / a fifth of</span> (un tercio / un quinto de), <span class="en">the average</span> (el promedio), <span class="en">three times as many</span> (el triple).</li>
</ul>
<h3>Listening builder (SB p.69): la entonación de las frases</h3>
<p>Al hablar rápido, el inglés se divide en <b>frases</b> con sentido; la voz <b>baja</b> al final de cada frase. Escuchar esas bajadas te ayuda a seguir las ideas.</p>
<ul class="ex-list">
  <li><span class="en">Some people play sports ⤵ while others go for a walk every day. ⤵</span></li>
</ul>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha el dato', note: 'Primero lee la pregunta: ¿qué tipo de número buscas?', items: [
      { id: 'b4u8-m1', k: 'mc', say: 'In our town, one in four adults never gets any exercise.', q: 'How many adults never get any exercise?', o: ['25%', '40%', '75%'], a: '25%', why: 'one in four = 25 %.' },
      { id: 'b4u8-m2', k: 'mc', say: 'The average person walks about four thousand steps a day.', q: 'How many steps does the average person walk?', o: ['about 4,000', 'about 400', 'about 14,000'], a: 'about 4,000', why: 'four thousand.' },
      { id: 'b4u8-m3', k: 'mc', say: 'A third of the students at my school play soccer.', q: 'What part of the students play soccer?', o: ['one third', 'one fourth', 'three'], a: 'one third', why: 'a third = un tercio.' },
      { id: 'b4u8-m4', k: 'mc', say: 'The new gym costs two hundred and fifty quetzales a month.', q: 'How much does the gym cost?', o: ['Q250 a month', 'Q215 a month', 'Q250 a year'], a: 'Q250 a month', why: 'two hundred and fifty… a month.' }
    ]}
  ]
});

/* ---------- 8C Modales de obligación y consejo ---------- */
U.pages.push({
  id: 'b4u8-modales', lesson: '8C', skill: 'Gramática', title: 'Modales de obligación y consejo',
  html: `
<p class="lead"><b>have to, don't have to, can't</b> (Libro 2, 3A; Libro 3, 4C) y <b>should</b> (Libro 3, 1A) son <b>repaso</b>. El cuadro Grammar de SB p.71 y Grammar practice p.91 los juntan y agregan <b>must</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Forma</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>obligación (es necesario)</td><td><b>have to / has to</b> · <b>must</b> (reglas escritas o algo muy fuerte)</td><td><span class="en">I have to be at work at seven.</span><br><span class="en">Visitors must sign in at reception.</span></td></tr>
    <tr><td>no hay obligación (no es necesario)</td><td><b>don't have to</b></td><td><span class="en">I don't have to get up early. It's Sunday.</span></td></tr>
    <tr><td>prohibición (no está permitido)</td><td><b>can't</b> · <b>not allowed to</b></td><td><span class="en">You can't use your phone during the exam.</span></td></tr>
    <tr><td>consejo (es buena / mala idea)</td><td><b>should / shouldn't</b></td><td><span class="en">You should drink more water.</span><br><span class="en">You shouldn't eat so late.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">don't have to ≠ can't</div><p><span class="en">You don't have to pay.</span> = no es necesario pagar (es gratis).<br><span class="en">You can't park here.</span> = está prohibido.</p></div>
<div class="note imp"><div class="nt">must no tiene pasado ni futuro</div><p>Usa <b>had to</b> y <b>will have to</b>: <span class="en">Yesterday I had to work until eight.</span> · <span class="en">You'll have to find a job next year.</span> En preguntas: <span class="en">Do we have to do all the exercises?</span></p></div>
<div class="note tip"><div class="nt">Look!: can't o not allowed to (GP p.91)</div><p>Al hablar, <b>can't</b> o <b>not allowed to</b>. Por escrito, <b>not allowed to</b>: <span class="en">Visitors aren't allowed to take photos.</span></p></div>`
});

/* ---------- 8C Acento de la oración ---------- */
U.pages.push({
  id: 'b4u8-pron-acento', lesson: '8C', skill: 'Pronunciación', title: 'El acento de la oración con los modales',
  html: `
<p class="lead">En SB p.71 (ejercicio 5): en <i>have to</i> se acentúa <b>have</b>, y los negativos (<i>can't, shouldn't, don't</i>) llevan acento. <b>should</b> en afirmativo suele ir débil.</p>
<ul class="ex-list stress">
  <li><span class="en">She <b>has</b> to <b>leave</b> <b>now</b>.</span></li>
  <li><span class="en">You <b>don't</b> have to <b>pay</b>.</span></li>
  <li><span class="en">You <b>can't</b> <b>talk</b> during the <b>test</b>.</span></li>
  <li><span class="en">They should <b>take</b> a <b>cab</b>.</span></li>
</ul>`
});

/* ---------- 8D El reporte ---------- */
U.pages.push({
  id: 'b4u8-reporte', lesson: '8D', skill: 'Escritura', title: 'Escribir un reporte',
  html: `
<p class="lead">En 8D, Maarit escribe un reporte sobre los deportes de su país para una página web (SB p.72). El cuadro Skill de SB p.73:</p>
<ul>
  <li>Organiza el contenido en <b>secciones</b>, cada una con un tema principal.</li>
  <li>Pon un <b>título</b> (heading) a cada sección.</li>
  <li>Incluye <b>datos</b> y haz <b>recomendaciones</b>: <i>I suggest + -ing</i>, <i>I would recommend + -ing</i>, <i>remember to + verbo</i>.</li>
  <li>Los reportes son bastante <b>formales</b>: evita el lenguaje informal.</li>
</ul>
<div class="email">
  <div class="ehead"><b>Report:</b> Sports in Guatemala</div>
  <div class="ebody"><p><b>A country that loves soccer</b><br>Soccer is by far the most popular sport in my country. Most towns have a soccer field, and people play on weekends in parks and streets, as well as in local leagues. I suggest going to a local game to feel the atmosphere.</p><p><b>Mountains and volcanoes</b><br>Guatemala has many volcanoes, and hiking is a popular activity. In addition, there are mountain bike routes in several regions. If you go hiking, remember to take warm clothes, because it gets very cold at the top.</p><p><b>Lakes and beaches</b><br>Swimming and kayaking are popular on the lakes. Moreover, surfers can find good waves on the Pacific coast. I would recommend going early in the morning, when the water is calm.</p><p><b>Sports for everyone</b><br>Sports are an important part of life here. While you are visiting, remember to try some local activities as well.</p></div>
</div>`
});

/* ---------- 8D Agregar información ---------- */
U.pages.push({
  id: 'b4u8-agregar', lesson: '8D', skill: 'Escritura', title: 'Agregar información',
  html: `
<p class="lead">El Text builder de SB p.73: estas frases sirven para <b>agregar</b> información.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Dónde va</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>as well</b></td><td>al final de la oración</td><td><span class="en">There's a pool, and there's a gym, as well.</span></td></tr>
    <tr><td><b>as well as</b> + sustantivo</td><td>en medio de la oración</td><td><span class="en">Adults, as well as children, enjoy swimming.</span></td></tr>
    <tr><td><b>In addition (to this),</b></td><td>al principio, con coma</td><td><span class="en">In addition to soccer, basketball is popular.</span><br><span class="en">The park is free. In addition, it's open every day.</span></td></tr>
    <tr><td><b>Moreover,</b></td><td>al principio, con coma (más formal)</td><td><span class="en">Sports keep you in shape. Moreover, they help you make friends.</span></td></tr>
  </tbody>
</table></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u8-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">8A</span><span class="lt"><b>Empieza a platicar</b><span>Escribe seis oraciones con tag questions para iniciar una conversación.</span></span><span class="lp">SB p.67</span></div>
  <div class="lesson"><span class="lc">8B</span><span class="lt"><b>Dos días</b><span>Describe un día saludable que tuviste hace poco y uno nada saludable.</span></span><span class="lp">SB p.69</span></div>
  <div class="lesson"><span class="lc">8C</span><span class="lt"><b>Pide un consejo</b><span>Escribe un mensaje pidiendo consejo a un experto en salud y la respuesta del experto.</span></span><span class="lp">SB p.71</span></div>
  <div class="lesson"><span class="lc">8D</span><span class="lt"><b>Una sección más</b><span>Piensa en un deporte gratis en tu zona y agrégalo como sección a tu reporte.</span></span><span class="lp">SB p.73</span></div>
</div>
<h3>Verbos nuevos de la Unidad 8</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">beat</span></td><td>beat</td><td>beaten</td><td>vencer a alguien</td></tr>
    <tr><td><span class="en">hit</span></td><td>hit</td><td>hit</td><td>golpear</td></tr>
    <tr><td><span class="en">throw</span></td><td>threw</td><td>thrown</td><td>lanzar</td></tr>
    <tr><td><span class="en">catch</span></td><td>caught</td><td>caught</td><td>atrapar</td></tr>
    <tr><td><span class="en">hurt</span></td><td>hurt</td><td>hurt</td><td>lastimar(se), doler</td></tr>
    <tr><td><span class="en">dive</span></td><td>dove / dived</td><td>dived</td><td>tirarse de clavado</td></tr>
    <tr><td><span class="en">skate</span></td><td>skated</td><td>skated</td><td>patinar</td></tr>
    <tr><td><span class="en">recommend</span></td><td>recommended</td><td>recommended</td><td>recomendar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u8-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: tag questions, modales y agregar información',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Tag questions', items: [
      { id: 'b4u8-g01', k: 'mc', q: "You're tired, ___?", o: ["aren't you", "don't you", 'are you'], a: "aren't you", why: '+ → – con el mismo auxiliar.' },
      { id: 'b4u8-g02', k: 'mc', q: "Marta didn't call, ___?", o: ['did she', "didn't she", 'does she'], a: 'did she', why: '– → +.' },
      { id: 'b4u8-g03', k: 'mc', q: 'Your team won, ___?', o: ["didn't it", "wasn't it", "hasn't it"], a: "didn't it", why: 'Pasado simple: did.' },
      { id: 'b4u8-g04', k: 'blank', q: "You've been to Tikal, ___ you?", a: ["haven't"], why: 'have → haven\'t.' },
      { id: 'b4u8-g05', k: 'blank', q: "Pedro can't swim, ___ he?", a: ['can'], why: "can't → can." }
    ]},
    { title: 'B. Obligación y consejo', items: [
      { id: 'b4u8-g06', k: 'mc', q: "It's free. You ___ pay.", o: ["don't have to", "can't", "shouldn't"], a: "don't have to", why: 'No es necesario.' },
      { id: 'b4u8-g07', k: 'mc', q: "You ___ smoke in the hospital. It's not allowed.", o: ["can't", "don't have to", 'should'], a: "can't", why: 'Prohibido.' },
      { id: 'b4u8-g08', k: 'mc', q: "You look sick. You ___ see a doctor.", o: ['should', "can't", "don't have to"], a: 'should', why: 'Consejo.' },
      { id: 'b4u8-g09', k: 'mc', q: 'Yesterday I ___ work until ten.', o: ['had to', 'must', 'have to'], a: 'had to', why: 'Pasado de have to: had to.' },
      { id: 'b4u8-g10', k: 'write', instr: 'Traduce al inglés:', q: 'Tendrás que estudiar más.', a: ["You'll have to study more", 'You will have to study more'], show: "You'll have to study more.", why: 'Futuro: will have to.' }
    ]},
    { title: 'C. Agregar información', items: [
      { id: 'b4u8-g11', k: 'mc', q: 'Adults, ___ children, love this park.', o: ['as well as', 'as well', 'moreover'], a: 'as well as', why: 'as well as + sustantivo.' },
      { id: 'b4u8-g12', k: 'mc', q: 'The gym is cheap. ___, it\'s open 24 hours.', o: ['Moreover', 'As well', 'As well as'], a: 'Moreover', why: 'Al principio, con coma.' },
      { id: 'b4u8-g13', k: 'mc', q: 'I suggest ___ early in the morning.', o: ['going', 'to go', 'go'], a: 'going', why: 'suggest + -ing.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u8-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: deportes, salud y datos',
  html: `<p class="lead">Vocabulario y frases de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Deportes, lugares y equipo', items: [
      { id: 'b4u8-v01', k: 'mc', q: 'You play tennis on a ___.', o: ['court', 'rink', 'track'], a: 'court', why: 'court = cancha.' },
      { id: 'b4u8-v02', k: 'mc', q: 'You need a ___ to play baseball.', o: ['bat', 'racket', 'stick'], a: 'bat', why: 'bat = bate.' },
      { id: 'b4u8-v03', k: 'mc', q: 'Always wear a ___ when you ride a motorcycle.', o: ['helmet', 'goggles', 'net'], a: 'helmet', why: 'helmet = casco.' },
      { id: 'b4u8-v04', k: 'mc', q: 'The fútbol of Guatemala is ___ in American English.', o: ['soccer', 'football', 'hockey'], a: 'soccer', why: 'football = fútbol americano.' },
      { id: 'b4u8-v05', k: 'blank', q: 'Running, jumping, and throwing are part of track and ___.', a: ['field'], why: 'track and field = atletismo.' }
    ]},
    { title: 'B. Salud y ejercicio', items: [
      { id: 'b4u8-v06', k: 'mc', q: 'I want to ___ in shape before the race.', o: ['get', 'have', 'do'], a: 'get', why: 'get in shape.' },
      { id: 'b4u8-v07', k: 'mc', q: 'Eating candy every night is a bad ___.', o: ['habit', 'diet', 'shape'], a: 'habit', why: 'a bad habit.' },
      { id: 'b4u8-v08', k: 'mc', q: "She's ___ a diet. She only eats salad.", o: ['on', 'in', 'at'], a: 'on', why: 'be on a diet.' },
      { id: 'b4u8-v09', k: 'write', instr: 'Traduce al inglés:', q: 'Necesito dormir bien esta noche.', a: ["I need to get a good night's sleep tonight", "I need to get a good night's sleep"], show: "I need to get a good night's sleep tonight.", why: "get a good night's sleep." }
    ]},
    { title: 'C. Datos y cifras', items: [
      { id: 'b4u8-v10', k: 'mc', q: 'one in four people =', o: ['25%', '40%', '4%'], a: '25%', why: 'Uno de cada cuatro.' },
      { id: 'b4u8-v11', k: 'mc', q: 'a third of the class =', o: ['about 33%', '3%', '30 students'], a: 'about 33%', why: 'Un tercio.' },
      { id: 'b4u8-v12', k: 'mc', q: 'three times as many =', o: ['el triple', 'tres menos', 'tres veces menos'], a: 'el triple', why: 'three times as many.' },
      { id: 'b4u8-v13', k: 'mc', q: '"The average person sleeps seven hours." average =', o: ['promedio', 'máximo', 'mínimo'], a: 'promedio', why: 'the average = el promedio.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8A ---------- */
U.pages.push({
  id: 'b4u8-ewb-8a', lesson: 'eWorkbook', skill: '8A · Language', title: 'Como en tu eWorkbook: 8A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 8), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: elige la tag question', note: 'Como en la plataforma: elige la tag question correcta.', items: [
      { id: 'b4u8-w001', k: 'mc', q: 'Your brother is a lifeguard, ___?', o: ["isn't he", "isn't it", 'is he'], a: "isn't he", why: 'is → isn\'t + he.' },
      { id: 'b4u8-w002', k: 'mc', q: "You don't have a bike, ___?", o: ['do you', "don't you", 'have you'], a: 'do you', why: "don't → do." },
      { id: 'b4u8-w003', k: 'mc', q: 'They were at the stadium, ___?', o: ["weren't they", "didn't they", 'were they'], a: "weren't they", why: 'were → weren\'t.' },
      { id: 'b4u8-w004', k: 'mc', q: 'Carlos just won the race, ___?', o: ["didn't he", "doesn't he", "hasn't he"], a: "didn't he", why: 'Pasado simple: did.' },
      { id: 'b4u8-w005', k: 'mc', q: "We're playing on Sunday, ___?", o: ["aren't we", "won't we", 'are we'], a: "aren't we", why: "are → aren't." },
      { id: 'b4u8-w006', k: 'mc', q: 'The match will start at six, ___?', o: ["won't it", 'will it', "doesn't it"], a: "won't it", why: "will → won't." },
      { id: 'b4u8-w007', k: 'mc', q: "It won't rain during the game, ___?", o: ['will it', "won't it", 'does it'], a: 'will it', why: "won't → will." },
      { id: 'b4u8-w008', k: 'mc', q: 'Sofía plays volleyball, ___?', o: ["doesn't she", "doesn't Sofía", 'does she'], a: "doesn't she", why: 'Solo pronombres en la tag.' },
      { id: 'b4u8-w009', k: 'mc', q: 'We should wear helmets, ___?', o: ["shouldn't we", 'should we', "won't we"], a: "shouldn't we", why: "should → shouldn't." },
      { id: 'b4u8-w010', k: 'mc', q: "You can't skate, ___?", o: ['can you', "can't you", 'do you'], a: 'can you', why: "can't → can." }
    ]},
    { title: '2 · Grammar: mira la tag y completa', note: 'Como en la plataforma: mira la tag question y completa la oración con el verbo entre paréntesis.', items: [
      { id: 'b4u8-w011', k: 'blank', q: "Ana ___ (play) tennis on Saturdays, doesn't she?", a: ['plays'], why: "doesn't → presente afirmativo." },
      { id: 'b4u8-w012', k: 'blank', q: "Your team ___ (win) yesterday, didn't it?", a: ['won'], why: "didn't → pasado afirmativo." },
      { id: 'b4u8-w013', k: 'blank', q: 'You ___ (not see) the game, have you?', a: ["haven't seen", 'have not seen'], show: "haven't seen", why: 'have → presente perfecto negativo.' },
      { id: 'b4u8-w014', k: 'blank', q: 'Luis ___ (not like) running, does he?', a: ["doesn't like", 'does not like'], show: "doesn't like", why: 'does → presente negativo.' },
      { id: 'b4u8-w015', k: 'blank', q: "It ___ (be) a long race, won't it?", a: ['will be', "'ll be"], show: 'will be', why: "won't → will afirmativo." },
      { id: 'b4u8-w016', k: 'blank', q: "You ___ (buy) the tickets, haven't you?", a: ["'ve bought", 'have bought'], show: "'ve bought", why: "haven't → presente perfecto." },
      { id: 'b4u8-w017', k: 'blank', q: 'The coach ___ (not be) happy last night, was he?', a: ["wasn't", 'was not'], show: "wasn't", why: 'was → negativo.' },
      { id: 'b4u8-w018', k: 'blank', q: "We ___ (not be) late, will we?", a: ["won't be", 'will not be'], show: "won't be", why: 'will → negativo.' },
      { id: 'b4u8-w019', k: 'blank', q: "Your dad ___ (can / swim) really well, can't he?", a: ['can swim'], why: "can't → can afirmativo." },
      { id: 'b4u8-w020', k: 'blank', q: "They ___ (not have to) train today, do they?", a: ["don't have to", 'do not have to'], show: "don't have to", why: 'do → negativo.' },
      { id: 'b4u8-w021', k: 'blank', q: "You ___ (help) me with the bags, won't you?", a: ["'ll help", 'will help'], show: "'ll help", why: "won't → will afirmativo." },
      { id: 'b4u8-w022', k: 'blank', q: "She ___ (not tell) anyone, did she?", a: ["didn't tell", 'did not tell'], show: "didn't tell", why: 'did → pasado negativo.' }
    ]},
    { title: '3 · Pronunciation: ¿sube o baja?', note: 'En la plataforma escuchas la entonación. Aquí lee la situación y decide; después di la oración en voz alta con esa entonación.', items: [
      { id: 'b4u8-w023', k: 'mc', keepOrder: true, instr: 'Sabes que juegan tenis; solo lo comentas.', q: "They play tennis, don't they?", o: ['⤵ comment (goes down)', '⤴ real question (goes up)'], a: '⤵ comment (goes down)', why: 'Lo sabes: baja.' },
      { id: 'b4u8-w024', k: 'mc', keepOrder: true, instr: 'De verdad no sabes si Laura fue.', q: "Laura wasn't at the party, was she?", o: ['⤵ comment (goes down)', '⤴ real question (goes up)'], a: '⤴ real question (goes up)', why: 'No lo sabes: sube.' },
      { id: 'b4u8-w025', k: 'mc', keepOrder: true, instr: 'Sabes que Pedro no come carne.', q: "Pedro doesn't eat meat, does he?", o: ['⤵ comment (goes down)', '⤴ real question (goes up)'], a: '⤵ comment (goes down)', why: 'Lo sabes: baja.' },
      { id: 'b4u8-w026', k: 'mc', keepOrder: true, instr: 'No estás seguro de si vienen.', q: "Juan and Ana aren't coming, are they?", o: ['⤵ comment (goes down)', '⤴ real question (goes up)'], a: '⤴ real question (goes up)', why: 'No lo sabes: sube.' },
      { id: 'b4u8-w027', k: 'mc', keepOrder: true, instr: 'Sabes que a tu amigo no le gusta nadar.', q: "You don't like swimming, do you?", o: ['⤵ comment (goes down)', '⤴ real question (goes up)'], a: '⤵ comment (goes down)', why: 'Lo sabes: baja.' },
      { id: 'b4u8-w028', k: 'mc', keepOrder: true, instr: 'Dudas que tu amiga llegue a tiempo.', q: "You'll get there in time, won't you?", o: ['⤵ comment (goes down)', '⤴ real question (goes up)'], a: '⤴ real question (goes up)', why: 'Dudas: sube.' }
    ]},
    { title: '4 · Vocabulary: completa con el cuadro', note: 'Como en la plataforma: completa con las palabras del cuadro.', bank: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], items: [
      { id: 'b4u8-w029', k: 'drop', q: 'The tennis players are on the ___.', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'court', why: 'court = cancha.' },
      { id: 'b4u8-w030', k: 'drop', q: 'He kicked the ball into the ___. One–zero!', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'goal', why: 'goal = portería.' },
      { id: 'b4u8-w031', k: 'drop', q: 'Always wear a ___ when you ride your bike.', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'helmet', why: 'helmet = casco.' },
      { id: 'b4u8-w032', k: 'drop', q: 'The ball hit the ___, so she lost the point.', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'net', why: 'net = red.' },
      { id: 'b4u8-w033', k: 'drop', q: 'The swimmers are waiting next to the ___.', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'pool', why: 'pool = piscina.' },
      { id: 'b4u8-w034', k: 'drop', q: 'We went ice skating at the new ___ in the mall.', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'rink', why: 'rink = pista de hielo.' },
      { id: 'b4u8-w035', k: 'drop', q: 'I need new ___ for ice skating.', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'skates', why: 'skates = patines.' },
      { id: 'b4u8-w036', k: 'drop', q: 'The runners are on the ___ for the 400 meters.', o: ['court', 'goal', 'helmet', 'net', 'pool', 'rink', 'skates', 'track'], a: 'track', why: 'track = pista.' }
    ]},
    { title: '5 · Vocabulary: lee y completa', note: 'Como en la plataforma: lee la definición y completa la palabra.', items: [
      { id: 'b4u8-w037', k: 'blank', q: 'You hit the ball with this in baseball. b___', a: ['at', 'bat'], show: 'bat', why: 'bat = bate.' },
      { id: 'b4u8-w038', k: 'blank', q: 'You wear these on your feet to move on ice. s___', a: ['kates', 'skates'], show: 'skates', why: 'skates = patines.' },
      { id: 'b4u8-w039', k: 'blank', q: 'In this sport, you throw a ball through a high ring. b___', a: ['asketball', 'basketball'], show: 'basketball', why: 'basketball.' },
      { id: 'b4u8-w040', k: 'blank', q: 'You wear these to see better under the water. g___', a: ['oggles', 'goggles'], show: 'goggles', why: 'goggles = lentes de natación.' },
      { id: 'b4u8-w041', k: 'blank', q: 'In this sport, you jump into the water from a high board. d___', a: ['iving', 'diving'], show: 'diving', why: 'diving = clavados.' },
      { id: 'b4u8-w042', k: 'blank', q: 'Racing cars go around and around this. c___', a: ['ircuit', 'circuit'], show: 'circuit', why: 'circuit = circuito.' },
      { id: 'b4u8-w043', k: 'blank', q: 'Hockey players hit the puck with this. s___', a: ['tick', 'stick'], show: 'stick', why: 'stick = palo.' },
      { id: 'b4u8-w044', k: 'blank', q: 'Running, jumping, and throwing events: t___ and field', a: ['rack', 'track'], show: 'track', why: 'track and field = atletismo.' },
      { id: 'b4u8-w045', k: 'blank', q: 'A large area of grass where you play soccer. f___', a: ['ield', 'field'], show: 'field', why: 'field = campo.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8B ---------- */
U.pages.push({
  id: 'b4u8-ewb-8b', lesson: 'eWorkbook', skill: '8B · Skills', title: 'Como en tu eWorkbook: 8B',
  html: `<p class="lead">Marta le hace preguntas a su amigo Pablo sobre una carrera de bicicleta. Antes de escuchar, piensa qué tipo de dato pide cada pregunta.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿qué tipo de dato?', note: 'Como en la plataforma: lee cada pregunta y elige el tipo de información que vas a escuchar.', items: [
      { id: 'b4u8-w046', k: 'mc', keepOrder: true, q: 'How long is the race in kilometers?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'distance', why: 'kilometers → distancia.' },
      { id: 'b4u8-w047', k: 'mc', keepOrder: true, q: 'How many races has Pablo done?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'number', why: 'How many → número.' },
      { id: 'b4u8-w048', k: 'mc', keepOrder: true, q: 'When did he do his first race?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'date', why: 'When → fecha.' },
      { id: 'b4u8-w049', k: 'mc', keepOrder: true, q: 'How long did his first race take?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'length of time', why: 'How long… take → tiempo.' },
      { id: 'b4u8-w050', k: 'mc', keepOrder: true, q: 'How much does it cost to enter?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'price', why: 'How much… cost → precio.' },
      { id: 'b4u8-w051', k: 'mc', keepOrder: true, q: 'When is the next race?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'date', why: 'When → fecha.' },
      { id: 'b4u8-w052', k: 'mc', keepOrder: true, q: 'How many people took part last year?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'number', why: 'How many → número.' },
      { id: 'b4u8-w053', k: 'mc', keepOrder: true, q: 'How long does Pablo train every day?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'length of time', why: 'How long… train → tiempo.' },
      { id: 'b4u8-w054', k: 'mc', keepOrder: true, q: 'How far does he ride on Sundays?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'distance', why: 'How far → distancia.' },
      { id: 'b4u8-w055', k: 'mc', keepOrder: true, q: 'How much did his new bike cost?', o: ['date', 'length of time', 'distance', 'price', 'number'], a: 'price', why: 'cost → precio.' }
    ]},
    { title: '2 · Listening: ¿dónde baja la voz?', note: 'En la plataforma subrayas dónde baja la entonación. Aquí escucha y elige las palabras donde baja la voz (al final de cada frase). Después repite.', items: [
      { id: 'b4u8-w056', k: 'mc', say: 'Drink some water before you start running.', q: 'Drink some water before you start running.', o: ['water · running', 'drink · before', 'some · you'], a: 'water · running', why: 'Dos frases: "Drink some water ⤵ before you start running ⤵".' },
      { id: 'b4u8-w057', k: 'mc', say: 'The first race was in Antigua.', q: 'The first race was in Antigua.', o: ['Antigua', 'first', 'race'], a: 'Antigua', why: 'Una sola frase: baja al final.' },
      { id: 'b4u8-w058', k: 'mc', say: 'Sara gets up at six every day to go swimming.', q: 'Sara gets up at six every day to go swimming.', o: ['day · swimming', 'gets · six', 'up · to'], a: 'day · swimming', why: '"…every day ⤵ to go swimming ⤵".' },
      { id: 'b4u8-w059', k: 'mc', say: 'I stopped running because I hurt my knee.', q: 'I stopped running because I hurt my knee.', o: ['running · knee', 'stopped · because', 'I · my'], a: 'running · knee', why: '"I stopped running ⤵ because I hurt my knee ⤵".' },
      { id: 'b4u8-w060', k: 'mc', say: 'My dad uses an app to count his steps.', q: 'My dad uses an app to count his steps.', o: ['app · steps', 'dad · count', 'uses · his'], a: 'app · steps', why: '"…an app ⤵ to count his steps ⤵".' },
      { id: 'b4u8-w061', k: 'mc', say: 'The game starts at seven tonight.', q: 'The game starts at seven tonight.', o: ['tonight', 'game', 'starts'], a: 'tonight', why: 'Una sola frase: baja al final.' },
      { id: 'b4u8-w062', k: 'mc', say: 'We play better when our fans are with us.', q: 'We play better when our fans are with us.', o: ['better · us', 'play · when', 'fans · are'], a: 'better · us', why: '"We play better ⤵ when our fans are with us ⤵".' },
      { id: 'b4u8-w063', k: 'mc', say: 'Take a jacket in case it gets cold.', q: 'Take a jacket in case it gets cold.', o: ['jacket · cold', 'take · case', 'a · it'], a: 'jacket · cold', why: '"Take a jacket ⤵ in case it gets cold ⤵".' }
    ]},
    { title: '3 · Listening: completa las palabras', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b4u8-w064', k: 'blank', q: "Pedro doesn't eat much. He's u___.", a: ['nderweight', 'underweight'], show: 'underweight', why: 'underweight = bajo de peso.' },
      { id: 'b4u8-w065', k: 'blank', q: 'Smoking is part of an unhealthy l___.', a: ['ifestyle', 'lifestyle'], show: 'lifestyle', why: 'lifestyle = estilo de vida.' },
      { id: 'b4u8-w066', k: 'blank', q: "My mom is on a d___. She only eats salad for dinner.", a: ['iet', 'diet'], show: 'diet', why: 'be on a diet.' },
      { id: 'b4u8-w067', k: 'blank', q: 'Eat a b___ diet: fruit, vegetables, rice, beans, and some meat.', a: ['alanced', 'balanced'], show: 'balanced', why: 'a balanced diet.' },
      { id: 'b4u8-w068', k: 'blank', q: 'Eating candy at night is one of my bad h___.', a: ['abits', 'habits'], show: 'habits', why: 'bad habits.' },
      { id: 'b4u8-w069', k: 'blank', q: "Turn off your phone at night so you get a good night's s___.", a: ['leep', 'sleep'], show: 'sleep', why: "a good night's sleep." },
      { id: 'b4u8-w070', k: 'blank', q: 'Do some e___ every day, like walking or dancing.', a: ['xercise', 'exercise'], show: 'exercise', why: 'get / do exercise.' },
      { id: 'b4u8-w071', k: 'blank', q: "The doctor says I'm o___ and need to lose five kilos.", a: ['verweight', 'overweight'], show: 'overweight', why: 'overweight = con sobrepeso.' },
      { id: 'b4u8-w072', k: 'blank', q: 'Ana got in s___ by riding her bike to work.', a: ['hape', 'shape'], show: 'shape', why: 'get in shape.' },
      { id: 'b4u8-w073', k: 'blank', q: "Don't get s___ out before the exam. You'll be fine!", a: ['tressed', 'stressed'], show: 'stressed', why: 'get stressed out.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8C ---------- */
U.pages.push({
  id: 'b4u8-ewb-8c', lesson: 'eWorkbook', skill: '8C · Language', title: 'Como en tu eWorkbook: 8C',
  html: `<p class="lead">Los modales de obligación y consejo y el acento de la oración, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: elige la opción correcta', note: 'Como en la plataforma: elige el modal correcto.', items: [
      { id: 'b4u8-w074', k: 'mc', q: 'You ___ come with me to the bank. I can go alone.', o: ["don't have to", "can't", "shouldn't"], a: "don't have to", why: 'No es necesario.' },
      { id: 'b4u8-w075', k: 'mc', q: "The bus won't wait, so you ___ be late.", o: ["can't", "don't have to", 'should'], a: "can't", why: 'No puede pasar.' },
      { id: 'b4u8-w076', k: 'mc', q: "I'm so tired. I ___ study until midnight last night.", o: ['had to', 'have to', 'can'], a: 'had to', why: 'Pasado: had to.' },
      { id: 'b4u8-w077', k: 'mc', q: 'You ___ drink coffee at night. It keeps you awake.', o: ["shouldn't", "don't have to", 'have to'], a: "shouldn't", why: 'Consejo: mala idea.' },
      { id: 'b4u8-w078', k: 'mc', q: "I don't know what to do. Maybe I ___ talk to my teacher.", o: ['should', "can't", "don't have to"], a: 'should', why: 'Consejo para ti mismo.' },
      { id: 'b4u8-w079', k: 'mc', q: "If the doctor is sick tomorrow, you'll ___ change your appointment.", o: ['have to', 'can', 'should'], a: 'have to', why: 'Futuro: will have to.' },
      { id: 'b4u8-w080', k: 'mc', q: "I ___ remember to buy milk. We don't have any.", o: ['have to', "can't", "don't have to"], a: 'have to', why: 'Obligación personal.' },
      { id: 'b4u8-w081', k: 'mc', q: '___ finish this exercise today?', o: ['Do we have to', 'Have we to', 'Do we must'], a: 'Do we have to', why: 'Pregunta con have to: Do we have to…?' }
    ]},
    { title: '2 · Grammar: el viaje al volcán', note: 'Como en la plataforma: completa con should o la forma correcta de have to. A veces hay más de una respuesta.', items: [
      { id: 'b4u8-w082', k: 'blank', q: "Toño: Have you called the guide? Eva: Not yet. He's busy, so I'll ___ call him later.", a: ['have to'], why: "I'll have to." },
      { id: 'b4u8-w083', k: 'blank', q: "Toño: It's going to be very cold at the top, so we ___ take warm jackets.", a: ['should', 'have to'], show: 'should', why: 'Consejo u obligación.' },
      { id: 'b4u8-w084', k: 'blank', q: "Eva: Be ready early. I know you hate ___ get up early, but we're leaving at four!", a: ['having to'], why: 'hate + having to.' },
      { id: 'b4u8-w085', k: 'blank', q: 'Toño: Four?! Do we ___ leave so early?', a: ['have to'], why: 'Do we have to…?' },
      { id: 'b4u8-w086', k: 'blank', q: 'Eva: Remember last time? We ___ walk in the dark because we started late.', a: ['had to'], why: 'Pasado: had to.' },
      { id: 'b4u8-w087', k: 'blank', q: "Toño: You're right. I really ___ go to bed early tonight.", a: ['should', 'have to'], show: 'should', why: 'Consejo para ti mismo.' }
    ]},
    { title: '3 · Grammar: completa las conversaciones', note: 'Como en la plataforma: usa la forma correcta de have to, can o should.', items: [
      { id: 'b4u8-w088', k: 'blank', q: "A: Ana doesn't know about the accident. B: Really? You ___ tell her soon. She'll want to know.", a: ['should', 'have to'], show: 'should', why: 'Consejo.' },
      { id: 'b4u8-w089', k: 'blank', q: 'A: Should we bring drinks to the party? B: No, there will be lots, so you ___.', a: ["don't have to", 'do not have to'], show: "don't have to", why: 'No es necesario.' },
      { id: 'b4u8-w090', k: 'blank', q: "A: Oh no! The last bus has left! B: Well, we'll ___ take a taxi.", a: ['have to'], why: "we'll have to." },
      { id: 'b4u8-w091', k: 'blank', q: "A: Does Marta know about the surprise party? B: No! You ___ tell her. It's a secret!", a: ["can't", 'cannot', "shouldn't", 'should not'], show: "can't", why: 'Prohibido.' },
      { id: 'b4u8-w092', k: 'blank', q: 'A: See you at the airport at six. B: OK. And this time, you ___ forget your passport!', a: ["can't", 'cannot', "shouldn't", 'should not'], show: "can't", why: 'No puede pasar.' },
      { id: 'b4u8-w093', k: 'blank', q: 'A: My little brother is always alone at school. B: Maybe we ___ invite him to play with us.', a: ['should'], why: 'Sugerencia.' },
      { id: 'b4u8-w094', k: 'blank', q: "A: I think I'm getting a cold. B: Then you ___ go to the beach tomorrow.", a: ["shouldn't", 'should not'], show: "shouldn't", why: 'Consejo: mala idea.' },
      { id: 'b4u8-w095', k: 'blank', q: 'A: Why did you work on Saturday? B: My boss was sick, so I ___ go.', a: ['had to'], why: 'Pasado.' },
      { id: 'b4u8-w096', k: 'blank', q: "A: The meeting is in Xela, and I want Luis to go. B: Does he ___ go? He's very busy.", a: ['have to'], why: 'Does he have to…?' },
      { id: 'b4u8-w097', k: 'blank', q: 'A: My cousin works nights at a hotel. B: Lucky him! He ___ get up early.', a: ["doesn't have to", 'does not have to'], show: "doesn't have to", why: 'No es necesario.' }
    ]},
    { title: '4 · Pronunciation: ¿lleva acento?', note: 'En la plataforma subrayas los modales con acento. Aquí escucha y decide si la palabra entre paréntesis lleva acento. Después repite.', items: [
      { id: 'b4u8-w098', k: 'mc', keepOrder: true, say: 'You have to call your mom.', q: 'You have to call your mom. (have)', o: ['stressed', 'not stressed'], a: 'stressed', why: 'En have to se acentúa have.' },
      { id: 'b4u8-w099', k: 'mc', keepOrder: true, say: 'He should talk to the coach.', q: 'He should talk to the coach. (should)', o: ['stressed', 'not stressed'], a: 'not stressed', why: 'should afirmativo va débil.' },
      { id: 'b4u8-w100', k: 'mc', keepOrder: true, say: "You shouldn't eat so late.", q: "You shouldn't eat so late. (shouldn't)", o: ['stressed', 'not stressed'], a: 'stressed', why: 'Los negativos llevan acento.' },
      { id: 'b4u8-w101', k: 'mc', keepOrder: true, say: 'We should take a taxi.', q: 'We should take a taxi. (should)', o: ['stressed', 'not stressed'], a: 'not stressed', why: 'should afirmativo va débil.' },
      { id: 'b4u8-w102', k: 'mc', keepOrder: true, say: "She can't tell anyone.", q: "She can't tell anyone. (can't)", o: ['stressed', 'not stressed'], a: 'stressed', why: 'Los negativos llevan acento.' },
      { id: 'b4u8-w103', k: 'mc', keepOrder: true, say: "You don't have to pay.", q: "You don't have to pay. (don't)", o: ['stressed', 'not stressed'], a: 'stressed', why: 'Los negativos llevan acento.' },
      { id: 'b4u8-w104', k: 'mc', keepOrder: true, say: 'I guess I should complain.', q: 'I guess I should complain. (should)', o: ['stressed', 'not stressed'], a: 'not stressed', why: 'should afirmativo va débil.' },
      { id: 'b4u8-w105', k: 'mc', keepOrder: true, say: 'Luis will have to work late.', q: 'Luis will have to work late. (have)', o: ['stressed', 'not stressed'], a: 'stressed', why: 'En have to se acentúa have.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8D ---------- */
U.pages.push({
  id: 'b4u8-ewb-8d', lesson: 'eWorkbook', skill: '8D · Skills', title: 'Como en tu eWorkbook: 8D',
  html: `<p class="lead">Lee el reporte. Cada párrafo tiene dos títulos posibles.</p>
<div class="reading paras">
  <div class="rtitle">How to stay healthy at university</div>
  <p><span class="en" data-n="1">Experts say young adults need seven to nine hours of sleep a night. However, many university students sleep less than six hours, especially during exams.</span><span class="en" data-n="2">Sleep helps our brain remember what we learned during the day. Moreover, people who sleep well get sick less often.</span><span class="en" data-n="3">Students often skip breakfast and eat fast food. I suggest preparing a simple lunch at home, such as rice, beans, and vegetables. In addition, remember to drink plenty of water.</span><span class="en" data-n="4">Many of us spend hours in front of a laptop. In addition to this, we check our phones all the time. I would recommend standing up and walking for five minutes every hour.</span><span class="en" data-n="5">Exercise is more fun with other people. Why not join a university soccer or volleyball team? You will get in shape and make new friends, as well.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: elige el título', note: 'Como en la plataforma: elige el mejor título para cada párrafo.', items: [
      { id: 'b4u8-w106', k: 'mc', keepOrder: true, q: 'Paragraph 1', o: ["Many students don't sleep enough", 'Most students sleep enough'], a: "Many students don't sleep enough", why: '"less than six hours".' },
      { id: 'b4u8-w107', k: 'mc', keepOrder: true, q: 'Paragraph 2', o: ['Sleeping too much is bad', 'Why sleep is important'], a: 'Why sleep is important', why: 'Explica los beneficios.' },
      { id: 'b4u8-w108', k: 'mc', keepOrder: true, q: 'Paragraph 3', o: ['Eat well during the day', 'Eat a big dinner'], a: 'Eat well during the day', why: 'Desayuno, almuerzo y agua.' },
      { id: 'b4u8-w109', k: 'mc', keepOrder: true, q: 'Paragraph 4', o: ['Study less', 'Take breaks from your screen'], a: 'Take breaks from your screen', why: 'Laptop y teléfono.' },
      { id: 'b4u8-w110', k: 'mc', keepOrder: true, q: 'Paragraph 5', o: ['Exercise with friends', 'Join a gym'], a: 'Exercise with friends', why: '"more fun with other people".' }
    ]},
    { title: '2 · Writing: agrega información', note: 'Como en la plataforma: completa con as well, as well as, in addition, in addition to this o moreover. Pon coma donde haga falta.', items: [
      { id: 'b4u8-w111', k: 'blank', q: 'Many students have part-time jobs ___ their classes.', a: ['as well as'], why: 'as well as + sustantivo, en medio.' },
      { id: 'b4u8-w112', k: 'blank', q: "Fast food is expensive. ___ it isn't very healthy.", a: ['Moreover,', 'In addition,', 'In addition to this,'], show: 'Moreover,', why: 'Al principio, con coma.' },
      { id: 'b4u8-w113', k: 'blank', q: 'Students who like running may enjoy cycling ___.', a: ['as well'], why: 'as well al final.' },
      { id: 'b4u8-w114', k: 'blank', q: 'Walking to class is good exercise. ___ it saves money on buses.', a: ['In addition,', 'Moreover,', 'In addition to this,'], show: 'In addition,', why: 'Al principio, con coma.' },
      { id: 'b4u8-w115', k: 'blank', q: "The university has a pool. ___ there's a gym in the main building.", a: ['In addition to this,', 'In addition,', 'Moreover,'], show: 'In addition to this,', why: 'Al principio, con coma.' }
    ]},
    { title: '3 · Writing: tus recomendaciones', note: 'En la plataforma completas con tus propias ideas. Aquí elige la forma correcta; después escribe tus ideas en tu cuaderno.', items: [
      { id: 'b4u8-w116', k: 'mc', q: 'To sleep better, I suggest ___', o: ['turning off your phone an hour before bed.', 'to turn off your phone an hour before bed.', 'turn off your phone an hour before bed.'], a: 'turning off your phone an hour before bed.', why: 'suggest + -ing.' },
      { id: 'b4u8-w117', k: 'mc', q: 'Before an exam, remember ___', o: ["to get a good night's sleep.", "getting a good night's sleep.", "get a good night's sleep."], a: "to get a good night's sleep.", why: 'remember to + verbo.' },
      { id: 'b4u8-w118', k: 'mc', q: "If you don't have time for the gym, I would recommend ___", o: ['walking to class.', 'to walk to class.', 'walk to class.'], a: 'walking to class.', why: 'recommend + -ing.' },
      { id: 'b4u8-w119', k: 'mc', q: 'If you feel stressed, I suggest ___', o: ['talking to a friend.', 'to talk to a friend.', 'talk to a friend.'], a: 'talking to a friend.', why: 'suggest + -ing.' }
    ]},
    { title: '4 · Writing: tu reporte', note: 'En la plataforma escribes un reporte completo. Aquí repasa qué debe tener; después escribe tu reporte en tu cuaderno.', items: [
      { id: 'b4u8-w120', k: 'mc', instr: 'Un reporte debe tener…', o: ['a heading for each section', 'a greeting like "Dear…"', 'lots of informal words'], a: 'a heading for each section', why: 'Secciones con título.' },
      { id: 'b4u8-w121', k: 'mc', instr: '¿Qué oración es adecuada para un reporte?', o: ['It is easy to find a soccer field in most towns.', 'Soccer is super cool!', "You gotta try soccer, it's awesome!"], a: 'It is easy to find a soccer field in most towns.', why: 'Formal y con información.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 8 ---------- */
U.pages.push({
  id: 'b4u8-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 8', title: 'Como en tu eWorkbook: Review 8',
  html: `<p class="lead">Ana y Leo hablan con Diego en su podcast sobre la Semana de la Ciudad Saludable. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿en qué orden?', note: 'Como en la plataforma: escucha y ordena los temas como los oyes. Está en dos partes.', audio: { label: 'Podcast: Healthy City Week', say: ["This week is Healthy City Week. Leo, what are you going to do?", "I'm going to ride my bike to work every day. It's only five kilometers.", 'Great. And our guest, Diego, is here. Diego, what are your plans?', "On Saturday, I'm going to play basketball in the park with my cousins, and then we're having a picnic.", 'Why did you decide to take part?', "To be honest, I'm a little out of shape. My doctor says I need to get more exercise.", 'Have you tried to get in shape before?', "Yes, I tried a diet last year, but it didn't work. This time I'm going to walk more and take the stairs at work.", "That's a good idea. What's your biggest bad habit?", "When I'm stressed, I eat cookies. Lots of cookies!", "For me, exercising outside is the best. When I'm in the park, I feel much more relaxed than in a gym."] }, items: [
      { id: 'b4u8-w122', k: 'order', lines: true, q: 'Parte 1 (temas 1–3)', w: ["Leo's plans for the week", "Diego's plans for Saturday", 'why Diego is taking part'], why: 'Leo → Diego → sus razones.' },
      { id: 'b4u8-w123', k: 'order', lines: true, q: 'Parte 2 (temas 4–6)', w: ['how Diego plans to get in shape', "what Diego eats when he's stressed", 'why Ana likes exercising outside'], why: 'Plan → mal hábito → al aire libre.' }
    ]},
    { title: '2 · Listening: elige la opción correcta', note: 'Como en la plataforma: escucha otra vez y completa.', items: [
      { id: 'b4u8-w124', k: 'mc', q: 'During Healthy City Week, Leo is going to ___', o: ['ride his bike to work.', 'walk to work.', 'play basketball.'], a: 'ride his bike to work.', why: '"ride my bike to work every day".' },
      { id: 'b4u8-w125', k: 'mc', q: 'On Saturday, Diego is going to ___', o: ['play basketball and have a picnic.', 'play soccer.', 'have a picnic only.'], a: 'play basketball and have a picnic.', why: 'Las dos cosas.' },
      { id: 'b4u8-w126', k: 'mc', q: 'Diego says he is ___', o: ['a little out of shape.', 'very overweight.', 'in great shape.'], a: 'a little out of shape.', why: '"a little out of shape".' },
      { id: 'b4u8-w127', k: 'mc', q: 'This time, Diego wants to get in shape by ___', o: ['walking more and taking the stairs.', 'going on a diet.', 'joining a gym.'], a: 'walking more and taking the stairs.', why: 'La dieta no funcionó.' },
      { id: 'b4u8-w128', k: 'mc', q: 'When Diego is stressed, he eats ___', o: ['cookies.', 'chocolate.', 'fast food.'], a: 'cookies.', why: '"Lots of cookies!"' },
      { id: 'b4u8-w129', k: 'mc', q: 'Ana says exercising outdoors makes her feel ___', o: ['more relaxed.', 'more tired.', 'hungrier.'], a: 'more relaxed.', why: '"much more relaxed".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 8 (lectura) ---------- */
U.pages.push({
  id: 'b4u8-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 8', title: 'Como en tu eWorkbook: Review 8 (lectura)',
  html: `<p class="lead">Rosa, nutricionista, escribe en un blog sobre ideas falsas de la comida.</p>
<div class="reading paras">
  <div class="rtitle">Five food myths</div>
  <p><span class="en" data-n="1">As a nutritionist, I hear the same questions every week. So today, let's look at some popular food myths.</span><span class="en" data-n="2">Myth 1: "Eating at night makes you gain weight." Not exactly. What matters is how much you eat in the whole day, not the time on the clock. However, a heavy meal late at night can stop you from getting a good night's sleep.</span><span class="en" data-n="3">Myth 2: "You have to drink eight glasses of water a day." Your body also gets water from fruit, soup, and other drinks. You should drink when you're thirsty, and a little more when you sweat a lot.</span><span class="en" data-n="4">Myth 3: "Healthy food is always expensive." Beans, eggs, bananas, and tortillas are cheap, and they're all part of a balanced diet. In fact, fast food often costs more.</span><span class="en" data-n="5">Myth 4: "You shouldn't eat any fat." Your body needs some fat to work well. Avocados and nuts have good fats, so don't be afraid of them!</span><span class="en" data-n="6">My advice? Don't believe everything you read online. If you have doubts, talk to a doctor or a nutritionist – like me!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen.', items: [
      { id: 'b4u8-w130', k: 'mc', q: 'Which is the best summary?', o: ['Many popular ideas about food are not true.', 'Healthy food is too expensive for most people.', 'You should never eat at night.'], a: 'Many popular ideas about food are not true.', why: 'Son "myths".' }
    ]},
    { title: '2 · Reading: ¿verdadero, falso o no lo dice?', note: 'Como en la plataforma: elige según el blog.', items: [
      { id: 'b4u8-w131', k: 'mc', keepOrder: true, q: 'Rosa often hears the same questions.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"every week".' },
      { id: 'b4u8-w132', k: 'mc', keepOrder: true, q: 'Rosa says eating at night always makes you gain weight.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"Not exactly."' },
      { id: 'b4u8-w133', k: 'mc', keepOrder: true, q: 'A big meal late at night can affect your sleep.', o: ['True', 'False', "Doesn't say"], a: 'True', why: 'Párrafo 2.' },
      { id: 'b4u8-w134', k: 'mc', keepOrder: true, q: 'Rosa drinks eight glasses of water every day.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'No habla de lo que ella bebe.' },
      { id: 'b4u8-w135', k: 'mc', keepOrder: true, q: 'Your body can get water from food.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"from fruit, soup…".' },
      { id: 'b4u8-w136', k: 'mc', keepOrder: true, q: 'Rosa thinks fast food is cheaper than healthy food.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"fast food often costs more".' },
      { id: 'b4u8-w137', k: 'mc', keepOrder: true, q: 'Rosa eats avocados every day.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'No lo dice.' },
      { id: 'b4u8-w138', k: 'mc', keepOrder: true, q: 'Rosa thinks everything on the internet is correct.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"Don\'t believe everything you read online."' }
    ]},
    { title: '3 · Reading: busca en el texto', note: 'Como en la plataforma: escribe la palabra o frase del blog que significa…', items: [
      { id: 'b4u8-w139', k: 'blank', q: 'a person who gives advice about food and health: ___', a: ['nutritionist', 'a nutritionist'], show: 'nutritionist', why: 'Párrafo 1.' },
      { id: 'b4u8-w140', k: 'blank', q: 'become heavier (2 palabras): ___', a: ['gain weight'], why: 'Párrafo 2.' },
      { id: 'b4u8-w141', k: 'blank', q: 'needing to drink: ___', a: ['thirsty'], why: 'Párrafo 3.' },
      { id: 'b4u8-w142', k: 'blank', q: 'produce water through your skin: ___', a: ['sweat'], why: 'Párrafo 3.' },
      { id: 'b4u8-w143', k: 'blank', q: 'with the right amounts of different foods (adjective): ___', a: ['balanced'], why: 'Párrafo 4: a balanced diet.' },
      { id: 'b4u8-w144', k: 'blank', q: 'feelings that something may not be true: ___', a: ['doubts'], why: 'Párrafo 6.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u8-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.104 · Vocabulary practice 8A</td><td>1, 2, 3B</td><td>deportes, lugares y equipo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.66–67 · 8A</td><td>3, 4A, 4B, 6A</td><td>tag questions</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.90 · Grammar practice 8A</td><td>1, 2</td><td>tag questions</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.68 · 8B</td><td>1A, 1B</td><td>salud y ejercicio</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.105 · Vocabulary practice 8B</td><td>1, 2</td><td>frases de salud y ejercicio</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.70–71 · 8C</td><td>2A, 2B, 3A, 3B, 4</td><td>modales de obligación y consejo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.91 · Grammar practice 8C</td><td>1, 2</td><td>modales de obligación y consejo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.72–73 · 8D</td><td>2A, 3A, 3B, 4, 5</td><td>reporte; agregar información</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.73 · 8D</td><td>6A, 6B</td><td>escribir tu reporte</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.164 · 8A</td><td>1, 2, 3, 4</td><td>tag questions; deportes</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.165 · 8B</td><td>3</td><td>salud y ejercicio</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.166 · 8C</td><td>1, 2, 3</td><td>modales</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.167 · 8D</td><td>1, 2, 3, 4</td><td>reporte</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.173 · Writing practice</td><td>todos</td><td>escribir un reporte</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.74–75</td><td>Review and Practice 7 y 8</td><td>repaso de las dos unidades</td><td><span class="prio p2">Al final</span></td></tr>
    <tr><td><b>WB</b> p.168–169</td><td>Review and Practice 8</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.66, ejercicios 1 y 2 (8.1, 8.5); SB p.67, ejercicio 5 (8.8); SB p.68–69, ejercicios 3, 4, 6 y 8 (Learning Curve, 8.10–8.12); SB p.71, ejercicios 5 y 6 (8.14–8.15); WB p.164 ej. 5, p.165 ej. 1–2 y p.166 ej. 4.</li>
  <li><b>Communication practice</b> (SB p.112 y p.118) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso de las unidades 7 y 8 ---------- */
U.pages.push({
  id: 'b4u8-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 7 y 8',
  html: `
<p class="lead">El repaso del libro está en SB p.74–75. Aquí tienes ejercicios propios que mezclan las unidades 7 y 8, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.75)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Elige la opción correcta', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b4u8-rp01', k: 'mc', q: 'This bridge ___ in 1950.', o: ['was built', 'built', 'was build'], a: 'was built', why: 'Pasiva en pasado.' },
      { id: 'b4u8-rp02', k: 'mc', q: "Sorry, I ___ come to class tomorrow. I have a doctor's appointment.", o: ["won't be able to", "can't to", "won't can"], a: "won't be able to", why: 'Futuro: be able to.' },
      { id: 'b4u8-rp03', k: 'mc', q: 'Your sister speaks French, ___?', o: ["doesn't she", "isn't she", 'does she'], a: "doesn't she", why: 'Presente simple: does.' },
      { id: 'b4u8-rp04', k: 'mc', q: 'You look tired. You ___ go to bed earlier.', o: ['should', "can't", "don't have to"], a: 'should', why: 'Consejo.' },
      { id: 'b4u8-rp05', k: 'mc', q: "The museum ___ right now, so it's closed.", o: ['is being painted', 'is painting', 'has painted'], a: 'is being painted', why: 'Pasiva en presente continuo.' },
      { id: 'b4u8-rp06', k: 'mc', q: "You didn't see the game, ___?", o: ['did you', "didn't you", 'saw you'], a: 'did you', why: '– → + con did.' }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', note: 'Como el ejercicio 1 de vocabulario: elige la que no va con las otras.', items: [
      { id: 'b4u8-rp07', k: 'mc', q: 'sequel · script · subtitles · helmet', o: ['helmet', 'sequel', 'script', 'subtitles'], a: 'helmet', why: 'Las otras son del cine.' },
      { id: 'b4u8-rp08', k: 'mc', q: 'court · rink · pool · goggles', o: ['goggles', 'court', 'rink', 'pool'], a: 'goggles', why: 'Las otras son lugares.' },
      { id: 'b4u8-rp09', k: 'mc', q: 'talk show · cartoon · sitcom · racket', o: ['racket', 'talk show', 'cartoon', 'sitcom'], a: 'racket', why: 'Las otras son programas de TV.' },
      { id: 'b4u8-rp10', k: 'mc', q: 'get in shape · get exercise · get stressed · have a balanced diet', o: ['get stressed', 'get in shape', 'get exercise', 'have a balanced diet'], a: 'get stressed', why: 'Es la única que no es saludable.' }
    ]},
    { title: 'C. Completa', note: 'Como el ejercicio 3 de vocabulario del repaso.', items: [
      { id: 'b4u8-rp11', k: 'blank', q: 'The movie is ___ in Guatemala in the 1990s. (ambientada)', a: ['set'], why: 'be set in.' },
      { id: 'b4u8-rp12', k: 'blank', q: "I'm on a ___ because I want to lose weight.", a: ['diet'], why: 'be on a diet.' }
    ]}
  ],
  checklist: [
    '7A · Nombro cuatro películas que vi y digo de qué tipo son.',
    '7A · Describo una película con cuatro oraciones en pasiva.',
    '7B · Escribo dos oraciones; en la segunda uso this o that para referirme a la primera.',
    '7C · Nombro cuatro programas de TV que no me gustan y digo de qué tipo son.',
    '7C · Escribo tres oraciones sobre un amigo con be able to en distintas formas.',
    '7D · Digo tres frases para dar direcciones.',
    '8A · Nombro tres lugares y tres cosas del equipo de deportes.',
    '8A · Escribo tres preguntas sobre mis compañeros con tag questions.',
    '8B · Describo un estilo de vida saludable con cuatro frases.',
    '8C · Le doy a un amigo un consejo con should y otro con shouldn\'t.',
    '8C · Escribo tres oraciones sobre mi clase con have to, don\'t have to y can\'t.',
    '8D · Agrego información a una oración con as well as.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u8-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Deportes</b></td><td>court · field · rink · pool · track · circuit · bat · racket · helmet · soccer ≠ football</td></tr>
    <tr><td><b>Tag questions</b></td><td>+ → – · – → + · auxiliar + pronombre · ⤵ comprobar · ⤴ preguntar</td></tr>
    <tr><td><b>Salud</b></td><td>get exercise · get in shape · have a balanced diet · be on a diet · get stressed</td></tr>
    <tr><td><b>Datos</b></td><td>one in four · a third · the average · three times as many · percent</td></tr>
    <tr><td><b>Modales</b></td><td>have to / must · don't have to · can't · should / shouldn't · had to</td></tr>
    <tr><td><b>Reporte</b></td><td>secciones con título · datos · I suggest / I would recommend + -ing · remember to</td></tr>
    <tr><td><b>Agregar</b></td><td>as well · as well as · in addition (to this) · moreover</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>¡Terminaste el Libro 4 y los cuatro libros del estante! Antes de cerrar, haz el repaso de las unidades 7 y 8 (la sección anterior y SB p.74–75) y consulta la lista de verbos irregulares de la sección siguiente cuando la necesites. Para seguir avanzando, repasa las unidades donde marcaste menos casillas y haz la unidad <i>Writing Practice</i> de tu plataforma.</p>`,
  checklist: [
    'Nombro deportes, sus lugares y su equipo.',
    'Hago tag questions con cualquier auxiliar.',
    'Uso la entonación para comprobar o para preguntar de verdad.',
    'Uso las frases de salud con get, be y have.',
    'Entiendo cifras y estadísticas al escuchar.',
    'Uso have to, must, don\'t have to, can\'t y should.',
    'Distingo don\'t have to de can\'t.',
    'Acentúo have en have to y los modales negativos.',
    'Escribo un reporte con secciones, títulos y recomendaciones.',
    'Agrego información con as well, as well as, in addition y moreover.'
  ]
});

/* ---------- Apéndice: verbos irregulares ---------- */
U.pages.push({
  id: 'b4-irregulares', lesson: 'Apéndice', skill: 'SB p.119', title: 'Lista de verbos irregulares',
  html: `
<p class="lead">Es la lista de SB p.119 del Libro 4: 78 verbos. Tiene los 59 del Libro 3 y agrega 19, como <i>beat, catch, feel, find, fly, hit, hurt, lend, mean</i> y <i>read</i>.</p>
<div class="note imp"><div class="nt">En este libro usaste las tres columnas</div><p><b>Past simple</b> para los tiempos narrativos (Libro 4, 2A) y <b>past participle</b> para el presente perfecto y el continuo (Libro 4, 6A y 6C) y la voz pasiva en todos los tiempos (Libro 4, 7A): <span class="en">The movie was shot in Petén.</span></p></div>
<div class="note tip"><div class="nt">Fíjate</div><p><b>read</b> se escribe igual en las tres columnas, pero el pasado y el participio suenan "red". <b>go</b> tiene dos participios: <i>gone</i> (fue y sigue allá) y <i>been</i> (fue y regresó), como viste en 6A.</p></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>be</td><td><span class="en">was, were</span></td><td><span class="en">been</span></td><td>ser, estar</td></tr>
    <tr><td>beat</td><td><span class="en">beat</span></td><td><span class="en">beaten</span></td><td>vencer; latir</td></tr>
    <tr><td>become</td><td><span class="en">became</span></td><td><span class="en">become</span></td><td>llegar a ser</td></tr>
    <tr><td>begin</td><td><span class="en">began</span></td><td><span class="en">begun</span></td><td>empezar</td></tr>
    <tr><td>bite</td><td><span class="en">bit</span></td><td><span class="en">bitten</span></td><td>morder</td></tr>
    <tr><td>break</td><td><span class="en">broke</span></td><td><span class="en">broken</span></td><td>romper</td></tr>
    <tr><td>bring</td><td><span class="en">brought</span></td><td><span class="en">brought</span></td><td>traer</td></tr>
    <tr><td>build</td><td><span class="en">built</span></td><td><span class="en">built</span></td><td>construir</td></tr>
    <tr><td>buy</td><td><span class="en">bought</span></td><td><span class="en">bought</span></td><td>comprar</td></tr>
    <tr><td>catch</td><td><span class="en">caught</span></td><td><span class="en">caught</span></td><td>atrapar; tomar (un bus)</td></tr>
    <tr><td>choose</td><td><span class="en">chose</span></td><td><span class="en">chosen</span></td><td>elegir</td></tr>
    <tr><td>come</td><td><span class="en">came</span></td><td><span class="en">come</span></td><td>venir</td></tr>
    <tr><td>cost</td><td><span class="en">cost</span></td><td><span class="en">cost</span></td><td>costar</td></tr>
    <tr><td>do</td><td><span class="en">did</span></td><td><span class="en">done</span></td><td>hacer</td></tr>
    <tr><td>draw</td><td><span class="en">drew</span></td><td><span class="en">drawn</span></td><td>dibujar</td></tr>
    <tr><td>dream</td><td><span class="en">dreamt / dreamed</span></td><td><span class="en">dreamt / dreamed</span></td><td>soñar</td></tr>
    <tr><td>drink</td><td><span class="en">drank</span></td><td><span class="en">drunk</span></td><td>beber</td></tr>
    <tr><td>drive</td><td><span class="en">drove</span></td><td><span class="en">driven</span></td><td>manejar</td></tr>
    <tr><td>eat</td><td><span class="en">ate</span></td><td><span class="en">eaten</span></td><td>comer</td></tr>
    <tr><td>fall</td><td><span class="en">fell</span></td><td><span class="en">fallen</span></td><td>caer</td></tr>
    <tr><td>feel</td><td><span class="en">felt</span></td><td><span class="en">felt</span></td><td>sentir(se)</td></tr>
    <tr><td>find</td><td><span class="en">found</span></td><td><span class="en">found</span></td><td>encontrar</td></tr>
    <tr><td>fly</td><td><span class="en">flew</span></td><td><span class="en">flown</span></td><td>volar</td></tr>
    <tr><td>forbid</td><td><span class="en">forbade</span></td><td><span class="en">forbidden</span></td><td>prohibir</td></tr>
    <tr><td>forget</td><td><span class="en">forgot</span></td><td><span class="en">forgotten</span></td><td>olvidar</td></tr>
    <tr><td>forgive</td><td><span class="en">forgave</span></td><td><span class="en">forgiven</span></td><td>perdonar</td></tr>
    <tr><td>get</td><td><span class="en">got</span></td><td><span class="en">gotten</span></td><td>conseguir, llegar</td></tr>
    <tr><td>give</td><td><span class="en">gave</span></td><td><span class="en">given</span></td><td>dar</td></tr>
    <tr><td>go</td><td><span class="en">went</span></td><td><span class="en">gone, been</span></td><td>ir</td></tr>
    <tr><td>grow</td><td><span class="en">grew</span></td><td><span class="en">grown</span></td><td>crecer, cultivar</td></tr>
    <tr><td>have</td><td><span class="en">had</span></td><td><span class="en">had</span></td><td>tener</td></tr>
    <tr><td>hear</td><td><span class="en">heard</span></td><td><span class="en">heard</span></td><td>oír</td></tr>
    <tr><td>hide</td><td><span class="en">hid</span></td><td><span class="en">hidden</span></td><td>esconder</td></tr>
    <tr><td>hit</td><td><span class="en">hit</span></td><td><span class="en">hit</span></td><td>golpear</td></tr>
    <tr><td>hold</td><td><span class="en">held</span></td><td><span class="en">held</span></td><td>sostener</td></tr>
    <tr><td>hurt</td><td><span class="en">hurt</span></td><td><span class="en">hurt</span></td><td>lastimar(se), doler</td></tr>
    <tr><td>keep</td><td><span class="en">kept</span></td><td><span class="en">kept</span></td><td>guardar</td></tr>
    <tr><td>know</td><td><span class="en">knew</span></td><td><span class="en">known</span></td><td>saber, conocer</td></tr>
    <tr><td>learn</td><td><span class="en">learned</span></td><td><span class="en">learned</span></td><td>aprender</td></tr>
    <tr><td>leave</td><td><span class="en">left</span></td><td><span class="en">left</span></td><td>salir, dejar</td></tr>
    <tr><td>lend</td><td><span class="en">lent</span></td><td><span class="en">lent</span></td><td>prestar</td></tr>
    <tr><td>let</td><td><span class="en">let</span></td><td><span class="en">let</span></td><td>dejar, permitir</td></tr>
    <tr><td>lie</td><td><span class="en">lay</span></td><td><span class="en">lain</span></td><td>estar acostado</td></tr>
    <tr><td>lose</td><td><span class="en">lost</span></td><td><span class="en">lost</span></td><td>perder</td></tr>
    <tr><td>make</td><td><span class="en">made</span></td><td><span class="en">made</span></td><td>hacer, preparar</td></tr>
    <tr><td>mean</td><td><span class="en">meant</span></td><td><span class="en">meant</span></td><td>significar; querer decir</td></tr>
    <tr><td>meet</td><td><span class="en">met</span></td><td><span class="en">met</span></td><td>conocer, reunirse</td></tr>
    <tr><td>pay</td><td><span class="en">paid</span></td><td><span class="en">paid</span></td><td>pagar</td></tr>
    <tr><td>put</td><td><span class="en">put</span></td><td><span class="en">put</span></td><td>poner</td></tr>
    <tr><td>read ("riid")</td><td><span class="en">read</span> ("red")</td><td><span class="en">read</span> ("red")</td><td>leer</td></tr>
    <tr><td>ride</td><td><span class="en">rode</span></td><td><span class="en">ridden</span></td><td>andar en (bici, caballo)</td></tr>
    <tr><td>ring</td><td><span class="en">rang</span></td><td><span class="en">rung</span></td><td>sonar, llamar</td></tr>
    <tr><td>rise</td><td><span class="en">rose</span></td><td><span class="en">risen</span></td><td>subir, salir (el sol)</td></tr>
    <tr><td>run</td><td><span class="en">ran</span></td><td><span class="en">run</span></td><td>correr</td></tr>
    <tr><td>say</td><td><span class="en">said</span></td><td><span class="en">said</span></td><td>decir</td></tr>
    <tr><td>see</td><td><span class="en">saw</span></td><td><span class="en">seen</span></td><td>ver</td></tr>
    <tr><td>sell</td><td><span class="en">sold</span></td><td><span class="en">sold</span></td><td>vender</td></tr>
    <tr><td>send</td><td><span class="en">sent</span></td><td><span class="en">sent</span></td><td>enviar</td></tr>
    <tr><td>shut</td><td><span class="en">shut</span></td><td><span class="en">shut</span></td><td>cerrar</td></tr>
    <tr><td>sing</td><td><span class="en">sang</span></td><td><span class="en">sung</span></td><td>cantar</td></tr>
    <tr><td>sit</td><td><span class="en">sat</span></td><td><span class="en">sat</span></td><td>sentarse</td></tr>
    <tr><td>sleep</td><td><span class="en">slept</span></td><td><span class="en">slept</span></td><td>dormir</td></tr>
    <tr><td>speak</td><td><span class="en">spoke</span></td><td><span class="en">spoken</span></td><td>hablar</td></tr>
    <tr><td>spend</td><td><span class="en">spent</span></td><td><span class="en">spent</span></td><td>gastar, pasar (tiempo)</td></tr>
    <tr><td>stand</td><td><span class="en">stood</span></td><td><span class="en">stood</span></td><td>estar de pie</td></tr>
    <tr><td>steal</td><td><span class="en">stole</span></td><td><span class="en">stolen</span></td><td>robar</td></tr>
    <tr><td>stick</td><td><span class="en">stuck</span></td><td><span class="en">stuck</span></td><td>pegar</td></tr>
    <tr><td>swim</td><td><span class="en">swam</span></td><td><span class="en">swum</span></td><td>nadar</td></tr>
    <tr><td>take</td><td><span class="en">took</span></td><td><span class="en">taken</span></td><td>tomar, llevar</td></tr>
    <tr><td>teach</td><td><span class="en">taught</span></td><td><span class="en">taught</span></td><td>enseñar</td></tr>
    <tr><td>tell</td><td><span class="en">told</span></td><td><span class="en">told</span></td><td>contar, decir</td></tr>
    <tr><td>think</td><td><span class="en">thought</span></td><td><span class="en">thought</span></td><td>pensar</td></tr>
    <tr><td>throw</td><td><span class="en">threw</span></td><td><span class="en">thrown</span></td><td>lanzar, tirar</td></tr>
    <tr><td>understand</td><td><span class="en">understood</span></td><td><span class="en">understood</span></td><td>entender</td></tr>
    <tr><td>wake</td><td><span class="en">woke</span></td><td><span class="en">woken</span></td><td>despertar(se)</td></tr>
    <tr><td>wear</td><td><span class="en">wore</span></td><td><span class="en">worn</span></td><td>llevar puesto</td></tr>
    <tr><td>win</td><td><span class="en">won</span></td><td><span class="en">won</span></td><td>ganar</td></tr>
    <tr><td>write</td><td><span class="en">wrote</span></td><td><span class="en">written</span></td><td>escribir</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Cómo estudiarla</div><p>Escoge cinco verbos al día y di una oración con cada columna: <span class="en">I usually catch the bus at seven. Yesterday I caught it at eight. I've never caught a fish.</span></p></div>`
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
