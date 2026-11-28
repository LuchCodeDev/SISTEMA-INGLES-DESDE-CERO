/* =========================================================
   Libro 2 · Unidad 1 · Education, education!
   Student's Book p.4–11 · Workbook p.122–127
   ========================================================= */
(function(){
var U = { n: 1, title: 'Education, education!', es: '¡Educación, educación!', color: '#FF5E57', sb: 'p.4–11', wb: 'p.122–127', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u1-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de tu educación, hacer preguntas sobre el pasado, contar tus planes y propósitos, entender palabras nuevas al leer, dar razones y resultados, y dar consejos a alguien con un problema.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Preguntas en pasado: <i>was / were</i> y <i>did</i></li><li>Verbo + infinitivo: <i>want to, need to…</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Materias y educación</li><li>Propósitos (resolutions)</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>La entonación de las preguntas</li><li><i>'d like</i> y <i>like</i></li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Entender palabras que no conoces</li><li><i>because</i> y <i>so</i></li><li>Hacer sugerencias</li><li>Mostrar comprensión</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">1A</span><span class="lt"><b>School days</b><span>Los días de escuela</span></span><span class="lp">SB p.4</span></div>
    <div class="lesson"><span class="lc">1B</span><span class="lt"><b>Lifelong learning</b><span>Aprender toda la vida</span></span><span class="lp">SB p.6</span></div>
    <div class="lesson"><span class="lc">1C</span><span class="lt"><b>Change your life</b><span>Cambia tu vida</span></span><span class="lp">SB p.8</span></div>
    <div class="lesson"><span class="lc">1D</span><span class="lt"><b>What's the problem?</b><span>¿Cuál es el problema?</span></span><span class="lp">SB p.10</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso del Libro 1 que vas a usar</div>
    <ul>
      <li><b>was / were</b> y el <b>pasado simple</b> en afirmativo y negativo (Libro 1, 8A y 8C): ahora haces las preguntas.</li>
      <li><b>Preguntas con do / does</b> (Libro 1, 2C): en pasado funcionan igual, con <i>did</i>.</li>
      <li><b>Would you like to…?</b> y <b>How about…?</b> (Libro 1, 3D).</li>
      <li><b>like, love + -ing</b> (Libro 1, 3C): en 1C los comparas con <i>'d like to</i>.</li>
    </ul>
  </div>`
});

/* ---------- 1A La escuela y las materias ---------- */
U.pages.push({
  id: 'b2u1-escuela', lesson: '1A', skill: 'Vocabulario', title: 'La escuela y las materias',
  html: `
<p class="lead">En 1A lees sobre el sistema escolar de Corea del Sur (SB p.4). Primero, los tipos de escuela (ejercicio 1) y después las materias de Vocabulary practice (SB p.92).</p>
<h3>Los tipos de escuela en Estados Unidos</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Escuela</th><th>En Guatemala, más o menos</th></tr></thead>
  <tbody>
    <tr><td><span class="en">nursery school</span></td><td>guardería</td></tr>
    <tr><td><span class="en">preschool</span> · <span class="en">kindergarten</span></td><td>preprimaria, kínder</td></tr>
    <tr><td><span class="en">elementary school</span></td><td>primaria</td></tr>
    <tr><td><span class="en">middle school</span></td><td>básicos</td></tr>
    <tr><td><span class="en">high school</span></td><td>diversificado, bachillerato</td></tr>
    <tr><td><span class="en">college</span></td><td>universidad</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Dos nombres británicos</div><p>El libro también menciona <b>primary school</b> (= elementary school) y <b>secondary school</b> (= high school).</p></div>

<h3>Las materias (school subjects)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">math</span><span class="es">matemáticas</span></div>
  <div class="vcard"><span class="en">science</span><span class="es">ciencias</span></div>
  <div class="vcard"><span class="en">biology</span><span class="es">biología</span></div>
  <div class="vcard"><span class="en">chemistry</span><span class="es">química</span></div>
  <div class="vcard"><span class="en">physics</span><span class="es">física</span></div>
  <div class="vcard"><span class="en">history</span><span class="es">historia</span></div>
  <div class="vcard"><span class="en">geography</span><span class="es">geografía</span></div>
  <div class="vcard"><span class="en">social studies</span><span class="es">estudios sociales</span></div>
  <div class="vcard"><span class="en">literature</span><span class="es">literatura</span></div>
  <div class="vcard"><span class="en">foreign languages</span><span class="es">idiomas extranjeros</span></div>
  <div class="vcard"><span class="en">art</span><span class="es">artes plásticas</span></div>
  <div class="vcard"><span class="en">music</span><span class="es">música</span></div>
  <div class="vcard"><span class="en">PE (physical education)</span><span class="es">educación física</span></div>
  <div class="vcard"><span class="en">IT (information technology)</span><span class="es">computación</span></div>
  <div class="vcard"><span class="en">technology</span><span class="es">tecnología</span></div>
</div>

<h3>Verbos de la escuela (Vocabulary practice, ejercicio 2)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">go to school / college</span></td><td>ir a la escuela / a la universidad</td></tr>
    <tr><td><span class="en">get into college</span></td><td>entrar a la universidad (ser aceptado)</td></tr>
    <tr><td><span class="en">do homework</span></td><td>hacer la tarea</td></tr>
    <tr><td><span class="en">take an exam / a test</span></td><td>hacer, presentar un examen</td></tr>
    <tr><td><span class="en">pass an exam</span></td><td>aprobar un examen</td></tr>
    <tr><td><span class="en">fail an exam</span></td><td>reprobar un examen</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado con estos</div>
  <p><b>pass</b> un examen es <b>aprobarlo</b>, no solo "pasarlo". Y un examen se <b>take</b> (se hace), no se "toma".</p>
  <div class="pair"><span class="wrong"><span>I made my homework.</span></span><span class="right">I did my homework.</span></div>
</div>`
});

/* ---------- 1A Preguntas en pasado ---------- */
U.pages.push({
  id: 'b2u1-preguntas', lesson: '1A', skill: 'Gramática', title: 'Preguntas en pasado: <i>was / were</i> y <i>did</i>',
  html: `
<p class="lead">En el Libro 1 aprendiste el pasado en afirmativo y negativo. Aquí aprendes a <b>preguntar</b> en pasado (cuadro Grammar de SB p.5 y Grammar practice p.76). Hay dos tipos de pregunta, según el verbo.</p>
<h3>1. Con el verbo be: was / were + sujeto</h3>
<div class="formula"><span class="lbl">Pregunta</span><span class="f k">Was / Were</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">…?</span></div>
<ul class="ex-list">
  <li><span class="en">Were you a good student?</span><span class="es">¿Eras buen estudiante? — Yes, I was. / No, I wasn't.</span></li>
  <li><span class="en">Was math your favorite subject?</span><span class="es">¿Matemáticas era tu materia favorita?</span></li>
  <li><span class="en">Were the exams difficult?</span><span class="es">¿Los exámenes eran difíciles? — Yes, they were.</span></li>
</ul>
<h3>2. Con los demás verbos: did + sujeto + verbo base</h3>
<div class="formula"><span class="lbl">Pregunta</span><span class="f k">Did</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo base</span><span class="op">?</span></div>
<ul class="ex-list">
  <li><span class="en">Did you enjoy school?</span><span class="es">¿Te gustaba la escuela? — Yes, I did. / No, I didn't.</span></li>
  <li><span class="en">Did your school have a library?</span><span class="es">¿Tu escuela tenía biblioteca?</span></li>
  <li><span class="en">Did your parents go to college?</span><span class="es">¿Tus papás fueron a la universidad?</span></li>
</ul>
<div class="note rev"><div class="nt">Repaso · Libro 1, 2C</div><p>Es la misma estructura de <i>Do you…? / Does she…?</i>, pero con <b>did</b> para todas las personas. El verbo va siempre en forma base: el pasado ya está en <i>did</i>.</p></div>

<h3>Con palabra de pregunta</h3>
<p>La palabra de pregunta va al principio (Grammar practice p.76):</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">What subjects did you study?</span></td><td>¿Qué materias estudiaste?</td></tr>
    <tr><td><span class="en">Where did you go to school?</span></td><td>¿Dónde estudiaste?</td></tr>
    <tr><td><span class="en">Who was your favorite teacher?</span></td><td>¿Quién era tu maestro favorito?</td></tr>
    <tr><td><span class="en">Why did you study English?</span></td><td>¿Por qué estudiaste inglés?</td></tr>
    <tr><td><span class="en">When did you finish high school?</span></td><td>¿Cuándo terminaste el diversificado?</td></tr>
    <tr><td><span class="en">How was your first day?</span></td><td>¿Cómo fue tu primer día?</td></tr>
    <tr><td><span class="en">How many students were there?</span></td><td>¿Cuántos estudiantes había?</td></tr>
    <tr><td><span class="en">How much did your books cost?</span></td><td>¿Cuánto costaron tus libros?</td></tr>
    <tr><td><span class="en">How long did you stay?</span></td><td>¿Cuánto tiempo te quedaste?</td></tr>
    <tr><td><span class="en">How far did you walk?</span></td><td>¿Qué tan lejos caminaste?</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>Did you studied English?</span></span><span class="right">Did you study English?</span></div>
  <div class="pair"><span class="wrong"><span>Where you went to school?</span></span><span class="right">Where did you go to school?</span></div>
  <div class="pair"><span class="wrong"><span>Did you were a good student?</span></span><span class="right">Were you a good student?</span></div>
  <p>Con <i>be</i> no se usa <i>did</i>: solo <i>was / were</i>.</p>
</div>`
});

/* ---------- 1A Entonación ---------- */
U.pages.push({
  id: 'b2u1-pron-entonacion', lesson: '1A', skill: 'Pronunciación', title: 'La entonación de las preguntas',
  html: `
<p class="lead">En SB p.5 (ejercicio 6) escuchas que la voz no termina igual en todas las preguntas.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tipo de pregunta</th><th>La voz al final</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>De <b>sí o no</b></td><td><b>sube ⤴</b></td><td><span class="en">Did you enjoy school?</span></td></tr>
    <tr><td>Con <b>palabra de pregunta</b></td><td><b>baja ⤵</b></td><td><span class="en">Where did you go to college?</span></td></tr>
  </tbody>
</table></div>
<h3>Escucha y repite</h3>
<ul class="ex-list">
  <li><span class="en">Were you good at math?</span><span class="es">⤴ sube: se responde sí o no</span></li>
  <li><span class="en">Did you have a lot of homework?</span><span class="es">⤴ sube</span></li>
  <li><span class="en">What was your favorite subject?</span><span class="es">⤵ baja: empieza con What</span></li>
  <li><span class="en">Why did you study chemistry?</span><span class="es">⤵ baja: empieza con Why</span></li>
</ul>
<div class="note tip"><div class="nt">En español pasa algo parecido</div><p>"¿Fuiste a la fiesta?" sube; "¿Dónde fuiste?" baja. Usa la misma idea en inglés.</p></div>`
});

/* ---------- 1B Palabras que no conoces ---------- */
U.pages.push({
  id: 'b2u1-palabras', lesson: '1B', skill: 'Lectura', title: 'Entender palabras que no conoces',
  html: `
<p class="lead">En 1B lees sobre personas que estudiaron en casa, solas o de adultas (SB p.6–7). El cuadro Skill enseña qué hacer con las palabras que no conoces.</p>
<ol>
  <li><b>No te preocupes</b>: primero lee todo el texto para entender la idea principal.</li>
  <li>Después mira la palabra nueva: ¿es <b>verbo</b>, <b>sustantivo</b> o <b>adjetivo</b>?</li>
  <li>¿Se <b>parece</b> a una palabra en español? (<i>graduate</i> → graduarse)</li>
  <li>¿El <b>tema</b> o la oración te ayudan a entenderla?</li>
</ol>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pista</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Después de <i>I, you, he, they</i>… suele ir un <b>verbo</b></td><td><span class="en">I <b>missed</b> my friends.</span></td></tr>
    <tr><td>Después de <i>a, the, my</i>… suele ir un <b>sustantivo</b></td><td><span class="en">Do you have any <b>advice</b>?</span></td></tr>
    <tr><td>Antes de un sustantivo o después de <i>be</i> va un <b>adjetivo</b></td><td><span class="en">the most <b>successful</b> people</span></td></tr>
  </tbody>
</table></div>

<h3>Practica con un texto</h3>
<div class="reading">
  <div class="rtitle">Never too late</div>
  <p><span class="en">Don Julio is 68 years old.</span> <span class="en">When he was young, he didn't finish elementary school because he worked on his family's farm.</span> <span class="en">Last year, he decided to learn to read and write.</span> <span class="en">Now he goes to night school three times a week.</span> <span class="en">"It's difficult, but I'm very motivated," he says.</span> <span class="en">"I want to read stories to my grandchildren."</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Lee y responde', items: [
      { id: 'b2u1-r1', k: 'mc', q: 'Why didn\'t Don Julio finish elementary school?', o: ['He worked on a farm.', 'He was sick.', 'He moved to another city.'], a: 'He worked on a farm.', why: '"because he worked on his family\'s farm".' },
      { id: 'b2u1-r2', k: 'mc', q: 'En "I\'m very motivated", motivated es…', o: ['un adjetivo', 'un verbo', 'un sustantivo'], a: 'un adjetivo', why: 'Va después de be (I\'m) y de very: es un adjetivo.' },
      { id: 'b2u1-r3', k: 'mc', q: '¿Qué significa probablemente motivated?', o: ['motivado', 'cansado', 'ocupado'], a: 'motivado', why: 'Se parece al español, y el texto dice que quiere leerles a sus nietos.' },
      { id: 'b2u1-r4', k: 'mc', q: 'En "his family\'s farm", farm es…', o: ['un sustantivo', 'un verbo', 'un adjetivo'], a: 'un sustantivo', why: 'Va después de his family\'s: es una cosa, un lugar.' },
      { id: 'b2u1-r5', k: 'mc', q: 'Por el tema del texto, farm probablemente es…', o: ['una finca, una granja', 'una fábrica', 'una tienda'], a: 'una finca, una granja', why: 'Trabajaba con su familia en el campo: farm = finca, granja.' }
    ]}
  ]
});

