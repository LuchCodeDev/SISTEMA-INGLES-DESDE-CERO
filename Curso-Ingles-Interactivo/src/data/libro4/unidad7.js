/* =========================================================
   Libro 4 · Unidad 7 · Entertainment
   Student's Book p.58–65 · Workbook p.158–163
   ========================================================= */
(function(){
var U = { n: 7, title: 'Entertainment', es: 'Entretenimiento', color: '#8B5CF6', sb: 'p.58–65', wb: 'p.158–163', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u7-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de películas, programas de TV y música, usar la voz pasiva en todos los tiempos, decir lo que puedes y podrás hacer, adivinar palabras nuevas en un texto, dar direcciones y pedir información con cortesía.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>La voz pasiva</li><li><i>can, could, be able to</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>El cine</li><li>La TV y la música</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Los participios</li><li>Los sonidos de <i>able</i> y <i>could</i></li></ul></div>
    <div class="skill"><b>Lectura y conversación</b><ul><li>Adivinar el significado por el contexto</li><li><i>this</i> y <i>that</i></li><li>Dar direcciones</li><li>Pedir información con cortesía</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">7A</span><span class="lt"><b>Lights, camera, action!</b><span>¡Luces, cámara, acción!</span></span><span class="lp">SB p.58</span></div>
    <div class="lesson"><span class="lc">7B</span><span class="lt"><b>Action man</b><span>El hombre de acción</span></span><span class="lp">SB p.60</span></div>
    <div class="lesson"><span class="lc">7C</span><span class="lt"><b>Got talent</b><span>Tienes talento</span></span><span class="lp">SB p.62</span></div>
    <div class="lesson"><span class="lc">7D</span><span class="lt"><b>Could you tell me where it is?</b><span>¿Me podría decir dónde está?</span></span><span class="lp">SB p.64</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li>La <b>voz pasiva</b> en presente y pasado (Libro 3, 5C).</li>
      <li><b>can / can't</b> (Libro 1, 5C) y <b>could / couldn't</b> en pasado (Libro 2, 6A).</li>
      <li>Adivinar palabras nuevas (Libro 3, 2B).</li>
      <li>Las <b>preposiciones de lugar</b> (Libro 1, 6A) y pedir información con cortesía (Libro 3, 6D).</li>
    </ul>
  </div>`
});

/* ---------- 7A El cine ---------- */
U.pages.push({
  id: 'b4u7-cine', lesson: '7A', skill: 'Vocabulario', title: 'El cine',
  html: `
<p class="lead">En 7A lees sobre una película de ciencia ficción y cómo se hizo (SB p.58). Vocabulary practice (SB p.102):</p>
<div class="vgrid">
  <div class="vcard"><span class="en">director</span><span class="es">director</span></div>
  <div class="vcard"><span class="en">cast</span><span class="es">el reparto, los actores</span></div>
  <div class="vcard"><span class="en">main character</span><span class="es">personaje principal</span></div>
  <div class="vcard"><span class="en">plot</span><span class="es">la trama</span></div>
  <div class="vcard"><span class="en">script</span><span class="es">el guion</span></div>
  <div class="vcard"><span class="en">scene</span><span class="es">escena</span></div>
  <div class="vcard"><span class="en">sequel</span><span class="es">segunda parte, secuela</span></div>
  <div class="vcard"><span class="en">subtitles</span><span class="es">subtítulos</span></div>
  <div class="vcard"><span class="en">soundtrack</span><span class="es">banda sonora</span></div>
  <div class="vcard"><span class="en">special effects</span><span class="es">efectos especiales</span></div>
</div>
<h3>Frases para hablar de una película (SB p.102, ejercicio 2)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>be directed by</b> · <b>be played by</b></td><td><span class="en">It was directed by a young woman.</span> · <span class="en">The hero is played by a famous actor.</span></td></tr>
    <tr><td><b>be set in</b> (dónde y cuándo pasa la historia)</td><td><span class="en">The movie is set in Antigua in 1773.</span></td></tr>
    <tr><td><b>be shot in / on location</b> (dónde se filmó)</td><td><span class="en">It was shot on location in Petén.</span></td></tr>
    <tr><td><b>be based on</b></td><td><span class="en">It's based on a true story.</span></td></tr>
    <tr><td><b>be released</b> (se estrenó)</td><td><span class="en">It was released in 2024.</span></td></tr>
    <tr><td><b>be dubbed into</b> (doblada)</td><td><span class="en">It has been dubbed into Spanish.</span></td></tr>
    <tr><td><b>star</b> (actuar como protagonista)</td><td><span class="en">It stars two actors from Mexico.</span></td></tr>
  </tbody>
</table></div>
<h3>Tipos de película (SB p.102, ejercicio 3)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tipo</th><th>Qué es</th></tr></thead>
  <tbody>
    <tr><td><span class="en">action movie</span></td><td>un héroe pelea o persigue a los malos</td></tr>
    <tr><td><span class="en">animation</span></td><td>dibujos o modelos en movimiento</td></tr>
    <tr><td><span class="en">horror movie</span></td><td>de miedo: monstruos, fantasmas</td></tr>
    <tr><td><span class="en">romantic comedy</span></td><td>una historia de amor divertida</td></tr>
    <tr><td><span class="en">science-fiction movie</span></td><td>en el futuro, viajes al espacio</td></tr>
    <tr><td><span class="en">thriller</span></td><td>de suspenso, muchas veces sobre un crimen</td></tr>
    <tr><td><span class="en">musical</span></td><td>la historia se cuenta con canciones</td></tr>
    <tr><td><span class="en">documentary</span></td><td>da hechos e información reales</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Look!: formas cortas</div><p><span class="en">I love sci-fi movies.</span> (<i>sci-fi</i> = science fiction)</p></div>`
});

/* ---------- 7A La voz pasiva ---------- */
U.pages.push({
  id: 'b4u7-pasiva', lesson: '7A', skill: 'Gramática', title: 'La voz pasiva',
  html: `
<p class="lead">La pasiva en presente y pasado es <b>repaso</b> (Libro 3, 5C). El cuadro Grammar de SB p.59 y Grammar practice p.88 la usan en todos los tiempos. Forma: <b>be</b> (en el tiempo que necesitas) + <b>participio</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tiempo</th><th>Activa</th><th>Pasiva</th></tr></thead>
  <tbody>
    <tr><td>presente simple</td><td><span class="en">They make coffee here.</span></td><td><span class="en">Coffee is made here.</span></td></tr>
    <tr><td>pasado simple</td><td><span class="en">They built the bridge in 2010.</span></td><td><span class="en">The bridge was built in 2010.</span></td></tr>
    <tr><td>presente perfecto</td><td><span class="en">Someone has stolen my bag!</span></td><td><span class="en">My bag has been stolen!</span></td></tr>
    <tr><td>presente continuo</td><td><span class="en">They're showing the movie now.</span></td><td><span class="en">The movie is being shown now.</span></td></tr>
    <tr><td>pasado continuo</td><td><span class="en">They were repairing the road.</span></td><td><span class="en">The road was being repaired.</span></td></tr>
    <tr><td>will</td><td><span class="en">They'll fix my laptop next week.</span></td><td><span class="en">My laptop will be fixed next week.</span></td></tr>
    <tr><td>verbo modal</td><td><span class="en">You can buy tickets online.</span></td><td><span class="en">Tickets can be bought online.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">¿Cuándo se usa?</div><p>Cuando importa más <b>la acción</b> (o la cosa afectada) que quién la hizo, o cuando no sabemos quién fue: <span class="en">The window was broken last night.</span><br>Para decir quién lo hizo, usa <b>by</b>, sobre todo si es información nueva: <span class="en">The movie was directed by a Guatemalan woman.</span></p></div>
<div class="note tip"><div class="nt">Negativo y pregunta: con be</div><p><span class="en">It wasn't finished.</span> · <span class="en">Has it been sold?</span> · <span class="en">Is it being repaired?</span></p></div>
<div class="note err"><div class="nt">No olvides be</div>
  <div class="pair"><span class="wrong"><span>The movie directed by Ana Rosales.</span></span><span class="right">The movie was directed by Ana Rosales.</span></div>
</div>`
});

/* ---------- 7A Participios ---------- */
U.pages.push({
  id: 'b4u7-pron-participios', lesson: '7A', skill: 'Pronunciación', title: 'Los sonidos de los participios',
  html: `
<p class="lead">En SB p.59 (ejercicio 6): muchos participios de la pasiva tienen estos sonidos de vocal. Fíjate: la letra <i>o</i> no siempre suena igual.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sonido</th><th>Participios</th></tr></thead>
  <tbody>
    <tr><td><b>/ow/</b> como "ou"</td><td><span class="en">shown</span> · <span class="en">chosen</span> · <span class="en">spoken</span> · <span class="en">known</span></td></tr>
    <tr><td><b>/ʌ/</b> una "a" corta</td><td><span class="en">won</span> · <span class="en">done</span> · <span class="en">dubbed</span></td></tr>
    <tr><td><b>/ɔ/</b> una "o" abierta</td><td><span class="en">lost</span></td></tr>
  </tbody>
</table></div>
<div data-sets></div>`,
  sets: [
    { title: '¿Qué sonido tiene el participio?', note: 'Escucha la oración, elige el sonido y repítela.', items: [
      { id: 'b4u7-p1', k: 'mc', keepOrder: true, say: 'The game was shown on TV.', q: 'shown', o: ['/ow/', '/ʌ/', '/ɔ/'], a: '/ow/', why: '"shown" rima con "known".' },
      { id: 'b4u7-p2', k: 'mc', keepOrder: true, say: 'The prize was won by a young singer.', q: 'won', o: ['/ow/', '/ʌ/', '/ɔ/'], a: '/ʌ/', why: '"won" suena igual que "one".' },
      { id: 'b4u7-p3', k: 'mc', keepOrder: true, say: 'My ticket was lost.', q: 'lost', o: ['/ow/', '/ʌ/', '/ɔ/'], a: '/ɔ/', why: 'o abierta.' }
    ]}
  ]
});

/* ---------- 7B Adivinar por el contexto ---------- */
U.pages.push({
  id: 'b4u7-adivinar', lesson: '7B', skill: 'Lectura', title: 'Adivinar el significado por el contexto',
  html: `
<p class="lead">En 7B lees sobre un doble de acción famoso (SB p.60–61). Adivinar palabras nuevas es <b>repaso</b> (Libro 3, 2B). El cuadro Skill de SB p.60 da los pasos:</p>
<ul>
  <li><b>1.</b> Mira qué <b>tipo de palabra</b> es: verbo, sustantivo, adjetivo…</li>
  <li><b>2.</b> Busca <b>partes</b> de la palabra que ya conoces.</li>
  <li><b>3.</b> Lee la oración y las oraciones de <b>alrededor</b>.</li>
  <li><b>4.</b> Después de adivinar, vuelve a leer y revisa si <b>tiene sentido</b>.</li>
</ul>
<div class="reading paras">
  <div class="rtitle">The man who makes the sounds</div>
  <p><span class="en" data-n="1">When you watch a movie, you probably think the sounds come from the scene itself. In fact, many of them are added later by sound artists like Óscar, who works in a small studio in Guatemala City.</span><span class="en" data-n="2">Óscar's job is to <b>recreate</b> everyday sounds. For footsteps in the snow, he squeezes a bag of cornstarch. For a horse, he hits two coconut shells together. This sounds easy, but it takes years of practice.</span><span class="en" data-n="3">His studio is full of <b>junk</b>: old shoes, broken umbrellas, empty bottles, and car doors. Most people would throw these things away, but for Óscar they are <b>priceless</b>. "Every object has a voice," he says.</span><span class="en" data-n="4">The work can be <b>exhausting</b>. Óscar sometimes spends ten hours a day walking on the spot in different shoes. That is why he always keeps a chair next to his microphone!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '¿Qué significa la palabra en negritas?', note: 'Sigue los pasos del cuadro Skill.', items: [
      { id: 'b4u7-r1', k: 'mc', q: 'recreate (párrafo 2)', o: ['make again', 'relax', 'record'], a: 'make again', why: 're- = otra vez; create = hacer.' },
      { id: 'b4u7-r2', k: 'mc', q: 'junk (párrafo 3)', o: ['old things that nobody wants', 'expensive tools', 'musical instruments'], a: 'old things that nobody wants', why: 'Los ejemplos: zapatos viejos, sombrillas rotas…' },
      { id: 'b4u7-r3', k: 'mc', q: 'priceless (párrafo 3)', o: ['extremely valuable', 'free', 'cheap'], a: 'extremely valuable', why: '"but for Óscar…": contrasta con tirarlas. ¡No significa "sin precio"!' },
      { id: 'b4u7-r4', k: 'mc', q: 'exhausting (párrafo 4)', o: ['very tiring', 'very boring', 'very exciting'], a: 'very tiring', why: 'Por eso tiene una silla.' }
    ]}
  ]
});

