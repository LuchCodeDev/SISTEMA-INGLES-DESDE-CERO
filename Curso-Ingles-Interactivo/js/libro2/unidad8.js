/* =========================================================
   Libro 2 · Unidad 8 · The working world
   Student's Book p.66–73 (Review 7–8: p.74–75) · Workbook p.164–169
   + Apéndice: verbos irregulares (SB p.119)
   ========================================================= */
(function(){
var U = { n: 8, title: 'The working world', es: 'El mundo del trabajo', color: '#FF8A3D', sb: 'p.66–75', wb: 'p.164–169', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u8-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">La última unidad del Libro 2 trata del trabajo: hacer predicciones sobre el futuro, hablar de tus planes y citas, buscar trabajo, entender a qué se refiere cada pronombre en un texto, y hablar por teléfono aunque no entiendas todo a la primera.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li><i>will, may</i> y <i>might</i> para predicciones</li><li><i>be going to</i> y presente continuo para el futuro</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Trabajos (2)</li><li>Frases sobre el trabajo</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>want</i> y <i>won't</i></li><li><i>going to</i> y <i>want to</i> rápidos</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Leer rápido (skimming)</li><li>¿A qué se refiere el pronombre?</li><li>Hablar por teléfono</li><li>Resolver dificultades</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">8A</span><span class="lt"><b>The future of work</b><span>El futuro del trabajo</span></span><span class="lp">SB p.66</span></div>
    <div class="lesson"><span class="lc">8B</span><span class="lt"><b>I'm so bored!</b><span>¡Estoy tan aburrido!</span></span><span class="lp">SB p.68</span></div>
    <div class="lesson"><span class="lc">8C</span><span class="lt"><b>The secret boss</b><span>La jefa secreta</span></span><span class="lp">SB p.70</span></div>
    <div class="lesson"><span class="lc">8D</span><span class="lt"><b>Can I leave a message?</b><span>¿Puedo dejar un mensaje?</span></span><span class="lp">SB p.72</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Trabajos</b> (Libro 1, 2A) y <b>adverbios de probabilidad</b> como <i>probably</i> y <i>definitely</i> (Libro 2, 3B).</li>
      <li><b>Skimming</b> (Libro 1, 7B), <b>oraciones temáticas</b> (Libro 1, 6D) y <b>pronombres</b> (Libro 1, 4D y 7B).</li>
      <li><b>be going to</b> (Libro 2, 3C) y el <b>presente continuo</b> (Libro 1, 4C).</li>
      <li><b>Deletrear</b> (Libro 1, 1D) y <b>confirmar información</b> (Libro 2, 3D).</li>
    </ul>
  </div>`
});

/* ---------- 8A Trabajos (2) ---------- */
U.pages.push({
  id: 'b2u8-trabajos', lesson: '8A', skill: 'Vocabulario', title: 'Trabajos (2)',
  html: `
<p class="lead">En 8A lees sobre los trabajos que podrían hacer las máquinas en el futuro (SB p.66). Muchos trabajos ya los conoces (Libro 1, 2A): <i>lawyer, accountant, receptionist, waiter, hairdresser, police officer, tour guide, flight attendant</i>. Vocabulary practice (SB p.105) agrega estos:</p>
<div class="vgrid">
  <div class="vcard"><span class="en">surgeon</span><span class="es">cirujano</span></div>
  <div class="vcard"><span class="en">firefighter</span><span class="es">bombero</span></div>
  <div class="vcard"><span class="en">scientist</span><span class="es">científico</span></div>
  <div class="vcard"><span class="en">journalist</span><span class="es">periodista</span></div>
  <div class="vcard"><span class="en">model</span><span class="es">modelo</span></div>
  <div class="vcard"><span class="en">salesperson</span><span class="es">vendedor</span></div>
  <div class="vcard"><span class="en">farmer</span><span class="es">agricultor</span></div>
</div>
<h3>Trabajos de dos palabras (SB p.105, ejercicio 2)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">fashion designer</span><span class="es">diseñador de modas</span></div>
  <div class="vcard"><span class="en">movie director</span><span class="es">director de cine</span></div>
  <div class="vcard"><span class="en">soccer coach</span><span class="es">entrenador de fútbol</span></div>
  <div class="vcard"><span class="en">security guard</span><span class="es">guardia de seguridad</span></div>
  <div class="vcard"><span class="en">news reporter</span><span class="es">reportero de noticias</span></div>
  <div class="vcard"><span class="en">travel agent</span><span class="es">agente de viajes</span></div>
</div>
<ul class="ex-list">
  <li><span class="en">My cousin is a firefighter in Escuintla.</span><span class="es">Mi primo es bombero en Escuintla.</span></li>
  <li><span class="en">The travel agent found us a cheap flight to Cancún.</span><span class="es">El agente de viajes nos encontró un vuelo barato a Cancún.</span></li>
</ul>`
});

/* ---------- 8A Predicciones ---------- */
U.pages.push({
  id: 'b2u8-predicciones', lesson: '8A', skill: 'Gramática', title: '<i>will, may</i> y <i>might</i> para predicciones',
  html: `
<p class="lead">Para decir lo que crees que va a pasar usas <b>will</b>, <b>may</b> o <b>might</b> + verbo base (cuadro Grammar de SB p.67 y Grammar practice p.90). Cambia qué tan seguro estás:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Qué tan seguro</th><th>Forma</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Seguro o muy probable</td><td><b>will</b> ('ll)</td><td><span class="en">Prices will go up next year.</span></td></tr>
    <tr><td>Posible</td><td><b>may / might</b></td><td><span class="en">I may change jobs.</span><br><span class="en">It might be cold tonight.</span></td></tr>
    <tr><td>Muy poco probable</td><td><b>won't</b> (will not)</td><td><span class="en">Robots won't replace teachers.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">probably (cuadro Look!)</div>
  <p>Va <b>después de will</b> y <b>antes de won't</b> (Libro 2, 3B):</p>
  <p><span class="en">She'll probably get the job.</span> · <span class="en">She probably won't get the job.</span></p>
</div>
<div class="note imp"><div class="nt">Detalles de Grammar practice (SB p.90)</div>
  <ul>
    <li><b>may</b> y <b>might</b> significan lo mismo. Negativo: <i>may not, might not</i>.</li>
    <li>No se usan para hacer preguntas: <span class="en">Will the bus be late?</span> (no "Might the bus be late?"). Sí para responder: <span class="en">It might.</span></li>
    <li>Con <b>I think / I don't think</b>: <span class="en">I don't think it'll rain.</span> (no "I think it won't rain").</li>
  </ul>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>It will to rain tomorrow.</span></span><span class="right">It will rain tomorrow.</span></div>
  <div class="pair"><span class="wrong"><span>She might comes later.</span></span><span class="right">She might come later.</span></div>
</div>
<h3>Pronunciación: want y won't (SB p.67, ejercicio 5)</h3>
<p><b>want</b> suena con "a" abierta ("uánt"); <b>won't</b> suena con "ou" ("uóunt"). Si los confundes, cambias el sentido:</p>
<ul class="ex-list">
  <li><span class="en">I want to work here.</span><span class="es">Quiero trabajar aquí.</span></li>
  <li><span class="en">I won't work here.</span><span class="es">No voy a trabajar aquí.</span></li>
</ul>`
});

/* ---------- 8B Skimming y pronombres ---------- */
U.pages.push({
  id: 'b2u8-skimming', lesson: '8B', skill: 'Lectura', title: 'Skimming y la referencia de los pronombres',
  html: `
<p class="lead">En 8B lees por qué aburrirse a veces es bueno (SB p.68–69). Leer rápido (skimming) es <b>repaso</b> del Libro 1 (7B). El cuadro Skill lo resume:</p>
<ol>
  <li>Mira el <b>título, las imágenes y los subtítulos</b> y predice de qué trata.</li>
  <li>Lee con cuidado la <b>primera oración</b> de cada párrafo: es la <b>oración temática</b> (Libro 1, 6D).</li>
  <li>Junta las ideas de todas las oraciones temáticas para entender el texto completo.</li>
</ol>
<h3>Text builder: ¿a qué se refiere? (SB p.68)</h3>
<p>Usamos pronombres (<i>it, they, them, she, him</i>) y adjetivos posesivos (<i>their, his, her</i>) para no repetir sustantivos. Al leer, busca hacia atrás a qué sustantivo se refieren.</p>
<ul class="ex-list">
  <li><span class="en">I bought a new laptop. It was expensive.</span><span class="es">it = the laptop</span></li>
  <li><span class="en">My boss called the workers and thanked them.</span><span class="es">them = the workers</span></li>
</ul>
<h3>Practica: lee rápido las oraciones resaltadas</h3>
<div class="reading paras">
  <div class="rtitle">Working from home</div>
  <p><span class="en" data-n="1"><span class="hl-oc">More and more people are working from home these days.</span> Companies like it because they don't need big offices. Workers like it, too, because they don't have to travel every day.</span><span class="en" data-n="2"><span class="hl-oc">But working from home isn't always easy.</span> My friend Daniela is a translator, and she works in her small apartment in Mixco. Her children are often at home, and they make a lot of noise. Sometimes she can't concentrate.</span><span class="en" data-n="3"><span class="hl-oc">There are some simple ways to make it better.</span> Daniela now has a small office in her bedroom, and she starts work at seven, before her children wake up. She says it changed her life.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Comprueba', items: [
      { id: 'b2u8-r1', k: 'mc', q: 'What is the main idea of the text?', o: ['Working from home is popular, but it can be difficult.', 'Daniela wants a new job.', 'Companies need bigger offices.'], a: 'Working from home is popular, but it can be difficult.', why: 'Las tres oraciones temáticas juntas dicen eso.' },
      { id: 'b2u8-r2', k: 'mc', q: 'Párrafo 1: "Companies like it". it =', o: ['working from home', 'a big office', 'travel'], a: 'working from home', why: 'Se refiere a la idea anterior: working from home.' },
      { id: 'b2u8-r3', k: 'mc', q: 'Párrafo 2: "they make a lot of noise". they =', o: ['her children', 'the workers', 'the companies'], a: 'her children', why: 'El sustantivo anterior es "Her children".' },
      { id: 'b2u8-r4', k: 'mc', q: 'Párrafo 3: "She says it changed her life". She =', o: ['Daniela', 'the boss', 'her daughter'], a: 'Daniela', why: 'La persona de la que habla el párrafo es Daniela.' }
    ]}
  ]
});

