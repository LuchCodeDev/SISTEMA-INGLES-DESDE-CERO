/* =========================================================
   Libro 3 · Unidad 6 · Sports and fitness
   Student's Book p.48–55 (Review 5–6: p.56–57) · Workbook p.152–157
   ========================================================= */
(function(){
var U = { n: 6, title: 'Sports and fitness', es: 'Deporte y forma física', color: '#38AE5E', sb: 'p.48–57', wb: 'p.152–157', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u6-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de deportes y competencias, contar qué había pasado antes de otra cosa, nombrar las partes del cuerpo, repetir lo que otra persona dijo, dar ejemplos, y pedir información sobre un servicio o ayudar a un cliente.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Pasado perfecto</li><li>Estilo indirecto (<i>He said that…</i>)</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Deportes y competencias</li><li>Partes del cuerpo</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>'d</i> y <i>hadn't</i></li><li><i>that</i> débil</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Encontrar información en un texto</li><li>Dar ejemplos</li><li>Pedir información</li><li>Ser servicial</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">6A</span><span class="lt"><b>Winning is everything!</b><span>¡Ganar lo es todo!</span></span><span class="lp">SB p.48</span></div>
    <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Rock 'n' roll on wheels</b><span>Rock and roll sobre ruedas</span></span><span class="lp">SB p.50</span></div>
    <div class="lesson"><span class="lc">6C</span><span class="lt"><b>He said it had changed his life</b><span>Dijo que le había cambiado la vida</span></span><span class="lp">SB p.52</span></div>
    <div class="lesson"><span class="lc">6D</span><span class="lt"><b>Could you tell me…?</b><span>¿Podría decirme…?</span></span><span class="lp">SB p.54</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Pasado simple</b> y <b>participios</b> (Libro 2, 4C; apéndice de irregulares): el pasado perfecto usa <i>had</i> + participio.</li>
      <li><b>Leer buscando detalles</b> (Libro 2, 3B) y <b>skimming</b> (Libro 1, 7B).</li>
      <li><b>say / tell</b> (Libro 2, 5C) y <b>confirmar información</b> (Libro 2, 3D).</li>
    </ul>
  </div>`
});

/* ---------- 6A Deportes y competencias ---------- */
U.pages.push({
  id: 'b3u6-deportes', lesson: '6A', skill: 'Vocabulario', title: 'Deportes y competencias',
  html: `
<p class="lead">En 6A lees sobre el maratón más difícil de la historia, en los Juegos Olímpicos de 1904 (SB p.48). Vocabulary practice (SB p.100) da el vocabulario de las competencias.</p>
<h3>Verbos</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><span class="en">win</span> · <span class="en">lose</span> · <span class="en">tie</span></td><td>ganar · perder · empatar</td></tr>
    <tr><td><span class="en">beat</span></td><td>vencer (a alguien)</td></tr>
    <tr><td><span class="en">score</span></td><td>anotar (un gol, puntos)</td></tr>
    <tr><td><span class="en">take part in</span></td><td>participar en</td></tr>
    <tr><td><span class="en">cheat</span></td><td>hacer trampa</td></tr>
    <tr><td><span class="en">warm up</span></td><td>calentar</td></tr>
    <tr><td><span class="en">give up</span></td><td>rendirse, abandonar</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">win ≠ beat (cuadro Look!)</div><p><b>win</b> + competencia o premio: <span class="en">We won the final.</span> <b>beat</b> + el otro equipo o persona: <span class="en">We beat Comunicaciones 2–0.</span></p></div>
<h3>Personas y cosas</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">athlete</span><span class="es">atleta</span></div>
  <div class="vcard"><span class="en">player</span><span class="es">jugador</span></div>
  <div class="vcard"><span class="en">referee</span><span class="es">árbitro (fútbol)</span></div>
  <div class="vcard"><span class="en">umpire</span><span class="es">árbitro (tenis, béisbol)</span></div>
  <div class="vcard"><span class="en">spectator</span><span class="es">espectador</span></div>
  <div class="vcard"><span class="en">crowd</span><span class="es">el público, la multitud</span></div>
  <div class="vcard"><span class="en">medal</span><span class="es">medalla</span></div>
  <div class="vcard"><span class="en">trophy</span><span class="es">trofeo</span></div>
  <div class="vcard"><span class="en">race</span><span class="es">carrera</span></div>
  <div class="vcard"><span class="en">game</span><span class="es">partido</span></div>
</div>`
});

/* ---------- 6A Pasado perfecto ---------- */
U.pages.push({
  id: 'b3u6-past-perfect', lesson: '6A', skill: 'Gramática', title: 'El pasado perfecto',
  html: `
<p class="lead">El <b>pasado perfecto</b> cuenta una acción que pasó <b>antes de otra</b> en el pasado (cuadro Grammar de SB p.49 y Grammar practice p.86). En español: "había comido", "ya se había ido".</p>
<div class="formula"><span class="f">sujeto</span><span class="op">+</span><span class="f k">had ('d) / hadn't</span><span class="op">+</span><span class="f">participio</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Primero (pasado perfecto)</th><th>Después (pasado simple)</th></tr></thead>
  <tbody>
    <tr><td><span class="en">The game had already started</span></td><td><span class="en">when we arrived at the stadium.</span></td></tr>
    <tr><td><span class="en">She'd trained for months,</span></td><td><span class="en">so she won easily.</span></td></tr>
    <tr><td><span class="en">I hadn't eaten breakfast,</span></td><td><span class="en">so I felt weak during the race.</span></td></tr>
  </tbody>
</table></div>
<p>Pregunta: <span class="en">Had you ever played tennis before the class?</span> → <span class="es">Yes, I had. / No, I hadn't.</span></p>
<div class="note imp"><div class="nt">Compara</div>
  <p><span class="en">When I arrived, the bus left.</span> (llegué y en ese momento salió)</p>
  <p><span class="en">When I arrived, the bus had left.</span> (cuando llegué, ya se había ido)</p>
</div>
<div class="note err"><div class="nt">Cuidado con 'd</div><p><b>'d</b> puede ser <i>had</i> o <i>would</i>. Si sigue un <b>participio</b>, es <i>had</i>: <span class="en">He'd finished.</span> Si sigue el verbo base, es <i>would</i>: <span class="en">He'd finish.</span></p></div>
<h3>Pronunciación: 'd y hadn't (SB p.49, ejercicio 6)</h3>
<p><b>'d</b> casi no se oye, pero está: <span class="en">We'd won.</span> <b>hadn't</b> siempre va fuerte: <span class="en">They <b>hadn't</b> warmed up.</span></p>`
});

/* ---------- 6B Encontrar información ---------- */
U.pages.push({
  id: 'b3u6-informacion', lesson: '6B', skill: 'Lectura', title: 'Encontrar información en un texto largo',
  html: `
<p class="lead">En 6B, un periodista entrevista a una jugadora de rugby en silla de ruedas (SB p.50–51). El cuadro Skill (SB p.50) explica dónde buscar en un texto largo:</p>
<ol>
  <li>Lee el texto rápido y entiende el <b>tema de cada párrafo</b>.</li>
  <li>Lee la pregunta con cuidado y <b>subraya las palabras clave</b>.</li>
  <li><b>Une</b> la pregunta con el párrafo que tiene la información.</li>
  <li>Lee <b>ese párrafo</b> con detalle y responde.</li>
</ol>
<div class="reading">
  <div class="rtitle">Soccer on the street</div>
  <p><b>A. How it started</b></p>
  <p><span class="en">Street soccer started in poor neighborhoods, where children played with a ball made of old socks.</span></p>
  <p><b>B. The rules</b></p>
  <p><span class="en">There are only four players on each team, and a game lasts fourteen minutes.</span></p>
  <p><b>C. A world event</b></p>
  <p><span class="en">Since 2003, the Homeless World Cup has brought together teams from more than 40 countries, such as Mexico, Brazil, and Chile.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Busca el párrafo y responde', items: [
      { id: 'b3u6-r1', k: 'mc', keepOrder: true, q: '¿Qué párrafo dice cuántos jugadores hay?', o: ['A', 'B', 'C'], a: 'B', why: 'B. The rules: "four players on each team".' },
      { id: 'b3u6-r2', k: 'write', instr: 'Responde con un número:', q: 'How long is a game?', a: ['14 minutes', 'fourteen minutes', '14', 'fourteen'], show: 'fourteen minutes', why: 'Párrafo B: "a game lasts fourteen minutes".' },
      { id: 'b3u6-r3', k: 'write', instr: 'Responde con un año:', q: 'When did the Homeless World Cup start?', a: ['2003', 'in 2003'], show: '2003', why: 'Párrafo C: "Since 2003".' },
      { id: 'b3u6-r4', k: 'mc', q: 'What did children use to make a ball?', o: ['Old socks.', 'Old shoes.', 'Plastic bags.'], a: 'Old socks.', why: 'Párrafo A: "a ball made of old socks".' }
    ]}
  ]
});

