/* =========================================================
   Libro 3 · Unidad 2 · Risks and experiences
   Student's Book p.12–19 (Review 1–2: p.20–21) · Workbook p.128–133
   ========================================================= */
(function(){
var U = { n: 2, title: 'Risks and experiences', es: 'Riesgos y experiencias', color: '#12B5A5', sb: 'p.12–21', wb: 'p.128–133', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u2-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás contar tus experiencias, usar <i>phrasal verbs</i> muy comunes, adivinar palabras por el contexto, describir la naturaleza, imaginar situaciones poco probables (<i>If I won the lottery…</i>) y dar tu opinión en una conversación de grupo.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente perfecto con <i>ever</i> y <i>never</i> (repaso)</li><li>Segundo condicional</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li><i>Phrasal verbs</i></li><li>La naturaleza</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Participios en <i>-en</i></li><li>El acento de la oración</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Adivinar palabras por el contexto</li><li><i>and, also, as well, too</i></li><li>Estar de acuerdo o no</li><li>Tomar turnos</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">2A</span><span class="lt"><b>Try something new!</b><span>¡Prueba algo nuevo!</span></span><span class="lp">SB p.12</span></div>
    <div class="lesson"><span class="lc">2B</span><span class="lt"><b>An amazing story</b><span>Una historia increíble</span></span><span class="lp">SB p.14</span></div>
    <div class="lesson"><span class="lc">2C</span><span class="lt"><b>Into the wild</b><span>En la naturaleza salvaje</span></span><span class="lp">SB p.16</span></div>
    <div class="lesson"><span class="lc">2D</span><span class="lt"><b>Would you take the risk?</b><span>¿Te arriesgarías?</span></span><span class="lp">SB p.18</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Presente perfecto</b> con <i>ever / never</i> y con el pasado simple (Libro 2, 4A y 4C).</li>
      <li><b>Entender palabras que no conoces</b> (Libro 2, 1B) y <b>also / too</b> (Libro 1, 3B).</li>
      <li><b>Primer condicional</b> (Libro 3, 1C): en 2C lo comparas con el segundo.</li>
    </ul>
  </div>`
});

/* ---------- 2A Presente perfecto (repaso) ---------- */
U.pages.push({
  id: 'b3u2-perfecto', lesson: '2A', skill: 'Gramática', title: 'Presente perfecto con <i>ever</i> y <i>never</i>',
  html: `
<p class="lead">En 2A lees sobre un hombre que prueba algo nuevo durante 30 días (SB p.12). El presente perfecto para experiencias es <b>repaso</b> del Libro 2 (4A y 4C); el cuadro Grammar de SB p.13 y Grammar practice p.78 lo resumen.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Una experiencia de tu vida</td><td><span class="en">I've ridden a horse.</span><br><span class="en">She hasn't tried sushi.</span></td></tr>
    <tr><td>Preguntar y negar "en toda la vida"</td><td><span class="en">Have you ever lost your passport?</span><br><span class="en">We've never been to Petén.</span></td></tr>
    <tr><td>Dar detalles (cuándo, dónde): pasado simple</td><td><span class="en">I've climbed a volcano. I climbed Tajumulco in 2023.</span></td></tr>
  </tbody>
</table></div>
<h3>Pronunciación: participios en -en (SB p.13, ejercicio 7)</h3>
<p>La terminación <b>-en</b> suena débil, casi "ən":</p>
<ul class="ex-list">
  <li><span class="en">broken · chosen · driven · eaten · fallen · forgotten · given · spoken · taken · written</span><span class="es">roto · elegido · manejado · comido · caído · olvidado · dado · hablado · tomado · escrito</span></li>
  <li><span class="en">Have you ever forgotten your keys?</span><span class="es">¿Alguna vez olvidaste tus llaves?</span></li>
</ul>`
});

/* ---------- 2A Phrasal verbs ---------- */
U.pages.push({
  id: 'b3u2-phrasal', lesson: '2A', skill: 'Vocabulario', title: '<i>Phrasal verbs</i>',
  html: `
<p class="lead">Un <b>phrasal verb</b> es un verbo + una partícula (<i>up, on, out…</i>) que juntos tienen un significado nuevo. Vocabulary practice (SB p.93) da dieciséis muy comunes.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Phrasal verb</th><th>Significa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>turn on</b></td><td>encender</td><td><span class="en">Can you turn on the light?</span></td></tr>
    <tr><td><b>find out</b></td><td>descubrir, enterarse</td><td><span class="en">I found out the truth.</span></td></tr>
    <tr><td><b>run out of</b></td><td>quedarse sin</td><td><span class="en">We ran out of coffee.</span></td></tr>
    <tr><td><b>break down</b></td><td>descomponerse</td><td><span class="en">The bus broke down.</span></td></tr>
    <tr><td><b>throw away</b></td><td>tirar a la basura</td><td><span class="en">Throw away those old shoes.</span></td></tr>
    <tr><td><b>fill up</b></td><td>llenar</td><td><span class="en">Fill up the tank, please.</span></td></tr>
    <tr><td><b>clean up</b></td><td>limpiar, ordenar</td><td><span class="en">Clean up your room!</span></td></tr>
    <tr><td><b>look up</b></td><td>buscar (en un diccionario, en internet)</td><td><span class="en">Look up the word online.</span></td></tr>
    <tr><td><b>go on</b></td><td>continuar</td><td><span class="en">Go on. I'm listening.</span></td></tr>
    <tr><td><b>take up</b></td><td>empezar (un pasatiempo)</td><td><span class="en">I took up yoga last year.</span></td></tr>
    <tr><td><b>take care of</b></td><td>cuidar</td><td><span class="en">She takes care of her grandmother.</span></td></tr>
    <tr><td><b>fill out</b></td><td>llenar (un formulario)</td><td><span class="en">Fill out this form, please.</span></td></tr>
    <tr><td><b>give back</b></td><td>devolver</td><td><span class="en">Give me back my pen!</span></td></tr>
    <tr><td><b>give up</b></td><td>dejar (un hábito), rendirse</td><td><span class="en">He gave up coffee.</span></td></tr>
    <tr><td><b>hold on</b></td><td>esperar</td><td><span class="en">Hold on a minute.</span></td></tr>
    <tr><td><b>turn into</b></td><td>convertirse en</td><td><span class="en">The rain turned into snow.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Cómo aprenderlos</div><p>No los traduzcas palabra por palabra: <i>give up</i> no es "dar arriba". Apréndelos como una sola palabra, con un ejemplo.</p></div>`
});

/* ---------- 2B Adivinar por el contexto ---------- */
U.pages.push({
  id: 'b3u2-contexto', lesson: '2B', skill: 'Lectura', title: 'Adivinar palabras por el contexto',
  html: `
<p class="lead">En 2B lees la historia real de un escalador que quedó atrapado en un cañón (SB p.14–15). El cuadro Skill amplía lo que viste en el Libro 2 (1B):</p>
<ol>
  <li>Mira las palabras <b>antes y después</b> para saber qué <b>tipo</b> de palabra es: sustantivo, adjetivo, verbo o adverbio.</li>
  <li>Lee <b>toda la oración</b> con cuidado y adivina qué significa.</li>
</ol>
<div class="note tip"><div class="nt">Pistas del tipo de palabra</div>
  <p>Después de <i>a / the</i> suele venir un <b>sustantivo</b>. Antes de un sustantivo o después de <i>be</i>, un <b>adjetivo</b>. Si termina en <b>-ly</b>, casi siempre es <b>adverbio</b>. Si termina en <b>-ed</b> después del sujeto, es un <b>verbo</b> en pasado.</p>
</div>
<div class="reading">
  <div class="rtitle">Lost in the fog</div>
  <p><span class="en">Last year, my friend Pablo and I hiked up Acatenango Volcano.</span> <span class="en">Near the top, a thick fog came down, and we couldn't see the path.</span> <span class="en">We were exhausted after walking for eight hours, and it was freezing.</span> <span class="en">We shouted, but nobody answered.</span> <span class="en">Eventually, we heard voices and saw the lights of another group.</span> <span class="en">We were so relieved that we almost cried!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Adivina por el contexto', items: [
      { id: 'b3u2-r1', k: 'mc', keepOrder: true, q: '"exhausted" es…', o: ['sustantivo', 'adjetivo', 'verbo', 'adverbio'], a: 'adjetivo', why: 'Va después de "We were": describe cómo estaban.' },
      { id: 'b3u2-r2', k: 'mc', q: '"exhausted" significa…', o: ['muy cansados', 'muy contentos', 'perdidos'], a: 'muy cansados', why: 'Caminaron ocho horas: estaban agotados.' },
      { id: 'b3u2-r3', k: 'mc', q: '"fog" significa…', o: ['niebla', 'lluvia', 'nieve'], a: 'niebla', why: 'Por la fog no podían ver el camino.' },
      { id: 'b3u2-r4', k: 'mc', q: '"Eventually" significa…', o: ['después de un tiempo', 'nunca', 'de inmediato'], a: 'después de un tiempo', why: 'Gritaron, nadie contestó y al final oyeron voces.' },
      { id: 'b3u2-r5', k: 'mc', q: '"relieved" significa…', o: ['aliviados', 'enojados', 'aburridos'], a: 'aliviados', why: 'Casi lloraron de alivio al ver al otro grupo.' }
    ]}
  ]
});

