/* =========================================================
   Libro 2 · Unidad 6 · Stories and pictures
   Student's Book p.48–55 (Review 5–6: p.56–57) · Workbook p.152–157
   ========================================================= */
(function(){
var U = { n: 6, title: 'Stories and pictures', es: 'Historias e imágenes', color: '#38AE5E', sb: 'p.48–57', wb: 'p.152–157', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u6-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Esta unidad es para contar historias: lo que pasó, cuándo, en qué orden y cómo te sentiste. Repasas el pasado del Libro 1 y agregas los adjetivos con <i>-ed</i> e <i>-ing</i>, más etapas de la vida, todas las formas de pregunta y cómo mostrar interés cuando alguien te cuenta algo.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Pasado simple y expresiones de tiempo (repaso)</li><li>Las formas de pregunta</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Adjetivos con -ed / -ing</li><li>Etapas de la vida (2)</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>La terminación -ed (repaso)</li><li>La entonación de las preguntas (repaso)</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Abordar un texto (repaso)</li><li>Secuenciadores</li><li>Contar una historia personal</li><li>Mostrar interés</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">6A</span><span class="lt"><b>That's me in the photo!</b><span>¡Ese soy yo en la foto!</span></span><span class="lp">SB p.48</span></div>
    <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Party like it's 1829</b><span>De fiesta como en 1829</span></span><span class="lp">SB p.50</span></div>
    <div class="lesson"><span class="lc">6C</span><span class="lt"><b>Behind the camera</b><span>Detrás de la cámara</span></span><span class="lp">SB p.52</span></div>
    <div class="lesson"><span class="lc">6D</span><span class="lt"><b>That reminds me of…</b><span>Eso me recuerda…</span></span><span class="lp">SB p.54</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Pasado simple</b> irregular (Libro 1, 8A), regular y expresiones de tiempo (Libro 1, 8C), y las <b>preguntas en pasado</b> (Libro 2, 1A).</li>
      <li><b>Abordar un texto</b> (Libro 1, 1B) y los <b>secuenciadores</b> (Libro 1, 8D).</li>
      <li><b>Etapas de la vida</b> (Libro 1, 8B) y la <b>entonación</b> de las preguntas (Libro 2, 1A).</li>
      <li><b>Mostrar comprensión</b> (Libro 2, 1D) y los adjetivos de opinión (Libro 2, 4B).</li>
    </ul>
  </div>`
});

/* ---------- 6A Pasado simple y expresiones de tiempo ---------- */
U.pages.push({
  id: 'b2u6-pasado', lesson: '6A', skill: 'Gramática', title: 'Pasado simple y expresiones de tiempo',
  html: `
<p class="lead">En 6A lees la historia de tres <i>selfies</i> famosas (SB p.48). El pasado simple es <b>repaso</b> del Libro 1 (8A y 8C) y del Libro 2 (1A). El cuadro Grammar (SB p.49) y Grammar practice (p.86) lo resumen así:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Regular</th><th>Irregular</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">She visited her aunt.</span></td><td><span class="en">She sent me a photo.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">She didn't visit her aunt.</span></td><td><span class="en">She didn't send me a photo.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">When did she visit her aunt?</span></td><td><span class="en">Why did she send it?</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">be y can (cuadro Look!, SB p.86)</div><p>No usan <i>did</i>: <span class="en">I wasn't at home.</span> · <span class="en">Were they happy?</span> · <span class="en">We couldn't sleep.</span> · <span class="en">Could you see the volcano?</span></p></div>
<h3>Expresiones de tiempo</h3>
<p>El cuadro Look! (SB p.49) dice que van <b>al principio o al final</b> de la oración, nunca en medio:</p>
<div class="pair"><span class="wrong"><span>We moved last year to Mixco.</span></span><span class="right">We moved to Mixco last year. / Last year, we moved to Mixco.</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Expresión</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td><b>at</b> + hora</td><td>at 7:30 · at noon</td></tr>
    <tr><td><b>on</b> + día, fecha, the weekend</td><td>on Monday · on May 3rd · on the weekend</td></tr>
    <tr><td><b>in</b> + estación, mes, año</td><td>in the summer · in April · in 2019</td></tr>
    <tr><td><b>last</b> + night, week, month, year</td><td>last night · last week</td></tr>
    <tr><td>tiempo + <b>ago</b></td><td>two days ago · ten years ago</td></tr>
    <tr><td><b>yesterday</b></td><td>yesterday · yesterday morning</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Pronunciación -ed (SB p.49, ejercicio 5) · Repaso del Libro 1, 8C</div>
  <p><b>/t/</b> <span class="en">worked · looked · watched</span><br><b>/d/</b> <span class="en">opened · climbed · traveled</span><br><b>/ɪd/</b> (sílaba extra, solo después de t o d) <span class="en">started · decided · wanted</span></p>
</div>`
});

/* ---------- 6A Adjetivos -ed / -ing ---------- */
U.pages.push({
  id: 'b2u6-ed-ing', lesson: '6A', skill: 'Vocabulario', title: 'Adjetivos con <i>-ed</i> y <i>-ing</i>',
  html: `
<p class="lead">En el texto de 6A aparecen <i>excited</i> y <i>exciting</i>, <i>bored</i> y <i>boring</i> (SB p.49, ejercicio 6). Vocabulary practice (SB p.102) da doce pares.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>-ed: cómo se siente una persona</th><th>-ing: lo que causa el sentimiento</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I'm bored.</span><br>Estoy aburrido.</td><td><span class="en">The class is boring.</span><br>La clase es aburrida.</td></tr>
    <tr><td><span class="en">She was terrified.</span><br>Estaba aterrada.</td><td><span class="en">The storm was terrifying.</span><br>La tormenta fue aterradora.</td></tr>
  </tbody>
</table></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>-ed</th><th>-ing</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">amazed</span></td><td><span class="en">amazing</span></td><td>asombrado / asombroso</td></tr>
    <tr><td><span class="en">annoyed</span></td><td><span class="en">annoying</span></td><td>molesto / molesto, fastidioso</td></tr>
    <tr><td><span class="en">bored</span></td><td><span class="en">boring</span></td><td>aburrido (estar / ser)</td></tr>
    <tr><td><span class="en">confused</span></td><td><span class="en">confusing</span></td><td>confundido / confuso</td></tr>
    <tr><td><span class="en">disappointed</span></td><td><span class="en">disappointing</span></td><td>decepcionado / decepcionante</td></tr>
    <tr><td><span class="en">embarrassed</span></td><td><span class="en">embarrassing</span></td><td>avergonzado / vergonzoso</td></tr>
    <tr><td><span class="en">excited</span></td><td><span class="en">exciting</span></td><td>emocionado / emocionante</td></tr>
    <tr><td><span class="en">interested</span></td><td><span class="en">interesting</span></td><td>interesado / interesante</td></tr>
    <tr><td><span class="en">relaxed</span></td><td><span class="en">relaxing</span></td><td>relajado / relajante</td></tr>
    <tr><td><span class="en">surprised</span></td><td><span class="en">surprising</span></td><td>sorprendido / sorprendente</td></tr>
    <tr><td><span class="en">terrified</span></td><td><span class="en">terrifying</span></td><td>aterrado / aterrador</td></tr>
    <tr><td><span class="en">tired</span></td><td><span class="en">tiring</span></td><td>cansado / cansado (agotador)</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado</div>
  <div class="pair"><span class="wrong"><span>I'm very boring today.</span></span><span class="right">I'm very bored today.</span></div>
  <p>"I'm boring" significa "soy aburrido" (aburro a los demás). <b>embarrassed</b> es "avergonzado", no "embarazada" (= <i>pregnant</i>).</p>
</div>`
});

/* ---------- 6B Abordar un texto y secuenciadores ---------- */
U.pages.push({
  id: 'b2u6-texto', lesson: '6B', skill: 'Lectura', title: 'Abordar un texto y secuenciadores',
  html: `
<p class="lead">En 6B lees sobre dos fiestas muy desordenadas en la Casa Blanca (SB p.50–51). El cuadro Skill es un <b>repaso</b> del Libro 1 (1B): antes de leer, <b>predice</b> todo lo que puedas.</p>
<ol>
  <li>Lee el <b>título</b>: ¿qué crees que significa?</li>
  <li>Mira las <b>imágenes</b>: ¿qué personas, lugares y cosas muestran?</li>
  <li>Lee los <b>subtítulos</b> de cada sección: ¿de qué tratará cada una?</li>
</ol>
<h3>Text builder: secuenciadores (SB p.50)</h3>
<p>Ya conoces <i>first, then, later, before, after</i> (Libro 1, 8D). Este cuadro agrega cómo decir que algo pasó <b>después</b> de otra cosa o <b>después de un tiempo</b>:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para decir…</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>Una acción después de otra</td><td><span class="en">We had lunch and then we went to the park.</span><br><span class="en">We had lunch. After that, we went to the park.</span></td></tr>
    <tr><td>Una acción después de un tiempo</td><td><span class="en">An hour later, it started to rain.</span><br><span class="en">After an hour, it started to rain.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">after that ≠ after</div><p><b>After that</b> va solo, al principio de la oración, con coma. <b>after</b> necesita algo después: <i>after lunch, after an hour</i>.</p></div>
<h3>Practica: primero predice, después lee</h3>
<p>Lee solo el título y los subtítulos. ¿Qué crees que pasó? Después lee todo.</p>
<div class="reading">
  <div class="rtitle">A wedding in the rain</div>
  <p><b>The plan</b></p>
  <p><span class="en">My cousin Lucía and her fiancé, Pablo, planned their wedding for a year.</span> <span class="en">They wanted a big party in the garden of a hotel in Antigua, with music and dancing under the stars.</span></p>
  <p><b>The big day</b></p>
  <p><span class="en">The morning was sunny and beautiful.</span> <span class="en">The ceremony started at four o'clock, and then everybody went to the garden.</span> <span class="en">After that, the problems started: at six o'clock, it began to rain!</span> <span class="en">The hotel staff quickly moved the tables inside.</span> <span class="en">Two hours later, the rain stopped, and we all went back outside to dance.</span> <span class="en">It was the best wedding ever!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Comprueba', items: [
      { id: 'b2u6-r1', k: 'mc', q: 'Where was the party?', o: ['In a hotel garden in Antigua.', 'In a church in Antigua.', "In Lucía's house."], a: 'In a hotel garden in Antigua.', why: '"a big party in the garden of a hotel in Antigua".' },
      { id: 'b2u6-r2', k: 'mc', q: 'What happened at six o\'clock?', o: ['It started to rain.', 'The ceremony started.', 'The music stopped.'], a: 'It started to rain.', why: '"at six o\'clock, it began to rain".' },
      { id: 'b2u6-r3', k: 'mc', q: 'When did they go back outside?', o: ['Two hours later.', 'After the ceremony.', 'The next day.'], a: 'Two hours later.', why: '"Two hours later, the rain stopped".' }
    ]}
  ]
});

