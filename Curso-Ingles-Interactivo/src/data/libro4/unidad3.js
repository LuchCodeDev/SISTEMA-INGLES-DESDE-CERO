/* =========================================================
   Libro 4 · Unidad 3 · People
   Student's Book p.22–29 · Workbook p.134–139
   ========================================================= */
(function(){
var U = { n: 3, title: 'People', es: 'Las personas', color: '#F5A524', sb: 'p.22–29', wb: 'p.134–139', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u3-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás describir la personalidad de alguien, hablar de tus planes, ofrecer ayuda y prometer cosas, buscar información concreta en un texto, explicar razones y resultados, dar datos extra sobre personas y lugares, y dar noticias buenas o malas con tacto.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>El futuro: presente continuo, <i>be going to</i> y <i>will</i></li><li>Oraciones de relativo</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Adjetivos de personalidad</li><li>Las relaciones</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>going to</i> ("gonna")</li><li>Pausas en las oraciones de relativo</li></ul></div>
    <div class="skill"><b>Lectura y conversación</b><ul><li>Buscar información concreta</li><li>Razón y resultado</li><li>Dar y recibir noticias</li><li>Dar malas noticias</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">3A</span><span class="lt"><b>It's a plan</b><span>Es un plan</span></span><span class="lp">SB p.22</span></div>
    <div class="lesson"><span class="lc">3B</span><span class="lt"><b>Born to rebel</b><span>Nacido para rebelarse</span></span><span class="lp">SB p.24</span></div>
    <div class="lesson"><span class="lc">3C</span><span class="lt"><b>Good neighbors, bad neighbors</b><span>Buenos vecinos, malos vecinos</span></span><span class="lp">SB p.26</span></div>
    <div class="lesson"><span class="lc">3D</span><span class="lt"><b>I have some news</b><span>Tengo noticias</span></span><span class="lp">SB p.28</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li>Adjetivos de personalidad (Libro 2, 2C y 5A) y las personas de tu vida (Libro 3, 8A).</li>
      <li><b>will</b> (Libro 2, 8A), <b>be going to</b> (Libro 2, 3C) y el presente continuo para citas (Libro 2, 8C).</li>
      <li><b>who, that, where</b> (Libro 3, 8A) y el <i>scanning</i> (Libro 1, 3B; Libro 3, 4B).</li>
      <li>Verbos de las relaciones (Libro 3, 8C) y <b>because, so</b> (Libro 2, 1B).</li>
    </ul>
  </div>`
});

/* ---------- 3A Personalidad ---------- */
U.pages.push({
  id: 'b4u3-personalidad', lesson: '3A', skill: 'Vocabulario', title: 'Adjetivos de personalidad',
  html: `
<p class="lead">En 3A lees sobre cuatro tipos de personas al hacer planes (SB p.22). Algunos adjetivos son <b>repaso</b> (Libro 2, 2C y 5A); Vocabulary practice (SB p.95) agrega estos:</p>
<div class="vgrid">
  <div class="vcard"><span class="en">easygoing</span><span class="es">relajado, tranquilo</span></div>
  <div class="vcard"><span class="en">sensitive</span><span class="es">sensible (a los sentimientos)</span></div>
  <div class="vcard"><span class="en">reliable</span><span class="es">confiable, cumplido</span></div>
  <div class="vcard"><span class="en">helpful</span><span class="es">servicial</span></div>
  <div class="vcard"><span class="en">organized</span><span class="es">organizado</span></div>
  <div class="vcard"><span class="en">sensible</span><span class="es">sensato</span></div>
  <div class="vcard"><span class="en">confident</span><span class="es">seguro de sí mismo</span></div>
  <div class="vcard"><span class="en">friendly</span><span class="es">amigable</span></div>
  <div class="vcard"><span class="en">anxious</span><span class="es">ansioso, preocupado</span></div>
</div>
<div class="note err"><div class="nt">Falso amigo</div><p><b>sensible</b> = sensato (con sentido común). "Sensible" en español es <span class="en">sensitive</span>.</p></div>
<h3>Lo contrario con un prefijo (SB p.95, ejercicio 2)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Prefijo</th><th>Adjetivos</th></tr></thead>
  <tbody>
    <tr><td><b>un-</b></td><td>unkind, unreliable, unhelpful, unfriendly, unsociable</td></tr>
    <tr><td><b>dis-</b></td><td>dishonest, disorganized</td></tr>
    <tr><td><b>im- / in-</b></td><td>impatient, impolite, insensitive</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">My boss is very reliable. She always keeps her promises.</span><span class="es">Mi jefa es muy cumplida. Siempre cumple sus promesas.</span></li>
  <li><span class="en">Don't be impatient. The bus will come soon.</span><span class="es">No seas impaciente. La camioneta va a pasar pronto.</span></li>
  <li><span class="en">He's a little disorganized. He always loses his keys.</span><span class="es">Es algo desorganizado. Siempre pierde sus llaves.</span></li>
</ul>`
});

/* ---------- 3A El futuro ---------- */
U.pages.push({
  id: 'b4u3-futuro', lesson: '3A', skill: 'Gramática', title: 'El futuro: presente continuo, <i>be going to</i> y <i>will</i>',
  html: `
<p class="lead">Las tres formas son <b>repaso</b> (Libro 2, 3C, 8A y 8C). El cuadro Grammar de SB p.23 y Grammar practice p.80 explican cuándo usar cada una.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>presente continuo</b></td><td>planes ya arreglados, casi siempre con hora o lugar</td><td><span class="en">I'm meeting Ana at the mall at six.</span></td></tr>
    <tr><td><b>be going to</b></td><td>planes e intenciones</td><td><span class="en">I'm going to learn to drive this year.</span></td></tr>
    <tr><td><b>will</b></td><td>ofrecimientos, promesas y decisiones del momento</td><td><span class="en">I'll carry that box for you.</span><br><span class="en">I'll call you tonight, I promise.</span><br><span class="en">It's cold. I'll close the window.</span></td></tr>
    <tr><td><b>Should I / we…?</b></td><td>ofrecer algo o sugerir</td><td><span class="en">Should I bring something to eat?</span><br><span class="en">Should we go for a walk?</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Presente continuo o going to (SB p.80)</div><p>Se parecen. El presente continuo suena a un plan ya fijo y cercano: <span class="en">We're going to Petén next week.</span> Con <i>going to</i> el plan puede ser más lejano: <span class="en">We're going to go to Petén when we have the money.</span></p></div>
<div class="note imp"><div class="nt">Para preguntar por planes</div><p>Lo normal es el presente continuo: <span class="en">What are you doing this weekend?</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>The phone is ringing. I'm going to answer it.</span></span><span class="right">The phone is ringing. I'll answer it.</span></div>
  <div class="pair"><span class="wrong"><span>Will we go to the beach?</span></span><span class="right">Should we go to the beach?</span></div>
</div>`
});

/* ---------- 3A Pronunciación gonna ---------- */
U.pages.push({
  id: 'b4u3-pron-gonna', lesson: '3A', skill: 'Pronunciación', title: '<i>going to</i> suena "gonna"',
  html: `
<p class="lead">En SB p.23 (ejercicio 6): cuando <i>going to</i> va seguido de un <b>verbo</b>, al hablar rápido suena <b>"gonna"</b>. Cuando <i>to</i> va antes de un <b>lugar</b>, no se reduce.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Suena "gonna"</th><th>No suena "gonna"</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I'm going to call my mom.</span></td><td><span class="en">I'm going to the bank.</span></td></tr>
    <tr><td><span class="en">Are you going to buy it?</span></td><td><span class="en">She's going to Xela on Friday.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Solo al hablar</div><p>"Gonna" no se escribe en textos formales: escribe siempre <i>going to</i>.</p></div>`
});

/* ---------- 3B Buscar información concreta ---------- */
U.pages.push({
  id: 'b4u3-buscar', lesson: '3B', skill: 'Lectura', title: 'Leer para encontrar información concreta',
  html: `
<p class="lead">En 3B lees cómo el orden de nacimiento podría influir en la personalidad (SB p.24–25). Es parecido al <i>scanning</i> (Libro 1, 3B; Libro 3, 4B). El cuadro Skill de SB p.24 da tres pasos:</p>
<ol>
  <li>Lee bien la pregunta y <b>subraya las palabras clave</b>.</li>
  <li>Recorre el texto buscando esas palabras o <b>sinónimos</b> y <b>paráfrasis</b> (las mismas ideas con otras palabras).</li>
  <li>Cuando las encuentres, <b>lee esa parte con detalle</b>.</li>
</ol>
<div class="reading paras">
  <div class="rtitle">Oldest, middle, youngest, or only?</div>
  <p><span class="en" data-n="1">Daniel, 34: "I'm the oldest of four. When I was a teenager, I took care of my little brothers after school, so I learned to be responsible very early. Today I'm a nurse, and I think that experience helps me a lot."</span><span class="en" data-n="2">Fernanda, 27: "I'm the middle child. My parents were always busy with my older sister's school and my baby brother, so I spent a lot of time with my friends. I became very independent, and I'm happy about that."</span><span class="en" data-n="3">Rocío, 22: "I'm the youngest. Everyone helped me with everything, and, actually, that's why I'm a bit disorganized now. But I'm also very easygoing and creative. I don't worry much."</span><span class="en" data-n="4">Kevin, 30: "I'm an only child. My parents gave me a lot of attention, but they also expected a lot from me. That's why I'm hardworking, but I hate making mistakes."</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '¿Quién…?', note: 'Subraya las palabras clave de cada pregunta y busca sus sinónimos en el texto.', items: [
      { id: 'b4u3-r1', k: 'mc', keepOrder: true, q: 'Who looked after younger children?', o: ['Daniel', 'Fernanda', 'Rocío', 'Kevin'], a: 'Daniel', why: '"took care of my little brothers" = looked after.' },
      { id: 'b4u3-r2', k: 'mc', keepOrder: true, q: "Who doesn't like getting things wrong?", o: ['Daniel', 'Fernanda', 'Rocío', 'Kevin'], a: 'Kevin', why: '"I hate making mistakes".' },
      { id: 'b4u3-r3', k: 'mc', keepOrder: true, q: 'Who spent a lot of time away from the family?', o: ['Daniel', 'Fernanda', 'Rocío', 'Kevin'], a: 'Fernanda', why: '"I spent a lot of time with my friends".' },
      { id: 'b4u3-r4', k: 'mc', keepOrder: true, q: "Who says they're relaxed?", o: ['Daniel', 'Fernanda', 'Rocío', 'Kevin'], a: 'Rocío', why: '"easygoing… I don\'t worry much".' }
    ]}
  ]
});

/* ---------- 3B Razón y resultado ---------- */
U.pages.push({
  id: 'b4u3-razon', lesson: '3B', skill: 'Lectura', title: 'Conectores de razón y resultado',
  html: `
<p class="lead">El Text builder de SB p.24. Ya conoces <i>because</i> y <i>so</i> (Libro 2, 1B). Ahora se agregan <b>as</b> y <b>since</b> para la razón, y <b>That's why</b> para el resultado.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Da…</th><th>Conector</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td rowspan="2"><b>la razón</b></td><td><b>as</b> (= because)</td><td><span class="en">I'm hungry as I didn't have breakfast.</span></td></tr>
    <tr><td><b>since</b> (= because)</td><td><span class="en">We took a taxi since it was raining.</span></td></tr>
    <tr><td rowspan="2"><b>el resultado</b></td><td><b>so</b></td><td><span class="en">It was raining, so we took a taxi.</span></td></tr>
    <tr><td><b>That's why</b> (empieza oración)</td><td><span class="en">I didn't have breakfast. That's why I'm hungry.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">since también es "desde"</div><p>Con un tiempo (<i>since 2020</i>) significa "desde" (Libro 3, 3C). Entre dos ideas significa "como, ya que".</p></div>`
});

/* ---------- 3C Relaciones ---------- */
U.pages.push({
  id: 'b4u3-relaciones', lesson: '3C', skill: 'Vocabulario', title: 'Las relaciones',
  html: `
<p class="lead">En 3C escuchas qué hace a alguien un buen vecino (SB p.26). Parte de este vocabulario es <b>repaso</b> (Libro 3, 8A y 8C); Vocabulary practice (SB p.95) lo amplía.</p>
<h3>Personas</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">best friend</span><span class="es">mejor amigo</span></div>
  <div class="vcard"><span class="en">close friend</span><span class="es">amigo cercano</span></div>
  <div class="vcard"><span class="en">colleague</span><span class="es">compañero de trabajo</span></div>
  <div class="vcard"><span class="en">classmate</span><span class="es">compañero de clase</span></div>
  <div class="vcard"><span class="en">partner</span><span class="es">pareja</span></div>
  <div class="vcard"><span class="en">couple</span><span class="es">una pareja (los dos)</span></div>
  <div class="vcard"><span class="en">parents</span><span class="es">papá y mamá</span></div>
  <div class="vcard"><span class="en">relative</span><span class="es">pariente</span></div>
  <div class="vcard"><span class="en">next-door neighbor</span><span class="es">vecino de al lado</span></div>
</div>
<h3>Qué pasa en una relación</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><span class="en">get along (well) with</span></td><td>llevarse bien con</td></tr>
    <tr><td><span class="en">get to know someone</span></td><td>llegar a conocer a alguien</td></tr>
    <tr><td><span class="en">introduce someone to someone</span></td><td>presentar a alguien</td></tr>
    <tr><td><span class="en">get together</span></td><td>reunirse, juntarse</td></tr>
    <tr><td><span class="en">have a lot in common</span></td><td>tener mucho en común</td></tr>
    <tr><td><span class="en">argue</span></td><td>discutir</td></tr>
    <tr><td><span class="en">have a falling out</span></td><td>pelearse, distanciarse</td></tr>
    <tr><td><span class="en">make up</span></td><td>reconciliarse</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Falsos amigos</div><p><b>parents</b> = papá y mamá (no "parientes", que es <span class="en">relatives</span>). <b>argue</b> = discutir (no "argumentar").</p></div>`
});

/* ---------- 3C Oraciones de relativo ---------- */
U.pages.push({
  id: 'b4u3-relativas', lesson: '3C', skill: 'Gramática', title: 'Oraciones de relativo: las que identifican y las que agregan',
  html: `
<p class="lead"><i>who, that, where</i> son <b>repaso</b> (Libro 3, 8A). El cuadro Grammar de SB p.27 y Grammar practice p.81 agregan <b>which</b>, <b>whose</b> y las oraciones que solo dan información extra.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pronombre</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>who / that</b></td><td>personas</td><td><span class="en">The woman who lives upstairs is a dentist.</span></td></tr>
    <tr><td><b>which / that</b></td><td>cosas</td><td><span class="en">This is the phone that I want.</span></td></tr>
    <tr><td><b>whose</b> + sustantivo</td><td>de quién es algo</td><td><span class="en">That's the boy whose bike was stolen.</span></td></tr>
    <tr><td><b>where</b></td><td>lugares</td><td><span class="en">That's the school where I studied.</span></td></tr>
  </tbody>
</table></div>
<h3>Dos tipos</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tipo</th><th>Qué hace</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>defining</b> (identifica)</td><td>dice de cuál persona, cosa o lugar hablamos; sin ella, no se entiende</td><td><span class="en">The man who fixed my car is very honest.</span></td></tr>
    <tr><td><b>non-defining</b> (agrega)</td><td>da un dato extra; va entre comas y la oración se entiende sin ella</td><td><span class="en">My uncle, who lives in Cobán, is a farmer.</span><br><span class="en">We went to Antigua, which is my favorite city.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Reglas de las que agregan información</div>
  <ul>
    <li>Siempre llevan <b>comas</b>.</li>
    <li>No se usa <b>that</b>: solo <i>who</i> o <i>which</i>.</li>
    <li>No se puede quitar el pronombre.</li>
  </ul>
</div>
<div class="note tip"><div class="nt">Cuándo se puede quitar el pronombre</div><p>En las que identifican, si el pronombre es el <b>objeto</b> (después viene otro sujeto): <span class="en">She lost the book (that) I lent her.</span> Si es el sujeto, no: <span class="en">She's the woman who speaks French.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>My sister, that lives in Mixco, is a teacher.</span></span><span class="right">My sister, who lives in Mixco, is a teacher.</span></div>
  <div class="pair"><span class="wrong"><span>That's the man who his dog bit me.</span></span><span class="right">That's the man whose dog bit me.</span></div>
</div>`
});

/* ---------- 3C Pausas ---------- */
U.pages.push({
  id: 'b4u3-pron-pausas', lesson: '3C', skill: 'Pronunciación', title: 'Pausas en las oraciones de relativo',
  html: `
<p class="lead">En SB p.27 (ejercicio 8): al hablar, hacemos una <b>pausa</b> donde van las comas, antes de la información extra. En las que identifican no hay pausa.</p>
<ul class="ex-list">
  <li><span class="en">My brother, who is a chef, works in Antigua.</span><span class="es">pausa: tiene un solo hermano</span></li>
  <li><span class="en">My brother who is a chef works in Antigua.</span><span class="es">sin pausa: tiene varios hermanos; habla del que es chef</span></li>
  <li><span class="en">We visited Tikal, which is in Petén.</span><span class="es">pausa antes de which</span></li>
  <li><span class="en">The street where I live is very quiet.</span><span class="es">sin pausa</span></li>
</ul>`
});

/* ---------- 3D Noticias ---------- */
U.pages.push({
  id: 'b4u3-noticias', lesson: '3D', skill: 'Conversación', title: 'Dar y recibir noticias',
  html: `
<p class="lead">En 3D, en Learning Curve, Penny tiene que darle malas noticias a Simon, y Sherry le da una noticia a Penny (SB p.28–29). El Conversation builder (SB p.28):</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>dar una buena noticia</b></td><td><span class="en">Great news! I'm…</span><br><span class="en">Guess what? I'm…</span></td></tr>
    <tr><td><b>dar una mala noticia</b></td><td><span class="en">I'm afraid I have some bad news.</span><br><span class="en">I'm really sorry to say this, but…</span><br><span class="en">You aren't going to believe this, but…</span></td></tr>
    <tr><td><b>responder a una buena</b></td><td><span class="en">I'm so happy for you! That's fantastic news!</span><br><span class="en">I'm absolutely thrilled for you! Congratulations!</span><br><span class="en">That's a relief.</span></td></tr>
    <tr><td><b>responder a una mala</b></td><td><span class="en">Oh no, that's terrible!</span><br><span class="en">What a shame! That's too bad!</span></td></tr>
  </tbody>
</table></div>
<h3>Dar malas noticias con tacto (Skill, SB p.29)</h3>
<ol>
  <li><b>Prepara</b> a la persona: dile que tienes una mala noticia.</li>
  <li><b>Explica</b> brevemente la situación.</li>
  <li>Di <b>exactamente</b> cuál es la noticia.</li>
  <li>Muestra <b>empatía</b>: di que lo sientes.</li>
</ol>
<div class="dialog" data-dlg="dlg-b4u3">
  <div class="dl"><span class="who">Carla</span><span class="says"><span class="en">Luis, I'm afraid I have some bad news.</span><span class="es">Luis, me temo que tengo una mala noticia.</span></span></div>
  <div class="dl"><span class="who">Luis</span><span class="says"><span class="en">Oh no. What is it?</span><span class="es">Ay, no. ¿Qué pasó?</span></span></div>
  <div class="dl"><span class="who">Carla</span><span class="says"><span class="en">You know the band was going to play at your party? Well, their singer is sick.</span><span class="es">¿Sabes que el grupo iba a tocar en tu fiesta? Pues el cantante está enfermo.</span></span></div>
  <div class="dl"><span class="who">Carla</span><span class="says"><span class="en">So, I'm really sorry to say this, but they can't come on Saturday.</span><span class="es">Entonces, lo siento mucho, pero no pueden venir el sábado.</span></span></div>
  <div class="dl"><span class="who">Luis</span><span class="says"><span class="en">What a shame! Well, we'll play music on my phone.</span><span class="es">¡Qué lástima! Bueno, pondremos música en mi teléfono.</span></span></div>
  <div class="dl"><span class="who">Carla</span><span class="says"><span class="en">Good idea. And guess what? My cousin is a DJ. I'll call him!</span><span class="es">Buena idea. ¿Y sabes qué? Mi primo es DJ. ¡Lo voy a llamar!</span></span></div>
  <div class="dl"><span class="who">Luis</span><span class="says"><span class="en">That's fantastic news! Thanks, Carla.</span><span class="es">¡Qué buena noticia! Gracias, Carla.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b4u3">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u3-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">3A</span><span class="lt"><b>Seis ofrecimientos</b><span>Imagina que ayudas a planear una fiesta. Escribe seis ofrecimientos de ayuda.</span></span><span class="lp">SB p.23</span></div>
  <div class="lesson"><span class="lc">3B</span><span class="lt"><b>Los adjetivos del texto</b><span>Subraya los adjetivos de personalidad del texto. ¿Sabes qué significan?</span></span><span class="lp">SB p.25</span></div>
  <div class="lesson"><span class="lc">3C</span><span class="lt"><b>Tu gente</b><span>Escribe cinco oraciones sobre tus parientes y amigos cercanos con información extra entre comas.</span></span><span class="lp">SB p.27</span></div>
  <div class="lesson"><span class="lc">3D</span><span class="lt"><b>La noticia de Ethan</b><span>Imagina cuál es la noticia de Ethan y escribe su conversación con Penny.</span></span><span class="lp">SB p.29</span></div>
</div>
<h3>Verbos nuevos de la Unidad 3</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">argue</span></td><td>argued</td><td>argued</td><td>discutir</td></tr>
    <tr><td><span class="en">make up</span></td><td>made up</td><td>made up</td><td>reconciliarse</td></tr>
    <tr><td><span class="en">get along</span></td><td>got along</td><td>gotten along</td><td>llevarse bien</td></tr>
    <tr><td><span class="en">introduce</span></td><td>introduced</td><td>introduced</td><td>presentar</td></tr>
    <tr><td><span class="en">rebel</span></td><td>rebelled</td><td>rebelled</td><td>rebelarse</td></tr>
    <tr><td><span class="en">persuade</span></td><td>persuaded</td><td>persuaded</td><td>convencer</td></tr>
    <tr><td><span class="en">resign</span></td><td>resigned</td><td>resigned</td><td>renunciar</td></tr>
    <tr><td><span class="en">fire</span></td><td>fired</td><td>fired</td><td>despedir</td></tr>
    <tr><td><span class="en">promise</span></td><td>promised</td><td>promised</td><td>prometer</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u3-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: el futuro, las relativas y los conectores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. El futuro', items: [
      { id: 'b4u3-g01', k: 'mc', q: '"I don\'t have any money for the bus." "Don\'t worry, I ___ you some."', o: ["'ll lend", "'m lending", "'m going to lend"], a: "'ll lend", why: 'Ofrecimiento en el momento: will.' },
      { id: 'b4u3-g02', k: 'mc', q: "We ___ my grandmother on Sunday. We've already bought the bus tickets.", o: ["'re visiting", "'ll visit", 'visit'], a: "'re visiting", why: 'Plan ya arreglado: presente continuo.' },
      { id: 'b4u3-g03', k: 'mc', q: '___ I open the window? It\'s very hot in here.', o: ['Should', 'Will', 'Am'], a: 'Should', why: 'Ofrecer: Should I…?' },
      { id: 'b4u3-g04', k: 'blank', q: "I've decided. I ___ (study) medicine at university.", a: ["'m going to study", 'am going to study'], show: "'m going to study", why: 'Una intención: be going to.' },
      { id: 'b4u3-g05', k: 'blank', q: "I ___ (not tell) anyone your secret. I promise!", a: ["won't tell", 'will not tell'], why: 'Promesa: will.' }
    ]},
    { title: 'B. Oraciones de relativo', items: [
      { id: 'b4u3-g06', k: 'mc', q: "That's the girl ___ brother plays for the national team.", o: ['whose', 'who', 'which'], a: 'whose', why: 'De quién: whose + sustantivo.' },
      { id: 'b4u3-g07', k: 'mc', q: 'We stayed at a hotel ___ had a beautiful pool.', o: ['which', 'who', 'where'], a: 'which', why: 'Cosa y sujeto: which (o that).' },
      { id: 'b4u3-g08', k: 'mc', q: 'My grandfather, ___ is 90, still drives.', o: ['who', 'that', 'which'], a: 'who', why: 'Información extra de una persona: who (nunca that).' },
      { id: 'b4u3-g09', k: 'mc', instr: '¿Cuál está bien puntuada?', o: ['Lake Atitlán, which is in Sololá, is beautiful.', 'Lake Atitlán which is in Sololá is beautiful.', 'Lake Atitlán, that is in Sololá, is beautiful.'], a: 'Lake Atitlán, which is in Sololá, is beautiful.', why: 'Información extra: comas y which.' },
      { id: 'b4u3-g10', k: 'write', instr: 'Une las oraciones con where:', q: "This is the café. I met my wife there.", a: ['This is the café where I met my wife', 'This is the cafe where I met my wife'], show: 'This is the café where I met my wife.', why: 'Lugar: where (sin there).' }
    ]},
    { title: 'C. Razón y resultado', items: [
      { id: 'b4u3-g11', k: 'mc', q: 'I stayed at home ___ I had a cold.', o: ['since', 'so', "that's why"], a: 'since', why: 'Razón: since = because.' },
      { id: 'b4u3-g12', k: 'mc', q: 'The store was closed, ___ we went to another one.', o: ['so', 'as', 'since'], a: 'so', why: 'Resultado: so.' },
      { id: 'b4u3-g13', k: 'mc', q: "My phone died. ___ I didn't answer.", o: ["That's why", 'As', 'Since'], a: "That's why", why: "Resultado en otra oración: That's why." }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u3-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: personalidad, relaciones y noticias',
  html: `<p class="lead">Vocabulario y frases de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Personalidad', items: [
      { id: 'b4u3-v01', k: 'mc', q: 'Ana always does what she promises. She\'s very ___.', o: ['reliable', 'anxious', 'sensitive'], a: 'reliable', why: 'reliable = confiable.' },
      { id: 'b4u3-v02', k: 'mc', q: 'Pedro never gets stressed. He\'s really ___.', o: ['easygoing', 'impatient', 'disorganized'], a: 'easygoing', why: 'easygoing = tranquilo.' },
      { id: 'b4u3-v03', k: 'mc', q: 'The opposite of honest is…', o: ['dishonest', 'unhonest', 'inhonest'], a: 'dishonest', why: 'dis- + honest.' },
      { id: 'b4u3-v04', k: 'mc', instr: '¿Qué significa "sensible"?', o: ['sensato', 'sensible (que se ofende fácil)', 'sentimental'], a: 'sensato', why: 'sensible = con sentido común.' },
      { id: 'b4u3-v05', k: 'blank', q: 'He never waits for anyone. He\'s so ___ (patient).', a: ['impatient'], why: 'im- + patient.' }
    ]},
    { title: 'B. Relaciones', items: [
      { id: 'b4u3-v06', k: 'mc', q: 'I ___ along really well with my cousins.', o: ['get', 'make', 'have'], a: 'get', why: 'get along with.' },
      { id: 'b4u3-v07', k: 'mc', q: 'They had a fight, but they ___ up the next day.', o: ['made', 'got', 'had'], a: 'made', why: 'make up = reconciliarse.' },
      { id: 'b4u3-v08', k: 'mc', q: 'My ___ live in Los Angeles: two aunts and five cousins.', o: ['relatives', 'parents', 'colleagues'], a: 'relatives', why: 'relatives = parientes.' },
      { id: 'b4u3-v09', k: 'blank', q: 'Can you ___ me to your friend? I\'d like to meet her.', a: ['introduce'], why: 'introduce someone to someone.' },
      { id: 'b4u3-v10', k: 'write', instr: 'Traduce al inglés:', q: 'Tenemos mucho en común.', a: ['We have a lot in common'], show: 'We have a lot in common.', why: 'have a lot in common.' }
    ]},
    { title: 'C. Noticias', items: [
      { id: 'b4u3-v11', k: 'mc', instr: 'Te dicen: "I passed my driving test!"', o: ["Congratulations! I'm so happy for you!", 'What a shame!', 'Oh no, that\'s terrible!'], a: "Congratulations! I'm so happy for you!", why: 'Buena noticia.' },
      { id: 'b4u3-v12', k: 'mc', instr: 'Te dicen: "I lost my wallet on the bus."', o: ['Oh no, that\'s terrible!', 'That\'s fantastic news!', "I'm thrilled for you!"], a: 'Oh no, that\'s terrible!', why: 'Mala noticia.' },
      { id: 'b4u3-v13', k: 'mc', instr: 'Para empezar a dar una mala noticia:', o: ["I'm afraid I have some bad news.", 'Guess what?', 'Great news!'], a: "I'm afraid I have some bad news.", why: 'Prepara a la persona.' },
      { id: 'b4u3-v14', k: 'mc', instr: 'Te dicen: "The test results are fine. You\'re not sick."', o: ["That's a relief!", 'What a shame!', 'That\'s too bad!'], a: "That's a relief!", why: 'That\'s a relief = qué alivio.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3A ---------- */
U.pages.push({
  id: 'b4u3-ewb-3a', lesson: 'eWorkbook', skill: '3A · Language', title: 'Como en tu eWorkbook: 3A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 3), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: el futuro', note: 'Como en la plataforma (tu primera nota: 38%): elige la forma correcta.', items: [
      { id: 'b4u3-w001', k: 'drop', keepOrder: true, q: '"Do you know when Ana\'s birthday is?" "No, ___ her later."', o: ["I'll ask", "I'm asking"], a: "I'll ask", why: 'Decisión del momento: will.' },
      { id: 'b4u3-w002', k: 'drop', keepOrder: true, q: "It's a sunny day. ___ go to the lake?", o: ['Will we', 'Should we'], a: 'Should we', why: 'Sugerir: Should we…?' },
      { id: 'b4u3-w003', k: 'drop', keepOrder: true, q: 'What ___ next Saturday?', o: ['will you do', 'are you doing'], a: 'are you doing', why: 'Preguntar por planes: presente continuo.' },
      { id: 'b4u3-w004', k: 'drop', keepOrder: true, q: 'I failed my driving test. ___ help me practice?', o: ['Will you', 'Are you'], a: 'Will you', why: 'Pedir un favor: Will you…?' },
      { id: 'b4u3-w005', k: 'drop', keepOrder: true, q: '___ invite Pedro to the wedding?', o: ['Are we going to', 'Will we'], a: 'Are we going to', why: 'Una intención o plan: going to.' },
      { id: 'b4u3-w006', k: 'drop', keepOrder: true, q: '"I can\'t open this jar." "___ it for you."', o: ["I'm opening", "I'll open"], a: "I'll open", why: 'Ofrecimiento: will.' },
      { id: 'b4u3-w007', k: 'drop', keepOrder: true, q: 'My cousin ___ back from Canada on Friday. Her flight lands at ten.', o: ['will come', 'is coming'], a: 'is coming', why: 'Plan fijo con hora: presente continuo.' },
      { id: 'b4u3-w008', k: 'drop', keepOrder: true, q: "I'm going to the market. ___ get you some fruit?", o: ['Should I', 'Am I going to'], a: 'Should I', why: 'Ofrecer: Should I…?' }
    ]},
    { title: '2 · Grammar: completa las conversaciones', note: 'Como en la plataforma (tu primera nota: 20%): presente continuo, going to, will o should. A veces hay más de una respuesta.', items: [
      { id: 'b4u3-w009', k: 'blank', q: 'A: ___ (you / go) anywhere nice this weekend?', a: ['Are you going', 'Are you going to go'], show: 'Are you going', why: 'Preguntar por planes.' },
      { id: 'b4u3-w010', k: 'blank', q: 'B: Yes, we ___ (visit) my aunt in Cobán. We already have the bus tickets.', a: ["'re visiting", 'are visiting', "'re going to visit", 'are going to visit'], show: "'re visiting", why: 'Plan ya arreglado.' },
      { id: 'b4u3-w011', k: 'blank', q: 'A: I have a great map of Cobán. I ___ (lend) it to you!', a: ["'ll lend", 'will lend'], show: "'ll lend", why: 'Ofrecimiento: will.' },
      { id: 'b4u3-w012', k: 'blank', q: "A: There's a concert in the park tonight. ___ (we / go)?", a: ['Should we go'], why: 'Sugerir: Should we…?' },
      { id: 'b4u3-w013', k: 'blank', q: 'B: Sure! I ___ (meet) you there at eight.', a: ["'ll meet", 'will meet'], show: "'ll meet", why: 'Decisión del momento: will.' },
      { id: 'b4u3-w014', k: 'blank', q: "A: Don't worry about the tickets. I ___ (not forget) them, I promise.", a: ["won't forget", 'will not forget'], why: 'Promesa: will.' }
    ]},
    { title: '3 · Pronunciation: ¿suena "gonna"?', note: 'Como en la plataforma: marca las oraciones donde going to puede sonar "gonna". Escucha y repite.', items: [
      { id: 'b4u3-w015', k: 'check', q: 'Which sentences can have "gonna"? (1)', o: ['Are you going to buy a present?', 'Ana is going to Xela next week.', "I think it's going to rain."], a: ['Are you going to buy a present?', "I think it's going to rain."], why: 'Solo cuando sigue un verbo; antes de un lugar, no.' },
      { id: 'b4u3-w015b', k: 'check', q: 'Which sentences can have "gonna"? (2)', o: ["I'm going to call my teacher.", 'Is Tom going to the concert?', 'Are we going to eat now?'], a: ["I'm going to call my teacher.", 'Are we going to eat now?'], why: 'Solo cuando sigue un verbo; antes de un lugar, no.' }
    ]},
    { title: '4 · Vocabulary: ¿cómo es cada persona?', note: 'Como en la plataforma: elige el adjetivo del cuadro. Sobran dos.', bank: ['confident', 'disorganized', 'dishonest', 'easygoing', 'impatient', 'impolite', 'insensitive', 'unsociable'], items: [
      { id: 'b4u3-w016', k: 'drop', q: "Raúl loves speaking in public and is sure he'll win the competition. → ___", o: ['confident', 'disorganized', 'dishonest', 'easygoing', 'impatient', 'impolite', 'insensitive', 'unsociable'], a: 'confident', why: 'Seguro de sí mismo.' },
      { id: 'b4u3-w017', k: 'drop', q: 'Kim laughed when her friend failed the exam. → ___', o: ['confident', 'disorganized', 'dishonest', 'easygoing', 'impatient', 'impolite', 'insensitive', 'unsociable'], a: 'insensitive', why: 'No piensa en los sentimientos de otros.' },
      { id: 'b4u3-w018', k: 'drop', q: 'Pablo can never find his keys or his homework. → ___', o: ['confident', 'disorganized', 'dishonest', 'easygoing', 'impatient', 'impolite', 'insensitive', 'unsociable'], a: 'disorganized', why: 'Desorganizado.' },
      { id: 'b4u3-w019', k: 'drop', q: "Ana doesn't mind if plans change at the last minute. → ___", o: ['confident', 'disorganized', 'dishonest', 'easygoing', 'impatient', 'impolite', 'insensitive', 'unsociable'], a: 'easygoing', why: 'Tranquila, flexible.' },
      { id: 'b4u3-w020', k: 'drop', q: "Luis never goes out and doesn't talk to his classmates. → ___", o: ['confident', 'disorganized', 'dishonest', 'easygoing', 'impatient', 'impolite', 'insensitive', 'unsociable'], a: 'unsociable', why: 'Poco sociable.' },
      { id: 'b4u3-w021', k: 'drop', q: 'Carla hates waiting in line at the bank. → ___', o: ['confident', 'disorganized', 'dishonest', 'easygoing', 'impatient', 'impolite', 'insensitive', 'unsociable'], a: 'impatient', why: 'Impaciente.' }
    ]},
    { title: '5 · Vocabulary: completa el adjetivo', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b4u3-w022', k: 'blank', q: "You didn't help her when she fell? That was really u___.", a: ['nkind', 'unkind'], show: 'unkind', why: 'unkind = poco amable.' },
      { id: 'b4u3-w023', k: 'blank', q: "Thanks for washing the dishes. You're very h___!", a: ['elpful', 'helpful'], show: 'helpful', why: 'helpful = servicial.' },
      { id: 'b4u3-w024', k: 'blank', q: "Don't count on Max. He's always late and u___.", a: ['nreliable', 'unreliable'], show: 'unreliable', why: 'unreliable = incumplido.' },
      { id: 'b4u3-w025', k: 'blank', q: 'I always feel a___ before an exam.', a: ['nxious', 'anxious'], show: 'anxious', why: 'anxious = ansioso.' },
      { id: 'b4u3-w026', k: 'blank', q: "My sister always makes good decisions. She's very s___.", a: ['ensible', 'sensible'], show: 'sensible', why: 'sensible = sensato.' },
      { id: 'b4u3-w027', k: 'blank', q: "He lied about his age. That's d___.", a: ['ishonest', 'dishonest'], show: 'dishonest', why: 'dishonest = deshonesto.' },
      { id: 'b4u3-w028', k: 'blank', q: "It's i___ to look at your phone while someone is talking to you.", a: ['mpolite', 'impolite'], show: 'impolite', why: 'impolite = maleducado.' },
      { id: 'b4u3-w029', k: 'blank', q: 'Everyone in my new office is so f___. They invited me to lunch.', a: ['riendly', 'friendly'], show: 'friendly', why: 'friendly = amigable.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3B ---------- */
U.pages.push({
  id: 'b4u3-ewb-3b', lesson: 'eWorkbook', skill: '3B · Skills', title: 'Como en tu eWorkbook: 3B',
  html: `<p class="lead">Un artículo con cinco párrafos (A–E) sobre dos gemelas de Xela (una historia inventada).</p>
<div class="reading paras">
  <div class="rtitle">Twins, but so different</div>
  <p><span class="en" data-n="A">Lucía and Marta Gómez are twins from Quetzaltenango. They look almost exactly the same, and when they were children, they often swapped seats at school to confuse their teachers.</span><span class="en" data-n="B">But their personalities are very different. Lucía is confident and sociable – she loves parties and talks to everyone. Marta is quiet and sensitive, and she prefers reading at home.</span><span class="en" data-n="C">Their mother says they were different from the start. "Lucía cried a lot and always wanted attention. Marta was calm. As they grew up, they became even more different."</span><span class="en" data-n="D">Some psychologists believe that brothers and sisters often try to be different from each other. If one child is good at sports, the other may choose music or art, so they don't have to compete.</span><span class="en" data-n="E">Today, Lucía works in sales, which is perfect for her. Marta is a librarian. "We're best friends," Marta says, "since we never want the same things!"</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué párrafo?', note: 'Como en la plataforma: lee rápido y une cada resumen con su párrafo.', items: [
      { id: 'b4u3-w030', k: 'drop', keepOrder: true, q: "The sisters' jobs today. → ___", o: ['A', 'B', 'C', 'D', 'E'], a: 'E', why: 'E: sales y librarian.' },
      { id: 'b4u3-w031', k: 'drop', keepOrder: true, q: 'How the twins played tricks as children. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'A', why: 'A: cambiaban de lugar en la escuela.' },
      { id: 'b4u3-w032', k: 'drop', keepOrder: true, q: 'Why brothers and sisters may choose different interests. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'D', why: 'D: para no competir.' },
      { id: 'b4u3-w033', k: 'drop', keepOrder: true, q: 'How their personalities are different. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'B', why: 'B: sociable vs. quiet.' },
      { id: 'b4u3-w034', k: 'drop', keepOrder: true, q: 'What their mother remembers about them as babies. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'C', why: 'C: lo que dice su mamá.' }
    ]},
    { title: '2 · Reading: busca la respuesta', note: 'Como en la plataforma: busca las palabras clave de cada pregunta y elige.', items: [
      { id: 'b4u3-w035', k: 'mc', q: 'What did the twins do at school?', o: ['They swapped seats.', 'They studied music.', 'They had different teachers.'], a: 'They swapped seats.', why: 'A: "swapped seats".' },
      { id: 'b4u3-w036', k: 'mc', q: 'How different are their personalities?', o: ['very different', 'a little different', 'the same'], a: 'very different', why: 'B: "very different".' },
      { id: 'b4u3-w037', k: 'mc', q: 'What does Marta prefer?', o: ['reading at home', 'going to parties', 'playing sports'], a: 'reading at home', why: 'B: "she prefers reading at home".' },
      { id: 'b4u3-w038', k: 'mc', q: 'According to their mother, when did the differences start?', o: ['when they were babies', 'at school', 'at university'], a: 'when they were babies', why: 'C: "from the start".' },
      { id: 'b4u3-w039', k: 'mc', q: 'Why may siblings choose different interests?', o: ["so they don't have to compete", 'because their parents tell them to', "because it's easier"], a: "so they don't have to compete", why: 'D.' },
      { id: 'b4u3-w040', k: 'mc', q: 'Why are they best friends, according to Marta?', o: ['They never want the same things.', 'They work together.', 'They look the same.'], a: 'They never want the same things.', why: 'E.' }
    ]},
    { title: '3 · Reading: razón y resultado', note: 'Como en la plataforma: elige el conector correcto.', items: [
      { id: 'b4u3-w041', k: 'drop', keepOrder: true, q: "The bus didn't come, ___ I walked to work.", o: ['so', 'since', "that's why"], a: 'so', why: 'Resultado a media oración: so.' },
      { id: 'b4u3-w042', k: 'drop', keepOrder: true, q: "I didn't call you ___ my phone had no battery.", o: ['so', 'since', "that's why"], a: 'since', why: 'Razón: since.' },
      { id: 'b4u3-w043', k: 'drop', keepOrder: true, q: "We lost the final. ___ nobody wants to talk about it.", o: ['As', "That's why", 'Since'], a: "That's why", why: 'Resultado en otra oración.' },
      { id: 'b4u3-w044', k: 'drop', keepOrder: true, q: "Let's start ___ everyone is here.", o: ['since', 'so', "that's why"], a: 'since', why: 'Razón: since.' },
      { id: 'b4u3-w045', k: 'drop', keepOrder: true, q: 'I know her well ___ we went to school together.', o: ["that's why", 'so', 'as'], a: 'as', why: 'Razón: as.' },
      { id: 'b4u3-w046', k: 'drop', keepOrder: true, q: 'It was raining, ___ we stayed at home.', o: ['since', 'so', 'as'], a: 'so', why: 'Resultado: so.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3C ---------- */
U.pages.push({
  id: 'b4u3-ewb-3c', lesson: 'eWorkbook', skill: '3C · Language', title: 'Como en tu eWorkbook: 3C',
  html: `<p class="lead">Oraciones de relativo, pausas y relaciones, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: elige el pronombre', note: 'Como en la plataforma: elige el pronombre. "–" significa que se puede quitar.', items: [
      { id: 'b4u3-w047', k: 'mc', q: 'We visited Flores, ___ my grandmother was born.', o: ['where', 'which', 'who'], a: 'where', why: 'Lugar: where.' },
      { id: 'b4u3-w048', k: 'mc', q: 'The cake, ___ was delicious, disappeared in minutes.', o: ['which', 'that', 'who'], a: 'which', why: 'Info extra de una cosa: which (no that).' },
      { id: 'b4u3-w049', k: 'mc', q: "She's the doctor ___ helped my mother.", o: ['who', 'which', 'whose'], a: 'who', why: 'Persona y sujeto: who.' },
      { id: 'b4u3-w050', k: 'mc', q: 'Is this the jacket ___ you want?', o: ['–', 'where', 'whose'], a: '–', why: 'Es objeto: se puede quitar (o usar that).' },
      { id: 'b4u3-w051', k: 'mc', q: 'Raúl, ___ sister is my best friend, is a pilot.', o: ['whose', 'who', 'which'], a: 'whose', why: 'De quién: whose.' },
      { id: 'b4u3-w052', k: 'mc', q: 'The prize goes to the student ___ writes the best story.', o: ['who', '–', 'whose'], a: 'who', why: 'Es sujeto: no se puede quitar.' },
      { id: 'b4u3-w053', k: 'mc', q: "That's the restaurant ___ we had lunch.", o: ['where', 'which', 'who'], a: 'where', why: 'Lugar: where.' },
      { id: 'b4u3-w054', k: 'mc', q: 'My phone, ___ I bought last year, already has problems.', o: ['which', 'that', '–'], a: 'which', why: 'Info extra: which, y no se quita.' }
    ]},
    { title: '2 · Grammar: escribe la oración de relativo', note: 'Como en la plataforma: une la información. Usa comas si es información extra y quita el pronombre cuando se pueda.', items: [
      { id: 'b4u3-w055', k: 'write', q: 'The phone is broken. (I bought it last week.)', a: ['The phone I bought last week is broken', 'The phone that I bought last week is broken', 'The phone which I bought last week is broken'], show: 'The phone I bought last week is broken.', why: 'Objeto: se puede quitar el pronombre.' },
      { id: 'b4u3-w056', k: 'write', q: "My aunt is learning to surf. (She's 60.)", a: ["My aunt, who's 60, is learning to surf", 'My aunt, who is 60, is learning to surf'], show: "My aunt, who's 60, is learning to surf.", why: 'Info extra: comas y who.' },
      { id: 'b4u3-w057', k: 'write', q: 'The man is very happy. (His team won.)', a: ['The man whose team won is very happy'], show: 'The man whose team won is very happy.', why: 'whose + team.' },
      { id: 'b4u3-w058', k: 'write', q: 'This is the market. (My mom sells vegetables there.)', a: ['This is the market where my mom sells vegetables'], show: 'This is the market where my mom sells vegetables.', why: 'Lugar: where (sin there).' },
      { id: 'b4u3-w059', k: 'write', q: "Antigua is full of tourists. (It's an old colonial city.)", a: ["Antigua, which is an old colonial city, is full of tourists"], show: 'Antigua, which is an old colonial city, is full of tourists.', why: 'Info extra: comas y which.' },
      { id: 'b4u3-w060', k: 'write', q: 'The woman is my neighbor. (You saw her yesterday.)', a: ['The woman you saw yesterday is my neighbor', 'The woman who you saw yesterday is my neighbor', 'The woman that you saw yesterday is my neighbor'], show: 'The woman you saw yesterday is my neighbor.', why: 'Objeto: se puede quitar.' }
    ]},
    { title: '3 · Pronunciation: ¿hay pausa?', note: 'En la plataforma grabas tu voz. Aquí escucha y decide si hay pausa (coma). Después repite.', items: [
      { id: 'b4u3-w061', k: 'mc', keepOrder: true, say: 'We often eat pepián, which is a Guatemalan dish.', q: 'We often eat pepián which is a Guatemalan dish.', o: ['Con pausa (coma)', 'Sin pausa'], a: 'Con pausa (coma)', why: 'Información extra.' },
      { id: 'b4u3-w062', k: 'mc', keepOrder: true, say: 'Is that the man who lives next to Ana?', q: 'Is that the man who lives next to Ana?', o: ['Con pausa (coma)', 'Sin pausa'], a: 'Sin pausa', why: 'Identifica al hombre.' },
      { id: 'b4u3-w063', k: 'mc', keepOrder: true, say: 'My colleagues, who are really friendly, made me a cake.', q: 'My colleagues who are really friendly made me a cake.', o: ['Con pausa (coma)', 'Sin pausa'], a: 'Con pausa (coma)', why: 'Información extra.' },
      { id: 'b4u3-w064', k: 'mc', keepOrder: true, say: 'I get along well with my sister, who is two years older.', q: 'I get along well with my sister who is two years older.', o: ['Con pausa (coma)', 'Sin pausa'], a: 'Con pausa (coma)', why: 'Información extra.' },
      { id: 'b4u3-w065', k: 'mc', keepOrder: true, say: 'The town where I grew up is very small.', q: 'The town where I grew up is very small.', o: ['Con pausa (coma)', 'Sin pausa'], a: 'Sin pausa', why: 'Identifica el pueblo.' },
      { id: 'b4u3-w066', k: 'mc', keepOrder: true, say: "This ring, which was my grandmother's, is very special.", q: "This ring which was my grandmother's is very special.", o: ['Con pausa (coma)', 'Sin pausa'], a: 'Con pausa (coma)', why: 'Información extra.' }
    ]},
    { title: '4 · Vocabulary: ¿verdadero o falso?', note: 'Como en la plataforma: lee y decide.', items: [
      { id: 'b4u3-w067', k: 'mc', keepOrder: true, q: 'A close friend must live in your neighborhood.', o: ['True', 'False'], a: 'False', why: 'Un amigo cercano puede vivir lejos.' },
      { id: 'b4u3-w068', k: 'mc', keepOrder: true, q: 'Your parents are your mother and your father.', o: ['True', 'False'], a: 'True', why: 'parents = papá y mamá.' },
      { id: 'b4u3-w069', k: 'mc', keepOrder: true, q: 'It can be sad to have a falling out with a friend.', o: ['True', 'False'], a: 'True', why: 'Pelearse con un amigo puede doler.' },
      { id: 'b4u3-w070', k: 'mc', keepOrder: true, q: 'If two people make up, they stop being friends.', o: ['True', 'False'], a: 'False', why: 'make up = reconciliarse.' },
      { id: 'b4u3-w071', k: 'mc', keepOrder: true, q: 'Colleagues are people you work with.', o: ['True', 'False'], a: 'True', why: 'colleague = compañero de trabajo.' },
      { id: 'b4u3-w072', k: 'mc', keepOrder: true, q: 'You introduce two people who already know each other well.', o: ['True', 'False'], a: 'False', why: 'Se presenta a quien no se conoce.' },
      { id: 'b4u3-w073', k: 'mc', keepOrder: true, q: 'Your next-door neighbor lives in the house next to yours.', o: ['True', 'False'], a: 'True', why: 'next-door = de al lado.' },
      { id: 'b4u3-w074', k: 'mc', keepOrder: true, q: 'A couple is two people in a romantic relationship.', o: ['True', 'False'], a: 'True', why: 'couple = pareja.' }
    ]},
    { title: '5 · Vocabulary: mi vida en la capital', note: 'Como en la plataforma: la primera letra ya está; escribe el resto. Las oraciones van en orden.', items: [
      { id: 'b4u3-w075', k: 'blank', q: "When I moved to Guatemala City for work, my new c___ were nice,", a: ['olleagues', 'colleagues'], show: 'colleagues', why: 'colleagues = compañeros de trabajo.' },
      { id: 'b4u3-w076', k: 'blank', q: 'but I missed my b___ friend, Javier, from Huehuetenango.', a: ['est', 'best'], show: 'best', why: 'best friend.' },
      { id: 'b4u3-w077', k: 'blank', q: 'Then I joined a soccer team, and slowly I got to k___ people.', a: ['now', 'know'], show: 'know', why: 'get to know.' },
      { id: 'b4u3-w078', k: 'blank', q: 'Now I get a___ really well with a guy called Mario.', a: ['long', 'along'], show: 'along', why: 'get along with.' },
      { id: 'b4u3-w079', k: 'blank', q: 'In fact, Mario i___ me to my girlfriend, Ana.', a: ['ntroduced', 'introduced'], show: 'introduced', why: 'introduce someone to someone.' },
      { id: 'b4u3-w080', k: 'blank', q: 'Ana and I have a lot in c___: we both love hiking.', a: ['ommon', 'common'], show: 'common', why: 'have a lot in common.' },
      { id: 'b4u3-w081', k: 'blank', q: 'We sometimes a___ about soccer,', a: ['rgue', 'argue'], show: 'argue', why: 'argue = discutir.' },
      { id: 'b4u3-w082', k: 'blank', q: 'but we always m___ up quickly.', a: ['ake', 'make'], show: 'make', why: 'make up = reconciliarse.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3D ---------- */
U.pages.push({
  id: 'b4u3-ewb-3d', lesson: 'eWorkbook', skill: '3D · Skills', title: 'Como en tu eWorkbook: 3D',
  html: `<p class="lead">Andrea le da noticias a su compañera de cuarto, Sofía. Las actividades 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la conversación.', audio: { label: 'Andrea y Sofía', say: ["Sofía, I'm afraid I have some bad news.", 'Oh no. What is it?', "Your cousin Mike called while you were out. You know he was flying here from Houston tomorrow? Well, his flight was canceled because of a storm.", "Oh no, that's terrible! I was so excited to see him.", 'I know. What a shame.', 'Did he say anything else?', "Wait – guess what? He just sent a message. He found a seat on another flight. He's arriving on Friday morning!", "Oh, that's a relief! Only one day late.", "I'm so happy for you. Should I make a cake for him?", "That would be fantastic. Thanks!"] }, items: [
      { id: 'b4u3-w083', k: 'mc', keepOrder: true, q: 'Sofía was at home when Mike called.', o: ['True', 'False'], a: 'False', why: '"while you were out".' },
      { id: 'b4u3-w084', k: 'mc', keepOrder: true, q: 'Mike was going to fly from Houston.', o: ['True', 'False'], a: 'True', why: '"flying here from Houston".' },
      { id: 'b4u3-w085', k: 'mc', keepOrder: true, q: 'His flight was canceled because of a storm.', o: ['True', 'False'], a: 'True', why: '"because of a storm".' },
      { id: 'b4u3-w086', k: 'mc', keepOrder: true, q: 'Mike forgot his passport.', o: ['True', 'False'], a: 'False', why: 'El vuelo se canceló.' },
      { id: 'b4u3-w087', k: 'mc', keepOrder: true, q: 'Mike is arriving on Friday morning.', o: ['True', 'False'], a: 'True', why: '"He\'s arriving on Friday morning!"' },
      { id: 'b4u3-w088', k: 'mc', keepOrder: true, q: 'Andrea offers to make a cake.', o: ['True', 'False'], a: 'True', why: '"Should I make a cake for him?"' }
    ]},
    { title: '2 · Speaking: ¿qué frase usan?', note: 'Como en la plataforma: escucha otra vez y elige la frase exacta.', items: [
      { id: 'b4u3-w089', k: 'mc', q: 'How does Andrea give the bad news?', o: ["I'm afraid I have some bad news.", "I'm sorry, but I have something bad to tell you.", "You aren't going to believe this."], a: "I'm afraid I have some bad news.", why: 'Primera frase.' },
      { id: 'b4u3-w090', k: 'mc', q: 'How does Sofía respond?', o: ["Oh no, that's terrible!", "Oh, that's horrible!", "I don't believe it!"], a: "Oh no, that's terrible!", why: 'Responde a una mala noticia.' },
      { id: 'b4u3-w091', k: 'mc', q: 'How does Andrea show sympathy?', o: ['What a shame.', "That's not fair.", 'Poor you.'], a: 'What a shame.', why: '"I know. What a shame."' },
      { id: 'b4u3-w092', k: 'mc', q: 'How does Andrea give the good news?', o: ['Guess what?', 'Great news!', 'I have good news.'], a: 'Guess what?', why: '"Wait – guess what?"' },
      { id: 'b4u3-w093', k: 'mc', q: 'How does Sofía respond?', o: ["Oh, that's a relief!", "That's fantastic news!", "I'm so happy!"], a: "Oh, that's a relief!", why: 'Alivio.' },
      { id: 'b4u3-w094', k: 'mc', q: 'How does Andrea show that she is happy for Sofía?', o: ["I'm so happy for you.", 'Congratulations!', "That's wonderful!"], a: "I'm so happy for you.", why: '"I\'m so happy for you."' }
    ]},
    { title: '3 · Speaking: completa las conversaciones', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b4u3-w095', k: 'blank', q: 'A: I have some good n___! I got the job!', a: ['ews', 'news'], show: 'news', why: 'good news.' },
      { id: 'b4u3-w096', k: 'blank', q: 'B: C___! When do you start?', a: ['ongratulations', 'congratulations'], show: 'Congratulations', why: 'Para felicitar.' },
      { id: 'b4u3-w097', k: 'blank', q: "A: I'm really s___ to say this, but I can't come to your party.", a: ['orry', 'sorry'], show: 'sorry', why: "I'm really sorry to say this, but…" },
      { id: 'b4u3-w098', k: 'blank', q: 'B: Oh, what a s___! I really wanted you to be there.', a: ['hame', 'shame'], show: 'shame', why: 'What a shame!' },
      { id: 'b4u3-w099', k: 'blank', q: "A: Great news! The doctor says I'm fine. B: Oh, that's a r___!", a: ['elief', 'relief'], show: 'relief', why: "That's a relief!" },
      { id: 'b4u3-w100', k: 'blank', q: 'A: G___ what? I won a scholarship to study in Canada!', a: ['uess', 'guess'], show: 'Guess', why: 'Guess what?' }
    ]},
    { title: '4 · Speaking: da una mala noticia', note: 'En la plataforma escribes tú lo que dice el maestro. Aquí elige la mejor frase para cada paso del cuadro Skill; después dila con tus palabras.', items: [
      { id: 'b4u3-w101', k: 'mc', instr: 'Paso 1: prepara a la alumna.', o: ["Cara, I'm afraid I have some bad news.", 'You failed, Cara.', 'Congratulations, Cara!'], a: "Cara, I'm afraid I have some bad news.", why: 'Primero se prepara a la persona.' },
      { id: 'b4u3-w102', k: 'mc', instr: 'Paso 2: explica la situación.', o: ['You know you needed a B to get into the program.', "I'm so happy for you.", 'Guess what?'], a: 'You know you needed a B to get into the program.', why: 'Se explica brevemente.' },
      { id: 'b4u3-w103', k: 'mc', instr: 'Paso 3: da la noticia.', o: ["Well, your grade was a C, so they can't accept you.", "That's a relief.", 'What a shame!'], a: "Well, your grade was a C, so they can't accept you.", why: 'Se dice exactamente qué pasó.' },
      { id: 'b4u3-w104', k: 'mc', instr: 'Paso 4: muestra empatía.', o: ["I'm really sorry. You can take the exam again in June.", 'Too bad for you.', 'Great news!'], a: "I'm really sorry. You can take the exam again in June.", why: 'Se muestra empatía.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 3 ---------- */
U.pages.push({
  id: 'b4u3-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 3', title: 'Como en tu eWorkbook: Review 3',
  html: `<p class="lead">Rosa e Inés cuentan cómo se conocieron. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿en qué orden?', note: 'Como en la plataforma (tu primera nota: 0%): escucha y toca las palabras en el orden en que las oyes.', audio: { label: 'Podcast: Friends for Life', say: ["Today on Friends for Life, we're talking to Rosa and Inés, who are best friends now, but who had a terrible first meeting. Rosa, what happened?", "We met at my cousin's wedding. A friend of the bride introduced us. She thought we'd have a lot in common.", "But at first I thought Rosa was unfriendly. She didn't say much. Now I know she's just shy.", "And I thought Inés was really sociable and confident. Anyway, I was so nervous that I dropped my coffee all over her white dress!", "I ran to find some water, and when I came back, Rosa had disappeared.", "I was so embarrassed that I went to hide in the bathroom!", "I found her there, and we started laughing. Before we left, we exchanged phone numbers.", "And last year, we went on a trip to Mexico together!"] }, items: [
      { id: 'b4u3-w105', k: 'order', w: ['wedding', 'coffee', 'dress', 'bathroom', 'phone numbers', 'trip'], why: 'wedding → coffee → dress → bathroom → phone numbers → trip.' }
    ]},
    { title: '2 · Listening: una o dos palabras', note: 'Como en la plataforma (tu primera nota: 55%): escucha otra vez y completa.', items: [
      { id: 'b4u3-w106', k: 'blank', q: 'Rosa and Inés are now ___.', a: ['best friends'], why: '"who are best friends now".' },
      { id: 'b4u3-w107', k: 'blank', q: 'A friend of the ___ introduced them.', a: ['bride'], why: '"A friend of the bride introduced us."' },
      { id: 'b4u3-w108', k: 'blank', q: 'She thought they would have a lot ___.', a: ['in common'], why: '"a lot in common".' },
      { id: 'b4u3-w109', k: 'blank', q: 'At first, Inés thought Rosa was ___.', a: ['unfriendly'], why: '"I thought Rosa was unfriendly".' },
      { id: 'b4u3-w110', k: 'blank', q: 'Now she knows Rosa is just ___.', a: ['shy'], why: '"she\'s just shy".' },
      { id: 'b4u3-w111', k: 'blank', q: 'Rosa thought Inés was sociable and ___.', a: ['confident'], why: '"sociable and confident".' },
      { id: 'b4u3-w112', k: 'blank', q: "Rosa dropped her ___ on Inés's dress.", a: ['coffee'], why: '"I dropped my coffee".' },
      { id: 'b4u3-w113', k: 'blank', q: 'Rosa hid in the bathroom because she was ___.', a: ['embarrassed'], why: '"I was so embarrassed".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 3 (lectura) ---------- */
U.pages.push({
  id: 'b4u3-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 3', title: 'Como en tu eWorkbook: Review 3 (lectura)',
  html: `<p class="lead">Lee el blog de Tomás.</p>
<div class="reading paras">
  <div class="rtitle">Are you and your best friend alike?</div>
  <p><span class="en" data-n="1">People often say that opposites attract, but is it true for friends? I asked twenty people about their best friends, and the answers surprised me.</span><span class="en" data-n="2">Most of them said that they have a lot in common with their best friend: the same sense of humor, the same music, and often the same opinions. "We like the same things, so we never get bored together," said Pablo, 19.</span><span class="en" data-n="3">But personality was different. Many quiet people had a very sociable best friend. "Laura is confident and talks to everyone," said Ana, who is shy. "She introduces me to new people, and I help her calm down when she's anxious."</span><span class="en" data-n="4">Only three people said they argue a lot with their best friend. And all of them said the same thing: after a falling out, they always make up quickly.</span><span class="en" data-n="5">So my conclusion is this: good friends share interests, but their personalities can be very different. Maybe opposites do attract, but only a little!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ordena las ideas', note: 'Como en la plataforma: toca las ideas en el orden en que aparecen en el blog.', items: [
      { id: 'b4u3-w114', k: 'order', lines: true, w: ['Most best friends like the same things.', 'Quiet people often have sociable friends.', 'Some friends argue, but they make up quickly.', 'Friends share interests but can have different personalities.'], why: 'Párrafos 2, 3, 4 y 5.' }
    ]},
    { title: '2 · Reading: marca las oraciones verdaderas', note: 'Como en la plataforma: marca todas las verdaderas.', items: [
      { id: 'b4u3-w115', k: 'check', q: 'Which statements are true? (1)', o: ['The writer asked twenty people.', 'Pablo gets bored with his best friend.', 'Ana is a shy person.'], a: ['The writer asked twenty people.', 'Ana is a shy person.'], why: 'Pablo nunca se aburre con su amigo.' },
      { id: 'b4u3-w115b', k: 'check', q: 'Which statements are true? (2)', o: ['Laura helps Ana when Ana is anxious.', 'Three people argue a lot with their best friend.', 'The writer thinks friends need the same personality.'], a: ['Three people argue a lot with their best friend.'], why: 'Es Ana quien calma a Laura; los amigos pueden ser distintos.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u3-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.22 · 3A</td><td>1, 3A</td><td>personalidad; tipos de personas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.95 · Vocabulary practice 3A</td><td>1, 2</td><td>adjetivos y prefijos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.23 · 3A</td><td>5A, 5B, 7A, 7B, 8</td><td>el futuro</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.80 · Grammar practice 3A</td><td>1, 2</td><td>el futuro</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.24–25 · 3B</td><td>1, 2, 3, 4A, 4B, 5</td><td>información concreta; razón y resultado</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.26 · 3C</td><td>1, 3</td><td>relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.95 · Vocabulary practice 3C</td><td>1, 2</td><td>relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.27 · 3C</td><td>6, 7A, 7B, 9</td><td>oraciones de relativo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.81 · Grammar practice 3C</td><td>1, 2, 3</td><td>oraciones de relativo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.28–29 · 3D</td><td>1A, 4, 5A, 8</td><td>dar y recibir noticias</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.134 · 3A</td><td>1, 2, 3, 4</td><td>el futuro; personalidad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.135 · 3B</td><td>1, 2, 3</td><td>información concreta; conectores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.136 · 3C</td><td>1, 2, 3, 4</td><td>relativas; relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.137 · 3D</td><td>3, 4</td><td>noticias</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.138–139</td><td>Review and Practice 3</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.22, ejercicio 4 (3.3); SB p.23, ejercicio 6 (3.5); SB p.26, ejercicio 4 (3.8); SB p.27, ejercicio 8A (3.10); SB p.28–29, ejercicios 2, 3, 6 y 7 (Learning Curve, 3.11–3.13); WB p.134 ej. 5, p.136 ej. 5 y p.137 ej. 1–2.</li>
  <li><b>Communication practice</b> (SB p.108, p.115 y p.118) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u3-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Personalidad</b></td><td>reliable · sensible (sensato) · easygoing · un- / dis- / im- / in-</td></tr>
    <tr><td><b>El futuro</b></td><td>continuo: cita fija · going to: intención · will: ofrecer, prometer, decidir ya · Should I…?</td></tr>
    <tr><td><b>Leer</b></td><td>palabras clave → sinónimos → leer con detalle</td></tr>
    <tr><td><b>Razón / resultado</b></td><td>as · since · so · That's why</td></tr>
    <tr><td><b>Relaciones</b></td><td>get along · get to know · make up · have a falling out · relatives ≠ parents</td></tr>
    <tr><td><b>Relativas</b></td><td>who · which · that · whose · where · info extra: comas, sin that</td></tr>
    <tr><td><b>Noticias</b></td><td>I'm afraid I have some bad news · Guess what? · What a shame! · Congratulations!</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 4, <i>Places and homes</i>, trae los cuantificadores, los comparativos y superlativos con <i>as … as</i>, los sustantivos compuestos, frases con verbos comunes, cómo describir una casa, entender los puntos clave, unir sonidos parecidos y escribir un correo informal.</p>
<button class="cta next-unit" type="button" data-goto="b4u4-inicio">Ir a la Unidad 4</button>`,
  checklist: [
    'Describo personalidades: reliable, easygoing, sensible, confident.',
    'Formo opuestos con un-, dis-, im- e in-.',
    'Uso el presente continuo para citas y going to para intenciones.',
    'Uso will para ofrecer, prometer o decidir en el momento.',
    'Pronuncio going to como "gonna" cuando va antes de un verbo.',
    'Busco información concreta con palabras clave y sinónimos.',
    'Uso as, since, so y That\'s why.',
    'Hablo de mis relaciones: get along with, make up, have a falling out.',
    'Uso who, which, that, whose y where.',
    'Pongo comas y hago pausa en la información extra.',
    'Doy una mala noticia con tacto y respondo a noticias buenas y malas.'
  ]
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