/* ---------- 6B Dar ejemplos ---------- */
U.pages.push({
  id: 'b3u6-ejemplos', lesson: '6B', skill: 'Lectura', title: 'Dar ejemplos',
  html: `
<p class="lead">El Text builder de 6B (SB p.50) muestra cómo dar ejemplos.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Usa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Hacer una lista de ejemplos (antes de sustantivos)</td><td><b>like</b> · <b>such as</b></td><td><span class="en">I love water sports, like surfing and diving.</span><br><span class="en">Some sports are expensive, such as golf.</span></td></tr>
    <tr><td>Dar un ejemplo con una oración completa (al principio)</td><td><b>For example,</b> · <b>For instance,</b></td><td><span class="en">He's very competitive. For example, he never lets his kids win at chess.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado</div><p><b>like</b> aquí significa "como" (por ejemplo), no "gustar". <b>For example</b> y <b>For instance</b> significan lo mismo y llevan coma.</p></div>`
});

/* ---------- 6C Partes del cuerpo ---------- */
U.pages.push({
  id: 'b3u6-cuerpo', lesson: '6C', skill: 'Vocabulario', title: 'Partes del cuerpo',
  html: `
<p class="lead">En 6C escuchas una entrevista sobre un ejercicio muy intenso de solo tres minutos a la semana (SB p.52). Vocabulary practice (SB p.101) da las partes del cuerpo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Zona</th><th>Palabras</th></tr></thead>
  <tbody>
    <tr><td><b>Cabeza</b></td><td><span class="en">forehead</span> frente · <span class="en">cheek</span> mejilla · <span class="en">lips</span> labios · <span class="en">chin</span> barbilla · <span class="en">neck</span> cuello</td></tr>
    <tr><td><b>Tronco</b></td><td><span class="en">shoulder</span> hombro · <span class="en">chest</span> pecho · <span class="en">back</span> espalda · <span class="en">stomach</span> estómago</td></tr>
    <tr><td><b>Brazos</b></td><td><span class="en">arm</span> brazo · <span class="en">elbow</span> codo · <span class="en">wrist</span> muñeca · <span class="en">hand</span> mano · <span class="en">finger</span> dedo · <span class="en">thumb</span> pulgar</td></tr>
    <tr><td><b>Piernas</b></td><td><span class="en">knee</span> rodilla · <span class="en">ankle</span> tobillo · <span class="en">foot (feet)</span> pie(s) · <span class="en">toes</span> dedos del pie</td></tr>
    <tr><td><b>Por dentro</b></td><td><span class="en">heart</span> corazón · <span class="en">brain</span> cerebro · <span class="en">muscle</span> músculo · <span class="en">bone</span> hueso · <span class="en">skin</span> piel</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Repaso · Libro 3, 1A</div><p>Con el cuerpo se usa el posesivo: <span class="en">I hurt my ankle.</span> · <span class="en">My shoulder hurts.</span></p></div>`
});

/* ---------- 6C Estilo indirecto ---------- */
U.pages.push({
  id: 'b3u6-reported', lesson: '6C', skill: 'Gramática', title: 'El estilo indirecto: <i>He said that…</i>',
  html: `
<p class="lead">Para contar lo que <b>otra persona dijo</b>, el verbo "da un paso atrás" en el tiempo (cuadro Grammar de SB p.53 y Grammar practice p.87).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Lo que dijo</th><th>Lo cuentas así</th></tr></thead>
  <tbody>
    <tr><td>presente simple: <span class="en">"I work at night."</span></td><td>pasado simple: <span class="en">He said (that) he worked at night.</span></td></tr>
    <tr><td>presente continuo: <span class="en">"I'm training."</span></td><td>pasado continuo: <span class="en">She said she was training.</span></td></tr>
    <tr><td>pasado simple: <span class="en">"I lost my keys."</span></td><td>pasado perfecto: <span class="en">He said he had lost his keys.</span></td></tr>
    <tr><td>presente perfecto: <span class="en">"I've finished."</span></td><td>pasado perfecto: <span class="en">She said she had finished.</span></td></tr>
    <tr><td>will: <span class="en">"I'll call you."</span></td><td>would: <span class="en">He said he would call me.</span></td></tr>
    <tr><td>am / is / are going to: <span class="en">"We're going to win."</span></td><td>was / were going to: <span class="en">They said they were going to win.</span></td></tr>
    <tr><td>can: <span class="en">"I can't come."</span></td><td>could: <span class="en">She said she couldn't come.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">said y told (cuadro Look!) · Repaso del Libro 2, 5C</div>
  <p><b>said</b> sin persona: <span class="en">She said (that) she was tired.</span></p>
  <p><b>told</b> + persona: <span class="en">She told me (that) she was tired.</span></p>
  <div class="pair"><span class="wrong"><span>She said me that she was tired.</span></span><span class="right">She told me that she was tired.</span></div>
</div>
<div class="note tip"><div class="nt">Cambian también los pronombres</div><p><span class="en">"I love my job," said Ana.</span> → <span class="en">Ana said she loved her job.</span></p></div>
<h3>Pronunciación: that débil (SB p.53, ejercicio 7)</h3>
<p>En estas oraciones <b>that</b> va débil, casi "dhət", y se puede omitir:</p>
<ul class="ex-list">
  <li><span class="en">He told me that he was hungry.</span><span class="es">Me dijo que tenía hambre.</span></li>
</ul>`
});

