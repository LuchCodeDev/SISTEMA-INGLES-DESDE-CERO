/* =========================================================
   Libro 2 · Unidad 2 · People
   Student's Book p.12–21 · Workbook p.128–133
   ========================================================= */
(function(){
var U = { n: 2, title: 'People', es: 'Las personas', color: '#12B5A5', sb: 'p.12–21', wb: 'p.128–133', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u2-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás comparar lugares y personas, decir quién es "el más" o "la más", describir cómo es alguien por fuera y por dentro, entender detalles al escuchar y escribir la descripción de una persona que admiras.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Comparativos: <i>cheaper than, more popular than</i></li><li>Superlativos: <i>the cheapest, the most popular</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Adjetivos para lugares</li><li>La apariencia</li><li>La personalidad</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>La terminación <i>-er</i></li><li>Los superlativos</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Escuchar detalles</li><li>Formas débiles</li><li>Describir a una persona</li><li>Oraciones con <i>when</i></li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">2A</span><span class="lt"><b>First dates</b><span>Primeras citas</span></span><span class="lp">SB p.12</span></div>
    <div class="lesson"><span class="lc">2B</span><span class="lt"><b>You look so different!</b><span>¡Te ves tan diferente!</span></span><span class="lp">SB p.14</span></div>
    <div class="lesson"><span class="lc">2C</span><span class="lt"><b>The yearbook</b><span>El anuario</span></span><span class="lp">SB p.16</span></div>
    <div class="lesson"><span class="lc">2D</span><span class="lt"><b>Someone that I admire</b><span>Alguien a quien admiro</span></span><span class="lp">SB p.18</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso del Libro 1 que vas a usar</div>
    <ul>
      <li><b>Adjetivos opuestos</b> (Libro 1, 6B) y <b>modificadores</b> como <i>very, pretty</i> (Libro 1, 6C).</li>
      <li><b>Ortografía con consonante + y</b> y <b>doble consonante</b> (Libro 1, 2A, 3C y 8C): se usan igual con <i>-er</i> y <i>-est</i>.</li>
      <li><b>be y have</b> para describir: <i>She's tall. She has long hair.</i> (Libro 1, 1A y 2A).</li>
      <li><b>El pasado</b> (Libro 1, 8A–8C) para contar la vida de una persona en 2D.</li>
    </ul>
  </div>`
});

/* ---------- 2A Adjetivos para lugares ---------- */
U.pages.push({
  id: 'b2u2-lugares', lesson: '2A', skill: 'Vocabulario', title: 'Adjetivos para describir lugares',
  html: `
<p class="lead">En 2A lees sobre los peores lugares para una primera cita (SB p.12). Los adjetivos para describir lugares van en pares de opuestos (Vocabulary practice, SB p.93).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Adjetivo</th><th>Opuesto</th></tr></thead>
  <tbody>
    <tr><td><span class="en">dark</span><span class="es">oscuro</span></td><td><span class="en">light</span><span class="es">con luz, claro</span></td></tr>
    <tr><td><span class="en">empty</span><span class="es">vacío</span></td><td><span class="en">crowded</span><span class="es">lleno de gente</span></td></tr>
    <tr><td><span class="en">friendly</span><span class="es">amable, acogedor</span></td><td><span class="en">unfriendly</span><span class="es">poco amable</span></td></tr>
    <tr><td><span class="en">lovely</span><span class="es">encantador, precioso</span></td><td><span class="en">horrible</span><span class="es">horrible</span></td></tr>
    <tr><td><span class="en">beautiful</span><span class="es">hermoso</span></td><td><span class="en">ugly</span><span class="es">feo</span></td></tr>
    <tr><td><span class="en">safe</span><span class="es">seguro</span></td><td><span class="en">dangerous</span><span class="es">peligroso</span></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">The bus is always crowded in the morning.</span><span class="es">El bus siempre va lleno en la mañana.</span></li>
  <li><span class="en">The park is safe during the day, but it can be dangerous at night.</span><span class="es">El parque es seguro de día, pero puede ser peligroso de noche.</span></li>
</ul>
<div class="note rev"><div class="nt">Repaso · Libro 1, 6B</div><p>Ya conoces <i>light</i> como "ligero" (lo opuesto de <i>heavy</i>). Para un lugar, <b>light</b> es "con mucha luz", lo opuesto de <b>dark</b>.</p></div>`
});

/* ---------- 2A Comparativos ---------- */
U.pages.push({
  id: 'b2u2-comparativos', lesson: '2A', skill: 'Gramática', title: 'Comparativos: <i>cheaper than, more popular than</i>',
  html: `
<p class="lead">Para comparar dos cosas o personas usas un adjetivo comparativo + <b>than</b> (que). La forma depende del largo del adjetivo (cuadro Grammar de SB p.13 y Grammar practice p.78).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Adjetivo</th><th>Regla</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>De una sílaba</td><td>+ <b>er</b></td><td>cheap → <span class="en">cheaper</span> · old → <span class="en">older</span></td></tr>
    <tr><td>Termina en <b>e</b></td><td>+ <b>r</b></td><td>nice → <span class="en">nicer</span> · safe → <span class="en">safer</span></td></tr>
    <tr><td>Consonante + vocal + consonante</td><td>duplica + <b>er</b></td><td>big → <span class="en">bigger</span> · hot → <span class="en">hotter</span></td></tr>
    <tr><td>Termina en consonante + <b>y</b></td><td>y → <b>ier</b></td><td>easy → <span class="en">easier</span> · friendly → <span class="en">friendlier</span></td></tr>
    <tr><td>De dos o más sílabas</td><td><b>more</b> + adjetivo</td><td><span class="en">more dangerous</span> · <span class="en">more crowded</span></td></tr>
    <tr><td>Irregulares</td><td>—</td><td>good → <span class="en">better</span> · bad → <span class="en">worse</span> · far → <span class="en">farther</span></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">A café is cheaper than a restaurant.</span><span class="es">Un café es más barato que un restaurante.</span></li>
  <li><span class="en">A walk in the park is more romantic than a movie.</span><span class="es">Un paseo por el parque es más romántico que una película.</span></li>
  <li><span class="en">This pizza is better than the pasta.</span><span class="es">Esta pizza es mejor que la pasta.</span></li>
</ul>
<div class="note tip"><div class="nt">Dos detalles de Grammar practice (SB p.78)</div>
  <p>Algunos adjetivos de dos sílabas usan <b>-er</b>: <i>quiet → quieter, narrow → narrower</i>. Y <i>shy</i> queda <i>shyer</i>.</p>
  <p>Para una diferencia grande: <b>much / a lot</b> + comparativo. Para una pequeña: <b>a little / a bit</b>. <span class="en">New York is much bigger than Boston.</span> <span class="en">Today is a bit hotter than yesterday.</span></p>
  <p>También puedes usar <b>less</b> (menos): <span class="en">I'm less stressed on the weekend.</span></p>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>It's more cheap than the hotel.</span></span><span class="right">It's cheaper than the hotel.</span></div>
  <div class="pair"><span class="wrong"><span>This book is more better.</span></span><span class="right">This book is better.</span></div>
  <div class="pair"><span class="wrong"><span>She's taller that me.</span></span><span class="right">She's taller than me.</span></div>
</div>`
});

/* ---------- 2A Pronunciación -er ---------- */
U.pages.push({
  id: 'b2u2-pron-er', lesson: '2A', skill: 'Pronunciación', title: 'La terminación <i>-er</i>',
  html: `
<p class="lead">En SB p.13 (ejercicio 6) escuchas que la <b>-er</b> del comparativo es débil: suena /ər/, con la /ə/ que conoces del Libro 1 (2B). <i>than</i> también va débil: /ðən/.</p>
<ul class="ex-list">
  <li><span class="en">big – bigger</span><span class="es">"bíguer"</span></li>
  <li><span class="en">cheap – cheaper</span><span class="es">"chíper"</span></li>
  <li><span class="en">noisy – noisier</span><span class="es">"nóizier"</span></li>
</ul>
<h3>Escucha y repite</h3>
<ul class="ex-list">
  <li><span class="en">Antigua is quieter than Guatemala City.</span><span class="es">Antigua es más tranquila que la Ciudad de Guatemala.</span></li>
  <li><span class="en">The bus is busier than the train.</span><span class="es">El bus va más lleno que el tren.</span></li>
  <li><span class="en">The market is friendlier than the mall.</span><span class="es">El mercado es más amable que el centro comercial.</span></li>
</ul>`
});

/* ---------- 2B Apariencia ---------- */
U.pages.push({
  id: 'b2u2-apariencia', lesson: '2B', skill: 'Vocabulario', title: 'Describir la apariencia',
  html: `
<p class="lead">En 2B ves cómo el maquillaje y los disfraces cambian a las personas (SB p.14). Vocabulary practice (SB p.94) ordena las palabras por tema.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Palabras</th></tr></thead>
  <tbody>
    <tr><td><b>Cuerpo</b> (build)</td><td><span class="en">slim</span> delgado · <span class="en">thin</span> flaco · <span class="en">overweight</span> con sobrepeso · <span class="en">heavy</span> robusto</td></tr>
    <tr><td><b>Estatura</b> (height)</td><td><span class="en">tall</span> alto · <span class="en">short</span> bajo</td></tr>
    <tr><td><b>Edad</b> (age)</td><td><span class="en">young</span> joven · <span class="en">middle-aged</span> de mediana edad · <span class="en">elderly</span> mayor, anciano</td></tr>
    <tr><td><b>Color de pelo</b></td><td><span class="en">dark</span> oscuro · <span class="en">light</span> claro · <span class="en">blond</span> rubio · <span class="en">brown</span> café · <span class="en">black</span> negro · <span class="en">red</span> pelirrojo · <span class="en">gray</span> canoso · <span class="en">white</span> blanco</td></tr>
    <tr><td><b>Tipo de pelo</b></td><td><span class="en">straight</span> liso · <span class="en">wavy</span> ondulado · <span class="en">curly</span> rizado · <span class="en">bald</span> calvo</td></tr>
    <tr><td><b>Largo</b></td><td><span class="en">long</span> largo · <span class="en">medium-length</span> a media espalda, mediano · <span class="en">short</span> corto</td></tr>
    <tr><td><b>En la cara</b></td><td><span class="en">beard</span> barba · <span class="en">mustache</span> bigote</td></tr>
    <tr><td><b>Otros</b></td><td><span class="en">glasses</span> lentes · <span class="en">earrings</span> aretes · <span class="en">piercing</span> perforación</td></tr>
  </tbody>
</table></div>
<h3>be, have y wear</h3>
<ul class="ex-list">
  <li><span class="en">She's tall and slim.</span><span class="es">be + estatura, cuerpo, edad.</span></li>
  <li><span class="en">He has short brown hair and a beard.</span><span class="es">have + pelo, barba, bigote.</span></li>
  <li><span class="en">My grandfather wears glasses.</span><span class="es">wear (o have) + lentes, aretes.</span></li>
</ul>
<div class="note imp"><div class="nt">hair es incontable</div>
  <div class="pair"><span class="wrong"><span>She has long hairs.</span></span><span class="right">She has long hair.</span></div>
  <div class="pair"><span class="wrong"><span>He has hair brown short.</span></span><span class="right">He has short brown hair.</span></div>
  <p>Como en Vocabulary practice: largo + color + <i>hair</i>: <i>medium-length red hair</i>, <i>short blond hair</i>.</p>
</div>
<div class="note tip"><div class="nt">Para preguntar</div><p><span class="en">What does she look like?</span> = ¿Cómo es (físicamente)? En 2D también verás <span class="en">What is she like?</span> = ¿Cómo es (de personalidad)?</p></div>`
});

/* ---------- 2B Escuchar detalles ---------- */
U.pages.push({
  id: 'b2u2-escucha', lesson: '2B', skill: 'Escucha', title: 'Escuchar detalles y formas débiles',
  html: `
<p class="lead">El cuadro Skill de 2B (SB p.14) da tres consejos para entender información detallada.</p>
<ol>
  <li><b>Lee las preguntas antes</b> de escuchar y piensa en respuestas posibles.</li>
  <li>Escucha las <b>palabras que presentan</b> lo que buscas: si necesitas el nombre de una película, espera la palabra <i>movie</i> o <i>film</i>.</li>
  <li><b>Espera</b> a que la persona termine de hablar antes de responder.</li>
</ol>
<h3>Listening builder: formas débiles (SB p.15)</h3>
<p>Los artículos (<i>a, an, the</i>) y las preposiciones (<i>of, in, at, for</i>) casi no se acentúan: suenan cortos y débiles. Lo fuerte son los sustantivos, verbos y adjetivos.</p>
<ul class="ex-list stress">
  <li><span class="en">The <b>name</b> of her <b>character</b> was <b>Emma</b>.</span></li>
  <li><span class="en">I have an <b>interview</b> for a <b>new</b> <b>job</b>.</span></li>
</ul>
<div class="note rev"><div class="nt">Repaso · Libro 1, 2B y 6B</div><p>Es la idea del sonido /ə/ (Libro 1, 2B) y de escuchar las palabras fuertes para la idea clave (Libro 1, 6B).</p></div>
<h3>Practica: escucha el detalle</h3>
<div data-sets></div>`,
  sets: [
    { items: [
      { id: 'b2u2-e01', k: 'listen', instr: '¿Qué tiene en la cara el hermano? Escribe la palabra en inglés.', say: "Can you see my brother? He's the tall man with the long beard.", a: ['beard', 'a beard', 'long beard', 'a long beard'], show: 'a long beard', why: '"the tall man with the long beard".' },
      { id: 'b2u2-e02', k: 'listen', instr: '¿Cómo se llama la película? Escríbelo en inglés.', say: 'The movie is called Lost in the City, and it starts at eight.', a: ['Lost in the City'], why: 'Después de "movie is called" viene el nombre.' },
      { id: 'b2u2-e03', k: 'listen', instr: '¿Cuántos años tiene la abuela? Escribe el número.', say: 'My grandmother is eighty-two, and she has wavy white hair.', a: ['82', 'eighty-two'], why: 'eighty-two = 82.' }
    ]}
  ]
});

/* ---------- 2C Personalidad ---------- */
U.pages.push({
  id: 'b2u2-personalidad', lesson: '2C', skill: 'Vocabulario', title: 'Adjetivos de personalidad',
  html: `
<p class="lead">En 2C lees sobre los anuarios escolares de Estados Unidos y sus premios (SB p.16). Los adjetivos de personalidad están en SB p.16 (ejercicio 1) y en Vocabulary practice (SB p.95).</p>
<div class="vgrid">
  <div class="vcard"><span class="en">smart</span><span class="es">inteligente</span></div>
  <div class="vcard"><span class="en">funny</span><span class="es">chistoso, divertido</span></div>
  <div class="vcard"><span class="en">kind</span><span class="es">amable, bondadoso</span></div>
  <div class="vcard"><span class="en">polite</span><span class="es">educado, cortés</span></div>
  <div class="vcard"><span class="en">popular</span><span class="es">popular</span></div>
  <div class="vcard"><span class="en">confident</span><span class="es">seguro de sí mismo</span></div>
  <div class="vcard"><span class="en">generous</span><span class="es">generoso</span></div>
  <div class="vcard"><span class="en">brave</span><span class="es">valiente</span></div>
  <div class="vcard"><span class="en">cheerful</span><span class="es">alegre</span></div>
  <div class="vcard"><span class="en">talkative</span><span class="es">platicador</span></div>
  <div class="vcard"><span class="en">shy</span><span class="es">tímido</span></div>
  <div class="vcard"><span class="en">lazy</span><span class="es">perezoso, haragán</span></div>
</div>
<ul class="ex-list">
  <li><span class="en">My brother hates parties because he's very shy.</span><span class="es">Mi hermano odia las fiestas porque es muy tímido.</span></li>
  <li><span class="en">She always pays for my coffee. She's so generous!</span><span class="es">Siempre me paga el café. ¡Es tan generosa!</span></li>
</ul>
<div class="note err"><div class="nt">Falsos amigos</div><p><b>polite</b> no es "político": es educado. <b>sensible</b> no está en esta lista, y en inglés significa "sensato". Para "simpático" usa <b>nice</b> o <b>friendly</b>.</p></div>`
});

/* ---------- 2C Superlativos ---------- */
U.pages.push({
  id: 'b2u2-superlativos', lesson: '2C', skill: 'Gramática', title: 'Superlativos: <i>the cheapest, the most popular</i>',
  html: `
<p class="lead">Para decir que algo es "el más" de un grupo usas <b>the</b> + superlativo (cuadro Grammar de SB p.17 y Grammar practice p.79). Las reglas son las mismas del comparativo, con <b>-est</b> o <b>most</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr></thead>
  <tbody>
    <tr><td>nice</td><td>nicer</td><td><span class="en">the nicest</span></td></tr>
    <tr><td>big</td><td>bigger</td><td><span class="en">the biggest</span></td></tr>
    <tr><td>happy</td><td>happier</td><td><span class="en">the happiest</span></td></tr>
    <tr><td>popular</td><td>more popular</td><td><span class="en">the most popular</span></td></tr>
    <tr><td>good</td><td>better</td><td><span class="en">the best</span></td></tr>
    <tr><td>bad</td><td>worse</td><td><span class="en">the worst</span></td></tr>
    <tr><td>far</td><td>farther</td><td><span class="en">the farthest</span></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">She's the nicest person in our class.</span><span class="es">Es la persona más amable de nuestra clase.</span></li>
  <li><span class="en">It's the most beautiful place in my country.</span><span class="es">Es el lugar más bonito de mi país.</span></li>
  <li><span class="en">He's the best dancer that I know.</span><span class="es">Es el mejor bailarín que conozco.</span></li>
</ul>
<div class="note imp"><div class="nt">Siempre the… menos con un posesivo</div>
  <div class="pair"><span class="wrong"><span>Guatemala City is biggest city in Guatemala.</span></span><span class="right">Guatemala City is the biggest city in Guatemala.</span></div>
  <p>El cuadro Look! (SB p.79): con un posesivo no va <i>the</i>: <span class="en">Emily is my best friend.</span></p>
  <p>Después del superlativo, para el lugar o grupo usa <b>in</b>: <i>in the class, in the world</i>. Para personas que conoces: <i>that I know</i>.</p>
</div>
<h3>Pronunciación (SB p.17, ejercicio 5)</h3>
<p><i>the</i> va débil y lo fuerte es el adjetivo. Con <i>most</i>, se acentúan <i>most</i> y el adjetivo:</p>
<ul class="ex-list stress">
  <li><span class="en">You're the <b>kindest</b> <b>person</b> that I <b>know</b>.</span></li>
  <li><span class="en">It's the <b>most</b> <b>exciting</b> <b>movie</b> of the <b>year</b>.</span></li>
</ul>`
});

/* ---------- 2D Describir a una persona ---------- */
U.pages.push({
  id: 'b2u2-descripcion', lesson: '2D', skill: 'Escritura', title: 'Describir a una persona que admiras',
  html: `
<p class="lead">En 2D, Hannah escribe sobre una bailarina que admira (SB p.18). El cuadro Skill explica cómo organizar la descripción en tres párrafos.</p>
<ol>
  <li><b>Párrafo 1:</b> de dónde es, a qué se dedica, su apariencia y su personalidad.</li>
  <li><b>Párrafo 2:</b> su vida y sus logros.</li>
  <li><b>Párrafo 3:</b> por qué la admiras.</li>
</ol>
<div class="gloss">
  <span><b>admire</b> admirar</span>
  <span><b>achievements</b> logros</span>
  <span><b>inspire</b> inspirar</span>
  <span><b>give up</b> rendirse</span>
</div>
<h3>Descripción modelo</h3>
<p>Toca cada párrafo para escucharlo. En color: <span class="hl-oc">apariencia y personalidad</span> y <span class="hl-cn">oraciones con when</span>.</p>
<div class="reading paras">
  <div class="rtitle">A person that I admire</div>
  <p><span class="en" data-n="1">My aunt Carmen is a doctor from Quetzaltenango. <span class="hl-oc">She's tall and slim, and she has short gray hair and glasses.</span> <span class="hl-oc">She's very kind and confident</span>, and she has a lovely smile.</span><span class="en" data-n="2"><span class="hl-cn">When she was a child</span>, her family didn't have much money. She worked in a store after school, but she always got the best grades in her class. <span class="hl-cn">When she finished high school</span>, she moved to Guatemala City to study medicine. Today, she works in a hospital and helps a lot of people.</span><span class="en" data-n="3">I admire my aunt because she's the bravest person that I know. <span class="hl-cn">When I failed my first exam in college</span>, she helped me, and I didn't give up.</span></p>
</div>`
});

/* ---------- 2D Oraciones con when ---------- */
U.pages.push({
  id: 'b2u2-when', lesson: '2D', skill: 'Escritura', title: 'Oraciones con <i>when</i>',
  html: `
<p class="lead">El Text builder de 2D (SB p.19) enseña a unir dos hechos del pasado con <b>when</b> (cuando).</p>
<ul class="ex-list">
  <li><span class="en">When she was three years old, she moved to the U.S.</span><span class="es">Cuando tenía tres años, se mudó a Estados Unidos.</span></li>
  <li><span class="en">She moved to the U.S. when she was three years old.</span><span class="es">Lo mismo, con when en la segunda parte.</span></li>
</ul>
<div class="note imp"><div class="nt">Las dos reglas del libro</div>
  <p><b>1.</b> La parte con <b>when</b> es lo que pasó o empezó <b>primero</b>: <span class="en">When she arrived in New York, she joined a dance school.</span></p>
  <p><b>2.</b> Si <b>when</b> va al principio, lleva <b>coma</b>. Si va después, <b>no lleva coma</b>.</p>
</div>
<div class="pair"><span class="wrong"><span>When I finished college I got a job.</span></span><span class="right">When I finished college, I got a job.</span></div>
<div class="pair"><span class="wrong"><span>I got a job, when I finished college.</span></span><span class="right">I got a job when I finished college.</span></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u2-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos con su pasado.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">2A</span><span class="lt"><b>Ciudades de tu país</b><span>Escribe diez oraciones comparando ciudades de Guatemala.</span></span><span class="lp">SB p.13</span></div>
  <div class="lesson"><span class="lc">2B</span><span class="lt"><b>Tu cambio de look</b><span>Imagina que te hicieron un cambio de imagen. Describe tu nueva apariencia.</span></span><span class="lp">SB p.15</span></div>
  <div class="lesson"><span class="lc">2C</span><span class="lt"><b>Diez superlativos</b><span>Escribe diez oraciones con superlativos sobre personas y lugares que conoces.</span></span><span class="lp">SB p.17</span></div>
  <div class="lesson"><span class="lc">2D</span><span class="lt"><b>Alguien poco común</b><span>Piensa en una persona famosa poco común en su profesión y escribe datos sobre ella.</span></span><span class="lp">SB p.19</span></div>
</div>
<h3>Verbos nuevos de la Unidad 2</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">admire</span></td><td>admired</td><td>admirar</td></tr>
    <tr><td><span class="en">inspire</span></td><td>inspired</td><td>inspirar</td></tr>
    <tr><td><span class="en">survive</span></td><td>survived</td><td>sobrevivir</td></tr>
    <tr><td><span class="en">become</span></td><td>became</td><td>llegar a ser</td></tr>
    <tr><td><span class="en">give up</span></td><td>gave up</td><td>rendirse</td></tr>
    <tr><td><span class="en">escape</span></td><td>escaped</td><td>escapar</td></tr>
    <tr><td><span class="en">relax</span></td><td>relaxed</td><td>relajarse</td></tr>
    <tr><td><span class="en">look like</span></td><td>looked like</td><td>parecerse a, verse como</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u2-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: comparativos, superlativos y when',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Comparativos', items: [
      { id: 'b2u2-g01', k: 'blank', q: 'A café is ___ (cheap) than a restaurant.', a: ['cheaper'], why: 'Una sílaba: + er.' },
      { id: 'b2u2-g02', k: 'blank', q: 'This exercise is ___ (easy) than the first one.', a: ['easier'], why: 'Consonante + y: ier.' },
      { id: 'b2u2-g03', k: 'blank', q: 'Guatemala City is ___ (big) than Antigua.', a: ['bigger'], why: 'big duplica la g: bigger.' },
      { id: 'b2u2-g04', k: 'blank', q: 'The city is ___ (dangerous) at night than during the day.', a: ['more dangerous'], why: 'Adjetivo largo: more + adjetivo.' },
      { id: 'b2u2-g05', k: 'blank', q: 'The food here is ___ (good) than at home!', a: ['better'], why: 'good → better (irregular).' },
      { id: 'b2u2-g06', k: 'blank', q: 'The weather today is ___ (bad) than yesterday.', a: ['worse'], why: 'bad → worse (irregular).' },
      { id: 'b2u2-g07', k: 'mc', instr: '¿Cuál es correcta?', o: ['My sister is taller than me.', 'My sister is more tall than me.', 'My sister is taller that me.'], a: 'My sister is taller than me.', why: 'tall → taller + than.' },
      { id: 'b2u2-g08', k: 'mc', q: 'New York is ___ bigger than Boston. (mucho)', o: ['much', 'a bit', 'very'], a: 'much', why: 'Diferencia grande: much / a lot.' }
    ]},
    { title: 'B. Superlativos', items: [
      { id: 'b2u2-g09', k: 'blank', q: 'She\'s ___ (kind) person that I know.', a: ['the kindest'], why: 'the + kind + est.' },
      { id: 'b2u2-g10', k: 'blank', q: 'February is ___ (short) month of the year.', a: ['the shortest'], why: 'the + short + est.' },
      { id: 'b2u2-g11', k: 'blank', q: "It's ___ (popular) restaurant in town.", a: ['the most popular'], why: 'Adjetivo largo: the most.' },
      { id: 'b2u2-g12', k: 'blank', q: 'This is ___ (bad) photo of me!', a: ['the worst'], why: 'bad → the worst.' },
      { id: 'b2u2-g13', k: 'blank', q: 'Who is ___ (funny) person in your family?', a: ['the funniest'], why: 'funny → funniest (y → iest).' },
      { id: 'b2u2-g14', k: 'mc', instr: '¿Cuál es correcta?', o: ['Ana is my best friend.', 'Ana is my the best friend.', 'Ana is the my best friend.'], a: 'Ana is my best friend.', why: 'Con posesivo no va the.' },
      { id: 'b2u2-g15', k: 'mc', q: "It's the biggest city ___ the country.", o: ['in', 'of the', 'that'], a: 'in', why: 'Lugar o grupo: in.' }
    ]},
    { title: 'C. Oraciones con when', items: [
      { id: 'b2u2-g16', k: 'mc', instr: '¿Cuál tiene la coma bien puesta?', o: ['When I was ten, I moved to Xela.', 'When I was ten I moved, to Xela.', 'I moved to Xela, when I was ten.'], a: 'When I was ten, I moved to Xela.', why: 'when al principio: coma después de esa parte.' },
      { id: 'b2u2-g17', k: 'write', instr: 'Une las dos oraciones empezando con When:', q: 'She finished college. After that, she became a teacher.', a: ['When she finished college, she became a teacher', 'When she finished college she became a teacher'], show: 'When she finished college, she became a teacher.', why: 'La parte con when es lo que pasó primero.' },
      { id: 'b2u2-g18', k: 'write', instr: 'Une las dos oraciones con when en la segunda parte:', q: 'I was a student. At that time, I met my wife.', a: ['I met my wife when I was a student'], show: 'I met my wife when I was a student.', why: 'when después: sin coma.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u2-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: lugares, apariencia y personalidad',
  html: `<p class="lead">Vocabulario de la unidad. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Lugares', items: [
      { id: 'b2u2-v01', k: 'write', instr: 'Escribe el opuesto:', q: 'safe', a: ['dangerous'], why: 'safe ↔ dangerous.' },
      { id: 'b2u2-v02', k: 'write', instr: 'Escribe el opuesto:', q: 'empty', a: ['crowded'], why: 'empty ↔ crowded.' },
      { id: 'b2u2-v03', k: 'write', instr: 'Escribe el opuesto:', q: 'beautiful', a: ['ugly'], why: 'beautiful ↔ ugly.' },
      { id: 'b2u2-v04', k: 'mc', q: "I can't see anything. It's really ___ in here.", o: ['dark', 'light', 'crowded'], a: 'dark', why: 'No se ve: dark.' }
    ]},
    { title: 'B. Apariencia', items: [
      { id: 'b2u2-v05', k: 'mc', q: 'My grandfather is ___. He doesn\'t have any hair.', o: ['bald', 'curly', 'blond'], a: 'bald', why: 'Sin pelo: bald.' },
      { id: 'b2u2-v06', k: 'mc', q: 'She ___ long curly hair.', o: ['has', 'is', 'wears'], a: 'has', why: 'have + pelo.' },
      { id: 'b2u2-v07', k: 'mc', q: 'He ___ tall and slim.', o: ['is', 'has', 'wears'], a: 'is', why: 'be + estatura y cuerpo.' },
      { id: 'b2u2-v08', k: 'mc', instr: '¿Cuál es correcta?', o: ['She has short brown hair.', 'She has brown short hair.', 'She has short brown hairs.'], a: 'She has short brown hair.', why: 'largo + color + hair (sin -s).' },
      { id: 'b2u2-v09', k: 'write', instr: 'Traduce al inglés:', q: 'barba', a: ['beard', 'a beard'], why: 'barba = beard.' },
      { id: 'b2u2-v10', k: 'write', instr: 'Traduce al inglés:', q: 'de mediana edad', a: ['middle-aged', 'middle aged'], why: 'de mediana edad = middle-aged.' }
    ]},
    { title: 'C. Personalidad', items: [
      { id: 'b2u2-v11', k: 'mc', q: 'He hates parties. He\'s very ___.', o: ['shy', 'talkative', 'confident'], a: 'shy', why: 'shy = tímido.' },
      { id: 'b2u2-v12', k: 'mc', q: 'She always pays for my coffee. She\'s so ___!', o: ['generous', 'lazy', 'polite'], a: 'generous', why: 'generous = generoso.' },
      { id: 'b2u2-v13', k: 'mc', q: 'He always says "please" and "thank you". He\'s very ___.', o: ['polite', 'brave', 'funny'], a: 'polite', why: 'polite = educado.' },
      { id: 'b2u2-v14', k: 'mc', q: 'She talks all the time in class. She\'s very ___.', o: ['talkative', 'shy', 'cheerful'], a: 'talkative', why: 'talkative = platicador.' },
      { id: 'b2u2-v15', k: 'write', instr: 'Traduce al inglés:', q: 'valiente', a: ['brave'], why: 'valiente = brave.' },
      { id: 'b2u2-v16', k: 'mc', q: '"What\'s your sister like?" pregunta por…', o: ['su personalidad', 'su apariencia', 'lo que le gusta'], a: 'su personalidad', why: 'What is she like? = ¿Cómo es de personalidad?' }
    ]},
    { title: 'D. Formas débiles', items: [
      { id: 'b2u2-v17', k: 'mc', q: '¿Qué palabra suena débil en "The name of her dog is Max"?', o: ['of', 'name', 'dog'], a: 'of', why: 'Las preposiciones van débiles.' },
      { id: 'b2u2-v18', k: 'mc', q: '¿Qué palabra suena débil en "I have an interview for a job"?', o: ['for', 'interview', 'job'], a: 'for', why: 'for es preposición: débil.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2A ---------- */
U.pages.push({
  id: 'b2u2-ewb-2a', lesson: 'eWorkbook', skill: '2A · Language', title: 'Como en tu eWorkbook: 2A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 2 eWorkbook</i>, Unit 2), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: comparativos', note: 'Como en la plataforma: escribe el comparativo del adjetivo entre paréntesis.', items: [
      { id: 'b2u2-e001', k: 'blank', q: 'Antigua is ___ than Guatemala City. (small)', a: ['smaller'], why: 'Corto: + -er.' },
      { id: 'b2u2-e002', k: 'blank', q: 'My cousin is ___ than me. (friendly)', a: ['friendlier', 'more friendly'], show: 'friendlier', why: 'Termina en -y: -ier.' },
      { id: 'b2u2-e003', k: 'blank', q: "Today's homework is ___ than yesterday's. (easy)", a: ['easier'], why: 'easy → easier.' },
      { id: 'b2u2-e004', k: 'blank', q: 'Is your school ___ from here than the park? (far)', a: ['farther', 'further'], show: 'farther', why: 'far → farther (irregular).' },
      { id: 'b2u2-e005', k: 'blank', q: 'Your new phone is ___ than mine. (nice)', a: ['nicer'], why: 'Termina en -e: + -r.' },
      { id: 'b2u2-e006', k: 'blank', q: 'The traffic is ___ on Fridays than on Mondays. (bad)', a: ['worse'], why: 'bad → worse (irregular).' },
      { id: 'b2u2-e007', k: 'blank', q: 'This street is ___ than the main road. (safe)', a: ['safer'], why: 'safe → safer.' },
      { id: 'b2u2-e008', k: 'blank', q: 'Your tamales are ___ than the ones at the market! (good)', a: ['better'], why: 'good → better (irregular).' },
      { id: 'b2u2-e009', k: 'blank', q: 'It was ___ in Zacapa than in Xela. (hot)', a: ['hotter'], why: 'Vocal + consonante: hot → hotter.' },
      { id: 'b2u2-e010', k: 'blank', q: 'The shuttle was ___ than the bus. (fast)', a: ['faster'], why: 'fast → faster.' }
    ]},
    { title: '2 · Grammar: escribe la oración', note: 'Como en la plataforma: usa las palabras para escribir una oración con comparativo.', items: [
      { id: 'b2u2-e011', k: 'write', q: 'the market / a bit / cheap / the supermarket', a: ['The market is a bit cheaper than the supermarket'], show: 'The market is a bit cheaper than the supermarket.', why: 'a bit + comparativo + than.' },
      { id: 'b2u2-e012', k: 'write', q: 'Guatemala City / much / crowded / my town', a: ['Guatemala City is much more crowded than my town'], show: 'Guatemala City is much more crowded than my town.', why: 'crowded es largo: more crowded.' },
      { id: 'b2u2-e013', k: 'write', q: 'my bedroom / quiet / the kitchen', a: ['My bedroom is quieter than the kitchen', 'My bedroom is more quiet than the kitchen'], show: 'My bedroom is quieter than the kitchen.', why: 'quiet → quieter.' },
      { id: 'b2u2-e014', k: 'write', q: 'motorcycles / a lot / dangerous / bikes', a: ['Motorcycles are a lot more dangerous than bikes'], show: 'Motorcycles are a lot more dangerous than bikes.', why: 'a lot + more dangerous.' },
      { id: 'b2u2-e015', k: 'write', q: 'the library / less / noisy / the cafeteria', a: ['The library is less noisy than the cafeteria'], show: 'The library is less noisy than the cafeteria.', why: 'less + adjetivo + than.' },
      { id: 'b2u2-e016', k: 'write', q: 'your brother / tall / your dad ?', a: ['Is your brother taller than your dad'], show: 'Is your brother taller than your dad?', why: 'Pregunta: Is + sujeto + comparativo.' }
    ]},
    { title: '3 · Pronunciation: la terminación -er', note: 'En la plataforma grabas tu voz. Aquí escucha, elige la palabra que oyes y repite: -er suena débil.', items: [
      { id: 'b2u2-e017', k: 'mc', instr: 'Escucha. ¿Qué palabra oyes?', say: 'Bus tickets were cheaper than train tickets.', o: ['cheaper', 'cheap', 'cheapest'], a: 'cheaper', why: 'Bus tickets were cheaper than train tickets.' },
      { id: 'b2u2-e018', k: 'mc', instr: 'Escucha. ¿Qué palabra oyes?', say: 'The village is quieter than the city.', o: ['quieter', 'quiet', 'quietest'], a: 'quieter', why: 'The village is quieter than the city.' },
      { id: 'b2u2-e019', k: 'mc', instr: 'Escucha. ¿Qué palabra oyes?', say: "You're always busier than me!", o: ['busier', 'busy', 'busiest'], a: 'busier', why: "You're always busier than me!" },
      { id: 'b2u2-e020', k: 'mc', instr: 'Escucha. ¿Qué palabra oyes?', say: 'Her hair is darker than mine.', o: ['darker', 'dark', 'darkest'], a: 'darker', why: 'Her hair is darker than mine.' },
      { id: 'b2u2-e021', k: 'mc', instr: 'Escucha. ¿Qué palabra oyes?', say: 'Is your house bigger than ours?', o: ['bigger', 'big', 'biggest'], a: 'bigger', why: 'Is your house bigger than ours?' },
      { id: 'b2u2-e022', k: 'mc', instr: 'Escucha. ¿Qué palabra oyes?', say: "It's noisier here than at home.", o: ['noisier', 'noisy', 'noisiest'], a: 'noisier', why: "It's noisier here than at home." }
    ]},
    { title: '4 · Vocabulary: adjetivos para lugares', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b2u2-e023', k: 'mc', q: 'The fridge is ___. We need to go shopping!', o: ['empty', 'crowded', 'safe'], a: 'empty', why: 'empty = vacío.' },
      { id: 'b2u2-e024', k: 'mc', q: "Turn on the light. It's really ___ in here.", o: ['dark', 'light', 'ugly'], a: 'dark', why: 'dark = oscuro.' },
      { id: 'b2u2-e025', k: 'mc', q: "Don't walk there at night. It's ___.", o: ['dangerous', 'lovely', 'friendly'], a: 'dangerous', why: 'dangerous = peligroso.' },
      { id: 'b2u2-e026', k: 'mc', q: 'The people in my new office are ___. Nobody talks to me.', o: ['unfriendly', 'crowded', 'beautiful'], a: 'unfriendly', why: 'unfriendly = poco amable.' },
      { id: 'b2u2-e027', k: 'mc', q: "The food at that restaurant was ___. I'm never going back!", o: ['horrible', 'dark', 'empty'], a: 'horrible', why: 'horrible = horrible.' },
      { id: 'b2u2-e028', k: 'mc', q: "What a ___ day! Let's go to the lake.", o: ['lovely', 'safe', 'crowded'], a: 'lovely', why: 'lovely = precioso.' }
    ]},
    { title: '5 · Vocabulary: escribe el opuesto', note: 'Como en la plataforma: la palabra en MAYÚSCULAS no tiene sentido. Escribe su opuesto.', items: [
      { id: 'b2u2-e029', k: 'blank', q: "Everyone likes Don Julio. He's very UNFRIENDLY. → ___", a: ['friendly'], why: 'unfriendly ↔ friendly.' },
      { id: 'b2u2-e030', k: 'blank', q: "The bus was EMPTY. I couldn't find a seat! → ___", a: ['crowded'], why: 'empty ↔ crowded.' },
      { id: 'b2u2-e031', k: 'blank', q: 'I hate that building. It\'s so BEAUTIFUL! → ___', a: ['ugly'], why: 'beautiful ↔ ugly.' },
      { id: 'b2u2-e032', k: 'blank', q: 'The kitchen is DARK in the morning. The sun comes in the window. → ___', a: ['light'], why: 'dark ↔ light.' },
      { id: 'b2u2-e033', k: 'blank', q: 'My street is DANGEROUS. Children play outside all day. → ___', a: ['safe'], why: 'dangerous ↔ safe.' },
      { id: 'b2u2-e034', k: 'blank', q: 'This soup is HORRIBLE. Can I have some more? → ___', a: ['lovely', 'delicious', 'great'], show: 'lovely', why: 'horrible ↔ lovely.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2B ---------- */
U.pages.push({
  id: 'b2u2-ewb-2b', lesson: 'eWorkbook', skill: '2B · Skills', title: 'Como en tu eWorkbook: 2B',
  html: `<p class="lead">Una entrevista con Camila, que tiene un estudio de fotografía. Los ejercicios 1, 2 y 3 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿qué palabras oyes?', note: 'Como en la plataforma: marca las palabras de apariencia que crees que vas a oír. Después escucha y revisa.', audio: { label: 'Entrevista con Camila', say: ["Today I'm talking to Camila, who runs a photography studio. Camila, your photos are different, aren't they?", "Yes. I take photos of real people for a clothing store. My models are elderly, young, tall, short, slim, a little overweight. Everyone!", "Why?", "Because people are tired of seeing perfect faces. They want to see people like them.", "Did you always want to be a photographer?", "No. I wanted to be a model, but they told me to cut my long, curly hair, and I said no!", "What's important for a good photo?", "A person's personality. A big smile is better than a pretty face.", "Is your business doing well?", "At first, it was difficult. We started two years ago. But now it's much better, and we have ten clients."] }, items: [
      { id: 'b2u2-e035', k: 'check', q: 'Which words does Camila use?', o: ['elderly', 'young', 'bald', 'tall', 'short', 'bearded', 'slim', 'middle-aged', 'overweight'], a: ['elderly', 'young', 'tall', 'short', 'slim', 'overweight'], why: 'No dice bald, bearded ni middle-aged.' }
    ]},
    { title: '2 · Listening: ¿qué palabra usa?', note: 'Como en la plataforma: escucha otra vez y escribe la palabra que usa Camila en lugar de la palabra en MAYÚSCULAS.', items: [
      { id: 'b2u2-e036', k: 'write', q: 'Camila OWNS a photography studio.', a: ['runs'], why: '"who runs a photography studio".' },
      { id: 'b2u2-e037', k: 'write', q: 'People are BORED WITH seeing perfect faces.', a: ['tired of'], why: '"tired of seeing perfect faces".' },
      { id: 'b2u2-e038', k: 'write', q: 'They want to see people SIMILAR TO them.', a: ['like'], why: '"people like them".' },
      { id: 'b2u2-e039', k: 'write', q: 'A big smile is better than a BEAUTIFUL face.', a: ['pretty'], why: '"a pretty face".' },
      { id: 'b2u2-e040', k: 'write', q: 'IN THE BEGINNING, it was difficult.', a: ['at first'], why: '"At first, it was difficult".' },
      { id: 'b2u2-e041', k: 'write', q: "Now it's A LOT better.", a: ['much'], why: '"now it\'s much better".' }
    ]},
    { title: '3 · Listening: elige la respuesta', note: 'Como en la plataforma: lee las preguntas, escucha otra vez y elige.', items: [
      { id: 'b2u2-e042', k: 'mc', q: 'When did Camila start her business?', o: ['two years ago', 'last year', 'five years ago'], a: 'two years ago', why: '"We started two years ago".' },
      { id: 'b2u2-e043', k: 'mc', q: 'What does Camila say about her models?', o: ['They are all different.', 'They are all young.', 'They are all tall.'], a: 'They are all different.', why: 'Hay elderly, young, tall, short…' },
      { id: 'b2u2-e044', k: 'mc', q: "Why didn't Camila become a model?", o: ["She didn't want to cut her hair.", 'She was too short.', 'She wanted a quieter job.'], a: "She didn't want to cut her hair.", why: '"they told me to cut my long, curly hair, and I said no".' },
      { id: 'b2u2-e045', k: 'mc', q: 'What is important for a good photo?', o: ["the person's personality", 'expensive clothes', 'a pretty face'], a: "the person's personality", why: '"A person\'s personality".' },
      { id: 'b2u2-e046', k: 'mc', q: 'How is her business now?', o: ["It's much better.", "It's very difficult.", "It's closing."], a: "It's much better.", why: '"now it\'s much better".' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras para formar palabras de apariencia.', items: [
      { id: 'b2u2-e047', k: 'blank', q: 'YAWV → ___', a: ['wavy'], why: 'wavy = ondulado.' },
      { id: 'b2u2-e048', k: 'blank', q: 'GHTARTSI → ___', a: ['straight'], why: 'straight = lacio.' },
      { id: 'b2u2-e049', k: 'blank', q: 'DEBRA → ___', a: ['beard'], why: 'beard = barba.' },
      { id: 'b2u2-e050', k: 'blank', q: 'DLAB → ___', a: ['bald'], why: 'bald = calvo.' },
      { id: 'b2u2-e051', k: 'blank', q: 'YLLDEER → ___', a: ['elderly'], why: 'elderly = de edad avanzada.' },
      { id: 'b2u2-e052', k: 'blank', q: 'MILS → ___', a: ['slim'], why: 'slim = delgado.' },
      { id: 'b2u2-e053', k: 'blank', q: 'VYEAH → ___', a: ['heavy'], why: 'heavy = corpulento.' },
      { id: 'b2u2-e054', k: 'blank', q: 'SNIGRRAE → ___', a: ['earrings'], why: 'earrings = aretes.' }
    ]},
    { title: '5 · Listening: formas débiles', note: 'Como en la plataforma: marca las palabras que suenan débiles. Escucha para revisar.', items: [
      { id: 'b2u2-e055', k: 'check', keepOrder: true, say: 'What an interesting idea!', q: 'What an interesting idea!', o: ['What', 'an', 'interesting', 'idea'], a: ['an'], why: 'an suena débil: "ən".' },
      { id: 'b2u2-e056', k: 'check', keepOrder: true, say: 'At first, it was difficult.', q: 'At first, it was difficult.', o: ['At', 'first', 'it', 'was', 'difficult'], a: ['At', 'was'], why: 'at y was suenan débiles.' },
      { id: 'b2u2-e057', k: 'check', keepOrder: true, say: 'People are tired of perfect faces.', q: 'People are tired of perfect faces.', o: ['People', 'are', 'tired', 'of', 'perfect', 'faces'], a: ['are', 'of'], why: 'are y of suenan débiles.' },
      { id: 'b2u2-e058', k: 'check', keepOrder: true, say: 'She takes photos for a store.', q: 'She takes photos for a store.', o: ['She', 'takes', 'photos', 'for', 'a', 'store'], a: ['for', 'a'], why: 'for y a suenan débiles.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2C ---------- */
U.pages.push({
  id: 'b2u2-ewb-2c', lesson: 'eWorkbook', skill: '2C · Language', title: 'Como en tu eWorkbook: 2C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: superlativos', note: 'Como en la plataforma: escribe el superlativo (con the) del adjetivo entre paréntesis.', items: [
      { id: 'b2u2-e059', k: 'blank', q: "Doña Carmen is ___ person in our town. She's 101! (old)", a: ['the oldest'], why: 'the + -est.' },
      { id: 'b2u2-e060', k: 'blank', q: 'Which planet is ___ from the sun? (far)', a: ['the farthest', 'the furthest'], show: 'the farthest', why: 'far → the farthest.' },
      { id: 'b2u2-e061', k: 'blank', q: 'Pablo won the prize for ___ drawing in the class. (good)', a: ['the best'], why: 'good → the best.' },
      { id: 'b2u2-e062', k: 'blank', q: "This is ___ pizza on the menu. It's for twelve people! (big)", a: ['the biggest'], why: 'big → the biggest.' },
      { id: 'b2u2-e063', k: 'blank', q: "What's ___ way to get to the airport at night? (safe)", a: ['the safest'], why: 'safe → the safest.' },
      { id: 'b2u2-e064', k: 'blank', q: 'That was ___ movie of the year. I fell asleep! (bad)', a: ['the worst'], why: 'bad → the worst.' },
      { id: 'b2u2-e065', k: 'blank', q: 'Saturday is ___ day at the market. (crowded)', a: ['the most crowded'], why: 'Largo: the most crowded.' },
      { id: 'b2u2-e066', k: 'blank', q: 'Who is ___ person in your family? (funny)', a: ['the funniest'], why: 'funny → the funniest.' }
    ]},
    { title: '2 · Grammar: completa el texto', note: 'Como en la plataforma: escribe la palabra correcta. Son los premios del club de correr.', items: [
      { id: 'b2u2-e067', k: 'blank', q: 'Everybody loves Rosa, so she was the ___ popular runner in the club.', a: ['most'], why: 'popular es largo: the most popular.' },
      { id: 'b2u2-e068', k: 'blank', q: 'Tomás helps everyone, so he got the prize for ___ kindest person.', a: ['the'], why: 'Superlativo con the.' },
      { id: 'b2u2-e069', k: 'blank', q: 'Ana runs every day. She was the ___ runner this year.', a: ['fastest', 'best'], show: 'fastest', why: 'fast → the fastest.' },
      { id: 'b2u2-e070', k: 'blank', q: 'Luis ran up a volcano. That was the ___ exciting race!', a: ['most'], why: 'exciting es largo: the most exciting.' },
      { id: 'b2u2-e071', k: 'blank', q: 'It was one of the ___ nights of my life!', a: ['best', 'happiest'], show: 'best', why: 'one of the best…' }
    ]},
    { title: '3 · Pronunciation: superlativos', note: 'En la plataforma grabas tu voz. Aquí escucha, elige lo que oyes y repite.', items: [
      { id: 'b2u2-e072', k: 'mc', instr: 'Escucha. ¿Qué oyes?', say: "What's the most exciting city in the world?", o: ['the most exciting', 'more exciting', 'exciting'], a: 'the most exciting', why: "What's the most exciting city in the world?" },
      { id: 'b2u2-e073', k: 'mc', instr: 'Escucha. ¿Qué oyes?', say: "She's the kindest person I know.", o: ['the kindest', 'kinder', 'kind'], a: 'the kindest', why: "She's the kindest person I know." },
      { id: 'b2u2-e074', k: 'mc', instr: 'Escucha. ¿Qué oyes?', say: 'Our cat is lazier than our dog.', o: ['lazier', 'the laziest', 'lazy'], a: 'lazier', why: 'Our cat is lazier than our dog.' },
      { id: 'b2u2-e075', k: 'mc', instr: 'Escucha. ¿Qué oyes?', say: "It's the funniest show on TV.", o: ['the funniest', 'funnier', 'funny'], a: 'the funniest', why: "It's the funniest show on TV." },
      { id: 'b2u2-e076', k: 'mc', instr: 'Escucha. ¿Qué oyes?', say: "Who's the most relaxed person in your family?", o: ['the most relaxed', 'more relaxed', 'relaxed'], a: 'the most relaxed', why: "Who's the most relaxed person in your family?" },
      { id: 'b2u2-e077', k: 'mc', instr: 'Escucha. ¿Qué oyes?', say: 'This is the nicest present I have.', o: ['the nicest', 'nicer', 'nice'], a: 'the nicest', why: 'This is the nicest present I have.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras para formar adjetivos de personalidad.', items: [
      { id: 'b2u2-e078', k: 'blank', q: "She's very NDFIOCNET. She isn't nervous before exams. → ___", a: ['confident'], why: 'confident = seguro de sí mismo.' },
      { id: 'b2u2-e079', k: 'blank', q: "My uncle is so SUNEGORE. He paid for everyone's dinner. → ___", a: ['generous'], why: 'generous = generoso.' },
      { id: 'b2u2-e080', k: 'blank', q: 'Say "please" and "thank you." It\'s important to be ETPOIL. → ___', a: ['polite'], why: 'polite = educado.' },
      { id: 'b2u2-e081', k: 'blank', q: "Marta is always smiling. She's very LFUREHCE. → ___", a: ['cheerful'], why: 'cheerful = alegre.' },
      { id: 'b2u2-e082', k: 'blank', q: "He talks all the time. He's really VLATIKATE. → ___", a: ['talkative'], why: 'talkative = platicador.' },
      { id: 'b2u2-e083', k: 'blank', q: "Diego got 100 on the test. He's really TMARS. → ___", a: ['smart'], why: 'smart = inteligente.' }
    ]},
    { title: '5 · Vocabulary: completa el adjetivo', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b2u2-e084', k: 'blank', q: 'She saved a cat from the river. She was very b___.', a: ['rave', 'brave'], show: 'brave', why: 'brave = valiente.' },
      { id: 'b2u2-e085', k: 'blank', q: "Everyone laughs at Pepe's jokes. He's really f___.", a: ['unny', 'funny'], show: 'funny', why: 'funny = chistoso.' },
      { id: 'b2u2-e086', k: 'blank', q: "Thanks for helping me. That's very k___ of you.", a: ['ind', 'kind'], show: 'kind', why: 'kind = amable.' },
      { id: 'b2u2-e087', k: 'blank', q: "My brother never helps at home. He's so l___!", a: ['azy', 'lazy'], show: 'lazy', why: 'lazy = perezoso.' },
      { id: 'b2u2-e088', k: 'blank', q: "Ana doesn't talk much in class. She's a little s___.", a: ['hy', 'shy'], show: 'shy', why: 'shy = tímido.' },
      { id: 'b2u2-e089', k: 'blank', q: "Everyone likes Mr. Pérez. He's a very p___ teacher.", a: ['opular', 'popular'], show: 'popular', why: 'popular = popular, querido.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2D ---------- */
U.pages.push({
  id: 'b2u2-ewb-2d', lesson: 'eWorkbook', skill: '2D · Skills', title: 'Como en tu eWorkbook: 2D',
  html: `<p class="lead">Lee la descripción de una persona que el autor admira. Los ejercicios 1 y 2 usan este texto.</p>
<div class="reading paras">
  <div class="rtitle">A woman I admire</div>
  <p><span class="en" data-n="1">A · My grandmother Elena was born in a small village near Cobán. When she was twenty, she moved to Guatemala City. She was short and slim, with long gray hair and a big smile.</span><span class="en" data-n="2">B · Elena didn't go to college, but she learned to sew. She opened a small clothing store and worked there for forty years. She also taught sewing to young women in her neighborhood.</span><span class="en" data-n="3">C · I admire my grandmother because she was hardworking and generous. She believed that everyone needs a chance, and she was always kind to her customers.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: ¿en qué párrafo está?', note: 'Como en la plataforma: elige A, B o C.', items: [
      { id: 'b2u2-e090', k: 'drop', keepOrder: true, q: 'why the writer admires her → ___', o: ['A', 'B', 'C'], a: 'C', why: 'Párrafo C: "I admire my grandmother because…".' },
      { id: 'b2u2-e091', k: 'drop', keepOrder: true, q: 'where she was from → ___', o: ['A', 'B', 'C'], a: 'A', why: 'Párrafo A: "born in a small village near Cobán".' },
      { id: 'b2u2-e092', k: 'drop', keepOrder: true, q: 'what she looked like → ___', o: ['A', 'B', 'C'], a: 'A', why: 'Párrafo A: "short and slim, with long gray hair".' },
      { id: 'b2u2-e093', k: 'drop', keepOrder: true, q: 'what her job was → ___', o: ['A', 'B', 'C'], a: 'B', why: 'Párrafo B: "She opened a small clothing store".' },
      { id: 'b2u2-e094', k: 'drop', keepOrder: true, q: 'what she believed → ___', o: ['A', 'B', 'C'], a: 'C', why: 'Párrafo C: "She believed that…".' },
      { id: 'b2u2-e095', k: 'drop', keepOrder: true, q: 'when she moved to the city → ___', o: ['A', 'B', 'C'], a: 'A', why: 'Párrafo A: "When she was twenty, she moved…".' }
    ]},
    { title: '2 · Writing: verbos en pasado', note: 'Como en la plataforma: escribe el verbo en pasado simple (afirmativo o negativo).', items: [
      { id: 'b2u2-e096', k: 'blank', q: 'Elena ___ to college. (not go)', a: ["didn't go", 'did not go'], why: "didn't + verbo." },
      { id: 'b2u2-e097', k: 'blank', q: 'She ___ to sew. (learn)', a: ['learned', 'learnt'], show: 'learned', why: 'learn → learned.' },
      { id: 'b2u2-e098', k: 'blank', q: 'She ___ a small clothing store. (open)', a: ['opened'], why: 'open → opened.' },
      { id: 'b2u2-e099', k: 'blank', q: 'She ___ there for forty years. (work)', a: ['worked'], why: 'work → worked.' },
      { id: 'b2u2-e100', k: 'blank', q: 'She ___ sewing to young women. (teach)', a: ['taught'], why: 'teach → taught (irregular).' },
      { id: 'b2u2-e101', k: 'blank', q: 'She ___ rich, but she was always generous. (not be)', a: ["wasn't", 'was not'], why: "be negativo: wasn't." }
    ]},
    { title: '3 · Writing: une con when', note: 'Como en la plataforma: une las oraciones con when de dos formas.', items: [
      { id: 'b2u2-e102', k: 'write', instr: 'Empieza con When:', q: "Elena was twenty. That's when she moved to the city.", a: ['When Elena was twenty, she moved to the city', 'When she was twenty, Elena moved to the city', 'When she was twenty, she moved to the city'], show: 'When Elena was twenty, she moved to the city.', why: 'When + oración, oración (con coma).' },
      { id: 'b2u2-e103', k: 'write', instr: 'Ahora pon when en el medio:', q: "Elena was twenty. That's when she moved to the city.", a: ['Elena moved to the city when she was twenty', 'She moved to the city when she was twenty'], show: 'Elena moved to the city when she was twenty.', why: 'Oración + when + oración (sin coma).' },
      { id: 'b2u2-e104', k: 'write', instr: 'Empieza con When:', q: 'Her children were small. At that time, she worked every day.', a: ['When her children were small, she worked every day', 'When her children were small, Elena worked every day'], show: 'When her children were small, she worked every day.', why: 'When + oración, oración.' },
      { id: 'b2u2-e105', k: 'write', instr: 'Ahora pon when en el medio:', q: 'Her children were small. At that time, she worked every day.', a: ['She worked every day when her children were small', 'Elena worked every day when her children were small'], show: 'She worked every day when her children were small.', why: 'Oración + when + oración.' },
      { id: 'b2u2-e106', k: 'write', instr: 'Empieza con When:', q: "Elena was young. At that time, girls didn't often go to college.", a: ["When Elena was young, girls didn't often go to college", "When she was young, girls didn't often go to college"], show: "When Elena was young, girls didn't often go to college.", why: 'When + oración, oración.' },
      { id: 'b2u2-e107', k: 'write', instr: 'Ahora pon when en el medio:', q: "Elena was young. At that time, girls didn't often go to college.", a: ["Girls didn't often go to college when Elena was young", "Girls didn't often go to college when she was young"], show: "Girls didn't often go to college when Elena was young.", why: 'Oración + when + oración.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 2 ---------- */
U.pages.push({
  id: 'b2u2-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 2', title: 'Como en tu eWorkbook: Review 2',
  html: `<p class="lead">La actividad 4 de 2D de la plataforma es escribir tu propia descripción: escríbela en tu cuaderno con tres párrafos, como el de Elena. Aquí sigue el repaso: un podcast sobre dos hermanos, con las mismas tres actividades de escucha.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha el podcast sobre Daniel y Pablo, y elige.', audio: { label: 'Podcast: Two brothers', say: ["Today on our podcast, we meet Daniel and Pablo Ruiz. They're brothers, and they're both chefs, but they're very different.", "Daniel is two years older. He's tall and thin, with short black hair and a beard. As a child, he was quiet and polite.", "Pablo is shorter and a little overweight, and he has curly brown hair. He was a noisy, talkative child, and he's still the funnier brother!", "Daniel works at a restaurant in Antigua. Pablo is more famous. He has a cooking show on TV.", "Do they argue? Not often! Daniel cooks traditional food, and Pablo prefers modern dishes. They say that's why they're the best team."] }, items: [
      { id: 'b2u2-e108', k: 'mc', keepOrder: true, q: 'What do Daniel and Pablo do?', o: ["They're both chefs.", 'Daniel is a chef and Pablo is a waiter.'], a: "They're both chefs.", why: '"they\'re both chefs".' },
      { id: 'b2u2-e109', k: 'mc', keepOrder: true, q: 'Do they look similar?', o: ['Yes, they do.', "No, they don't."], a: "No, they don't.", why: 'Uno es alto y delgado; el otro, más bajo y con pelo rizado.' }
    ]},
    { title: '2 · Listening: ¿Daniel o Pablo?', note: 'Como en la plataforma: escucha otra vez y elige de quién habla.', items: [
      { id: 'b2u2-e110', k: 'drop', keepOrder: true, q: 'He was a quiet and polite child. → ___', o: ['Daniel', 'Pablo'], a: 'Daniel', why: '"As a child, he was quiet and polite" (Daniel).' },
      { id: 'b2u2-e111', k: 'drop', keepOrder: true, q: "He's two years older. → ___", o: ['Daniel', 'Pablo'], a: 'Daniel', why: '"Daniel is two years older".' },
      { id: 'b2u2-e112', k: 'drop', keepOrder: true, q: 'He has curly brown hair. → ___', o: ['Daniel', 'Pablo'], a: 'Pablo', why: 'Pablo "has curly brown hair".' },
      { id: 'b2u2-e113', k: 'drop', keepOrder: true, q: 'He has a beard. → ___', o: ['Daniel', 'Pablo'], a: 'Daniel', why: 'Daniel tiene "a beard".' },
      { id: 'b2u2-e114', k: 'drop', keepOrder: true, q: "He's a little overweight. → ___", o: ['Daniel', 'Pablo'], a: 'Pablo', why: 'Pablo is "a little overweight".' },
      { id: 'b2u2-e115', k: 'drop', keepOrder: true, q: 'He was a talkative child. → ___', o: ['Daniel', 'Pablo'], a: 'Pablo', why: 'Pablo "was a noisy, talkative child".' }
    ]},
    { title: '3 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b2u2-e116', k: 'mc', keepOrder: true, q: 'Daniel works at a restaurant in Antigua.', o: ['True', 'False'], a: 'True', why: '"Daniel works at a restaurant in Antigua".' },
      { id: 'b2u2-e117', k: 'mc', keepOrder: true, q: 'Daniel is more famous than Pablo.', o: ['True', 'False'], a: 'False', why: '"Pablo is more famous".' },
      { id: 'b2u2-e118', k: 'mc', keepOrder: true, q: 'The brothers often argue.', o: ['True', 'False'], a: 'False', why: '"Do they argue? Not often!"' },
      { id: 'b2u2-e119', k: 'mc', keepOrder: true, q: 'Pablo prefers modern dishes.', o: ['True', 'False'], a: 'True', why: '"Pablo prefers modern dishes".' },
      { id: 'b2u2-e120', k: 'mc', keepOrder: true, q: 'Pablo has a cooking show on the radio.', o: ['True', 'False'], a: 'False', why: 'Es "on TV".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 2 (lectura) ---------- */
U.pages.push({
  id: 'b2u2-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 2', title: 'Como en tu eWorkbook: Review 2 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Our readers' choice: the best and the worst in town</div>
  <p><span class="en" data-n="1">BEST PLACE TO RELAX · Most of you voted for the lake. It's quieter than the park, and the views are lovely, especially at sunset.</span><span class="en" data-n="2">FRIENDLIEST PLACE · The Saturday market won this prize. One reader said, "The sellers are the kindest people in town. They always say hello, even to strangers."</span><span class="en" data-n="3">MOST CROWDED STREET · No surprises here! Main Street is the busiest street in town, and it's also the noisiest. Readers said it's safe, but walking there at six in the evening is horrible.</span><span class="en" data-n="4">WORST FOOD · Sorry, Café Rápido! Many readers said its hamburgers were the worst they ever ate. One reader wrote, "It was cold and expensive. Never again!"</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué dice el blog?', note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b2u2-e121', k: 'drop', keepOrder: true, q: 'The best place to relax is the ___.', o: ['lake', 'park'], a: 'lake', why: 'Párrafo 1.' },
      { id: 'b2u2-e122', k: 'drop', keepOrder: true, q: 'The lake is ___ than the park.', o: ['quieter', 'noisier'], a: 'quieter', why: '"It\'s quieter than the park".' },
      { id: 'b2u2-e123', k: 'drop', keepOrder: true, q: 'The sellers at the market are very ___.', o: ['kind', 'shy'], a: 'kind', why: '"the kindest people in town".' },
      { id: 'b2u2-e124', k: 'drop', keepOrder: true, q: 'Main Street is the ___ street in town.', o: ['busiest', 'emptiest'], a: 'busiest', why: '"the busiest street in town".' },
      { id: 'b2u2-e125', k: 'drop', keepOrder: true, q: "Readers think Café Rápido's hamburgers are the ___.", o: ['worst', 'best'], a: 'worst', why: '"the worst they ever ate".' }
    ]},
    { title: '2 · Reading: completa con una o dos palabras', note: 'Como en la plataforma: usa palabras del blog.', items: [
      { id: 'b2u2-e126', k: 'blank', q: 'The views at the lake are lovely, especially at ___.', a: ['sunset'], why: 'Párrafo 1.' },
      { id: 'b2u2-e127', k: 'blank', q: 'The friendliest place is the Saturday ___.', a: ['market'], why: 'Párrafo 2.' },
      { id: 'b2u2-e128', k: 'blank', q: 'The sellers say hello, even to ___.', a: ['strangers'], why: 'Párrafo 2.' },
      { id: 'b2u2-e129', k: 'blank', q: 'Main Street is also the ___ street.', a: ['noisiest'], why: 'Párrafo 3.' },
      { id: 'b2u2-e130', k: 'blank', q: 'Walking on Main Street at six in the evening is ___.', a: ['horrible'], why: 'Párrafo 3.' },
      { id: 'b2u2-e131', k: 'blank', q: 'One reader said the hamburger was cold and ___.', a: ['expensive'], why: 'Párrafo 4.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u2-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>. Al terminar esta unidad toca el repaso de las unidades 1 y 2 (SB p.20–21). SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.12 · 2A</td><td>1A, 3</td><td>adjetivos para lugares; leer sobre primeras citas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.93 · Vocabulary practice</td><td>2A: 1, 2</td><td>adjetivos para lugares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.13 · 2A</td><td>4, 5</td><td>las reglas del comparativo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.78 · Grammar practice</td><td>1, 2</td><td>comparativos, much y a bit</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.14 · 2B</td><td>1, 2</td><td>describir la apariencia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.94 · Vocabulary practice</td><td>1, 2</td><td>apariencia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.15 · 2B</td><td>8A</td><td>formas débiles</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.16–17 · 2C</td><td>1, 2, 3, 4, 6, 7A</td><td>personalidad; el anuario; superlativos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.95 · Vocabulary practice</td><td>1, 2, 3</td><td>adjetivos de personalidad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.79 · Grammar practice</td><td>1, 2, 3</td><td>superlativos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.18–19 · 2D</td><td>2, 3, 4, 5A, 5B, 6</td><td>la descripción de Hannah; párrafos; when; tu descripción</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.170 · Writing practice</td><td>todos</td><td>describir a una persona</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.20–21</td><td>Review and Practice 1 y 2</td><td>repaso de las dos unidades</td><td><span class="prio p1">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.128 · 2A</td><td>1, 2, 3, 4</td><td>comparativos y lugares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.129 · 2B</td><td>4</td><td>ordenar letras: apariencia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.130 · 2C</td><td>1, 2, 3, 4</td><td>superlativos y personalidad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.131 · 2D</td><td>1, 2, 3</td><td>la descripción de Florence Nightingale y when</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.132–133</td><td>Review and Practice 2</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 2.3, 2.5, 2.7, 2.8, 2.12…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.108 y p.114: 2A y 2C): son en pareja.</li>
</ul>`
});

/* ---------- Repaso de las unidades 1 y 2 ---------- */
U.pages.push({
  id: 'b2u2-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 1 y 2',
  html: `
<p class="lead">El repaso del libro está en SB p.20–21. Aquí tienes ejercicios propios que mezclan las unidades 1 y 2, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.21)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. ¿Cuál NO es correcta?', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b2u2-rp01', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['What time left you work?', 'What time did you leave work?', 'Were you tired after work?'], a: 'What time left you work?', why: 'Falta did: What time did you leave…?' },
      { id: 'b2u2-rp02', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['I hope to visiting Peru.', 'I hope to visit Peru.', "I'd like to visit Peru."], a: 'I hope to visiting Peru.', why: 'hope + to + verbo base: I hope to visit.' },
      { id: 'b2u2-rp03', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['Antigua is more small than Xela.', 'Antigua is smaller than Xela.', 'Xela is bigger than Antigua.'], a: 'Antigua is more small than Xela.', why: 'small → smaller.' },
      { id: 'b2u2-rp04', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['She is the more patient person in my family.', 'She is the most patient person in my family.', 'He is the funniest person in my family.'], a: 'She is the more patient person in my family.', why: 'Superlativo: the most.' },
    ]},
    { title: 'B. Completa', items: [
      { id: 'b2u2-rp05', k: 'blank', q: '___ you a good student in high school?', a: ['Were'], why: 'Con be: Were you…?' },
      { id: 'b2u2-rp06', k: 'blank', q: 'How long ___ you stay in Antigua?', a: ['did'], why: 'stay es otro verbo: did.' },
      { id: 'b2u2-rp07', k: 'blank', q: 'My phone is ___ (new) than yours.', a: ['newer'], why: 'new → newer.' },
      { id: 'b2u2-rp08', k: 'blank', q: 'I stayed home ___ I was sick.', a: ['because'], why: 'Razón: because.' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b2u2-rp09', k: 'mc', q: 'math · geography · literature · preschool', o: ['preschool', 'math', 'geography', 'literature'], a: 'preschool', why: 'preschool es un tipo de escuela; los otros son materias.' },
      { id: 'b2u2-rp10', k: 'mc', q: 'save money · earn money · buy a car · join a gym', o: ['join a gym', 'save money', 'earn money', 'buy a car'], a: 'join a gym', why: 'join a gym es un propósito de salud; los otros, de dinero.' },
      { id: 'b2u2-rp11', k: 'mc', q: 'beard · mustache · glasses · talkative', o: ['talkative', 'beard', 'mustache', 'glasses'], a: 'talkative', why: 'talkative es personalidad; los otros describen la cara.' },
      { id: 'b2u2-rp12', k: 'mc', q: 'ugly · lovely · horrible · confident', o: ['confident', 'ugly', 'lovely', 'horrible'], a: 'confident', why: 'confident describe personas; los otros, lugares.' }
    ]}
  ],
  checklist: [
    '1A · Nombro cinco materias.',
    '1A · Escribo dos preguntas en pasado sobre la escuela de alguien.',
    '1B · Escribo una oración con because.',
    '1C · Escribo una pregunta con need to.',
    '1D · Digo cinco frases para hacer sugerencias.',
    '1D · Digo tres frases para mostrar comprensión.',
    '2A · Nombro cinco adjetivos para describir lugares.',
    '2A · Escribo dos oraciones que comparan dos ciudades.',
    '2B · Nombro cinco adjetivos para describir la apariencia.',
    '2C · Escribo dos oraciones sobre mí y mi familia con superlativos.',
    '2C · Nombro cinco adjetivos de personalidad.',
    '2D · Escribo una oración con when que une dos hechos del pasado.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u2-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Lugares</b></td><td>dark / light · empty / crowded · safe / dangerous · beautiful / ugly</td></tr>
    <tr><td><b>Comparativos</b></td><td>cheaper · bigger · easier · more popular · better · worse + than</td></tr>
    <tr><td><b>Superlativos</b></td><td>the cheapest · the biggest · the easiest · the most popular · the best · the worst</td></tr>
    <tr><td><b>Apariencia</b></td><td>She's tall and slim. · He has short gray hair and a beard. · She wears glasses.</td></tr>
    <tr><td><b>Personalidad</b></td><td>kind · funny · shy · polite · confident · generous · brave · lazy</td></tr>
    <tr><td><b>Preguntas</b></td><td>What does she look like? · What is she like?</td></tr>
    <tr><td><b>Escuchar</b></td><td>Lee las preguntas antes · las palabras pequeñas van débiles</td></tr>
    <tr><td><b>Describir</b></td><td>3 párrafos: quién es · su vida · por qué la admiras</td></tr>
    <tr><td><b>when</b></td><td>When I was ten, I moved. · I moved when I was ten.</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Antes de seguir, haz el repaso de las unidades 1 y 2 (la sección anterior y SB p.20–21). Según el índice del libro, la Unidad 3, <i>On the move</i>, trae <i>have to / don't have to</i>, <i>be going to</i> para el futuro, el transporte y las actividades de vacaciones, y cómo llegar a un hotel.</p>
<button class="cta next-unit" type="button" data-goto="b2u3-inicio">Ir a la Unidad 3</button>`,
  checklist: [
    'Describo lugares con adjetivos opuestos.',
    'Formo comparativos con -er, more, better y worse.',
    'Uso than para comparar y much / a bit para la diferencia.',
    'Formo superlativos con the -est, the most, the best y the worst.',
    'Describo la apariencia con be, have y wear.',
    'Pongo el largo y el color antes de hair, sin -s.',
    'Nombro adjetivos de personalidad.',
    'Distingo What does she look like? de What is she like?',
    'Leo las preguntas antes de escuchar y busco las palabras clave.',
    'Escribo una descripción en tres párrafos.',
    'Uno dos hechos del pasado con when y pongo bien la coma.'
  ]
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
