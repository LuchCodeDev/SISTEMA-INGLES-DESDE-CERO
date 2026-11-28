/* =========================================================
   Libro 1 · Unidad 3 · People in my life
   Student's Book p.22–29 · Workbook p.134–139
   ========================================================= */
(function(){
var U = { n: 3, title: 'People in my life', es: 'Las personas de mi vida', color: '#F5A524', sb: 'p.22–29', wb: 'p.134–139', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u3-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de tu familia, decir con qué frecuencia haces las cosas, contar lo que te gusta y lo que no, decir la hora y hacer planes: invitar a alguien y aceptar o rechazar una invitación con amabilidad.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Adverbios y expresiones de frecuencia</li><li><i>love, like, hate, enjoy, don't mind</i> + sustantivo o forma -ing</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>La familia</li><li>Actividades (2)</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Acento de la oración</li><li>Formas -ing</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Leer buscando un dato (scanning)</li><li><i>also</i> y <i>too</i></li><li>Hacer planes</li><li>Aceptar o rechazar una invitación</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">3A</span><span class="lt"><b>Time together</b><span>Tiempo juntos</span></span><span class="lp">SB p.22</span></div>
    <div class="lesson"><span class="lc">3B</span><span class="lt"><b>A new group</b><span>Un grupo nuevo</span></span><span class="lp">SB p.24</span></div>
    <div class="lesson"><span class="lc">3C</span><span class="lt"><b>Opposites attract</b><span>Los opuestos se atraen</span></span><span class="lp">SB p.26</span></div>
    <div class="lesson"><span class="lc">3D</span><span class="lt"><b>A night out</b><span>Una salida de noche</span></span><span class="lp">SB p.28</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso de unidades anteriores que vas a usar</div>
    <ul>
      <li><b>El presente simple</b> (2A y 2C): los adverbios de frecuencia van con él. <i>I often cook. How often do you…?</i></li>
      <li><b>El posesivo 's</b> (1C): para explicar la familia. <i>My uncle is my father's brother.</i></li>
      <li><b>Actividades (1)</b> (2B): <i>play tennis, go running</i>. Ahora aprendes más.</li>
      <li><b>El acento de la oración</b> (1C): ahora con <i>always, never, once a week</i>.</li>
      <li><b>La hora</b> (2B): <i>six thirty, seven o'clock</i>. En 3D aprendes a decirla completa.</li>
    </ul>
  </div>`
});

/* ---------- 3A La familia ---------- */
U.pages.push({
  id: 'u3-familia', lesson: '3A', skill: 'Vocabulario', title: 'La familia',
  html: `
<p class="lead">En 3A lees sobre una familia de cuatro generaciones que se reúne una vez al año (SB p.22). En Vocabulary practice (SB p.96) completas un árbol familiar con estas palabras.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Hombre</th><th>Mujer</th><th>Los dos (plural)</th></tr></thead>
  <tbody>
    <tr><td><span class="en">grandfather</span><span class="es">abuelo</span></td><td><span class="en">grandmother</span><span class="es">abuela</span></td><td><span class="en">grandparents</span><span class="es">abuelos</span></td></tr>
    <tr><td><span class="en">father</span><span class="es">padre</span></td><td><span class="en">mother</span><span class="es">madre</span></td><td><span class="en">parents</span><span class="es">padres</span></td></tr>
    <tr><td><span class="en">son</span><span class="es">hijo</span></td><td><span class="en">daughter</span><span class="es">hija</span></td><td><span class="en">children</span><span class="es">hijos</span></td></tr>
    <tr><td><span class="en">grandson</span><span class="es">nieto</span></td><td><span class="en">granddaughter</span><span class="es">nieta</span></td><td><span class="en">grandchildren</span><span class="es">nietos</span></td></tr>
    <tr><td><span class="en">brother</span><span class="es">hermano</span></td><td><span class="en">sister</span><span class="es">hermana</span></td><td></td></tr>
    <tr><td><span class="en">husband</span><span class="es">esposo</span></td><td><span class="en">wife</span><span class="es">esposa</span></td><td></td></tr>
    <tr><td><span class="en">uncle</span><span class="es">tío</span></td><td><span class="en">aunt</span><span class="es">tía</span></td><td></td></tr>
    <tr><td><span class="en">nephew</span><span class="es">sobrino</span></td><td><span class="en">niece</span><span class="es">sobrina</span></td><td></td></tr>
    <tr><td colspan="2"><span class="en">cousin</span><span class="es">primo o prima: es la misma palabra para los dos</span></td><td><span class="en">cousins</span><span class="es">primos</span></td></tr>
  </tbody>
</table></div>

<h3>La familia política: in-laws</h3>
<p>Para la familia de tu esposo o esposa se agrega <b>-in-law</b> (literalmente "por ley").</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Hombre</th><th>Mujer</th></tr></thead>
  <tbody>
    <tr><td><span class="en">father-in-law</span><span class="es">suegro</span></td><td><span class="en">mother-in-law</span><span class="es">suegra</span></td></tr>
    <tr><td><span class="en">son-in-law</span><span class="es">yerno</span></td><td><span class="en">daughter-in-law</span><span class="es">nuera</span></td></tr>
    <tr><td><span class="en">brother-in-law</span><span class="es">cuñado</span></td><td><span class="en">sister-in-law</span><span class="es">cuñada</span></td></tr>
  </tbody>
</table></div>
<p><span class="en">my in-laws</span> = mis suegros (la familia de mi pareja).</p>

<div class="note err"><div class="nt">parents no es "parientes"</div>
  <p><b>parents</b> = papá y mamá. Para decir "parientes" se usa <b>relatives</b>, palabra que aparece en 3C: <span class="en">visit relatives</span>.</p>
  <div class="pair"><span class="wrong"><span>All my parents live in Guatemala. (todos mis parientes)</span></span><span class="right">All my relatives live in Guatemala.</span></div>
</div>

<h3>Explicar quién es quién</h3>
<div class="note rev"><div class="nt">Repaso · Unidad 1, lección 1C</div><p>Con el posesivo <b>'s</b> explicas cualquier relación: dueño + 's + persona.</p></div>
<ul class="ex-list">
  <li><span class="en">My uncle is my father's brother.</span><span class="es">Mi tío es el hermano de mi papá.</span></li>
  <li><span class="en">My cousin is my aunt's son.</span><span class="es">Mi primo es el hijo de mi tía.</span></li>
  <li><span class="en">My father-in-law is my wife's father.</span><span class="es">Mi suegro es el papá de mi esposa.</span></li>
  <li><span class="en">My grandchildren are my children's children.</span><span class="es">Mis nietos son los hijos de mis hijos.</span></li>
</ul>
<div class="note tip"><div class="nt">children es irregular</div><p>Es el plural de <i>child</i>, como viste en 1C: <span class="en">the children's toys</span>. Por eso con <i>'s</i> se escribe <b>children's</b>.</p></div>`
});

/* ---------- 3A Adverbios y expresiones de frecuencia ---------- */
U.pages.push({
  id: 'u3-frecuencia', lesson: '3A', skill: 'Gramática', title: 'Adverbios y expresiones de frecuencia',
  html: `
<p class="lead">Para decir <b>con qué frecuencia</b> haces algo usas adverbios (<i>always, never…</i>) o expresiones (<i>once a week, every day</i>). Se usan con el presente simple que viste en la Unidad 2.</p>

<h3>Los adverbios: de 100% a 0%</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Adverbio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td class="num">100%</td><td><span class="en">always</span></td><td>siempre</td></tr>
    <tr><td class="num">↓</td><td><span class="en">usually</span></td><td>normalmente, por lo general</td></tr>
    <tr><td class="num">↓</td><td><span class="en">often</span></td><td>seguido, con frecuencia</td></tr>
    <tr><td class="num">↓</td><td><span class="en">sometimes</span></td><td>a veces</td></tr>
    <tr><td class="num">↓</td><td><span class="en">hardly ever</span></td><td>casi nunca</td></tr>
    <tr><td class="num">0%</td><td><span class="en">never</span></td><td>nunca</td></tr>
  </tbody>
</table></div>

<h3>¿Dónde van?</h3>
<div class="formula"><span class="lbl">Con verbos</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">adverbio</span><span class="op">+</span><span class="f">verbo</span></div>
<ul class="ex-list">
  <li><span class="en">I often cook dinner for my family.</span><span class="es">Seguido cocino la cena para mi familia.</span></li>
  <li><span class="en">My uncle never drinks coffee.</span><span class="es">Mi tío nunca toma café.</span></li>
  <li><span class="en">We usually eat lunch with my grandparents on Sundays.</span><span class="es">Normalmente almorzamos con mis abuelos los domingos.</span></li>
</ul>
<div class="formula"><span class="lbl">Con be</span><span class="f">Sujeto</span><span class="op">+</span><span class="f">be</span><span class="op">+</span><span class="f k">adverbio</span></div>
<ul class="ex-list">
  <li><span class="en">My sister is always late.</span><span class="es">Mi hermana siempre llega tarde.</span></li>
  <li><span class="en">My cousins are hardly ever at home.</span><span class="es">Mis primos casi nunca están en casa.</span></li>
</ul>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>Always I visit my parents on Sundays.</span></span><span class="right">I always visit my parents on Sundays.</span></div>
  <div class="pair"><span class="wrong"><span>I visit always my parents.</span></span><span class="right">I always visit my parents.</span></div>
  <div class="pair"><span class="wrong"><span>She never is late.</span></span><span class="right">She's never late.</span></div>
  <p>En español decimos "Siempre visito…" con el adverbio al principio. En inglés va justo <b>antes del verbo</b>, o <b>después de be</b>.</p>
</div>

<h3>Expresiones de frecuencia</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Expresión</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">once a day</span></td><td>una vez al día</td></tr>
    <tr><td><span class="en">twice a week</span></td><td>dos veces por semana</td></tr>
    <tr><td><span class="en">three times a month</span></td><td>tres veces al mes</td></tr>
    <tr><td><span class="en">four times a year</span></td><td>cuatro veces al año</td></tr>
    <tr><td><span class="en">every day</span> · <span class="en">every week</span> · <span class="en">every evening</span></td><td>todos los días · todas las semanas · todas las noches</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">once, twice y times</div>
  <p><b>once</b> = una vez. <b>twice</b> = dos veces. Desde tres se usa <b>times</b>: three times, four times…</p>
  <p>La <b>a</b> significa "por" o "al": <i>twice a week</i> = dos veces por semana.</p>
</div>
<p>Estas expresiones normalmente van <b>al final</b> de la oración. A veces van al principio, con coma.</p>
<ul class="ex-list">
  <li><span class="en">I see my nephew three times a month.</span><span class="es">Veo a mi sobrino tres veces al mes.</span></li>
  <li><span class="en">Once a year, we have a big family party.</span><span class="es">Una vez al año hacemos una gran fiesta familiar.</span></li>
</ul>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I call my mom every days.</span></span><span class="right">I call my mom every day.</span></div>
  <div class="pair"><span class="wrong"><span>We go to the beach once time a year.</span></span><span class="right">We go to the beach once a year.</span></div>
  <div class="pair"><span class="wrong"><span>She cooks three times week.</span></span><span class="right">She cooks three times a week.</span></div>
  <div class="pair"><span class="wrong"><span>I twice a month visit my aunt.</span></span><span class="right">I visit my aunt twice a month.</span></div>
</div>

<h3>Preguntar: How often…?</h3>
<div class="formula"><span class="f k">How often</span><span class="op">+</span><span class="f">do / does</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo</span><span class="op">?</span></div>
<ul class="ex-list">
  <li><span class="en">How often do you see your cousins? Once a month.</span><span class="es">¿Cada cuánto ves a tus primos? Una vez al mes.</span></li>
  <li><span class="en">How often does your brother cook? He hardly ever cooks!</span><span class="es">¿Cada cuánto cocina tu hermano? ¡Casi nunca!</span></li>
</ul>
<div class="note rev"><div class="nt">Repaso · Unidad 2, lección 2C</div><p>Es la misma pregunta con <i>do / does</i> que ya conoces, con <b>How often</b> al principio.</p></div>`
});

/* ---------- 3A Pronunciación: acento ---------- */
U.pages.push({
  id: 'u3-pron-acento', lesson: '3A', skill: 'Pronunciación', title: 'Acento de la oración con la frecuencia',
  html: `
<p class="lead">En 1C aprendiste que las palabras importantes se dicen más fuerte. En 3A (SB p.23, ejercicio 7) el libro muestra que los adverbios y las expresiones de frecuencia <b>también llevan acento</b>, porque dan la información clave.</p>
<div class="note rev"><div class="nt">Repaso · Unidad 1, lección 1C</div><p>Fuertes: sustantivos, verbos principales, adjetivos y palabras de pregunta. Débiles: <i>a, the, my, to</i>.</p></div>
<p>Escucha y repite. Las palabras en negrita se dicen fuerte:</p>
<ul class="ex-list stress">
  <li><span class="en">I <b>often</b> <b>cook</b> <b>dinner</b>.</span></li>
  <li><span class="en">My <b>sister</b>'s <b>always</b> <b>late</b>.</span></li>
  <li><span class="en">We <b>never</b> <b>watch</b> <b>TV</b>.</span></li>
  <li><span class="en">They <b>eat</b> <b>out</b> <b>twice</b> a <b>month</b>.</span></li>
  <li><span class="en">I <b>visit</b> my <b>aunt</b> <b>every</b> <b>week</b>.</span></li>
</ul>
<div class="note tip"><div class="nt">Copia el ritmo</div><p>Las palabras pequeñas (<i>a, my</i>) van rápidas y suaves, con el sonido /ə/ que viste en 2B. Así suenas más natural.</p></div>`
});

/* ---------- 3B Lectura: scanning ---------- */
U.pages.push({
  id: 'u3-lectura', lesson: '3B', skill: 'Lectura', title: 'Leer buscando un dato: scanning',
  html: `
<p class="lead">En 3B lees una página web de clubes para conocer gente nueva en tu ciudad (SB p.25). La destreza es <b>scanning</b>: leer rápido buscando solo la información que necesitas.</p>

<h3>Destreza: scanning a text</h3>
<ol>
  <li><b>Decide qué buscas:</b> un día, una hora, un nombre o un lugar.</li>
  <li><b>Pasa la vista rápido</b> por el texto. No lo leas todo.</li>
  <li><b>Cuando encuentres el dato</b>, lee solo esa parte con atención.</li>
</ol>
<p>Lo haces todos los días en español: cuando buscas la hora de tu programa en la guía de TV o la hora de salida de un bus en un horario. Después, el libro te pide leer otra vez con detalle (ejercicio 3).</p>

<h3>Practica: busca el dato</h3>
<p>Lee las preguntas primero. Luego busca cada respuesta en el texto, sin leerlo todo.</p>
<div class="reading">
  <div class="rtitle">Clubs in your town</div>
  <p><b>BIKE CLUB</b> <span class="en">We go bike riding every Sunday morning.</span> <span class="en">We usually start at 8 a.m. in the park, and we finish at about noon.</span> <b>DANCE CLUB</b> <span class="en">Do you love dancing?</span> <span class="en">We meet on Friday evenings at 7:30.</span> <span class="en">We also go dancing at a club once a month.</span> <b>YOGA CLUB</b> <span class="en">We do yoga in the park three times a week: on Mondays, Wednesdays, and Fridays at 6 a.m.</span> <span class="en">Beginners are welcome, too!</span> <b>VOLLEYBALL CLUB</b> <span class="en">We play volleyball on the beach every Saturday afternoon.</span> <span class="en">We sometimes have a barbecue after the game.</span></p>
</div>
<div class="gloss">
  <span><b>town</b> pueblo, ciudad pequeña</span>
  <span><b>morning</b> mañana</span>
  <span><b>noon</b> mediodía</span>
  <span><b>meet</b> reunirse</span>
  <span><b>beginners</b> principiantes</span>
  <span><b>welcome</b> bienvenidos</span>
  <span><b>beach</b> playa</span>
  <span><b>afternoon</b> tarde</span>
  <span><b>game</b> partido</span>
</div>
<div data-sets></div>
<div class="note tip"><div class="nt">En tu libro</div><p>Usa la misma estrategia con la página de clubes de SB p.25 y con los anuncios de vacaciones de WB p.135.</p></div>`,
  sets: [
    { title: '¿Encontraste el dato?', note: 'Busca rápido en el texto. No lo leas todo.', items: [
      { id: 'u3-r1', k: 'mc', q: 'Which club meets on Friday evenings?', o: ['Bike Club', 'Dance Club', 'Yoga Club'], a: 'Dance Club', why: 'Busca "Friday": "We meet on Friday evenings at 7:30." Es el Dance Club.' },
      { id: 'u3-r2', k: 'mc', q: 'What time does the Yoga Club start?', o: ['6 a.m.', '8 a.m.', '7:30'], a: '6 a.m.', why: 'Busca "Yoga": "…on Mondays, Wednesdays, and Fridays at 6 a.m."' },
      { id: 'u3-r3', k: 'mc', q: 'How often does the Yoga Club meet?', o: ['once a week', 'twice a week', 'three times a week'], a: 'three times a week', why: '"We do yoga in the park three times a week."' },
      { id: 'u3-r4', k: 'mc', q: 'Which club sometimes has a barbecue?', o: ['Volleyball Club', 'Bike Club', 'Dance Club'], a: 'Volleyball Club', why: '"We sometimes have a barbecue after the game."' },
      { id: 'u3-r5', k: 'write', instr: '¿Qué día se reúne el Bike Club? Escribe el día en inglés.', a: ['Sunday', 'on Sunday', 'Sundays', 'every Sunday', 'Sunday morning', 'every Sunday morning'], show: 'Sunday', why: '"We go bike riding every Sunday morning." Recuerda: los días van con mayúscula.' }
    ]}
  ]
});

/* ---------- 3B also y too ---------- */
U.pages.push({
  id: 'u3-also-too', lesson: '3B', skill: 'Lectura', title: '<i>also</i> y <i>too</i>',
  html: `
<p class="lead">El Text builder de 3B (SB p.24) explica <b>also</b> y <b>too</b>. Los dos significan "también" y sirven para agregar información, pero van en lugares distintos.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Dónde va</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>also</b></td><td>antes del verbo principal</td><td><span class="en">I play the guitar, and I also sing.</span><span class="es">Toco la guitarra y también canto.</span></td></tr>
    <tr><td><b>also</b></td><td>después de <i>be</i></td><td><span class="en">My aunt is a teacher, and she's also a writer.</span><span class="es">Mi tía es maestra y también escritora.</span></td></tr>
    <tr><td><b>too</b></td><td>al final de la oración, con coma antes</td><td><span class="en">I like yoga, and I like karate, too.</span><span class="es">Me gusta el yoga y también el karate.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">La coma</div><p>Antes de <b>too</b> va coma. Antes de <b>also</b>, no.</p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I too play the violin.</span></span><span class="right">I also play the violin. / I play the violin, too.</span></div>
  <div class="pair"><span class="wrong"><span>We also are busy.</span></span><span class="right">We're also busy.</span></div>
  <div class="pair"><span class="wrong"><span>She likes dancing, also.</span></span><span class="right">She likes dancing, too.</span></div>
</div>
<p>Es la misma regla de posición que <i>always</i> o <i>never</i>: antes del verbo, después de <i>be</i>.</p>`
});

/* ---------- 3C Actividades (2) ---------- */
U.pages.push({
  id: 'u3-actividades', lesson: '3C', skill: 'Vocabulario', title: 'Actividades (2)',
  html: `
<p class="lead">Más actividades de tiempo libre (SB p.26 y Vocabulary practice p.97). Cada una va con su verbo fijo: <b>do, play, go, have, visit</b> o <b>walk</b>. Apréndelas como frases completas.</p>
<h3>Con do</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">do karate</span><span class="es">hacer karate</span></div>
  <div class="vcard"><span class="en">do yoga</span><span class="es">hacer yoga</span></div>
</div>
<h3>Con play</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">play golf</span><span class="es">jugar golf</span></div>
  <div class="vcard"><span class="en">play volleyball</span><span class="es">jugar voleibol</span></div>
  <div class="vcard"><span class="en">play the violin</span><span class="es">tocar el violín</span></div>
</div>
<h3>Con go</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">go bowling</span><span class="es">ir al boliche</span></div>
  <div class="vcard"><span class="en">go bike riding</span><span class="es">salir en bicicleta</span></div>
  <div class="vcard"><span class="en">go dancing</span><span class="es">ir a bailar</span></div>
  <div class="vcard"><span class="en">go shopping</span><span class="es">ir de compras</span></div>
  <div class="vcard"><span class="en">go swimming</span><span class="es">ir a nadar</span></div>
</div>
<h3>Con have, visit y walk</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">have a barbecue</span><span class="es">hacer una carne asada</span></div>
  <div class="vcard"><span class="en">have a picnic</span><span class="es">hacer un día de campo</span></div>
  <div class="vcard"><span class="en">visit a museum</span><span class="es">visitar un museo</span></div>
  <div class="vcard"><span class="en">visit a gallery</span><span class="es">visitar una galería</span></div>
  <div class="vcard"><span class="en">visit relatives</span><span class="es">visitar a los parientes</span></div>
  <div class="vcard"><span class="en">walk the dog</span><span class="es">pasear al perro</span></div>
</div>
<h3>En SB p.26, ejercicio 1</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">go on vacation</span><span class="es">ir de vacaciones</span></div>
  <div class="vcard"><span class="en">play sports</span><span class="es">hacer deporte</span></div>
  <div class="vcard"><span class="en">play computer games</span><span class="es">jugar videojuegos</span></div>
  <div class="vcard"><span class="en">relax at home</span><span class="es">descansar en casa</span></div>
</div>
<div class="note rev"><div class="nt">Repaso · Unidad 2, lección 2B</div>
  <p>Ya conoces <i>play tennis, play the guitar, go running</i>. Las mismas reglas sirven aquí:</p>
  <p><b>play + deporte</b>, sin <i>the</i>: play golf. <b>play the + instrumento</b>: play the violin.</p>
</div>
<div class="note imp"><div class="nt">go + -ing</div>
  <p>Muchas actividades van con <b>go + verbo con -ing</b>, sin <i>to</i>: go bowling, go dancing, go swimming, go shopping.</p>
  <div class="pair"><span class="wrong"><span>I go to swimming on Saturdays.</span></span><span class="right">I go swimming on Saturdays.</span></div>
</div>`
});

/* ---------- 3C love, like, hate, enjoy, don't mind ---------- */
U.pages.push({
  id: 'u3-gustos', lesson: '3C', skill: 'Gramática', title: '<i>love, like, hate, enjoy, don\'t mind</i> + sustantivo o -ing',
  html: `
<p class="lead">En 3C, Cara y Chris son una pareja con gustos muy distintos (SB p.26). Para decir qué te gusta y qué no, usas estos verbos. Después va un <b>sustantivo</b> o un <b>verbo con -ing</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Español</th><th>Sentido</th></tr></thead>
  <tbody>
    <tr><td><span class="en">love</span></td><td>encantar</td><td>positivo</td></tr>
    <tr><td><span class="en">like</span></td><td>gustar</td><td>positivo</td></tr>
    <tr><td><span class="en">enjoy</span></td><td>disfrutar</td><td>positivo</td></tr>
    <tr><td><span class="en">don't mind</span></td><td>no me molesta, me da igual</td><td>neutral</td></tr>
    <tr><td><span class="en">don't like</span> · <span class="en">don't enjoy</span></td><td>no me gusta, no disfruto</td><td>negativo</td></tr>
    <tr><td><span class="en">hate</span></td><td>odiar, detestar</td><td>negativo</td></tr>
  </tbody>
</table></div>

<div class="formula"><span class="lbl">Con sustantivo</span><span class="f">Sujeto</span><span class="op">+</span><span class="f">love / like…</span><span class="op">+</span><span class="f k">sustantivo</span></div>
<div class="formula"><span class="lbl">Con verbo</span><span class="f">Sujeto</span><span class="op">+</span><span class="f">love / like…</span><span class="op">+</span><span class="f k">verbo + -ing</span></div>
<ul class="ex-list">
  <li><span class="en">I love music. I love listening to music.</span><span class="es">Me encanta la música. Me encanta escuchar música.</span></li>
  <li><span class="en">My dad enjoys golf. He enjoys playing golf.</span><span class="es">Mi papá disfruta el golf. Disfruta jugar golf.</span></li>
  <li><span class="en">I don't mind dogs. I don't mind walking the dog.</span><span class="es">No me molestan los perros. No me molesta pasear al perro.</span></li>
  <li><span class="en">My sister hates shopping.</span><span class="es">Mi hermana odia ir de compras.</span></li>
</ul>
<div class="note err"><div class="nt">-ing, no el verbo base</div>
  <div class="pair"><span class="wrong"><span>I like cook.</span></span><span class="right">I like cooking.</span></div>
  <div class="pair"><span class="wrong"><span>She enjoys to dance.</span></span><span class="right">She enjoys dancing.</span></div>
  <div class="pair"><span class="wrong"><span>I hate be late.</span></span><span class="right">I hate being late.</span></div>
  <p>En español decimos "me gusta cocinar" con el infinitivo. En inglés, después de estos verbos va <b>-ing</b>.</p>
</div>
<div class="note tip"><div class="nt">Una nota del libro</div><p>Grammar practice (SB p.81) aclara que después de <i>love, like</i> y <i>hate</i> también se puede usar <i>to</i> + verbo. En esta unidad practica la forma con -ing, que sirve con todos.</p></div>
<div class="note rev"><div class="nt">Repaso · Unidad 2, lecciones 2A y 2C</div>
  <p>Con he / she / it el verbo lleva -s: <span class="en">She loves reading.</span> <span class="en">He doesn't mind cooking.</span></p>
  <p>Preguntas: <span class="en">Do you like dancing? Yes, I do.</span> <span class="en">Does he enjoy his job? No, he doesn't.</span></p>
</div>

<h3>Cómo se escribe la forma -ing</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Regla</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>La mayoría: <b>+ ing</b></td><td>play → playing · read → reading · cook → cooking · go → going</td></tr>
    <tr><td>Termina en consonante + <b>e</b>: quita la e y <b>+ ing</b></td><td>dance → dancing · ride → riding · live → living</td></tr>
    <tr><td>Excepción</td><td>be → <b>being</b></td></tr>
    <tr><td>Una sílaba con vocal + consonante: <b>duplica</b> la consonante</td><td>swim → swimming · run → running · shop → shopping · sit → sitting</td></tr>
  </tbody>
</table></div>`
});

/* ---------- 3C Pronunciación: -ing ---------- */
U.pages.push({
  id: 'u3-pron-ing', lesson: '3C', skill: 'Pronunciación', title: 'Las formas -ing',
  html: `
<p class="lead">La terminación <b>-ing</b> suena /ɪŋ/ (SB p.27, ejercicio 5): una <i>i</i> corta y un sonido nasal, como la <i>n</i> de "tengo". La <b>g</b> final no se pronuncia fuerte.</p>
<div class="vgrid">
  <div class="vcard"><span class="en">dancing</span><span class="es">bailar</span></div>
  <div class="vcard"><span class="en">swimming</span><span class="es">nadar</span></div>
  <div class="vcard"><span class="en">cooking</span><span class="es">cocinar</span></div>
  <div class="vcard"><span class="en">shopping</span><span class="es">ir de compras</span></div>
  <div class="vcard"><span class="en">walking</span><span class="es">caminar</span></div>
  <div class="vcard"><span class="en">going</span><span class="es">ir</span></div>
  <div class="vcard"><span class="en">doing</span><span class="es">hacer</span></div>
  <div class="vcard"><span class="en">being</span><span class="es">ser, estar</span></div>
</div>
<div class="note err"><div class="nt">No digas "in-g"</div><p>Un error típico es pronunciar la g al final, como en "gato". Termina la palabra en la nariz: <i>danc-ing</i> suena casi "dáncin".</p></div>
<h3>Practica en voz alta</h3>
<ul class="ex-list">
  <li><span class="en">I enjoy dancing.</span><span class="es">Disfruto bailar.</span></li>
  <li><span class="en">She doesn't mind cooking.</span><span class="es">A ella no le molesta cocinar.</span></li>
  <li><span class="en">We love going swimming.</span><span class="es">Nos encanta ir a nadar.</span></li>
  <li><span class="en">He hates shopping.</span><span class="es">Él odia ir de compras.</span></li>
</ul>`
});

/* ---------- 3D Decir la hora ---------- */
U.pages.push({
  id: 'u3-hora', lesson: '3D', skill: 'Habla', title: 'Decir la hora',
  html: `
<p class="lead">La lección 3D empieza con relojes (SB p.28, ejercicio 1). En la Unidad 2 viste <i>six thirty</i> y <i>seven o'clock</i>; aquí aprendes todas las formas.</p>
<div class="formula"><span class="f k">What time is it?</span><span class="op">→</span><span class="f">It's</span><span class="op">+</span><span class="f">la hora</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Hora</th><th>En inglés</th><th>Literalmente</th></tr></thead>
  <tbody>
    <tr><td class="num">7:00</td><td><span class="en">It's seven o'clock.</span></td><td>las siete en punto</td></tr>
    <tr><td class="num">7:05</td><td><span class="en">It's five after seven.</span></td><td>cinco después de las siete</td></tr>
    <tr><td class="num">7:08</td><td><span class="en">It's eight minutes after seven.</span></td><td>ocho minutos después de las siete</td></tr>
    <tr><td class="num">7:15</td><td><span class="en">It's a quarter after seven.</span></td><td>un cuarto después de las siete</td></tr>
    <tr><td class="num">7:20</td><td><span class="en">It's twenty after seven.</span></td><td>veinte después de las siete</td></tr>
    <tr><td class="num">7:30</td><td><span class="en">It's seven thirty.</span></td><td>siete treinta</td></tr>
    <tr><td class="num">7:35</td><td><span class="en">It's twenty-five to eight.</span></td><td>veinticinco para las ocho</td></tr>
    <tr><td class="num">7:45</td><td><span class="en">It's a quarter to eight.</span></td><td>un cuarto para las ocho</td></tr>
    <tr><td class="num">7:50</td><td><span class="en">It's ten to eight.</span></td><td>diez para las ocho</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Las reglas</div>
  <p><b>1.</b> Del minuto 1 al 30: minutos + <b>after</b> + la hora.</p>
  <p><b>2.</b> Del minuto 31 al 59: los minutos que faltan + <b>to</b> + la hora siguiente. Es como "diez para las ocho".</p>
  <p><b>3.</b> 15 minutos = <b>a quarter</b>. A las y media se dice la hora + <b>thirty</b>.</p>
  <p><b>4.</b> Si los minutos no son 5, 10, 15, 20 o 25, agrega <b>minutes</b>: <i>eight minutes after seven</i>.</p>
</div>
<div class="note rev"><div class="nt">Repaso · Unidad 2, lección 2B</div><p>Para decir <i>a</i> qué hora pasa algo, usa <b>at</b>: <span class="en">The movie starts at a quarter to eight.</span></p></div>`
});

/* ---------- 3D Hacer planes ---------- */
U.pages.push({
  id: 'u3-planes', lesson: '3D', skill: 'Habla', title: 'Hacer planes',
  html: `
<p class="lead">En 3D, unos amigos quieren salir de noche y tienen que ponerse de acuerdo en qué hacer y a qué hora. El cuadro Conversation builder (SB p.29) te da las frases.</p>

<h3>Sugerir una actividad</h3>
<ul class="ex-list">
  <li><span class="en">Would you like to go bowling?</span><span class="es">¿Te gustaría ir al boliche?</span></li>
  <li><span class="en">Do you want to see a movie?</span><span class="es">¿Quieres ver una película?</span></li>
  <li><span class="en">How about having dinner on Friday?</span><span class="es">¿Qué tal si cenamos el viernes?</span></li>
  <li><span class="en">How about we have dinner on Friday?</span><span class="es">Lo mismo, de otra forma.</span></li>
  <li><span class="en">Let's go together.</span><span class="es">Vamos juntos.</span></li>
  <li><span class="en">Do you have plans after work?</span><span class="es">¿Tienes planes después del trabajo?</span></li>
  <li><span class="en">Are you free for lunch on Monday?</span><span class="es">¿Estás libre para almorzar el lunes?</span></li>
</ul>
<div class="note imp"><div class="nt">Dos detalles</div>
  <p><b>Would you like to…?</b> es más educado que <b>Do you want to…?</b> Después de los dos va el verbo base: <i>Would you like to go…?</i></p>
  <p>Después de <b>How about</b> va un verbo con <b>-ing</b>, como en 3C: <i>How about going swimming?</i></p>
</div>

<h3>Ponerse de acuerdo en la hora</h3>
<ul class="ex-list">
  <li><span class="en">What time is good for you?</span><span class="es">¿A qué hora te queda bien?</span></li>
  <li><span class="en">Let's say 7 p.m.</span><span class="es">Digamos a las 7 de la noche.</span></li>
  <li><span class="en">How about we meet tomorrow at six?</span><span class="es">¿Qué tal si nos vemos mañana a las seis?</span></li>
  <li><span class="en">About eight?</span><span class="es">¿Como a las ocho?</span></li>
  <li><span class="en">Can we go at 6:30?</span><span class="es">¿Podemos ir a las 6:30?</span></li>
</ul>

<h3>Lugares para salir (SB p.29, ejercicio 8)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">the movies</span><span class="es">el cine</span></div>
  <div class="vcard"><span class="en">bowling alley</span><span class="es">boliche</span></div>
  <div class="vcard"><span class="en">café</span><span class="es">cafetería</span></div>
  <div class="vcard"><span class="en">restaurant</span><span class="es">restaurante</span></div>
  <div class="vcard"><span class="en">shopping center</span><span class="es">centro comercial</span></div>
  <div class="vcard"><span class="en">museum</span><span class="es">museo</span></div>
  <div class="vcard"><span class="en">gallery</span><span class="es">galería</span></div>
  <div class="vcard"><span class="en">gym</span><span class="es">gimnasio</span></div>
</div>

<h3>Conversación modelo</h3>
<div class="dialog" data-dlg="dlg-u3-planes">
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Hi, Rubén! Do you have plans after work on Friday?</span><span class="es">¡Hola, Rubén! ¿Tienes planes el viernes después del trabajo?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">No, I don't. Why?</span><span class="es">No. ¿Por qué?</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Would you like to go bowling?</span><span class="es">¿Te gustaría ir al boliche?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Sure. I love bowling! What time is good for you?</span><span class="es">Claro. ¡Me encanta el boliche! ¿A qué hora te queda bien?</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">How about we meet at the bowling alley at seven?</span><span class="es">¿Qué tal si nos vemos en el boliche a las siete?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Can we go at a quarter after seven? I finish work at six thirty.</span><span class="es">¿Podemos ir a las siete y cuarto? Salgo del trabajo a las seis y media.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">OK. Let's say seven fifteen.</span><span class="es">Está bien. Digamos a las siete y cuarto.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-u3-planes">Escuchar toda la conversación</button>`
});

/* ---------- 3D Aceptar o rechazar ---------- */
U.pages.push({
  id: 'u3-invitaciones', lesson: '3D', skill: 'Habla', title: 'Aceptar o rechazar una invitación',
  html: `
<p class="lead">Cuando aceptas o rechazas una invitación, lo importante es <b>ser amable</b> (cuadro Skill, SB p.29).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Aceptar: con entusiasmo</th><th>Rechazar: explica por qué y discúlpate</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Sure. I love dancing!</span><span class="es">Claro. ¡Me encanta bailar!</span></td><td><span class="en">I'd really love to, but I'm busy tonight.</span><span class="es">Me encantaría, pero esta noche estoy ocupado.</span></td></tr>
    <tr><td><span class="en">Yes, I'd love to.</span><span class="es">Sí, me encantaría.</span></td><td><span class="en">Tonight? I'm sorry, I can't.</span><span class="es">¿Esta noche? Lo siento, no puedo.</span></td></tr>
    <tr><td><span class="en">Cool!</span><span class="es">¡Genial!</span></td><td><span class="en">How about another day?</span><span class="es">¿Qué tal otro día?</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">La entonación</div><p>Para aceptar, la voz suena alegre y con energía. Para rechazar, más suave, como disculpándote. Un "No." seco suena grosero, aunque las palabras sean correctas.</p></div>
<div class="note tip"><div class="nt">I'd love to</div><p>Es una frase fija que significa "me encantaría". Úsala tal cual, para aceptar o antes de <i>but</i> para rechazar.</p></div>

<h3>Tres mini conversaciones</h3>
<div class="dialog" data-dlg="dlg-u3-inv">
  <div class="dl"><span class="who">Luis</span><span class="says"><span class="en">Do you want to go swimming on Saturday?</span><span class="es">¿Quieres ir a nadar el sábado?</span></span></div>
  <div class="dl"><span class="who">Sara</span><span class="says"><span class="en">Cool! What time?</span><span class="es">¡Genial! ¿A qué hora? (acepta)</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Would you like to have lunch with me tomorrow?</span><span class="es">¿Te gustaría almorzar conmigo mañana?</span></span></div>
  <div class="dl"><span class="who">Tom</span><span class="says"><span class="en">I'd really love to, but I'm busy tomorrow. How about Thursday?</span><span class="es">Me encantaría, pero mañana estoy ocupado. ¿Qué tal el jueves? (rechaza)</span></span></div>
  <div class="dl"><span class="who">Eva</span><span class="says"><span class="en">How about visiting the museum tonight?</span><span class="es">¿Qué tal si visitamos el museo esta noche?</span></span></div>
  <div class="dl"><span class="who">Max</span><span class="says"><span class="en">Tonight? I'm sorry, I can't. I visit my grandmother on Tuesday evenings.</span><span class="es">¿Esta noche? Lo siento, no puedo. Los martes en la noche visito a mi abuela. (rechaza)</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-u3-inv">Escuchar las tres</button>`
});

/* ---------- Retos y palabras nuevas ---------- */
U.pages.push({
  id: 'u3-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos en una sola tabla.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">3A</span><span class="lt"><b>Tu árbol familiar</b><span>Dibújalo. Elige cinco personas y escribe una oración sobre cada una: <i>My aunt Rosa often cooks for us.</i></span></span><span class="lp">SB p.23</span></div>
  <div class="lesson"><span class="lc">3B</span><span class="lt"><b>Un club</b><span>Describe un club en el que estás ahora o en el que estabas de niño: qué hace, cada cuánto se reúne y dónde.</span></span><span class="lp">SB p.25</span></div>
  <div class="lesson"><span class="lc">3C</span><span class="lt"><b>Gustos de alguien que conoces</b><span>Escribe qué le encanta, qué le gusta y qué odia hacer.</span></span><span class="lp">SB p.27</span></div>
  <div class="lesson"><span class="lc">3D</span><span class="lt"><b>Tus noches entre semana</b><span>¿Cada cuánto sales en la noche entre semana? Describe lo que haces normalmente.</span></span><span class="lp">SB p.29</span></div>
</div>

<h3>Verbos nuevos de la Unidad 3</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>he / she / it</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">love</span></td><td>loves</td><td>encantar, amar</td></tr>
    <tr><td><span class="en">enjoy</span></td><td>enjoys</td><td>disfrutar</td></tr>
    <tr><td><span class="en">hate</span></td><td>hates</td><td>odiar</td></tr>
    <tr><td><span class="en">don't mind</span></td><td>doesn't mind</td><td>no molestar, dar igual</td></tr>
    <tr><td><span class="en">visit</span></td><td>visits</td><td>visitar</td></tr>
    <tr><td><span class="en">join</span></td><td>joins</td><td>unirse a (un club o grupo)</td></tr>
    <tr><td><span class="en">sing</span></td><td>sings</td><td>cantar</td></tr>
    <tr><td><span class="en">swim</span></td><td>swims</td><td>nadar</td></tr>
    <tr><td><span class="en">dance</span></td><td>dances</td><td>bailar</td></tr>
    <tr><td><span class="en">walk (the dog)</span></td><td>walks</td><td>pasear (al perro)</td></tr>
    <tr><td><span class="en">accept</span></td><td>accepts</td><td>aceptar</td></tr>
    <tr><td><span class="en">decline</span></td><td>declines</td><td>rechazar con amabilidad</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Verbos de la Unidad 2 que vuelven</div><p><i>like, do, go, have, play, meet, see, cook, relax</i> (banco de verbos de la Unidad 2). Ahora los usas con adverbios de frecuencia y con -ing: <i>I often go swimming. I like cooking.</i></p></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u3-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: frecuencia y gustos',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Adverbios de frecuencia: el orden', items: [
      { id: 'u3-g01', k: 'mc', instr: '¿Cuál es correcta?', o: ['I always eat breakfast at home.', 'Always I eat breakfast at home.', 'I eat always breakfast at home.'], a: 'I always eat breakfast at home.', why: 'El adverbio va justo antes del verbo principal (eat).' },
      { id: 'u3-g02', k: 'mc', instr: '¿Cuál es correcta?', o: ["She's never late.", 'She never is late.', 'Never she is late.'], a: "She's never late.", why: 'Con be, el adverbio va después: She is never late.' },
      { id: 'u3-g03', k: 'write', instr: 'Pon el adverbio en su lugar y escribe la oración:', q: 'My cousin visits us. (often)', a: ['My cousin often visits us'], show: 'My cousin often visits us.', why: 'often va antes del verbo visits.' },
      { id: 'u3-g04', k: 'write', instr: 'Pon el adverbio en su lugar y escribe la oración:', q: 'My parents are busy. (usually)', a: ['My parents are usually busy', "My parents're usually busy"], show: 'My parents are usually busy.', why: 'Con be, el adverbio va después: are usually.' },
      { id: 'u3-g05', k: 'write', instr: 'Pon el adverbio en su lugar y escribe la oración:', q: 'We eat out on Sundays. (sometimes)', a: ['We sometimes eat out on Sundays', 'Sometimes we eat out on Sundays'], show: 'We sometimes eat out on Sundays.', why: 'La posición normal es antes del verbo: We sometimes eat out.' },
      { id: 'u3-g06', k: 'mc', instr: '"Casi nunca tomo café."', o: ['I hardly ever drink coffee.', 'I never hardly drink coffee.', 'I drink hardly ever coffee.'], a: 'I hardly ever drink coffee.', why: 'hardly ever = casi nunca, y va antes del verbo.' }
    ]},
    { title: 'B. Expresiones de frecuencia y How often', items: [
      { id: 'u3-g07', k: 'blank', q: 'I go to the gym three ___ a week.', a: ['times'], why: 'Desde tres se usa times: three times a week.' },
      { id: 'u3-g08', k: 'blank', q: 'We visit my grandparents ___ a month. (dos veces)', a: ['twice'], why: 'Dos veces = twice.' },
      { id: 'u3-g09', k: 'blank', q: 'My uncle calls me ___ a week. (una vez)', a: ['once'], why: 'Una vez = once.' },
      { id: 'u3-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ['I read every days.', 'I read every day.', 'I read every the day.'], a: 'I read every day.', why: 'Después de every va el singular: every day.' },
      { id: 'u3-g11', k: 'mc', instr: '¿Cuál es correcta?', o: ['She sees her aunt four times a year.', 'She sees her aunt four times year.', 'She four times a year sees her aunt.'], a: 'She sees her aunt four times a year.', why: 'La expresión lleva a y va al final de la oración.' },
      { id: 'u3-g12', k: 'write', instr: 'Escribe la pregunta con How often:', q: 'you / see / your cousins', a: ['How often do you see your cousins'], show: 'How often do you see your cousins?', why: 'How often + do + you + verbo base.' },
      { id: 'u3-g13', k: 'write', instr: 'Escribe la pregunta con How often:', q: 'your sister / cook', a: ['How often does your sister cook'], show: 'How often does your sister cook?', why: 'Your sister = she, así que va does y el verbo sin -s.' }
    ]},
    { title: 'C. love, like, enjoy, don\'t mind, hate + -ing', note: 'Escribe el verbo con -ing.', items: [
      { id: 'u3-g14', k: 'blank', q: 'I love ___ (read).', a: ['reading'], why: 'read + ing = reading.' },
      { id: 'u3-g15', k: 'blank', q: 'My brother enjoys ___ (swim).', a: ['swimming'], why: 'swim es de una sílaba con vocal + consonante: se duplica la m.' },
      { id: 'u3-g16', k: 'blank', q: "She doesn't mind ___ (cook).", a: ['cooking'], why: 'cook + ing = cooking.' },
      { id: 'u3-g17', k: 'blank', q: 'They hate ___ (be) late.', a: ['being'], why: 'be es la excepción: being, sin quitar nada.' },
      { id: 'u3-g18', k: 'blank', q: 'Do you like ___ (dance)?', a: ['dancing'], why: 'dance termina en e: se quita y se agrega -ing.' },
      { id: 'u3-g19', k: 'mc', instr: '¿Cuál es correcta?', o: ['I enjoy to play golf.', 'I enjoy playing golf.', 'I enjoy play golf.'], a: 'I enjoy playing golf.', why: 'Después de enjoy va -ing.' },
      { id: 'u3-g20', k: 'mc', instr: '"No me molesta pasear al perro."', o: ["I don't mind walking the dog.", "I don't like walking the dog.", 'I hate walking the dog.'], a: "I don't mind walking the dog.", why: "don't mind es neutral: no me molesta." },
      { id: 'u3-g21', k: 'write', instr: 'Escribe en inglés:', q: 'A ella le encanta ir de compras.', a: ['She loves going shopping', 'She loves shopping'], show: 'She loves going shopping.', why: 'She → loves (con -s) + going shopping. El sujeto en inglés es la persona.' }
    ]},
    { title: 'D. Ortografía de -ing', items: [
      { id: 'u3-g22', k: 'mc', q: 'run →', o: ['runing', 'running', 'runeing'], a: 'running', why: 'Una sílaba con vocal + consonante: se duplica la n.' },
      { id: 'u3-g23', k: 'mc', q: 'ride →', o: ['rideing', 'riding', 'ridding'], a: 'riding', why: 'Termina en e: se quita la e.' },
      { id: 'u3-g24', k: 'mc', q: 'play →', o: ['playing', 'plaing', 'playying'], a: 'playing', why: 'La mayoría solo agrega -ing.' },
      { id: 'u3-g25', k: 'mc', q: 'sit →', o: ['siting', 'sitting', 'sitteing'], a: 'sitting', why: 'Una sílaba con vocal + consonante: se duplica la t.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario y comunicación ---------- */
U.pages.push({
  id: 'u3-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: familia, actividades, hora y planes',
  html: `<p class="lead">Vocabulario, also y too, la hora y las frases para hacer planes. Usa los botones de audio en los ejercicios para escuchar.</p><div data-sets></div>`,
  sets: [
    { title: 'A. La familia', items: [
      { id: 'u3-v01', k: 'mc', q: "My mother's brother is my ___.", o: ['uncle', 'cousin', 'nephew'], a: 'uncle', why: 'El hermano de tu mamá es tu tío: uncle.' },
      { id: 'u3-v02', k: 'mc', q: "My sister's daughter is my ___.", o: ['niece', 'aunt', 'granddaughter'], a: 'niece', why: 'La hija de tu hermana es tu sobrina: niece.' },
      { id: 'u3-v03', k: 'mc', q: "My wife's father is my ___.", o: ['father-in-law', 'grandfather', 'brother-in-law'], a: 'father-in-law', why: 'El papá de tu esposa es tu suegro: father-in-law.' },
      { id: 'u3-v04', k: 'write', instr: 'Traduce al inglés:', q: 'primos', a: ['cousins', 'my cousins'], why: 'primo o prima = cousin; en plural, cousins.' },
      { id: 'u3-v05', k: 'write', instr: 'Traduce al inglés:', q: 'abuelos', a: ['grandparents', 'my grandparents'], why: 'abuelos = grandparents.' },
      { id: 'u3-v06', k: 'mc', instr: '"parents" significa…', o: ['padres (papá y mamá)', 'parientes', 'abuelos'], a: 'padres (papá y mamá)', why: 'parents = padres. Parientes = relatives.' }
    ]},
    { title: 'B. Actividades (2)', note: 'Elige el verbo que va con la actividad.', items: [
      { id: 'u3-v07', k: 'mc', q: '___ yoga', o: ['do', 'play', 'go'], a: 'do', why: 'do yoga, do karate.' },
      { id: 'u3-v08', k: 'mc', q: '___ volleyball', o: ['do', 'play', 'have'], a: 'play', why: 'play + deporte: play volleyball.' },
      { id: 'u3-v09', k: 'mc', q: '___ bowling', o: ['go', 'play', 'have'], a: 'go', why: 'go + -ing: go bowling.' },
      { id: 'u3-v10', k: 'mc', q: '___ a picnic', o: ['have', 'do', 'visit'], a: 'have', why: 'have a picnic, have a barbecue.' },
      { id: 'u3-v11', k: 'mc', q: '___ relatives', o: ['visit', 'play', 'go'], a: 'visit', why: 'visit relatives, visit a museum.' },
      { id: 'u3-v12', k: 'mc', q: 'My son plays ___ violin.', o: ['the', 'a', '(nada)'], a: 'the', why: 'play the + instrumento.' }
    ]},
    { title: 'C. also y too', items: [
      { id: 'u3-v13', k: 'mc', q: 'I like golf, and I like tennis, ___.', o: ['also', 'too'], a: 'too', why: 'Al final de la oración, con coma: too.' },
      { id: 'u3-v14', k: 'mc', q: 'She sings, and she ___ plays the piano.', o: ['also', 'too'], a: 'also', why: 'Antes del verbo: also.' },
      { id: 'u3-v15', k: 'mc', instr: '¿Cuál es correcta?', o: ["We're also students.", 'We also are students.', "We're students also."], a: "We're also students.", why: 'Con be, also va después: We are also students.' },
      { id: 'u3-v16', k: 'mc', instr: '¿Cuál es correcta?', o: ['He also walks the dog.', 'He walks also the dog.', 'He walks the dog, also.'], a: 'He also walks the dog.', why: 'also va antes del verbo principal (walks).' }
    ]},
    { title: 'D. La hora', items: [
      { id: 'u3-v17', k: 'listen', instr: 'Escucha y escribe la hora con números (por ejemplo, 9:15).', say: "It's a quarter to eight.", a: ['7:45', '07:45'], show: '7:45', why: 'a quarter to eight = un cuarto para las ocho = 7:45.' },
      { id: 'u3-v18', k: 'listen', instr: 'Escucha y escribe la hora con números.', say: "It's twenty after six.", a: ['6:20', '06:20'], show: '6:20', why: 'twenty after six = veinte después de las seis = 6:20.' },
      { id: 'u3-v19', k: 'listen', instr: 'Escucha y escribe la hora con números.', say: "It's ten to nine.", a: ['8:50', '08:50'], show: '8:50', why: 'ten to nine = diez para las nueve = 8:50.' },
      { id: 'u3-v20', k: 'mc', instr: '¿Cómo se dice 2:30?', o: ["It's two thirty.", "It's thirty two.", "It's a quarter to two."], a: "It's two thirty.", why: 'A las y media: la hora + thirty.' },
      { id: 'u3-v21', k: 'mc', instr: '¿Cómo se dice 5:05?', o: ["It's five after five.", "It's five to five.", "It's five o'clock."], a: "It's five after five.", why: 'Cinco minutos después de las cinco: five after five.' }
    ]},
    { title: 'E. Planes e invitaciones', items: [
      { id: 'u3-v22', k: 'mc', instr: 'Para invitar de forma educada dices…', o: ['Would you like to go to the movies?', 'You go to the movies?', 'Go to the movies!'], a: 'Would you like to go to the movies?', why: 'Would you like to…? es la forma más educada.' },
      { id: 'u3-v23', k: 'mc', instr: 'Te invitan y no puedes ir. ¿Qué respuesta es amable?', o: ['No.', "I'd really love to, but I'm busy tonight.", "I don't want."], a: "I'd really love to, but I'm busy tonight.", why: 'Al rechazar, explica por qué y suena amable.' },
      { id: 'u3-v24', k: 'mc', instr: 'Para aceptar con entusiasmo dices…', o: ["Yes, I'd love to!", 'OK, if you want.', 'Maybe.'], a: "Yes, I'd love to!", why: 'Al aceptar, muestra entusiasmo.' },
      { id: 'u3-v25', k: 'mc', q: 'How about ___ dinner on Friday?', o: ['having', 'have', 'to have'], a: 'having', why: 'Después de How about va -ing (o How about we have…).' },
      { id: 'u3-v26', k: 'mc', instr: '¿Qué pregunta sirve para acordar la hora?', o: ['What time is good for you?', 'How often do you go out?', 'Where are you from?'], a: 'What time is good for you?', why: 'What time is good for you? = ¿A qué hora te queda bien?' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3A ---------- */
U.pages.push({
  id: 'u3-wb-3a', lesson: 'eWorkbook', skill: '3A · WB p.134', title: 'Como en tu eWorkbook: 3A',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de tu eWorkbook (Workbook p.134). Al lado de cada parte va tu nota en la plataforma. En 3A bajaste mucho: 0% al ordenar oraciones y 17% en la conversación con frecuencia.</p>
<div class="note rev"><div class="nt">Recuerda (3A)</div><p>Los adverbios (<i>always, usually, often, sometimes, never</i>) van <b>antes del verbo</b> o <b>después de be</b>. Las expresiones (<i>once a week, twice a month, every day</i>) van <b>al final</b>.</p></div>
<div data-sets></div>`,
  sets: [
    { title: 'A. Ordena las palabras', note: 'Como WB 3A, ejercicio 1. En la plataforma: 0%.', items: [
      { id: 'u3-w01', k: 'write', instr: 'Ordena las palabras para formar la oración:', q: 'always / late / is / my brother', a: ['My brother is always late'], show: 'My brother is always late.', why: 'Con be, el adverbio va después: is always.' },
      { id: 'u3-w02', k: 'write', instr: 'Ordena las palabras para formar la oración:', q: 'twice a week / the gym / goes to / she', a: ['She goes to the gym twice a week'], show: 'She goes to the gym twice a week.', why: 'La expresión de frecuencia va al final.' },
      { id: 'u3-w03', k: 'write', instr: 'Ordena las palabras para formar la oración:', q: 'never / meat / eat / I', a: ['I never eat meat'], show: 'I never eat meat.', why: 'never va antes del verbo principal.' },
      { id: 'u3-w04', k: 'write', instr: 'Ordena las palabras para formar la oración:', q: 'usually / we / dinner / have / at seven', a: ['We usually have dinner at seven'], show: 'We usually have dinner at seven.', why: 'usually antes del verbo: usually have.' },
      { id: 'u3-w05', k: 'write', instr: 'Ordena las palabras para formar la oración:', q: 'my grandparents / once a month / visit / I', a: ['I visit my grandparents once a month', 'Once a month I visit my grandparents', 'Once a month, I visit my grandparents'], show: 'I visit my grandparents once a month.', why: 'once a month va al final (o al inicio).' }
    ]},
    { title: 'B. Completa con frecuencia', note: 'Como WB 3A, ejercicio 2. En la plataforma: 17%.', items: [
      { id: 'u3-w06', k: 'blank', q: '"How ___ do you see your cousins?" "Every weekend."', a: ['often'], why: 'How often…? pregunta la frecuencia.' },
      { id: 'u3-w07', k: 'blank', q: 'I go to the movies ___ a month. (dos veces)', a: ['twice'], why: 'dos veces = twice.' },
      { id: 'u3-w08', k: 'blank', q: 'We eat out ___ a week. (una vez)', a: ['once'], why: 'una vez = once.' },
      { id: 'u3-w09', k: 'blank', q: 'I play soccer three ___ a week.', a: ['times'], why: 'Desde tres: three times, four times…' },
      { id: 'u3-w10', k: 'blank', q: 'I ___ watch TV in the morning. I hate it! (nunca)', a: ['never'], why: 'nunca = never.' },
      { id: 'u3-w11', k: 'blank', q: 'She ___ gets up at six. (normalmente)', a: ['usually'], why: 'normalmente = usually.' },
      { id: 'u3-w12', k: 'blank', q: 'I see my best friend ___ day. (cada)', a: ['every'], why: 'every day = todos los días.' }
    ]},
    { title: 'C. La familia', note: 'Como WB 3A, ejercicios 3 y 4. En la plataforma: 33% en completar las palabras.', items: [
      { id: 'u3-w13', k: 'mc', q: "My mother's sister is my ___.", o: ['aunt', 'niece', 'cousin'], a: 'aunt', why: 'La hermana de tu mamá es tu tía: aunt.' },
      { id: 'u3-w14', k: 'mc', q: "My brother's son is my ___.", o: ['nephew', 'uncle', 'cousin'], a: 'nephew', why: 'El hijo de tu hermano es tu sobrino: nephew.' },
      { id: 'u3-w15', k: 'mc', q: "My wife's mother is my ___.", o: ['mother-in-law', 'grandmother', 'aunt'], a: 'mother-in-law', why: 'La mamá de tu esposa es tu suegra: mother-in-law.' },
      { id: 'u3-w16', k: 'mc', q: "My sister's daughter is my ___.", o: ['niece', 'nephew', 'aunt'], a: 'niece', why: 'La hija de tu hermana es tu sobrina: niece.' },
      { id: 'u3-w17', k: 'mc', q: "My husband's brother is my ___.", o: ['brother-in-law', 'cousin', 'uncle'], a: 'brother-in-law', why: 'El hermano de tu esposo es tu cuñado: brother-in-law.' },
      { id: 'u3-w18', k: 'blank', q: "My aunt's children are my ___.", a: ['cousins'], why: 'Los hijos de tu tía son tus primos: cousins.' },
      { id: 'u3-w19', k: 'blank', q: "My father's father is my ___.", a: ['grandfather', 'grandpa'], why: 'El papá de tu papá es tu abuelo: grandfather.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3B y 3C ---------- */
U.pages.push({
  id: 'u3-wb-3bc', lesson: 'eWorkbook', skill: '3B y 3C · WB p.135–136', title: 'Como en tu eWorkbook: 3B y 3C',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 3B y 3C (p.135–136). En la lectura te fue muy bien (83–100%). En 3C, tu primer intento fue 70–80%, pero el último quedó en 0%: vale la pena repetirlos.</p><div data-sets></div>`,
  sets: [
    { title: 'A. also o too', note: 'Como WB 3B, ejercicio 3. En la plataforma: 83%.', items: [
      { id: 'u3-w20', k: 'blank', q: 'I like swimming, and I ___ like running.', a: ['also'], why: 'Antes del verbo: also.' },
      { id: 'u3-w21', k: 'blank', q: 'My sister plays the violin. She plays the guitar, ___.', a: ['too'], why: 'Al final con coma: too.' },
      { id: 'u3-w22', k: 'blank', q: "He's a doctor, and he's ___ a teacher.", a: ['also'], why: 'Después de be: also.' },
      { id: 'u3-w23', k: 'blank', q: 'We visit museums, and we go to galleries, ___.', a: ['too'], why: 'Al final con coma: too.' }
    ]},
    { title: 'B. La forma -ing', note: 'Como WB 3C, ejercicio 1. En la plataforma: 80% y luego 0%.', items: [
      { id: 'u3-w24', k: 'blank', q: 'I love ___ (live) in Antigua.', a: ['living'], why: 'Termina en e: se quita la e. live → living.' },
      { id: 'u3-w25', k: 'blank', q: 'My dad enjoys ___ (drive) his car.', a: ['driving'], why: 'drive → driving.' },
      { id: 'u3-w26', k: 'blank', q: "I don't mind ___ (make) breakfast.", a: ['making'], why: 'make → making.' },
      { id: 'u3-w27', k: 'blank', q: 'My brother loves ___ (swim) in the lake.', a: ['swimming'], why: 'swim duplica la m: swimming.' },
      { id: 'u3-w28', k: 'blank', q: 'She hates ___ (run) in the rain.', a: ['running'], why: 'run duplica la n: running.' },
      { id: 'u3-w29', k: 'blank', q: 'We enjoy ___ (sit) in the park on Sundays.', a: ['sitting'], why: 'sit duplica la t: sitting.' }
    ]},
    { title: 'C. love, like, hate, enjoy, don\'t mind', note: 'Como WB 3C, ejercicio 2. En la plataforma: 70% y luego 0%.', items: [
      { id: 'u3-w30', k: 'mc', q: '"Do you like cooking?" "No, I ___ it. It\'s terrible!"', o: ['hate', 'love', 'enjoy'], a: 'hate', why: 'It\'s terrible: hate.' },
      { id: 'u3-w31', k: 'mc', q: '"Is it OK to wash the dishes?" "Sure, I don\'t ___ doing it."', o: ['mind', 'hate', 'enjoy'], a: 'mind', why: 'I don\'t mind = no me molesta.' },
      { id: 'u3-w32', k: 'mc', q: 'My sister ___ math. She never does her math homework.', o: ["doesn't like", 'loves', 'enjoys'], a: "doesn't like", why: 'Si nunca hace la tarea, no le gusta.' },
      { id: 'u3-w33', k: 'blank', q: 'He ___ (enjoy / play) golf every Sunday.', a: ['enjoys playing'], why: 'He → enjoys + playing.' },
      { id: 'u3-w34', k: 'blank', q: 'I ___ (not like / get up) early.', a: ["don't like getting up", 'do not like getting up'], why: "don't like + getting up." }
    ]},
    { title: 'D. ¿do, go, play, have o visit?', note: 'Como WB 3C, ejercicios 3 y 4. En la plataforma: 88–100%.', items: [
      { id: 'u3-w35', k: 'mc', q: '___ yoga', o: ['do', 'go', 'play'], a: 'do', why: 'do yoga, do karate.' },
      { id: 'u3-w36', k: 'mc', q: '___ bowling', o: ['go', 'do', 'have'], a: 'go', why: 'go + -ing: go bowling.' },
      { id: 'u3-w37', k: 'mc', q: '___ a picnic', o: ['have', 'play', 'go'], a: 'have', why: 'have a picnic, have a barbecue.' },
      { id: 'u3-w38', k: 'mc', q: '___ relatives', o: ['visit', 'do', 'play'], a: 'visit', why: 'visit relatives, visit a museum.' },
      { id: 'u3-w39', k: 'mc', q: '___ volleyball', o: ['play', 'go', 'do'], a: 'play', why: 'Deportes con pelota: play.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3D y repaso ---------- */
U.pages.push({
  id: 'u3-wb-3d', lesson: 'eWorkbook', skill: '3D y Review · WB p.137–139', title: 'Como en tu eWorkbook: 3D y repaso',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 3D (p.137) y el repaso de la unidad (WB p.138–139). En la plataforma sacaste 13% en la hora y casi todo 3D está sin hacer.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Escribe la hora', note: 'Como WB 3D, ejercicio 1. En la plataforma: 13%. Repasa la tabla de 3D si dudas.', items: [
      { id: 'u3-w40', k: 'write', instr: 'Escribe la hora en inglés:', q: '9:30', a: ["It's nine thirty", 'nine thirty', 'It is nine thirty'], show: "It's nine thirty.", why: 'A las y media: la hora + thirty.' },
      { id: 'u3-w41', k: 'write', instr: 'Escribe la hora en inglés:', q: '4:15', a: ["It's a quarter after four", 'a quarter after four', "It's four fifteen", 'four fifteen'], show: "It's a quarter after four.", why: '15 minutos = a quarter, + after.' },
      { id: 'u3-w42', k: 'write', instr: 'Escribe la hora en inglés:', q: '6:45', a: ["It's a quarter to seven", 'a quarter to seven', "It's six forty-five", 'six forty-five'], show: "It's a quarter to seven.", why: 'Faltan 15 para las 7: a quarter to seven.' },
      { id: 'u3-w43', k: 'write', instr: 'Escribe la hora en inglés:', q: '11:00', a: ["It's eleven o'clock", "eleven o'clock", 'It is eleven o\'clock'], show: "It's eleven o'clock.", why: "En punto: o'clock." },
      { id: 'u3-w44', k: 'write', instr: 'Escribe la hora en inglés:', q: '2:10', a: ["It's ten after two", 'ten after two', "It's two ten", 'two ten'], show: "It's ten after two.", why: 'Del minuto 1 al 30: minutos + after + la hora.' },
      { id: 'u3-w45', k: 'write', instr: 'Escribe la hora en inglés:', q: '8:50', a: ["It's ten to nine", 'ten to nine', "It's eight fifty", 'eight fifty'], show: "It's ten to nine.", why: 'Faltan 10 para las 9: ten to nine.' }
    ]},
    { title: 'B. Hacer planes', note: 'Como WB 3D, ejercicio 3. En la plataforma: sin hacer.', items: [
      { id: 'u3-w46', k: 'blank', q: 'Do you have ___ for Saturday?', a: ['plans'], why: 'Do you have plans…? = ¿Tienes planes…?' },
      { id: 'u3-w47', k: 'blank', q: 'Do you ___ to go to the movies?', a: ['want'], why: 'Do you want to…?' },
      { id: 'u3-w48', k: 'blank', q: '___ about having lunch together?', a: ['How'], why: 'How about + -ing?' },
      { id: 'u3-w49', k: 'blank', q: 'What time is good ___ you?', a: ['for'], why: 'What time is good for you?' },
      { id: 'u3-w50', k: 'blank', q: "Let's ___ seven o'clock.", a: ['say'], why: "Let's say… = digamos…" }
    ]},
    { title: 'C. ¿Acepta o rechaza?', note: 'Como WB 3D, ejercicios 4 y 5. En la plataforma: sin hacer.', items: [
      { id: 'u3-w51', k: 'mc', keepOrder: true, q: '"Yes, I\'d love to!"', o: ['Acepta', 'Rechaza'], a: 'Acepta', why: "I'd love to = me encantaría." },
      { id: 'u3-w52', k: 'mc', keepOrder: true, q: '"Tonight? I\'m sorry, I can\'t."', o: ['Acepta', 'Rechaza'], a: 'Rechaza', why: "I'm sorry, I can't = lo siento, no puedo." },
      { id: 'u3-w53', k: 'mc', keepOrder: true, q: '"I\'d love to, but I\'m busy."', o: ['Acepta', 'Rechaza'], a: 'Rechaza', why: "Empieza amable, pero but dice que no puede." },
      { id: 'u3-w54', k: 'mc', q: '"Would you like to come to my party?"', o: ["Yes, I'd love to!", 'Yes, I like.', 'Yes, I do.'], a: "Yes, I'd love to!", why: "Para aceptar una invitación: Yes, I'd love to!" }
    ]},
    { title: 'D. Escucha (como el repaso)', note: 'Como la escucha del repaso, WB p.138. En la plataforma: 50%.', items: [
      { id: 'u3-w55', k: 'listen', instr: '¿Cuántos primos trabajan en el café? Escribe el número.', say: 'My aunt has a café, and my two cousins work there with her.', a: ['2', 'two'], why: '"my two cousins".' },
      { id: 'u3-w56', k: 'listen', instr: '¿Cuántas veces por semana nada la abuela? Escribe el número.', say: 'My grandmother goes swimming three times a week.', a: ['3', 'three'], why: '"three times a week".' },
      { id: 'u3-w57', k: 'listen', instr: '¿Qué le encanta hacer al hermano? Escríbelo en inglés.', say: 'My brother hates shopping, but he loves playing golf.', a: ['playing golf', 'golf', 'play golf'], show: 'playing golf', why: '"he loves playing golf".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u3-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">No necesitas hacer todo. Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.22 · 3A</td><td>3A, 4A</td><td>leer sobre una reunión familiar; relaciones de familia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.96 · Vocabulary practice</td><td>1, 2, 3, 4</td><td>árbol familiar y definiciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.23 · 3A</td><td>6A, 8A</td><td>regla de los adverbios; tus propias oraciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.80 · Grammar practice</td><td>1, 2, 3</td><td>adverbios y expresiones de frecuencia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.24–25 · 3B</td><td>2, 3, 4B</td><td>scanning, lectura de detalle, also / too</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.26 · 3C</td><td>2A, 3A</td><td>leer sobre Cara y Chris y qué les gusta</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.97 · Vocabulary practice</td><td>1, 2, 3</td><td>actividades (2)</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.27 · 3C</td><td>4, 6A, 7A</td><td>la regla, el perfil de Stephanie y tus oraciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.81 · Grammar practice</td><td>1, 2, 3</td><td>love, like… + -ing y ortografía de -ing</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.28 · 3D</td><td>1A</td><td>relojes: decir la hora</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.29 · 3D</td><td>5A, 8</td><td>Conversation builder; invitar y responder</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.134 · 3A</td><td>1, 2, 3, 4</td><td>adverbios, expresiones y familia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.135 · 3B</td><td>1, 2, 3</td><td>scanning y also / too</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.136 · 3C</td><td>1, 2, 3, 4</td><td>-ing, gustos y actividades</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.137 · 3D</td><td>1, 3, 4</td><td>la hora, frases para hacer planes y respuestas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.138–139</td><td>Review and Practice 3</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>

<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 3.4, 3.13, 3.14, 3.15…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.108 y p.114: 3A, 3C y 3D): son en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
  <li><b>SB p.38</b> (Review and Practice de las unidades 3 y 4): déjalo para cuando termines la Unidad 4.</li>
</ul>
<div class="note tip"><div class="nt">SB p.29, ejercicio 8, si estudias solo</div><p>Escribe la conversación completa: invita a un amigo, acuerden la hora y escribe dos finales, uno en que acepta y otro en que rechaza con amabilidad.</p></div>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u3-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Cuando tengas casi todo marcado, pasa a la Unidad 4. Tus marcas se guardan.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Frecuencia</b></td><td>I <b>always</b> cook. · She's <b>never</b> late. · <b>twice a week</b> · <b>every day</b></td></tr>
    <tr><td><b>How often</b></td><td>How often do you see them? — Once a month.</td></tr>
    <tr><td><b>Familia</b></td><td>uncle · aunt · cousin · nephew · niece · in-laws</td></tr>
    <tr><td><b>also / too</b></td><td>I <b>also</b> sing. · I sing, <b>too</b>.</td></tr>
    <tr><td><b>Gustos</b></td><td>love · like · enjoy · don't mind · don't like · hate + <b>-ing</b></td></tr>
    <tr><td><b>-ing</b></td><td>playing · danc<b>ing</b> · swim<b>ming</b> · <b>being</b></td></tr>
    <tr><td><b>Actividades</b></td><td>do yoga · play golf · go bowling · have a picnic · visit relatives</td></tr>
    <tr><td><b>La hora</b></td><td>five after seven · a quarter to eight · seven thirty</td></tr>
    <tr><td><b>Planes</b></td><td>Would you like to…? · How about…? · What time is good for you?</td></tr>
    <tr><td><b>Respuestas</b></td><td>Yes, I'd love to! · I'd really love to, but I'm busy.</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 4, <i>Home and away</i>, trae las preposiciones de tiempo, el presente continuo, los verbos de la rutina diaria y el clima y las estaciones. Al terminarla toca el repaso de las unidades 3 y 4 (SB p.38).</p>
<button class="cta next-unit" type="button" data-goto="u4-inicio">Ir a la Unidad 4</button>`,
  checklist: [
    'Nombro a mi familia, incluida la familia política (in-laws).',
    'Explico relaciones con \'s: my uncle is my father\'s brother.',
    'Pongo always, usually, often, sometimes, hardly ever y never antes del verbo y después de be.',
    'Uso once, twice, three times + a day / week / month / year, y every day.',
    'Pregunto con How often…? y respondo.',
    'Leo un texto buscando solo el dato que necesito (scanning).',
    'Uso also antes del verbo y too al final, con coma.',
    'Digo qué me encanta, me gusta, me da igual y odio, con -ing.',
    'Escribo bien la forma -ing: dancing, swimming, being.',
    'Uso do, play, go, have y visit con las actividades.',
    'Digo la hora con after, to, a quarter, thirty y o\'clock.',
    'Invito, propongo una hora y acepto o rechazo con amabilidad.'
  ]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