/* ---------- 8C Futuro: planes y citas ---------- */
U.pages.push({
  id: 'b2u8-futuro', lesson: '8C', skill: 'Gramática', title: '<i>be going to</i> y presente continuo para el futuro',
  html: `
<p class="lead">En 8C, la directora de una cadena de restaurantes trabaja en secreto como empleada (SB p.70). <i>be going to</i> ya lo conoces (Libro 2, 3C). Lo nuevo del cuadro Grammar (SB p.70) y Grammar practice (p.91) es usar el <b>presente continuo para el futuro</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Uso</th><th>Forma</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>Planes</b> (decidiste hacerlo)</td><td>be going to</td><td><span class="en">I'm going to study accounting next year.</span></td></tr>
    <tr><td><b>Citas o arreglos</b> con hora y lugar fijos</td><td>presente continuo</td><td><span class="en">We're meeting the manager at ten tomorrow.</span><br><span class="en">What are you doing on Saturday?</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">El cuadro Look!</div><p>Con los arreglos también puedes usar <i>be going to</i>: <span class="en">We're going to meet the manager at ten tomorrow.</span></p></div>
<h3>Expresiones de futuro (SB p.91)</h3>
<p>tonight · tomorrow · the day after tomorrow (pasado mañana) · next week / month / year · in two weeks' time (dentro de dos semanas)</p>
<div class="note err"><div class="nt">El presente simple no sirve para tus planes</div>
  <div class="pair"><span class="wrong"><span>What do you do tonight?</span></span><span class="right">What are you doing tonight?</span></div>
</div>
<h3>Pronunciación (SB p.70, ejercicio 4)</h3>
<p>Al hablar rápido, <b>going to</b> suena "góna" y <b>want to</b> suena "uána". Escúchalo:</p>
<ul class="ex-list">
  <li><span class="en">I'm going to call you later.</span><span class="es">Te voy a llamar más tarde.</span></li>
  <li><span class="en">Do you want to come with us?</span><span class="es">¿Quieres venir con nosotros?</span></li>
</ul>`
});

/* ---------- 8C Frases sobre el trabajo ---------- */
U.pages.push({
  id: 'b2u8-frases', lesson: '8C', skill: 'Vocabulario', title: 'Frases sobre el trabajo',
  html: `
<p class="lead">Vocabulary practice (SB p.106) sigue el camino de buscar trabajo, de principio a fin:</p>
<ol>
  <li><span class="en">see a job ad</span> ver un anuncio de trabajo</li>
  <li><span class="en">write a résumé</span> escribir un currículum</li>
  <li><span class="en">apply for a job</span> solicitar un trabajo</li>
  <li><span class="en">have an interview</span> tener una entrevista</li>
  <li><span class="en">get a job offer</span> recibir una oferta de trabajo</li>
  <li><span class="en">agree on a salary</span> acordar un salario</li>
  <li><span class="en">start work</span> empezar a trabajar</li>
  <li><span class="en">get a pay raise</span> recibir un aumento</li>
  <li><span class="en">get a promotion</span> recibir un ascenso</li>
  <li><span class="en">quit a job</span> renunciar a un trabajo</li>
</ol>
<h3>Más expresiones (SB p.106, ejercicio 3)</h3>
<div class="gloss">
  <span><b>send a résumé / an application form</b> enviar un currículum / una solicitud</span>
  <span><b>have a degree in…</b> tener un título en…</span>
  <span><b>take a training course</b> tomar un curso de capacitación</span>
  <span><b>be interested in a career in…</b> interesarse en una carrera en…</span>
  <span><b>work as an intern</b> trabajar como pasante</span>
  <span><b>go for an interview</b> ir a una entrevista</span>
</div>
<div class="note err"><div class="nt">Cuidado</div>
  <div class="pair"><span class="wrong"><span>I applied to a job.</span></span><span class="right">I applied for a job.</span></div>
  <p><b>career</b> es tu vida profesional; "la carrera" de la universidad es <i>degree</i> o <i>major</i>.</p>
</div>`
});

/* ---------- 8D Hablar por teléfono ---------- */
U.pages.push({
  id: 'b2u8-telefono', lesson: '8D', skill: 'Habla', title: 'Hablar por teléfono',
  html: `
<p class="lead">En 8D, Penny tiene muchos problemas para hacer una videollamada (SB p.72). El Conversation builder (SB p.72) da las frases de quien llama y de quien contesta.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Quien llama</th><th>Quien contesta</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Hello, this is Rubén.</span></td><td><span class="en">Good morning, Maya Insurance. How can I help you?</span></td></tr>
    <tr><td><span class="en">Could I speak to Ms. Pérez?</span></td><td><span class="en">Hello, this is Laura speaking.</span></td></tr>
    <tr><td><span class="en">Can you tell her that I called?</span></td><td><span class="en">I'm afraid she's not available at the moment.</span></td></tr>
    <tr><td><span class="en">Could you ask her to call me back, please?</span></td><td><span class="en">Can I take a message?</span></td></tr>
    <tr><td><span class="en">Thank you, goodbye.</span></td><td><span class="en">I think you have the wrong number.</span><br><span class="en">Thanks for calling.</span></td></tr>
  </tbody>
</table></div>
<div class="gloss">
  <span><b>call (someone) back</b> devolver la llamada</span>
  <span><b>take a message</b> tomar un recado</span>
  <span><b>leave a message</b> dejar un recado</span>
  <span><b>the wrong number</b> número equivocado</span>
</div>`
});