/* ---------- 6C Etapas de la vida ---------- */
U.pages.push({
  id: 'b2u6-etapas', lesson: '6C', skill: 'Vocabulario', title: 'Etapas de la vida (2)',
  html: `
<p class="lead">En 6C escuchas un programa de radio sobre la vida de un fotógrafo famoso (SB p.52). Ya conoces algunas etapas del Libro 1 (8B). Vocabulary practice (SB p.103) las ordena en una línea de tiempo:</p>
<ol>
  <li><span class="en">be born</span> nacer</li>
  <li><span class="en">grow up</span> crecer</li>
  <li><span class="en">go to elementary school</span> ir a la primaria</li>
  <li><span class="en">go to high school</span> ir a la secundaria</li>
  <li><span class="en">finish school</span> terminar la escuela</li>
  <li><span class="en">get your driver's license</span> sacar la licencia de manejar</li>
  <li><span class="en">graduate from college</span> graduarse de la universidad</li>
  <li><span class="en">start a career</span> empezar una carrera profesional</li>
  <li><span class="en">fall in love</span> enamorarse</li>
  <li><span class="en">get engaged</span> comprometerse</li>
  <li><span class="en">get married</span> casarse</li>
  <li><span class="en">have children</span> tener hijos</li>
  <li><span class="en">get a divorce</span> divorciarse</li>
  <li><span class="en">retire</span> jubilarse</li>
  <li><span class="en">die</span> morir</li>
</ol>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I born in 1995.</span></span><span class="right">I was born in 1995.</span></div>
  <div class="pair"><span class="wrong"><span>She got married with Luis.</span></span><span class="right">She got married to Luis.</span></div>
</div>
<ul class="ex-list">
  <li><span class="en">My father grew up in Zacapa and retired last year.</span><span class="es">Mi papá creció en Zacapa y se jubiló el año pasado.</span></li>
</ul>`
});

/* ---------- 6C Formas de pregunta ---------- */
U.pages.push({
  id: 'b2u6-preguntas', lesson: '6C', skill: 'Gramática', title: 'Las formas de pregunta',
  html: `
<p class="lead">El cuadro Grammar de SB p.53 y Grammar practice p.87 juntan todas las preguntas que ya conoces en una sola fórmula.</p>
<div class="formula"><span class="f">(palabra interrogativa)</span><span class="op">+</span><span class="f k">auxiliar</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo principal</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tiempo</th><th>Auxiliar</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>Presente simple</td><td>do / does</td><td><span class="en">Where does your sister work?</span><br><span class="en">Do you like jazz?</span></td></tr>
    <tr><td>Pasado simple</td><td>did</td><td><span class="en">When did they get married?</span><br><span class="en">Did she call you?</span></td></tr>
    <tr><td>Presente continuo</td><td>am / is / are</td><td><span class="en">What are you reading?</span><br><span class="en">Is your dad working today?</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Con be no hay auxiliar</div><p>Solo se invierte: <span class="en">Where were you born?</span> · <span class="en">Was the test difficult?</span></p></div>
<div class="note tip"><div class="nt">La preposición va al final (cuadro Look!)</div>
  <div class="pair"><span class="wrong"><span>With who do you live?</span></span><span class="right">Who do you live with?</span></div>
  <p><span class="en">What are you talking about?</span> · <span class="en">Where are you from?</span></p>
</div>
<h3>How + otra palabra (SB p.87)</h3>
<ul class="ex-list">
  <li><span class="en">How often do you go to the movies?</span><span class="es">¿Con qué frecuencia…?</span></li>
  <li><span class="en">How long is the trip?</span><span class="es">¿Cuánto dura…?</span></li>
  <li><span class="en">How old were you when you got your license?</span><span class="es">¿Cuántos años tenías…?</span></li>
  <li><span class="en">How many brothers do you have?</span><span class="es">¿Cuántos…?</span></li>
</ul>
<div class="note rev"><div class="nt">Entonación (SB p.53, ejercicio 6) · Repaso del Libro 2, 1A</div><p>Pregunta con palabra interrogativa: la voz <b>baja ⤵</b>. Pregunta de sí o no: la voz <b>sube ⤴</b>.</p></div>`
});

/* ---------- 6D Contar una historia ---------- */
U.pages.push({
  id: 'b2u6-historia', lesson: '6D', skill: 'Habla', title: 'Contar una historia personal',
  html: `
<p class="lead">En 6D, Taylor cuenta su primer día de trabajo, y Penny responde con una historia parecida (SB p.54–55). El Conversation builder (SB p.54) da frases para cada parte de la historia.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>Empezar</b></td><td><span class="en">Something similar happened to me.</span><br><span class="en">That reminds me of…</span><br><span class="en">Let me tell you about…</span></td></tr>
    <tr><td><b>Mantener la atención</b></td><td><span class="en">You'll never guess what happened next.</span><br><span class="en">Can you imagine?</span><br><span class="en">But that's not all.</span></td></tr>
    <tr><td><b>Decir cómo te sentiste</b></td><td><span class="en">It was so embarrassing.</span><br><span class="en">I felt really nervous.</span><br><span class="en">At first, I felt…</span></td></tr>
  </tbody>
</table></div>
<div class="gloss">
  <span><b>That reminds me of…</b> eso me recuerda…</span>
  <span><b>You'll never guess…</b> nunca adivinarás…</span>
  <span><b>Can you imagine?</b> ¿te imaginas?</span>
  <span><b>But that's not all.</b> pero eso no es todo</span>
</div>`
});

