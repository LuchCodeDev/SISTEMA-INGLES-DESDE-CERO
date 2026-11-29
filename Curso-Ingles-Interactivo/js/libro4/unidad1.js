/* =========================================================
   Libro 4 · Unidad 1 · Communication
   Student's Book p.4–11 · Workbook p.122–127
   ========================================================= */
(function(){
var U = { n: 1, title: 'Communication', es: 'Comunicación', color: '#FF5E57', sb: 'p.4–11', wb: 'p.122–127', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u1-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de cómo te comunicas con los demás, elegir bien entre el presente simple y el continuo, leer un texto rápido para captar sus ideas, decir que algo te sorprendió, hacer todo tipo de preguntas y platicar con alguien que no conoces sin quedarte callado.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente simple y continuo</li><li>Verbos de acción y de estado</li><li>Formas de pregunta</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>La comunicación</li><li><i>say, tell, speak, talk</i></li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>El acento de la oración</li><li>La entonación de las preguntas</li></ul></div>
    <div class="skill"><b>Lectura y conversación</b><ul><li>Skimming</li><li><i>actually, in fact</i></li><li>Small talk</li><li>Mantener la conversación</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">1A</span><span class="lt"><b>Connected</b><span>Conectados</span></span><span class="lp">SB p.4</span></div>
    <div class="lesson"><span class="lc">1B</span><span class="lt"><b>Smart living?</b><span>¿Una vida inteligente?</span></span><span class="lp">SB p.6</span></div>
    <div class="lesson"><span class="lc">1C</span><span class="lt"><b>Liar, liar</b><span>Mentiroso, mentiroso</span></span><span class="lp">SB p.8</span></div>
    <div class="lesson"><span class="lc">1D</span><span class="lt"><b>Small talk</b><span>Charla casual</span></span><span class="lp">SB p.10</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Presente simple y continuo</b> y los <b>verbos de estado</b> (Libro 1, 5A; Libro 2, 5C).</li>
      <li><b>Skimming</b>, leer rápido para captar la idea (Libro 1, 7B; Libro 2, 8B).</li>
      <li><b>Formas de pregunta</b>, la preposición al final y la <b>entonación</b> (Libro 2, 1A y 6C).</li>
      <li><b>said</b> y <b>told</b> (Libro 3, 6C).</li>
    </ul>
  </div>`
});

/* ---------- 1A La comunicación ---------- */
U.pages.push({
  id: 'b4u1-comunicacion', lesson: '1A', skill: 'Vocabulario', title: 'La comunicación',
  html: `
<p class="lead">En 1A lees cómo ha cambiado la forma en que nos comunicamos (SB p.4). Vocabulary practice (SB p.92, 1A) da las frases para hablar de mensajes, llamadas y redes sociales.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><span class="en">get a text message</span><br><span class="en">get an e-mail</span></td><td>recibir un mensaje de texto, un correo</td></tr>
    <tr><td><span class="en">check your phone</span></td><td>revisar el teléfono (ver mensajes y avisos)</td></tr>
    <tr><td><span class="en">reply to a message</span></td><td>responder un mensaje</td></tr>
    <tr><td><span class="en">give someone a call</span></td><td>llamar a alguien</td></tr>
    <tr><td><span class="en">share a photo on social media</span></td><td>compartir una foto en redes sociales</td></tr>
    <tr><td><span class="en">comment on a post</span></td><td>comentar una publicación</td></tr>
    <tr><td><span class="en">check your messages</span></td><td>revisar tus mensajes o tu cuenta</td></tr>
    <tr><td><span class="en">go online</span><br><span class="en">access the Internet</span></td><td>conectarse a internet</td></tr>
    <tr><td><span class="en">keep in touch with someone</span></td><td>mantenerse en contacto con alguien</td></tr>
    <tr><td><span class="en">speak to someone face-to-face</span></td><td>hablar con alguien en persona</td></tr>
  </tbody>
</table></div>
<h3>En oraciones</h3>
<ul class="ex-list">
  <li><span class="en">I get about fifty messages a day.</span><span class="es">Recibo unos cincuenta mensajes al día.</span></li>
  <li><span class="en">Give me a call when you get to Xela.</span><span class="es">Llámame cuando llegues a Xela.</span></li>
  <li><span class="en">My aunt comments on all my posts.</span><span class="es">Mi tía comenta todas mis publicaciones.</span></li>
  <li><span class="en">I keep in touch with my old classmates online.</span><span class="es">Me mantengo en contacto con mis excompañeros por internet.</span></li>
  <li><span class="en">There's no Wi-Fi, so I can't go online.</span><span class="es">No hay wifi, así que no me puedo conectar.</span></li>
</ul>
<div class="note imp"><div class="nt">Fíjate en la preposición</div><p><b>reply to</b> a message · <b>comment on</b> a post · <b>keep in touch with</b> someone · <b>speak to</b> someone. Sin ella, la frase suena incompleta.</p></div>`
});

/* ---------- 1A Presente simple y continuo ---------- */
U.pages.push({
  id: 'b4u1-presentes', lesson: '1A', skill: 'Gramática', title: 'Presente simple y continuo; verbos de acción y de estado',
  html: `
<p class="lead">Los dos presentes son <b>repaso</b> (Libro 1, 5A; Libro 2, 5C). El cuadro Grammar de SB p.5 y Grammar practice p.76 los repasan y agregan una lista más completa de <b>verbos de estado</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Usa…</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td rowspan="2"><b>presente simple</b></td><td>lo que siempre es cierto</td><td><span class="en">They speak K'iche' in Totonicapán.</span></td></tr>
    <tr><td>rutinas y hábitos, con frecuencia</td><td><span class="en">I usually check my phone at breakfast.</span></td></tr>
    <tr><td rowspan="2"><b>presente continuo</b></td><td>lo que pasa ahora</td><td><span class="en">I'm replying to your message right now.</span></td></tr>
    <tr><td>algo temporal</td><td><span class="en">She's living with her cousins this month.</span></td></tr>
  </tbody>
</table></div>
<h3>Verbos de acción y de estado</h3>
<p>Los verbos de <b>acción</b> (<i>call, play, write…</i>) van en los dos presentes. Los de <b>estado</b> describen sentimientos, opiniones, posesión o sentidos, y casi nunca van en continuo:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tipo</th><th>Verbos de estado (SB p.76)</th></tr></thead>
  <tbody>
    <tr><td>sentimientos</td><td>like, love, hate, want, prefer, need</td></tr>
    <tr><td>pensamientos y opiniones</td><td>know, believe, remember, forget, understand, think, feel, consider, realize, expect, agree, suppose, doubt, mean</td></tr>
    <tr><td>estados</td><td>be, have (tener), exist, seem, appear, belong, own, matter</td></tr>
    <tr><td>sentidos</td><td>taste, sound, look, feel, hear, smell</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">I need a new charger.</span><span class="es">Necesito un cargador nuevo. (no "I'm needing")</span></li>
  <li><span class="en">This phone belongs to my brother.</span><span class="es">Este teléfono es de mi hermano.</span></li>
  <li><span class="en">Your idea sounds great.</span><span class="es">Tu idea suena genial.</span></li>
</ul>
<div class="note tip"><div class="nt">enjoy sí va en continuo</div><p><span class="en">We're enjoying the trip.</span> · <span class="en">Are you enjoying the class?</span></p></div>
<div class="note imp"><div class="nt">Look!: un verbo, dos significados</div>
  <ul>
    <li><span class="en">I'm thinking about my exam.</span> (la acción de pensar) · <span class="en">I think it's a good app.</span> (una opinión)</li>
    <li><span class="en">We're having lunch.</span> (comer) · <span class="en">We have a big garden.</span> (tener)</li>
    <li><span class="en">I'm feeling tired today.</span> (una emoción ahora) · <span class="en">This sweater feels soft.</span> (el sentido del tacto)</li>
  </ul>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I'm not understanding.</span></span><span class="right">I don't understand.</span></div>
  <div class="pair"><span class="wrong"><span>Are you agree?</span></span><span class="right">Do you agree?</span></div>
  <div class="pair"><span class="wrong"><span>She is owning two cars.</span></span><span class="right">She owns two cars.</span></div>
</div>`
});

/* ---------- 1A Pronunciación: acento ---------- */
U.pages.push({
  id: 'b4u1-pron-auxiliares', lesson: '1A', skill: 'Pronunciación', title: 'El acento de la oración: los auxiliares',
  html: `
<p class="lead">En SB p.5 (ejercicio 7): los auxiliares <b>be</b> y <b>do</b> casi no se acentúan; suenan rápido y débil. Lo fuerte son las palabras con significado. Pero en <b>negativo</b> (<i>don't, isn't, aren't…</i>) el auxiliar sí va fuerte, porque cambia el sentido.</p>
<ul class="ex-list stress">
  <li><span class="en">Are you <b>using</b> my <b>charger</b>?</span><span class="es">are va débil</span></li>
  <li><span class="en">Do you <b>need</b> a <b>ride</b>?</span><span class="es">do va débil</span></li>
  <li><span class="en">The <b>Wi-Fi</b> <b>doesn't</b> <b>work</b>.</span><span class="es">doesn't va fuerte</span></li>
  <li><span class="en">My <b>parents</b> <b>aren't</b> <b>home</b>.</span><span class="es">aren't va fuerte</span></li>
</ul>
<div class="note tip"><div class="nt">Cómo practicarlo</div><p>Toca cada oración, escúchala y repítela marcando con fuerza solo las palabras en negrita.</p></div>`
});

/* ---------- 1B Skimming ---------- */
U.pages.push({
  id: 'b4u1-skimming', lesson: '1B', skill: 'Lectura', title: 'Skimming: la idea general primero',
  html: `
<p class="lead">El <i>skimming</i> es <b>repaso</b> (Libro 1, 7B; Libro 2, 8B). El cuadro Skill de SB p.6 da tres pasos antes de leer con detalle:</p>
<ol>
  <li>Lee el <b>título</b> y mira las <b>imágenes</b>: ¿de qué tratará?</li>
  <li>Lee rápido el <b>primer párrafo</b>: confirma el tema y cómo se organiza el texto.</li>
  <li>Lee la <b>primera oración de cada párrafo</b>: casi siempre da su idea principal.</li>
</ol>
<p>Practica con este texto. Primero lee solo el título, el primer párrafo y la primera oración de los demás.</p>
<div class="reading paras">
  <div class="rtitle">My month without social media</div>
  <p><span class="en" data-n="1">Last January, I made a decision that surprised all my friends: no social media for a whole month. I was spending about four hours a day on my phone, and I wanted to know what my life would be like without it. I thought it would be really hard, but, in fact, it was one of the best months of my life.</span><span class="en" data-n="2">The first thing I noticed was how much free time I had. In the evenings, instead of looking at photos, I started reading again, and I finished five books in four weeks. I also went back to my guitar, which I hadn't touched in years.</span><span class="en" data-n="3">My relationships changed, too. Because I couldn't see my friends' news online, I had to call them or meet them in person. Our conversations were longer and more interesting, and I actually felt closer to them than before.</span><span class="en" data-n="4">Of course, there were some problems. I missed my cousin's birthday party because the invitation was only in a messaging group, and I felt a little left out when my friends talked about funny videos I hadn't seen.</span><span class="en" data-n="5">Now I'm back on social media, but I use it differently. I check it twice a day, and I don't take my phone to the dinner table. My advice? Try a week without it. You may be surprised by what you find.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Lee rápido y responde', note: 'Las tres primeras se responden con el título, el primer párrafo y las primeras oraciones.', items: [
      { id: 'b4u1-r1', k: 'mc', keepOrder: true, q: 'After the first paragraph: was the experience good or bad for the writer?', o: ['Good', 'Bad'], a: 'Good', why: '"in fact, it was one of the best months of my life."' },
      { id: 'b4u1-r2', k: 'mc', q: 'What is paragraph 2 about?', o: ['free time', 'problems', 'advice'], a: 'free time', why: 'Primera oración: "how much free time I had".' },
      { id: 'b4u1-r3', k: 'mc', q: 'What is paragraph 4 about?', o: ['problems', 'new hobbies', 'friends'], a: 'problems', why: 'Primera oración: "there were some problems".' },
      { id: 'b4u1-r4', k: 'write', instr: 'Ahora lee con detalle. Responde con un número:', q: 'How many books did she finish?', a: ['five', '5', 'five books', '5 books'], show: 'five', why: 'Párrafo 2: "five books in four weeks".' },
      { id: 'b4u1-r5', k: 'mc', keepOrder: true, q: "The writer doesn't use social media now.", o: ['True', 'False'], a: 'False', why: 'Párrafo 5: la usa, pero dos veces al día.' }
    ]}
  ]
});

