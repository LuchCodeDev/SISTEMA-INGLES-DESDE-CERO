/* =========================================================
   Libro 4 · Unidad 2 · Tell me a story
   Student's Book p.12–21 · Workbook p.128–133
   ========================================================= */
(function(){
var U = { n: 2, title: 'Tell me a story', es: 'Cuéntame una historia', color: '#12B5A5', sb: 'p.12–21', wb: 'p.128–133', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b4u2-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás contar una historia en pasado con los tres tiempos narrativos, describir cómo te sentiste, hablar de lo que hacías antes y de lo que haces normalmente, entender la idea principal de una conversación y escribir una historia interesante con conectores de tiempo.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Los tiempos narrativos</li><li><i>used to</i> y <i>usually</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Adjetivos con <i>-ed</i> e <i>-ing</i></li><li><i>Phrasal verbs</i></li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>La /d/ del pasado perfecto</li><li>El acento de la oración</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>La idea principal</li><li>Unir consonante y vocal</li><li>Una narración interesante</li><li>Conectores de tiempo</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">2A</span><span class="lt"><b>What a coincidence!</b><span>¡Qué coincidencia!</span></span><span class="lp">SB p.12</span></div>
    <div class="lesson"><span class="lc">2B</span><span class="lt"><b>Do we make our own luck?</b><span>¿Hacemos nuestra propia suerte?</span></span><span class="lp">SB p.14</span></div>
    <div class="lesson"><span class="lc">2C</span><span class="lt"><b>Radical changes</b><span>Cambios radicales</span></span><span class="lp">SB p.16</span></div>
    <div class="lesson"><span class="lc">2D</span><span class="lt"><b>It happened to me</b><span>Me pasó a mí</span></span><span class="lp">SB p.18</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Pasado continuo</b> (Libro 2, 7C) y <b>pasado perfecto</b> (Libro 3, 6A).</li>
      <li>Adjetivos con <i>-ed</i> e <i>-ing</i> (Libro 2, 6A) y <i>phrasal verbs</i> (Libro 3, 2A).</li>
      <li><b>used to</b> (Libro 3, 5A) y los adverbios de frecuencia (Libro 1, 3A).</li>
      <li>Unir consonante y vocal (Libro 1, 4C) y los secuenciadores de una historia (Libro 1, 8D; Libro 2, 6B).</li>
    </ul>
  </div>`
});

/* ---------- 2A Adjetivos -ed / -ing ---------- */
U.pages.push({
  id: 'b4u2-adjetivos', lesson: '2A', skill: 'Vocabulario', title: 'Adjetivos con <i>-ed</i> e <i>-ing</i>',
  html: `
<p class="lead">En 2A lees la historia de dos gemelas que se encontraron por internet (SB p.12). Los adjetivos con <i>-ed</i> e <i>-ing</i> son <b>repaso</b> (Libro 2, 6A); Vocabulary practice (SB p.93) agrega diez pares.</p>
<div class="note imp"><div class="nt">La regla</div><p><b>-ed</b> = cómo se siente una persona. <b>-ing</b> = la cosa o la persona que causa ese sentimiento.<br><span class="en">I was bored. The class was boring.</span></p></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>-ed (te sientes)</th><th>-ing (lo causa)</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>depressed</td><td>depressing</td><td>deprimido · deprimente</td></tr>
    <tr><td>excited</td><td>exciting</td><td>emocionado · emocionante</td></tr>
    <tr><td>amazed</td><td>amazing</td><td>asombrado · asombroso</td></tr>
    <tr><td>amused</td><td>amusing</td><td>divertido (te ríes) · gracioso</td></tr>
    <tr><td>disappointed</td><td>disappointing</td><td>decepcionado · decepcionante</td></tr>
    <tr><td>embarrassed</td><td>embarrassing</td><td>avergonzado · vergonzoso</td></tr>
    <tr><td>fascinated</td><td>fascinating</td><td>fascinado · fascinante</td></tr>
    <tr><td>annoyed</td><td>annoying</td><td>molesto · molesto, irritante</td></tr>
    <tr><td>terrified</td><td>terrifying</td><td>aterrorizado · aterrador</td></tr>
    <tr><td>shocked</td><td>shocking</td><td>impactado · impactante</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">The movie was terrifying. I was terrified!</span><span class="es">La película era aterradora. ¡Yo estaba aterrorizado!</span></li>
  <li><span class="en">My brother's jokes are annoying.</span><span class="es">Los chistes de mi hermano son molestos.</span></li>
  <li><span class="en">I'm fascinated by Mayan history.</span><span class="es">Me fascina la historia maya.</span></li>
</ul>
<div class="note err"><div class="nt">Falso amigo</div><p><b>embarrassed</b> = avergonzado (no "embarazada", que es <span class="en">pregnant</span>).</p></div>`
});

/* ---------- 2A Tiempos narrativos ---------- */
U.pages.push({
  id: 'b4u2-narrativos', lesson: '2A', skill: 'Gramática', title: 'Los tiempos narrativos',
  html: `
<p class="lead">Para contar una historia en pasado se usan tres tiempos juntos (cuadro Grammar de SB p.13 y Grammar practice p.78). El pasado continuo (Libro 2, 7C) y el pasado perfecto (Libro 3, 6A) son <b>repaso</b>; lo nuevo es usarlos juntos.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tiempo</th><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>pasado simple</b></td><td>los hechos principales, en orden</td><td><span class="en">I opened the box and found a letter.</span></td></tr>
    <tr><td><b>pasado continuo</b></td><td>el fondo de la historia, o una acción en progreso que otra interrumpe</td><td><span class="en">It was raining, and people were running.</span><br><span class="en">I was cooking when the lights went out.</span></td></tr>
    <tr><td><b>pasado perfecto</b></td><td>algo que pasó antes de otra acción pasada</td><td><span class="en">When we got to the bus stop, the bus had left.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">when y while (Look!)</div><p><b>when</b> va con el pasado simple o el continuo; <b>while</b>, con el continuo:<br><span class="en">I was walking home when I saw Ana.</span> · <span class="en">While I was walking home, I saw Ana.</span></p></div>
<div class="note imp"><div class="nt">Con when, cada tiempo cambia el sentido (SB p.78)</div>
  <ul>
    <li><span class="en">When Luis arrived, we had lunch.</span> = primero llegó, después comimos.</li>
    <li><span class="en">When Luis arrived, we were having lunch.</span> = llegó durante el almuerzo.</li>
    <li><span class="en">When Luis arrived, we had already had lunch.</span> = ya habíamos comido cuando llegó.</li>
  </ul>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>While I walked home, it started to rain.</span></span><span class="right">While I was walking home, it started to rain.</span></div>
  <div class="pair"><span class="wrong"><span>When I arrived, the class already started.</span></span><span class="right">When I arrived, the class had already started.</span></div>
</div>`
});

/* ---------- 2A Pronunciación 'd ---------- */
U.pages.push({
  id: 'b4u2-pron-d', lesson: '2A', skill: 'Pronunciación', title: 'La /d/ del pasado perfecto',
  html: `
<p class="lead">En SB p.13 (ejercicio 6): en el pasado perfecto, <i>had</i> casi siempre se contrae a <b>'d</b>, que suena como una /d/ suave pegada al sujeto. Escucha la diferencia:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pasado perfecto</th><th>Pasado simple</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I'd called her.</span></td><td><span class="en">I called her.</span></td></tr>
    <tr><td><span class="en">She'd left.</span></td><td><span class="en">She left.</span></td></tr>
    <tr><td><span class="en">We'd met before.</span></td><td><span class="en">We met before.</span></td></tr>
    <tr><td><span class="en">They'd lost the keys.</span></td><td><span class="en">They lost the keys.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Una pista</div><p>Cuando la /d/ es difícil de oír, el verbo te ayuda: <i>'d</i> + participio (<i>'d seen, 'd gone</i>) es pasado perfecto.</p></div>`
});

/* ---------- 2B Phrasal verbs ---------- */
U.pages.push({
  id: 'b4u2-phrasal', lesson: '2B', skill: 'Vocabulario', title: '<i>Phrasal verbs</i>',
  html: `
<p class="lead">En 2B hablas de la buena y la mala suerte (SB p.14). Los <i>phrasal verbs</i> son <b>repaso</b> (Libro 3, 2A); Vocabulary practice (SB p.94) trae estos:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Phrasal verb</th><th>Significa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>run out of</td><td>quedarse sin</td><td><span class="en">We ran out of gas on the way to Escuintla.</span></td></tr>
    <tr><td>break up (with)</td><td>terminar una relación</td><td><span class="en">She broke up with her boyfriend.</span></td></tr>
    <tr><td>go out (with)</td><td>ser novios, salir con</td><td><span class="en">They went out for two years.</span></td></tr>
    <tr><td>set off</td><td>salir de viaje</td><td><span class="en">We set off at five in the morning.</span></td></tr>
    <tr><td>end up</td><td>terminar (en un lugar o situación)</td><td><span class="en">We got lost and ended up in Mixco.</span></td></tr>
    <tr><td>look forward to</td><td>esperar con ganas</td><td><span class="en">I'm looking forward to the holidays.</span></td></tr>
    <tr><td>fall over</td><td>caerse</td><td><span class="en">He fell over on the ice.</span></td></tr>
    <tr><td>try on</td><td>probarse (ropa)</td><td><span class="en">Can I try on these shoes?</span></td></tr>
    <tr><td>hurry up</td><td>apurarse</td><td><span class="en">Hurry up! We're late.</span></td></tr>
    <tr><td>sign up (for)</td><td>inscribirse</td><td><span class="en">I signed up for a cooking class.</span></td></tr>
    <tr><td>go up</td><td>subir (precios)</td><td><span class="en">The price of tortillas went up.</span></td></tr>
    <tr><td>pay back</td><td>devolver dinero</td><td><span class="en">I'll pay you back on Friday.</span></td></tr>
    <tr><td>go back</td><td>regresar</td><td><span class="en">I went back for my umbrella.</span></td></tr>
    <tr><td>bring up</td><td>criar</td><td><span class="en">My grandparents brought me up.</span></td></tr>
    <tr><td>catch up</td><td>ponerse al día (con alguien)</td><td><span class="en">Let's have coffee and catch up.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">look forward to + -ing</div><p>Después de <i>to</i> va un sustantivo o <b>-ing</b>: <span class="en">I'm looking forward to seeing you.</span> (no "to see you").</p></div>`
});

/* ---------- 2B Escuchar la idea principal ---------- */
U.pages.push({
  id: 'b4u2-escucha', lesson: '2B', skill: 'Escucha', title: 'Escuchar la idea principal; unir consonante y vocal',
  html: `
<p class="lead">El cuadro Skill de SB p.14: para entender la <b>idea principal</b> de lo que alguien dice:</p>
<ul>
  <li>Piensa <b>quién</b> habla y de <b>qué</b> tema.</li>
  <li>Quien habla suele <b>repetir la idea principal</b> con otras palabras.</li>
  <li>Busca las <b>palabras clave</b>: casi siempre van acentuadas.</li>
  <li>No te preocupes si no entiendes todas las palabras o los detalles.</li>
</ul>
<h3>Listening builder (SB p.15): unir consonante y vocal</h3>
<p>Es <b>repaso</b> (Libro 1, 4C). Si una palabra termina en consonante y la siguiente empieza con vocal, la consonante "se pasa" a la siguiente palabra. Por eso a veces cuesta separar las palabras:</p>
<ul class="ex-list">
  <li><span class="en">I ran out of money.</span><span class="es">"I ra-nou-tof money"</span></li>
  <li><span class="en">She picked it up.</span><span class="es">"She pick-ti-tup"</span></li>
  <li><span class="en">Is it an old car?</span><span class="es">"I-zi-ta-nold car"</span></li>
</ul>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha y elige la idea principal', note: 'Escucha una vez sin leer las opciones. Después elige.', items: [
      { id: 'b4u2-m1', k: 'mc', say: "My cousin Ana never walks under ladders, and she always carries a little red bag for good luck. She says it works. Last month she found a job, and this month she won a radio contest. I'm not sure it's the bag, but she really believes in lucky things.", o: ['Ana believes lucky objects help her.', 'Ana lost her red bag.', 'Ana works at a radio station.'], a: 'Ana believes lucky objects help her.', why: 'La idea se repite: "for good luck", "lucky things".' },
      { id: 'b4u2-m2', k: 'mc', say: "I don't think luck exists. When good things happen to me, it's because I worked hard. I studied every night for my exam, so I passed. I practiced every day, so I got onto the team. People call it luck, but for me it's just effort.", o: ['Hard work is more important than luck.', 'Exams are very difficult.', 'Sports teams need lucky players.'], a: 'Hard work is more important than luck.', why: 'Lo dice varias veces: "worked hard", "effort".' },
      { id: 'b4u2-m3', k: 'mc', say: "What a day! First I missed the bus, so I ended up walking to work in the rain. Then my phone ran out of battery. But in the afternoon, my boss told me I'd got the promotion! So, in the end, it was a pretty good day.", o: ['A bad day ended well.', 'The speaker lost his job.', 'It always rains on Mondays.'], a: 'A bad day ended well.', why: '"in the end, it was a pretty good day".' }
    ]}
  ]
});