/* ---------- 1B because y so ---------- */
U.pages.push({
  id: 'b2u1-because-so', lesson: '1B', skill: 'Lectura', title: '<i>because</i> y <i>so</i>',
  html: `
<p class="lead">El Text builder de 1B (SB p.6) explica dos conectores muy útiles: uno da la <b>razón</b> y el otro el <b>resultado</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Conector</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>because</b></td><td>dar la razón: "porque"</td><td><span class="en">I didn't enjoy it because I missed my friends.</span><span class="es">No me gustó porque extrañaba a mis amigos.</span></td></tr>
    <tr><td><b>so</b></td><td>dar el resultado: "así que, por eso"</td><td><span class="en">The classes were easy, so my parents taught me at home.</span><span class="es">Las clases eran fáciles, así que mis papás me enseñaron en casa.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">El orden cambia</div>
  <p>Con <b>because</b>, primero va lo que pasó y después la razón. Con <b>so</b>, primero la razón y después el resultado:</p>
  <ul class="ex-list">
    <li><span class="en">I went to night school because I wanted to learn French.</span><span class="es">resultado + because + razón</span></li>
    <li><span class="en">I wanted to learn French, so I went to night school.</span><span class="es">razón + so + resultado</span></li>
  </ul>
  <p>Antes de <i>so</i> normalmente va una coma.</p>
</div>`
});

/* ---------- 1C Propósitos ---------- */
U.pages.push({
  id: 'b2u1-propositos', lesson: '1C', skill: 'Vocabulario', title: 'Propósitos (resolutions)',
  html: `
<p class="lead">En 1C lees sobre apps que ayudan a cumplir los propósitos de Año Nuevo (SB p.8). Vocabulary practice (SB p.93) los ordena en cuatro grupos.</p>
<h3>Salud (health)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">get (more) exercise</span><span class="es">hacer (más) ejercicio</span></div>
  <div class="vcard"><span class="en">get in shape</span><span class="es">ponerse en forma</span></div>
  <div class="vcard"><span class="en">improve your diet</span><span class="es">comer mejor</span></div>
  <div class="vcard"><span class="en">join a gym</span><span class="es">inscribirse en un gimnasio</span></div>
  <div class="vcard"><span class="en">lose weight</span><span class="es">bajar de peso</span></div>
  <div class="vcard"><span class="en">run a marathon</span><span class="es">correr un maratón</span></div>
</div>
<h3>Dinero (money)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">save (more) money</span><span class="es">ahorrar (más)</span></div>
  <div class="vcard"><span class="en">earn (more) money</span><span class="es">ganar (más) dinero</span></div>
  <div class="vcard"><span class="en">buy a car</span><span class="es">comprar un carro</span></div>
</div>
<h3>Relaciones (relationships)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">make (new) friends</span><span class="es">hacer amigos (nuevos)</span></div>
  <div class="vcard"><span class="en">meet someone new</span><span class="es">conocer a alguien</span></div>
  <div class="vcard"><span class="en">improve your relationship</span><span class="es">mejorar tu relación</span></div>
</div>
<h3>Trabajo y estudio (work and study)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">be (more) organized</span><span class="es">ser (más) organizado</span></div>
  <div class="vcard"><span class="en">get a (new) job</span><span class="es">conseguir un trabajo (nuevo)</span></div>
  <div class="vcard"><span class="en">have an interview</span><span class="es">tener una entrevista</span></div>
</div>
<div class="note err"><div class="nt">get, make, earn</div>
  <div class="pair"><span class="wrong"><span>I want to make exercise.</span></span><span class="right">I want to get exercise.</span></div>
  <div class="pair"><span class="wrong"><span>I want to win more money.</span></span><span class="right">I want to earn more money.</span></div>
  <p><b>earn</b> es ganar dinero trabajando; <i>win</i> es ganar un premio o un partido.</p>
</div>`
});