/* ---------- 2B Conectores para agregar ---------- */
U.pages.push({
  id: 'b3u2-conectores', lesson: '2B', skill: 'Lectura', title: '<i>and, also, as well, too</i>',
  html: `
<p class="lead">El Text builder de 2B (SB p.14) junta los conectores para <b>agregar información</b>. <i>also</i> y <i>too</i> son repaso del Libro 1 (3B); <b>as well</b> es nuevo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Conector</th><th>Dónde va</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>and</b></td><td>entre dos frases</td><td><span class="en">The hotel was cheap, and it was very clean.</span></td></tr>
    <tr><td><b>also</b></td><td>antes del verbo principal (después de <i>be</i>)</td><td><span class="en">She also speaks French.</span></td></tr>
    <tr><td><b>as well</b></td><td>al final</td><td><span class="en">She speaks French as well.</span></td></tr>
    <tr><td><b>too</b></td><td>al final</td><td><span class="en">She speaks French, too.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Error común</div>
  <div class="pair"><span class="wrong"><span>Also I like hiking.</span></span><span class="right">I also like hiking. / I like hiking, too.</span></div>
</div>`
});

/* ---------- 2C La naturaleza ---------- */
U.pages.push({
  id: 'b3u2-naturaleza', lesson: '2C', skill: 'Vocabulario', title: 'La naturaleza',
  html: `
<p class="lead">En 2C conoces a una fotógrafa especialista en supervivencia (SB p.16). Vocabulary practice (SB p.95) organiza la naturaleza en tres paisajes.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Paisaje</th><th>Palabras</th></tr></thead>
  <tbody>
    <tr><td><b>rainforest</b> (selva)</td><td><span class="en">river</span> río · <span class="en">stream</span> arroyo · <span class="en">rocks</span> rocas · <span class="en">branch</span> rama · <span class="en">roots</span> raíces · <span class="en">wildlife</span> animales salvajes</td></tr>
    <tr><td><b>coast</b> (costa)</td><td><span class="en">cliff</span> acantilado · <span class="en">ocean</span> océano · <span class="en">waves</span> olas · <span class="en">shore</span> orilla · <span class="en">lightning</span> relámpago · <span class="en">thunderstorm</span> tormenta eléctrica</td></tr>
    <tr><td><b>mountains</b> (montañas)</td><td><span class="en">cave</span> cueva · <span class="en">peak</span> cima · <span class="en">valley</span> valle · <span class="en">waterfall</span> cascada · <span class="en">lake</span> lago · <span class="en">sunrise / sunset</span> amanecer / atardecer</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">We watched the sunset from the shore of Lake Atitlán.</span><span class="es">Vimos el atardecer desde la orilla del lago de Atitlán.</span></li>
  <li><span class="en">There's a beautiful waterfall in the valley.</span><span class="es">Hay una cascada hermosa en el valle.</span></li>
</ul>`
});

/* ---------- 2C Segundo condicional ---------- */
U.pages.push({
  id: 'b3u2-condicional2', lesson: '2C', skill: 'Gramática', title: 'El segundo condicional',
  html: `
<p class="lead">El <b>segundo condicional</b> habla de situaciones <b>imposibles o muy poco probables</b> (cuadro Grammar de SB p.17 y Grammar practice p.79).</p>
<div class="formula"><span class="f k">If</span><span class="op">+</span><span class="f">pasado simple</span><span class="op">,</span><span class="f k">would ('d) / wouldn't</span><span class="op">+</span><span class="f">verbo base</span></div>
<ul class="ex-list">
  <li><span class="en">If I won the lottery, I'd buy a house in Antigua.</span><span class="es">Si me ganara la lotería, compraría una casa en Antigua.</span></li>
  <li><span class="en">If we lived near the beach, we wouldn't need a pool.</span><span class="es">Si viviéramos cerca de la playa, no necesitaríamos piscina.</span></li>
  <li><span class="en">What would you do if you lost your phone?</span><span class="es">¿Qué harías si perdieras tu teléfono?</span></li>
</ul>
<div class="note imp"><div class="nt">Es pasado, pero habla del presente o del futuro</div><p>El pasado después de <i>if</i> no significa que pasó: significa que es <b>imaginario</b>. En español usamos "si tuviera… haría…".</p></div>
<div class="note tip"><div class="nt">El cuadro Look!: were</div><p>Con <i>I / he / she / it</i> se usa mucho <b>were</b>: <span class="en">If I were you, I'd say sorry.</span> (Si yo fuera tú, pediría perdón.)</p></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Primer condicional (Libro 3, 1C)</th><th>Segundo condicional</th></tr></thead>
  <tbody>
    <tr><td>Posible, real</td><td>Imaginario, poco probable</td></tr>
    <tr><td><span class="en">If I have time, I'll call you.</span></td><td><span class="en">If I had more time, I'd learn Italian.</span></td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">could (SB p.79)</div><p>Para decir que algo <b>sería posible</b>: <span class="en">If I had a car, I could drive you home.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>If I would have money, I'd travel.</span></span><span class="right">If I had money, I'd travel.</span></div>
</div>
<h3>Pronunciación: el acento (SB p.17, ejercicio 6)</h3>
<p><i>'d</i> y <i>would</i> van débiles; <b>wouldn't</b> y las palabras importantes van fuertes:</p>
<ul class="ex-list stress">
  <li><span class="en">If I <b>found</b> a <b>snake</b>, I'd <b>scream</b>.</span></li>
  <li><span class="en">I <b>wouldn't</b> <b>swim</b> there if I were <b>you</b>.</span></li>
</ul>`
});

