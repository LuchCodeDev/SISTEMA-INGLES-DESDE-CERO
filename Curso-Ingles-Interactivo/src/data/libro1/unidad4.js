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

/* ---------- Como en tu eWorkbook: 4A ---------- */
U.pages.push({
 "id": "u4-ewb-4a",
 "lesson": "eWorkbook",
 "skill": "4A · Language",
 "title": "Como en tu eWorkbook: 4A",
 "html": "<p class=\"lead\">Las mismas actividades de tu plataforma (<i>Level 1 eWorkbook</i>, Unit 4), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Esta unidad aún no la has hecho en la plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: completa con el cuadro",
   "note": "Como en la plataforma: completa con las preposiciones del cuadro.",
   "bank": [
    "at",
    "from",
    "In",
    "in",
    "On",
    "on",
    "to"
   ],
   "items": [
    {
     "id": "u4-ew001",
     "k": "drop",
     "q": "___ Saturday mornings, I usually play soccer.",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "On",
     "why": "on + día."
    },
    {
     "id": "u4-ew002",
     "k": "drop",
     "q": "The store is open ___ 9 a.m. to 7 p.m.",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "from",
     "why": "from … to."
    },
    {
     "id": "u4-ew003",
     "k": "drop",
     "q": "My birthday is ___ March.",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "in",
     "why": "in + mes."
    },
    {
     "id": "u4-ew004",
     "k": "drop",
     "q": "___ the summer, we go to the beach.",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "In",
     "why": "in + estación."
    },
    {
     "id": "u4-ew005",
     "k": "drop",
     "q": "I have English class ___ Tuesday.",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "on",
     "why": "on + día."
    },
    {
     "id": "u4-ew006",
     "k": "drop",
     "q": "We have dinner ___ seven o'clock.",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "at",
     "why": "at + hora."
    },
    {
     "id": "u4-ew007",
     "k": "drop",
     "q": "I work from Monday ___ Friday.",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "to",
     "why": "from … to."
    },
    {
     "id": "u4-ew008",
     "k": "drop",
     "q": "Do you go out ___ the weekend?",
     "o": [
      "at",
      "from",
      "In",
      "in",
      "On",
      "on",
      "to"
     ],
     "a": "on",
     "why": "on the weekend (inglés americano)."
    }
   ]
  },
  {
   "title": "2 · Grammar: el día de Lucía",
   "note": "Como en la plataforma: completa el texto con at, in, on, from o to.",
   "items": [
    {
     "id": "u4-ew009",
     "k": "blank",
     "q": "I usually get up ___ 6 a.m.",
     "a": [
      "at"
     ],
     "why": "at + hora."
    },
    {
     "id": "u4-ew010",
     "k": "blank",
     "q": "But ___ the dry season, it's light early, so I get up at 5:30.",
     "a": [
      "in"
     ],
     "why": "in + estación."
    },
    {
     "id": "u4-ew011",
     "k": "blank",
     "q": "I have breakfast ___ the morning with my mom.",
     "a": [
      "in"
     ],
     "why": "in the morning."
    },
    {
     "id": "u4-ew012",
     "k": "blank",
     "q": "I work ___ 8 a.m. to 4 p.m.",
     "a": [
      "from"
     ],
     "why": "from … to."
    },
    {
     "id": "u4-ew013",
     "k": "blank",
     "q": "I work from Monday ___ Friday.",
     "a": [
      "to"
     ],
     "why": "from … to."
    },
    {
     "id": "u4-ew014",
     "k": "blank",
     "q": "___ Fridays, I go out with my friends.",
     "a": [
      "On"
     ],
     "why": "on + día."
    },
    {
     "id": "u4-ew015",
     "k": "blank",
     "q": "We usually go to a café ___ night.",
     "a": [
      "at"
     ],
     "why": "at night."
    },
    {
     "id": "u4-ew016",
     "k": "blank",
     "q": "My favorite day is my birthday. It's ___ May 12th.",
     "a": [
      "on"
     ],
     "why": "on + fecha."
    },
    {
     "id": "u4-ew017",
     "k": "blank",
     "q": "___ the weekend, I relax at home.",
     "a": [
      "On"
     ],
     "why": "On the weekend."
    },
    {
     "id": "u4-ew018",
     "k": "blank",
     "q": "I go to bed ___ 10 p.m.",
     "a": [
      "at"
     ],
     "why": "at + hora."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: el acento",
   "note": "En la plataforma grabas tu voz. Aquí escucha: ¿qué palabra lleva acento? Después repite.",
   "items": [
    {
     "id": "u4-ew019",
     "k": "mc",
     "keepOrder": true,
     "say": "I get up at six.",
     "q": "I get up at six.",
     "o": [
      "get",
      "at",
      "six"
     ],
     "a": "six",
     "why": "La hora es la información importante."
    },
    {
     "id": "u4-ew020",
     "k": "mc",
     "keepOrder": true,
     "say": "We have lunch on Sunday.",
     "q": "We have lunch on Sunday.",
     "o": [
      "lunch",
      "on",
      "we"
     ],
     "a": "lunch",
     "why": "lunch y Sunday llevan acento."
    },
    {
     "id": "u4-ew021",
     "k": "mc",
     "keepOrder": true,
     "say": "She works in the morning.",
     "q": "She works in the morning.",
     "o": [
      "she",
      "works",
      "the"
     ],
     "a": "works",
     "why": "works y morning llevan acento."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: un día normal",
   "note": "Como en la plataforma: ordena las actividades de un día normal.",
   "items": [
    {
     "id": "u4-ew022",
     "k": "order",
     "lines": true,
     "q": "Parte 1",
     "w": [
      "get up",
      "have breakfast",
      "go to work",
      "finish work"
     ],
     "why": "En la mañana y la tarde."
    },
    {
     "id": "u4-ew023",
     "k": "order",
     "lines": true,
     "q": "Parte 2",
     "w": [
      "get home",
      "have dinner",
      "go to bed",
      "go to sleep"
     ],
     "why": "En la noche."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: ordena las letras",
   "note": "Como en la plataforma: ordena las letras para escribir la actividad.",
   "items": [
    {
     "id": "u4-ew024",
     "k": "blank",
     "q": "I (TEG SDDEERS) ___ after breakfast.",
     "a": [
      "get dressed"
     ],
     "why": "get dressed = vestirse."
    },
    {
     "id": "u4-ew025",
     "k": "blank",
     "q": "I (KATE A HOWERS) ___ in the morning.",
     "a": [
      "take a shower"
     ],
     "why": "take a shower = bañarse."
    },
    {
     "id": "u4-ew026",
     "k": "blank",
     "q": "Do you (OG OT CHLOOS) ___ by bus?",
     "a": [
      "go to school"
     ],
     "why": "go to school."
    },
    {
     "id": "u4-ew027",
     "k": "blank",
     "q": "I (VEHA CUNLH) ___ at one o'clock.",
     "a": [
      "have lunch"
     ],
     "why": "have lunch = almorzar."
    },
    {
     "id": "u4-ew028",
     "k": "blank",
     "q": "My dad (STE PU) ___ at five.",
     "a": [
      "gets up"
     ],
     "why": "get up → gets up."
    },
    {
     "id": "u4-ew029",
     "k": "blank",
     "q": "We (TEG MOHE) ___ at six.",
     "a": [
      "get home"
     ],
     "why": "get home = llegar a casa."
    },
    {
     "id": "u4-ew030",
     "k": "blank",
     "q": "I (KEWA PU) ___ at 6:30.",
     "a": [
      "wake up"
     ],
     "why": "wake up = despertarse."
    },
    {
     "id": "u4-ew031",
     "k": "blank",
     "q": "They (OG OT DBE) ___ late.",
     "a": [
      "go to bed"
     ],
     "why": "go to bed = acostarse."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 4B ---------- */
U.pages.push({
 "id": "u4-ewb-4b",
 "lesson": "eWorkbook",
 "skill": "4B · Skills",
 "title": "Como en tu eWorkbook: 4B",
 "html": "<p class=\"lead\">Dos amigos hablan del clima de Xela. Escucha la idea principal.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: ¿qué clima oyes?",
   "note": "Como en la plataforma: escucha y marca los tipos de clima que oyes.",
   "audio": {
    "label": "Weather in Xela",
    "say": [
     "How's the weather in Xela?",
     "It changes a lot! In the morning, it's often sunny, but it's cold.",
     "In the afternoon, it sometimes rains, and it can be windy.",
     "Do you like it?",
     "I love the sunny mornings, but I don't like the rain.",
     "It's never snowing, right?",
     "No, it doesn't snow. But in December, it's very cold at night!"
    ]
   },
   "items": [
    {
     "id": "u4-ew032",
     "k": "check",
     "q": "Which types of weather do you hear?",
     "o": [
      "sunny",
      "cloudy",
      "raining",
      "foggy",
      "windy"
     ],
     "a": [
      "sunny",
      "raining",
      "windy"
     ],
     "why": "sunny, rains, windy."
    }
   ]
  },
  {
   "title": "2 · Listening: ¿verdadero o falso?",
   "note": "Como en la plataforma: escucha otra vez y elige.",
   "items": [
    {
     "id": "u4-ew033",
     "k": "mc",
     "keepOrder": true,
     "q": "The weather in Xela is always the same.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "\"It changes a lot!\""
    },
    {
     "id": "u4-ew034",
     "k": "mc",
     "keepOrder": true,
     "q": "It's often sunny in the morning.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "Lo dice al principio."
    },
    {
     "id": "u4-ew035",
     "k": "mc",
     "keepOrder": true,
     "q": "It sometimes rains in the afternoon.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"it sometimes rains\"."
    },
    {
     "id": "u4-ew036",
     "k": "mc",
     "keepOrder": true,
     "q": "The speaker doesn't like the rain.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"I don't like the rain.\""
    },
    {
     "id": "u4-ew037",
     "k": "mc",
     "keepOrder": true,
     "q": "It snows in December.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "\"it doesn't snow\"."
    }
   ]
  },
  {
   "title": "3 · Listening: las palabras del clima",
   "note": "Como en la plataforma: completa las palabras del clima. La primera letra ya está.",
   "items": [
    {
     "id": "u4-ew038",
     "k": "blank",
     "q": "Take your sunglasses. It's s___.",
     "a": [
      "unny",
      "sunny"
     ],
     "show": "sunny",
     "why": "sunny = soleado."
    },
    {
     "id": "u4-ew039",
     "k": "blank",
     "q": "Take an umbrella. It's r___.",
     "a": [
      "aining",
      "raining"
     ],
     "show": "raining",
     "why": "raining = lloviendo."
    },
    {
     "id": "u4-ew040",
     "k": "blank",
     "q": "I can't see the volcano. It's f___.",
     "a": [
      "oggy",
      "foggy"
     ],
     "show": "foggy",
     "why": "foggy = con neblina."
    },
    {
     "id": "u4-ew041",
     "k": "blank",
     "q": "There's no sun today. It's c___.",
     "a": [
      "loudy",
      "cloudy"
     ],
     "show": "cloudy",
     "why": "cloudy = nublado."
    },
    {
     "id": "u4-ew042",
     "k": "blank",
     "q": "Hold your hat! It's very w___.",
     "a": [
      "indy",
      "windy"
     ],
     "show": "windy",
     "why": "windy = con viento."
    },
    {
     "id": "u4-ew043",
     "k": "blank",
     "q": "Look! In Canada it's s___. Everything is white.",
     "a": [
      "nowing",
      "snowing"
     ],
     "show": "snowing",
     "why": "snowing = nevando."
    }
   ]
  },
  {
   "title": "4 · Listening: las estaciones",
   "note": "Como en la plataforma: ordena las letras para escribir la estación.",
   "items": [
    {
     "id": "u4-ew044",
     "k": "blank",
     "q": "MERSUM → ___",
     "a": [
      "summer"
     ],
     "why": "summer = verano."
    },
    {
     "id": "u4-ew045",
     "k": "blank",
     "q": "TERWIN → ___",
     "a": [
      "winter"
     ],
     "why": "winter = invierno."
    },
    {
     "id": "u4-ew046",
     "k": "blank",
     "q": "LAFL → ___",
     "a": [
      "fall"
     ],
     "why": "fall = otoño."
    },
    {
     "id": "u4-ew047",
     "k": "blank",
     "q": "GRIPSN → ___",
     "a": [
      "spring"
     ],
     "why": "spring = primavera."
    }
   ]
  },
  {
   "title": "5 · Listening: el acento de la oración",
   "note": "En la plataforma subrayas las palabras con acento. Aquí escucha y elige el grupo de palabras con acento. Después repite.",
   "items": [
    {
     "id": "u4-ew048",
     "k": "mc",
     "say": "What's the weather like today?",
     "q": "What's the weather like today?",
     "o": [
      "weather · like · today",
      "what's · the · like",
      "the · today · what"
     ],
     "a": "weather · like · today",
     "why": "Las palabras con significado."
    },
    {
     "id": "u4-ew049",
     "k": "mc",
     "say": "It's very hot in April.",
     "q": "It's very hot in April.",
     "o": [
      "very · hot · April",
      "it's · in · very",
      "in · April · it"
     ],
     "a": "very · hot · April",
     "why": "very, hot, April."
    },
    {
     "id": "u4-ew050",
     "k": "mc",
     "say": "We have two seasons here.",
     "q": "We have two seasons here.",
     "o": [
      "two · seasons · here",
      "we · have · two",
      "have · here · we"
     ],
     "a": "two · seasons · here",
     "why": "Número y sustantivo."
    },
    {
     "id": "u4-ew051",
     "k": "mc",
     "say": "It rains a lot in June.",
     "q": "It rains a lot in June.",
     "o": [
      "rains · lot · June",
      "it · a · in",
      "a · June · it"
     ],
     "a": "rains · lot · June",
     "why": "Verbo, lot y mes."
    },
    {
     "id": "u4-ew052",
     "k": "mc",
     "say": "I don't like the cold.",
     "q": "I don't like the cold.",
     "o": [
      "don't · like · cold",
      "I · the · like",
      "the · cold · I"
     ],
     "a": "don't · like · cold",
     "why": "El negativo lleva acento."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 4C ---------- */
U.pages.push({
 "id": "u4-ewb-4c",
 "lesson": "eWorkbook",
 "skill": "4C · Language",
 "title": "Como en tu eWorkbook: 4C",
 "html": "<p class=\"lead\">El presente continuo y cómo se unen las palabras al hablar, como en tu plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: elige la opción correcta",
   "note": "Como en la plataforma: elige la forma del presente continuo.",
   "items": [
    {
     "id": "u4-ew053",
     "k": "mc",
     "q": "I ___ a great time in Antigua!",
     "o": [
      "'m having",
      "having",
      "has"
     ],
     "a": "'m having",
     "why": "I + am + -ing."
    },
    {
     "id": "u4-ew054",
     "k": "mc",
     "q": "\"Where's Pedro?\" \"He ___ his dad right now.\"",
     "o": [
      "'s helping",
      "helps",
      "are helping"
     ],
     "a": "'s helping",
     "why": "he + is + -ing."
    },
    {
     "id": "u4-ew055",
     "k": "mc",
     "q": "Look! It ___.",
     "o": [
      "'s raining",
      "rains",
      "raining"
     ],
     "a": "'s raining",
     "why": "Ahora mismo: is + -ing."
    },
    {
     "id": "u4-ew056",
     "k": "mc",
     "q": "We ___ TV at the moment.",
     "o": [
      "aren't watching",
      "don't watch",
      "isn't watching"
     ],
     "a": "aren't watching",
     "why": "we + aren't + -ing."
    },
    {
     "id": "u4-ew057",
     "k": "mc",
     "q": "___ you studying right now?",
     "o": [
      "Are",
      "Do",
      "Is"
     ],
     "a": "Are",
     "why": "Pregunta: Are you + -ing?"
    },
    {
     "id": "u4-ew058",
     "k": "mc",
     "q": "My parents ___ in Cobán this week.",
     "o": [
      "are staying",
      "is staying",
      "stay"
     ],
     "a": "are staying",
     "why": "Temporal: are + -ing."
    },
    {
     "id": "u4-ew059",
     "k": "mc",
     "q": "\"Is Ana working today?\" \"No, she ___.\"",
     "o": [
      "isn't",
      "doesn't",
      "aren't"
     ],
     "a": "isn't",
     "why": "Respuesta corta: No, she isn't."
    },
    {
     "id": "u4-ew060",
     "k": "mc",
     "q": "What ___ you doing?",
     "o": [
      "are",
      "do",
      "is"
     ],
     "a": "are",
     "why": "What are you doing?"
    },
    {
     "id": "u4-ew061",
     "k": "mc",
     "q": "The kids ___ in the park.",
     "o": [
      "are playing",
      "is playing",
      "playing"
     ],
     "a": "are playing",
     "why": "they + are + -ing."
    },
    {
     "id": "u4-ew062",
     "k": "mc",
     "q": "I ___ to music. I'm reading.",
     "o": [
      "'m not listening",
      "don't listening",
      "isn't listening"
     ],
     "a": "'m not listening",
     "why": "I'm not + -ing."
    }
   ]
  },
  {
   "title": "2 · Grammar: ordena las palabras",
   "note": "Como en la plataforma: toca las palabras en orden.",
   "items": [
    {
     "id": "u4-ew063",
     "k": "order",
     "w": [
      "We",
      "are",
      "sitting",
      "in the park",
      "now",
      "."
     ],
     "why": "are + -ing."
    },
    {
     "id": "u4-ew064",
     "k": "order",
     "w": [
      "They",
      "aren't",
      "working",
      "this week",
      "."
     ],
     "why": "aren't + -ing."
    },
    {
     "id": "u4-ew065",
     "k": "order",
     "w": [
      "Is",
      "she",
      "cooking",
      "dinner",
      "?"
     ],
     "why": "Pregunta: Is + she + -ing."
    },
    {
     "id": "u4-ew066",
     "k": "order",
     "w": [
      "I",
      "'m",
      "reading",
      "a good book",
      "."
     ],
     "why": "I'm + -ing."
    },
    {
     "id": "u4-ew067",
     "k": "order",
     "w": [
      "What",
      "are",
      "you",
      "doing",
      "?"
     ],
     "why": "What + are + you + -ing."
    },
    {
     "id": "u4-ew068",
     "k": "order",
     "w": [
      "My brother",
      "is",
      "studying",
      "in Xela",
      "this year",
      "."
     ],
     "why": "Algo temporal."
    },
    {
     "id": "u4-ew069",
     "k": "order",
     "w": [
      "Are",
      "they",
      "playing",
      "soccer",
      "?"
     ],
     "why": "Are + they + -ing."
    },
    {
     "id": "u4-ew070",
     "k": "order",
     "w": [
      "It",
      "isn't",
      "raining",
      "today",
      "."
     ],
     "why": "isn't + -ing."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: las palabras que se unen",
   "note": "En la plataforma subrayas las palabras que se unen. Aquí escucha y elige qué palabras se unen (consonante + vocal). Después repite.",
   "items": [
    {
     "id": "u4-ew071",
     "k": "mc",
     "say": "What are you doing?",
     "q": "What are you doing?",
     "o": [
      "What are",
      "you doing",
      "are you"
     ],
     "a": "What are",
     "why": "\"Wha-tare\": t + a."
    },
    {
     "id": "u4-ew072",
     "k": "mc",
     "say": "I'm working at home.",
     "q": "I'm working at home.",
     "o": [
      "working at",
      "I'm working",
      "at home"
     ],
     "a": "working at",
     "why": "\"workin-gat\": g + a."
    },
    {
     "id": "u4-ew073",
     "k": "mc",
     "say": "She's eating an apple.",
     "q": "She's eating an apple.",
     "o": [
      "eating an",
      "She's eating",
      "apple"
     ],
     "a": "eating an",
     "why": "\"eatin-gan\"."
    },
    {
     "id": "u4-ew074",
     "k": "mc",
     "say": "Are they in Antigua?",
     "q": "Are they in Antigua?",
     "o": [
      "in Antigua",
      "Are they",
      "they in"
     ],
     "a": "in Antigua",
     "why": "\"i-nAntigua\": n + A."
    }
   ]
  },
  {
   "title": "4 · Grammar: ¿qué están haciendo?",
   "note": "En la plataforma describes a las personas de un dibujo. Aquí escribe la oración en presente continuo.",
   "items": [
    {
     "id": "u4-ew075",
     "k": "write",
     "q": "Ana / read / a book",
     "a": [
      "Ana is reading a book",
      "Ana's reading a book"
     ],
     "show": "Ana is reading a book.",
     "why": "is + -ing."
    },
    {
     "id": "u4-ew076",
     "k": "write",
     "q": "the children / play / soccer",
     "a": [
      "The children are playing soccer"
     ],
     "show": "The children are playing soccer.",
     "why": "are + -ing."
    },
    {
     "id": "u4-ew077",
     "k": "write",
     "q": "my dad / cook / dinner",
     "a": [
      "My dad is cooking dinner",
      "My dad's cooking dinner"
     ],
     "show": "My dad is cooking dinner.",
     "why": "is + -ing."
    },
    {
     "id": "u4-ew078",
     "k": "write",
     "q": "Luis and Rosa / dance",
     "a": [
      "Luis and Rosa are dancing"
     ],
     "show": "Luis and Rosa are dancing.",
     "why": "are + -ing."
    },
    {
     "id": "u4-ew079",
     "k": "write",
     "q": "the dog / sleep",
     "a": [
      "The dog is sleeping",
      "The dog's sleeping"
     ],
     "show": "The dog is sleeping.",
     "why": "is + -ing."
    },
    {
     "id": "u4-ew080",
     "k": "write",
     "q": "I / not / watch / TV",
     "a": [
      "I'm not watching TV",
      "I am not watching TV"
     ],
     "show": "I'm not watching TV.",
     "why": "I'm not + -ing."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 4D ---------- */
U.pages.push({
 "id": "u4-ewb-4d",
 "lesson": "eWorkbook",
 "skill": "4D · Skills",
 "title": "Como en tu eWorkbook: 4D",
 "html": "<p class=\"lead\">Pablo describe una foto en un correo para su amiga Rosa.</p>\n<div class=\"email\">\n  <div class=\"ehead\"><b>To:</b> Rosa<br><b>Subject:</b> Hello from Panajachel!</div>\n  <div class=\"ebody\"><p>Hi Rosa,</p><p>How are you? I'm having a great time at the language school in Panajachel. The weather is sunny, but (1) ___ 's cold at night.</p><p>Classes start at 8 a.m., and (2) ___ finish at noon. My teacher is Sra. Ajú. (3) ___ 's very funny. In the afternoon, I go kayaking with my friend Tom. I really like (4) ___!</p><p>In this photo, Tom and I are on the lake. On the left, you can see the volcanoes. Can you see (5) ___? They're beautiful!</p><p>Do you want to meet when I get home? Call (6) ___ soon!</p><p>Love,<br>Pablo</p></div>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Writing: los pronombres",
   "note": "Como en la plataforma: completa los espacios (1)–(6) con el pronombre correcto.",
   "items": [
    {
     "id": "u4-ew081",
     "k": "blank",
     "q": "(1) The weather is sunny, but ___'s cold at night.",
     "a": [
      "it"
     ],
     "why": "the weather → it."
    },
    {
     "id": "u4-ew082",
     "k": "blank",
     "q": "(2) Classes start at 8 a.m., and ___ finish at noon.",
     "a": [
      "they"
     ],
     "why": "classes → they."
    },
    {
     "id": "u4-ew083",
     "k": "blank",
     "q": "(3) My teacher is Sra. Ajú. ___'s very funny.",
     "a": [
      "She"
     ],
     "why": "Sra. Ajú → she."
    },
    {
     "id": "u4-ew084",
     "k": "blank",
     "q": "(4) I go kayaking with Tom. I really like ___!",
     "a": [
      "it",
      "him"
     ],
     "show": "it",
     "why": "kayaking → it (o Tom → him)."
    },
    {
     "id": "u4-ew085",
     "k": "blank",
     "q": "(5) Can you see ___? They're beautiful!",
     "a": [
      "them"
     ],
     "why": "the volcanoes → them."
    },
    {
     "id": "u4-ew086",
     "k": "blank",
     "q": "(6) Call ___ soon!",
     "a": [
      "me"
     ],
     "why": "Pablo → me."
    }
   ]
  },
  {
   "title": "2 · Writing: el orden del correo",
   "note": "Como en la plataforma: ordena lo que hace Pablo en su correo.",
   "items": [
    {
     "id": "u4-ew087",
     "k": "order",
     "lines": true,
     "w": [
      "asks a friendly question",
      "talks about the weather",
      "describes his routine",
      "describes a photo"
     ],
     "why": "¿Cómo estás? → clima → rutina → foto."
    }
   ]
  },
  {
   "title": "3 · Writing: describir una foto",
   "note": "Como en la plataforma: completa con la palabra correcta.",
   "items": [
    {
     "id": "u4-ew088",
     "k": "blank",
     "q": "___ this photo, we're at the lake.",
     "a": [
      "In"
     ],
     "why": "In this photo."
    },
    {
     "id": "u4-ew089",
     "k": "blank",
     "q": "This is a photo ___ my family.",
     "a": [
      "of"
     ],
     "why": "a photo of."
    },
    {
     "id": "u4-ew090",
     "k": "blank",
     "q": "On the ___, you can see my mom. (izquierda)",
     "a": [
      "left"
     ],
     "why": "on the left."
    },
    {
     "id": "u4-ew091",
     "k": "blank",
     "q": "My brother is ___ the right.",
     "a": [
      "on"
     ],
     "why": "on the right."
    },
    {
     "id": "u4-ew092",
     "k": "blank",
     "q": "___ the background, there are mountains.",
     "a": [
      "In"
     ],
     "why": "In the background = al fondo."
    },
    {
     "id": "u4-ew093",
     "k": "blank",
     "q": "This is ___ house. (mi)",
     "a": [
      "my"
     ],
     "why": "my house."
    }
   ]
  },
  {
   "title": "4 · Writing: tu correo",
   "note": "En la plataforma escribes un correo desde un campamento deportivo. Aquí elige la mejor opción; después escribe tu correo en tu cuaderno.",
   "items": [
    {
     "id": "u4-ew094",
     "k": "mc",
     "q": "Mi hermano juega fútbol. ___ is very good.",
     "o": [
      "He",
      "Him",
      "His"
     ],
     "a": "He",
     "why": "Sujeto: he."
    },
    {
     "id": "u4-ew095",
     "k": "mc",
     "q": "Classes are fun. I love ___!",
     "o": [
      "them",
      "they",
      "their"
     ],
     "a": "them",
     "why": "Después del verbo: them."
    },
    {
     "id": "u4-ew096",
     "k": "mc",
     "q": "Para describir tu foto:",
     "o": [
      "In this photo, we are playing basketball.",
      "This photo we play basketball.",
      "In this photo, we playing basketball."
     ],
     "a": "In this photo, we are playing basketball.",
     "why": "In this photo + presente continuo."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 4 ---------- */
U.pages.push({
 "id": "u4-ewb-rev",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 4",
 "title": "Como en tu eWorkbook: Review 4",
 "html": "<p class=\"lead\">La doctora Morales habla del sueño. Las dos actividades usan el mismo audio.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: ¿de qué habla?",
   "note": "Como en la plataforma: escucha y marca las cosas de las que habla la doctora.",
   "audio": {
    "label": "Podcast: Sleep",
    "say": [
     "Today, Dr. Morales talks about sleep. Doctor, do teenagers get enough sleep?",
     "No. Most teenagers sleep only six or seven hours, but they need about nine hours.",
     "Why is that?",
     "Many teenagers use a computer or watch TV in bed. That is bad for sleep.",
     "What can they do?",
     "Don't eat a big dinner late at night, and don't have coffee after lunch. Take a warm bath before bed. And go to bed at the same time every day."
    ]
   },
   "items": [
    {
     "id": "u4-ew097",
     "k": "check",
     "q": "What does Dr. Morales talk about? (1)",
     "o": [
      "teenagers",
      "using a computer",
      "doing yoga",
      "watching TV"
     ],
     "a": [
      "teenagers",
      "using a computer",
      "watching TV"
     ],
     "why": "No habla de yoga."
    },
    {
     "id": "u4-ew098",
     "k": "check",
     "q": "What does Dr. Morales talk about? (2)",
     "o": [
      "dinner",
      "breakfast",
      "taking a bath",
      "taking a shower"
     ],
     "a": [
      "dinner",
      "taking a bath"
     ],
     "why": "No habla del desayuno ni de la ducha."
    }
   ]
  },
  {
   "title": "2 · Listening: ¿lo dice?",
   "note": "Como en la plataforma: escucha otra vez. ¿La doctora dice esto? Elige Yes o No.",
   "items": [
    {
     "id": "u4-ew099",
     "k": "mc",
     "keepOrder": true,
     "q": "Most teenagers don't get enough sleep.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Duermen seis o siete horas."
    },
    {
     "id": "u4-ew100",
     "k": "mc",
     "keepOrder": true,
     "q": "Teenagers need about seven hours of sleep.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "Necesitan unas nueve."
    },
    {
     "id": "u4-ew101",
     "k": "mc",
     "keepOrder": true,
     "q": "Using a computer in bed is bad for sleep.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "\"That is bad for sleep.\""
    },
    {
     "id": "u4-ew102",
     "k": "mc",
     "keepOrder": true,
     "q": "Coffee in the morning is bad for sleep.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "Dice: no tomar café después del almuerzo."
    },
    {
     "id": "u4-ew103",
     "k": "mc",
     "keepOrder": true,
     "q": "Don't eat a big dinner late at night.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Lo recomienda."
    },
    {
     "id": "u4-ew104",
     "k": "mc",
     "keepOrder": true,
     "q": "A cold shower helps you sleep.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "Recomienda un baño tibio."
    },
    {
     "id": "u4-ew105",
     "k": "mc",
     "keepOrder": true,
     "q": "Go to bed at the same time every day.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Lo recomienda."
    },
    {
     "id": "u4-ew106",
     "k": "mc",
     "keepOrder": true,
     "q": "Teenagers sleep more on weekends.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "No lo dice."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 4 (lectura) ---------- */
U.pages.push({
 "id": "u4-ewb-rev-r",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 4",
 "title": "Como en tu eWorkbook: Review 4 (lectura)",
 "html": "<p class=\"lead\">Andrés escribe un blog sobre el clima en Guatemala y en Canadá.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">From Guatemala to Canada</div>\n  <p><span class=\"en\" data-n=\"A\">Hi! I'm Andrés. I'm from Guatemala, but I'm studying in Canada this year. Life here is very different!</span><span class=\"en\" data-n=\"B\">In Guatemala, we have two seasons: the dry season and the wet season. In Canada, there are four: spring, summer, fall, and winter.</span><span class=\"en\" data-n=\"C\">Right now it's January, and it's snowing! It's very cold – minus fifteen degrees. In Guatemala, it's usually warm and sunny in January.</span><span class=\"en\" data-n=\"D\">I'm wearing a big coat, a hat, and gloves every day. In Guatemala, I only wear a jacket at night.</span><span class=\"en\" data-n=\"E\">My Canadian friends are very nice. On weekends, we go ice skating. I'm not very good, but it's fun!</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: los encabezados",
   "note": "Como en la plataforma: une cada encabezado con su párrafo (A–E).",
   "items": [
    {
     "id": "u4-ew107",
     "k": "mc",
     "keepOrder": true,
     "q": "Two seasons or four?",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "B",
     "why": "Habla de las estaciones."
    },
    {
     "id": "u4-ew108",
     "k": "mc",
     "keepOrder": true,
     "q": "Different weather, different clothes",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "D",
     "why": "Abrigo, gorro, guantes."
    },
    {
     "id": "u4-ew109",
     "k": "mc",
     "keepOrder": true,
     "q": "A new life in another country",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "A",
     "why": "Se presenta."
    },
    {
     "id": "u4-ew110",
     "k": "mc",
     "keepOrder": true,
     "q": "Weekends with new friends",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "E",
     "why": "Patinaje con amigos."
    },
    {
     "id": "u4-ew111",
     "k": "mc",
     "keepOrder": true,
     "q": "Snow in January",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "C",
     "why": "\"it's snowing!\""
    }
   ]
  },
  {
   "title": "2 · Reading: las oraciones verdaderas",
   "note": "Como en la plataforma: marca las oraciones verdaderas.",
   "items": [
    {
     "id": "u4-ew112",
     "k": "check",
     "q": "Which sentences are true? (1)",
     "o": [
      "Andrés is a student in Canada.",
      "Canada has two seasons.",
      "It's snowing in January."
     ],
     "a": [
      "Andrés is a student in Canada.",
      "It's snowing in January."
     ],
     "why": "Canadá tiene cuatro estaciones."
    },
    {
     "id": "u4-ew113",
     "k": "check",
     "q": "Which sentences are true? (2)",
     "o": [
      "In Guatemala, Andrés wears a coat every day.",
      "Andrés goes ice skating on weekends.",
      "Andrés is very good at ice skating."
     ],
     "a": [
      "Andrés goes ice skating on weekends."
     ],
     "why": "Solo una chaqueta de noche; no es muy bueno."
    }
   ]
  },
  {
   "title": "3 · Reading: clima y estaciones",
   "note": "En la plataforma marcas las palabras del clima y las estaciones. Aquí elige las que están en el blog.",
   "items": [
    {
     "id": "u4-ew114",
     "k": "check",
     "q": "Which weather words are in the blog?",
     "o": [
      "snowing",
      "cold",
      "foggy",
      "warm",
      "sunny"
     ],
     "a": [
      "snowing",
      "cold",
      "warm",
      "sunny"
     ],
     "why": "foggy no aparece."
    },
    {
     "id": "u4-ew115",
     "k": "check",
     "q": "Which seasons are in the blog?",
     "o": [
      "dry season",
      "wet season",
      "spring",
      "fall",
      "winter"
     ],
     "a": [
      "dry season",
      "wet season",
      "spring",
      "fall",
      "winter"
     ],
     "why": "Están todas en el párrafo B."
    }
   ]
  }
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
