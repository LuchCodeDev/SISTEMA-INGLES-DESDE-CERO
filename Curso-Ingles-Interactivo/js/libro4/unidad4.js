/* =========================================================
   Libro 4 · Unidad 4 · Places and homes
   Student's Book p.30–39 · Workbook p.140–145
   ========================================================= */
(function(){
var U = { n: 4, title: 'Places and homes', es: 'Lugares y casas', color: '#3B7BF6', sb: 'p.30–39', wb: 'p.140–145', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u4-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de los lugares de tu ciudad, decir cuánto hay de algo, describir una casa, comparar con precisión, entender los puntos clave de lo que alguien dice y escribir un correo informal bien organizado.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Cuantificadores</li><li>Comparativos, superlativos y <i>as … as</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Sustantivos compuestos</li><li>Frases con verbos comunes</li><li>Describir una casa</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>El acento de la oración</li><li>El sonido /ə/</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Los puntos clave</li><li>Unir consonantes iguales</li><li>Un correo informal</li><li>Marcadores informales</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">4A</span><span class="lt"><b>What makes your city great?</b><span>¿Qué hace genial a tu ciudad?</span></span><span class="lp">SB p.30</span></div>
    <div class="lesson"><span class="lc">4B</span><span class="lt"><b>City or country?</b><span>¿Ciudad o campo?</span></span><span class="lp">SB p.32</span></div>
    <div class="lesson"><span class="lc">4C</span><span class="lt"><b>A place to stay in NYC</b><span>Un lugar para quedarse en Nueva York</span></span><span class="lp">SB p.34</span></div>
    <div class="lesson"><span class="lc">4D</span><span class="lt"><b>Hope to hear from you soon!</b><span>¡Espero saber de ti pronto!</span></span><span class="lp">SB p.36</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>much, many, a lot of, a few, a little</b> (Libro 1, 7C) y <b>too, enough</b> (Libro 3, 4A).</li>
      <li><b>Comparativos y superlativos</b>, <i>(not) as … as</i>, <i>less</i> y <i>the least</i> (Libro 2, 2A, 2C y 7A).</li>
      <li>Lugares de la ciudad (Libro 1, 6C; Libro 3, 3A) y los cuartos de la casa (Libro 1, 6A).</li>
      <li>El <b>correo informal</b> (Libro 1, 2D; Libro 3, 1D) y los <b>puntos clave</b> (Libro 1, 6B; Libro 2, 7B).</li>
    </ul>
  </div>`
});

/* ---------- 4A Sustantivos compuestos ---------- */
U.pages.push({
  id: 'b4u4-compuestos', lesson: '4A', skill: 'Vocabulario', title: 'Sustantivos compuestos',
  html: `
<p class="lead">En 4A, cuatro personas cuentan qué hace genial a su ciudad (SB p.30). Un <b>sustantivo compuesto</b> une dos palabras para nombrar una sola cosa. Vocabulary practice (SB p.96):</p>
<div class="vgrid">
  <div class="vcard"><span class="en">art gallery</span><span class="es">galería de arte</span></div>
  <div class="vcard"><span class="en">bike path</span><span class="es">ciclovía</span></div>
  <div class="vcard"><span class="en">shopping mall</span><span class="es">centro comercial</span></div>
  <div class="vcard"><span class="en">nightclub</span><span class="es">discoteca</span></div>
  <div class="vcard"><span class="en">parking lot</span><span class="es">parqueo</span></div>
  <div class="vcard"><span class="en">department store</span><span class="es">tienda por departamentos</span></div>
  <div class="vcard"><span class="en">pedestrian area</span><span class="es">zona peatonal</span></div>
  <div class="vcard"><span class="en">traffic jam</span><span class="es">tráfico, embotellamiento</span></div>
  <div class="vcard"><span class="en">sports center</span><span class="es">centro deportivo</span></div>
  <div class="vcard"><span class="en">public transportation</span><span class="es">transporte público</span></div>
  <div class="vcard"><span class="en">downtown</span><span class="es">el centro</span></div>
  <div class="vcard"><span class="en">nightlife</span><span class="es">vida nocturna</span></div>
</div>
<div class="note imp"><div class="nt">El orden es al revés que en español</div><p>La palabra principal va <b>al final</b>: <i>art gallery</i> = una galería (de arte); <i>bike path</i> = un camino (para bicis). El acento va casi siempre en la primera palabra: <b>PAR</b>king lot, <b>TRAF</b>fic jam.</p></div>
<ul class="ex-list">
  <li><span class="en">There's always a traffic jam on Roosevelt Avenue.</span><span class="es">Siempre hay tráfico en la Roosevelt.</span></li>
  <li><span class="en">Sexta Avenida is a big pedestrian area downtown.</span><span class="es">La Sexta Avenida es una gran zona peatonal en el centro.</span></li>
</ul>`
});

/* ---------- 4A Cuantificadores ---------- */
U.pages.push({
  id: 'b4u4-cuantificadores', lesson: '4A', skill: 'Gramática', title: 'Cuantificadores',
  html: `
<p class="lead">Muchos son <b>repaso</b> (Libro 1, 7C; Libro 3, 4A). El cuadro Grammar de SB p.31 y Grammar practice p.82 los ordenan por cantidad y agregan <b>plenty of</b>, <b>no</b> y <b>none</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Cantidad</th><th>Incontables</th><th>Contables (plural)</th></tr></thead>
  <tbody>
    <tr><td><b>poca</b></td><td>not much · a little · (very) little</td><td>not many · a few · (very) few</td></tr>
    <tr><td><b>mucha</b></td><td colspan="2">a lot of · lots of · plenty of (= más que suficiente)</td></tr>
    <tr><td><b>cero</b></td><td colspan="2">not any · no · none (respuesta corta)</td></tr>
    <tr><td><b>más o menos de lo necesario</b></td><td>too much · not enough</td><td>too many · not enough</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">There isn't much time. Hurry up!</span><span class="es">No hay mucho tiempo.</span></li>
  <li><span class="en">We have plenty of food for everyone.</span><span class="es">Tenemos comida de sobra.</span></li>
  <li><span class="en">There's no milk. = There isn't any milk.</span><span class="es">No hay leche.</span></li>
  <li><span class="en">"How many tickets are left?" "None."</span><span class="es">"Ninguno."</span></li>
  <li><span class="en">There are too many cars and not enough buses.</span><span class="es">Hay demasiados carros y no suficientes buses.</span></li>
</ul>
<div class="note imp"><div class="nt">a few / a little o few / little</div><p><b>a few, a little</b> = algunos, un poco (suena positivo). <b>very few, very little</b> = casi nada (suena negativo): <span class="en">She speaks very little English.</span></p></div>
<div class="note tip"><div class="nt">Look!: en preguntas</div><p>Con incontables, <b>a lot of</b>: <span class="en">Was there a lot of traffic?</span> Con contables, <b>many</b> o <b>a lot of</b>: <span class="en">Did many people come?</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>There are too much people.</span></span><span class="right">There are too many people.</span></div>
  <div class="pair"><span class="wrong"><span>There isn't no bread.</span></span><span class="right">There isn't any bread. / There's no bread.</span></div>
</div>`
});

/* ---------- 4A Acento ---------- */
U.pages.push({
  id: 'b4u4-pron-acento', lesson: '4A', skill: 'Pronunciación', title: 'El acento con los cuantificadores',
  html: `
<p class="lead">En SB p.31 (ejercicio 7): en estas oraciones suenan fuertes el <b>cuantificador</b> y las palabras con significado; <i>of, a, to, the</i> van débiles.</p>
<ul class="ex-list stress">
  <li><span class="en">I've <b>been</b> to a <b>lot</b> of <b>museums</b>.</span></li>
  <li><span class="en">There are <b>plen</b>ty of <b>parks</b> in my <b>area</b>.</span></li>
  <li><span class="en">There's <b>too</b> much <b>traffic</b>.</span></li>
  <li><span class="en">We <b>don't</b> have e<b>nough</b> <b>time</b>.</span></li>
</ul>`
});

/* ---------- 4B Frases con verbos comunes ---------- */
U.pages.push({
  id: 'b4u4-verbos', lesson: '4B', skill: 'Vocabulario', title: 'Frases con verbos comunes',
  html: `
<p class="lead">En 4B comparas la vida en la ciudad y en el campo (SB p.32). Vocabulary practice (SB p.97) agrupa frases con ocho verbos muy comunes. Apréndelas juntas, como bloques:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>have</b></td><td>a party · coffee · a snack · a good time</td></tr>
    <tr><td><b>miss</b></td><td>someone a lot (extrañar) · a bus, a train · a class (perder)</td></tr>
    <tr><td><b>catch</b></td><td>a bus, a train (tomar a tiempo) · a cold (resfriarse) · a ball (atrapar)</td></tr>
    <tr><td><b>take</b></td><td>a photo · an exam · your coat off</td></tr>
    <tr><td><b>lose</b></td><td>weight (bajar de peso) · your keys · a game · touch (perder contacto)</td></tr>
    <tr><td><b>meet</b></td><td>someone for the first time · a friend for coffee · someone by chance</td></tr>
    <tr><td><b>keep</b></td><td>in touch · a secret · your promise · doing something (seguir haciendo)</td></tr>
    <tr><td><b>know</b></td><td>someone for a long time · a fact</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">miss tiene dos sentidos</div><p><span class="en">I miss my family.</span> = extraño a mi familia. <span class="en">I missed the bus.</span> = perdí la camioneta.</p></div>
<ul class="ex-list">
  <li><span class="en">I met my best friend by chance at the bus stop.</span><span class="es">Conocí a mi mejor amiga por casualidad en la parada.</span></li>
  <li><span class="en">He kept calling until I answered.</span><span class="es">Siguió llamando hasta que contesté.</span></li>
</ul>`
});

/* ---------- 4B Puntos clave ---------- */
U.pages.push({
  id: 'b4u4-escucha', lesson: '4B', skill: 'Escucha', title: 'Entender los puntos clave; unir consonantes iguales',
  html: `
<p class="lead">El cuadro Skill de SB p.32: para entender los <b>puntos clave</b> (Libro 1, 6B; Libro 2, 7B):</p>
<ul>
  <li>Se suelen <b>enfatizar</b> con frases como <i>most importantly</i> o <i>the main thing is</i>.</li>
  <li>Se <b>repiten</b> con otras palabras.</li>
  <li>Se apoyan con <b>ejemplos, razones</b> y más información.</li>
</ul>
<h3>Listening builder (SB p.33): consonantes iguales</h3>
<p>Si una palabra termina con el mismo sonido de consonante con que empieza la siguiente, se pronuncia <b>una sola vez</b>, un poco más largo:</p>
<ul class="ex-list">
  <li><span class="en">I'm meeting Tom.</span><span class="es">"I'meeting" (una sola m)</span></li>
  <li><span class="en">We get together.</span><span class="es">"ge-together" (una sola t)</span></li>
  <li><span class="en">It's similar.</span><span class="es">"it-similar": la s de it's y la de similar se unen</span></li>
</ul>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha y elige el punto clave', note: 'Fíjate en lo que se repite o se enfatiza.', items: [
      { id: 'b4u4-m1', k: 'mc', say: "I grew up in a small village near Tecpán, and I loved it. But the main thing is, there were no jobs. Most of my friends moved to the city to work, and in the end I did, too. I miss the fresh air, but I needed a job.", o: ['He moved to the city to find work.', 'He hates the city.', 'His friends live in the village.'], a: 'He moved to the city to find work.', why: '"the main thing is, there were no jobs… I needed a job."' },
      { id: 'b4u4-m2', k: 'mc', say: "Living downtown is so convenient. Most importantly, I can walk everywhere: to work, to the supermarket, to the gym. I don't need a car at all, and I never sit in traffic jams.", o: ['She can walk to most places.', 'She wants to buy a car.', 'The supermarket is far away.'], a: 'She can walk to most places.', why: '"Most importantly, I can walk everywhere".' },
      { id: 'b4u4-m3', k: 'mc', say: "People think the country is boring, but there's a lot to do. There's a market every Sunday, we play soccer in the evenings, and there's a festival every month. Honestly, I'm never bored here.", o: ['Life in the country is not boring.', 'The festival is on Sundays.', 'He plays soccer in the city.'], a: 'Life in the country is not boring.', why: 'Lo repite: "a lot to do", "never bored".' }
    ]}
  ]
});