/* ---------- 1B actually, in fact ---------- */
U.pages.push({
  id: 'b4u1-actually', lesson: '1B', skill: 'Lectura', title: '<i>actually</i> e <i>in fact</i>',
  html: `
<p class="lead">El Text builder de SB p.6: para decir que algo es <b>sorprendente</b> o <b>distinto de lo que se esperaba</b>, se usa <b>actually</b> o <b>in fact</b> ("en realidad", "la verdad es que").</p>
<ul class="ex-list">
  <li><span class="en">I thought the exam would be hard, but, actually, it was easy.</span><span class="es">Creí que el examen sería difícil, pero en realidad fue fácil.</span></li>
  <li><span class="en">Everyone thinks Luis is shy. In fact, he's very talkative.</span><span class="es">Todos creen que Luis es tímido. En realidad, es muy platicador.</span></li>
  <li><span class="en">I actually enjoyed the movie.</span><span class="es">La verdad es que disfruté la película.</span></li>
  <li><span class="en">She looks young, but she's actually forty.</span><span class="es">Se ve joven, pero en realidad tiene cuarenta.</span></li>
</ul>
<div class="note imp"><div class="nt">Look!: dónde van</div>
  <ul>
    <li><b>actually</b>: al inicio de la frase, antes del verbo principal o después de <i>be</i>.</li>
    <li><b>in fact</b>: normalmente al inicio de la frase.</li>
  </ul>
</div>
<div class="note err"><div class="nt">Falso amigo</div><p><b>actually</b> no significa "actualmente". "Actualmente" es <span class="en">currently</span> o <span class="en">nowadays</span>: <span class="en">I'm currently living in Mixco.</span></p></div>`
});

/* ---------- 1C say, tell, speak, talk ---------- */
U.pages.push({
  id: 'b4u1-say-tell', lesson: '1C', skill: 'Vocabulario', title: '<i>say, tell, speak</i> y <i>talk</i>',
  html: `
<p class="lead">En 1C haces un quiz sobre las mentiras (SB p.8). Vocabulary practice (SB p.92, 1C) ordena los cuatro verbos de "decir" y "hablar". <i>said</i> y <i>told</i> son <b>repaso</b> (Libro 3, 6C).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Se usa con…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>speak</b></td><td>un idioma</td><td><span class="en">My grandma speaks Kaqchikel.</span></td></tr>
    <tr><td><b>speak / talk</b></td><td>(to someone) about something · quickly, slowly, loudly</td><td><span class="en">Can I talk to you about the trip?</span><br><span class="en">Please speak more slowly.</span></td></tr>
    <tr><td><b>tell</b></td><td>someone something · a lie, the truth, a story, a joke, a secret</td><td><span class="en">Tell me the truth.</span><br><span class="en">He told us a funny joke.</span></td></tr>
    <tr><td><b>say</b></td><td>hello, goodbye · something (to someone) · sorry, thanks, congratulations</td><td><span class="en">She didn't say goodbye.</span><br><span class="en">Say thanks to your mom.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">tell lleva persona; say no</div>
  <div class="pair"><span class="wrong"><span>She said me a secret.</span></span><span class="right">She told me a secret.</span></div>
  <div class="pair"><span class="wrong"><span>He told hello.</span></span><span class="right">He said hello.</span></div>
</div>
<h3>En pasado</h3>
<div class="gloss">
  <span><b>say → said</b></span>
  <span><b>tell → told</b></span>
  <span><b>speak → spoke</b> (spoken)</span>
  <span><b>talk → talked</b></span>
</div>`
});

/* ---------- 1C Formas de pregunta ---------- */
U.pages.push({
  id: 'b4u1-preguntas', lesson: '1C', skill: 'Gramática', title: 'Formas de pregunta: de objeto y de sujeto',
  html: `
<p class="lead">El orden de las preguntas es <b>repaso</b> (Libro 2, 6C). El cuadro Grammar de SB p.9 y Grammar practice p.77 agregan lo nuevo: las <b>preguntas de sujeto</b>.</p>
<h3>Preguntas de sí o no y de objeto</h3>
<div class="formula"><span class="f">(palabra interrogativa)</span><span class="op">+</span><span class="f k">auxiliar</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo principal</span></div>
<ul class="ex-list">
  <li><span class="en">Do you speak English at work?</span><span class="es">do + sujeto + verbo</span></li>
  <li><span class="en">Where did you meet your best friend?</span><span class="es">wh- + did + sujeto + verbo</span></li>
  <li><span class="en">What are you reading?</span><span class="es">wh- + are + sujeto + verbo</span></li>
  <li><span class="en">Have you finished?</span><span class="es">have + sujeto + participio</span></li>
</ul>
<h3>Preguntas de sujeto (nuevo)</h3>
<p>Cuando <b>who</b>, <b>what</b> o <b>which</b> pregunta por el <b>sujeto</b> (quién hace la acción), no hay <i>do, does</i> ni <i>did</i>: el verbo va como en una oración afirmativa.</p>
<div class="formula"><span class="f k">who / what / which…</span><span class="op">+</span><span class="f">verbo</span></div>
<ul class="ex-list">
  <li><span class="en">Who called you last night?</span><span class="es">¿Quién te llamó anoche?</span></li>
  <li><span class="en">What happened at the party?</span><span class="es">¿Qué pasó en la fiesta?</span></li>
  <li><span class="en">Which team won the game?</span><span class="es">¿Qué equipo ganó el partido?</span></li>
</ul>
<div class="note imp"><div class="nt">Compara</div>
  <p><span class="en">Who did you call?</span> = tú llamaste a alguien: ¿a quién? (objeto)</p>
  <p><span class="en">Who called you?</span> = alguien te llamó: ¿quién? (sujeto)</p>
</div>
<div class="note rev"><div class="nt">La preposición va al final · Repaso del Libro 2, 6C</div><p><span class="en">Who are you talking to?</span> · <span class="en">What are you looking for?</span> · <span class="en">Where does she come from?</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>Who did call you?</span></span><span class="right">Who called you?</span></div>
  <div class="pair"><span class="wrong"><span>What did happen?</span></span><span class="right">What happened?</span></div>
  <div class="pair"><span class="wrong"><span>With who did you go?</span></span><span class="right">Who did you go with?</span></div>
</div>`
});

/* ---------- 1C Entonación ---------- */
U.pages.push({
  id: 'b4u1-pron-entonacion', lesson: '1C', skill: 'Pronunciación', title: 'La entonación de las preguntas',
  html: `
<p class="lead">Es <b>repaso</b> (Libro 2, 1A), en SB p.9, ejercicio 7. La voz cambia al final según el tipo de pregunta:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta</th><th>Al final la voz…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>de <b>sí o no</b></td><td><b>sube ⤴</b></td><td><span class="en">Do you like your new job?</span></td></tr>
    <tr><td>con <b>palabra interrogativa</b></td><td><b>baja ⤵</b></td><td><span class="en">Where do you work?</span></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">Have you eaten?</span><span class="es">⤴ sube</span></li>
  <li><span class="en">Who told you that?</span><span class="es">⤵ baja</span></li>
  <li><span class="en">Is this seat free?</span><span class="es">⤴ sube</span></li>
  <li><span class="en">How often do you call your parents?</span><span class="es">⤵ baja</span></li>
</ul>`
});

