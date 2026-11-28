/* =========================================================
   Libro 2 · Unidad 7 · Keep on traveling
   Student's Book p.58–65 · Workbook p.158–163
   ========================================================= */
(function(){
var U = { n: 7, title: 'Keep on traveling', es: 'Sigue viajando', color: '#8B5CF6', sb: 'p.58–65', wb: 'p.158–163', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u7-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás comparar lugares (incluso decir que dos cosas son iguales), hablar de tus vacaciones, contar lo que estaba pasando cuando ocurrió algo, y escribir una historia de viaje en cuatro párrafos con adverbios.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Comparativos, superlativos y <i>(not) as … as</i></li><li>Pasado continuo y pasado simple</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Adjetivos útiles para lugares</li><li>Actividades de vacaciones (2)</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>El acento de la oración</li><li><i>was / were</i></li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Identificar los puntos clave</li><li>Escribir una narración</li><li>Adverbios de modo</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">7A</span><span class="lt"><b>Tourist or traveler?</b><span>¿Turista o viajero?</span></span><span class="lp">SB p.58</span></div>
    <div class="lesson"><span class="lc">7B</span><span class="lt"><b>Staycation or vacation?</b><span>¿Vacaciones en casa o de viaje?</span></span><span class="lp">SB p.60</span></div>
    <div class="lesson"><span class="lc">7C</span><span class="lt"><b>A traveler's tale</b><span>La historia de un viajero</span></span><span class="lp">SB p.62</span></div>
    <div class="lesson"><span class="lc">7D</span><span class="lt"><b>Travel problems</b><span>Problemas de viaje</span></span><span class="lp">SB p.64</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Comparativos</b> (Libro 2, 2A) y <b>superlativos</b> (Libro 2, 2C).</li>
      <li><b>Actividades de vacaciones</b> (Libro 2, 3C).</li>
      <li><b>Ideas clave</b> al escuchar (Libro 1, 6B) y <b>was / were</b> débiles (Libro 1, 8A).</li>
      <li><b>Presente continuo</b> (Libro 1, 4C): el pasado continuo se forma igual, con <i>was / were</i>.</li>
    </ul>
  </div>`
});

/* ---------- 7A Adjetivos útiles ---------- */
U.pages.push({
  id: 'b2u7-adjetivos', lesson: '7A', skill: 'Vocabulario', title: 'Adjetivos útiles para lugares',
  html: `
<p class="lead">En 7A haces un quiz: ¿eres turista o viajero? (SB p.58). Vocabulary practice (SB p.104) da adjetivos para describir lugares y cosas.</p>
<div class="vgrid">
  <div class="vcard"><span class="en">ancient</span><span class="es">antiguo (muy viejo)</span></div>
  <div class="vcard"><span class="en">modern</span><span class="es">moderno</span></div>
  <div class="vcard"><span class="en">busy</span><span class="es">transitado, con mucho movimiento</span></div>
  <div class="vcard"><span class="en">lively</span><span class="es">animado, con ambiente</span></div>
  <div class="vcard"><span class="en">quiet</span><span class="es">tranquilo, silencioso</span></div>
  <div class="vcard"><span class="en">polluted</span><span class="es">contaminado</span></div>
  <div class="vcard"><span class="en">messy</span><span class="es">desordenado</span></div>
  <div class="vcard"><span class="en">uncomfortable</span><span class="es">incómodo</span></div>
  <div class="vcard"><span class="en">unusual</span><span class="es">poco común, raro</span></div>
  <div class="vcard"><span class="en">famous</span><span class="es">famoso</span></div>
</div>
<div class="note rev"><div class="nt">Repaso · Libro 2, 2A</div><p><i>crowded</i> (lleno de gente) y <i>ugly</i> (feo) ya los conoces de los adjetivos para lugares.</p></div>
<div class="note err"><div class="nt">lively ≠ crowded</div><p><b>lively</b> es positivo: hay música, gente y ambiente. <b>crowded</b> suele ser negativo: hay demasiada gente. <span class="en">The market is lively in the morning, but the buses are crowded.</span></p></div>
<ul class="ex-list">
  <li><span class="en">Tikal has ancient temples in the middle of the jungle.</span><span class="es">Tikal tiene templos antiguos en medio de la selva.</span></li>
  <li><span class="en">My son's bedroom is always messy.</span><span class="es">El cuarto de mi hijo siempre está desordenado.</span></li>
</ul>`
});

/* ---------- 7A Comparar ---------- */
U.pages.push({
  id: 'b2u7-comparar', lesson: '7A', skill: 'Gramática', title: 'Comparativos, superlativos y <i>(not) as … as</i>',
  html: `
<p class="lead">Los comparativos y superlativos son <b>repaso</b> del Libro 2 (2A y 2C). Lo nuevo del cuadro Grammar (SB p.59) y Grammar practice (p.88) es <b>(not) as … as</b> y <b>the least</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Comparativo</td><td><span class="en">Xela is colder than Guatemala City.</span><br><span class="en">The ferry is more comfortable than the bus.</span></td></tr>
    <tr><td>Superlativo</td><td><span class="en">Tajumulco is the highest mountain in Central America.</span><br><span class="en">This is the most modern hotel in town.</span></td></tr>
  </tbody>
</table></div>
<h3>as … as: igual</h3>
<div class="formula"><span class="f k">as</span><span class="op">+</span><span class="f">adjetivo</span><span class="op">+</span><span class="f k">as</span></div>
<ul class="ex-list">
  <li><span class="en">My brother is as tall as my father.</span><span class="es">Mi hermano es tan alto como mi papá.</span></li>
  <li><span class="en">The bus isn't as fast as the plane.</span><span class="es">El bus no es tan rápido como el avión (= el avión es más rápido).</span></li>
</ul>
<div class="note tip"><div class="nt">less y the least (SB p.88)</div>
  <p><b>less … than</b> = menos … que: <span class="en">The market is less expensive than the mall.</span></p>
  <p><b>the least</b> = el menos: <span class="en">It's the least crowded beach in the area.</span></p>
</div>
<div class="note imp"><div class="nt">El cuadro Look! (SB p.88)</div><p>Después de <i>than</i> o <i>as</i>: pronombre objeto, o sujeto + auxiliar. <span class="en">She's older than me.</span> = <span class="en">She's older than I am.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>The bus isn't so fast than the plane.</span></span><span class="right">The bus isn't as fast as the plane.</span></div>
  <div class="pair"><span class="wrong"><span>It's the more famous city in the country.</span></span><span class="right">It's the most famous city in the country.</span></div>
</div>
<h3>Pronunciación: el acento (SB p.59, ejercicio 7)</h3>
<p><i>as</i>, <i>than</i> y <i>the</i> van débiles; los adjetivos van fuertes:</p>
<ul class="ex-list stress">
  <li><span class="en">The <b>train</b> is the <b>cheapest</b> way.</span></li>
  <li><span class="en">It's as <b>quiet</b> as a <b>library</b>.</span></li>
  <li><span class="en">The <b>hotels</b> are <b>much</b> more <b>expensive</b> than I <b>thought</b>.</span></li>
</ul>`
});

/* ---------- 7B Actividades de vacaciones (2) ---------- */
U.pages.push({
  id: 'b2u7-vacaciones', lesson: '7B', skill: 'Vocabulario', title: 'Actividades de vacaciones (2)',
  html: `
<p class="lead">En 7B, Learning Curve pregunta qué es mejor: viajar o tomar unas <i>staycation</i>, vacaciones en tu propia casa (SB p.60). Las actividades amplían las de 3C (Libro 2) y están en Vocabulary practice (SB p.101).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>go</b></td><td><span class="en">go abroad</span> (ir al extranjero) · <span class="en">go camping</span> · <span class="en">go on a guided tour</span> (tour guiado) · <span class="en">go sightseeing</span></td></tr>
    <tr><td><b>stay at</b></td><td><span class="en">a hotel</span> · <span class="en">a resort</span> (complejo turístico)</td></tr>
    <tr><td><b>reserve / book</b></td><td><span class="en">a flight</span> · <span class="en">a hotel</span> · <span class="en">a double room</span> · <span class="en">a seat on a train</span></td></tr>
    <tr><td><b>visit</b></td><td><span class="en">a museum</span> · <span class="en">local attractions</span> (atracciones del lugar)</td></tr>
  </tbody>
</table></div>
<div class="vgrid">
  <div class="vcard"><span class="en">sunbathe</span><span class="es">tomar el sol</span></div>
  <div class="vcard"><span class="en">buy souvenirs</span><span class="es">comprar recuerdos</span></div>
  <div class="vcard"><span class="en">rent a car</span><span class="es">alquilar un carro</span></div>
  <div class="vcard"><span class="en">eat out</span><span class="es">comer fuera</span></div>
  <div class="vcard"><span class="en">have a barbecue</span><span class="es">hacer una carne asada</span></div>
  <div class="vcard"><span class="en">pack your suitcase</span><span class="es">hacer la maleta</span></div>
</div>
<div class="note err"><div class="nt">go abroad, sin "to"</div><div class="pair"><span class="wrong"><span>I want to go to abroad.</span></span><span class="right">I want to go abroad.</span></div></div>`
});

/* ---------- 7B Puntos clave ---------- */
U.pages.push({
  id: 'b2u7-escucha', lesson: '7B', skill: 'Escucha', title: 'Identificar los puntos clave',
  html: `
<p class="lead">Buscar las ideas clave ya lo hiciste en el Libro 1 (6B). El cuadro Skill de 7B (SB p.60) agrega:</p>
<ol>
  <li>La gente <b>enfatiza</b> (dice más fuerte) las ideas más importantes.</li>
  <li>Después de una idea importante, a veces da un <b>ejemplo</b> o más información.</li>
  <li>Busca las <b>palabras clave</b> de las preguntas y escucha con mucha atención cuando el hablante habla de ellas.</li>
</ol>
<div class="note tip"><div class="nt">Listening builder (SB p.61): el acento</div>
  <p>Las palabras importantes van <b>acentuadas</b>. Si oyes solo esas, normalmente entiendes la idea general:</p>
  <ul class="ex-list stress">
    <li><span class="en">I <b>love</b> <b>camping</b>, but my <b>wife</b> <b>hates</b> it.</span></li>
    <li><span class="en">We <b>rented</b> a <b>car</b> and <b>drove</b> to the <b>coast</b>.</span></li>
  </ul>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha los puntos clave', items: [
      { id: 'b2u7-e01', k: 'listen', instr: '¿Qué es lo más importante para ella en unas vacaciones? Escribe la palabra en inglés.', say: "For me, the most important thing on vacation is the food. For example, I always eat out at local restaurants.", a: ['food', 'the food'], show: 'the food', why: 'Lo dice con énfasis y luego da un ejemplo: "the most important thing… is the food".' },
      { id: 'b2u7-e02', k: 'listen', instr: '¿Dónde se quedaron? Escribe las palabras clave.', say: "Last summer we didn't stay at a hotel. We stayed at a campsite near the lake.", a: ['campsite', 'a campsite', 'at a campsite'], show: 'at a campsite', why: '"We stayed at a campsite".' },
      { id: 'b2u7-e03', k: 'listen', instr: '¿Qué alquilaron? Escribe la palabra en inglés.', say: "We rented a car, so we could visit all the small towns.", a: ['car', 'a car'], show: 'a car', why: '"We rented a car".' }
    ]}
  ]
});