/* ---------- 2C used to y usually ---------- */
U.pages.push({
  id: 'b4u2-used-to', lesson: '2C', skill: 'Gramática', title: '<i>used to</i> y <i>usually</i>',
  html: `
<p class="lead"><i>used to</i> es <b>repaso</b> (Libro 3, 5A). El cuadro Grammar de SB p.17 y Grammar practice p.79 lo comparan con <b>usually</b> para el presente.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Usa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>hábitos y estados del <b>pasado</b> (ya no)</td><td><b>used to</b> + verbo</td><td><span class="en">I used to play soccer every day.</span><br><span class="en">She didn't use to like coffee.</span><br><span class="en">Did you use to live in Cobán?</span></td></tr>
    <tr><td>hábitos del <b>presente</b></td><td><b>usually</b> + presente simple</td><td><span class="en">I usually take the bus to work.</span><br><span class="en">I don't usually eat breakfast.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Look!: una vez o cuántas veces → pasado simple</div>
  <div class="pair"><span class="wrong"><span>I used to break my arm twice.</span></span><span class="right">I broke my arm twice.</span></div>
</div>
<div class="note tip"><div class="nt">Más detalles (SB p.79)</div>
  <ul>
    <li><b>never used to</b> = <i>didn't use to</i>: <span class="en">He never used to call me.</span></li>
    <li>En una historia se mezcla <i>used to</i> con pasado simple; usar <i>used to</i> en cada verbo suena raro.</li>
    <li><i>usually</i> también se puede usar en pasado: <span class="en">When I was a kid, I usually walked to school.</span></li>
  </ul>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I didn't used to like fish.</span></span><span class="right">I didn't use to like fish.</span></div>
  <div class="pair"><span class="wrong"><span>I use to go to the gym now.</span></span><span class="right">I usually go to the gym now.</span></div>
</div>`
});

/* ---------- 2C Pronunciación ---------- */
U.pages.push({
  id: 'b4u2-pron-acento', lesson: '2C', skill: 'Pronunciación', title: 'El acento con <i>used to</i>',
  html: `
<p class="lead">En SB p.17 (ejercicio 6): <i>used to</i> y <i>use to</i> suenan igual ("yústa") y van débiles. Lo fuerte es el verbo principal y las palabras importantes; en negativo, también <i>didn't</i>.</p>
<ul class="ex-list stress">
  <li><span class="en">Did you use to <b>play</b> <b>soccer</b>?</span></li>
  <li><span class="en">I used to <b>live</b> in <b>Xela</b>.</span></li>
  <li><span class="en">She <b>didn't</b> use to <b>drive</b>.</span></li>
  <li><span class="en">We used to <b>walk</b> to <b>school</b>.</span></li>
</ul>`
});

/* ---------- 2D Narración interesante ---------- */
U.pages.push({
  id: 'b4u2-narracion', lesson: '2D', skill: 'Escritura', title: 'Hacer interesante una narración',
  html: `
<p class="lead">En 2D lees una entrada de blog sobre una noche llena de problemas (SB p.18). El cuadro Skill de SB p.19 dice cómo hacer más interesante una historia:</p>
<ul>
  <li><b>Describe</b> a las personas, los lugares y los hechos.</li>
  <li><b>Describe emociones</b> y sentimientos.</li>
  <li>Incluye uno o dos <b>comentarios</b> sobre lo que pasó.</li>
</ul>
<p>Lee este modelo propio. Las partes resaltadas son los tres recursos.</p>
<div class="reading paras">
  <div class="rtitle">A frustrating trip to Xela</div>
  <p><span class="en" data-n="1">Last Saturday, my cousin Pablo and I set off early for Quetzaltenango. We had planned the trip for weeks because our favorite band was playing there that night. Pablo had bought the tickets, and I had reserved <span class="hl-cn">a small, cozy hotel near the central park</span>.</span><span class="en" data-n="2">We were driving through the mountains when the car suddenly stopped. We had run out of gas! <span class="hl-oc">I was so annoyed with myself</span> – why hadn't I checked it before we left? After waiting for an hour, we got a ride from <span class="hl-cn">a friendly old man with a big white hat</span>.</span><span class="en" data-n="3">As soon as we arrived, Pablo looked in his bag for the tickets. They weren't there. He had left them on his desk at home! <span class="hl-oc">What a disaster!</span> In the end, we listened to the concert from the street, and, actually, <span class="hl-oc">it was one of the funniest nights of my life</span>.</span></p>
</div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Recurso</th><th>En el modelo</th></tr></thead>
  <tbody>
    <tr><td>descripción de personas y lugares</td><td>a small, cozy hotel · a friendly old man with a big white hat</td></tr>
    <tr><td>emociones</td><td>I was so annoyed with myself</td></tr>
    <tr><td>comentarios</td><td>What a disaster! · it was one of the funniest nights of my life</td></tr>
  </tbody>
</table></div>`
});