/* ---------- 7B this y that ---------- */
U.pages.push({
  id: 'b4u7-this-that', lesson: '7B', skill: 'Lectura', title: '<i>this</i> y <i>that</i> para referirse a ideas',
  html: `
<p class="lead">El Text builder de SB p.60: usamos <b>this</b> y <b>that</b> para referirnos a una idea que ya apareció en el texto. Puede ser un sustantivo o una frase entera.</p>
<ul class="ex-list">
  <li><span class="en">He has broken both arms and his nose. This is only part of the list.</span><span class="es">This = todos esos huesos rotos</span></li>
  <li><span class="en">She jumped from a moving train. That surprised everyone.</span><span class="es">That = saltar del tren</span></li>
</ul>
<div data-sets></div>`,
  sets: [
    { title: '¿A qué se refiere?', note: 'Busca la palabra en el texto de Óscar.', items: [
      { id: 'b4u7-r5', k: 'mc', q: '"This sounds easy" (párrafo 2). This =', o: ['using objects to make sounds', 'the snow', 'a horse'], a: 'using objects to make sounds', why: 'Se refiere a toda la idea anterior.' },
      { id: 'b4u7-r6', k: 'mc', q: '"That is why he keeps a chair" (párrafo 4). That =', o: ['walking for ten hours a day', 'the microphone', 'his shoes'], a: 'walking for ten hours a day', why: 'Por caminar tanto necesita la silla.' }
    ]}
  ]
});

/* ---------- 7C TV y música ---------- */
U.pages.push({
  id: 'b4u7-tv-musica', lesson: '7C', skill: 'Vocabulario', title: 'La TV y la música',
  html: `
<p class="lead">En 7C lees sobre dos concursantes de un programa de talentos (SB p.62). Vocabulary practice (SB p.103):</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Palabras</th></tr></thead>
  <tbody>
    <tr><td><b>tipos de programa</b></td><td><span class="en">game show</span> (concurso de preguntas) · <span class="en">talk show</span> (programa de entrevistas) · <span class="en">drama</span> · <span class="en">reality show</span> · <span class="en">cartoon</span> (caricatura) · <span class="en">sitcom</span> (comedia de situación) · <span class="en">soap opera</span> (telenovela) · <span class="en">the news</span> (noticiero) · <span class="en">talent show</span> · <span class="en">documentary</span></td></tr>
    <tr><td><b>la TV</b></td><td><span class="en">channel</span> (canal) · <span class="en">host</span> (presentador) · <span class="en">audience</span> (público) · <span class="en">ads</span> (anuncios) · <span class="en">series</span> (serie) · <span class="en">season</span> (temporada) · <span class="en">episode</span> (capítulo)</td></tr>
    <tr><td><b>la música</b></td><td><span class="en">band</span> (grupo) · <span class="en">album</span> · <span class="en">track</span> (canción de un disco) · <span class="en">hit</span> (éxito) · <span class="en">playlist</span> (lista de canciones) · <span class="en">live</span> (en vivo) · <span class="en">go on tour</span> (salir de gira)</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">the news es singular</div><p><span class="en">The news is on at nine.</span> (no <i>are</i>). <b>series</b> es igual en singular y plural: <i>a series, two series</i>.</p></div>
<div class="note err"><div class="nt">live se pronuncia distinto</div><p>El adjetivo <b>live</b> (en vivo) suena "laiv": <span class="en">I saw them live.</span> El verbo <b>live</b> (vivir) suena "liv".</p></div>`
});

/* ---------- 7C can, could, be able to ---------- */
U.pages.push({
  id: 'b4u7-habilidad', lesson: '7C', skill: 'Gramática', title: '<i>can, could</i> y <i>be able to</i>',
  html: `
<p class="lead"><b>can / can't</b> (Libro 1, 5C) y <b>could / couldn't</b> (Libro 2, 6A) son <b>repaso</b>. El cuadro Grammar de SB p.63 y Grammar practice p.89 agregan <b>be able to</b> para habilidad (saber hacer algo) y posibilidad (poder hacerlo).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma</th><th>Uso</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>can / can't</b></td><td>presente</td><td><span class="en">She can play the marimba really well.</span><br><span class="en">I can't come tonight. I'm sick.</span></td></tr>
    <tr><td><b>could / couldn't</b> o <b>was / were able to</b></td><td>pasado</td><td><span class="en">I couldn't swim when I was six.</span><br><span class="en">He was able to finish the race.</span></td></tr>
    <tr><td><b>be able to</b></td><td>los demás tiempos y formas</td><td><span class="en">I'll be able to drive next year.</span><br><span class="en">I haven't been able to call her yet.</span><br><span class="en">I'd like to be able to sing.</span><br><span class="en">I love being able to sleep late.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Look!: can no tiene futuro ni infinitivo</div>
  <div class="pair"><span class="wrong"><span>After my exams, I will can relax.</span></span><span class="right">After my exams, I'll be able to relax.</span></div>
</div>
<div class="note tip"><div class="nt">Más usos (GP p.89)</div><p>Con verbos de los sentidos: <span class="en">I can't hear you.</span> · <span class="en">We couldn't see the volcano.</span><br>Para pedir algo con cortesía: <span class="en">Could you open the window, please?</span> · <span class="en">Would you be able to help me later?</span></p></div>`
});

