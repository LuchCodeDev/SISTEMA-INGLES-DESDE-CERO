/* =========================================================
   Libro 3 · Unidad 3 · City living
   Student's Book p.22–29 · Workbook p.134–139
   ========================================================= */
(function(){
var U = { n: 3, title: 'City living', es: 'La vida en la ciudad', color: '#F5A524', sb: 'p.22–29', wb: 'p.134–139', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u3-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás describir tu ciudad, decir lo que ya hiciste y lo que todavía no, decir desde cuándo y por cuánto tiempo haces algo, entender datos y cifras al escuchar, y escribir un ensayo de opinión.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente perfecto con <i>yet</i> y <i>already</i></li><li>Presente perfecto con <i>for</i> y <i>since</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>La ciudad</li><li>El transporte</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>just</i> y <i>yet</i></li><li><i>for</i> y <i>since</i></li><li>La /t/ final</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Escuchar datos y cifras</li><li>Escribir un ensayo</li><li>Dar opiniones</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">3A</span><span class="lt"><b>Life in the city</b><span>La vida en la ciudad</span></span><span class="lp">SB p.22</span></div>
    <div class="lesson"><span class="lc">3B</span><span class="lt"><b>The daily commute</b><span>El viaje diario al trabajo</span></span><span class="lp">SB p.24</span></div>
    <div class="lesson"><span class="lc">3C</span><span class="lt"><b>A life in three cities</b><span>Una vida en tres ciudades</span></span><span class="lp">SB p.26</span></div>
    <div class="lesson"><span class="lc">3D</span><span class="lt"><b>I think it's a great idea!</b><span>¡Creo que es una gran idea!</span></span><span class="lp">SB p.28</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Presente perfecto</b> (Libro 2, 4A; Libro 3, 2A): aquí con <i>yet, already, for</i> y <i>since</i>.</li>
      <li><b>Lugares de la ciudad</b> (Libro 1, 6C) y <b>transporte</b> (Libro 2, 3A).</li>
      <li><b>Escuchar números y fechas</b> (Libro 1, 8B) y <b>secuenciadores</b> (Libro 1, 8D; Libro 2, 6B).</li>
    </ul>
  </div>`
});

/* ---------- 3A La ciudad ---------- */
U.pages.push({
  id: 'b3u3-ciudad', lesson: '3A', skill: 'Vocabulario', title: 'La ciudad',
  html: `
<p class="lead">En 3A, dos personas cuentan sus primeras impresiones de San Francisco (SB p.22). Vocabulary practice (SB p.96) da las cosas que ves en la calle.</p>
<div class="vgrid">
  <div class="vcard"><span class="en">sidewalk</span><span class="es">banqueta, acera</span></div>
  <div class="vcard"><span class="en">crosswalk</span><span class="es">paso de cebra</span></div>
  <div class="vcard"><span class="en">traffic lights</span><span class="es">semáforo</span></div>
  <div class="vcard"><span class="en">intersection</span><span class="es">cruce, intersección</span></div>
  <div class="vcard"><span class="en">bike lane</span><span class="es">ciclovía</span></div>
  <div class="vcard"><span class="en">bridge</span><span class="es">puente</span></div>
  <div class="vcard"><span class="en">tunnel</span><span class="es">túnel</span></div>
  <div class="vcard"><span class="en">streetlight</span><span class="es">poste de luz</span></div>
  <div class="vcard"><span class="en">street sign</span><span class="es">señal de tránsito, letrero</span></div>
  <div class="vcard"><span class="en">bench</span><span class="es">banca</span></div>
  <div class="vcard"><span class="en">trash can</span><span class="es">basurero</span></div>
  <div class="vcard"><span class="en">fountain</span><span class="es">fuente</span></div>
  <div class="vcard"><span class="en">statue</span><span class="es">estatua</span></div>
  <div class="vcard"><span class="en">apartment building</span><span class="es">edificio de apartamentos</span></div>
</div>
<ul class="ex-list">
  <li><span class="en">Cross the street at the crosswalk, not between the cars.</span><span class="es">Cruza la calle en el paso de cebra, no entre los carros.</span></li>
  <li><span class="en">Turn left at the traffic lights and go over the bridge.</span><span class="es">Gira a la izquierda en el semáforo y cruza el puente.</span></li>
</ul>`
});

/* ---------- 3A yet y already ---------- */
U.pages.push({
  id: 'b3u3-yet', lesson: '3A', skill: 'Gramática', title: 'Presente perfecto con <i>yet</i> y <i>already</i>',
  html: `
<p class="lead">Con el presente perfecto, <b>already</b> y <b>yet</b> hablan de cosas que esperabas (cuadro Grammar de SB p.23 y Grammar practice p.80).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Uso y lugar</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>already</b><br>(ya)</td><td>Pasó antes de lo esperado. Va <b>antes del participio</b>.</td><td><span class="en">I've already paid the rent.</span></td></tr>
    <tr><td><b>yet</b><br>(todavía / ya, en preguntas)</td><td>Esperabas que pasara. En <b>preguntas</b> y <b>negativas</b>, <b>al final</b>.</td><td><span class="en">Have you finished the report yet?</span><br><span class="en">The bus hasn't arrived yet.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Respuestas cortas</div><p><span class="en">Have you called your mom yet?</span> → <span class="en">Yes, I have.</span> / <span class="en">No, not yet.</span></p></div>
<div class="note imp"><div class="nt">El cuadro Look! (SB p.80): inglés americano</div><p>En Estados Unidos también se usan con el <b>pasado simple</b>: <span class="en">Did you eat yet?</span> · <span class="en">I already called him.</span> Y con <b>just</b> (recién): <span class="en">I just got home.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I've finished yet my homework.</span></span><span class="right">I've already finished my homework.</span></div>
  <div class="pair"><span class="wrong"><span>Have you yet seen it?</span></span><span class="right">Have you seen it yet?</span></div>
</div>
<h3>Pronunciación: just y yet (SB p.23, ejercicio 6)</h3>
<p><b>yet</b> empieza con el sonido de la "y" de <i>yo</i> (/j/). <b>just</b> empieza con un sonido como "dy" (/dʒ/), como en <i>job</i> y <i>gym</i>.</p>
<ul class="ex-list">
  <li><span class="en">yet · young · you · usually</span><span class="es">/j/</span></li>
  <li><span class="en">just · job · gym · bridge</span><span class="es">/dʒ/</span></li>
  <li><span class="en">I just got a new job, but I haven't told you yet.</span><span class="es">Acabo de conseguir un trabajo nuevo, pero todavía no te lo había dicho.</span></li>
</ul>`
});

/* ---------- 3B Transporte ---------- */
U.pages.push({
  id: 'b3u3-transporte', lesson: '3B', skill: 'Vocabulario', title: 'El transporte',
  html: `
<p class="lead">En 3B, Learning Curve compara cómo la gente va al trabajo en tres ciudades del mundo (SB p.24). Vocabulary practice (SB p.96) agrega estas palabras a las del Libro 2 (3A).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><span class="en">public transportation</span></td><td>transporte público</td></tr>
    <tr><td><span class="en">rush hour</span></td><td>hora pico</td></tr>
    <tr><td><span class="en">traffic jam</span></td><td>embotellamiento, tráfico</td></tr>
    <tr><td><span class="en">commuter</span> · <span class="en">passenger</span></td><td>quien viaja al trabajo · pasajero</td></tr>
    <tr><td><span class="en">platform</span></td><td>andén</td></tr>
    <tr><td><span class="en">parking lot</span> · <span class="en">parking space</span></td><td>estacionamiento · lugar para estacionar</td></tr>
    <tr><td><span class="en">delayed</span> · <span class="en">on time</span></td><td>atrasado · a tiempo</td></tr>
    <tr><td><span class="en">start out</span> · <span class="en">give someone a ride</span></td><td>salir (de viaje) · dar aventón</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">At rush hour, there's always a traffic jam on the Roosevelt.</span><span class="es">En hora pico siempre hay tráfico en la Roosevelt.</span></li>
  <li><span class="en">The train was delayed, so we waited on the platform for an hour.</span><span class="es">El tren se atrasó, así que esperamos una hora en el andén.</span></li>
</ul>`
});

/* ---------- 3B Datos y cifras ---------- */
U.pages.push({
  id: 'b3u3-escucha', lesson: '3B', skill: 'Escucha', title: 'Escuchar datos y cifras',
  html: `
<p class="lead">El cuadro Skill de 3B (SB p.24) explica cómo escuchar información específica, como números, horas o lugares.</p>
<ol>
  <li>Antes de escuchar, piensa <b>qué tipo</b> de dato necesitas: ¿un número, una persona, una hora, un lugar?</li>
  <li>Busca <b>pistas</b>: si es una edad, oirás "old" o "years"; si es dinero, "dollars" o "cost".</li>
  <li>Escribe <b>exactamente</b> lo que oyes y después lee la oración para ver si tiene sentido.</li>
</ol>
<div class="note tip"><div class="nt">Listening builder (SB p.25): la /t/ final</div>
  <p>Si la palabra siguiente empieza con <b>consonante</b>, la /t/ final casi <b>no se pronuncia</b>: <span class="en">She doesn't drive.</span> ("dásən draiv").</p>
  <p>Si empieza con <b>vocal</b>, se <b>une</b>: <span class="en" data-say="I get off at the next stop.">I get<i class="lk"></i>off<i class="lk"></i>at the next stop.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha el dato exacto', note: 'Primero piensa qué tipo de información necesitas.', items: [
      { id: 'b3u3-e01', k: 'listen', instr: '¿Cuánto dura su viaje al trabajo? Escribe los minutos.', say: "My commute takes about forty-five minutes by bus.", a: ['45', 'forty-five', '45 minutes', 'forty-five minutes'], show: '45 minutes', why: 'Pista: "takes… minutes": forty-five.' },
      { id: 'b3u3-e02', k: 'listen', instr: '¿A qué hora sale de su casa? Escribe la hora.', say: "I usually start out at six fifteen, before the rush hour.", a: ['6:15', '6.15', 'six fifteen', '615'], show: '6:15', why: 'Pista: "start out at": six fifteen.' },
      { id: 'b3u3-e03', k: 'listen', instr: '¿Cuánto gasta al mes en transporte? Escribe la cantidad en quetzales.', say: "I spend about three hundred quetzales a month on public transportation.", a: ['300', 'three hundred', 'Q300', '300 quetzales'], show: '300', why: 'Pista: "spend… a month": three hundred.' }
    ]}
  ]
});