/* ---------- 4C Describir una casa ---------- */
U.pages.push({
  id: 'b4u4-casas', lesson: '4C', skill: 'Vocabulario', title: 'Describir una casa',
  html: `
<p class="lead">En 4C eliges dónde quedarte en Nueva York (SB p.34). Vocabulary practice (SB p.98) da adjetivos para describir una casa y palabras para decir dónde está.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Adjetivo</th><th>Significa</th><th>Adjetivo</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td>bright</td><td>con mucha luz</td><td>dark</td><td>oscuro</td></tr>
    <tr><td>spacious, huge</td><td>amplio, enorme</td><td>tiny</td><td>diminuto</td></tr>
    <tr><td>modern</td><td>moderno</td><td>old-fashioned</td><td>anticuado</td></tr>
    <tr><td>stylish</td><td>con estilo, elegante</td><td>basic</td><td>sencillo, sin comodidades</td></tr>
    <tr><td>cozy</td><td>acogedor</td><td>comfortable</td><td>cómodo</td></tr>
    <tr><td>convenient</td><td>bien ubicado, práctico</td><td></td><td></td></tr>
  </tbody>
</table></div>
<h3>Dónde está</h3>
<div class="gloss">
  <span><b>village</b> aldea</span>
  <span><b>town</b> pueblo</span>
  <span><b>suburbs</b> las afueras</span>
  <span><b>the country</b> el campo</span>
  <span><b>apartment building</b> edificio de apartamentos</span>
  <span><b>basement</b> sótano</span>
  <span><b>first floor</b> planta baja</span>
  <span><b>top floor</b> último piso</span>
  <span><b>balcony</b> balcón</span>
  <span><b>roof terrace</b> terraza en el techo</span>
</div>
<div class="note imp"><div class="nt">first floor en inglés americano</div><p>En Estados Unidos, <b>first floor</b> es la planta baja, a nivel de la calle (como el "primer nivel" en Guatemala). El de arriba es el <b>second floor</b>.</p></div>
<div class="note err"><div class="nt">Falso amigo</div><p><b>convenient</b> = práctico, bien ubicado (no "conveniente" en el sentido de "te conviene").</p></div>`
});

/* ---------- 4C Comparativos ---------- */
U.pages.push({
  id: 'b4u4-comparativos', lesson: '4C', skill: 'Gramática', title: 'Comparativos, superlativos y <i>as … as</i>',
  html: `
<p class="lead">Las formas son <b>repaso</b> (Libro 2, 2A, 2C y 7A). El cuadro Grammar de SB p.35 y Grammar practice p.83 agregan palabras para decir <b>cuánta</b> diferencia hay.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Usa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>una diferencia pequeña</td><td><b>slightly</b> / a little + comparativo</td><td><span class="en">My room is slightly bigger than yours.</span></td></tr>
    <tr><td>una diferencia grande</td><td><b>far</b> / much + comparativo</td><td><span class="en">The bus is far cheaper than a taxi.</span></td></tr>
    <tr><td>menos</td><td><b>less</b> + adjetivo</td><td><span class="en">This hotel is less expensive.</span></td></tr>
    <tr><td>igual / no igual</td><td>(not) <b>as</b> … <b>as</b></td><td><span class="en">Xela isn't as hot as Zacapa.</span></td></tr>
    <tr><td>enfatizar el superlativo</td><td><b>by far</b> the…</td><td><span class="en">It's by far the best café in town.</span></td></tr>
    <tr><td>uno de varios</td><td><b>one of the</b> + superlativo + plural</td><td><span class="en">It's one of the oldest cities in America.</span></td></tr>
    <tr><td>el menos</td><td><b>the least</b> + adjetivo</td><td><span class="en">It's the least expensive option.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Superlativo + ever</div><p><span class="en">It's the best pizza I've ever eaten.</span> = la mejor pizza que he comido.</p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>It's more cheaper.</span></span><span class="right">It's cheaper. / It's far cheaper.</span></div>
  <div class="pair"><span class="wrong"><span>She's as tall than me.</span></span><span class="right">She's as tall as me.</span></div>
  <div class="pair"><span class="wrong"><span>one of the most beautiful city</span></span><span class="right">one of the most beautiful cities</span></div>
</div>`
});

/* ---------- 4C /ə/ ---------- */
U.pages.push({
  id: 'b4u4-pron-schwa', lesson: '4C', skill: 'Pronunciación', title: 'El sonido /ə/ en las comparaciones',
  html: `
<p class="lead">En SB p.35 (ejercicio 6): en las comparaciones aparece mucho el sonido <b>/ə/</b>, una vocal corta y relajada, como una "e" muy suave. Está en <b>-er</b>, en <b>than</b> y en <b>as</b>.</p>
<ul class="ex-list">
  <li><span class="en">It's cheaper than my old house.</span><span class="es">"chee-pə(r) thən"</span></li>
  <li><span class="en">It isn't as big as yours.</span><span class="es">"əz big əz"</span></li>
  <li><span class="en">Is there a nicer hotel?</span><span class="es">"ə nai-sə(r)"</span></li>
</ul>`
});