/* ---------- 6D Mostrar interés ---------- */
U.pages.push({
  id: 'b2u6-interes', lesson: '6D', skill: 'Habla', title: 'Mostrar interés',
  html: `
<p class="lead">El cuadro Skill de 6D (SB p.55): un buen oyente muestra interés con <b>respuestas cortas</b>, <b>preguntas</b> sobre lo que pasó y una <b>entonación</b> con energía.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Algo bueno</th><th>Algo malo</th><th>Para saber más</th></tr></thead>
  <tbody>
    <tr><td><span class="en">That's amazing!</span><br><span class="en">Lucky you!</span><br><span class="en">Great!</span></td><td><span class="en">Oh no!</span><br><span class="en">That's awful!</span><br><span class="en">You poor thing!</span></td><td><span class="en">Really?</span><br><span class="en">You're kidding!</span><br><span class="en">What happened?</span><br><span class="en">What did you do then?</span></td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · Libro 2, 1D</div><p>También sirven las frases para mostrar comprensión: <i>That's a shame! · Poor you! · How terrible!</i></p></div>
<h3>Una historia, con alguien que escucha bien</h3>
<div class="dialog" data-dlg="dlg-b2u6">
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Let me tell you about my first English class.</span><span class="es">Déjame contarte de mi primera clase de inglés.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">What happened?</span><span class="es">¿Qué pasó?</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">The bus broke down, so I arrived late. At first, I felt really nervous.</span><span class="es">El bus se descompuso y llegué tarde. Al principio me sentí muy nerviosa.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Oh no!</span><span class="es">¡Ay no!</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Then the teacher asked me a question, and I answered in Spanish!</span><span class="es">Luego la maestra me hizo una pregunta, ¡y le contesté en español!</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">You're kidding! What did she do then?</span><span class="es">¡No me digas! ¿Y qué hizo ella?</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">You'll never guess. She answered in Spanish, too. She was from Guatemala!</span><span class="es">Nunca lo adivinarás. Ella también contestó en español. ¡Era de Guatemala!</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Really? That's amazing!</span><span class="es">¿En serio? ¡Qué increíble!</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">It was so embarrassing, but now she's my favorite teacher.</span><span class="es">Fue tan vergonzoso, pero ahora es mi maestra favorita.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b2u6">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u6-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">6A</span><span class="lt"><b>Tres fechas importantes</b><span>Escribe tres fechas importantes de tu vida y explica qué pasó y por qué son importantes.</span></span><span class="lp">SB p.49</span></div>
  <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Un resumen</b><span>Elige una de las fiestas del texto y escribe un resumen de lo que pasó, con secuenciadores.</span></span><span class="lp">SB p.51</span></div>
  <div class="lesson"><span class="lc">6C</span><span class="lt"><b>Un quiz</b><span>Escribe cinco preguntas de quiz sobre una persona famosa.</span></span><span class="lp">SB p.53</span></div>
  <div class="lesson"><span class="lc">6D</span><span class="lt"><b>La historia de otro</b><span>Escribe la historia que te contó alguien: qué pasó y cómo se sintió.</span></span><span class="lp">SB p.55</span></div>
</div>
<h3>Verbos nuevos de la Unidad 6</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">grow up</span></td><td>grew up</td><td>grown up</td><td>crecer</td></tr>
    <tr><td><span class="en">fall in love</span></td><td>fell in love</td><td>fallen in love</td><td>enamorarse</td></tr>
    <tr><td><span class="en">graduate</span></td><td>graduated</td><td>graduated</td><td>graduarse</td></tr>
    <tr><td><span class="en">become</span></td><td>became</td><td>become</td><td>llegar a ser</td></tr>
    <tr><td><span class="en">break</span></td><td>broke</td><td>broken</td><td>romper</td></tr>
    <tr><td><span class="en">feel</span></td><td>felt</td><td>felt</td><td>sentir(se)</td></tr>
    <tr><td><span class="en">hurt</span></td><td>hurt</td><td>hurt</td><td>lastimar(se)</td></tr>
    <tr><td><span class="en">send</span></td><td>sent</td><td>sent</td><td>enviar</td></tr>
    <tr><td><span class="en">begin</span></td><td>began</td><td>begun</td><td>empezar</td></tr>
    <tr><td><span class="en">guess</span></td><td>guessed</td><td>guessed</td><td>adivinar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u6-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: pasado, preguntas y secuenciadores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Pasado simple y expresiones de tiempo', items: [
      { id: 'b2u6-g01', k: 'blank', q: 'We ___ (not / go) to the party last night.', a: ["didn't go", 'did not go'], why: 'didn\'t + verbo base.' },
      { id: 'b2u6-g02', k: 'blank', q: 'She ___ (send) me a lot of photos from Peru.', a: ['sent'], why: 'send – sent.' },
      { id: 'b2u6-g03', k: 'blank', q: 'I ___ (can / not) find my keys this morning.', a: ["couldn't", 'could not'], why: 'Pasado de can: could / couldn\'t.' },
      { id: 'b2u6-g04', k: 'mc', q: 'My grandparents got married ___ 1972.', o: ['in', 'on', 'at'], a: 'in', why: 'in + año.' },
      { id: 'b2u6-g05', k: 'mc', q: 'I saw her ___ Saturday.', o: ['on', 'in', 'at'], a: 'on', why: 'on + día.' },
      { id: 'b2u6-g06', k: 'mc', instr: '¿Cuál es correcta?', o: ['We visited Tikal three years ago.', 'We visited three years ago Tikal.', 'We visited Tikal before three years.'], a: 'We visited Tikal three years ago.', why: 'La expresión va al final (o al principio): …three years ago.' }
    ]},
    { title: 'B. Formas de pregunta', items: [
      { id: 'b2u6-g07', k: 'blank', q: 'Where ___ your parents live?', a: ['do'], why: 'Presente, they → do.' },
      { id: 'b2u6-g08', k: 'blank', q: 'What ___ you watching?', a: ['are'], why: 'Continuo: are you watching.' },
      { id: 'b2u6-g09', k: 'blank', q: 'When ___ you get your driver\'s license?', a: ['did'], why: 'Pasado: did.' },
      { id: 'b2u6-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ['Where were you born?', 'Where did you born?', 'Where you were born?'], a: 'Where were you born?', why: 'be born: con be no hay auxiliar.' },
      { id: 'b2u6-g11', k: 'mc', instr: '¿Cuál es correcta?', o: ['Who did you go with?', 'With who did you go?', 'Who you went with?'], a: 'Who did you go with?', why: 'La preposición va al final.' },
      { id: 'b2u6-g12', k: 'write', instr: 'Escribe la pregunta:', q: 'how often / she / go / to the gym', a: ['How often does she go to the gym'], show: 'How often does she go to the gym?', why: 'How often + does + she + go.' },
      { id: 'b2u6-g13', k: 'write', instr: 'Escribe la pregunta para la respuesta "I was 18.":', q: 'how old / you / when you finished school', a: ['How old were you when you finished school'], show: 'How old were you when you finished school?', why: 'Con be en pasado: How old were you…?' }
    ]},
    { title: 'C. Secuenciadores', items: [
      { id: 'b2u6-g14', k: 'mc', q: 'We had dinner. ___, we watched a movie.', o: ['After that', 'After', 'Ago'], a: 'After that', why: 'After that va solo, con coma.' },
      { id: 'b2u6-g15', k: 'mc', q: 'The bus left at nine. Two hours ___, we arrived in Panajachel.', o: ['later', 'after', 'then'], a: 'later', why: 'tiempo + later.' },
      { id: 'b2u6-g16', k: 'mc', q: '___ an hour, the rain stopped.', o: ['After', 'After that', 'Later'], a: 'After', why: 'After + un tiempo: After an hour.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u6-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: -ed/-ing, etapas e historias',
  html: `<p class="lead">Vocabulario de la unidad y frases para contar y escuchar historias. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Adjetivos -ed / -ing', items: [
      { id: 'b2u6-v01', k: 'mc', q: 'The movie was really ___. I fell asleep.', o: ['boring', 'bored', 'bore'], a: 'boring', why: 'La película causa el sentimiento: -ing.' },
      { id: 'b2u6-v02', k: 'mc', q: "I'm very ___ about my trip to Mexico!", o: ['excited', 'exciting', 'excite'], a: 'excited', why: 'Cómo me siento: -ed.' },
      { id: 'b2u6-v03', k: 'mc', q: 'These instructions are very ___. I don\'t understand them.', o: ['confusing', 'confused', 'confuse'], a: 'confusing', why: 'Las instrucciones causan confusión: -ing.' },
      { id: 'b2u6-v04', k: 'blank', q: 'I worked twelve hours today. I\'m so ___ (tire).', a: ['tired'], why: 'Cómo me siento: tired.' },
      { id: 'b2u6-v05', k: 'blank', q: 'I fell in front of everybody. It was very ___ (embarrass).', a: ['embarrassing'], why: 'La situación causa vergüenza: embarrassing.' },
      { id: 'b2u6-v06', k: 'mc', q: 'We lost the final. We were really ___.', o: ['disappointed', 'disappointing', 'surprising'], a: 'disappointed', why: 'Cómo nos sentimos: disappointed.' }
    ]},
    { title: 'B. Etapas de la vida', items: [
      { id: 'b2u6-v07', k: 'mc', q: 'My grandfather ___ at 65. Now he plays chess every day.', o: ['retired', 'grew up', 'got engaged'], a: 'retired', why: 'retire = jubilarse.' },
      { id: 'b2u6-v08', k: 'mc', q: 'They ___ in May, and the wedding is in December.', o: ['got engaged', 'got a divorce', 'retired'], a: 'got engaged', why: 'Primero se comprometen; después la boda.' },
      { id: 'b2u6-v09', k: 'blank', q: 'I ___ up in Escuintla, but now I live in the capital.', a: ['grew'], why: 'grow up → grew up.' },
      { id: 'b2u6-v10', k: 'write', instr: 'Traduce al inglés:', q: 'enamorarse', a: ['fall in love'], why: 'fall in love.' }
    ]},
    { title: 'C. Contar y escuchar historias', items: [
      { id: 'b2u6-v11', k: 'mc', instr: 'Para empezar tu historia dices…', o: ['Something similar happened to me.', 'Lucky you!', 'You poor thing!'], a: 'Something similar happened to me.', why: 'Frase para empezar.' },
      { id: 'b2u6-v12', k: 'mc', instr: 'Tu amigo ganó un viaje. Respondes…', o: ['Lucky you!', 'That\'s awful!', 'You poor thing!'], a: 'Lucky you!', why: 'Algo bueno: Lucky you!' },
      { id: 'b2u6-v13', k: 'mc', instr: 'Tu amiga se cayó y se lastimó. Respondes…', o: ['You poor thing!', 'Great!', 'Lucky you!'], a: 'You poor thing!', why: 'Algo malo: You poor thing!' },
      { id: 'b2u6-v14', k: 'blank', q: "You'll never ___ what happened next!", a: ['guess'], why: 'You\'ll never guess…' },
      { id: 'b2u6-v15', k: 'listen', instr: 'Escucha. ¿Cómo se sintió al principio? Escribe el adjetivo.', say: 'At first, I felt really confused, but then my friend explained everything.', a: ['confused'], why: '"At first, I felt really confused".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6A ---------- */
U.pages.push({
  id: 'b2u6-ewb-6a', lesson: 'eWorkbook', skill: '6A · Language', title: 'Como en tu eWorkbook: 6A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 2 eWorkbook</i>, Unit 6), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena las letras', note: 'Como en la plataforma: ordena las letras para formar el verbo en pasado.', items: [
      { id: 'b2u6-e001', k: 'blank', q: 'My dad usually drives to work, but today he DKLAEW. → ___', a: ['walked'], why: 'walk → walked.' },
      { id: 'b2u6-e002', k: 'blank', q: 'Elena OKOT a taxi to the airport yesterday. → ___', a: ['took'], why: 'take → took.' },
      { id: 'b2u6-e003', k: 'blank', q: 'Last Friday, we TNEW to a concert. → ___', a: ['went'], why: 'go → went.' },
      { id: 'b2u6-e004', k: 'blank', q: 'Did you GNRBI your camera? → ___', a: ['bring'], why: 'Con did: verbo base, bring.' },
      { id: 'b2u6-e005', k: 'blank', q: 'I DEIRT to call you, but my phone was dead. → ___', a: ['tried'], why: 'try → tried.' },
      { id: 'b2u6-e006', k: 'blank', q: 'Carlos TEORW a poem for his mom. → ___', a: ['wrote'], why: 'write → wrote.' },
      { id: 'b2u6-e007', k: 'blank', q: 'We DEBLIMC the volcano last year. → ___', a: ['climbed'], why: 'climb → climbed.' },
      { id: 'b2u6-e008', k: 'blank', q: 'Ana TENS me a photo of the beach. → ___', a: ['sent'], why: 'send → sent.' }
    ]},
    { title: '2 · Grammar: la postal de Rafa', note: 'Como en la plataforma: escribe el verbo en pasado simple.', items: [
      { id: 'b2u6-e009', k: 'blank', q: 'Hi Grandma! We ___ in Flores yesterday. (arrive)', a: ['arrived'], why: 'arrive → arrived.' },
      { id: 'b2u6-e010', k: 'blank', q: 'The bus trip ___ long, but fine. (be)', a: ['was'], why: 'be → was.' },
      { id: 'b2u6-e011', k: 'blank', q: 'Aunt Rosa ___ us at the station. (meet)', a: ['met'], why: 'meet → met.' },
      { id: 'b2u6-e012', k: 'blank', q: 'She ___ us to her house. (take)', a: ['took'], why: 'take → took.' },
      { id: 'b2u6-e013', k: 'blank', q: 'In the evening, we ___ to the lake. (go)', a: ['went'], why: 'go → went.' },
      { id: 'b2u6-e014', k: 'blank', q: 'On the way, we ___ at a market. (stop)', a: ['stopped'], why: 'stop → stopped (doble p).' },
      { id: 'b2u6-e015', k: 'blank', q: 'We ___ some mangoes. (buy)', a: ['bought'], why: 'buy → bought.' },
      { id: 'b2u6-e016', k: 'blank', q: 'We ___ home very late. I\'m so tired today! (get)', a: ['got'], why: 'get → got.' }
    ]},
    { title: '3 · Pronunciation: la terminación -ed', note: 'Como en la plataforma: escucha y elige cómo suena la terminación del verbo.', items: [
      { id: 'b2u6-e017', k: 'mc', keepOrder: true, q: 'We played soccer after school.', say: 'We played soccer after school.', o: ['/t/', '/d/', '/ɪd/'], a: '/d/', why: 'played → /d/.' },
      { id: 'b2u6-e018', k: 'mc', keepOrder: true, q: 'She wanted a new phone.', say: 'She wanted a new phone.', o: ['/t/', '/d/', '/ɪd/'], a: '/ɪd/', why: 'Después de t: wanted → /ɪd/.' },
      { id: 'b2u6-e019', k: 'mc', keepOrder: true, q: 'He walked to the market.', say: 'He walked to the market.', o: ['/t/', '/d/', '/ɪd/'], a: '/t/', why: 'walked → /t/.' },
      { id: 'b2u6-e020', k: 'mc', keepOrder: true, q: 'They visited their grandparents.', say: 'They visited their grandparents.', o: ['/t/', '/d/', '/ɪd/'], a: '/ɪd/', why: 'Después de t: visited → /ɪd/.' },
      { id: 'b2u6-e021', k: 'mc', keepOrder: true, q: 'I cleaned my room.', say: 'I cleaned my room.', o: ['/t/', '/d/', '/ɪd/'], a: '/d/', why: 'cleaned → /d/.' },
      { id: 'b2u6-e022', k: 'mc', keepOrder: true, q: 'We laughed a lot.', say: 'We laughed a lot.', o: ['/t/', '/d/', '/ɪd/'], a: '/t/', why: 'laughed → /t/.' },
      { id: 'b2u6-e023', k: 'mc', keepOrder: true, q: 'He waited for an hour.', say: 'He waited for an hour.', o: ['/t/', '/d/', '/ɪd/'], a: '/ɪd/', why: 'Después de t: waited → /ɪd/.' },
      { id: 'b2u6-e024', k: 'mc', keepOrder: true, q: 'She stayed at home.', say: 'She stayed at home.', o: ['/t/', '/d/', '/ɪd/'], a: '/d/', why: 'stayed → /d/.' }
    ]},
    { title: '4 · Vocabulary: -ed o -ing', note: 'Como en la plataforma: escribe el adjetivo correcto de la pareja.', items: [
      { id: 'b2u6-e025', k: 'blank', q: "I'm ___ by this map. Where are we? (confused / confusing)", a: ['confused'], why: 'Cómo me siento: -ed.' },
      { id: 'b2u6-e026', k: 'blank', q: 'That noise is so ___! (annoyed / annoying)', a: ['annoying'], why: 'Cómo es la cosa: -ing.' },
      { id: 'b2u6-e027', k: 'blank', q: 'My brother is very ___ in history. (interested / interesting)', a: ['interested'], why: 'interested in = interesado en.' },
      { id: 'b2u6-e028', k: 'blank', q: 'The kids are ___ about the trip to the zoo. (excited / exciting)', a: ['excited'], why: 'Cómo se sienten: excited.' },
      { id: 'b2u6-e029', k: 'blank', q: 'Cleaning the whole house was really ___. (tired / tiring)', a: ['tiring'], why: 'Cómo es la actividad: tiring.' },
      { id: 'b2u6-e030', k: 'blank', q: 'The view from the top was ___! (amazed / amazing)', a: ['amazing'], why: 'Cómo es la vista: amazing.' }
    ]},
    { title: '5 · Vocabulary: completa el adjetivo', note: 'Como en la plataforma: las primeras letras ya están; escribe el resto (-ed o -ing).', items: [
      { id: 'b2u6-e031', k: 'blank', q: "This movie is so b___. Let's watch something else.", a: ['oring', 'boring'], show: 'boring', why: 'boring = aburrido (la película).' },
      { id: 'b2u6-e032', k: 'blank', q: 'He was di___ when his team lost.', a: ['sappointed', 'disappointed'], show: 'disappointed', why: 'disappointed = decepcionado.' },
      { id: 'b2u6-e033', k: 'blank', q: 'I was su___ to get a letter from my old teacher.', a: ['rprised', 'surprised'], show: 'surprised', why: 'surprised = sorprendido.' },
      { id: 'b2u6-e034', k: 'blank', q: 'My little sister is te___ of dogs.', a: ['rrified', 'terrified'], show: 'terrified', why: 'terrified of = aterrorizado de.' },
      { id: 'b2u6-e035', k: 'blank', q: 'I forgot his name. It was so em___!', a: ['barrassing', 'embarrassing'], show: 'embarrassing', why: 'embarrassing = vergonzoso.' },
      { id: 'b2u6-e036', k: 'blank', q: 'A day at the lake is very re___.', a: ['laxing', 'relaxing'], show: 'relaxing', why: 'relaxing = relajante.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6B ---------- */
U.pages.push({
  id: 'b2u6-ewb-6b', lesson: 'eWorkbook', skill: '6B · Skills', title: 'Como en tu eWorkbook: 6B',
  html: `<p class="lead">Primero lee solo el título y la introducción (ejercicio 1). Después lee los cuatro párrafos.</p>
<div class="reading paras">
  <div class="rtitle">Grandpa's secret</div>
  <p><span class="en" data-n="1">Andrea always thought her grandfather Mario was a quiet, shy man. Then she found her grandmother's old diary and read about the day he was a hero.</span><span class="en" data-n="2">WORDS ON PAPER · Grandma's diary was about the year 1975. Every day, she wrote about her job at a bakery in Antigua. In March, a young man started coming to the bakery every morning. He always bought one sweet bread and left quickly.</span><span class="en" data-n="3">WILL HE SAY SOMETHING? · He came every day for two months, but he never said more than "Good morning." After a while, the other workers said, "He doesn't come for the bread. He comes to see you!"</span><span class="en" data-n="4">THE QUIET MAN BECOMES A HERO · Then one morning, there was a fire in the kitchen. Everyone was scared, but Mario ran inside and put out the fire with a big blanket. Nobody was hurt.</span><span class="en" data-n="5">A HAPPY ENDING · A few days later, Mario finally asked Grandma to go for a walk in the park. A year later, they got married. Andrea says, "Now I know Grandpa wasn't shy. He was waiting for the right moment!"</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿de qué trata?', note: 'Como en la plataforma: lee solo el título y la introducción.', items: [
      { id: 'b2u6-e037', k: 'mc', q: 'What do you think the text is about?', o: ['a man who is braver than people think', 'a man who never talks', 'a man who sells bread'], a: 'a man who is braver than people think', why: 'La introducción dice que un día fue un héroe.' }
    ]},
    { title: '2 · Reading: une el título con el tema', note: 'Como en la plataforma: une cada título de párrafo con su tema.', items: [
      { id: 'b2u6-e038', k: 'match', pairs: [['Words on paper', 'a diary'], ['Will he say something?', 'waiting for him to speak'], ['The quiet man becomes a hero', 'a brave action'], ['A happy ending', 'a wedding']], why: 'Lee el título y la primera oración de cada párrafo.' }
    ]},
    { title: '3 · Reading: ¿verdadero o falso?', note: 'Como en la plataforma: lee todo el texto.', items: [
      { id: 'b2u6-e039', k: 'mc', keepOrder: true, q: 'Grandma wrote about Mario before March.', o: ['True', 'False'], a: 'False', why: 'Él empezó a llegar en marzo.' },
      { id: 'b2u6-e040', k: 'mc', keepOrder: true, q: 'Mario bought a lot of bread every day.', o: ['True', 'False'], a: 'False', why: '"one sweet bread".' },
      { id: 'b2u6-e041', k: 'mc', keepOrder: true, q: 'The other workers thought Mario liked Grandma.', o: ['True', 'False'], a: 'True', why: '"He comes to see you!"' },
      { id: 'b2u6-e042', k: 'mc', keepOrder: true, q: 'The fire started in the kitchen.', o: ['True', 'False'], a: 'True', why: '"a fire in the kitchen".' },
      { id: 'b2u6-e043', k: 'mc', keepOrder: true, q: 'Mario was scared and ran away.', o: ['True', 'False'], a: 'False', why: 'Corrió hacia adentro y apagó el fuego.' },
      { id: 'b2u6-e044', k: 'mc', keepOrder: true, q: 'Someone was hurt in the fire.', o: ['True', 'False'], a: 'False', why: '"Nobody was hurt."' },
      { id: 'b2u6-e045', k: 'mc', keepOrder: true, q: 'Mario asked Grandma to go for a walk.', o: ['True', 'False'], a: 'True', why: 'Párrafo 5.' },
      { id: 'b2u6-e046', k: 'mc', keepOrder: true, q: 'They got married a month later.', o: ['True', 'False'], a: 'False', why: '"A year later".' }
    ]},
    { title: '4 · Reading: then, after o later', note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b2u6-e047', k: 'drop', keepOrder: true, q: '___ Andrea read the diary, she had a different idea about her grandfather.', o: ['Then', 'After', 'Later'], a: 'After', why: 'After + oración.' },
      { id: 'b2u6-e048', k: 'drop', keepOrder: true, q: 'Mario came to the bakery one morning. A day ___, he came again.', o: ['Then', 'After', 'Later'], a: 'Later', why: 'a day later.' },
      { id: 'b2u6-e049', k: 'drop', keepOrder: true, q: '___ a while, the other workers understood why he came.', o: ['Then', 'After', 'Later'], a: 'After', why: 'after a while.' },
      { id: 'b2u6-e050', k: 'drop', keepOrder: true, q: 'There was a fire. ___ Mario ran into the kitchen.', o: ['Then', 'After', 'Later'], a: 'Then', why: 'Then = luego, sola al principio.' },
      { id: 'b2u6-e051', k: 'drop', keepOrder: true, q: 'A few days ___, Mario asked Grandma to go for a walk.', o: ['Then', 'After', 'Later'], a: 'Later', why: 'a few days later.' },
      { id: 'b2u6-e052', k: 'drop', keepOrder: true, q: '___ that, they saw each other every day.', o: ['Then', 'After', 'Later'], a: 'After', why: 'after that.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6C ---------- */
U.pages.push({
  id: 'b2u6-ewb-6c', lesson: 'eWorkbook', skill: '6C · Language', title: 'Como en tu eWorkbook: 6C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena las preguntas', note: 'Como en la plataforma: toca las fichas en orden para formar preguntas.', items: [
      { id: 'b2u6-e053', k: 'order', w: ['What', 'did', 'you', 'do', 'on Saturday', '?'], why: 'Wh- + did + sujeto + verbo?' },
      { id: 'b2u6-e054', k: 'order', w: ['Do', 'we', 'need', 'to bring', 'food', '?'], why: 'Do + sujeto + verbo?' },
      { id: 'b2u6-e055', k: 'order', w: ['Who', 'did', 'Ana', 'go', 'to the party', 'with', '?'], why: 'La preposición with va al final.' },
      { id: 'b2u6-e056', k: 'order', w: ['Where', 'is', 'your', 'new', 'school', '?'], why: 'Wh- + is + sujeto?' },
      { id: 'b2u6-e057', k: 'order', w: ['How', 'do', 'you', 'get', 'to work', '?'], why: 'How + do + sujeto + verbo?' },
      { id: 'b2u6-e058', k: 'order', w: ['Does', 'your', 'brother', 'play', 'the guitar', '?'], why: 'Does + sujeto + verbo?' }
    ]},
    { title: '2 · Grammar: completa la pregunta', note: 'Como en la plataforma: escribe la palabra que falta para que la pregunta vaya con la respuesta.', items: [
      { id: 'b2u6-e059', k: 'blank', q: "___ are you from? — I'm from Guatemala.", a: ['Where'], why: 'Lugar: Where.' },
      { id: 'b2u6-e060', k: 'blank', q: '___ is your best friend? — Diana is my best friend.', a: ['Who'], why: 'Persona: Who.' },
      { id: 'b2u6-e061', k: 'blank', q: "___ you see Pedro yesterday? — No, I didn't.", a: ['Did'], why: "No, I didn't → Did…?" },
      { id: 'b2u6-e062', k: 'blank', q: 'When ___ you start your new job? — I started in May.', a: ['did'], why: 'Pasado: did.' },
      { id: 'b2u6-e063', k: 'blank', q: "What's ___ name? — Her name is Sofía.", a: ['her'], why: 'her name.' },
      { id: 'b2u6-e064', k: 'blank', q: '___ your dad a doctor? — Yes, he is.', a: ['Is'], why: 'Yes, he is → Is…?' },
      { id: 'b2u6-e065', k: 'blank', q: "___ the movie good? — No, it wasn't.", a: ['Was'], why: "No, it wasn't → Was…?" },
      { id: 'b2u6-e066', k: 'blank', q: 'How ___ you go to Antigua? — We went by bus.', a: ['did'], why: 'Pasado: did.' }
    ]},
    { title: '3 · Pronunciation: entonación', note: 'Como en la plataforma: escucha. ¿La voz sube o baja al final?', items: [
      { id: 'b2u6-e067', k: 'mc', keepOrder: true, q: 'Where do you work?', say: 'Where do you work?', o: ['Up', 'Down'], a: 'Down', why: 'Pregunta con Where: baja.' },
      { id: 'b2u6-e068', k: 'mc', keepOrder: true, q: 'Do you like pepián?', say: 'Do you like pepián?', o: ['Up', 'Down'], a: 'Up', why: 'Sí o no: sube.' },
      { id: 'b2u6-e069', k: 'mc', keepOrder: true, q: 'Is your house big?', say: 'Is your house big?', o: ['Up', 'Down'], a: 'Up', why: 'Sí o no: sube.' },
      { id: 'b2u6-e070', k: 'mc', keepOrder: true, q: 'When is your birthday?', say: 'When is your birthday?', o: ['Up', 'Down'], a: 'Down', why: 'Pregunta con When: baja.' },
      { id: 'b2u6-e071', k: 'mc', keepOrder: true, q: 'What did you eat?', say: 'What did you eat?', o: ['Up', 'Down'], a: 'Down', why: 'Pregunta con What: baja.' },
      { id: 'b2u6-e072', k: 'mc', keepOrder: true, q: 'Did you see Ana?', say: 'Did you see Ana?', o: ['Up', 'Down'], a: 'Up', why: 'Sí o no: sube.' },
      { id: 'b2u6-e073', k: 'mc', keepOrder: true, q: 'Was the test easy?', say: 'Was the test easy?', o: ['Up', 'Down'], a: 'Up', why: 'Sí o no: sube.' },
      { id: 'b2u6-e074', k: 'mc', keepOrder: true, q: 'Who did you go with?', say: 'Who did you go with?', o: ['Up', 'Down'], a: 'Down', why: 'Pregunta con Who: baja.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6C (vocabulario) ---------- */
U.pages.push({
  id: 'b2u6-ewb-6c-v', lesson: 'eWorkbook', skill: '6C · Language', title: 'Como en tu eWorkbook: 6C (etapas de la vida)',
  html: `<p class="lead">Lee sobre la vida de Rosa. Los números (1)–(8) son palabras que faltan; las escribes en el ejercicio 2.</p>
<div class="reading paras">
  <div class="rtitle">Rosa's life</div>
  <p><span class="en" data-n="1">Rosa (1) … born in Quetzaltenango in 1950. She grew (2) … in a big family and (3) … to school in her town. After she (4) … high school, she went to college to study nursing.</span><span class="en" data-n="2">At college, she met a doctor named Luis. They (5) … engaged in 1974 and got (6) … a year later. They (7) … three children. Rosa worked as a nurse for thirty-five years, and she (8) … in 2010.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Vocabulary: ordena la vida de Rosa', note: 'Como en la plataforma: toca las etapas en el orden en que pasaron.', items: [
      { id: 'b2u6-e075', k: 'order', lines: true, w: ['born in Quetzaltenango', 'school in her town', 'college (nursing)', 'engaged to Luis', 'three children', 'retired'], why: 'Sigue el orden del texto.' }
    ]},
    { title: '2 · Vocabulary: una palabra en cada espacio', note: 'Como en la plataforma: escribe una palabra para (1)–(8).', items: [
      { id: 'b2u6-e076', k: 'blank', q: '(1) Rosa ___ born in Quetzaltenango in 1950.', a: ['was'], why: 'be born → was born.' },
      { id: 'b2u6-e077', k: 'blank', q: '(2) She grew ___ in a big family.', a: ['up'], why: 'grow up = crecer.' },
      { id: 'b2u6-e078', k: 'blank', q: '(3) She ___ to school in her town.', a: ['went'], why: 'go to school → went.' },
      { id: 'b2u6-e079', k: 'blank', q: '(4) After she ___ high school, she went to college.', a: ['finished', 'left'], show: 'finished', why: 'finish/leave school.' },
      { id: 'b2u6-e080', k: 'blank', q: '(5) They ___ engaged in 1974.', a: ['got'], why: 'get engaged → got engaged.' },
      { id: 'b2u6-e081', k: 'blank', q: '(6) They got ___ a year later.', a: ['married'], why: 'get married = casarse.' },
      { id: 'b2u6-e082', k: 'blank', q: '(7) They ___ three children.', a: ['had'], why: 'have children → had.' },
      { id: 'b2u6-e083', k: 'blank', q: '(8) She ___ in 2010.', a: ['retired'], why: 'retire = jubilarse.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6D ---------- */
U.pages.push({
  id: 'b2u6-ewb-6d', lesson: 'eWorkbook', skill: '6D · Skills', title: 'Como en tu eWorkbook: 6D',
  html: `<p class="lead">Paola le cuenta una historia a Marco. Los ejercicios 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ¿qué frases oyes?', note: 'Escucha y marca las frases que oyes.', audio: { label: 'Paola y Marco', say: ["You'll never guess what happened to me last week!", "What happened?", "I was at the market, and someone took my bag!", "Oh no! That's awful!", "I felt really scared. All my money was in it.", "You poor thing! What did you do then?", "I called the police, and two hours later, a woman found my bag in the park. Nothing was missing!", "Really? That's amazing! That reminds me of the time I lost my phone on the bus."] }, items: [
      { id: 'b2u6-e084', k: 'check', q: 'Which phrases do you hear?', o: ['What happened?', "That's amazing!", 'Oh no!', "You're joking!", "That's awful!", 'Lucky you!', 'You poor thing!', 'I felt really…'], a: ['What happened?', "That's amazing!", 'Oh no!', "That's awful!", 'You poor thing!', 'I felt really…'], why: 'No oyes You\'re joking! ni Lucky you!' }
    ]},
    { title: '2 · Speaking: ¿para qué usan la frase?', note: 'Como en la plataforma: elige la frase que usan para cada cosa.', items: [
      { id: 'b2u6-e085', k: 'mc', q: 'Paola starts with something surprising.', o: ["You'll never guess…", 'What happened?', 'Lucky you!'], a: "You'll never guess…", why: 'Para empezar una historia sorprendente.' },
      { id: 'b2u6-e086', k: 'mc', q: 'Paola describes her emotions.', o: ['I felt really…', "That's amazing!", 'Really?'], a: 'I felt really…', why: 'Para decir cómo te sentiste.' },
      { id: 'b2u6-e087', k: 'mc', q: 'Marco asks for more of the story.', o: ['What did you do then?', 'Oh no!', 'That reminds me of…'], a: 'What did you do then?', why: 'Para pedir que siga la historia.' },
      { id: 'b2u6-e088', k: 'mc', q: 'Marco says something similar happened to him.', o: ['That reminds me of…', 'You poor thing!', 'Really?'], a: 'That reminds me of…', why: 'Para contar algo parecido.' },
      { id: 'b2u6-e089', k: 'mc', q: 'Marco shows sympathy.', o: ["That's awful!", "That's amazing!", 'Lucky you!'], a: "That's awful!", why: 'Para mostrar compasión.' }
    ]},
    { title: '3 · Speaking: ¿cómo respondes?', note: 'Como en la plataforma: escucha a cada persona, elige la mejor respuesta y dila en voz alta.', items: [
      { id: 'b2u6-e090', k: 'mc', say: 'I broke my leg playing soccer.', o: ['You poor thing!', 'Lucky you!', "That's amazing!"], a: 'You poor thing!', why: 'Mala noticia: You poor thing!' },
      { id: 'b2u6-e091', k: 'mc', say: 'I won two tickets for the concert!', o: ['Lucky you!', 'Oh no!', "That's awful!"], a: 'Lucky you!', why: 'Buena suerte: Lucky you!' },
      { id: 'b2u6-e092', k: 'mc', say: 'My cat ate my homework!', o: ["You're joking!", 'Great!', 'Lucky you!'], a: "You're joking!", why: 'Algo difícil de creer: You\'re joking!' },
      { id: 'b2u6-e093', k: 'mc', say: 'Something strange happened on the bus today.', o: ['What happened?', 'Lucky you!', "That's amazing!"], a: 'What happened?', why: 'Para que cuente: What happened?' },
      { id: 'b2u6-e094', k: 'mc', say: 'My grandpa ran a marathon at seventy!', o: ["That's amazing!", "That's awful!", 'You poor thing!'], a: "That's amazing!", why: 'Algo increíble y bueno: That\'s amazing!' },
      { id: 'b2u6-e095', k: 'mc', say: "So he lost his keys, and he couldn't get into the house.", o: ['What did he do then?', 'Lucky him!', 'Great!'], a: 'What did he do then?', why: 'Para que siga la historia.' }
    ]},
    { title: '4 · Speaking: une las partes', note: 'Como en la plataforma: une las partes de cada oración y dilas en voz alta.', items: [
      { id: 'b2u6-e096', k: 'match', pairs: [['Something similar', 'happened to me last year.'], ['That reminds', 'me of my first day at school.'], ["You'll never guess", 'who I saw at the mall!']], why: 'Son frases para contar historias.' },
      { id: 'b2u6-e097', k: 'match', pairs: [['Let me', 'tell you about my trip to Petén.'], ['Can you', 'imagine how scared I was?'], ['I felt', 'really nervous before the exam.']], why: 'Son frases para contar historias.' },
      { id: 'b2u6-e097b', k: 'match', pairs: [['Did I ever tell', 'you about my first job?'], ['It was', 'so funny!']], why: 'Son frases para contar historias.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 6 ---------- */
U.pages.push({
  id: 'b2u6-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 6', title: 'Como en tu eWorkbook: Review 6',
  html: `<p class="lead">Luis cuenta una historia en un podcast. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: el mejor resumen', note: 'Como en la plataforma: escucha y elige el mejor resumen.', audio: { label: 'Podcast: A kind stranger', say: ["Hi, I'm Luis. Last month, I went to Guatemala City for a job interview. I didn't know the city well, and I got lost.", "I was really worried because the interview was at ten. Then an old lady at a bus stop asked me, 'Are you OK?' She was very kind.", "I showed her the address, and she said, 'That's near my daughter's office. Come with me!'", "We took the same bus, and we talked about our families the whole time. When we arrived, she walked with me to the door of the building.", "I arrived five minutes early, and I got the job! The next day, I took her some flowers to say thank you."] }, items: [
      { id: 'b2u6-e098', k: 'mc', q: 'Which is the best summary?', o: ['A kind stranger helped Luis get to his interview.', 'Luis got lost and missed his interview.', 'Luis met an old lady at his new job.'], a: 'A kind stranger helped Luis get to his interview.', why: 'Llegó a tiempo gracias a la señora.' }
    ]},
    { title: '2 · Listening: completa las oraciones', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b2u6-e099', k: 'mc', q: 'Luis went to Guatemala City for ___', o: ['a job interview.', 'a wedding.', 'a concert.'], a: 'a job interview.', why: '"for a job interview".' },
      { id: 'b2u6-e100', k: 'mc', q: 'He was worried because ___', o: ['the interview was at ten.', 'he lost his phone.', 'the bus was late.'], a: 'the interview was at ten.', why: '"the interview was at ten".' },
      { id: 'b2u6-e101', k: 'mc', q: 'The lady was at ___', o: ['a bus stop.', 'a café.', 'the office.'], a: 'a bus stop.', why: '"an old lady at a bus stop".' },
      { id: 'b2u6-e102', k: 'mc', q: 'The address was near ___', o: ["her daughter's office.", 'her house.', 'the bus station.'], a: "her daughter's office.", why: '"near my daughter\'s office".' },
      { id: 'b2u6-e103', k: 'mc', q: 'On the bus, they talked about ___', o: ['their families.', 'the weather.', 'the interview.'], a: 'their families.', why: '"we talked about our families".' },
      { id: 'b2u6-e104', k: 'mc', q: 'The next day, Luis ___', o: ['took her some flowers.', 'called her daughter.', 'had lunch with her.'], a: 'took her some flowers.', why: '"I took her some flowers".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 6 (lectura) ---------- */
U.pages.push({
  id: 'b2u6-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 6', title: 'Como en tu eWorkbook: Review 6 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Our family photo game</div>
  <p><span class="en" data-n="1">Every December, my family plays a photo game. My uncle shows us old family photos, and we have to guess who the people are. Last year, it was really (1) … because the prize was a big chocolate cake.</span><span class="en" data-n="2">My little brother wasn't (2) … at first, but he played anyway. Everyone was (3) … when he won! My cousin was (4) … because she wanted the cake.</span><span class="en" data-n="3">Then my uncle showed a photo of me as a baby, crying in the bathtub. It was so (5) …! This year, my uncle is sick and can't come, so we're all a little (6) ….</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: completa con los adjetivos', note: 'Como en la plataforma: completa (1)–(6) con los adjetivos del cuadro.', bank: ['exciting', 'interested', 'surprised', 'annoyed', 'embarrassing', 'disappointed'], items: [
      { id: 'b2u6-e105', k: 'drop', keepOrder: true, q: '(1) Last year, the game was really ___.', o: ['exciting', 'interested', 'surprised', 'annoyed', 'embarrassing', 'disappointed'], a: 'exciting', why: 'El juego (cosa): -ing.' },
      { id: 'b2u6-e106', k: 'drop', keepOrder: true, q: "(2) My little brother wasn't ___ at first.", o: ['exciting', 'interested', 'surprised', 'annoyed', 'embarrassing', 'disappointed'], a: 'interested', why: 'Cómo se sentía: interested.' },
      { id: 'b2u6-e107', k: 'drop', keepOrder: true, q: '(3) Everyone was ___ when he won!', o: ['exciting', 'interested', 'surprised', 'annoyed', 'embarrassing', 'disappointed'], a: 'surprised', why: 'Nadie lo esperaba: surprised.' },
      { id: 'b2u6-e108', k: 'drop', keepOrder: true, q: '(4) My cousin was ___ because she wanted the cake.', o: ['exciting', 'interested', 'surprised', 'annoyed', 'embarrassing', 'disappointed'], a: 'annoyed', why: 'Molesta: annoyed.' },
      { id: 'b2u6-e109', k: 'drop', keepOrder: true, q: '(5) A photo of me crying in the bathtub! It was so ___!', o: ['exciting', 'interested', 'surprised', 'annoyed', 'embarrassing', 'disappointed'], a: 'embarrassing', why: 'La foto (cosa): embarrassing.' },
      { id: 'b2u6-e110', k: 'drop', keepOrder: true, q: "(6) My uncle can't come, so we're all a little ___.", o: ['exciting', 'interested', 'surprised', 'annoyed', 'embarrassing', 'disappointed'], a: 'disappointed', why: 'Cómo se sienten: disappointed.' }
    ]},
    { title: '2 · Reading: True, False o Not enough information', note: 'Como en la plataforma: si el texto no da la información, elige Not enough information.', items: [
      { id: 'b2u6-e111', k: 'mc', keepOrder: true, q: 'The family plays the game every year.', o: ['True', 'False', 'Not enough information'], a: 'True', why: '"Every December".' },
      { id: 'b2u6-e112', k: 'mc', keepOrder: true, q: 'Last year, the prize was money.', o: ['True', 'False', 'Not enough information'], a: 'False', why: 'Era un pastel.' },
      { id: 'b2u6-e113', k: 'mc', keepOrder: true, q: "The writer's little brother won.", o: ['True', 'False', 'Not enough information'], a: 'True', why: '"Everyone was surprised when he won!"' },
      { id: 'b2u6-e114', k: 'mc', keepOrder: true, q: "The writer's cousin ate some of the cake.", o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no lo dice.' },
      { id: 'b2u6-e115', k: 'mc', keepOrder: true, q: 'The uncle is going to play this year.', o: ['True', 'False', 'Not enough information'], a: 'False', why: '"my uncle is sick and can\'t come".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u6-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.48–49 · 6A</td><td>1B, 2, 3A, 3B, 4, 6A, 6B</td><td>pasado simple; -ed / -ing</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.86 · Grammar practice</td><td>1, 2A, 2B, 3</td><td>pasado simple y expresiones de tiempo</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.102 · Vocabulary practice 6A</td><td>1, 2</td><td>adjetivos -ed / -ing</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.50–51 · 6B</td><td>2A, 2B, 3, 5</td><td>abordar un texto; secuenciadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.52 · 6C</td><td>1, 4</td><td>etapas de la vida; preguntas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.103 · Vocabulary practice 6C</td><td>1, 2, 3</td><td>etapas de la vida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.53 · 6C</td><td>5, 7A</td><td>formas de pregunta</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.87 · Grammar practice</td><td>1, 2, 3A, 3B</td><td>formas de pregunta</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.54–55 · 6D</td><td>3, 4, 5A, 7</td><td>contar una historia; mostrar interés</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.152 · 6A</td><td>todos</td><td>pasado simple; -ed / -ing</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.153 · 6B</td><td>todos</td><td>abordar un texto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.154 · 6C</td><td>todos</td><td>formas de pregunta; etapas de la vida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.155 · 6D</td><td>los que no son de audio</td><td>contar una historia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.56–57</td><td>Review and Practice 5–6</td><td>repaso de las unidades 5 y 6</td><td><span class="prio p2">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.156–157</td><td>Review and Practice 6</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al terminar</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.52, ejercicio 3 (pista 6.7); SB p.54–55, ejercicios 1–2, 5B, 6 y 8 (Learning Curve, pistas 6.13–6.18).</li>
  <li><b>Communication practice</b> (SB p.110–111 y p.116–117: 6A, 6C y 6D) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso unidades 5 y 6 ---------- */
U.pages.push({
  id: 'b2u6-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 5 y 6',
  html: `
<p class="lead">El repaso del libro está en SB p.56–57. Aquí tienes ejercicios propios que mezclan las unidades 5 y 6, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.57)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Elige la opción correcta', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b2u6-rp01', k: 'mc', q: "We ___ this song. It's awful!", o: ["don't like", "aren't liking", "doesn't like"], a: "don't like", why: 'like es verbo de estado: presente simple.' },
      { id: 'b2u6-rp02', k: 'mc', q: 'My boss ___ angry.', o: ['is hardly ever', 'hardly ever is', 'does hardly ever be'], a: 'is hardly ever', why: 'Con be, el adverbio va después.' },
      { id: 'b2u6-rp03', k: 'mc', q: 'Where ___ on vacation last year?', o: ['did you go', 'did you went', 'you went'], a: 'did you go', why: 'did + verbo base.' },
      { id: 'b2u6-rp04', k: 'mc', q: '"___ use your phone?" "Sure."', o: ['Can I', 'I can', 'Do I can'], a: 'Can I', why: 'can no usa do: Can I…?' }
    ]},
    { title: 'B. Cambia el tiempo', items: [
      { id: 'b2u6-rp05', k: 'write', instr: 'Escribe en presente continuo:', q: 'They watch TV.', a: ["They're watching TV", 'They are watching TV'], show: "They're watching TV.", why: 'be + -ing.' },
      { id: 'b2u6-rp06', k: 'write', instr: 'Escribe en pasado simple:', q: 'We eat lunch at noon.', a: ['We ate lunch at noon'], show: 'We ate lunch at noon.', why: 'eat – ate.' },
      { id: 'b2u6-rp07', k: 'write', instr: 'Escribe en pasado simple:', q: 'Does he play soccer?', a: ['Did he play soccer'], show: 'Did he play soccer?', why: 'Does → Did.' },
      { id: 'b2u6-rp08', k: 'blank', q: "It's raining, ___ I'm taking an umbrella.", a: ['so'], why: 'Resultado: so.' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b2u6-rp09', k: 'mc', q: 'selfish · mean · rude · relaxed', o: ['relaxed', 'selfish', 'mean', 'rude'], a: 'relaxed', why: 'relaxed es un sentimiento; los otros, personalidad negativa.' },
      { id: 'b2u6-rp10', k: 'mc', q: 'bake bread · collect coins · play chess · grow up', o: ['grow up', 'bake bread', 'collect coins', 'play chess'], a: 'grow up', why: 'grow up es una etapa de la vida; los otros, pasatiempos.' },
      { id: 'b2u6-rp11', k: 'mc', q: 'amazed · terrified · confused · confusing', o: ['confusing', 'amazed', 'terrified', 'confused'], a: 'confusing', why: 'confusing (-ing) describe lo que causa el sentimiento.' },
      { id: 'b2u6-rp12', k: 'mc', q: 'Really? · Lucky you! · Oh no! · Let me tell you about…', o: ['Let me tell you about…', 'Really?', 'Lucky you!', 'Oh no!'], a: 'Let me tell you about…', why: 'Sirve para empezar una historia; las otras muestran interés.' }
    ]}
  ],
  checklist: [
    '5A · Describo a dos amigos con adjetivos de personalidad.',
    '5A · Digo algo que hago cada mes y algo que hago cada año.',
    '5B · Nombro cinco pasatiempos o actividades que me gustan.',
    '5C · Escribo una oración con presente simple y presente continuo.',
    '5D · Escribo una oración sobre mí con because y otra sobre alguien con so.',
    '6A · Escribo dos cosas que hice el fin de semana pasado.',
    '6B · Escribo lo que hice ayer usando after.',
    '6C · Escribo dos preguntas para entrevistar a un músico que me gusta.',
    '6C · Describo dos etapas de la vida de un familiar.',
    '6D · Digo una frase para empezar una historia.',
    '6D · Digo una frase para mostrar interés en una historia.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u6-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Pasado simple</b></td><td>didn't + base · Did…? · was / were · could / couldn't</td></tr>
    <tr><td><b>Tiempo</b></td><td>al principio o al final · at 7:30 · on Monday · in 2019 · last week · two days ago</td></tr>
    <tr><td><b>-ed / -ing</b></td><td>I'm bored (me siento) · It's boring (lo causa)</td></tr>
    <tr><td><b>Leer</b></td><td>título → imágenes → subtítulos → predecir</td></tr>
    <tr><td><b>Secuenciadores</b></td><td>and then · After that, · Two hours later, · After two hours,</td></tr>
    <tr><td><b>Etapas</b></td><td>be born · grow up · fall in love · get engaged · get married · retire</td></tr>
    <tr><td><b>Preguntas</b></td><td>(palabra) + auxiliar + sujeto + verbo · be sin auxiliar · preposición al final</td></tr>
    <tr><td><b>Historias</b></td><td>That reminds me of… · You'll never guess… · At first, I felt…</td></tr>
    <tr><td><b>Interés</b></td><td>Really? · Lucky you! · Oh no! · What happened?</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Antes de seguir, haz el repaso de las unidades 5 y 6 (la sección anterior y SB p.56–57). Según el libro, la Unidad 7, <i>Keep on traveling</i>, trae comparativos, superlativos y <i>(not) as … as</i>, adjetivos útiles, cómo identificar los puntos clave al escuchar, actividades de vacaciones, el pasado continuo con el pasado simple, y cómo escribir una narración con adverbios de modo.</p>
<button class="cta next-unit" type="button" data-goto="b2u7-inicio">Ir a la Unidad 7</button>`,
  checklist: [
    'Uso el pasado simple en afirmativo, negativo y preguntas.',
    'Uso was / were y could / couldn\'t sin did.',
    'Pongo las expresiones de tiempo al principio o al final.',
    'Distingo los adjetivos -ed (cómo me siento) de los -ing (lo que lo causa).',
    'Predigo un texto por el título, las imágenes y los subtítulos.',
    'Ordeno una historia con then, After that, later y after.',
    'Nombro las etapas de la vida, de be born a retire.',
    'Formo preguntas con auxiliar y sujeto en el orden correcto.',
    'Pongo la preposición al final de la pregunta.',
    'Empiezo una historia y digo cómo me sentí.',
    'Muestro interés con respuestas cortas y preguntas.'
  ]
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