/* ---------- 3C for y since ---------- */
U.pages.push({
  id: 'b3u3-for-since', lesson: '3C', skill: 'Gramática', title: 'Presente perfecto con <i>for</i> y <i>since</i>',
  html: `
<p class="lead">En 3C lees sobre las tres ciudades de una actriz famosa (SB p.26). Para algo que <b>empezó en el pasado y sigue hoy</b>, el inglés usa el <b>presente perfecto</b> (cuadro Grammar de SB p.26 y Grammar practice p.81). El español usa el presente: "vivo aquí desde 2019".</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Con…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>for</b><br>(por, durante)</td><td>un <b>periodo</b> de tiempo</td><td><span class="en">I've lived in Mixco for ten years.</span><br>for two weeks · for a long time · for ages</td></tr>
    <tr><td><b>since</b><br>(desde)</td><td>un <b>punto</b> en el tiempo</td><td><span class="en">I've lived in Mixco since 2015.</span><br>since Monday · since June · since I was a child</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">How long…? (SB p.81)</div>
  <p><span class="en">How long have you worked here?</span> → <span class="en">For three years.</span> / <span class="en">Since 2022.</span></p>
  <div class="pair"><span class="wrong"><span>How long are you living here?</span></span><span class="right">How long have you lived here?</span></div>
  <div class="pair"><span class="wrong"><span>I live here since 2015.</span></span><span class="right">I've lived here since 2015.</span></div>
</div>
<div class="note rev"><div class="nt">Con el pasado simple</div><p>Si la situación <b>ya terminó</b>, pasado simple: <span class="en">I lived in Xela for two years.</span> (ya no vivo ahí).</p></div>
<h3>Pronunciación (SB p.27, ejercicio 4)</h3>
<p><i>for</i> y <i>since</i> van débiles; lo fuerte es el verbo y el tiempo:</p>
<ul class="ex-list stress">
  <li><span class="en">I've <b>known</b> her for <b>years</b>.</span></li>
  <li><span class="en">He hasn't <b>called</b> since <b>Friday</b>.</span></li>
</ul>`
});

/* ---------- 3D El ensayo ---------- */
U.pages.push({
  id: 'b3u3-ensayo', lesson: '3D', skill: 'Escritura', title: 'Escribir un ensayo de opinión',
  html: `
<p class="lead">En 3D lees un ensayo sobre si se debería prohibir usar el celular en lugares públicos (SB p.28). El cuadro Skill explica cómo organizarlo:</p>
<ul>
  <li>Párrafos: <b>introducción</b>, una <b>razón</b> por párrafo y <b>conclusión</b>.</li>
  <li>Explica cada razón y da <b>ejemplos o pruebas</b>.</li>
  <li>Usa secuenciadores: <span class="en">First, … The second reason is that … Finally, … In conclusion, …</span></li>
</ul>
<div class="reading paras">
  <div class="rtitle">Should public transportation be free?</div>
  <p><span class="en" data-n="1">Every day, thousands of people in Guatemala City sit in traffic jams for hours. <span class="hl-oc">In my opinion</span>, free public transportation would be a great idea.</span><span class="en" data-n="2"><span class="hl-cn">First</span>, it would help people who don't earn much money. For example, many workers spend a big part of their salary on buses.</span><span class="en" data-n="3"><span class="hl-cn">The second reason is that</span> there would be less traffic. If the buses were free, more people would leave their cars at home.</span><span class="en" data-n="4"><span class="hl-cn">Finally</span>, the air would be cleaner. <span class="hl-oc">I'm worried that</span> our city is becoming more polluted every year.</span><span class="en" data-n="5"><span class="hl-cn">In conclusion</span>, <span class="hl-oc">I believe</span> free public transportation would make our city fairer, faster, and healthier.</span></p>
</div>`
});