/* ---------- 1D Small talk ---------- */
U.pages.push({
  id: 'b4u1-small-talk', lesson: '1D', skill: 'Conversación', title: 'Small talk: platicar con alguien que no conoces',
  html: `
<p class="lead">En 1D, en Learning Curve, Ethan platica con un pasajero en el tren y después conoce a Cindy en una fiesta (SB p.10–11). El <b>small talk</b> es una conversación amable y ligera, a menudo con alguien que no conoces bien.</p>
<div class="note tip"><div class="nt">Temas buenos y temas a evitar (SB p.10)</div><p>Bien: el clima, la tele, los deportes y las películas, el trabajo y la familia, la situación (la fiesta, el viaje), tu día. Mejor evitar: la política y los problemas de pareja.</p></div>
<h3>Conversation builder (SB p.10)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>empezar</b></td><td><span class="en">Excuse me…</span><br><span class="en">Is anyone sitting here?</span><br><span class="en">Would you mind if I sit here?</span><br><span class="en">Beautiful day, isn't it?</span></td></tr>
    <tr><td><b>preguntar por la persona o la situación</b></td><td><span class="en">Are you having a good time?</span><br><span class="en">Are you from around here?</span><br><span class="en">So, what do you do for a living?</span><br><span class="en">And what does that involve?</span><br><span class="en">I love your phone. Is it new?</span></td></tr>
    <tr><td><b>terminar</b></td><td><span class="en">Nice talking to you.</span><br><span class="en">Great to meet you.</span><br><span class="en">Have a nice evening.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">"Would you mind…?" se responde con No</div><p><span class="en">Would you mind if I sit here?</span> significa "¿te molesta si me siento?". Si te parece bien, dices <span class="en">No, go ahead.</span> ("No, adelante").</p></div>
<div class="dialog" data-dlg="dlg-b4u1">
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Excuse me, would you mind if I sit here?</span><span class="es">Disculpe, ¿le molesta si me siento aquí?</span></span></div>
  <div class="dl"><span class="who">Pasajera</span><span class="says"><span class="en">No, go ahead.</span><span class="es">No, adelante.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Thanks. Beautiful day, isn't it? Are you going to Antigua?</span><span class="es">Gracias. Bonito día, ¿verdad? ¿Va para Antigua?</span></span></div>
  <div class="dl"><span class="who">Pasajera</span><span class="says"><span class="en">Yes, I work at a hotel there.</span><span class="es">Sí, trabajo en un hotel allá.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Oh, really? And what does that involve?</span><span class="es">¿Ah, sí? ¿Y qué hace ahí?</span></span></div>
  <div class="dl"><span class="who">Pasajera</span><span class="says"><span class="en">I'm a receptionist, so I help tourists every day.</span><span class="es">Soy recepcionista, así que ayudo a turistas todos los días.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">This is my stop. Nice talking to you! Have a nice day.</span><span class="es">Aquí me bajo. ¡Gusto en platicar! Que tenga buen día.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b4u1">Escuchar toda la conversación</button>`
});