/* ---------- 1C Verbo + infinitivo ---------- */
U.pages.push({
  id: 'b2u1-infinitivo', lesson: '1C', skill: 'Gramática', title: 'Verbo + infinitivo: <i>want to, need to, hope to…</i>',
  html: `
<p class="lead">Cuando dos verbos van juntos, el segundo cambia de forma según el primero. Después de <b>want, need, hope, plan</b> y <b>would like</b> va <b>to + verbo base</b> (cuadro Grammar de SB p.9 y Grammar practice p.77).</p>
<ul class="ex-list">
  <li><span class="en">I want to improve my diet.</span><span class="es">Quiero comer mejor.</span></li>
  <li><span class="en">I need to get more exercise.</span><span class="es">Necesito hacer más ejercicio.</span></li>
  <li><span class="en">I hope to pass my exams.</span><span class="es">Espero aprobar mis exámenes.</span></li>
  <li><span class="en">I'm planning to save money this year.</span><span class="es">Estoy planeando ahorrar este año.</span></li>
  <li><span class="en">I'd like to get a new job.</span><span class="es">Me gustaría conseguir un trabajo nuevo.</span></li>
</ul>
<p>Grammar practice (SB p.77) agrega otros verbos que van con infinitivo: <b>decide, learn, agree, choose, begin, start, continue, prefer, offer, intend</b>.</p>
<ul class="ex-list">
  <li><span class="en">She decided to study medicine.</span><span class="es">Decidió estudiar medicina.</span></li>
  <li><span class="en">I'm learning to drive.</span><span class="es">Estoy aprendiendo a manejar.</span></li>
</ul>

<h3>'d like o like</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Significa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>'d like</b> (= would like) + <b>to</b></td><td>querer, de forma amable: "me gustaría"</td><td><span class="en">I'd like to join a gym this year.</span></td></tr>
    <tr><td><b>like</b> + <b>-ing</b> (o to)</td><td>gustar en general</td><td><span class="en">I like going to the gym.</span></td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · Libro 1, 3C y 3D</div><p><i>like / love + -ing</i> es de 3C. <i>Would you like to…? Yes, I'd love to!</i> es de 3D. Grammar practice agrega que <b>'d love to</b> funciona como <i>'d like to</i>: <span class="en">I'd love to go to Australia one day.</span></p></div>
<div class="note tip"><div class="nt">begin y start</div><p>Pueden ir con infinitivo o con -ing, con el mismo significado: <span class="en">I started to learn English.</span> = <span class="en">I started learning English.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I want go to college.</span></span><span class="right">I want to go to college.</span></div>
  <div class="pair"><span class="wrong"><span>I'd like learning French.</span></span><span class="right">I'd like to learn French.</span></div>
  <div class="pair"><span class="wrong"><span>I need studying more.</span></span><span class="right">I need to study more.</span></div>
</div>`
});

/* ---------- 1C Pronunciación 'd like ---------- */
U.pages.push({
  id: 'b2u1-pron-dlike', lesson: '1C', skill: 'Pronunciación', title: 'Cómo suenan <i>\'d like</i> y <i>like</i>',
  html: `
<p class="lead">En SB p.9 (ejercicio 5) practicas la diferencia. La <b>d</b> de <i>I'd like</i> es corta, pero se tiene que oír: si no la dices, cambias el significado.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Con 'd (me gustaría)</th><th>Sin 'd (me gusta)</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I'd like to speak French.</span></td><td><span class="en">I like speaking French.</span></td></tr>
    <tr><td><span class="en">We'd like to play more sports.</span></td><td><span class="en">We like playing sports.</span></td></tr>
    <tr><td><span class="en">They'd like to go on vacation.</span></td><td><span class="en">They like going on vacation.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Cómo decirla</div><p><i>I'd like</i> suena casi "áid laik": la <b>d</b> se pega a <i>like</i>. Escucha las dos columnas y repite.</p></div>`
});

/* ---------- 1D Hacer sugerencias ---------- */
U.pages.push({
  id: 'b2u1-sugerencias', lesson: '1D', skill: 'Habla', title: 'Problemas y sugerencias',
  html: `
<p class="lead">En 1D, Marc tiene un problema con un examen y Penny le da ideas (SB p.10). Primero, cómo contar un problema (ejercicio 1); después, el Conversation builder para dar sugerencias.</p>
<h3>Contar un problema</h3>
<ul class="ex-list">
  <li><span class="en">I'm stressed at work.</span><span class="es">Estoy estresado en el trabajo.</span></li>
  <li><span class="en">I'm always tired.</span><span class="es">Siempre estoy cansado.</span></li>
  <li><span class="en">I'm homesick, and I miss my family.</span><span class="es">Extraño mi casa y a mi familia.</span></li>
  <li><span class="en">My exams aren't going well.</span><span class="es">Los exámenes no me están yendo bien.</span></li>
  <li><span class="en">I'm having problems with my girlfriend.</span><span class="es">Tengo problemas con mi novia.</span></li>
</ul>
<h3>Dar una sugerencia</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Después va…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>Why don't you…?</b></td><td>verbo base</td><td><span class="en">Why don't you talk to your teacher?</span></td></tr>
    <tr><td><b>What about…? / How about…?</b></td><td>verbo + <b>-ing</b></td><td><span class="en">How about visiting your parents?</span></td></tr>
    <tr><td><b>Can you…?</b></td><td>verbo base</td><td><span class="en">Can you take some time off work?</span></td></tr>
    <tr><td><b>Let's…</b></td><td>verbo base</td><td><span class="en">Let's do something quiet tonight.</span></td></tr>
  </tbody>
</table></div>
<h3>Responder a una sugerencia</h3>
<ul class="ex-list">
  <li><span class="en">That's a really good idea.</span><span class="es">Es muy buena idea.</span></li>
  <li><span class="en">I'm not sure I should.</span><span class="es">No sé si debería.</span></li>
</ul>
<div class="note err"><div class="nt">Error común</div>
  <div class="pair"><span class="wrong"><span>How about visit your parents?</span></span><span class="right">How about visiting your parents?</span></div>
</div>`
});