/* ---------- 2D Conectores de tiempo ---------- */
U.pages.push({
  id: 'b4u2-conectores', lesson: '2D', skill: 'Escritura', title: 'Conectores de tiempo',
  html: `
<p class="lead">El Text builder de SB p.19: <b>before, after, until</b> y <b>as soon as</b> aclaran el orden de dos acciones pasadas. Los secuenciadores básicos son <b>repaso</b> (Libro 1, 8D).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Conector</th><th>Significa</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>before</b></td><td>antes de (que)</td><td><span class="en">Before I left, I locked the door.</span></td></tr>
    <tr><td><b>after</b></td><td>después de (que)</td><td><span class="en">After eating, we went for a walk.</span></td></tr>
    <tr><td><b>until</b></td><td>hasta (que)</td><td><span class="en">I waited until the rain stopped.</span></td></tr>
    <tr><td><b>as soon as</b></td><td>en cuanto, tan pronto como</td><td><span class="en">As soon as I got home, I called my mom.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Look!: qué va después</div>
  <ul>
    <li>Después de <b>before</b> y <b>after</b>: verbo con <b>-ing</b> o sujeto + verbo. <span class="en">After waiting / After we waited…</span></li>
    <li>Después de <b>until</b> y <b>as soon as</b>: solo sujeto + verbo.</li>
  </ul>
  <div class="pair"><span class="wrong"><span>As soon as arriving, I went to bed.</span></span><span class="right">As soon as I arrived, I went to bed.</span></div>
</div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b4u2-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">2A</span><span class="lt"><b>Cuéntala otra vez</b><span>Lee otra vez la historia de las gemelas, cierra el libro y cuéntala con tus palabras.</span></span><span class="lp">SB p.13</span></div>
  <div class="lesson"><span class="lc">2B</span><span class="lt"><b>Buena suerte</b><span>Escribe un párrafo sobre cosas que traen buena suerte en ocasiones especiales, como una boda o el Año Nuevo.</span></span><span class="lp">SB p.15</span></div>
  <div class="lesson"><span class="lc">2C</span><span class="lt"><b>Antes y ahora</b><span>Escribe las diferencias entre tu vida y la de tus papás a tu edad, con usually y used to.</span></span><span class="lp">SB p.17</span></div>
  <div class="lesson"><span class="lc">2D</span><span class="lt"><b>Un resumen</b><span>Lee otra vez el blog de SB p.18, cierra el libro y escribe un resumen de un párrafo.</span></span><span class="lp">SB p.19</span></div>
</div>
<h3>Verbos nuevos de la Unidad 2</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">run out of</span></td><td>ran out of</td><td>run out of</td><td>quedarse sin</td></tr>
    <tr><td><span class="en">break up</span></td><td>broke up</td><td>broken up</td><td>terminar (una relación)</td></tr>
    <tr><td><span class="en">set off</span></td><td>set off</td><td>set off</td><td>salir de viaje</td></tr>
    <tr><td><span class="en">fall over</span></td><td>fell over</td><td>fallen over</td><td>caerse</td></tr>
    <tr><td><span class="en">bring up</span></td><td>brought up</td><td>brought up</td><td>criar</td></tr>
    <tr><td><span class="en">catch up</span></td><td>caught up</td><td>caught up</td><td>ponerse al día</td></tr>
    <tr><td><span class="en">pay back</span></td><td>paid back</td><td>paid back</td><td>devolver (dinero)</td></tr>
    <tr><td><span class="en">ring</span></td><td>rang</td><td>rung</td><td>sonar, tocar (el timbre)</td></tr>
    <tr><td><span class="en">adopt</span></td><td>adopted</td><td>adopted</td><td>adoptar</td></tr>
    <tr><td><span class="en">realize</span></td><td>realized</td><td>realized</td><td>darse cuenta</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b4u2-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: tiempos narrativos, used to y conectores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Tiempos narrativos', items: [
      { id: 'b4u2-g01', k: 'blank', q: 'I ___ (walk) to the market when it started to rain.', a: ['was walking'], why: 'Acción en progreso interrumpida: pasado continuo.' },
      { id: 'b4u2-g02', k: 'blank', q: 'When we got to the cinema, the movie ___ (already / start).', a: ['had already started', "'d already started"], show: 'had already started', why: 'Pasó antes: pasado perfecto.' },
      { id: 'b4u2-g03', k: 'blank', q: 'She opened the door and ___ (see) a big box on the floor.', a: ['saw'], why: 'Hecho principal en orden: pasado simple.' },
      { id: 'b4u2-g04', k: 'mc', q: '___ I was waiting for the bus, I met an old friend.', o: ['While', 'During', 'Until'], a: 'While', why: 'while + pasado continuo.' },
      { id: 'b4u2-g05', k: 'mc', instr: '¿Qué significa?', q: 'When Ana arrived, we had already eaten.', o: ['We ate before Ana arrived.', 'Ana arrived during the meal.', 'We ate after Ana arrived.'], a: 'We ate before Ana arrived.', why: 'Pasado perfecto: primero comimos.' },
      { id: 'b4u2-g06', k: 'write', instr: 'Une las ideas en una oración con when:', q: 'I / sleep · the phone / ring', a: ['I was sleeping when the phone rang'], show: 'I was sleeping when the phone rang.', why: 'Continuo + when + pasado simple.' }
    ]},
    { title: 'B. used to y usually', items: [
      { id: 'b4u2-g07', k: 'mc', q: 'When I was a kid, I ___ climb trees every weekend.', o: ['used to', 'usually', 'use to'], a: 'used to', why: 'Hábito del pasado: used to.' },
      { id: 'b4u2-g08', k: 'mc', q: 'These days, I ___ go to bed at eleven.', o: ['usually', 'used to', 'use to'], a: 'usually', why: 'Hábito del presente: usually.' },
      { id: 'b4u2-g09', k: 'blank', q: "My dad didn't ___ wear glasses, but now he does.", a: ['use to'], why: "didn't + use to (sin d)." },
      { id: 'b4u2-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ['I went to Tikal three times as a child.', 'I used to go to Tikal three times as a child.', 'I use to go to Tikal three times.'], a: 'I went to Tikal three times as a child.', why: 'Cuántas veces: pasado simple.' },
      { id: 'b4u2-g11', k: 'write', instr: 'Escribe la pregunta con used to:', q: 'you / have / a pet / when you were young?', a: ['Did you use to have a pet when you were young'], show: 'Did you use to have a pet when you were young?', why: 'Did + use to + verbo.' }
    ]},
    { title: 'C. Conectores de tiempo', items: [
      { id: 'b4u2-g12', k: 'mc', q: '___ I got home, I took a shower.', o: ['As soon as', 'Until', 'During'], a: 'As soon as', why: 'En cuanto llegué.' },
      { id: 'b4u2-g13', k: 'mc', q: 'We stayed at the beach ___ the sun went down.', o: ['until', 'as soon as', 'before'], a: 'until', why: 'Hasta que.' },
      { id: 'b4u2-g14', k: 'mc', instr: '¿Cuál es correcta?', o: ['After finishing work, I went to the gym.', 'As soon as finishing work, I went to the gym.', 'Until finishing work, I went to the gym.'], a: 'After finishing work, I went to the gym.', why: 'Solo before y after van con -ing.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b4u2-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: adjetivos, phrasal verbs y narración',
  html: `<p class="lead">Vocabulario y recursos de la unidad.</p><div data-sets></div>`,
  sets: [
    { title: 'A. -ed o -ing', items: [
      { id: 'b4u2-v01', k: 'mc', q: 'The ending of the movie was very ___. I wanted a happy ending.', o: ['disappointing', 'disappointed'], a: 'disappointing', why: 'La película causa el sentimiento: -ing.' },
      { id: 'b4u2-v02', k: 'mc', q: 'I was so ___ when I forgot her name.', o: ['embarrassed', 'embarrassing'], a: 'embarrassed', why: 'Cómo me sentí: -ed.' },
      { id: 'b4u2-v03', k: 'mc', q: 'My little brother is really ___. He never stops talking!', o: ['annoying', 'annoyed'], a: 'annoying', why: 'Él causa la molestia: -ing.' },
      { id: 'b4u2-v04', k: 'blank', q: 'We were ___ (excite) about our trip to Flores.', a: ['excited'], why: 'Cómo nos sentíamos: -ed.' },
      { id: 'b4u2-v05', k: 'blank', q: 'The documentary about volcanoes was ___ (fascinate).', a: ['fascinating'], why: 'El documental causa el sentimiento: -ing.' }
    ]},
    { title: 'B. Phrasal verbs', items: [
      { id: 'b4u2-v06', k: 'mc', q: "We ___ milk. Can you buy some?", o: ["'ve run out of", "'ve set off", "'ve ended up"], a: "'ve run out of", why: 'run out of = quedarse sin.' },
      { id: 'b4u2-v07', k: 'mc', q: "I'm really looking forward ___ you again.", o: ['to seeing', 'to see', 'seeing'], a: 'to seeing', why: 'look forward to + -ing.' },
      { id: 'b4u2-v08', k: 'blank', q: 'Can I try ___ this jacket? Where is the fitting room?', a: ['on'], why: 'try on = probarse.' },
      { id: 'b4u2-v09', k: 'blank', q: 'I lent him Q200, and he never paid me ___.', a: ['back'], why: 'pay back = devolver dinero.' },
      { id: 'b4u2-v10', k: 'blank', q: 'My aunt brought me ___ after my parents moved to the U.S.', a: ['up'], why: 'bring up = criar.' },
      { id: 'b4u2-v11', k: 'write', instr: 'Traduce al inglés con un phrasal verb:', q: 'Nos inscribimos en una clase de baile.', a: ['We signed up for a dance class', 'We signed up for a dancing class'], show: 'We signed up for a dance class.', why: 'sign up for = inscribirse.' }
    ]},
    { title: 'C. Una narración interesante', items: [
      { id: 'b4u2-v12', k: 'mc', instr: '¿Qué recurso usa esta frase?', q: 'She was tall, with curly black hair and a red coat.', o: ['description of a person', 'emotions', 'a comment'], a: 'description of a person', why: 'Describe a una persona.' },
      { id: 'b4u2-v13', k: 'mc', instr: '¿Qué recurso usa esta frase?', q: 'What a nightmare!', o: ['a comment', 'description of a place', 'emotions'], a: 'a comment', why: 'Comenta lo que pasó.' },
      { id: 'b4u2-v14', k: 'mc', instr: '¿Qué recurso usa esta frase?', q: 'I felt so relieved when I found my wallet.', o: ['emotions', 'a comment', 'description of a place'], a: 'emotions', why: 'Describe un sentimiento.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2A ---------- */
U.pages.push({
  id: 'b4u2-ewb-2a', lesson: 'eWorkbook', skill: '2A · Language', title: 'Como en tu eWorkbook: 2A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 4 eWorkbook</i>, Unit 2), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: tiempos narrativos', note: 'Como en la plataforma (tu primera nota: 25%): elige la forma correcta.', items: [
      { id: 'b4u2-w001', k: 'mc', q: 'By the time the ambulance ___, Rosa was already feeling better.', o: ['arrived', 'was arriving', 'arrives'], a: 'arrived', why: 'Hecho principal: pasado simple.' },
      { id: 'b4u2-w002', k: 'mc', q: 'When I opened my bag, I saw that my phone ___.', o: ['disappeared', 'was disappearing', 'had disappeared'], a: 'had disappeared', why: 'Pasó antes de abrir la bolsa: pasado perfecto.' },
      { id: 'b4u2-w003', k: 'mc', q: 'We made dinner together. I cooked the rice, and Mario ___ the salad.', o: ['made', 'was making', 'had made'], a: 'made', why: 'Hechos en orden: pasado simple.' },
      { id: 'b4u2-w004', k: 'mc', q: 'I ___ a shower when the earthquake started.', o: ['took', 'was taking', 'had taken'], a: 'was taking', why: 'Acción en progreso interrumpida: continuo.' },
      { id: 'b4u2-w005', k: 'mc', q: 'They met while they ___ in Antigua.', o: ['were studying', 'studied', 'had studied'], a: 'were studying', why: 'while + pasado continuo.' },
      { id: 'b4u2-w006', k: 'mc', q: "Sara didn't want to leave because she ___ such a good time.", o: ['was having', 'had', 'has had'], a: 'was having', why: 'En progreso en ese momento: continuo.' },
      { id: 'b4u2-w007', k: 'mc', q: 'I knew how the movie ended because I ___ the book the year before.', o: ['had read', 'was reading', 'have read'], a: 'had read', why: 'Antes de ver la película: pasado perfecto.' },
      { id: 'b4u2-w008', k: 'mc', q: 'It was a beautiful morning. The sun ___, and the birds were singing.', o: ['was shining', 'had shone', 'shines'], a: 'was shining', why: 'El fondo de la historia: continuo.' }
    ]},
    { title: '2 · Grammar: escribe la oración', note: 'Como en la plataforma (tu primera nota: 0%): escribe la oración con los tiempos pasados correctos.', items: [
      { id: 'b4u2-w009', k: 'write', q: 'Ana / live in Mixco / when we / meet', a: ['Ana was living in Mixco when we met'], show: 'Ana was living in Mixco when we met.', why: 'Situación en progreso + when + pasado simple.' },
      { id: 'b4u2-w010', k: 'write', q: 'He / not know / that I / already / buy the tickets', a: ["He didn't know that I had already bought the tickets", 'He did not know that I had already bought the tickets', "He didn't know that I'd already bought the tickets", "He didn't know I had already bought the tickets"], show: "He didn't know that I had already bought the tickets.", why: 'Lo compré antes: pasado perfecto.' },
      { id: 'b4u2-w011', k: 'write', q: 'When Luis / open the door / he / be / shocked', a: ['When Luis opened the door he was shocked', 'When Luis opened the door, he was shocked'], show: 'When Luis opened the door, he was shocked.', why: 'Dos hechos en orden: pasado simple.' },
      { id: 'b4u2-w012', k: 'write', q: 'We / have lunch / when the phone / ring', a: ['We were having lunch when the phone rang'], show: 'We were having lunch when the phone rang.', why: 'Continuo + when + pasado simple.' },
      { id: 'b4u2-w013', k: 'write', q: 'They / arrive late because they / miss the bus', a: ['They arrived late because they had missed the bus', "They arrived late because they'd missed the bus"], show: 'They arrived late because they had missed the bus.', why: 'Perdieron el bus antes: pasado perfecto.' },
      { id: 'b4u2-w014', k: 'write', q: 'While I / wait for the bus / it / start to rain', a: ['While I was waiting for the bus it started to rain', 'While I was waiting for the bus, it started to rain'], show: 'While I was waiting for the bus, it started to rain.', why: 'while + continuo; el hecho en pasado simple.' }
    ]},
    { title: "3 · Pronunciation: ¿'d o no?", note: "Como en la plataforma (tu primera nota: 0%): escucha. Elige 'd si oyes el pasado perfecto y N si no. Después repite.", items: [
      { id: 'b4u2-w015', k: 'mc', keepOrder: true, say: "I'd asked my brother to help.", q: 'I ___ asked my brother to help.', o: ["'d", 'N'], a: "'d", why: "I'd asked: pasado perfecto." },
      { id: 'b4u2-w016', k: 'mc', keepOrder: true, say: 'We worked in the same office.', q: 'We ___ worked in the same office.', o: ["'d", 'N'], a: 'N', why: 'Pasado simple.' },
      { id: 'b4u2-w017', k: 'mc', keepOrder: true, say: "She'd cooked a big dinner.", q: 'She ___ cooked a big dinner.', o: ["'d", 'N'], a: "'d", why: "She'd cooked." },
      { id: 'b4u2-w018', k: 'mc', keepOrder: true, say: 'They thought it was a joke.', q: 'They ___ thought it was a joke.', o: ["'d", 'N'], a: 'N', why: 'Pasado simple.' },
      { id: 'b4u2-w019', k: 'mc', keepOrder: true, say: "He'd heard the news on the radio.", q: 'He ___ heard the news on the radio.', o: ["'d", 'N'], a: "'d", why: "He'd heard." },
      { id: 'b4u2-w020', k: 'mc', keepOrder: true, say: 'You tried your best.', q: 'You ___ tried your best.', o: ["'d", 'N'], a: 'N', why: 'Pasado simple.' }
    ]},
    { title: '4 · Vocabulary: une las dos partes', note: 'Como en la plataforma: une la situación con el comentario.', items: [
      { id: 'b4u2-w021', k: 'match', pairs: [['I had to sing in front of the whole school.', 'It was so embarrassing!'], ['We told the kids we were going to the beach.', 'They were really excited.'], ['Someone scratched my new car.', 'I was extremely annoyed.']], why: '-ing: lo que causa el sentimiento; -ed: cómo se siente alguien.' },
      { id: 'b4u2-w022', k: 'match', pairs: [["The neighbor's dog barks all night.", "It's really annoying."], ['My dad fell into the pool at the party.', 'He was so embarrassed!'], ['The museum had real Mayan masks.', 'They were fascinating.']], why: '-ing: lo que causa el sentimiento; -ed: cómo se siente alguien.' },
      { id: 'b4u2-w023', k: 'match', pairs: [['The roller coaster went really fast.', 'It was really exciting.'], ['We watched a documentary about the ocean for hours.', 'We were completely fascinated.']], why: '-ing: la cosa; -ed: las personas.' }
    ]},
    { title: '5 · Vocabulary: -ed o -ing', note: 'Como en la plataforma: forma el adjetivo con -ed o -ing a partir del verbo del cuadro.', bank: ['amaze', 'amuse', 'annoy', 'depress', 'disappoint', 'embarrass', 'excite', 'fascinate', 'shock', 'terrify'], items: [
      { id: 'b4u2-w024', k: 'blank', q: 'The clown was very ___. All the kids were laughing.', a: ['amusing'], why: 'El payaso lo causa: -ing.' },
      { id: 'b4u2-w025', k: 'blank', q: 'My uncle got ___ after his dog died.', a: ['depressed'], why: 'Cómo se sintió: -ed.' },
      { id: 'b4u2-w026', k: 'blank', q: 'The storm last night was absolutely ___.', a: ['terrifying'], why: 'La tormenta lo causa: -ing.' },
      { id: 'b4u2-w027', k: 'blank', q: 'We were ___ to hear about the accident.', a: ['shocked'], why: 'Cómo nos sentimos: -ed.' },
      { id: 'b4u2-w028', k: 'blank', q: "I'm sorry the hotel was so small. I hope you weren't ___.", a: ['disappointed'], why: 'Cómo te sentiste: -ed.' },
      { id: 'b4u2-w029', k: 'blank', q: "Thank you to my ___ team. You're the best!", a: ['amazing'], why: 'El equipo es asombroso: -ing.' },
      { id: 'b4u2-w030', k: 'blank', q: 'My little sister is ___ by dinosaurs.', a: ['fascinated'], why: 'Cómo se siente: -ed.' },
      { id: 'b4u2-w031', k: 'blank', q: "I couldn't sleep because of an ___ mosquito.", a: ['annoying'], why: 'El zancudo lo causa: -ing.' },
      { id: 'b4u2-w032', k: 'blank', q: "I forgot my teacher's name. It was so ___!", a: ['embarrassing'], why: 'La situación lo causa: -ing.' },
      { id: 'b4u2-w033', k: 'blank', q: 'Are you ___ about the concert on Saturday?', a: ['excited'], why: 'Cómo te sientes: -ed.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2B ---------- */
U.pages.push({
  id: 'b4u2-ewb-2b', lesson: 'eWorkbook', skill: '2B · Skills', title: 'Como en tu eWorkbook: 2B',
  html: `<p class="lead">Óscar tiene una entrevista de trabajo y lleva puesta su camisa de la suerte. Las actividades 1–4 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: la idea principal', note: 'Como en la plataforma: escucha y elige la idea principal.', audio: { label: 'Lucía y Óscar', say: ["Óscar! Why are you wearing that old green shirt? You have a job interview today!", "I know. This is my lucky shirt. I wore it when I passed my driving test, and when I got my first job.", "Do you really think a shirt can make a difference?", "Maybe not, but it makes me feel calm. And if I feel calm, I do better.", "That's true, actually. My dad always eats the same breakfast before a soccer game. He says it helps his team win.", "See? Lots of people do it. I read that some tennis players don't change their socks during a tournament.", "Ugh! Well, I hope your shirt is clean, at least!", "Of course it's clean! I washed it last night. I'm still nervous, though.", "You'll be fine. Good luck! Call me as soon as you finish."] }, items: [
      { id: 'b4u2-w034', k: 'mc', q: 'What is the main idea of the conversation?', o: ['Many people do things to feel lucky, and it can help them feel calm.', 'Lucky shirts never work.', 'Óscar is going to play tennis.'], a: 'Many people do things to feel lucky, and it can help them feel calm.', why: 'Se repite con otras palabras: lucky shirt, same breakfast, socks.' }
    ]},
    { title: '2 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b4u2-w035', k: 'mc', keepOrder: true, q: "Lucía is surprised by Óscar's shirt.", o: ['True', 'False'], a: 'True', why: '"Why are you wearing that old green shirt?"' },
      { id: 'b4u2-w036', k: 'mc', keepOrder: true, q: 'Óscar wears the green shirt every day.', o: ['True', 'False'], a: 'False', why: 'Solo en ocasiones importantes.' },
      { id: 'b4u2-w037', k: 'mc', keepOrder: true, q: 'Óscar wore the shirt when he passed his driving test.', o: ['True', 'False'], a: 'True', why: '"I wore it when I passed my driving test".' },
      { id: 'b4u2-w038', k: 'mc', keepOrder: true, q: "Óscar is sure he'll get the job because of the shirt.", o: ['True', 'False'], a: 'False', why: '"Maybe not, but it makes me feel calm."' },
      { id: 'b4u2-w039', k: 'mc', keepOrder: true, q: "Lucía's dad eats the same breakfast before soccer games.", o: ['True', 'False'], a: 'True', why: '"always eats the same breakfast".' },
      { id: 'b4u2-w040', k: 'mc', keepOrder: true, q: "Lucía's dad plays tennis.", o: ['True', 'False'], a: 'False', why: 'Habla de fútbol.' },
      { id: 'b4u2-w041', k: 'mc', keepOrder: true, q: "Óscar didn't wash the shirt.", o: ['True', 'False'], a: 'False', why: '"I washed it last night."' },
      { id: 'b4u2-w042', k: 'mc', keepOrder: true, q: 'Óscar is still nervous.', o: ['True', 'False'], a: 'True', why: '"I\'m still nervous, though."' }
    ]},
    { title: '3 · Listening: completa las frases', note: 'Como en la plataforma (tu primera nota: 50%): escribe la palabra que usan.', items: [
      { id: 'b4u2-w043', k: 'blank', q: 'Do you really think a shirt can make a ___?', a: ['difference'], why: 'make a difference = hacer la diferencia.' },
      { id: 'b4u2-w044', k: 'blank', q: 'This is my ___ shirt.', a: ['lucky'], why: 'lucky = de la suerte.' },
      { id: 'b4u2-w045', k: 'blank', q: 'It makes me feel ___.', a: ['calm'], why: 'calm = tranquilo.' },
      { id: 'b4u2-w046', k: 'blank', q: 'He says it helps his team ___.', a: ['win'], why: 'help + persona + verbo.' },
      { id: 'b4u2-w047', k: 'blank', q: 'I hope your shirt is ___, at least!', a: ['clean'], why: 'clean = limpia.' },
      { id: 'b4u2-w048', k: 'blank', q: "I'm still ___, though.", a: ['nervous'], why: 'nervous = nervioso.' },
      { id: 'b4u2-w049', k: 'blank', q: 'Call me as soon as you ___.', a: ['finish'], why: 'as soon as + presente para el futuro.' }
    ]},
    { title: '4 · Listening: ¿dónde se unen?', note: 'Como en la plataforma: marca dónde una consonante se une con la vocal de la siguiente palabra. Escucha y repite.', items: [
      { id: 'b4u2-w050', k: 'check', say: 'This is my lucky shirt.', q: 'This is my lucky shirt.', o: ['This‿is', 'my‿lucky', 'lucky‿shirt'], a: ['This‿is'], why: 's + i: "thi-sis".' },
      { id: 'b4u2-w051', k: 'check', say: 'I wore it when I passed my driving test.', q: 'I wore it when I passed my driving test.', o: ['wore‿it', 'when‿I', 'passed‿my'], a: ['wore‿it', 'when‿I'], why: 'r + i y n + I se unen.' },
      { id: 'b4u2-w052', k: 'check', say: 'Lots of people do it.', q: 'Lots of people do it.', o: ['Lots‿of', 'of‿people', 'people‿do'], a: ['Lots‿of'], why: 's + o: "lot-sof".' },
      { id: 'b4u2-w053', k: 'check', say: 'I washed it last night.', q: 'I washed it last night.', o: ['washed‿it', 'it‿last', 'last‿night'], a: ['washed‿it'], why: 't + i: "wash-tit".' },
      { id: 'b4u2-w054', k: 'check', say: 'Call me as soon as you finish.', q: 'Call me as soon as you finish.', o: ['Call‿me', 'soon‿as', 'as‿you'], a: ['soon‿as'], why: 'n + a: "soo-nas".' },
      { id: 'b4u2-w055', k: 'check', say: 'He says it helps his team win.', q: 'He says it helps his team win.', o: ['says‿it', 'helps‿his', 'team‿win'], a: ['says‿it'], why: 's + i: "say-zit".' }
    ]},
    { title: '5 · Vocabulary: phrasal verbs', note: 'Como en la plataforma: completa con la forma correcta de los verbos del cuadro. Sobran cuatro.', bank: ['break', 'bring', 'catch', 'end', 'go', 'hurry', 'look', 'pay', 'run', 'set', 'sign', 'try'], items: [
      { id: 'b4u2-w056', k: 'blank', q: "I haven't seen Marta in months. Let's meet and ___ up.", a: ['catch'], why: 'catch up = ponerse al día.' },
      { id: 'b4u2-w057', k: 'blank', q: 'We ___ off at 4 a.m. to see the sunrise from the volcano.', a: ['set'], why: 'set off (pasado: set) = salir de viaje.' },
      { id: 'b4u2-w058', k: 'blank', q: 'The price of gas keeps ___ up.', a: ['going'], why: 'keep + -ing: going up = subiendo.' },
      { id: 'b4u2-w059', k: 'blank', q: 'Pedro and Carla ___ up last month.', a: ['broke'], why: 'break up → broke up.' },
      { id: 'b4u2-w060', k: 'blank', q: 'We got lost and ___ up in a different town.', a: ['ended'], why: 'end up → ended up.' },
      { id: 'b4u2-w061', k: 'blank', q: "Can you lend me Q50? I'll ___ you back tomorrow.", a: ['pay'], why: 'pay back = devolver.' },
      { id: 'b4u2-w062', k: 'blank', q: '___ up! The movie starts in five minutes.', a: ['Hurry'], why: 'hurry up = apurarse.' },
      { id: 'b4u2-w063', k: 'blank', q: "She ___ on five dresses but didn't buy any.", a: ['tried'], why: 'try on → tried on.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2C ---------- */
U.pages.push({
  id: 'b4u2-ewb-2c', lesson: 'eWorkbook', skill: '2C · Language', title: 'Como en tu eWorkbook: 2C',
  html: `<p class="lead"><i>used to</i>, <i>use to</i> y <i>usually</i>, y el acento de la oración, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: used to, use to o usually', note: 'Como en la plataforma (tu primera nota: 40%): elige la opción correcta.', items: [
      { id: 'b4u2-w064', k: 'drop', keepOrder: true, q: 'When I was little, I ___ walk to school with my cousins.', o: ['used to', 'use to', 'usually'], a: 'used to', why: 'Hábito del pasado, afirmativo: used to.' },
      { id: 'b4u2-w065', k: 'drop', keepOrder: true, q: "My grandparents didn't ___ have a TV.", o: ['used to', 'use to', 'usually'], a: 'use to', why: "didn't + use to." },
      { id: 'b4u2-w066', k: 'drop', keepOrder: true, q: 'Now I ___ get up at six.', o: ['used to', 'use to', 'usually'], a: 'usually', why: 'Hábito del presente: usually.' },
      { id: 'b4u2-w067', k: 'drop', keepOrder: true, q: 'Did your mom ___ work at a bank?', o: ['used to', 'use to', 'usually'], a: 'use to', why: 'Did + use to.' },
      { id: 'b4u2-w068', k: 'drop', keepOrder: true, q: 'These days, my sister ___ cooks dinner on Fridays.', o: ['used to', 'use to', 'usually'], a: 'usually', why: 'Presente: usually + cooks.' },
      { id: 'b4u2-w069', k: 'drop', keepOrder: true, q: 'We ___ go to the beach every Easter when I was a kid.', o: ['used to', 'use to', 'usually'], a: 'used to', why: 'Hábito del pasado.' },
      { id: 'b4u2-w070', k: 'drop', keepOrder: true, q: "He didn't ___ like vegetables, but now he loves them.", o: ['used to', 'use to', 'usually'], a: 'use to', why: "didn't + use to." },
      { id: 'b4u2-w071', k: 'drop', keepOrder: true, q: "I don't ___ drink coffee in the afternoon.", o: ['used to', 'use to', 'usually'], a: 'usually', why: "Presente: don't usually." },
      { id: 'b4u2-w072', k: 'drop', keepOrder: true, q: 'Where did you ___ live before you moved to Mixco?', o: ['used to', 'use to', 'usually'], a: 'use to', why: 'did + use to.' },
      { id: 'b4u2-w073', k: 'drop', keepOrder: true, q: 'My dad ___ have long hair in the nineties.', o: ['used to', 'use to', 'usually'], a: 'used to', why: 'Estado del pasado.' }
    ]},
    { title: '2 · Grammar: used to o pasado simple', note: 'Como en la plataforma (tu primera nota: 17%): usa used to cuando se pueda; si es una vez o un número de veces, pasado simple.', items: [
      { id: 'b4u2-w074', k: 'blank', q: 'When I was a teenager, I ___ (play) basketball every afternoon.', a: ['used to play'], why: 'Hábito del pasado.' },
      { id: 'b4u2-w075', k: 'blank', q: 'Did your brother ___ (be) on the school team?', a: ['use to be'], why: 'Did + use to be.' },
      { id: 'b4u2-w076', k: 'blank', q: 'I ___ (meet) my best friend in 2015.', a: ['met'], why: 'Una vez: pasado simple.' },
      { id: 'b4u2-w077', k: 'blank', q: 'My parents ___ (not have) a car when they were young.', a: ["didn't use to have", 'did not use to have'], why: "didn't use to have." },
      { id: 'b4u2-w078', k: 'blank', q: "I ___ (not like) tomatoes, but now I eat them every day.", a: ["didn't use to like", 'did not use to like'], why: "didn't use to like." },
      { id: 'b4u2-w079', k: 'blank', q: 'We ___ (watch) the final on TV last night.', a: ['watched'], why: 'Una vez: pasado simple.' },
      { id: 'b4u2-w080', k: 'blank', q: 'Did you ___ (wear) a uniform at school?', a: ['use to wear'], why: 'Did + use to wear.' },
      { id: 'b4u2-w081', k: 'blank', q: 'My grandma ___ (make) tortillas every morning.', a: ['used to make'], why: 'Hábito del pasado.' },
      { id: 'b4u2-w082', k: 'blank', q: 'I ___ (visit) Tikal twice when I was a child.', a: ['visited'], why: 'Cuántas veces: pasado simple.' },
      { id: 'b4u2-w083', k: 'blank', q: 'These days, I ___ (go) to bed before eleven.', a: ['usually go'], why: 'Presente: usually go.' }
    ]},
    { title: '3 · Grammar: la casa de antes', note: 'Como en la plataforma (tu primera nota: 20%): completa la conversación con usually o con used to. Las oraciones van en orden.', items: [
      { id: 'b4u2-w084', k: 'blank', q: 'A: This is the house where my family ___ (live) when I was a kid.', a: ['used to live'], why: 'Estado del pasado.' },
      { id: 'b4u2-w085', k: 'blank', q: 'A: I ___ (share) a room with my two brothers.', a: ['used to share'], why: 'Situación del pasado.' },
      { id: 'b4u2-w086', k: 'blank', q: 'B: Wow! Kids ___ (not share) rooms so much nowadays.', a: ["don't usually share", 'do not usually share', "usually don't share"], show: "don't usually share", why: 'Presente: don\'t usually.' },
      { id: 'b4u2-w087', k: 'blank', q: 'A: My mom ___ (say) that a small house was easier to clean.', a: ['used to say'], why: 'Algo que decía antes.' },
      { id: 'b4u2-w088', k: 'blank', q: 'B: I think people ___ (prefer) big houses today.', a: ['usually prefer'], why: 'Presente: usually prefer.' },
      { id: 'b4u2-w089', k: 'blank', q: 'A: ___ (you / have) your own room as a child?', a: ['Did you use to have'], why: 'Did you use to have…?' },
      { id: 'b4u2-w090', k: 'blank', q: 'B: No! My brother and I ___ (fight) about everything!', a: ['used to fight'], why: 'Hábito del pasado.' },
      { id: 'b4u2-w091', k: 'blank', q: 'B: But now we ___ (talk) on the phone every week.', a: ['usually talk'], why: 'Presente: usually talk.' }
    ]},
    { title: '4 · Pronunciation: palabras fuertes', note: 'Como en la plataforma (tu primera nota: 42%): marca las palabras que suenan fuertes (dos o tres). Escucha y repite.', items: [
      { id: 'b4u2-w092', k: 'check', keepOrder: true, say: 'I used to play the piano.', q: 'I used to play the piano.', o: ['I', 'used to', 'play', 'the', 'piano'], a: ['play', 'piano'], why: 'Fuertes: play, piano. used to va débil.' },
      { id: 'b4u2-w093', k: 'check', keepOrder: true, say: 'Did you use to live here?', q: 'Did you use to live here?', o: ['Did', 'you', 'use to', 'live', 'here'], a: ['live', 'here'], why: 'Fuertes: live, here.' },
      { id: 'b4u2-w094', k: 'check', keepOrder: true, say: "We didn't use to cook.", q: "We didn't use to cook.", o: ['We', "didn't", 'use to', 'cook'], a: ["didn't", 'cook'], why: "En negativo, didn't también va fuerte." },
      { id: 'b4u2-w095', k: 'check', keepOrder: true, say: 'She used to work in a bank.', q: 'She used to work in a bank.', o: ['She', 'used to', 'work', 'in', 'a', 'bank'], a: ['work', 'bank'], why: 'Fuertes: work, bank.' },
      { id: 'b4u2-w096', k: 'check', keepOrder: true, say: 'They never used to call me.', q: 'They never used to call me.', o: ['They', 'never', 'used to', 'call', 'me'], a: ['never', 'call'], why: 'Fuertes: never, call.' },
      { id: 'b4u2-w097', k: 'check', keepOrder: true, say: 'Did your dad use to drive a taxi?', q: 'Did your dad use to drive a taxi?', o: ['Did', 'your', 'dad', 'use to', 'drive', 'a', 'taxi'], a: ['dad', 'drive', 'taxi'], why: 'Fuertes: dad, drive, taxi.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2D ---------- */
U.pages.push({
  id: 'b4u2-ewb-2d', lesson: 'eWorkbook', skill: '2D · Skills', title: 'Como en tu eWorkbook: 2D',
  html: `<p class="lead">Lee la entrada de blog. Los huecos (1)–(5) son para la actividad 2. La actividad 4 de la plataforma es escribir tu propia historia: hazla en tu cuaderno.</p>
<div class="reading paras">
  <div class="rtitle">A surprise in Antigua</div>
  <p><span class="en" data-n="1">I had always been fascinated by old cities, so when my friend Carla invited me to spend a weekend in Antigua, I said yes immediately. (1) … We arrived on Friday night, and as soon as we had left our bags at the hotel, we went for a walk around the central park.</span><span class="en" data-n="2">On Saturday morning, we climbed the hill to the Cerro de la Cruz. (2) … Below us, we could see the whole city with Agua Volcano behind it. I was taking photos when I heard someone call my name. I turned around and saw a woman about my age. (3) …</span><span class="en" data-n="3">At first, I didn't recognize her. Then she smiled, and I knew who she was: Sofía, my best friend from primary school! (4) … She had moved to Spain with her family when we were ten, and we hadn't seen each other since then.</span><span class="en" data-n="4">We spent the rest of the day together, laughing and remembering our old teachers. Before we said goodbye, we promised to keep in touch. (5) …</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: el mejor resumen', note: 'Como en la plataforma: lee rápido, sin pensar en los huecos.', items: [
      { id: 'b4u2-w098', k: 'mc', q: 'Which is the best summary?', o: ['The writer met an old school friend by chance in Antigua.', 'The writer climbed a volcano with Carla.', 'The writer moved to Spain when she was ten.'], a: 'The writer met an old school friend by chance in Antigua.', why: 'Es la coincidencia de la historia.' }
    ]},
    { title: '2 · Writing: completa los huecos', note: 'Como en la plataforma: elige la oración de cada hueco. Sobran dos.', items: [
      { id: 'b4u2-w099', k: 'drop', q: '(1) → ___', o: ['I was really looking forward to it.', 'The sky was clear, and the view was amazing.', 'She had long curly hair and a big yellow hat.', "I couldn't believe it!", 'It was a chance in a million!', 'Unfortunately, it started to rain.', 'The hotel was very expensive.'], a: 'I was really looking forward to it.', why: 'Una emoción antes del viaje.' },
      { id: 'b4u2-w100', k: 'drop', q: '(2) → ___', o: ['I was really looking forward to it.', 'The sky was clear, and the view was amazing.', 'She had long curly hair and a big yellow hat.', "I couldn't believe it!", 'It was a chance in a million!', 'Unfortunately, it started to rain.', 'The hotel was very expensive.'], a: 'The sky was clear, and the view was amazing.', why: 'Describe el lugar.' },
      { id: 'b4u2-w101', k: 'drop', q: '(3) → ___', o: ['I was really looking forward to it.', 'The sky was clear, and the view was amazing.', 'She had long curly hair and a big yellow hat.', "I couldn't believe it!", 'It was a chance in a million!', 'Unfortunately, it started to rain.', 'The hotel was very expensive.'], a: 'She had long curly hair and a big yellow hat.', why: 'Describe a la persona.' },
      { id: 'b4u2-w102', k: 'drop', q: '(4) → ___', o: ['I was really looking forward to it.', 'The sky was clear, and the view was amazing.', 'She had long curly hair and a big yellow hat.', "I couldn't believe it!", 'It was a chance in a million!', 'Unfortunately, it started to rain.', 'The hotel was very expensive.'], a: "I couldn't believe it!", why: 'Una emoción al reconocerla.' },
      { id: 'b4u2-w103', k: 'drop', q: '(5) → ___', o: ['I was really looking forward to it.', 'The sky was clear, and the view was amazing.', 'She had long curly hair and a big yellow hat.', "I couldn't believe it!", 'It was a chance in a million!', 'Unfortunately, it started to rain.', 'The hotel was very expensive.'], a: 'It was a chance in a million!', why: 'Un comentario final.' }
    ]},
    { title: '3 · Writing: conectores de tiempo', note: 'Como en la plataforma: usa cada conector dos veces.', items: [
      { id: 'b4u2-w104', k: 'drop', keepOrder: true, q: 'You need to save some money ___ you can buy a car.', o: ['after', 'as soon as', 'before', 'until'], a: 'before', why: 'Primero ahorras: before.' },
      { id: 'b4u2-w105', k: 'drop', keepOrder: true, q: 'I knew we would be friends ___ I saw her.', o: ['after', 'as soon as', 'before', 'until'], a: 'as soon as', why: 'En cuanto la vi.' },
      { id: 'b4u2-w106', k: 'drop', keepOrder: true, q: 'I called my mom ___ the concert.', o: ['after', 'as soon as', 'before', 'until'], a: 'after', why: 'Después del concierto.' },
      { id: 'b4u2-w107', k: 'drop', keepOrder: true, q: 'My brother wants to travel ___ he finishes college.', o: ['after', 'as soon as', 'before', 'until'], a: 'after', why: 'Después de terminar.' },
      { id: 'b4u2-w108', k: 'drop', keepOrder: true, q: 'Wash your hands ___ you eat.', o: ['after', 'as soon as', 'before', 'until'], a: 'before', why: 'Antes de comer.' },
      { id: 'b4u2-w109', k: 'drop', keepOrder: true, q: "We won't know the results ___ next week.", o: ['after', 'as soon as', 'before', 'until'], a: 'until', why: 'No antes de: until.' },
      { id: 'b4u2-w110', k: 'drop', keepOrder: true, q: 'Text me ___ you arrive.', o: ['after', 'as soon as', 'before', 'until'], a: 'as soon as', why: 'En cuanto llegues.' },
      { id: 'b4u2-w111', k: 'drop', keepOrder: true, q: 'I stayed at the office ___ I finished the report.', o: ['after', 'as soon as', 'before', 'until'], a: 'until', why: 'Hasta que terminé.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 2 ---------- */
U.pages.push({
  id: 'b4u2-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 2', title: 'Como en tu eWorkbook: Review 2',
  html: `<p class="lead">Un programa de radio sobre coincidencias increíbles. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: el mejor resumen', note: 'Como en la plataforma: escucha y elige el mejor resumen de la historia.', audio: { label: 'Radio show: True Stories', say: ["Welcome to True Stories. Today, our listeners tell us about amazing coincidences. Our first caller is Héctor. Héctor, what happened to you?", "Well, two years ago, I was traveling by bus to Flores. It was a long trip, so I started talking to the woman next to me. Her name was Elena.", "And what was the coincidence?", "We discovered that we were born on the same day, in the same small hospital in Zacapa! Then Elena called her mother, and her mother remembered my mother. They had shared a hospital room!", "That's incredible! Are you still in touch?", "Yes, we are. In fact, we celebrate our birthday together every year. Last year, our mothers came, too.", "What a lovely story. Thanks, Héctor."] }, items: [
      { id: 'b4u2-w112', k: 'mc', q: 'Which is the best summary?', o: ['Héctor met a woman who was born on the same day and in the same hospital as him.', 'Héctor met his twin brother on a bus.', 'Héctor lost his bag on a trip to Flores.'], a: 'Héctor met a woman who was born on the same day and in the same hospital as him.', why: 'Esa es la coincidencia.' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma (tu primera nota: 33%): escucha otra vez.', items: [
      { id: 'b4u2-w113', k: 'mc', q: 'When did Héctor travel to Flores?', o: ['two years ago', 'last year', 'last month'], a: 'two years ago', why: '"two years ago".' },
      { id: 'b4u2-w114', k: 'mc', q: 'How did he travel?', o: ['by bus', 'by plane', 'by car'], a: 'by bus', why: '"traveling by bus".' },
      { id: 'b4u2-w115', k: 'mc', q: 'Where were Héctor and Elena born?', o: ['in Zacapa', 'in Flores', 'in Guatemala City'], a: 'in Zacapa', why: '"in the same small hospital in Zacapa".' },
      { id: 'b4u2-w116', k: 'mc', q: 'Who did Elena call?', o: ['her mother', 'her brother', "Héctor's mother"], a: 'her mother', why: '"Elena called her mother".' },
      { id: 'b4u2-w117', k: 'mc', q: 'What had their mothers done?', o: ['They had shared a hospital room.', 'They had gone to school together.', 'They had worked together.'], a: 'They had shared a hospital room.', why: '"They had shared a hospital room!"' },
      { id: 'b4u2-w118', k: 'mc', q: 'What do Héctor and Elena do every year?', o: ['celebrate their birthday together', 'travel to Flores', 'visit the hospital'], a: 'celebrate their birthday together', why: '"we celebrate our birthday together".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 2 (lectura) ---------- */
U.pages.push({
  id: 'b4u2-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 2', title: 'Como en tu eWorkbook: Review 2 (lectura)',
  html: `<p class="lead">Lee el blog de Andrea. Marisol Reyes es una cantante inventada.</p>
<div class="reading paras">
  <div class="rtitle">The day I saw Marisol Reyes</div>
  <p><span class="en" data-n="1">What an exciting morning! I was sitting in a small café in Antigua, drinking my coffee and reading a book, when the door opened and Marisol Reyes walked in. Yes, the singer! I was absolutely amazed. I'd listened to her songs since I was a teenager, and now she was standing three meters away from me.</span><span class="en" data-n="2">At first, nobody noticed her. She was wearing a big hat and sunglasses, and she ordered a hot chocolate like a normal person. Then a little girl shouted, "Mom, it's Marisol!" and suddenly everybody was looking at her. Marisol looked a little embarrassed, but she smiled and waved.</span><span class="en" data-n="3">I really wanted to talk to her, but I was too nervous. My hands were shaking! In the end, I took a deep breath and asked her for a photo. She was so friendly. We chatted for five minutes about music and about Antigua, which she said was her favorite city.</span><span class="en" data-n="4">The disappointing part? When I got home, I realized that the photo was blurry. You can see the hat, but you can't really see her face! My friends find it amusing, but I'm still a little annoyed with myself.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: el mejor resumen', note: 'Como en la plataforma: elige el mejor resumen.', items: [
      { id: 'b4u2-w119', k: 'mc', q: 'Which is the best summary?', o: ['Andrea met a famous singer in a café and talked to her.', "Andrea went to Marisol Reyes's concert.", 'Andrea works in a café in Antigua.'], a: 'Andrea met a famous singer in a café and talked to her.', why: 'Es lo que cuenta el blog.' }
    ]},
    { title: '2 · Reading: ¿verdadero, falso o no lo dice?', note: 'Como en la plataforma (tu primera nota: 22%): elige True, False o Doesn\'t say.', items: [
      { id: 'b4u2-w120', k: 'mc', keepOrder: true, q: 'Andrea was reading when Marisol came in.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"reading a book".' },
      { id: 'b4u2-w121', k: 'mc', keepOrder: true, q: "Andrea started listening to Marisol's music last year.", o: ['True', 'False', "Doesn't say"], a: 'False', why: 'Desde adolescente.' },
      { id: 'b4u2-w122', k: 'mc', keepOrder: true, q: 'Marisol ordered a coffee.', o: ['True', 'False', "Doesn't say"], a: 'False', why: 'Pidió un chocolate caliente.' },
      { id: 'b4u2-w123', k: 'mc', keepOrder: true, q: 'A little girl recognized Marisol first.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"a little girl shouted".' },
      { id: 'b4u2-w124', k: 'mc', keepOrder: true, q: 'Marisol was angry when people looked at her.', o: ['True', 'False', "Doesn't say"], a: 'False', why: 'Sonrió y saludó.' },
      { id: 'b4u2-w125', k: 'mc', keepOrder: true, q: 'Marisol is going to give a concert in Antigua.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'El blog no lo dice.' },
      { id: 'b4u2-w126', k: 'mc', keepOrder: true, q: "Andrea's photo was perfect.", o: ['True', 'False', "Doesn't say"], a: 'False', why: 'Salió borrosa.' },
      { id: 'b4u2-w127', k: 'mc', keepOrder: true, q: "Andrea's friends think the story of the photo is funny.", o: ['True', 'False', "Doesn't say"], a: 'True', why: '"My friends find it amusing".' }
    ]},
    { title: '3 · Reading: adjetivos -ed / -ing del texto', note: 'Como en la plataforma (tu primera nota: 17%): busca los adjetivos en el texto y elige la forma que usa Andrea.', items: [
      { id: 'b4u2-w128', k: 'drop', keepOrder: true, q: 'What an ___ morning!', o: ['exciting', 'excited'], a: 'exciting', why: 'La mañana causa la emoción: -ing.' },
      { id: 'b4u2-w129', k: 'drop', keepOrder: true, q: 'I was absolutely ___.', o: ['amazing', 'amazed'], a: 'amazed', why: 'Cómo se sintió: -ed.' },
      { id: 'b4u2-w130', k: 'drop', keepOrder: true, q: 'Marisol looked a little ___.', o: ['embarrassing', 'embarrassed'], a: 'embarrassed', why: 'Cómo se sintió Marisol: -ed.' },
      { id: 'b4u2-w131', k: 'drop', keepOrder: true, q: 'The ___ part?', o: ['disappointing', 'disappointed'], a: 'disappointing', why: 'La parte que decepciona: -ing.' },
      { id: 'b4u2-w132', k: 'drop', keepOrder: true, q: 'My friends find it ___.', o: ['amusing', 'amused'], a: 'amusing', why: 'La historia hace reír: -ing.' },
      { id: 'b4u2-w133', k: 'drop', keepOrder: true, q: "I'm still a little ___ with myself.", o: ['annoying', 'annoyed'], a: 'annoyed', why: 'Cómo se siente: -ed.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b4u2-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.12 · 2A</td><td>1A, 3A, 3B</td><td>-ed/-ing; la historia de las gemelas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.93 · Vocabulary practice 2A</td><td>1, 2</td><td>adjetivos -ed / -ing</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.13 · 2A</td><td>5A, 5B, 7A, 8</td><td>tiempos narrativos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.78 · Grammar practice 2A</td><td>1, 2, 3</td><td>tiempos narrativos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.14 · 2B</td><td>2A, 2B</td><td>phrasal verbs de la suerte</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.94 · Vocabulary practice 2B</td><td>1, 2, 3</td><td>phrasal verbs</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.16–17 · 2C</td><td>1B, 2, 3, 5, 7A, 8A</td><td>used to y usually</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.79 · Grammar practice 2C</td><td>1, 2</td><td>used to y usually</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.18–19 · 2D</td><td>1, 2A, 3, 4A, 4B, 5A, 5B</td><td>narración; conectores de tiempo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.19 · 2D</td><td>6A, 6B</td><td>escribir tu propia entrada de blog</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.128 · 2A</td><td>1, 2, 3, 4</td><td>tiempos narrativos; -ed / -ing</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.129 · 2B</td><td>5</td><td>phrasal verbs</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.130 · 2C</td><td>1, 2, 3</td><td>used to y usually</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.131 · 2D</td><td>1, 2, 3, 4</td><td>narración; conectores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.170 · Writing practice</td><td>todos</td><td>hacer interesante una narración</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.20–21</td><td>Review and Practice 1 y 2</td><td>repaso de las dos unidades</td><td><span class="prio p2">Al final</span></td></tr>
    <tr><td><b>WB</b> p.132–133</td><td>Review and Practice 2</td><td>repaso con escucha y lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.13, ejercicio 6 (pistas 2.3–2.4); SB p.14–15, ejercicios 3–5 y 7 (Learning Curve, 2.8–2.10); WB p.128 ej. 5 y p.129 ej. 1–4.</li>
  <li><b>Communication practice</b> (SB p.107 y p.114) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Repaso de las unidades 1 y 2 ---------- */
U.pages.push({
  id: 'b4u2-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 1 y 2',
  html: `
<p class="lead">El repaso del libro está en SB p.20–21. Aquí tienes ejercicios propios que mezclan las unidades 1 y 2, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.21)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Elige la opción correcta', note: 'Como el ejercicio 1 del repaso del libro.', items: [
      { id: 'b4u2-rp01', k: 'mc', q: 'Can you call me later? I ___ a shower right now.', o: ["'m taking", 'take', 'took'], a: "'m taking", why: 'Ahora mismo: continuo.' },
      { id: 'b4u2-rp02', k: 'mc', q: 'I ___ what you mean. Can you explain it again?', o: ["don't understand", "'m not understanding", "didn't understood"], a: "don't understand", why: 'understand es de estado.' },
      { id: 'b4u2-rp03', k: 'mc', q: '"Who ___ the window?" "Luis did."', o: ['broke', 'did break', 'did you break'], a: 'broke', why: 'Pregunta de sujeto: sin did.' },
      { id: 'b4u2-rp04', k: 'mc', q: 'We ___ along the beach when we saw a turtle.', o: ['were walking', 'had walked', 'walk'], a: 'were walking', why: 'Acción en progreso: continuo.' },
      { id: 'b4u2-rp05', k: 'mc', q: "I couldn't pay because I ___ my wallet at home.", o: ['had left', 'was leaving', 'leave'], a: 'had left', why: 'Pasó antes: pasado perfecto.' },
      { id: 'b4u2-rp06', k: 'mc', q: 'My grandpa ___ work in the fields, but now he has a store.', o: ['used to', 'usually', 'was used to'], a: 'used to', why: 'Hábito del pasado: used to.' }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', note: 'Como el ejercicio 1 de vocabulario: elige la que no va con las otras.', items: [
      { id: 'b4u2-rp07', k: 'mc', q: 'reply to a message · comment on a post · share a photo · fall over', o: ['fall over', 'reply to a message', 'comment on a post', 'share a photo'], a: 'fall over', why: 'Las otras son de comunicación.' },
      { id: 'b4u2-rp08', k: 'mc', q: 'tell · a secret · a joke · hello', o: ['hello', 'a secret', 'a joke'], a: 'hello', why: 'Se dice say hello; las otras van con tell.' },
      { id: 'b4u2-rp09', k: 'mc', q: 'annoyed · fascinated · terrified · shocking', o: ['shocking', 'annoyed', 'fascinated', 'terrified'], a: 'shocking', why: 'Es el único con -ing.' },
      { id: 'b4u2-rp10', k: 'mc', q: 'set off · go back · bring up · end up', o: ['bring up', 'set off', 'go back', 'end up'], a: 'bring up', why: 'Las otras hablan de ir o llegar a un lugar.' }
    ]},
    { title: 'C. Escribe la forma correcta', note: 'Como el ejercicio 4 de vocabulario del repaso.', items: [
      { id: 'b4u2-rp11', k: 'blank', q: "As soon as I ___ (get) the message, I called my sister.", a: ['got'], why: 'as soon as + sujeto + verbo en pasado.' },
      { id: 'b4u2-rp12', k: 'blank', q: "I'm sorry I didn't ___ to your e-mail. I was on vacation.", a: ['reply'], why: 'reply to an e-mail.' }
    ]}
  ],
  checklist: [
    '1A · Describo tres cosas que hice ayer con frases de comunicación.',
    '1A · Digo tres cosas que estoy haciendo y no estoy haciendo ahora.',
    '1B · Escribo una oración con actually y otra con in fact.',
    '1C · Nombro cinco frases con say y tell.',
    '1C · Escribo dos preguntas de objeto y dos de sujeto.',
    '1D · Escribo tres preguntas para hacer small talk.',
    '2A · Nombro cinco adjetivos con -ed sobre cómo me siento hoy.',
    '2A · Escribo una oración con pasado simple y pasado continuo, y otra con pasado perfecto.',
    '2B · Escribo dos oraciones sobre un amigo con phrasal verbs.',
    '2C · Digo algo que hacía y algo que no hacía de adolescente.',
    '2D · Escribo dos oraciones con conectores de tiempo.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b4u2-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>-ed / -ing</b></td><td>-ed = cómo te sientes · -ing = lo que lo causa</td></tr>
    <tr><td><b>Tiempos narrativos</b></td><td>simple: hechos · continuo: fondo · perfecto: lo que pasó antes</td></tr>
    <tr><td><b>Phrasal verbs</b></td><td>run out of · break up · set off · end up · look forward to + -ing</td></tr>
    <tr><td><b>Idea principal</b></td><td>quién habla · se repite con otras palabras · palabras acentuadas</td></tr>
    <tr><td><b>used to / usually</b></td><td>used to = antes, ya no · usually + presente = ahora · una vez → pasado simple</td></tr>
    <tr><td><b>Narración</b></td><td>describe · di cómo te sentiste · comenta</td></tr>
    <tr><td><b>Conectores</b></td><td>before / after (+ -ing) · until · as soon as</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 3, <i>People</i>, trae las formas del futuro (presente continuo, <i>be going to</i> y <i>will</i>), las oraciones de relativo, los adjetivos de personalidad y las relaciones, leer para encontrar información y cómo dar noticias buenas y malas.</p>
<button class="cta next-unit" type="button" data-goto="b4u3-inicio">Ir a la Unidad 3</button>`,
  checklist: [
    'Distingo -ed (me siento) de -ing (lo causa): bored / boring.',
    'Cuento una historia con pasado simple, continuo y perfecto.',
    'Uso when y while con el pasado continuo.',
    'Oigo la diferencia entre I\'d called e I called.',
    'Uso phrasal verbs: run out of, break up, set off, end up, look forward to.',
    'Encuentro la idea principal de una conversación.',
    'Uso used to para el pasado y usually para el presente.',
    'Uso el pasado simple para algo que pasó una vez o varias veces contadas.',
    'Hago interesante una narración con descripciones, emociones y comentarios.',
    'Ordeno acciones con before, after, until y as soon as.'
  ]
});

window.BIBLIOTECA.libro('4').units.push(U);
})();