/* ---------- 6D Pedir información y ser servicial ---------- */
U.pages.push({
  id: 'b3u6-consultas', lesson: '6D', skill: 'Habla', title: 'Pedir información y ser servicial',
  html: `
<p class="lead">En 6D, Marc quiere inscribirse en un gimnasio y hace preguntas en la recepción (SB p.54–55). El Conversation builder (SB p.54) da frases para preguntar con cortesía:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Empezar a preguntar</th><th>Pedir más información</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Could I speak to someone about…?</span><br><span class="en">Could you give me some information about…, please?</span><br><span class="en">Excuse me, I was hoping you could help me.</span></td><td><span class="en">I'd also like to ask about…</span><br><span class="en">I was told… Is that true?</span><br><span class="en">Just one more thing. Do you…?</span><br><span class="en">Can I double check?</span></td></tr>
  </tbody>
</table></div>
<h3>Ser servicial (cuadro Skill, SB p.55)</h3>
<ul>
  <li>Usa una <b>entonación amable</b>.</li>
  <li>Haz <b>ofrecimientos y sugerencias</b>: <span class="en">Would you like me to…?</span> · <span class="en">Shall I…?</span> · <span class="en">I'll… if you want.</span></li>
  <li>Comprueba que la persona esté <b>satisfecha</b>: <span class="en">Does that sound OK?</span> · <span class="en">Is there anything else I can help you with?</span></li>
</ul>
<div class="dialog" data-dlg="dlg-b3u6">
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Excuse me, I was hoping you could help me. Could you give me some information about swimming classes, please?</span><span class="es">Disculpe, esperaba que me pudiera ayudar. ¿Me podría dar información sobre las clases de natación?</span></span></div>
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">Of course. There are classes on Tuesdays and Thursdays at seven.</span><span class="es">Claro. Hay clases los martes y jueves a las siete.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I was told there's a discount for students. Is that true?</span><span class="es">Me dijeron que hay descuento para estudiantes. ¿Es cierto?</span></span></div>
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">Yes, it's 20 percent. Would you like me to write down the prices for you?</span><span class="es">Sí, es del 20 por ciento. ¿Quiere que le anote los precios?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">That would be great, thanks. Just one more thing. Do I need my own towel?</span><span class="es">Sería genial, gracias. Una cosa más. ¿Necesito mi propia toalla?</span></span></div>
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">No, we give you one. Is there anything else I can help you with?</span><span class="es">No, nosotros le damos una. ¿Hay algo más en que le pueda ayudar?</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b3u6">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u6-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">6A</span><span class="lt"><b>Una historia deportiva</b><span>Escribe sobre un momento deportivo con el pasado simple y el pasado perfecto.</span></span><span class="lp">SB p.49</span></div>
  <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Cinco preguntas</b><span>Escribe cinco preguntas más sobre la entrevista del texto.</span></span><span class="lp">SB p.51</span></div>
  <div class="lesson"><span class="lc">6C</span><span class="lt"><b>Lo que dijo</b><span>Piensa en una noticia o entrevista con un atleta y escribe lo que dijo, en estilo indirecto.</span></span><span class="lp">SB p.53</span></div>
  <div class="lesson"><span class="lc">6D</span><span class="lt"><b>En un restaurante</b><span>Escribe cinco preguntas que podrías hacer en un restaurante.</span></span><span class="lp">SB p.55</span></div>
</div>
<h3>Verbos nuevos de la Unidad 6</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">beat</span></td><td>beat</td><td>beaten</td><td>vencer</td></tr>
    <tr><td><span class="en">lose</span></td><td>lost</td><td>lost</td><td>perder</td></tr>
    <tr><td><span class="en">tie</span></td><td>tied</td><td>tied</td><td>empatar</td></tr>
    <tr><td><span class="en">score</span></td><td>scored</td><td>scored</td><td>anotar</td></tr>
    <tr><td><span class="en">cheat</span></td><td>cheated</td><td>cheated</td><td>hacer trampa</td></tr>
    <tr><td><span class="en">warm up</span></td><td>warmed up</td><td>warmed up</td><td>calentar</td></tr>
    <tr><td><span class="en">take part in</span></td><td>took part in</td><td>taken part in</td><td>participar en</td></tr>
    <tr><td><span class="en">injure</span></td><td>injured</td><td>injured</td><td>lesionar</td></tr>
    <tr><td><span class="en">chase</span></td><td>chased</td><td>chased</td><td>perseguir</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u6-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: pasado perfecto, estilo indirecto y ejemplos',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Pasado perfecto', items: [
      { id: 'b3u6-g01', k: 'blank', q: 'When we got to the stadium, the game ___ (start).', a: ['had started', "'d started", 'had already started'], show: 'had started', why: 'Pasó antes: had + participio.' },
      { id: 'b3u6-g02', k: 'blank', q: 'She was tired because she ___ (not / sleep) well.', a: ["hadn't slept", 'had not slept'], why: "hadn't + participio." },
      { id: 'b3u6-g03', k: 'blank', q: '___ you ever run a marathon before that race?', a: ['Had'], why: 'Pregunta: Had you…?' },
      { id: 'b3u6-g04', k: 'mc', q: 'I couldn\'t pay because I ___ my wallet at home.', o: ['had left', 'leave', 'have left'], a: 'had left', why: 'Lo dejó antes: had left.' },
      { id: 'b3u6-g05', k: 'mc', q: '"He\'d won the race." \'d =', o: ['had', 'would', 'did'], a: 'had', why: 'Le sigue un participio (won): had.' }
    ]},
    { title: 'B. Estilo indirecto', items: [
      { id: 'b3u6-g06', k: 'blank', q: '"I live in Mixco." → She said she ___ in Mixco.', a: ['lived'], why: 'presente → pasado.' },
      { id: 'b3u6-g07', k: 'blank', q: '"I\'ll help you." → He said he ___ help me.', a: ['would'], why: 'will → would.' },
      { id: 'b3u6-g08', k: 'blank', q: '"I can\'t swim." → She said she ___ swim.', a: ["couldn't", 'could not'], why: "can't → couldn't." },
      { id: 'b3u6-g09', k: 'blank', q: '"We\'re going to win." → They said they ___ going to win.', a: ['were'], why: 'are going to → were going to.' },
      { id: 'b3u6-g10', k: 'mc', q: 'He ___ me that he was a referee.', o: ['told', 'said', 'spoke'], a: 'told', why: 'Con persona: told me.' },
      { id: 'b3u6-g11', k: 'write', instr: 'Cuéntalo en estilo indirecto, empieza con "Luis said":', q: '"I have finished the report."', a: ['Luis said he had finished the report', 'Luis said that he had finished the report', "Luis said he'd finished the report"], show: 'Luis said (that) he had finished the report.', why: 'present perfect → past perfect.' }
    ]},
    { title: 'C. Ejemplos', items: [
      { id: 'b3u6-g12', k: 'mc', q: 'I like team sports, ___ soccer and basketball.', o: ['such as', 'for example,', 'for instance,'], a: 'such as', why: 'Lista antes de sustantivos: such as / like.' },
      { id: 'b3u6-g13', k: 'mc', q: 'She\'s very fit. ___, she runs ten kilometers every morning.', o: ['For example', 'Such as', 'Like'], a: 'For example', why: 'Oración completa: For example,' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u6-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: deportes, cuerpo y servicio',
  html: `<p class="lead">Vocabulario de la unidad y frases para pedir información. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Deportes', items: [
      { id: 'b3u6-v01', k: 'mc', q: 'Barcelona ___ Real Madrid 3–1.', o: ['beat', 'won', 'scored'], a: 'beat', why: 'Al otro equipo: beat.' },
      { id: 'b3u6-v02', k: 'mc', q: 'Our team ___ the cup last year.', o: ['won', 'beat', 'tied'], a: 'won', why: 'Una competencia: win → won.' },
      { id: 'b3u6-v03', k: 'mc', q: 'The game ended 2–2. The teams ___.', o: ['tied', 'beat', 'cheated'], a: 'tied', why: 'tie = empatar.' },
      { id: 'b3u6-v04', k: 'mc', q: 'Always ___ before you run, or you can get injured.', o: ['warm up', 'give up', 'cheat'], a: 'warm up', why: 'warm up = calentar.' },
      { id: 'b3u6-v05', k: 'mc', q: 'The ___ gave the player a red card.', o: ['referee', 'spectator', 'crowd'], a: 'referee', why: 'referee = árbitro.' }
    ]},
    { title: 'B. Partes del cuerpo', items: [
      { id: 'b3u6-v06', k: 'mc', q: 'You wear a watch on your ___.', o: ['wrist', 'ankle', 'chin'], a: 'wrist', why: 'wrist = muñeca.' },
      { id: 'b3u6-v07', k: 'mc', q: 'Your ___ is between your foot and your leg.', o: ['ankle', 'elbow', 'shoulder'], a: 'ankle', why: 'ankle = tobillo.' },
      { id: 'b3u6-v08', k: 'mc', q: 'The ___ is in the middle of your arm.', o: ['elbow', 'knee', 'neck'], a: 'elbow', why: 'elbow = codo.' },
      { id: 'b3u6-v09', k: 'write', instr: 'Traduce al inglés:', q: 'rodilla', a: ['knee', 'a knee', 'the knee'], show: 'knee', why: 'knee.' },
      { id: 'b3u6-v10', k: 'write', instr: 'Traduce al inglés:', q: 'hombro', a: ['shoulder', 'a shoulder', 'the shoulder'], show: 'shoulder', why: 'shoulder.' }
    ]},
    { title: 'C. Pedir información', items: [
      { id: 'b3u6-v11', k: 'mc', instr: 'Para empezar a preguntar con cortesía:', o: ['Could you give me some information about the classes, please?', 'Tell me about the classes.', 'Classes?'], a: 'Could you give me some information about the classes, please?', why: 'Frase del Conversation builder.' },
      { id: 'b3u6-v12', k: 'mc', instr: 'Para ofrecer ayuda:', o: ['Would you like me to print it for you?', 'Print it.', 'You print it.'], a: 'Would you like me to print it for you?', why: 'Ofrecimiento: Would you like me to…?' },
      { id: 'b3u6-v13', k: 'blank', q: 'Just one more ___. Do you open on Sundays?', a: ['thing'], why: 'Just one more thing.' },
      { id: 'b3u6-v14', k: 'blank', q: 'Is there anything ___ I can help you with?', a: ['else'], why: 'Is there anything else…?' },
      { id: 'b3u6-v15', k: 'listen', instr: 'Escucha. ¿Qué dijo el entrenador? Escribe la palabra que falta: He said the team was very ___.', say: 'The coach said that the team was very tired after the game.', a: ['tired'], why: '"the team was very tired".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6A ---------- */
U.pages.push({
  id: 'b3u6-ewb-6a', lesson: 'eWorkbook', skill: '6A · Language', title: 'Como en tu eWorkbook: 6A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 3 eWorkbook</i>, Unit 6), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: pasado perfecto o pasado simple', note: 'Como en la plataforma: elige la forma correcta.', items: [
      { id: 'b3u6-w001', k: 'mc', keepOrder: true, q: 'By the time we got to the stadium, the game ___.', o: ['had started', 'started'], a: 'had started', why: 'Pasó antes de que llegáramos: had started.' },
      { id: 'b3u6-w002', k: 'mc', keepOrder: true, q: 'As soon as the referee blew the whistle, the players ___ the field.', o: ['had left', 'left'], a: 'left', why: 'Una acción justo después de la otra: pasado simple.' },
      { id: 'b3u6-w003', k: 'mc', keepOrder: true, q: 'Ana was nervous because she ___ in a race before.', o: ['had never run', 'never ran'], a: 'had never run', why: 'Experiencia anterior a ese momento: had never run.' },
      { id: 'b3u6-w004', k: 'mc', keepOrder: true, q: "I was very hungry during the game. I ___ anything since the night before.", o: ["hadn't eaten", "didn't eat"], a: "hadn't eaten", why: 'since + un momento anterior: pasado perfecto.' },
      { id: 'b3u6-w005', k: 'mc', keepOrder: true, q: 'Yesterday I ___ up at six and went to the gym.', o: ['had got', 'got'], a: 'got', why: 'Acciones en orden: pasado simple.' },
      { id: 'b3u6-w006', k: 'mc', keepOrder: true, q: 'When I turned on the TV, the match ___.', o: ['had already finished', 'already finished'], a: 'had already finished', why: 'Terminó antes de prender la tele.' },
      { id: 'b3u6-w007', k: 'mc', keepOrder: true, q: 'Diego ___ for months, so he won the race easily.', o: ['had trained', 'has trained'], a: 'had trained', why: 'Antes de la carrera: had trained.' },
      { id: 'b3u6-w008', k: 'mc', keepOrder: true, q: 'We ___ the trophy, and then we celebrated with pizza.', o: ['won', 'had won'], a: 'won', why: 'and then: acciones en orden, pasado simple.' },
      { id: 'b3u6-w009', k: 'mc', keepOrder: true, q: "She didn't recognize him because he ___ a lot.", o: ['had changed', 'changed'], a: 'had changed', why: 'Cambió antes de que ella lo viera.' },
      { id: 'b3u6-w010', k: 'mc', keepOrder: true, q: 'First the athletes warmed up, and then the race ___.', o: ['started', 'had started'], a: 'started', why: 'First… then…: pasado simple.' }
    ]},
    { title: '2 · Grammar: un verbo en pasado y otro en pasado perfecto', note: 'Como en la plataforma: escribe los dos verbos. Uno va en pasado simple y el otro en pasado perfecto.', items: [
      { id: 'b3u6-w011', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'When I (get) to the bus stop, the bus (already / leave).', a: ['got, had already left', "got, 'd already left", 'got, had left already'], show: 'got, had already left', why: 'Primero se fue el bus: had already left.' },
      { id: 'b3u6-w012', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'Carla (be) tired because she (not / sleep) well.', a: ["was, hadn't slept", 'was, had not slept'], show: "was, hadn't slept", why: 'No durmió bien antes: hadn\'t slept.' },
      { id: 'b3u6-w013', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'We (lose) the game because our best player (hurt) his knee.', a: ['lost, had hurt', "lost, 'd hurt"], show: 'lost, had hurt', why: 'La lesión fue antes: had hurt.' },
      { id: 'b3u6-w014', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'When I (arrive) at the party, everyone (go) home.', a: ['arrived, had gone', "arrived, 'd gone"], show: 'arrived, had gone', why: 'Se fueron antes de que llegara.' },
      { id: 'b3u6-w015', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'He (not / know) the rules because he (never / play) rugby before.', a: ["didn't know, had never played", 'did not know, had never played', "didn't know, 'd never played"], show: "didn't know, had never played", why: 'Nunca antes: had never played.' },
      { id: 'b3u6-w016', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'I (call) Sofía, but she (already / hear) the news.', a: ['called, had already heard', "called, 'd already heard"], show: 'called, had already heard', why: 'Ya lo sabía antes de la llamada.' },
      { id: 'b3u6-w017', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'The fans (be) angry because the referee (make) a terrible mistake.', a: ['were, had made', "were, 'd made"], show: 'were, had made', why: 'El error fue antes del enojo.' },
      { id: 'b3u6-w018', k: 'write', instr: 'Escribe los dos verbos, separados por coma:', q: 'By the time the doctor (come), the pain (go) away.', a: ['came, had gone', "came, 'd gone"], show: 'came, had gone', why: 'By the time + pasado, pasado perfecto.' }
    ]},
    { title: "3 · Pronunciation: 'd y hadn't", note: 'En la plataforma grabas tu voz. Aquí escucha, elige lo que oyes y repite.', items: [
      { id: 'b3u6-w019', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "She'd finished the race.", o: ["She'd finished", 'She finished'], a: "She'd finished", why: "She'd finished the race." },
      { id: 'b3u6-w020', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "We hadn't eaten.", o: ["We hadn't eaten", "We haven't eaten"], a: "We hadn't eaten", why: "We hadn't eaten." },
      { id: 'b3u6-w021', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'They left early.', o: ["They'd left", 'They left'], a: 'They left', why: 'They left early.' },
      { id: 'b3u6-w022', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "He hadn't trained.", o: ["He hadn't trained", "He didn't train"], a: "He hadn't trained", why: "He hadn't trained." },
      { id: 'b3u6-w023', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I'd never seen a rugby game.", o: ["I'd never seen", "I've never seen"], a: "I'd never seen", why: "I'd never seen a rugby game." },
      { id: 'b3u6-w024', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "You'd played very well.", o: ["You'd played", 'You played'], a: "You'd played", why: "You'd played very well." }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: lee la definición y ordena las letras.', items: [
      { id: 'b3u6-w025', k: 'blank', q: 'To break the rules so you can win: TACHE → ___', a: ['cheat'], why: 'cheat = hacer trampa.' },
      { id: 'b3u6-w026', k: 'blank', q: 'A person who watches a sports event: CEPTATSOR → ___', a: ['spectator'], why: 'spectator = espectador.' },
      { id: 'b3u6-w027', k: 'blank', q: 'To get a goal or a point: ROCES → ___', a: ['score'], why: 'score = anotar.' },
      { id: 'b3u6-w028', k: 'blank', q: 'A person who is good at sports like running and jumping: HELTTAE → ___', a: ['athlete'], why: 'athlete = atleta.' },
      { id: 'b3u6-w029', k: 'blank', q: 'The person who makes sure players follow the rules: FEERERE → ___', a: ['referee'], why: 'referee = árbitro.' },
      { id: 'b3u6-w030', k: 'blank', q: 'A prize, often a big gold cup: PHORTY → ___', a: ['trophy'], why: 'trophy = trofeo.' }
    ]},
    { title: '5 · Vocabulary: verbos y palabras del deporte', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b3u6-w031', k: 'blank', q: 'She won a gold m___ in the 100 meters.', a: ['edal', 'medal'], show: 'medal', why: 'medal = medalla.' },
      { id: 'b3u6-w032', k: 'blank', q: 'The score was 1–1, so the game was a t___.', a: ['ie', 'tie'], show: 'tie', why: 'tie = empate.' },
      { id: 'b3u6-w033', k: 'blank', q: 'A huge c___ watched the game at the stadium.', a: ['rowd', 'crowd'], show: 'crowd', why: 'crowd = multitud.' },
      { id: 'b3u6-w034', k: 'blank', q: 'Always w___ up before you run: walk, stretch and jog slowly.', a: ['arm', 'warm'], show: 'warm', why: 'warm up = calentar.' },
      { id: 'b3u6-w035', k: 'blank', q: 'More than 500 runners will t___ part in the race.', a: ['ake', 'take'], show: 'take', why: 'take part in = participar.' },
      { id: 'b3u6-w036', k: 'blank', q: "The game was hard, but our team didn't g___ up.", a: ['ive', 'give'], show: 'give', why: 'give up = rendirse.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6B ---------- */
U.pages.push({
  id: 'b3u6-ewb-6b', lesson: 'eWorkbook', skill: '6B · Skills', title: 'Como en tu eWorkbook: 6B',
  html: `<p class="lead">Lee el artículo sobre un club de baloncesto en silla de ruedas. Tiene tres párrafos (A–C). En la plataforma buscas información en un texto largo: aquí haces lo mismo.</p>
<div class="reading paras">
  <div class="rtitle">Los Halcones: basketball on wheels</div>
  <p><span class="en" data-n="A">Los Halcones is a wheelchair basketball club in Quetzaltenango. It started in 2015 with only five players, who trained on an old school court. Today, it has more than forty members, both men and women, and some of them are teenagers.</span><span class="en" data-n="B">Wheelchair basketball is very similar to the regular game. There are five players on each team, and the basket is the same height. However, players can't push their wheels more than twice while they are holding the ball. A game has four quarters of ten minutes.</span><span class="en" data-n="C">The club's dream is to play in international tournaments. "We need special sports wheelchairs, such as the ones professional players use," says coach Marta Xicará. "They're very expensive, so we organize events, for example, food sales and fun runs, to raise money."</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué párrafo?', note: 'Como en la plataforma: elige el párrafo de cada resumen. Si el tema no está en el texto, elige –.', items: [
      { id: 'b3u6-w037', k: 'drop', keepOrder: true, q: 'How the game is played → ___', o: ['A', 'B', 'C', '–'], a: 'B', why: 'Párrafo B: las reglas.' },
      { id: 'b3u6-w038', k: 'drop', keepOrder: true, q: 'How the club started → ___', o: ['A', 'B', 'C', '–'], a: 'A', why: 'Párrafo A: empezó en 2015.' },
      { id: 'b3u6-w039', k: 'drop', keepOrder: true, q: 'Famous players from the club → ___', o: ['A', 'B', 'C', '–'], a: '–', why: 'El texto no habla de jugadores famosos.' },
      { id: 'b3u6-w040', k: 'drop', keepOrder: true, q: 'What the club needs → ___', o: ['A', 'B', 'C', '–'], a: 'C', why: 'Párrafo C: sillas especiales.' },
      { id: 'b3u6-w041', k: 'drop', keepOrder: true, q: 'Where the players work → ___', o: ['A', 'B', 'C', '–'], a: '–', why: 'El texto no dice dónde trabajan.' }
    ]},
    { title: '2 · Reading: busca y responde', note: 'Como en la plataforma: primero di en qué párrafo está la respuesta; después escribe una respuesta corta.', items: [
      { id: 'b3u6-w042', k: 'mc', keepOrder: true, q: 'When did the club start? Which paragraph?', o: ['A', 'B', 'C'], a: 'A', why: 'Párrafo A.' },
      { id: 'b3u6-w043', k: 'write', instr: 'Respuesta corta:', q: 'When did the club start?', a: ['2015', 'in 2015'], show: 'in 2015', why: '"It started in 2015".' },
      { id: 'b3u6-w044', k: 'mc', keepOrder: true, q: 'How many players are there on each team? Which paragraph?', o: ['A', 'B', 'C'], a: 'B', why: 'Párrafo B.' },
      { id: 'b3u6-w045', k: 'write', instr: 'Respuesta corta:', q: 'How many players are there on each team?', a: ['five', '5', 'five players', '5 players'], show: 'five', why: '"five players on each team".' },
      { id: 'b3u6-w046', k: 'mc', keepOrder: true, q: 'How long is a game? Which paragraph?', o: ['A', 'B', 'C'], a: 'B', why: 'Párrafo B.' },
      { id: 'b3u6-w047', k: 'write', instr: 'Respuesta corta:', q: 'How long is a game?', a: ['forty minutes', '40 minutes', '40', 'forty', 'four quarters of ten minutes', '4 quarters of 10 minutes'], show: '40 minutes (four quarters of ten minutes)', why: '4 × 10 = 40 minutos.' },
      { id: 'b3u6-w048', k: 'mc', keepOrder: true, q: 'How does the club raise money? Which paragraph?', o: ['A', 'B', 'C'], a: 'C', why: 'Párrafo C.' },
      { id: 'b3u6-w049', k: 'write', instr: 'Respuesta corta:', q: 'How does the club raise money?', a: ['food sales and fun runs', 'with food sales and fun runs', 'it organizes events', 'they organize events', 'events', 'food sales', 'fun runs'], show: 'with food sales and fun runs', why: '"food sales and fun runs".' }
    ]},
    { title: '3 · Reading: dar ejemplos', note: 'Como en la plataforma: elige la palabra correcta.', items: [
      { id: 'b3u6-w050', k: 'drop', keepOrder: true, q: 'We need special wheelchairs, ___ as the ones professional players use.', o: ['example', 'for', 'like', 'such'], a: 'such', why: 'such as + ejemplo.' },
      { id: 'b3u6-w051', k: 'drop', keepOrder: true, q: 'We organize events, ___ example, food sales and fun runs.', o: ['example', 'for', 'like', 'such'], a: 'for', why: 'for example, + ejemplo.' },
      { id: 'b3u6-w052', k: 'drop', keepOrder: true, q: 'The club has players of all ages, ___ teenagers and older adults.', o: ['example', 'for', 'like', 'such'], a: 'like', why: 'like + ejemplo (informal).' },
      { id: 'b3u6-w053', k: 'drop', keepOrder: true, q: 'Many sports are good for your heart. Swimming is a good ___.', o: ['example', 'for', 'like', 'such'], a: 'example', why: 'a good example = un buen ejemplo.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6C ---------- */
U.pages.push({
  id: 'b3u6-ewb-6c', lesson: 'eWorkbook', skill: '6C · Language', title: 'Como en tu eWorkbook: 6C',
  html: `<p class="lead">Estilo indirecto, la palabra <i>that</i> y partes del cuerpo, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: said o told', note: 'Como en la plataforma: elige said o told.', items: [
      { id: 'b3u6-w054', k: 'drop', keepOrder: true, q: 'The coach ___ us to arrive at seven.', o: ['said', 'told'], a: 'told', why: 'told + persona (us).' },
      { id: 'b3u6-w055', k: 'drop', keepOrder: true, q: 'Carlos ___ that he was tired.', o: ['said', 'told'], a: 'said', why: 'said + that (sin persona).' },
      { id: 'b3u6-w056', k: 'drop', keepOrder: true, q: 'She ___ me she had won a medal.', o: ['said', 'told'], a: 'told', why: 'told + persona (me).' },
      { id: 'b3u6-w057', k: 'drop', keepOrder: true, q: 'They ___ the game had been fantastic.', o: ['said', 'told'], a: 'said', why: 'Sin persona: said.' },
      { id: 'b3u6-w058', k: 'drop', keepOrder: true, q: 'My doctor ___ I needed to rest my knee.', o: ['said', 'told'], a: 'said', why: 'Sin persona: said.' },
      { id: 'b3u6-w059', k: 'drop', keepOrder: true, q: 'Who ___ you that?', o: ['said', 'told'], a: 'told', why: 'told + persona (you).' },
      { id: 'b3u6-w060', k: 'drop', keepOrder: true, q: 'He ___ goodbye and left.', o: ['said', 'told'], a: 'said', why: 'say goodbye: expresión fija.' },
      { id: 'b3u6-w061', k: 'drop', keepOrder: true, q: 'Laura ___ her mom she would be home late.', o: ['said', 'told'], a: 'told', why: 'told + persona (her mom).' }
    ]},
    { title: '2 · Grammar: cuéntalo en estilo indirecto', note: 'Como en la plataforma: escribe lo que dijo cada persona. Empieza con el nombre + said.', items: [
      { id: 'b3u6-w062', k: 'write', q: 'Pedro: "I\'m training for a marathon."', a: ['Pedro said he was training for a marathon', 'Pedro said that he was training for a marathon'], show: 'Pedro said (that) he was training for a marathon.', why: "I'm → he was." },
      { id: 'b3u6-w063', k: 'write', q: 'Ana: "I\'ve never played tennis."', a: ['Ana said she had never played tennis', 'Ana said that she had never played tennis', "Ana said she'd never played tennis", "Ana said that she'd never played tennis"], show: 'Ana said (that) she had never played tennis.', why: "I've never played → she had never played." },
      { id: 'b3u6-w064', k: 'write', q: 'Luis: "I hurt my wrist."', a: ['Luis said he had hurt his wrist', 'Luis said that he had hurt his wrist', "Luis said he'd hurt his wrist", "Luis said that he'd hurt his wrist", 'Luis said he hurt his wrist', 'Luis said that he hurt his wrist'], show: 'Luis said (that) he had hurt his wrist.', why: 'hurt (pasado) → had hurt; my → his.' },
      { id: 'b3u6-w065', k: 'write', q: 'Sofía: "I\'ll be at the gym."', a: ['Sofia said she would be at the gym', 'Sofia said that she would be at the gym', "Sofia said she'd be at the gym", "Sofia said that she'd be at the gym"], show: 'Sofía said (that) she would be at the gym.', why: "I'll → she would." },
      { id: 'b3u6-w066', k: 'write', q: 'The players: "We can\'t come on Sunday."', a: ["The players said they couldn't come on Sunday", "The players said that they couldn't come on Sunday", 'The players said they could not come on Sunday', 'The players said that they could not come on Sunday'], show: "The players said (that) they couldn't come on Sunday.", why: "can't → couldn't." },
      { id: 'b3u6-w067', k: 'write', q: 'Marco: "I\'m going to take part in the race."', a: ['Marco said he was going to take part in the race', 'Marco said that he was going to take part in the race'], show: 'Marco said (that) he was going to take part in the race.', why: "I'm going to → he was going to." },
      { id: 'b3u6-w068', k: 'write', q: 'Elena: "I don\'t like swimming."', a: ["Elena said she didn't like swimming", "Elena said that she didn't like swimming", 'Elena said she did not like swimming', 'Elena said that she did not like swimming'], show: "Elena said (that) she didn't like swimming.", why: "don't like → didn't like." }
    ]},
    { title: '3 · Pronunciation: that débil o fuerte', note: 'Como en la plataforma: escucha y repite. ¿that suena débil /ðət/ o fuerte /ðæt/? Pista: en estilo indirecto es débil.', items: [
      { id: 'b3u6-w069', k: 'mc', keepOrder: true, say: 'She said that she was tired.', q: 'She said that she was tired.', o: ['weak /ðət/', 'strong /ðæt/'], a: 'weak /ðət/', why: 'Conecta dos ideas (estilo indirecto): débil.' },
      { id: 'b3u6-w070', k: 'mc', keepOrder: true, say: 'Look at that bike!', q: 'Look at that bike!', o: ['weak /ðət/', 'strong /ðæt/'], a: 'strong /ðæt/', why: 'Señala algo (ese): fuerte.' },
      { id: 'b3u6-w071', k: 'mc', keepOrder: true, say: "He told me that he'd won.", q: "He told me that he'd won.", o: ['weak /ðət/', 'strong /ðæt/'], a: 'weak /ðət/', why: 'Estilo indirecto: débil.' },
      { id: 'b3u6-w072', k: 'mc', keepOrder: true, say: 'That was a great game.', q: 'That was a great game.', o: ['weak /ðət/', 'strong /ðæt/'], a: 'strong /ðæt/', why: 'Demostrativo: fuerte.' },
      { id: 'b3u6-w073', k: 'mc', keepOrder: true, say: 'They said that the gym was closed.', q: 'They said that the gym was closed.', o: ['weak /ðət/', 'strong /ðæt/'], a: 'weak /ðət/', why: 'Estilo indirecto: débil.' },
      { id: 'b3u6-w074', k: 'mc', keepOrder: true, say: "I don't believe that!", q: "I don't believe that!", o: ['weak /ðət/', 'strong /ðæt/'], a: 'strong /ðæt/', why: 'Demostrativo al final: fuerte.' },
      { id: 'b3u6-w075', k: 'mc', keepOrder: true, say: "I think that he's right.", q: "I think that he's right.", o: ['weak /ðət/', 'strong /ðæt/'], a: 'weak /ðət/', why: 'Conecta dos ideas: débil.' },
      { id: 'b3u6-w076', k: 'mc', keepOrder: true, say: "Who's that man?", q: "Who's that man?", o: ['weak /ðət/', 'strong /ðæt/'], a: 'strong /ðæt/', why: 'Demostrativo: fuerte.' }
    ]},
    { title: '4 · Vocabulary: partes del cuerpo', note: 'Como en la plataforma: une cada definición con la parte del cuerpo.', items: [
      { id: 'b3u6-w077', k: 'match', pairs: [['It controls everything you think and do.', 'brain'], ['The part between your neck and your stomach.', 'chest'], ['It is in the middle of your arm.', 'elbow']], why: 'brain = cerebro; chest = pecho; elbow = codo.' },
      { id: 'b3u6-w078', k: 'match', pairs: [['It joins your foot and your leg.', 'ankle'], ['The bottom part of your face, below your mouth.', 'chin'], ['The short, thick finger on your hand.', 'thumb']], why: 'ankle = tobillo; chin = barbilla; thumb = pulgar.' },
      { id: 'b3u6-w079', k: 'match', pairs: [['The part of your face above your eyes.', 'forehead'], ['Food goes here after you eat it.', 'stomach']], why: 'forehead = frente; stomach = estómago.' }
    ]},
    { title: '5 · Vocabulary: completa la parte del cuerpo', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b3u6-w080', k: 'blank', q: 'Lifting weights makes your m___ stronger.', a: ['uscles', 'muscles'], show: 'muscles', why: 'muscles = músculos.' },
      { id: 'b3u6-w081', k: 'blank', q: 'He fell off his bike and broke a b___ in his arm.', a: ['one', 'bone'], show: 'bone', why: 'bone = hueso.' },
      { id: 'b3u6-w082', k: 'blank', q: 'You wear a scarf around your n___.', a: ['eck', 'neck'], show: 'neck', why: 'neck = cuello.' },
      { id: 'b3u6-w083', k: 'blank', q: 'Your h___ beats faster when you run.', a: ['eart', 'heart'], show: 'heart', why: 'heart = corazón.' },
      { id: 'b3u6-w084', k: 'blank', q: 'You have five t___ on each foot.', a: ['oes', 'toes'], show: 'toes', why: 'toes = dedos del pie.' },
      { id: 'b3u6-w085', k: 'blank', q: 'Use sunscreen to protect your s___.', a: ['kin', 'skin'], show: 'skin', why: 'skin = piel.' },
      { id: 'b3u6-w086', k: 'blank', q: 'She wears a ring on her f___.', a: ['inger', 'finger'], show: 'finger', why: 'finger = dedo de la mano.' },
      { id: 'b3u6-w087', k: 'blank', q: 'My watch is on my left w___.', a: ['rist', 'wrist'], show: 'wrist', why: 'wrist = muñeca.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6D ---------- */
U.pages.push({
  id: 'b3u6-ewb-6d', lesson: 'eWorkbook', skill: '6D · Skills', title: 'Como en tu eWorkbook: 6D',
  html: `<p class="lead">Una huésped pide información en la recepción de un hotel. Las actividades 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la conversación.', audio: { label: 'At the hotel reception', say: ["Excuse me, I was hoping you could help me. Could you give me some information about the hotel gym?", "Of course. The gym is on the second floor, and it's open from six in the morning to ten at night.", "Great. I'd also like to ask about the pool. I was told it's closed this week. Is that true?", "I'm afraid so. They're cleaning it this week, but it will open again on Friday. Would you like me to book you a yoga class instead? They're free for guests.", "Oh, that sounds nice. Just one more thing. Do I need to bring my own towel?", "No, you'll find towels in the gym. Shall I give you a map of the hotel?", "Yes, please. Thank you so much.", "You're welcome. Is there anything else I can help you with?"] }, items: [
      { id: 'b3u6-w088', k: 'mc', keepOrder: true, q: 'The gym is on the second floor.', o: ['True', 'False'], a: 'True', why: '"on the second floor".' },
      { id: 'b3u6-w089', k: 'mc', keepOrder: true, q: 'The gym opens at seven in the morning.', o: ['True', 'False'], a: 'False', why: 'Abre a las seis.' },
      { id: 'b3u6-w090', k: 'mc', keepOrder: true, q: 'The pool is closed this week.', o: ['True', 'False'], a: 'True', why: '"I\'m afraid so."' },
      { id: 'b3u6-w091', k: 'mc', keepOrder: true, q: 'Yoga classes are expensive for guests.', o: ['True', 'False'], a: 'False', why: 'Son gratis: "free for guests".' },
      { id: 'b3u6-w092', k: 'mc', keepOrder: true, q: 'The guest needs to bring a towel.', o: ['True', 'False'], a: 'False', why: 'Hay toallas en el gimnasio.' },
      { id: 'b3u6-w093', k: 'mc', keepOrder: true, q: 'The receptionist offers the guest a map.', o: ['True', 'False'], a: 'True', why: '"Shall I give you a map…?"' }
    ]},
    { title: '2 · Speaking: ¿quién lo dice?', note: 'Como en la plataforma: ¿lo dice la huésped (guest), la recepcionista o ninguna (neither)?', items: [
      { id: 'b3u6-w094', k: 'mc', keepOrder: true, q: "I'd also like to ask about the pool.", o: ['Guest', 'Receptionist', 'Neither'], a: 'Guest', why: 'La huésped pide más información.' },
      { id: 'b3u6-w095', k: 'mc', keepOrder: true, q: 'Would you like me to book you a yoga class?', o: ['Guest', 'Receptionist', 'Neither'], a: 'Receptionist', why: 'La recepcionista ofrece ayuda.' },
      { id: 'b3u6-w096', k: 'mc', keepOrder: true, q: 'Could I speak to the manager?', o: ['Guest', 'Receptionist', 'Neither'], a: 'Neither', why: 'Nadie lo dice.' },
      { id: 'b3u6-w097', k: 'mc', keepOrder: true, q: 'Shall I give you a map of the hotel?', o: ['Guest', 'Receptionist', 'Neither'], a: 'Receptionist', why: 'Ofrecimiento: Shall I…?' },
      { id: 'b3u6-w098', k: 'mc', keepOrder: true, q: 'Just one more thing.', o: ['Guest', 'Receptionist', 'Neither'], a: 'Guest', why: 'La huésped tiene otra pregunta.' },
      { id: 'b3u6-w099', k: 'mc', keepOrder: true, q: 'Does that sound OK?', o: ['Guest', 'Receptionist', 'Neither'], a: 'Neither', why: 'Nadie lo dice en esta conversación.' },
      { id: 'b3u6-w100', k: 'mc', keepOrder: true, q: 'Is there anything else I can help you with?', o: ['Guest', 'Receptionist', 'Neither'], a: 'Receptionist', why: 'La recepcionista lo dice al final.' },
      { id: 'b3u6-w101', k: 'mc', keepOrder: true, q: "I was told it's closed this week.", o: ['Guest', 'Receptionist', 'Neither'], a: 'Guest', why: 'La huésped confirma algo que oyó.' }
    ]},
    { title: '3 · Speaking: clasifica las frases', note: 'Como en la plataforma: ¿para qué sirve cada frase?', items: [
      { id: 'b3u6-w102', k: 'mc', keepOrder: true, q: 'Excuse me, I was hoping you could help me.', o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Starting politely', why: 'Para empezar con cortesía.' },
      { id: 'b3u6-w103', k: 'mc', keepOrder: true, q: 'Could I speak to someone about the classes?', o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Starting politely', why: 'Para empezar con cortesía.' },
      { id: 'b3u6-w104', k: 'mc', keepOrder: true, q: 'Could you give me some information about the pool, please?', o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Starting politely', why: 'Para empezar con cortesía.' },
      { id: 'b3u6-w105', k: 'mc', keepOrder: true, q: "I'd also like to ask about the prices.", o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Asking for more information', why: 'also: una pregunta más.' },
      { id: 'b3u6-w106', k: 'mc', keepOrder: true, q: "I was told there's a discount. Is that true?", o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Asking for more information', why: 'Confirma información.' },
      { id: 'b3u6-w107', k: 'mc', keepOrder: true, q: 'Just one more thing. Do you open on Sundays?', o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Asking for more information', why: 'Otra pregunta.' },
      { id: 'b3u6-w108', k: 'mc', keepOrder: true, q: 'Would you like me to call a taxi?', o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Being helpful', why: 'Ofrecimiento.' },
      { id: 'b3u6-w109', k: 'mc', keepOrder: true, q: "I'll print the schedule if you want.", o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Being helpful', why: 'Ofrecimiento.' },
      { id: 'b3u6-w110', k: 'mc', keepOrder: true, q: 'Does that sound OK?', o: ['Starting politely', 'Asking for more information', 'Being helpful'], a: 'Being helpful', why: 'Comprueba que la persona esté satisfecha.' }
    ]},
    { title: '4 · Speaking: completa las conversaciones', note: 'Como en la plataforma: completa las dos conversaciones con las palabras del cuadro.', bank: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], items: [
      { id: 'b3u6-w111', k: 'drop', keepOrder: true, q: 'A (en el gimnasio): Excuse me, I was ___ you could help me.', o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'hoping', why: 'I was hoping you could help me.' },
      { id: 'b3u6-w112', k: 'drop', keepOrder: true, q: "A: I'd ___ like to ask about the swimming classes.", o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'also', why: "I'd also like to ask about…" },
      { id: 'b3u6-w113', k: 'drop', keepOrder: true, q: "A: I was ___ they're free on Mondays. Is that true?", o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'told', why: 'I was told… Is that true?' },
      { id: 'b3u6-w114', k: 'drop', keepOrder: true, q: 'B: Yes, they are. Would you ___ me to show you the pool?', o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'like', why: 'Would you like me to…?' },
      { id: 'b3u6-w115', k: 'drop', keepOrder: true, q: 'C (en el hotel): Just one more ___. Is breakfast included?', o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'thing', why: 'Just one more thing.' },
      { id: 'b3u6-w116', k: 'drop', keepOrder: true, q: 'D: Yes, it is. ___ I bring you a menu?', o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'Shall', why: 'Shall I…?' },
      { id: 'b3u6-w117', k: 'drop', keepOrder: true, q: 'D: I can give you a quieter room. Does that ___ OK?', o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'sound', why: 'Does that sound OK?' },
      { id: 'b3u6-w118', k: 'drop', keepOrder: true, q: 'D: Is there anything ___ I can help you with?', o: ['also', 'else', 'hoping', 'like', 'Shall', 'sound', 'thing', 'told'], a: 'else', why: 'anything else = algo más.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 6 ---------- */
U.pages.push({
  id: 'b3u6-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 6', title: 'Como en tu eWorkbook: Review 6',
  html: `<p class="lead">Óscar habla con Luisa, entrenadora de un centro deportivo. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: partes del cuerpo', note: 'Como en la plataforma: escucha y marca las partes del cuerpo que oyes.', audio: { label: 'At the sports center', say: ["Hi, Óscar. So, how long have you been a member of the sports center?", "For three years. But I stopped coming last year because I hurt my back.", "I'm sorry to hear that. Is your back OK now?", "Yes, it's much better. But my left knee hurts a little when I run.", "OK, so no running for now. What would you like to do?", "Well, I want to lose about five kilos. I weigh 85 kilos now.", "Then let's start with swimming and the bike. Thirty minutes, three times a week. And we'll do some exercises for your shoulders and arms.", "Sounds good. My doctor said I needed to make my muscles stronger."] }, items: [
      { id: 'b3u6-w119', k: 'check', q: 'Which body parts do you hear?', o: ['back', 'knee', 'neck', 'shoulders', 'ankle', 'arms', 'wrist', 'muscles'], a: ['back', 'knee', 'shoulders', 'arms', 'muscles'], why: 'back, knee, shoulders, arms, muscles.' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b3u6-w120', k: 'mc', q: 'How long has Óscar been a member?', o: ['one year', 'three years', 'five years'], a: 'three years', why: '"For three years."' },
      { id: 'b3u6-w121', k: 'mc', q: 'Why did he stop coming?', o: ['He hurt his back.', 'He was too busy.', 'He moved away.'], a: 'He hurt his back.', why: '"because I hurt my back".' },
      { id: 'b3u6-w122', k: 'mc', q: 'What hurts when he runs?', o: ['his left knee', 'his right ankle', 'his back'], a: 'his left knee', why: '"my left knee hurts a little".' },
      { id: 'b3u6-w123', k: 'mc', q: 'How much does he weigh now?', o: ['75 kilos', '80 kilos', '85 kilos'], a: '85 kilos', why: '"I weigh 85 kilos now."' },
      { id: 'b3u6-w124', k: 'mc', q: 'How many times a week will he exercise?', o: ['two', 'three', 'five'], a: 'three', why: '"three times a week".' },
      { id: 'b3u6-w125', k: 'mc', q: 'What did his doctor say?', o: ['He needed stronger muscles.', 'He should stop exercising.', 'He needed to run more.'], a: 'He needed stronger muscles.', why: '"make my muscles stronger".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 6 (lectura) ---------- */
U.pages.push({
  id: 'b3u6-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 6', title: 'Como en tu eWorkbook: Review 6 (lectura)',
  html: `<p class="lead">Lee el blog de Daniela, una corredora.</p>
<div class="reading paras">
  <div class="rtitle">How I hurt my ankle (and what I learned)</div>
  <p><span class="en" data-n="1">Last March, I was training for my first half marathon. I had run every day for two months, and I felt great. Then one morning, I didn't warm up because I was late for work. After ten minutes, I felt a terrible pain in my ankle.</span><span class="en" data-n="2">The doctor said I had injured it badly and I couldn't run for six weeks. I was really upset because I had already paid for the race. But I didn't give up. I went swimming and did exercises to make the muscles in my legs stronger.</span><span class="en" data-n="3">In the end, I took part in a race in July, and I finished it in two hours. My advice? Always warm up, and listen to your body. Rest is part of training, too!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen.', items: [
      { id: 'b3u6-w126', k: 'mc', q: 'Which is the best summary?', o: ['A runner got injured, got better and learned to train more carefully.', 'A runner won her first half marathon in March.', 'Swimming is better for your body than running.'], a: 'A runner got injured, got better and learned to train more carefully.', why: 'Es la historia completa del blog.' }
    ]},
    { title: '2 · Reading: elige la opción correcta', note: 'Como en la plataforma: elige según el blog.', items: [
      { id: 'b3u6-w127', k: 'mc', q: 'In March, Daniela was training for ___', o: ['her first half marathon.', 'a swimming competition.', 'a soccer game.'], a: 'her first half marathon.', why: 'Párrafo 1.' },
      { id: 'b3u6-w128', k: 'mc', q: "Why didn't she warm up?", o: ['She was late for work.', 'She was too tired.', 'She was sick.'], a: 'She was late for work.', why: '"because I was late for work".' },
      { id: 'b3u6-w129', k: 'mc', q: "How long couldn't she run?", o: ['two weeks', 'six weeks', 'two months'], a: 'six weeks', why: '"I couldn\'t run for six weeks".' },
      { id: 'b3u6-w130', k: 'mc', q: 'Why was she upset?', o: ['She had already paid for the race.', 'She had lost her job.', 'She had hurt her knee.'], a: 'She had already paid for the race.', why: 'Párrafo 2.' },
      { id: 'b3u6-w131', k: 'mc', q: 'What did she do while she couldn\'t run?', o: ['She went swimming.', 'She played tennis.', 'She stayed in bed.'], a: 'She went swimming.', why: '"I went swimming".' },
      { id: 'b3u6-w132', k: 'mc', q: 'What is her advice?', o: ['Always warm up.', 'Never run in the morning.', 'Run every day.'], a: 'Always warm up.', why: '"Always warm up".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u6-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.48–49 · 6A</td><td>4, 5A, 5B, 7A</td><td>el maratón de 1904; pasado perfecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.100 · Vocabulary practice 6A</td><td>1, 2, 3, 4</td><td>deportes y competencias</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.86 · Grammar practice</td><td>1, 2, 3</td><td>pasado perfecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.49 · 6A</td><td>8</td><td>pasado simple o perfecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.50–51 · 6B</td><td>2, 3A, 3B, 5, 6</td><td>encontrar información; ejemplos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.52 · 6C</td><td>1</td><td>partes del cuerpo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.101 · Vocabulary practice 6C</td><td>1, 2</td><td>partes del cuerpo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.53 · 6C</td><td>8A, 9</td><td>estilo indirecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.87 · Grammar practice</td><td>1, 2, 3</td><td>estilo indirecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.54–55 · 6D</td><td>4, 8A</td><td>pedir información; ser servicial</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.152 · 6A</td><td>todos</td><td>pasado perfecto; deportes</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.153 · 6B</td><td>todos</td><td>encontrar información</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.154 · 6C</td><td>todos</td><td>estilo indirecto; cuerpo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.155 · 6D</td><td>los que no son de audio</td><td>pedir información</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.56–57</td><td>Review and Practice 5–6</td><td>repaso de las unidades 5 y 6</td><td><span class="prio p2">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.156–157</td><td>Review and Practice 6</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al terminar</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.48, ejercicios 1–2 (pista 6.1); SB p.52–53, ejercicios 2B, 4A, 5A y 6 (pistas 6.10–6.13); SB p.54–55, ejercicios 2, 3, 6 y 7 (Learning Curve, pistas 6.16–6.19).</li>
  <li><b>Communication practice</b> (SB p.109 y p.114: 6A, 6C y 6D) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso unidades 5 y 6 ---------- */
U.pages.push({
  id: 'b3u6-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 5 y 6',
  html: `
<p class="lead">El repaso del libro está en SB p.56–57. Aquí tienes ejercicios propios que mezclan las unidades 5 y 6, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.57)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. ¿Cuál NO es correcta?', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b3u6-rp01', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['The museum built in 1902.', 'The museum was built in 1902.', 'They built the museum in 1902.'], a: 'The museum built in 1902.', why: 'Falta was: pasiva.' },
      { id: 'b3u6-rp02', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['She told that she was tired.', 'She said that she was tired.', 'She told me that she was tired.'], a: 'She told that she was tired.', why: 'told necesita persona: told me.' },
      { id: 'b3u6-rp03', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['When we arrived, the movie already started.', 'When we arrived, the movie had already started.', 'The movie had started before we arrived.'], a: 'When we arrived, the movie already started.', why: 'Pasó antes: had started.' },
      { id: 'b3u6-rp04', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['Did you used to have long hair?', 'Did you use to have long hair?', 'You used to have long hair.'], a: 'Did you used to have long hair?', why: 'Con did: use to.' }
    ]},
    { title: 'B. Completa', items: [
      { id: 'b3u6-rp05', k: 'blank', q: 'Our team ___ (beat) the champions last night!', a: ['beat'], why: 'beat – beat.' },
      { id: 'b3u6-rp06', k: 'blank', q: 'My grandmother ___ (use) to walk to the market every day.', a: ['used'], why: 'used to.' },
      { id: 'b3u6-rp07', k: 'blank', q: '"I\'m hungry." → Ana said that she ___ hungry.', a: ['was'], why: 'is → was.' },
      { id: 'b3u6-rp08', k: 'blank', q: 'Can I ___ your phone? Mine is dead.', a: ['borrow'], why: 'Tú recibes: borrow.' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b3u6-rp09', k: 'mc', q: 'ankle · wrist · elbow · receipt', o: ['receipt', 'ankle', 'wrist', 'elbow'], a: 'receipt', why: 'receipt es de compras; los otros, cuerpo.' },
      { id: 'b3u6-rp10', k: 'mc', q: 'referee · umpire · spectator · refund', o: ['refund', 'referee', 'umpire', 'spectator'], a: 'refund', why: 'refund es de compras; los otros, personas en el deporte.' },
      { id: 'b3u6-rp11', k: 'mc', q: 'heart · brain · stomach · trophy', o: ['trophy', 'heart', 'brain', 'stomach'], a: 'trophy', why: 'trophy es un premio; los otros, órganos.' },
      { id: 'b3u6-rp12', k: 'mc', q: "Would you like me to…? · Shall I…? · I'll… if you want. · I'm afraid I already have plans.", o: ["I'm afraid I already have plans.", 'Would you like me to…?', 'Shall I…?', "I'll… if you want."], a: "I'm afraid I already have plans.", why: 'Es para rechazar; las otras ofrecen ayuda.' }
    ]}
  ],
  checklist: [
    '5A · Nombro cinco cosas que se pueden hacer con el dinero.',
    '5A · Escribo dos oraciones sobre mis abuelos con used to.',
    '5B · Nombro cinco cosas que veo en un centro comercial.',
    '5C · Escribo dos oraciones en pasiva: presente y pasado.',
    '5D · Digo una frase para empezar un correo formal y otra para terminarlo.',
    '5D · Nombro cinco sustantivos que terminan en -ion.',
    '6A · Escribo una oración con el pasado perfecto.',
    '6A · Nombro tres cosas que se pueden ganar.',
    '6B · Escribo una oración con for example y otra con such as.',
    '6C · Nombro cinco partes del cuerpo que tenemos dos veces.',
    '6D · Digo una frase para empezar a pedir información y otra para pedir más.',
    '6D · Digo una frase para comprobar que alguien quedó satisfecho.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u6-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Deportes</b></td><td>win (competencia) · beat (rival) · tie · score · warm up · cheat · referee · crowd · medal</td></tr>
    <tr><td><b>Pasado perfecto</b></td><td>had + participio · lo que pasó antes · 'd + participio = had</td></tr>
    <tr><td><b>Información</b></td><td>tema de cada párrafo → palabras clave → el párrafo correcto</td></tr>
    <tr><td><b>Ejemplos</b></td><td>like / such as + sustantivos · For example, / For instance, + oración</td></tr>
    <tr><td><b>Cuerpo</b></td><td>forehead · cheek · chin · shoulder · elbow · wrist · knee · ankle · heart · bone</td></tr>
    <tr><td><b>Estilo indirecto</b></td><td>un tiempo atrás · will → would · can → could · said / told me</td></tr>
    <tr><td><b>Servicio</b></td><td>Could you give me some information…? · Would you like me to…? · Is there anything else…?</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Antes de seguir, haz el repaso de las unidades 5 y 6 (la sección anterior y SB p.56–57). Según el índice del libro, la Unidad 7, <i>At home</i>, trae los verbos con <i>-ing</i> o infinitivo, los artículos, los objetos de la casa, las tareas del hogar, materiales y ropa, cómo interpretar información y cómo escribir una descripción interesante con el orden correcto de los adjetivos. <button class="cta next-unit" type="button" data-goto="b3u7-inicio">Ir a la Unidad 7</button></p>`,
  checklist: [
    'Uso win con competencias y beat con rivales.',
    'Hablo de deportes: score, tie, warm up, cheat, referee, crowd.',
    'Formo el pasado perfecto para lo que pasó antes.',
    'Distingo \'d = had de \'d = would.',
    'Busco el párrafo correcto para responder una pregunta.',
    'Doy ejemplos con like, such as y For example.',
    'Nombro las partes del cuerpo.',
    'Paso una oración a estilo indirecto.',
    'Uso said sin persona y told con persona.',
    'Pido información con cortesía y ofrezco ayuda.'
  ]
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