/* ---------- 1D Mostrar comprensión ---------- */
U.pages.push({
  id: 'b2u1-simpatia', lesson: '1D', skill: 'Habla', title: 'Mostrar comprensión',
  html: `
<p class="lead">El cuadro Skill de 1D (SB p.11) enseña a responder cuando alguien tiene una mala noticia o está triste.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frase</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>Reaccionar</td><td><span class="en">That's a shame!</span></td><td>¡Qué lástima!</td></tr>
    <tr><td></td><td><span class="en">How terrible!</span> · <span class="en">How awful!</span></td><td>¡Qué terrible!</td></tr>
    <tr><td></td><td><span class="en">Poor you!</span></td><td>¡Pobrecito!</td></tr>
    <tr><td>Decir que lo sientes</td><td><span class="en">Oh no! I'm sorry to hear that.</span></td><td>¡Ay no! Lo siento mucho.</td></tr>
    <tr><td>Mostrar que entiendes</td><td><span class="en">I'm sure it's difficult to be so far from your family.</span></td><td>Seguro es difícil estar tan lejos de tu familia.</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">La entonación</div><p>Di estas frases con la voz <b>bajando ⤵</b> al final. Si la voz sube, suenas sorprendido o hasta contento.</p></div>

<h3>Conversación modelo</h3>
<div class="dialog" data-dlg="dlg-b2u1">
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Are you OK, Rubén?</span><span class="es">¿Estás bien, Rubén?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Not really. I failed my English test.</span><span class="es">No mucho. Reprobé mi examen de inglés.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Oh no! I'm sorry to hear that.</span><span class="es">¡Ay no! Lo siento mucho.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I work all day, so I don't have time to study.</span><span class="es">Trabajo todo el día, así que no tengo tiempo para estudiar.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Poor you! Why don't you study for one hour every morning?</span><span class="es">¡Pobrecito! ¿Por qué no estudias una hora cada mañana?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I'm not sure I should. I'm always tired in the morning.</span><span class="es">No sé si debería. Siempre estoy cansado en la mañana.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">How about studying on the bus?</span><span class="es">¿Y si estudias en el bus?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">That's a really good idea!</span><span class="es">¡Es muy buena idea!</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b2u1">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u1-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos con su pasado.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">1A</span><span class="lt"><b>La escuela de otra persona</b><span>Busca a alguien que estudió en otra ciudad y hazle cinco preguntas en pasado sobre su escuela. Si estudias solo, escribe las cinco preguntas.</span></span><span class="lp">SB p.5</span></div>
  <div class="lesson"><span class="lc">1B</span><span class="lt"><b>¿Qué tipo de estudiante eres?</b><span>Descríbete: ¿te es fácil aprender cosas nuevas? Usa because y so.</span></span><span class="lp">SB p.7</span></div>
  <div class="lesson"><span class="lc">1C</span><span class="lt"><b>Una app nueva</b><span>Inventa una app para ayudar a la gente a cambiar su vida. ¿Qué hace? ¿Cómo se llama?</span></span><span class="lp">SB p.9</span></div>
  <div class="lesson"><span class="lc">1D</span><span class="lt"><b>Un problema</b><span>Escribe una conversación corta entre dos amigos: uno tiene un problema y el otro le da sugerencias.</span></span><span class="lp">SB p.11</span></div>
</div>
<h3>Verbos nuevos de la Unidad 1</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">pass</span></td><td>passed</td><td>aprobar</td></tr>
    <tr><td><span class="en">fail</span></td><td>failed</td><td>reprobar</td></tr>
    <tr><td><span class="en">graduate</span></td><td>graduated</td><td>graduarse</td></tr>
    <tr><td><span class="en">teach</span></td><td>taught</td><td>enseñar</td></tr>
    <tr><td><span class="en">learn</span></td><td>learned</td><td>aprender</td></tr>
    <tr><td><span class="en">choose</span></td><td>chose</td><td>elegir</td></tr>
    <tr><td><span class="en">miss</span></td><td>missed</td><td>extrañar</td></tr>
    <tr><td><span class="en">improve</span></td><td>improved</td><td>mejorar</td></tr>
    <tr><td><span class="en">earn</span></td><td>earned</td><td>ganar (dinero)</td></tr>
    <tr><td><span class="en">save</span></td><td>saved</td><td>ahorrar</td></tr>
    <tr><td><span class="en">join</span></td><td>joined</td><td>inscribirse, unirse</td></tr>
    <tr><td><span class="en">lose</span></td><td>lost</td><td>perder (peso)</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · Libro 1, 8B y 8C</div><p><i>taught, chose, lost</i> son irregulares (están en la lista de SB p.119). Los demás forman el pasado con -ed.</p></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u1-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: preguntas en pasado y verbo + infinitivo',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. was, were o did', items: [
      { id: 'b2u1-g01', k: 'blank', q: '___ you a good student?', a: ['Were'], why: 'Con be (good student): Were you…?' },
      { id: 'b2u1-g02', k: 'blank', q: '___ you enjoy high school?', a: ['Did'], why: 'enjoy es otro verbo: Did you enjoy…?' },
      { id: 'b2u1-g03', k: 'blank', q: 'What ___ your favorite subject?', a: ['was'], why: 'your favorite subject (singular) + be: was.' },
      { id: 'b2u1-g04', k: 'blank', q: 'Where ___ you go to college?', a: ['did'], why: 'go es otro verbo: did.' },
      { id: 'b2u1-g05', k: 'blank', q: '___ the exams difficult?', a: ['Were'], why: 'the exams (plural) + be: Were.' },
      { id: 'b2u1-g06', k: 'blank', q: 'How many students ___ there in your class?', a: ['were'], why: 'there were (plural).' }
    ]},
    { title: 'B. Escribe la pregunta', items: [
      { id: 'b2u1-g07', k: 'write', instr: 'Escribe la pregunta en pasado:', q: 'you / study / English / in school', a: ['Did you study English in school'], show: 'Did you study English in school?', why: 'Did + you + study (verbo base).' },
      { id: 'b2u1-g08', k: 'write', instr: 'Escribe la pregunta en pasado:', q: 'what / you / do / after school', a: ['What did you do after school'], show: 'What did you do after school?', why: 'What + did + you + do.' },
      { id: 'b2u1-g09', k: 'write', instr: 'Escribe la pregunta en pasado:', q: 'who / your best friend / be', a: ['Who was your best friend'], show: 'Who was your best friend?', why: 'Con be: Who was…?' },
      { id: 'b2u1-g10', k: 'write', instr: 'Corrige la pregunta:', q: 'Did you went to the party?', a: ['Did you go to the party'], show: 'Did you go to the party?', why: 'Después de did, verbo base: go.' },
      { id: 'b2u1-g11', k: 'write', instr: 'Corrige la pregunta:', q: 'Where you studied?', a: ['Where did you study'], show: 'Where did you study?', why: 'Falta did: Where did you study?' },
      { id: 'b2u1-g12', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Did you pass the exam? (Sí)', a: ['Yes, I did'], show: 'Yes, I did.', why: 'Yes, I did.' },
      { id: 'b2u1-g13', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Was your teacher nice? (No)', a: ["No, she wasn't", "No, he wasn't", 'No, she was not', 'No, he was not'], show: "No, she wasn't.", why: "Con be: No, he/she wasn't." }
    ]},
    { title: 'C. Verbo + infinitivo', items: [
      { id: 'b2u1-g14', k: 'mc', q: 'I want ___ a new job.', o: ['to get', 'get', 'getting'], a: 'to get', why: 'want + to + verbo.' },
      { id: 'b2u1-g15', k: 'mc', q: "We're planning ___ to Cancún in December.", o: ['to go', 'go', 'going'], a: 'to go', why: 'plan + to + verbo.' },
      { id: 'b2u1-g16', k: 'mc', q: "I'd like ___ more organized this year.", o: ['to be', 'being', 'be'], a: 'to be', why: "'d like + to + verbo." },
      { id: 'b2u1-g17', k: 'mc', q: 'My brother likes ___ soccer on weekends.', o: ['playing', 'to playing', 'play'], a: 'playing', why: 'like + -ing (o to play): gusto general.' },
      { id: 'b2u1-g18', k: 'blank', q: 'She decided ___ (study) medicine.', a: ['to study'], why: 'decide + to + verbo.' },
      { id: 'b2u1-g19', k: 'blank', q: 'I hope ___ (pass) my exams.', a: ['to pass'], why: 'hope + to + verbo.' },
      { id: 'b2u1-g20', k: 'mc', instr: '"Me gustaría aprender a nadar."', o: ["I'd like to learn to swim.", 'I like to learn to swim.', "I'd like learn swim."], a: "I'd like to learn to swim.", why: "me gustaría = I'd like to; aprender a = learn to." }
    ]},
    { title: 'D. because o so', items: [
      { id: 'b2u1-g21', k: 'blank', q: 'I went to bed early ___ I was very tired.', a: ['because'], why: 'Razón: because.' },
      { id: 'b2u1-g22', k: 'blank', q: 'I was very tired, ___ I went to bed early.', a: ['so'], why: 'Resultado: so.' },
      { id: 'b2u1-g23', k: 'blank', q: 'I want to work in Canada, ___ I need to improve my English.', a: ['so'], why: 'Resultado: so.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u1-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: educación, propósitos y sugerencias',
  html: `<p class="lead">Vocabulario de la unidad, frases para sugerir y para mostrar comprensión. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. La escuela', items: [
      { id: 'b2u1-v01', k: 'write', instr: 'Traduce al inglés:', q: 'matemáticas', a: ['math', 'mathematics'], why: 'matemáticas = math.' },
      { id: 'b2u1-v02', k: 'write', instr: 'Traduce al inglés:', q: 'química', a: ['chemistry'], why: 'química = chemistry.' },
      { id: 'b2u1-v03', k: 'write', instr: 'Traduce al inglés:', q: 'educación física', a: ['PE', 'physical education'], show: 'PE (physical education)', why: 'educación física = PE.' },
      { id: 'b2u1-v04', k: 'mc', q: 'In this subject, you learn about the past.', o: ['history', 'geography', 'physics'], a: 'history', why: 'history = historia.' },
      { id: 'b2u1-v05', k: 'mc', q: 'Students go to this school between 12 and 15.', o: ['middle school', 'nursery school', 'college'], a: 'middle school', why: 'middle school = básicos.' },
      { id: 'b2u1-v06', k: 'mc', q: 'I studied a lot, so I ___ the exam. I got 95%!', o: ['passed', 'failed', 'took'], a: 'passed', why: 'Sacar buena nota = pass (aprobar).' },
      { id: 'b2u1-v07', k: 'mc', q: 'Do you ___ your homework every day?', o: ['do', 'make', 'take'], a: 'do', why: 'do homework.' }
    ]},
    { title: 'B. Propósitos', items: [
      { id: 'b2u1-v08', k: 'mc', q: 'I want to get in ___ before the summer.', o: ['shape', 'weight', 'diet'], a: 'shape', why: 'get in shape = ponerse en forma.' },
      { id: 'b2u1-v09', k: 'mc', q: "I'd like to ___ more money. My job doesn't pay well.", o: ['earn', 'win', 'join'], a: 'earn', why: 'earn money = ganar dinero trabajando.' },
      { id: 'b2u1-v10', k: 'mc', q: 'This year, I want to ___ a gym.', o: ['join', 'make', 'lose'], a: 'join', why: 'join a gym = inscribirse.' },
      { id: 'b2u1-v11', k: 'mc', q: "I'm new in this city. I want to ___ new friends.", o: ['make', 'do', 'get'], a: 'make', why: 'make friends.' },
      { id: 'b2u1-v12', k: 'write', instr: 'Traduce al inglés:', q: 'bajar de peso', a: ['lose weight'], why: 'bajar de peso = lose weight.' },
      { id: 'b2u1-v13', k: 'write', instr: 'Traduce al inglés:', q: 'ahorrar dinero', a: ['save money'], why: 'ahorrar = save.' }
    ]},
    { title: 'C. Sugerencias y comprensión', items: [
      { id: 'b2u1-v14', k: 'mc', q: '"I\'m always tired." "Why don\'t you ___ to bed earlier?"', o: ['go', 'going', 'to go'], a: 'go', why: "Why don't you + verbo base." },
      { id: 'b2u1-v15', k: 'mc', q: '"I\'m homesick." "How about ___ your family?"', o: ['calling', 'call', 'to call'], a: 'calling', why: 'How about + -ing.' },
      { id: 'b2u1-v16', k: 'mc', instr: 'Tu amigo reprobó un examen. Dices…', o: ["Oh no! I'm sorry to hear that.", 'Great!', 'Me too.'], a: "Oh no! I'm sorry to hear that.", why: 'Así muestras comprensión.' },
      { id: 'b2u1-v17', k: 'mc', instr: 'Te gusta la sugerencia. Dices…', o: ["That's a really good idea.", "I'm not sure I should.", 'Poor you!'], a: "That's a really good idea.", why: 'Aceptar una sugerencia.' },
      { id: 'b2u1-v18', k: 'listen', instr: 'Escucha. ¿Qué problema tiene? Escribe la palabra que describe cómo se siente.', say: "I'm really stressed at work. I have too many things to do.", a: ['stressed'], why: '"I\'m really stressed at work."' },
      { id: 'b2u1-v19', k: 'mc', keepOrder: true, q: '"Did you enjoy school?" Al final, la voz…', o: ['sube ⤴', 'baja ⤵'], a: 'sube ⤴', why: 'Pregunta de sí o no: la voz sube.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1A ---------- */
U.pages.push({
  id: 'b2u1-ewb-1a', lesson: 'eWorkbook', skill: '1A · Language', title: 'Como en tu eWorkbook: 1A',
  html: `<p class="lead">Estas secciones siguen las actividades de tu plataforma (<i>Personal Best Level 2 eWorkbook</i>), una por una, con el mismo tipo de respuesta: lista desplegable, escribir, ordenar fichas, unir parejas o marcar varias. Las oraciones son nuevas. Hazlas aquí primero y después haz las de la plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: preguntas en pasado', note: 'Como en la plataforma: elige la palabra de la lista.', items: [
      { id: 'b2u1-e001', k: 'drop', q: '___ did you go to elementary school? In Cobán.', o: ['Where', 'Who', 'What'], a: 'Where', why: 'La respuesta es un lugar: Where.' },
      { id: 'b2u1-e002', k: 'drop', q: 'Who ___ your English teacher last year?', o: ['was', 'did', 'were'], a: 'was', why: 'be con una persona: was.' },
      { id: 'b2u1-e003', k: 'drop', q: '___ you walk to school when you were a child?', o: ['Did', 'Was', 'Were'], a: 'Did', why: 'walk es otro verbo: Did.' },
      { id: 'b2u1-e004', k: 'drop', q: 'What time ___ your classes start?', o: ['did', 'was', 'were'], a: 'did', why: 'start es otro verbo: did.' },
      { id: 'b2u1-e005', k: 'drop', q: '___ your classmates friendly?', o: ['Were', 'Was', 'Did'], a: 'Were', why: 'be con plural: Were.' },
      { id: 'b2u1-e006', k: 'drop', q: '___ did you sit next to in class? Ana.', o: ['Who', 'What', 'How'], a: 'Who', why: 'La respuesta es una persona: Who.' },
      { id: 'b2u1-e007', k: 'drop', q: "___ didn't you go to the party? I was sick.", o: ['Why', 'Where', 'What'], a: 'Why', why: 'La respuesta es una razón: Why.' },
      { id: 'b2u1-e008', k: 'drop', q: '___ there a computer room at your school?', o: ['Was', 'Were', 'Did'], a: 'Was', why: 'there + singular: Was there…?' },
      { id: 'b2u1-e009', k: 'drop', q: 'How ___ the math test?', o: ['was', 'did', 'were'], a: 'was', why: 'be con the test: was.' },
      { id: 'b2u1-e010', k: 'drop', q: '___ did you have for lunch at school? Tortillas and beans.', o: ['What', 'Who', 'Where'], a: 'What', why: 'La respuesta es una cosa: What.' }
    ]},
    { title: '2 · Grammar: completa la conversación', note: 'Como en la plataforma: escribe la palabra que falta (pasado de be o preguntas en pasado).', items: [
      { id: 'b2u1-e011', k: 'blank', q: 'Lucía: ___ were you on Saturday? I went to your house.', a: ['Where'], why: 'Pregunta por un lugar: Where.' },
      { id: 'b2u1-e012', k: 'blank', q: "Diego: At my grandma's house. Lucía: Really? What ___ you do there?", a: ['did'], why: 'do es otro verbo: did.' },
      { id: 'b2u1-e013', k: 'blank', q: 'Diego: We cooked lunch. ___ you go to the soccer game?', a: ['Did'], why: 'go es otro verbo: Did.' },
      { id: 'b2u1-e014', k: 'blank', q: 'Lucía: No, I ___. I stayed home.', a: ["didn't", 'did not'], why: 'Respuesta corta negativa: No, I didn\'t.' },
      { id: 'b2u1-e015', k: 'blank', q: 'Diego: ___ your brother at home, too?', a: ['Was'], why: 'be con your brother: Was.' },
      { id: 'b2u1-e016', k: 'blank', q: 'Lucía: Yes, he ___. We watched a movie.', a: ['was'], why: 'Respuesta corta: Yes, he was.' },
      { id: 'b2u1-e017', k: 'blank', q: 'Diego: ___ did you watch it with? Just your brother?', a: ['Who'], why: 'Pregunta por personas: Who.' },
      { id: 'b2u1-e018', k: 'blank', q: 'Lucía: And my cousins. Diego: ___ the movie good?', a: ['Was'], why: 'be con the movie: Was.' },
      { id: 'b2u1-e019', k: 'blank', q: 'Lucía: No, it ___. It was really boring!', a: ["wasn't", 'was not'], why: 'Respuesta corta negativa: No, it wasn\'t.' }
    ]},
    { title: '3 · Pronunciation: entonación en preguntas', note: 'En la plataforma escuchas y grabas tu voz. Aquí escucha, decide y repite en voz alta.', items: [
      { id: 'b2u1-e020', k: 'mc', keepOrder: true, instr: 'Escucha. ¿La voz sube o baja al final?', q: 'Did you like your school?', say: 'Did you like your school?', o: ['⤴ Sube', '⤵ Baja'], a: '⤴ Sube', why: 'Pregunta de sí o no: sube.' },
      { id: 'b2u1-e021', k: 'mc', keepOrder: true, instr: 'Escucha. ¿La voz sube o baja al final?', q: 'Where did you live as a child?', say: 'Where did you live as a child?', o: ['⤴ Sube', '⤵ Baja'], a: '⤵ Baja', why: 'Pregunta con Where: baja.' },
      { id: 'b2u1-e022', k: 'mc', keepOrder: true, instr: 'Escucha. ¿La voz sube o baja al final?', q: 'Was your teacher strict?', say: 'Was your teacher strict?', o: ['⤴ Sube', '⤵ Baja'], a: '⤴ Sube', why: 'Pregunta de sí o no: sube.' },
      { id: 'b2u1-e023', k: 'mc', keepOrder: true, instr: 'Escucha. ¿La voz sube o baja al final?', q: 'What was your favorite subject?', say: 'What was your favorite subject?', o: ['⤴ Sube', '⤵ Baja'], a: '⤵ Baja', why: 'Pregunta con What: baja.' },
      { id: 'b2u1-e024', k: 'mc', keepOrder: true, instr: 'Escucha. ¿La voz sube o baja al final?', q: 'Did you study English in high school?', say: 'Did you study English in high school?', o: ['⤴ Sube', '⤵ Baja'], a: '⤴ Sube', why: 'Pregunta de sí o no: sube.' }
    ]},
    { title: '4 · Vocabulary: la escuela', note: 'Como en la plataforma: completa con las palabras del cuadro.', bank: ['nursery', 'elementary', 'high school', 'homework', 'exams', 'college'], items: [
      { id: 'b2u1-e025', k: 'drop', keepOrder: true, q: 'My little sister is three, so she goes to ___ school.', o: ['nursery', 'elementary', 'high school', 'homework', 'exams', 'college'], a: 'nursery', why: 'A los tres años: nursery school.' },
      { id: 'b2u1-e026', k: 'drop', keepOrder: true, q: "My brother is eight. He's in ___ school.", o: ['nursery', 'elementary', 'high school', 'homework', 'exams', 'college'], a: 'elementary', why: 'A los ocho años: elementary school.' },
      { id: 'b2u1-e027', k: 'drop', keepOrder: true, q: "I'm fifteen, so I go to ___.", o: ['nursery', 'elementary', 'high school', 'homework', 'exams', 'college'], a: 'high school', why: 'A los quince años: high school.' },
      { id: 'b2u1-e028', k: 'drop', keepOrder: true, q: 'Every night I do two hours of ___.', o: ['nursery', 'elementary', 'high school', 'homework', 'exams', 'college'], a: 'homework', why: 'do homework = hacer la tarea.' },
      { id: 'b2u1-e029', k: 'drop', keepOrder: true, q: 'In June we take our ___, so I study a lot.', o: ['nursery', 'elementary', 'high school', 'homework', 'exams', 'college'], a: 'exams', why: 'take exams = hacer exámenes.' },
      { id: 'b2u1-e030', k: 'drop', keepOrder: true, q: 'My older sister studies medicine in ___.', o: ['nursery', 'elementary', 'high school', 'homework', 'exams', 'college'], a: 'college', why: 'Medicina se estudia en college.' }
    ]},
    { title: '5 · Vocabulary: materias y estudios', note: 'Como en la plataforma: la primera letra ya está; escribe el resto de la palabra.', items: [
      { id: 'b2u1-e031', k: 'blank', q: 'I love numbers, so my favorite subject is m___.', a: ['ath', 'math', 'athematics', 'mathematics'], show: 'math', why: 'math = matemáticas.' },
      { id: 'b2u1-e032', k: 'blank', q: 'We read poems and novels in our l___ class.', a: ['iterature', 'literature'], show: 'literature', why: 'literature = literatura.' },
      { id: 'b2u1-e033', k: 'blank', q: 'In h___ class, we learned about the Maya.', a: ['istory', 'history'], show: 'history', why: 'history = historia.' },
      { id: 'b2u1-e034', k: 'blank', q: 'He studied hard and p___ all his exams.', a: ['assed', 'passed'], show: 'passed', why: 'pass an exam = aprobar.' },
      { id: 'b2u1-e035', k: 'blank', q: 'My cousin is four, so she goes to k___.', a: ['indergarten', 'kindergarten'], show: 'kindergarten', why: 'kindergarten = kínder.' },
      { id: 'b2u1-e036', k: 'blank', q: 'In s___ class, we did an experiment with water.', a: ['cience', 'science'], show: 'science', why: 'science = ciencias.' },
      { id: 'b2u1-e037', k: 'blank', q: 'I want to speak French and German, so I study l___.', a: ['anguages', 'languages'], show: 'languages', why: 'languages = idiomas.' },
      { id: 'b2u1-e038', k: 'blank', q: 'We run and play soccer in p___ education class.', a: ['hysical', 'physical'], show: 'physical', why: 'physical education (P.E.) = educación física.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1B ---------- */
U.pages.push({
  id: 'b2u1-ewb-1b', lesson: 'eWorkbook', skill: '1B · Skills', title: 'Como en tu eWorkbook: 1B',
  html: `<p class="lead">Las cuatro actividades de lectura usan el mismo texto, como en la plataforma. Los números (1)–(5) son palabras que faltan: <i>because</i> o <i>so</i>.</p>
<div class="reading paras">
  <div class="rtitle">Never too late to learn</div>
  <p><span class="en" data-n="1">Rosa: When I was a girl, my family was poor, (1) … I didn't go to school. I worked in the market with my mother. Last year, at sixty-two, I joined a reading class at my church. Now I can read the newspaper, and I send messages to my grandchildren!</span><span class="en" data-n="2">Luis: I left high school at sixteen (2) … I wanted to earn money. I got a job in a restaurant kitchen, and I loved it. I watched cooking videos every night, (3) … I learned a lot. Today I'm the chef at a small hotel.</span><span class="en" data-n="3">Marta: I didn't finish college (4) … I had twins when I was twenty. When they started school, I felt bored at home, (5) … I took night classes in nursing. It was tough, but my teachers were amazing. I graduated last year, and now I work at a hospital.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: responde las preguntas', note: 'Como en la plataforma: responde con una palabra, un nombre o un número.', items: [
      { id: 'b2u1-e039', k: 'write', q: 'How old was Rosa when she joined the reading class?', a: ['62', 'sixty-two', 'sixty two'], show: 'sixty-two', why: 'Párrafo 1: "at sixty-two".' },
      { id: 'b2u1-e040', k: 'write', q: 'Where did Rosa work when she was a girl?', a: ['in the market', 'the market', 'market', 'at the market'], show: 'in the market', why: 'Párrafo 1: "I worked in the market".' },
      { id: 'b2u1-e041', k: 'write', q: 'Who learned a lot from videos?', a: ['Luis'], why: 'Párrafo 2.' },
      { id: 'b2u1-e042', k: 'write', q: "What is Luis's job today?", a: ['chef', 'a chef', "he's a chef", 'he is a chef'], show: 'chef', why: 'Párrafo 2: "I\'m the chef".' },
      { id: 'b2u1-e043', k: 'write', q: 'How many babies did Marta have when she was twenty?', a: ['2', 'two', 'twins'], show: 'two', why: 'Párrafo 3: "I had twins" = dos bebés.' },
      { id: 'b2u1-e044', k: 'write', q: 'What did Marta study at night?', a: ['nursing'], why: 'Párrafo 3: "night classes in nursing".' }
    ]},
    { title: '2 · Reading: because o so', note: 'Como en la plataforma: elige de la lista para los números (1)–(5) del texto.', items: [
      { id: 'b2u1-e045', k: 'drop', keepOrder: true, q: "(1) My family was poor, ___ I didn't go to school.", o: ['because', 'so'], a: 'so', why: 'so da el resultado.' },
      { id: 'b2u1-e046', k: 'drop', keepOrder: true, q: '(2) I left high school ___ I wanted to earn money.', o: ['because', 'so'], a: 'because', why: 'because da la razón.' },
      { id: 'b2u1-e047', k: 'drop', keepOrder: true, q: '(3) I watched cooking videos every night, ___ I learned a lot.', o: ['because', 'so'], a: 'so', why: 'so da el resultado.' },
      { id: 'b2u1-e048', k: 'drop', keepOrder: true, q: "(4) I didn't finish college ___ I had twins.", o: ['because', 'so'], a: 'because', why: 'because da la razón.' },
      { id: 'b2u1-e049', k: 'drop', keepOrder: true, q: '(5) I felt bored at home, ___ I took night classes.', o: ['because', 'so'], a: 'so', why: 'so da el resultado.' }
    ]},
    { title: '3 · Reading: ¿sustantivo, adjetivo o verbo?', note: 'Como en la plataforma: busca la palabra en el texto y elige qué es.', items: [
      { id: 'b2u1-e050', k: 'drop', keepOrder: true, q: 'poor → ___', o: ['Noun', 'Adjective', 'Verb'], a: 'Adjective', why: 'Describe a la familia: adjetivo.' },
      { id: 'b2u1-e051', k: 'drop', keepOrder: true, q: 'joined → ___', o: ['Noun', 'Adjective', 'Verb'], a: 'Verb', why: 'Es una acción en pasado: verbo.' },
      { id: 'b2u1-e052', k: 'drop', keepOrder: true, q: 'kitchen → ___', o: ['Noun', 'Adjective', 'Verb'], a: 'Noun', why: 'Es un lugar, va después de a restaurant: sustantivo.' },
      { id: 'b2u1-e053', k: 'drop', keepOrder: true, q: 'bored → ___', o: ['Noun', 'Adjective', 'Verb'], a: 'Adjective', why: 'Va después de felt y describe a Marta: adjetivo.' },
      { id: 'b2u1-e054', k: 'drop', keepOrder: true, q: 'graduated → ___', o: ['Noun', 'Adjective', 'Verb'], a: 'Verb', why: 'Es una acción en pasado: verbo.' },
      { id: 'b2u1-e055', k: 'drop', keepOrder: true, q: 'amazing → ___', o: ['Noun', 'Adjective', 'Verb'], a: 'Adjective', why: 'Describe a los maestros: adjetivo.' }
    ]},
    { title: '4 · Reading: une cada palabra con su significado', note: 'Como en la plataforma: une las parejas.', items: [
      { id: 'b2u1-e056', k: 'match', q: 'Las palabras del ejercicio 3:', pairs: [['without much money', 'poor'], ['became a member of', 'joined'], ['the room where you cook', 'kitchen'], ['not interested', 'bored'], ['finished college', 'graduated'], ['really good, surprising', 'amazing']], why: 'Busca cada palabra en el texto y mira la oración completa.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1C ---------- */
U.pages.push({
  id: 'b2u1-ewb-1c', lesson: 'eWorkbook', skill: '1C · Language', title: 'Como en tu eWorkbook: 1C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: to + verbo', note: 'Como en la plataforma: completa con to + un verbo del cuadro. Sobran dos verbos.', bank: ['be', 'buy', 'find', 'learn', 'open', 'visit', 'win', 'work'], items: [
      { id: 'b2u1-e057', k: 'blank', q: "My friends and I are planning ___ Tikal in April.", a: ['to visit'], why: 'plan + to: to visit.' },
      { id: 'b2u1-e058', k: 'blank', q: "Pedro wants ___ a car, so he's saving money.", a: ['to buy'], why: 'want + to: to buy.' },
      { id: 'b2u1-e059', k: 'blank', q: 'Sofía hopes ___ a job in a bank.', a: ['to find'], why: 'hope + to: to find.' },
      { id: 'b2u1-e060', k: 'blank', q: 'I need ___ English for my new job.', a: ['to learn'], why: 'need + to: to learn.' },
      { id: 'b2u1-e061', k: 'blank', q: "My parents would like ___ a small café.", a: ['to open'], why: "would like + to: to open." },
      { id: 'b2u1-e062', k: 'blank', q: 'We decided ___ more organized this year.', a: ['to be'], why: 'decide + to: to be.' }
    ]},
    { title: '2 · Grammar: to + verbo o -ing', note: 'Como en la plataforma: escribe el verbo entre paréntesis. Algunas tienen dos respuestas.', items: [
      { id: 'b2u1-e063', k: 'blank', q: 'Do you like ___ in the rain? (walk)', a: ['walking', 'to walk'], why: 'like acepta -ing o to.' },
      { id: 'b2u1-e064', k: 'blank', q: "I'd love ___ your family. (meet)", a: ['to meet'], why: "'d love + to." },
      { id: 'b2u1-e065', k: 'blank', q: 'My dad hates ___ in traffic. (drive)', a: ['driving', 'to drive'], why: 'hate acepta -ing o to.' },
      { id: 'b2u1-e066', k: 'blank', q: 'My little brother is learning ___ a bike. (ride)', a: ['to ride'], why: 'learn + to.' },
      { id: 'b2u1-e067', k: 'blank', q: 'Ana offered ___ me with my homework. (help)', a: ['to help'], why: 'offer + to.' },
      { id: 'b2u1-e068', k: 'blank', q: 'Would you like ___ some coffee? (have)', a: ['to have'], why: 'would like + to.' },
      { id: 'b2u1-e069', k: 'blank', q: 'They agreed ___ the house green. (paint)', a: ['to paint'], why: 'agree + to.' },
      { id: 'b2u1-e070', k: 'blank', q: 'She loves ___ in the lake. (swim)', a: ['swimming', 'to swim'], why: 'love acepta -ing o to.' }
    ]},
    { title: "3 · Pronunciation: ’d like y like", note: 'En la plataforma escuchas y grabas tu voz. Aquí escucha, decide y repite en voz alta.', items: [
      { id: 'b2u1-e071', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Dice ’d like o like?', say: "I'd like to visit my aunt.", o: ["'d like", 'like'], a: "'d like", why: "I'd like to visit my aunt." },
      { id: 'b2u1-e072', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Dice ’d like o like?', say: 'We like playing basketball.', o: ["'d like", 'like'], a: 'like', why: 'We like playing basketball.' },
      { id: 'b2u1-e073', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Dice ’d like o like?', say: "They'd like a bigger house.", o: ["'d like", 'like'], a: "'d like", why: "They'd like a bigger house." },
      { id: 'b2u1-e074', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Dice ’d like o like?', say: 'I like my new school.', o: ["'d like", 'like'], a: 'like', why: 'I like my new school.' },
      { id: 'b2u1-e075', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Dice ’d like o like?', say: "She'd like to study medicine.", o: ["'d like", 'like'], a: "'d like", why: "She'd like to study medicine." },
      { id: 'b2u1-e076', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Dice ’d like o like?', say: 'You like spicy food.', o: ["'d like", 'like'], a: 'like', why: 'You like spicy food.' }
    ]},
    { title: '4 · Vocabulary: propósitos', note: 'Como en la plataforma: elige la palabra de la lista. Es un anuncio de un gimnasio.', items: [
      { id: 'b2u1-e077', k: 'drop', q: 'Do you want to get in ___? Come to FitLife!', o: ['shape', 'form', 'fit'], a: 'shape', why: 'get in shape = ponerse en forma.' },
      { id: 'b2u1-e078', k: 'drop', q: 'With our coaches, you can ___ a marathon in six months.', o: ['run', 'do', 'make'], a: 'run', why: 'run a marathon.' },
      { id: 'b2u1-e079', k: 'drop', q: 'Our coaches help you ___ weight the healthy way.', o: ['lose', 'get', 'make'], a: 'lose', why: 'lose weight = bajar de peso.' },
      { id: 'b2u1-e080', k: 'drop', q: 'Come to our group classes and ___ new friends!', o: ['make', 'meet', 'do'], a: 'make', why: 'make new friends.' },
      { id: 'b2u1-e081', k: 'drop', q: "It's easy to ___ FitLife: just fill in this form.", o: ['join', 'go', 'meet'], a: 'join', why: 'join a gym = inscribirse.' },
      { id: 'b2u1-e082', k: 'drop', q: 'Eat more fruit and ___ your diet.', o: ['improve', 'save', 'earn'], a: 'improve', why: 'improve your diet.' },
      { id: 'b2u1-e083', k: 'drop', q: 'Do you need to get more ___? Try our morning classes.', o: ['exercise', 'shape', 'weight'], a: 'exercise', why: 'get more exercise.' },
      { id: 'b2u1-e084', k: 'drop', q: 'Our first class is free, so you can ___ money, too!', o: ['save', 'lose', 'earn'], a: 'save', why: 'save money = ahorrar.' }
    ]},
    { title: '5 · Vocabulary: escribe el verbo', note: 'Como en la plataforma: escribe el verbo correcto.', items: [
      { id: 'b2u1-e085', k: 'blank', q: 'My grandpa wants to ___ in shape, so he walks every morning.', a: ['get'], why: 'get in shape.' },
      { id: 'b2u1-e086', k: 'blank', q: "I'd like to ___ more money, so I'm looking for a new job.", a: ['earn', 'make'], why: 'earn more money.' },
      { id: 'b2u1-e087', k: 'blank', q: 'You need to ___ more organized. Your room is a mess!', a: ['be', 'get'], show: 'be', why: 'be more organized.' },
      { id: 'b2u1-e088', k: 'blank', q: 'We want to ___ money for a trip to Mexico.', a: ['save'], why: 'save money.' },
      { id: 'b2u1-e089', k: 'blank', q: 'Carlos is planning to ___ a gym near his office.', a: ['join'], why: 'join a gym.' },
      { id: 'b2u1-e090', k: 'blank', q: "She'd like to ___ someone new. She's tired of being single.", a: ['meet'], why: 'meet someone new.' },
      { id: 'b2u1-e091', k: 'blank', q: 'He wants to ___ a new job as a driver.', a: ['get', 'find'], show: 'get', why: 'get a new job.' },
      { id: 'b2u1-e092', k: 'blank', q: 'I have to ___ an interview at a bank on Monday.', a: ['have'], why: 'have an interview.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1D ---------- */
U.pages.push({
  id: 'b2u1-ewb-1d', lesson: 'eWorkbook', skill: '1D · Skills', title: 'Como en tu eWorkbook: 1D',
  html: `<p class="lead">Escucha la conversación entre dos amigos, Diana y Mario. Los ejercicios 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ¿verdadero o falso?', note: 'Como en la plataforma: escucha y elige True o False.', audio: { label: 'Diana y Mario', say: ["Hi, Mario. You look tired. Is everything OK?", "Not really. I have a big history exam on Friday, and I'm really worried.", "Oh no! I'm sorry to hear that. Why don't you make a study plan?", "I'm not sure I should. I don't have time. I work every afternoon at my uncle's store.", "Can you take a few days off?", "Maybe. My uncle is very kind.", "How about studying with me? I'm good at history.", "That's a great idea. Thanks!", "Let's start tonight at the library."] }, items: [
      { id: 'b2u1-e093', k: 'mc', keepOrder: true, q: 'Mario has a history exam on Friday.', o: ['True', 'False'], a: 'True', why: '"I have a big history exam on Friday".' },
      { id: 'b2u1-e094', k: 'mc', keepOrder: true, q: 'Mario feels relaxed about the exam.', o: ['True', 'False'], a: 'False', why: 'Dice "I\'m really worried".' },
      { id: 'b2u1-e095', k: 'mc', keepOrder: true, q: 'Diana suggests making a study plan.', o: ['True', 'False'], a: 'True', why: '"Why don\'t you make a study plan?"' },
      { id: 'b2u1-e096', k: 'mc', keepOrder: true, q: 'Mario works every morning.', o: ['True', 'False'], a: 'False', why: 'Trabaja "every afternoon".' },
      { id: 'b2u1-e097', k: 'mc', keepOrder: true, q: "Mario works at his uncle's store.", o: ['True', 'False'], a: 'True', why: '"at my uncle\'s store".' },
      { id: 'b2u1-e098', k: 'mc', keepOrder: true, q: 'Diana is bad at history.', o: ['True', 'False'], a: 'False', why: 'Dice "I\'m good at history".' },
      { id: 'b2u1-e099', k: 'mc', keepOrder: true, q: 'They are going to study at the library.', o: ['True', 'False'], a: 'True', why: '"Let\'s start tonight at the library".' },
      { id: 'b2u1-e100', k: 'mc', keepOrder: true, q: 'They are going to start next week.', o: ['True', 'False'], a: 'False', why: 'Empiezan "tonight".' }
    ]},
    { title: '2 · Speaking: ordena las palabras', note: 'Como en la plataforma: toca las fichas en orden para formar oraciones de la conversación.', items: [
      { id: 'b2u1-e101', k: 'order', w: ['Why', "don't", 'you', 'make', 'a', 'study', 'plan', '?'], why: 'Why don\'t you + verbo…?' },
      { id: 'b2u1-e102', k: 'order', w: ["I'm", 'not', 'sure', 'I', 'should', '.'], why: 'Para responder a una sugerencia con duda.' },
      { id: 'b2u1-e103', k: 'order', w: ['Can', 'you', 'take', 'a', 'few', 'days', 'off', '?'], why: 'take days off = pedir días libres.' },
      { id: 'b2u1-e104', k: 'order', w: ['How', 'about', 'studying', 'with', 'me', '?'], why: 'How about + -ing…?' },
      { id: 'b2u1-e105', k: 'order', w: ["That's", 'a', 'great', 'idea', '.'], why: 'Para aceptar una sugerencia.' },
      { id: 'b2u1-e106', k: 'order', w: ["Let's", 'start', 'tonight', '.'], why: "Let's + verbo." }
    ]},
    { title: '3 · Speaking: completa la conversación', note: 'Como en la plataforma: ahora Diana tiene un problema. Escucha y completa.', audio: { label: 'Mario y Diana', say: ["Are you OK, Diana?", "Not really. My neighbors have parties every night, so I can't sleep.", "Oh no! That's terrible. Can you talk to them?", "I'm not sure I should. They're not very friendly.", "Why don't you call the building manager?", "That's a good idea.", "And how about staying at my sister's house this weekend? It's very quiet. Let's go there on Saturday!", "Really? Thanks!"] }, items: [
      { id: 'b2u1-e107', k: 'blank', q: "Mario: Oh no! That's terrible. ___ you talk to them?", a: ['Can'], why: 'Can you…? para sugerir.' },
      { id: 'b2u1-e108', k: 'blank', q: "Diana: I'm not sure I ___. They're not very friendly.", a: ['should'], why: "I'm not sure I should." },
      { id: 'b2u1-e109', k: 'blank', q: "Mario: ___ don't you call the building manager?", a: ['Why'], why: "Why don't you…?" },
      { id: 'b2u1-e110', k: 'blank', q: "Diana: That's a good ___.", a: ['idea'], why: "That's a good idea." },
      { id: 'b2u1-e111', k: 'blank', q: "Mario: And how ___ staying at my sister's house?", a: ['about'], why: 'How about + -ing?' },
      { id: 'b2u1-e112', k: 'blank', q: "Mario: It's very quiet. ___ go there on Saturday!", a: ["Let's", 'Let us'], why: "Let's + verbo." }
    ]},
    { title: '4 · Speaking: frases para mostrar comprensión', note: 'Como en la plataforma: completa las frases.', items: [
      { id: 'b2u1-e113', k: 'blank', q: 'You poor ___!', a: ['thing'], why: 'You poor thing!' },
      { id: 'b2u1-e114', k: 'blank', q: "Oh no! I'm sorry to ___ that.", a: ['hear'], why: "I'm sorry to hear that." },
      { id: 'b2u1-e115', k: 'blank', q: "That's a ___!", a: ['shame', 'pity'], show: 'shame', why: "That's a shame!" },
      { id: 'b2u1-e116', k: 'blank', q: 'How ___!', a: ['terrible', 'awful', 'horrible', 'sad'], show: 'terrible', why: 'How terrible!' }
    ]},
    { title: '5 · Speaking: escucha y escribe la respuesta', note: 'Como en la plataforma: escucha la situación y escribe lo que responde la otra persona. Después repítelo con la voz que baja.', items: [
      { id: 'b2u1-e117', k: 'listen', say: "I broke my phone this morning. Oh no! I'm sorry to hear that.", a: ["Oh no! I'm sorry to hear that", "I'm sorry to hear that", "Oh no I'm sorry to hear that"], show: "Oh no! I'm sorry to hear that.", why: 'Para una mala noticia: I\'m sorry to hear that.' },
      { id: 'b2u1-e118', k: 'listen', say: 'My dog is sick. You poor thing!', a: ['You poor thing'], show: 'You poor thing!', why: 'You poor thing!' },
      { id: 'b2u1-e119', k: 'listen', say: "I missed the bus, and I was late for my interview. That's a shame!", a: ["That's a shame", 'That is a shame'], show: "That's a shame!", why: "That's a shame!" },
      { id: 'b2u1-e120', k: 'listen', say: 'Someone stole my bike! How terrible!', a: ['How terrible'], show: 'How terrible!', why: 'How terrible!' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 1 ---------- */
U.pages.push({
  id: 'b2u1-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 1', title: 'Como en tu eWorkbook: Review 1',
  html: `<p class="lead">El repaso de la plataforma tiene un podcast y un blog. Aquí tienes los tuyos, con las mismas actividades.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: marca las materias', note: 'Como en la plataforma: escucha el podcast sobre los días de escuela de Andrés y marca todas las materias que oyes.', audio: { label: 'Podcast: School Days', say: ["Welcome to School Days. Today, Andrés tells us about his school.", "I went to a small school in Xela. My favorite subjects were science and P.E., because I loved doing experiments and playing soccer.", "We had art on Fridays, and that was fun. I wasn't good at math, but my history teacher was amazing.", "Our school didn't have exams. The teachers gave us projects, and we worked in groups.", "I finished school five years ago. Now I'm studying geography at college."] }, items: [
      { id: 'b2u1-e121', k: 'check', q: 'Which subjects do you hear?', o: ['science', 'music', 'P.E.', 'art', 'literature', 'math', 'IT', 'history', 'geography'], a: ['science', 'P.E.', 'art', 'math', 'history', 'geography'], why: 'No dice music, literature ni IT.' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b2u1-e122', k: 'mc', keepOrder: true, q: 'What kind of school did Andrés go to?', o: ['A small school.', 'A very big school.'], a: 'A small school.', why: '"a small school in Xela".' },
      { id: 'b2u1-e123', k: 'mc', keepOrder: true, q: 'Did his school have exams?', o: ['Yes, every month.', 'No, the teachers gave projects.'], a: 'No, the teachers gave projects.', why: '"Our school didn\'t have exams".' }
    ]},
    { title: '3 · Listening: completa las oraciones', note: 'Como en la plataforma: escribe una o dos palabras.', items: [
      { id: 'b2u1-e124', k: 'blank', q: "Andrés's favorite subjects were science and ___.", a: ['P.E.', 'PE', 'P.E', 'physical education'], show: 'P.E.', why: '"science and P.E."' },
      { id: 'b2u1-e125', k: 'blank', q: 'He had art on ___.', a: ['Fridays', 'Friday'], why: '"We had art on Fridays".' },
      { id: 'b2u1-e126', k: 'blank', q: "He wasn't good at ___.", a: ['math'], why: '"I wasn\'t good at math".' },
      { id: 'b2u1-e127', k: 'blank', q: 'His ___ teacher was amazing.', a: ['history'], why: '"my history teacher was amazing".' },
      { id: 'b2u1-e128', k: 'blank', q: 'The students worked in ___.', a: ['groups'], why: '"we worked in groups".' },
      { id: 'b2u1-e129', k: 'blank', q: "Now he's studying ___ at college.", a: ['geography'], why: '"studying geography at college".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 1 (lectura) ---------- */
U.pages.push({
  id: 'b2u1-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 1', title: 'Como en tu eWorkbook: Review 1 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">How I changed my life</div>
  <p><span class="en" data-n="1">Two years ago, I was unhappy. I worked in an office all day, I ate fast food every night, and I never got any exercise. One day, my doctor told me I needed to lose weight.</span><span class="en" data-n="2">That night, I saw a video about a cycling club in my town, so I decided to join it. The first ride was really hard! But the other cyclists were very kind, and I made new friends.</span><span class="en" data-n="3">Six months later, I rode 100 kilometers with the club. Now I'm in great shape, I eat better, and I even met my girlfriend in the club! (Julio)</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ordena lo que pasó', note: 'Como en la plataforma: lee el blog y toca las oraciones en el orden en que pasaron.', items: [
      { id: 'b2u1-e130', k: 'order', lines: true, w: ['His doctor told him to lose weight.', 'He saw a video about a cycling club.', 'He joined the club.', 'He made new friends.', 'He rode 100 kilometers.'], why: 'Sigue el orden del texto: doctor → video → club → amigos → 100 km.' }
    ]},
    { title: '2 · Reading: responde con una o dos palabras', note: 'Como en la plataforma: usa la información del blog.', items: [
      { id: 'b2u1-e131', k: 'write', q: 'Where did Julio work two years ago?', a: ['in an office', 'an office', 'office', 'in an office all day'], show: 'in an office', why: '"I worked in an office".' },
      { id: 'b2u1-e132', k: 'write', q: 'What did he eat every night?', a: ['fast food'], why: '"I ate fast food every night".' },
      { id: 'b2u1-e133', k: 'write', q: 'Who told him to lose weight?', a: ['his doctor', 'the doctor', 'doctor', 'a doctor'], show: 'his doctor', why: '"my doctor told me".' },
      { id: 'b2u1-e134', k: 'write', q: 'How was his first ride?', a: ['hard', 'really hard', 'very hard', 'difficult'], show: 'really hard', why: '"The first ride was really hard!"' },
      { id: 'b2u1-e135', k: 'write', q: 'Where did he meet his girlfriend?', a: ['in the club', 'the club', 'club', 'at the club', 'in the cycling club', 'the cycling club'], show: 'in the club', why: '"I even met my girlfriend in the club".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u1-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook (PDF <i>PB_Level_2</i>).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.4 · 1A</td><td>1, 2A, 2B, 3</td><td>tipos de escuela; leer sobre Corea del Sur; materias</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.92 · Vocabulary practice</td><td>1, 2, 3</td><td>materias y verbos de la escuela</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.5 · 1A</td><td>5, 7</td><td>las reglas de las preguntas en pasado; completar con did, was, were</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.76 · Grammar practice</td><td>1, 2, 3</td><td>preguntas en pasado y respuestas cortas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.6–7 · 1B</td><td>2, 3, 4A, 5A, 5B</td><td>leer "Different paths"; palabras nuevas; because y so</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.8 · 1C</td><td>1B, 2</td><td>las apps para cambiar tu vida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.93 · Vocabulary practice</td><td>1C: 1, 2, 3</td><td>propósitos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.9 · 1C</td><td>4, 6A</td><td>verbo + infinitivo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.9 · 1C</td><td>7A</td><td>tus planes con hope, plan, 'd like</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.77 · Grammar practice</td><td>1, 2, 3</td><td>verbo + infinitivo; like o 'd like</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.10–11 · 1D</td><td>1A, 4B, 5, 8B, 9</td><td>problemas, sugerencias y comprensión</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.122 · 1A</td><td>1, 2, 3, 4</td><td>preguntas en pasado y la escuela</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.123 · 1B</td><td>1, 2, 3</td><td>lectura, because y so, tipo de palabra</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.124 · 1C</td><td>1, 2, 3, 4</td><td>verbo + infinitivo y propósitos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.125 · 1D</td><td>2, 3, 4</td><td>sugerencias y frases de comprensión</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.126–127</td><td>Review and Practice 1</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 1.3, 1.5, 1.7, 1.11, 1.12, 1.13…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.107 y p.113: 1A, 1C y 1D): son en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
  <li><b>SB p.20–21</b> (Review and Practice de las unidades 1 y 2): déjalo para cuando termines la Unidad 2.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u1-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Escuelas</b></td><td>nursery school · kindergarten · elementary school · middle school · high school · college</td></tr>
    <tr><td><b>Materias</b></td><td>math · science · history · geography · literature · PE · IT · art · music</td></tr>
    <tr><td><b>Exámenes</b></td><td>take an exam · pass · fail · do homework · get into college</td></tr>
    <tr><td><b>Preguntas con be</b></td><td>Were you a good student? — Yes, I was. · What was your favorite subject?</td></tr>
    <tr><td><b>Preguntas con did</b></td><td>Did you enjoy school? — No, I didn't. · Where did you go to college?</td></tr>
    <tr><td><b>Entonación</b></td><td>sí / no ⤴ · palabra de pregunta ⤵</td></tr>
    <tr><td><b>Verbo + to</b></td><td>want to · need to · hope to · plan to · 'd like to · decide to</td></tr>
    <tr><td><b>because / so</b></td><td>… because + razón · … , so + resultado</td></tr>
    <tr><td><b>Propósitos</b></td><td>get in shape · lose weight · save money · make friends · get a new job</td></tr>
    <tr><td><b>Sugerencias</b></td><td>Why don't you…? · How about + -ing? · Let's… · That's a good idea.</td></tr>
    <tr><td><b>Comprensión</b></td><td>That's a shame! · Poor you! · I'm sorry to hear that.</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 2, <i>People</i>, trae los comparativos y superlativos, adjetivos para describir lugares, la apariencia y la personalidad, y cómo escribir la descripción de una persona.</p>
<button class="cta next-unit" type="button" data-goto="b2u2-inicio">Ir a la Unidad 2</button>`,
  checklist: [
    'Nombro los tipos de escuela y las materias en inglés.',
    'Uso take, pass, fail, do homework y get into college.',
    'Hago preguntas en pasado con was / were.',
    'Hago preguntas en pasado con did + verbo base.',
    'Respondo corto: Yes, I did. / No, I wasn\'t.',
    'Subo la voz en preguntas de sí o no y la bajo con palabras de pregunta.',
    'Busco el tipo de palabra y el parecido con el español para entender palabras nuevas.',
    'Uso because para la razón y so para el resultado.',
    'Uso want, need, hope, plan y \'d like + to.',
    'Distingo I\'d like to (me gustaría) de I like (me gusta).',
    'Nombro propósitos de salud, dinero, relaciones y trabajo.',
    'Doy sugerencias y muestro comprensión con la entonación correcta.'
  ]
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