/* ---------- 3D Dar opiniones ---------- */
U.pages.push({
  id: 'b3u3-opiniones', lesson: '3D', skill: 'Escritura', title: 'Dar opiniones',
  html: `
<p class="lead">El Text builder de 3D (SB p.29) da varias frases para dar tu opinión, así no repites siempre <i>I think</i>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>I (don't) think / believe (that)…</b></td><td><span class="en">I believe that cities need more parks.</span></td></tr>
    <tr><td><b>I'm worried / delighted (that)…</b></td><td><span class="en">I'm worried that rents are too high.</span></td></tr>
    <tr><td><b>… is a good / bad idea.</b></td><td><span class="en">Closing the center to cars is a good idea.</span></td></tr>
    <tr><td><b>In my opinion / view, …</b></td><td><span class="en">In my view, the subway is the best option.</span></td></tr>
    <tr><td><b>Personally, …</b></td><td><span class="en">Personally, I prefer small towns.</span></td></tr>
    <tr><td><b>I would(n't) say (that)…</b></td><td><span class="en">I wouldn't say that the city is dangerous.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Error común</div><div class="pair"><span class="wrong"><span>In my opinion, I think that…</span></span><span class="right">In my opinion, … / I think that…</span></div><p>Usa una sola frase: las dos dicen lo mismo.</p></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u3-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">3A</span><span class="lt"><b>Tu ciudad</b><span>Escribe sobre la ciudad o el pueblo donde vives.</span></span><span class="lp">SB p.23</span></div>
  <div class="lesson"><span class="lc">3B</span><span class="lt"><b>Un medio de transporte</b><span>Escribe un párrafo con las ventajas y desventajas de un medio de transporte.</span></span><span class="lp">SB p.25</span></div>
  <div class="lesson"><span class="lc">3C</span><span class="lt"><b>La vida de alguien</b><span>Escribe un párrafo sobre la vida de alguien que conoces bien, con for y since.</span></span><span class="lp">SB p.27</span></div>
  <div class="lesson"><span class="lc">3D</span><span class="lt"><b>El punto de vista contrario</b><span>Escribe un ensayo con la opinión contraria a la tuya.</span></span><span class="lp">SB p.29</span></div>
</div>
<h3>Verbos nuevos de la Unidad 3</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">ban</span></td><td>banned</td><td>banned</td><td>prohibir</td></tr>
    <tr><td><span class="en">rent</span></td><td>rented</td><td>rented</td><td>alquilar</td></tr>
    <tr><td><span class="en">cross</span></td><td>crossed</td><td>crossed</td><td>cruzar</td></tr>
    <tr><td><span class="en">park</span></td><td>parked</td><td>parked</td><td>estacionar</td></tr>
    <tr><td><span class="en">get off</span></td><td>got off</td><td>gotten off</td><td>bajarse (del bus)</td></tr>
    <tr><td><span class="en">start out</span></td><td>started out</td><td>started out</td><td>salir, empezar el viaje</td></tr>
    <tr><td><span class="en">grow</span></td><td>grew</td><td>grown</td><td>crecer</td></tr>
    <tr><td><span class="en">know</span></td><td>knew</td><td>known</td><td>conocer, saber</td></tr>
    <tr><td><span class="en">encourage</span></td><td>encouraged</td><td>encouraged</td><td>animar, motivar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u3-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: yet, already, for y since',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. yet y already', items: [
      { id: 'b3u3-g01', k: 'mc', q: "Don't cook dinner. I've ___ made it.", o: ['already', 'yet', 'since'], a: 'already', why: 'Ya pasó: already, antes del participio.' },
      { id: 'b3u3-g02', k: 'mc', q: 'Have you bought the tickets ___?', o: ['yet', 'already', 'for'], a: 'yet', why: 'Pregunta: yet al final.' },
      { id: 'b3u3-g03', k: 'blank', q: "The movie hasn't started ___. We have five minutes.", a: ['yet'], why: 'Negativo: yet al final.' },
      { id: 'b3u3-g04', k: 'blank', q: '"Have you met the new neighbors?" "No, not ___."', a: ['yet'], why: 'Respuesta corta: No, not yet.' },
      { id: 'b3u3-g05', k: 'mc', instr: '¿Cuál es correcta?', o: ["She's already left.", "She's left already yet.", 'She already has leave.'], a: "She's already left.", why: 'already entre has y el participio.' },
      { id: 'b3u3-g06', k: 'write', instr: 'Escribe la pregunta con yet:', q: 'you / finish / your homework', a: ['Have you finished your homework yet'], show: 'Have you finished your homework yet?', why: 'Have + you + participio + yet.' }
    ]},
    { title: 'B. for y since', items: [
      { id: 'b3u3-g07', k: 'mc', q: "I've worked here ___ 2018.", o: ['since', 'for', 'yet'], a: 'since', why: '2018 es un punto: since.' },
      { id: 'b3u3-g08', k: 'mc', q: "We've known each other ___ twenty years.", o: ['for', 'since', 'already'], a: 'for', why: 'Periodo: for.' },
      { id: 'b3u3-g09', k: 'blank', q: "He hasn't eaten meat ___ he was a teenager.", a: ['since'], why: 'Punto (cuando era adolescente): since.' },
      { id: 'b3u3-g10', k: 'blank', q: 'How long ___ you lived in this apartment?', a: ['have'], why: 'How long have you…?' },
      { id: 'b3u3-g11', k: 'mc', instr: '¿Cuál es correcta?', o: ["I've had this phone for two years.", 'I have this phone for two years.', "I'm having this phone since two years."], a: "I've had this phone for two years.", why: 'Empezó y sigue: presente perfecto + for.' },
      { id: 'b3u3-g12', k: 'write', instr: 'Traduce al inglés con since:', q: 'Vivo en Antigua desde 2020.', a: ["I've lived in Antigua since 2020", 'I have lived in Antigua since 2020'], show: "I've lived in Antigua since 2020.", why: 'Español presente → inglés presente perfecto.' }
    ]},
    { title: 'C. Opiniones', items: [
      { id: 'b3u3-g13', k: 'mc', q: '___ opinion, the city needs more bike lanes.', o: ['In my', 'For my', 'On my'], a: 'In my', why: 'In my opinion.' },
      { id: 'b3u3-g14', k: 'mc', q: "I'm ___ that the traffic is getting worse.", o: ['worried', 'think', 'believe'], a: 'worried', why: "I'm worried that…" }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u3-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: ciudad, transporte y ensayo',
  html: `<p class="lead">Vocabulario de la unidad y la estructura del ensayo. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. La ciudad', items: [
      { id: 'b3u3-v01', k: 'mc', q: 'Wait for the green light at the ___.', o: ['traffic lights', 'bench', 'fountain'], a: 'traffic lights', why: 'traffic lights = semáforo.' },
      { id: 'b3u3-v02', k: 'mc', q: 'Please put your bottle in the ___.', o: ['trash can', 'tunnel', 'sidewalk'], a: 'trash can', why: 'trash can = basurero.' },
      { id: 'b3u3-v03', k: 'mc', q: 'Bikes should use the ___, not the sidewalk.', o: ['bike lane', 'crosswalk', 'statue'], a: 'bike lane', why: 'bike lane = ciclovía.' },
      { id: 'b3u3-v04', k: 'write', instr: 'Traduce al inglés:', q: 'puente', a: ['bridge', 'a bridge'], show: 'bridge', why: 'bridge.' },
      { id: 'b3u3-v05', k: 'write', instr: 'Traduce al inglés:', q: 'banca (para sentarse)', a: ['bench', 'a bench'], show: 'bench', why: 'bench.' }
    ]},
    { title: 'B. El transporte', items: [
      { id: 'b3u3-v06', k: 'mc', q: 'The roads are full at 7 a.m. It\'s ___ hour.', o: ['rush', 'busy', 'traffic'], a: 'rush', why: 'rush hour = hora pico.' },
      { id: 'b3u3-v07', k: 'mc', q: 'Our flight was ___ for three hours because of the storm.', o: ['delayed', 'on time', 'parked'], a: 'delayed', why: 'delayed = atrasado.' },
      { id: 'b3u3-v08', k: 'mc', q: 'The train leaves from ___ 4.', o: ['platform', 'parking lot', 'passenger'], a: 'platform', why: 'platform = andén.' },
      { id: 'b3u3-v09', k: 'mc', q: "I can't find a parking ___ anywhere!", o: ['space', 'jam', 'hour'], a: 'space', why: 'parking space = lugar para estacionar.' },
      { id: 'b3u3-v10', k: 'blank', q: 'Can you give me a ___ to the mall?', a: ['ride'], why: 'give someone a ride = dar aventón.' }
    ]},
    { title: 'C. El ensayo', items: [
      { id: 'b3u3-v11', k: 'mc', keepOrder: true, q: '"In conclusion, …" va en…', o: ['la introducción', 'un párrafo de razones', 'la conclusión'], a: 'la conclusión', why: 'In conclusion resume todo al final.' },
      { id: 'b3u3-v12', k: 'mc', keepOrder: true, q: '"The second reason is that…" va en…', o: ['la introducción', 'un párrafo de razones', 'la conclusión'], a: 'un párrafo de razones', why: 'Presenta una razón.' },
      { id: 'b3u3-v13', k: 'blank', q: '___, I think more people should ride bikes. (Mi opinión personal.)', a: ['Personally'], why: 'Personally, …' },
      { id: 'b3u3-v14', k: 'listen', instr: 'Escucha. ¿Cuántas personas usan el metro cada día? Escribe el número.', say: "About two million passengers use the subway every day.", a: ['2,000,000', '2000000', 'two million', '2 million'], show: '2 million', why: 'Pista: "passengers… every day": two million.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3A ---------- */
U.pages.push({
  id: 'b3u3-ewb-3a', lesson: 'eWorkbook', skill: '3A · Language', title: 'Como en tu eWorkbook: 3A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 3 eWorkbook</i>, Unit 3), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena con yet y already', note: 'Como en la plataforma: toca las fichas en orden. A veces hay dos órdenes correctos.', items: [
      { id: 'b3u3-w001', k: 'order', w: ["I've", 'already', 'bought', 'the tickets', '.'], alt: ["I've bought the tickets already"], why: 'already va antes del participio (o al final).' },
      { id: 'b3u3-w002', k: 'order', w: ['Have', 'you', 'called', 'your mom', 'yet', '?'], why: 'yet va al final de la pregunta.' },
      { id: 'b3u3-w003', k: 'order', w: ["It's", 'only', '8 a.m.', 'and', "I've", 'already', 'done', 'my homework', '.'], alt: ["It's only 8 a.m. and I've done my homework already"], why: 'already va antes del participio.' },
      { id: 'b3u3-w004', k: 'order', w: ['She', "hasn't", 'arrived', 'from work', 'yet', '.'], why: 'yet va al final de la negativa.' },
      { id: 'b3u3-w005', k: 'order', w: ['Have', 'you', 'had', 'lunch', 'yet', '?'], why: 'yet va al final de la pregunta.' },
      { id: 'b3u3-w006', k: 'order', w: ["You", "don't", 'have to', 'cook', 'because', "I've", 'already', 'made', 'dinner', '.'], alt: ["You don't have to cook because I've made dinner already"], why: 'already va antes del participio.' }
    ]},
    { title: '2 · Grammar: presente perfecto o pasado', note: 'Como en la plataforma: usa el presente perfecto o el pasado simple con la palabra entre paréntesis.', items: [
      { id: 'b3u3-w007', k: 'blank', q: "The cake isn't ready. I ___ it out of the oven yet. (not take)", a: ["haven't taken", 'have not taken'], show: "haven't taken", why: "Negativo con yet: haven't taken … yet." },
      { id: 'b3u3-w008', k: 'blank', q: 'I wanted some juice, but you ___ it all! (already, drink)', a: ["'ve already drunk", 'have already drunk'], show: 'have already drunk', why: 'already va entre have y el participio.' },
      { id: 'b3u3-w009', k: 'blank', q: "Mateo ___ any friends at his new school yet. (not make)", a: ["hasn't made", 'has not made'], why: "Negativo: hasn't made." },
      { id: 'b3u3-w010', k: 'blank', q: 'This morning, I gave my kids some money, and they ___ it. (already, spend)', a: ["'ve already spent", 'have already spent'], show: 'have already spent', why: 'have already spent.' },
      { id: 'b3u3-w011', k: 'blank', q: "They built the new library last year, but they ___ it yet. (not open)", a: ["haven't opened", 'have not opened'], why: "Negativo: haven't opened." },
      { id: 'b3u3-w012', k: 'blank', q: 'I ___ the email yesterday. Did you get it? (send)', a: ['sent'], why: 'yesterday → pasado simple.' }
    ]},
    { title: '3 · Pronunciation: just y yet', note: 'Como en la plataforma: escucha. ¿La palabra empieza con el sonido de just (/dʒ/) o de yet (/j/)?', items: [
      { id: 'b3u3-w013', k: 'mc', keepOrder: true, q: 'He got a new job.', say: 'He got a new job.', o: ['/dʒ/ (just)', '/j/ (yet)'], a: '/dʒ/ (just)', why: 'job empieza con /dʒ/.' },
      { id: 'b3u3-w014', k: 'mc', keepOrder: true, q: 'Is Ana here yet?', say: 'Is Ana here yet?', o: ['/dʒ/ (just)', '/j/ (yet)'], a: '/j/ (yet)', why: 'yet empieza con /j/.' },
      { id: 'b3u3-w015', k: 'mc', keepOrder: true, q: 'Just put it on the table.', say: 'Just put it on the table.', o: ['/dʒ/ (just)', '/j/ (yet)'], a: '/dʒ/ (just)', why: 'just empieza con /dʒ/.' },
      { id: 'b3u3-w016', k: 'mc', keepOrder: true, q: 'They look so young!', say: 'They look so young!', o: ['/dʒ/ (just)', '/j/ (yet)'], a: '/j/ (yet)', why: 'young empieza con /j/.' },
      { id: 'b3u3-w017', k: 'mc', keepOrder: true, q: 'I usually go to the gym on Mondays.', say: 'I usually go to the gym on Mondays.', o: ['/dʒ/ (just)', '/j/ (yet)'], a: '/j/ (yet)', why: 'usually empieza con /j/: "yu-".' },
      { id: 'b3u3-w018', k: 'mc', keepOrder: true, q: 'We crossed the bridge.', say: 'We crossed the bridge.', o: ['/dʒ/ (just)', '/j/ (yet)'], a: '/dʒ/ (just)', why: 'bridge termina con /dʒ/: es el mismo sonido de just.' }
    ]},
    { title: '4 · Vocabulary: la ciudad', note: 'Como en la plataforma: ¿verdadero o falso?', items: [
      { id: 'b3u3-w019', k: 'mc', keepOrder: true, q: 'You can sit on a bench.', o: ['True', 'False'], a: 'True', why: 'bench = banca.' },
      { id: 'b3u3-w020', k: 'mc', keepOrder: true, q: 'A tunnel goes over a river.', o: ['True', 'False'], a: 'False', why: 'Un tunnel va por debajo; un bridge va por encima.' },
      { id: 'b3u3-w021', k: 'mc', keepOrder: true, q: 'Streetlights help you see at night.', o: ['True', 'False'], a: 'True', why: 'streetlight = poste de luz.' },
      { id: 'b3u3-w022', k: 'mc', keepOrder: true, q: 'Cars drive on the sidewalk.', o: ['True', 'False'], a: 'False', why: 'La sidewalk es para la gente que camina.' },
      { id: 'b3u3-w023', k: 'mc', keepOrder: true, q: 'You cross the street at a crosswalk.', o: ['True', 'False'], a: 'True', why: 'crosswalk = paso de cebra.' },
      { id: 'b3u3-w024', k: 'mc', keepOrder: true, q: 'A statue is a kind of water fountain.', o: ['True', 'False'], a: 'False', why: 'statue = estatua.' }
    ]},
    { title: '5 · Vocabulary: completa la palabra', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b3u3-w025', k: 'blank', q: 'Wait for the green light at the t___ lights.', a: ['raffic', 'traffic'], show: 'traffic', why: 'traffic lights = semáforo.' },
      { id: 'b3u3-w026', k: 'blank', q: 'Two streets meet at an i___.', a: ['ntersection', 'intersection'], show: 'intersection', why: 'intersection = cruce.' },
      { id: 'b3u3-w027', k: 'blank', q: 'Put your empty bottle in the trash c___.', a: ['an', 'can'], show: 'can', why: 'trash can = basurero.' },
      { id: 'b3u3-w028', k: 'blank', q: 'Riding a bike is safer in a bike l___.', a: ['ane', 'lane'], show: 'lane', why: 'bike lane = ciclovía.' },
      { id: 'b3u3-w029', k: 'blank', q: 'Read the street s___ so we know where we are.', a: ['ign', 'sign'], show: 'sign', why: 'street sign = letrero de la calle.' },
      { id: 'b3u3-w030', k: 'blank', q: 'My aunt lives on the tenth floor of an a___ building.', a: ['partment', 'apartment'], show: 'apartment', why: 'apartment building = edificio de apartamentos.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3B ---------- */
U.pages.push({
  id: 'b3u3-ewb-3b', lesson: 'eWorkbook', skill: '3B · Skills', title: 'Como en tu eWorkbook: 3B',
  html: `<p class="lead">Mónica explica por qué va en bicicleta a todas partes. Los ejercicios 1 y 2 usan el mismo audio: en el 1 todavía no escuchas, solo piensas qué falta.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿qué tipo de dato falta?', note: 'Como en la plataforma: antes de escuchar, decide qué tipo de información falta.', items: [
      { id: 'b3u3-w031', k: 'drop', keepOrder: true, q: "It's cheap, it's ___, and it's fast.", o: ['adjective', 'number', 'time', 'duration', 'noun'], a: 'adjective', why: 'Va con cheap y fast: un adjetivo.' },
      { id: 'b3u3-w032', k: 'drop', keepOrder: true, q: 'About ___ people live in my town.', o: ['adjective', 'number', 'time', 'duration', 'noun'], a: 'number', why: 'Antes de people: un número.' },
      { id: 'b3u3-w033', k: 'drop', keepOrder: true, q: 'I can cross the whole town in ___.', o: ['adjective', 'number', 'time', 'duration', 'noun'], a: 'duration', why: 'in + cuánto tiempo dura.' },
      { id: 'b3u3-w034', k: 'drop', keepOrder: true, q: 'If I leave home at ___, I get to work at 7:20.', o: ['adjective', 'number', 'time', 'duration', 'noun'], a: 'time', why: 'at + una hora.' },
      { id: 'b3u3-w035', k: 'drop', keepOrder: true, q: "I don't have to look for a ___.", o: ['adjective', 'number', 'time', 'duration', 'noun'], a: 'noun', why: 'a + sustantivo.' }
    ]},
    { title: '2 · Listening: escucha y completa', note: 'Como en la plataforma: escucha y escribe lo que falta.', audio: { label: 'Mónica', say: ["I ride my bike everywhere. It's cheap, it's healthy, and it's fast.", "About 90,000 people live in my town, and the traffic is terrible at rush hour.", "I can cross the whole town in twenty minutes.", "If I leave home at seven o'clock, I get to work at 7:20. By car, it takes forty minutes.", "And when I arrive, I don't have to look for a parking space.", "All in all, I ride my bike about five hours a week."] }, items: [
      { id: 'b3u3-w036', k: 'blank', q: "It's cheap, it's ___, and it's fast.", a: ['healthy'], why: '"it\'s healthy".' },
      { id: 'b3u3-w037', k: 'blank', q: 'About ___ people live in my town.', a: ['90,000', '90000', 'ninety thousand'], show: '90,000', why: '"About 90,000 people".' },
      { id: 'b3u3-w038', k: 'blank', q: 'I can cross the whole town in ___.', a: ['twenty minutes', '20 minutes'], show: 'twenty minutes', why: '"in twenty minutes".' },
      { id: 'b3u3-w039', k: 'blank', q: 'If I leave home at ___, I get to work at 7:20.', a: ["seven o'clock", "7 o'clock", 'seven', '7:00', '7'], show: "seven o'clock", why: '"at seven o\'clock".' },
      { id: 'b3u3-w040', k: 'blank', q: "By car, it takes ___.", a: ['forty minutes', '40 minutes'], show: 'forty minutes', why: '"it takes forty minutes".' },
      { id: 'b3u3-w041', k: 'blank', q: "I don't have to look for a ___.", a: ['parking space'], why: '"a parking space".' },
      { id: 'b3u3-w042', k: 'blank', q: 'I ride my bike about ___ a week.', a: ['five hours', '5 hours'], show: 'five hours', why: '"about five hours a week".' }
    ]},
    { title: '3 · Listening: la /t/ que se une', note: 'Como en la plataforma: marca dónde la /t/ final se une con la palabra siguiente. Hay una en cada oración.', items: [
      { id: 'b3u3-w043', k: 'check', keepOrder: true, say: 'I want a new bike.', q: 'I want a new bike.', o: ['I + want', 'want + a', 'a + new'], a: ['want + a'], why: 'want‿a.' },
      { id: 'b3u3-w044', k: 'check', keepOrder: true, say: 'She missed the bus, so she took a taxi.', q: 'She missed the bus, so she took a taxi.', o: ['missed + the', 'she + took', 'took + a'], a: ['took + a'], why: 'took‿a: la /t/ se une con la vocal.' },
      { id: 'b3u3-w045', k: 'check', keepOrder: true, say: "I haven't eaten yet.", q: "I haven't eaten yet.", o: ["haven't + eaten", 'eaten + yet'], a: ["haven't + eaten"], why: "haven't‿eaten." },
      { id: 'b3u3-w046', k: 'check', keepOrder: true, say: 'He got off the bus at the bridge.', q: 'He got off the bus at the bridge.', o: ['He + got', 'got + off', 'off + the'], a: ['got + off'], why: 'got‿off.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras para completar la oración.', items: [
      { id: 'b3u3-w047', k: 'blank', q: 'We waited on the RLAPMOFT for the train. → ___', a: ['platform'], why: 'platform = andén.' },
      { id: 'b3u3-w048', k: 'blank', q: 'There was a FARFICT MAJ on the bridge. → ___', a: ['traffic jam'], why: 'traffic jam = embotellamiento.' },
      { id: 'b3u3-w049', k: 'blank', q: "I'm going your way. I can give you a DIER. → ___", a: ['ride'], why: 'give someone a ride = dar jalón.' },
      { id: 'b3u3-w050', k: 'blank', q: "Let's TRATS TUO early to avoid the traffic. → ___", a: ['start out'], why: 'start out = salir (de viaje).' },
      { id: 'b3u3-w051', k: 'blank', q: 'The bus is full of SCRUTMEMO going to work. → ___', a: ['commuters'], why: 'commuters = gente que viaja al trabajo.' },
      { id: 'b3u3-w052', k: 'blank', q: 'The flight was DLEEYAD because of the storm. → ___', a: ['delayed'], why: 'delayed = retrasado.' },
      { id: 'b3u3-w053', k: 'blank', q: 'HURS UROH starts at six in the evening. → ___', a: ['rush hour'], why: 'rush hour = hora pico.' },
      { id: 'b3u3-w054', k: 'blank', q: 'Each car has two SNEPASSGER. → ___', a: ['passengers'], why: 'passenger = pasajero.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3C ---------- */
U.pages.push({
  id: 'b3u3-ewb-3c', lesson: 'eWorkbook', skill: '3C · Language', title: 'Como en tu eWorkbook: 3C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: for o since', note: 'Como en la plataforma: elige for o since.', items: [
      { id: 'b3u3-w055', k: 'drop', keepOrder: true, q: "We've known Carlos ___ twenty years.", o: ['for', 'since'], a: 'for', why: 'Un periodo: for.' },
      { id: 'b3u3-w056', k: 'drop', keepOrder: true, q: "I've lived in Mixco ___ 2019.", o: ['for', 'since'], a: 'since', why: 'Un punto de inicio: since.' },
      { id: 'b3u3-w057', k: 'drop', keepOrder: true, q: "She hasn't called me ___ Tuesday.", o: ['for', 'since'], a: 'since', why: 'Un punto de inicio: since.' },
      { id: 'b3u3-w058', k: 'drop', keepOrder: true, q: "I've been at the bus stop ___ half an hour!", o: ['for', 'since'], a: 'for', why: 'Un periodo: for.' },
      { id: 'b3u3-w059', k: 'drop', keepOrder: true, q: "He hasn't eaten meat ___ he was a teenager.", o: ['for', 'since'], a: 'since', why: 'since + oración que dice cuándo empezó.' },
      { id: 'b3u3-w060', k: 'drop', keepOrder: true, q: "They've had that car ___ ages.", o: ['for', 'since'], a: 'for', why: 'for ages = desde hace mucho.' },
      { id: 'b3u3-w061', k: 'drop', keepOrder: true, q: "I haven't seen Ana ___ we finished school.", o: ['for', 'since'], a: 'since', why: 'since + cuándo empezó.' },
      { id: 'b3u3-w062', k: 'drop', keepOrder: true, q: 'Have you worked here ___ a long time?', o: ['for', 'since'], a: 'for', why: 'Un periodo: for.' }
    ]},
    { title: '2 · Grammar: preguntas y respuestas', note: 'Como en la plataforma: completa con una palabra. Fíjate si todavía pasa (presente perfecto) o ya terminó (pasado).', items: [
      { id: 'b3u3-w063', k: 'blank', q: 'A: How many years was your grandpa a bus driver? B: He ___ a driver for thirty years.', a: ['was'], why: 'Ya terminó: was.' },
      { id: 'b3u3-w064', k: 'blank', q: 'A: How long ___ you lived in this apartment? B: Since 2020.', a: ['have'], why: 'Todavía vive ahí: have.' },
      { id: 'b3u3-w065', k: 'blank', q: 'A: How long has Sofía ___ a teacher? B: For six years.', a: ['been'], why: 'has been.' },
      { id: 'b3u3-w066', k: 'blank', q: 'A: How long ___ you study in Xela? B: For two years, until 2018.', a: ['did'], why: 'Ya terminó: did.' },
      { id: 'b3u3-w067', k: 'blank', q: 'A: How long have they been married? B: ___ 2010.', a: ['Since'], why: 'Un año de inicio: Since.' },
      { id: 'b3u3-w068', k: 'blank', q: 'A: How long was he in the hospital? B: He was there ___ a week.', a: ['for'], why: 'Un periodo: for.' }
    ]},
    { title: '3 · Grammar: escribe la pregunta o la respuesta', note: 'Como en la plataforma: usa el presente perfecto con for o since.', items: [
      { id: 'b3u3-w069', k: 'write', q: 'A: how long / you / live / in Antigua?', a: ['How long have you lived in Antigua', 'How long have you lived in Antigua for'], show: 'How long have you lived in Antigua?', why: 'How long + have + participio?' },
      { id: 'b3u3-w070', k: 'write', q: 'B: I / live / here / five years', a: ["I've lived here for five years", 'I have lived here for five years'], show: "I've lived here for five years.", why: 'Periodo: for.' },
      { id: 'b3u3-w071', k: 'write', q: 'A: how long / your brother / have / a cold?', a: ['How long has your brother had a cold', 'How long has your brother had a cold for'], show: 'How long has your brother had a cold?', why: 'have → had.' },
      { id: 'b3u3-w072', k: 'write', q: 'B: he / have / it / Monday', a: ["He's had it since Monday", 'He has had it since Monday'], show: "He's had it since Monday.", why: 'Un día de inicio: since.' },
      { id: 'b3u3-w073', k: 'write', q: 'A: how long / she / know / Pedro?', a: ['How long has she known Pedro', 'How long has she known Pedro for'], show: 'How long has she known Pedro?', why: 'know → known.' },
      { id: 'b3u3-w074', k: 'write', q: 'B: she / know / him / they were children', a: ["She's known him since they were children", 'She has known him since they were children'], show: "She's known him since they were children.", why: 'since + cuándo empezó.' }
    ]},
    { title: '4 · Pronunciation: for y since', note: 'Como en la plataforma: escucha. ¿for o since suena fuerte o débil?', items: [
      { id: 'b3u3-w075', k: 'mc', keepOrder: true, q: "I've been here for two hours.", say: "I've been here for two hours.", o: ['Stressed', 'Unstressed'], a: 'Unstressed', why: 'for suena débil: "fər".' },
      { id: 'b3u3-w076', k: 'mc', keepOrder: true, q: "She's lived here since 2015.", say: "She's lived here since 2015.", o: ['Stressed', 'Unstressed'], a: 'Stressed', why: 'since no se reduce.' },
      { id: 'b3u3-w077', k: 'mc', keepOrder: true, q: "We haven't seen him for months.", say: "We haven't seen him for months.", o: ['Stressed', 'Unstressed'], a: 'Unstressed', why: 'for suena débil.' },
      { id: 'b3u3-w078', k: 'mc', keepOrder: true, q: "I haven't eaten since lunch.", say: "I haven't eaten since lunch.", o: ['Stressed', 'Unstressed'], a: 'Stressed', why: 'since no se reduce.' },
      { id: 'b3u3-w079', k: 'mc', keepOrder: true, q: 'They have worked together for years.', say: 'They have worked together for years.', o: ['Stressed', 'Unstressed'], a: 'Unstressed', why: 'for suena débil.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3D ---------- */
U.pages.push({
  id: 'b3u3-ewb-3d', lesson: 'eWorkbook', skill: '3D · Skills', title: 'Como en tu eWorkbook: 3D',
  html: `<p class="lead">Lee el ensayo de Sergio. Las actividades 2 y 4 de la plataforma son escribir tus propias ideas y tu ensayo: hazlas en tu cuaderno.</p>
<div class="reading paras">
  <div class="rtitle">Should our city close the main square to cars?</div>
  <p><span class="en" data-n="1">Our city has a beautiful main square, but every day it's full of cars and buses. Some people want to close it to all traffic. I don't think it's a good idea.</span><span class="en" data-n="2">(1) …, many people work near the square, and they need to drive there. The buses are slow, and taxis are expensive.</span><span class="en" data-n="3">(2) … is that older people and people in wheelchairs need to get close to the stores and the bank.</span><span class="en" data-n="4">(3) …, I'm worried that small stores will lose customers. If people can't park, they'll go to the mall.</span><span class="en" data-n="5">(4) …, I believe that closing the square is a bad idea. I would say that we need better buses, not fewer cars.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: los conectores', note: 'Como en la plataforma: elige el conector para (1)–(4).', items: [
      { id: 'b3u3-w080', k: 'drop', keepOrder: true, q: '(1) ___, many people work near the square.', o: ['First', 'The second reason', 'Finally', 'In conclusion'], a: 'First', why: 'La primera razón: First.' },
      { id: 'b3u3-w081', k: 'drop', keepOrder: true, q: '(2) ___ is that older people need to get close to the stores.', o: ['First', 'The second reason', 'Finally', 'In conclusion'], a: 'The second reason', why: 'La segunda razón.' },
      { id: 'b3u3-w082', k: 'drop', keepOrder: true, q: "(3) ___, I'm worried that small stores will lose customers.", o: ['First', 'The second reason', 'Finally', 'In conclusion'], a: 'Finally', why: 'La última razón: Finally.' },
      { id: 'b3u3-w083', k: 'drop', keepOrder: true, q: '(4) ___, I believe that closing the square is a bad idea.', o: ['First', 'The second reason', 'Finally', 'In conclusion'], a: 'In conclusion', why: 'Para terminar: In conclusion.' }
    ]},
    { title: '2 · Writing: la opinión contraria', note: 'Como en la plataforma: completa los argumentos a favor de cerrar la plaza con las palabras del cuadro.', bank: ['pollution', 'safer', 'fresh air', 'permission', 'buses', 'healthier'], items: [
      { id: 'b3u3-w084', k: 'drop', keepOrder: true, q: 'In my view, closing the square would reduce ___.', o: ['pollution', 'safer', 'fresh air', 'permission', 'buses', 'healthier'], a: 'pollution', why: 'reduce pollution = reducir la contaminación.' },
      { id: 'b3u3-w085', k: 'drop', keepOrder: true, q: 'Without cars, the square would be ___ for children.', o: ['pollution', 'safer', 'fresh air', 'permission', 'buses', 'healthier'], a: 'safer', why: 'safer = más seguro.' },
      { id: 'b3u3-w086', k: 'drop', keepOrder: true, q: 'People could walk and enjoy some ___.', o: ['pollution', 'safer', 'fresh air', 'permission', 'buses', 'healthier'], a: 'fresh air', why: 'fresh air = aire fresco.' },
      { id: 'b3u3-w087', k: 'drop', keepOrder: true, q: 'Delivery trucks could get ___ to enter early in the morning.', o: ['pollution', 'safer', 'fresh air', 'permission', 'buses', 'healthier'], a: 'permission', why: 'get permission = obtener permiso.' },
      { id: 'b3u3-w088', k: 'drop', keepOrder: true, q: 'Personally, I think the city should have more ___.', o: ['pollution', 'safer', 'fresh air', 'permission', 'buses', 'healthier'], a: 'buses', why: 'more buses.' },
      { id: 'b3u3-w089', k: 'drop', keepOrder: true, q: 'Walking more would make people ___.', o: ['pollution', 'safer', 'fresh air', 'permission', 'buses', 'healthier'], a: 'healthier', why: 'healthier = más sanos.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 3 ---------- */
U.pages.push({
  id: 'b3u3-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 3', title: 'Como en tu eWorkbook: Review 3',
  html: `<p class="lead">Daniel cuenta cómo llega a su trabajo. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: la ventaja principal', note: 'Como en la plataforma: escucha. ¿Cuál es la mayor ventaja para Daniel?', audio: { label: 'Podcast: How I get to work', say: ["My name's Daniel, and I go to work on an electric scooter. It takes me about twelve minutes, and my colleagues who drive take almost an hour!", "I ride in the bike lane, never on the sidewalk. I've had my scooter for two years.", "My friends are jealous. The best thing about not using public transportation is that I never wait for buses.", "Some people think scooters are dangerous, but I always wear a helmet. I also use it to go to the market on Saturdays."] }, items: [
      { id: 'b3u3-w090', k: 'mc', q: "What's the main advantage for Daniel?", o: ['His trip is faster than other people\'s.', "It's very good exercise.", 'He can wear a suit.'], a: "His trip is faster than other people's.", why: 'Doce minutos contra casi una hora.' }
    ]},
    { title: '2 · Listening: completa con una o dos palabras', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b3u3-w091', k: 'blank', q: 'It takes Daniel about ___ to get to work.', a: ['twelve minutes', '12 minutes'], show: 'twelve minutes', why: '"about twelve minutes".' },
      { id: 'b3u3-w092', k: 'blank', q: 'He rides in the ___.', a: ['bike lane'], why: '"I ride in the bike lane".' },
      { id: 'b3u3-w093', k: 'blank', q: 'He has had his scooter for ___.', a: ['two years', '2 years'], show: 'two years', why: '"for two years".' },
      { id: 'b3u3-w094', k: 'blank', q: 'His friends are ___.', a: ['jealous'], why: '"My friends are jealous".' },
      { id: 'b3u3-w095', k: 'blank', q: 'The best thing is that he never waits for ___.', a: ['buses', 'the bus'], show: 'buses', why: '"I never wait for buses".' },
      { id: 'b3u3-w096', k: 'blank', q: 'He always wears a ___.', a: ['helmet'], why: '"I always wear a helmet".' },
      { id: 'b3u3-w097', k: 'blank', q: 'He also uses his scooter to go to the ___ on Saturdays.', a: ['market'], why: '"to go to the market on Saturdays".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 3 (lectura) ---------- */
U.pages.push({
  id: 'b3u3-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 3', title: 'Como en tu eWorkbook: Review 3 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Ideas for a city with fewer cars</div>
  <p><span class="en" data-n="1">A · In one neighborhood, families get a free bus pass for every month they leave their car at home. "I've saved a lot of money," says one mom.</span><span class="en" data-n="2">B · Some new neighborhoods are planned without big streets. Stores, schools, and parks are all close, so people can walk everywhere.</span><span class="en" data-n="3">C · In another part of the city, people use an app to share bikes and electric scooters. You can find one on almost every corner.</span><span class="en" data-n="4">D · Sadly, not every neighborhood is changing. In some areas, there are still no sidewalks, and people have to drive to buy bread.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿qué párrafo es?', note: 'Como en la plataforma: une cada idea con el párrafo A–D.', items: [
      { id: 'b3u3-w098', k: 'drop', keepOrder: true, q: 'places where little is changing → ___', o: ['A', 'B', 'C', 'D'], a: 'D', why: 'D: "not every neighborhood is changing".' },
      { id: 'b3u3-w099', k: 'drop', keepOrder: true, q: 'a reward for not driving → ___', o: ['A', 'B', 'C', 'D'], a: 'A', why: 'A: un pase de bus gratis.' },
      { id: 'b3u3-w100', k: 'drop', keepOrder: true, q: 'using technology to travel → ___', o: ['A', 'B', 'C', 'D'], a: 'C', why: 'C: una app para compartir bicis.' },
      { id: 'b3u3-w101', k: 'drop', keepOrder: true, q: 'planning a neighborhood for walking → ___', o: ['A', 'B', 'C', 'D'], a: 'B', why: 'B: todo está cerca.' }
    ]},
    { title: '2 · Reading: True, False o Not enough information', note: 'Como en la plataforma: si el texto no lo dice, elige Not enough information.', items: [
      { id: 'b3u3-w102', k: 'mc', keepOrder: true, q: 'Families can get a free bus pass.', o: ['True', 'False', 'Not enough information'], a: 'True', why: 'Párrafo A.' },
      { id: 'b3u3-w103', k: 'mc', keepOrder: true, q: 'The new neighborhoods have very big streets.', o: ['True', 'False', 'Not enough information'], a: 'False', why: 'Párrafo B: "without big streets".' },
      { id: 'b3u3-w104', k: 'mc', keepOrder: true, q: 'The bike app is free.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no dice el precio.' },
      { id: 'b3u3-w105', k: 'mc', keepOrder: true, q: 'Some areas still have no sidewalks.', o: ['True', 'False', 'Not enough information'], a: 'True', why: 'Párrafo D.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u3-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.22 · 3A</td><td>2B, 3A, 3B</td><td>la ciudad; dos opiniones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.96 · Vocabulary practice 3A</td><td>1, 2</td><td>la ciudad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.23 · 3A</td><td>4A, 4B, 5, 7</td><td>yet y already</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.80 · Grammar practice</td><td>1, 2, 3</td><td>yet y already</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.24 · 3B</td><td>2, 4A</td><td>transporte; tipos de dato</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.96 · Vocabulary practice 3B</td><td>1, 2</td><td>transporte</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.25 · 3B</td><td>6A</td><td>qué tipo de información buscar</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.26 · 3C</td><td>1A, 2, 3</td><td>for y since</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.81 · Grammar practice</td><td>1, 2, 3</td><td>for y since</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.27 · 3C</td><td>6A</td><td>pasado simple o presente perfecto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.28–29 · 3D</td><td>2A, 2B, 3, 5A, 5B, 7</td><td>el ensayo; opiniones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.29 · 3D</td><td>9B</td><td>escribir tu ensayo</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.134 · 3A</td><td>todos</td><td>yet, already; la ciudad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.135 · 3B</td><td>los que no son de audio</td><td>transporte</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.136 · 3C</td><td>todos</td><td>for y since</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.137 · 3D</td><td>todos</td><td>el ensayo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.171 · Writing practice</td><td>todos</td><td>ensayo de opinión</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.138–139</td><td>Review and Practice 3</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.24–25, ejercicios 3, 4B, 5, 6B, 8 y 9 (Learning Curve, pistas 3.8–3.11), y SB p.27, ejercicios 5 y 6B (pista 3.15).</li>
  <li><b>Communication practice</b> (SB p.107 y p.112: 3A y 3C) y las actividades en pareja.</li>
  <li><b>SB p.38–39</b> (Review and Practice de las unidades 3 y 4): déjalo para cuando termines la Unidad 4.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u3-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>La ciudad</b></td><td>sidewalk · crosswalk · traffic lights · bike lane · bridge · bench · trash can</td></tr>
    <tr><td><b>yet / already</b></td><td>I've already… · Have you… yet? · I haven't… yet. · Not yet.</td></tr>
    <tr><td><b>Transporte</b></td><td>rush hour · traffic jam · passenger · platform · delayed · on time</td></tr>
    <tr><td><b>Datos y cifras</b></td><td>tipo de dato · pistas · escribe exacto · /t/ final</td></tr>
    <tr><td><b>for / since</b></td><td>for + periodo · since + punto · How long have you…?</td></tr>
    <tr><td><b>Ensayo</b></td><td>introducción · una razón por párrafo · conclusión · First / Finally / In conclusion</td></tr>
    <tr><td><b>Opiniones</b></td><td>I believe… · I'm worried that… · In my view… · Personally… · I wouldn't say…</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 4, <i>Food for thought</i>, trae <i>too, too many, too much</i> y <i>(not) enough</i>, <i>have to, don't have to</i> y <i>can't</i>, la comida y adjetivos para describirla, cómo buscar información rápido (scanning), conectores para contrastar y cómo invitar y responder con cortesía.</p>
<button class="cta next-unit" type="button" data-goto="b3u4-inicio">Ir a la Unidad 4</button>`,
  checklist: [
    'Nombro las cosas de la calle: sidewalk, crosswalk, bridge, bench.',
    'Uso already antes del participio y yet al final.',
    'Respondo Not yet y pronuncio bien just y yet.',
    'Uso el vocabulario del transporte: rush hour, traffic jam, delayed.',
    'Antes de escuchar, pienso qué tipo de dato necesito.',
    'Uso for con periodos y since con puntos en el tiempo.',
    'Pregunto How long have you…? y no uso el presente simple para eso.',
    'Organizo un ensayo en introducción, razones y conclusión.',
    'Doy mi opinión con frases distintas a I think.'
  ]
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
