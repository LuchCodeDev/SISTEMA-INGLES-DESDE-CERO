/* =========================================================
   Libro 4 · Unidad 6 · Work and education
   Student's Book p.48–57 · Workbook p.152–157
   ========================================================= */
(function(){
var U = { n: 6, title: 'Work and education', es: 'Trabajo y educación', color: '#38AE5E', sb: 'p.48–57', wb: 'p.152–157', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u6-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de tu carrera, tus estudios y tu experiencia, contar qué has hecho y desde cuándo, entender datos concretos al escuchar y escribir una carta de presentación para un empleo.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente perfecto y pasado simple</li><li><i>already, yet, recently</i></li><li>Presente perfecto continuo</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>El trabajo y las carreras (1) y (2)</li><li>La educación</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Presente perfecto o pasado</li><li>El acento de la oración</li><li>La forma débil de <i>been</i></li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Entender información específica</li><li>Escribir una carta de presentación</li><li>Preposiciones después de verbos, sustantivos y adjetivos</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">6A</span><span class="lt"><b>Career change</b><span>Cambio de carrera</span></span><span class="lp">SB p.48</span></div>
    <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Dream job</b><span>El trabajo soñado</span></span><span class="lp">SB p.50</span></div>
    <div class="lesson"><span class="lc">6C</span><span class="lt"><b>School days</b><span>Días de escuela</span></span><span class="lp">SB p.52</span></div>
    <div class="lesson"><span class="lc">6D</span><span class="lt"><b>I am writing to apply …</b><span>Le escribo para solicitar…</span></span><span class="lp">SB p.54</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li>El <b>presente perfecto</b> con <i>ever / never</i> y el contraste con el pasado (Libro 2, 4A y 4C).</li>
      <li><b>already, yet, just</b> (Libro 3, 3A) y <b>for, since, How long…?</b> (Libro 3, 3C).</li>
      <li>Los <b>verbos de estado</b> (Libro 4, 1A) y las frases del trabajo (Libro 2, 8C).</li>
      <li>El <b>correo formal</b> (Libro 3, 5D).</li>
    </ul>
  </div>`
});

/* ---------- 6A Trabajo y carreras (1) ---------- */
U.pages.push({
  id: 'b4u6-carreras', lesson: '6A', skill: 'Vocabulario', title: 'El trabajo y las carreras (1)',
  html: `
<p class="lead">En 6A lees sobre un futbolista que tuvo que cambiar de carrera (SB p.48). Vocabulary practice (SB p.100) reúne las etapas de una vida laboral:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Etapa</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>prepararte</b></td><td><span class="en">get a degree</span> (sacar un título) · <span class="en">take a training course</span> (tomar un curso de capacitación) · <span class="en">learn new skills</span> (aprender habilidades nuevas)</td></tr>
    <tr><td><b>ganar experiencia</b></td><td><span class="en">do an internship</span> (hacer una pasantía) · <span class="en">do a job placement</span> (hacer prácticas como parte de los estudios) · <span class="en">get experience</span> (adquirir experiencia)</td></tr>
    <tr><td><b>conseguir trabajo</b></td><td><span class="en">look for a job</span> (buscar trabajo) · <span class="en">apply for a job</span> (solicitar un empleo) · <span class="en">attend an interview</span> (ir a una entrevista) · <span class="en">get a job</span> (conseguir trabajo)</td></tr>
    <tr><td><b>subir</b></td><td><span class="en">get a promotion</span> (conseguir un ascenso)</td></tr>
    <tr><td><b>dejar el trabajo</b></td><td><span class="en">resign</span> (renunciar) · <span class="en">get fired</span> (ser despedido) · <span class="en">be laid off</span> (quedar sin trabajo por recorte) · <span class="en">retire</span> (jubilarse)</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">get fired o be laid off</div><p><b>get fired</b>: te despiden por algo que hiciste mal. <span class="en">He got fired because he was always late.</span><br><b>be laid off</b>: la empresa ya no necesita tu puesto. <span class="en">Fifty workers were laid off when the factory closed.</span></p></div>
<div class="note err"><div class="nt">Falsos amigos</div><p><b>resign</b> = renunciar (no "resignarse"). <b>retire</b> = jubilarse (sacar dinero del cajero es <i>take out</i>, Unidad 5).</p></div>`
});

/* ---------- 6A Presente perfecto y pasado simple ---------- */
U.pages.push({
  id: 'b4u6-perfecto', lesson: '6A', skill: 'Gramática', title: 'Presente perfecto y pasado simple; <i>already, yet, recently</i>',
  html: `
<p class="lead">El presente perfecto (<b>have / has + participio</b>) es <b>repaso</b> (Libro 2, 4A y 4C; Libro 3, 3A y 3C). El cuadro Grammar de SB p.49 y Grammar practice p.86 juntan todos sus usos y lo comparan con el pasado simple.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Presente perfecto para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>experiencias de tu vida (sin decir cuándo)</td><td><span class="en">I've worked in three different hotels.</span><br><span class="en">She's never been to Petén.</span></td></tr>
    <tr><td>algo reciente: <b>recently, lately</b></td><td><span class="en">I've been very busy lately.</span><br><span class="en">We haven't seen Marco recently.</span></td></tr>
    <tr><td>antes o después de lo esperado: <b>already, yet, still</b></td><td><span class="en">He's already sent his CV.</span><br><span class="en">Have you called them yet?</span> · <span class="en">I still haven't called them.</span></td></tr>
    <tr><td>algo que empezó antes y sigue hoy: <b>for, since</b></td><td><span class="en">I've lived in Mixco since 2018.</span><br><span class="en">She's had that job for six months.</span></td></tr>
    <tr><td>periodos que no han terminado: <b>today, this week, this year, so far</b></td><td><span class="en">I've had three interviews this month.</span></td></tr>
  </tbody>
</table></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pasado simple para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>acciones terminadas, sobre todo si dices <b>cuándo</b>: <i>yesterday, last week, in 2020, two years ago, When…?</i></td><td><span class="en">I got my first job in 2021.</span><br><span class="en">She lived in Xela for ten years.</span> (ya no vive ahí)</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Look!: since y for</div><p><b>since</b> + un punto en el tiempo: <i>since 2018, since Monday, since I was a child</i>.<br><b>for</b> + un periodo: <i>for ten years, for a week, for ages</i>.</p></div>
<div class="note err"><div class="nt">Con una fecha o "ago", pasado simple</div>
  <div class="pair"><span class="wrong"><span>I've finished school in 2020.</span></span><span class="right">I finished school in 2020.</span></div>
</div>
<div class="note tip"><div class="nt">Pregunta en presente perfecto, detalles en pasado (GP p.86)</div><p><span class="en">Have you ever had a job interview?</span> — <span class="en">Yes, I have. I had one last month. It went well.</span><br>En inglés americano, <b>just</b> y <b>recently</b> también van con pasado: <span class="en">I just saw your message.</span></p></div>
<div class="note tip"><div class="nt">Look!: been o gone</div><p><span class="en">Ana has been to Cobán.</span> = fue y ya regresó. <span class="en">Ana has gone to Cobán.</span> = fue y todavía está allá.</p></div>`
});

/* ---------- 6A Pronunciación ---------- */
U.pages.push({
  id: 'b4u6-pron-perfecto', lesson: '6A', skill: 'Pronunciación', title: 'Presente perfecto o pasado simple',
  html: `
<p class="lead">En SB p.49 (ejercicio 6): las contracciones <b>'ve</b> y <b>'s</b> casi no se oyen. Lo que cambia es un sonido corto /v/ o /z/ antes del verbo. Escucha con atención:</p>
<ul class="ex-list">
  <li><span class="en">I've worked here for two years.</span><span class="es">presente perfecto: todavía trabajo aquí</span></li>
  <li><span class="en">I worked here for two years.</span><span class="es">pasado: ya no trabajo aquí</span></li>
  <li><span class="en">She's finished her degree.</span><span class="es">presente perfecto</span></li>
  <li><span class="en">She finished her degree.</span><span class="es">pasado</span></li>
</ul>
<div data-sets></div>`,
  sets: [
    { title: '¿Qué oíste?', note: 'Escucha y elige. Después repite la oración.', items: [
      { id: 'b4u6-p1', k: 'mc', keepOrder: true, say: "We've lived in Antigua for five years.", q: '___ in Antigua for five years.', o: ["We've lived", 'We lived'], a: "We've lived", why: 'Se oye la /v/: presente perfecto.' },
      { id: 'b4u6-p2', k: 'mc', keepOrder: true, say: 'He met the manager before.', q: 'He ___ the manager before.', o: ["'s met", 'met'], a: 'met', why: 'No hay /z/: pasado.' },
      { id: 'b4u6-p3', k: 'mc', keepOrder: true, say: "They've finished the course.", q: '___ the course.', o: ["They've finished", 'They finished'], a: "They've finished", why: 'Se oye la /v/.' }
    ]}
  ]
});

/* ---------- 6B Trabajo y carreras (2) ---------- */
U.pages.push({
  id: 'b4u6-trabajo', lesson: '6B', skill: 'Vocabulario', title: 'El trabajo y las carreras (2)',
  html: `
<p class="lead">En 6B, Learning Curve habla de cómo nos sentimos en el trabajo (SB p.50). Las frases de buscar empleo son <b>repaso</b> (Libro 2, 8C). Vocabulary practice (SB p.100) agrega estas:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabras</th><th>Significado</th></tr></thead>
  <tbody>
    <tr><td><span class="en">job</span> · <span class="en">career</span></td><td>un empleo · la profesión de toda tu vida laboral</td></tr>
    <tr><td><span class="en">employer</span> · <span class="en">employee</span></td><td>quien da trabajo · quien trabaja para otro</td></tr>
    <tr><td><span class="en">manager</span></td><td>jefe, gerente</td></tr>
    <tr><td><span class="en">part-time</span> · <span class="en">full-time</span></td><td>medio tiempo · tiempo completo</td></tr>
    <tr><td><span class="en">temporary</span> · <span class="en">permanent</span></td><td>temporal · fijo</td></tr>
    <tr><td><span class="en">CV / résumé</span> · <span class="en">application form</span> · <span class="en">cover letter</span></td><td>hoja de vida · formulario de solicitud · carta de presentación</td></tr>
    <tr><td><span class="en">salary</span> · <span class="en">well-paid</span></td><td>sueldo · bien pagado</td></tr>
    <tr><td><span class="en">working conditions</span></td><td>las condiciones de trabajo (horario, lugar, trato)</td></tr>
    <tr><td><span class="en">rewarding</span> · <span class="en">varied</span> · <span class="en">stressful</span></td><td>gratificante · variado · estresante</td></tr>
    <tr><td><span class="en">unemployed</span> · <span class="en">be responsible for</span></td><td>desempleado · estar a cargo de</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">career no es "carrera universitaria"</div><p>Lo que estudias en la universidad es un <b>degree</b> o un <b>program</b>: <span class="en">I'm studying for a degree in law.</span> <b>career</b> es tu vida profesional: <span class="en">She has had a long career in banking.</span></p></div>`
});

/* ---------- 6B Información específica ---------- */
U.pages.push({
  id: 'b4u6-escucha', lesson: '6B', skill: 'Escucha', title: 'Entender información específica; el acento de la oración',
  html: `
<p class="lead">El cuadro Skill de SB p.50: a veces necesitas un dato exacto (un nombre, un número, una razón).</p>
<ul>
  <li>Lee bien la pregunta y piensa <b>qué tipo de dato</b> necesitas.</li>
  <li>Piensa en las <b>palabras</b> que podrías oír.</li>
  <li>Las palabras importantes llevan <b>acento</b> en la oración.</li>
  <li>No confundas palabras que suenan parecido: <span class="en">employed / unemployed</span> · <span class="en">fourteen / forty</span>.</li>
</ul>
<h3>Listening builder (SB p.51): el acento de la oración</h3>
<p>Se acentúan las palabras con <b>significado</b> (sustantivos, verbos, adjetivos). Las palabras <b>gramaticales</b> (auxiliares, preposiciones, pronombres) van débiles y rápidas; entre más hay entre dos acentos, más rápido se dicen.</p>
<ul class="ex-list stress">
  <li><span class="en">I've <b>always</b> <b>wanted</b> to be a <b>nurse</b>.</span></li>
  <li><span class="en">Is it <b>hard</b> to <b>find</b> a <b>job</b> in your <b>town</b>?</span></li>
</ul>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha y encuentra el dato', note: 'Primero lee la pregunta y piensa qué tipo de dato buscas.', items: [
      { id: 'b4u6-m1', k: 'mc', say: "Hi, I'm Daniela. I've been working at a call center in Zone 10 for two years. It's well-paid, but it's really stressful, so I'm looking for something more rewarding.", q: 'How long has Daniela worked at the call center?', o: ['two years', 'ten years', 'two months'], a: 'two years', why: '"for two years"; Zone 10 es otro número.' },
      { id: 'b4u6-m2', k: 'mc', say: "My brother Óscar got fired last month. He wasn't unemployed for long, though. He got a part-time job at a hotel last week.", q: 'What kind of job does Óscar have now?', o: ['part-time', 'full-time', 'temporary'], a: 'part-time', why: '"a part-time job".' },
      { id: 'b4u6-m3', k: 'mc', say: "Why did I resign? Well, the salary was OK, but the working conditions were terrible. We started at six in the morning and never finished before eight.", q: 'Why did she resign?', o: ['the working conditions', 'the salary', 'her manager'], a: 'the working conditions', why: 'El sueldo estaba bien; las condiciones, no.' },
      { id: 'b4u6-m4', k: 'mc', keepOrder: true, say: 'The new manager is forty.', q: 'How old is the new manager?', o: ['14', '40'], a: '40', why: 'forty: acento en FOR-ty. fourteen: four-TEEN.' }
    ]}
  ]
});

/* ---------- 6C La educación ---------- */
U.pages.push({
  id: 'b4u6-educacion', lesson: '6C', skill: 'Vocabulario', title: 'La educación',
  html: `
<p class="lead">En 6C, un programa de TV compara la escuela en China y en el Reino Unido (SB p.52). Vocabulary practice (SB p.101):</p>
<div class="vgrid">
  <div class="vcard"><span class="en">pass / fail an exam</span><span class="es">aprobar / reprobar un examen</span></div>
  <div class="vcard"><span class="en">get good grades</span><span class="es">sacar buenas notas</span></div>
  <div class="vcard"><span class="en">study for an exam</span><span class="es">estudiar para un examen</span></div>
  <div class="vcard"><span class="en">hand in</span><span class="es">entregar (una tarea)</span></div>
  <div class="vcard"><span class="en">take notes</span><span class="es">tomar apuntes</span></div>
  <div class="vcard"><span class="en">cheat</span><span class="es">hacer trampa</span></div>
  <div class="vcard"><span class="en">behave</span><span class="es">portarse bien</span></div>
  <div class="vcard"><span class="en">get into trouble</span><span class="es">meterse en problemas</span></div>
  <div class="vcard"><span class="en">strict</span><span class="es">estricto</span></div>
  <div class="vcard"><span class="en">principal</span><span class="es">director de una escuela</span></div>
  <div class="vcard"><span class="en">professor</span><span class="es">catedrático (universidad)</span></div>
  <div class="vcard"><span class="en">graduate</span><span class="es">graduado</span></div>
  <div class="vcard"><span class="en">term</span><span class="es">periodo del año escolar</span></div>
  <div class="vcard"><span class="en">schedule</span><span class="es">horario</span></div>
</div>
<h3>Tipos de escuela (SB p.101, ejercicio 3)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Escuela</th><th>Qué es</th></tr></thead>
  <tbody>
    <tr><td><span class="en">nursery school</span></td><td>para niños de 3 a 5 años</td></tr>
    <tr><td><span class="en">elementary school</span></td><td>de 6 a 11 años</td></tr>
    <tr><td><span class="en">middle school</span></td><td>de 11 a 15 años</td></tr>
    <tr><td><span class="en">high school</span></td><td>de 15 a 18 años</td></tr>
    <tr><td><span class="en">public school</span> · <span class="en">private school</span></td><td>no pagas · sí pagas</td></tr>
    <tr><td><span class="en">boarding school</span></td><td>internado: estudias, vives y duermes ahí</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">college no es "colegio"</div><p>En Estados Unidos <b>college</b> es la universidad. El colegio de Guatemala es una <b>school</b> (<i>private school, high school</i>).</p></div>`
});

/* ---------- 6C Presente perfecto continuo ---------- */
U.pages.push({
  id: 'b4u6-continuo', lesson: '6C', skill: 'Gramática', title: 'Presente perfecto continuo y presente perfecto',
  html: `
<p class="lead">Nuevo en este libro. El cuadro Grammar de SB p.53 y Grammar practice p.87. Forma: <b>have / has + been + verbo -ing</b>.</p>
<div class="formula"><span class="en">I've been studying English for two years.</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Uso</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>una acción larga o repetida que empezó antes y sigue hoy (con <b>How long, for, since, all day, this year</b>)</td><td><span class="en">I've been waiting for you since three o'clock!</span><br><span class="en">She's been coming to this class for a year.</span></td></tr>
    <tr><td>una acción reciente que deja un resultado ahora</td><td><span class="en">I'm tired because I've been studying all day.</span><br><span class="en">The street is wet. It's been raining.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Con verbos de estado, presente perfecto</div><p>Los verbos de estado (<b>repaso</b>, Libro 4, 1A) no van en forma continua: <i>know, have</i> (tener), <i>own, like, be</i>…</p>
  <div class="pair"><span class="wrong"><span>I've been knowing Lucía since elementary school.</span></span><span class="right">I've known Lucía since elementary school.</span></div>
</div>
<div class="note tip"><div class="nt">Look!: How long…?</div><p>Con <i>How long, for</i> y <i>since</i> se usa mucho el continuo: <span class="en">How long have you been working here?</span> — <span class="en">I've been working here since March.</span><br>Con <i>live</i> y <i>work</i> las dos formas significan lo mismo (GP p.87): <span class="en">I've lived here for ten years.</span> = <span class="en">I've been living here for ten years.</span></p></div>
<div class="note tip"><div class="nt">Una acción sola o terminada</div><p>Si es una acción sola, ya completa, usa el presente perfecto: <span class="en">I've passed my driving test!</span> Si es larga o repetida, el continuo: <span class="en">I've been taking driving lessons all year.</span></p></div>`
});

/* ---------- 6C La forma débil de been ---------- */
U.pages.push({
  id: 'b4u6-pron-been', lesson: '6C', skill: 'Pronunciación', title: 'La forma débil de <i>been</i>',
  html: `
<p class="lead">En SB p.53 (ejercicio 8): en el presente perfecto continuo, <b>been</b> no lleva acento y su vocal es corta: suena como "bin" /bɪn/. El acento va en el verbo principal.</p>
<ul class="ex-list stress">
  <li><span class="en">I've been <b>wait</b>ing for <b>hours</b>.</span></li>
  <li><span class="en">She's been <b>work</b>ing <b>late</b>.</span></li>
  <li><span class="en">How <b>long</b> have you been <b>study</b>ing?</span></li>
</ul>`
});

/* ---------- 6D La carta de presentación ---------- */
U.pages.push({
  id: 'b4u6-carta', lesson: '6D', skill: 'Escritura', title: 'Escribir una carta de presentación',
  html: `
<p class="lead">En 6D, Pablo solicita una pasantía con una carta de presentación (SB p.54). El lenguaje formal es <b>repaso</b> (Libro 3, 5D). El cuadro Skill de SB p.55:</p>
<ul>
  <li>Responde a lo que pide el anuncio: <b>habilidades, experiencia y estudios</b>.</li>
  <li>Organízala para que sea <b>breve</b> y fácil de leer.</li>
  <li>Usa <b>lenguaje formal</b>: <i>I have been</i> (no <i>I've been</i>), <i>I would like</i> (no <i>I want</i>), <i>a great deal of</i> (no <i>lots of</i>).</li>
  <li>Saludo y despedida formales: <i>Dear Sir/Madam: … Yours truly,</i> o <i>Dear Mr. Pérez: … Sincerely yours,</i></li>
</ul>
<div class="email">
  <div class="ehead"><b>To:</b> Mr. Ramírez<br><b>Subject:</b> Application – tourism internship</div>
  <div class="ebody"><p>Dear Mr. Ramírez:</p><p>I am writing to apply for the tourism internship at Volcano Travel, as advertised on your website. Please find attached my CV.</p><p>I have recently completed a degree in Tourism at a university in Guatemala City. I believe my skills and experience make me an ideal candidate for the position.</p><p>I am extremely interested in this internship because I am passionate about my country's history and culture. As part of my degree, I completed a three-month job placement at a hotel in Panajachel, where I helped guests plan their trips.</p><p>I am currently working as a part-time receptionist. I am responsible for answering e-mails in English and Spanish and organizing reservations. This job requires skills such as good organization and attention to detail.</p><p>I am a reliable, hardworking person who works well on a team. I would welcome the opportunity to work for Volcano Travel.</p><p>Thank you for considering my application. I look forward to hearing from you.</p><p>Sincerely yours,<br>Andrea Morales</p></div>
</div>
<h3>Cómo se organiza</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Párrafo</th><th>Qué dice</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>qué puesto solicitas y dónde lo viste</td></tr>
    <tr><td>2</td><td>tus estudios o títulos</td></tr>
    <tr><td>3–4</td><td>experiencia y habilidades, con ejemplos</td></tr>
    <tr><td>5</td><td>cualidades personales</td></tr>
    <tr><td>6</td><td>agradecer y pedir respuesta</td></tr>
  </tbody>
</table></div>
<h3>Informal → formal</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Informal</th><th>Formal</th></tr></thead>
  <tbody>
    <tr><td>I want the job.</td><td><span class="en">I am writing to apply for the position.</span></td></tr>
    <tr><td>I think I'm perfect for it.</td><td><span class="en">I believe I am an ideal candidate.</span></td></tr>
    <tr><td>Right now I work as…</td><td><span class="en">I am currently working as…</span></td></tr>
    <tr><td>Thanks! Talk soon.</td><td><span class="en">Thank you for considering my application. I look forward to hearing from you.</span></td></tr>
  </tbody>
</table></div>`
});

/* ---------- 6D Preposiciones ---------- */
U.pages.push({
  id: 'b4u6-preposiciones', lesson: '6D', skill: 'Escritura', title: 'Preposiciones después de verbos, sustantivos y adjetivos',
  html: `
<p class="lead">El Text builder de SB p.55: algunas palabras siempre van con la misma preposición. Apréndelas juntas.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tipo</th><th>Con preposición</th></tr></thead>
  <tbody>
    <tr><td><b>verbos</b></td><td>apply <b>for</b> · work <b>as</b> · look forward <b>to</b> · thank (you) <b>for</b></td></tr>
    <tr><td><b>sustantivos</b></td><td>a career <b>in</b> · a degree <b>in</b> · a certificate <b>in</b></td></tr>
    <tr><td><b>adjetivos</b></td><td>ideal <b>for</b> · interested <b>in</b> · passionate <b>about</b> · responsible <b>for</b></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Look!: después de la preposición, sustantivo o -ing</div>
  <ul class="ex-list">
    <li><span class="en">Thank you for your e-mail.</span></li>
    <li><span class="en">I look forward to hearing from you.</span></li>
    <li><span class="en">I'm interested in working with children.</span></li>
  </ul>
</div>
<div class="note err"><div class="nt">look forward to + -ing</div>
  <div class="pair"><span class="wrong"><span>I look forward to hear from you.</span></span><span class="right">I look forward to hearing from you.</span></div>
</div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u6-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">6A</span><span class="lt"><b>Tu vida</b><span>Escribe cuatro oraciones sobre tu vida con el presente perfecto y el pasado simple.</span></span><span class="lp">SB p.49</span></div>
  <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Un consejo</b><span>¿Qué le aconsejarías a alguien más joven que no sabe qué carrera quiere?</span></span><span class="lp">SB p.51</span></div>
  <div class="lesson"><span class="lc">6C</span><span class="lt"><b>Tu día</b><span>Escribe cinco oraciones sobre tu día de hoy con el presente perfecto o el presente perfecto continuo.</span></span><span class="lp">SB p.53</span></div>
  <div class="lesson"><span class="lc">6D</span><span class="lt"><b>En diez años</b><span>Imagina que tienes diez años más. Escribe dos párrafos sobre tus estudios, habilidades y experiencia.</span></span><span class="lp">SB p.55</span></div>
</div>
<h3>Verbos nuevos de la Unidad 6</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">apply (for)</span></td><td>applied</td><td>applied</td><td>solicitar</td></tr>
    <tr><td><span class="en">resign</span></td><td>resigned</td><td>resigned</td><td>renunciar</td></tr>
    <tr><td><span class="en">retire</span></td><td>retired</td><td>retired</td><td>jubilarse</td></tr>
    <tr><td><span class="en">lay off</span></td><td>laid off</td><td>laid off</td><td>despedir por recorte</td></tr>
    <tr><td><span class="en">behave</span></td><td>behaved</td><td>behaved</td><td>portarse bien</td></tr>
    <tr><td><span class="en">cheat</span></td><td>cheated</td><td>cheated</td><td>hacer trampa</td></tr>
    <tr><td><span class="en">fail</span></td><td>failed</td><td>failed</td><td>reprobar</td></tr>
    <tr><td><span class="en">hand in</span></td><td>handed in</td><td>handed in</td><td>entregar</td></tr>
    <tr><td><span class="en">graduate</span></td><td>graduated</td><td>graduated</td><td>graduarse</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u6-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: presente perfecto, continuo y preposiciones',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Presente perfecto o pasado simple', items: [
      { id: 'b4u6-g01', k: 'mc', q: 'I ___ my first job two years ago.', o: ['got', "'ve got", "'ve been getting"], a: 'got', why: 'Con "ago": pasado simple.' },
      { id: 'b4u6-g02', k: 'mc', q: '___ to Tikal?', o: ['Have you ever been', 'Did you ever go', 'Have you ever gone'], a: 'Have you ever been', why: 'Experiencia: have you ever been to.' },
      { id: 'b4u6-g03', k: 'mc', q: "I haven't finished my report ___.", o: ['yet', 'already', 'ago'], a: 'yet', why: 'yet al final, en negativo.' },
      { id: 'b4u6-g04', k: 'blank', q: "We've worked together ___ 2019.", a: ['since'], why: 'since + punto en el tiempo.' },
      { id: 'b4u6-g05', k: 'write', instr: 'Traduce al inglés:', q: 'Ya envié mi hoja de vida.', a: ["I've already sent my CV", 'I have already sent my CV', "I've already sent my résumé", 'I already sent my CV'], show: "I've already sent my CV.", why: 'already va entre have y el participio.' }
    ]},
    { title: 'B. Presente perfecto continuo', items: [
      { id: 'b4u6-g06', k: 'mc', q: "You look tired. What ___?", o: ['have you been doing', 'have you done', 'did you do'], a: 'have you been doing', why: 'Resultado ahora de una acción larga.' },
      { id: 'b4u6-g07', k: 'mc', q: 'How long ___ your boss?', o: ['have you known', 'have you been knowing', 'do you know'], a: 'have you known', why: 'know es de estado: no continuo.' },
      { id: 'b4u6-g08', k: 'blank', q: "It ___ been raining all morning.", a: ['has', "'s"], show: 'has', why: 'it has been raining.' },
      { id: 'b4u6-g09', k: 'mc', q: "I ___ for this exam for three weeks.", o: ["'ve been studying", "'m studying", 'studied'], a: "'ve been studying", why: 'Acción larga hasta hoy + for.' },
      { id: 'b4u6-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ['She has had her car since May.', 'She has been having her car since May.', 'She has her car since May.'], a: 'She has had her car since May.', why: 'have (tener) es de estado.' }
    ]},
    { title: 'C. Preposiciones', items: [
      { id: 'b4u6-g11', k: 'mc', q: "I'm very interested ___ the position.", o: ['in', 'on', 'for'], a: 'in', why: 'interested in.' },
      { id: 'b4u6-g12', k: 'mc', q: 'I look forward to ___ from you.', o: ['hearing', 'hear', 'heard'], a: 'hearing', why: 'to + -ing.' },
      { id: 'b4u6-g13', k: 'blank', q: "She's passionate ___ music.", a: ['about'], why: 'passionate about.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u6-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: trabajo, carreras y educación',
  html: `<p class="lead">Vocabulario y frases de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Trabajo y carreras (1)', items: [
      { id: 'b4u6-v01', k: 'mc', q: 'My grandfather stopped working at 65. He ___.', o: ['retired', 'resigned', 'was fired'], a: 'retired', why: 'retire = jubilarse.' },
      { id: 'b4u6-v02', k: 'mc', q: "She worked hard, and now she's the manager. She got a ___.", o: ['promotion', 'degree', 'placement'], a: 'promotion', why: 'promotion = ascenso.' },
      { id: 'b4u6-v03', k: 'mc', q: 'The factory closed, and 200 workers ___.', o: ['were laid off', 'got fired', 'retired'], a: 'were laid off', why: 'No hicieron nada malo: laid off.' },
      { id: 'b4u6-v04', k: 'mc', q: "He didn't like his boss, so he ___.", o: ['resigned', 'retired', 'got a promotion'], a: 'resigned', why: 'resign = renunciar.' },
      { id: 'b4u6-v05', k: 'blank', q: "I'm doing an ___ at a bank this summer. (pasantía)", a: ['internship'], why: 'internship = pasantía.' }
    ]},
    { title: 'B. Trabajo y carreras (2)', items: [
      { id: 'b4u6-v06', k: 'mc', q: 'A person who works for a company is an ___.', o: ['employee', 'employer', 'manager'], a: 'employee', why: 'employee = empleado.' },
      { id: 'b4u6-v07', k: 'mc', q: 'I only work in the mornings. It\'s a ___ job.', o: ['part-time', 'full-time', 'permanent'], a: 'part-time', why: 'part-time = medio tiempo.' },
      { id: 'b4u6-v08', k: 'mc', q: 'Helping sick people is very ___.', o: ['rewarding', 'unemployed', 'temporary'], a: 'rewarding', why: 'rewarding = gratificante.' },
      { id: 'b4u6-v09', k: 'mc', instr: '¿Cuál significa "carrera universitaria"?', o: ['a degree', 'a career', 'a race'], a: 'a degree', why: 'career = vida profesional.' }
    ]},
    { title: 'C. La educación', items: [
      { id: 'b4u6-v10', k: 'mc', q: "Don't ___ on the exam. Don't look at other people's answers!", o: ['cheat', 'behave', 'fail'], a: 'cheat', why: 'cheat = hacer trampa.' },
      { id: 'b4u6-v11', k: 'mc', q: 'Please ___ your homework on Friday.', o: ['hand in', 'take notes', 'get into'], a: 'hand in', why: 'hand in = entregar.' },
      { id: 'b4u6-v12', k: 'mc', q: 'A school where students live and sleep is a ___.', o: ['boarding school', 'nursery school', 'public school'], a: 'boarding school', why: 'boarding school = internado.' },
      { id: 'b4u6-v13', k: 'write', instr: 'Traduce al inglés:', q: 'Reprobé el examen de matemáticas.', a: ['I failed the math exam', 'I failed my math exam', 'I failed the math test', 'I failed my math test'], show: 'I failed the math exam.', why: 'fail = reprobar.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6A ---------- */
U.pages.push({
  id: 'b4u6-ewb-6a', lesson: 'eWorkbook', skill: '6A · Language', title: 'Como en tu eWorkbook: 6A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 6), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: completa con el cuadro', note: 'Como en la plataforma: completa con las formas del cuadro.', bank: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], items: [
      { id: 'b4u6-w001', k: 'drop', q: 'Rosa ___ to Cobán three times this year.', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: 'has been', why: 'Experiencia en un periodo que no termina (this year).' },
      { id: 'b4u6-w002', k: 'drop', q: '___ your report yet?', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: 'Have you finished', why: 'yet: presente perfecto.' },
      { id: 'b4u6-w003', k: 'drop', q: 'I wonder why Pedro ___ me lately.', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: "hasn't called", why: 'lately: presente perfecto.' },
      { id: 'b4u6-w004', k: 'drop', q: 'My parents ___ at the same bank for twenty years. They still love it.', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: 'have worked', why: 'Sigue hasta hoy: presente perfecto.' },
      { id: 'b4u6-w005', k: 'drop', q: 'Before she moved to the city, my aunt ___ on a farm.', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: 'worked', why: 'Ya terminó: pasado.' },
      { id: 'b4u6-w006', k: 'drop', q: 'We ___ to the beach last weekend.', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: 'went', why: 'last weekend: pasado.' },
      { id: 'b4u6-w007', k: 'drop', q: '___ any monkeys when you were in Petén?', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: 'Did you see', why: 'when you were…: pasado.' },
      { id: 'b4u6-w008', k: 'drop', q: 'I ___ to class yesterday because I was sick.', o: ["didn't go", 'Did you see', 'has been', "hasn't called", 'have worked', 'Have you finished', 'went', 'worked'], a: "didn't go", why: 'yesterday: pasado.' }
    ]},
    { title: '2 · Grammar: la carrera de Ana', note: 'Como en la plataforma: completa con el presente perfecto o el pasado simple. Las oraciones van en orden.', items: [
      { id: 'b4u6-w009', k: 'blank', q: 'I ___ (start) my job at the hotel four years ago.', a: ['started'], why: 'ago: pasado.' },
      { id: 'b4u6-w010', k: 'blank', q: 'Since then, I ___ (have) three different positions.', a: ["'ve had", 'have had'], show: "'ve had", why: 'Since then: presente perfecto.' },
      { id: 'b4u6-w011', k: 'blank', q: 'Last year, I ___ (get) a promotion.', a: ['got'], why: 'Last year: pasado.' },
      { id: 'b4u6-w012', k: 'blank', q: 'I ___ (already / learn) a lot about tourism.', a: ["'ve already learned", 'have already learned', "'ve already learnt", 'have already learnt'], show: "'ve already learned", why: 'already va entre have y el participio.' },
      { id: 'b4u6-w013', k: 'blank', q: "But I ___ (not take) a vacation since I started!", a: ["haven't taken", 'have not taken'], show: "haven't taken", why: 'since: presente perfecto.' },
      { id: 'b4u6-w014', k: 'blank', q: 'In 2023, I ___ (do) a training course in Antigua.', a: ['did'], why: 'In 2023: pasado.' },
      { id: 'b4u6-w015', k: 'blank', q: 'I ___ (never / work) so hard in my life!', a: ["'ve never worked", 'have never worked'], show: "'ve never worked", why: 'Experiencia de vida.' },
      { id: 'b4u6-w016', k: 'blank', q: 'And my manager ___ (just / tell) me some good news.', a: ['just told', "'s just told", 'has just told'], show: 'just told', why: 'En inglés americano, just va con pasado o con presente perfecto.' }
    ]},
    { title: '3 · Pronunciation: presente perfecto o pasado', note: 'Como en la plataforma: escucha y completa con el verbo que oyes. Después repite.', items: [
      { id: 'b4u6-w017', k: 'blank', say: "I've called the manager.", q: 'I ___ the manager.', a: ["'ve called", 'have called'], show: "'ve called", why: 'Se oye la /v/.' },
      { id: 'b4u6-w018', k: 'blank', say: 'Sara moved to Xela last year.', q: 'Sara ___ to Xela last year.', a: ['moved'], why: 'Pasado.' },
      { id: 'b4u6-w019', k: 'blank', say: "They've opened a new store.", q: 'They ___ a new store.', a: ["'ve opened", 'have opened'], show: "'ve opened", why: 'Se oye la /v/.' },
      { id: 'b4u6-w020', k: 'blank', say: 'I asked my teacher for help.', q: 'I ___ my teacher for help.', a: ['asked'], why: 'Pasado.' },
      { id: 'b4u6-w021', k: 'blank', say: 'Did you know that Luis has changed jobs?', q: 'Did you know that Luis ___ jobs?', a: ["'s changed", 'has changed'], show: 'has changed', why: 'Presente perfecto.' },
      { id: 'b4u6-w022', k: 'blank', say: 'We painted the house.', q: 'We ___ the house.', a: ['painted'], why: 'Pasado.' }
    ]},
    { title: '4 · Vocabulary: une las oraciones', note: 'Como en la plataforma: une cada situación con la frase que la resume.', items: [
      { id: 'b4u6-w023', k: 'match', pairs: [["Teresa's boss gave her a better job and more money.", 'She got a promotion.'], ['Mario spent three days learning to use new software.', 'He took a training course.'], ['At 62, Don Julio stopped working.', 'He retired.']], why: 'promotion, training course, retire.' },
      { id: 'b4u6-w024', k: 'match', pairs: [['Lucía worked at a hospital as part of her nursing degree.', 'She did a job placement.'], ['The company closed, and Pablo lost his job.', 'He was laid off.']], why: 'job placement; laid off.' },
      { id: 'b4u6-w025', k: 'match', pairs: [['Before applying to a big newspaper, Ana wrote for a small one.', 'She got experience first.'], ['Carlos told his boss he was leaving.', 'He resigned.']], why: 'get experience; resign.' }
    ]},
    { title: '5 · Vocabulary: completa las palabras', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b4u6-w026', k: 'blank', q: 'After two years as a waiter, Hugo got a p___ to manager.', a: ['romotion', 'promotion'], show: 'promotion', why: 'promotion = ascenso.' },
      { id: 'b4u6-w027', k: 'blank', q: 'Kevin got f___ for sleeping at work.', a: ['ired', 'fired'], show: 'fired', why: 'get fired = ser despedido.' },
      { id: 'b4u6-w028', k: 'blank', q: "I'm taking an online course to learn new s___.", a: ['kills', 'skills'], show: 'skills', why: 'skills = habilidades.' },
      { id: 'b4u6-w029', k: 'blank', q: "If you hate your job, why don't you r___?", a: ['esign', 'resign'], show: 'resign', why: 'resign = renunciar.' },
      { id: 'b4u6-w030', k: 'blank', q: 'Paula did an i___ at a radio station last summer.', a: ['nternship', 'internship'], show: 'internship', why: 'internship = pasantía.' },
      { id: 'b4u6-w031', k: 'blank', q: 'Is the internet a good place to l___ for a job?', a: ['ook', 'look'], show: 'look', why: 'look for a job.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6B ---------- */
U.pages.push({
  id: 'b4u6-ewb-6b', lesson: 'eWorkbook', skill: '6B · Skills', title: 'Como en tu eWorkbook: 6B',
  html: `<p class="lead">Carmen Ruiz, orientadora vocacional, habla con Tomás y con su mamá. Antes de escuchar, piensa qué tipo de dato pide cada pregunta.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿qué tipo de dato?', note: 'Como en la plataforma: antes de escuchar, une cada pregunta con el tipo de información que necesitas.', items: [
      { id: 'b4u6-w032', k: 'match', pairs: [["What is Carmen's job?", 'the name of a job'], ["What is Tomás's mom's name?", "a person's name"], ['How does Tomás feel about his classes?', 'a word that shows an emotion']], why: 'Lee la pregunta y piensa qué dato pide.' },
      { id: 'b4u6-w033', k: 'match', pairs: [['Why does his mom want him to finish school?', 'a reason for something'], ['How much does an intern earn?', 'an amount of money'], ['What does Tomás love doing?', 'an activity']], why: 'Why → razón; How much → dinero.' },
      { id: 'b4u6-w034', k: 'match', pairs: [['What does Carmen suggest?', 'a piece of advice'], ['What kind of business does she mention?', 'a type of company']], why: 'suggest → consejo.' },
      { id: 'b4u6-w035', k: 'match', pairs: [['Do interns earn more or less than other employees?', 'a comparison'], ['What does Tomás think of the idea?', 'an opinion']], why: 'more or less → comparación.' }
    ]},
    { title: '2 · Listening: escucha y contesta', note: 'Como en la plataforma: escucha y completa las respuestas.', audio: { label: 'Careers advice', say: ["Hello, I'm Carmen Ruiz, and I'm a careers adviser. Today I'm talking to Tomás and his mom, Elena.", "Tomás is sixteen, and he wants to leave school. He says he's bored in his classes.", "It's true. I'm really bored. I don't want to sit in a classroom all day.", 'I want him to finish high school so he can get a good job later.', 'Tomás, what do you love doing?', 'I love fixing motorcycles. I fix my uncle\'s motorcycle every weekend.', "Then why don't you do an internship? Some companies let young people work there while they finish school.", "For example, there's a motorcycle repair shop in Mixco that takes interns.", 'Do interns earn a good salary?', 'Not at first. They earn less than other employees, about Q2,000 a month. But they learn new skills and get experience.', "That sounds amazing! I'd love to do that."] }, items: [
      { id: 'b4u6-w036', k: 'blank', q: "What is Carmen's job? She's a careers ___.", a: ['adviser', 'advisor'], why: '"a careers adviser".' },
      { id: 'b4u6-w037', k: 'blank', q: "What is Tomás's mom's name? ___", a: ['Elena'], why: '"his mom, Elena".' },
      { id: 'b4u6-w038', k: 'blank', q: "How does Tomás feel about his classes? He's ___.", a: ['bored'], why: '"he\'s bored".' },
      { id: 'b4u6-w039', k: 'blank', q: 'Why does his mom want him to finish school? So he can get a good ___ later.', a: ['job'], why: '"a good job later".' },
      { id: 'b4u6-w040', k: 'blank', q: 'How much does an intern earn? About Q___ a month.', a: ['2,000', '2000', 'two thousand'], show: '2,000', why: '"about Q2,000 a month".' },
      { id: 'b4u6-w041', k: 'blank', q: 'What does Tomás love doing? Fixing ___.', a: ['motorcycles'], why: '"fixing motorcycles".' },
      { id: 'b4u6-w042', k: 'blank', q: 'What does Carmen suggest? Doing an ___.', a: ['internship'], why: '"do an internship".' },
      { id: 'b4u6-w043', k: 'blank', q: 'What kind of business does she mention? A motorcycle repair ___.', a: ['shop'], why: '"a motorcycle repair shop".' },
      { id: 'b4u6-w044', k: 'blank', q: 'Do interns earn more or less than other employees? ___', a: ['less', 'less than other employees'], show: 'less', why: '"They earn less".' },
      { id: 'b4u6-w045', k: 'blank', q: 'What does Tomás think of the idea? It sounds ___.', a: ['amazing'], why: '"That sounds amazing!"' }
    ]},
    { title: '3 · Listening: las palabras acentuadas', note: 'En la plataforma subrayas las palabras acentuadas. Aquí escucha y elige el grupo de palabras con acento. Después repite.', items: [
      { id: 'b4u6-w046', k: 'mc', say: 'Getting a degree will help you find a good job.', q: 'Getting a degree will help you find a good job.', o: ['degree · help · find · good · job', 'a · will · you · a', 'will · you · good'], a: 'degree · help · find · good · job', why: 'DEgree, HELP, FIND, GOOD, JOB: sustantivos, verbos y adjetivos.' },
      { id: 'b4u6-w047', k: 'mc', say: "College isn't the only option for everyone.", q: "College isn't the only option for everyone.", o: ['college · only · option · everyone', "isn't · the · for", 'the · for · everyone'], a: 'college · only · option · everyone', why: 'COLlege, ONly, OPtion, EVeryone; the y for van débiles.' },
      { id: 'b4u6-w048', k: 'mc', say: "It's a good idea to get some experience first.", q: "It's a good idea to get some experience first.", o: ['good · idea · get · experience · first', "it's · a · to · some", 'a · to · first'], a: 'good · idea · get · experience · first', why: 'GOOD, iDEa, GET, exPERience, FIRST.' },
      { id: 'b4u6-w049', k: 'mc', say: 'My sister wants to work as a nurse.', q: 'My sister wants to work as a nurse.', o: ['sister · wants · work · nurse', 'my · to · as · a', 'wants · as · a'], a: 'sister · wants · work · nurse', why: 'SISter, WANTS, WORK, NURSE; as y a van débiles.' },
      { id: 'b4u6-w050', k: 'mc', say: "You'll need to learn some new skills.", q: "You'll need to learn some new skills.", o: ['need · learn · new · skills', "you'll · to · some", "you'll · some · skills"], a: 'need · learn · new · skills', why: 'NEED, LEARN, NEW, SKILLS.' }
    ]},
    { title: '4 · Listening: completa las oraciones', note: 'Como en la plataforma: escribe la palabra del trabajo que falta.', items: [
      { id: 'b4u6-w051', k: 'blank', q: 'An ___ is a person or company that pays people to work for them.', a: ['employer'], why: 'employer = empleador.' },
      { id: 'b4u6-w052', k: 'blank', q: 'In a ___ letter, you explain why you want the job.', a: ['cover'], why: 'cover letter.' },
      { id: 'b4u6-w053', k: 'blank', q: "Juan lost his job in May, and he's been ___ since then.", a: ['unemployed'], why: 'unemployed = desempleado.' },
      { id: 'b4u6-w054', k: 'blank', q: 'Your ___ is the money you get every month for your work.', a: ['salary'], why: 'salary = sueldo.' },
      { id: 'b4u6-w055', k: 'blank', q: 'A ___ job lasts only a few weeks or months.', a: ['temporary'], why: 'temporary = temporal.' },
      { id: 'b4u6-w056', k: 'blank', q: "Marta is ___ for the store's social media. It's her job.", a: ['responsible'], why: 'be responsible for.' },
      { id: 'b4u6-w057', k: 'blank', q: "Every day is different in my job. It's very ___.", a: ['varied'], why: 'varied = variado.' },
      { id: 'b4u6-w058', k: 'blank', q: 'Long hours and a noisy office are bad working ___.', a: ['conditions'], why: 'working conditions.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6C ---------- */
U.pages.push({
  id: 'b4u6-ewb-6c', lesson: 'eWorkbook', skill: '6C · Language', title: 'Como en tu eWorkbook: 6C',
  html: `<p class="lead">El presente perfecto continuo, la forma débil de <i>been</i> y el vocabulario de la educación, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: elige la opción correcta', note: 'Como en la plataforma: elige la forma correcta.', items: [
      { id: 'b4u6-w059', k: 'mc', keepOrder: true, q: 'I ___ Pedro since we were kids.', o: ['have known', 'have been knowing'], a: 'have known', why: 'know es de estado.' },
      { id: 'b4u6-w060', k: 'mc', keepOrder: true, q: "Have you ___ running? You're all red!", o: ['being', 'been'], a: 'been', why: 'have been + -ing.' },
      { id: 'b4u6-w061', k: 'mc', keepOrder: true, q: 'Mom has ___ dinner all afternoon. It smells great!', o: ['been cooking', 'cooked'], a: 'been cooking', why: 'Acción larga: all afternoon.' },
      { id: 'b4u6-w062', k: 'mc', keepOrder: true, q: "Sorry I'm late! How long have you ___?", o: ['waiting', 'been waiting'], a: 'been waiting', why: 'have been waiting.' },
      { id: 'b4u6-w063', k: 'mc', keepOrder: true, q: 'Our dog has ___ with us for eight years.', o: ['been', 'been being'], a: 'been', why: 'be es de estado.' },
      { id: 'b4u6-w064', k: 'mc', keepOrder: true, q: 'My uncle has ___ that truck since 2010.', o: ['been having', 'had'], a: 'had', why: 'have (tener) es de estado.' },
      { id: 'b4u6-w065', k: 'mc', keepOrder: true, q: "I'm exhausted. I've ___ boxes all day.", o: ['been carrying', 'carried'], a: 'been carrying', why: 'Acción larga con resultado: estoy cansado.' },
      { id: 'b4u6-w066', k: 'mc', keepOrder: true, q: 'What have you ___? Your hands are blue!', o: ['painted', 'been painting'], a: 'been painting', why: 'Acción reciente con resultado.' }
    ]},
    { title: '2 · Grammar: la clase de salsa', note: 'Como en la plataforma: completa con el presente perfecto continuo o el presente perfecto de los verbos del cuadro.', bank: ['dance', 'have', 'know', 'not practice', 'take', 'teach', 'want'], items: [
      { id: 'b4u6-w067', k: 'blank', q: "Mateo: I ___ (not practice) much, so I'm not very good yet.", a: ["haven't been practicing", 'have not been practicing', "haven't practiced", 'have not practiced'], show: "haven't been practicing", why: 'Acción repetida hasta hoy.' },
      { id: 'b4u6-w068', k: 'blank', q: 'Sofía: I ___ (dance) since I was six.', a: ["'ve been dancing", 'have been dancing'], show: "'ve been dancing", why: 'since + acción larga.' },
      { id: 'b4u6-w069', k: 'blank', q: 'Sofía: And I ___ (have) these shoes for ten years!', a: ["'ve had", 'have had'], show: "'ve had", why: 'have (tener): estado.' },
      { id: 'b4u6-w070', k: 'blank', q: 'Mateo: I ___ (take) classes with a teacher in Zone 1 for a month.', a: ["'ve been taking", 'have been taking'], show: "'ve been taking", why: 'Acción repetida + for.' },
      { id: 'b4u6-w071', k: 'blank', q: "Sofía: Ms. Paz? I ___ (know) her for years. She's great.", a: ["'ve known", 'have known'], show: "'ve known", why: 'know: estado.' },
      { id: 'b4u6-w072', k: 'blank', q: 'Sofía: I ___ (want) to visit her studio for ages.', a: ["'ve wanted", 'have wanted'], show: "'ve wanted", why: 'want: estado.' },
      { id: 'b4u6-w073', k: 'blank', q: 'Mateo: She ___ (teach) salsa for twenty years.', a: ["'s been teaching", 'has been teaching'], show: "'s been teaching", why: 'Acción larga hasta hoy.' }
    ]},
    { title: '3 · Pronunciation: been débil', note: 'En la plataforma grabas tu voz. Aquí escucha: ¿qué palabra lleva el acento? been siempre va débil ("bin"). Después repite.', items: [
      { id: 'b4u6-w074', k: 'mc', keepOrder: true, say: "She's been working all day.", q: "She's been working all day.", o: ['working', 'been'], a: 'working', why: 'El acento va en el verbo principal.' },
      { id: 'b4u6-w075', k: 'mc', keepOrder: true, say: "I've been hoping to see you.", q: "I've been hoping to see you.", o: ['been', 'hoping'], a: 'hoping', why: 'been va débil.' },
      { id: 'b4u6-w076', k: 'mc', keepOrder: true, say: 'The kids have been playing outside.', q: 'The kids have been playing outside.', o: ['playing', 'been'], a: 'playing', why: 'been va débil.' },
      { id: 'b4u6-w077', k: 'mc', keepOrder: true, say: 'Have you been talking to Marta?', q: 'Have you been talking to Marta?', o: ['been', 'talking'], a: 'talking', why: 'been va débil.' },
      { id: 'b4u6-w078', k: 'mc', keepOrder: true, say: "Dad's been cooking again.", q: "Dad's been cooking again.", o: ['cooking', 'been'], a: 'cooking', why: 'been va débil.' },
      { id: 'b4u6-w079', k: 'mc', keepOrder: true, say: "They've been having problems with the car.", q: "They've been having problems with the car.", o: ['been', 'having'], a: 'having', why: 'been va débil.' }
    ]},
    { title: '4 · Vocabulary: ¿verdadero o falso?', note: 'Como en la plataforma: lee y elige True o False.', items: [
      { id: 'b4u6-w080', k: 'mc', keepOrder: true, q: "You don't pay to go to a private school.", o: ['True', 'False'], a: 'False', why: 'En una private school sí pagas.' },
      { id: 'b4u6-w081', k: 'mc', keepOrder: true, q: 'A professor teaches at a college.', o: ['True', 'False'], a: 'True', why: 'professor = catedrático.' },
      { id: 'b4u6-w082', k: 'mc', keepOrder: true, q: 'A principal is the manager of a school.', o: ['True', 'False'], a: 'True', why: 'principal = director.' },
      { id: 'b4u6-w083', k: 'mc', keepOrder: true, q: 'Nursery school is for teenagers.', o: ['True', 'False'], a: 'False', why: 'Es para niños de 3 a 5 años.' },
      { id: 'b4u6-w084', k: 'mc', keepOrder: true, q: 'If you fail an exam, you get a good grade.', o: ['True', 'False'], a: 'False', why: 'fail = reprobar.' },
      { id: 'b4u6-w085', k: 'mc', keepOrder: true, q: 'When you hand in an essay, the teacher receives it.', o: ['True', 'False'], a: 'True', why: 'hand in = entregar.' },
      { id: 'b4u6-w086', k: 'mc', keepOrder: true, q: 'Students who behave well usually get into trouble.', o: ['True', 'False'], a: 'False', why: 'Si te portas bien, no te metes en problemas.' },
      { id: 'b4u6-w087', k: 'mc', keepOrder: true, q: 'A schedule tells you when your classes are.', o: ['True', 'False'], a: 'True', why: 'schedule = horario.' },
      { id: 'b4u6-w088', k: 'mc', keepOrder: true, q: 'A graduate is a person who has finished college.', o: ['True', 'False'], a: 'True', why: 'graduate = graduado.' },
      { id: 'b4u6-w089', k: 'mc', keepOrder: true, q: 'Cheating on an exam is allowed.', o: ['True', 'False'], a: 'False', why: 'cheat = hacer trampa.' }
    ]},
    { title: '5 · Vocabulary: completa las palabras', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b4u6-w090', k: 'blank', q: "Mrs. Paz never lets us talk in class. She's very s___.", a: ['trict', 'strict'], show: 'strict', why: 'strict = estricto.' },
      { id: 'b4u6-w091', k: 'blank', q: "Diego teaches at the university. He's a p___.", a: ['rofessor', 'professor'], show: 'professor', why: 'professor.' },
      { id: 'b4u6-w092', k: 'blank', q: 'My cousins live at their school. They go to a b___ school.', a: ['oarding', 'boarding'], show: 'boarding', why: 'boarding school = internado.' },
      { id: 'b4u6-w093', k: 'blank', q: 'Ana is doing a d___ in medicine.', a: ['egree', 'degree'], show: 'degree', why: 'degree = título, carrera.' },
      { id: 'b4u6-w094', k: 'blank', q: "I can't go out. I have to s___ for my history exam.", a: ['tudy', 'study'], show: 'study', why: 'study for an exam.' },
      { id: 'b4u6-w095', k: 'blank', q: 'My son is four, so he goes to n___ school.', a: ['ursery', 'nursery'], show: 'nursery', why: 'nursery school: 3 a 5 años.' },
      { id: 'b4u6-w096', k: 'blank', q: 'Public schools are free, but p___ schools are expensive.', a: ['rivate', 'private'], show: 'private', why: 'private school.' },
      { id: 'b4u6-w097', k: 'blank', q: 'Great job! You got a good g___ on your test.', a: ['rade', 'grade'], show: 'grade', why: 'grade = nota.' },
      { id: 'b4u6-w098', k: 'blank', q: 'Luis f___ his driving test, so he has to take it again.', a: ['ailed', 'failed'], show: 'failed', why: 'fail = reprobar.' },
      { id: 'b4u6-w099', k: 'blank', q: 'Always t___ notes in class. It helps you remember.', a: ['ake', 'take'], show: 'take', why: 'take notes.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6D ---------- */
U.pages.push({
  id: 'b4u6-ewb-6d', lesson: 'eWorkbook', skill: '6D · Skills', title: 'Como en tu eWorkbook: 6D',
  html: `<p class="lead">Kevin responde a un anuncio de trabajo. Lee el anuncio y su carta.</p>
<div class="note tip"><div class="nt">WEEKEND TOUR ASSISTANTS – Lake Atitlán Adventures</div>
  <p>Duties: helping guides on boat trips · taking photos of the groups · answering tourists' questions.<br>Candidates should: be friendly and patient · be physically fit · speak good English · work well on a team.<br>Knowing a Mayan language or first aid would be an advantage.</p>
</div>
<div class="email">
  <div class="ehead"><b>To:</b> Ms. Batz<br><b>Subject:</b> Application – weekend tour assistant</div>
  <div class="ebody"><p>Dear Ms. Batz:</p><p>I am writing to apply (1) ___ the position of weekend tour assistant. <u>My CV's attached to this e-mail.</u></p><p>I am currently doing a degree (2) ___ biology at a university in Quetzaltenango. I am very interested (3) ___ nature and the environment, so I believe that working (4) ___ a tour assistant would be perfect for me. <u>I want to work with tourists.</u></p><p>I am passionate (5) ___ hiking and photography. I go hiking every weekend, so I am very fit, and I take photos everywhere I go. I am fluent (6) ___ Spanish and Kaqchikel, and my English is very good.</p><p>Last summer, I was responsible (7) ___ a group of ten children at a summer camp. <u>It was awesome!</u> <u>I've got lots of experience with children.</u> I am a friendly person, and I work well as part of a team. I believe this makes me ideal (8) ___ the role, and I would welcome the opportunity to work (9) ___ your company.</p><p>Thank you (10) ___ considering my application. I look forward (11) ___ hearing from you.</p><p><u>All the best,</u><br>Kevin Sicán</p></div>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: las preposiciones', note: 'Como en la plataforma: completa la carta de Kevin con la preposición correcta.', items: [
      { id: 'b4u6-w100', k: 'blank', q: '(1) I am writing to apply ___ the position.', a: ['for'], why: 'apply for.' },
      { id: 'b4u6-w101', k: 'blank', q: '(2) I am currently doing a degree ___ biology.', a: ['in'], why: 'a degree in.' },
      { id: 'b4u6-w102', k: 'blank', q: '(3) I am very interested ___ nature.', a: ['in'], why: 'interested in.' },
      { id: 'b4u6-w103', k: 'blank', q: '(4) Working ___ a tour assistant would be perfect for me.', a: ['as'], why: 'work as.' },
      { id: 'b4u6-w104', k: 'blank', q: '(5) I am passionate ___ hiking and photography.', a: ['about'], why: 'passionate about.' },
      { id: 'b4u6-w105', k: 'blank', q: '(6) I am fluent ___ Spanish and Kaqchikel.', a: ['in'], why: 'fluent in.' },
      { id: 'b4u6-w106', k: 'blank', q: '(7) I was responsible ___ a group of ten children.', a: ['for'], why: 'responsible for.' },
      { id: 'b4u6-w107', k: 'blank', q: '(8) This makes me ideal ___ the role.', a: ['for'], why: 'ideal for.' },
      { id: 'b4u6-w108', k: 'blank', q: '(9) I would welcome the opportunity to work ___ your company.', a: ['for'], why: 'work for a company.' },
      { id: 'b4u6-w109', k: 'blank', q: '(10) Thank you ___ considering my application.', a: ['for'], why: 'thank you for.' },
      { id: 'b4u6-w110', k: 'blank', q: '(11) I look forward ___ hearing from you.', a: ['to'], why: 'look forward to + -ing.' }
    ]},
    { title: '2 · Writing: ¿qué puntos del anuncio menciona?', note: 'Como en la plataforma: marca los puntos del anuncio que Kevin incluye en su carta.', items: [
      { id: 'b4u6-w111', k: 'check', q: 'Which points does Kevin include? (1)', o: ['helping guides on boat trips', 'taking photos of the groups', "answering tourists' questions"], a: ['taking photos of the groups'], why: '"I take photos everywhere I go".' },
      { id: 'b4u6-w112', k: 'check', q: 'Which points does Kevin include? (2)', o: ['being friendly', 'being patient', 'being physically fit'], a: ['being friendly', 'being physically fit'], why: '"a friendly person"; "I am very fit".' },
      { id: 'b4u6-w113', k: 'check', q: 'Which points does Kevin include? (3)', o: ['speaking good English', 'working well on a team', 'knowing a Mayan language', 'knowing first aid'], a: ['speaking good English', 'working well on a team', 'knowing a Mayan language'], why: 'Habla de su inglés, del trabajo en equipo y del kaqchikel; no de primeros auxilios.' }
    ]},
    { title: '3 · Writing: más formal', note: 'Como en la plataforma: cambia las oraciones subrayadas de la carta por otras más formales.', items: [
      { id: 'b4u6-w114', k: 'write', instr: 'Escríbela formal, sin contracción:', q: "My CV's attached to this e-mail.", a: ['My CV is attached to this e-mail', 'My CV is attached to this email', 'Please find attached my CV', 'Please find my CV attached'], show: 'My CV is attached to this e-mail.', why: 'Sin contracciones.' },
      { id: 'b4u6-w115', k: 'write', instr: 'Escríbela formal con I would like:', q: 'I want to work with tourists.', a: ['I would like to work with tourists'], show: 'I would like to work with tourists.', why: 'I would like, no I want.' },
      { id: 'b4u6-w116', k: 'write', instr: 'Escríbela formal, sin contracción y con a great deal of:', q: "I've got lots of experience with children.", a: ['I have a great deal of experience with children', 'I have a great deal of experience working with children'], show: 'I have a great deal of experience with children.', why: 'I have + a great deal of.' },
      { id: 'b4u6-w117', k: 'mc', instr: 'Elige la versión formal de "It was awesome!":', o: ['It was a wonderful experience.', 'It was super cool!', 'Awesome!!!'], a: 'It was a wonderful experience.', why: 'Sin exclamaciones ni palabras informales.' },
      { id: 'b4u6-w118', k: 'mc', instr: 'Elige la despedida formal en lugar de "All the best,":', o: ['Sincerely yours,', 'Lots of love,', 'See you!'], a: 'Sincerely yours,', why: 'Dear Ms. Batz: … Sincerely yours,' }
    ]},
    { title: '4 · Writing: tu carta', note: 'En la plataforma escribes tu propia carta. Aquí elige la mejor frase para este anuncio; después escribe la carta completa en tu cuaderno.', items: [
      { id: 'b4u6-w119', k: 'mc', instr: 'Anuncio: Office assistant at a language school in Xela. Tu primera oración:', o: ['I am writing to apply for the position of office assistant.', 'Hi! I want the job.', 'I saw your ad, so here I am.'], a: 'I am writing to apply for the position of office assistant.', why: 'Di qué puesto solicitas.' },
      { id: 'b4u6-w120', k: 'mc', instr: 'El anuncio pide experiencia con llamadas. Escribes:', o: ['I am currently working as a receptionist, so I answer phone calls every day.', "I've done tons of stuff in offices.", "I answer phones. It's easy."], a: 'I am currently working as a receptionist, so I answer phone calls every day.', why: 'Experiencia con un ejemplo concreto.' },
      { id: 'b4u6-w121', k: 'mc', instr: 'El anuncio pide trabajar los sábados. Escribes:', o: ['I would be happy to work on Saturdays.', 'Saturdays? No problem, I guess.', 'I want Saturdays off.'], a: 'I would be happy to work on Saturdays.', why: 'Formal: I would.' },
      { id: 'b4u6-w122', k: 'mc', instr: 'Para terminar la carta:', o: ['I look forward to hearing from you. Sincerely yours,', 'Write back soon! Love,', 'Bye!'], a: 'I look forward to hearing from you. Sincerely yours,', why: 'Cierre formal.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 6 ---------- */
U.pages.push({
  id: 'b4u6-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 6', title: 'Como en tu eWorkbook: Review 6',
  html: `<p class="lead">Luis y Dani hablan de una entrevista de trabajo. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: las palabras que oyes', note: 'Como en la plataforma: escucha y marca las palabras que oyes.', audio: { label: 'Podcast: The interview', say: ['Welcome back. Today Luis and Dani are talking about job interviews. Dani, you had an interview yesterday, right?', "Yes! It was for a job at a travel agency. I've been looking for a new job for eight months.", 'Eight months! Why do you want to leave your job at the bank?', "The salary is good, but it's really stressful. I want something more rewarding.", 'How long have you worked at the bank?', 'About two and a half years. My cousin works at the travel agency. She started there three years ago, and she told me about the job.', 'So, how did the interview go?', 'Well, there were two people. The man asked all the questions, and the woman was reading my cover letter the whole time! I was so nervous that I knocked over a glass of water.', 'Oh no! Did they say anything?', 'They laughed. Then I explained that I want a full-time job, not a temporary one, and that I have good computer skills.'] }, items: [
      { id: 'b4u6-w123', k: 'check', q: 'Which words do you hear? (1)', o: ['varied', 'stressful', 'skills', 'salary', 'rewarding'], a: ['stressful', 'skills', 'salary', 'rewarding'], why: 'varied no se dice.' },
      { id: 'b4u6-w124', k: 'check', q: 'Which words do you hear? (2)', o: ['career', 'cover letter', 'part-time', 'full-time', 'temporary'], a: ['cover letter', 'full-time', 'temporary'], why: 'career y part-time no se dicen.' }
    ]},
    { title: '2 · Listening: elige la opción correcta', note: 'Como en la plataforma: escucha otra vez y completa.', items: [
      { id: 'b4u6-w125', k: 'mc', q: 'Dani has been looking for a new job for ___', o: ['eight months.', 'eight years.', 'two months.'], a: 'eight months.', why: '"for eight months".' },
      { id: 'b4u6-w126', k: 'mc', q: 'Dani has worked at the bank for about ___', o: ['two and a half years.', 'three years.', 'eight months.'], a: 'two and a half years.', why: '"About two and a half years."' },
      { id: 'b4u6-w127', k: 'mc', q: "Dani's cousin ___", o: ['works at the travel agency.', 'works at the bank.', 'had an interview, too.'], a: 'works at the travel agency.', why: '"My cousin works at the travel agency."' },
      { id: 'b4u6-w128', k: 'mc', q: "During the interview, ___ was reading Dani's cover letter.", o: ['the woman', 'the man', 'nobody'], a: 'the woman', why: 'El hombre hacía las preguntas.' },
      { id: 'b4u6-w129', k: 'mc', q: 'Dani accidentally ___', o: ['knocked over a glass of water.', 'broke a window.', 'forgot the cover letter.'], a: 'knocked over a glass of water.', why: '"I knocked over a glass of water."' },
      { id: 'b4u6-w130', k: 'mc', q: 'Dani wants a ___ job.', o: ['full-time', 'temporary', 'part-time'], a: 'full-time', why: '"a full-time job, not a temporary one".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 6 (lectura) ---------- */
U.pages.push({
  id: 'b4u6-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 6', title: 'Como en tu eWorkbook: Review 6 (lectura)',
  html: `<p class="lead">Silvia escribe en un blog sobre su hermano Rafa.</p>
<div class="reading paras">
  <div class="rtitle">Not the only road</div>
  <p><span class="en" data-n="1">This month, thousands of students in Guatemala will finish high school. Many will go to college, and I wish them all the best. But today I want to remind young readers that a degree isn't the only road to a good career.</span><span class="en" data-n="2">Take my brother, Rafa. At school, he got terrible grades. He wasn't a bad student – he never got into trouble – but he couldn't concentrate in class. What he loved was computers. At night, he taught himself to build websites.</span><span class="en" data-n="3">When he was eighteen, he got a part-time job at an internet café. Later, he worked for a small company, but after a year he was laid off because the company had problems. He didn't give up. He took an online training course and did lots of small jobs for local businesses to get experience.</span><span class="en" data-n="4">Two years ago, a big company in Guatemala City offered him a job. Last month, he got a promotion, and now he's responsible for a team of six designers. He still doesn't have a degree, but he's never stopped learning. I'm so proud of him!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen.', items: [
      { id: 'b4u6-w131', k: 'mc', q: 'Which is the best summary?', o: ['A degree is not the only way to have a good career.', 'You need a degree to work with computers.', 'Rafa is sorry that he never went to college.'], a: 'A degree is not the only way to have a good career.', why: 'Párrafo 1 y el ejemplo de Rafa.' }
    ]},
    { title: '2 · Reading: las oraciones correctas', note: 'Como en la plataforma: marca las oraciones correctas.', items: [
      { id: 'b4u6-w132', k: 'check', q: 'Which sentences are correct? (1)', o: ['Silvia hopes the new college students do well.', 'Silvia thinks everyone should go to college.', 'Rafa often got into trouble at school.'], a: ['Silvia hopes the new college students do well.'], why: '"I wish them all the best"; nunca se metió en problemas.' },
      { id: 'b4u6-w133', k: 'check', q: 'Which sentences are correct? (2)', o: ['Rafa learned to build websites by himself.', "Rafa lost a job because of the company's problems.", 'Rafa has a degree in computer science.'], a: ['Rafa learned to build websites by himself.', "Rafa lost a job because of the company's problems."], why: '"taught himself"; "laid off because the company had problems".' },
      { id: 'b4u6-w134', k: 'check', q: 'Which sentences are correct? (3)', o: ['Rafa took a training course online.', 'Rafa is now in charge of other designers.'], a: ['Rafa took a training course online.', 'Rafa is now in charge of other designers.'], why: 'Párrafos 3 y 4.' }
    ]},
    { title: '3 · Reading: palabras del blog', note: 'Como en la plataforma: completa con una palabra del blog.', items: [
      { id: 'b4u6-w135', k: 'blank', q: 'When a company has no money, some workers are ___ off.', a: ['laid'], why: 'be laid off.' },
      { id: 'b4u6-w136', k: 'blank', q: 'If you study hard, you will get good ___.', a: ['grades'], why: 'grades = notas.' },
      { id: 'b4u6-w137', k: 'blank', q: 'My company sent me on a ___ course to learn the new software.', a: ['training'], why: 'training course.' },
      { id: 'b4u6-w138', k: 'blank', q: 'I worked at a café during vacations to get some ___.', a: ['experience'], why: 'get experience.' },
      { id: 'b4u6-w139', k: 'blank', q: "She's the new manager. She got a ___ last week.", a: ['promotion'], why: 'promotion = ascenso.' },
      { id: 'b4u6-w140', k: 'blank', q: 'Who is ___ for the music at the party?', a: ['responsible'], why: 'be responsible for.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u6-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.48 · 6A</td><td>1, 3, 4A, 4B</td><td>carreras; lectura</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.100 · Vocabulary practice 6A</td><td>1, 2</td><td>trabajo y carreras (1)</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.49 · 6A</td><td>5, 7A, 8</td><td>presente perfecto y pasado</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.86 · Grammar practice 6A</td><td>1, 2, 3</td><td>presente perfecto y pasado</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.50 · 6B</td><td>2, 3</td><td>trabajo y carreras (2)</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.100 · Vocabulary practice 6B</td><td>1, 2</td><td>trabajo y carreras (2)</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.51 · 6B</td><td>9A, 10</td><td>el acento de la oración</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.52 · 6C</td><td>1, 2, 3, 5B</td><td>educación; el continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.101 · Vocabulary practice 6C</td><td>1A, 2, 3, 4</td><td>educación</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.53 · 6C</td><td>6, 7, 9A, 9B</td><td>presente perfecto continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.87 · Grammar practice 6C</td><td>1, 2</td><td>presente perfecto continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.54–55 · 6D</td><td>1, 2, 3, 4, 5, 6A</td><td>carta de presentación; preposiciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.55 · 6D</td><td>7A, 7B</td><td>escribir tu carta</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.152 · 6A</td><td>1, 2, 3, 4</td><td>presente perfecto; carreras</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.153 · 6B</td><td>1, 4</td><td>información específica; trabajo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.154 · 6C</td><td>1, 2, 3, 4</td><td>el continuo; educación</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.155 · 6D</td><td>1, 2, 3, 4</td><td>carta de presentación</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.172 · Writing practice</td><td>todos</td><td>escribir una carta de presentación</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.56–57</td><td>Review and Practice 5 y 6</td><td>repaso de las dos unidades</td><td><span class="prio p2">Al final</span></td></tr>
    <tr><td><b>WB</b> p.156–157</td><td>Review and Practice 6</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.49, ejercicio 6 (6.3–6.4); SB p.50–51, ejercicios 4, 5, 7, 8 y 9B (Learning Curve, 6.7–6.9); SB p.52, ejercicio 4 (6.13); SB p.53, ejercicio 8 (6.16); WB p.152 ej. 5, p.153 ej. 2–3 y p.154 ej. 5.</li>
  <li><b>Communication practice</b> (SB p.110, p.116 y p.117) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso de las unidades 5 y 6 ---------- */
U.pages.push({
  id: 'b4u6-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 5 y 6',
  html: `
<p class="lead">El repaso del libro está en SB p.56–57. Aquí tienes ejercicios propios que mezclan las unidades 5 y 6, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.57)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Elige la opción correcta', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b4u6-rp01', k: 'mc', q: 'If you mix red and white, you ___ pink.', o: ['get', "'ll get", 'got'], a: 'get', why: 'Siempre pasa: condicional cero.' },
      { id: 'b4u6-rp02', k: 'mc', q: "I'll text you as soon as the bus ___.", o: ['leaves', 'will leave', 'left'], a: 'leaves', why: 'as soon as + presente.' },
      { id: 'b4u6-rp03', k: 'mc', q: "Careful! You ___ drop those glasses!", o: ["'re going to", 'might', "won't"], a: "'re going to", why: 'Lo ves ahora: going to.' },
      { id: 'b4u6-rp04', k: 'mc', q: 'My aunt ___ as a nurse for 30 years. She retired in 2020.', o: ['worked', 'has worked', 'has been working'], a: 'worked', why: 'Ya terminó: pasado simple.' },
      { id: 'b4u6-rp05', k: 'mc', q: 'How long ___ your best friend?', o: ['have you known', 'have you been knowing', 'did you know'], a: 'have you known', why: 'know: estado.' },
      { id: 'b4u6-rp06', k: 'mc', q: "We ___ for the bus for 40 minutes! Where is it?", o: ["'ve been waiting", 'waited', 'wait'], a: "'ve been waiting", why: 'Acción larga que sigue.' }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', note: 'Como el ejercicio 1 de vocabulario: elige la que no va con las otras.', items: [
      { id: 'b4u6-rp07', k: 'mc', q: 'retire · resign · get fired · get a promotion', o: ['get a promotion', 'retire', 'resign', 'get fired'], a: 'get a promotion', why: 'Con las otras dejas tu trabajo.' },
      { id: 'b4u6-rp08', k: 'mc', q: 'coin · loan · mortgage · principal', o: ['principal', 'coin', 'loan', 'mortgage'], a: 'principal', why: 'Las otras son de dinero.' },
      { id: 'b4u6-rp09', k: 'mc', q: 'pass · fail · cheat · browse', o: ['browse', 'pass', 'fail', 'cheat'], a: 'browse', why: 'Las otras son de exámenes.' },
      { id: 'b4u6-rp10', k: 'mc', q: 'stressful · rewarding · well-paid · sold out', o: ['sold out', 'stressful', 'rewarding', 'well-paid'], a: 'sold out', why: 'Las otras describen un trabajo.' }
    ]},
    { title: 'C. Completa', note: 'Como el ejercicio 3 de vocabulario del repaso.', items: [
      { id: 'b4u6-rp11', k: 'blank', q: 'I borrowed Q200 ___ my sister.', a: ['from'], why: 'borrow from.' },
      { id: 'b4u6-rp12', k: 'blank', q: 'Have you handed in your essay ___?', a: ['yet'], why: 'yet al final de la pregunta.' }
    ]}
  ],
  checklist: [
    '5A · Digo cinco cosas que hice con dinero esta semana.',
    '5A · Escribo un condicional cero, uno primero y una cláusula de tiempo.',
    '5B · Escribo una oración con even y otra con just.',
    '5C · Cuento tres cosas que pasaron la última vez que fui de compras.',
    '5C · Hago tres predicciones: con will, going to y might.',
    '5D · Digo tres frases para explicar qué está mal.',
    '6A · Cuento cinco cosas que un pariente ha hecho en su carrera.',
    '6A · Escribo tres oraciones de mi día con never, lately y yet.',
    '6B · Digo tres adjetivos para un trabajo que me gustaría.',
    '6C · Nombro cinco tipos de escuela.',
    '6C · Escribo tres oraciones con el presente perfecto continuo.',
    '6D · Digo un verbo, un sustantivo y un adjetivo que llevan preposición.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u6-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Carreras (1)</b></td><td>get a degree · do an internship · apply for a job · get a promotion · resign · be laid off · retire</td></tr>
    <tr><td><b>Presente perfecto</b></td><td>experiencias · already / yet / still · recently / lately · for / since</td></tr>
    <tr><td><b>Pasado simple</b></td><td>acción terminada con cuándo: yesterday, in 2020, ago</td></tr>
    <tr><td><b>Carreras (2)</b></td><td>employer / employee · part-time / full-time · salary · rewarding · career ≠ carrera</td></tr>
    <tr><td><b>Información específica</b></td><td>¿qué tipo de dato? · palabras acentuadas · fourteen / forty</td></tr>
    <tr><td><b>Educación</b></td><td>pass / fail · hand in · cheat · strict · principal · college ≠ colegio</td></tr>
    <tr><td><b>Perfecto continuo</b></td><td>have been + -ing · How long…? · nunca con know, have (tener), own</td></tr>
    <tr><td><b>Carta de presentación</b></td><td>I am writing to apply for… · I am currently… · I look forward to hearing from you</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 7, <i>Entertainment</i>, trae la voz pasiva, los modales de habilidad y posibilidad, el vocabulario del cine, la TV y la música, cómo adivinar el significado de palabras nuevas y cómo dar direcciones y pedir información.</p>
<button class="cta next-unit" type="button" data-goto="b4u7-inicio">Ir a la Unidad 7</button>`,
  checklist: [
    'Uso las frases de una carrera: get a degree, apply for, get a promotion.',
    'Distingo resign, get fired, be laid off y retire.',
    'Elijo entre el presente perfecto y el pasado simple.',
    'Uso already, yet, still, recently, for y since.',
    'Uso el vocabulario del trabajo: employee, part-time, salary, rewarding.',
    'Busco un dato concreto al escuchar y oigo las palabras acentuadas.',
    'Uso el vocabulario de la educación y los tipos de escuela.',
    'Uso el presente perfecto continuo y sé cuándo no usarlo.',
    'Pronuncio been débil: "bin".',
    'Escribo una carta de presentación formal con preposiciones correctas.'
  ]
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