/* ---------- 2D Estar de acuerdo y tomar turnos ---------- */
U.pages.push({
  id: 'b3u2-opinar', lesson: '2D', skill: 'Habla', title: 'Estar de acuerdo, no estarlo y tomar turnos',
  html: `
<p class="lead">En 2D, en Learning Curve hablan de tomar riesgos (SB p.18–19). El Conversation builder (SB p.18) da frases para estar o no de acuerdo, con distinta fuerza:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>De acuerdo</th><th>En desacuerdo</th></tr></thead>
  <tbody>
    <tr><td><b>Fuerte</b></td><td><span class="en">Exactly!</span><br><span class="en">Absolutely!</span></td><td><span class="en">Oh, come on!</span></td></tr>
    <tr><td><b>Normal</b></td><td><span class="en">You're right.</span><br><span class="en">True.</span></td><td><span class="en">I don't think so.</span></td></tr>
    <tr><td><b>Con dudas</b></td><td><span class="en">I suppose so.</span></td><td><span class="en">I don't know.</span><br><span class="en">I'm not sure about that.</span></td></tr>
  </tbody>
</table></div>
<h3>Tomar turnos (cuadro Skill, SB p.19)</h3>
<ul>
  <li>Espera a que el otro <b>termine</b> su idea antes de hablar.</li>
  <li>Si dos empiezan al mismo tiempo, <b>detente y discúlpate</b>: <span class="en">Sorry, go on.</span> · <span class="en">Sorry, you were saying?</span></li>
  <li>Si alguien no habla mucho, <b>invítalo</b>: <span class="en">What about you, Ana?</span> · <span class="en">Don't you think, Luis?</span></li>
</ul>
<div class="dialog" data-dlg="dlg-b3u2">
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">I think everybody should learn to swim.</span><span class="es">Creo que todos deberían aprender a nadar.</span></span></div>
  <div class="dl"><span class="who">Luis</span><span class="says"><span class="en">Absolutely! It could save your life.</span><span class="es">¡Totalmente! Te podría salvar la vida.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I'm not sure about that. Some people are really scared of water, and…</span><span class="es">No estoy seguro. Algunas personas le tienen mucho miedo al agua, y…</span></span></div>
  <div class="dl"><span class="who">Luis</span><span class="says"><span class="en">But they can… Oh, sorry. Go on.</span><span class="es">Pero pueden… Ay, perdón. Sigue.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">…and if they were forced to learn, they'd hate it.</span><span class="es">…y si los obligaran a aprender, lo odiarían.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">I suppose so. What about you, María? What do you think?</span><span class="es">Supongo. ¿Y tú, María? ¿Qué piensas?</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b3u2">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u2-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">2A</span><span class="lt"><b>Diez oraciones</b><span>Escribe diez oraciones sobre ti con los phrasal verbs de la unidad.</span></span><span class="lp">SB p.13</span></div>
  <div class="lesson"><span class="lc">2B</span><span class="lt"><b>Palabras nuevas</b><span>Busca otras palabras que no conozcas en el texto, adivina su significado y compruébalo en un diccionario.</span></span><span class="lp">SB p.15</span></div>
  <div class="lesson"><span class="lc">2C</span><span class="lt"><b>Un viaje ganado</b><span>Escribe un párrafo: ¿qué harías si ganaras un concurso para viajar a cualquier parte del mundo?</span></span><span class="lp">SB p.17</span></div>
  <div class="lesson"><span class="lc">2D</span><span class="lt"><b>Un desacuerdo</b><span>Escribe una conversación entre dos personas que no están nada de acuerdo sobre algo.</span></span><span class="lp">SB p.19</span></div>
</div>
<h3>Verbos nuevos de la Unidad 2</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">survive</span></td><td>survived</td><td>survived</td><td>sobrevivir</td></tr>
    <tr><td><span class="en">rescue</span></td><td>rescued</td><td>rescued</td><td>rescatar</td></tr>
    <tr><td><span class="en">trap</span></td><td>trapped</td><td>trapped</td><td>atrapar</td></tr>
    <tr><td><span class="en">realize</span></td><td>realized</td><td>realized</td><td>darse cuenta</td></tr>
    <tr><td><span class="en">hurry</span></td><td>hurried</td><td>hurried</td><td>apurarse</td></tr>
    <tr><td><span class="en">fall</span></td><td>fell</td><td>fallen</td><td>caer(se)</td></tr>
    <tr><td><span class="en">forget</span></td><td>forgot</td><td>forgotten</td><td>olvidar</td></tr>
    <tr><td><span class="en">throw</span></td><td>threw</td><td>thrown</td><td>tirar, lanzar</td></tr>
    <tr><td><span class="en">hold</span></td><td>held</td><td>held</td><td>sostener</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u2-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: experiencias, condicionales y conectores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Presente perfecto y pasado', items: [
      { id: 'b3u2-g01', k: 'blank', q: 'Have you ever ___ (write) a song?', a: ['written'], why: 'write – wrote – written.' },
      { id: 'b3u2-g02', k: 'blank', q: "I've never ___ (fall) off a horse.", a: ['fallen'], why: 'fall – fell – fallen.' },
      { id: 'b3u2-g03', k: 'mc', q: '"Have you been to Mexico?" "Yes, I ___ there in 2020."', o: ['went', "'ve been", "'ve gone"], a: 'went', why: 'Detalle con fecha: pasado simple.' },
      { id: 'b3u2-g04', k: 'mc', q: 'She ___ never eaten sushi.', o: ['has', 'have', 'did'], a: 'has', why: 'She → has.' }
    ]},
    { title: 'B. Segundo condicional', items: [
      { id: 'b3u2-g05', k: 'blank', q: 'If I ___ (have) more money, I\'d travel around the world.', a: ['had'], why: 'if + pasado simple.' },
      { id: 'b3u2-g06', k: 'blank', q: 'If she lived closer, she ___ (visit) us more often.', a: ["'d visit", 'would visit'], why: 'Resultado: would + verbo.' },
      { id: 'b3u2-g07', k: 'blank', q: 'If I ___ (be) you, I wouldn\'t buy that car.', a: ['were', 'was'], show: 'were', why: 'If I were you…' },
      { id: 'b3u2-g08', k: 'blank', q: 'What ___ you do if you saw a bear?', a: ['would'], why: 'Pregunta: What would you do…?' },
      { id: 'b3u2-g09', k: 'mc', instr: '¿Cuál es imaginaria (segundo condicional)?', o: ["If I were the president, I'd change the law.", "If it rains, I'll stay home.", 'If you heat ice, it melts.'], a: "If I were the president, I'd change the law.", why: 'Situación muy poco probable: if + pasado, would.' },
      { id: 'b3u2-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ["If I knew her number, I'd call her.", "If I would know her number, I'd call her.", 'If I know her number, I would called her.'], a: "If I knew her number, I'd call her.", why: 'if + pasado; would + verbo base.' },
      { id: 'b3u2-g11', k: 'write', instr: 'Escribe la oración con el segundo condicional:', q: 'if / I / have / a car / I / drive / to work', a: ["If I had a car, I'd drive to work", "If I had a car I'd drive to work", 'If I had a car, I would drive to work'], show: "If I had a car, I'd drive to work.", why: 'if + had, would + drive.' }
    ]},
    { title: 'C. and, also, as well, too', items: [
      { id: 'b3u2-g12', k: 'mc', instr: '¿Cuál es correcta?', o: ['He also plays the guitar.', 'Also he plays the guitar.', 'He plays also the guitar.'], a: 'He also plays the guitar.', why: 'also va antes del verbo principal.' },
      { id: 'b3u2-g13', k: 'blank', q: 'The view was beautiful, and the food was great as ___.', a: ['well'], why: 'as well al final.' },
      { id: 'b3u2-g14', k: 'blank', q: 'I like climbing, and I like hiking, ___.', a: ['too'], why: 'too al final, con coma.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u2-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: phrasal verbs, naturaleza y opiniones',
  html: `<p class="lead">Vocabulario de la unidad y frases para opinar. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Phrasal verbs', items: [
      { id: 'b3u2-v01', k: 'mc', q: "Oh no! We've run ___ of gas.", o: ['out', 'up', 'away'], a: 'out', why: 'run out of = quedarse sin.' },
      { id: 'b3u2-v02', k: 'mc', q: 'My car ___ down on the highway.', o: ['broke', 'gave', 'turned'], a: 'broke', why: 'break down = descomponerse.' },
      { id: 'b3u2-v03', k: 'mc', q: "I don't know this word. I'll look it ___.", o: ['up', 'on', 'out'], a: 'up', why: 'look up = buscar.' },
      { id: 'b3u2-v04', k: 'mc', q: 'She ___ up smoking last year.', o: ['gave', 'took', 'filled'], a: 'gave', why: 'give up = dejar un hábito.' },
      { id: 'b3u2-v05', k: 'mc', q: 'Can you ___ care of my dog this weekend?', o: ['take', 'hold', 'give'], a: 'take', why: 'take care of = cuidar.' },
      { id: 'b3u2-v06', k: 'mc', q: '___ on! I\'m coming.', o: ['Hold', 'Turn', 'Fill'], a: 'Hold', why: 'hold on = esperar.' },
      { id: 'b3u2-v07', k: 'write', instr: 'Traduce al inglés:', q: 'descubrir, enterarse', a: ['find out'], why: 'find out.' }
    ]},
    { title: 'B. Naturaleza', items: [
      { id: 'b3u2-v08', k: 'mc', q: 'The water falls 30 meters. It\'s a beautiful ___.', o: ['waterfall', 'valley', 'cave'], a: 'waterfall', why: 'waterfall = cascada.' },
      { id: 'b3u2-v09', k: 'mc', q: 'We climbed to the ___ of the mountain.', o: ['peak', 'shore', 'root'], a: 'peak', why: 'peak = cima.' },
      { id: 'b3u2-v10', k: 'mc', q: 'The surfers waited for big ___.', o: ['waves', 'branches', 'streams'], a: 'waves', why: 'waves = olas.' },
      { id: 'b3u2-v11', k: 'write', instr: 'Traduce al inglés:', q: 'cueva', a: ['cave', 'a cave'], show: 'cave', why: 'cave.' }
    ]},
    { title: 'C. Opinar y tomar turnos', items: [
      { id: 'b3u2-v12', k: 'mc', instr: 'Estás totalmente de acuerdo:', o: ['Absolutely!', 'I suppose so.', "I'm not sure about that."], a: 'Absolutely!', why: 'Fuerte: Absolutely!' },
      { id: 'b3u2-v13', k: 'mc', instr: 'No estás de acuerdo, pero con dudas:', o: ["I'm not sure about that.", 'Oh, come on!', 'Exactly!'], a: "I'm not sure about that.", why: 'Con dudas: I\'m not sure about that.' },
      { id: 'b3u2-v14', k: 'mc', instr: 'Empezaste a hablar al mismo tiempo que otra persona. Dices…', o: ['Sorry, go on.', 'Be quiet!', 'Exactly!'], a: 'Sorry, go on.', why: 'Te detienes y te disculpas.' },
      { id: 'b3u2-v15', k: 'blank', q: 'What ___ you, Sofía? Do you agree?', a: ['about'], why: 'What about you…? invita a otra persona.' },
      { id: 'b3u2-v16', k: 'listen', instr: 'Escucha. ¿Está de acuerdo? Escribe yes o no.', say: "Oh, come on! That's not true at all.", a: ['no'], why: '"Oh, come on!" es desacuerdo fuerte.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2A ---------- */
U.pages.push({
  id: 'b3u2-ewb-2a', lesson: 'eWorkbook', skill: '2A · Language', title: 'Como en tu eWorkbook: 2A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 3 eWorkbook</i>, Unit 2), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: presente perfecto o pasado', note: 'Como en la plataforma: elige de la lista para completar la conversación.', items: [
      { id: 'b3u2-w001', k: 'drop', keepOrder: true, q: 'Andrea: ___ you ever been to a volcano, Luis?', o: ['Have', 'Did'], a: 'Have', why: 'ever + participio: Have you ever been…?' },
      { id: 'b3u2-w002', k: 'drop', keepOrder: true, q: "Luis: No, I ___, but I'd love to. And you?", o: ["haven't", "didn't"], a: "haven't", why: "Have…? → No, I haven't." },
      { id: 'b3u2-w003', k: 'drop', keepOrder: true, q: 'Andrea: Yes, I ___ up Pacaya when I was fifteen.', o: ['went', 'have gone'], a: 'went', why: 'Momento terminado (when I was fifteen): went.' },
      { id: 'b3u2-w004', k: 'drop', keepOrder: true, q: 'Luis: My cousin has just ___ for Petén. He\'s there until Sunday.', o: ['left', 'leave'], a: 'left', why: 'has + participio: left.' },
      { id: 'b3u2-w005', k: 'drop', keepOrder: true, q: 'Andrea: Lucky him! ___ he been there before?', o: ['Has', 'Have'], a: 'Has', why: 'he → Has.' },
      { id: 'b3u2-w006', k: 'drop', keepOrder: true, q: "Luis: Yes, he's ___ there twice.", o: ['been', 'went'], a: 'been', why: 'has + been.' },
      { id: 'b3u2-w007', k: 'drop', keepOrder: true, q: "Luis: But his girlfriend has ___ been in the jungle before.", o: ['never', 'ever'], a: 'never', why: 'Afirmativo con sentido negativo: never.' }
    ]},
    { title: '2 · Grammar: completa las conversaciones', note: 'Como en la plataforma: escribe una o dos palabras.', items: [
      { id: 'b3u2-w008', k: 'blank', q: 'A: ___ you ever eaten iguana?', a: ['Have'], why: 'Have you ever…?' },
      { id: 'b3u2-w009', k: 'blank', q: 'B: Yes, I ___ it in Petén last year. It was OK!', a: ['ate', 'tried'], show: 'ate', why: 'last year → pasado simple.' },
      { id: 'b3u2-w010', k: 'blank', q: 'A: Have you ___ been to Mexico City?', a: ['ever'], why: 'Have you ever been…?' },
      { id: 'b3u2-w011', k: 'blank', q: "B: Yes, I ___ there three times.", a: ["'ve been", 'have been'], show: "'ve been", why: 'Experiencia: have been.' },
      { id: 'b3u2-w012', k: 'blank', q: 'A: Have you ever ridden a horse? B: No, I have ___ done that.', a: ['never'], why: 'I have never…' },
      { id: 'b3u2-w013', k: 'blank', q: "A: ___ your brother ever lost his phone?", a: ['Has'], why: 'your brother → Has.' },
      { id: 'b3u2-w014', k: 'blank', q: 'B: Yes, he ___ it on the bus last month.', a: ['lost'], why: 'last month → lost.' },
      { id: 'b3u2-w015', k: 'blank', q: "A: Has your mom ever been to the beach? B: No, she ___.", a: ["hasn't", 'has not'], why: "No, she hasn't." }
    ]},
    { title: '3 · Pronunciation: participios irregulares', note: 'En la plataforma grabas tu voz. Aquí escucha, elige el participio que oyes y repite.', items: [
      { id: 'b3u2-w016', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I've never driven a truck.", o: ['driven', 'drove'], a: 'driven', why: "I've never driven a truck." },
      { id: 'b3u2-w017', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'Have you ever written a song?', o: ['written', 'wrote'], a: 'written', why: 'Have you ever written a song?' },
      { id: 'b3u2-w018', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "She's never spoken to him.", o: ['spoken', 'spoke'], a: 'spoken', why: "She's never spoken to him." },
      { id: 'b3u2-w019', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'He took the bus yesterday.', o: ['taken', 'took'], a: 'took', why: 'He took the bus yesterday.' },
      { id: 'b3u2-w020', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'Have you chosen a name for the dog?', o: ['chosen', 'chose'], a: 'chosen', why: 'Have you chosen a name for the dog?' },
      { id: 'b3u2-w021', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "We've never forgotten your birthday.", o: ['forgotten', 'forgot'], a: 'forgotten', why: "We've never forgotten your birthday." }
    ]},
    { title: '4 · Vocabulary: une las partes', note: 'Como en la plataforma: une las dos partes de cada oración con phrasal verb.', items: [
      { id: 'b3u2-w022', k: 'match', pairs: [['Our old bus broke', 'down on the way to Xela.'], ['I want to find', 'out who ate my cake.'], ["We've run", 'out of milk.']], why: 'break down, find out, run out of.' },
      { id: 'b3u2-w023', k: 'match', pairs: [["It's so dark. Can you turn", 'on the light?'], ['I want to get in shape, so I took', 'up running.'], ["I didn't know the word, so I looked it", 'up online.']], why: 'turn on, take up, look up.' }
    ]},
    { title: '5 · Vocabulary: completa el phrasal verb', note: 'Como en la plataforma: escribe la palabra que falta.', items: [
      { id: 'b3u2-w024', k: 'blank', q: "Can I borrow your pen? I'll give it ___ after class.", a: ['back'], why: 'give back = devolver.' },
      { id: 'b3u2-w025', k: 'blank', q: "Sorry I interrupted you. Please go ___.", a: ['on'], why: 'go on = continuar.' },
      { id: 'b3u2-w026', k: 'blank', q: 'We need gas. Can you fill ___ the tank?', a: ['up'], why: 'fill up = llenar.' },
      { id: 'b3u2-w027', k: 'blank', q: 'The light rain turned ___ a big storm.', a: ['into'], why: 'turn into = convertirse en.' },
      { id: 'b3u2-w028', k: 'blank', q: 'The party was great, but now we have to clean ___.', a: ['up'], why: 'clean up = limpiar, ordenar.' },
      { id: 'b3u2-w029', k: 'blank', q: 'Please fill ___ this form with your name and address.', a: ['out'], why: 'fill out = llenar (un formulario).' },
      { id: 'b3u2-w030', k: 'blank', q: "Hold ___! I'll be ready in two minutes.", a: ['on'], why: 'hold on = esperar.' },
      { id: 'b3u2-w031', k: 'blank', q: 'My dad gave ___ smoking ten years ago.', a: ['up'], why: 'give up = dejar (un hábito).' },
      { id: 'b3u2-w032', k: 'blank', q: "Don't throw ___ those bottles. We can use them again.", a: ['away'], why: 'throw away = tirar a la basura.' },
      { id: 'b3u2-w033', k: 'blank', q: 'My aunt takes care ___ my grandma.', a: ['of'], why: 'take care of = cuidar.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2B ---------- */
U.pages.push({
  id: 'b3u2-ewb-2b', lesson: 'eWorkbook', skill: '2B · Skills', title: 'Como en tu eWorkbook: 2B',
  html: `<p class="lead">Lee el artículo. Las palabras en negrita las vas a adivinar por el contexto en el ejercicio 2.</p>
<div class="reading paras">
  <div class="rtitle">River tubing: fun or frightening?</div>
  <p><span class="en" data-n="1">Sitting in a big rubber tube and floating down a fast river might sound crazy to most people. But for <b>adrenaline junkies</b>, it's the perfect weekend activity.</span><span class="en" data-n="2">Everyone wears a helmet and a life jacket. Before they start, a guide explains how to <b>paddle</b> with their hands and how to <b>grab</b> the rope if they fall into the water. <b>Beginners</b> usually start on the slower parts of the river.</span><span class="en" data-n="3">"It was <b>unforgettable</b>!" says Marisol, a nurse from Mixco. "The views of the canyon were <b>breathtaking</b>. But I fell in twice, and I was completely <b>soaked</b>. I'm not sure I'd do it again!"</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: True, False o Not enough information', note: 'Como en la plataforma: si el texto no lo dice, elige Not enough information.', items: [
      { id: 'b3u2-w034', k: 'mc', keepOrder: true, q: 'Everyone has to wear a helmet.', o: ['True', 'False', 'Not enough information'], a: 'True', why: '"Everyone wears a helmet".' },
      { id: 'b3u2-w035', k: 'mc', keepOrder: true, q: 'Beginners start on the fastest parts of the river.', o: ['True', 'False', 'Not enough information'], a: 'False', why: 'Empiezan en las partes más lentas.' },
      { id: 'b3u2-w036', k: 'mc', keepOrder: true, q: 'The guide is also a doctor.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no lo dice.' },
      { id: 'b3u2-w037', k: 'mc', keepOrder: true, q: 'Marisol fell into the water.', o: ['True', 'False', 'Not enough information'], a: 'True', why: '"I fell in twice".' },
      { id: 'b3u2-w038', k: 'mc', keepOrder: true, q: 'Marisol is sure she wants to do it again.', o: ['True', 'False', 'Not enough information'], a: 'False', why: '"I\'m not sure I\'d do it again!"' },
      { id: 'b3u2-w039', k: 'mc', keepOrder: true, q: 'Marisol went with her brother.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no dice con quién fue.' }
    ]},
    { title: '2 · Reading: adivina por el contexto', note: 'Como en la plataforma: busca la palabra en negrita en el texto y elige su significado.', items: [
      { id: 'b3u2-w040', k: 'mc', q: 'An adrenaline junkie is someone who ___', o: ['loves exciting and dangerous activities.', 'works on a river.', "doesn't like sports."], a: 'loves exciting and dangerous activities.', why: 'Para ellos es "the perfect weekend activity".' },
      { id: 'b3u2-w041', k: 'mc', q: 'If you paddle, you ___', o: ['move through water with your hands.', 'stop moving.', 'jump into the water.'], a: 'move through water with your hands.', why: '"paddle with their hands".' },
      { id: 'b3u2-w042', k: 'mc', q: 'If you grab something, you ___', o: ['take hold of it quickly.', 'throw it away.', 'look at it.'], a: 'take hold of it quickly.', why: 'Agarras la cuerda si te caes.' },
      { id: 'b3u2-w043', k: 'mc', q: 'A beginner is someone who ___', o: ['is doing something for the first time.', 'teaches other people.', 'is very good at something.'], a: 'is doing something for the first time.', why: 'Empiezan en la parte más fácil.' },
      { id: 'b3u2-w044', k: 'mc', q: 'Something unforgettable is something ___', o: ['you will always remember.', 'very boring.', 'very short.'], a: 'you will always remember.', why: 'un- + forget + -able.' },
      { id: 'b3u2-w045', k: 'mc', q: 'Breathtaking views are ___', o: ['amazing to look at.', 'dangerous.', 'dark.'], a: 'amazing to look at.', why: 'Habla de las vistas del cañón.' },
      { id: 'b3u2-w046', k: 'mc', q: 'If you are soaked, you are ___', o: ['completely wet.', 'very tired.', 'very cold.'], a: 'completely wet.', why: 'Se cayó al agua dos veces.' }
    ]},
    { title: '3 · Reading: and, also, as well, too', note: 'Como en la plataforma: elige el conector correcto.', items: [
      { id: 'b3u2-w047', k: 'drop', keepOrder: true, q: 'It was exciting, ___ it was a little scary.', o: ['and', 'also', 'too'], a: 'and', why: 'and une dos oraciones.' },
      { id: 'b3u2-w048', k: 'drop', keepOrder: true, q: 'Marisol fell in, and she ___ lost her sunglasses.', o: ['and', 'also', 'too'], a: 'also', why: 'also va antes del verbo.' },
      { id: 'b3u2-w049', k: 'drop', keepOrder: true, q: 'The guide gave us helmets. He gave us life jackets, ___.', o: ['and', 'also', 'as well'], a: 'as well', why: 'as well va al final.' },
      { id: 'b3u2-w050', k: 'drop', keepOrder: true, q: 'The water was cold. It was very fast, ___.', o: ['and', 'also', 'too'], a: 'too', why: 'too va al final.' },
      { id: 'b3u2-w051', k: 'drop', keepOrder: true, q: "It's a fun sport, ___ it isn't expensive.", o: ['and', 'also', 'as well'], a: 'and', why: 'and une dos oraciones.' },
      { id: 'b3u2-w052', k: 'drop', keepOrder: true, q: 'We saw monkeys, and we ___ saw a toucan.', o: ['and', 'also', 'too'], a: 'also', why: 'also va antes del verbo.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2C ---------- */
U.pages.push({
  id: 'b3u2-ewb-2c', lesson: 'eWorkbook', skill: '2C · Language', title: 'Como en tu eWorkbook: 2C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: segundo condicional', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b3u2-w053', k: 'mc', q: 'If you could have any job in the world, ___?', o: ['what would you do', 'what do you do', 'what will you do'], a: 'what would you do', why: 'Situación imaginaria: would.' },
      { id: 'b3u2-w054', k: 'mc', q: "You'd feel better ___.", o: ['if you ate more vegetables', 'if you eat more vegetables', 'if you are eating more vegetables'], a: 'if you ate more vegetables', why: 'if + pasado.' },
      { id: 'b3u2-w055', k: 'mc', q: 'If you called your aunt, ___.', o: ['she could help you', 'she can help you', 'she will help you'], a: 'she could help you', why: 'if + pasado, could + verbo.' },
      { id: 'b3u2-w056', k: 'mc', q: 'We would go to the beach more ___.', o: ['if we lived near the ocean', 'if we live near the ocean', 'if we will live near the ocean'], a: 'if we lived near the ocean', why: 'if + pasado.' },
      { id: 'b3u2-w057', k: 'mc', q: 'If you found a wallet in the street, ___?', o: ['what would you do', 'what did you do', 'what are you doing'], a: 'what would you do', why: 'Situación imaginaria: would.' },
      { id: 'b3u2-w058', k: 'mc', q: "I'd buy a motorcycle ___.", o: ['if I had more money', 'if I have more money', 'if I will have more money'], a: 'if I had more money', why: 'if + pasado (had).' }
    ]},
    { title: '2 · Grammar: completa', note: 'Como en la plataforma: escribe el verbo entre paréntesis en la forma correcta.', items: [
      { id: 'b3u2-w059', k: 'blank', q: "If Carlos ___ enough money, he'd travel to Peru. (save)", a: ['saved'], why: 'if + pasado.' },
      { id: 'b3u2-w060', k: 'blank', q: 'If I were you, I ___ to the doctor. (go)', a: ["'d go", 'would go'], show: 'would go', why: 'Consejo: If I were you, I\'d…' },
      { id: 'b3u2-w061', k: 'blank', q: "If she ___ more free time, she'd learn to paint. (have)", a: ['had'], why: 'if + had.' },
      { id: 'b3u2-w062', k: 'blank', q: 'Pedro ___ better grades if he studied more. (get)', a: ['would get', "'d get"], show: 'would get', why: 'would + verbo.' },
      { id: 'b3u2-w063', k: 'blank', q: 'If you lived closer, we ___ each other more often. (see)', a: ["'d see", 'would see'], show: 'would see', why: 'would + verbo.' },
      { id: 'b3u2-w064', k: 'blank', q: 'If I ___ the lottery, I would build a school. (win)', a: ['won'], why: 'if + pasado (won).' }
    ]},
    { title: '3 · Pronunciation: palabras fuertes', note: 'Como en la plataforma: marca las dos palabras que suenan fuertes. Escucha y repite.', items: [
      { id: 'b3u2-w065', k: 'check', keepOrder: true, say: "If I were rich, I'd be happy.", q: "If I were rich, I'd be happy. (2)", o: ['If', 'I', 'were', 'rich', "I'd", 'be', 'happy'], a: ['rich', 'happy'], why: 'rich y happy llevan la información.' },
      { id: 'b3u2-w066', k: 'check', keepOrder: true, say: 'She would move to Xela if she could.', q: 'She would move to Xela if she could. (2)', o: ['She', 'would', 'move', 'to', 'Xela', 'if', 'she', 'could'], a: ['move', 'Xela'], why: 'move y Xela llevan la información.' },
      { id: 'b3u2-w067', k: 'check', keepOrder: true, say: 'If you could visit any country, where would you go?', q: 'If you could visit any country, where would you go? (2)', o: ['If', 'you', 'could', 'visit', 'any', 'country', 'where', 'would', 'you', 'go'], a: ['country', 'go'], why: 'country y go son las palabras clave.' },
      { id: 'b3u2-w068', k: 'check', keepOrder: true, say: "I'd come to the party if I didn't have to work.", q: "I'd come to the party if I didn't have to work. (2)", o: ["I'd", 'come', 'to', 'the', 'party', 'if', 'I', "didn't", 'have', 'to', 'work'], a: ['party', 'work'], why: 'party y work son las palabras clave.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras para formar la palabra de la definición.', items: [
      { id: 'b3u2-w069', k: 'blank', q: 'water that falls from a high place: TALLWAFER → ___', a: ['waterfall'], why: 'waterfall = cascada.' },
      { id: 'b3u2-w070', k: 'blank', q: 'a very high rock wall, often next to the ocean: FLICF → ___', a: ['cliff'], why: 'cliff = acantilado.' },
      { id: 'b3u2-w071', k: 'blank', q: 'a big hole in a mountain or under the ground: VACE → ___', a: ['cave'], why: 'cave = cueva.' },
      { id: 'b3u2-w072', k: 'blank', q: 'when the sun goes down in the evening: STENUS → ___', a: ['sunset'], why: 'sunset = atardecer.' },
      { id: 'b3u2-w073', k: 'blank', q: 'the top of a mountain: KAPE → ___', a: ['peak'], why: 'peak = cima.' },
      { id: 'b3u2-w074', k: 'blank', q: 'a storm with lightning and loud noises: DRUNMSTROTEH → ___', a: ['thunderstorm'], why: 'thunderstorm = tormenta eléctrica.' }
    ]},
    { title: '5 · Vocabulary: completa la palabra', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b3u2-w075', k: 'blank', q: "Let's swim in the r___. The water is clean and cool.", a: ['iver', 'river'], show: 'river', why: 'river = río.' },
      { id: 'b3u2-w076', k: 'blank', q: 'We sat on the s___ and watched the boats on the lake.', a: ['hore', 'shore'], show: 'shore', why: 'shore = orilla.' },
      { id: 'b3u2-w077', k: 'blank', q: 'A monkey was sitting on a b___ of the tree.', a: ['ranch', 'branch'], show: 'branch', why: 'branch = rama.' },
      { id: 'b3u2-w078', k: 'blank', q: 'Be careful! The r___s near the waterfall are wet.', a: ['ock', 'rocks'], show: 'rocks', why: 'rock = roca.' },
      { id: 'b3u2-w079', k: 'blank', q: 'We saw a lot of w___ in the forest: birds, monkeys, and snakes.', a: ['ildlife', 'wildlife'], show: 'wildlife', why: 'wildlife = fauna.' },
      { id: 'b3u2-w080', k: 'blank', q: 'The house is in a green v___ between two mountains.', a: ['alley', 'valley'], show: 'valley', why: 'valley = valle.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2D ---------- */
U.pages.push({
  id: 'b3u2-ewb-2d', lesson: 'eWorkbook', skill: '2D · Skills', title: 'Como en tu eWorkbook: 2D',
  html: `<p class="lead">Rosa y Héctor hablan de sus vacaciones. Los ejercicios 1 y 3 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la conversación.', audio: { label: 'Rosa y Héctor', say: ["We need to decide where to go on vacation.", "Absolutely! I feel like doing something adventurous, like climbing a volcano. What about you, Rosa?", "I don't know. I'd prefer something relaxing.", "Oh, come on! We can relax at home. Don't you think so?", "I'm not sure about that. I'm really tired. What about a small hotel by a lake?", "Sorry, you were saying?", "A small hotel by a lake. We could go kayaking in the morning and relax in the afternoon.", "I suppose so. That sounds good, actually. You're right. Let's do that!"] }, items: [
      { id: 'b3u2-w081', k: 'mc', keepOrder: true, q: 'Héctor wants an adventurous vacation.', o: ['True', 'False'], a: 'True', why: '"something adventurous, like climbing a volcano".' },
      { id: 'b3u2-w082', k: 'mc', keepOrder: true, q: 'Rosa loves Héctor\'s first idea.', o: ['True', 'False'], a: 'False', why: 'Ella prefiere algo tranquilo.' },
      { id: 'b3u2-w083', k: 'mc', keepOrder: true, q: 'Rosa suggests a hotel by a lake.', o: ['True', 'False'], a: 'True', why: '"What about a small hotel by a lake?"' },
      { id: 'b3u2-w084', k: 'mc', keepOrder: true, q: "They don't agree on a vacation.", o: ['True', 'False'], a: 'False', why: 'Al final: "Let\'s do that!"' }
    ]},
    { title: '2 · Speaking: ¿qué tan de acuerdo?', note: 'Como en la plataforma: une cada frase con lo que expresa.', items: [
      { id: 'b3u2-w085', k: 'match', pairs: [['Absolutely!', 'I agree completely.'], ['I suppose so.', 'I agree, but not very strongly.'], ["I'm not sure about that.", 'I disagree politely.']], why: 'Hay frases fuertes y frases suaves.' },
      { id: 'b3u2-w086', k: 'match', pairs: [['Oh, come on!', 'I disagree strongly.'], ["You're right.", 'I agree with your idea.'], ["I don't know.", "I'm not sure what I think."]], why: 'Hay frases fuertes y frases suaves.' }
    ]},
    { title: '3 · Speaking: tomar turnos', note: 'Como en la plataforma: completa las frases para dar la palabra. Escucha otra vez para revisar.', items: [
      { id: 'b3u2-w087', k: 'blank', q: 'I feel like doing something adventurous. What ___, Rosa?', a: ['about you'], why: 'What about you?' },
      { id: 'b3u2-w088', k: 'blank', q: 'We can relax at home. ___ think so?', a: ["Don't you", 'Do not you'], show: "Don't you", why: "Don't you think so?" },
      { id: 'b3u2-w089', k: 'blank', q: 'Sorry, you ___?', a: ['were saying'], why: 'Sorry, you were saying?' },
      { id: 'b3u2-w090', k: 'blank', q: 'Oh, sorry. Go ___, Rosa.', a: ['ahead', 'on'], show: 'ahead', why: 'Go ahead. / Go on.' }
    ]},
    { title: '4 · Speaking: responde a la opinión', note: 'En la plataforma respondes con tu voz. Aquí escucha la opinión y elige la respuesta que se pide.', items: [
      { id: 'b3u2-w091', k: 'mc', instr: 'Estás totalmente de acuerdo.', say: 'Everybody should learn to swim.', o: ['Absolutely! It could save your life.', "I don't think so.", 'I suppose so.'], a: 'Absolutely! It could save your life.', why: 'Acuerdo total: Absolutely!' },
      { id: 'b3u2-w092', k: 'mc', instr: 'No estás de acuerdo, pero lo dices con educación.', say: 'Climbing volcanoes is too dangerous.', o: ["I'm not sure about that. It's safe with a guide.", 'Exactly!', 'Oh, come on! That\'s crazy!'], a: "I'm not sure about that. It's safe with a guide.", why: "Desacuerdo suave: I'm not sure about that." },
      { id: 'b3u2-w093', k: 'mc', instr: 'Estás de acuerdo, pero no mucho.', say: 'Vacations by the beach are the best.', o: ['I suppose so, but I prefer the mountains.', 'Absolutely!', "I don't know."], a: 'I suppose so, but I prefer the mountains.', why: 'Acuerdo débil: I suppose so.' },
      { id: 'b3u2-w094', k: 'mc', instr: 'No estás de acuerdo para nada.', say: "Students shouldn't travel. It's a waste of time.", o: ["Oh, come on! You learn so much when you travel.", "You're right.", 'I suppose so.'], a: "Oh, come on! You learn so much when you travel.", why: 'Desacuerdo fuerte: Oh, come on!' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 2 ---------- */
U.pages.push({
  id: 'b3u2-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 2', title: 'Como en tu eWorkbook: Review 2',
  html: `<p class="lead">Julia habla de un curso de seguridad en la montaña. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿en qué orden?', note: 'Como en la plataforma: escucha y elige en qué orden (1–5) habla de cada cosa.', audio: { label: 'Podcast: Mountain safety', say: ["Last month, I took a mountain safety course. The people in my group were very different: students, a doctor, even a grandmother!", "First, we learned how to stay warm at night. Then the teacher showed us how to find clean water. That was the most important thing.", "After that, we learned how to use the sun to know which direction to walk. Finally, we learned how to ask for help with a whistle and a small mirror.", "I took the course because I love hiking, and I want to be ready if something goes wrong. I won't hunt for food, though. I'm a vegetarian!"] }, items: [
      { id: 'b3u2-w095', k: 'drop', keepOrder: true, q: 'how to find clean water → ___', o: ['1', '2', '3', '4', '5'], a: '3', why: 'Después de cómo mantenerse calientes.' },
      { id: 'b3u2-w096', k: 'drop', keepOrder: true, q: 'which direction to walk → ___', o: ['1', '2', '3', '4', '5'], a: '4', why: '"After that, we learned how to use the sun…"' },
      { id: 'b3u2-w097', k: 'drop', keepOrder: true, q: 'the people in the group → ___', o: ['1', '2', '3', '4', '5'], a: '1', why: 'Es lo primero que dice.' },
      { id: 'b3u2-w098', k: 'drop', keepOrder: true, q: 'how to ask for help → ___', o: ['1', '2', '3', '4', '5'], a: '5', why: '"Finally…"' },
      { id: 'b3u2-w099', k: 'drop', keepOrder: true, q: 'how to stay warm → ___', o: ['1', '2', '3', '4', '5'], a: '2', why: '"First, we learned how to stay warm".' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y completa.', items: [
      { id: 'b3u2-w100', k: 'mc', q: 'Julia took the course because ___', o: ['she loves hiking.', 'her friend got lost.', 'she works on a mountain.'], a: 'she loves hiking.', why: '"I took the course because I love hiking".' },
      { id: 'b3u2-w101', k: 'mc', q: 'The most important thing she learned was how to ___', o: ['find clean water.', 'cook outside.', 'build a house.'], a: 'find clean water.', why: '"That was the most important thing".' },
      { id: 'b3u2-w102', k: 'mc', q: 'She used the sun to ___', o: ['know which direction to walk.', 'stay warm.', 'find food.'], a: 'know which direction to walk.', why: '"use the sun to know which direction to walk".' },
      { id: 'b3u2-w103', k: 'mc', q: 'To ask for help, they used ___', o: ['a whistle and a mirror.', 'a phone.', 'a fire.'], a: 'a whistle and a mirror.', why: '"a whistle and a small mirror".' },
      { id: 'b3u2-w104', k: 'mc', q: "She won't hunt because ___", o: ["she's a vegetarian.", "it's too difficult.", 'animals scare her.'], a: "she's a vegetarian.", why: '"I\'m a vegetarian!"' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 2 (lectura) ---------- */
U.pages.push({
  id: 'b3u2-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 2', title: 'Como en tu eWorkbook: Review 2 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">One new thing every month</div>
  <p><span class="en" data-n="1">Last year, I decided to try something new every month. Here are some of the things I did.</span><span class="en" data-n="2">In January, I went rock climbing for the first time. I was terrified, but my instructor was patient, and I reached the top!</span><span class="en" data-n="3">In March, I joined a choir. I've never been a good singer, but nobody cared. Now I sing with them every Thursday.</span><span class="en" data-n="4">Not everything was a success. In June, I tried to make sushi. It was a disaster, and my kitchen was a mess for days!</span><span class="en" data-n="5">Should you try it, too? I definitely think so. If you only do the same things, you'll never know what you're missing.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿de qué habla?', note: 'Como en la plataforma: marca todas las cosas de las que habla el autor.', items: [
      { id: 'b3u2-w105', k: 'check', q: 'What does the writer talk about?', o: ['a sport', 'music', 'cooking', 'learning a language', 'a trip abroad', 'a new job'], a: ['a sport', 'music', 'cooking'], why: 'Escalar, el coro y el sushi.' }
    ]},
    { title: '2 · Reading: ¿verdadero o falso?', note: 'Como en la plataforma: según el blog.', items: [
      { id: 'b3u2-w106', k: 'mc', keepOrder: true, q: 'The writer tried something new every week.', o: ['True', 'False'], a: 'False', why: 'Cada mes.' },
      { id: 'b3u2-w107', k: 'mc', keepOrder: true, q: 'The writer was scared when climbing.', o: ['True', 'False'], a: 'True', why: '"I was terrified".' },
      { id: 'b3u2-w108', k: 'mc', keepOrder: true, q: 'The writer is a very good singer.', o: ['True', 'False'], a: 'False', why: '"I\'ve never been a good singer".' },
      { id: 'b3u2-w109', k: 'mc', keepOrder: true, q: 'The sushi was a success.', o: ['True', 'False'], a: 'False', why: '"It was a disaster".' },
      { id: 'b3u2-w110', k: 'mc', keepOrder: true, q: 'The writer thinks you should try new things.', o: ['True', 'False'], a: 'True', why: '"I definitely think so".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u2-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.12 · 2A</td><td>2, 3, 4</td><td>el reto de 30 días; phrasal verbs</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.93 · Vocabulary practice 2A</td><td>1, 2, 3</td><td>phrasal verbs</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.13 · 2A</td><td>5A, 5B, 6</td><td>presente perfecto y pasado</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.78 · Grammar practice</td><td>1, 2, 3</td><td>presente perfecto con ever y never</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.14–15 · 2B</td><td>2, 3, 4A, 4B, 5</td><td>adivinar por el contexto; conectores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.16 · 2C</td><td>1, 2</td><td>la naturaleza</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.95 · Vocabulary practice 2C</td><td>1A, 1B, 2, 3</td><td>la naturaleza</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.17 · 2C</td><td>5A, 5B, 7</td><td>segundo condicional</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.79 · Grammar practice</td><td>1, 2, 3</td><td>segundo condicional</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.18–19 · 2D</td><td>1A, 4B, 5A</td><td>estar de acuerdo o no</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.128 · 2A</td><td>todos</td><td>presente perfecto; phrasal verbs</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.129 · 2B</td><td>todos</td><td>adivinar por el contexto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.130 · 2C</td><td>todos</td><td>segundo condicional; naturaleza</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.131 · 2D</td><td>los que no son de audio</td><td>estar de acuerdo o no</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.20–21</td><td>Review and Practice 1–2</td><td>repaso de las unidades 1 y 2</td><td><span class="prio p2">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.132–133</td><td>Review and Practice 2</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al terminar</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.13, ejercicio 9 (pista 2.6); SB p.16, ejercicios 3–4 (pista 2.8); SB p.18–19, ejercicios 2–3, 6–9 (Learning Curve, pistas 2.12–2.16).</li>
  <li><b>Communication practice</b> (SB p.106 y p.111: 2A y 2C; p.116: 2D) y las actividades en pareja o en grupo.</li>
</ul>`
});

/* ---------- Repaso unidades 1 y 2 ---------- */
U.pages.push({
  id: 'b3u2-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 1 y 2',
  html: `
<p class="lead">El repaso del libro está en SB p.20–21. Aquí tienes ejercicios propios que mezclan las unidades 1 y 2, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.21)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Elige la opción correcta', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b3u2-rp01', k: 'mc', q: 'If I ___ more free time, I\'d learn the guitar.', o: ['had', 'have', 'will have'], a: 'had', why: 'Segundo condicional: if + pasado.' },
      { id: 'b3u2-rp02', k: 'mc', q: "If you ___ now, you'll get there on time.", o: ['leave', 'left', 'would leave'], a: 'leave', why: 'Primer condicional: if + presente.' },
      { id: 'b3u2-rp03', k: 'mc', q: '___ you ever tried rock climbing?', o: ['Have', 'Did', 'Do'], a: 'Have', why: 'Experiencia: Have you ever…?' },
      { id: 'b3u2-rp04', k: 'mc', q: 'That chicken looks old. I don\'t think you ___ eat it.', o: ['should', "shouldn't", 'should to'], a: 'should', why: 'I don\'t think you should…' }
    ]},
    { title: 'B. Completa', items: [
      { id: 'b3u2-rp05', k: 'blank', q: 'What would you do if you ___ (find) a snake in your bed?', a: ['found'], why: 'Segundo condicional: found.' },
      { id: 'b3u2-rp06', k: 'blank', q: "She'll be upset if you ___ (forget) her birthday.", a: ['forget'], why: 'Primer condicional: if + presente.' },
      { id: 'b3u2-rp07', k: 'blank', q: 'I ran ___ of milk, so I went to the store.', a: ['out'], why: 'run out of.' },
      { id: 'b3u2-rp08', k: 'blank', q: 'I need to ___ a decision before Friday.', a: ['make'], why: 'make a decision.' }
    ]},
    { title: 'C. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'b3u2-rp09', k: 'mc', q: 'valley · peak · cliff · toothache', o: ['toothache', 'valley', 'peak', 'cliff'], a: 'toothache', why: 'toothache es un dolor; los otros, naturaleza.' },
      { id: 'b3u2-rp10', k: 'mc', q: 'make a decision · make a list · make a mistake · make a nap', o: ['make a nap', 'make a decision', 'make a list', 'make a mistake'], a: 'make a nap', why: 'Se dice take a nap.' },
      { id: 'b3u2-rp11', k: 'mc', q: 'proud · jealous · envious · wildlife', o: ['wildlife', 'proud', 'jealous', 'envious'], a: 'wildlife', why: 'wildlife es naturaleza; los otros, emociones.' },
      { id: 'b3u2-rp12', k: 'mc', q: 'give up · find out · look up · sunrise', o: ['sunrise', 'give up', 'find out', 'look up'], a: 'sunrise', why: 'sunrise no es phrasal verb.' }
    ]}
  ],
  checklist: [
    '1A · Doy tres consejos para mantenerme sano.',
    '1A · Nombro cinco razones para ir al médico.',
    '1B · Digo cuatro combinaciones con make.',
    '1C · Nombro cinco emociones o sentimientos.',
    '1C · Escribo una oración con el primer condicional.',
    '1D · Describo tres cosas con adjetivos y modificadores.',
    '2A · Escribo una pregunta con ever y una oración con never.',
    '2A · Nombro cinco phrasal verbs.',
    '2B · Escribo una oración con also y otra con as well.',
    '2C · Nombro cinco cosas que podría ver en la selva.',
    '2C · Escribo una oración que empieza con If I were…',
    '2D · Digo dos frases para estar de acuerdo y dos para no estarlo.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u2-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Experiencias</b></td><td>Have you ever…? · I've never… · detalles en pasado simple</td></tr>
    <tr><td><b>Phrasal verbs</b></td><td>find out · run out of · break down · give up · look up · take care of · hold on</td></tr>
    <tr><td><b>Contexto</b></td><td>tipo de palabra → toda la oración → adivina</td></tr>
    <tr><td><b>Conectores</b></td><td>and (en medio) · also (antes del verbo) · as well / too (al final)</td></tr>
    <tr><td><b>Naturaleza</b></td><td>waterfall · valley · peak · cave · cliff · waves · shore · wildlife</td></tr>
    <tr><td><b>Segundo condicional</b></td><td>If + pasado, would + verbo · If I were you…</td></tr>
    <tr><td><b>Opinar</b></td><td>Absolutely! · I suppose so. · I'm not sure about that. · Oh, come on!</td></tr>
    <tr><td><b>Turnos</b></td><td>Sorry, go on. · What about you…?</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Antes de seguir, haz el repaso de las unidades 1 y 2 (la sección anterior y SB p.20–21). Según el índice del libro, la Unidad 3, <i>City living</i>, trae el presente perfecto con <i>yet, already, for</i> y <i>since</i>, la ciudad y el transporte, cómo escuchar datos y cifras, y cómo escribir un ensayo de opinión.</p>
<button class="cta next-unit" type="button" data-goto="b3u3-inicio">Ir a la Unidad 3</button>`,
  checklist: [
    'Cuento experiencias con el presente perfecto y doy detalles en pasado.',
    'Pronuncio los participios en -en.',
    'Uso los dieciséis phrasal verbs de la unidad.',
    'Adivino una palabra por su tipo y por la oración.',
    'Agrego información con and, also, as well y too.',
    'Describo la naturaleza: waterfall, valley, peak, cliff, waves.',
    'Formo el segundo condicional y uso If I were you…',
    'Distingo el primer condicional (posible) del segundo (imaginario).',
    'Digo si estoy de acuerdo o no, con distinta fuerza.',
    'Tomo turnos en una conversación de grupo.'
  ]
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
