/* =========================================================
   Libro 3 · Unidad 8 · People and relationships
   Student's Book p.66–75 · Workbook p.164–169
   ========================================================= */
(function(){
var U = { n: 8, title: 'People and relationships', es: 'Personas y relaciones', color: '#FF8A3D', sb: 'p.66–75', wb: 'p.164–169', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u8-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de las personas de tu vida y de cómo empieza (y termina) una relación, decir de quién, de qué o de dónde hablas con <i>who, that, where</i>, usar el <i>-ing</i> y el infinitivo en más casos, leer una gráfica, dar cantidades aproximadas, y agradecer y responder con modestia.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Oraciones de relativo: who, that, where</li><li>Usos del -ing y del infinitivo</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Las relaciones</li><li>Verbos de las relaciones</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>El acento de la oración (who)</li><li>El acento de la palabra</li></ul></div>
    <div class="skill"><b>Lectura y conversación</b><ul><li>Interpretar datos</li><li>Cantidades aproximadas</li><li>Dar las gracias</li><li>Responder con modestia</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">8A</span><span class="lt"><b>Bring your parents to work</b><span>Lleva a tus papás al trabajo</span></span><span class="lp">SB p.66</span></div>
    <div class="lesson"><span class="lc">8B</span><span class="lt"><b>In our lifetime</b><span>A lo largo de nuestra vida</span></span><span class="lp">SB p.68</span></div>
    <div class="lesson"><span class="lc">8C</span><span class="lt"><b>Long-distance love</b><span>Amor a distancia</span></span><span class="lp">SB p.70</span></div>
    <div class="lesson"><span class="lc">8D</span><span class="lt"><b>Thanks a million!</b><span>¡Mil gracias!</span></span><span class="lp">SB p.72</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>La familia</b> (Libro 1, 3A) y <b>los trabajos</b> (Libro 2, 8A).</li>
      <li><b>Verbos + -ing o to</b> (Libro 3, 7A): aquí ves más usos.</li>
      <li><b>Pasados irregulares</b> como <i>fell, broke, got, became</i> (lista al final de esta unidad).</li>
      <li><b>Datos y cifras</b> (Libro 3, 3B) para leer números en una gráfica.</li>
    </ul>
  </div>`
});

/* ---------- 8A Relaciones ---------- */
U.pages.push({
  id: 'b3u8-relaciones', lesson: '8A', skill: 'Vocabulario', title: 'Las personas de tu vida',
  html: `
<p class="lead">En 8A lees sobre empresas que invitan a los papás de sus empleados a pasar un día en la oficina (SB p.66). Vocabulary practice (SB p.105) agrupa a las personas así; amplía la familia del Libro 1 (3A).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Grupo</th><th>Personas</th></tr></thead>
  <tbody>
    <tr><td><b>Familia</b></td><td><span class="en">relative</span> pariente · <span class="en">cousin</span> primo · <span class="en">twin</span> gemelo · <span class="en">only child</span> hijo único · <span class="en">stepsister</span> hermanastra · <span class="en">brother-in-law</span> cuñado · <span class="en">in-laws</span> suegros · <span class="en">single parent</span> papá o mamá soltero</td></tr>
    <tr><td><b>Pareja</b></td><td><span class="en">girlfriend</span> novia · <span class="en">bride</span> novia (en la boda) · <span class="en">groom</span> novio (en la boda) · <span class="en">ex-husband</span> exesposo</td></tr>
    <tr><td><b>Trabajo y estudio</b></td><td><span class="en">boss</span> jefe · <span class="en">colleague</span> compañero de trabajo · <span class="en">employer</span> empleador · <span class="en">employee</span> empleado · <span class="en">business partner</span> socio · <span class="en">classmate</span> compañero de clase</td></tr>
    <tr><td><b>Casa</b></td><td><span class="en">roommate</span> compañero de apartamento · <span class="en">neighbor</span> vecino</td></tr>
    <tr><td><b>Otros</b></td><td><span class="en">stranger</span> desconocido · <span class="en">enemy</span> enemigo</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Falsos amigos</div>
  <ul>
    <li><b>relative</b> = pariente, no "relativo".</li>
    <li><b>stranger</b> = desconocido, no "extranjero" (eso es <i>foreigner</i>).</li>
    <li><b>employer</b> (el que paga) ≠ <b>employee</b> (el que trabaja).</li>
  </ul>
</div>`
});

/* ---------- 8A Oraciones de relativo ---------- */
U.pages.push({
  id: 'b3u8-relativas', lesson: '8A', skill: 'Gramática', title: 'Oraciones de relativo: who, that, where',
  html: `
<p class="lead">Una oración de relativo dice <b>de qué persona, cosa o lugar</b> hablas (cuadro Grammar de SB p.67 y Grammar practice p.90).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para hablar de…</th><th>Usa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>personas</td><td><b>who</b> o <b>that</b></td><td><span class="en">My cousin is the one who plays the marimba.</span></td></tr>
    <tr><td>cosas</td><td><b>that</b></td><td><span class="en">I need a phone that takes good photos.</span></td></tr>
    <tr><td>lugares</td><td><b>where</b></td><td><span class="en">This is the park where we met.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Puedes quitar that</div><p>Si después de <i>that</i> viene otro sujeto (<i>I, you, she, my mom…</i>), puedes quitarlo: <span class="en">the cake (that) my mom made</span>. Si no hay otro sujeto, no se quita: <span class="en">the bus that goes to Xela</span>.</p></div>
<div class="note err"><div class="nt">Look!: no repitas la palabra</div><p><i>who, that</i> y <i>where</i> ya reemplazan a la persona, la cosa o el lugar.</p>
  <div class="pair"><span class="wrong"><span>The woman who she lives next door is a nurse.</span></span><span class="right">The woman who lives next door is a nurse.</span></div>
  <div class="pair"><span class="wrong"><span>That's the school where I studied there.</span></span><span class="right">That's the school where I studied.</span></div>
</div>
<h3>Pronunciación: ¿se acentúa who? (SB p.67, ejercicio 6)</h3>
<p>En una <b>pregunta</b>, <i>who</i> es fuerte; en una <b>oración de relativo</b>, es débil:</p>
<ul class="ex-list stress">
  <li><span class="en"><b>Who</b> <b>called</b> you?</span></li>
  <li><span class="en">The <b>girl</b> who <b>called</b> me is my <b>cousin</b>.</span></li>
</ul>`
});

/* ---------- 8B Interpretar datos ---------- */
U.pages.push({
  id: 'b3u8-datos', lesson: '8B', skill: 'Lectura', title: 'Interpretar datos',
  html: `
<p class="lead">En 8B lees cuántos años de la vida pasamos en cada actividad, con gráficas (SB p.68–69). El cuadro Skill dice cómo leer un texto con gráficas:</p>
<ol>
  <li>Lee las palabras de la gráfica: el <b>título</b>, la <b>clave</b> (<i>key</i>) y los <b>ejes</b> horizontal y vertical.</li>
  <li>Mira los datos y piensa qué información muestran.</li>
  <li>Al leer cada párrafo, vuelve a mirar la gráfica de la que habla.</li>
  <li>Usa el texto <b>y</b> la gráfica para responder.</li>
</ol>
<h3>Chart: How we spend a typical week</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Activity</th><th>Hours a week (average)</th></tr></thead>
  <tbody>
    <tr><td><span class="en">sleeping</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:118px;margin-right:6px"></span>47</td></tr>
    <tr><td><span class="en">studying and working</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:96px;margin-right:6px"></span>38.5</td></tr>
    <tr><td><span class="en">using our phones</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:51px;margin-right:6px"></span>20.5</td></tr>
    <tr><td><span class="en">traveling</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:26px;margin-right:6px"></span>10.5</td></tr>
    <tr><td><span class="en">eating</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:23px;margin-right:6px"></span>9</td></tr>
    <tr><td><span class="en">with family and friends</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:19px;margin-right:6px"></span>7.5</td></tr>
    <tr><td><span class="en">getting exercise</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:6px;margin-right:6px"></span>2.5</td></tr>
  </tbody>
</table></div>
<div class="reading paras">
  <div class="rtitle">Where does our week go?</div>
  <p><span class="en" data-n="1">Our English class did a survey. We asked all twenty students how they spend a typical week, and the chart shows the average number of hours for each activity.</span><span class="en" data-n="2">Not surprisingly, sleeping takes up the most time: 47 hours, or almost seven hours a night. Studying and working come second, with just over 38 hours. But the result that surprised us most was our phones. We spend around 20 hours a week on them, which is nearly three hours a day!</span><span class="en" data-n="3">We also spend at least ten hours a week on buses and in cars, even more for students who live far from the university. That leaves only about seven and a half hours for family and friends, and less than three hours for exercise.</span><span class="en" data-n="4">So, what can we change? Most of us agreed that the easiest way to find more time for the people we love is to put our phones down.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Usa el texto y la gráfica', note: 'Primero lee el título y la clave de la gráfica.', items: [
      { id: 'b3u8-r1', k: 'mc', keepOrder: true, q: 'The chart shows how many hours a day students spend on each activity.', o: ['True', 'False'], a: 'False', why: 'El título de la columna dice "Hours a week": son horas por semana.' },
      { id: 'b3u8-r2', k: 'write', instr: 'Responde en inglés:', q: 'Which activity comes second in the chart?', a: ['studying and working', 'studying and work', 'studying', 'working'], show: 'studying and working', why: 'Párrafo 2: "Studying and working come second".' },
      { id: 'b3u8-r3', k: 'mc', keepOrder: true, q: 'Students spend more time with family and friends than eating.', o: ['True', 'False'], a: 'False', why: 'La gráfica: eating 9, family and friends 7.5.' },
      { id: 'b3u8-r4', k: 'write', instr: 'Responde con un número:', q: 'About how many hours a day do students use their phones?', a: ['3', 'three', 'nearly three', 'about three', 'almost three', 'nearly 3', 'about 3', 'almost 3', 'three hours', '3 hours'], show: 'nearly three', why: 'Párrafo 2: "nearly three hours a day" (20.5 ÷ 7).' }
    ]}
  ]
});