/* ---------- 1D Mantener la conversación ---------- */
U.pages.push({
  id: 'b4u1-conversacion', lesson: '1D', skill: 'Conversación', title: 'Mantener la conversación',
  html: `
<p class="lead">El cuadro Skill de SB p.11: con alguien que no conoces bien, mantén viva la conversación para no quedarte sin nada que decir.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Haz esto</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>Da información extra</b> al responder</td><td><span class="en">"Are you from around here?" "No, I'm from Cobán. I moved here two years ago."</span></td></tr>
    <tr><td><b>Responde con un comentario positivo</b></td><td><span class="en">"That's great! I love Cobán. I went there last year."</span></td></tr>
    <tr><td><b>Haz preguntas abiertas</b> (no de sí o no)</td><td><span class="en">"Really? What do you like about living here?"</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Así se termina la conversación</div>
  <div class="pair"><span class="wrong"><span>"Do you like your job?" "Yes."</span></span><span class="right">"Yes, I love it. I work with kids, and every day is different."</span></div>
</div>
<div data-sets></div>`,
  sets: [
    { title: '¿Qué respuesta mantiene viva la conversación?', note: 'Elige la que da información extra, un comentario positivo o una pregunta abierta.', items: [
      { id: 'b4u1-c1', k: 'mc', instr: 'Te preguntan:', q: 'Are you having a good time?', o: ["Yes! I love this music. I've been dancing all night.", 'Yes.', 'No.'], a: "Yes! I love this music. I've been dancing all night.", why: 'Da información extra.' },
      { id: 'b4u1-c2', k: 'mc', instr: 'Te dicen:', q: "I'm a nurse at a hospital in Zone 1.", o: ["That's interesting! What do you like most about it?", 'OK.', 'Do you like it?'], a: "That's interesting! What do you like most about it?", why: 'Comentario positivo y pregunta abierta.' },
      { id: 'b4u1-c3', k: 'mc', instr: 'Te preguntan:', q: 'So, what do you do for a living?', o: ["I'm a student. I'm studying engineering at USAC.", 'A student.', "I don't know."], a: "I'm a student. I'm studying engineering at USAC.", why: 'Responde y da información extra.' },
      { id: 'b4u1-c4', k: 'mc', instr: '¿Cuál es una pregunta abierta?', o: ['What do you usually do on weekends?', 'Do you like weekends?', 'Is it Saturday?'], a: 'What do you usually do on weekends?', why: 'No se responde con sí o no.' }
    ]}
  ]
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u1-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">1A</span><span class="lt"><b>Cuatro estados</b><span>Escribe cuatro oraciones con verbos de estado en presente simple.</span></span><span class="lp">SB p.5</span></div>
  <div class="lesson"><span class="lc">1B</span><span class="lt"><b>Una vida sin…</b><span>¿Has vivido un tiempo sin algo? Escribe dos o tres oraciones sobre la experiencia.</span></span><span class="lp">SB p.7</span></div>
  <div class="lesson"><span class="lc">1C</span><span class="lt"><b>Cuatro preguntas</b><span>Escribe cuatro preguntas para conocer la vida de un compañero.</span></span><span class="lp">SB p.9</span></div>
  <div class="lesson"><span class="lc">1D</span><span class="lt"><b>En la fiesta</b><span>Conoces a alguien nuevo en una fiesta. Escribe la conversación.</span></span><span class="lp">SB p.11</span></div>
</div>
<h3>Verbos nuevos de la Unidad 1</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">reply</span></td><td>replied</td><td>replied</td><td>responder</td></tr>
    <tr><td><span class="en">share</span></td><td>shared</td><td>shared</td><td>compartir</td></tr>
    <tr><td><span class="en">comment</span></td><td>commented</td><td>commented</td><td>comentar</td></tr>
    <tr><td><span class="en">keep in touch</span></td><td>kept in touch</td><td>kept in touch</td><td>mantenerse en contacto</td></tr>
    <tr><td><span class="en">belong</span></td><td>belonged</td><td>belonged</td><td>pertenecer, ser de</td></tr>
    <tr><td><span class="en">own</span></td><td>owned</td><td>owned</td><td>ser dueño de</td></tr>
    <tr><td><span class="en">realize</span></td><td>realized</td><td>realized</td><td>darse cuenta</td></tr>
    <tr><td><span class="en">lie</span></td><td>lied</td><td>lied</td><td>mentir</td></tr>
    <tr><td><span class="en">tell</span></td><td>told</td><td>told</td><td>decir, contar</td></tr>
    <tr><td><span class="en">speak</span></td><td>spoke</td><td>spoken</td><td>hablar</td></tr>
    <tr><td><span class="en">involve</span></td><td>involved</td><td>involved</td><td>implicar, consistir en</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado con lie</div><p><b>lie</b> (mentir) es regular: <i>lied</i>. Es distinto de <b>lie down</b> (acostarse): <i>lay, lain</i> (Libro 3, 1A).</p></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u1-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: los presentes, las preguntas y actually',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Presente simple o continuo', items: [
      { id: 'b4u1-g01', k: 'blank', q: "Shh! I ___ (talk) to my boss on the phone.", a: ["'m talking", 'am talking'], show: "'m talking", why: 'Ahora mismo: presente continuo.' },
      { id: 'b4u1-g02', k: 'blank', q: 'My brother ___ (call) our grandparents every Sunday.', a: ['calls'], why: 'Rutina: presente simple.' },
      { id: 'b4u1-g03', k: 'blank', q: 'I ___ (not / understand) this message. Can you help me?', a: ["don't understand", 'do not understand'], why: 'understand es de estado: no va en continuo.' },
      { id: 'b4u1-g04', k: 'blank', q: 'Carla ___ (stay) with her aunt in Xela this month.', a: ["'s staying", 'is staying'], show: 'is staying', why: 'Algo temporal: presente continuo.' },
      { id: 'b4u1-g05', k: 'mc', q: 'This phone ___ to my sister.', o: ['belongs', 'is belonging', 'belong'], a: 'belongs', why: 'belong es de estado.' },
      { id: 'b4u1-g06', k: 'mc', q: '"What are you doing?" "I ___ about my vacation."', o: ["'m thinking", 'think', 'thinks'], a: "'m thinking", why: 'La acción de pensar ahora: continuo.' },
      { id: 'b4u1-g07', k: 'mc', instr: '¿Cuál es correcta?', o: ['Do you agree with me?', 'Are you agree with me?', 'Are you agreeing with me?'], a: 'Do you agree with me?', why: 'agree es un verbo, de estado: Do you agree?' }
    ]},
    { title: 'B. Formas de pregunta', items: [
      { id: 'b4u1-g08', k: 'mc', q: '"Who ___ you?" "My cousin called me."', o: ['called', 'did call', 'did you call'], a: 'called', why: 'Pregunta de sujeto: sin did.' },
      { id: 'b4u1-g09', k: 'mc', q: '"Who ___?" "I called my cousin."', o: ['did you call', 'called you', 'you called'], a: 'did you call', why: 'Pregunta de objeto: did + sujeto + verbo.' },
      { id: 'b4u1-g10', k: 'blank', q: 'What ___ (happen) to your phone? The screen is broken!', a: ['happened'], why: 'Pregunta de sujeto en pasado: happened.' },
      { id: 'b4u1-g11', k: 'write', instr: 'Ordena la pregunta:', q: 'talking / who / you / to / are', a: ['Who are you talking to'], show: 'Who are you talking to?', why: 'La preposición va al final.' },
      { id: 'b4u1-g12', k: 'write', instr: 'Escribe la pregunta de sujeto:', q: 'Somebody ate my sandwich! (Who…?)', a: ['Who ate my sandwich'], show: 'Who ate my sandwich?', why: 'Who + verbo en pasado, sin did.' },
      { id: 'b4u1-g13', k: 'mc', keepOrder: true, q: '"Where do you work?" Al final, la voz…', o: ['sube ⤴', 'baja ⤵'], a: 'baja ⤵', why: 'Con palabra interrogativa: baja.' }
    ]},
    { title: 'C. actually, in fact', items: [
      { id: 'b4u1-g14', k: 'mc', q: 'I thought the party was boring, but, ___, I had a great time.', o: ['actually', 'currently', 'nowadays'], a: 'actually', why: 'Algo inesperado: actually.' },
      { id: 'b4u1-g15', k: 'mc', instr: '¿Qué significa "actually" en esta oración?', q: 'He looks thirty, but he is actually fifty.', o: ['en realidad', 'actualmente', 'normalmente'], a: 'en realidad', why: 'actually = en realidad (no "actualmente").' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u1-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: comunicación, say/tell y small talk',
  html: `<p class="lead">Vocabulario y frases de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. La comunicación', items: [
      { id: 'b4u1-v01', k: 'mc', q: "I'm sorry I didn't ___ to your message. I was busy.", o: ['reply', 'comment', 'share'], a: 'reply', why: 'reply to a message = responder.' },
      { id: 'b4u1-v02', k: 'mc', q: 'More than 50 people ___ on my photo!', o: ['commented', 'replied', 'checked'], a: 'commented', why: 'comment on a post.' },
      { id: 'b4u1-v03', k: 'blank', q: "I'll give you a ___ when I get home.", a: ['call'], why: 'give someone a call = llamar.' },
      { id: 'b4u1-v04', k: 'blank', q: 'We keep in ___ with our cousins in Los Angeles.', a: ['touch'], why: 'keep in touch with.' },
      { id: 'b4u1-v05', k: 'write', instr: 'Traduce al inglés:', q: 'hablar en persona', a: ['speak face-to-face', 'speak face to face', 'speak to someone face-to-face', 'speak to someone face to face', 'talk face-to-face', 'talk face to face'], show: 'speak (to someone) face-to-face', why: 'face-to-face = en persona.' }
    ]},
    { title: 'B. say, tell, speak, talk', items: [
      { id: 'b4u1-v06', k: 'mc', q: 'Can you ___ me the time, please?', o: ['tell', 'say', 'speak'], a: 'tell', why: 'tell + persona.' },
      { id: 'b4u1-v07', k: 'mc', q: "Don't forget to ___ thank you.", o: ['say', 'tell', 'talk'], a: 'say', why: 'say thank you.' },
      { id: 'b4u1-v08', k: 'mc', q: 'How many languages do you ___?', o: ['speak', 'talk', 'say'], a: 'speak', why: 'speak + idioma.' },
      { id: 'b4u1-v09', k: 'blank', q: 'My dad ___ us a funny story at dinner last night. (tell)', a: ['told'], why: 'tell → told.' },
      { id: 'b4u1-v10', k: 'mc', instr: '¿Cuál es correcta?', o: ['She told me a secret.', 'She said me a secret.', 'She spoke me a secret.'], a: 'She told me a secret.', why: 'tell someone a secret.' }
    ]},
    { title: 'C. Small talk', items: [
      { id: 'b4u1-v11', k: 'mc', instr: 'Para empezar una conversación:', o: ['Is anyone sitting here?', 'Nice talking to you.', 'Have a nice evening.'], a: 'Is anyone sitting here?', why: 'Es para empezar.' },
      { id: 'b4u1-v12', k: 'mc', instr: 'Para terminar una conversación:', o: ['Great to meet you.', 'Are you from around here?', 'Excuse me…'], a: 'Great to meet you.', why: 'Es para terminar.' },
      { id: 'b4u1-v13', k: 'mc', q: '"Would you mind if I sit here?" Si te parece bien, dices…', o: ['No, go ahead.', 'Yes, I mind.', 'Yes, go ahead.'], a: 'No, go ahead.', why: 'No = no me molesta.' },
      { id: 'b4u1-v14', k: 'blank', q: 'So, what do you do for a ___?', a: ['living'], why: 'What do you do for a living? = ¿A qué te dedicas?' },
      { id: 'b4u1-v15', k: 'blank', q: "I'm a chef. — Oh, interesting! And what does that ___?", a: ['involve'], why: 'What does that involve? = ¿Y en qué consiste?' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1A ---------- */
U.pages.push({
  id: 'b4u1-ewb-1a', lesson: 'eWorkbook', skill: '1A · Language', title: 'Como en tu eWorkbook: 1A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 1), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Cuando tu primera nota en la plataforma fue baja, la nota de la actividad te lo dice.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: simple o continuo', note: 'Como en la plataforma (tu primera nota: 56%): elige la forma correcta.', items: [
      { id: 'b4u1-w001', k: 'drop', keepOrder: true, q: "Look! Ana ___ toward us. Let's say hi.", o: ["'s walking", 'walks'], a: "'s walking", why: 'Pasa ahora: continuo.' },
      { id: 'b4u1-w002', k: 'drop', keepOrder: true, q: "This soup ___ delicious. What's in it?", o: ['is tasting', 'tastes'], a: 'tastes', why: 'taste (sentido) es de estado.' },
      { id: 'b4u1-w003', k: 'drop', keepOrder: true, q: 'I think the new park is great, and my brother ___ with me.', o: ['is agreeing', 'agrees'], a: 'agrees', why: 'agree es de estado.' },
      { id: 'b4u1-w004', k: 'drop', keepOrder: true, q: 'How often ___ your grandparents?', o: ['are you visiting', 'do you visit'], a: 'do you visit', why: 'How often: rutina, presente simple.' },
      { id: 'b4u1-w005', k: 'drop', keepOrder: true, q: 'Hi, Marta! ___ the concert?', o: ['Are you enjoying', 'Do you enjoy'], a: 'Are you enjoying', why: 'Ahora mismo; enjoy sí va en continuo.' },
      { id: 'b4u1-w006', k: 'drop', keepOrder: true, q: 'Pablo is confused. He ___ the instructions.', o: ["isn't understanding", "doesn't understand"], a: "doesn't understand", why: 'understand es de estado.' },
      { id: 'b4u1-w007', k: 'drop', keepOrder: true, q: 'My sister ___ at a hotel in Panajachel this month.', o: ['is working', 'works'], a: 'is working', why: 'this month: algo temporal.' },
      { id: 'b4u1-w008', k: 'drop', keepOrder: true, q: "I'm sure these keys ___ to Diego.", o: ['are belonging', 'belong'], a: 'belong', why: 'belong es de estado.' }
    ]},
    { title: '1 · Grammar: ¿acción o estado?', note: 'Como en la plataforma: después de elegir la forma, di si el verbo es de acción (A) o de estado (S).', items: [
      { id: 'b4u1-w009', k: 'mc', keepOrder: true, q: 'Ana is walking toward us. → walk', o: ['A · action', 'S · state'], a: 'A · action', why: 'Caminar es una acción.' },
      { id: 'b4u1-w010', k: 'mc', keepOrder: true, q: 'This soup tastes delicious. → taste', o: ['A · action', 'S · state'], a: 'S · state', why: 'Un sentido: estado.' },
      { id: 'b4u1-w011', k: 'mc', keepOrder: true, q: 'My brother agrees with me. → agree', o: ['A · action', 'S · state'], a: 'S · state', why: 'Una opinión: estado.' },
      { id: 'b4u1-w012', k: 'mc', keepOrder: true, q: 'How often do you visit your grandparents? → visit', o: ['A · action', 'S · state'], a: 'A · action', why: 'Visitar es una acción.' },
      { id: 'b4u1-w013', k: 'mc', keepOrder: true, q: 'Are you enjoying the concert? → enjoy', o: ['A · action', 'S · state'], a: 'A · action', why: 'enjoy funciona como acción: va en continuo.' },
      { id: 'b4u1-w014', k: 'mc', keepOrder: true, q: "He doesn't understand the instructions. → understand", o: ['A · action', 'S · state'], a: 'S · state', why: 'Un pensamiento: estado.' },
      { id: 'b4u1-w015', k: 'mc', keepOrder: true, q: 'My sister is working at a hotel. → work', o: ['A · action', 'S · state'], a: 'A · action', why: 'Trabajar es una acción.' },
      { id: 'b4u1-w016', k: 'mc', keepOrder: true, q: 'These keys belong to Diego. → belong', o: ['A · action', 'S · state'], a: 'S · state', why: 'Posesión: estado.' }
    ]},
    { title: '2 · Grammar: completa con el cuadro', note: 'Como en la plataforma: presente simple o continuo de los verbos del cuadro. Dos verbos se usan dos veces.', bank: ['have', 'know', 'rain', 'think', 'use', 'wait'], items: [
      { id: 'b4u1-w017', k: 'blank', q: "Sorry, I can't talk now. I ___ lunch with my boss.", a: ["'m having", 'am having'], show: "'m having", why: 'have = comer, ahora: continuo.' },
      { id: 'b4u1-w018', k: 'blank', q: 'My cousin ___ three phones!', a: ['has'], why: 'have = tener: estado.' },
      { id: 'b4u1-w019', k: 'blank', q: 'I ___ this app is really useful.', a: ['think'], why: 'Una opinión: presente simple.' },
      { id: 'b4u1-w020', k: 'blank', q: 'Shh! I ___ about my answer.', a: ["'m thinking", 'am thinking'], show: "'m thinking", why: 'La acción de pensar ahora: continuo.' },
      { id: 'b4u1-w021', k: 'blank', q: 'Do you ___ where my charger is?', a: ['know'], why: 'know es de estado.' },
      { id: 'b4u1-w022', k: 'blank', q: 'It ___ a lot in Guatemala City between May and October.', a: ['rains'], why: 'Algo que pasa cada año: presente simple.' },
      { id: 'b4u1-w023', k: 'blank', q: 'My grandma ___ WhatsApp every day.', a: ['uses'], why: 'every day: presente simple.' },
      { id: 'b4u1-w024', k: 'blank', q: "I ___ for the bus. I'll be there in 20 minutes.", a: ["'m waiting", 'am waiting'], show: "'m waiting", why: 'Ahora: continuo.' }
    ]},
    { title: '3 · Pronunciation: ¿qué auxiliar va fuerte?', note: 'En la plataforma subrayas los auxiliares fuertes. Aquí escucha y elige; si el auxiliar va débil, elige "ninguno". Después repite.', items: [
      { id: 'b4u1-w025', k: 'mc', keepOrder: true, say: 'Sofía and Raúl are having a barbecue.', q: 'Sofía and Raúl are having a barbecue.', o: ['are', 'ninguno (va débil)'], a: 'ninguno (va débil)', why: 'Afirmativo: are va débil.' },
      { id: 'b4u1-w026', k: 'mc', keepOrder: true, say: 'Does your sister play the guitar?', q: 'Does your sister play the guitar?', o: ['Does', 'ninguno (va débil)'], a: 'ninguno (va débil)', why: 'En preguntas, does va débil.' },
      { id: 'b4u1-w027', k: 'mc', keepOrder: true, say: "Mateo isn't feeling well today.", q: "Mateo isn't feeling well today.", o: ["isn't", 'ninguno (va débil)'], a: "isn't", why: 'Negativo: fuerte.' },
      { id: 'b4u1-w028', k: 'mc', keepOrder: true, say: "My parents don't want to travel this year.", q: "My parents don't want to travel this year.", o: ["don't", 'ninguno (va débil)'], a: "don't", why: 'Negativo: fuerte.' },
      { id: 'b4u1-w029', k: 'mc', keepOrder: true, say: 'Lucía is studying medicine.', q: 'Lucía is studying medicine.', o: ['is', 'ninguno (va débil)'], a: 'ninguno (va débil)', why: 'Afirmativo: is va débil.' },
      { id: 'b4u1-w030', k: 'mc', keepOrder: true, say: "The kids aren't sleeping yet.", q: "The kids aren't sleeping yet.", o: ["aren't", 'ninguno (va débil)'], a: "aren't", why: 'Negativo: fuerte.' },
      { id: 'b4u1-w031', k: 'mc', keepOrder: true, say: "Pedro doesn't have a car.", q: "Pedro doesn't have a car.", o: ["doesn't", 'ninguno (va débil)'], a: "doesn't", why: 'Negativo: fuerte.' },
      { id: 'b4u1-w032', k: 'mc', keepOrder: true, say: 'Are you coming to the party?', q: 'Are you coming to the party?', o: ['Are', 'ninguno (va débil)'], a: 'ninguno (va débil)', why: 'En preguntas, are va débil.' }
    ]},
    { title: '4 · Vocabulary: une las dos partes', note: 'Como en la plataforma: une el principio con el final de cada oración.', items: [
      { id: 'b4u1-w033', k: 'match', pairs: [["It's rude to check", 'your phone at the dinner table.'], ['At the airport, I could access', 'the Internet for free.'], ['Hundreds of people commented', "on my cousin's wedding photo."]], why: 'check your phone · access the Internet · comment on.' },
      { id: 'b4u1-w034', k: 'match', pairs: [['My grandparents keep', 'in touch with friends by phone.'], ['We shared', 'some videos of the trip online.'], ['Can you give', 'me a call after class?']], why: 'keep in touch · share · give someone a call.' },
      { id: 'b4u1-w035', k: 'match', pairs: [['Many teenagers go', 'online to do their homework.'], ['When I get', 'an e-mail, my laptop beeps.']], why: 'go online · get an e-mail.' }
    ]},
    { title: '5 · Vocabulary: mi tía Rosa', note: 'Como en la plataforma: la primera letra ya está; escribe el resto. Las oraciones van en orden.', items: [
      { id: 'b4u1-w036', k: 'blank', q: 'My aunt Rosa is 70, but she loves technology. She g___ about 30 messages a day,', a: ['ets', 'gets'], show: 'gets', why: 'get a message = recibir.' },
      { id: 'b4u1-w037', k: 'blank', q: 'and she always r___ to them very quickly.', a: ['eplies', 'replies'], show: 'replies', why: 'reply to = responder.' },
      { id: 'b4u1-w038', k: 'blank', q: 'She prefers to s___ to people face-to-face,', a: ['peak', 'speak'], show: 'speak', why: 'speak to someone face-to-face.' },
      { id: 'b4u1-w039', k: 'blank', q: 'but her friends live far away, so she uses her p___ a lot.', a: ['hone', 'phone'], show: 'phone', why: 'phone = teléfono.' },
      { id: 'b4u1-w040', k: 'blank', q: 'She keeps in t___ with all her old friends from school.', a: ['ouch', 'touch'], show: 'touch', why: 'keep in touch with.' },
      { id: 'b4u1-w041', k: 'blank', q: 'Every morning, she c___ her Facebook page,', a: ['hecks', 'checks'], show: 'checks', why: 'check = revisar.' },
      { id: 'b4u1-w042', k: 'blank', q: 'and she s___ photos of her garden.', a: ['hares', 'shares'], show: 'shares', why: 'share = compartir.' },
      { id: 'b4u1-w043', k: 'blank', q: 'She often c___ on my posts, too!', a: ['omments', 'comments'], show: 'comments', why: 'comment on a post.' },
      { id: 'b4u1-w044', k: 'blank', q: "In her town, it isn't always easy to a___ the Internet,", a: ['ccess', 'access'], show: 'access', why: 'access the Internet.' },
      { id: 'b4u1-w045', k: 'blank', q: 'so on Sundays, I g___ her a call.', a: ['ive', 'give'], show: 'give', why: 'give someone a call.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1B ---------- */
U.pages.push({
  id: 'b4u1-ewb-1b', lesson: 'eWorkbook', skill: '1B · Skills', title: 'Como en tu eWorkbook: 1B',
  html: `<p class="lead">Un artículo con cuatro párrafos (A–D). Para las actividades 1 y 2, lee solo el título y la primera oración de cada párrafo, como en el skimming.</p>
<div class="reading paras">
  <div class="rtitle">How to survive the family group chat</div>
  <p><span class="en" data-n="A">Almost every family has one: the group chat. It's where your aunt sends "good morning" messages with pictures of flowers, your cousin shares jokes at midnight, and your grandfather posts the same video three times. If you have one, you know it can be both wonderful and exhausting.</span><span class="en" data-n="B">Group chats are actually a great way to keep in touch, especially when relatives live in different cities or countries. My uncle lives in Los Angeles, but thanks to the group, he knows about every birthday, every new baby and every soccer game. However, a group with 40 people can send hundreds of messages a day, and that's when the problems start.</span><span class="en" data-n="C">The first rule is simple: turn off the notifications. You don't need to read every message the moment it arrives. Check the group once or twice a day, reply to the important messages, and ignore the rest. Nobody will notice, and your phone will stop interrupting you every five minutes.</span><span class="en" data-n="D">Finally, remember that a group chat is not the place for serious arguments. Politics and family problems are much better discussed face-to-face or in a private call. In fact, many families have a second rule: no news, no politics, only photos and good wishes. It may sound boring, but it works.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿de qué trata?', note: 'Como en la plataforma: mira solo el título.', items: [
      { id: 'b4u1-w046', k: 'mc', q: 'Read the title. What will the article be about?', o: ['How to deal with a big family chat group.', 'How to repair a broken phone.', 'How to find a job online.'], a: 'How to deal with a big family chat group.', why: 'El título habla del chat familiar.' }
    ]},
    { title: '2 · Reading: ¿qué párrafo lo dice?', note: 'Como en la plataforma (tu primera nota: 25%): lee la primera oración de cada párrafo y elige A, B, C o D.', items: [
      { id: 'b4u1-w047', k: 'drop', keepOrder: true, q: "It's a good idea to silence the group. → ___", o: ['A', 'B', 'C', 'D'], a: 'C', why: 'C: "turn off the notifications".' },
      { id: 'b4u1-w048', k: 'drop', keepOrder: true, q: 'Serious conversations should happen in other places. → ___', o: ['A', 'B', 'C', 'D'], a: 'D', why: 'D: "not the place for serious arguments".' },
      { id: 'b4u1-w049', k: 'drop', keepOrder: true, q: 'Most families have a group like this. → ___', o: ['A', 'B', 'C', 'D'], a: 'A', why: 'A: "Almost every family has one".' },
      { id: 'b4u1-w050', k: 'drop', keepOrder: true, q: 'Group chats help relatives who live far away. → ___', o: ['A', 'B', 'C', 'D'], a: 'B', why: 'B: "a great way to keep in touch".' }
    ]},
    { title: '3 · Reading: ¿verdadero, falso o no lo dice?', note: 'Como en la plataforma (tu primera nota: 25%): ahora lee todo el texto con detalle.', items: [
      { id: 'b4u1-w051', k: 'mc', keepOrder: true, q: 'In the writer\'s family, the grandfather sometimes sends the same video more than once.', o: ['True', 'False', "Doesn't say"], a: 'True', why: 'A: "posts the same video three times".' },
      { id: 'b4u1-w052', k: 'mc', keepOrder: true, q: "The writer's uncle lives in Guatemala.", o: ['True', 'False', "Doesn't say"], a: 'False', why: 'Vive en Los Ángeles.' },
      { id: 'b4u1-w053', k: 'mc', keepOrder: true, q: 'The uncle visits the family every year.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'El texto no habla de visitas.' },
      { id: 'b4u1-w054', k: 'mc', keepOrder: true, q: 'A big group can send hundreds of messages a day.', o: ['True', 'False', "Doesn't say"], a: 'True', why: 'B: "hundreds of messages a day".' },
      { id: 'b4u1-w055', k: 'mc', keepOrder: true, q: 'The writer says you should read every message immediately.', o: ['True', 'False', "Doesn't say"], a: 'False', why: 'C: "You don\'t need to read every message the moment it arrives."' },
      { id: 'b4u1-w056', k: 'mc', keepOrder: true, q: "People will be angry if you don't reply to everything.", o: ['True', 'False', "Doesn't say"], a: 'False', why: 'C: "Nobody will notice".' },
      { id: 'b4u1-w057', k: 'mc', keepOrder: true, q: "The writer's family argues about politics in the group.", o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'No dice qué pasa en su familia.' },
      { id: 'b4u1-w058', k: 'mc', keepOrder: true, q: "Some families don't allow political messages in their group.", o: ['True', 'False', "Doesn't say"], a: 'True', why: 'D: "no news, no politics".' }
    ]},
    { title: '4 · Reading: actually, in fact', note: 'En la plataforma escribes tus propias ideas. Aquí elige el final lógico; después escribe tu propia versión en el cuaderno.', items: [
      { id: 'b4u1-w059', k: 'mc', q: 'I thought the test was on Friday, but, actually, ___', o: ['it was on Thursday.', 'it was on Friday.', 'I studied a lot.'], a: 'it was on Thursday.', why: 'actually: algo distinto de lo que creías.' },
      { id: 'b4u1-w060', k: 'mc', q: "Marta told everyone she was a doctor, but she's actually ___", o: ['a nurse.', 'a doctor.', 'very kind.'], a: 'a nurse.', why: 'La realidad es otra.' },
      { id: 'b4u1-w061', k: 'mc', q: "Our house doesn't have a garden. In fact, ___", o: ["it doesn't even have a balcony.", 'it has a big garden.', 'I like gardens.'], a: "it doesn't even have a balcony.", why: 'in fact agrega algo más fuerte.' },
      { id: 'b4u1-w062', k: 'mc', q: 'I thought all sharks were dangerous, but, in fact, ___', o: ["most sharks don't attack people.", 'they are very dangerous.', 'they live in the sea.'], a: "most sharks don't attack people.", why: 'Lo contrario de lo que pensabas.' },
      { id: 'b4u1-w063', k: 'mc', q: "I didn't expect many people at my party, but, in fact, ___", o: ['more than 50 people came.', 'only three people came.', 'it was on Saturday.'], a: 'more than 50 people came.', why: 'Algo inesperado.' },
      { id: 'b4u1-w064', k: 'mc', q: 'The doctor thought my arm was broken, but, actually, ___', o: ['it was nothing serious.', 'it was broken.', 'he was a good doctor.'], a: 'it was nothing serious.', why: 'Lo contrario de lo esperado.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1C ---------- */
U.pages.push({
  id: 'b4u1-ewb-1c', lesson: 'eWorkbook', skill: '1C · Language', title: 'Como en tu eWorkbook: 1C',
  html: `<p class="lead">Formas de pregunta, entonación y <i>say, tell, speak, talk</i>, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: completa la pregunta', note: 'Como en la plataforma: completa con las palabras del cuadro.', bank: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], items: [
      { id: 'b4u1-w065', k: 'drop', keepOrder: true, q: '___ you go to the concert last night?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'Did', why: 'last night: did.' },
      { id: 'b4u1-w066', k: 'drop', keepOrder: true, q: '___ your sister live near here?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'Does', why: 'Presente, she: does.' },
      { id: 'b4u1-w067', k: 'drop', keepOrder: true, q: '___ time does the bank close?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'What', why: 'What time…?' },
      { id: 'b4u1-w068', k: 'drop', keepOrder: true, q: '___ you tired? You look sleepy.', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'Are', why: 'be + adjetivo: Are you tired?' },
      { id: 'b4u1-w069', k: 'drop', keepOrder: true, q: '___ he finished his homework yet?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'Has', why: 'Presente perfecto: has + participio.' },
      { id: 'b4u1-w070', k: 'drop', keepOrder: true, q: '___ you help me with this box?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'Can', why: 'Pedir ayuda: Can you…?' },
      { id: 'b4u1-w071', k: 'drop', keepOrder: true, q: '___ did you start learning English?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'When', why: 'When = cuándo.' },
      { id: 'b4u1-w072', k: 'drop', keepOrder: true, q: '___ cousins do you have?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'How many', why: 'How many + plural.' },
      { id: 'b4u1-w073', k: 'drop', keepOrder: true, q: '___ told you about the party?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'Who', why: 'Pregunta de sujeto: Who told you…?' },
      { id: 'b4u1-w074', k: 'drop', keepOrder: true, q: '___ are you laughing?', o: ['Are', 'Can', 'Did', 'Does', 'Has', 'How many', 'What', 'When', 'Who', 'Why'], a: 'Why', why: 'Why = por qué.' }
    ]},
    { title: '2 · Grammar: escribe la pregunta', note: 'Como en la plataforma: escribe la pregunta que va con la respuesta. Usa el verbo de la respuesta y empieza con la palabra entre paréntesis.', items: [
      { id: 'b4u1-w075', k: 'write', q: '(Where) → Luis works at a bank downtown.', a: ['Where does Luis work'], show: 'Where does Luis work?', why: 'Objeto: does + sujeto + verbo.' },
      { id: 'b4u1-w076', k: 'write', q: '(What) → She bought a new laptop.', a: ['What did she buy'], show: 'What did she buy?', why: 'Objeto en pasado: did + sujeto + verbo.' },
      { id: 'b4u1-w077', k: 'write', q: '(Who) → María called me last night.', a: ['Who called you last night', 'Who called you'], show: 'Who called you last night?', why: 'Sujeto: Who + called, sin did.' },
      { id: 'b4u1-w078', k: 'write', q: '(Can) → Yes, Pedro can speak French.', a: ['Can Pedro speak French'], show: 'Can Pedro speak French?', why: 'can + sujeto + verbo.' },
      { id: 'b4u1-w079', k: 'write', q: "(Have) → Yes, I've seen that movie.", a: ['Have you seen that movie'], show: 'Have you seen that movie?', why: 'have + sujeto + participio.' },
      { id: 'b4u1-w080', k: 'write', q: "(Who) → I'm waiting for my brother.", a: ['Who are you waiting for'], show: 'Who are you waiting for?', why: 'La preposición va al final.' },
      { id: 'b4u1-w081', k: 'write', q: '(What) → Something strange happened at school today.', a: ['What happened at school today', 'What happened at school', 'What happened today', 'What happened'], show: 'What happened at school today?', why: 'Sujeto: What happened…?' },
      { id: 'b4u1-w082', k: 'write', q: '(When) → We met in 2019.', a: ['When did you meet'], show: 'When did you meet?', why: 'Objeto en pasado: did.' },
      { id: 'b4u1-w083', k: 'write', q: '(How long) → It took me two hours to get here.', a: ['How long did it take you to get here', 'How long did it take you'], show: 'How long did it take you to get here?', why: 'How long + did + it + take…?' },
      { id: 'b4u1-w084', k: 'write', q: '(Why) → She was crying because she lost her dog.', a: ['Why was she crying'], show: 'Why was she crying?', why: 'was + sujeto + -ing.' }
    ]},
    { title: '3 · Pronunciation: ¿sube o baja?', note: 'Como en la plataforma (tu primera nota: 50%): escucha y decide; después repite.', items: [
      { id: 'b4u1-w085', k: 'mc', keepOrder: true, say: 'Do you like spicy food?', q: 'Do you like spicy food?', o: ['⤴ Sube', '⤵ Baja'], a: '⤴ Sube', why: 'Sí o no: sube.' },
      { id: 'b4u1-w086', k: 'mc', keepOrder: true, say: 'Is Ana coming to the meeting?', q: 'Is Ana coming to the meeting?', o: ['⤴ Sube', '⤵ Baja'], a: '⤴ Sube', why: 'Sí o no: sube.' },
      { id: 'b4u1-w087', k: 'mc', keepOrder: true, say: 'How many cousins do you have?', q: 'How many cousins do you have?', o: ['⤴ Sube', '⤵ Baja'], a: '⤵ Baja', why: 'Con palabra interrogativa: baja.' },
      { id: 'b4u1-w088', k: 'mc', keepOrder: true, say: 'Why is the store closed?', q: 'Why is the store closed?', o: ['⤴ Sube', '⤵ Baja'], a: '⤵ Baja', why: 'Con palabra interrogativa: baja.' },
      { id: 'b4u1-w089', k: 'mc', keepOrder: true, say: 'Is this your bag?', q: 'Is this your bag?', o: ['⤴ Sube', '⤵ Baja'], a: '⤴ Sube', why: 'Sí o no: sube.' },
      { id: 'b4u1-w090', k: 'mc', keepOrder: true, say: 'Where does your family come from?', q: 'Where does your family come from?', o: ['⤴ Sube', '⤵ Baja'], a: '⤵ Baja', why: 'Con palabra interrogativa: baja.' },
      { id: 'b4u1-w091', k: 'mc', keepOrder: true, say: 'Which song do you prefer?', q: 'Which song do you prefer?', o: ['⤴ Sube', '⤵ Baja'], a: '⤵ Baja', why: 'Con palabra interrogativa: baja.' },
      { id: 'b4u1-w092', k: 'mc', keepOrder: true, say: 'Can you swim?', q: 'Can you swim?', o: ['⤴ Sube', '⤵ Baja'], a: '⤴ Sube', why: 'Sí o no: sube.' }
    ]},
    { title: '4 · Vocabulary: say, tell, speak o talk', note: 'Como en la plataforma: escribe el verbo que va con cada frase.', items: [
      { id: 'b4u1-w093', k: 'blank', q: '___ Kaqchikel', a: ['speak'], why: 'speak + idioma.' },
      { id: 'b4u1-w094', k: 'blank', q: '___ hello to the neighbors', a: ['say'], why: 'say hello.' },
      { id: 'b4u1-w095', k: 'blank', q: '___ a joke', a: ['tell'], why: 'tell a joke.' },
      { id: 'b4u1-w096', k: 'blank', q: '___ more loudly', a: ['speak', 'talk'], show: 'speak / talk', why: 'speak o talk + loudly.' },
      { id: 'b4u1-w097', k: 'blank', q: '___ thanks', a: ['say'], why: 'say thanks.' },
      { id: 'b4u1-w098', k: 'blank', q: '___ your kids a story', a: ['tell'], why: 'tell someone a story.' },
      { id: 'b4u1-w099', k: 'blank', q: '___ to your boss about a problem', a: ['speak', 'talk'], show: 'speak / talk', why: 'speak o talk to someone about something.' },
      { id: 'b4u1-w100', k: 'blank', q: '___ a lie', a: ['tell'], why: 'tell a lie.' },
      { id: 'b4u1-w101', k: 'blank', q: '___ that you are tired', a: ['say'], why: 'say + algo.' },
      { id: 'b4u1-w102', k: 'blank', q: '___ congratulations', a: ['say'], why: 'say congratulations.' },
      { id: 'b4u1-w103', k: 'blank', q: '___ your friend a secret', a: ['tell'], why: 'tell someone a secret.' },
      { id: 'b4u1-w104', k: 'blank', q: '___ something in English', a: ['say'], why: 'say something.' }
    ]},
    { title: '5 · Vocabulary: en pasado', note: 'Como en la plataforma: escribe el pasado de say, tell o speak.', items: [
      { id: 'b4u1-w105', k: 'blank', q: 'My grandma ___ me a story about her village.', a: ['told'], why: 'tell someone a story → told.' },
      { id: 'b4u1-w106', k: 'blank', q: 'Everyone ___ "Happy birthday!" when I arrived.', a: ['said'], why: 'say + palabras → said.' },
      { id: 'b4u1-w107', k: 'blank', q: "The teacher ___ so fast that I didn't understand.", a: ['spoke'], why: 'speak fast → spoke.' },
      { id: 'b4u1-w108', k: 'blank', q: 'Ana ___ me she was moving to Xela.', a: ['told'], why: 'tell + persona → told.' },
      { id: 'b4u1-w109', k: 'blank', q: 'I ___ sorry, but she was still angry.', a: ['said'], why: 'say sorry → said.' },
      { id: 'b4u1-w110', k: 'blank', q: 'We ___ Spanish at home when I was a kid.', a: ['spoke'], why: 'speak + idioma → spoke.' },
      { id: 'b4u1-w111', k: 'blank', q: 'Who ___ you the news?', a: ['told'], why: 'tell + persona → told.' },
      { id: 'b4u1-w112', k: 'blank', q: 'The manager ___ to all the employees about the new rules.', a: ['spoke'], why: 'speak to someone about → spoke.' },
      { id: 'b4u1-w113', k: 'blank', q: 'He ___ that the restaurant opens at nine.', a: ['said'], why: 'say that… → said.' },
      { id: 'b4u1-w114', k: 'blank', q: 'I hope Marco ___ his parents the truth.', a: ['told'], why: 'tell the truth → told.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1D ---------- */
U.pages.push({
  id: 'b4u1-ewb-1d', lesson: 'eWorkbook', skill: '1D · Skills', title: 'Como en tu eWorkbook: 1D',
  html: `<p class="lead">Diego, Valeria y Sofía se conocen en una boda. Las actividades 1–3 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ¿qué frases oyes?', note: 'Como en la plataforma: escucha y marca las frases que dicen.', audio: { label: 'At the wedding', say: ['Excuse me, is anyone sitting here?', 'No, go ahead.', "Thanks. I don't think we know each other. I'm Diego.", "Hi, Diego. I'm Valeria. I'm a friend of the bride. We went to school together.", "Oh, nice! I'm the groom's cousin. So, are you from around here?", "No, I'm from Cobán. But I moved to the city last year for work.", 'I love Cobán! So, what do you do for a living?', "I'm a nurse. I work at a hospital in Zone 1.", 'Wow. And what does that involve?', "I take care of children. They're my favorite patients!", "Hi! Sorry to interrupt. Valeria, they're taking photos of the bride's friends.", 'Oh, OK! Diego, this is my friend Sofía.', 'Great to meet you, Sofía. Are you having a good time?', "Yes, I am. The food's amazing! But I have a flight at six tomorrow, so I can't stay long.", 'Oh, no! Well, have a great trip. And nice talking to you, Valeria.'] }, items: [
      { id: 'b4u1-w115', k: 'check', q: 'Which phrases do you hear? (1)', o: ['Is anyone sitting here?', "I don't think we know each other.", "Beautiful day, isn't it?", "I'm a friend of the bride.", 'Are you from around here?', 'Would you mind if I sit here?'], a: ['Is anyone sitting here?', "I don't think we know each other.", "I'm a friend of the bride.", 'Are you from around here?'], why: 'No dicen "Beautiful day" ni "Would you mind".' },
      { id: 'b4u1-w116', k: 'check', q: 'Which phrases do you hear? (2)', o: ['So, what do you do for a living?', 'And what does that involve?', 'I love your dress. Is it new?', 'Are you having a good time?', 'Great to meet you.', 'Nice talking to you.', 'Have a nice evening.'], a: ['So, what do you do for a living?', 'And what does that involve?', 'Are you having a good time?', 'Great to meet you.', 'Nice talking to you.'], why: 'No dicen "I love your dress" ni "Have a nice evening".' }
    ]},
    { title: '2 · Speaking: ¿empezar, preguntar o terminar?', note: 'Como en la plataforma (tu primera nota: 22%): S si sirve para empezar, A para preguntar por la persona o la situación, E para terminar.', items: [
      { id: 'b4u1-w117', k: 'mc', keepOrder: true, q: 'Is anyone sitting here?', o: ['S · start', 'A · ask', 'E · end'], a: 'S · start', why: 'Abre la conversación.' },
      { id: 'b4u1-w118', k: 'mc', keepOrder: true, q: "I don't think we know each other.", o: ['S · start', 'A · ask', 'E · end'], a: 'S · start', why: 'Sirve para presentarse.' },
      { id: 'b4u1-w119', k: 'mc', keepOrder: true, q: "I'm a friend of the bride.", o: ['S · start', 'A · ask', 'E · end'], a: 'S · start', why: 'Explica quién eres al empezar.' },
      { id: 'b4u1-w120', k: 'mc', keepOrder: true, q: 'Are you from around here?', o: ['S · start', 'A · ask', 'E · end'], a: 'A · ask', why: 'Pregunta por la persona.' },
      { id: 'b4u1-w121', k: 'mc', keepOrder: true, q: 'So, what do you do for a living?', o: ['S · start', 'A · ask', 'E · end'], a: 'A · ask', why: 'Pregunta por su trabajo.' },
      { id: 'b4u1-w122', k: 'mc', keepOrder: true, q: 'And what does that involve?', o: ['S · start', 'A · ask', 'E · end'], a: 'A · ask', why: 'Pide más información.' },
      { id: 'b4u1-w123', k: 'mc', keepOrder: true, q: 'Are you having a good time?', o: ['S · start', 'A · ask', 'E · end'], a: 'A · ask', why: 'Pregunta por la situación.' },
      { id: 'b4u1-w124', k: 'mc', keepOrder: true, q: 'Great to meet you.', o: ['S · start', 'A · ask', 'E · end'], a: 'E · end', why: 'Está en la columna de terminar (SB p.10).' },
      { id: 'b4u1-w125', k: 'mc', keepOrder: true, q: 'Nice talking to you.', o: ['S · start', 'A · ask', 'E · end'], a: 'E · end', why: 'Cierra la conversación.' }
    ]},
    { title: '3 · Speaking: respuesta e información extra', note: 'Como en la plataforma (tu primera nota: 20%): escucha otra vez. Para cada pregunta, elige la respuesta principal (main) y la información extra (extra).', items: [
      { id: 'b4u1-w126', k: 'drop', q: 'Are you from around here? → main: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: "No, I'm from Cobán.", why: 'Responde la pregunta.' },
      { id: 'b4u1-w127', k: 'drop', q: 'Are you from around here? → extra: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: 'I moved to the city last year for work.', why: 'Agrega por qué está en la ciudad.' },
      { id: 'b4u1-w128', k: 'drop', q: 'What do you do for a living? → main: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: "I'm a nurse.", why: 'Responde la pregunta.' },
      { id: 'b4u1-w129', k: 'drop', q: 'What do you do for a living? → extra: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: 'I work at a hospital in Zone 1.', why: 'Agrega dónde trabaja.' },
      { id: 'b4u1-w130', k: 'drop', q: 'And what does that involve? → main: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: 'I take care of children.', why: 'Responde la pregunta.' },
      { id: 'b4u1-w131', k: 'drop', q: 'And what does that involve? → extra: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: "They're my favorite patients!", why: 'Agrega lo que siente.' },
      { id: 'b4u1-w132', k: 'drop', q: 'Are you having a good time? → main: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: 'Yes, I am.', why: 'Responde la pregunta.' },
      { id: 'b4u1-w133', k: 'drop', q: 'Are you having a good time? → extra: ___', o: ["No, I'm from Cobán.", "I'm a nurse.", 'I take care of children.', 'Yes, I am.', 'I moved to the city last year for work.', 'I work at a hospital in Zone 1.', "They're my favorite patients!", "The food's amazing!"], a: "The food's amazing!", why: 'Agrega un comentario.' }
    ]},
    { title: '4 · Speaking: sigue la conversación', note: 'En la plataforma escribes tus propias ideas. Aquí elige la mejor opción; después inventa la tuya y dila en voz alta.', items: [
      { id: 'b4u1-w134', k: 'mc', q: 'A: I like your bike. Is it new? B: Yes, it is. ___', o: ['My dad gave it to me for my birthday.', 'Yes.', 'OK, bye.'], a: 'My dad gave it to me for my birthday.', why: 'Da información extra.' },
      { id: 'b4u1-w135', k: 'mc', q: 'B: My dad gave it to me for my birthday. A: ___', o: ["That's so nice! It looks really fast.", 'OK.', 'Is it new?'], a: "That's so nice! It looks really fast.", why: 'Comentario positivo.' },
      { id: 'b4u1-w136', k: 'mc', q: 'A: Do you enjoy reggaeton? B: Not really, to be honest. ___', o: ['I prefer rock. I play the drums in a band.', 'No.', "I don't know."], a: 'I prefer rock. I play the drums in a band.', why: 'Da información extra.' },
      { id: 'b4u1-w137', k: 'mc', q: 'A: Where do you work? B: I work downtown. ___', o: ["I'm a cashier at a bank on Sixth Avenue.", 'Downtown.', 'Yes.'], a: "I'm a cashier at a bank on Sixth Avenue.", why: 'Da información extra.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 1 ---------- */
U.pages.push({
  id: 'b4u1-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 1', title: 'Como en tu eWorkbook: Review 1',
  html: `<p class="lead">Un programa de radio sobre las llamadas telefónicas. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: la idea principal', note: 'Como en la plataforma (tu primera nota: 50%): escucha y elige la mejor opción.', audio: { label: "Radio show: Connected", say: ["Welcome back to Connected. Today I'm talking to Marta Solís, who studies how young people communicate. Marta, when did you last make a phone call?", "This morning! I called my mother. But I know I'm unusual. In a survey we did at a university in Guatemala City, only fifteen percent of students said they make a phone call every day.", "Only fifteen percent? That's surprising. So how do they communicate?", "Mostly with messages and voice notes. Many students told us that phone calls make them nervous. With a message, you have time to think about what you want to say.", "I have to say, I'm the same. I send voice notes all the time.", "Voice notes are fine, but a real conversation is different. You can hear the other person's reaction, and you can laugh together. Our study found that students who talk on the phone with friends feel less lonely.", "So what's your advice?", "Make one phone call a week to someone you care about, just to chat. No reason, no plans.", "Well, I'm going to call my brother after the show. Thanks, Marta."] }, items: [
      { id: 'b4u1-w138', k: 'mc', q: 'Marta thinks young people should ___', o: ['make more phone calls.', 'send more voice notes.', 'stop using their phones.'], a: 'make more phone calls.', why: 'Su consejo: una llamada a la semana.' },
      { id: 'b4u1-w139', k: 'mc', q: 'Marta believes phone calls can help people ___', o: ['feel less lonely.', 'study more.', 'save money.'], a: 'feel less lonely.', why: '"feel less lonely".' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma (tu primera nota: 33%): escucha otra vez.', items: [
      { id: 'b4u1-w140', k: 'mc', q: 'When did Marta last make a phone call?', o: ['this morning', 'last night', 'last week'], a: 'this morning', why: '"This morning!"' },
      { id: 'b4u1-w141', k: 'mc', q: 'Who did she call?', o: ['her mother', 'her brother', 'a student'], a: 'her mother', why: '"I called my mother."' },
      { id: 'b4u1-w142', k: 'mc', q: 'How many students make a phone call every day?', o: ['fifteen percent', 'fifty percent', 'five percent'], a: 'fifteen percent', why: '"only fifteen percent".' },
      { id: 'b4u1-w143', k: 'mc', q: 'Why do many students prefer messages?', o: ['They have time to think.', 'Messages are cheaper.', 'Their phones are old.'], a: 'They have time to think.', why: '"you have time to think about what you want to say".' },
      { id: 'b4u1-w144', k: 'mc', q: 'The host ___', o: ['sends a lot of voice notes.', 'never sends voice notes.', 'hates phone calls.'], a: 'sends a lot of voice notes.', why: '"I send voice notes all the time."' },
      { id: 'b4u1-w145', k: 'mc', q: 'At the end, the host says he is going to ___', o: ['call his brother.', 'send a voice note.', 'write a letter.'], a: 'call his brother.', why: '"I\'m going to call my brother".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 1 (lectura) ---------- */
U.pages.push({
  id: 'b4u1-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 1', title: 'Como en tu eWorkbook: Review 1 (lectura)',
  html: `<p class="lead">Lee el blog de Lucía y su reto del mes.</p>
<div class="reading paras">
  <div class="rtitle">My 30-day challenge: one real conversation a day</div>
  <p><span class="en" data-n="1">Every month, I give myself a new challenge and write about it here. Last month's challenge was simple, but it wasn't easy: have one real, face-to-face conversation every day with someone I don't know well. No phones, no messages – just talking.</span><span class="en" data-n="2">I'm a shy person, so the first week was hard. On day one, I said hello to the woman who sells tortillas on my street. I've bought tortillas from her for three years, but I didn't know her name! It's Doña Carmen, and she told me that she has eleven grandchildren.</span><span class="en" data-n="3">By the second week, it was getting easier. I talked to a bus driver about soccer, and an old man in the park told me a funny story about the day he met his wife. I also spoke to my neighbor for the first time. We're having coffee together next Saturday.</span><span class="en" data-n="4">What did I learn? Most people are happy to chat if you're friendly and you ask good questions. I also learned to listen more and to stop checking my phone when someone is speaking. My friends say I'm a better listener now, and, actually, I think they're right.</span><span class="en" data-n="5">I didn't tell anyone about my challenge until the end of the month. When I told my sister, she laughed and said, "So that's why you know everybody in the neighborhood now!"</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma (tu primera nota: 0%): elige el mejor resumen del reto.', items: [
      { id: 'b4u1-w146', k: 'mc', q: "Which is the best summary of Lucía's challenge?", o: ['She talked to someone new every day and learned a lot.', 'She stopped using her phone for a month.', 'She wrote a story about her neighborhood.'], a: 'She talked to someone new every day and learned a lot.', why: 'Es el reto y lo que aprendió.' }
    ]},
    { title: '2 · Reading: ¿verdadero, falso o no lo dice?', note: 'Como en la plataforma (tu primera nota: 30%): elige True, False o Doesn\'t say.', items: [
      { id: 'b4u1-w147', k: 'mc', keepOrder: true, q: 'Lucía writes about a new challenge every month.', o: ['True', 'False', "Doesn't say"], a: 'True', why: 'Párrafo 1.' },
      { id: 'b4u1-w148', k: 'mc', keepOrder: true, q: 'She is a very outgoing person.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"I\'m a shy person".' },
      { id: 'b4u1-w149', k: 'mc', keepOrder: true, q: "She knew the tortilla seller's name before the challenge.", o: ['True', 'False', "Doesn't say"], a: 'False', why: '"I didn\'t know her name!"' },
      { id: 'b4u1-w150', k: 'mc', keepOrder: true, q: 'Doña Carmen has eleven grandchildren.', o: ['True', 'False', "Doesn't say"], a: 'True', why: 'Párrafo 2.' },
      { id: 'b4u1-w151', k: 'mc', keepOrder: true, q: 'The bus driver likes the same soccer team as Lucía.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'Solo dice que hablaron de fútbol.' },
      { id: 'b4u1-w152', k: 'mc', keepOrder: true, q: 'The old man told her a sad story.', o: ['True', 'False', "Doesn't say"], a: 'False', why: 'Fue una historia divertida: "a funny story".' },
      { id: 'b4u1-w153', k: 'mc', keepOrder: true, q: 'Lucía and her neighbor are going to have coffee together.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"We\'re having coffee together next Saturday."' },
      { id: 'b4u1-w154', k: 'mc', keepOrder: true, q: "Lucía thinks most people don't want to talk to strangers.", o: ['True', 'False', "Doesn't say"], a: 'False', why: '"Most people are happy to chat".' },
      { id: 'b4u1-w155', k: 'mc', keepOrder: true, q: 'Her friends think she listens better now.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"My friends say I\'m a better listener now".' },
      { id: 'b4u1-w156', k: 'mc', keepOrder: true, q: 'Her sister did the same challenge.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'El texto no lo dice.' }
    ]},
    { title: '3 · Reading: los verbos del texto', note: 'En la plataforma buscas en el texto los ejemplos de un verbo. Aquí elige el verbo que usa Lucía en cada frase.', items: [
      { id: 'b4u1-w157', k: 'drop', keepOrder: true, q: 'On day one, I ___ hello to the woman who sells tortillas.', o: ['said', 'told', 'talked'], a: 'said', why: 'say hello → said.' },
      { id: 'b4u1-w158', k: 'drop', keepOrder: true, q: 'She ___ me that she has eleven grandchildren.', o: ['said', 'told', 'talked'], a: 'told', why: 'tell + persona → told.' },
      { id: 'b4u1-w159', k: 'drop', keepOrder: true, q: 'I ___ to a bus driver about soccer.', o: ['said', 'told', 'talked'], a: 'talked', why: 'talk to someone about → talked.' },
      { id: 'b4u1-w160', k: 'drop', keepOrder: true, q: 'An old man in the park ___ me a funny story.', o: ['said', 'told', 'spoke'], a: 'told', why: 'tell someone a story → told.' },
      { id: 'b4u1-w161', k: 'drop', keepOrder: true, q: 'I also ___ to my neighbor for the first time.', o: ['said', 'told', 'spoke'], a: 'spoke', why: 'speak to someone → spoke.' },
      { id: 'b4u1-w162', k: 'drop', keepOrder: true, q: 'When I ___ my sister, she laughed.', o: ['said', 'told', 'spoke'], a: 'told', why: 'tell + persona → told.' },
      { id: 'b4u1-w163', k: 'drop', keepOrder: true, q: 'She laughed and ___, "So that\'s why you know everybody!"', o: ['said', 'told', 'spoke'], a: 'said', why: 'say + palabras → said.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u1-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.4 · 1A</td><td>1, 3A, 3B</td><td>comunicación; lectura sobre encuestas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.92 · Vocabulary practice 1A</td><td>1, 2</td><td>frases de comunicación</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.5 · 1A</td><td>5A, 5B, 6, 8A</td><td>presente simple y continuo; verbos de estado</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.76 · Grammar practice 1A</td><td>1, 2, 3</td><td>presente simple y continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.5 · 1A</td><td>9</td><td>el cuestionario "How do you communicate?"</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.6–7 · 1B</td><td>2, 3, 4, 5, 6</td><td>skimming; actually, in fact</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.8 · 1C</td><td>2A, 3, 4A, 4B</td><td>el quiz; orden de las preguntas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.92 · Vocabulary practice 1C</td><td>1, 2, 3</td><td>say, tell, speak, talk</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.9 · 1C</td><td>6, 8A, 9</td><td>preguntas de sujeto; auxiliares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.77 · Grammar practice 1C</td><td>1, 2, 3</td><td>formas de pregunta</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.10–11 · 1D</td><td>1A, 4, 6, 7</td><td>small talk; mantener la conversación</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.122 · 1A</td><td>1, 2, 3, 4</td><td>los presentes; comunicación</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.123 · 1B</td><td>1, 2, 3, 4</td><td>skimming; actually, in fact</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.124 · 1C</td><td>1, 2, 3, 4</td><td>preguntas; say, tell, speak, talk</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.125 · 1D</td><td>2, 4</td><td>small talk; información extra</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.126–127</td><td>Review and Practice 1</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.5, ejercicio 7 (pista 1.3); SB p.8, ejercicio 2B (1.5); SB p.9, ejercicios 5 y 7 (1.6 y 1.8); SB p.10–11, ejercicios 2, 3, 5 y 6 (Learning Curve, 1.9 y 1.10); WB p.122 ej. 5, p.124 ej. 5 y p.125 ej. 1 y 3.</li>
  <li><b>Communication practice</b> (SB p.106, p.113 y p.116) y las actividades en pareja.</li>
  <li><b>SB p.20–21</b> (Review and Practice de las unidades 1 y 2): déjalo para cuando termines la Unidad 2.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u1-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Comunicación</b></td><td>get a message · reply to · give someone a call · comment on · keep in touch with · face-to-face</td></tr>
    <tr><td><b>Los presentes</b></td><td>simple: rutinas y verdades · continuo: ahora y temporal</td></tr>
    <tr><td><b>Verbos de estado</b></td><td>like, need, know, understand, agree, belong, own, seem… sin continuo</td></tr>
    <tr><td><b>Skimming</b></td><td>título e imágenes · primer párrafo · primera oración de cada párrafo</td></tr>
    <tr><td><b>Sorpresa</b></td><td>actually · in fact (≠ "actualmente")</td></tr>
    <tr><td><b>say / tell</b></td><td>tell + persona · say hello, sorry, thanks · speak a language</td></tr>
    <tr><td><b>Preguntas</b></td><td>objeto: Who did you call? · sujeto: Who called you? · preposición al final</td></tr>
    <tr><td><b>Small talk</b></td><td>Is anyone sitting here? · What do you do for a living? · Nice talking to you.</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 2, <i>Tell me a story</i>, trae los tiempos narrativos, <i>used to</i> y <i>usually</i>, los adjetivos con <i>-ed</i> e <i>-ing</i>, los <i>phrasal verbs</i>, escuchar la idea principal, unir consonantes y vocales, y cómo hacer interesante una narración con conectores de tiempo.</p>
<button class="cta next-unit" type="button" data-goto="b4u2-inicio">Ir a la Unidad 2</button>`,
  checklist: [
    'Uso frases de comunicación: reply to, comment on, keep in touch with.',
    'Elijo entre presente simple (rutinas) y continuo (ahora, temporal).',
    'No pongo en continuo los verbos de estado: I need, I understand, I agree.',
    'Distingo I think (opinión) de I\'m thinking (la acción de pensar).',
    'Hago skimming: título, primer párrafo y primeras oraciones.',
    'Uso actually e in fact para algo sorprendente, y no los confundo con "actualmente".',
    'Elijo bien entre say, tell, speak y talk.',
    'Hago preguntas de sujeto sin did: Who called you? What happened?',
    'Pongo la preposición al final: Who are you talking to?',
    'Subo la voz en preguntas de sí o no y la bajo en las de palabra interrogativa.',
    'Empiezo, sigo y termino una conversación con alguien que no conozco.'
  ]
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