/* ---------- 8D Resolver dificultades ---------- */
U.pages.push({
  id: 'b2u8-dificultades', lesson: '8D', skill: 'Habla', title: 'Resolver dificultades',
  html: `
<p class="lead">El cuadro Skill de 8D (SB p.73): por teléfono es difícil entender. Pide con cortesía que <b>hablen más fuerte o repitan</b>, que <b>deletreen</b> las palabras difíciles, <b>repite</b> lo que dicen para confirmar y <b>acentúa</b> la palabra que quieres comprobar.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>No oíste algo</th><th>Quieres confirmar un dato</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I'm afraid I didn't catch that.</span><br><span class="en">Sorry, could you speak louder?</span><br><span class="en">Could you speak more slowly, please?</span><br><span class="en">Could you repeat that, please?</span></td><td><span class="en">Did you say Tuesday?</span><br><span class="en">And was that 15 or 50?</span><br><span class="en">Can you spell that for me, please?</span></td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · Libro 2, 3D</div><p><i>Did you say…?</i> ya lo usaste en el hotel. Aquí agregas el acento: dices más fuerte la parte que dudas: <span class="en">Did you say <b>Tuesday</b>?</span></p></div>
<h3>Una llamada con problemas</h3>
<div class="dialog" data-dlg="dlg-b2u8">
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">Good morning, Maya Insurance. How can I help you?</span><span class="es">Buenos días, Seguros Maya. ¿En qué puedo ayudarle?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Hello, this is Rubén López. Could I speak to Ms. Pérez, please?</span><span class="es">Hola, habla Rubén López. ¿Podría hablar con la señora Pérez?</span></span></div>
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">I'm afraid she's not available at the moment. Can I take a message?</span><span class="es">Lo siento, no está disponible en este momento. ¿Le dejo un recado?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes. Could you ask her to call me back, please?</span><span class="es">Sí. ¿Podría pedirle que me devuelva la llamada?</span></span></div>
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">Sorry, could you speak louder? It's very noisy here.</span><span class="es">Perdón, ¿podría hablar más fuerte? Hay mucho ruido aquí.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Of course. My number is 5520 3417.</span><span class="es">Claro. Mi número es 5520 3417.</span></span></div>
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">Did you say 5520 3470?</span><span class="es">¿Dijo 5520 3470?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">No, 3417. And my last name is López.</span><span class="es">No, 3417. Y mi apellido es López.</span></span></div>
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">Can you spell that for me, please?</span><span class="es">¿Me lo puede deletrear, por favor?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">L-O-P-E-Z.</span><span class="es">L-O-P-E-Z.</span></span></div>
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">Thank you, Mr. López. Thanks for calling.</span><span class="es">Gracias, señor López. Gracias por llamar.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b2u8">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u8-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">8A</span><span class="lt"><b>Cinco trabajos del futuro</b><span>Escribe predicciones sobre cómo van a cambiar cinco trabajos.</span></span><span class="lp">SB p.67</span></div>
  <div class="lesson"><span class="lc">8B</span><span class="lt"><b>Una solución creativa</b><span>Cuenta una vez que encontraste una solución creativa a un problema.</span></span><span class="lp">SB p.69</span></div>
  <div class="lesson"><span class="lc">8C</span><span class="lt"><b>Tus planes de trabajo</b><span>Escribe sobre tus planes de trabajo para el futuro.</span></span><span class="lp">SB p.71</span></div>
  <div class="lesson"><span class="lc">8D</span><span class="lt"><b>Una llamada</b><span>Escribe una conversación telefónica: cancelar una reunión o reservar un hotel con mucho ruido.</span></span><span class="lp">SB p.73</span></div>
</div>
<h3>Verbos nuevos de la Unidad 8</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">replace</span></td><td>replaced</td><td>replaced</td><td>reemplazar</td></tr>
    <tr><td><span class="en">predict</span></td><td>predicted</td><td>predicted</td><td>predecir</td></tr>
    <tr><td><span class="en">deliver</span></td><td>delivered</td><td>delivered</td><td>entregar</td></tr>
    <tr><td><span class="en">apply for</span></td><td>applied for</td><td>applied for</td><td>solicitar</td></tr>
    <tr><td><span class="en">quit</span></td><td>quit</td><td>quit</td><td>renunciar, dejar</td></tr>
    <tr><td><span class="en">hire</span></td><td>hired</td><td>hired</td><td>contratar</td></tr>
    <tr><td><span class="en">recognize</span></td><td>recognized</td><td>recognized</td><td>reconocer</td></tr>
    <tr><td><span class="en">call back</span></td><td>called back</td><td>called back</td><td>devolver la llamada</td></tr>
    <tr><td><span class="en">leave (a message)</span></td><td>left</td><td>left</td><td>dejar (un recado)</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u8-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: predicciones y futuro',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. will, may, might', items: [
      { id: 'b2u8-g01', k: 'blank', q: "I'm sure you ___ (pass) the exam. You studied a lot.", a: ["'ll pass", 'will pass'], why: 'Seguro: will.' },
      { id: 'b2u8-g02', k: 'mc', q: "I'm not sure. It ___ rain this afternoon.", o: ['might', 'will', "won't"], a: 'might', why: 'Posible, no seguro: might.' },
      { id: 'b2u8-g03', k: 'mc', instr: '¿Cuál es correcta?', o: ["He'll probably be late.", 'He probably will be late he.', "He'll be probably late."], a: "He'll probably be late.", why: 'probably va después de will.' },
      { id: 'b2u8-g04', k: 'mc', instr: '¿Cuál es correcta?', o: ['She probably won\'t come.', "She won't probably come.", "She won't come probably the."], a: "She probably won't come.", why: 'probably va antes de won\'t.' },
      { id: 'b2u8-g05', k: 'mc', instr: '¿Cuál es correcta?', o: ["I don't think he'll call.", "I think he won't call.", "I don't think he calls will."], a: "I don't think he'll call.", why: 'Se dice I don\'t think + will.' },
      { id: 'b2u8-g06', k: 'blank', q: 'They ___ (may / not) have time to finish today.', a: ['may not'], why: 'Negativo: may not.' },
      { id: 'b2u8-g07', k: 'write', instr: 'Corrige la oración:', q: 'Might the meeting be long?', a: ['Will the meeting be long'], show: 'Will the meeting be long?', why: 'may y might no se usan en preguntas: Will…?' }
    ]},
    { title: 'B. be going to y presente continuo', items: [
      { id: 'b2u8-g08', k: 'mc', q: "We ___ the new manager at 9:30 tomorrow. It's in the calendar.", o: ["'re meeting", 'meet', 'met'], a: "'re meeting", why: 'Cita con hora fija: presente continuo.' },
      { id: 'b2u8-g09', k: 'blank', q: 'What ___ you doing this weekend?', a: ['are'], why: 'Presente continuo: are you doing.' },
      { id: 'b2u8-g10', k: 'blank', q: "I ___ (go) to take a training course next year.", a: ["'m going", 'am going'], why: 'Plan: I\'m going to…' },
      { id: 'b2u8-g11', k: 'mc', q: 'Pasado mañana se dice…', o: ['the day after tomorrow', 'the next tomorrow', 'after the tomorrow'], a: 'the day after tomorrow', why: 'the day after tomorrow.' },
      { id: 'b2u8-g12', k: 'write', instr: 'Escribe la pregunta con el presente continuo:', q: 'what / you / do / tonight', a: ['What are you doing tonight'], show: 'What are you doing tonight?', why: 'What + are + you + doing.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u8-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: trabajos, frases y teléfono',
  html: `<p class="lead">Vocabulario de la unidad y frases para el teléfono. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Trabajos', items: [
      { id: 'b2u8-v01', k: 'mc', q: 'A ___ does operations in a hospital.', o: ['surgeon', 'scientist', 'salesperson'], a: 'surgeon', why: 'surgeon = cirujano.' },
      { id: 'b2u8-v02', k: 'mc', q: 'A ___ helps you plan your vacation.', o: ['travel agent', 'security guard', 'farmer'], a: 'travel agent', why: 'travel agent = agente de viajes.' },
      { id: 'b2u8-v03', k: 'write', instr: 'Traduce al inglés:', q: 'bombero', a: ['firefighter', 'a firefighter'], why: 'firefighter.' },
      { id: 'b2u8-v04', k: 'mc', q: 'The ___ was angry because his team lost again.', o: ['soccer coach', 'news reporter', 'model'], a: 'soccer coach', why: 'El entrenador del equipo.' }
    ]},
    { title: 'B. Frases sobre el trabajo', items: [
      { id: 'b2u8-v05', k: 'mc', q: 'I saw a job ad, so I ___ for the job.', o: ['applied', 'quit', 'promoted'], a: 'applied', why: 'apply for a job.' },
      { id: 'b2u8-v06', k: 'mc', q: "I'm not happy at work. I'm going to ___ my job.", o: ['quit', 'apply', 'hire'], a: 'quit', why: 'quit = renunciar.' },
      { id: 'b2u8-v07', k: 'mc', q: 'She works very hard, so she got a ___. Now she\'s the manager.', o: ['promotion', 'résumé', 'job ad'], a: 'promotion', why: 'promotion = ascenso.' },
      { id: 'b2u8-v08', k: 'blank', q: 'Before you apply, you need to write a ___.', a: ['résumé', 'resume'], show: 'résumé', why: 'résumé = currículum.' },
      { id: 'b2u8-v09', k: 'blank', q: "I have an ___ for the job on Monday. I'm nervous!", a: ['interview'], why: 'have an interview.' }
    ]},
    { title: 'C. Por teléfono', items: [
      { id: 'b2u8-v10', k: 'mc', instr: 'La persona no está. Tú contestas…', o: ["I'm afraid she's not available. Can I take a message?", 'She no is here.', 'Call later bye.'], a: "I'm afraid she's not available. Can I take a message?", why: 'Frases del Conversation builder.' },
      { id: 'b2u8-v11', k: 'mc', instr: 'No oíste bien. Dices…', o: ["Sorry, I didn't catch that.", 'What you say?', 'Repeat!'], a: "Sorry, I didn't catch that.", why: 'Forma amable: I didn\'t catch that.' },
      { id: 'b2u8-v12', k: 'blank', q: 'Could you ask him to call me ___, please?', a: ['back'], why: 'call back = devolver la llamada.' },
      { id: 'b2u8-v13', k: 'listen', instr: 'Escucha el recado. ¿A qué hora es la reunión? Escribe la hora.', say: "Hello, this is Carmen. The meeting isn't at three. It's at four thirty.", a: ['4:30', '4.30', 'four thirty', '430'], show: '4:30', why: 'Corrige: "It\'s at four thirty".' },
      { id: 'b2u8-v14', k: 'listen', instr: 'Escucha y escribe el apellido que deletrea.', say: 'My last name is Ixcot. I, X, C, O, T.', a: ['Ixcot'], why: 'I-X-C-O-T.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8A ---------- */
U.pages.push({
  id: 'b2u8-ewb-8a', lesson: 'eWorkbook', skill: '8A · Language', title: 'Como en tu eWorkbook: 8A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 2 eWorkbook</i>, Unit 8), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ¿qué tan probable es?', note: 'Como en la plataforma: decide qué tan probable es cada predicción.', items: [
      { id: 'b2u8-e001', k: 'drop', keepOrder: true, q: 'Our team will win the game. → ___', o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Probably (+75%)', why: 'will = casi seguro.' },
      { id: 'b2u8-e002', k: 'drop', keepOrder: true, q: 'She might be late. → ___', o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Possibly (50–75%)', why: 'might = posible.' },
      { id: 'b2u8-e003', k: 'drop', keepOrder: true, q: "I may not finish my homework tonight. → ___", o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Possibly not (25–50%)', why: 'may not = posiblemente no.' },
      { id: 'b2u8-e004', k: 'drop', keepOrder: true, q: "They won't open the new store this year. → ___", o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Probably not (−25%)', why: "won't = casi seguro que no." },
      { id: 'b2u8-e005', k: 'drop', keepOrder: true, q: 'It may rain this afternoon. → ___', o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Possibly (50–75%)', why: 'may = posible.' },
      { id: 'b2u8-e006', k: 'drop', keepOrder: true, q: "He'll call you tomorrow. → ___", o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Probably (+75%)', why: "'ll (will) = casi seguro." },
      { id: 'b2u8-e007', k: 'drop', keepOrder: true, q: 'We might not go to the party. → ___', o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Possibly not (25–50%)', why: 'might not = posiblemente no.' },
      { id: 'b2u8-e008', k: 'drop', keepOrder: true, q: "I don't think I'll ever live abroad. → ___", o: ['Probably (+75%)', 'Possibly (50–75%)', 'Possibly not (25–50%)', 'Probably not (−25%)'], a: 'Probably not (−25%)', why: "I don't think… will = probablemente no." }
    ]},
    { title: "2 · Grammar: will, won't, might, think, don't think", note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b2u8-e009', k: 'drop', keepOrder: true, q: 'I promise I ___ help you with your homework.', o: ['will', "won't", 'might', 'think', "don't think"], a: 'will', why: 'Promesa segura: will.' },
      { id: 'b2u8-e010', k: 'drop', keepOrder: true, q: 'Ana ___ come to the party. It depends on her work.', o: ['will', "won't", 'might', 'think', "don't think"], a: 'might', why: 'Depende: might.' },
      { id: 'b2u8-e011', k: 'drop', keepOrder: true, q: "I ___ Pedro will come. He's very busy.", o: ['will', "won't", 'might', 'think', "don't think"], a: "don't think", why: "I don't think + will." },
      { id: 'b2u8-e012', k: 'drop', keepOrder: true, q: 'He ___ come on Monday. He never goes out on weekdays.', o: ['will', "won't", 'might', 'think', "don't think"], a: "won't", why: "Casi seguro que no: won't." },
      { id: 'b2u8-e013', k: 'drop', keepOrder: true, q: "I ___ you'll pass the exam. You studied a lot!", o: ['will', "won't", 'might', 'think', "don't think"], a: 'think', why: 'I think + will.' },
      { id: 'b2u8-e014', k: 'drop', keepOrder: true, q: 'We ___ go to the beach. It depends on the weather.', o: ['will', "won't", 'might', 'think', "don't think"], a: 'might', why: 'Depende: might.' },
      { id: 'b2u8-e015', k: 'drop', keepOrder: true, q: "Don't worry. I ___ definitely be there at six.", o: ['will', "won't", 'might', 'think', "don't think"], a: 'will', why: 'definitely va con will.' },
      { id: 'b2u8-e016', k: 'drop', keepOrder: true, q: "The sky is clear. I ___ it'll rain today.", o: ['will', "won't", 'might', 'think', "don't think"], a: "don't think", why: "I don't think it'll rain." }
    ]},
    { title: "3 · Pronunciation: want y won't", note: 'Como en la plataforma: escucha la diferencia de vocal, elige y repite.', items: [
      { id: 'b2u8-e017', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'I want to be a nurse.', o: ['want', "won't"], a: 'want', why: 'want: vocal "a" abierta.' },
      { id: 'b2u8-e018', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I won't be late.", o: ['want', "won't"], a: "won't", why: 'won\'t: vocal "ou".' },
      { id: 'b2u8-e019', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'They want a new car.', o: ['want', "won't"], a: 'want', why: 'They want a new car.' },
      { id: 'b2u8-e020', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "She won't call you.", o: ['want', "won't"], a: "won't", why: "She won't call you." },
      { id: 'b2u8-e021', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'Do you want some tea?', o: ['want', "won't"], a: 'want', why: 'Do you want some tea?' },
      { id: 'b2u8-e022', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "We won't go out tonight.", o: ['want', "won't"], a: "won't", why: "We won't go out tonight." }
    ]},
    { title: '4 · Vocabulary: trabajos de dos palabras', note: 'Como en la plataforma: ordena las letras para completar el trabajo.', items: [
      { id: 'b2u8-e023', k: 'blank', q: 'news TROPERRE → ___', a: ['reporter'], why: 'news reporter = reportero.' },
      { id: 'b2u8-e024', k: 'blank', q: 'flight DATTENANT → ___', a: ['attendant'], why: 'flight attendant = sobrecargo.' },
      { id: 'b2u8-e025', k: 'blank', q: 'soccer HOACC → ___', a: ['coach'], why: 'soccer coach = entrenador.' },
      { id: 'b2u8-e026', k: 'blank', q: 'police RECIFFO → ___', a: ['officer'], why: 'police officer = policía.' },
      { id: 'b2u8-e027', k: 'blank', q: 'tour DIGEU → ___', a: ['guide'], why: 'tour guide = guía de turistas.' },
      { id: 'b2u8-e028', k: 'blank', q: 'security DRAUG → ___', a: ['guard'], why: 'security guard = guardia de seguridad.' },
      { id: 'b2u8-e029', k: 'blank', q: 'travel GANTE → ___', a: ['agent'], why: 'travel agent = agente de viajes.' },
      { id: 'b2u8-e030', k: 'blank', q: 'movie TORDICER → ___', a: ['director'], why: 'movie director = director de cine.' }
    ]},
    { title: '5 · Vocabulary: completa el trabajo', note: 'Como en la plataforma: las primeras letras ya están; escribe el resto.', items: [
      { id: 'b2u8-e031', k: 'blank', q: 'My ac___ helps me with my taxes.', a: ['countant', 'accountant'], show: 'accountant', why: 'accountant = contador.' },
      { id: 'b2u8-e032', k: 'blank', q: 'The f___s arrived quickly and saved the house.', a: ['irefighter', 'firefighters'], show: 'firefighters', why: 'firefighter = bombero.' },
      { id: 'b2u8-e033', k: 'blank', q: 'If you have a problem with a contract, talk to a l___.', a: ['awyer', 'lawyer'], show: 'lawyer', why: 'lawyer = abogado.' },
      { id: 'b2u8-e034', k: 'blank', q: 'The f___s in my town grow coffee and corn.', a: ['armer', 'farmers'], show: 'farmers', why: 'farmer = agricultor.' },
      { id: 'b2u8-e035', k: 'blank', q: 'My h___ cut my hair too short!', a: ['airdresser', 'hairdresser'], show: 'hairdresser', why: 'hairdresser = peluquero.' },
      { id: 'b2u8-e036', k: 'blank', q: 'A j___ from the newspaper asked me some questions.', a: ['ournalist', 'journalist'], show: 'journalist', why: 'journalist = periodista.' },
      { id: 'b2u8-e037', k: 'blank', q: "The s___ operated on my grandpa's heart.", a: ['urgeon', 'surgeon'], show: 'surgeon', why: 'surgeon = cirujano.' },
      { id: 'b2u8-e038', k: 'blank', q: 'The w___ brought us the menu.', a: ['aiter', 'waiter', 'aitress', 'waitress'], show: 'waiter', why: 'waiter / waitress = mesero.' },
      { id: 'b2u8-e039', k: 'blank', q: 'The r___ gave us the keys to our room.', a: ['eceptionist', 'receptionist'], show: 'receptionist', why: 'receptionist = recepcionista.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8B ---------- */
U.pages.push({
  id: 'b2u8-ewb-8b', lesson: 'eWorkbook', skill: '8B · Skills', title: 'Como en tu eWorkbook: 8B',
  html: `<p class="lead">Para el ejercicio 1, lee solo la primera oración de cada párrafo (skimming). Después lee todo el artículo.</p>
<div class="reading paras">
  <div class="rtitle">How to study better at home</div>
  <p><span class="en" data-n="1">A · Many of us study at home now, with our phones, the TV, and our families all around us. It isn't easy to concentrate with so many things happening at the same time.</span><span class="en" data-n="2">B · Last year, our school asked 200 students to try an experiment. Half of them studied with their phones on the table, and half left their phones in another room. The second group remembered a lot more.</span><span class="en" data-n="3">C · Choose one subject at a time and give it your full attention. When you finish one task, start the next one.</span><span class="en" data-n="4">D · If your phone is the biggest problem, give it to someone in your family while you study. Your messages can wait!</span><span class="en" data-n="5">E · Take a short break every hour. Stand up, walk around, and drink some water. Your brain will thank you.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué párrafo es?', note: 'Como en la plataforma: une cada resumen con su párrafo (A–E).', items: [
      { id: 'b2u8-e040', k: 'drop', keepOrder: true, q: 'Evidence from an experiment. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'B', why: 'B: "our school asked 200 students to try an experiment".' },
      { id: 'b2u8-e041', k: 'drop', keepOrder: true, q: 'Why breaks are important. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'E', why: 'E: "Take a short break every hour".' },
      { id: 'b2u8-e042', k: 'drop', keepOrder: true, q: 'How to use your phone less. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'D', why: 'D: "give it to someone in your family".' },
      { id: 'b2u8-e043', k: 'drop', keepOrder: true, q: 'How our homes affect our studying. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'A', why: 'A: phones, TV and families all around us.' },
      { id: 'b2u8-e044', k: 'drop', keepOrder: true, q: 'Tips to help you concentrate. → ___', o: ['A', 'B', 'C', 'D', 'E'], a: 'C', why: 'C: "give it your full attention".' }
    ]},
    { title: '2 · Reading: elige el mejor final', note: 'Como en la plataforma: lee todo el artículo y elige.', items: [
      { id: 'b2u8-e045', k: 'mc', q: 'The writer wants us to think about ___', o: ['where and how we study.', 'buying a new phone.', 'studying only at school.'], a: 'where and how we study.', why: 'Todo el texto habla de estudiar mejor en casa.' },
      { id: 'b2u8-e046', k: 'mc', q: 'The experiment showed that students remembered more when ___', o: ['their phones were in another room.', 'they studied with music.', 'they studied at night.'], a: 'their phones were in another room.', why: 'Párrafo B.' },
      { id: 'b2u8-e047', k: 'mc', q: 'The writer says we should study ___', o: ['one subject at a time.', 'three subjects at once.', 'only on weekends.'], a: 'one subject at a time.', why: 'Párrafo C.' },
      { id: 'b2u8-e048', k: 'mc', q: 'The writer recommends ___', o: ['a short break every hour.', 'studying for five hours without a break.', 'watching TV while you study.'], a: 'a short break every hour.', why: 'Párrafo E.' }
    ]},
    { title: '3 · Reading: pronombres y posesivos', note: 'Como en la plataforma: completa con el pronombre o el adjetivo posesivo correcto.', items: [
      { id: 'b2u8-e049', k: 'blank', q: 'Laura Pérez is a teacher. ___ helps students study better.', a: ['She'], why: 'Laura → She.' },
      { id: 'b2u8-e050', k: 'blank', q: 'Many students come to ___ classes.', a: ['her'], why: 'Las clases de Laura → her.' },
      { id: 'b2u8-e051', k: 'blank', q: 'She teaches ___ how to plan their time.', a: ['them'], why: 'A los estudiantes (objeto) → them.' },
      { id: 'b2u8-e052', k: 'blank', q: 'Students say ___ feel less stressed after the course.', a: ['they'], why: 'Los estudiantes (sujeto) → they.' },
      { id: 'b2u8-e053', k: 'blank', q: 'Laura loves her job because ___ is never boring.', a: ['it'], why: 'her job → it.' },
      { id: 'b2u8-e054', k: 'blank', q: 'Her advice helps all of ___ learn better.', a: ['us'], why: 'Nosotros (objeto) → us.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8C ---------- */
U.pages.push({
  id: 'b2u8-ewb-8c', lesson: 'eWorkbook', skill: '8C · Language', title: 'Como en tu eWorkbook: 8C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: be going to y presente continuo', note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b2u8-e055', k: 'drop', q: 'Sofía ___ law next year.', o: ['is going to study', 'going to study', 'studying'], a: 'is going to study', why: 'Plan: is going to study.' },
      { id: 'b2u8-e056', k: 'drop', q: 'What ___ this weekend?', o: ['are you doing', 'do you do', 'you doing'], a: 'are you doing', why: 'Planes ya decididos: are you doing.' },
      { id: 'b2u8-e057', k: 'drop', q: 'I ___ finish my homework tonight.', o: ["'m going to", 'going to', 'go to'], a: "'m going to", why: "I'm going to…" },
      { id: 'b2u8-e058', k: 'drop', q: "We're ___ my grandparents on Sunday.", o: ['visiting', 'visit', 'to visit'], a: 'visiting', why: 'Cita: presente continuo.' },
      { id: 'b2u8-e059', k: 'drop', q: "I'm ___ Carla at six if you want to come.", o: ['meeting', 'meet', 'to meet'], a: 'meeting', why: 'Cita: presente continuo.' },
      { id: 'b2u8-e060', k: 'drop', q: 'We ___ buy the tickets tomorrow.', o: ["'re going to", 'going to', "'re going"], a: "'re going to", why: "We're going to…" },
      { id: 'b2u8-e061', k: 'drop', q: 'Where ___ in Mexico this summer?', o: ['are you staying', 'do you stay', 'you stay'], a: 'are you staying', why: 'Plan ya organizado: are you staying.' },
      { id: 'b2u8-e062', k: 'drop', q: 'My sister ___ at the concert.', o: ['is going to be', 'is going to', 'is being'], a: 'is going to be', why: 'is going to + be.' }
    ]},
    { title: '2 · Grammar: usa la forma de futuro', note: 'Como en la plataforma: usa la forma que está entre paréntesis.', items: [
      { id: 'b2u8-e063', k: 'blank', q: 'I can give Ana the keys. I ___ her tomorrow. (see – present continuous)', a: ["'m seeing", 'am seeing'], show: 'am seeing', why: 'Cita: am seeing.' },
      { id: 'b2u8-e064', k: 'blank', q: 'I think I ___ to my boss about the problem. (talk – be going to)', a: ["'m going to talk", 'am going to talk'], show: 'am going to talk', why: 'Plan: am going to talk.' },
      { id: 'b2u8-e065', k: 'blank', q: "I ___ a scarf for my mom's birthday. (make – be going to)", a: ["'m going to make", 'am going to make'], show: 'am going to make', why: 'Plan: am going to make.' },
      { id: 'b2u8-e066', k: 'blank', q: 'We ___ an apartment in Xela in June. (rent – present continuous)', a: ["'re renting", 'are renting'], show: 'are renting', why: 'Ya está organizado: are renting.' },
      { id: 'b2u8-e067', k: 'blank', q: 'Diego ___ a new job on Monday. (start – present continuous)', a: ["'s starting", 'is starting'], show: 'is starting', why: 'Ya está organizado: is starting.' },
      { id: 'b2u8-e068', k: 'blank', q: 'They ___ a party for her. (have – be going to)', a: ["'re going to have", 'are going to have'], show: 'are going to have', why: 'Plan: are going to have.' }
    ]},
    { title: '3 · Pronunciation: going to y want to', note: 'En la plataforma grabas tu voz. Aquí escucha, elige y repite ("gonna", "wanna").', items: [
      { id: 'b2u8-e069', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I'm going to apply for the job.", o: ['going to', 'want to'], a: 'going to', why: "I'm going to apply for the job." },
      { id: 'b2u8-e070', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'I want to quit my job.', o: ['going to', 'want to'], a: 'want to', why: 'I want to quit my job.' },
      { id: 'b2u8-e071', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "She's going to ask for a pay raise.", o: ['going to', 'want to'], a: 'going to', why: "She's going to ask for a pay raise." },
      { id: 'b2u8-e072', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "We don't want to work on Saturday.", o: ['going to', 'want to'], a: 'want to', why: "We don't want to work on Saturday." },
      { id: 'b2u8-e073', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "He's going to write his résumé.", o: ['going to', 'want to'], a: 'going to', why: "He's going to write his résumé." },
      { id: 'b2u8-e074', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'Do you want to come with us?', o: ['going to', 'want to'], a: 'want to', why: 'Do you want to come with us?' }
    ]},
    { title: '4 · Vocabulary: frases del trabajo', note: 'Como en la plataforma: une las dos partes de cada oración.', items: [
      { id: 'b2u8-e075', k: 'match', pairs: [['Before you accept the job, agree on', 'a salary.'], ["He's tired of his boss, so he's going to quit", 'his job.'], ['The interview was great. I hope I get', 'a job offer.'], ['Prepare your answers before you go for', 'an interview.']], why: 'Son frases fijas del trabajo.' },
      { id: 'b2u8-e076', k: 'match', pairs: [['To apply, fill in the application', 'form.'], ["She works so hard. She's going to ask for a pay", 'raise.'], ['My sister is helping me write', 'a résumé.'], ["I'm really looking forward to starting", 'work.']], why: 'Son frases fijas del trabajo.' }
    ]},
    { title: '5 · Vocabulary: la historia de Sofía', note: 'Como en la plataforma: completa las palabras; ya tienes la primera letra.', items: [
      { id: 'b2u8-e077', k: 'blank', q: 'Sofía started a c___ in teaching six years ago.', a: ['areer', 'career'], show: 'career', why: 'career = carrera profesional.' },
      { id: 'b2u8-e078', k: 'blank', q: 'She saw an a___ for a job at a school in Antigua.', a: ['d', 'ad', 'dvertisement', 'advertisement', 'dvert'], show: 'ad', why: 'ad / advertisement = anuncio.' },
      { id: 'b2u8-e079', k: 'blank', q: 'She decided to a___ for it.', a: ['pply', 'apply'], show: 'apply', why: 'apply for a job.' },
      { id: 'b2u8-e080', k: 'blank', q: 'The school invited her for an i___.', a: ['nterview', 'interview'], show: 'interview', why: 'interview = entrevista.' },
      { id: 'b2u8-e081', k: 'blank', q: 'A week later, they o___ her the job.', a: ['ffered', 'offered'], show: 'offered', why: 'offer = ofrecer.' },
      { id: 'b2u8-e082', k: 'blank', q: 'Last year, she got a p___, and now she is the head teacher.', a: ['romotion', 'promotion'], show: 'promotion', why: 'promotion = ascenso.' },
      { id: 'b2u8-e083', k: 'blank', q: 'She earns a good s___.', a: ['alary', 'salary'], show: 'salary', why: 'salary = sueldo.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8D ---------- */
U.pages.push({
  id: 'b2u8-ewb-8d', lesson: 'eWorkbook', skill: '8D · Skills', title: 'Como en tu eWorkbook: 8D',
  html: `<p class="lead">Marta llama a un hotel. Los ejercicios 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ordena las frases', note: 'Como en la plataforma: escucha y toca las frases en el orden en que las oyes.', audio: { label: 'Una llamada', say: ["Hello, Hotel Las Flores. How can I help you?", "Hi. Could I speak to Mr. Gómez, please?", "I'm afraid he's not available right now. Can I take a message?", "Yes. Can you tell him that the flowers for the wedding are ready?", "Of course.", "Could you ask him to call me back, please? My name is Marta, from Marta's Flowers.", "Sure. Thanks for calling."] }, items: [
      { id: 'b2u8-e084', k: 'order', lines: true, q: 'Primera parte de la llamada:', w: ['How can I help you?', 'Could I speak to …?', "I'm afraid he's not available right now.", 'Can I take a message?'], why: 'Es el orden de la llamada.' },
      { id: 'b2u8-e084b', k: 'order', lines: true, q: 'Segunda parte de la llamada:', w: ['Can you tell him that …?', 'Could you ask him to call me back, please?', 'Thanks for calling.'], why: 'Es el orden de la llamada.' }
    ]},
    { title: '2 · Speaking: ¿quién lo dice?', note: 'Como en la plataforma: ¿lo dice quien llama (Caller) o quien contesta?', items: [
      { id: 'b2u8-e085', k: 'drop', keepOrder: true, q: 'Could I speak to …? → ___', o: ['Caller', 'Person being called'], a: 'Caller', why: 'Quien llama pide hablar con alguien.' },
      { id: 'b2u8-e086', k: 'drop', keepOrder: true, q: 'How can I help you? → ___', o: ['Caller', 'Person being called'], a: 'Person being called', why: 'Quien contesta ofrece ayuda.' },
      { id: 'b2u8-e087', k: 'drop', keepOrder: true, q: 'Can I take a message? → ___', o: ['Caller', 'Person being called'], a: 'Person being called', why: 'Quien contesta toma el mensaje.' },
      { id: 'b2u8-e088', k: 'drop', keepOrder: true, q: 'Can you tell him that …? → ___', o: ['Caller', 'Person being called'], a: 'Caller', why: 'Quien llama deja el mensaje.' },
      { id: 'b2u8-e089', k: 'drop', keepOrder: true, q: 'Could you ask him to call me back, please? → ___', o: ['Caller', 'Person being called'], a: 'Caller', why: 'Quien llama pide que le regresen la llamada.' },
      { id: 'b2u8-e090', k: 'drop', keepOrder: true, q: 'Thanks for calling. → ___', o: ['Caller', 'Person being called'], a: 'Person being called', why: 'Quien contesta da las gracias por llamar.' }
    ]},
    { title: '3 · Speaking: resolver dificultades', note: 'Como en la plataforma: completa la conversación. Escucha para revisar.', audio: { label: 'Otra llamada', say: ["Good afternoon, Tienda Central. This is Rosa. How can I help you?", "Hello, could I speak to someone in the shoe department, please?", "Sorry, could you speak a little louder? This line is really bad. And could you speak more slowly, please?", "Yes. I'd like to speak to someone in the shoe department.", "I'm afraid Mr. Ruiz isn't available. He'll be back at three.", "Sorry, did you say three?", "That's right. Can I take your number?", "It's 5512 3487.", "Could you repeat that, please?", "5512 3487. And can you tell him I need size 42?", "I'm afraid I didn't get that.", "Don't worry. I'll tell him when he calls.", "Can I have your name, please?", "Pablo Quej.", "Can you spell that, please?", "Q, U, E, J.", "Was that Q-U or K-U?", "Q-U.", "Thank you. Mr. Ruiz will call you later."] }, items: [
      { id: 'b2u8-e091', k: 'blank', q: 'Rosa: Sorry, could you ___ a little louder? This line is really bad.', a: ['speak', 'talk'], show: 'speak', why: 'Could you speak a little louder?' },
      { id: 'b2u8-e092', k: 'blank', q: 'Rosa: And ___ speak more slowly, please?', a: ['could you', 'can you'], show: 'could you', why: 'Could you speak more slowly?' },
      { id: 'b2u8-e093', k: 'blank', q: 'Pablo: Sorry, did ___ three?', a: ['you say'], why: 'Did you say…?' },
      { id: 'b2u8-e094', k: 'blank', q: 'Rosa: Could you ___, please?', a: ['repeat that', 'say that again'], show: 'repeat that', why: 'Could you repeat that?' },
      { id: 'b2u8-e095', k: 'blank', q: "Rosa: I'm afraid I ___ that.", a: ["didn't get", 'did not get', "didn't catch", 'did not catch'], show: "didn't get", why: "I'm afraid I didn't get that." },
      { id: 'b2u8-e096', k: 'blank', q: 'Rosa: Can ___ that, please?', a: ['you spell'], why: 'Can you spell that?' },
      { id: 'b2u8-e097', k: 'blank', q: 'Rosa: ___ Q-U or K-U?', a: ['Was that'], why: 'Was that…? para confirmar.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 8 ---------- */
U.pages.push({
  id: 'b2u8-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 8', title: 'Como en tu eWorkbook: Review 8',
  html: `<p class="lead">Elisa cuenta cómo cambió de trabajo. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: elige la oración correcta', note: 'Como en la plataforma: escucha el podcast.', audio: { label: 'Podcast: A new career', say: ["Hi, I'm Elisa. For ten years, I worked as a lawyer in a big office. I earned a good salary, and my colleagues were nice, but I didn't want to do the same thing for the rest of my life.", "One day, I saw an online ad for a baking course in Antigua. I applied, and I was really surprised when they accepted me! I loved every minute of it. Now I have a small bakery.", "What will I do in the future? I don't know! I might open a second bakery, or I might teach baking classes. But I definitely won't work as a lawyer again!"] }, items: [
      { id: 'b2u8-e098', k: 'mc', q: 'Which sentence is correct?', o: ['Elisa wanted to try something new.', 'Elisa had problems with her boss.', "Elisa didn't like her colleagues."], a: 'Elisa wanted to try something new.', why: '"I didn\'t want to do the same thing for the rest of my life".' }
    ]},
    { title: '2 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b2u8-e099', k: 'mc', keepOrder: true, q: 'Elisa earned a good salary as a lawyer.', o: ['True', 'False'], a: 'True', why: '"I earned a good salary".' },
      { id: 'b2u8-e100', k: 'mc', keepOrder: true, q: "Her colleagues weren't nice.", o: ['True', 'False'], a: 'False', why: '"my colleagues were nice".' },
      { id: 'b2u8-e101', k: 'mc', keepOrder: true, q: 'She saw the ad in a newspaper.', o: ['True', 'False'], a: 'False', why: 'Fue "an online ad".' },
      { id: 'b2u8-e102', k: 'mc', keepOrder: true, q: 'She was surprised when they accepted her.', o: ['True', 'False'], a: 'True', why: '"I was really surprised".' },
      { id: 'b2u8-e103', k: 'mc', keepOrder: true, q: 'She has definite plans for the future.', o: ['True', 'False'], a: 'False', why: '"I don\'t know! I might…"' },
      { id: 'b2u8-e104', k: 'mc', keepOrder: true, q: 'She might work as a lawyer again.', o: ['True', 'False'], a: 'False', why: '"I definitely won\'t work as a lawyer again!"' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 8 (lectura) ---------- */
U.pages.push({
  id: 'b2u8-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 8', title: 'Como en tu eWorkbook: Review 8 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Find the right job for you</div>
  <p><span class="en" data-n="1">A · You must love finding the truth and asking difficult questions. You'll often work late to finish a story before it goes online.</span><span class="en" data-n="2">B · You need to be very careful with numbers. Your work must be correct, because companies use it to make important decisions.</span><span class="en" data-n="3">C · You're the first person guests see at a hotel, so you must be friendly and look smart. You also answer the phone a lot.</span><span class="en" data-n="4">D · You need to be brave and strong. You work long hours, and you never know what will happen when the alarm rings.</span><span class="en" data-n="5">E · You must be creative and love clothes. You draw your ideas before you make them.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué trabajo es?', note: 'Como en la plataforma: une cada descripción (A–E) con un trabajo.', items: [
      { id: 'b2u8-e105', k: 'drop', keepOrder: true, q: 'A → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'journalist', why: 'La verdad, preguntas difíciles, historias.' },
      { id: 'b2u8-e106', k: 'drop', keepOrder: true, q: 'B → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'accountant', why: 'Números que deben ser correctos.' },
      { id: 'b2u8-e107', k: 'drop', keepOrder: true, q: 'C → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'receptionist', why: 'La primera persona que ves en un hotel.' },
      { id: 'b2u8-e108', k: 'drop', keepOrder: true, q: 'D → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'firefighter', why: 'Valiente, fuerte, la alarma.' },
      { id: 'b2u8-e109', k: 'drop', keepOrder: true, q: 'E → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'fashion designer', why: 'Creativo, la ropa, dibujar ideas.' }
    ]},
    { title: '2 · Reading: ¿qué trabajo le va mejor?', note: 'Como en la plataforma: elige el trabajo más adecuado para cada persona.', items: [
      { id: 'b2u8-e110', k: 'drop', keepOrder: true, q: 'Luis loves drawing and always knows the latest styles. → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'fashion designer', why: 'Párrafo E.' },
      { id: 'b2u8-e111', k: 'drop', keepOrder: true, q: 'Ana is great with numbers and never makes mistakes. → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'accountant', why: 'Párrafo B.' },
      { id: 'b2u8-e112', k: 'drop', keepOrder: true, q: 'Pedro is friendly and loves talking to people. → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'receptionist', why: 'Párrafo C.' },
      { id: 'b2u8-e113', k: 'drop', keepOrder: true, q: 'Sara is brave and wants to help people in danger. → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'firefighter', why: 'Párrafo D.' },
      { id: 'b2u8-e114', k: 'drop', keepOrder: true, q: 'Tomás likes writing and asking questions. → ___', o: ['journalist', 'accountant', 'receptionist', 'firefighter', 'fashion designer'], a: 'journalist', why: 'Párrafo A.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u8-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.66–67 · 8A</td><td>1B, 2, 3, 4A, 4B, 6A</td><td>trabajos; predicciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.105 · Vocabulary practice 8A</td><td>1, 2, 3</td><td>trabajos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.90 · Grammar practice</td><td>1, 2, 3</td><td>will, may, might</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.68–69 · 8B</td><td>2, 3, 5A, 5B, 6A</td><td>skimming; pronombres</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.70 · 8C</td><td>1, 2, 3</td><td>be going to y presente continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.91 · Grammar practice</td><td>1, 2, 3</td><td>be going to y presente continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.106 · Vocabulary practice 8C</td><td>1, 2, 3, 4</td><td>frases sobre el trabajo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.72–73 · 8D</td><td>1, 5A, 9</td><td>teléfono; resolver dificultades</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.164 · 8A</td><td>todos</td><td>predicciones; trabajos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.165 · 8B</td><td>todos</td><td>skimming</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.166 · 8C</td><td>todos</td><td>futuro; frases sobre el trabajo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.167 · 8D</td><td>los que no son de audio</td><td>teléfono</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.74–75</td><td>Review and Practice 7–8</td><td>repaso de las unidades 7 y 8</td><td><span class="prio p2">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.168–169</td><td>Review and Practice 8</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al terminar</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.67, ejercicio 6B (pista 8.6); SB p.71, ejercicio 6 (pista 8.13); SB p.72–73, ejercicios 3, 4, 6, 7, 8 y 10A (Learning Curve, pistas 8.14–8.18).</li>
  <li><b>Communication practice</b> (SB p.111–112 y p.117–118: 8A, 8C y 8D) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso unidades 7 y 8 ---------- */
U.pages.push({
  id: 'b2u8-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 7 y 8',
  html: `
<p class="lead">El repaso del libro está en SB p.74–75. Aquí tienes ejercicios propios que mezclan las unidades 7 y 8, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.75)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. ¿Cuál NO es correcta?', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b2u8-rp01', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['My sister is as taller as me.', 'My sister is as tall as me.', 'My sister is taller than me.'], a: 'My sister is as taller as me.', why: 'as + adjetivo normal + as: as tall as.' },
      { id: 'b2u8-rp02', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['The lights were going out while we ate.', 'The lights went out while we were eating.', 'We were eating when the lights went out.'], a: 'The lights were going out while we ate.', why: 'La acción larga (comer) va en continuo; la corta, en simple.' },
      { id: 'b2u8-rp03', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['Might the meeting be long?', 'Will the meeting be long?', 'The meeting might be long.'], a: 'Might the meeting be long?', why: 'might no se usa para preguntar.' },
      { id: 'b2u8-rp04', k: 'mc', instr: '¿Cuál NO es correcta?', o: ['What you doing tonight?', 'What are you doing tonight?', 'What are you going to do tonight?'], a: 'What you doing tonight?', why: 'Falta are.' }
    ]},
    { title: 'B. Completa', items: [
      { id: 'b2u8-rp05', k: 'blank', q: 'I think it ___ (be) sunny on Saturday.', a: ["'ll be", 'will be'], why: 'Predicción: will.' },
      { id: 'b2u8-rp06', k: 'blank', q: 'I was walking to work ___ I saw the accident.', a: ['when'], why: 'when + la acción corta.' },
      { id: 'b2u8-rp07', k: 'blank', q: 'She plays the guitar very ___ (good).', a: ['well'], why: 'good → well.' },
      { id: 'b2u8-rp08', k: 'blank', q: "We ___ (meet) our new boss at ten tomorrow. It's in my calendar.", a: ["'re meeting", 'are meeting', "'re going to meet", 'are going to meet'], why: 'Cita fija: presente continuo (o going to).' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b2u8-rp09', k: 'mc', q: 'hairdresser · lawyer · accountant · résumé', o: ['résumé', 'hairdresser', 'lawyer', 'accountant'], a: 'résumé', why: 'résumé es un documento; los otros, trabajos.' },
      { id: 'b2u8-rp10', k: 'mc', q: 'apply for a job · have an interview · get a promotion · go camping', o: ['go camping', 'apply for a job', 'have an interview', 'get a promotion'], a: 'go camping', why: 'go camping es de vacaciones; los otros, de trabajo.' },
      { id: 'b2u8-rp11', k: 'mc', q: 'rent a car · buy souvenirs · eat out · get a pay raise', o: ['get a pay raise', 'rent a car', 'buy souvenirs', 'eat out'], a: 'get a pay raise', why: 'get a pay raise es del trabajo; los otros, de vacaciones.' },
      { id: 'b2u8-rp12', k: 'mc', q: 'Could I speak to…? · Can I take a message? · Thanks for calling. · Lucky you!', o: ['Lucky you!', 'Could I speak to…?', 'Can I take a message?', 'Thanks for calling.'], a: 'Lucky you!', why: 'Lucky you! muestra interés; las otras son del teléfono.' }
    ]}
  ],
  checklist: [
    '7A · Escribo dos oraciones sobre mis amigos con (not) as … as.',
    '7A · Escribo dos oraciones sobre donde vivo con comparativos y superlativos.',
    '7B · Nombro cinco cosas que hago normalmente en vacaciones.',
    '7C · Escribo lo que estaba haciendo ayer a esta hora.',
    '7C · Escribo una oración con pasado simple y pasado continuo.',
    '7D · Describo tres cosas que hice ayer con adverbios de modo.',
    '8A · Escribo dos predicciones para el próximo año.',
    '8B · Nombro tres pronombres y tres adjetivos posesivos.',
    '8C · Nombro tres cosas que hace normalmente un empleado.',
    '8C · Digo tres planes o citas que tengo para mañana.',
    '8D · Digo tres frases para cuando alguien me llama por teléfono.',
    '8D · Digo tres frases para cuando no entiendo algo.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u8-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Trabajos</b></td><td>surgeon · firefighter · scientist · journalist · travel agent · security guard · soccer coach</td></tr>
    <tr><td><b>Predicciones</b></td><td>will (seguro) · may / might (posible) · won't (no) · 'll probably · probably won't</td></tr>
    <tr><td><b>Skimming</b></td><td>título → imágenes → oraciones temáticas → idea general</td></tr>
    <tr><td><b>Pronombres</b></td><td>it, they, them, she, his, their → ¿a qué sustantivo se refieren?</td></tr>
    <tr><td><b>Futuro</b></td><td>be going to (planes) · presente continuo (citas) · the day after tomorrow</td></tr>
    <tr><td><b>Trabajo</b></td><td>see a job ad · write a résumé · apply for · have an interview · get a promotion · quit</td></tr>
    <tr><td><b>Teléfono</b></td><td>Could I speak to…? · Can I take a message? · Could you ask her to call me back?</td></tr>
    <tr><td><b>Dificultades</b></td><td>I didn't catch that. · Could you speak louder? · Did you say…? · Can you spell that?</td></tr>
  </tbody>
</table></div>
<h3>¡Terminaste el Libro 2!</h3>
<p>Antes de seguir, haz el repaso de las unidades 7 y 8 (la sección anterior y SB p.74–75), y consulta la lista de verbos irregulares de la sección siguiente cuando la necesites. El siguiente libro del estante es el Libro 3, <i>Personal Best Level 3</i> (nivel B1).</p>`,
  checklist: [
    'Nombro trabajos nuevos, también los de dos palabras.',
    'Hago predicciones con will, may, might y won\'t.',
    'Pongo probably después de will y antes de won\'t.',
    'Digo bien want y won\'t.',
    'Leo rápido usando las oraciones temáticas.',
    'Encuentro a qué sustantivo se refiere cada pronombre.',
    'Uso be going to para planes y el presente continuo para citas.',
    'Hablo del camino para conseguir un trabajo.',
    'Hago y contesto una llamada telefónica.',
    'Pido que repitan, que hablen más fuerte o que deletreen, y confirmo datos.'
  ]
});

/* ---------- Apéndice: verbos irregulares ---------- */
U.pages.push({
  id: 'b2-irregulares', lesson: 'Apéndice', skill: 'SB p.119', title: 'Lista de verbos irregulares',
  html: `
<p class="lead">Es la lista de la última página del Student's Book (SB p.119). Tiene los mismos 58 verbos que el Libro 1, pero ahora usas las <b>tres columnas</b>.</p>
<div class="note imp"><div class="nt">Para qué sirve cada columna</div><p><b>Infinitive</b> es el verbo base (go). <b>Past simple</b> es el pasado (went). <b>Past participle</b> es la forma del presente perfecto que aprendiste en la Unidad 4: <span class="en">I've been to Xela.</span> · <span class="en">She's never seen the sea.</span></p></div>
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
<div class="note rev"><div class="nt">Cómo estudiarla</div><p>Agrupa los participios por su vocal, como en la Unidad 4 (<i>won, done, sung</i> · <i>seen, eaten</i>…), y di una oración en presente perfecto con cada uno: <span class="en">I've never stolen anything!</span></p></div>`
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
