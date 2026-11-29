/* =========================================================
   Libro 2 · Unidad 4 · Enjoy yourself!
   Student's Book p.30–37 (Review 3–4: p.38–39) · Workbook p.140–145
   ========================================================= */
(function(){
var U = { n: 4, title: 'Enjoy yourself!', es: '¡Diviértete!', color: '#3B7BF6', sb: 'p.30–39', wb: 'p.140–145', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u4-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de las experiencias de tu vida (lo que has hecho y lo que nunca has hecho), dar detalles de cuándo y cómo pasaron, opinar sobre películas, libros y espectáculos, y escribir y responder una invitación.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente perfecto con <i>ever</i> y <i>never</i></li><li>Presente perfecto y pasado simple</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Entretenimiento</li><li>Adjetivos de opinión</li><li>Participios irregulares</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>El acento de la oración</li><li>Unir palabras</li><li>Las vocales de los participios</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Escuchar detalles (2)</li><li>Escribir y responder una invitación</li><li>Artículos: <i>a/an, the</i> o nada</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">4A</span><span class="lt"><b>Going out</b><span>Salir</span></span><span class="lp">SB p.30</span></div>
    <div class="lesson"><span class="lc">4B</span><span class="lt"><b>The book was better!</b><span>¡El libro era mejor!</span></span><span class="lp">SB p.32</span></div>
    <div class="lesson"><span class="lc">4C</span><span class="lt"><b>A famous voice</b><span>Una voz famosa</span></span><span class="lp">SB p.34</span></div>
    <div class="lesson"><span class="lc">4D</span><span class="lt"><b>Would you like to come?</b><span>¿Te gustaría venir?</span></span><span class="lp">SB p.36</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso del Libro 1 que vas a usar</div>
    <ul>
      <li><b>Pasado simple</b> irregular (Libro 1, 8A) y regular (Libro 1, 8C): en 4C lo combinas con el presente perfecto. La lista completa de verbos irregulares, con su participio, está en el apéndice del Libro 1.</li>
      <li><b>Unir consonante y vocal</b> (Libro 1, 4C): vuelve en 4B.</li>
      <li><b>Aceptar o rechazar una invitación</b> (Libro 1, 3D) y <b>a / an</b> con los trabajos (Libro 1, 2A): en 4D.</li>
      <li><b>Comparativos</b> (Libro 2, 2A) para comparar dos películas en el reto de 4B.</li>
    </ul>
  </div>`
});

/* ---------- 4A Entretenimiento ---------- */
U.pages.push({
  id: 'b2u4-entretenimiento', lesson: '4A', skill: 'Vocabulario', title: 'Entretenimiento',
  html: `
<p class="lead">En 4A, un periodista de una revista de heavy metal va por primera vez a la ópera (SB p.30). El vocabulario del entretenimiento está en SB p.30 (ejercicio 1) y en Vocabulary practice (SB p.98).</p>
<h3>Personas</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">actor</span><span class="es">actor, actriz</span></div>
  <div class="vcard"><span class="en">artist</span><span class="es">artista (pintor)</span></div>
  <div class="vcard"><span class="en">dancer</span><span class="es">bailarín, bailarina</span></div>
  <div class="vcard"><span class="en">band / musician</span><span class="es">banda / músico</span></div>
  <div class="vcard"><span class="en">opera singer</span><span class="es">cantante de ópera</span></div>
  <div class="vcard"><span class="en">player</span><span class="es">jugador</span></div>
  <div class="vcard"><span class="en">fan</span><span class="es">aficionado, fan</span></div>
</div>
<h3>Eventos</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">a play</span><span class="es">una obra de teatro</span></div>
  <div class="vcard"><span class="en">an exhibit</span><span class="es">una exposición</span></div>
  <div class="vcard"><span class="en">a concert</span><span class="es">un concierto</span></div>
  <div class="vcard"><span class="en">an opera</span><span class="es">una ópera</span></div>
  <div class="vcard"><span class="en">a ballet</span><span class="es">un ballet</span></div>
  <div class="vcard"><span class="en">a game</span><span class="es">un partido</span></div>
</div>
<h3>Lugares</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">opera house</span><span class="es">teatro de la ópera</span></div>
  <div class="vcard"><span class="en">club</span><span class="es">club, discoteca</span></div>
  <div class="vcard"><span class="en">theater</span><span class="es">teatro</span></div>
  <div class="vcard"><span class="en">art gallery</span><span class="es">galería de arte</span></div>
</div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Persona</th><th>Evento</th></tr></thead>
  <tbody>
    <tr><td><span class="en">actor</span></td><td><span class="en">play</span></td></tr>
    <tr><td><span class="en">artist</span></td><td><span class="en">exhibit</span></td></tr>
    <tr><td><span class="en">band / musician</span></td><td><span class="en">concert</span></td></tr>
    <tr><td><span class="en">dancer</span></td><td><span class="en">ballet</span></td></tr>
    <tr><td><span class="en">opera singer</span></td><td><span class="en">opera</span></td></tr>
    <tr><td><span class="en">player</span></td><td><span class="en">game</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">play no es "jugar" aquí</div><p><b>a play</b> (sustantivo) = una obra de teatro. <span class="en">We saw a play at the National Theater.</span> Vimos una obra en el Teatro Nacional.</p></div>`
});

/* ---------- 4A Presente perfecto con ever y never ---------- */
U.pages.push({
  id: 'b2u4-perfecto', lesson: '4A', skill: 'Gramática', title: 'Presente perfecto con <i>ever</i> y <i>never</i>',
  html: `
<p class="lead">El <b>presente perfecto</b> sirve para hablar de las <b>experiencias de tu vida</b>, sin decir cuándo pasaron (cuadro Grammar de SB p.31 y Grammar practice p.82). En español es "he visitado", "nunca he comido".</p>
<div class="formula"><span class="f">sujeto</span><span class="op">+</span><span class="f k">have / has</span><span class="op">+</span><span class="f">participio pasado</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">I've visited Tikal.</span></td><td><span class="en">She's worked in a bank.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">We haven't eaten sushi.</span></td><td><span class="en">He hasn't seen the sea.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">Have you ever ridden a horse?</span><br><span class="es">Yes, I have. / No, I haven't.</span></td><td><span class="en">Has she ever sung on stage?</span><br><span class="es">Yes, she has. / No, she hasn't.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">ever y never</div>
  <p><b>ever</b> (alguna vez) va en las preguntas, entre el sujeto y el participio: <span class="en">Have you ever played the guitar?</span></p>
  <p><b>never</b> (nunca) hace la oración negativa, sin <i>not</i>: <span class="en">My parents have never flown.</span> Mis papás nunca han volado.</p>
</div>
<div class="note imp"><div class="nt">El participio pasado</div>
  <p>Con los verbos <b>regulares</b> es igual al pasado: termina en <b>-ed</b> (visited, worked, acted). Los <b>irregulares</b> tienen su propia forma (seen, eaten, flown): los ves en 4C.</p>
  <p>El cuadro Look! (SB p.31): el participio de <b>go</b> es <b>gone</b>, pero para experiencias casi siempre se usa <b>been</b>:</p>
  <ul class="ex-list">
    <li><span class="en">I've been to Xela three times.</span><span class="es">He ido a Xela tres veces (fui y regresé).</span></li>
  </ul>
</div>
<div class="note rev"><div class="nt">Repaso · 's = is o has</div><p>En <span class="en">She's worked in a bank</span>, <b>'s = has</b> porque sigue un participio. En <span class="en">She's a nurse</span>, <b>'s = is</b>.</p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>Have you ever visit Antigua?</span></span><span class="right">Have you ever visited Antigua?</span></div>
  <div class="pair"><span class="wrong"><span>I haven't never seen snow.</span></span><span class="right">I've never seen snow.</span></div>
  <div class="pair"><span class="wrong"><span>He have been to Mexico.</span></span><span class="right">He has been to Mexico.</span></div>
</div>`
});

/* ---------- 4A Pronunciación ---------- */
U.pages.push({
  id: 'b2u4-pron-acento', lesson: '4A', skill: 'Pronunciación', title: 'El acento de la oración',
  html: `
<p class="lead">En SB p.31 (ejercicio 4) escuchas que <b>have</b> y <b>has</b> van débiles y contraídos, y que las palabras importantes van fuertes: el participio, el lugar o la cosa, y <i>never</i> o <i>haven't</i>.</p>
<ul class="ex-list stress">
  <li><span class="en">I've <b>visited</b> <b>Tikal</b>.</span><span class="es">He visitado Tikal.</span></li>
  <li><span class="en">She's <b>never</b> <b>ridden</b> a <b>horse</b>.</span><span class="es">Ella nunca ha montado a caballo.</span></li>
  <li><span class="en">We <b>haven't</b> <b>seen</b> the <b>ballet</b>.</span><span class="es">No hemos visto el ballet.</span></li>
  <li><span class="en">Have you <b>ever</b> <b>played</b> in a <b>band</b>?</span><span class="es">¿Alguna vez has tocado en una banda?</span></li>
</ul>`
});

/* ---------- 4B Adjetivos de opinión ---------- */
U.pages.push({
  id: 'b2u4-opinion', lesson: '4B', skill: 'Vocabulario', title: 'Adjetivos de opinión',
  html: `
<p class="lead">En 4B, Kate y Simon comparan libros con sus películas (SB p.32). Para opinar usas estos adjetivos (SB p.32, ejercicio 1, y Vocabulary practice p.98).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Positivos</th><th>Regular</th><th>Negativos</th></tr></thead>
  <tbody>
    <tr><td><span class="en">amazing</span><br><span class="en">awesome</span><br><span class="en">cool</span><br><span class="en">exciting</span><br><span class="en">fantastic</span><br><span class="en">fun</span><br><span class="en">great</span><br><span class="en">interesting</span></td><td><span class="en">all right</span></td><td><span class="en">awful</span><br><span class="en">boring</span><br><span class="en">horrible</span><br><span class="en">sad</span><br><span class="en">scary</span><br><span class="en">strange</span><br><span class="en">stupid</span><br><span class="en">terrible</span></td></tr>
  </tbody>
</table></div>
<div class="gloss">
  <span><b>awesome</b> increíble (informal)</span>
  <span><b>exciting</b> emocionante</span>
  <span><b>fun</b> divertido</span>
  <span><b>all right</b> más o menos, normal</span>
  <span><b>awful</b> horrible, malísimo</span>
  <span><b>boring</b> aburrido</span>
  <span><b>scary</b> que da miedo</span>
  <span><b>strange</b> raro</span>
</div>
<div class="note err"><div class="nt">fun ≠ funny</div>
  <p><b>fun</b> = divertido, la pasas bien: <span class="en">The party was really fun.</span></p>
  <p><b>funny</b> = gracioso, te hace reír: <span class="en">My uncle is very funny.</span></p>
</div>
<ul class="ex-list">
  <li><span class="en">The movie was all right, but the book was amazing.</span><span class="es">La película estuvo más o menos, pero el libro fue increíble.</span></li>
  <li><span class="en">I don't watch scary movies. I can't sleep after them!</span><span class="es">No veo películas de miedo. ¡No puedo dormir después!</span></li>
</ul>`
});

/* ---------- 4B Escuchar detalles (2) ---------- */
U.pages.push({
  id: 'b2u4-escucha', lesson: '4B', skill: 'Escucha', title: 'Escuchar detalles (2) y unir palabras',
  html: `
<p class="lead">El cuadro Skill de 4B (SB p.32) da tres consejos para entender los detalles cuando habla más de una persona.</p>
<ol>
  <li>Escucha con atención a <b>todas</b> las personas: a veces una <b>corrige</b> lo que dijo la otra.</li>
  <li>Pon atención a los <b>nombres</b>: la información importante sobre alguien suele venir justo después de su nombre.</li>
  <li>Busca los <b>sustantivos y adjetivos</b> clave.</li>
</ol>
<div class="note rev"><div class="nt">Listening builder (SB p.33) · Repaso del Libro 1, 4C</div>
  <p>Cuando una palabra termina en sonido de consonante y la siguiente empieza con vocal, se unen <i class="lk"></i>:</p>
  <ul class="ex-list">
    <li><span class="en" data-say="I've eaten in an amazing restaurant.">I've<i class="lk"></i>eaten<i class="lk"></i>in<i class="lk"></i>an<i class="lk"></i>amazing restaurant.</span><span class="es">suena: "áivítenininaméisin…"</span></li>
    <li><span class="en" data-say="Let's go to an art exhibit.">Let's go to<i class="lk"></i>an<i class="lk"></i>art<i class="lk"></i>exhibit.</span><span class="es">suena: "…tuanártexíbit"</span></li>
    <li><span class="en" data-say="It was a fun evening.">It was<i class="lk"></i>a fun<i class="lk"></i>evening.</span><span class="es">suena: "itwása fanívnin"</span></li>
  </ul>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha el detalle', note: 'Usa los consejos del cuadro Skill.', items: [
      { id: 'b2u4-e01', k: 'listen', instr: 'Una persona corrige a la otra. ¿Qué día es el concierto? Escríbelo en inglés.', say: "The concert is on Friday, right? No, it isn't on Friday. It's on Saturday.", a: ['Saturday', 'on Saturday'], show: 'Saturday', why: 'Primero dice Friday, pero luego lo corrige: Saturday.' },
      { id: 'b2u4-e02', k: 'listen', instr: '¿Qué hace Andrés? Escribe la profesión en inglés.', say: 'This is my cousin Andrés. He is a dancer with the national ballet.', a: ['dancer', 'a dancer'], show: 'a dancer', why: 'Justo después del nombre: "He is a dancer".' },
      { id: 'b2u4-e03', k: 'listen', instr: '¿Qué opina del final de la película? Escribe el adjetivo.', say: 'The movie was really exciting, but I think the ending was stupid.', a: ['stupid'], why: '"the ending was stupid".' }
    ]}
  ]
});

/* ---------- 4C Presente perfecto y pasado simple ---------- */
U.pages.push({
  id: 'b2u4-perfecto-pasado', lesson: '4C', skill: 'Gramática', title: 'Presente perfecto y pasado simple',
  html: `
<p class="lead">En 4C conoces a la actriz que hace la voz de Bart Simpson (SB p.34). El cuadro Grammar (SB p.34) y Grammar practice (p.83) explican cuándo usar cada tiempo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Presente perfecto</th><th>Pasado simple</th></tr></thead>
  <tbody>
    <tr><td>Una <b>experiencia</b> de tu vida, <b>sin decir cuándo</b>.</td><td>Los <b>detalles</b>: cuándo, dónde, con quién, cómo fue.</td></tr>
    <tr><td><span class="en">I've climbed a volcano.</span></td><td><span class="en">I climbed Pacaya in 2022.</span></td></tr>
    <tr><td><span class="en">Have you ever won a prize?</span></td><td><span class="en">When did you win it?</span></td></tr>
  </tbody>
</table></div>
<h3>Así va una conversación</h3>
<p>Se empieza con el presente perfecto y, al pedir o dar detalles, se cambia al pasado simple:</p>
<div class="dialog" data-dlg="dlg-b2u4">
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Have you ever climbed a volcano?</span><span class="es">¿Alguna vez has subido un volcán?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes, I have.</span><span class="es">Sí.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Which volcano did you climb?</span><span class="es">¿Qué volcán subiste?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I climbed Pacaya with my brother two years ago.</span><span class="es">Subí el Pacaya con mi hermano hace dos años.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Did you enjoy it?</span><span class="es">¿Te gustó?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes, it was amazing, but my legs were really tired!</span><span class="es">Sí, fue increíble, ¡pero tenía las piernas muy cansadas!</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b2u4">Escuchar toda la conversación</button>
<div class="note rev"><div class="nt">Palabras que te ayudan · Repaso del Libro 1, 8C</div>
  <p>Con <b>ever</b> y <b>never</b> → presente perfecto.</p>
  <p>Con un tiempo terminado: <b>yesterday, last year, two years ago, in 2022</b> → pasado simple.</p>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I've been to Antigua last year.</span></span><span class="right">I went to Antigua last year.</span></div>
  <div class="pair"><span class="wrong"><span>When have you seen the movie?</span></span><span class="right">When did you see the movie?</span></div>
</div>`
});

/* ---------- 4C Participios ---------- */
U.pages.push({
  id: 'b2u4-participios', lesson: '4C', skill: 'Pronunciación', title: 'Participios irregulares y sus vocales',
  html: `
<p class="lead">En SB p.35 (ejercicio 4) unes la forma base, el pasado y el participio. Algunos participios son <b>iguales al pasado</b>; otros son distintos. La lista completa está en SB p.119 y en el apéndice del Libro 1.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Base</th><th>Pasado</th><th>Participio</th></tr></thead>
  <tbody>
    <tr><td><span class="en">be</span></td><td>was / were</td><td><b>been</b></td></tr>
    <tr><td><span class="en">go</span></td><td>went</td><td><b>gone / been</b></td></tr>
    <tr><td><span class="en">do</span></td><td>did</td><td><b>done</b></td></tr>
    <tr><td><span class="en">eat</span></td><td>ate</td><td><b>eaten</b></td></tr>
    <tr><td><span class="en">drink</span></td><td>drank</td><td><b>drunk</b></td></tr>
    <tr><td><span class="en">drive</span></td><td>drove</td><td><b>driven</b></td></tr>
    <tr><td><span class="en">fly</span></td><td>flew</td><td><b>flown</b></td></tr>
    <tr><td><span class="en">see</span></td><td>saw</td><td><b>seen</b></td></tr>
    <tr><td><span class="en">speak</span></td><td>spoke</td><td><b>spoken</b></td></tr>
    <tr><td><span class="en">wear</span></td><td>wore</td><td><b>worn</b></td></tr>
    <tr><td><span class="en">write</span></td><td>wrote</td><td><b>written</b></td></tr>
    <tr><td><span class="en">sing</span></td><td>sang</td><td><b>sung</b></td></tr>
    <tr><td><span class="en">ride</span></td><td>rode</td><td><b>ridden</b></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Iguales al pasado</div><p><span class="en">buy – bought – bought</span><br><span class="en">meet – met – met</span><br><span class="en">read – read – read</span> (el pasado y el participio se dicen "red")<br><span class="en">win – won – won</span><br><span class="en">have – had – had</span></p></div>
<h3>Pronunciación: las vocales (SB p.35, ejercicio 5)</h3>
<p>Muchos participios comparten el mismo sonido de vocal. Apréndelos en grupos:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Suena como…</th><th>Participios</th></tr></thead>
  <tbody>
    <tr><td>"a" corta de <i>fun</i></td><td><span class="en">won · done · drunk · sung</span></td></tr>
    <tr><td>"i" larga de <i>see</i></td><td><span class="en">seen · eaten</span></td></tr>
    <tr><td>"e" de <i>pet</i></td><td><span class="en">met · read</span></td></tr>
    <tr><td>"o" abierta de <i>four</i></td><td><span class="en">bought · worn</span></td></tr>
    <tr><td>"ou" de <i>go</i></td><td><span class="en">flown · spoken</span></td></tr>
    <tr><td>"i" corta de <i>sit</i></td><td><span class="en">driven · written · ridden</span></td></tr>
  </tbody>
</table></div>`
});

/* ---------- 4D Invitaciones ---------- */
U.pages.push({
  id: 'b2u4-invitacion', lesson: '4D', skill: 'Escritura', title: 'Escribir y responder una invitación',
  html: `
<p class="lead">En 4D, Amy y Will invitan a sus amigos a una fiesta y reciben tres respuestas (SB p.36). Primero, los tipos de fiesta (SB p.36, ejercicio 1):</p>
<div class="gloss">
  <span><b>a birthday party</b> fiesta de cumpleaños</span>
  <span><b>a housewarming party</b> fiesta para estrenar casa</span>
  <span><b>a dinner party</b> cena con invitados</span>
  <span><b>a wedding reception</b> recepción de boda</span>
  <span><b>an office party</b> fiesta de la oficina</span>
  <span><b>a going-away party</b> fiesta de despedida</span>
</div>
<h3>El cuadro Skill (SB p.37)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>Invitar</b>: qué fiesta, dónde, a qué hora, qué fecha y cómo contestar</td><td><span class="en">We're having a birthday party.</span><br><span class="en">Hope you can come.</span><br><span class="en">Hope you can make it.</span><br><span class="en">Please reply. / RSVP</span></td></tr>
    <tr><td><b>Aceptar</b>: da las gracias</td><td><span class="en">Thanks for the invitation.</span><br><span class="en">I'd love to come.</span></td></tr>
    <tr><td><b>Rechazar</b>: da las gracias y explica por qué</td><td><span class="en">I'd love to come, but…</span><br><span class="en">I'm really sorry, but I can't come.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">RSVP y make it</div><p><b>RSVP</b> viene del francés <i>répondez s'il vous plaît</i>: "favor de confirmar". <b>make it</b> = poder ir: <span class="en">I can't make it.</span> No puedo ir.</p></div>
<h3>Una invitación y dos respuestas</h3>
<div class="email">
  <div class="ehead"><span><b>De:</b> Sofía y Daniel</span><span><b>Asunto:</b> Housewarming party!</span></div>
  <div class="ebody">
    <span class="en"><span class="hl-oc">We're having a housewarming party!</span></span>
    <span class="en">We have a new apartment, and we'd love you to see it.</span>
    <span class="en">When: Saturday, March 14th, from 7 to 11 p.m.</span>
    <span class="en">Where: 5th Avenue 12-40, Zone 10, Guatemala City</span>
    <span class="en">Bring your favorite music! <span class="hl-oc">Hope you can make it.</span></span>
    <span class="en"><span class="hl-oc">RSVP</span> by March 10th.</span>
  </div>
</div>
<div class="email">
  <div class="ehead"><span><b>Para:</b> Sofía y Daniel</span><span><b>Asunto:</b> Re: Housewarming party!</span></div>
  <div class="ebody">
    <span class="en">Hi Sofía and Daniel,</span>
    <span class="en"><span class="hl-cn">Thanks for the invitation.</span> <span class="hl-cn">I'd love to come!</span> Can I bring anything? Maybe some drinks?</span>
    <span class="en">See you on Saturday,<br>Rubén</span>
  </div>
</div>
<div class="email">
  <div class="ehead"><span><b>Para:</b> Sofía y Daniel</span><span><b>Asunto:</b> Re: Housewarming party!</span></div>
  <div class="ebody">
    <span class="en">Dear Sofía and Daniel,</span>
    <span class="en"><span class="hl-cn">Thanks so much for the invitation.</span> <span class="hl-cn">I'm really sorry, but I can't make it</span> because I'm going to be in Cobán that weekend.</span>
    <span class="en">Have a great time, and enjoy your new home!</span>
    <span class="en">Best wishes,<br>Marta</span>
  </div>
</div>
<div class="note rev"><div class="nt">Repaso · Libro 1, 3D</div><p>En el Libro 1 aceptabas o rechazabas una invitación hablando. Aquí lo haces por escrito, y siempre empiezas dando las gracias.</p></div>`
});

/* ---------- 4D Artículos ---------- */
U.pages.push({
  id: 'b2u4-articulos', lesson: '4D', skill: 'Escritura', title: 'Artículos: <i>a/an</i>, <i>the</i> o nada',
  html: `
<p class="lead">El Text builder de 4D (SB p.37) explica cuándo usar cada artículo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Artículo</th><th>Cuándo</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>a / an</b></td><td>Algo singular que mencionas <b>por primera vez</b>.</td><td><span class="en">I bought a new guitar.</span></td></tr>
    <tr><td><b>the</b></td><td>Algo que <b>ya mencionaste</b> (los dos saben cuál).</td><td><span class="en">The guitar is black.</span></td></tr>
    <tr><td><b>nada</b></td><td>Cosas <b>en general</b>.</td><td><span class="en">I love music.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado: en español sí usamos artículo</div>
  <p>"Me encantan <b>las</b> fiestas" → <span class="en">I love parties.</span> (en general, sin <i>the</i>)</p>
  <div class="pair"><span class="wrong"><span>I don't like the scary movies.</span></span><span class="right">I don't like scary movies.</span></div>
  <div class="pair"><span class="wrong"><span>She's teacher.</span></span><span class="right">She's a teacher.</span></div>
</div>
<div class="note rev"><div class="nt">Repaso · Libro 1, 2A</div><p><b>a</b> antes de sonido de consonante (a party), <b>an</b> antes de sonido de vocal (an office party, an exhibit).</p></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u4-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos, ahora con su participio.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">4A</span><span class="lt"><b>Lo que has hecho este año</b><span>Escribe cinco cosas que has hecho este año, con el presente perfecto.</span></span><span class="lp">SB p.31</span></div>
  <div class="lesson"><span class="lc">4B</span><span class="lt"><b>Dos películas</b><span>Elige dos películas y escribe un párrafo que las compare: ¿cuál es mejor, más triste, más emocionante?</span></span><span class="lp">SB p.33</span></div>
  <div class="lesson"><span class="lc">4C</span><span class="lt"><b>Una experiencia interesante</b><span>Piensa en algo interesante que te pasó y escribe una conversación como la del ejercicio 6.</span></span><span class="lp">SB p.35</span></div>
  <div class="lesson"><span class="lc">4D</span><span class="lt"><b>La fiesta perfecta</b><span>Planea la fiesta perfecta: ¿a quién invitarías y qué harían?</span></span><span class="lp">SB p.37</span></div>
</div>
<h3>Verbos nuevos de la Unidad 4</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">act</span></td><td>acted</td><td>acted</td><td>actuar</td></tr>
    <tr><td><span class="en">cry</span></td><td>cried</td><td>cried</td><td>llorar</td></tr>
    <tr><td><span class="en">invite</span></td><td>invited</td><td>invited</td><td>invitar</td></tr>
    <tr><td><span class="en">accept</span></td><td>accepted</td><td>accepted</td><td>aceptar</td></tr>
    <tr><td><span class="en">decline</span></td><td>declined</td><td>declined</td><td>rechazar</td></tr>
    <tr><td><span class="en">reply</span></td><td>replied</td><td>replied</td><td>responder</td></tr>
    <tr><td><span class="en">win</span></td><td>won</td><td>won</td><td>ganar</td></tr>
    <tr><td><span class="en">sing</span></td><td>sang</td><td>sung</td><td>cantar</td></tr>
    <tr><td><span class="en">bring</span></td><td>brought</td><td>brought</td><td>traer</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u4-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: presente perfecto, pasado y artículos',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Presente perfecto con ever y never', items: [
      { id: 'b2u4-g01', k: 'blank', q: 'I ___ (visit) Lake Atitlán three times.', a: ["'ve visited", 'have visited'], why: 'I + have + participio: I\'ve visited.' },
      { id: 'b2u4-g02', k: 'blank', q: 'My sister ___ (never / see) the sea.', a: ["'s never seen", 'has never seen'], why: 'She + has + never + seen.' },
      { id: 'b2u4-g03', k: 'blank', q: 'Have you ___ eaten tamales?', a: ['ever'], why: 'En preguntas: ever.' },
      { id: 'b2u4-g04', k: 'blank', q: 'We ___ (not / be) to a ballet.', a: ["haven't been", 'have not been'], why: 'We + haven\'t + been.' },
      { id: 'b2u4-g05', k: 'mc', q: '"Has your brother ever played in a band?" "Yes, he ___."', o: ['has', 'have', 'did'], a: 'has', why: 'Respuesta corta: Yes, he has.' },
      { id: 'b2u4-g06', k: 'mc', q: '"Have they ever flown?" "No, they ___."', o: ["haven't", "didn't", "hasn't"], a: "haven't", why: 'They → No, they haven\'t.' },
      { id: 'b2u4-g07', k: 'write', instr: 'Escribe la pregunta con ever:', q: 'you / ride / a horse', a: ['Have you ever ridden a horse'], show: 'Have you ever ridden a horse?', why: 'Have + you + ever + ridden.' },
      { id: 'b2u4-g08', k: 'write', instr: 'Corrige la oración:', q: "I haven't never sung on stage.", a: ["I've never sung on stage", 'I have never sung on stage', "I haven't ever sung on stage", 'I have not ever sung on stage'], show: "I've never sung on stage.", why: 'never ya es negativo: no se usa con haven\'t.' }
    ]},
    { title: 'B. Participios', items: [
      { id: 'b2u4-g09', k: 'blank', q: 'Have you ever ___ (write) a poem?', a: ['written'], why: 'write – wrote – written.' },
      { id: 'b2u4-g10', k: 'blank', q: "He's never ___ (drive) a truck.", a: ['driven'], why: 'drive – drove – driven.' },
      { id: 'b2u4-g11', k: 'blank', q: "I've ___ (meet) a lot of interesting people.", a: ['met'], why: 'meet – met – met.' },
      { id: 'b2u4-g12', k: 'mc', q: '¿Cuál participio NO es igual al pasado?', o: ['seen', 'bought', 'won'], a: 'seen', why: 'see – saw – seen. Los otros: bought–bought, won–won.' }
    ]},
    { title: 'C. ¿Presente perfecto o pasado simple?', items: [
      { id: 'b2u4-g13', k: 'mc', q: 'I ___ to Petén last summer.', o: ['went', "'ve been", "'ve gone"], a: 'went', why: 'last summer = tiempo terminado: pasado simple.' },
      { id: 'b2u4-g14', k: 'mc', q: '___ you ever tried karate?', o: ['Have', 'Did', 'Do'], a: 'Have', why: 'Experiencia con ever: Have you ever…?' },
      { id: 'b2u4-g15', k: 'mc', q: '"I\'ve met a famous singer." "Really? Where ___ her?"', o: ['did you meet', 'have you met', 'you met'], a: 'did you meet', why: 'Pedir detalles: pasado simple.' },
      { id: 'b2u4-g16', k: 'blank', q: 'She has won a lot of prizes. She ___ (win) her first prize in 2019.', a: ['won'], why: 'in 2019 = detalle: pasado simple.' },
      { id: 'b2u4-g17', k: 'write', instr: 'Corrige la oración:', q: "I've seen that movie yesterday.", a: ['I saw that movie yesterday'], show: 'I saw that movie yesterday.', why: 'yesterday → pasado simple.' }
    ]},
    { title: 'D. Artículos', items: [
      { id: 'b2u4-g18', k: 'mc', q: "We're having ___ party on Saturday.", o: ['a', 'the', 'an'], a: 'a', why: 'Primera vez que la mencionas: a.' },
      { id: 'b2u4-g19', k: 'mc', q: 'I bought a cake. ___ cake was delicious.', o: ['The', 'A', '(nada)'], a: 'The', why: 'Ya la mencionaste: the.' },
      { id: 'b2u4-g20', k: 'mc', q: 'I love ___ music.', o: ['the', '(nada)', 'a'], a: '(nada)', why: 'En general: sin artículo.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u4-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: entretenimiento, opiniones e invitaciones',
  html: `<p class="lead">Vocabulario de la unidad y frases para las invitaciones. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Entretenimiento', items: [
      { id: 'b2u4-v01', k: 'mc', q: 'A person who acts in plays is an ___.', o: ['actor', 'artist', 'player'], a: 'actor', why: 'actor → play.' },
      { id: 'b2u4-v02', k: 'mc', q: 'You can see paintings at an art ___.', o: ['exhibit', 'opera', 'game'], a: 'exhibit', why: 'exhibit = exposición.' },
      { id: 'b2u4-v03', k: 'mc', q: 'There are eleven ___ on a soccer team.', o: ['players', 'dancers', 'fans'], a: 'players', why: 'player → game.' },
      { id: 'b2u4-v04', k: 'write', instr: 'Traduce al inglés:', q: 'una obra de teatro', a: ['a play'], why: 'play = obra de teatro.' },
      { id: 'b2u4-v05', k: 'mc', q: 'A dancer performs in a ___.', o: ['ballet', 'game', 'exhibit'], a: 'ballet', why: 'dancer → ballet.' }
    ]},
    { title: 'B. Adjetivos de opinión', items: [
      { id: 'b2u4-v06', k: 'mc', q: '¿Cuál es positivo?', o: ['awesome', 'awful', 'boring'], a: 'awesome', why: 'awesome = increíble. awful y boring son negativos.' },
      { id: 'b2u4-v07', k: 'mc', q: '"How was the movie?" "It was ___. Not great, not terrible."', o: ['all right', 'amazing', 'horrible'], a: 'all right', why: 'all right = más o menos.' },
      { id: 'b2u4-v08', k: 'mc', q: "I couldn't sleep after that movie. It was really ___.", o: ['scary', 'fun', 'great'], a: 'scary', why: 'scary = da miedo.' },
      { id: 'b2u4-v09', k: 'mc', q: 'We danced all night. The party was really ___!', o: ['fun', 'funny', 'sad'], a: 'fun', why: 'fun = divertido (la pasaste bien). funny = gracioso.' },
      { id: 'b2u4-v10', k: 'write', instr: 'Traduce al inglés:', q: 'aburrido', a: ['boring'], why: 'boring.' }
    ]},
    { title: 'C. Invitaciones', items: [
      { id: 'b2u4-v11', k: 'mc', q: 'A party when someone moves to a new home is a ___ party.', o: ['housewarming', 'going-away', 'dinner'], a: 'housewarming', why: 'housewarming = estrenar casa.' },
      { id: 'b2u4-v12', k: 'mc', instr: 'Para aceptar una invitación dices…', o: ["Thanks for the invitation. I'd love to come.", "I'm really sorry, but I can't come.", 'Please reply.'], a: "Thanks for the invitation. I'd love to come.", why: 'Aceptar: gracias + I\'d love to come.' },
      { id: 'b2u4-v13', k: 'blank', q: "I'm really sorry, but I can't make ___.", a: ['it'], why: 'make it = poder ir.' },
      { id: 'b2u4-v14', k: 'blank', q: 'Hope you can ___!', a: ['come', 'make it'], why: 'Hope you can come / make it.' },
      { id: 'b2u4-v15', k: 'listen', instr: 'Escucha la invitación. ¿Qué día es la fiesta? Escríbelo en inglés.', say: "We're having a birthday party for Laura on Friday, June 5th. Hope you can come!", a: ['Friday', 'on Friday', 'Friday, June 5th', 'June 5th', 'June 5'], show: 'Friday, June 5th', why: '"on Friday, June 5th".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4A ---------- */
U.pages.push({
  id: 'b2u4-ewb-4a', lesson: 'eWorkbook', skill: '4A · Language', title: 'Como en tu eWorkbook: 4A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 2 eWorkbook</i>, Unit 4), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena las palabras', note: 'Como en la plataforma: toca las fichas en orden para formar oraciones y preguntas en presente perfecto.', items: [
      { id: 'b2u4-e001', k: 'order', w: ['Have', 'you', 'ever', 'been', 'to', 'a rock concert', '?'], why: 'Have + sujeto + ever + participio…?' },
      { id: 'b2u4-e002', k: 'order', w: ['She', 'has', 'never', 'played', 'the marimba', '.'], why: 'has + never + participio.' },
      { id: 'b2u4-e003', k: 'order', w: ['Has', 'he', 'ever', 'ridden', 'a horse', '?'], why: 'Has + he + ever + participio…?' },
      { id: 'b2u4-e004', k: 'order', w: ["We've", 'never', 'eaten', 'sushi', '.'], why: "We've + never + participio." },
      { id: 'b2u4-e005', k: 'order', w: ['Have', 'they', 'ever', 'visited', 'Tikal', '?'], why: 'Have + they + ever + participio…?' },
      { id: 'b2u4-e006', k: 'order', w: ['I', 'have', 'never', 'written', 'a song', '.'], why: 'have + never + participio.' }
    ]},
    { title: '2 · Grammar: completa la conversación', note: 'Como en la plataforma: escribe el presente perfecto con las palabras entre paréntesis.', items: [
      { id: 'b2u4-e007', k: 'blank', q: 'Andrés: ___ a barbecue before. (I / never / organize)', a: ["I've never organized", 'I have never organized'], show: "I've never organized", why: 'have + never + participio.' },
      { id: 'b2u4-e008', k: 'blank', q: 'Lucía: ___ meat on a grill? (you / ever / cook)', a: ['Have you ever cooked'], why: 'Have you ever + participio?' },
      { id: 'b2u4-e009', k: 'blank', q: 'Andrés: No, ___. (I / not)', a: ["I haven't", 'I have not'], show: "I haven't", why: "Respuesta corta: No, I haven't." },
      { id: 'b2u4-e010', k: 'blank', q: 'Lucía: Don\'t worry. ___ it either! (I / never / do)', a: ["I've never done", 'I have never done'], show: "I've never done", why: 'do → done.' },
      { id: 'b2u4-e011', k: 'blank', q: 'Andrés: ___ for a lot of people? (your dad / ever / cook)', a: ['Has your dad ever cooked'], why: 'Has + your dad + ever + participio?' },
      { id: 'b2u4-e012', k: 'blank', q: 'Lucía: Yes! ___ a lot of family parties. (he / have)', a: ["He's had", 'He has had'], show: "He's had", why: 'have → had.' },
      { id: 'b2u4-e013', k: 'blank', q: 'Andrés: But ___ him this week. (I / not / see)', a: ["I haven't seen", 'I have not seen'], show: "I haven't seen", why: 'see → seen.' },
      { id: 'b2u4-e014', k: 'blank', q: 'Lucía: Oh no! ___ to Xela for work! (he / go)', a: ["He's gone", 'He has gone'], show: "He's gone", why: 'go → gone.' }
    ]},
    { title: '3 · Pronunciation: el acento de la oración', note: 'En la plataforma grabas tu voz. Aquí escucha, elige lo que oyes y repite.', items: [
      { id: 'b2u4-e015', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I've been to Mexico.", o: ["I've been", "I haven't been"], a: "I've been", why: "I've been to Mexico." },
      { id: 'b2u4-e016', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I haven't tried Thai food.", o: ["I've tried", "I haven't tried"], a: "I haven't tried", why: "I haven't tried Thai food." },
      { id: 'b2u4-e017', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'Have you ever been to a concert?', o: ['Have you ever been', 'Have you been'], a: 'Have you ever been', why: 'Have you ever been to a concert?' },
      { id: 'b2u4-e018', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I've never played the guitar.", o: ["I've never played", "I've played"], a: "I've never played", why: "I've never played the guitar." },
      { id: 'b2u4-e019', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "She's seen that movie.", o: ["She's seen", "She hasn't seen"], a: "She's seen", why: "She's seen that movie." },
      { id: 'b2u4-e020', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "We haven't been to the new museum.", o: ["We've been", "We haven't been"], a: "We haven't been", why: "We haven't been to the new museum." }
    ]},
    { title: '4 · Vocabulary: entretenimiento', note: 'Como en la plataforma: completa con las palabras del cuadro. Sobra una.', bank: ['exhibit', 'artist', 'band', 'concert', 'opera', 'singer', 'match'], items: [
      { id: 'b2u4-e021', k: 'drop', keepOrder: true, q: 'Last weekend, I saw a great art ___ at the museum.', o: ['exhibit', 'artist', 'band', 'concert', 'opera', 'singer', 'match'], a: 'exhibit', why: 'art exhibit = exposición de arte.' },
      { id: 'b2u4-e022', k: 'drop', keepOrder: true, q: 'I met the ___ who painted the pictures.', o: ['exhibit', 'artist', 'band', 'concert', 'opera', 'singer', 'match'], a: 'artist', why: 'artist = artista.' },
      { id: 'b2u4-e023', k: 'drop', keepOrder: true, q: 'On Saturday, a rock ___ from Mexico played in the park.', o: ['exhibit', 'artist', 'band', 'concert', 'opera', 'singer', 'match'], a: 'band', why: 'band = grupo musical.' },
      { id: 'b2u4-e024', k: 'drop', keepOrder: true, q: "It was a free ___, so there were a lot of people.", o: ['exhibit', 'artist', 'band', 'concert', 'opera', 'singer', 'match'], a: 'concert', why: 'concert = concierto.' },
      { id: 'b2u4-e025', k: 'drop', keepOrder: true, q: 'My grandma loves classical music, so we went to the ___.', o: ['exhibit', 'artist', 'band', 'concert', 'opera', 'singer', 'match'], a: 'opera', why: 'opera = ópera.' },
      { id: 'b2u4-e026', k: 'drop', keepOrder: true, q: 'The ___ had a beautiful voice.', o: ['exhibit', 'artist', 'band', 'concert', 'opera', 'singer', 'match'], a: 'singer', why: 'singer = cantante. Sobra match.' }
    ]},
    { title: '5 · Vocabulary: completa la palabra', note: 'Como en la plataforma: escribe las letras que faltan en medio de la palabra.', items: [
      { id: 'b2u4-e027', k: 'blank', q: 'My favorite a___r is in a new movie.', a: ['cto', 'actor'], show: 'actor', why: 'actor.' },
      { id: 'b2u4-e028', k: 'blank', q: 'The soccer p___s were tired after the game.', a: ['layer', 'players'], show: 'players', why: 'players = jugadores.' },
      { id: 'b2u4-e029', k: 'blank', q: 'We watched a b___t at the theater.', a: ['alle', 'ballet'], show: 'ballet', why: 'ballet.' },
      { id: 'b2u4-e030', k: 'blank', q: 'There are four m___s in the band.', a: ['usician', 'musicians'], show: 'musicians', why: 'musicians = músicos.' },
      { id: 'b2u4-e031', k: 'blank', q: 'We went to a basketball g___e last night.', a: ['am', 'game'], show: 'game', why: 'game = partido.' },
      { id: 'b2u4-e032', k: 'blank', q: 'The d___s wore beautiful costumes.', a: ['ancer', 'dancers'], show: 'dancers', why: 'dancers = bailarines.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4B ---------- */
U.pages.push({
  id: 'b2u4-ewb-4b', lesson: 'eWorkbook', skill: '4B · Skills', title: 'Como en tu eWorkbook: 4B',
  html: `<p class="lead">Kevin y Sofía hablan de su fin de semana. Los ejercicios 1, 2 y 3 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿qué adjetivo usan?', note: 'Como en la plataforma: escucha y elige el adjetivo que describe cada cosa.', audio: { label: 'Kevin y Sofía', say: ["Hi, Sofía! How was your weekend?", "Amazing! It was my cousin Ana's wedding. We went to Antigua by bus with twenty people from my family!", "Twenty people? That's a lot!", "Yes, and we stayed for three days. What about you?", "It was kind of strange. My girlfriend took me to see a horror movie. I've never seen a horror movie before!", "Did you like it?", "The ending was really scary. My girlfriend loved it, but I didn't sleep all night!", "Ha! By the way, it's my birthday on July 15th. I'm going to have a party.", "Why don't you have a karaoke party? Everyone can sing!", "That's a great idea! I've never had a karaoke party."] }, items: [
      { id: 'b2u4-e033', k: 'drop', q: "Sofía's weekend → ___", o: ['amazing', 'boring', 'terrible'], a: 'amazing', why: '"Amazing!"' },
      { id: 'b2u4-e034', k: 'drop', q: "Kevin's weekend → ___", o: ['strange', 'awesome', 'boring'], a: 'strange', why: '"It was kind of strange."' },
      { id: 'b2u4-e035', k: 'drop', q: 'the ending of the movie → ___', o: ['scary', 'sad', 'funny'], a: 'scary', why: '"The ending was really scary."' },
      { id: 'b2u4-e036', k: 'drop', q: "Kevin's idea for the party → ___", o: ['great', 'stupid', 'awful'], a: 'great', why: '"That\'s a great idea!"' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b2u4-e037', k: 'mc', q: 'Who got married?', o: ["Sofía's cousin", "Sofía's sister", "Sofía's friend"], a: "Sofía's cousin", why: '"my cousin Ana\'s wedding".' },
      { id: 'b2u4-e038', k: 'mc', q: 'How did they travel to Antigua?', o: ['by bus', 'by car', 'by train'], a: 'by bus', why: '"We went to Antigua by bus".' },
      { id: 'b2u4-e039', k: 'mc', q: 'Who took Kevin to the movies?', o: ['his girlfriend', 'Sofía', 'his brother'], a: 'his girlfriend', why: '"My girlfriend took me".' },
      { id: 'b2u4-e040', k: 'mc', q: "When is Sofía's birthday?", o: ['July 15th', 'July 5th', 'June 15th'], a: 'July 15th', why: '"on July 15th".' },
      { id: 'b2u4-e041', k: 'mc', q: 'What kind of party does Kevin suggest?', o: ['a karaoke party', 'a surprise party', 'a costume party'], a: 'a karaoke party', why: '"Why don\'t you have a karaoke party?"' }
    ]},
    { title: '3 · Listening: responde las preguntas', note: 'Como en la plataforma: escucha otra vez y responde con una oración corta.', items: [
      { id: 'b2u4-e042', k: 'write', q: "How many people from Sofía's family went to Antigua?", a: ['20', 'twenty', 'twenty people', '20 people', 'Twenty people went'], show: 'Twenty people.', why: '"with twenty people from my family".' },
      { id: 'b2u4-e043', k: 'write', q: 'How long did they stay?', a: ['three days', '3 days', 'for three days', 'for 3 days', 'They stayed for three days', 'They stayed three days'], show: 'They stayed for three days.', why: '"we stayed for three days".' },
      { id: 'b2u4-e044', k: 'write', q: 'Has Kevin seen a horror movie before?', a: ["No, he hasn't", 'No, he has not', 'No'], show: "No, he hasn't.", why: '"I\'ve never seen a horror movie before!"' },
      { id: 'b2u4-e045', k: 'write', q: 'Has Sofía had a karaoke party before?', a: ["No, she hasn't", 'No, she has not', 'No'], show: "No, she hasn't.", why: '"I\'ve never had a karaoke party."' }
    ]},
    { title: '4 · Listening: palabras que se unen', note: 'Como en la plataforma: marca dónde se unen las palabras (consonante + vocal). Escucha y repite.', items: [
      { id: 'b2u4-e046', k: 'check', keepOrder: true, say: 'It was an amazing weekend.', q: 'It was an amazing weekend.', o: ['It + was', 'was + an', 'an + amazing', 'amazing + weekend'], a: ['was + an', 'an + amazing'], why: 'was‿an‿amazing: la consonante se une con la vocal.' },
      { id: 'b2u4-e047', k: 'check', keepOrder: true, say: 'My cousin Ana got married.', q: 'My cousin Ana got married.', o: ['My + cousin', 'cousin + Ana', 'Ana + got', 'got + married'], a: ['cousin + Ana'], why: 'cousin‿Ana.' },
      { id: 'b2u4-e048', k: 'check', keepOrder: true, say: "I've never seen a horror movie.", q: "I've never seen a horror movie.", o: ['never + seen', 'seen + a', 'a + horror', 'horror + movie'], a: ['seen + a'], why: 'seen‿a.' },
      { id: 'b2u4-e049', k: 'check', keepOrder: true, say: 'She took us out.', q: 'She took us out.', o: ['She + took', 'took + us', 'us + out'], a: ['took + us', 'us + out'], why: 'took‿us‿out.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4C ---------- */
U.pages.push({
  id: 'b2u4-ewb-4c', lesson: 'eWorkbook', skill: '4C · Language', title: 'Como en tu eWorkbook: 4C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: presente perfecto o pasado', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b2u4-e050', k: 'mc', keepOrder: true, q: 'We ___ Diego at the market yesterday.', o: ['saw', 'have seen'], a: 'saw', why: 'yesterday → pasado simple.' },
      { id: 'b2u4-e051', k: 'mc', keepOrder: true, q: '___ a famous person?', o: ['Have you ever met', 'Did you ever meet'], a: 'Have you ever met', why: 'Experiencia en la vida → presente perfecto.' },
      { id: 'b2u4-e052', k: 'mc', keepOrder: true, q: 'Last Sunday, they ___ the new pupusa restaurant.', o: ['tried', 'have tried'], a: 'tried', why: 'Last Sunday → pasado simple.' },
      { id: 'b2u4-e053', k: 'mc', keepOrder: true, q: "I ___ a horror movie. I'm scared of them!", o: ['have never seen', 'never saw'], a: 'have never seen', why: 'Nunca en la vida → presente perfecto.' },
      { id: 'b2u4-e054', k: 'mc', keepOrder: true, q: 'When ___ to the bank this morning?', o: ['did you go', 'have you been'], a: 'did you go', why: 'When…? → pasado simple.' },
      { id: 'b2u4-e055', k: 'mc', keepOrder: true, q: 'My parents ___ in high school.', o: ['met', 'have met'], a: 'met', why: 'Momento terminado → pasado simple.' },
      { id: 'b2u4-e056', k: 'mc', keepOrder: true, q: "Where ___ those shoes? They're great!", o: ['did you buy', 'have you bought'], a: 'did you buy', why: 'Where…? sobre algo terminado → pasado.' },
      { id: 'b2u4-e057', k: 'mc', keepOrder: true, q: '"Has he ever been to Mexico?" "No, he ___."', o: ["hasn't", "didn't"], a: "hasn't", why: 'Has…? → No, he hasn\'t.' },
      { id: 'b2u4-e058', k: 'mc', keepOrder: true, q: 'How ___ on the exam last week?', o: ['did you do', 'have you done'], a: 'did you do', why: 'last week → pasado simple.' },
      { id: 'b2u4-e059', k: 'mc', keepOrder: true, q: '"Have your grandparents ever used WhatsApp?" "Yes, they ___."', o: ['have', 'did'], a: 'have', why: 'Have…? → Yes, they have.' }
    ]},
    { title: '2 · Grammar: completa', note: 'Como en la plataforma: usa el pasado simple o el presente perfecto del verbo.', items: [
      { id: 'b2u4-e060', k: 'blank', q: 'Have you ever ___ in a plane? (fly)', a: ['flown'], why: 'fly → flown.' },
      { id: 'b2u4-e061', k: 'blank', q: 'I ___ you at the party yesterday. (not see)', a: ["didn't see", 'did not see'], why: 'yesterday → pasado: didn\'t see.' },
      { id: 'b2u4-e062', k: 'blank', q: 'I ___ that book. Is it good? (not read)', a: ["haven't read", 'have not read'], why: 'Experiencia → haven\'t read.' },
      { id: 'b2u4-e063', k: 'blank', q: 'Matt has never ___ tamales. (eat)', a: ['eaten'], why: 'eat → eaten.' },
      { id: 'b2u4-e064', k: 'blank', q: 'Has she ever ___ a cat? (have)', a: ['had'], why: 'have → had.' },
      { id: 'b2u4-e065', k: 'blank', q: 'They ___ shopping last weekend. (go)', a: ['went'], why: 'last weekend → went.' },
      { id: 'b2u4-e066', k: 'blank', q: '___ you drive to work yesterday, or did you take the bus?', a: ['Did'], why: 'yesterday → Did…?' },
      { id: 'b2u4-e067', k: 'blank', q: "I've never ___ to your sister. What's she like? (speak)", a: ['spoken'], why: 'speak → spoken.' }
    ]},
    { title: '3 · Grammar: completa la conversación', note: 'Como en la plataforma: presente perfecto o pasado simple con las palabras entre paréntesis.', items: [
      { id: 'b2u4-e068', k: 'blank', q: 'Carla: ___ a volcano, Beto? (you / ever / climb)', a: ['Have you ever climbed'], why: 'Experiencia → Have you ever…?' },
      { id: 'b2u4-e069', k: 'blank', q: 'Beto: Yes, I ___ Pacaya last year. (climb)', a: ['climbed'], why: 'last year → climbed.' },
      { id: 'b2u4-e070', k: 'blank', q: 'Carla: ___ you like it?', a: ['Did'], why: 'Pregunta sobre el pasado: Did…?' },
      { id: 'b2u4-e071', k: 'blank', q: 'Beto: It was amazing! ___ a great time. (we / have)', a: ['We had'], why: 'Pasado: We had.' },
      { id: 'b2u4-e072', k: 'blank', q: 'Carla: Who ___ with? (you / go)', a: ['did you go'], why: 'Pasado: did you go.' },
      { id: 'b2u4-e073', k: 'blank', q: 'Beto: With my cousins. ___ my cousin Raúl? (you / meet)', a: ['Have you met'], why: 'Experiencia → Have you met…?' },
      { id: 'b2u4-e074', k: 'blank', q: 'Carla: No, I ___.', a: ["haven't", 'have not'], why: "No, I haven't." },
      { id: 'b2u4-e075', k: 'blank', q: 'Beto: What ___ last weekend? (you / do)', a: ['did you do'], why: 'last weekend → did you do.' },
      { id: 'b2u4-e076', k: 'blank', q: 'Carla: I ___ my grandparents in Cobán. (visit)', a: ['visited'], why: 'visit → visited.' }
    ]},
    { title: '4 · Pronunciation: participios con la misma vocal', note: 'Como en la plataforma: une los participios que tienen el mismo sonido de vocal. Escucha y repite.', items: [
      { id: 'b2u4-e077', k: 'match', say: 'sung, done. taught, bought. given, hidden.', pairs: [['sung', 'done'], ['taught', 'bought'], ['given', 'hidden']], why: 'Escucha cada pareja: tienen la misma vocal.' },
      { id: 'b2u4-e077b', k: 'match', say: 'slept, met. known, grown. made, paid.', pairs: [['slept', 'met'], ['known', 'grown'], ['made', 'paid']], why: 'Escucha cada pareja: tienen la misma vocal.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 4D ---------- */
U.pages.push({
  id: 'b2u4-ewb-4d', lesson: 'eWorkbook', skill: '4D · Skills', title: 'Como en tu eWorkbook: 4D',
  html: `<p class="lead">Una invitación y dos respuestas. Las actividades 3 y 4 de la plataforma son escribir tu respuesta y tu propia invitación: hazlas en tu cuaderno.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: invitación y respuestas', note: 'Como en la plataforma: completa con las palabras del cuadro.', bank: ['having', 'can', 'RSVP', 'come', 'sorry', 'make'], items: [
      { id: 'b2u4-e078', k: 'drop', keepOrder: true, q: 'Invitation: Carmen is ___ a birthday party! Saturday, June 3rd, at 7 p.m.', o: ['having', 'can', 'RSVP', 'come', 'sorry', 'make'], a: 'having', why: 'is having a party.' },
      { id: 'b2u4-e079', k: 'drop', keepOrder: true, q: 'Invitation: Hope you ___ make it!', o: ['having', 'can', 'RSVP', 'come', 'sorry', 'make'], a: 'can', why: 'Hope you can make it!' },
      { id: 'b2u4-e080', k: 'drop', keepOrder: true, q: 'Invitation: ___: carmen@mail.com', o: ['having', 'can', 'RSVP', 'come', 'sorry', 'make'], a: 'RSVP', why: 'RSVP = favor de confirmar.' },
      { id: 'b2u4-e081', k: 'drop', keepOrder: true, q: "Reply 1: Thanks for the invitation. We'd love to ___!", o: ['having', 'can', 'RSVP', 'come', 'sorry', 'make'], a: 'come', why: "We'd love to come!" },
      { id: 'b2u4-e082', k: 'drop', keepOrder: true, q: "Reply 2: I'm really ___, but I'm visiting my aunt that weekend.", o: ['having', 'can', 'RSVP', 'come', 'sorry', 'make'], a: 'sorry', why: "I'm really sorry, but…" },
      { id: 'b2u4-e083', k: 'drop', keepOrder: true, q: "Reply 2: I can't ___ it. Have a great time!", o: ['having', 'can', 'RSVP', 'come', 'sorry', 'make'], a: 'make', why: "I can't make it." }
    ]},
    { title: '2 · Writing: a, an, the o nada', note: 'Como en la plataforma: Carmen y Toni hablan por teléfono. Elige a, an, the o – (nada).', items: [
      { id: 'b2u4-e084', k: 'drop', keepOrder: true, q: 'Carmen: Do you have ___ recipe for tamales?', o: ['a', 'an', 'the', '–'], a: 'a', why: 'Uno, cualquiera: a recipe.' },
      { id: 'b2u4-e085', k: 'drop', keepOrder: true, q: 'Toni: Sure! Is it for ___ party on Saturday?', o: ['a', 'an', 'the', '–'], a: 'the', why: 'Ya saben cuál fiesta: the party.' },
      { id: 'b2u4-e086', k: 'drop', keepOrder: true, q: "Carmen: Yes! I love ___ tamales, but I can't make them.", o: ['a', 'an', 'the', '–'], a: '–', why: 'En general: sin artículo.' },
      { id: 'b2u4-e087', k: 'drop', keepOrder: true, q: 'Toni: I can make some and bring them before ___ party.', o: ['a', 'an', 'the', '–'], a: 'the', why: 'La fiesta de la que hablan: the.' },
      { id: 'b2u4-e088', k: 'drop', keepOrder: true, q: "Carmen: Really? You're ___ angel!", o: ['a', 'an', 'the', '–'], a: 'an', why: 'angel empieza con vocal: an.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 4 ---------- */
U.pages.push({
  id: 'b2u4-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 4', title: 'Como en tu eWorkbook: Review 4',
  html: `<p class="lead">Un podcast sobre un trabajo poco común. Las tres actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: marca los adjetivos', note: 'Como en la plataforma: escucha el podcast y marca los adjetivos que oyes.', audio: { label: 'Podcast: Dream Jobs', say: ["Welcome to Dream Jobs. Today, Rosa tells us about her job at music festivals.", "I'm part of the stage team. We build the stage before the concerts. It's hard work, but it's really exciting!", "We usually start very early, at five in the morning, and sometimes we finish after midnight.", "Do you have to wait a lot?", "Yes, there's a lot of waiting, but I don't mind. I've met some famous singers, too. They're usually nice!", "Have you ever worked at a festival in another country?", "Yes, I've worked in Mexico and Costa Rica. It was fun.", "Would you like an office job?", "No way! That would be boring. I love my job."] }, items: [
      { id: 'b2u4-e089', k: 'check', q: 'Which adjectives do you hear?', o: ['fantastic', 'exciting', 'nice', 'awful', 'fun', 'boring', 'interesting', 'great'], a: ['exciting', 'nice', 'fun', 'boring'], why: 'exciting, nice, fun y boring.' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b2u4-e090', k: 'mc', keepOrder: true, q: 'What does Rosa do?', o: ['She builds stages for concerts.', 'She sings in a band.'], a: 'She builds stages for concerts.', why: '"We build the stage before the concerts".' },
      { id: 'b2u4-e091', k: 'mc', keepOrder: true, q: 'Does Rosa like her job?', o: ['Yes, she loves it.', "No, she thinks it's boring."], a: 'Yes, she loves it.', why: '"I love my job".' }
    ]},
    { title: '3 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b2u4-e092', k: 'mc', keepOrder: true, q: 'Rosa usually starts work late in the morning.', o: ['True', 'False'], a: 'False', why: 'Empieza a las cinco de la mañana.' },
      { id: 'b2u4-e093', k: 'mc', keepOrder: true, q: 'Sometimes she finishes after midnight.', o: ['True', 'False'], a: 'True', why: '"sometimes we finish after midnight".' },
      { id: 'b2u4-e094', k: 'mc', keepOrder: true, q: 'She has to wait a lot.', o: ['True', 'False'], a: 'True', why: '"there\'s a lot of waiting".' },
      { id: 'b2u4-e095', k: 'mc', keepOrder: true, q: 'She hates waiting.', o: ['True', 'False'], a: 'False', why: '"but I don\'t mind".' },
      { id: 'b2u4-e096', k: 'mc', keepOrder: true, q: "She's met some famous singers.", o: ['True', 'False'], a: 'True', why: '"I\'ve met some famous singers".' },
      { id: 'b2u4-e097', k: 'mc', keepOrder: true, q: "She's worked in Costa Rica.", o: ['True', 'False'], a: 'True', why: '"I\'ve worked in Mexico and Costa Rica".' },
      { id: 'b2u4-e098', k: 'mc', keepOrder: true, q: "She'd like to work in an office.", o: ['True', 'False'], a: 'False', why: '"No way! That would be boring."' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 4 (lectura) ---------- */
U.pages.push({
  id: 'b2u4-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 4', title: 'Como en tu eWorkbook: Review 4 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Dancing for fun</div>
  <p><span class="en" data-n="1">What do you think when you hear "traditional dance"? Maybe "boring"! It's true that traditional dances aren't always popular with young people. Nineteen-year-old Diego wants to change that.</span><span class="en" data-n="2">"Many people my age have never seen a traditional dance. I think that's sad. I've danced since I was six, and it's always been a fantastic experience. So I started my own group for young people."</span><span class="en" data-n="3">"Dancing is great exercise, and it makes you feel happy. You don't have to be a perfect dancer to join, but you have to come to every practice! There are fifteen members now, and more people want to join every week."</span><span class="en" data-n="4">"We've already danced at two schools and at the town festival. One member told me, 'Before I joined, I was really shy. Now I feel more confident!'"</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: elige la respuesta', note: 'Como en la plataforma: lee el blog y elige.', items: [
      { id: 'b2u4-e099', k: 'mc', q: "What kind of dance does Diego's group do?", o: ['traditional dance', 'modern dance', 'salsa'], a: 'traditional dance', why: 'Párrafo 1.' },
      { id: 'b2u4-e100', k: 'mc', q: 'Who is the group for?', o: ['young people', 'children', 'older people'], a: 'young people', why: 'Párrafo 2: "a group for young people".' }
    ]},
    { title: "2 · Reading: True, False o Doesn't say", note: 'Como en la plataforma: si el texto no lo dice, elige Doesn\'t say.', items: [
      { id: 'b2u4-e101', k: 'mc', keepOrder: true, q: 'Most young people love traditional dance.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"aren\'t always popular with young people".' },
      { id: 'b2u4-e102', k: 'mc', keepOrder: true, q: 'Diego started dancing when he was six.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"I\'ve danced since I was six".' },
      { id: 'b2u4-e103', k: 'mc', keepOrder: true, q: 'You have to be a perfect dancer to join.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"You don\'t have to be a perfect dancer".' },
      { id: 'b2u4-e104', k: 'mc', keepOrder: true, q: 'More people want to join the group.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"more people want to join every week".' },
      { id: 'b2u4-e105', k: 'mc', keepOrder: true, q: 'The group has danced in other countries.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'Solo habla de dos escuelas y el festival.' },
      { id: 'b2u4-e106', k: 'mc', keepOrder: true, q: 'The members pay to join the group.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'El texto no habla de dinero.' }
    ]},
    { title: '3 · Reading: marca los adjetivos de opinión', note: 'Como en la plataforma: marca solo los adjetivos de opinión que están en el blog.', items: [
      { id: 'b2u4-e107', k: 'check', q: 'Which are opinion adjectives?', o: ['boring', 'traditional', 'fantastic', 'young', 'great', 'fifteen'], a: ['boring', 'fantastic', 'great'], why: 'boring, fantastic y great dan una opinión.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u4-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.30 · 4A</td><td>1A, 2A, 2B, 3A, 3B</td><td>entretenimiento; presente perfecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.98 · Vocabulary practice 4A</td><td>1, 2, 3</td><td>entretenimiento</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.82 · Grammar practice</td><td>1, 2, 3</td><td>presente perfecto con ever y never</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.31 · 4A</td><td>6A</td><td>participios</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.32 · 4B</td><td>1</td><td>adjetivos de opinión</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.98 · Vocabulary practice 4B</td><td>1, 2</td><td>adjetivos de opinión</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.33 · 4B</td><td>8</td><td>marcar dónde se unen las palabras</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.34 · 4C</td><td>1A, 1B, 3A, 3B</td><td>presente perfecto y pasado simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.83 · Grammar practice</td><td>1, 2, 3</td><td>presente perfecto y pasado simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.35 · 4C</td><td>4, 6A</td><td>participios; conversaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.36–37 · 4D</td><td>1, 2, 3, 4A, 4B, 5</td><td>invitaciones; artículos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.37 · 4D</td><td>6B</td><td>escribir tu invitación y dos respuestas</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.140 · 4A</td><td>todos</td><td>entretenimiento; presente perfecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.141 · 4B</td><td>4 (marcar las uniones)</td><td>unir palabras</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.142 · 4C</td><td>todos</td><td>presente perfecto y pasado simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.143 · 4D</td><td>todos</td><td>invitaciones; artículos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.171 · Writing practice</td><td>todos</td><td>escribir y responder una invitación</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.38–39</td><td>Review and Practice 3–4</td><td>repaso de las unidades 3 y 4</td><td><span class="prio p2">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.144–145</td><td>Review and Practice 4</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al terminar</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: pistas 4.5 (la entrevista de Steve), 4.7 y 4.8 (Learning Curve), 4.10 (el programa de radio) y WB p.141, ejercicios 1–3.</li>
  <li><b>Communication practice</b> (SB p.109 y p.115: 4A y 4C) y las actividades en pareja: necesitan compañero.</li>
</ul>`
});

/* ---------- Repaso unidades 3 y 4 ---------- */
U.pages.push({
  id: 'b2u4-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 3 y 4',
  html: `
<p class="lead">El repaso del libro está en SB p.38–39. Aquí tienes ejercicios propios que mezclan las unidades 3 y 4, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.39)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. ¿Cuál NO es correcta?', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b2u4-rp01', k: 'mc', instr: '¿Cuál NO es correcta?', o: ["He doesn't has to work today.", "He doesn't have to work today.", 'He has to work today.'], a: "He doesn't has to work today.", why: 'Después de doesn\'t: have.' },
      { id: 'b2u4-rp02', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['Where you are going to stay?', 'Where are you going to stay?', 'Are you going to stay at a hotel?'], a: 'Where you are going to stay?', why: 'En la pregunta, are va antes de you.' },
      { id: 'b2u4-rp03', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['Have you ever went to Cobán?', 'Have you ever been to Cobán?', 'Did you go to Cobán last year?'], a: 'Have you ever went to Cobán?', why: 'Participio: been (o gone), no went.' },
      { id: 'b2u4-rp04', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['When have you visited Xela?', 'When did you visit Xela?', 'Have you visited Xela?'], a: 'When have you visited Xela?', why: 'Para preguntar cuándo: pasado simple.' }
    ]},
    { title: 'B. Completa', items: [
      { id: 'b2u4-rp05', k: 'blank', q: "It's free. You ___ (not / have to) pay.", a: ["don't have to", 'do not have to'], why: 'No es necesario: don\'t have to.' },
      { id: 'b2u4-rp06', k: 'blank', q: 'We ___ (go) to the mountains next weekend.', a: ["'re going to go", 'are going to go', "'re going", 'are going'], why: 'Plan: be going to (go).' },
      { id: 'b2u4-rp07', k: 'blank', q: 'My grandmother ___ (never / see) a ballet.', a: ["'s never seen", 'has never seen'], why: 'see – saw – seen.' },
      { id: 'b2u4-rp08', k: 'blank', q: "They're ___ late. The traffic is terrible today.", a: ['probably'], why: 'Casi seguro: probably, después de be.' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b2u4-rp09', k: 'mc', q: 'plane · truck · scooter · exhibit', o: ['exhibit', 'plane', 'truck', 'scooter'], a: 'exhibit', why: 'exhibit es un evento; los otros son transporte.' },
      { id: 'b2u4-rp10', k: 'mc', q: 'scary · horrible · awesome · strange', o: ['awesome', 'scary', 'horrible', 'strange'], a: 'awesome', why: 'awesome es positivo; los otros, negativos.' },
      { id: 'b2u4-rp11', k: 'mc', q: 'relax by the pool · go to the beach · visit a castle · check in', o: ['check in', 'relax by the pool', 'go to the beach', 'visit a castle'], a: 'check in', why: 'check in es un trámite del hotel; los otros, actividades de vacaciones.' },
      { id: 'b2u4-rp12', k: 'mc', q: 'dancer · musician · opera singer · ballet', o: ['ballet', 'dancer', 'musician', 'opera singer'], a: 'ballet', why: 'ballet es un evento; los otros son personas.' }
    ]}
  ],
  checklist: [
    '3A · Nombro cinco medios de transporte.',
    '3A · Escribo una oración con I don\'t have to.',
    '3B · Escribo dos oraciones: una con definitely y otra con possibly.',
    '3C · Nombro seis actividades de vacaciones.',
    '3C · Escribo una oración sobre un lugar al que pienso ir este año.',
    '3D · Digo tres frases para confirmar información.',
    '4A · Nombro cuatro lugares para divertirse.',
    '4A · Escribo una pregunta con ever.',
    '4B · Describo algo que me encanta con un adjetivo de opinión.',
    '4C · Escribo una pregunta de sí o no con el presente perfecto.',
    '4C · Digo tres participios irregulares y su pasado.',
    '4D · Digo dos frases para invitar y dos para aceptar una invitación.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u4-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Entretenimiento</b></td><td>actor–play · artist–exhibit · dancer–ballet · player–game · band–concert</td></tr>
    <tr><td><b>Presente perfecto</b></td><td>I've visited… · She's never seen… · Have you ever…? Yes, I have.</td></tr>
    <tr><td><b>been</b></td><td>I've been to Xela. (experiencia: fui y regresé)</td></tr>
    <tr><td><b>Opinión</b></td><td>amazing · awesome · fun · all right · boring · scary · awful</td></tr>
    <tr><td><b>Escuchar detalles</b></td><td>correcciones · nombres · sustantivos y adjetivos clave</td></tr>
    <tr><td><b>Perfecto + pasado</b></td><td>Have you ever…? → When / Where did you…?</td></tr>
    <tr><td><b>Participios</b></td><td>seen · eaten · been · done · flown · written · driven · met · bought</td></tr>
    <tr><td><b>Invitaciones</b></td><td>We're having a party. Hope you can make it. RSVP · I'd love to come. · I'm sorry, but I can't.</td></tr>
    <tr><td><b>Artículos</b></td><td>a/an (primera vez) · the (ya mencionado) · nada (en general)</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Antes de seguir, haz el repaso de las unidades 3 y 4 (la sección anterior y SB p.38–39). Según el libro, la Unidad 5, <i>All about me</i>, trae el presente simple con la frecuencia, adjetivos de personalidad, pasatiempos, el presente continuo comparado con el presente simple, y cómo tomar notas y expresar razones y resultados.</p>
<button class="cta next-unit" type="button" data-goto="b2u5-inicio">Ir a la Unidad 5</button>`,
  checklist: [
    'Nombro personas, eventos y lugares del entretenimiento.',
    'Formo el presente perfecto con have / has + participio.',
    'Pregunto con Have you ever…? y respondo Yes, I have / No, I haven\'t.',
    'Uso never sin not: I\'ve never…',
    'Uso been para hablar de lugares donde he estado.',
    'Opino con adjetivos positivos, regulares y negativos.',
    'Al escuchar, pongo atención a correcciones, nombres y palabras clave.',
    'Paso del presente perfecto al pasado simple para dar detalles.',
    'Conozco los participios irregulares de la unidad y sus vocales.',
    'Escribo una invitación y la acepto o rechazo por escrito.',
    'Uso a/an, the o nada según el caso.'
  ]
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