/* ---------- 7C Pasado continuo y pasado simple ---------- */
U.pages.push({
  id: 'b2u7-continuo', lesson: '7C', skill: 'Gramática', title: 'Pasado continuo y pasado simple',
  html: `
<p class="lead">En 7C lees sobre un hombre que dio la vuelta al mundo en bicicleta (SB p.62). El <b>pasado continuo</b> es nuevo: dice lo que <b>estaba pasando</b> en un momento del pasado (cuadro Grammar de SB p.63 y Grammar practice p.89).</p>
<div class="formula"><span class="f">sujeto</span><span class="op">+</span><span class="f k">was / were</span><span class="op">+</span><span class="f">verbo -ing</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>I / he / she / it</th><th>you / we / they</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">I was cooking at 8:00.</span></td><td><span class="en">They were playing soccer.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">She wasn't sleeping.</span></td><td><span class="en">We weren't listening.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">Was it raining?</span><br><span class="es">Yes, it was. / No, it wasn't.</span></td><td><span class="en">Were you working?</span><br><span class="es">Yes, we were. / No, we weren't.</span></td></tr>
  </tbody>
</table></div>
<h3>Con el pasado simple</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pasado continuo</th><th>Pasado simple</th></tr></thead>
  <tbody>
    <tr><td>La acción <b>larga</b>, en progreso (el fondo).</td><td>La acción <b>corta</b> y terminada que la interrumpe.</td></tr>
    <tr><td colspan="2"><span class="en">I was walking to work when I saw an accident.</span><br><span class="es">Iba caminando al trabajo cuando vi un accidente.</span></td></tr>
    <tr><td colspan="2"><span class="en">My phone rang while we were having dinner.</span><br><span class="es">Mi teléfono sonó mientras cenábamos.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">when y while</div><p><b>when</b> + pasado simple (la acción corta). <b>while</b> + pasado continuo (la acción larga).</p></div>
<div class="note rev"><div class="nt">Pronunciación (SB p.63, ejercicio 4) · Repaso del Libro 1, 8A</div><p>En oraciones afirmativas y preguntas, <i>was</i> y <i>were</i> son <b>débiles</b> ("wəz", "wər"). El acento va en el verbo -ing: <span class="en">What were you <b>doing</b> at <b>nine</b>?</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I was watch TV when you called.</span></span><span class="right">I was watching TV when you called.</span></div>
  <div class="pair"><span class="wrong"><span>They was waiting for the bus.</span></span><span class="right">They were waiting for the bus.</span></div>
</div>`
});

/* ---------- 7D Narración ---------- */
U.pages.push({
  id: 'b2u7-narracion', lesson: '7D', skill: 'Escritura', title: 'Escribir una narración',
  html: `
<p class="lead">En 7D lees la historia de un viajero que tiene muchos problemas camino a una boda (SB p.64). El cuadro Skill dice cómo hacer una historia fácil de seguir e interesante:</p>
<ul>
  <li>Cuenta la historia en <b>orden cronológico</b>.</li>
  <li>Organízala en <b>cuatro párrafos</b>: el contexto (quién, cuándo, dónde), el problema, la solución y el final (qué pasó y cómo se sintió).</li>
  <li>Usa <b>adjetivos y adverbios</b> para hacerla más interesante.</li>
</ul>
<div class="reading paras">
  <div class="rtitle">The anniversary surprise</div>
  <p><span class="en" data-n="1">Last December, my sister Elena was living in Quetzaltenango, and she was planning a surprise party for our parents' 30th anniversary.</span><span class="en" data-n="2">On the day of the party, she was driving <span class="hl-cn">carefully</span> to Guatemala City when her car <span class="hl-cn">suddenly</span> stopped. She was in the middle of the mountains, and her phone had no signal!</span><span class="en" data-n="3">While she was waiting <span class="hl-cn">nervously</span> by the road, a family in a small truck stopped. They <span class="hl-cn">kindly</span> drove her to the next town, and a mechanic fixed the car <span class="hl-cn">quickly</span>.</span><span class="en" data-n="4">Elena arrived three hours late, but the surprise worked <span class="hl-cn">perfectly</span>. Our parents were so happy that they cried. Now, every time she tells the story, she laughs <span class="hl-cn">loudly</span>.</span></p>
</div>
<div class="note tip"><div class="nt">Los cuatro párrafos</div><p>1 contexto · 2 el problema · 3 la solución · 4 el final</p></div>`
});