/* ---------- 4D Correo informal ---------- */
U.pages.push({
  id: 'b4u4-correo', lesson: '4D', skill: 'Escritura', title: 'Un correo informal',
  html: `
<p class="lead">El correo informal es <b>repaso</b> (Libro 1, 2D; Libro 3, 1D). En 4D, Yasmin le cuenta sus noticias a un amigo (SB p.36). El cuadro Skill de SB p.36 resume cómo escribirlo:</p>
<ul>
  <li>Usa <b>contracciones</b>: <i>it's, can't, I'm</i>.</li>
  <li>Usa <b>oraciones incompletas</b>: <span class="en">Great to hear from you!</span> · <span class="en">Sorry for not writing sooner.</span> · <span class="en">Can't wait to see you!</span></li>
  <li>Usa <b>saludos y despedidas informales</b>: <i>Hey, Hi, How are things?, Lots of love, See you soon, All the best, Take care</i>.</li>
  <li>Empieza un <b>párrafo nuevo</b> para cada tema.</li>
</ul>
<div class="email">
  <div class="ehead"><b>To:</b> Diego<br><b>Subject:</b> Big news!</div>
  <div class="ebody"><p>Hey Diego,</p><p>Great to hear from you! Sorry for not writing sooner, but I've been really busy.</p><p>Congratulations on your new job! You're going to love Xela. So, when do you start?</p><p>Anyway, I have some news, too. I've moved to a new apartment in Zone 4. It's not as big as my old place, but it's much brighter, and I can walk to work. Convenient!</p><p>Why don't you come and stay next month? We could go to the new food market downtown.</p><p>By the way, guess who I saw last week? Mrs. Pérez, our old English teacher! She says hi.</p><p>Anyway, I'd better go. Speaking of work, I have a meeting in ten minutes!</p><p>Take care,<br>Lucía</p></div>
</div>`
});