/* ---------- 8B Cantidades aproximadas ---------- */
U.pages.push({
  id: 'b3u8-cantidades', lesson: '8B', skill: 'Lectura', title: 'Cantidades aproximadas',
  html: `
<p class="lead">El Text builder de 8B (SB p.68): cuando un número no es exacto, usa estas palabras antes del número.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Significa</th><th>Palabras</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>más o menos</td><td><b>around · about · roughly · approximately</b></td><td><span class="en">around 20 hours</span></td></tr>
    <tr><td>un poco más</td><td><b>just over</b></td><td><span class="en">just over 38 hours</span></td></tr>
    <tr><td>igual o más</td><td><b>at least</b></td><td><span class="en">at least ten hours</span></td></tr>
    <tr><td>un poco menos</td><td><b>nearly · almost</b></td><td><span class="en">nearly three hours</span></td></tr>
    <tr><td>menos</td><td><b>less than</b></td><td><span class="en">less than three hours</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Míralo con números</div><p>2 h 50 min = <b>nearly / almost</b> three hours · 3 h 10 min = <b>just over</b> three hours · 3 h o más = <b>at least</b> three hours.</p></div>`
});

/* ---------- 8C Verbos de relaciones ---------- */
U.pages.push({
  id: 'b3u8-verbos-relacion', lesson: '8C', skill: 'Vocabulario', title: 'Verbos de las relaciones',
  html: `
<p class="lead">En 8C lees sobre una pareja que se mantiene unida aunque él trabaja muy lejos (SB p.70). Vocabulary practice (SB p.105) da los verbos, en el orden de una historia:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Inglés</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">introduce someone to someone</span></td><td>presentar a alguien</td></tr>
    <tr><td><span class="en">get to know someone</span></td><td>conocer a alguien (poco a poco)</td></tr>
    <tr><td><span class="en">get along (well) with</span></td><td>llevarse bien con</td></tr>
    <tr><td><span class="en">have a lot in common</span></td><td>tener mucho en común</td></tr>
    <tr><td><span class="en">become friends</span></td><td>hacerse amigos</td></tr>
    <tr><td><span class="en">ask someone out</span></td><td>invitar a salir</td></tr>
    <tr><td><span class="en">go on a date</span></td><td>tener una cita</td></tr>
    <tr><td><span class="en">go out (together)</span></td><td>salir, ser novios</td></tr>
    <tr><td><span class="en">fall in love (with)</span></td><td>enamorarse (de)</td></tr>
    <tr><td><span class="en">get married (to)</span></td><td>casarse (con)</td></tr>
    <tr><td><span class="en">break up</span></td><td>terminar, cortar</td></tr>
    <tr><td><span class="en">get back together</span></td><td>volver (a ser pareja)</td></tr>
    <tr><td><span class="en">stay in touch</span></td><td>mantenerse en contacto</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado con las preposiciones</div>
  <div class="pair"><span class="wrong"><span>She got married with a doctor.</span></span><span class="right">She got married to a doctor.</span></div>
  <div class="pair"><span class="wrong"><span>He fell in love of her.</span></span><span class="right">He fell in love with her.</span></div>
  <div class="pair"><span class="wrong"><span>She introduced me with her parents.</span></span><span class="right">She introduced me to her parents.</span></div>
</div>`
});

/* ---------- 8C -ing e infinitivo ---------- */
U.pages.push({
  id: 'b3u8-ing-infinitivo', lesson: '8C', skill: 'Gramática', title: 'Usos del <i>-ing</i> y del infinitivo',
  html: `
<p class="lead">En 7A viste qué verbos van con <i>-ing</i> o con <i>to</i> (Libro 3, 7A). El cuadro Grammar de SB p.71 y Grammar practice p.91 dan cuatro usos más:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Uso</th><th>Forma</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>después de una preposición</td><td><b>-ing</b></td><td><span class="en">I'm good at remembering names.</span></td></tr>
    <tr><td>como sujeto u objeto</td><td><b>-ing</b></td><td><span class="en">Making new friends takes time.</span></td></tr>
    <tr><td>después de un adjetivo</td><td><b>to + verbo</b></td><td><span class="en">It's hard to say goodbye.</span></td></tr>
    <tr><td>para decir para qué</td><td><b>to + verbo</b></td><td><span class="en">I called her to say sorry.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">En negativo, not va antes</div><p><span class="en">Thanks for not telling anyone.</span> · <span class="en">It's important not to be late.</span></p></div>
<div class="note imp"><div class="nt">Look!: for + -ing o to + verbo</div><p><b>for + -ing</b> dice para qué sirve una <b>cosa</b>: <span class="en">This app is for editing photos.</span> <b>to + verbo</b> dice para qué <b>haces</b> algo: <span class="en">I downloaded this app to edit photos.</span></p></div>
<div class="note err"><div class="nt">Error común en español</div>
  <div class="pair"><span class="wrong"><span>I went to the market for buy fruit.</span></span><span class="right">I went to the market to buy fruit.</span></div>
</div>
<h3>Pronunciación: el acento de la palabra (SB p.71, ejercicio 5)</h3>
<p>Di fuerte la sílaba en negrita:</p>
<div class="vgrid stress">
  <div class="vcard"><span class="en">to<b>ge</b>ther</span><span class="es">juntos</span></div>
  <div class="vcard"><span class="en">ro<b>man</b>tic</span><span class="es">romántico</span></div>
  <div class="vcard"><span class="en">intro<b>duce</b></span><span class="es">presentar</span></div>
  <div class="vcard"><span class="en"><b>neigh</b>bor</span><span class="es">vecino</span></div>
  <div class="vcard"><span class="en"><b>mar</b>ried</span><span class="es">casado</span></div>
  <div class="vcard"><span class="en">di<b>vorce</b></span><span class="es">divorcio</span></div>
  <div class="vcard"><span class="en"><b>dif</b>ficult</span><span class="es">difícil</span></div>
  <div class="vcard"><span class="en">ap<b>pre</b>ciate</span><span class="es">agradecer</span></div>
</div>`
});