/* ---------- 7D Adverbios de modo ---------- */
U.pages.push({
  id: 'b2u7-adverbios', lesson: '7D', skill: 'Escritura', title: 'Adverbios de modo',
  html: `
<p class="lead">El Text builder de 7D (SB p.65): los <b>adverbios de modo</b> dicen <b>cómo</b> alguien hace una acción. En español muchos terminan en <i>-mente</i>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Regla</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>La mayoría: <b>+ ly</b></td><td>careful → <span class="en">carefully</span> · loud → <span class="en">loudly</span> · nervous → <span class="en">nervously</span></td></tr>
    <tr><td>Terminan en <b>-y</b>: <b>-ily</b></td><td>easy → <span class="en">easily</span> · lucky → <span class="en">luckily</span></td></tr>
    <tr><td><b>Irregulares</b></td><td>good → <span class="en">well</span> · fast → <span class="en">fast</span> · hard → <span class="en">hard</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">El cuadro Look!</div><p>El adverbio va <b>al final de la frase</b>, nunca entre el verbo y su objeto.</p>
  <div class="pair"><span class="wrong"><span>She drives carefully her car.</span></span><span class="right">She drives her car carefully.</span></div>
</div>
<div class="note err"><div class="nt">Adjetivo o adverbio</div>
  <p>El <b>adjetivo</b> describe una cosa o persona: <span class="en">He's a good driver.</span></p>
  <p>El <b>adverbio</b> describe una acción: <span class="en">He drives well.</span> (no "drives good")</p>
  <p><b>hardly</b> no es el adverbio de <i>hard</i>: significa "casi no". <span class="en">She works hard.</span> Trabaja mucho.</p>
</div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u7-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">7A</span><span class="lt"><b>Tres lugares</b><span>Elige tres lugares y escribe oraciones con comparativos, superlativos y (not) as … as.</span></span><span class="lp">SB p.59</span></div>
  <div class="lesson"><span class="lc">7B</span><span class="lt"><b>Para los turistas</b><span>Escribe un párrafo que explique a los turistas qué se puede hacer en tu ciudad.</span></span><span class="lp">SB p.61</span></div>
  <div class="lesson"><span class="lc">7C</span><span class="lt"><b>Un evento importante</b><span>Describe un evento importante de tu vida con el pasado simple y el pasado continuo.</span></span><span class="lp">SB p.63</span></div>
  <div class="lesson"><span class="lc">7D</span><span class="lt"><b>Cinco adverbios</b><span>Escribe cinco oraciones sobre unas vacaciones, cada una con un adverbio distinto.</span></span><span class="lp">SB p.65</span></div>
</div>
<h3>Verbos nuevos de la Unidad 7</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">rent</span></td><td>rented</td><td>rented</td><td>alquilar</td></tr>
    <tr><td><span class="en">book</span></td><td>booked</td><td>booked</td><td>reservar</td></tr>
    <tr><td><span class="en">pack</span></td><td>packed</td><td>packed</td><td>empacar</td></tr>
    <tr><td><span class="en">sunbathe</span></td><td>sunbathed</td><td>sunbathed</td><td>tomar el sol</td></tr>
    <tr><td><span class="en">explore</span></td><td>explored</td><td>explored</td><td>explorar</td></tr>
    <tr><td><span class="en">discover</span></td><td>discovered</td><td>discovered</td><td>descubrir</td></tr>
    <tr><td><span class="en">complain</span></td><td>complained</td><td>complained</td><td>quejarse</td></tr>
    <tr><td><span class="en">apologize</span></td><td>apologized</td><td>apologized</td><td>disculparse</td></tr>
    <tr><td><span class="en">freeze</span></td><td>froze</td><td>frozen</td><td>congelar(se)</td></tr>
    <tr><td><span class="en">catch</span></td><td>caught</td><td>caught</td><td>tomar (un bus, un vuelo), atrapar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u7-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: comparar, pasado continuo y adverbios',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Comparar', items: [
      { id: 'b2u7-g01', k: 'blank', q: 'Lake Atitlán is ___ (beautiful) than the beach.', a: ['more beautiful'], why: 'Adjetivo largo: more beautiful.' },
      { id: 'b2u7-g02', k: 'blank', q: 'This is the ___ (hot) day of the year.', a: ['hottest'], why: 'hot → hottest (doble t).' },
      { id: 'b2u7-g03', k: 'blank', q: 'My city is as ___ as yours. Both are very noisy.', a: ['noisy'], why: 'as + adjetivo + as.' },
      { id: 'b2u7-g04', k: 'mc', q: 'The bus isn\'t ___ the train.', o: ['as fast as', 'so fast than', 'as faster as'], a: 'as fast as', why: 'not as + adjetivo + as.' },
      { id: 'b2u7-g05', k: 'mc', q: '"Flores is quieter than Antigua." Significa…', o: ["Antigua isn't as quiet as Flores.", 'Antigua is as quiet as Flores.', "Flores isn't as quiet as Antigua."], a: "Antigua isn't as quiet as Flores.", why: 'Si Flores es más tranquila, Antigua no es tan tranquila como Flores.' },
      { id: 'b2u7-g06', k: 'mc', q: "It's the ___ expensive hotel in town. Only $20 a night!", o: ['least', 'less', 'most'], a: 'least', why: 'El menos caro: the least expensive.' }
    ]},
    { title: 'B. Pasado continuo y pasado simple', items: [
      { id: 'b2u7-g07', k: 'blank', q: 'At 10 p.m. last night, I ___ (sleep).', a: ['was sleeping'], why: 'I + was + -ing.' },
      { id: 'b2u7-g08', k: 'blank', q: 'They ___ (not / listen) to the teacher.', a: ["weren't listening", 'were not listening'], why: 'They + weren\'t + -ing.' },
      { id: 'b2u7-g09', k: 'blank', q: '___ it raining when you left?', a: ['Was'], why: 'it → Was it…?' },
      { id: 'b2u7-g10', k: 'mc', q: 'I ___ dinner when the lights went out.', o: ['was cooking', 'cooked', 'were cooking'], a: 'was cooking', why: 'Acción larga interrumpida: pasado continuo.' },
      { id: 'b2u7-g11', k: 'mc', q: 'While we were walking in the park, we ___ an old friend.', o: ['saw', 'were seeing', 'see'], a: 'saw', why: 'Acción corta: pasado simple.' },
      { id: 'b2u7-g12', k: 'mc', q: 'She hurt her leg ___ she was running.', o: ['while', 'when', 'during'], a: 'while', why: 'while + pasado continuo.' },
      { id: 'b2u7-g13', k: 'write', instr: 'Une las dos oraciones con when:', q: 'I was taking a shower. The phone rang.', a: ['I was taking a shower when the phone rang', 'When the phone rang, I was taking a shower', 'When the phone rang I was taking a shower'], show: 'I was taking a shower when the phone rang.', why: 'Acción larga + when + acción corta.' }
    ]},
    { title: 'C. Adverbios de modo', items: [
      { id: 'b2u7-g14', k: 'blank', q: 'Please speak ___ (quiet). The baby is sleeping.', a: ['quietly'], why: 'quiet → quietly.' },
      { id: 'b2u7-g15', k: 'blank', q: 'She sings very ___ (good).', a: ['well'], why: 'good → well (irregular).' },
      { id: 'b2u7-g16', k: 'blank', q: '___ (lucky), we found a taxi.', a: ['Luckily'], why: 'lucky → luckily (-y → -ily).' },
      { id: 'b2u7-g17', k: 'mc', instr: '¿Cuál es correcta?', o: ['He speaks English well.', 'He speaks well English.', 'He speaks English good.'], a: 'He speaks English well.', why: 'El adverbio va al final de la frase.' },
      { id: 'b2u7-g18', k: 'mc', q: 'My father works very ___. He has two jobs.', o: ['hard', 'hardly', 'hardy'], a: 'hard', why: 'hard → hard. hardly = casi no.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u7-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: adjetivos y vacaciones',
  html: `<p class="lead">Vocabulario de la unidad. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Adjetivos útiles', items: [
      { id: 'b2u7-v01', k: 'mc', q: 'The air in big cities is often ___.', o: ['polluted', 'ancient', 'lively'], a: 'polluted', why: 'polluted = contaminado.' },
      { id: 'b2u7-v02', k: 'mc', q: 'This bed is very ___. I couldn\'t sleep.', o: ['uncomfortable', 'unusual', 'modern'], a: 'uncomfortable', why: 'uncomfortable = incómodo.' },
      { id: 'b2u7-v03', k: 'mc', q: 'I love this market. It\'s always so ___, with music and people everywhere.', o: ['lively', 'quiet', 'messy'], a: 'lively', why: 'lively = animado.' },
      { id: 'b2u7-v04', k: 'blank', q: 'The opposite of modern is ___.', a: ['ancient', 'old'], show: 'ancient', why: 'modern ≠ ancient.' },
      { id: 'b2u7-v05', k: 'write', instr: 'Traduce al inglés:', q: 'desordenado', a: ['messy'], why: 'messy.' }
    ]},
    { title: 'B. Vacaciones', items: [
      { id: 'b2u7-v06', k: 'mc', q: 'I want to go ___ next year. Maybe to Spain.', o: ['abroad', 'to abroad', 'camping abroad to'], a: 'abroad', why: 'go abroad, sin to.' },
      { id: 'b2u7-v07', k: 'mc', q: 'We always ___ souvenirs for our family.', o: ['buy', 'rent', 'pack'], a: 'buy', why: 'buy souvenirs.' },
      { id: 'b2u7-v08', k: 'mc', q: "Let's ___ a car and visit the small towns.", o: ['rent', 'book a', 'eat'], a: 'rent', why: 'rent a car.' },
      { id: 'b2u7-v09', k: 'mc', q: "I don't like cooking on vacation. I prefer to eat ___.", o: ['out', 'in', 'up'], a: 'out', why: 'eat out = comer fuera.' },
      { id: 'b2u7-v10', k: 'blank', q: 'I ___ my suitcase the night before the trip.', a: ['packed', 'pack'], why: 'pack your suitcase.' },
      { id: 'b2u7-v11', k: 'listen', instr: 'Escucha. ¿Qué reservó? Escribe la palabra clave.', say: "I booked a double room at a resort near the beach.", a: ['double room', 'a double room', 'room', 'a room'], show: 'a double room', why: '"I booked a double room".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7A ---------- */
U.pages.push({
  id: 'b2u7-ewb-7a', lesson: 'eWorkbook', skill: '7A · Language', title: 'Como en tu eWorkbook: 7A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 2 eWorkbook</i>, Unit 7), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: comparativos, superlativos y as … as', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b2u7-e001', k: 'mc', q: 'Today is colder ___ yesterday.', o: ['than', 'as', 'most'], a: 'than', why: 'comparativo + than.' },
      { id: 'b2u7-e002', k: 'mc', q: "My brother isn't ___ tall as me.", o: ['as', 'than', 'more'], a: 'as', why: 'not as … as.' },
      { id: 'b2u7-e003', k: 'mc', q: 'This chair is ___ comfortable than that one.', o: ['more', 'most', 'as'], a: 'more', why: 'Largo: more comfortable than.' },
      { id: 'b2u7-e004', k: 'mc', q: 'Pepe is the ___ person in my family.', o: ['funniest', 'more funny', 'funnier'], a: 'funniest', why: 'the + -est.' },
      { id: 'b2u7-e005', k: 'mc', q: 'For me, Monday is ___ day of the week.', o: ['the worst', 'worst', 'the most bad'], a: 'the worst', why: 'bad → the worst.' },
      { id: 'b2u7-e006', k: 'mc', q: 'Is your car ___ mine?', o: ['as old as', 'as old than', 'more old than'], a: 'as old as', why: 'as + adjetivo + as.' },
      { id: 'b2u7-e007', k: 'mc', q: 'My grandma makes ___ best tamales in town!', o: ['the', 'most', 'as'], a: 'the', why: 'the best.' },
      { id: 'b2u7-e008', k: 'mc', q: 'This is the ___ beautiful beach I know.', o: ['most', 'more', 'as'], a: 'most', why: 'the most + adjetivo largo.' }
    ]},
    { title: '2 · Grammar: completa la conversación', note: 'Como en la plataforma: escribe el comparativo o el superlativo del adjetivo.', items: [
      { id: 'b2u7-e009', k: 'blank', q: 'B: I moved because I wanted to be ___ to my office. (close)', a: ['closer'], why: 'close → closer.' },
      { id: 'b2u7-e010', k: 'blank', q: "B: Now I walk to work, so it's a lot ___. (cheap)", a: ['cheaper'], why: 'cheap → cheaper.' },
      { id: 'b2u7-e011', k: 'blank', q: 'A: I live even ___ away than you did. (far)', a: ['farther', 'further'], show: 'farther', why: 'far → farther.' },
      { id: 'b2u7-e012', k: 'blank', q: "A: And I take the ___ bus in the city. It's always full! (crowded)", a: ['most crowded'], why: 'the most crowded.' },
      { id: 'b2u7-e013', k: 'blank', q: 'B: Living downtown is ___ than living outside the city. (interesting)', a: ['more interesting'], why: 'more interesting than.' },
      { id: 'b2u7-e014', k: 'blank', q: 'A: My garden is the ___ thing in my life. (important)', a: ['most important'], why: 'the most important.' },
      { id: 'b2u7-e015', k: 'blank', q: 'B: Maybe you can take an ___ bus? (early)', a: ['earlier'], why: 'early → earlier.' },
      { id: 'b2u7-e016', k: 'blank', q: "A: I hate getting up early. I'm the ___ person in my family! (lazy)", a: ['laziest'], why: 'lazy → the laziest.' }
    ]},
    { title: '3 · Pronunciation: el acento de la oración', note: 'Como en la plataforma: escucha y elige la palabra que suena más fuerte. Repite.', items: [
      { id: 'b2u7-e017', k: 'mc', keepOrder: true, q: 'Ana is the best singer in her class.', say: 'Ana is the best singer in her class.', o: ['best', 'her'], a: 'best', why: 'El adjetivo es fuerte.' },
      { id: 'b2u7-e018', k: 'mc', keepOrder: true, q: "My coffee isn't as strong as yours.", say: "My coffee isn't as strong as yours.", o: ['My', 'strong'], a: 'strong', why: 'El adjetivo es fuerte.' },
      { id: 'b2u7-e019', k: 'mc', keepOrder: true, q: 'Xela is colder than Antigua.', say: 'Xela is colder than Antigua.', o: ['colder', 'than'], a: 'colder', why: 'than suena débil.' },
      { id: 'b2u7-e020', k: 'mc', keepOrder: true, q: 'Is a bus slower than a car?', say: 'Is a bus slower than a car?', o: ['a', 'slower'], a: 'slower', why: 'El adjetivo es fuerte.' },
      { id: 'b2u7-e021', k: 'mc', keepOrder: true, q: 'This is the most expensive watch in the store.', say: 'This is the most expensive watch in the store.', o: ['This', 'expensive'], a: 'expensive', why: 'El adjetivo es fuerte.' },
      { id: 'b2u7-e022', k: 'mc', keepOrder: true, q: 'Her test was a lot easier than mine.', say: 'Her test was a lot easier than mine.', o: ['was', 'easier'], a: 'easier', why: 'was suena débil.' },
      { id: 'b2u7-e023', k: 'mc', keepOrder: true, q: "It's noisier in the city than in the village.", say: "It's noisier in the city than in the village.", o: ['noisier', 'in'], a: 'noisier', why: 'in suena débil.' },
      { id: 'b2u7-e024', k: 'mc', keepOrder: true, q: "I'm a little taller than my dad.", say: "I'm a little taller than my dad.", o: ['a', 'taller'], a: 'taller', why: 'a suena débil.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras para formar adjetivos.', items: [
      { id: 'b2u7-e025', k: 'blank', q: 'The bus seats were so BLEAMFORTUNOC. → ___', a: ['uncomfortable'], why: 'uncomfortable = incómodo.' },
      { id: 'b2u7-e026', k: 'blank', q: 'My room is so YSMES. I need to clean it. → ___', a: ['messy'], why: 'messy = desordenado.' },
      { id: 'b2u7-e027', k: 'blank', q: 'The park is very TUQEI in the morning. → ___', a: ['quiet'], why: 'quiet = tranquilo.' },
      { id: 'b2u7-e028', k: 'blank', q: 'Tikal is a CINAETN Maya city. → ___', a: ['ancient'], why: 'ancient = antiguo (de hace muchos siglos).' },
      { id: 'b2u7-e029', k: 'blank', q: 'Antigua is FAOUSM for its old churches. → ___', a: ['famous'], why: 'famous = famoso.' },
      { id: 'b2u7-e030', k: 'blank', q: 'This store sells NUUSULA things. → ___', a: ['unusual'], why: 'unusual = poco común.' }
    ]},
    { title: '5 · Vocabulary: mi ciudad', note: 'Como en la plataforma: completa los adjetivos; ya tienes la primera letra.', items: [
      { id: 'b2u7-e031', k: 'blank', q: 'My city is very c___ during the week. There are people everywhere.', a: ['rowded', 'crowded'], show: 'crowded', why: 'crowded = lleno de gente.' },
      { id: 'b2u7-e032', k: 'blank', q: 'The air is p___ because of all the cars.', a: ['olluted', 'polluted'], show: 'polluted', why: 'polluted = contaminado.' },
      { id: 'b2u7-e033', k: 'blank', q: 'The streets are b___ all day.', a: ['usy', 'busy'], show: 'busy', why: 'busy = con mucho movimiento.' },
      { id: 'b2u7-e034', k: 'blank', q: "But it's l___ at night, with lots of music and restaurants.", a: ['ively', 'lively'], show: 'lively', why: 'lively = animado.' },
      { id: 'b2u7-e035', k: 'blank', q: 'There are some m___ buildings made of glass downtown.', a: ['odern', 'modern'], show: 'modern', why: 'modern = moderno.' },
      { id: 'b2u7-e036', k: 'blank', q: "Some people think they're u___, but I like them.", a: ['gly', 'ugly'], show: 'ugly', why: 'ugly = feo.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7B ---------- */
U.pages.push({
  id: 'b2u7-ewb-7b', lesson: 'eWorkbook', skill: '7B · Skills', title: 'Como en tu eWorkbook: 7B',
  html: `<p class="lead">Marcos y Elena hablan de sus vacaciones. Los ejercicios 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la idea principal.', audio: { label: 'Marcos y Elena', say: ["Elena, where are you going on vacation this year?", "I'm going to Mexico City. I love big cities: the museums, the markets, the food!", "Me too! But I don't enjoy hiking. It's too tiring.", "I agree. And I don't like sunbathing. It's boring.", "Do you plan everything?", "Yes. A month before I go, I book my flight. The night before, I pack my suitcase.", "Are you traveling with friends?", "No, I'm traveling alone. I like it because I can choose what to do every day. When I eat out alone, I take a good book."] }, items: [
      { id: 'b2u7-e037', k: 'mc', keepOrder: true, q: 'Elena loves big cities.', o: ['True', 'False'], a: 'True', why: '"I love big cities".' },
      { id: 'b2u7-e038', k: 'mc', keepOrder: true, q: 'Marcos and Elena enjoy very different vacations.', o: ['True', 'False'], a: 'False', why: 'Están de acuerdo en casi todo.' },
      { id: 'b2u7-e039', k: 'mc', keepOrder: true, q: "Elena doesn't like traveling alone.", o: ['True', 'False'], a: 'False', why: 'Le gusta viajar sola.' }
    ]},
    { title: '2 · Listening: elige la palabra', note: 'Como en la plataforma: escucha otra vez y elige de la lista.', items: [
      { id: 'b2u7-e040', k: 'drop', q: 'Elena really likes ___.', o: ['cities', 'beaches', 'hotels'], a: 'cities', why: '"I love big cities".' },
      { id: 'b2u7-e041', k: 'drop', q: "Marcos doesn't enjoy ___.", o: ['hiking', 'museums', 'going abroad'], a: 'hiking', why: '"I don\'t enjoy hiking".' },
      { id: 'b2u7-e042', k: 'drop', q: "Elena doesn't like ___.", o: ['sunbathing', 'museums', 'markets'], a: 'sunbathing', why: '"I don\'t like sunbathing".' },
      { id: 'b2u7-e043', k: 'drop', q: 'A month before she goes, Elena ___.', o: ['books her flight', 'packs her suitcase', 'rents a car'], a: 'books her flight', why: '"A month before I go, I book my flight".' },
      { id: 'b2u7-e044', k: 'drop', q: 'The night before she leaves, she ___.', o: ['packs her suitcase', 'books a hotel', 'eats out'], a: 'packs her suitcase', why: '"The night before, I pack my suitcase".' },
      { id: 'b2u7-e045', k: 'drop', q: 'She likes traveling alone because she can ___.', o: ['choose what to do', 'sleep more', 'go on guided tours'], a: 'choose what to do', why: '"I can choose what to do every day".' },
      { id: 'b2u7-e046', k: 'drop', q: 'She takes a book when she ___.', o: ['eats out alone', 'goes sightseeing', 'takes the bus'], a: 'eats out alone', why: '"When I eat out alone, I take a good book".' }
    ]},
    { title: '3 · Listening: palabras fuertes', note: 'Como en la plataforma: marca las palabras clave que suenan fuertes. El número dice cuántas son.', items: [
      { id: 'b2u7-e047', k: 'check', keepOrder: true, say: 'The museums are free on Sundays.', q: 'The museums are free on Sundays. (3)', o: ['The', 'museums', 'are', 'free', 'on', 'Sundays'], a: ['museums', 'free', 'Sundays'], why: 'Las palabras con información suenan fuertes.' },
      { id: 'b2u7-e048', k: 'check', keepOrder: true, say: 'Did you book a hotel?', q: 'Did you book a hotel? (2)', o: ['Did', 'you', 'book', 'a', 'hotel'], a: ['book', 'hotel'], why: 'book y hotel llevan la información.' },
      { id: 'b2u7-e049', k: 'check', keepOrder: true, say: 'We could rent a car at the airport.', q: 'We could rent a car at the airport. (3)', o: ['We', 'could', 'rent', 'a', 'car', 'at', 'the', 'airport'], a: ['rent', 'car', 'airport'], why: 'rent, car y airport llevan la información.' },
      { id: 'b2u7-e050', k: 'check', keepOrder: true, say: 'The food at the market was great.', q: 'The food at the market was great. (3)', o: ['The', 'food', 'at', 'the', 'market', 'was', 'great'], a: ['food', 'market', 'great'], why: 'food, market y great llevan la información.' }
    ]},
    { title: '4 · Vocabulary: actividades de vacaciones', note: 'Como en la plataforma: completa con el verbo del cuadro en la forma correcta.', bank: ['eat out', 'reserve', 'rent', 'buy', 'go', 'stay', 'visit', 'have'], items: [
      { id: 'b2u7-e051', k: 'blank', q: 'We love to ___ at small restaurants on vacation.', a: ['eat out'], why: 'eat out = comer fuera.' },
      { id: 'b2u7-e052', k: 'blank', q: 'Could you ___ a room for two nights, please?', a: ['reserve', 'book'], show: 'reserve', why: 'reserve a room.' },
      { id: 'b2u7-e053', k: 'blank', q: "Let's ___ a car to drive around the lake.", a: ['rent'], why: 'rent a car.' },
      { id: 'b2u7-e054', k: 'blank', q: 'My mom always wants to ___ souvenirs for the family.', a: ['buy'], why: 'buy souvenirs.' },
      { id: 'b2u7-e055', k: 'blank', q: 'My cousins usually ___ camping in the summer.', a: ['go'], why: 'go camping.' },
      { id: 'b2u7-e056', k: 'blank', q: "We're ___ at a resort by the beach.", a: ['staying'], why: 'Presente continuo: staying.' },
      { id: 'b2u7-e057', k: 'blank', q: "Today we're ___ the local attractions.", a: ['visiting'], why: 'Presente continuo: visiting.' },
      { id: 'b2u7-e058', k: 'blank', q: 'Pablo always ___ a great time on vacation.', a: ['has'], why: 'he → has.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7C ---------- */
U.pages.push({
  id: 'b2u7-ewb-7c', lesson: 'eWorkbook', skill: '7C · Language', title: 'Como en tu eWorkbook: 7C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena las oraciones', note: 'Como en la plataforma: toca las fichas en orden. La coma es una ficha más.', items: [
      { id: 'b2u7-e059', k: 'order', w: ['Ana was', 'waiting', 'at the bus stop', 'when', 'I arrived', '.'], why: 'Acción larga (was waiting) + when + acción corta.' },
      { id: 'b2u7-e060', k: 'order', w: ['Pedro', 'was', 'sleeping', 'when', 'I', 'left', '.'], why: 'was sleeping + when + left.' },
      { id: 'b2u7-e061', k: 'order', w: ['When', 'Lara called', ',', 'Sara was', 'taking a shower', '.'], alt: ['Sara was taking a shower when Lara called'], why: 'Si empieza con When, va coma.' },
      { id: 'b2u7-e062', k: 'order', w: ['The thieves', 'got into', 'the house', 'while', 'we were', 'sleeping', '.'], alt: ['while we were sleeping the thieves got into the house'], why: 'while + pasado continuo.' },
      { id: 'b2u7-e063', k: 'order', w: ['Mom was', 'cooking', 'while', 'the kids were', 'watching TV', '.'], alt: ['while the kids were watching TV Mom was cooking'], why: 'Dos acciones largas a la vez: while.' },
      { id: 'b2u7-e064', k: 'order', w: ['While', 'Paola was', 'shopping', ',', 'her friend', 'went to', 'the museum', '.'], alt: ['her friend went to the museum while Paola was shopping'], why: 'Si empieza con While, va coma.' }
    ]},
    { title: '2 · Grammar: pasado continuo o simple', note: 'Como en la plataforma: escribe el verbo entre paréntesis en pasado continuo o pasado simple.', items: [
      { id: 'b2u7-e065', k: 'blank', q: 'When I ___ Diego, he was buying tortillas. (see)', a: ['saw'], why: 'Acción corta: saw.' },
      { id: 'b2u7-e066', k: 'blank', q: 'Lucía was crossing the street when she ___ her phone. (drop)', a: ['dropped'], why: 'Acción corta: dropped.' },
      { id: 'b2u7-e067', k: 'blank', q: 'I met my best friend while I ___ in Xela. (study)', a: ['was studying'], why: 'Acción larga: was studying.' },
      { id: 'b2u7-e068', k: 'blank', q: 'Pablo broke his glasses when he ___ basketball. (play)', a: ['was playing'], why: 'Acción larga: was playing.' },
      { id: 'b2u7-e069', k: 'blank', q: 'The lights went out while we ___ dinner. (have)', a: ['were having'], why: 'Acción larga: were having.' },
      { id: 'b2u7-e070', k: 'blank', q: 'It ___ to rain while we were walking home. (start)', a: ['started'], why: 'Acción corta: started.' },
      { id: 'b2u7-e071', k: 'blank', q: 'Someone ___ my bike while I was in the store. (take)', a: ['took'], why: 'Acción corta: took.' },
      { id: 'b2u7-e072', k: 'blank', q: 'What were you doing when I ___ you? (call)', a: ['called'], why: 'Acción corta: called.' }
    ]},
    { title: '3 · Pronunciation: was y were', note: 'En la plataforma grabas tu voz. Aquí escucha, elige y repite: was y were suenan débiles.', items: [
      { id: 'b2u7-e073', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'What were you doing at nine?', o: ['was', 'were'], a: 'were', why: 'What were you doing at nine?' },
      { id: 'b2u7-e074', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'I was waiting for the bus.', o: ['was', 'were'], a: 'was', why: 'I was waiting for the bus.' },
      { id: 'b2u7-e075', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'They were playing in the park.', o: ['was', 'were'], a: 'were', why: 'They were playing in the park.' },
      { id: 'b2u7-e076', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'She was talking to her mom.', o: ['was', 'were'], a: 'was', why: 'She was talking to her mom.' },
      { id: 'b2u7-e077', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'We were watching a movie.', o: ['was', 'were'], a: 'were', why: 'We were watching a movie.' },
      { id: 'b2u7-e078', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'He was cooking dinner.', o: ['was', 'were'], a: 'was', why: 'He was cooking dinner.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7D ---------- */
U.pages.push({
  id: 'b2u7-ewb-7d', lesson: 'eWorkbook', skill: '7D · Skills', title: 'Como en tu eWorkbook: 7D',
  html: `<p class="lead">Una historia en cuatro párrafos, pero en desorden. La actividad 5 de la plataforma es escribir otro final: hazlo en tu cuaderno.</p>
<div class="reading paras">
  <div class="rtitle">The forgotten suitcase</div>
  <p><span class="en" data-n="1">A · At the check-in desk, a man was checking everyone's bags. Then Carla got a terrible shock. Her suitcase wasn't on the bus! It was still at home.</span><span class="en" data-n="2">B · Carla and her sister Inés were sitting on the bus to the airport. They were talking happily about their trip to Cancún.</span><span class="en" data-n="3">C · On the plane, the sisters laughed loudly about the problem. It was a wonderful vacation, and Carla never forgot her suitcase again!</span><span class="en" data-n="4">D · Inés called their brother, and he quickly drove to the airport with the suitcase. The man at the desk was very helpful, and Carla checked in just in time.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: elige el verbo', note: 'Como en la plataforma: pasado continuo o pasado simple.', items: [
      { id: 'b2u7-e079', k: 'drop', keepOrder: true, q: "At the check-in desk, a man ___ everyone's bags.", o: ['was checking', 'checked'], a: 'was checking', why: 'Acción en progreso (fondo de la escena).' },
      { id: 'b2u7-e080', k: 'drop', keepOrder: true, q: 'Then Carla ___ a terrible shock.', o: ['got', 'was getting'], a: 'got', why: 'Acción corta: got.' },
      { id: 'b2u7-e081', k: 'drop', keepOrder: true, q: 'Inés ___ their brother.', o: ['called', 'was calling'], a: 'called', why: 'Acción corta: called.' },
      { id: 'b2u7-e082', k: 'drop', keepOrder: true, q: 'Carla and Inés ___ on the bus when they started talking about the trip.', o: ['were sitting', 'sat'], a: 'were sitting', why: 'Acción larga + when + acción corta.' }
    ]},
    { title: '2 · Writing: ¿adjetivo o adverbio?', note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b2u7-e083', k: 'drop', keepOrder: true, q: 'They were talking ___ about their trip.', o: ['happy', 'happily'], a: 'happily', why: 'Cómo hablaban: adverbio.' },
      { id: 'b2u7-e084', k: 'drop', keepOrder: true, q: 'The man at the desk was very ___.', o: ['helpful', 'helpfully'], a: 'helpful', why: 'Después de be: adjetivo.' },
      { id: 'b2u7-e085', k: 'drop', keepOrder: true, q: 'Their brother drove ___.', o: ['quick', 'quickly'], a: 'quickly', why: 'Cómo manejó: adverbio.' },
      { id: 'b2u7-e086', k: 'drop', keepOrder: true, q: 'They had a ___ dinner in Cancún.', o: ['delicious', 'deliciously'], a: 'delicious', why: 'Antes de un sustantivo: adjetivo.' },
      { id: 'b2u7-e087', k: 'drop', keepOrder: true, q: 'The sisters laughed ___ about the problem.', o: ['loud', 'loudly'], a: 'loudly', why: 'Cómo se rieron: adverbio.' }
    ]},
    { title: '3 · Writing: usa un adverbio', note: 'Como en la plataforma: escribe la oración con un adverbio en lugar del adjetivo.', items: [
      { id: 'b2u7-e088', k: 'blank', q: 'They were happy when they talked. → They talked ___.', a: ['happily'], why: 'happy → happily.' },
      { id: 'b2u7-e089', k: 'blank', q: 'Their brother is a careful driver. → He drives ___.', a: ['carefully'], why: 'careful → carefully.' },
      { id: 'b2u7-e090', k: 'blank', q: 'Carla was quiet when she spoke. → She spoke ___.', a: ['quietly'], why: 'quiet → quietly.' },
      { id: 'b2u7-e091', k: 'blank', q: 'The trip was good. → The trip went ___.', a: ['well'], why: 'good → well (irregular).' }
    ]},
    { title: '4 · Writing: ¿qué párrafo es?', note: 'Como en la plataforma: une cada parte de la historia con su párrafo (A–D).', items: [
      { id: 'b2u7-e092', k: 'drop', keepOrder: true, q: '1 The background (who, when, where) → ___', o: ['A', 'B', 'C', 'D'], a: 'B', why: 'B presenta a las hermanas y dónde están.' },
      { id: 'b2u7-e093', k: 'drop', keepOrder: true, q: '2 A problem (what happened) → ___', o: ['A', 'B', 'C', 'D'], a: 'A', why: 'A: la maleta se quedó en casa.' },
      { id: 'b2u7-e094', k: 'drop', keepOrder: true, q: '3 A resolution (how they solved the problem) → ___', o: ['A', 'B', 'C', 'D'], a: 'D', why: 'D: el hermano lleva la maleta.' },
      { id: 'b2u7-e095', k: 'drop', keepOrder: true, q: '4 The ending (what happened in the end) → ___', o: ['A', 'B', 'C', 'D'], a: 'C', why: 'C: el final feliz.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 7 ---------- */
U.pages.push({
  id: 'b2u7-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 7', title: 'Como en tu eWorkbook: Review 7',
  html: `<p class="lead">Sergio habla de su trabajo como voluntario. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha el podcast.', audio: { label: 'Podcast: Volunteer stories', say: ["Last summer, I volunteered at a sea turtle project on the beach. We protected the turtle eggs at night and helped the baby turtles go to the ocean.", "It was amazing to be so close to them! The work wasn't easy. We walked on the beach for hours, and the hot weather was difficult for me.", "But I loved being part of a team, and the local people were really friendly. I went alone, but I made friends from all over the world.", "My favorite thing was the fresh fish. My advice? Drink a lot of water. One day I felt sick, and a friend gave me a big bottle of water. I felt better in an hour."] }, items: [
      { id: 'b2u7-e096', k: 'mc', keepOrder: true, q: 'Sergio worked with sea turtles.', o: ['True', 'False'], a: 'True', why: '"a sea turtle project".' },
      { id: 'b2u7-e097', k: 'mc', keepOrder: true, q: 'The work was easy.', o: ['True', 'False'], a: 'False', why: '"The work wasn\'t easy".' },
      { id: 'b2u7-e098', k: 'mc', keepOrder: true, q: "The local people weren't very friendly.", o: ['True', 'False'], a: 'False', why: '"the local people were really friendly".' },
      { id: 'b2u7-e099', k: 'mc', keepOrder: true, q: 'Sergio went to the project alone.', o: ['True', 'False'], a: 'True', why: '"I went alone".' },
      { id: 'b2u7-e100', k: 'mc', keepOrder: true, q: 'One of the turtles got sick.', o: ['True', 'False'], a: 'False', why: 'Sergio se sintió mal, no una tortuga.' }
    ]},
    { title: '2 · Listening: completa con hasta tres palabras', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b2u7-e101', k: 'blank', q: 'It was ___ to be so close to the turtles.', a: ['amazing'], why: '"It was amazing".' },
      { id: 'b2u7-e102', k: 'blank', q: 'Sergio loved being part of a ___.', a: ['team'], why: '"part of a team".' },
      { id: 'b2u7-e103', k: 'blank', q: 'The ___ was difficult for him.', a: ['hot weather'], why: '"the hot weather was difficult".' },
      { id: 'b2u7-e104', k: 'blank', q: 'His favorite thing was the ___.', a: ['fresh fish'], why: '"My favorite thing was the fresh fish".' },
      { id: 'b2u7-e105', k: 'blank', q: 'He made friends from ___.', a: ['all over the world'], why: '"friends from all over the world".' },
      { id: 'b2u7-e106', k: 'blank', q: "It's important to ___ a lot of water.", a: ['drink'], why: '"Drink a lot of water".' },
      { id: 'b2u7-e107', k: 'blank', q: 'A friend gave him a big ___.', a: ['bottle of water'], why: '"a big bottle of water".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 7 (lectura) ---------- */
U.pages.push({
  id: 'b2u7-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 7', title: 'Como en tu eWorkbook: Review 7 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Four of the strangest places to stay</div>
  <p><span class="en" data-n="1">Are normal hotels boring for you? Our travel writer visited four unusual places to stay.</span><span class="en" data-n="2">A · The Cave Hotel: All the rooms are inside a mountain. The walls are made of rock, and it's always cool, even in the hot season. There's no WiFi, so it's very relaxing.</span><span class="en" data-n="3">B · The Bus Hostel: The owners bought six old school buses and turned them into bedrooms. It's the most colorful hotel I've ever seen!</span><span class="en" data-n="4">C · The Treehouse Inn: The rooms are ten meters above the ground, in the trees. You have to climb a ladder to get to your room, so it's not good for people who are scared of heights.</span><span class="en" data-n="5">D · The Boat Hotel: This hotel is on a lake. You have to take a small boat to get there, and you can swim right from your room.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué significa?', note: 'Como en la plataforma: mira el título.', items: [
      { id: 'b2u7-e108', k: 'mc', q: 'What does "strangest" mean in the title?', o: ['most unusual', 'most expensive', 'most comfortable', 'most famous'], a: 'most unusual', why: 'strange = raro, poco común.' }
    ]},
    { title: '2 · Reading: ¿qué hotel es?', note: 'Como en la plataforma: elige A, B, C o D.', items: [
      { id: 'b2u7-e109', k: 'drop', keepOrder: true, q: 'It is very colorful. → ___', o: ['A', 'B', 'C', 'D'], a: 'B', why: 'B: "the most colorful hotel".' },
      { id: 'b2u7-e110', k: 'drop', keepOrder: true, q: 'It is difficult for people who are scared of heights. → ___', o: ['A', 'B', 'C', 'D'], a: 'C', why: 'C: las habitaciones están en los árboles.' },
      { id: 'b2u7-e111', k: 'drop', keepOrder: true, q: 'You need a boat to get there. → ___', o: ['A', 'B', 'C', 'D'], a: 'D', why: 'D: "take a small boat".' },
      { id: 'b2u7-e112', k: 'drop', keepOrder: true, q: 'Its walls are made of rock. → ___', o: ['A', 'B', 'C', 'D'], a: 'A', why: 'A: "The walls are made of rock".' }
    ]},
    { title: '3 · Reading: completa las oraciones', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b2u7-e113', k: 'mc', q: 'The Cave Hotel is relaxing because ___', o: ['there is no WiFi.', 'it has a pool.', 'it is very cheap.'], a: 'there is no WiFi.', why: '"There\'s no WiFi, so it\'s very relaxing".' },
      { id: 'b2u7-e114', k: 'mc', q: 'The owners of the Bus Hostel ___', o: ['used old school buses.', 'drive the buses every day.', 'built new buses.'], a: 'used old school buses.', why: '"bought six old school buses".' },
      { id: 'b2u7-e115', k: 'mc', q: 'At the Boat Hotel, you can ___', o: ['swim right from your room.', 'fish from the boat.', 'climb the trees.'], a: 'swim right from your room.', why: '"you can swim right from your room".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u7-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.58 · 7A</td><td>1A, 1B, 2, 3A, 4, 5</td><td>adjetivos; comparar</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.104 · Vocabulary practice 7A</td><td>1, 2, 3</td><td>adjetivos útiles</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.88 · Grammar practice</td><td>1, 2, 3</td><td>comparativos, superlativos, (not) as … as</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.59 · 7A</td><td>9A</td><td>preguntas para comparar</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.60 · 7B</td><td>1</td><td>actividades de vacaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.101 · Vocabulary practice 7B</td><td>1, 2</td><td>actividades de vacaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.61 · 7B</td><td>8A</td><td>entender por las palabras acentuadas</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.62–63 · 7C</td><td>1A, 1B, 2, 3A, 3B, 6A</td><td>pasado continuo y simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.89 · Grammar practice</td><td>1, 2, 3</td><td>pasado continuo y simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.63 · 7C</td><td>7</td><td>elegir entre los dos pasados</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.64–65 · 7D</td><td>3, 4, 5A, 5B, 6, 7</td><td>narración; adverbios de modo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.65 · 7D</td><td>8A, 8B</td><td>escribir el resto de la historia de Ana</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.158 · 7A</td><td>todos</td><td>comparar; adjetivos útiles</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.159 · 7B</td><td>los que no son de audio</td><td>puntos clave; vacaciones</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.160 · 7C</td><td>todos</td><td>pasado continuo y simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.161 · 7D</td><td>todos</td><td>narración; adverbios</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.173 · Writing practice</td><td>todos</td><td>escribir una narración</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.162–163</td><td>Review and Practice 7</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.59, ejercicio 6 (pista 7.3); SB p.60–61, ejercicios 3–6 y 8B (Learning Curve, pistas 7.7–7.9); y SB p.64, ejercicio 2 (pista 7.13).</li>
  <li><b>Communication practice</b> (SB p.111 y p.117: 7A; p.112 y p.118: 7C) y las actividades en pareja.</li>
  <li><b>SB p.74–75</b> (Review and Practice de las unidades 7 y 8): déjalo para cuando termines la Unidad 8.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u7-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Adjetivos</b></td><td>ancient · modern · lively · quiet · polluted · messy · uncomfortable · unusual</td></tr>
    <tr><td><b>Comparar</b></td><td>colder than · the most modern · as tall as · not as fast as · the least crowded</td></tr>
    <tr><td><b>Vacaciones</b></td><td>go abroad · go camping · book a flight · rent a car · eat out · buy souvenirs</td></tr>
    <tr><td><b>Puntos clave</b></td><td>énfasis · ejemplo después · palabras clave · palabras acentuadas</td></tr>
    <tr><td><b>Pasado continuo</b></td><td>was / were + -ing · I was cooking when… · while we were…</td></tr>
    <tr><td><b>Narración</b></td><td>orden cronológico · contexto, problema, solución, final</td></tr>
    <tr><td><b>Adverbios</b></td><td>carefully · easily · well · fast · hard · al final de la frase</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el libro, la Unidad 8, <i>The working world</i>, trae <i>will, may</i> y <i>might</i> para hacer predicciones, los trabajos, leer rápido un texto y entender a qué se refieren los pronombres, <i>be going to</i> y el presente continuo para el futuro, frases del trabajo, y cómo hablar por teléfono y resolver problemas en una llamada.</p>
<button class="cta next-unit" type="button" data-goto="b2u8-inicio">Ir a la Unidad 8</button>`,
  checklist: [
    'Describo lugares con ancient, modern, lively, polluted y quiet.',
    'Comparo con comparativos y superlativos.',
    'Uso as … as y not as … as.',
    'Uso less y the least.',
    'Hablo de vacaciones con go abroad, book, rent, eat out y buy souvenirs.',
    'Al escuchar, sigo las palabras acentuadas y las ideas que se enfatizan.',
    'Formo el pasado continuo con was / were + -ing.',
    'Uso el pasado continuo con el pasado simple, when y while.',
    'Escribo una historia en cuatro párrafos en orden cronológico.',
    'Formo adverbios de modo y los pongo al final de la frase.'
  ]
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