/* ---------- 4D Marcadores informales ---------- */
U.pages.push({
  id: 'b4u4-marcadores', lesson: '4D', skill: 'Escritura', title: 'Marcadores informales',
  html: `
<p class="lead">El Text builder de SB p.37: estos marcadores unen ideas y ayudan a seguir el orden del correo. También se usan al hablar.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Marcador</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>cambiar de tema</td><td><b>Anyway,</b> · <b>So,</b></td><td><span class="en">Anyway, I have some news, too.</span><br><span class="en">So, when do you start?</span></td></tr>
    <tr><td>agregar algo menos importante</td><td><b>By the way,</b></td><td><span class="en">By the way, do you remember Ana?</span></td></tr>
    <tr><td>volver a un tema ya mencionado</td><td><b>Speaking of</b> + tema</td><td><span class="en">Speaking of work, I have a meeting soon.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">En español</div><p><i>Anyway</i> ≈ "bueno, en fin" · <i>By the way</i> ≈ "por cierto" · <i>Speaking of…</i> ≈ "hablando de…".</p></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u4-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">4A</span><span class="lt"><b>La ciudad ideal</b><span>Escribe cinco oraciones sobre cómo sería una ciudad ideal, con un cuantificador en cada una.</span></span><span class="lp">SB p.31</span></div>
  <div class="lesson"><span class="lc">4B</span><span class="lt"><b>En el campo</b><span>Imagina que te mudaste al campo. Escribe qué te gusta de esa vida y qué extrañas de la ciudad.</span></span><span class="lp">SB p.33</span></div>
  <div class="lesson"><span class="lc">4C</span><span class="lt"><b>Dos famosos</b><span>Elige dos personas famosas y escribe cuatro oraciones para compararlas.</span></span><span class="lp">SB p.35</span></div>
  <div class="lesson"><span class="lc">4D</span><span class="lt"><b>Responde el correo</b><span>Escribe la respuesta al correo de tu compañero: reacciona a sus noticias y cuenta las tuyas.</span></span><span class="lp">SB p.37</span></div>
</div>
<h3>Verbos nuevos de la Unidad 4</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">catch</span></td><td>caught</td><td>caught</td><td>tomar a tiempo, atrapar</td></tr>
    <tr><td><span class="en">lose</span></td><td>lost</td><td>lost</td><td>perder</td></tr>
    <tr><td><span class="en">keep</span></td><td>kept</td><td>kept</td><td>mantener, guardar, seguir</td></tr>
    <tr><td><span class="en">miss</span></td><td>missed</td><td>missed</td><td>extrañar, perder (un bus)</td></tr>
    <tr><td><span class="en">commute</span></td><td>commuted</td><td>commuted</td><td>viajar al trabajo</td></tr>
    <tr><td><span class="en">rent</span></td><td>rented</td><td>rented</td><td>alquilar</td></tr>
    <tr><td><span class="en">grow</span></td><td>grew</td><td>grown</td><td>cultivar, crecer</td></tr>
    <tr><td><span class="en">apply for</span></td><td>applied for</td><td>applied for</td><td>solicitar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u4-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: cuantificadores, comparaciones y marcadores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Cuantificadores', items: [
      { id: 'b4u4-g01', k: 'mc', q: "Don't worry. We have ___ time before the bus leaves.", o: ['plenty of', 'too many', 'a few'], a: 'plenty of', why: 'Más que suficiente: plenty of.' },
      { id: 'b4u4-g02', k: 'mc', q: 'There are ___ cars in the city. We need more buses.', o: ['too many', 'too much', 'enough'], a: 'too many', why: 'Contable plural: too many.' },
      { id: 'b4u4-g03', k: 'mc', q: 'Can I have ___ milk in my coffee, please?', o: ['a little', 'a few', 'many'], a: 'a little', why: 'Incontable: a little.' },
      { id: 'b4u4-g04', k: 'mc', q: '"How many people came to the meeting?" "___. It was canceled."', o: ['None', 'No', 'Any'], a: 'None', why: 'Respuesta corta: None.' },
      { id: 'b4u4-g05', k: 'blank', q: "We can't play soccer. There aren't ___ players. We need two more.", a: ['enough'], why: 'not enough = no suficientes.' },
      { id: 'b4u4-g06', k: 'write', instr: 'Escribe la misma idea con no:', q: "There isn't any bread.", a: ["There's no bread", 'There is no bread'], show: "There's no bread.", why: 'not any = no.' }
    ]},
    { title: 'B. Comparativos y superlativos', items: [
      { id: 'b4u4-g07', k: 'mc', q: 'A taxi costs Q60 and the bus costs Q5. The bus is ___ cheaper.', o: ['far', 'slightly', 'by far'], a: 'far', why: 'Diferencia grande: far.' },
      { id: 'b4u4-g08', k: 'mc', q: "Ana's room is 12 m² and mine is 11 m². Hers is ___ bigger.", o: ['slightly', 'far', 'much'], a: 'slightly', why: 'Diferencia pequeña: slightly.' },
      { id: 'b4u4-g09', k: 'mc', q: "It's ___ the best restaurant in town.", o: ['by far', 'far', 'slightly'], a: 'by far', why: 'Con superlativo: by far.' },
      { id: 'b4u4-g10', k: 'blank', q: "My apartment isn't ___ big as yours.", a: ['as'], why: 'not as … as.' },
      { id: 'b4u4-g11', k: 'write', instr: 'Escribe el superlativo con ever:', q: 'good / movie / I / see', a: ["It's the best movie I've ever seen", "It is the best movie I have ever seen", "The best movie I've ever seen", "It's the best movie I have ever seen"], show: "It's the best movie I've ever seen.", why: 'the best + I\'ve ever + participio.' }
    ]},
    { title: 'C. Marcadores informales', items: [
      { id: 'b4u4-g12', k: 'mc', q: '…and the food was amazing. ___ food, have you tried the new taco place?', o: ['Speaking of', 'By the way', 'So'], a: 'Speaking of', why: 'Vuelve al tema de la comida.' },
      { id: 'b4u4-g13', k: 'mc', q: "Anyway, that's my news. ___, do you remember my cousin Pablo? He's getting married!", o: ['By the way', 'Speaking of', 'That\'s why'], a: 'By the way', why: 'Agrega algo menos importante.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u4-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: la ciudad, los verbos y las casas',
  html: `<p class="lead">Vocabulario de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Sustantivos compuestos', items: [
      { id: 'b4u4-v01', k: 'mc', q: 'I was late because there was a terrible traffic ___.', o: ['jam', 'lot', 'path'], a: 'jam', why: 'traffic jam.' },
      { id: 'b4u4-v02', k: 'mc', q: 'You can leave your car in the parking ___.', o: ['lot', 'area', 'center'], a: 'lot', why: 'parking lot.' },
      { id: 'b4u4-v03', k: 'blank', q: 'There are no cars in this pedestrian ___.', a: ['area'], why: 'pedestrian area.' },
      { id: 'b4u4-v04', k: 'write', instr: 'Traduce al inglés:', q: 'transporte público', a: ['public transportation'], show: 'public transportation', why: 'public transportation.' }
    ]},
    { title: 'B. Frases con verbos', items: [
      { id: 'b4u4-v05', k: 'mc', q: 'Hurry up or we\'ll ___ the bus!', o: ['miss', 'lose', 'catch'], a: 'miss', why: 'miss the bus = perderlo.' },
      { id: 'b4u4-v06', k: 'mc', q: "I think I've ___ a cold. I feel terrible.", o: ['caught', 'taken', 'had'], a: 'caught', why: 'catch a cold.' },
      { id: 'b4u4-v07', k: 'mc', q: "Can you ___ a secret?", o: ['keep', 'take', 'have'], a: 'keep', why: 'keep a secret.' },
      { id: 'b4u4-v08', k: 'mc', q: 'I ___ my best friend by chance at a concert.', o: ['met', 'knew', 'kept'], a: 'met', why: 'meet someone by chance.' },
      { id: 'b4u4-v09', k: 'blank', q: "He's been exercising a lot, and he's ___ ten kilos. (lose)", a: ['lost'], why: 'lose weight → lost.' }
    ]},
    { title: 'C. Las casas', items: [
      { id: 'b4u4-v10', k: 'mc', q: 'The room has three big windows, so it\'s very ___.', o: ['bright', 'dark', 'tiny'], a: 'bright', why: 'bright = con mucha luz.' },
      { id: 'b4u4-v11', k: 'mc', q: "My grandparents' house has furniture from 1970. It's very ___.", o: ['old-fashioned', 'modern', 'stylish'], a: 'old-fashioned', why: 'old-fashioned = anticuado.' },
      { id: 'b4u4-v12', k: 'mc', q: 'The hotel is two minutes from the bus station. It\'s very ___.', o: ['convenient', 'cozy', 'basic'], a: 'convenient', why: 'convenient = bien ubicado.' },
      { id: 'b4u4-v13', k: 'mc', instr: 'En inglés americano, "first floor" es…', o: ['la planta baja', 'el primer piso de arriba', 'el sótano'], a: 'la planta baja', why: 'first floor = nivel de la calle.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4A ---------- */
U.pages.push({
  id: 'b4u4-ewb-4a', lesson: 'eWorkbook', skill: '4A · Language', title: 'Como en tu eWorkbook: 4A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 4), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: cuantificadores', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b4u4-w001', k: 'mc', q: 'This coffee is horrible! I put ___ sugar in it.', o: ['too much', 'plenty of', 'too many'], a: 'too much', why: 'Incontable, más de lo necesario.' },
      { id: 'b4u4-w002', k: 'mc', q: 'Our neighbors gave us ___ of their tamales.', o: ['a few', 'a little', 'much'], a: 'a few', why: 'Contable plural: a few.' },
      { id: 'b4u4-w003', k: 'mc', q: "We couldn't buy the tickets because we had ___ money.", o: ['no', 'not any', 'none'], a: 'no', why: 'had no money = no teníamos dinero.' },
      { id: 'b4u4-w004', k: 'mc', q: "There wasn't ___ space for everyone in the car.", o: ['enough', 'plenty', 'lots of'], a: 'enough', why: "wasn't enough = no había suficiente." },
      { id: 'b4u4-w005', k: 'mc', q: "There's ___ chance that it will rain today. The sky is clear.", o: ['not much', 'not enough', 'too much'], a: 'not much', why: 'Poca probabilidad.' },
      { id: 'b4u4-w006', k: 'mc', q: "You can't go out now. It's ___ late!", o: ['too', 'too much', 'enough'], a: 'too', why: 'too + adjetivo.' },
      { id: 'b4u4-w007', k: 'mc', q: '___ people go to the beach in the rainy season.', o: ['Not many', 'Not much', 'A little'], a: 'Not many', why: 'Contable plural: not many.' },
      { id: 'b4u4-w008', k: 'mc', q: "Don't worry, we have ___ chairs for the party.", o: ['plenty of', 'too much', 'a little'], a: 'plenty of', why: 'Más que suficientes.' }
    ]},
    { title: '2 · Grammar: responde', note: 'Como en la plataforma: escribe una respuesta con las palabras entre paréntesis.', items: [
      { id: 'b4u4-w009', k: 'write', q: 'The car holds five people, and eight people want to go. (big)', a: ["The car isn't big enough", 'The car is not big enough', "It isn't big enough", "It's not big enough", 'It is not big enough'], show: "The car isn't big enough.", why: 'adjetivo + enough.' },
      { id: 'b4u4-w010', k: 'write', q: 'Your whole family can come and stay. (plenty / rooms)', a: ['We have plenty of rooms', 'We have plenty of bedrooms', 'There are plenty of rooms'], show: 'We have plenty of rooms.', why: 'plenty of + plural.' },
      { id: 'b4u4-w011', k: 'write', q: "I can't buy those shoes. (too / money)", a: ['They cost too much money', 'They cost too much', "They're too much money"], show: 'They cost too much money.', why: 'too much + incontable.' },
      { id: 'b4u4-w012', k: 'write', q: "It's hard to find a good restaurant in my town. (many / restaurants)", a: ["There aren't many restaurants", 'There are not many restaurants', "There aren't many good restaurants", 'There are not many good restaurants'], show: "There aren't many restaurants.", why: 'not many + plural.' },
      { id: 'b4u4-w013', k: 'write', q: 'The museum is always full on Sundays. (too / people)', a: ['There are too many people'], show: 'There are too many people.', why: 'too many + plural.' },
      { id: 'b4u4-w014', k: 'write', q: "I can't make a cake. (no / eggs)", a: ['There are no eggs', 'I have no eggs', 'We have no eggs'], show: 'There are no eggs.', why: 'no + sustantivo.' }
    ]},
    { title: '3 · Pronunciation: palabras fuertes', note: 'Como en la plataforma: marca las palabras que suenan fuertes. Escucha y repite.', items: [
      { id: 'b4u4-w015', k: 'check', keepOrder: true, say: "There's too much noise.", q: "There's too much noise. (2)", o: ["There's", 'too', 'much', 'noise'], a: ['too', 'noise'], why: 'Fuertes: too, noise.' },
      { id: 'b4u4-w016', k: 'check', keepOrder: true, say: 'We have plenty of time.', q: 'We have plenty of time. (2)', o: ['We', 'have', 'plenty', 'of', 'time'], a: ['plenty', 'time'], why: 'Fuertes: plenty, time.' },
      { id: 'b4u4-w017', k: 'check', keepOrder: true, say: 'I know a few good cafés.', q: 'I know a few good cafés. (3)', o: ['I', 'know', 'a', 'few', 'good', 'cafés'], a: ['know', 'few', 'cafés'], why: 'Fuertes: know, few, cafés.' },
      { id: 'b4u4-w018', k: 'check', keepOrder: true, say: "There aren't many parks.", q: "There aren't many parks. (3)", o: ['There', "aren't", 'many', 'parks'], a: ["aren't", 'many', 'parks'], why: "Fuertes: aren't, many, parks." },
      { id: 'b4u4-w019', k: 'check', keepOrder: true, say: "We don't have enough money.", q: "We don't have enough money. (3)", o: ['We', "don't", 'have', 'enough', 'money'], a: ["don't", 'enough', 'money'], why: "Fuertes: don't, enough, money." },
      { id: 'b4u4-w020', k: 'check', keepOrder: true, say: "There's no live music.", q: "There's no live music. (3)", o: ["There's", 'no', 'live', 'music'], a: ['no', 'live', 'music'], why: 'Fuertes: no, live, music.' }
    ]},
    { title: '4 · Vocabulary: une las dos partes', note: 'Como en la plataforma: une el principio con el final.', items: [
      { id: 'b4u4-w021', k: 'match', pairs: [["You shouldn't ride your bike", 'in a pedestrian area.'], ['I bought new sheets and a lamp', 'at a department store.'], ['We were late because we were stuck', 'in a traffic jam.']], why: 'pedestrian area · department store · traffic jam.' },
      { id: 'b4u4-w022', k: 'match', pairs: [['She drove downtown and left her car', 'in a parking lot.'], ['There are beautiful Mayan textiles', 'at the art gallery.'], ['We play basketball on Thursdays', 'at the sports center.']], why: 'parking lot · art gallery · sports center.' }
    ]},
    { title: '5 · Vocabulary: mi ciudad', note: 'Como en la plataforma: completa el sustantivo compuesto. Las oraciones van en orden.', items: [
      { id: 'b4u4-w023', k: 'blank', q: "I live in Mixco, but I work downtown. When it's sunny, I ride my bike on the new bike ___.", a: ['path'], why: 'bike path.' },
      { id: 'b4u4-w024', k: 'blank', q: 'When it rains, I use public ___,', a: ['transportation'], why: 'public transportation.' },
      { id: 'b4u4-w025', k: 'blank', q: "because I don't want to sit in a traffic ___.", a: ['jam'], why: 'traffic jam.' },
      { id: 'b4u4-w026', k: 'blank', q: 'On weekends, I go to the shopping ___ with friends', a: ['mall'], why: 'shopping mall.' },
      { id: 'b4u4-w027', k: 'blank', q: 'or visit an art ___.', a: ['gallery'], why: 'art gallery.' },
      { id: 'b4u4-w028', k: 'blank', q: 'The night___ in Zone 4 is great:', a: ['life'], why: 'nightlife.' },
      { id: 'b4u4-w029', k: 'blank', q: 'there are lots of cafés and night___.', a: ['clubs'], why: 'nightclubs.' },
      { id: 'b4u4-w030', k: 'blank', q: "And there's a big sports ___ near my house.", a: ['center'], why: 'sports center.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4B ---------- */
U.pages.push({
  id: 'b4u4-ewb-4b', lesson: 'eWorkbook', skill: '4B · Skills', title: 'Como en tu eWorkbook: 4B',
  html: `<p class="lead">Pablo habla con una agente para alquilar un apartamento. Las actividades 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: los puntos clave', note: 'Como en la plataforma: escucha y elige.', audio: { label: 'Pablo y la agente', say: ["Good morning! So, you're looking for an apartment to rent. Do you want a place of your own, or are you happy to share with other people?", "A place of my own, please. I've lived with roommates for five years, and I don't want to share anymore.", "OK. An apartment just for you will be a little more expensive. It's cheaper to share.", "I know. And the most important thing is, I have a cat. Is that a problem?", "Well, many buildings don't allow pets, so there aren't many options. But I have one in Zone 11. It's small, but it's bright, and pets are allowed.", "Zone 11? Isn't it a long way from downtown? I work near the Central Park.", "It takes about thirty minutes by bus. And there's a big shopping mall nearby.", "Thirty minutes is OK. Can I see it tomorrow?", "Of course. I'll take you there at ten."] }, items: [
      { id: 'b4u4-w031', k: 'mc', q: 'Why does Pablo want to live alone?', o: ['He has shared with roommates for a long time.', "His cat doesn't like people.", "It's cheaper."], a: 'He has shared with roommates for a long time.', why: '"I\'ve lived with roommates for five years".' },
      { id: 'b4u4-w032', k: 'mc', q: 'Why is it difficult to find an apartment for him?', o: ["Many buildings don't allow pets.", 'He has very little money.', 'He wants to live downtown.'], a: "Many buildings don't allow pets.", why: 'El punto clave: "the most important thing is, I have a cat".' },
      { id: 'b4u4-w033', k: 'mc', q: 'What is the apartment in Zone 11 like?', o: ['small but bright', 'big and dark', 'old and cozy'], a: 'small but bright', why: '"It\'s small, but it\'s bright".' },
      { id: 'b4u4-w034', k: 'mc', q: 'What does Pablo think about the distance?', o: ["It's OK.", "It's too far.", 'He wants to walk to work.'], a: "It's OK.", why: '"Thirty minutes is OK."' }
    ]},
    { title: '2 · Listening: las palabras clave', note: 'Como en la plataforma: escribe la palabra que usan. Fíjate cómo repiten las ideas con otras palabras.', items: [
      { id: 'b4u4-w035', k: 'blank', q: 'Do you want a place of your own, or are you happy to ___ with other people?', a: ['share'], why: 'share = compartir.' },
      { id: 'b4u4-w036', k: 'blank', q: "I've lived with ___ for five years.", a: ['roommates'], why: 'roommates = compañeros de cuarto.' },
      { id: 'b4u4-w037', k: 'blank', q: "It's ___ to share.", a: ['cheaper'], why: 'Repite la idea: "a little more expensive".' },
      { id: 'b4u4-w038', k: 'blank', q: 'The most important thing is, I have a ___.', a: ['cat'], why: 'El punto clave.' },
      { id: 'b4u4-w039', k: 'blank', q: "There aren't many ___.", a: ['options'], why: 'options = opciones.' },
      { id: 'b4u4-w040', k: 'blank', q: "It's small, but it's ___.", a: ['bright'], why: 'bright = con mucha luz.' }
    ]},
    { title: '3 · Listening: consonantes iguales', note: 'Como en la plataforma: marca dónde se unen dos consonantes iguales. Escucha y repite.', items: [
      { id: 'b4u4-w041', k: 'check', say: "There's a big garden.", q: "There's a big garden.", o: ['a‿big', 'big‿garden'], a: ['big‿garden'], why: 'g + g: una sola g.' },
      { id: 'b4u4-w042', k: 'check', say: "It's next to the bus station.", q: "It's next to the bus station.", o: ['next‿to', 'to‿the', 'bus‿station'], a: ['next‿to', 'bus‿station'], why: 't + t y s + s.' },
      { id: 'b4u4-w043', k: 'check', say: "I'm moving next month.", q: "I'm moving next month.", o: ["I'm‿moving", 'moving‿next', 'next‿month'], a: ["I'm‿moving"], why: 'm + m.' },
      { id: 'b4u4-w044', k: 'check', say: 'I want to see this sofa.', q: 'I want to see this sofa.', o: ['want‿to', 'to‿see', 'this‿sofa'], a: ['want‿to', 'this‿sofa'], why: 't + t y s + s.' },
      { id: 'b4u4-w045', k: 'check', say: 'Have a good day!', q: 'Have a good day!', o: ['Have‿a', 'a‿good', 'good‿day'], a: ['good‿day'], why: 'd + d.' },
      { id: 'b4u4-w046', k: 'check', say: "I'll stay with them.", q: "I'll stay with them.", o: ["I'll‿stay", 'stay‿with', 'with‿them'], a: ['with‿them'], why: 'th + th.' }
    ]},
    { title: '4 · Vocabulary: el mismo verbo, dos formas', note: 'Como en la plataforma: usa el verbo entre paréntesis en la forma correcta.', items: [
      { id: 'b4u4-w047', k: 'blank', q: "I've ___ Ana since primary school. (know)", a: ['known'], why: "I've known = participio." },
      { id: 'b4u4-w048', k: 'blank', q: 'Let me ___ when you arrive. (know)', a: ['know'], why: 'let me know.' },
      { id: 'b4u4-w049', k: 'blank', q: 'We ___ a great time at the wedding. (have)', a: ['had'], why: 'have a good time → had.' },
      { id: 'b4u4-w050', k: 'blank', q: 'Should we ___ a snack before the movie? (have)', a: ['have'], why: 'have a snack.' },
      { id: 'b4u4-w051', k: 'blank', q: 'Our team ___ the game 3–0. (lose)', a: ['lost'], why: 'lose a game → lost.' },
      { id: 'b4u4-w052', k: 'blank', q: "Let's not ___ touch after you move. (lose)", a: ['lose'], why: 'lose touch.' },
      { id: 'b4u4-w053', k: 'blank', q: 'I ___ my wife by chance on a bus. (meet)', a: ['met'], why: 'meet by chance → met.' },
      { id: 'b4u4-w054', k: 'blank', q: 'Nice to ___ you! (meet)', a: ['meet'], why: 'Nice to meet you.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4C ---------- */
U.pages.push({
  id: 'b4u4-ewb-4c', lesson: 'eWorkbook', skill: '4C · Language', title: 'Como en tu eWorkbook: 4C',
  html: `<p class="lead">Comparativos, superlativos, el sonido /ə/ y cómo describir una casa, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: completa con el cuadro', note: 'Como en la plataforma: completa con las frases del cuadro.', bank: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], items: [
      { id: 'b4u4-w055', k: 'drop', q: 'Rosa is ___ player on our team. Nobody plays like her.', o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'by far the best', why: 'Mucho mejor que todos.' },
      { id: 'b4u4-w056', k: 'drop', q: 'Antigua is ___ cities in Central America.', o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'one of the oldest', why: 'one of the + superlativo + plural.' },
      { id: 'b4u4-w057', k: 'drop', q: "Saying goodbye to my grandma was ___ thing I've ever done.", o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'the most difficult', why: 'Superlativo + ever.' },
      { id: 'b4u4-w058', k: 'drop', q: "A taxi isn't ___ the bus.", o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'as cheap as', why: 'not as … as.' },
      { id: 'b4u4-w059', k: 'drop', q: 'This chair is ___ one in the house. My back hurts!', o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'the least comfortable', why: 'the least = el menos.' },
      { id: 'b4u4-w060', k: 'drop', q: 'Your room is ___ than mine, just one more meter.', o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'slightly bigger', why: 'Diferencia pequeña.' },
      { id: 'b4u4-w061', k: 'drop', q: 'The new model is ___ than the old one, so more people can buy it.', o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'less expensive', why: 'less + adjetivo.' },
      { id: 'b4u4-w062', k: 'drop', q: 'After I practiced, the exam was ___ than I thought.', o: ['as cheap as', 'by far the best', 'far easier', 'less expensive', 'one of the oldest', 'slightly bigger', 'the least comfortable', 'the most difficult'], a: 'far easier', why: 'Diferencia grande.' }
    ]},
    { title: '2 · Grammar: el adjetivo y lo que falta', note: 'Como en la plataforma: usa el adjetivo entre paréntesis y agrega las palabras necesarias.', items: [
      { id: 'b4u4-w063', k: 'blank', q: 'I failed math but passed English. English is far ___ (easy) math for me.', a: ['easier than'], why: 'comparativo + than.' },
      { id: 'b4u4-w064', k: 'blank', q: 'It takes me ten minutes to walk home, but Ana lives ___ (far) away than me.', a: ['farther', 'further'], show: 'farther', why: 'far → farther.' },
      { id: 'b4u4-w065', k: 'blank', q: 'Noon is ___ (hot) time of the day.', a: ['the hottest'], why: 'Superlativo: the hottest.' },
      { id: 'b4u4-w066', k: 'blank', q: "I didn't stay up ___ (late) as my friends.", a: ['as late'], why: 'not as … as.' },
      { id: 'b4u4-w067', k: 'blank', q: "Tikal is ___ (impressive) place I've ever visited.", a: ['the most impressive'], why: 'the most + adjetivo largo.' },
      { id: 'b4u4-w068', k: 'blank', q: 'This apartment is ___ (spacious) than the other one.', a: ['more spacious'], why: 'more + adjetivo largo.' },
      { id: 'b4u4-w069', k: 'blank', q: "The movie wasn't ___ (good) as the book.", a: ['as good'], why: 'not as good as.' },
      { id: 'b4u4-w070', k: 'blank', q: "This is ___ (bad) coffee I've ever had!", a: ['the worst'], why: 'bad → the worst.' }
    ]},
    { title: '3 · Pronunciation: ¿tiene /ə/?', note: 'Como en la plataforma: escucha la oración. ¿La palabra indicada tiene el sonido /ə/? Después repite.', items: [
      { id: 'b4u4-w071', k: 'mc', keepOrder: true, say: "It's cheaper than the bus.", q: '"than" en: It\'s cheaper than the bus.', o: ['Yes', 'No'], a: 'Yes', why: 'than suena "thən".' },
      { id: 'b4u4-w072', k: 'mc', keepOrder: true, say: "She isn't as tall as me.", q: '"tall" en: She isn\'t as tall as me.', o: ['Yes', 'No'], a: 'No', why: 'tall es una palabra fuerte.' },
      { id: 'b4u4-w073', k: 'mc', keepOrder: true, say: 'This is the biggest room.', q: '"the" en: This is the biggest room.', o: ['Yes', 'No'], a: 'Yes', why: 'Antes de consonante: "thə".' },
      { id: 'b4u4-w074', k: 'mc', keepOrder: true, say: 'My sister is older than me.', q: '"older" en: My sister is older than me.', o: ['Yes', 'No'], a: 'Yes', why: '-er suena /ə/.' },
      { id: 'b4u4-w075', k: 'mc', keepOrder: true, say: "It's by far the best.", q: '"best" en: It\'s by far the best.', o: ['Yes', 'No'], a: 'No', why: 'best es fuerte.' },
      { id: 'b4u4-w076', k: 'mc', keepOrder: true, say: "It's a bigger apartment.", q: '"a" en: It\'s a bigger apartment.', o: ['Yes', 'No'], a: 'Yes', why: 'a suena /ə/.' }
    ]},
    { title: '4 · Vocabulary: describir una casa', note: 'Como en la plataforma: elige la palabra correcta.', items: [
      { id: 'b4u4-w077', k: 'mc', q: 'Ana has four sofas in her ___ living room.', o: ['spacious', 'tiny', 'basic'], a: 'spacious', why: 'Muy amplio.' },
      { id: 'b4u4-w078', k: 'mc', q: "Tom's kitchen is really ___. He doesn't even have a microwave.", o: ['old-fashioned', 'stylish', 'modern'], a: 'old-fashioned', why: 'Anticuado.' },
      { id: 'b4u4-w079', k: 'mc', q: "The supermarket is next door, so it's very ___.", o: ['convenient', 'comfortable', 'basic'], a: 'convenient', why: 'Bien ubicado.' },
      { id: 'b4u4-w080', k: 'mc', q: 'They have a ___ garden. It takes all day to cut the grass.', o: ['huge', 'tiny', 'cozy'], a: 'huge', why: 'Enorme.' },
      { id: 'b4u4-w081', k: 'mc', q: "There's no bathtub because the bathroom is ___.", o: ['tiny', 'bright', 'modern'], a: 'tiny', why: 'Diminuto.' },
      { id: 'b4u4-w082', k: 'mc', q: 'With these lamps, the room will look ___.', o: ['brighter', 'darker', 'tinier'], a: 'brighter', why: 'Más luz.' },
      { id: 'b4u4-w083', k: 'mc', q: 'Our hotel room was very ___: just a bed and a chair.', o: ['basic', 'stylish', 'spacious'], a: 'basic', why: 'Sencillo.' },
      { id: 'b4u4-w084', k: 'mc', q: 'A fire and soft blankets make the room very ___.', o: ['cozy', 'basic', 'dark'], a: 'cozy', why: 'Acogedor.' }
    ]},
    { title: '5 · Vocabulary: completa la palabra', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b4u4-w085', k: 'blank', q: 'My apartment is on the t___ floor, so the view is amazing.', a: ['op', 'top'], show: 'top', why: 'top floor = último piso.' },
      { id: 'b4u4-w086', k: 'blank', q: 'We keep old furniture down in the b___.', a: ['asement', 'basement'], show: 'basement', why: 'basement = sótano.' },
      { id: 'b4u4-w087', k: 'blank', q: "I live in the s___ because it's cheaper than downtown.", a: ['uburbs', 'suburbs'], show: 'suburbs', why: 'suburbs = las afueras.' },
      { id: 'b4u4-w088', k: 'blank', q: "There's only one shopping m___ in our town.", a: ['all', 'mall'], show: 'mall', why: 'shopping mall.' },
      { id: 'b4u4-w089', k: 'blank', q: "My grandma lives on the f___ floor, so she doesn't need the stairs.", a: ['irst', 'first'], show: 'first', why: 'first floor = planta baja.' },
      { id: 'b4u4-w090', k: 'blank', q: 'Does your t___ have a library?', a: ['own', 'town'], show: 'town', why: 'town = pueblo.' },
      { id: 'b4u4-w091', k: 'blank', q: 'I love drinking coffee on my b___.', a: ['alcony', 'balcony'], show: 'balcony', why: 'balcony = balcón.' },
      { id: 'b4u4-w092', k: 'blank', q: 'In summer, we eat on the roof t___.', a: ['errace', 'terrace'], show: 'terrace', why: 'roof terrace.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4D ---------- */
U.pages.push({
  id: 'b4u4-ewb-4d', lesson: 'eWorkbook', skill: '4D · Skills', title: 'Como en tu eWorkbook: 4D',
  html: `<p class="lead">Lucas le escribe a su amigo Andrés, pero no separó los párrafos. Las letras (A)–(G) marcan algunas frases. La actividad 4 de la plataforma es escribir la respuesta: hazla en tu cuaderno.</p>
<div class="email">
  <div class="ehead"><b>To:</b> Andrés<br><b>Subject:</b> Hi from Guatemala!</div>
  <div class="ebody"><p>Hey Andrés, Great to hear from you! Sorry for not writing sooner. (A) Fantastic news about your new job in Cancún! I hear the beaches are amazing. Do you have your own apartment yet? (B) Anyway, everything's fine here, except that my brother broke his leg playing soccer. (C) Luckily, it's not too serious, but he can't drive for six weeks. (D) Why don't you come and visit in December? We could go to Lake Atitlán for a few days. (E) By the way, do you remember Sara from our English class? She's opening a café in Zone 1! (F) It's going to be very stylish. (G) Speaking of food, I have to go – I'm cooking dinner tonight! Take care, Lucas</p></div>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: ¿párrafo nuevo?', note: 'Como en la plataforma: decide si cada frase marcada empieza un párrafo nuevo (un tema nuevo).', items: [
      { id: 'b4u4-w093', k: 'mc', keepOrder: true, q: '(A) Fantastic news about your new job…', o: ['New paragraph', 'Same paragraph'], a: 'New paragraph', why: 'Responde a sus noticias: tema nuevo.' },
      { id: 'b4u4-w094', k: 'mc', keepOrder: true, q: "(B) Anyway, everything's fine here…", o: ['New paragraph', 'Same paragraph'], a: 'New paragraph', why: 'Anyway cambia de tema.' },
      { id: 'b4u4-w095', k: 'mc', keepOrder: true, q: "(C) Luckily, it's not too serious…", o: ['New paragraph', 'Same paragraph'], a: 'Same paragraph', why: 'Sigue hablando del hermano.' },
      { id: 'b4u4-w096', k: 'mc', keepOrder: true, q: "(D) Why don't you come and visit…", o: ['New paragraph', 'Same paragraph'], a: 'New paragraph', why: 'Una invitación: tema nuevo.' },
      { id: 'b4u4-w097', k: 'mc', keepOrder: true, q: '(E) By the way, do you remember Sara…', o: ['New paragraph', 'Same paragraph'], a: 'New paragraph', why: 'By the way: otra noticia.' },
      { id: 'b4u4-w098', k: 'mc', keepOrder: true, q: "(F) It's going to be very stylish.", o: ['New paragraph', 'Same paragraph'], a: 'Same paragraph', why: 'Sigue hablando del café.' },
      { id: 'b4u4-w099', k: 'mc', keepOrder: true, q: '(G) Speaking of food, I have to go…', o: ['New paragraph', 'Same paragraph'], a: 'New paragraph', why: 'La razón para terminar el correo.' }
    ]},
    { title: '2 · Writing: formal e informal', note: 'Como en la plataforma: une cada frase formal con la frase informal del correo que significa lo mismo.', items: [
      { id: 'b4u4-w100', k: 'match', pairs: [['Thank you for your e-mail.', 'Great to hear from you!'], ['I apologize for not replying earlier.', 'Sorry for not writing sooner.'], ['I was pleased to hear about your job.', 'Fantastic news about your new job!']], why: 'Lo informal es más corto y directo.' },
      { id: 'b4u4-w101', k: 'match', pairs: [['Everything is well here.', "Everything's fine here."], ['I would like to invite you to visit.', "Why don't you come and visit?"], ['I must finish now.', 'I have to go.']], why: 'Contracciones y frases cortas.' }
    ]},
    { title: '3 · Writing: marcadores informales', note: 'Como en la plataforma: completa con el marcador correcto.', items: [
      { id: 'b4u4-w102', k: 'drop', keepOrder: true, q: '…and the doctor says he needs to rest for a month. ___ I have some happier news: I passed my driving test!', o: ['Anyway,', 'Speaking of', 'By the way,'], a: 'Anyway,', why: 'Cambia de tema.' },
      { id: 'b4u4-w103', k: 'drop', keepOrder: true, q: '…I bought a new tent last week. ___ camping, do you want to go to the volcano this weekend?', o: ['Anyway,', 'Speaking of', 'So,'], a: 'Speaking of', why: 'Vuelve a un tema: Speaking of + tema.' },
      { id: 'b4u4-w104', k: 'drop', keepOrder: true, q: "That's all my news. ___ how was your trip to Petén?", o: ['So,', 'Speaking of', 'By the way,'], a: 'So,', why: 'So cambia de tema con una pregunta.' },
      { id: 'b4u4-w105', k: 'drop', keepOrder: true, q: "I'm really enjoying my new job. ___ did you know that Carla is getting married?", o: ['By the way,', 'Speaking of', 'So,'], a: 'By the way,', why: 'Algo menos importante.' },
      { id: 'b4u4-w106', k: 'drop', keepOrder: true, q: '…the hotel had a beautiful pool. ___ pools, are you still taking swimming lessons?', o: ['By the way,', 'Speaking of', 'Anyway,'], a: 'Speaking of', why: 'Speaking of + tema.' },
      { id: 'b4u4-w107', k: 'drop', keepOrder: true, q: "Sorry, I'm talking too much about me. ___ what's new with you?", o: ['So,', 'Speaking of'], a: 'So,', why: 'Cambia de tema con una pregunta.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 4 ---------- */
U.pages.push({
  id: 'b4u4-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 4', title: 'Como en tu eWorkbook: Review 4',
  html: `<p class="lead">Ricardo cuenta una noche inesperada en Antigua. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿en qué orden pasó?', note: 'Como en la plataforma: toca los hechos en el orden en que pasaron.', audio: { label: 'Podcast: Unusual nights', say: ["Today our listeners tell us about the most unusual places they've slept. Ricardo, what happened to you?", "Last year, my wife and I went to Antigua for the day. We were walking around the market when a huge storm started.", "We got into a tuk-tuk to go to the bus station, but the streets were flooded, and the driver couldn't get there.", "So we went back to the market and waited in a little café. We had some hot chocolate and some sweet bread while we were waiting for the rain to stop.", "But it didn't stop. Then the owner told us that the roads to the city were closed.", "She was so kind. She let us sleep in a small room above the café! It was the strangest night of our lives."] }, items: [
      { id: 'b4u4-w108', k: 'order', lines: true, w: ['They were walking around the market.', 'They got into a tuk-tuk.', 'They went back to the market.', 'They slept above a café.'], why: 'En el orden de la historia.' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b4u4-w109', k: 'mc', q: 'Where did Ricardo and his wife go for the day?', o: ['Antigua', 'Xela', 'Cobán'], a: 'Antigua', why: '"we went to Antigua for the day".' },
      { id: 'b4u4-w110', k: 'mc', q: 'What caused the problem?', o: ['a huge storm', 'a traffic jam', 'a broken bus'], a: 'a huge storm', why: '"a huge storm started".' },
      { id: 'b4u4-w111', k: 'mc', q: "Why couldn't they get to the bus station?", o: ['The streets were flooded.', 'The tuk-tuk broke down.', 'They had no money.'], a: 'The streets were flooded.', why: '"the streets were flooded".' },
      { id: 'b4u4-w112', k: 'mc', q: 'What did they do while they were waiting?', o: ['They had some hot chocolate.', 'They went shopping.', 'They slept.'], a: 'They had some hot chocolate.', why: '"We had some hot chocolate".' },
      { id: 'b4u4-w113', k: 'mc', q: 'What did the owner tell them?', o: ['The roads to the city were closed.', 'The café was closing.', 'The rain was stopping.'], a: 'The roads to the city were closed.', why: '"the roads to the city were closed".' },
      { id: 'b4u4-w114', k: 'mc', q: 'Where did they spend the night?', o: ['in a room above the café', 'in a hotel', 'in the bus station'], a: 'in a room above the café', why: '"a small room above the café".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 4 (lectura) ---------- */
U.pages.push({
  id: 'b4u4-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 4', title: 'Como en tu eWorkbook: Review 4 (lectura)',
  html: `<p class="lead">Lee el blog de Daniela.</p>
<div class="reading paras">
  <div class="rtitle">A weekend in the country</div>
  <p><span class="en" data-n="1">I'm a city person. I love the nightlife, the shopping malls, and the art galleries in Guatemala City. But last month, I was tired of traffic jams and noise, so I accepted my friend Rosa's invitation to spend a weekend on her family's coffee farm near Cobán.</span><span class="en" data-n="2">The first thing I noticed was the silence. There were no car horns and no motorcycles, just birds. On Saturday, we got up at five to help pick coffee. It was hard work, but I loved being outside all day.</span><span class="en" data-n="3">Rosa's house is old and basic – there's no Wi-Fi, and the shower is cold – but it's very cozy. In the evening, we sat by the fire and talked for hours. I didn't check my phone once!</span><span class="en" data-n="4">Would I live there? Probably not. I'd miss my friends, the public transportation, and my favorite cafés. But I'm definitely going back next year.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen.', items: [
      { id: 'b4u4-w115', k: 'mc', q: 'Which is the best summary?', o: ['A city person enjoyed a quiet weekend in the country but prefers to live in the city.', 'Daniela decided to move to the country.', 'Rosa wants to live in Guatemala City.'], a: 'A city person enjoyed a quiet weekend in the country but prefers to live in the city.', why: 'Le gustó, pero no viviría ahí.' }
    ]},
    { title: '2 · Reading: ¿verdadero, falso o no lo dice?', note: 'Como en la plataforma: elige True, False o Doesn\'t say.', items: [
      { id: 'b4u4-w116', k: 'mc', keepOrder: true, q: 'Daniela likes the nightlife in the city.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"I love the nightlife".' },
      { id: 'b4u4-w117', k: 'mc', keepOrder: true, q: 'She went to the farm to get away from the noise.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"tired of traffic jams and noise".' },
      { id: 'b4u4-w118', k: 'mc', keepOrder: true, q: "Rosa's family has a coffee farm.", o: ['True', 'False', "Doesn't say"], a: 'True', why: '"her family\'s coffee farm".' },
      { id: 'b4u4-w119', k: 'mc', keepOrder: true, q: 'They got up late on Saturday.', o: ['True', 'False', "Doesn't say"], a: 'False', why: 'A las cinco.' },
      { id: 'b4u4-w120', k: 'mc', keepOrder: true, q: "Rosa's house has fast Wi-Fi.", o: ['True', 'False', "Doesn't say"], a: 'False', why: '"there\'s no Wi-Fi".' },
      { id: 'b4u4-w121', k: 'mc', keepOrder: true, q: 'Daniela checked her phone in the evening.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"I didn\'t check my phone once!"' },
      { id: 'b4u4-w122', k: 'mc', keepOrder: true, q: 'Rosa has a brother.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'El texto no lo dice.' },
      { id: 'b4u4-w123', k: 'mc', keepOrder: true, q: 'Daniela plans to visit the farm again.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"I\'m definitely going back next year."' }
    ]},
    { title: '3 · Reading: sustantivos compuestos del texto', note: 'Como en la plataforma: busca en el texto el sustantivo compuesto de cada definición.', items: [
      { id: 'b4u4-w124', k: 'drop', q: 'what you can do in a city at night → ___', o: ['nightlife', 'shopping malls', 'art galleries', 'traffic jams', 'public transportation', 'coffee farm'], a: 'nightlife', why: 'nightlife = vida nocturna.' },
      { id: 'b4u4-w125', k: 'drop', q: 'big buildings with a lot of stores → ___', o: ['nightlife', 'shopping malls', 'art galleries', 'traffic jams', 'public transportation', 'coffee farm'], a: 'shopping malls', why: 'shopping malls.' },
      { id: 'b4u4-w126', k: 'drop', q: 'places where you can see paintings → ___', o: ['nightlife', 'shopping malls', 'art galleries', 'traffic jams', 'public transportation', 'coffee farm'], a: 'art galleries', why: 'art galleries.' },
      { id: 'b4u4-w127', k: 'drop', q: 'long lines of cars that move very slowly → ___', o: ['nightlife', 'shopping malls', 'art galleries', 'traffic jams', 'public transportation', 'coffee farm'], a: 'traffic jams', why: 'traffic jams.' },
      { id: 'b4u4-w128', k: 'drop', q: 'buses and trains that everyone can use → ___', o: ['nightlife', 'shopping malls', 'art galleries', 'traffic jams', 'public transportation', 'coffee farm'], a: 'public transportation', why: 'public transportation.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u4-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.30 · 4A</td><td>2, 3, 4</td><td>lectura; sustantivos compuestos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.96 · Vocabulary practice 4A</td><td>1, 2</td><td>sustantivos compuestos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.31 · 4A</td><td>6, 9</td><td>cuantificadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.82 · Grammar practice 4A</td><td>1, 2, 3</td><td>cuantificadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.32 · 4B</td><td>2</td><td>frases con verbos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.97 · Vocabulary practice 4B</td><td>1, 2, 3</td><td>frases con verbos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.34 · 4C</td><td>1B, 2, 5A, 5B</td><td>describir casas; comparaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.98 · Vocabulary practice 4C</td><td>1, 2, 3, 4</td><td>describir casas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.35 · 4C</td><td>7, 8</td><td>comparativos y superlativos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.83 · Grammar practice 4C</td><td>1, 2, 3</td><td>comparativos y superlativos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.36–37 · 4D</td><td>1, 2, 3, 4, 5, 6, 8</td><td>correo informal; marcadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.37 · 4D</td><td>9A, 9B</td><td>escribir tu correo informal</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.140 · 4A</td><td>1, 2, 3, 4</td><td>cuantificadores; compuestos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.141 · 4B</td><td>4</td><td>frases con verbos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.142 · 4C</td><td>1, 2, 3, 4</td><td>comparaciones; casas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.143 · 4D</td><td>1, 2, 3, 4</td><td>correo informal</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.171 · Writing practice</td><td>todos</td><td>escribir un correo informal</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.38–39</td><td>Review and Practice 3 y 4</td><td>repaso de las dos unidades</td><td><span class="prio p2">Al final</span></td></tr>
    <tr><td><b>WB</b> p.144–145</td><td>Review and Practice 4</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.31, ejercicio 7 (4.3); SB p.32–33, ejercicios 4–7 (Learning Curve, 4.6–4.8); SB p.34, ejercicio 4 (4.12); SB p.35, ejercicio 6 (4.15); WB p.140 ej. 5, p.141 ej. 1–3 y p.142 ej. 5.</li>
  <li><b>Communication practice</b> (SB p.109, p.115 y p.116) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso de las unidades 3 y 4 ---------- */
U.pages.push({
  id: 'b4u4-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 3 y 4',
  html: `
<p class="lead">El repaso del libro está en SB p.38–39. Aquí tienes ejercicios propios que mezclan las unidades 3 y 4, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.39)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Elige la opción correcta', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b4u4-rp01', k: 'mc', q: '"The phone\'s ringing." "OK, ___ it."', o: ["I'll answer", "I'm answering", 'I answer'], a: "I'll answer", why: 'Decisión del momento: will.' },
      { id: 'b4u4-rp02', k: 'mc', q: "We ___ Grandma on Sunday. Mom bought the tickets.", o: ["'re visiting", "'ll visit", 'visit'], a: "'re visiting", why: 'Plan arreglado: continuo.' },
      { id: 'b4u4-rp03', k: 'mc', q: "That's the teacher ___ son plays in my band.", o: ['whose', 'who', 'which'], a: 'whose', why: 'whose + sustantivo.' },
      { id: 'b4u4-rp04', k: 'mc', q: 'My cousin, ___ lives in Canada, is visiting us.', o: ['who', 'that', 'whose'], a: 'who', why: 'Info extra: who (no that).' },
      { id: 'b4u4-rp05', k: 'mc', q: "Hurry! There isn't ___ time.", o: ['much', 'many', 'a few'], a: 'much', why: 'Incontable: much.' },
      { id: 'b4u4-rp06', k: 'mc', q: 'This is ___ the most stylish hotel in the city.', o: ['by far', 'far', 'slightly'], a: 'by far', why: 'Superlativo: by far.' }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', note: 'Como el ejercicio 1 de vocabulario: elige la que no va con las otras.', items: [
      { id: 'b4u4-rp07', k: 'mc', q: 'reliable · helpful · sensible · impatient', o: ['impatient', 'reliable', 'helpful', 'sensible'], a: 'impatient', why: 'Es la única negativa.' },
      { id: 'b4u4-rp08', k: 'mc', q: 'colleague · classmate · next-door neighbor · basement', o: ['basement', 'colleague', 'classmate', 'next-door neighbor'], a: 'basement', why: 'Las otras son personas.' },
      { id: 'b4u4-rp09', k: 'mc', q: 'bike path · traffic jam · roof terrace · parking lot', o: ['roof terrace', 'bike path', 'traffic jam', 'parking lot'], a: 'roof terrace', why: 'Es parte de un edificio; las otras están en la calle.' },
      { id: 'b4u4-rp10', k: 'mc', q: 'a bus · a cold · a ball · a photo (con catch)', o: ['a photo', 'a bus', 'a cold', 'a ball'], a: 'a photo', why: 'Se dice take a photo.' }
    ]},
    { title: 'C. Completa', note: 'Como el ejercicio 4 de vocabulario del repaso.', items: [
      { id: 'b4u4-rp11', k: 'blank', q: "I'm late ___ there was a traffic jam. (razón)", a: ['as', 'since', 'because'], show: 'as / since', why: 'Razón: as o since.' },
      { id: 'b4u4-rp12', k: 'blank', q: '___ the way, have you seen Pedro lately?', a: ['By'], why: 'By the way = por cierto.' }
    ]}
  ],
  checklist: [
    '3A · Nombro cinco adjetivos de personalidad de mis parientes.',
    '3A · Escribo dos planes y una promesa.',
    '3B · Escribo cuatro oraciones con as, since, that\'s why y so.',
    '3C · Nombro cinco verbos de relaciones.',
    '3C · Escribo dos oraciones de relativo que identifican y dos que agregan información.',
    '3D · Digo dos frases para dar noticias y dos para responder.',
    '4A · Nombro cinco lugares de mi ciudad con sustantivos compuestos.',
    '4A · Escribo cuatro oraciones sobre mi salón con cuantificadores.',
    '4B · Digo cuatro frases con have, take, catch y keep.',
    '4C · Describo una casa con cinco adjetivos.',
    '4C · Escribo cinco oraciones sobre mi ciudad con comparativos y superlativos.',
    '4D · Escribo cuatro oraciones con anyway, so, by the way y speaking of.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u4-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Compuestos</b></td><td>traffic jam · parking lot · pedestrian area · public transportation</td></tr>
    <tr><td><b>Cuantificadores</b></td><td>a little / a few · plenty of · no / none · too much / too many · not enough</td></tr>
    <tr><td><b>Verbos comunes</b></td><td>miss the bus · catch a cold · lose weight · keep a secret · meet by chance</td></tr>
    <tr><td><b>Puntos clave</b></td><td>most importantly · the main thing is · se repiten</td></tr>
    <tr><td><b>Casas</b></td><td>bright · spacious · cozy · convenient · first floor = planta baja</td></tr>
    <tr><td><b>Comparar</b></td><td>slightly / far + comparativo · (not) as … as · by far the · one of the</td></tr>
    <tr><td><b>Correo informal</b></td><td>Great to hear from you! · Anyway · By the way · Speaking of · Take care</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 5, <i>Money and shopping</i>, trae el condicional cero y el primero, las cláusulas de tiempo futuro, las predicciones con <i>will, be going to, may</i> y <i>might</i>, el vocabulario del dinero y de las compras, cómo identificar opiniones en un texto y cómo devolver algo en una tienda.</p>
<button class="cta next-unit" type="button" data-goto="b4u5-inicio">Ir a la Unidad 5</button>`,
  checklist: [
    'Nombro lugares de la ciudad con sustantivos compuestos.',
    'Uso a little, a few, plenty of, no y none.',
    'Uso too much, too many y not enough.',
    'Uso frases con have, miss, catch, take, lose, meet, keep y know.',
    'Encuentro los puntos clave de lo que alguien dice.',
    'Uno consonantes iguales al hablar: We get together.',
    'Describo una casa: bright, spacious, cozy, convenient.',
    'Comparo con slightly, far, less, as … as y by far.',
    'Escribo un correo informal con párrafos y saludos informales.',
    'Uso anyway, so, by the way y speaking of.'
  ]
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