/* ---------- 7C able y could ---------- */
U.pages.push({
  id: 'b4u7-pron-able', lesson: '7C', skill: 'Pronunciación', title: 'Los sonidos de <i>able</i> y <i>could</i>',
  html: `
<p class="lead">En SB p.63 (ejercicio 5): <b>able</b> se dice con /eɪ/ ("éi-bl"). <b>could</b> se dice con /ʊ/, como en <i>good</i>, y la <i>l</i> no suena ("cud").</p>
<ul class="ex-list">
  <li><span class="en">I won't be able to go.</span><span class="es">"éi-bl"</span></li>
  <li><span class="en">I couldn't find my keys.</span><span class="es">"cúd-nt"</span></li>
  <li><span class="en">She's been able to read since she was four.</span><span class="es">"éi-bl"</span></li>
</ul>`
});

/* ---------- 7D Dar direcciones ---------- */
U.pages.push({
  id: 'b4u7-direcciones', lesson: '7D', skill: 'Conversación', title: 'Dar direcciones',
  html: `
<p class="lead">En 7D, Taylor busca un cine y pide direcciones (SB p.64–65). Las preposiciones de lugar son <b>repaso</b> (Libro 1, 6A). El Conversation builder (SB p.64):</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>decir dónde está</b></td><td><span class="en">It's on the left / right.</span><br><span class="en">It's on the other side of the park.</span><br><span class="en">It's across from / next to / near the bank.</span><br><span class="en">It's on Sixth Avenue.</span><br><span class="en">It's ten minutes away on foot.</span></td></tr>
    <tr><td><b>decir cómo llegar</b></td><td><span class="en">Take / Go up Sixth Avenue. · Follow this road.</span><br><span class="en">Go straight ahead. · Keep going straight until you get to the church.</span><br><span class="en">Take a right. · Turn right at the traffic circle.</span><br><span class="en">Take the first left after the traffic light.</span><br><span class="en">Go down / up / along / around / through / past the market.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Palabras útiles</div><p><b>traffic light</b> = semáforo · <b>traffic circle</b> = redondel, rotonda · <b>on foot</b> = a pie · <b>across from</b> = enfrente de · <b>go past</b> = pasar (por enfrente de)</p></div>`
});