/* ---------- 8D Dar las gracias ---------- */
U.pages.push({
  id: 'b3u8-gracias', lesson: '8D', skill: 'Conversación', title: 'Dar las gracias y responder con modestia',
  html: `
<p class="lead">En 8D, en Learning Curve, los amigos de Simon le preparan una sorpresa de cumpleaños (SB p.72). El Conversation builder dice cómo agradecer según el tamaño del favor:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frases</th></tr></thead>
  <tbody>
    <tr><td><b>algo pequeño</b></td><td><span class="en">Thanks.</span> · <span class="en">Thanks a lot.</span> · <span class="en">Thanks very much.</span></td></tr>
    <tr><td><b>un favor especial</b></td><td><span class="en">That's very nice of you.</span> · <span class="en">That's very kind of you.</span> · <span class="en">Thanks a million.</span> · <span class="en">Thank you so much.</span></td></tr>
    <tr><td><b>sonar más formal</b></td><td><span class="en">I can't thank you enough.</span> · <span class="en">I'm so grateful to you.</span> · <span class="en">We really appreciate it.</span></td></tr>
  </tbody>
</table></div>
<h3>Responder con modestia (Skill, SB p.73)</h3>
<ul>
  <li>A una <b>felicitación</b>: di que no fue difícil o importante.</li>
  <li>A un <b>gracias</b>: di que fue poca cosa o que lo hiciste con gusto (<span class="en">No problem.</span> · <span class="en">It was a pleasure.</span> · <span class="en">You're welcome.</span>).</li>
  <li>A un <b>cumplido</b>: da las gracias y di que te alegra, o que no es para tanto.</li>
</ul>
<div class="dialog" data-dlg="dlg-b3u8">
  <div class="dl"><span class="who">Lucía</span><span class="says"><span class="en">Rubén, thanks a million for helping me carry the sofa yesterday.</span><span class="es">Rubén, mil gracias por ayudarme a cargar el sofá ayer.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Don't worry about it. I was happy to help.</span><span class="es">No te preocupes. Lo hice con gusto.</span></span></div>
  <div class="dl"><span class="who">Lucía</span><span class="says"><span class="en">I made you some banana bread to say thank you.</span><span class="es">Te hice pan de banano para darte las gracias.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Oh, that's very kind of you! Thank you so much.</span><span class="es">¡Ay, qué amable! Muchísimas gracias.</span></span></div>
  <div class="dl"><span class="who">Lucía</span><span class="says"><span class="en">And I heard you passed your English exam. Congratulations!</span><span class="es">Y supe que pasaste tu examen de inglés. ¡Felicidades!</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Thanks! My teacher deserves most of the credit.</span><span class="es">¡Gracias! Casi todo el mérito es de mi maestro.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b3u8">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u8-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">8A</span><span class="lt"><b>Una persona que conoces</b><span>Describe a un amigo, un pariente o un compañero de trabajo con oraciones de relativo.</span></span><span class="lp">SB p.67</span></div>
  <div class="lesson"><span class="lc">8B</span><span class="lt"><b>Tu fin de semana</b><span>Haz una gráfica de cómo pasas tu fin de semana y escribe sobre ella.</span></span><span class="lp">SB p.69</span></div>
  <div class="lesson"><span class="lc">8C</span><span class="lt"><b>Una pareja que conoces</b><span>Escribe un párrafo sobre cómo se conocieron y cómo es su relación.</span></span><span class="lp">SB p.71</span></div>
  <div class="lesson"><span class="lc">8D</span><span class="lt"><b>Tus gracias de la semana</b><span>Haz una lista de las personas a quienes agradeciste esta semana y por qué.</span></span><span class="lp">SB p.73</span></div>
</div>
<h3>Verbos nuevos de la Unidad 8</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">fall in love</span></td><td>fell in love</td><td>fallen in love</td><td>enamorarse</td></tr>
    <tr><td><span class="en">break up</span></td><td>broke up</td><td>broken up</td><td>terminar</td></tr>
    <tr><td><span class="en">get along</span></td><td>got along</td><td>gotten along</td><td>llevarse bien</td></tr>
    <tr><td><span class="en">become</span></td><td>became</td><td>become</td><td>llegar a ser, hacerse</td></tr>
    <tr><td><span class="en">ask out</span></td><td>asked out</td><td>asked out</td><td>invitar a salir</td></tr>
    <tr><td><span class="en">introduce</span></td><td>introduced</td><td>introduced</td><td>presentar</td></tr>
    <tr><td><span class="en">appreciate</span></td><td>appreciated</td><td>appreciated</td><td>agradecer, valorar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u8-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: who/that/where, -ing e infinitivo',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. who, that o where', items: [
      { id: 'b3u8-g01', k: 'blank', q: 'A pharmacist is someone ___ sells medicine.', a: ['who', 'that'], show: 'who', why: 'Persona: who o that.' },
      { id: 'b3u8-g02', k: 'blank', q: 'Lake Atitlán is the place ___ I learned to swim.', a: ['where'], why: 'Lugar: where.' },
      { id: 'b3u8-g03', k: 'mc', q: 'Is this the bus ___ goes to Antigua?', o: ['that', 'who', 'where'], a: 'that', why: 'Cosa: that.' },
      { id: 'b3u8-g04', k: 'mc', instr: '¿Cuál es correcta?', o: ['The movie we watched was boring.', 'The movie we watched it was boring.', 'The movie where we watched was boring.'], a: 'The movie we watched was boring.', why: 'Se puede quitar that (hay otro sujeto: we) y no se repite it.' },
      { id: 'b3u8-g05', k: 'write', instr: 'Une las dos oraciones con who:', q: 'I have a neighbor. She grows tomatoes.', a: ['I have a neighbor who grows tomatoes', 'I have a neighbor that grows tomatoes'], show: 'I have a neighbor who grows tomatoes.', why: 'who reemplaza a she; no se repite.' }
    ]},
    { title: 'B. -ing o infinitivo', items: [
      { id: 'b3u8-g06', k: 'blank', q: "I'm interested in ___ (learn) to dance salsa.", a: ['learning'], why: 'Después de preposición (in): -ing.' },
      { id: 'b3u8-g07', k: 'blank', q: "It isn't easy ___ (make) new friends in a big city.", a: ['to make'], why: 'Después de adjetivo (easy): to + verbo.' },
      { id: 'b3u8-g08', k: 'blank', q: '___ (walk) to work every day keeps me healthy.', a: ['walking'], show: 'Walking', why: 'Como sujeto: -ing.' },
      { id: 'b3u8-g09', k: 'mc', q: 'She went to the bank ___ some money.', o: ['to get', 'for get', 'for getting'], a: 'to get', why: 'Para qué lo hizo: to + verbo.' },
      { id: 'b3u8-g10', k: 'mc', q: 'This app is for ___ photos.', o: ['editing', 'to edit', 'edit'], a: 'editing', why: 'Para qué sirve una cosa: for + -ing.' },
      { id: 'b3u8-g11', k: 'write', instr: 'Corrige la oración:', q: 'Thanks for help me.', a: ['Thanks for helping me'], show: 'Thanks for helping me.', why: 'Después de for: -ing.' },
      { id: 'b3u8-g12', k: 'mc', q: "It's important ___ late for the interview.", o: ['not to be', 'to not being', 'not being'], a: 'not to be', why: 'Adjetivo + not to + verbo.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u8-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: relaciones, cantidades y gracias',
  html: `<p class="lead">Vocabulario y frases de la unidad. Usa el audio donde aparezca.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Las personas de tu vida', items: [
      { id: 'b3u8-v01', k: 'mc', q: "My wife's parents are my ___.", o: ['in-laws', 'roommates', 'colleagues'], a: 'in-laws', why: 'in-laws = suegros.' },
      { id: 'b3u8-v02', k: 'write', instr: 'Traduce al inglés:', q: 'un desconocido', a: ['a stranger', 'stranger'], show: 'a stranger', why: 'stranger, no foreigner.' },
      { id: 'b3u8-v03', k: 'write', instr: 'Traduce al inglés:', q: 'compañero de trabajo', a: ['colleague', 'a colleague', 'co-worker', 'coworker', 'a co-worker'], show: 'colleague', why: 'colleague (o co-worker).' },
      { id: 'b3u8-v04', k: 'mc', q: "My sister is getting married on Saturday. She'll be a beautiful ___.", o: ['bride', 'groom', 'twin'], a: 'bride', why: 'bride = la novia en la boda.' },
      { id: 'b3u8-v05', k: 'mc', q: 'My ___ pays me every two weeks.', o: ['employer', 'employee', 'classmate'], a: 'employer', why: 'employer es quien paga.' }
    ]},
    { title: 'B. Verbos de las relaciones', items: [
      { id: 'b3u8-v06', k: 'mc', q: 'We ___ along really well. We never argue.', o: ['get', 'go', 'have'], a: 'get', why: 'get along.' },
      { id: 'b3u8-v07', k: 'mc', q: 'He finally asked her ___ to the movies.', o: ['out', 'on', 'up'], a: 'out', why: 'ask someone out.' },
      { id: 'b3u8-v08', k: 'blank', q: "They broke ___ last year, but now they're back together.", a: ['up'], why: 'break up.' },
      { id: 'b3u8-v09', k: 'mc', q: 'My cousin is getting married ___ a guy from Cobán.', o: ['to', 'with', 'for'], a: 'to', why: 'get married to.' },
      { id: 'b3u8-v10', k: 'blank', q: 'We have a lot in ___: we both love soccer and coffee.', a: ['common'], why: 'have a lot in common.' }
    ]},
    { title: 'C. Cantidades y gracias', items: [
      { id: 'b3u8-v11', k: 'mc', q: 'The trip takes ___ three hours. Maybe a little more, maybe a little less.', o: ['roughly', 'at least', 'just over'], a: 'roughly', why: 'Más o menos: roughly.' },
      { id: 'b3u8-v12', k: 'mc', q: "I've been to Tikal ___ five times. Maybe more!", o: ['at least', 'almost', 'nearly'], a: 'at least', why: 'Igual o más: at least.' },
      { id: 'b3u8-v13', k: 'mc', instr: 'Un amigo te llevó al aeropuerto a las 4 de la mañana. ¿Qué dices?', o: ["I can't thank you enough.", 'Thanks.', 'It was nothing.'], a: "I can't thank you enough.", why: 'Para un favor grande, una frase fuerte.' },
      { id: 'b3u8-v14', k: 'mc', instr: 'Te dicen "Thank you so much for your help!" ¿Cuál es una respuesta modesta?', o: ['It was a pleasure.', 'Yes, I was amazing.', 'Thanks a million.'], a: 'It was a pleasure.', why: 'Lo hiciste con gusto: It was a pleasure.' },
      { id: 'b3u8-v15', k: 'listen', instr: 'Escucha. ¿Qué le prestaron? Escribe la palabra en inglés.', say: "Thanks a million for lending me your car. I really appreciate it.", a: ['car', 'a car', 'the car', 'your car', 'his car', 'her car'], show: 'car', why: '"lending me your car".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8A ---------- */
U.pages.push({
  id: 'b3u8-ewb-8a', lesson: 'eWorkbook', skill: '8A · Language', title: 'Como en tu eWorkbook: 8A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 3 eWorkbook</i>, Unit 8), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: who, that, where', note: 'Como en la plataforma: elige de la lista. – significa sin pronombre.', items: [
      { id: 'b3u8-w001', k: 'drop', keepOrder: true, q: 'Is that the phone ___ you bought last week?', o: ['who', 'that', 'where'], a: 'that', why: 'Cosa: that.' },
      { id: 'b3u8-w002', k: 'drop', keepOrder: true, q: 'My cousin is the one ___ lives in Cobán.', o: ['who', 'where', '–'], a: 'who', why: 'Persona y sujeto: who (no se puede quitar).' },
      { id: 'b3u8-w003', k: 'drop', keepOrder: true, q: 'This is the café ___ we first met.', o: ['that', 'who', 'where'], a: 'where', why: 'Lugar: where.' },
      { id: 'b3u8-w004', k: 'drop', keepOrder: true, q: 'The man ___ fixed our car was very friendly.', o: ['where', 'who', '–'], a: 'who', why: 'Persona y sujeto: who.' },
      { id: 'b3u8-w005', k: 'drop', keepOrder: true, q: 'I love movies ___ make me laugh.', o: ['where', 'that', 'who'], a: 'that', why: 'Cosas: that.' },
      { id: 'b3u8-w006', k: 'drop', keepOrder: true, q: 'Do you know a store ___ they sell cheap bikes?', o: ['that', 'where', 'who'], a: 'where', why: 'Lugar donde pasa algo: where.' },
      { id: 'b3u8-w007', k: 'drop', keepOrder: true, q: 'Is this the book ___ you wanted?', o: ['that', 'where', 'who'], a: 'that', why: 'Cosa: that (también se puede quitar).' },
      { id: 'b3u8-w008', k: 'drop', keepOrder: true, q: 'For students ___ want to practice English, there\'s a club on Fridays.', o: ['–', 'who', 'where'], a: 'who', why: 'Personas y sujeto: who.' },
      { id: 'b3u8-w009', k: 'drop', keepOrder: true, q: "That's the school ___ my mother teaches.", o: ['that', 'who', 'where'], a: 'where', why: 'Lugar: where.' },
      { id: 'b3u8-w010', k: 'drop', keepOrder: true, q: 'The neighbor ___ helped us move is a doctor.', o: ['who', 'where', '–'], a: 'who', why: 'Persona y sujeto: who.' }
    ]},
    { title: '2 · Grammar: une las dos oraciones', note: 'Como en la plataforma: une las dos oraciones con who, that o where.', items: [
      { id: 'b3u8-w011', k: 'write', q: "That's the park. We played soccer there.", a: ["That's the park where we played soccer", 'That is the park where we played soccer'], show: "That's the park where we played soccer.", why: 'Lugar: where (sin there).' },
      { id: 'b3u8-w012', k: 'write', q: "I've lost the scarf. My grandma made it for me.", a: ["I've lost the scarf that my grandma made for me", "I've lost the scarf my grandma made for me", "I've lost the scarf which my grandma made for me", 'I have lost the scarf that my grandma made for me', 'I have lost the scarf my grandma made for me', 'I have lost the scarf which my grandma made for me'], show: "I've lost the scarf (that) my grandma made for me.", why: 'Cosa: that; it desaparece.' },
      { id: 'b3u8-w013', k: 'write', q: 'Did you read the message? Pablo sent it this morning.', a: ['Did you read the message that Pablo sent this morning', 'Did you read the message Pablo sent this morning', 'Did you read the message which Pablo sent this morning'], show: 'Did you read the message (that) Pablo sent this morning?', why: 'Cosa: that; it desaparece.' },
      { id: 'b3u8-w014', k: 'write', q: 'She thanked the man. He had found her wallet.', a: ['She thanked the man who had found her wallet', 'She thanked the man that had found her wallet', "She thanked the man who'd found her wallet", "She thanked the man that'd found her wallet"], show: 'She thanked the man who had found her wallet.', why: 'Persona: who; he desaparece.' },
      { id: 'b3u8-w015', k: 'write', q: 'This is the app. It helps you learn new words.', a: ['This is the app that helps you learn new words', 'This is the app which helps you learn new words'], show: 'This is the app that helps you learn new words.', why: 'Cosa y sujeto: that.' },
      { id: 'b3u8-w016', k: 'write', q: 'Are you going to the market? It opened last week.', a: ['Are you going to the market that opened last week', 'Are you going to the market which opened last week'], show: 'Are you going to the market that opened last week?', why: 'Cosa y sujeto: that.' }
    ]},
    { title: '3 · Pronunciation: ¿who y where suenan fuertes?', note: 'Como en la plataforma: escucha y repite. En preguntas suenan fuertes; en oraciones de relativo, débiles.', items: [
      { id: 'b3u8-w017', k: 'mc', keepOrder: true, say: 'Who called you last night?', q: 'Who called you last night?', o: ['Stressed', 'Unstressed'], a: 'Stressed', why: 'Pregunta: fuerte.' },
      { id: 'b3u8-w018', k: 'mc', keepOrder: true, say: "That's the café where we met.", q: "That's the café where we met.", o: ['Stressed', 'Unstressed'], a: 'Unstressed', why: 'Relativo: débil.' },
      { id: 'b3u8-w019', k: 'mc', keepOrder: true, say: "He's the man who lives next door.", q: "He's the man who lives next door.", o: ['Stressed', 'Unstressed'], a: 'Unstressed', why: 'Relativo: débil.' },
      { id: 'b3u8-w020', k: 'mc', keepOrder: true, say: 'Where do your in-laws live?', q: 'Where do your in-laws live?', o: ['Stressed', 'Unstressed'], a: 'Stressed', why: 'Pregunta: fuerte.' },
      { id: 'b3u8-w021', k: 'mc', keepOrder: true, say: 'This is the town where I was born.', q: 'This is the town where I was born.', o: ['Stressed', 'Unstressed'], a: 'Unstressed', why: 'Relativo: débil.' },
      { id: 'b3u8-w022', k: 'mc', keepOrder: true, say: "Who's your best friend?", q: "Who's your best friend?", o: ['Stressed', 'Unstressed'], a: 'Stressed', why: 'Pregunta: fuerte.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: lee la definición y ordena las letras.', items: [
      { id: 'b3u8-w023', k: 'blank', q: 'A person you share an apartment with: MATOMOER → ___', a: ['roommate'], why: 'roommate = compañero de cuarto o de piso.' },
      { id: 'b3u8-w024', k: 'blank', q: 'A person or company that pays you to work: PLOMEERY → ___', a: ['employer'], why: 'employer = empleador.' },
      { id: 'b3u8-w025', k: 'blank', q: 'A person who hates you and wants to hurt you: MENEY → ___', a: ['enemy'], why: 'enemy = enemigo.' },
      { id: 'b3u8-w026', k: 'blank', q: 'A person you work with: GLEACOLEU → ___', a: ['colleague'], why: 'colleague = compañero de trabajo.' },
      { id: 'b3u8-w027', k: 'blank', q: 'A person who lives next to you: BRONGHIE → ___', a: ['neighbor'], why: 'neighbor = vecino.' },
      { id: 'b3u8-w028', k: 'blank', q: 'A man on his wedding day: MORGO → ___', a: ['groom'], why: 'groom = novio (en la boda).' },
      { id: 'b3u8-w029', k: 'blank', q: 'A person you own a company with: NUBISSES PRATREN → ___', a: ['business partner'], why: 'business partner = socio.' },
      { id: 'b3u8-w030', k: 'blank', q: "Your sister's husband: THROBER-NI-WAL → ___", a: ['brother-in-law'], why: 'brother-in-law = cuñado.' }
    ]},
    { title: '5 · Vocabulary: personas de tu vida', note: 'Como en la plataforma: algunas letras ya están; escribe el resto.', items: [
      { id: 'b3u8-w031', k: 'blank', q: "Diana raises her two kids alone. She's a s___ parent.", a: ['ingle', 'single'], show: 'single', why: 'single parent = madre o padre soltero.' },
      { id: 'b3u8-w032', k: 'blank', q: 'My dad married again, and his wife has a daughter. She\'s my s___.', a: ['tepsister', 'stepsister'], show: 'stepsister', why: 'stepsister = hermanastra.' },
      { id: 'b3u8-w033', k: 'blank', q: 'We invited all our r___ to the wedding: aunts, uncles, cousins…', a: ['elatives', 'relatives'], show: 'relatives', why: 'relatives = parientes.' },
      { id: 'b3u8-w034', k: 'blank', q: "I don't have any brothers or sisters. I'm an o___ child.", a: ['nly', 'only'], show: 'only', why: 'only child = hijo único.' },
      { id: 'b3u8-w035', k: 'blank', q: "My husband's parents are very kind. I love my i___.", a: ['n-laws', 'in-laws'], show: 'in-laws', why: 'in-laws = suegros, familia política.' },
      { id: 'b3u8-w036', k: 'blank', q: 'My mom has five brothers, so I have lots of c___.', a: ['ousins', 'cousins'], show: 'cousins', why: 'cousins = primos.' },
      { id: 'b3u8-w037', k: 'blank', q: 'My b___ gave me a day off for my birthday.', a: ['oss', 'boss'], show: 'boss', why: 'boss = jefe.' },
      { id: 'b3u8-w038', k: 'blank', q: 'Luis and his g___ have been together for a year.', a: ['irlfriend', 'girlfriend'], show: 'girlfriend', why: 'girlfriend = novia.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8B ---------- */
U.pages.push({
  id: 'b3u8-ewb-8b', lesson: 'eWorkbook', skill: '8B · Skills', title: 'Como en tu eWorkbook: 8B',
  html: `<p class="lead">En la plataforma interpretas gráficas. Aquí tienes tres gráficas de Las Flores, un pueblo inventado (los datos también son inventados). Primero lee el título de cada gráfica.</p>
<h3>Graph A: Average age at first marriage in Las Flores</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Year</th><th>Men</th><th>Women</th></tr></thead>
  <tbody>
    <tr><td>1990</td><td>24.2</td><td>21.1</td></tr>
    <tr><td>2000</td><td>25.4</td><td>22.3</td></tr>
    <tr><td>2010</td><td>27.1</td><td>24.0</td></tr>
    <tr><td>2020</td><td>29.3</td><td>27.4</td></tr>
  </tbody>
</table></div>
<h3>Graph B: How people in Las Flores met their partners (2020)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Where</th><th>People</th></tr></thead>
  <tbody>
    <tr><td><span class="en">through friends</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:105px;margin-right:6px"></span>35%</td></tr>
    <tr><td><span class="en">at school or college</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:75px;margin-right:6px"></span>25%</td></tr>
    <tr><td><span class="en">at work</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:60px;margin-right:6px"></span>20%</td></tr>
    <tr><td><span class="en">online</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:45px;margin-right:6px"></span>15%</td></tr>
    <tr><td><span class="en">other</span></td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:15px;margin-right:6px"></span>5%</td></tr>
  </tbody>
</table></div>
<h3>Graph C: Population of Las Flores</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Year</th><th>People</th></tr></thead>
  <tbody>
    <tr><td>1990</td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:80px;margin-right:6px"></span>8,000</td></tr>
    <tr><td>2000</td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:95px;margin-right:6px"></span>9,500</td></tr>
    <tr><td>2010</td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:118px;margin-right:6px"></span>11,800</td></tr>
    <tr><td>2020</td><td><span style="display:inline-block;vertical-align:middle;height:10px;border-radius:5px;background:#FF8A3D;width:129px;margin-right:6px"></span>12,900</td></tr>
  </tbody>
</table></div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué gráfica?', note: 'Como en la plataforma: tres temas están en las gráficas A–C. Para los otros tres, elige –.', items: [
      { id: 'b3u8-w039', k: 'drop', keepOrder: true, q: 'How people met their partners → ___', o: ['A', 'B', 'C', '–'], a: 'B', why: 'Graph B.' },
      { id: 'b3u8-w040', k: 'drop', keepOrder: true, q: 'The number of people in the town → ___', o: ['A', 'B', 'C', '–'], a: 'C', why: 'Graph C: population.' },
      { id: 'b3u8-w041', k: 'drop', keepOrder: true, q: 'How many children families have → ___', o: ['A', 'B', 'C', '–'], a: '–', why: 'No hay gráfica de eso.' },
      { id: 'b3u8-w042', k: 'drop', keepOrder: true, q: 'The age people get married for the first time → ___', o: ['A', 'B', 'C', '–'], a: 'A', why: 'Graph A.' },
      { id: 'b3u8-w043', k: 'drop', keepOrder: true, q: 'The number of divorces → ___', o: ['A', 'B', 'C', '–'], a: '–', why: 'No hay gráfica de eso.' },
      { id: 'b3u8-w044', k: 'drop', keepOrder: true, q: 'The jobs people do in the town → ___', o: ['A', 'B', 'C', '–'], a: '–', why: 'No hay gráfica de eso.' }
    ]},
    { title: '2 · Reading: ¿verdadero o falso?', note: 'Como en la plataforma: según las gráficas A–C.', items: [
      { id: 'b3u8-w045', k: 'mc', keepOrder: true, q: 'In 1990, men got married about three years later than women.', o: ['True', 'False'], a: 'True', why: '24.2 − 21.1 = 3.1 años.' },
      { id: 'b3u8-w046', k: 'mc', keepOrder: true, q: 'In 2020, women got married at just over 30.', o: ['True', 'False'], a: 'False', why: 'Fue 27.4.' },
      { id: 'b3u8-w047', k: 'mc', keepOrder: true, q: 'The age of first marriage went up for both men and women.', o: ['True', 'False'], a: 'True', why: 'Sube en cada década.' },
      { id: 'b3u8-w048', k: 'mc', keepOrder: true, q: 'The difference between men and women was the same in every year.', o: ['True', 'False'], a: 'False', why: 'En 2020 fue de 1.9 años; antes, unos 3.' },
      { id: 'b3u8-w049', k: 'mc', keepOrder: true, q: 'Most people met their partners online.', o: ['True', 'False'], a: 'False', why: 'Solo el 15%.' },
      { id: 'b3u8-w050', k: 'mc', keepOrder: true, q: 'More people met their partners at work than at school or college.', o: ['True', 'False'], a: 'False', why: '20% en el trabajo, 25% en la escuela.' },
      { id: 'b3u8-w051', k: 'mc', keepOrder: true, q: 'Roughly a third of people met their partners through friends.', o: ['True', 'False'], a: 'True', why: '35% ≈ un tercio.' },
      { id: 'b3u8-w052', k: 'mc', keepOrder: true, q: 'The population grew every ten years.', o: ['True', 'False'], a: 'True', why: '8,000 → 9,500 → 11,800 → 12,900.' },
      { id: 'b3u8-w053', k: 'mc', keepOrder: true, q: 'In 2020, at least 13,000 people lived in Las Flores.', o: ['True', 'False'], a: 'False', why: '12,900 es menos de 13,000.' }
    ]},
    { title: '3 · Reading: resumen de la gráfica A', note: 'Como en la plataforma: elige la palabra correcta. Las oraciones van en orden.', items: [
      { id: 'b3u8-w054', k: 'drop', keepOrder: true, q: 'From 1990 to 2020, men always got married ___ than women.', o: ['later', 'earlier'], a: 'later', why: 'Los hombres, siempre a mayor edad.' },
      { id: 'b3u8-w055', k: 'drop', keepOrder: true, q: 'Both groups ___ their age of first marriage', o: ['increased', 'decreased'], a: 'increased', why: 'La edad sube.' },
      { id: 'b3u8-w056', k: 'drop', keepOrder: true, q: 'by ___ five years.', o: ['at least', 'less than'], a: 'at least', why: 'Hombres +5.1, mujeres +6.3: cinco o más.' },
      { id: 'b3u8-w057', k: 'drop', keepOrder: true, q: 'In 1990, women got married at ___ 21.', o: ['just over', 'nearly'], a: 'just over', why: '21.1: un poquito más de 21.' },
      { id: 'b3u8-w058', k: 'drop', keepOrder: true, q: 'In 2000, men were ___ 25 when they got married.', o: ['roughly', 'exactly'], a: 'roughly', why: '25.4: más o menos 25.' },
      { id: 'b3u8-w059', k: 'drop', keepOrder: true, q: 'In 2010, women got married at ___ 24.', o: ['exactly', 'just over'], a: 'exactly', why: '24.0: exactamente 24.' },
      { id: 'b3u8-w060', k: 'drop', keepOrder: true, q: 'By 2020, men were getting married at ___ 30,', o: ['almost', 'at least'], a: 'almost', why: '29.3: casi 30.' },
      { id: 'b3u8-w061', k: 'drop', keepOrder: true, q: 'and women at ___ 27.', o: ['just over', 'less than'], a: 'just over', why: '27.4: un poco más de 27.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8C ---------- */
U.pages.push({
  id: 'b3u8-ewb-8c', lesson: 'eWorkbook', skill: '8C · Language', title: 'Como en tu eWorkbook: 8C',
  html: `<p class="lead">Usos del <i>-ing</i> y del infinitivo, el acento de la palabra y verbos de las relaciones, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: -ing o to + verbo', note: 'Como en la plataforma: elige la forma correcta.', items: [
      { id: 'b3u8-w062', k: 'mc', keepOrder: true, q: 'I was happy ___ my old classmate at the party.', o: ['to see', 'seeing'], a: 'to see', why: 'Después de un adjetivo: to + verbo.' },
      { id: 'b3u8-w063', k: 'mc', keepOrder: true, q: 'Before ___ to bed, I always read for a while.', o: ['to go', 'going'], a: 'going', why: 'Después de una preposición: -ing.' },
      { id: 'b3u8-w064', k: 'mc', keepOrder: true, q: 'She went to the store ___ some milk.', o: ['getting', 'to get'], a: 'to get', why: 'Para qué: to + verbo.' },
      { id: 'b3u8-w065', k: 'mc', keepOrder: true, q: '___ new people is easy for my brother.', o: ['To meet', 'Meeting'], a: 'Meeting', why: 'Como sujeto: -ing.' },
      { id: 'b3u8-w066', k: 'mc', keepOrder: true, q: "It's important ___ in touch with old friends.", o: ['staying', 'to stay'], a: 'to stay', why: 'Después de un adjetivo: to + verbo.' },
      { id: 'b3u8-w067', k: 'mc', keepOrder: true, q: 'Thanks for ___ me to your sister.', o: ['introducing', 'to introduce'], a: 'introducing', why: 'Después de for: -ing.' },
      { id: 'b3u8-w068', k: 'mc', keepOrder: true, q: 'It was difficult ___ a date for the party.', o: ['finding', 'to find'], a: 'to find', why: 'Después de un adjetivo: to + verbo.' },
      { id: 'b3u8-w069', k: 'mc', keepOrder: true, q: '___ to music helps me relax.', o: ['Listening', 'To listen'], a: 'Listening', why: 'Como sujeto: -ing.' },
      { id: 'b3u8-w070', k: 'mc', keepOrder: true, q: 'Not ___ enough sleep is bad for you.', o: ['to get', 'getting'], a: 'getting', why: 'Como sujeto: -ing (not va antes).' }
    ]},
    { title: '2 · Grammar: cada verbo dos veces', note: 'Como en la plataforma: usa cada verbo del cuadro dos veces: una con -ing y otra con to.', bank: ['buy', 'call', 'learn', 'meet', 'travel'], items: [
      { id: 'b3u8-w071', k: 'blank', q: 'I went to the mall ___ a present for my mom.', a: ['to buy'], why: 'Para qué: to buy.' },
      { id: 'b3u8-w072', k: 'blank', q: "I'm thinking about ___ a new phone.", a: ['buying'], why: 'Después de about: buying.' },
      { id: 'b3u8-w073', k: 'blank', q: '___ a new language takes time.', a: ['Learning'], why: 'Como sujeto: Learning.' },
      { id: 'b3u8-w074', k: 'blank', q: 'She was surprised ___ that he was married.', a: ['to learn'], why: 'Después de un adjetivo: to learn.' },
      { id: 'b3u8-w075', k: 'blank', q: 'Thanks for ___ me on my birthday!', a: ['calling'], why: 'Después de for: calling.' },
      { id: 'b3u8-w076', k: 'blank', q: 'He went outside ___ his girlfriend.', a: ['to call'], why: 'Para qué: to call.' },
      { id: 'b3u8-w077', k: 'blank', q: 'It was nice ___ your parents last weekend.', a: ['to meet'], why: 'Después de un adjetivo: to meet.' },
      { id: 'b3u8-w078', k: 'blank', q: '___ new people at parties makes me nervous.', a: ['Meeting'], why: 'Como sujeto: Meeting.' },
      { id: 'b3u8-w079', k: 'blank', q: '___ alone can be a great experience.', a: ['Traveling', 'Travelling'], show: 'Traveling', why: 'Como sujeto: Traveling.' },
      { id: 'b3u8-w080', k: 'blank', q: 'We saved money for two years ___ to Mexico.', a: ['to travel'], why: 'Para qué: to travel.' }
    ]},
    { title: '3 · Pronunciation: el acento de la palabra', note: 'Como en la plataforma: elige el patrón (O = sílaba fuerte, o = débil). Escucha y repite.', items: [
      { id: 'b3u8-w081', k: 'drop', keepOrder: true, say: 'neighbor', q: 'neighbor → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'O o', why: 'NEIGH-bor.' },
      { id: 'b3u8-w082', k: 'drop', keepOrder: true, say: 'divorce', q: 'divorce → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'o O', why: 'di-VORCE.' },
      { id: 'b3u8-w083', k: 'drop', keepOrder: true, say: 'together', q: 'together → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'o O o', why: 'to-GE-ther.' },
      { id: 'b3u8-w084', k: 'drop', keepOrder: true, say: 'difficult', q: 'difficult → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'O o o', why: 'DIF-fi-cult.' },
      { id: 'b3u8-w085', k: 'drop', keepOrder: true, say: 'appreciate', q: 'appreciate → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'o O o o', why: 'ap-PRE-ci-ate.' },
      { id: 'b3u8-w086', k: 'drop', keepOrder: true, say: 'relationship', q: 'relationship → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'o O o o', why: 're-LA-tion-ship.' },
      { id: 'b3u8-w087', k: 'drop', keepOrder: true, say: 'employer', q: 'employer → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'o O o', why: 'em-PLOY-er.' },
      { id: 'b3u8-w088', k: 'drop', keepOrder: true, say: 'cousin', q: 'cousin → ___', o: ['O o', 'o O', 'o O o', 'O o o', 'o O o o'], a: 'O o', why: 'COU-sin.' }
    ]},
    { title: '4 · Vocabulary: verbos de las relaciones', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b3u8-w089', k: 'mc', keepOrder: true, q: "I'd like to ___ her out to dinner.", o: ['ask', 'go', 'keep'], a: 'ask', why: 'ask someone out = invitar a salir.' },
      { id: 'b3u8-w090', k: 'mc', keepOrder: true, q: "They broke up last year, but now they're ___ back together.", o: ['getting', 'falling', 'making'], a: 'getting', why: 'get back together = volver.' },
      { id: 'b3u8-w091', k: 'mc', keepOrder: true, q: 'Are Ana and Luis ___ married in June?', o: ['making', 'getting', 'going'], a: 'getting', why: 'get married = casarse.' },
      { id: 'b3u8-w092', k: 'mc', keepOrder: true, q: 'Pedro and Clara went ___ together for two years.', o: ['on', 'in', 'out'], a: 'out', why: 'go out (together) = ser novios.' },
      { id: 'b3u8-w093', k: 'mc', keepOrder: true, q: "I'm going on a ___ with a girl from my English class.", o: ['date', 'marriage', 'wedding'], a: 'date', why: 'go on a date = tener una cita.' },
      { id: 'b3u8-w094', k: 'mc', keepOrder: true, q: 'We ___ friends on our first day of college.', o: ['became', 'got', 'went'], a: 'became', why: 'become friends = hacerse amigos.' }
    ]},
    { title: '5 · Vocabulary: completa', note: 'Como en la plataforma: escribe la palabra que falta.', items: [
      { id: 'b3u8-w095', k: 'blank', q: 'My best friend moved to Canada, but we stay in ___ online.', a: ['touch'], why: 'stay in touch = mantenerse en contacto.' },
      { id: 'b3u8-w096', k: 'blank', q: 'My grandparents ___ in love when they were eighteen.', a: ['fell'], why: 'fall in love → fell.' },
      { id: 'b3u8-w097', k: 'blank', q: 'Ana and I both love music and hiking. We ___ a lot in common.', a: ['have'], why: 'have a lot in common.' },
      { id: 'b3u8-w098', k: 'blank', q: 'Sergio and his girlfriend broke ___ last month.', a: ['up'], why: 'break up = terminar.' },
      { id: 'b3u8-w099', k: 'blank', q: "Our new neighbors seem nice. I'd like to ___ to know them.", a: ['get'], why: 'get to know = llegar a conocer.' },
      { id: 'b3u8-w100', k: 'blank', q: 'I get ___ really well with my cousins.', a: ['along'], why: 'get along with = llevarse bien.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8D ---------- */
U.pages.push({
  id: 'b3u8-ewb-8d', lesson: 'eWorkbook', skill: '8D · Skills', title: 'Como en tu eWorkbook: 8D',
  html: `<p class="lead">Carmen ayuda a Andrés con su mudanza. Las actividades 1 y 2 usan el mismo audio. La actividad 4 de la plataforma es responder con modestia con tus propias palabras: hazlo en voz alta o en tu cuaderno.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ¿qué frases usan?', note: 'Como en la plataforma: escucha. Andrés usa cuatro de estas frases. Numéralas 1–4 en el orden en que las oyes; elige – para las que no usa.', audio: { label: 'Carmen y Andrés', say: ["Hi, Andrés! I brought some boxes for your move.", "Thanks very much. I needed more boxes.", "And I can help you pack the kitchen on Saturday, if you want.", "Really? I really appreciate it. There's so much to do!", "No problem. Oh, and my brother has a truck. He can take your sofa to the new apartment.", "Wow, thanks a million! That's a big help.", "It's nothing, really. He's happy to help.", "And you made sandwiches, too? That's very kind of you.", "Oh, I'm glad you like them. They're really easy to make."] }, items: [
      { id: 'b3u8-w101', k: 'drop', keepOrder: true, q: 'Thanks. → ___', o: ['1', '2', '3', '4', '–'], a: '–', why: 'No la usa.' },
      { id: 'b3u8-w102', k: 'drop', keepOrder: true, q: "That's very kind of you. → ___", o: ['1', '2', '3', '4', '–'], a: '4', why: 'Por los sándwiches, al final.' },
      { id: 'b3u8-w103', k: 'drop', keepOrder: true, q: 'Thanks a lot. → ___', o: ['1', '2', '3', '4', '–'], a: '–', why: 'No la usa.' },
      { id: 'b3u8-w104', k: 'drop', keepOrder: true, q: 'Thanks very much. → ___', o: ['1', '2', '3', '4', '–'], a: '1', why: 'Por las cajas.' },
      { id: 'b3u8-w105', k: 'drop', keepOrder: true, q: "I can't thank you enough. → ___", o: ['1', '2', '3', '4', '–'], a: '–', why: 'No la usa.' },
      { id: 'b3u8-w106', k: 'drop', keepOrder: true, q: 'Thanks a million. → ___', o: ['1', '2', '3', '4', '–'], a: '3', why: 'Por el camión del hermano.' },
      { id: 'b3u8-w107', k: 'drop', keepOrder: true, q: 'Thank you so much. → ___', o: ['1', '2', '3', '4', '–'], a: '–', why: 'No la usa.' },
      { id: 'b3u8-w108', k: 'drop', keepOrder: true, q: 'I really appreciate it. → ___', o: ['1', '2', '3', '4', '–'], a: '2', why: 'Por la ayuda del sábado.' },
      { id: 'b3u8-w109', k: 'drop', keepOrder: true, q: "I'm so grateful to you. → ___", o: ['1', '2', '3', '4', '–'], a: '–', why: 'No la usa.' }
    ]},
    { title: '2 · Speaking: responder con modestia', note: 'Como en la plataforma: une cada respuesta con lo que hace.', items: [
      { id: 'b3u8-w110', k: 'match', pairs: [["Oh, I'm glad you like them.", 'saying you are pleased'], ["They're really easy to make.", "saying something isn't difficult"], ["It's nothing, really.", 'saying something is only a small thing']], why: 'Formas de responder con modestia.' },
      { id: 'b3u8-w111', k: 'match', pairs: [["Not at all. It'll be fun!", 'saying you would enjoy doing it'], ["Thanks, but it's not perfect. I made a lot of mistakes.", "saying it isn't as good as they think"]], why: 'Formas de responder con modestia.' }
    ]},
    { title: '3 · Speaking: ¿qué respondes?', note: 'Como en la plataforma: escucha a cinco personas y elige la respuesta más adecuada al tamaño del favor.', items: [
      { id: 'b3u8-w112', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué respondes?', say: "Here's the pen you wanted.", o: ['Thanks.', "I can't thank you enough."], a: 'Thanks.', why: 'Algo pequeño: Thanks.' },
      { id: 'b3u8-w113', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué respondes?', say: 'I found your wallet in the taxi. Here it is, with all your money!', o: ['Thanks.', "I can't thank you enough!"], a: "I can't thank you enough!", why: 'Un favor muy grande.' },
      { id: 'b3u8-w114', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué respondes?', say: 'Would you like some water?', o: ['Yes, thanks a lot.', "Yes. I'm so grateful to you."], a: 'Yes, thanks a lot.', why: 'Algo pequeño.' },
      { id: 'b3u8-w115', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué respondes?', say: "I've finished your report for you, so you can go home early.", o: ["Oh, that's very kind of you!", 'Thanks.'], a: "Oh, that's very kind of you!", why: 'Un favor especial.' },
      { id: 'b3u8-w116', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué respondes?', say: "Here, let me hold the door for you.", o: ['Thanks very much.', "I can't thank you enough."], a: 'Thanks very much.', why: 'Algo pequeño.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 8 ---------- */
U.pages.push({
  id: 'b3u8-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 8', title: 'Como en tu eWorkbook: Review 8',
  html: `<p class="lead">Ximena habla en un podcast de cómo conoció a su esposo. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha el podcast.', audio: { label: 'Podcast: From friends to partners', say: ["Hi, I'm Ximena, and today I want to talk about friendship and love. I met my husband, Rodrigo, at school when we were twelve. At first, we didn't get along at all. He thought I was bossy, and I thought he was rude!", "But in high school, we became good friends. We had a lot in common: we both loved music and hiking. After school, I went to college in Xela, and he went to the capital, but we stayed in touch.", "Five years later, we were both working in Guatemala City. We started meeting for coffee, and slowly, we fell in love. It didn't happen in one day. It took months.", "I think the best thing about falling in love with a friend is that you already know each other. When you go on a date with a stranger, you both try to look perfect. But Rodrigo already knew all my bad habits!", "A lot of people choose a partner because of how they look. But in my opinion, good looks aren't enough. What makes a good friend also makes a good partner: someone who listens, who's honest, and who makes you laugh."] }, items: [
      { id: 'b3u8-w117', k: 'mc', keepOrder: true, q: 'Ximena and Rodrigo got along well when they first met.', o: ['True', 'False'], a: 'False', why: '"we didn\'t get along at all".' },
      { id: 'b3u8-w118', k: 'mc', keepOrder: true, q: 'Two friends can fall in love.', o: ['True', 'False'], a: 'True', why: 'Es su historia.' },
      { id: 'b3u8-w119', k: 'mc', keepOrder: true, q: 'Ximena thinks a good friend can also be a good partner.', o: ['True', 'False'], a: 'True', why: '"What makes a good friend also makes a good partner".' }
    ]},
    { title: '2 · Listening: elige la opción correcta', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b3u8-w120', k: 'mc', q: 'Ximena met Rodrigo ___', o: ['at school.', 'in college.', 'at work.'], a: 'at school.', why: '"at school when we were twelve".' },
      { id: 'b3u8-w121', k: 'mc', q: 'When they went to different colleges, they ___', o: ['stayed in touch.', 'never spoke.', 'broke up.'], a: 'stayed in touch.', why: '"but we stayed in touch".' },
      { id: 'b3u8-w122', k: 'mc', q: 'In Guatemala City, they fell in love ___', o: ['slowly.', 'immediately.', 'on the first day.'], a: 'slowly.', why: '"It took months."' },
      { id: 'b3u8-w123', k: 'mc', q: 'On a date with a stranger, people often ___', o: ['try to look perfect.', 'are too honest.', 'talk about their bad habits.'], a: 'try to look perfect.', why: '"you both try to look perfect".' },
      { id: 'b3u8-w124', k: 'mc', q: 'When they started going out, Rodrigo ___', o: ['already knew her bad habits.', "didn't like her.", 'learned new things about her.'], a: 'already knew her bad habits.', why: '"Rodrigo already knew all my bad habits!"' },
      { id: 'b3u8-w125', k: 'mc', q: 'Many people choose a partner because of ___', o: ['how they look.', 'their honesty.', 'their jobs.'], a: 'how they look.', why: '"because of how they look".' },
      { id: 'b3u8-w126', k: 'mc', q: 'Ximena thinks good looks ___', o: ['are not enough.', 'are the most important thing.', 'are bad for a relationship.'], a: 'are not enough.', why: '"good looks aren\'t enough".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 8 (lectura) ---------- */
U.pages.push({
  id: 'b3u8-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 8', title: 'Como en tu eWorkbook: Review 8 (lectura)',
  html: `<p class="lead">Lee los cinco problemas (A–E) y los consejos de Elena y Marcos. Los números (1)–(5) son para la actividad 1.</p>
<div class="reading paras">
  <div class="rtitle">Ask Elena and Marcos</div>
  <p><span class="en" data-n="A"><i>"I started a new job three months ago, and nobody invites me to lunch. I eat alone at my desk every day."</i> Your (1) … are probably just busy. Why not invite one or two of them for a coffee? People usually say yes when someone asks.</span><span class="en" data-n="B"><i>"My (2) … never washes the dishes or takes out the trash. I do everything, and I'm tired of it!"</i> Talk to him calmly and suggest making a list of chores. If he doesn't agree, maybe it's time to find a new apartment.</span><span class="en" data-n="C"><i>"My husband's parents visit us every weekend, and they always criticize my cooking."</i> Lots of people have problems with their (3) … . Ask your husband to talk to them. And remember: you don't have to cook for them every weekend!</span><span class="en" data-n="D"><i>"My (4) … wants to get back together, but I'm not sure. We broke up because he never had time for me."</i> Ask yourself if anything has changed. If he still doesn't have time for you, the answer is no.</span><span class="en" data-n="E"><i>"I'm seventy and I live alone. My children live in another country, and I don't have any other (5) … here. I feel lonely."</i> Why not join a club or take a class? You'll meet new people and maybe make some great friends.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: completa con las palabras del cuadro', note: 'Como en la plataforma: hay tres palabras de más.', bank: ['boss', 'classmates', 'colleagues', 'ex-boyfriend', 'in-laws', 'relatives', 'roommate', 'stepbrother'], items: [
      { id: 'b3u8-w127', k: 'drop', keepOrder: true, q: '(1) Your ___ are probably just busy.', o: ['boss', 'classmates', 'colleagues', 'ex-boyfriend', 'in-laws', 'relatives', 'roommate', 'stepbrother'], a: 'colleagues', why: 'En el trabajo: colleagues.' },
      { id: 'b3u8-w128', k: 'drop', keepOrder: true, q: '(2) My ___ never washes the dishes.', o: ['boss', 'classmates', 'colleagues', 'ex-boyfriend', 'in-laws', 'relatives', 'roommate', 'stepbrother'], a: 'roommate', why: 'Comparten apartamento: roommate.' },
      { id: 'b3u8-w129', k: 'drop', keepOrder: true, q: '(3) problems with their ___', o: ['boss', 'classmates', 'colleagues', 'ex-boyfriend', 'in-laws', 'relatives', 'roommate', 'stepbrother'], a: 'in-laws', why: 'Los papás del esposo: in-laws.' },
      { id: 'b3u8-w130', k: 'drop', keepOrder: true, q: '(4) My ___ wants to get back together.', o: ['boss', 'classmates', 'colleagues', 'ex-boyfriend', 'in-laws', 'relatives', 'roommate', 'stepbrother'], a: 'ex-boyfriend', why: 'Terminaron: ex-boyfriend.' },
      { id: 'b3u8-w131', k: 'drop', keepOrder: true, q: "(5) I don't have any other ___ here.", o: ['boss', 'classmates', 'colleagues', 'ex-boyfriend', 'in-laws', 'relatives', 'roommate', 'stepbrother'], a: 'relatives', why: 'Familia: relatives.' }
    ]},
    { title: '2 · Reading: ¿qué problema?', note: 'Como en la plataforma: une cada consejo con un problema (A–E).', items: [
      { id: 'b3u8-w132', k: 'drop', keepOrder: true, q: 'Join a group where you can meet people. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'E', why: '"join a club or take a class".' },
      { id: 'b3u8-w133', k: 'drop', keepOrder: true, q: 'Ask your partner to help you. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'C', why: '"Ask your husband to talk to them."' },
      { id: 'b3u8-w134', k: 'drop', keepOrder: true, q: 'Think about why the relationship ended. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'D', why: '"Ask yourself if anything has changed."' },
      { id: 'b3u8-w135', k: 'drop', keepOrder: true, q: 'Invite people to do something with you. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'A', why: '"invite one or two of them for a coffee".' },
      { id: 'b3u8-w136', k: 'drop', keepOrder: true, q: 'Organize the housework. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'B', why: '"a list of chores".' },
      { id: 'b3u8-w137', k: 'drop', keepOrder: true, q: "You don't have to do what they expect every week. → ___", o: ['A', 'B', 'C', 'D', 'E'], a: 'C', why: '"you don\'t have to cook for them every weekend".' },
      { id: 'b3u8-w138', k: 'drop', keepOrder: true, q: 'Maybe you need to move. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'B', why: '"find a new apartment".' },
      { id: 'b3u8-w139', k: 'drop', keepOrder: true, q: "They probably aren't unfriendly, just busy. → ___", o: ['A', 'B', 'C', 'D', 'E'], a: 'A', why: '"are probably just busy".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u8-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.66 · 8A</td><td>1, 3</td><td>relaciones; el texto de los papás en el trabajo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.105 · Vocabulary practice 8A</td><td>1, 2</td><td>relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.67 · 8A</td><td>5A, 5B, 7A, 8</td><td>who, that, where</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.90 · Grammar practice</td><td>1, 2, 3</td><td>oraciones de relativo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.68–69 · 8B</td><td>2, 3A, 3B, 4, 5, 7</td><td>interpretar datos; cantidades aproximadas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.70 · 8C</td><td>1, 2A, 2B</td><td>la pareja a distancia; verbos de relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.105 · Vocabulary practice 8C</td><td>1, 2</td><td>verbos de relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.71 · 8C</td><td>3, 4, 6A, 7</td><td>-ing o infinitivo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.91 · Grammar practice</td><td>1, 2, 3</td><td>-ing o infinitivo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.72–73 · 8D</td><td>3B, 4, 7, 8</td><td>dar las gracias; responder con modestia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.73 · 8D</td><td>9A</td><td>preparar una conversación</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.164 · 8A</td><td>todos</td><td>relativo; relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.165 · 8B</td><td>todos</td><td>interpretar gráficas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.166 · 8C</td><td>todos</td><td>-ing o infinitivo; verbos de relaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.167 · 8D</td><td>los que no son de audio</td><td>dar las gracias</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.74–75</td><td>Review and Practice 7–8</td><td>repaso de las unidades 7 y 8</td><td><span class="prio p2">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.168–169</td><td>Review and Practice 8</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al terminar</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.72–73, ejercicios 2, 3A, 5 y 6 (Learning Curve, pistas 8.10 y 8.12).</li>
  <li><b>Communication practice</b> (SB p.110 y p.115: 8A, 8C y 8D) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso de las unidades 7 y 8 ---------- */
U.pages.push({
  id: 'b3u8-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 7 y 8',
  html: `
<p class="lead">El repaso del libro está en SB p.74–75. Aquí tienes ejercicios propios que mezclan las unidades 7 y 8, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.75)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. ¿Cuál NO es correcta?', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b3u8-rp01', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['She enjoys to cook for her friends.', 'She enjoys cooking for her friends.', 'She loves cooking for her friends.'], a: 'She enjoys to cook for her friends.', why: 'enjoy + -ing.' },
      { id: 'b3u8-rp02', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['My brother is engineer.', 'My brother is an engineer.', 'My brother works as an engineer.'], a: 'My brother is engineer.', why: 'Con trabajos: a/an.' },
      { id: 'b3u8-rp03', k: 'mc', instr: '¿Cuál NO es correcta?', o: ["That's the store where I bought my shoes there.", "That's the store where I bought my shoes.", "That's the store that sells cheap shoes."], a: "That's the store where I bought my shoes there.", why: 'where ya dice el lugar: sobra there.' },
      { id: 'b3u8-rp04', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['I saved money for buy a car.', 'I saved money to buy a car.', 'I saved money because I wanted a car.'], a: 'I saved money for buy a car.', why: 'Para qué: to + verbo.' }
    ]},
    { title: 'B. Completa', items: [
      { id: 'b3u8-rp05', k: 'blank', q: 'We spent the afternoon ___ (sweep) the patio.', a: ['sweeping'], why: 'spend (time) + -ing.' },
      { id: 'b3u8-rp06', k: 'blank', q: 'Have you ever been ___ a blind date?', a: ['on'], why: 'go on a date → been on a date.' },
      { id: 'b3u8-rp07', k: 'blank', q: 'Can you take ___ the trash before you leave?', a: ['out'], why: 'take out the trash.' },
      { id: 'b3u8-rp08', k: 'blank', q: 'My grandparents met fifty years ago and fell in ___ very quickly.', a: ['love'], why: 'fall in love.' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b3u8-rp09', k: 'mc', q: 'neighbor · roommate · stranger · cushion', o: ['cushion', 'neighbor', 'roommate', 'stranger'], a: 'cushion', why: 'cushion es un objeto; los otros, personas.' },
      { id: 'b3u8-rp10', k: 'mc', q: 'dust · mop · vacuum · stylish', o: ['stylish', 'dust', 'mop', 'vacuum'], a: 'stylish', why: 'stylish es un adjetivo de la ropa; los otros, tareas.' },
      { id: 'b3u8-rp11', k: 'mc', q: 'around · roughly · about · at least', o: ['at least', 'around', 'roughly', 'about'], a: 'at least', why: 'at least = igual o más; los otros = más o menos.' },
      { id: 'b3u8-rp12', k: 'mc', q: "Thanks a million. · I can't thank you enough. · I'm so grateful to you. · It was a pleasure.", o: ['It was a pleasure.', 'Thanks a million.', "I can't thank you enough.", "I'm so grateful to you."], a: 'It was a pleasure.', why: 'Es para responder; las otras dan las gracias.' }
    ]}
  ],
  checklist: [
    '7A · Nombro cinco cosas de la cocina.',
    '7A · Nombro cinco verbos que van con -ing.',
    '7B · Nombro cinco tareas del hogar que hago.',
    '7C · Escribo una oración con a/an y otra con the.',
    '7C · Describo dos prendas que llevo puestas.',
    '7D · Describo algo con tres adjetivos en el orden correcto.',
    '8A · Nombro cinco personas y digo qué son para mí.',
    '8A · Escribo tres oraciones con who, that y where.',
    '8B · Escribo tres oraciones con roughly, at least y almost.',
    '8C · Escribo una oración con el infinitivo.',
    '8D · Digo tres frases para dar las gracias.',
    '8D · Digo una frase para responder con modestia.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u8-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Personas</b></td><td>relative · in-laws · colleague · employer ≠ employee · roommate · stranger · bride · groom</td></tr>
    <tr><td><b>Relativo</b></td><td>who / that (personas) · that (cosas) · where (lugares) · the cake (that) my mom made</td></tr>
    <tr><td><b>Gráficas</b></td><td>título · clave · ejes → texto y gráfica juntos</td></tr>
    <tr><td><b>Cantidades</b></td><td>around · about · roughly · just over · at least · nearly · almost</td></tr>
    <tr><td><b>Relaciones</b></td><td>get to know · get along with · ask out · fall in love with · get married to · break up · stay in touch</td></tr>
    <tr><td><b>-ing</b></td><td>después de preposición · como sujeto · for + -ing (para qué sirve)</td></tr>
    <tr><td><b>Infinitivo</b></td><td>después de adjetivo · para qué haces algo · not to</td></tr>
    <tr><td><b>Gracias</b></td><td>Thanks a lot · That's very kind of you · Thanks a million · I can't thank you enough</td></tr>
    <tr><td><b>Modestia</b></td><td>No problem · It was a pleasure · You're welcome</td></tr>
  </tbody>
</table></div>
<h3>¡Terminaste el Libro 3!</h3>
<p>Antes de seguir, haz el repaso de las unidades 7 y 8 (la sección anterior y SB p.74–75), y consulta la lista de verbos irregulares de la sección siguiente cuando la necesites. El siguiente libro del estante es el Libro 4, <i>Personal Best Level 4</i> (nivel B1+).</p>`,
  checklist: [
    'Nombro a las personas de mi vida: familia, trabajo, estudio y casa.',
    'Uso who, that y where para decir de quién, de qué o de dónde hablo.',
    'Sé cuándo puedo quitar that y no repito el pronombre.',
    'Leo una gráfica (título, clave y ejes) y la relaciono con el texto.',
    'Uso around, roughly, just over, at least, nearly y almost.',
    'Cuento la historia de una pareja con los verbos de las relaciones.',
    'Uso -ing después de preposiciones y como sujeto.',
    'Uso el infinitivo después de adjetivos y para decir para qué hago algo.',
    'Doy las gracias según el tamaño del favor.',
    'Respondo con modestia a un gracias, una felicitación o un cumplido.'
  ]
});

/* ---------- Apéndice: verbos irregulares ---------- */
U.pages.push({
  id: 'b3-irregulares', lesson: 'Apéndice', skill: 'SB p.119', title: 'Lista de verbos irregulares',
  html: `
<p class="lead">Es la lista de SB p.119. Tiene los mismos 58 verbos que el Libro 2, más <b>dream</b> y <b>learn</b>. En inglés americano lo más común es la forma regular: <i>dreamed, learned</i>.</p>
<div class="note imp"><div class="nt">En este libro usaste las tres columnas</div><p><b>Past simple</b> para el pasado (<span class="en">She broke up with him.</span>) y <b>past participle</b> para el presente perfecto (Libro 3, 2A), el pasado perfecto (Libro 3, 6A) y la pasiva (Libro 3, 5C): <span class="en">The bridge was built in 1950.</span></p></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>be</td><td><span class="en">was, were</span></td><td><span class="en">been</span></td><td>ser, estar</td></tr>
    <tr><td>become</td><td><span class="en">became</span></td><td><span class="en">become</span></td><td>llegar a ser</td></tr>
    <tr><td>begin</td><td><span class="en">began</span></td><td><span class="en">begun</span></td><td>empezar</td></tr>
    <tr><td>bite</td><td><span class="en">bit</span></td><td><span class="en">bitten</span></td><td>morder</td></tr>
    <tr><td>break</td><td><span class="en">broke</span></td><td><span class="en">broken</span></td><td>romper</td></tr>
    <tr><td>bring</td><td><span class="en">brought</span></td><td><span class="en">brought</span></td><td>traer</td></tr>
    <tr><td>build</td><td><span class="en">built</span></td><td><span class="en">built</span></td><td>construir</td></tr>
    <tr><td>buy</td><td><span class="en">bought</span></td><td><span class="en">bought</span></td><td>comprar</td></tr>
    <tr><td>choose</td><td><span class="en">chose</span></td><td><span class="en">chosen</span></td><td>elegir</td></tr>
    <tr><td>come</td><td><span class="en">came</span></td><td><span class="en">come</span></td><td>venir</td></tr>
    <tr><td>cost</td><td><span class="en">cost</span></td><td><span class="en">cost</span></td><td>costar</td></tr>
    <tr><td>do</td><td><span class="en">did</span></td><td><span class="en">done</span></td><td>hacer</td></tr>
    <tr><td>dream</td><td><span class="en">dreamed / dreamt</span></td><td><span class="en">dreamed / dreamt</span></td><td>soñar</td></tr>
    <tr><td>forbid</td><td><span class="en">forbade</span></td><td><span class="en">forbidden</span></td><td>prohibir</td></tr>
    <tr><td>forget</td><td><span class="en">forgot</span></td><td><span class="en">forgotten</span></td><td>olvidar</td></tr>
    <tr><td>forgive</td><td><span class="en">forgave</span></td><td><span class="en">forgiven</span></td><td>perdonar</td></tr>
    <tr><td>get</td><td><span class="en">got</span></td><td><span class="en">gotten</span></td><td>conseguir, llegar</td></tr>
    <tr><td>give</td><td><span class="en">gave</span></td><td><span class="en">given</span></td><td>dar</td></tr>
    <tr><td>go</td><td><span class="en">went</span></td><td><span class="en">gone</span></td><td>ir</td></tr>
    <tr><td>grow</td><td><span class="en">grew</span></td><td><span class="en">grown</span></td><td>crecer, cultivar</td></tr>
    <tr><td>have</td><td><span class="en">had</span></td><td><span class="en">had</span></td><td>tener</td></tr>
    <tr><td>hear</td><td><span class="en">heard</span></td><td><span class="en">heard</span></td><td>oír</td></tr>
    <tr><td>hide</td><td><span class="en">hid</span></td><td><span class="en">hidden</span></td><td>esconder</td></tr>
    <tr><td>hold</td><td><span class="en">held</span></td><td><span class="en">held</span></td><td>sostener</td></tr>
    <tr><td>keep</td><td><span class="en">kept</span></td><td><span class="en">kept</span></td><td>guardar</td></tr>
    <tr><td>know</td><td><span class="en">knew</span></td><td><span class="en">known</span></td><td>saber, conocer</td></tr>
    <tr><td>learn</td><td><span class="en">learned</span></td><td><span class="en">learned</span></td><td>aprender</td></tr>
    <tr><td>leave</td><td><span class="en">left</span></td><td><span class="en">left</span></td><td>salir, dejar</td></tr>
    <tr><td>let</td><td><span class="en">let</span></td><td><span class="en">let</span></td><td>dejar, permitir</td></tr>
    <tr><td>lose</td><td><span class="en">lost</span></td><td><span class="en">lost</span></td><td>perder</td></tr>
    <tr><td>make</td><td><span class="en">made</span></td><td><span class="en">made</span></td><td>hacer, preparar</td></tr>
    <tr><td>meet</td><td><span class="en">met</span></td><td><span class="en">met</span></td><td>conocer, reunirse</td></tr>
    <tr><td>pay</td><td><span class="en">paid</span></td><td><span class="en">paid</span></td><td>pagar</td></tr>
    <tr><td>put</td><td><span class="en">put</span></td><td><span class="en">put</span></td><td>poner</td></tr>
    <tr><td>read</td><td><span class="en" data-say="red">read</span></td><td><span class="en" data-say="red">read</span></td><td>leer (el pasado suena "red")</td></tr>
    <tr><td>ride</td><td><span class="en">rode</span></td><td><span class="en">ridden</span></td><td>andar en (bici, caballo)</td></tr>
    <tr><td>ring</td><td><span class="en">rang</span></td><td><span class="en">rung</span></td><td>sonar, llamar</td></tr>
    <tr><td>rise</td><td><span class="en">rose</span></td><td><span class="en">risen</span></td><td>subir, salir (el sol)</td></tr>
    <tr><td>run</td><td><span class="en">ran</span></td><td><span class="en">run</span></td><td>correr</td></tr>
    <tr><td>say</td><td><span class="en">said</span></td><td><span class="en">said</span></td><td>decir</td></tr>
    <tr><td>see</td><td><span class="en">saw</span></td><td><span class="en">seen</span></td><td>ver</td></tr>
    <tr><td>sell</td><td><span class="en">sold</span></td><td><span class="en">sold</span></td><td>vender</td></tr>
    <tr><td>send</td><td><span class="en">sent</span></td><td><span class="en">sent</span></td><td>enviar</td></tr>
    <tr><td>sleep</td><td><span class="en">slept</span></td><td><span class="en">slept</span></td><td>dormir</td></tr>
    <tr><td>speak</td><td><span class="en">spoke</span></td><td><span class="en">spoken</span></td><td>hablar</td></tr>
    <tr><td>spend</td><td><span class="en">spent</span></td><td><span class="en">spent</span></td><td>gastar, pasar (tiempo)</td></tr>
    <tr><td>stand</td><td><span class="en">stood</span></td><td><span class="en">stood</span></td><td>estar de pie</td></tr>
    <tr><td>steal</td><td><span class="en">stole</span></td><td><span class="en">stolen</span></td><td>robar</td></tr>
    <tr><td>stick</td><td><span class="en">stuck</span></td><td><span class="en">stuck</span></td><td>pegar</td></tr>
    <tr><td>swim</td><td><span class="en">swam</span></td><td><span class="en">swum</span></td><td>nadar</td></tr>
    <tr><td>take</td><td><span class="en">took</span></td><td><span class="en">taken</span></td><td>tomar, llevar</td></tr>
    <tr><td>teach</td><td><span class="en">taught</span></td><td><span class="en">taught</span></td><td>enseñar</td></tr>
    <tr><td>tell</td><td><span class="en">told</span></td><td><span class="en">told</span></td><td>contar, decir</td></tr>
    <tr><td>think</td><td><span class="en">thought</span></td><td><span class="en">thought</span></td><td>pensar</td></tr>
    <tr><td>throw</td><td><span class="en">threw</span></td><td><span class="en">thrown</span></td><td>lanzar, tirar</td></tr>
    <tr><td>understand</td><td><span class="en">understood</span></td><td><span class="en">understood</span></td><td>entender</td></tr>
    <tr><td>wake</td><td><span class="en">woke</span></td><td><span class="en">woken</span></td><td>despertar(se)</td></tr>
    <tr><td>wear</td><td><span class="en">wore</span></td><td><span class="en">worn</span></td><td>llevar puesto</td></tr>
    <tr><td>win</td><td><span class="en">won</span></td><td><span class="en">won</span></td><td>ganar</td></tr>
    <tr><td>write</td><td><span class="en">wrote</span></td><td><span class="en">written</span></td><td>escribir</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Cómo estudiarla</div><p>Escoge cinco verbos al día y di una oración con cada columna: <span class="en">I usually sleep eight hours. Last night I slept six. I've never slept in a tent.</span></p></div>`
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
