/* =========================================================
   Libro 1 · Unidad 4 · Home and away
   Student's Book p.30–37 (Review 3–4: p.38–39) · Workbook p.140–145
   ========================================================= */
(function(){
var U = { n: 4, title: 'Home and away', es: 'En casa y de viaje', color: '#3B7BF6', sb: 'p.30–39', wb: 'p.140–145', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u4-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás contar tu rutina diaria con horas y días, hablar del clima y las estaciones, decir lo que está pasando ahora mismo y escribir un correo desde tus vacaciones describiendo tus fotos.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Preposiciones de tiempo: <i>in, on, at, from… to</i></li><li>Presente continuo</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Verbos de la rutina diaria</li><li>El clima y las estaciones</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Acento de la oración</li><li>Unir consonante y vocal</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Escuchar la idea principal</li><li>Acento de la oración al escuchar</li><li>Describir una foto</li><li>Usar pronombres personales</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">4A</span><span class="lt"><b>24 hours in the dark</b><span>24 horas en la oscuridad</span></span><span class="lp">SB p.30</span></div>
    <div class="lesson"><span class="lc">4B</span><span class="lt"><b>Weather around the world</b><span>El clima en el mundo</span></span><span class="lp">SB p.32</span></div>
    <div class="lesson"><span class="lc">4C</span><span class="lt"><b>A long weekend</b><span>Un fin de semana largo</span></span><span class="lp">SB p.34</span></div>
    <div class="lesson"><span class="lc">4D</span><span class="lt"><b>A vacation with friends</b><span>Unas vacaciones con amigos</span></span><span class="lp">SB p.36</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso de unidades anteriores que vas a usar</div>
    <ul>
      <li><b>in, on, at</b> (2B): viste lo básico para escuchar datos. En 4A el libro los enseña completos.</li>
      <li><b>La hora</b> (3D) y <b>los adverbios de frecuencia</b> (3A): para contar tu rutina.</li>
      <li><b>El verbo be</b> (1A) y <b>la forma -ing</b> (3C): juntos forman el presente continuo de 4C.</li>
      <li><b>Los pronombres personales</b> (1A) y <b>el correo informal</b> (2D): vuelven en 4D.</li>
    </ul>
  </div>
  <div class="note tip"><div class="nt">Al final de la unidad</div><p>Después de 4D toca el repaso de las unidades 3 y 4 (Review and Practice, SB p.38–39).</p></div>`
});

/* ---------- 4A Rutina diaria ---------- */
U.pages.push({
  id: 'u4-rutina', lesson: '4A', skill: 'Vocabulario', title: 'Verbos de la rutina diaria',
  html: `
<p class="lead">En 4A, Tom cuenta su rutina en Tromsø, una ciudad del norte de Noruega donde en invierno casi no sale el sol (SB p.30). Vocabulary practice (SB p.98) te da los verbos de la rutina diaria.</p>
<h3>En la mañana</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">wake up</span><span class="es">despertarse</span></div>
  <div class="vcard"><span class="en">get up</span><span class="es">levantarse</span></div>
  <div class="vcard"><span class="en">take a shower</span><span class="es">bañarse en la ducha</span></div>
  <div class="vcard"><span class="en">take a bath</span><span class="es">bañarse en la tina</span></div>
  <div class="vcard"><span class="en">get dressed</span><span class="es">vestirse</span></div>
  <div class="vcard"><span class="en">have breakfast</span><span class="es">desayunar</span></div>
  <div class="vcard"><span class="en">check e-mails</span><span class="es">revisar los correos</span></div>
  <div class="vcard"><span class="en">leave home</span><span class="es">salir de casa</span></div>
</div>
<h3>Durante el día</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">go to work</span><span class="es">ir al trabajo</span></div>
  <div class="vcard"><span class="en">go to school</span><span class="es">ir a la escuela</span></div>
  <div class="vcard"><span class="en">start work</span><span class="es">empezar a trabajar</span></div>
  <div class="vcard"><span class="en">have lunch</span><span class="es">almorzar</span></div>
  <div class="vcard"><span class="en">finish work</span><span class="es">terminar de trabajar</span></div>
  <div class="vcard"><span class="en">finish school</span><span class="es">salir de la escuela</span></div>
  <div class="vcard"><span class="en">go to the gym</span><span class="es">ir al gimnasio</span></div>
</div>
<h3>En la noche</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">get home</span><span class="es">llegar a casa</span></div>
  <div class="vcard"><span class="en">have dinner</span><span class="es">cenar</span></div>
  <div class="vcard"><span class="en">go to bed</span><span class="es">irse a la cama</span></div>
  <div class="vcard"><span class="en">go to sleep</span><span class="es">dormirse</span></div>
</div>
<div class="note imp"><div class="nt">Pares que se confunden</div>
  <p><b>wake up</b> = abres los ojos. <b>get up</b> = te levantas de la cama.</p>
  <p><b>go to bed</b> = te acuestas. <b>go to sleep</b> = te quedas dormido.</p>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I get to home at six.</span></span><span class="right">I get home at six.</span></div>
  <div class="pair"><span class="wrong"><span>I take breakfast at seven.</span></span><span class="right">I have breakfast at seven.</span></div>
  <div class="pair"><span class="wrong"><span>I take shower.</span></span><span class="right">I take a shower.</span></div>
  <p>Comidas con <b>have</b> (have breakfast, have lunch, have dinner). Ducha y tina con <b>take a</b>.</p>
</div>

<h3>Una rutina completa</h3>
<div class="note rev"><div class="nt">Repaso · 3D (la hora) y 3A (frecuencia)</div><p>Para contar tu rutina usas la hora y los adverbios de frecuencia: <i>I usually get up at a quarter to six.</i></p></div>
<ul class="ex-list">
  <li><span class="en">I wake up at 5:30, but I get up at a quarter to six.</span><span class="es">Me despierto a las 5:30, pero me levanto a las seis menos cuarto.</span></li>
  <li><span class="en">I take a shower, get dressed, and have breakfast with my family.</span><span class="es">Me baño, me visto y desayuno con mi familia.</span></li>
  <li><span class="en">I leave home at seven and start work at eight.</span><span class="es">Salgo de casa a las siete y empiezo a trabajar a las ocho.</span></li>
  <li><span class="en">I usually get home at about six.</span><span class="es">Normalmente llego a casa como a las seis.</span></li>
  <li><span class="en">I go to bed at ten thirty, but I go to sleep at eleven.</span><span class="es">Me acuesto a las diez y media, pero me duermo a las once.</span></li>
</ul>
<h3>¿Eres de la mañana o de la noche?</h3>
<p>En SB p.31 (ejercicio 8) el libro pregunta si eres <span class="en">a morning person</span> (alguien de la mañana) o <span class="en">an evening person</span> (alguien de la noche).</p>
<ul class="ex-list">
  <li><span class="en">I'm a morning person. I like getting up early.</span><span class="es">Soy de la mañana. Me gusta levantarme temprano. (like + -ing, de 3C)</span></li>
</ul>`
});

/* ---------- 4A Preposiciones de tiempo ---------- */
U.pages.push({
  id: 'u4-preposiciones', lesson: '4A', skill: 'Gramática', title: 'Preposiciones de tiempo: <i>in, on, at, from… to</i>',
  html: `
<p class="lead">En 2B viste lo básico de <i>in, on</i> y <i>at</i> para escuchar datos. Ahora el libro los enseña completos (SB p.31 y Grammar practice p.82).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Se usa con…</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td><b>in</b></td><td>partes del día (con <i>the</i>)</td><td><span class="en">in the morning</span> · <span class="en">in the afternoon</span> · <span class="en">in the evening</span></td></tr>
    <tr><td><b>in</b></td><td>estaciones</td><td><span class="en">in the summer</span> · <span class="en">in the winter</span></td></tr>
    <tr><td><b>in</b></td><td>meses</td><td><span class="en">in July</span> · <span class="en">in January</span></td></tr>
    <tr><td><b>on</b></td><td>días</td><td><span class="en">on Monday</span> · <span class="en">on Saturdays</span></td></tr>
    <tr><td><b>on</b></td><td>día + parte del día</td><td><span class="en">on Friday night</span> · <span class="en">on Monday mornings</span></td></tr>
    <tr><td><b>on</b></td><td>el fin de semana y días especiales</td><td><span class="en">on the weekend</span> · <span class="en">on New Year's Day</span></td></tr>
    <tr><td><b>at</b></td><td>horas</td><td><span class="en">at 6:30</span> · <span class="en">at seven o'clock</span></td></tr>
    <tr><td><b>at</b></td><td>midnight, noon, night</td><td><span class="en">at midnight</span> · <span class="en">at noon</span> · <span class="en">at night</span></td></tr>
    <tr><td><b>at</b></td><td>festividades</td><td><span class="en">at Thanksgiving</span> · <span class="en">at New Year's</span></td></tr>
    <tr><td><b>from … to</b></td><td>inicio y fin</td><td><span class="en">from Monday to Friday</span> · <span class="en">from 9:00 to 5:00</span> · <span class="en">from May to July</span></td></tr>
  </tbody>
</table></div>
<div class="gloss">
  <span><b>midnight</b> medianoche</span>
  <span><b>noon</b> mediodía</span>
  <span><b>New Year's Day</b> el día de Año Nuevo</span>
  <span><b>Thanksgiving</b> Día de Acción de Gracias (fiesta de EE. UU.)</span>
</div>
<div class="note imp"><div class="nt">night es especial</div>
  <p><b>at night</b> = de noche. Pero si dices el día, cambia a <b>on</b>: <span class="en">on Friday night</span>. Nunca "in night".</p>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I play soccer in Monday.</span></span><span class="right">I play soccer on Monday.</span></div>
  <div class="pair"><span class="wrong"><span>I study on the morning.</span></span><span class="right">I study in the morning.</span></div>
  <div class="pair"><span class="wrong"><span>The class starts in 7:00.</span></span><span class="right">The class starts at 7:00.</span></div>
  <div class="pair"><span class="wrong"><span>I work from Monday at Friday.</span></span><span class="right">I work from Monday to Friday.</span></div>
</div>

<h3>Al principio o al final</h3>
<p>Estas expresiones pueden ir al final de la oración o al principio. Si van al principio, llevan <b>coma</b>.</p>
<ul class="ex-list">
  <li><span class="en">I go running in the morning.</span><span class="es">Salgo a correr en la mañana.</span></li>
  <li><span class="en">In the morning, I go running.</span><span class="es">En la mañana, salgo a correr.</span></li>
</ul>
<div class="note tip"><div class="nt">Plural para lo que haces siempre</div><p>Para una rutina puedes usar el plural: <span class="en">on Mondays</span>, <span class="en">in the mornings</span>, <span class="en">on weekends</span>. Significa "todos los lunes", "todas las mañanas", "todos los fines de semana".</p></div>`
});

/* ---------- 4A Pronunciación ---------- */
U.pages.push({
  id: 'u4-pron-acento', lesson: '4A', skill: 'Pronunciación', title: 'Acento de la oración con expresiones de tiempo',
  html: `
<p class="lead">Repaso de 1C y 3A: las palabras importantes se dicen fuerte. En 4A (SB p.31, ejercicio 6) practicas oraciones con expresiones de tiempo. Las palabras pequeñas como <i>at, in, on, the</i> van suaves.</p>
<p>Escucha y repite. Las palabras en negrita se dicen fuerte:</p>
<ul class="ex-list stress">
  <li><span class="en">I <b>wake</b> <b>up</b> at <b>five</b> in the <b>morning</b>.</span></li>
  <li><span class="en">We <b>work</b> from <b>Monday</b> to <b>Saturday</b>.</span></li>
  <li><span class="en">She <b>goes</b> <b>running</b> on <b>Tuesday</b> <b>evenings</b>.</span></li>
  <li><span class="en">I <b>visit</b> my <b>parents</b> in the <b>summer</b>.</span></li>
  <li><span class="en">My <b>brother</b> <b>gets</b> <b>home</b> at <b>midnight</b>.</span></li>
</ul>
<div class="note tip"><div class="nt">Escucha las palabras pequeñas</div><p><i>at, in, on, to</i> y <i>the</i> casi desaparecen, con el sonido /ə/ de 2B. No las digas fuerte: así suenas más natural.</p></div>`
});

/* ---------- 4B El clima y las estaciones ---------- */
U.pages.push({
  id: 'u4-clima', lesson: '4B', skill: 'Vocabulario', title: 'El clima y las estaciones',
  html: `
<p class="lead">En 4B se habla del clima en distintas partes del mundo (SB p.32). En Vocabulary practice (SB p.98) aprendes a describirlo y a nombrar las cuatro estaciones.</p>
<div class="formula"><span class="f k">What's the weather like?</span><span class="op">→</span><span class="f">It's</span><span class="op">+</span><span class="f">clima</span></div>
<div class="vgrid">
  <div class="vcard"><span class="en">It's sunny.</span><span class="es">Está soleado.</span></div>
  <div class="vcard"><span class="en">It's cloudy.</span><span class="es">Está nublado.</span></div>
  <div class="vcard"><span class="en">It's rainy.</span><span class="es">Está lluvioso.</span></div>
  <div class="vcard"><span class="en">It's snowy.</span><span class="es">Hay nieve.</span></div>
  <div class="vcard"><span class="en">It's windy.</span><span class="es">Hace viento.</span></div>
  <div class="vcard"><span class="en">It's foggy.</span><span class="es">Hay neblina.</span></div>
  <div class="vcard"><span class="en">It's icy.</span><span class="es">Hay hielo.</span></div>
  <div class="vcard"><span class="en">It's wet.</span><span class="es">Está mojado, húmedo.</span></div>
  <div class="vcard"><span class="en">It's hot.</span><span class="es">Hace calor.</span></div>
  <div class="vcard"><span class="en">It's warm.</span><span class="es">Está templado, agradable.</span></div>
  <div class="vcard"><span class="en">It's cold.</span><span class="es">Hace frío.</span></div>
  <div class="vcard"><span class="en">It's very cold.</span><span class="es">Hace mucho frío.</span></div>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>It makes cold.</span></span><span class="right">It's cold.</span></div>
  <div class="pair"><span class="wrong"><span>Is sunny.</span></span><span class="right">It's sunny.</span></div>
  <div class="pair"><span class="wrong"><span>It's sun.</span></span><span class="right">It's sunny.</span></div>
  <p>En español "hace frío" no tiene sujeto. En inglés siempre va <b>It's</b> (1A: el sujeto es obligatorio).</p>
</div>

<h3>raining y snowing: lo que pasa ahora</h3>
<p>El libro usa dos formas: <span class="en">It's raining</span> / <span class="en">It's rainy</span> y <span class="en">It's snowing</span> / <span class="en">It's snowy</span>.</p>
<ul class="ex-list">
  <li><span class="en">Look! It's raining.</span><span class="es">¡Mira! Está lloviendo (ahora mismo). Es el presente continuo de 4C.</span></li>
  <li><span class="en">It's a rainy day.</span><span class="es">Es un día lluvioso.</span></li>
  <li><span class="en">It rains a lot in October.</span><span class="es">Llueve mucho en octubre (lo normal, con el presente simple).</span></li>
  <li><span class="en">It hardly ever snows in Guatemala.</span><span class="es">Casi nunca nieva en Guatemala.</span></li>
</ul>

<h3>La temperatura</h3>
<ul class="ex-list">
  <li><span class="en">It's 28 degrees.</span><span class="es">Hace 28 grados.</span></li>
</ul>

<h3>Las estaciones</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">spring</span><span class="es">primavera</span></div>
  <div class="vcard"><span class="en">summer</span><span class="es">verano</span></div>
  <div class="vcard"><span class="en">fall</span><span class="es">otoño</span></div>
  <div class="vcard"><span class="en">winter</span><span class="es">invierno</span></div>
</div>
<p>Con las estaciones va <b>in the</b> (4A): <span class="en">in the summer</span>, <span class="en">in the fall</span>. <i>fall</i> es la palabra que usa el inglés de Estados Unidos.</p>
<div class="note tip"><div class="nt">En Guatemala</div><p>El Workbook (p.145) habla de <span class="en">the wet season</span> (la temporada de lluvias) y <span class="en">the dry season</span> (la temporada seca). Te sirven para describir el clima de tu país.</p></div>

<h3>Dar un consejo</h3>
<p>En SB p.33 (ejercicio 7) das consejos a quien visita tu país:</p>
<ul class="ex-list">
  <li><span class="en">In the wet season, it's a good idea to carry an umbrella.</span><span class="es">En la temporada de lluvias, es buena idea llevar paraguas.</span></li>
</ul>`
});

/* ---------- 4B Escucha ---------- */
U.pages.push({
  id: 'u4-escucha', lesson: '4B', skill: 'Escucha', title: 'Escuchar la idea principal',
  html: `
<p class="lead">En 4B escuchas a personas de distintos lugares hablar del clima. La destreza es entender la <b>idea principal</b> aunque no entiendas cada palabra (SB p.32).</p>
<h3>Destreza: listening for the main idea</h3>
<ol>
  <li><b>Usa las imágenes</b> para saber de qué tema se habla.</li>
  <li><b>Piensa quién habla</b> y en qué situación.</li>
  <li><b>No te preocupes</b> si no entiendes todo. Busca las palabras importantes.</li>
</ol>

<h3>Listening builder: acento de la oración</h3>
<p>El Listening builder (SB p.33) explica que las palabras que se dicen fuerte son <b>sustantivos, verbos, adjetivos y adverbios</b>. Si solo entiendes esas, ya captas la idea general.</p>
<ul class="ex-list stress">
  <li><span class="en">In the <b>summer</b>, we <b>eat</b> <b>dinner</b> <b>outside</b> with my <b>family</b>.</span><span class="es">Con oír "summer… eat… dinner… outside… family" ya sabes de qué habla.</span></li>
</ul>

<h3>Practica: ¿de qué estación habla?</h3>
<p>Escucha cada audio. No necesitas entender todo: busca las palabras fuertes y escribe la estación en inglés.</p>
<div data-sets></div>`,
  sets: [
    { items: [
      { id: 'u4-e01', k: 'listen', instr: '¿De qué estación habla?', say: "It's very cold and snowy, and the days are short. We wear warm clothes and go skiing.", a: ['winter', 'the winter'], why: 'Las palabras fuertes: cold, snowy, days short, warm clothes, skiing. Es winter.' },
      { id: 'u4-e02', k: 'listen', instr: '¿De qué estación habla?', say: "It's hot and sunny. There's no school, and we go to the beach every day.", a: ['summer', 'the summer'], why: 'hot, sunny, no school, beach: es summer.' },
      { id: 'u4-e03', k: 'listen', instr: '¿De qué estación habla? Escribe la palabra que usa el libro.', say: "It's windy, and it's getting cold. The trees are red and yellow.", a: ['fall', 'the fall', 'autumn'], show: 'fall', why: 'windy, getting cold, trees red and yellow: es fall (otoño).' }
    ]}
  ]
});

/* ---------- 4C Presente continuo ---------- */
U.pages.push({
  id: 'u4-continuo', lesson: '4C', skill: 'Gramática', title: 'Presente continuo',
  html: `
<p class="lead">En 4C, Charlotte y Pete pasan un fin de semana largo en París y publican lo que están haciendo (SB p.34). Para eso usan el <b>presente continuo</b>: el verbo <i>be</i> + un verbo con <b>-ing</b>.</p>

<h3>¿Para qué se usa?</h3>
<p>Grammar practice (SB p.83) da dos usos:</p>
<ul class="ex-list">
  <li><span class="en">I'm cooking dinner right now.</span><span class="es">Lo que pasa ahora: estoy cocinando la cena.</span></li>
  <li><span class="en">It's raining.</span><span class="es">Lo que pasa ahora: está lloviendo.</span></li>
  <li><span class="en">We're staying at a hotel this week.</span><span class="es">Algo temporal: esta semana nos quedamos en un hotel.</span></li>
  <li><span class="en">I'm not working today.</span><span class="es">Algo temporal: hoy no estoy trabajando.</span></li>
</ul>

<h3>Afirmativo</h3>
<div class="formula"><span class="lbl">Estructura</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">am / is / are</span><span class="op">+</span><span class="f k">verbo + -ing</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sujeto</th><th>Ejemplo</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>I</td><td><span class="en">I'm having a great time.</span></td><td>Me la estoy pasando muy bien.</td></tr>
    <tr><td>he / she / it</td><td><span class="en">She's taking a shower.</span></td><td>Ella se está bañando.</td></tr>
    <tr><td>you / we / they</td><td><span class="en">They're waiting for a taxi.</span></td><td>Están esperando un taxi.</td></tr>
  </tbody>
</table></div>

<h3>Negativo</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sujeto</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>I</td><td><span class="en">I'm not watching TV.</span></td></tr>
    <tr><td>he / she / it</td><td><span class="en">It's not raining.</span> · <span class="en">It isn't raining.</span></td></tr>
    <tr><td>you / we / they</td><td><span class="en">We're not working.</span> · <span class="en">We aren't working.</span></td></tr>
  </tbody>
</table></div>

<h3>Preguntas y respuestas cortas</h3>
<div class="formula"><span class="f k">Am / Is / Are</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo + -ing</span><span class="op">?</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Are you eating?</span></td><td>Yes, I am.</td><td>No, I'm not.</td></tr>
    <tr><td><span class="en">Is it snowing?</span></td><td>Yes, it is.</td><td>No, it isn't.</td></tr>
    <tr><td><span class="en">Are they sleeping?</span></td><td>Yes, they are.</td><td>No, they aren't.</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">What are you doing?</span><span class="es">¿Qué estás haciendo?</span></li>
  <li><span class="en">Where is she going?</span><span class="es">¿A dónde va (ahora)?</span></li>
</ul>
<div class="note rev"><div class="nt">Repaso · 1A (be) y 3C (-ing)</div>
  <p>Es el verbo <i>be</i> que ya conoces, con las mismas respuestas cortas (<i>Yes, I am</i>, nunca "Yes, I'm"), más la forma -ing de 3C con sus reglas: take → taking, sit → sitting.</p>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I watching TV.</span></span><span class="right">I'm watching TV.</span></div>
  <div class="pair"><span class="wrong"><span>She is play tennis.</span></span><span class="right">She's playing tennis.</span></div>
  <div class="pair"><span class="wrong"><span>Are you eat?</span></span><span class="right">Are you eating?</span></div>
  <p>Siempre van las dos partes: <b>be</b> y el verbo con <b>-ing</b>.</p>
</div>

<h3>Palabras de tiempo que lo acompañan</h3>
<p>Grammar practice (SB p.83) muestra que se usa mucho con <span class="en">now</span>, <span class="en">right now</span>, <span class="en">today</span>, <span class="en">this week</span>, <span class="en">this month</span> y <span class="en">this year</span>.</p>
<ul class="ex-list">
  <li><span class="en">I'm studying a lot this month.</span><span class="es">Este mes estoy estudiando mucho.</span></li>
</ul>
<div class="note tip"><div class="nt">Para tu rutina, el presente simple</div><p>Lo que haces siempre se sigue diciendo con el presente simple de la Unidad 2: <span class="en">I get up at six.</span> En la Unidad 5 el libro compara los dos tiempos.</p></div>`
});

/* ---------- 4C Pronunciación: unir palabras ---------- */
U.pages.push({
  id: 'u4-pron-enlace', lesson: '4C', skill: 'Pronunciación', title: 'Unir consonante y vocal',
  html: `
<p class="lead">Cuando una palabra termina en consonante y la siguiente empieza con vocal, en inglés se unen al hablar (SB p.35, ejercicio 6). Por eso a veces parece que dicen una sola palabra larga.</p>
<p>La curva <i class="lk"></i> marca dónde se unen. Escucha y repite:</p>
<ul class="ex-list">
  <li><span class="en" data-say="What are you doing?">What<i class="lk"></i>are you doing?</span><span class="es">suena: "uátar iu dúin"</span></li>
  <li><span class="en" data-say="She's in a museum.">She's<i class="lk"></i>in<i class="lk"></i>a museum.</span><span class="es">suena: "shísina miusíam"</span></li>
  <li><span class="en" data-say="Is it raining?">Is<i class="lk"></i>it raining?</span><span class="es">suena: "ísit réinin"</span></li>
  <li><span class="en" data-say="They're having a picnic.">They're having<i class="lk"></i>a picnic.</span></li>
  <li><span class="en" data-say="It's a sunny day.">It's<i class="lk"></i>a sunny day.</span></li>
</ul>
<div class="note tip"><div class="nt">Cómo practicar</div><p>Di primero las palabras separadas y luego únelas sin pausa: <i>what… are</i> → <i>whatare</i>. Te ayuda a hablar y también a entender cuando escuchas.</p></div>`
});

/* ---------- 4D Describir una foto y el correo ---------- */
U.pages.push({
  id: 'u4-foto', lesson: '4D', skill: 'Escritura', title: 'Describir una foto en un correo',
  html: `
<p class="lead">En 4D, Gemma escribe a una amiga desde sus vacaciones y le describe sus fotos (SB p.36). El cuadro Skill te da las frases para hacerlo.</p>
<h3>Frases para describir una foto</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">The first photo's of the lake.</span></td><td>La primera foto es del lago.</td></tr>
    <tr><td><span class="en">In the second photo, you can see my cousins.</span></td><td>En la segunda foto puedes ver a mis primos.</td></tr>
    <tr><td><span class="en">In this photo, I'm at the beach with my brother.</span></td><td>En esta foto estoy en la playa con mi hermano.</td></tr>
    <tr><td><span class="en">This photo's of my grandmother.</span></td><td>Esta foto es de mi abuela.</td></tr>
    <tr><td><span class="en">Here's a photo of our hotel.</span></td><td>Aquí hay una foto de nuestro hotel.</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Si hay personas, di qué están haciendo</div><p>El cuadro Skill pide describir lo que hacen las personas. Para eso usas el presente continuo de 4C: <span class="en">In this photo, my cousins are swimming.</span></p></div>

<h3>La estructura del correo (SB p.37, ejercicio 7)</h3>
<ol>
  <li><b>Saludo.</b></li>
  <li><b>Párrafo 1:</b> pregunta a tu amigo cómo está.</li>
  <li><b>Párrafo 2:</b> dónde estás, qué clima hace y con quién estás.</li>
  <li><b>Párrafo 3:</b> tu rutina en las vacaciones.</li>
  <li><b>Párrafo 4:</b> describe dos o tres fotos.</li>
  <li><b>Despedida.</b></li>
</ol>
<div class="note rev"><div class="nt">Repaso · Unidad 2, lección 2D</div><p>Abre con <i>Hi</i> + nombre y cierra con <i>See you soon, Write soon, Take care</i> o <i>Love</i>.</p></div>

<h3>Correo modelo</h3>
<p>Toca cada párrafo para escucharlo. En color: <span class="hl-oc">saludo y despedida</span> y <span class="hl-cn">frases para las fotos</span>.</p>
<div class="email">
  <div class="ehead"><span><b>Para:</b> Sofía</span><span><b>Asunto:</b> Greetings from Lake Atitlán!</span></div>
  <div class="ebody">
    <span class="en"><span class="hl-oc">Hi Sofía,</span></span>
    <span class="en">How are you? How's your new job? I hope everything's OK.</span>
    <span class="en">I'm at Lake Atitlán with my brother and his wife! We're staying in a small hotel near the lake, and we're having a great time. The weather's fantastic. It's sunny and warm, and it's 26 degrees right now.</span>
    <span class="en">Every day, we get up at seven and have breakfast by the lake. Then we take a boat to a different town. In the evening, we have dinner at a little restaurant, and we go to bed early.</span>
    <span class="en">I'm sending you two photos. <span class="hl-cn">The first photo's of</span> the lake in the evening. It's beautiful! <span class="hl-cn">In the second photo, you can see</span> my brother and his wife. They're having coffee in the hotel garden.</span>
    <span class="en"><span class="hl-oc">See you soon,</span><br>Rubén</span>
  </div>
</div>`
});

/* ---------- 4D Pronombres personales ---------- */
U.pages.push({
  id: 'u4-pronombres', lesson: '4D', skill: 'Escritura', title: 'Usar pronombres personales',
  html: `
<p class="lead">El Text builder de 4D (SB p.37) explica que los pronombres personales (<i>he, she, it, we, they</i>) sirven para <b>no repetir</b> nombres y palabras.</p>
<div class="note rev"><div class="nt">Repaso · Unidad 1, lección 1A</div>
  <p><b>he</b> = un hombre · <b>she</b> = una mujer · <b>it</b> = una cosa, un lugar o un animal · <b>we</b> = tú y otras personas · <b>they</b> = otras personas o cosas.</p>
</div>
<h3>Sin repetir</h3>
<div class="pair"><span class="wrong"><span>I'm with Ana and Luis. Ana and Luis are swimming.</span></span><span class="right">I'm with Ana and Luis. They're swimming.</span></div>
<div class="pair"><span class="wrong"><span>This is our hotel. Our hotel is very old.</span></span><span class="right">This is our hotel. It's very old.</span></div>
<div class="pair"><span class="wrong"><span>My mom is in the garden. My mom is reading.</span></span><span class="right">My mom is in the garden. She's reading.</span></div>
<p>La primera vez dices el nombre; después usas el pronombre.</p>
<ul class="ex-list">
  <li><span class="en">My friend Carlos is from Cobán. He speaks English very well.</span><span class="es">Mi amigo Carlos es de Cobán. Él habla inglés muy bien.</span></li>
  <li><span class="en">I love this café. It has great coffee.</span><span class="es">Me encanta este café. Tiene un café buenísimo.</span></li>
</ul>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'u4-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos en una sola tabla.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">4A</span><span class="lt"><b>La rutina de alguien</b><span>Piensa en alguien que conoces bien. Describe su rutina entre semana y el fin de semana.</span></span><span class="lp">SB p.31</span></div>
  <div class="lesson"><span class="lc">4B</span><span class="lt"><b>Guía del clima</b><span>Escribe una guía del clima de tu país para turistas.</span></span><span class="lp">SB p.33</span></div>
  <div class="lesson"><span class="lc">4C</span><span class="lt"><b>Tu fin de semana largo</b><span>Imagínalo y escribe ocho oraciones sobre lo que estás haciendo.</span></span><span class="lp">SB p.35</span></div>
  <div class="lesson"><span class="lc">4D</span><span class="lt"><b>Una foto de vacaciones</b><span>Busca una foto de personas de vacaciones. ¿Dónde están? ¿Qué están haciendo?</span></span><span class="lp">SB p.37</span></div>
</div>

<h3>Verbos nuevos de la Unidad 4</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>-ing</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">wake up</span></td><td>waking up</td><td>despertarse</td></tr>
    <tr><td><span class="en">get up</span></td><td>getting up</td><td>levantarse</td></tr>
    <tr><td><span class="en">get dressed</span></td><td>getting dressed</td><td>vestirse</td></tr>
    <tr><td><span class="en">get home</span></td><td>getting home</td><td>llegar a casa</td></tr>
    <tr><td><span class="en">take (a shower, a bath, a taxi)</span></td><td>taking</td><td>tomar, darse (un baño)</td></tr>
    <tr><td><span class="en">leave (home)</span></td><td>leaving</td><td>salir (de casa)</td></tr>
    <tr><td><span class="en">check (e-mails)</span></td><td>checking</td><td>revisar</td></tr>
    <tr><td><span class="en">stay (at a hotel)</span></td><td>staying</td><td>quedarse, hospedarse</td></tr>
    <tr><td><span class="en">wait (for)</span></td><td>waiting</td><td>esperar</td></tr>
    <tr><td><span class="en">carry</span></td><td>carrying</td><td>cargar, llevar</td></tr>
    <tr><td><span class="en">send</span></td><td>sending</td><td>enviar</td></tr>
    <tr><td><span class="en">rain</span></td><td>raining</td><td>llover</td></tr>
    <tr><td><span class="en">snow</span></td><td>snowing</td><td>nevar</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Fíjate en get</div><p>En esta unidad <i>get</i> forma varios verbos: <b>get up</b> (levantarse), <b>get dressed</b> (vestirse), <b>get home</b> (llegar a casa). Apréndelos como frases completas.</p></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u4-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: preposiciones y presente continuo',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. in, on, at, from… to', items: [
      { id: 'u4-g01', k: 'mc', q: 'I get up ___ 6:30.', o: ['in', 'on', 'at'], a: 'at', why: 'Con horas: at.' },
      { id: 'u4-g02', k: 'mc', q: "It's very hot ___ the summer.", o: ['in', 'on', 'at'], a: 'in', why: 'Con estaciones: in the summer.' },
      { id: 'u4-g03', k: 'mc', q: 'She goes running ___ Monday mornings.', o: ['in', 'on', 'at'], a: 'on', why: 'Día + parte del día: on Monday mornings.' },
      { id: 'u4-g04', k: 'mc', q: 'My birthday is ___ March.', o: ['in', 'on', 'at'], a: 'in', why: 'Con meses: in March.' },
      { id: 'u4-g05', k: 'mc', q: "I don't work ___ the weekend.", o: ['in', 'on', 'at'], a: 'on', why: 'on the weekend.' },
      { id: 'u4-g06', k: 'mc', q: 'Do you study ___ night?', o: ['in', 'on', 'at'], a: 'at', why: 'at night. Nunca "in night".' },
      { id: 'u4-g07', k: 'mc', q: 'We have a big lunch ___ New Year\'s Day.', o: ['in', 'on', 'at'], a: 'on', why: 'Con un día especial: on New Year\'s Day.' },
      { id: 'u4-g08', k: 'mc', q: 'The store is open ___ 9 a.m. to 6 p.m.', o: ['from', 'at', 'on'], a: 'from', why: 'Inicio y fin: from … to.' },
      { id: 'u4-g09', k: 'write', instr: 'Corrige la oración:', q: 'I play soccer in Sunday.', a: ['I play soccer on Sunday', 'I play soccer on Sundays'], show: 'I play soccer on Sunday.', why: 'Con días: on.' },
      { id: 'u4-g10', k: 'write', instr: 'Corrige la oración:', q: 'I study in night.', a: ['I study at night'], show: 'I study at night.', why: 'at night.' },
      { id: 'u4-g11', k: 'write', instr: 'Escribe la oración con la preposición correcta:', q: 'my sister does yoga / Wednesday evenings', a: ['My sister does yoga on Wednesday evenings', 'On Wednesday evenings, my sister does yoga', 'My sister does yoga on Wednesday evening'], show: 'My sister does yoga on Wednesday evenings.', why: 'Día + parte del día: on Wednesday evenings.' }
    ]},
    { title: 'B. Presente continuo: afirmativo y negativo', note: 'Escribe be + verbo con -ing.', items: [
      { id: 'u4-g12', k: 'blank', q: 'We ___ (stay) at a hotel this week.', a: ['are staying', "'re staying"], why: 'We → are + staying.' },
      { id: 'u4-g13', k: 'blank', q: 'She ___ (take) a shower right now.', a: ['is taking', "'s taking"], why: 'She → is. take termina en e: taking.' },
      { id: 'u4-g14', k: 'blank', q: 'They ___ (sit) in a café.', a: ['are sitting', "'re sitting"], why: 'They → are. sit duplica la t: sitting.' },
      { id: 'u4-g15', k: 'blank', q: 'It ___ (not / rain) today.', a: ["isn't raining", 'is not raining', "'s not raining"], why: 'It → isn\'t (o \'s not) + raining.' },
      { id: 'u4-g16', k: 'blank', q: 'I ___ (not / work) this week.', a: ["'m not working", 'am not working'], why: 'I → am not (I\'m not) + working.' },
      { id: 'u4-g17', k: 'mc', instr: '¿Cuál es correcta?', o: ['I watching TV now.', "I'm watching TV now.", 'I am watch TV now.'], a: "I'm watching TV now.", why: 'Necesitas be (am) y el verbo con -ing.' }
    ]},
    { title: 'C. Preguntas y respuestas cortas', items: [
      { id: 'u4-g18', k: 'mc', q: '___ you having a good time?', o: ['Are', 'Do', 'Is'], a: 'Are', why: 'Presente continuo: la pregunta empieza con be. You → Are.' },
      { id: 'u4-g19', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'doing / what / you / are', a: ['What are you doing'], show: 'What are you doing?', why: 'Palabra de pregunta + are + you + doing.' },
      { id: 'u4-g20', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Is it snowing? (No)', a: ["No, it isn't", "No, it's not", 'No, it is not'], show: "No, it isn't.", why: 'Igual que con be: No, it isn\'t.' },
      { id: 'u4-g21', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Are you working today? (Sí)', a: ['Yes, I am'], show: 'Yes, I am.', why: 'En la respuesta corta afirmativa no hay contracción: Yes, I am.' },
      { id: 'u4-g22', k: 'mc', q: "Where's Ana? ___ in the garden.", o: ["She's reading", 'She reading', 'She is read'], a: "She's reading", why: 'be (is) + reading.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario y destrezas ---------- */
U.pages.push({
  id: 'u4-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: rutina, clima, fotos y pronombres',
  html: `<p class="lead">Vocabulario de la unidad, un poco de escucha y las frases de 4D.</p><div data-sets></div>`,
  sets: [
    { title: 'A. La rutina diaria', items: [
      { id: 'u4-v01', k: 'mc', q: 'I ___ at 6:00, but I get up at 6:15.', o: ['wake up', 'go to bed', 'get home'], a: 'wake up', why: 'wake up = despertarse; get up = levantarse.' },
      { id: 'u4-v02', k: 'mc', q: 'I ___ a shower every morning.', o: ['take', 'do', 'make'], a: 'take', why: 'take a shower.' },
      { id: 'u4-v03', k: 'mc', q: 'We ___ breakfast at seven.', o: ['have', 'take', 'do'], a: 'have', why: 'Las comidas van con have: have breakfast.' },
      { id: 'u4-v04', k: 'write', instr: 'Traduce al inglés:', q: 'vestirse', a: ['get dressed'], why: 'vestirse = get dressed.' },
      { id: 'u4-v05', k: 'write', instr: 'Traduce al inglés:', q: 'llegar a casa', a: ['get home'], why: 'llegar a casa = get home, sin to.' },
      { id: 'u4-v06', k: 'mc', instr: '¿Cuál es correcta?', o: ['I get home at six.', 'I get to home at six.', 'I get at home at six.'], a: 'I get home at six.', why: 'get home, sin preposición.' }
    ]},
    { title: 'B. El clima y las estaciones', items: [
      { id: 'u4-v07', k: 'mc', q: "What's the weather like? It's ___. (soleado)", o: ['sunny', 'sun', 'sunning'], a: 'sunny', why: 'Para describir el clima: sunny.' },
      { id: 'u4-v08', k: 'mc', q: "Look! It's ___. Take an umbrella.", o: ['raining', 'rain', 'rains'], a: 'raining', why: 'Está lloviendo ahora: It\'s raining.' },
      { id: 'u4-v09', k: 'write', instr: 'Traduce al inglés de Estados Unidos:', q: 'otoño', a: ['fall', 'the fall'], why: 'otoño = fall.' },
      { id: 'u4-v10', k: 'write', instr: 'Traduce al inglés:', q: 'invierno', a: ['winter', 'the winter'], why: 'invierno = winter.' },
      { id: 'u4-v11', k: 'mc', instr: '¿Cómo se pregunta por el clima?', o: ["What's the weather like?", 'How is the weather like?', 'What weather is it?'], a: "What's the weather like?", why: 'La pregunta del libro: What\'s the weather like?' },
      { id: 'u4-v12', k: 'mc', instr: '"Hace frío."', o: ["It's cold.", 'It makes cold.', 'Is cold.'], a: "It's cold.", why: 'En inglés: It\'s + clima. Nunca "it makes".' }
    ]},
    { title: 'C. Escucha', items: [
      { id: 'u4-v13', k: 'listen', instr: 'Escucha y escribe el clima en una palabra.', say: "It's very foggy this morning.", a: ['foggy'], why: 'foggy = con neblina.' },
      { id: 'u4-v14', k: 'listen', instr: 'Escucha y escribe la temperatura con números.', say: "It's thirty-two degrees today.", a: ['32', '32 degrees'], show: '32', why: 'thirty-two degrees = 32 grados.' },
      { id: 'u4-v15', k: 'listen', instr: 'Escucha y escribe a qué hora se levanta (con números).', say: 'I get up at a quarter to seven.', a: ['6:45', '06:45'], show: '6:45', why: 'a quarter to seven = 6:45.' }
    ]},
    { title: 'D. Describir fotos y pronombres', items: [
      { id: 'u4-v16', k: 'mc', instr: 'Para presentar una foto escribes…', o: ["Here's a photo of my family.", 'Here photo my family.', 'This is photo of my family.'], a: "Here's a photo of my family.", why: 'Here\'s a photo of… es una frase del cuadro Skill.' },
      { id: 'u4-v17', k: 'mc', q: 'In the second photo, you ___ see my brother.', o: ['can', 'are', 'do'], a: 'can', why: 'In the second photo, you can see…' },
      { id: 'u4-v18', k: 'mc', q: "This is our hotel. ___'s very big.", o: ['It', 'He', 'They'], a: 'It', why: 'El hotel es una cosa: it.' },
      { id: 'u4-v19', k: 'mc', q: "Ana and Luis are at the beach. ___'re swimming.", o: ['They', 'We', 'She'], a: 'They', why: 'Ana y Luis = they.' },
      { id: 'u4-v20', k: 'mc', q: "My dad is in the kitchen. ___'s cooking.", o: ['He', 'She', 'It'], a: 'He', why: 'Un hombre: he.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4A y 4B ---------- */
U.pages.push({
  id: 'u4-wb-4ab', lesson: 'eWorkbook', skill: '4A y 4B · WB p.140–141', title: 'Como en tu eWorkbook: 4A y 4B',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de tu eWorkbook (Workbook p.140–141). La Unidad 4 aún no la haces en la plataforma: practica aquí primero y después hazla allá.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Preposiciones de tiempo', note: 'Como WB 4A, ejercicios 1 y 2.', items: [
      { id: 'u4-w01', k: 'blank', q: '___ Friday nights, I watch movies with my family.', a: ['On'], why: 'Día + parte del día: on Friday nights.' },
      { id: 'u4-w02', k: 'blank', q: 'The store is open ___ 9 a.m. to 6 p.m.', a: ['from'], why: 'Inicio y fin: from … to.' },
      { id: 'u4-w03', k: 'blank', q: 'The school is closed ___ December.', a: ['in'], why: 'Con meses: in.' },
      { id: 'u4-w04', k: 'blank', q: "I don't go out much ___ the winter.", a: ['in'], why: 'Con estaciones: in the winter.' },
      { id: 'u4-w05', k: 'blank', q: 'We relax ___ the weekend.', a: ['on'], why: 'on the weekend.' },
      { id: 'u4-w06', k: 'blank', q: "I'm always tired ___ Monday mornings.", a: ['on'], why: 'on Monday mornings.' },
      { id: 'u4-w07', k: 'blank', q: 'I go to bed ___ midnight.', a: ['at'], why: 'at midnight.' },
      { id: 'u4-w08', k: 'blank', q: 'The pool is open from May ___ October.', a: ['to'], why: 'from May to October.' }
    ]},
    { title: 'B. La rutina diaria', note: 'Como WB 4A, ejercicios 3 y 4: ordena las letras de cada palabra.', items: [
      { id: 'u4-w09', k: 'write', instr: 'Ordena las letras:', q: 'E K A W · P U', a: ['wake up'], why: 'wake up = despertarse.' },
      { id: 'u4-w10', k: 'write', instr: 'Ordena las letras:', q: 'T E G · S E D D E R S', a: ['get dressed'], why: 'get dressed = vestirse.' },
      { id: 'u4-w11', k: 'write', instr: 'Ordena las letras:', q: 'K A T E · A · W E R S H O', a: ['take a shower'], why: 'take a shower = bañarse.' },
      { id: 'u4-w12', k: 'write', instr: 'Ordena las letras:', q: 'V E H A · C U N H L', a: ['have lunch'], why: 'have lunch = almorzar.' },
      { id: 'u4-w13', k: 'write', instr: 'Ordena las letras:', q: 'T E G · O M E H', a: ['get home'], why: 'get home = llegar a casa.' },
      { id: 'u4-w14', k: 'mc', q: 'I ___ at 6:00, but I stay in bed until 6:15.', o: ['wake up', 'get up', 'go to sleep'], a: 'wake up', why: 'wake up = abrir los ojos; get up = levantarse.' }
    ]},
    { title: 'C. El clima y las estaciones', note: 'Como WB 4B, ejercicios 3 y 4.', items: [
      { id: 'u4-w15', k: 'mc', q: "Take an umbrella. It's ___.", o: ['raining', 'sunny', 'snowy'], a: 'raining', why: 'Paraguas: está lloviendo.' },
      { id: 'u4-w16', k: 'mc', q: "I can't see the street. It's very ___.", o: ['foggy', 'windy', 'hot'], a: 'foggy', why: 'No se ve nada: hay neblina, foggy.' },
      { id: 'u4-w17', k: 'mc', q: "There are no clouds. It's ___.", o: ['sunny', 'cloudy', 'rainy'], a: 'sunny', why: 'Sin nubes: sunny.' },
      { id: 'u4-w18', k: 'mc', q: "My hat is flying away! It's very ___.", o: ['windy', 'foggy', 'icy'], a: 'windy', why: 'Mucho viento: windy.' },
      { id: 'u4-w19', k: 'write', instr: 'Ordena las letras para formar una estación:', q: 'N I T E R W', a: ['winter'], why: 'winter = invierno.' },
      { id: 'u4-w20', k: 'write', instr: 'Ordena las letras para formar una estación:', q: 'P I N G S R', a: ['spring'], why: 'spring = primavera.' },
      { id: 'u4-w21', k: 'write', instr: 'Ordena las letras para formar una estación:', q: 'M U S E R M', a: ['summer'], why: 'summer = verano.' },
      { id: 'u4-w22', k: 'write', instr: 'Ordena las letras para formar una estación (inglés de EE. UU.):', q: 'L L A F', a: ['fall'], why: 'fall = otoño.' }
    ]},
    { title: 'D. Escucha la idea principal', note: 'Como WB 4B, ejercicios 1 y 2.', items: [
      { id: 'u4-w23', k: 'listen', instr: '¿De qué estación habla? Escríbela en inglés.', say: "The trees are green, there are a lot of flowers, and it's warm.", a: ['spring', 'the spring'], why: 'Flores y calor suave: spring.' },
      { id: 'u4-w24', k: 'listen', instr: '¿Qué clima hace? Escribe una palabra.', say: "Don't go out without an umbrella. It's very wet today, and it's raining a lot.", a: ['rainy', 'raining', 'wet'], show: 'rainy', why: 'wet, raining: es un día lluvioso.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4C y 4D ---------- */
U.pages.push({
  id: 'u4-wb-4cd', lesson: 'eWorkbook', skill: '4C y 4D · WB p.142–143', title: 'Como en tu eWorkbook: 4C y 4D',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 4C y 4D (p.142–143): presente continuo, pronombres y frases para describir fotos.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Elige la forma correcta', note: 'Como WB 4C, ejercicio 1.', items: [
      { id: 'u4-w25', k: 'mc', q: '"Where\'s Ana?" "She ___ her mom right now."', o: ["'s helping", 'helps', 'help'], a: "'s helping", why: 'right now: is + -ing.' },
      { id: 'u4-w26', k: 'mc', q: '"Are you eating lunch now?" "No, I ___."', o: ["'m not", "don't", "isn't"], a: "'m not", why: 'Respuesta corta con I: No, I\'m not.' },
      { id: 'u4-w27', k: 'mc', q: '___ they having a good time?', o: ['Are', 'Do', 'Is'], a: 'Are', why: 'they → Are + -ing.' },
      { id: 'u4-w28', k: 'mc', q: 'We ___ a great time in Xela!', o: ["'re having", 'having', 'is having'], a: "'re having", why: 'We → are having.' },
      { id: 'u4-w29', k: 'mc', q: '"Is it raining?" "No, it ___."', o: ["'s not", "doesn't", "not"], a: "'s not", why: "No, it's not. (o No, it isn't.)" }
    ]},
    { title: 'B. Ordena las palabras', note: 'Como WB 4C, ejercicio 2.', items: [
      { id: 'u4-w30', k: 'write', instr: 'Ordena las palabras:', q: 'are / we / the bus / waiting for', a: ['We are waiting for the bus', "We're waiting for the bus"], show: "We're waiting for the bus.", why: 'Sujeto + are + -ing.' },
      { id: 'u4-w31', k: 'write', instr: 'Ordena las palabras:', q: "today / working / isn't / she", a: ["She isn't working today"], show: "She isn't working today.", why: "Sujeto + isn't + -ing + today." },
      { id: 'u4-w32', k: 'write', instr: 'Ordena para formar la pregunta:', q: 'you / are / a good time / having', a: ['Are you having a good time'], show: 'Are you having a good time?', why: 'Are + sujeto + -ing.' },
      { id: 'u4-w33', k: 'write', instr: 'Ordena para formar la pregunta:', q: 'snowing / it / is / right now', a: ['Is it snowing right now'], show: 'Is it snowing right now?', why: 'Is + it + -ing.' }
    ]},
    { title: 'C. ¿Qué están haciendo?', note: 'Como WB 4C, ejercicio 4: escribe la oración en presente continuo.', items: [
      { id: 'u4-w34', k: 'write', instr: 'Escribe la oración:', q: 'Luis / play / soccer', a: ['Luis is playing soccer', "Luis's playing soccer"], show: 'Luis is playing soccer.', why: 'Luis → is playing.' },
      { id: 'u4-w35', k: 'write', instr: 'Escribe la oración:', q: 'my parents / cook / dinner', a: ['My parents are cooking dinner', "My parents're cooking dinner"], show: 'My parents are cooking dinner.', why: 'They → are cooking.' },
      { id: 'u4-w36', k: 'write', instr: 'Escribe la oración:', q: 'I / not / work / today', a: ["I'm not working today", 'I am not working today'], show: "I'm not working today.", why: "I → 'm not + working." }
    ]},
    { title: 'D. Pronombres y frases para fotos', note: 'Como WB 4D, ejercicios 1 y 3.', items: [
      { id: 'u4-w37', k: 'mc', q: "This is my friend Carla. ___'s from Cobán.", o: ['She', 'He', 'It'], a: 'She', why: 'Carla es mujer: she.' },
      { id: 'u4-w38', k: 'mc', q: "We're at Lake Atitlán. ___'s beautiful!", o: ['It', 'They', 'She'], a: 'It', why: 'Un lugar: it.' },
      { id: 'u4-w39', k: 'mc', q: "My classmates are in the park. ___'re playing soccer.", o: ['They', 'We', 'It'], a: 'They', why: 'Varias personas: they.' },
      { id: 'u4-w40', k: 'blank', q: "___ this photo, we're having lunch.", a: ['In'], why: 'In this photo, …' },
      { id: 'u4-w41', k: 'blank', q: "Here's a photo ___ my classroom.", a: ['of'], why: 'a photo of…' },
      { id: 'u4-w42', k: 'blank', q: 'In the second photo, you ___ see my teacher.', a: ['can'], why: 'you can see…' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u4-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>. Al terminar esta unidad toca el repaso de las unidades 3 y 4 (SB p.38–39). SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.30 · 4A</td><td>2B</td><td>leer la rutina de Tom y ordenar los párrafos</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.98 · Vocabulary practice</td><td>4A: 1</td><td>verbos de la rutina diaria</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.31 · 4A</td><td>4, 5A, 7A</td><td>preposiciones de tiempo; tus propias oraciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.82 · Grammar practice</td><td>1, 2, 3</td><td>in, on, at, from… to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.32 · 4B</td><td>1, 2A</td><td>palabras del clima; estaciones de tu país</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.98 · Vocabulary practice</td><td>4B: 1, 2</td><td>el clima y las estaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.33 · 4B</td><td>8A</td><td>subrayar las palabras importantes (Listening builder)</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.34 · 4C</td><td>3, 4, 5</td><td>leer los posts de París; la regla del presente continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.35 · 4C</td><td>7, 9A</td><td>completar diálogos con el presente continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.83 · Grammar practice</td><td>1, 2, 3</td><td>presente continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.36–37 · 4D</td><td>3, 5A, 6B, 7</td><td>el correo de Gemma, describir fotos, pronombres y tu propio correo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.38–39</td><td>Review and Practice 3 y 4</td><td>repaso de las dos unidades</td><td><span class="prio p1">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.140 · 4A</td><td>1, 2, 3, 4</td><td>preposiciones de tiempo y rutina</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.141 · 4B</td><td>3, 4</td><td>palabras del clima y estaciones</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.142 · 4C</td><td>1, 2, 4</td><td>presente continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.143 · 4D</td><td>1, 2, 3, 4</td><td>pronombres, frases para fotos y tu correo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.171 · Writing practice</td><td>1, 2, 3, 4</td><td>el correo de Viktor; frases para fotos; pronombres; tu correo sobre un pasatiempo</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.144–145</td><td>Review and Practice 4</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 4.3, 4.6, 4.7, 4.8, 4.12…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.109 y p.115: 4A y 4C): son en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
</ul>
<div class="note tip"><div class="nt">Tu examen de las unidades 3 y 4</div><p>En SB p.39 hay un cuadro Personal Best con una pregunta de cada lección (3A a 4D). Respóndelo completo sin mirar: si puedes, estás listo para la Unidad 5.</p></div>`
});

/* ---------- Repaso de las unidades 3 y 4 ---------- */
U.pages.push({
  id: 'u4-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 3 y 4',
  html: `
<p class="lead">El repaso del libro para las unidades 3 y 4 está en SB p.38–39. Aquí tienes ejercicios propios que mezclan las dos unidades, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.39)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Gramática', items: [
      { id: 'u4-rp01', k: 'mc', q: "This week ___ at my cousin's house.", o: ["I'm staying", 'I stay', 'I staying'], a: "I'm staying", why: 'this week = algo temporal: presente continuo (4C).' },
      { id: 'u4-rp02', k: 'mc', q: 'What ___ right now?', o: ['are you doing', 'do you do', 'you doing'], a: 'are you doing', why: 'right now: presente continuo (4C).' },
      { id: 'u4-rp03', k: 'mc', q: '___ do you visit your grandparents?', o: ['How often', 'How many', 'How about'], a: 'How often', why: 'Para preguntar la frecuencia: How often (3A).' },
      { id: 'u4-rp04', k: 'mc', q: 'My birthday is ___ June.', o: ['in', 'on', 'at'], a: 'in', why: 'Con meses: in (4A).' },
      { id: 'u4-rp05', k: 'mc', q: 'The class starts ___ 8:30.', o: ['at', 'in', 'on'], a: 'at', why: 'Con horas: at (4A).' },
      { id: 'u4-rp06', k: 'mc', instr: '¿Cuál es correcta?', o: ['I always play soccer on Sundays.', 'I play always soccer on Sundays.', 'Always I play soccer on Sundays.'], a: 'I always play soccer on Sundays.', why: 'El adverbio de frecuencia va antes del verbo principal (3A).' },
      { id: 'u4-rp07', k: 'blank', q: "I don't mind ___ (get) up early.", a: ['getting'], why: "don't mind + -ing (3C)." },
      { id: 'u4-rp08', k: 'blank', q: 'She enjoys ___ (swim).', a: ['swimming'], why: 'enjoy + -ing; swim duplica la m (3C).' },
      { id: 'u4-rp09', k: 'blank', q: 'They ___ (watch) TV right now.', a: ['are watching', "'re watching"], why: 'They → are + watching (4C).' },
      { id: 'u4-rp10', k: 'write', instr: 'Escribe la hora en inglés:', q: '7:15', a: ["It's a quarter after seven", "It's seven fifteen", 'a quarter after seven', 'seven fifteen', 'It is a quarter after seven'], show: "It's a quarter after seven.", why: '7:15 = a quarter after seven o seven fifteen (3D).' }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'u4-rp11', k: 'mc', q: 'uncle · nephew · niece · brother', o: ['niece', 'uncle', 'nephew', 'brother'], a: 'niece', why: 'niece es mujer; los demás son hombres (3A).' },
      { id: 'u4-rp12', k: 'mc', q: 'sunny · spring · cloudy · windy', o: ['spring', 'sunny', 'cloudy', 'windy'], a: 'spring', why: 'spring es una estación; los demás describen el clima (4B).' },
      { id: 'u4-rp13', k: 'mc', q: 'yoga · karate · bowling · barbecue', o: ['barbecue', 'yoga', 'karate', 'bowling'], a: 'barbecue', why: 'barbecue es una comida al aire libre; los demás son deportes (3C).' },
      { id: 'u4-rp14', k: 'mc', q: 'take a shower · get dressed · have breakfast · snowy', o: ['snowy', 'take a shower', 'get dressed', 'have breakfast'], a: 'snowy', why: 'snowy es clima; los demás son parte de la rutina (4A).' },
      { id: 'u4-rp15', k: 'mc', q: "What's the weather like? It's ___.", o: ['foggy', 'fog', 'fogging'], a: 'foggy', why: "It's + adjetivo del clima: foggy (4B)." },
      { id: 'u4-rp16', k: 'mc', q: '"Would you like to go bowling?" "___"', o: ["Yes, I'd love to.", 'Yes, I would like.', 'Yes, I love.'], a: "Yes, I'd love to.", why: "Para aceptar: Yes, I'd love to (3D)." }
    ]}
  ],
  checklist: [
    '3A · Nombro cinco parientes.',
    '3A · Escribo dos oraciones con adverbios de frecuencia.',
    '3B · Escribo una oración con also.',
    '3C · Digo dos cosas que me gusta hacer: una entre semana y otra el fin de semana.',
    '3D · Escribo tres horas del día que son importantes para mí.',
    '3D · Digo dos frases para ponerme de acuerdo en la hora con un amigo.',
    '4A · Escribo tres cosas que hago cada noche.',
    '4A · Digo tres expresiones de tiempo que empiezan con In…',
    '4C · Nombro tres cosas que se pueden hacer un fin de semana en otra ciudad.',
    '4C · Escribo una pregunta y su respuesta en presente continuo.',
    '4C · Escribo una oración negativa en presente continuo.',
    '4D · Describo dónde estoy, qué estoy haciendo y qué clima hace.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u4-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Rutina</b></td><td>wake up · get up · take a shower · get dressed · have breakfast · get home · go to bed</td></tr>
    <tr><td><b>in</b></td><td>in the morning · in the summer · in July</td></tr>
    <tr><td><b>on</b></td><td>on Monday · on Friday night · on the weekend</td></tr>
    <tr><td><b>at</b></td><td>at 6:30 · at night · at midnight · at noon</td></tr>
    <tr><td><b>from … to</b></td><td>from Monday to Friday · from 9:00 to 5:00</td></tr>
    <tr><td><b>Clima</b></td><td>What's the weather like? It's sunny / cloudy / windy / cold. It's raining.</td></tr>
    <tr><td><b>Estaciones</b></td><td>spring · summer · fall · winter</td></tr>
    <tr><td><b>Presente continuo</b></td><td>I'm reading. · She isn't working. · Are you eating? Yes, I am.</td></tr>
    <tr><td><b>Fotos</b></td><td>Here's a photo of… · In this photo, I'm… · you can see…</td></tr>
    <tr><td><b>Pronombres</b></td><td>Ana and Luis… <b>They're</b> swimming.</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 5, <i>What are you wearing?</i>, compara el presente simple con el presente continuo y trae <i>can</i> y <i>can't</i>, la ropa, los números ordinales y los pasatiempos. Antes, haz el repaso de las unidades 3 y 4 (SB p.38–39).</p>
<button class="cta next-unit" type="button" data-goto="u5-inicio">Ir a la Unidad 5</button>`,
  checklist: [
    'Cuento mi rutina diaria con los verbos de 4A y la hora.',
    'Distingo wake up y get up, go to bed y go to sleep.',
    'Uso in con partes del día, meses y estaciones.',
    'Uso on con días, on Friday night y on the weekend.',
    'Uso at con horas, at night, at noon y at midnight.',
    'Uso from… to para el inicio y el fin.',
    'Pregunto y digo qué clima hace: What\'s the weather like? It\'s sunny.',
    'Nombro las cuatro estaciones en inglés.',
    'Escucho buscando la idea principal y las palabras fuertes.',
    'Uso el presente continuo en afirmativo, negativo y preguntas.',
    'Uno consonante y vocal al hablar: What are you doing? suena "whatare".',
    'Describo una foto y uso pronombres para no repetir nombres.'
  ]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