/* ---------- 7D Pedir información ---------- */
U.pages.push({
  id: 'b4u7-informacion', lesson: '7D', skill: 'Conversación', title: 'Pedir información con cortesía',
  html: `
<p class="lead">El cuadro Skill de SB p.65. Pedir con cortesía es <b>repaso</b> (Libro 3, 6D); lo nuevo son las <b>preguntas indirectas</b>.</p>
<ul>
  <li>Empieza con una frase amable: <span class="en">Excuse me.</span> · <span class="en">Sorry to bother you, but…</span></li>
  <li>Usa <b>preguntas indirectas</b>: suenan más amables. Después de <i>Do you know…? / Could you tell me…?</i> el orden es de <b>afirmación</b>.</li>
  <li>Usa una entonación amable.</li>
  <li>Pide que te aclaren o confirmen: <span class="en">Sorry, did you say take a right?</span> · <span class="en">So, it's straight ahead and on the left?</span></li>
</ul>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta directa</th><th>Pregunta indirecta</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Where is the movie theater?</span></td><td><span class="en">Could you tell me where the movie theater is?</span></td></tr>
    <tr><td><span class="en">What time does it open?</span></td><td><span class="en">Do you know what time it opens?</span></td></tr>
    <tr><td><span class="en">Is there a bank near here?</span> (sí/no)</td><td><span class="en">Do you know if there's a bank near here?</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Orden de afirmación</div>
  <div class="pair"><span class="wrong"><span>Do you know where is the theater?</span></span><span class="right">Do you know where the theater is?</span></div>
</div>
<div class="dialog" data-dlg="dlg-b4u7">
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Excuse me. Sorry to bother you, but could you tell me where the movie theater is?</span><span class="es">Disculpe. Perdone la molestia, ¿me podría decir dónde está el cine?</span></span></div>
  <div class="dl"><span class="who">Señora</span><span class="says"><span class="en">Sure. Go straight ahead until you get to the traffic circle, and take the second right. It's across from the bank.</span><span class="es">Claro. Siga recto hasta llegar al redondel y tome la segunda a la derecha. Está enfrente del banco.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Sorry, did you say the second right?</span><span class="es">Perdón, ¿dijo la segunda a la derecha?</span></span></div>
  <div class="dl"><span class="who">Señora</span><span class="says"><span class="en">Yes, the second right.</span><span class="es">Sí, la segunda a la derecha.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">So, it's straight ahead, then the second right, and it's across from the bank?</span><span class="es">Entonces, es recto, luego la segunda a la derecha, y está enfrente del banco.</span></span></div>
  <div class="dl"><span class="who">Señora</span><span class="says"><span class="en">That's right. It's about five minutes away on foot.</span><span class="es">Así es. Está como a cinco minutos a pie.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b4u7">Escuchar toda la conversación</button>
<div data-sets></div>`,
  sets: [
    { title: 'Preguntas indirectas', note: 'Recuerda: orden de afirmación.', items: [
      { id: 'b4u7-c1', k: 'mc', q: 'Could you tell me where ___?', o: ['the bus station is', 'is the bus station', 'the bus station'], a: 'the bus station is', why: 'Orden de afirmación: sujeto + verbo.' },
      { id: 'b4u7-c2', k: 'mc', q: 'Do you know ___ this bus goes downtown?', o: ['if', 'where', 'what'], a: 'if', why: 'Pregunta de sí/no: if.' },
      { id: 'b4u7-c3', k: 'order', w: ['Do you know', 'what time', 'the movie', 'starts', '?'], why: 'Do you know + what time + sujeto + verbo.' }
    ]}
  ]
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u7-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">7A</span><span class="lt"><b>Tu estrella</b><span>Escribe cinco oraciones en voz pasiva sobre tu actor o actriz favorito.</span></span><span class="lp">SB p.59</span></div>
  <div class="lesson"><span class="lc">7B</span><span class="lt"><b>Un trabajo peligroso</b><span>Escribe un párrafo sobre lo que implica ser doble de acción.</span></span><span class="lp">SB p.61</span></div>
  <div class="lesson"><span class="lc">7C</span><span class="lt"><b>Excusas</b><span>Inventa excusas por faltar a una clase ayer, a una fiesta hoy y al doctor mañana.</span></span><span class="lp">SB p.63</span></div>
  <div class="lesson"><span class="lc">7D</span><span class="lt"><b>Cómo llegar</b><span>Escribe cómo llegar de la parada de bus más cercana a tu trabajo o escuela.</span></span><span class="lp">SB p.65</span></div>
</div>
<h3>Verbos nuevos de la Unidad 7</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">direct</span></td><td>directed</td><td>directed</td><td>dirigir</td></tr>
    <tr><td><span class="en">shoot</span></td><td>shot</td><td>shot</td><td>filmar</td></tr>
    <tr><td><span class="en">set</span></td><td>set</td><td>set</td><td>ambientar (una historia)</td></tr>
    <tr><td><span class="en">release</span></td><td>released</td><td>released</td><td>estrenar, lanzar</td></tr>
    <tr><td><span class="en">dub</span></td><td>dubbed</td><td>dubbed</td><td>doblar</td></tr>
    <tr><td><span class="en">star</span></td><td>starred</td><td>starred</td><td>protagonizar</td></tr>
    <tr><td><span class="en">perform</span></td><td>performed</td><td>performed</td><td>actuar, presentarse</td></tr>
    <tr><td><span class="en">choose</span></td><td>chose</td><td>chosen</td><td>elegir</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u7-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: pasiva, habilidad y preguntas indirectas',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. La voz pasiva', items: [
      { id: 'b4u7-g01', k: 'mc', q: 'The new stadium ___ right now.', o: ['is being built', 'is building', 'has built'], a: 'is being built', why: 'Presente continuo pasivo: is being + participio.' },
      { id: 'b4u7-g02', k: 'mc', q: 'This song ___ by millions of people.', o: ['has been downloaded', 'has downloaded', 'downloaded'], a: 'has been downloaded', why: 'Presente perfecto pasivo.' },
      { id: 'b4u7-g03', k: 'mc', q: 'The winner ___ tomorrow.', o: ['will be announced', 'will announce', 'is announcing'], a: 'will be announced', why: 'will be + participio.' },
      { id: 'b4u7-g04', k: 'blank', q: 'The movie was ___ (shoot) in Petén.', a: ['shot'], why: 'shoot – shot – shot.' },
      { id: 'b4u7-g05', k: 'mc', q: 'Tickets can ___ at the door.', o: ['be bought', 'buy', 'bought'], a: 'be bought', why: 'Modal + be + participio.' },
      { id: 'b4u7-g06', k: 'write', instr: 'Escríbela en pasiva:', q: 'Someone stole my phone.', a: ['My phone was stolen', 'My cell phone was stolen'], show: 'My phone was stolen.', why: 'No sabemos quién: pasiva sin by.' }
    ]},
    { title: 'B. can, could, be able to', items: [
      { id: 'b4u7-g07', k: 'mc', q: "Sorry, I ___ come to your party next Saturday.", o: ["won't be able to", "won't can", "can't to"], a: "won't be able to", why: 'Futuro: be able to.' },
      { id: 'b4u7-g08', k: 'mc', q: 'When I was five, I ___ read.', o: ['could', 'can', 'was able'], a: 'could', why: 'Pasado: could.' },
      { id: 'b4u7-g09', k: 'mc', q: "I haven't ___ finish my homework yet.", o: ['been able to', 'could', 'can'], a: 'been able to', why: 'Presente perfecto: been able to.' },
      { id: 'b4u7-g10', k: 'blank', q: "I'd love to be ___ to play the guitar.", a: ['able'], why: "I'd love to be able to." },
      { id: 'b4u7-g11', k: 'mc', q: 'Please speak louder. I ___ hear you.', o: ["can't", "won't be able", "couldn't to"], a: "can't", why: 'Sentidos en presente: can.' }
    ]},
    { title: 'C. Preguntas indirectas', items: [
      { id: 'b4u7-g12', k: 'mc', instr: '¿Cuál es correcta?', o: ['Do you know where the museum is?', 'Do you know where is the museum?', 'Do you know where does the museum is?'], a: 'Do you know where the museum is?', why: 'Orden de afirmación.' },
      { id: 'b4u7-g13', k: 'write', instr: 'Hazla indirecta. Empieza con "Could you tell me":', q: 'What time does the store close?', a: ['Could you tell me what time the store closes'], show: 'Could you tell me what time the store closes?', why: 'Sin does; el verbo lleva -s.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u7-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: cine, TV, música y direcciones',
  html: `<p class="lead">Vocabulario y frases de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. El cine', items: [
      { id: 'b4u7-v01', k: 'mc', q: "I didn't understand the English, so I read the ___.", o: ['subtitles', 'soundtrack', 'sequel'], a: 'subtitles', why: 'subtitles = subtítulos.' },
      { id: 'b4u7-v02', k: 'mc', q: 'The story is ___ in Xela in the 1920s.', o: ['set', 'shot', 'released'], a: 'set', why: 'set in = ambientada en.' },
      { id: 'b4u7-v03', k: 'mc', q: 'A movie that continues the story of another movie is a ___.', o: ['sequel', 'scene', 'script'], a: 'sequel', why: 'sequel = segunda parte.' },
      { id: 'b4u7-v04', k: 'mc', q: 'A frightening movie with monsters is a ___.', o: ['horror movie', 'romantic comedy', 'documentary'], a: 'horror movie', why: 'horror = miedo.' },
      { id: 'b4u7-v05', k: 'blank', q: "The movie is based ___ a true story.", a: ['on'], why: 'based on.' }
    ]},
    { title: 'B. La TV y la música', items: [
      { id: 'b4u7-v06', k: 'mc', q: 'My grandmother never misses an ___ of her soap opera.', o: ['episode', 'audience', 'album'], a: 'episode', why: 'episode = capítulo.' },
      { id: 'b4u7-v07', k: 'mc', q: 'The ___ of the talk show asks funny questions.', o: ['host', 'channel', 'track'], a: 'host', why: 'host = presentador.' },
      { id: 'b4u7-v08', k: 'mc', q: 'I love hearing my favorite band ___ in concert.', o: ['live', 'on tour', 'playlist'], a: 'live', why: 'live = en vivo.' },
      { id: 'b4u7-v09', k: 'blank', q: 'The news ___ on at nine o\'clock. (is / are)', a: ['is'], why: 'the news es singular.' }
    ]},
    { title: 'C. Direcciones', items: [
      { id: 'b4u7-v10', k: 'mc', q: '___ right at the traffic light.', o: ['Turn', 'Keep', 'Follow'], a: 'Turn', why: 'Turn right.' },
      { id: 'b4u7-v11', k: 'mc', q: 'Keep going straight ___ you get to the church.', o: ['until', 'across', 'past'], a: 'until', why: 'until = hasta.' },
      { id: 'b4u7-v12', k: 'mc', q: "It's ___ from the bank, on the other side of the street.", o: ['across', 'next', 'near'], a: 'across', why: 'across from = enfrente de.' },
      { id: 'b4u7-v13', k: 'mc', instr: 'Quieres confirmar. Dices:', o: ['Sorry, did you say the second left?', 'What?', 'Repeat.'], a: 'Sorry, did you say the second left?', why: 'Aclarar con cortesía.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7A ---------- */
U.pages.push({
  id: 'b4u7-ewb-7a', lesson: 'eWorkbook', skill: '7A · Language', title: 'Como en tu eWorkbook: 7A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 7), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: elige la opción correcta', note: 'Como en la plataforma: elige la forma correcta de la pasiva.', items: [
      { id: 'b4u7-w001', k: 'mc', q: "My phone isn't working. It ___ at the moment.", o: ['is being repaired', 'is repairing', 'repairs'], a: 'is being repaired', why: 'Presente continuo pasivo.' },
      { id: 'b4u7-w002', k: 'mc', q: 'Luckily, nobody ___ in the fire.', o: ['was injured', 'injured', 'was injuring'], a: 'was injured', why: 'Pasado simple pasivo.' },
      { id: 'b4u7-w003', k: 'mc', q: 'Your order will ___ within three days.', o: ['be delivered', 'deliver', 'be delivering'], a: 'be delivered', why: 'will be + participio.' },
      { id: 'b4u7-w004', k: 'mc', q: 'Sorry, all the tickets have ___.', o: ['been sold', 'sold', 'sell'], a: 'been sold', why: 'have been + participio.' },
      { id: 'b4u7-w005', k: 'mc', q: 'The concert ___ because of the rain.', o: ['has been canceled', 'has canceled', 'is canceling'], a: 'has been canceled', why: 'Presente perfecto pasivo.' },
      { id: 'b4u7-w006', k: 'mc', q: "Our street ___ this week, so we can't park there.", o: ['is being cleaned', 'cleans', 'is cleaning'], a: 'is being cleaned', why: 'Algo temporal: is being + participio.' },
      { id: 'b4u7-w007', k: 'mc', q: 'A lot of coffee ___ from Guatemala.', o: ['is exported', 'exports', 'is exporting'], a: 'is exported', why: 'Presente simple pasivo.' },
      { id: 'b4u7-w008', k: 'mc', q: 'How many trees ___ every year?', o: ['are cut down', 'cut down', 'are cutting down'], a: 'are cut down', why: 'Presente simple pasivo.' }
    ]},
    { title: '2 · Grammar: la pasiva en el tiempo indicado', note: 'Como en la plataforma: usa el verbo del cuadro en pasiva, en el tiempo que está entre paréntesis.', bank: ['build', 'clean', 'open', 'paint', 'record', 'tell', 'turn'], items: [
      { id: 'b4u7-w009', k: 'blank', q: "We can't use the gym because it ___. (present continuous)", a: ['is being painted', "'s being painted"], show: 'is being painted', why: 'is being + participio.' },
      { id: 'b4u7-w010', k: 'blank', q: 'This church ___ in the 1700s. (simple past)', a: ['was built'], why: 'was + participio.' },
      { id: 'b4u7-w011', k: 'blank', q: 'These rooms ___ every morning. (simple present)', a: ['are cleaned'], why: 'are + participio.' },
      { id: 'b4u7-w012', k: 'blank', q: 'The singer ___ to rest by her doctor. (present perfect)', a: ['has been told', "'s been told"], show: 'has been told', why: 'has been + participio.' },
      { id: 'b4u7-w013', k: 'blank', q: 'The final scene ___ when the power went off. (past continuous)', a: ['was being recorded'], why: 'was being + participio.' },
      { id: 'b4u7-w014', k: 'blank', q: 'The new bridge ___ next year. (future with will)', a: ['will be opened', "'ll be opened"], show: 'will be opened', why: 'will be + participio.' },
      { id: 'b4u7-w015', k: 'blank', q: 'Phones ___ off during the exam. (+ must)', a: ['must be turned'], why: 'must be + participio.' }
    ]},
    { title: '3 · Pronunciation: los participios', note: 'Como en la plataforma: escucha y elige el sonido de la vocal del participio. /ɑ/ es la a abierta de watched y plot. Después repite.', items: [
      { id: 'b4u7-w016', k: 'mc', keepOrder: true, say: 'The show was dubbed into Spanish.', q: 'dubbed', o: ['/ow/', '/ɑ/', '/ʌ/', '/ɔ/'], a: '/ʌ/', why: 'Como done.' },
      { id: 'b4u7-w017', k: 'mc', keepOrder: true, say: 'The game was watched by thousands of fans.', q: 'watched', o: ['/ow/', '/ɑ/', '/ʌ/', '/ɔ/'], a: '/ɑ/', why: 'a abierta.' },
      { id: 'b4u7-w018', k: 'mc', keepOrder: true, say: 'She was chosen for the main role.', q: 'chosen', o: ['/ow/', '/ɑ/', '/ʌ/', '/ɔ/'], a: '/ow/', why: 'Como shown.' },
      { id: 'b4u7-w019', k: 'mc', keepOrder: true, say: 'Is English spoken here?', q: 'spoken', o: ['/ow/', '/ɑ/', '/ʌ/', '/ɔ/'], a: '/ow/', why: 'Como known.' },
      { id: 'b4u7-w020', k: 'mc', keepOrder: true, say: 'The cup was won by our team.', q: 'won', o: ['/ow/', '/ɑ/', '/ʌ/', '/ɔ/'], a: '/ʌ/', why: 'Suena como one.' },
      { id: 'b4u7-w021', k: 'mc', keepOrder: true, say: 'The keys were lost again.', q: 'lost', o: ['/ow/', '/ɑ/', '/ʌ/', '/ɔ/'], a: '/ɔ/', why: 'o abierta.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras entre paréntesis para escribir la palabra del cine. La conversación va en orden.', items: [
      { id: 'b4u7-w022', k: 'blank', q: "Lucía: I saw a French movie. It's ___ (ets) in Paris in the 1960s.", a: ['set'], why: 'set in = ambientada en.' },
      { id: 'b4u7-w023', k: 'blank', q: 'Lucía: The final ___ (necse) was so beautiful!', a: ['scene'], why: 'scene = escena.' },
      { id: 'b4u7-w024', k: 'blank', q: "Beto: Do you speak French? Lucía: No, it had ___ (tsubesitl).", a: ['subtitles'], why: 'subtitles = subtítulos.' },
      { id: 'b4u7-w025', k: 'blank', q: 'Beto: I prefer movies that are ___ (bubded) into Spanish.', a: ['dubbed'], why: 'dubbed = doblada.' },
      { id: 'b4u7-w026', k: 'blank', q: 'Lucía: The ___ (tacs) was great, especially the main actor.', a: ['cast'], why: 'cast = reparto.' },
      { id: 'b4u7-w027', k: 'blank', q: 'Lucía: But the ___ (lopt) was hard to follow.', a: ['plot'], why: 'plot = trama.' },
      { id: 'b4u7-w028', k: 'blank', q: "Beto: I saw a ___ (rhilterl) on Friday. I didn't know who the killer was until the end!", a: ['thriller'], why: 'thriller = suspenso.' },
      { id: 'b4u7-w029', k: 'blank', q: 'Lucía: Who wrote the ___ (pricts)?', a: ['script'], why: 'script = guion.' },
      { id: 'b4u7-w030', k: 'blank', q: "Beto: I don't know, but it was ___ (tecdired) by a woman from Cobán.", a: ['directed'], why: 'directed by.' },
      { id: 'b4u7-w031', k: 'blank', q: 'Beto: And the ___ (rackdsount) was amazing!', a: ['soundtrack'], why: 'soundtrack = banda sonora.' }
    ]},
    { title: '5 · Vocabulary: completa las palabras', note: 'Como en la plataforma: ya tienes el principio de la palabra; escribe el resto.', items: [
      { id: 'b4u7-w032', k: 'blank', q: 'My little brother loves an___ movies with talking animals.', a: ['imation', 'animation'], show: 'animation', why: 'animation.' },
      { id: 'b4u7-w033', k: 'blank', q: "That thr___ was so exciting! I couldn't stop watching.", a: ['iller', 'thriller'], show: 'thriller', why: 'thriller.' },
      { id: 'b4u7-w034', k: 'blank', q: 'The movie was dir___ by a young woman.', a: ['ected', 'directed'], show: 'directed', why: 'directed by.' },
      { id: 'b4u7-w035', k: 'blank', q: 'I bought the sou___ because I love the songs.', a: ['ndtrack', 'soundtrack'], show: 'soundtrack', why: 'soundtrack.' },
      { id: 'b4u7-w036', k: 'blank', q: "It's a Korean movie, so I watched it with sub___.", a: ['titles', 'subtitles'], show: 'subtitles', why: 'subtitles.' },
      { id: 'b4u7-w037', k: 'blank', q: 'The movie will be rel___ in theaters next month.', a: ['eased', 'released'], show: 'released', why: 'release = estrenar.' },
      { id: 'b4u7-w038', k: 'blank', q: 'My parents love ro___ comedies.', a: ['mantic', 'romantic'], show: 'romantic', why: 'romantic comedy.' },
      { id: 'b4u7-w039', k: 'blank', q: 'The movie is ba___ on a famous novel.', a: ['sed', 'based'], show: 'based', why: 'based on.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7B ---------- */
U.pages.push({
  id: 'b4u7-ewb-7b', lesson: 'eWorkbook', skill: '7B · Skills', title: 'Como en tu eWorkbook: 7B',
  html: `<p class="lead">Lee el artículo sobre una actriz de doblaje. Las palabras en negritas tienen número y las referencias <i>this / that</i> tienen letra.</p>
<div class="reading paras">
  <div class="rtitle">The voice behind the face</div>
  <p><span class="en" data-n="1">You have probably heard Lorena many times, but you have never seen her face. Lorena is a voice actor. For fifteen years, she has dubbed foreign movies and cartoons into Spanish. (a) <u>This</u> means that millions of children know her voice, but nobody recognizes her in the street.</span><span class="en" data-n="2">Dubbing is harder than it looks. The actor has to <b>match</b> (1) the words to the movements of the original actor's lips. Lorena usually watches a scene three or four times before she records it. (b) <u>That</u> helps her understand the character's feelings.</span><span class="en" data-n="3">Some roles are more <b>demanding</b> (2) than others. Last year, she played a character who screamed in almost every scene. After two weeks, she had completely lost her voice. (c) <u>This</u> was a serious problem, because she had to finish three other movies.</span><span class="en" data-n="4">Lorena doesn't think her job is <b>glamorous</b> (3). She works in a dark, <b>tiny</b> (4) studio, alone with a microphone and a screen. Recording sessions can be <b>tedious</b> (5), too: sometimes she repeats the same short sentence twenty times. (d) <u>That</u> is the part she likes least.</span><span class="en" data-n="5">But her nieces tell all their friends that their aunt is the voice of a famous cartoon rabbit. (e) <u>That</u> makes all the hard work <b>worthwhile</b> (6).</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: elige la mejor opción', note: 'Como en la plataforma: lee el artículo y completa las oraciones.', items: [
      { id: 'b4u7-w040', k: 'mc', q: "People don't recognize Lorena because ___", o: ['they have only heard her voice.', 'she lives in another country.', "she doesn't act in Spanish."], a: 'they have only heard her voice.', why: 'Párrafo 1.' },
      { id: 'b4u7-w041', k: 'mc', q: 'Before recording a scene, Lorena usually ___', o: ['watches it several times.', 'reads the script once.', 'talks to the original actor.'], a: 'watches it several times.', why: 'Párrafo 2.' },
      { id: 'b4u7-w042', k: 'mc', q: 'Last year, Lorena lost her voice because ___', o: ['her character screamed a lot.', 'she had a cold.', 'her studio was very cold.'], a: 'her character screamed a lot.', why: 'Párrafo 3.' },
      { id: 'b4u7-w043', k: 'mc', q: "Lorena's studio is ___", o: ['small and dark.', 'big and modern.', 'full of people.'], a: 'small and dark.', why: 'Párrafo 4.' },
      { id: 'b4u7-w044', k: 'mc', q: 'Lorena feels her work is worth it because ___', o: ['children enjoy her work.', 'she is very famous.', 'people see her face on TV.'], a: 'children enjoy her work.', why: 'Párrafo 5.' }
    ]},
    { title: '2 · Reading: adivina el significado', note: 'Como en la plataforma: busca la palabra en negritas, mira el contexto y elige.', items: [
      { id: 'b4u7-w045', k: 'mc', q: 'If you match (1) words to lip movements, you ___', o: ['make them go together.', 'write them down.', 'change them.'], a: 'make them go together.', why: 'Las palabras tienen que ir con los labios.' },
      { id: 'b4u7-w046', k: 'mc', q: 'A demanding (2) role ___', o: ['needs a lot of effort.', 'is very short.', 'pays very well.'], a: 'needs a lot of effort.', why: 'Perdió la voz por ese papel.' },
      { id: 'b4u7-w047', k: 'mc', q: 'If a job is glamorous (3), it is ___', o: ['exciting and attractive.', 'dangerous.', 'badly paid.'], a: 'exciting and attractive.', why: 'Contrasta con el estudio oscuro.' },
      { id: 'b4u7-w048', k: 'mc', q: 'A tiny (4) studio is ___', o: ['very small.', 'very noisy.', 'very modern.'], a: 'very small.', why: 'Solo cabe ella con un micrófono.' },
      { id: 'b4u7-w049', k: 'mc', q: 'If something is tedious (5), it is ___', o: ['boring and repetitive.', 'difficult to understand.', 'funny.'], a: 'boring and repetitive.', why: 'Repite la misma oración veinte veces.' },
      { id: 'b4u7-w050', k: 'mc', q: 'If hard work is worthwhile (6), it is ___', o: ['worth the effort.', 'too difficult.', 'not paid.'], a: 'worth the effort.', why: 'Se siente orgullosa.' }
    ]},
    { title: '3 · Reading: ¿a qué se refiere this o that?', note: 'Como en la plataforma: elige la letra (a–e) que corresponde a cada significado. Sobran tres significados: para esos elige –.', items: [
      { id: 'b4u7-w051', k: 'mc', keepOrder: true, q: 'working in a dark studio', o: ['a', 'b', 'c', 'd', 'e', '–'], a: '–', why: 'Ninguna referencia habla de esto.' },
      { id: 'b4u7-w052', k: 'mc', keepOrder: true, q: 'dubbing movies for fifteen years', o: ['a', 'b', 'c', 'd', 'e', '–'], a: 'a', why: '(a) This means that millions know her voice.' },
      { id: 'b4u7-w053', k: 'mc', keepOrder: true, q: 'losing her voice', o: ['a', 'b', 'c', 'd', 'e', '–'], a: 'c', why: '(c) This was a serious problem.' },
      { id: 'b4u7-w054', k: 'mc', keepOrder: true, q: 'screaming in every scene', o: ['a', 'b', 'c', 'd', 'e', '–'], a: '–', why: 'El problema (c) es perder la voz, no gritar.' },
      { id: 'b4u7-w055', k: 'mc', keepOrder: true, q: 'watching a scene several times', o: ['a', 'b', 'c', 'd', 'e', '–'], a: 'b', why: '(b) That helps her understand…' },
      { id: 'b4u7-w056', k: 'mc', keepOrder: true, q: 'repeating the same sentence many times', o: ['a', 'b', 'c', 'd', 'e', '–'], a: 'd', why: '(d) That is the part she likes least.' },
      { id: 'b4u7-w057', k: 'mc', keepOrder: true, q: 'her nieces telling their friends about her', o: ['a', 'b', 'c', 'd', 'e', '–'], a: 'e', why: '(e) That makes the work worthwhile.' },
      { id: 'b4u7-w058', k: 'mc', keepOrder: true, q: 'watching cartoons with her nieces', o: ['a', 'b', 'c', 'd', 'e', '–'], a: '–', why: 'El texto no dice eso.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7C ---------- */
U.pages.push({
  id: 'b4u7-ewb-7c', lesson: 'eWorkbook', skill: '7C · Language', title: 'Como en tu eWorkbook: 7C',
  html: `<p class="lead"><i>can, could, be able to</i>, los sonidos de <i>able</i> y <i>could</i>, y el vocabulario de la TV y la música, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena las palabras', note: 'Como en la plataforma: toca las palabras en orden para formar la oración.', items: [
      { id: 'b4u7-w059', k: 'order', w: ["She'd", 'love', 'to be', 'able', 'to dance', '.'], why: "would love to be able to + verbo." },
      { id: 'b4u7-w060', k: 'order', w: ["We've", 'never', 'been', 'able', 'to win', 'a game', '.'], why: 'Presente perfecto: have been able to.' },
      { id: 'b4u7-w061', k: 'order', w: ["I'll", 'be', 'able', 'to help', 'you', 'tomorrow', '.'], alt: ["tomorrow I'll be able to help you"], why: 'Futuro: will be able to.' },
      { id: 'b4u7-w062', k: 'order', w: ['Were', 'you', 'able', 'to see', 'the volcano', '?'], why: 'Pregunta en pasado: Were you able to…?' },
      { id: 'b4u7-w063', k: 'order', w: ['She', "wasn't", 'able', 'to come', 'to class', '.'], why: "Pasado negativo: wasn't able to." },
      { id: 'b4u7-w064', k: 'order', w: ['He', 'loves', 'being', 'able', 'to work', 'from home', '.'], why: 'love + being able to.' },
      { id: 'b4u7-w065', k: 'order', w: ['You', "won't", 'be', 'able', 'to park', 'here', '.'], why: "won't be able to." },
      { id: 'b4u7-w066', k: 'order', w: ['I', "haven't", 'been', 'able', 'to sleep', 'well', '.'], why: "haven't been able to." }
    ]},
    { title: '2 · Grammar: completa las respuestas', note: 'Como en la plataforma: completa con la forma correcta de can o be able to. A veces hay más de una respuesta.', items: [
      { id: 'b4u7-w067', k: 'blank', q: 'A: Can you come to my party on Friday? B: Sorry, I have an exam, so I ___ come.', a: ["won't be able to", 'will not be able to', "can't", 'cannot'], show: "won't be able to", why: 'Futuro: be able to.' },
      { id: 'b4u7-w068', k: 'blank', q: 'A: Why are you learning Kaqchikel? B: I want ___ talk to my grandmother in her language.', a: ['to be able to'], why: 'want + to be able to.' },
      { id: 'b4u7-w069', k: 'blank', q: 'A: Your English is so good now! B: Thanks! I love ___ watch movies without subtitles.', a: ['being able to'], why: 'love + being able to.' },
      { id: 'b4u7-w070', k: 'blank', q: "A: Did you get tickets? B: No, they sold out fast, so I ___ buy any.", a: ["wasn't able to", 'was not able to', "couldn't", 'could not'], show: "wasn't able to", why: 'Pasado.' },
      { id: 'b4u7-w071', k: 'blank', q: "A: How's your knee? B: Not great. I ___ run since March.", a: ["haven't been able to", 'have not been able to'], show: "haven't been able to", why: 'since: presente perfecto.' },
      { id: 'b4u7-w072', k: 'blank', q: "A: I'll carry the boxes upstairs. B: Are you sure you'll ___ do it alone?", a: ['be able to'], why: "you'll be able to." },
      { id: 'b4u7-w073', k: 'blank', q: "A: Is Pedro coming to work? B: No, he's sick. He ___ get out of bed for two days.", a: ["hasn't been able to", 'has not been able to'], show: "hasn't been able to", why: 'for two days: presente perfecto.' },
      { id: 'b4u7-w074', k: 'blank', q: "A: I always forget people's names. B: Me, too! I hate ___ remember them.", a: ['not being able to'], why: 'hate + not being able to.' }
    ]},
    { title: '3 · Pronunciation: able y could', note: 'En la plataforma grabas tu voz. Aquí escucha: ¿oíste able /ey/ o could /ʊ/? Después repite.', items: [
      { id: 'b4u7-w075', k: 'mc', keepOrder: true, say: "I'd love to be able to fly.", q: '¿Qué palabra oyes?', o: ['able', 'could'], a: 'able', why: '"éi-bl".' },
      { id: 'b4u7-w076', k: 'mc', keepOrder: true, say: "The music was so loud I couldn't hear you.", q: '¿Qué palabra oyes?', o: ['able', 'could'], a: 'could', why: '"cúd-nt".' },
      { id: 'b4u7-w077', k: 'mc', keepOrder: true, say: "I won't be able to join you.", q: '¿Qué palabra oyes?', o: ['able', 'could'], a: 'able', why: '"éi-bl".' },
      { id: 'b4u7-w078', k: 'mc', keepOrder: true, say: 'We could see the lake from our room.', q: '¿Qué palabra oyes?', o: ['able', 'could'], a: 'could', why: '"cud".' },
      { id: 'b4u7-w079', k: 'mc', keepOrder: true, say: 'She could play three instruments.', q: '¿Qué palabra oyes?', o: ['able', 'could'], a: 'could', why: '"cud".' },
      { id: 'b4u7-w080', k: 'mc', keepOrder: true, say: 'Luckily, I was able to take a day off.', q: '¿Qué palabra oyes?', o: ['able', 'could'], a: 'able', why: '"éi-bl".' }
    ]},
    { title: '4 · Vocabulary: cambia por una palabra', note: 'Como en la plataforma: elige del cuadro la palabra que reemplaza la parte en cursiva.', bank: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], items: [
      { id: 'b4u7-w081', k: 'drop', q: 'The person who presents the show made a funny joke. → ___', o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'host', why: 'host = presentador.' },
      { id: 'b4u7-w082', k: 'drop', q: "Can we change to another TV station? This is boring. → ___", o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'channel', why: 'channel = canal.' },
      { id: 'b4u7-w083', k: 'drop', q: 'Their new collection of songs comes out next week. → ___', o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'album', why: 'album.' },
      { id: 'b4u7-w084', k: 'drop', q: 'The people watching the show started to laugh. → ___', o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'audience', why: 'audience = público.' },
      { id: 'b4u7-w085', k: 'drop', q: 'Did you see the last part of the series? → ___', o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'episode', why: 'episode = capítulo.' },
      { id: 'b4u7-w086', k: 'drop', q: 'I made a list of my favorite songs for the trip. → ___', o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'playlist', why: 'playlist.' },
      { id: 'b4u7-w087', k: 'drop', q: 'My cousin plays the drums in a group of musicians. → ___', o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'band', why: 'band = grupo.' },
      { id: 'b4u7-w088', k: 'drop', q: 'The third song on the album is my favorite. → ___', o: ['album', 'audience', 'band', 'channel', 'episode', 'host', 'playlist', 'track'], a: 'track', why: 'track = canción de un disco.' }
    ]},
    { title: '5 · Vocabulary: completa', note: 'Como en la plataforma: escribe la palabra de la TV o la música.', items: [
      { id: 'b4u7-w089', k: 'blank', q: "I've seen the first season of the ___, and I can't wait for the second.", a: ['series'], why: 'series = serie.' },
      { id: 'b4u7-w090', k: 'blank', q: 'That song was a huge ___. Everyone was singing it.', a: ['hit'], why: 'hit = éxito.' },
      { id: 'b4u7-w091', k: 'blank', q: "My favorite band is going ___ next year. They'll play in ten countries.", a: ['on tour'], why: 'go on tour = salir de gira.' },
      { id: 'b4u7-w092', k: 'blank', q: "I've never seen her sing ___, only on YouTube.", a: ['live'], why: 'live = en vivo.' },
      { id: 'b4u7-w093', k: 'blank', q: 'My grandmother watches a ___ opera every afternoon.', a: ['soap'], why: 'soap opera = telenovela.' },
      { id: 'b4u7-w094', k: 'blank', q: 'Twelve people live in a house full of cameras in this new ___ show.', a: ['reality'], why: 'reality show.' },
      { id: 'b4u7-w095', k: 'blank', q: "I love this ___. It's a funny show about a family and their neighbors.", a: ['sitcom'], why: 'sitcom = comedia de situación.' },
      { id: 'b4u7-w096', k: 'blank', q: 'There are too many ___ during the movie. I hate them!', a: ['ads', 'commercials', 'advertisements'], show: 'ads', why: 'ads = anuncios.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7D ---------- */
U.pages.push({
  id: 'b4u7-ewb-7d', lesson: 'eWorkbook', skill: '7D · Skills', title: 'Como en tu eWorkbook: 7D',
  html: `<p class="lead">Carla busca una librería y pide direcciones dos veces.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: completa las direcciones', note: 'Como en la plataforma: escucha las dos conversaciones y completa.', audio: { label: 'Looking for a bookstore', say: ["Excuse me. Do you know where Libros del Lago is? It's a bookstore.", "Yes, it's on Fifth Avenue. From here, keep going straight until you get to the church.", 'When you get to the church, turn right. Go down the hill and past the market on your left.', 'The bookstore is just a little farther, on the other side of the street.', 'Thank you!', 'Excuse me, is there another bookstore near here?', 'Yes. Follow this street to the end, and take a left onto Tenth Street.', "Then take the second right. It's next to a pharmacy."] }, items: [
      { id: 'b4u7-w097', k: 'blank', q: 'Libros del Lago is ___ Fifth Avenue.', a: ['on'], why: 'on + calle.' },
      { id: 'b4u7-w098', k: 'blank', q: 'Keep going ___ until you get to the church.', a: ['straight'], why: 'keep going straight.' },
      { id: 'b4u7-w099', k: 'blank', q: 'When you get to the church, turn ___.', a: ['right'], why: '"turn right".' },
      { id: 'b4u7-w100', k: 'blank', q: 'Go ___ the hill.', a: ['down'], why: '"Go down the hill".' },
      { id: 'b4u7-w101', k: 'blank', q: 'Go ___ the market on your left.', a: ['past'], why: 'go past = pasar por enfrente.' },
      { id: 'b4u7-w102', k: 'blank', q: "It's on the other ___ of the street.", a: ['side'], why: 'on the other side of.' },
      { id: 'b4u7-w103', k: 'blank', q: '___ this street to the end.', a: ['Follow'], why: '"Follow this street".' },
      { id: 'b4u7-w104', k: 'blank', q: 'Take a ___ onto Tenth Street.', a: ['left'], why: '"take a left".' },
      { id: 'b4u7-w105', k: 'blank', q: 'Then take the ___ right.', a: ['second'], why: '"the second right".' },
      { id: 'b4u7-w106', k: 'blank', q: "It's ___ to a pharmacy.", a: ['next'], why: 'next to = al lado de.' }
    ]},
    { title: '2 · Speaking: ordena la conversación', note: 'Como en la plataforma: pon las frases en orden. La conversación está en dos partes.', items: [
      { id: 'b4u7-w107', k: 'order', lines: true, q: 'Parte 1', w: ['Excuse me, could you tell me where the post office is?', "Sure. It's next to the park.", 'Sorry, did you say next to the park?', "Yes, that's right. It's across from a gas station."], why: 'Pregunta → respuesta → aclarar → confirmar.' },
      { id: 'b4u7-w108', k: 'order', lines: true, q: 'Parte 2', w: ['And how do I get there?', "Go straight ahead and take the second left. It's on the right.", "So, it's straight ahead, the second left, and on the right?", "Exactly. You can't miss it!"], why: 'Cómo llegar → direcciones → confirmar → final.' }
    ]},
    { title: '3 · Speaking: preguntas indirectas', note: 'Como en la plataforma: ordena las palabras para formar preguntas indirectas.', items: [
      { id: 'b4u7-w109', k: 'order', w: ['Could you', 'tell me', 'where', 'the nearest ATM', 'is', '?'], why: 'where + sujeto + verbo.' },
      { id: 'b4u7-w110', k: 'order', w: ['Do you know', 'what time', 'the market', 'opens', '?'], why: 'Sin does: the market opens.' },
      { id: 'b4u7-w111', k: 'order', w: ['Do you know', 'if', "there's", 'a pharmacy', 'around here', '?'], why: 'Sí/no: if.' },
      { id: 'b4u7-w112', k: 'order', w: ['Could you', 'tell me', 'how far', 'the lake', 'is', '?'], why: 'how far + sujeto + verbo.' },
      { id: 'b4u7-w113', k: 'order', w: ['Do you know', 'which bus', 'goes', 'to Antigua', '?'], why: 'which bus es el sujeto.' },
      { id: 'b4u7-w114', k: 'order', w: ['Could you', 'tell me', 'if', 'the museum', 'is open', 'today', '?'], why: 'Sí/no: if.' }
    ]},
    { title: '4 · Speaking: completa la conversación', note: 'Como en la plataforma: completa y escucha para revisar.', audio: { label: 'To the stadium', say: ['Sorry to bother you, but could you tell me how to get to the stadium?', "Sure. It's about fifteen minutes by bus from here. Take the number 3 bus and get off at the traffic circle.", 'So, I get off at the traffic circle?', "That's right. Then walk along the main road and turn left at the gas station. Keep going until you see the stadium on your right.", "And do you know if there's a ticket office there?", "Yes, it's next to the main entrance."] }, items: [
      { id: 'b4u7-w115', k: 'blank', q: 'A: Sorry to ___ you, but…', a: ['bother'], why: 'Sorry to bother you.' },
      { id: 'b4u7-w116', k: 'blank', q: 'A: … ___ you tell me how to get to the stadium?', a: ['could', 'can'], show: 'could', why: 'Could you tell me…?' },
      { id: 'b4u7-w117', k: 'blank', q: "B: It's about fifteen minutes ___ bus from here.", a: ['by'], why: 'by bus.' },
      { id: 'b4u7-w118', k: 'blank', q: 'B: Take the number 3 bus and get ___ at the traffic circle.', a: ['off'], why: 'get off = bajarse.' },
      { id: 'b4u7-w119', k: 'blank', q: 'B: Then walk ___ the main road…', a: ['along'], why: 'along = a lo largo de.' },
      { id: 'b4u7-w120', k: 'blank', q: 'B: … and turn ___ at the gas station.', a: ['left'], why: '"turn left".' },
      { id: 'b4u7-w121', k: 'blank', q: 'B: Keep ___ until you see the stadium…', a: ['going'], why: 'Keep going.' },
      { id: 'b4u7-w122', k: 'blank', q: 'B: … on your ___.', a: ['right'], why: '"on your right".' },
      { id: 'b4u7-w123', k: 'blank', q: "A: And do you ___ if there's a ticket office there?", a: ['know'], why: 'Do you know if…?' },
      { id: 'b4u7-w124', k: 'blank', q: "B: Yes, it's ___ to the main entrance.", a: ['next'], why: 'next to.' }
    ]},
    { title: '5 · Speaking: explica cómo llegar', note: 'En la plataforma escribes cómo llegar de un lugar a otro. Aquí elige la mejor frase; después escribe tus direcciones en tu cuaderno.', items: [
      { id: 'b4u7-w125', k: 'mc', instr: 'Para empezar las direcciones a tu casa:', o: ['From the bus stop, go straight ahead until you get to the park.', 'My house is very nice.', 'Go everywhere.'], a: 'From the bus stop, go straight ahead until you get to the park.', why: 'Punto de partida + instrucción.' },
      { id: 'b4u7-w126', k: 'mc', instr: 'Para decir dónde está:', o: ["It's on the left, next to a small store.", "It's there.", 'It is house.'], a: "It's on the left, next to a small store.", why: 'Lado + referencia.' },
      { id: 'b4u7-w127', k: 'mc', instr: 'Para decir la distancia:', o: ["It's about five minutes away on foot.", "It's five minutes of foot.", "It's far for five minutes."], a: "It's about five minutes away on foot.", why: 'X minutes away on foot.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 7 ---------- */
U.pages.push({
  id: 'b4u7-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 7', title: 'Como en tu eWorkbook: Review 7',
  html: `<p class="lead">Ana y Leo presentan un podcast sobre cine y TV, y llama un oyente. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: la oración falsa', note: 'Como en la plataforma: escucha y elige la oración que NO es verdad.', audio: { label: 'Podcast: Screen Time', say: ["Welcome to Screen Time. Today's question: movies or TV series? Leo, what do you think?", 'For me, nothing is better than going to the movie theater. The big screen, the sound… I go every weekend.', "Really? I hardly ever go. I prefer watching series at home. Let's hear from a caller. Marcos, are you there?", 'Hi! I agree with Ana. I think TV series are better than movies these days.', 'Why is that?', "Well, movie studios don't take risks. They keep making sequels because they know people will pay to see them. They hardly ever give new writers a chance.", "That's true, I guess.", "And in a series, you have ten hours to get to know the characters. In a two-hour movie, there isn't enough time.", 'And the actors?', 'A lot of great actors prefer TV now. They have more interesting roles.'] }, items: [
      { id: 'b4u7-w128', k: 'mc', q: 'Which statement is NOT true?', o: ['Leo prefers watching series at home.', 'Ana prefers series to movies.', 'Marcos agrees with Ana.'], a: 'Leo prefers watching series at home.', why: 'Leo prefiere el cine.' }
    ]},
    { title: '2 · Listening: ¿verdadero, falso o no lo dice?', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b4u7-w129', k: 'mc', keepOrder: true, q: 'Leo goes to the movies every weekend.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"I go every weekend."' },
      { id: 'b4u7-w130', k: 'mc', keepOrder: true, q: 'Ana and Leo often watch series together.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'No se menciona.' },
      { id: 'b4u7-w131', k: 'mc', keepOrder: true, q: 'Marcos thinks movie studios like taking risks.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"movie studios don\'t take risks".' },
      { id: 'b4u7-w132', k: 'mc', keepOrder: true, q: 'According to Marcos, studios rarely use new writers.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"They hardly ever give new writers a chance."' },
      { id: 'b4u7-w133', k: 'mc', keepOrder: true, q: "Marcos's favorite series has ten seasons.", o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'Habla de diez horas, no de su serie favorita.' },
      { id: 'b4u7-w134', k: 'mc', keepOrder: true, q: "Marcos thinks movies don't have enough time to develop characters.", o: ['True', 'False', "Doesn't say"], a: 'True', why: '"there isn\'t enough time".' },
      { id: 'b4u7-w135', k: 'mc', keepOrder: true, q: 'Marcos thinks great actors only want to work in movies.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"A lot of great actors prefer TV now."' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 7 (lectura) ---------- */
U.pages.push({
  id: 'b4u7-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 7', title: 'Como en tu eWorkbook: Review 7 (lectura)',
  html: `<p class="lead">Rocío cuenta en un blog cómo fue estar en el público de un programa de TV.</p>
<div class="reading paras">
  <div class="rtitle">A night in the audience</div>
  <p><span class="en" data-n="1">Last month, my friend Pati won two free tickets to watch a live episode of a TV talent show in Guatemala City. I'd never been in a TV studio, so I was really excited.</span><span class="en" data-n="2">The first surprise was the time. The show started at eight, but we had to arrive at four! We waited in a long line outside the studio for three hours. Then a man explained the rules: no phones, no food, and no talking during the show.</span><span class="en" data-n="3">Inside, the studio was much smaller than it looks on TV. A young woman told jokes to keep us happy. Every time she raised her hand, we had to clap and cheer, even when a contestant wasn't very good!</span><span class="en" data-n="4">The show itself was fun. My favorite act was a twelve-year-old girl who played the marimba. Sadly, she didn't win – a dance group did. When the episode was shown on TV the next week, I looked for myself in the audience. I could see the back of my head for about two seconds. Pati says I'm famous now!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen de la experiencia de Rocío.', items: [
      { id: 'b4u7-w136', k: 'mc', q: 'Which is the best summary?', o: ['It was fun, but there was a lot of waiting and many rules.', 'It was boring, and she left early.', 'She was on TV for a long time and became famous.'], a: 'It was fun, but there was a lot of waiting and many rules.', why: 'Esperó tres horas, había reglas y le gustó el programa.' }
    ]},
    { title: '2 · Reading: elige la opción correcta', note: 'Como en la plataforma: completa según el blog.', items: [
      { id: 'b4u7-w137', k: 'mc', q: 'Rocío got her ticket ___', o: ['from a friend who won them.', 'by buying it online.', 'from the TV channel.'], a: 'from a friend who won them.', why: 'Párrafo 1.' },
      { id: 'b4u7-w138', k: 'mc', q: 'Before the show, the audience ___', o: ['waited for a long time.', 'ate dinner in the studio.', 'met the contestants.'], a: 'waited for a long time.', why: 'Tres horas en la fila.' },
      { id: 'b4u7-w139', k: 'mc', q: 'The studio was ___', o: ['smaller than Rocío expected.', 'bigger than it looks on TV.', 'very cold.'], a: 'smaller than Rocío expected.', why: 'Párrafo 3.' },
      { id: 'b4u7-w140', k: 'mc', q: 'The audience had to clap when ___', o: ['a woman raised her hand.', 'they liked a contestant.', 'the show finished.'], a: 'a woman raised her hand.', why: '"Every time she raised her hand".' },
      { id: 'b4u7-w141', k: 'mc', q: 'The winner of the show was ___', o: ['a dance group.', 'a girl who played the marimba.', 'a singer.'], a: 'a dance group.', why: '"a dance group did".' },
      { id: 'b4u7-w142', k: 'mc', q: 'At the end of her blog, Rocío sounds ___', o: ['amused.', 'angry.', 'disappointed.'], a: 'amused.', why: 'Se ríe de que solo se vio la nuca.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u7-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.58 · 7A</td><td>1A, 3, 4A, 4B</td><td>cine; lectura; pasiva</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.102 · Vocabulary practice 7A</td><td>1, 2A, 3</td><td>el cine</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.59 · 7A</td><td>5A, 5B, 7A, 8</td><td>la voz pasiva</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.88 · Grammar practice 7A</td><td>1, 2</td><td>la voz pasiva</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.60–61 · 7B</td><td>1B, 2A, 2B, 3, 4, 5</td><td>adivinar palabras; this y that</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.62 · 7C</td><td>1, 3B, 4A, 4B</td><td>TV; can, could, be able to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.103 · Vocabulary practice 7C</td><td>1, 2, 3</td><td>la TV y la música</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.63 · 7C</td><td>6, 7A</td><td>can, could, be able to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.89 · Grammar practice 7C</td><td>1, 2, 3</td><td>can, could, be able to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.64–65 · 7D</td><td>1, 4, 9A</td><td>direcciones; preguntas indirectas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.65 · 7D</td><td>10A, 10B</td><td>pedir y dar direcciones</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.158 · 7A</td><td>1, 2, 3, 4</td><td>pasiva; cine</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.159 · 7B</td><td>1, 2, 3</td><td>adivinar palabras; this y that</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.160 · 7C</td><td>1, 2, 3, 4</td><td>be able to; TV y música</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.161 · 7D</td><td>2, 3, 5</td><td>direcciones; preguntas indirectas</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.162–163</td><td>Review and Practice 7</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.59, ejercicios 6 y 7B (7.5–7.6); SB p.63, ejercicio 5 (7.11); SB p.64–65, ejercicios 2, 3, 6, 7 y 8 (Learning Curve, 7.13–7.15); WB p.158 ej. 5, p.160 ej. 5 y p.161 ej. 1 y 4.</li>
  <li><b>Communication practice</b> (SB p.111, p.117 y p.118) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u7-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Cine</b></td><td>cast · plot · sequel · subtitles · set in · based on · released · dubbed</td></tr>
    <tr><td><b>Voz pasiva</b></td><td>be + participio en cualquier tiempo · is being made · has been sold · will be shown · by</td></tr>
    <tr><td><b>Adivinar palabras</b></td><td>tipo de palabra · partes conocidas · contexto · ¿tiene sentido?</td></tr>
    <tr><td><b>this / that</b></td><td>se refieren a una idea que ya se dijo</td></tr>
    <tr><td><b>TV y música</b></td><td>sitcom · soap opera · host · episode · season · hit · live · on tour</td></tr>
    <tr><td><b>Habilidad</b></td><td>can (presente) · could / was able to (pasado) · be able to (los demás)</td></tr>
    <tr><td><b>Direcciones</b></td><td>go straight ahead · turn right · take the first left · across from · go past</td></tr>
    <tr><td><b>Preguntas indirectas</b></td><td>Could you tell me where it is? · Do you know if…?</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 8, <i>Sport and health</i>, trae las <i>tag questions</i>, los modales de obligación y consejo, el vocabulario de los deportes y de la salud, entender datos al escuchar y cómo escribir un reporte.</p>
<button class="cta next-unit" type="button" data-goto="b4u8-inicio">Ir a la Unidad 8</button>`,
  checklist: [
    'Uso el vocabulario del cine: cast, plot, sequel, subtitles, soundtrack.',
    'Digo dónde está ambientada una película, en qué se basa y quién la dirigió.',
    'Uso la voz pasiva en presente, pasado, perfecto, continuo, will y con modales.',
    'Pronuncio bien shown, won y lost.',
    'Adivino el significado de una palabra por el contexto.',
    'Entiendo a qué se refieren this y that en un texto.',
    'Uso el vocabulario de la TV y la música.',
    'Uso can, could y be able to en distintos tiempos.',
    'Doy direcciones para llegar a un lugar.',
    'Pido información con preguntas indirectas y confirmo lo que entendí.'
  ]
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
