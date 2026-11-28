/* =========================================================
   Libro 3 · Unidad 1 · Mind and body
   Student's Book p.4–11 · Workbook p.122–127
   ========================================================= */
(function(){
var U = { n: 1, title: 'Mind and body', es: 'Mente y cuerpo', color: '#FF5E57', sb: 'p.4–11', wb: 'p.122–127', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u1-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás decir qué te duele, dar y pedir consejos, hablar del estrés y de cómo te sientes, decir qué pasará si ocurre algo, y escribir un correo a un amigo para pedirle consejo.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li><i>should / shouldn't</i></li><li>Primer condicional</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Salud y medicina</li><li><i>do, make, have, take</i></li><li>Emociones y sentimientos</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>should / shouldn't</i></li><li>La contracción <i>'ll</i></li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Escuchar en detalle</li><li>Unir consonante y vocal</li><li>Un correo informal</li><li>Modificadores</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">1A</span><span class="lt"><b>Should I see a doctor?</b><span>¿Debería ir al médico?</span></span><span class="lp">SB p.4</span></div>
    <div class="lesson"><span class="lc">1B</span><span class="lt"><b>Modern life is stressful</b><span>La vida moderna es estresante</span></span><span class="lp">SB p.6</span></div>
    <div class="lesson"><span class="lc">1C</span><span class="lt"><b>How to be happy</b><span>Cómo ser feliz</span></span><span class="lp">SB p.8</span></div>
    <div class="lesson"><span class="lc">1D</span><span class="lt"><b>I need your advice</b><span>Necesito tu consejo</span></span><span class="lp">SB p.10</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Sugerencias</b> con <i>Why don't you…?</i> (Libro 2, 1D) y <b>will</b> para el futuro (Libro 2, 8A).</li>
      <li><b>Escuchar detalles</b> (Libro 2, 2B y 4B) y <b>unir consonante y vocal</b> (Libro 1, 4C).</li>
      <li>Adjetivos con <i>-ed</i> (Libro 2, 6A) y de personalidad (Libro 2, 2C y 5A).</li>
      <li>El <b>correo informal</b> (Libro 1, 2D) y los <b>modificadores</b> (Libro 1, 6C).</li>
    </ul>
  </div>`
});

/* ---------- 1A Salud y medicina ---------- */
U.pages.push({
  id: 'b3u1-salud', lesson: '1A', skill: 'Vocabulario', title: 'Salud y medicina',
  html: `
<p class="lead">En 1A lees cinco consejos de salud muy raros de internet (SB p.4). Vocabulary practice (SB p.92) da los problemas de salud y sus soluciones.</p>
<h3>I have a…</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">a headache</span><span class="es">dolor de cabeza</span></div>
  <div class="vcard"><span class="en">a stomachache</span><span class="es">dolor de estómago</span></div>
  <div class="vcard"><span class="en">a backache</span><span class="es">dolor de espalda</span></div>
  <div class="vcard"><span class="en">an earache</span><span class="es">dolor de oído</span></div>
  <div class="vcard"><span class="en">a toothache</span><span class="es">dolor de muela</span></div>
  <div class="vcard"><span class="en">a sore throat</span><span class="es">dolor de garganta</span></div>
  <div class="vcard"><span class="en">a cold</span><span class="es">un resfriado</span></div>
  <div class="vcard"><span class="en">a cough</span><span class="es">tos</span></div>
  <div class="vcard"><span class="en">a temperature</span><span class="es">fiebre</span></div>
  <div class="vcard"><span class="en">a nosebleed</span><span class="es">sangrado de nariz</span></div>
  <div class="vcard"><span class="en">the flu</span><span class="es">gripe (con the)</span></div>
</div>
<h3>Otros problemas</h3>
<ul class="ex-list">
  <li><span class="en">I cut my finger.</span><span class="es">Me corté el dedo.</span></li>
  <li><span class="en">I burned my hand.</span><span class="es">Me quemé la mano.</span></li>
  <li><span class="en">I broke my leg.</span><span class="es">Me fracturé la pierna.</span></li>
  <li><span class="en">My knee hurts.</span><span class="es">Me duele la rodilla.</span></li>
  <li><span class="en">I'm stressed.</span><span class="es">Estoy estresado.</span></li>
</ul>
<div class="note err"><div class="nt">my, no "the"</div><p>En español decimos "me corté <b>el</b> dedo". En inglés se usa el posesivo: <span class="en">I cut my finger.</span> · <span class="en">My head hurts.</span></p></div>
<h3>Soluciones (SB p.92, ejercicio 2)</h3>
<div class="gloss">
  <span><b>see a doctor</b> ir al médico</span>
  <span><b>take some pills</b> tomar unas pastillas</span>
  <span><b>rest in bed</b> descansar en cama</span>
  <span><b>lie down</b> acostarse</span>
  <span><b>put some ice on it</b> ponerle hielo</span>
  <span><b>put some cream on it</b> ponerle crema</span>
  <span><b>have some hot lemon and honey</b> tomar limón caliente con miel</span>
  <span><b>have some chicken soup</b> tomar caldo de pollo</span>
</div>`
});

/* ---------- 1A should / shouldn't ---------- */
U.pages.push({
  id: 'b3u1-should', lesson: '1A', skill: 'Gramática', title: '<i>should / shouldn\'t</i>',
  html: `
<p class="lead"><b>should</b> + verbo base sirve para <b>dar y pedir consejos</b> ("deberías"). <b>shouldn't</b> dice que algo es mala idea (cuadro Grammar de SB p.5 y Grammar practice p.76).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Pedir consejo</td><td><span class="en">What should I do?</span><br><span class="en">Should I call the doctor?</span><br><span class="es">Yes, you should. / No, you shouldn't.</span></td></tr>
    <tr><td>Decir que es buena idea</td><td><span class="en">You should drink more water.</span></td></tr>
    <tr><td>Decir que es mala idea</td><td><span class="en">You shouldn't drive when you're tired.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Igual para todas las personas</div><p><i>should</i> no cambia: <span class="en">She should rest.</span> (no "shoulds", no "should to rest").</p></div>
<div class="note tip"><div class="nt">I think / I don't think (SB p.76)</div>
  <p>Para dar tu opinión: <span class="en">I think you should talk to her.</span></p>
  <p>En negativo se niega <i>think</i>: <span class="en">I don't think you should go out.</span> (no "I think you shouldn't…")</p>
</div>
<div class="note rev"><div class="nt">Otras formas de aconsejar (SB p.76) · Repaso del Libro 2, 1D</div>
  <ul>
    <li>Consejo fuerte o advertencia: imperativo. <span class="en">Don't touch it. It's hot!</span></li>
    <li>Sugerencia: <span class="en">Why don't you take a break?</span> · <span class="en">You could ask your teacher.</span></li>
  </ul>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>You should to see a doctor.</span></span><span class="right">You should see a doctor.</span></div>
  <div class="pair"><span class="wrong"><span>Do I should call her?</span></span><span class="right">Should I call her?</span></div>
</div>`
});

/* ---------- 1A Pronunciación should ---------- */
U.pages.push({
  id: 'b3u1-pron-should', lesson: '1A', skill: 'Pronunciación', title: 'Cómo suenan <i>should</i> y <i>shouldn\'t</i>',
  html: `
<p class="lead">En SB p.5 (ejercicio 5): la <b>l</b> de <i>should</i> no se pronuncia ("shud"). En oraciones afirmativas <i>should</i> va débil; <b>shouldn't</b> siempre va fuerte, porque cambia el sentido.</p>
<ul class="ex-list stress">
  <li><span class="en">You should <b>rest</b>.</span><span class="es">Deberías descansar.</span></li>
  <li><span class="en">You <b>shouldn't</b> <b>worry</b>.</span><span class="es">No deberías preocuparte.</span></li>
  <li><span class="en">What should I <b>eat</b>?</span><span class="es">¿Qué debería comer?</span></li>
  <li><span class="en">I think you should <b>call</b> your <b>sister</b>.</span><span class="es">Creo que deberías llamar a tu hermana.</span></li>
</ul>`
});

/* ---------- 1B do, make, have, take ---------- */
U.pages.push({
  id: 'b3u1-colocaciones', lesson: '1B', skill: 'Vocabulario', title: '<i>do, make, have, take</i>',
  html: `
<p class="lead">En 1B lees consejos para manejar el estrés (SB p.6). Muchos usan <b>do, make, have</b> o <b>take</b>. En español a veces todos son "hacer" o "tomar", así que hay que aprender cada combinación (Vocabulary practice, SB p.93).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Combinaciones</th></tr></thead>
  <tbody>
    <tr><td><b>do</b></td><td><span class="en">do your best</span> (hacer lo mejor posible) · <span class="en">do your homework</span> · <span class="en">do something</span> · <span class="en">do Pilates</span></td></tr>
    <tr><td><b>make</b></td><td><span class="en">make a decision</span> (tomar una decisión) · <span class="en">make a list</span> · <span class="en">make a mistake</span> (cometer un error) · <span class="en">make an excuse</span> · <span class="en">make an effort</span></td></tr>
    <tr><td><b>have</b></td><td><span class="en">have an argument</span> (discutir) · <span class="en">have some tea</span> · <span class="en">have a talk</span> · <span class="en">have a good time</span></td></tr>
    <tr><td><b>take</b></td><td><span class="en">take a break</span> (descansar un rato) · <span class="en">take a chance</span> (arriesgarse) · <span class="en">take a nap</span> (tomar una siesta) · <span class="en">take a deep breath</span> (respirar hondo) · <span class="en">take your time</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado con el español</div>
  <div class="pair"><span class="wrong"><span>I took a decision.</span></span><span class="right">I made a decision.</span></div>
  <div class="pair"><span class="wrong"><span>She did a mistake.</span></span><span class="right">She made a mistake.</span></div>
</div>
<ul class="ex-list">
  <li><span class="en">I always take a nap after lunch on Sundays.</span><span class="es">Siempre tomo una siesta después del almuerzo los domingos.</span></li>
  <li><span class="en">Don't worry. Just do your best.</span><span class="es">No te preocupes. Solo haz lo mejor que puedas.</span></li>
</ul>`
});

/* ---------- 1B Escuchar en detalle ---------- */
U.pages.push({
  id: 'b3u1-escucha', lesson: '1B', skill: 'Escucha', title: 'Escuchar en detalle',
  html: `
<p class="lead">En 1B, Learning Curve pregunta cómo reacciona la gente al estrés (SB p.6–7). Ya escuchaste detalles en el Libro 2 (2B y 4B). El cuadro Skill de SB p.6 agrega:</p>
<ol>
  <li>Lee las preguntas con cuidado y piensa en las <b>respuestas posibles</b>.</li>
  <li>Escucha <b>todo</b> lo que dice la persona <b>antes</b> de responder.</li>
  <li>Fíjate cómo se <b>relacionan</b> las cosas que dice.</li>
  <li>Cuidado: la persona puede <b>cambiar de opinión</b> o <b>corregirse</b>.</li>
</ol>
<div class="note rev"><div class="nt">Listening builder (SB p.7) · Repaso del Libro 1, 4C</div>
  <p>Consonante al final + vocal al principio = se unen <i class="lk"></i>:</p>
  <ul class="ex-list">
    <li><span class="en" data-say="I take a break every afternoon.">I take<i class="lk"></i>a break every<i class="lk"></i>afternoon.</span><span class="es">suena: "ai téika bréik évriáftərnun"</span></li>
    <li><span class="en" data-say="She has an exam on Monday.">She has<i class="lk"></i>an<i class="lk"></i>exam<i class="lk"></i>on Monday.</span><span class="es">suena: "shi hásanexámon…"</span></li>
  </ul>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha hasta el final', note: 'Usa los consejos del cuadro Skill.', items: [
      { id: 'b3u1-e01', k: 'listen', instr: 'Se corrige. ¿Cuántas horas duerme? Escribe el número.', say: "I usually sleep about six hours a night. Well, no, actually, it's more like five.", a: ['5', 'five'], show: '5', why: 'Primero dice six, pero se corrige: "it\'s more like five".' },
      { id: 'b3u1-e02', k: 'listen', instr: '¿Qué hace cuando está estresada? Escribe la actividad en inglés.', say: "When I'm stressed, I don't watch TV. I go for a long walk in the park.", a: ['go for a walk', 'go for a long walk', 'walk', 'a long walk', 'a walk'], show: 'go for a long walk', why: 'No ve televisión; sale a caminar: "I go for a long walk".' },
      { id: 'b3u1-e03', k: 'listen', instr: '¿Qué día tiene la entrevista? Escríbelo en inglés.', say: "My interview was on Tuesday, but they changed it. Now it's on Thursday.", a: ['Thursday', 'on Thursday'], show: 'Thursday', why: 'Cambió: "Now it\'s on Thursday".' }
    ]}
  ]
});

/* ---------- 1C Emociones y sentimientos ---------- */
U.pages.push({
  id: 'b3u1-emociones', lesson: '1C', skill: 'Vocabulario', title: 'Emociones y sentimientos',
  html: `
<p class="lead">En 1C lees si el dinero puede comprar la felicidad (SB p.8). Las emociones están en SB p.8 (ejercicio 1) y Vocabulary practice (SB p.94).</p>
<div class="vgrid">
  <div class="vcard"><span class="en">calm</span><span class="es">tranquilo</span></div>
  <div class="vcard"><span class="en">delighted</span><span class="es">encantado, feliz</span></div>
  <div class="vcard"><span class="en">upset</span><span class="es">molesto, triste</span></div>
  <div class="vcard"><span class="en">cheerful</span><span class="es">alegre</span></div>
  <div class="vcard"><span class="en">nervous</span><span class="es">nervioso</span></div>
  <div class="vcard"><span class="en">confident</span><span class="es">seguro de sí mismo</span></div>
  <div class="vcard"><span class="en">miserable</span><span class="es">muy triste, infeliz</span></div>
  <div class="vcard"><span class="en">proud (of)</span><span class="es">orgulloso (de)</span></div>
  <div class="vcard"><span class="en">envious (of)</span><span class="es">envidioso (de)</span></div>
  <div class="vcard"><span class="en">jealous</span><span class="es">celoso</span></div>
  <div class="vcard"><span class="en">guilty</span><span class="es">culpable</span></div>
  <div class="vcard"><span class="en">lonely</span><span class="es">solo, que se siente solo</span></div>
</div>
<div class="note err"><div class="nt">Falsos amigos</div>
  <p><b>miserable</b> no es "miserable" (tacaño o malvado): es "muy triste". <b>delighted</b> es "encantado", no "delgado".</p>
</div>
<div class="note tip"><div class="nt">envious ≠ jealous</div><p><b>envious</b>: quieres algo que tiene otro (<span class="en">I'm envious of her new car.</span>). <b>jealous</b> se usa mucho en las relaciones: te molesta que tu pareja hable con otra persona.</p></div>
<ul class="ex-list">
  <li><span class="en">My mom was very proud of me when I graduated.</span><span class="es">Mi mamá estaba muy orgullosa de mí cuando me gradué.</span></li>
  <li><span class="en">I felt guilty because I forgot his birthday.</span><span class="es">Me sentí culpable porque olvidé su cumpleaños.</span></li>
</ul>`
});

/* ---------- 1C Primer condicional ---------- */
U.pages.push({
  id: 'b3u1-condicional', lesson: '1C', skill: 'Gramática', title: 'El primer condicional',
  html: `
<p class="lead">El <b>primer condicional</b> habla del <b>resultado</b> de una acción <b>posible</b> en el futuro (cuadro Grammar de SB p.8 y Grammar practice p.77).</p>
<div class="formula"><span class="f k">If</span><span class="op">+</span><span class="f">presente simple</span><span class="op">,</span><span class="f k">will / won't</span><span class="op">+</span><span class="f">verbo base</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Acción posible (if)</th><th>Resultado (will)</th></tr></thead>
  <tbody>
    <tr><td><span class="en">If you study tonight,</span></td><td><span class="en">you'll pass the test.</span></td></tr>
    <tr><td><span class="en">If the bus doesn't come,</span></td><td><span class="en">we'll take a taxi.</span></td></tr>
    <tr><td><span class="en">If she calls,</span></td><td><span class="en">what will you say?</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Después de if, presente (no will)</div>
  <div class="pair"><span class="wrong"><span>If it will rain, I'll stay home.</span></span><span class="right">If it rains, I'll stay home.</span></div>
</div>
<div class="note tip"><div class="nt">El orden (cuadro Look!)</div><p>Puedes empezar con el resultado. Entonces <b>no va coma</b>: <span class="en">I'll stay home if it rains.</span></p></div>
<div class="note rev"><div class="nt">Más posibilidades (SB p.77)</div>
  <p>Si no estás seguro del resultado, usa <b>may</b> o <b>might</b> (Libro 2, 8A): <span class="en">If I finish early, I might go to the gym.</span></p>
  <p>Para decir que algo será posible, <b>can</b>: <span class="en">If you lend me your car, I can visit my parents.</span></p>
</div>`
});

/* ---------- 1C Pronunciación 'll ---------- */
U.pages.push({
  id: 'b3u1-pron-ll', lesson: '1C', skill: 'Pronunciación', title: 'La contracción <i>\'ll</i>',
  html: `
<p class="lead">En SB p.9 (ejercicio 5) practicas <b>'ll</b>, la forma corta de <i>will</i>. Suena como una "l" oscura pegada al pronombre; casi no se oye, pero cambia el tiempo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Escrito</th><th>Suena más o menos</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I'll</span></td><td>"ail"</td></tr>
    <tr><td><span class="en">you'll</span></td><td>"iul"</td></tr>
    <tr><td><span class="en">she'll</span></td><td>"shil"</td></tr>
    <tr><td><span class="en">it'll</span></td><td>"ítəl"</td></tr>
    <tr><td><span class="en">we'll</span></td><td>"uil"</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">If you're late, we'll leave without you.</span><span class="es">Si llegas tarde, nos vamos sin ti.</span></li>
  <li><span class="en">It'll be fine. Don't worry.</span><span class="es">Todo va a estar bien. No te preocupes.</span></li>
</ul>`
});

/* ---------- 1D Correo informal ---------- */
U.pages.push({
  id: 'b3u1-correo', lesson: '1D', skill: 'Escritura', title: 'Un correo informal para pedir consejo',
  html: `
<p class="lead">En 1D, Tom le escribe a un amigo para pedirle consejo sobre su trabajo (SB p.10). El correo informal es <b>repaso</b> del Libro 1 (2D); el cuadro Skill (SB p.10) agrega la estructura completa:</p>
<ol>
  <li><b>Asunto</b> (subject)</li>
  <li><b>Saludo</b>: <span class="en">Hi Ana,</span></li>
  <li><b>Por qué escribes</b>: <span class="en">I wanted to ask you for some advice.</span></li>
  <li><b>Detalles</b> del problema</li>
  <li><b>Pide una respuesta</b>: <span class="en">Let me know what you think.</span></li>
  <li><b>Despedida</b>: <span class="en">See you soon,</span></li>
</ol>
<p>Usa <b>contracciones</b> (I'm, don't) y palabras <b>informales</b>:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Formal o neutral</th><th>Informal</th></tr></thead>
  <tbody>
    <tr><td>Hello · How are you?</td><td><span class="en">Hi · How's it going?</span></td></tr>
    <tr><td>On another subject…</td><td><span class="en">Anyway, …</span></td></tr>
    <tr><td>Would you like to…?</td><td><span class="en">Do you feel like…?</span></td></tr>
    <tr><td>Please tell me · Goodbye</td><td><span class="en">Let me know · See you later</span></td></tr>
  </tbody>
</table></div>
<div class="email">
  <div class="ehead"><span><b>Para:</b> Andrea</span><span><b>Asunto:</b> Need some advice!</span></div>
  <div class="ebody">
    <span class="en"><span class="hl-oc">Hi Andrea,</span></span>
    <span class="en"><span class="hl-oc">How's it going?</span> I hope you're well. <span class="hl-cn">I'm writing because I need some advice.</span></span>
    <span class="en">My parents want me to study law, but I'm really interested in cooking. I'd love to go to a cooking school in Antigua, but it's extremely expensive. If I tell my parents, they'll be upset. What do you think I should do?</span>
    <span class="en"><span class="hl-oc">Anyway</span>, do you feel like having lunch on Saturday? <span class="hl-cn">Let me know</span> when you're free.</span>
    <span class="en"><span class="hl-oc">See you soon,</span><br>Rubén</span>
  </div>
</div>`
});

/* ---------- 1D Modificadores ---------- */
U.pages.push({
  id: 'b3u1-modificadores', lesson: '1D', skill: 'Escritura', title: 'Modificadores',
  html: `
<p class="lead">Los <b>modificadores</b> hacen más fuerte o más débil un adjetivo o un adverbio, y van <b>antes</b> de él (Text builder, SB p.11). Ya conoces algunos del Libro 1 (6C).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Fuerza</th><th>Modificador</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Muy fuerte</td><td><b>extremely</b></td><td><span class="en">The test was extremely difficult.</span></td></tr>
    <tr><td>Fuerte</td><td><b>very / really</b></td><td><span class="en">I'm really tired.</span></td></tr>
    <tr><td>Medio</td><td><b>pretty / fairly</b></td><td><span class="en">The food was fairly good.</span></td></tr>
    <tr><td>Poco</td><td><b>a little</b></td><td><span class="en">He's a little worried.</span></td></tr>
    <tr><td>Negativo</td><td><b>not very</b></td><td><span class="en">It's not very expensive.</span></td></tr>
    <tr><td>Nada</td><td><b>not … at all</b></td><td><span class="en">It's not cold at all.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">El cuadro Look!</div><p><b>a little</b> se usa casi siempre con adjetivos <b>negativos</b>: <span class="en">a little tired</span>, <span class="en">a little angry</span>. No se dice "a little delighted".</p></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u1-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">1A</span><span class="lt"><b>Cinco consejos</b><span>Piensa en un problema de salud común y escribe cinco consejos con should y shouldn't.</span></span><span class="lp">SB p.5</span></div>
  <div class="lesson"><span class="lc">1B</span><span class="lt"><b>Contra el estrés</b><span>Escribe tu propia lista de cinco consejos para vencer el estrés.</span></span><span class="lp">SB p.7</span></div>
  <div class="lesson"><span class="lc">1C</span><span class="lt"><b>Doce condicionales</b><span>Escribe doce oraciones con el primer condicional, una con cada emoción de la unidad.</span></span><span class="lp">SB p.9</span></div>
  <div class="lesson"><span class="lc">1D</span><span class="lt"><b>Responde un correo</b><span>Escribe la respuesta a un correo que pide consejo, con modificadores distintos.</span></span><span class="lp">SB p.11</span></div>
</div>
<h3>Verbos nuevos de la Unidad 1</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">hurt</span></td><td>hurt</td><td>hurt</td><td>doler, lastimar</td></tr>
    <tr><td><span class="en">burn</span></td><td>burned</td><td>burned</td><td>quemar(se)</td></tr>
    <tr><td><span class="en">cut</span></td><td>cut</td><td>cut</td><td>cortar(se)</td></tr>
    <tr><td><span class="en">break</span></td><td>broke</td><td>broken</td><td>romper, fracturar</td></tr>
    <tr><td><span class="en">lie down</span></td><td>lay down</td><td>lain down</td><td>acostarse</td></tr>
    <tr><td><span class="en">rest</span></td><td>rested</td><td>rested</td><td>descansar</td></tr>
    <tr><td><span class="en">deal with</span></td><td>dealt with</td><td>dealt with</td><td>manejar, lidiar con</td></tr>
    <tr><td><span class="en">complain</span></td><td>complained</td><td>complained</td><td>quejarse</td></tr>
    <tr><td><span class="en">blame</span></td><td>blamed</td><td>blamed</td><td>culpar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u1-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: should, condicional y modificadores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. should / shouldn\'t', items: [
      { id: 'b3u1-g01', k: 'blank', q: 'You look tired. You ___ go to bed early tonight.', a: ['should'], why: 'Buena idea: should.' },
      { id: 'b3u1-g02', k: 'blank', q: 'You ___ eat so much sugar. It\'s bad for your teeth.', a: ["shouldn't", 'should not'], why: 'Mala idea: shouldn\'t.' },
      { id: 'b3u1-g03', k: 'blank', q: 'I have a terrible toothache. What ___ I do?', a: ['should'], why: 'Pedir consejo: What should I do?' },
      { id: 'b3u1-g04', k: 'mc', instr: '¿Cuál es correcta?', o: ['She should take some pills.', 'She should to take some pills.', 'She shoulds take some pills.'], a: 'She should take some pills.', why: 'should + verbo base, sin to ni -s.' },
      { id: 'b3u1-g05', k: 'mc', instr: '¿Cuál es correcta?', o: ["I don't think you should drive.", "I think you shouldn't drive.", "I don't think you shouldn't drive."], a: "I don't think you should drive.", why: 'Se niega think: I don\'t think you should…' },
      { id: 'b3u1-g06', k: 'write', instr: 'Escribe la pregunta:', q: 'I / see a doctor', a: ['Should I see a doctor'], show: 'Should I see a doctor?', why: 'Should + I + verbo.' }
    ]},
    { title: 'B. Primer condicional', items: [
      { id: 'b3u1-g07', k: 'blank', q: 'If you ___ (leave) now, you\'ll catch the bus.', a: ['leave'], why: 'Después de if: presente.' },
      { id: 'b3u1-g08', k: 'blank', q: 'If it rains, we ___ (not / go) to the beach.', a: ["won't go", 'will not go'], why: 'Resultado: won\'t + verbo.' },
      { id: 'b3u1-g09', k: 'blank', q: 'She\'ll be upset if you ___ (not / call) her.', a: ["don't call", 'do not call'], why: 'Después de if: presente negativo.' },
      { id: 'b3u1-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ["If I see Ana, I'll tell her.", 'If I will see Ana, I tell her.', "If I'll see Ana, I'll tell her."], a: "If I see Ana, I'll tell her.", why: 'if + presente, will + verbo.' },
      { id: 'b3u1-g11', k: 'mc', q: 'If I finish early, I ___ go to the gym. I\'m not sure.', o: ['might', 'will', 'should'], a: 'might', why: 'No seguro: might.' },
      { id: 'b3u1-g12', k: 'write', instr: 'Escribe la oración con el primer condicional:', q: 'if / you / not / sleep / you / feel / tired', a: ["If you don't sleep, you'll feel tired", "If you don't sleep you'll feel tired", 'If you do not sleep, you will feel tired', "If you don't sleep, you will feel tired"], show: "If you don't sleep, you'll feel tired.", why: 'if + presente, will + verbo.' }
    ]},
    { title: 'C. Modificadores', items: [
      { id: 'b3u1-g13', k: 'mc', q: '"The movie wasn\'t good ___." (Nada buena.)', o: ['at all', 'a little', 'extremely'], a: 'at all', why: 'not … at all = nada.' },
      { id: 'b3u1-g14', k: 'mc', q: 'I\'m ___ tired today. I only slept four hours.', o: ['extremely', 'not very', 'a little bit not'], a: 'extremely', why: 'Muy fuerte: extremely.' },
      { id: 'b3u1-g15', k: 'mc', instr: '¿Cuál suena natural?', o: ["She's a little upset.", "She's a little delighted.", "She's a little cheerful."], a: "She's a little upset.", why: 'a little va con adjetivos negativos.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u1-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: salud, colocaciones y emociones',
  html: `<p class="lead">Vocabulario de la unidad y frases para el correo informal. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Salud', items: [
      { id: 'b3u1-v01', k: 'mc', q: 'I ate too much. Now I have a ___.', o: ['stomachache', 'nosebleed', 'sore throat'], a: 'stomachache', why: 'Comer demasiado: dolor de estómago.' },
      { id: 'b3u1-v02', k: 'mc', q: 'I have a sore throat. I should have some hot lemon and ___.', o: ['honey', 'ice', 'cream'], a: 'honey', why: 'hot lemon and honey.' },
      { id: 'b3u1-v03', k: 'mc', q: 'She has ___ flu.', o: ['the', 'a', 'an'], a: 'the', why: 'have the flu.' },
      { id: 'b3u1-v04', k: 'write', instr: 'Traduce al inglés:', q: 'Me duele la rodilla.', a: ['My knee hurts'], show: 'My knee hurts.', why: 'My knee hurts.' },
      { id: 'b3u1-v05', k: 'write', instr: 'Traduce al inglés:', q: 'dolor de cabeza', a: ['a headache', 'headache'], show: 'a headache', why: 'headache.' }
    ]},
    { title: 'B. do, make, have, take', items: [
      { id: 'b3u1-v06', k: 'mc', q: "I need to ___ a decision about the job.", o: ['make', 'do', 'take'], a: 'make', why: 'make a decision.' },
      { id: 'b3u1-v07', k: 'mc', q: "You look tired. Why don't you ___ a nap?", o: ['take', 'make', 'do'], a: 'take', why: 'take a nap.' },
      { id: 'b3u1-v08', k: 'mc', q: 'We ___ a great time at the party.', o: ['had', 'made', 'did'], a: 'had', why: 'have a good time.' },
      { id: 'b3u1-v09', k: 'mc', q: "Don't worry about the exam. Just ___ your best.", o: ['do', 'make', 'have'], a: 'do', why: 'do your best.' },
      { id: 'b3u1-v10', k: 'blank', q: 'Everybody makes ___. Don\'t be so hard on yourself.', a: ['mistakes'], why: 'make a mistake.' }
    ]},
    { title: 'C. Emociones', items: [
      { id: 'b3u1-v11', k: 'mc', q: 'My son won first prize. I\'m so ___ of him!', o: ['proud', 'guilty', 'lonely'], a: 'proud', why: 'proud of = orgulloso de.' },
      { id: 'b3u1-v12', k: 'mc', q: 'I broke my sister\'s phone. I feel really ___.', o: ['guilty', 'calm', 'confident'], a: 'guilty', why: 'guilty = culpable.' },
      { id: 'b3u1-v13', k: 'mc', q: 'He lives alone and has no friends in the city. He feels ___.', o: ['lonely', 'delighted', 'cheerful'], a: 'lonely', why: 'lonely = se siente solo.' },
      { id: 'b3u1-v14', k: 'mc', q: '"miserable" significa…', o: ['muy triste', 'tacaño', 'pobre'], a: 'muy triste', why: 'Falso amigo: miserable = muy triste.' },
      { id: 'b3u1-v15', k: 'listen', instr: 'Escucha. ¿Cómo se siente? Escribe el adjetivo.', say: "I have my driving test tomorrow, and I'm really nervous.", a: ['nervous'], why: '"I\'m really nervous".' }
    ]},
    { title: 'D. Correo informal', items: [
      { id: 'b3u1-v16', k: 'mc', instr: 'Saludo informal:', o: ["Hi Carlos, how's it going?", 'Dear Sir or Madam,', 'To whom it may concern,'], a: "Hi Carlos, how's it going?", why: 'Hi + How\'s it going? es informal.' },
      { id: 'b3u1-v17', k: 'blank', q: '___ me know when you\'re free.', a: ['Let'], why: 'Let me know.' },
      { id: 'b3u1-v18', k: 'mc', q: 'Do you feel ___ getting together this week?', o: ['like', 'to', 'for'], a: 'like', why: 'Do you feel like + -ing?' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1A ---------- */
U.pages.push({
  id: 'b3u1-ewb-1a', lesson: 'eWorkbook', skill: '1A · Language', title: 'Como en tu eWorkbook: 1A',
  html: `<p class="lead">Estas secciones siguen las actividades de tu plataforma (<i>Personal Best Level 3 eWorkbook</i>), una por una, con el mismo tipo de respuesta: lista desplegable, escribir, ordenar fichas, unir parejas, marcar varias o escuchar un audio. Las oraciones son nuevas. Hazlas aquí primero y después haz las de la plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: should o shouldn\'t', note: 'Como en la plataforma: lee el problema y elige should o shouldn\'t.', items: [
      { id: 'b3u1-w001', k: 'drop', keepOrder: true, q: 'I have a terrible toothache. → You ___ see a dentist.', o: ['should', "shouldn't"], a: 'should', why: 'Es buena idea: should.' },
      { id: 'b3u1-w002', k: 'drop', keepOrder: true, q: "I'm always tired. → You ___ go to bed so late.", o: ['should', "shouldn't"], a: "shouldn't", why: "No es buena idea: shouldn't." },
      { id: 'b3u1-w003', k: 'drop', keepOrder: true, q: 'My back hurts. → You ___ carry heavy bags.', o: ['should', "shouldn't"], a: "shouldn't", why: "No es buena idea: shouldn't." },
      { id: 'b3u1-w004', k: 'drop', keepOrder: true, q: 'I have a sore throat. → You ___ drink something hot.', o: ['should', "shouldn't"], a: 'should', why: 'Es buena idea: should.' },
      { id: 'b3u1-w005', k: 'drop', keepOrder: true, q: "I'm stressed at work. → You ___ take a break.", o: ['should', "shouldn't"], a: 'should', why: 'Es buena idea: should.' },
      { id: 'b3u1-w006', k: 'drop', keepOrder: true, q: 'I cut my finger. → You ___ touch it with dirty hands.', o: ['should', "shouldn't"], a: "shouldn't", why: "No es buena idea: shouldn't." },
      { id: 'b3u1-w007', k: 'drop', keepOrder: true, q: 'I have a temperature. → You ___ go to work today.', o: ['should', "shouldn't"], a: "shouldn't", why: "No es buena idea: shouldn't." },
      { id: 'b3u1-w008', k: 'drop', keepOrder: true, q: "I can't sleep at night. → You ___ drink coffee after four.", o: ['should', "shouldn't"], a: "shouldn't", why: "No es buena idea: shouldn't." }
    ]},
    { title: '2 · Grammar: une el problema con el consejo', note: 'Como en la plataforma: une cada problema con el mejor consejo.', items: [
      { id: 'b3u1-w009', k: 'match', pairs: [['My car is very old.', 'You should buy a new one.'], ['I never have money at the end of the month.', "You shouldn't eat out so often."], ['I feel lonely in my new city.', 'You should join a club.']], why: 'Busca el consejo que resuelve cada problema.' },
      { id: 'b3u1-w010', k: 'match', pairs: [['My grades are bad.', 'You should ask your teacher for help.'], ['I always get headaches at work.', "You shouldn't look at your screen all day."], ["I'm bored with my routine.", 'You should try something new.']], why: 'Busca el consejo que resuelve cada problema.' },
      { id: 'b3u1-w010b', k: 'match', pairs: [['My teeth hurt when I eat ice cream.', 'You should see a dentist.'], ['I eat too much fast food.', 'You should cook at home more.']], why: 'Busca el consejo que resuelve cada problema.' }
    ]},
    { title: '3 · Grammar: should o shouldn\'t + verbo', note: 'Como en la plataforma: completa con should o shouldn\'t y un verbo del cuadro.', bank: ['call', 'worry', 'eat', 'lend', 'wear', 'study', 'take', 'tell'], items: [
      { id: 'b3u1-w011', k: 'blank', q: 'Your brother is really sick. I think you ___ the doctor.', a: ['should call'], why: 'Buena idea: should call.' },
      { id: 'b3u1-w012', k: 'blank', q: "It's just a small cut. You ___ about it.", a: ["shouldn't worry", 'should not worry'], why: "No es necesario: shouldn't worry." },
      { id: 'b3u1-w013', k: 'blank', q: 'You have a stomachache. You ___ so much candy.', a: ["shouldn't eat", 'should not eat'], why: "shouldn't eat." },
      { id: 'b3u1-w014', k: 'blank', q: 'He never pays you back. You ___ him money again.', a: ["shouldn't lend", 'should not lend'], why: "shouldn't lend." },
      { id: 'b3u1-w015', k: 'blank', q: "It's cold outside. You ___ a jacket.", a: ['should wear'], why: 'should wear.' },
      { id: 'b3u1-w016', k: 'blank', q: 'Your exam is on Monday. You ___ this weekend.', a: ['should study'], why: 'should study.' },
      { id: 'b3u1-w017', k: 'blank', q: 'You have a headache. Do you think you ___ a pill?', a: ['should take'], why: 'should take.' },
      { id: 'b3u1-w018', k: 'blank', q: 'She made a mistake. Do you think she ___ her boss?', a: ['should tell'], why: 'should tell.' }
    ]},
    { title: '4 · Pronunciation: should y shouldn\'t', note: 'Como en la plataforma: escucha y escribe should o shouldn\'t. Después repite.', items: [
      { id: 'b3u1-w019', k: 'blank', say: 'Do you think I should call him?', q: 'Do you think I ___ call him?', a: ['should'], why: 'Do you think I should call him?' },
      { id: 'b3u1-w020', k: 'blank', say: "You shouldn't eat in class.", q: 'You ___ eat in class.', a: ["shouldn't", 'should not'], why: "You shouldn't eat in class." },
      { id: 'b3u1-w021', k: 'blank', say: 'Maybe Marta should look for a new job.', q: 'Maybe Marta ___ look for a new job.', a: ['should'], why: 'Maybe Marta should look for a new job.' },
      { id: 'b3u1-w022', k: 'blank', say: "You really shouldn't drive so fast.", q: 'You really ___ drive so fast.', a: ["shouldn't", 'should not'], why: "You really shouldn't drive so fast." },
      { id: 'b3u1-w023', k: 'blank', say: "I don't think you should worry.", q: "I don't think you ___ worry.", a: ['should'], why: "I don't think you should worry." },
      { id: 'b3u1-w024', k: 'blank', say: 'He should drink more water.', q: 'He ___ drink more water.', a: ['should'], why: 'He should drink more water.' },
      { id: 'b3u1-w025', k: 'blank', say: "We shouldn't stay up so late.", q: 'We ___ stay up so late.', a: ["shouldn't", 'should not'], why: "We shouldn't stay up so late." },
      { id: 'b3u1-w026', k: 'blank', say: 'Should I take an umbrella?', q: '___ I take an umbrella?', a: ['Should'], why: 'Should I take an umbrella?' }
    ]},
    { title: '5 · Vocabulary: la salud', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b3u1-w027', k: 'mc', q: 'I sat at my computer all day, and now I have a ___.', o: ['backache', 'sore throat', 'cold'], a: 'backache', why: 'backache = dolor de espalda.' },
      { id: 'b3u1-w028', k: 'mc', q: "She can't walk because her ankle is ___.", o: ['broken', 'stressed', 'a cough'], a: 'broken', why: 'broken = roto, quebrado.' },
      { id: 'b3u1-w029', k: 'mc', q: 'Touch his forehead. I think he has ___.', o: ['a temperature', 'an earache', 'a nosebleed'], a: 'a temperature', why: 'temperature = fiebre.' },
      { id: 'b3u1-w030', k: 'mc', q: "I have a ___, so I can't talk very much.", o: ['sore throat', 'toothache', 'backache'], a: 'sore throat', why: 'sore throat = dolor de garganta.' },
      { id: 'b3u1-w031', k: 'mc', q: 'He has a bad ___. He coughs all night.', o: ['cough', 'headache', 'stomachache'], a: 'cough', why: 'cough = tos.' },
      { id: 'b3u1-w032', k: 'mc', q: 'I have too much work. I feel really ___.', o: ['stressed', 'broken', 'sore'], a: 'stressed', why: 'stressed = estresado.' }
    ]},
    { title: '6 · Vocabulary: completa la palabra', note: 'Como en la plataforma: las primeras letras ya están; escribe el resto.', items: [
      { id: 'b3u1-w033', k: 'blank', q: "Be careful! You'll b___ your hand on the stove.", a: ['urn', 'burn'], show: 'burn', why: 'burn = quemarse.' },
      { id: 'b3u1-w034', k: 'blank', q: 'My tooth hurts. I have a t___.', a: ['oothache', 'toothache'], show: 'toothache', why: 'toothache = dolor de muela.' },
      { id: 'b3u1-w035', k: 'blank', q: 'I c___ my finger with a knife.', a: ['ut', 'cut'], show: 'cut', why: 'cut = cortar(se).' },
      { id: 'b3u1-w036', k: 'blank', q: 'I ate too much, and now I have a st___.', a: ['omachache', 'stomachache'], show: 'stomachache', why: 'stomachache = dolor de estómago.' },
      { id: 'b3u1-w037', k: 'blank', q: 'The ball hit his nose and gave him a nose___.', a: ['bleed', 'nosebleed'], show: 'nosebleed', why: 'nosebleed = sangrado de nariz.' },
      { id: 'b3u1-w038', k: 'blank', q: 'I h___ my knee playing soccer.', a: ['urt', 'hurt'], show: 'hurt', why: 'hurt = lastimar(se).' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1B ---------- */
U.pages.push({
  id: 'b3u1-ewb-1b', lesson: 'eWorkbook', skill: '1B · Skills', title: 'Como en tu eWorkbook: 1B',
  html: `<p class="lead">Sara llama por teléfono a su hermano Tomás. Los ejercicios 1, 2 y 3 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la llamada.', audio: { label: 'Sara y Tomás', say: ["Hi, Tomás! It's Sara. Are you at home?", "Yes, I'm in bed. I'm not feeling very well.", "Mom told me you had a cough and a headache.", "That's right. I feel terrible.", "You should see a doctor. And you should stop working so late. Remember last year? You worked every weekend, and you got sick.", "I know, I know. I'm going to the doctor tomorrow.", "Good. I have a little cold, too, but I'm OK. Can I visit you on Saturday? I'll bring you some soup.", "That would be great. Thanks!"] }, items: [
      { id: 'b3u1-w039', k: 'mc', keepOrder: true, q: "Sara is Tomás's sister.", o: ['True', 'False'], a: 'True', why: 'Hablan de su mamá: son hermanos.' },
      { id: 'b3u1-w040', k: 'mc', keepOrder: true, q: 'Tomás is at work.', o: ['True', 'False'], a: 'False', why: '"I\'m in bed".' },
      { id: 'b3u1-w041', k: 'mc', keepOrder: true, q: 'Tomás has a cough and a headache.', o: ['True', 'False'], a: 'True', why: '"you had a cough and a headache".' },
      { id: 'b3u1-w042', k: 'mc', keepOrder: true, q: 'Sara tells Tomás to see a doctor.', o: ['True', 'False'], a: 'True', why: '"You should see a doctor".' },
      { id: 'b3u1-w043', k: 'mc', keepOrder: true, q: 'Tomás never works late.', o: ['True', 'False'], a: 'False', why: '"you should stop working so late".' },
      { id: 'b3u1-w044', k: 'mc', keepOrder: true, q: 'Sara wants to visit Tomás.', o: ['True', 'False'], a: 'True', why: '"Can I visit you on Saturday?"' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b3u1-w045', k: 'mc', q: 'Where is Tomás?', o: ['in bed', "at the doctor's", "at his mom's house"], a: 'in bed', why: '"I\'m in bed".' },
      { id: 'b3u1-w046', k: 'mc', q: 'Who told Sara about Tomás?', o: ['their mom', 'his boss', 'his friend'], a: 'their mom', why: '"Mom told me".' },
      { id: 'b3u1-w047', k: 'mc', q: 'What happened last year?', o: ['He worked every weekend and got sick.', 'He broke his leg.', 'He changed jobs.'], a: 'He worked every weekend and got sick.', why: '"You worked every weekend, and you got sick".' },
      { id: 'b3u1-w048', k: 'mc', q: 'What does Sara have?', o: ['a little cold', 'a cough', 'a sore throat'], a: 'a little cold', why: '"I have a little cold, too".' },
      { id: 'b3u1-w049', k: 'mc', q: 'What is Sara going to bring?', o: ['some soup', 'some medicine', 'a book'], a: 'some soup', why: '"I\'ll bring you some soup".' }
    ]},
    { title: '3 · Listening: palabras que se unen', note: 'Como en la plataforma: marca dónde se une una consonante con la vocal de la siguiente palabra. El número dice cuántas son.', items: [
      { id: 'b3u1-w050', k: 'check', keepOrder: true, say: "I'm in bed.", q: "I'm in bed. (1)", o: ["I'm + in", 'in + bed'], a: ["I'm + in"], why: "I'm‿in." },
      { id: 'b3u1-w051', k: 'check', keepOrder: true, say: 'You had a cough and a headache.', q: 'You had a cough and a headache. (3)', o: ['had + a', 'a + cough', 'cough + and', 'and + a', 'a + headache'], a: ['had + a', 'cough + and', 'and + a'], why: 'had‿a, cough‿and‿a.' },
      { id: 'b3u1-w052', k: 'check', keepOrder: true, say: 'I worked every weekend.', q: 'I worked every weekend. (1)', o: ['I + worked', 'worked + every', 'every + weekend'], a: ['worked + every'], why: 'worked‿every.' },
      { id: 'b3u1-w053', k: 'check', keepOrder: true, say: "It's a little cold.", q: "It's a little cold. (1)", o: ["It's + a", 'a + little', 'little + cold'], a: ["It's + a"], why: "It's‿a." }
    ]},
    { title: '4 · Vocabulary: do, make, have, take', note: 'Como en la plataforma: elige el verbo que va con la palabra.', items: [
      { id: 'b3u1-w054', k: 'drop', q: "Let's ___ a break and drink some water.", o: ['take', 'make', 'do'], a: 'take', why: 'take a break.' },
      { id: 'b3u1-w055', k: 'drop', q: "Don't worry about the test. Just ___ your best.", o: ['do', 'make', 'take'], a: 'do', why: 'do your best.' },
      { id: 'b3u1-w056', k: 'drop', q: 'I need to ___ a decision about my job.', o: ['make', 'do', 'have'], a: 'make', why: 'make a decision.' },
      { id: 'b3u1-w057', k: 'drop', q: 'My parents ___ an argument about money last night.', o: ['had', 'made', 'did'], a: 'had', why: 'have an argument.' },
      { id: 'b3u1-w058', k: 'drop', q: "___ your time. There's no hurry.", o: ['Take', 'Have', 'Make'], a: 'Take', why: 'take your time.' },
      { id: 'b3u1-w059', k: 'drop', q: 'Everyone can ___ a mistake.', o: ['make', 'do', 'take'], a: 'make', why: 'make a mistake.' },
      { id: 'b3u1-w060', k: 'drop', q: 'My grandpa ___ a nap every afternoon.', o: ['takes', 'makes', 'does'], a: 'takes', why: 'take a nap.' },
      { id: 'b3u1-w061', k: 'drop', q: 'We ___ a great time at the party.', o: ['had', 'took', 'did'], a: 'had', why: 'have a good time.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1C ---------- */
U.pages.push({
  id: 'b3u1-ewb-1c', lesson: 'eWorkbook', skill: '1C · Language', title: 'Como en tu eWorkbook: 1C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena las oraciones', note: 'Como en la plataforma: forma oraciones con el primer condicional. La coma es una ficha más.', items: [
      { id: 'b3u1-w062', k: 'order', w: ['If', 'it rains', ',', "we'll", 'stay', 'at home', '.'], alt: ["we'll stay at home if it rains"], why: 'If + presente, will + verbo.' },
      { id: 'b3u1-w063', k: 'order', w: ["You'll", 'be late', 'if', 'you', "don't", 'hurry', '.'], alt: ["if you don't hurry you'll be late"], why: 'Si if va en medio, no hay coma.' },
      { id: 'b3u1-w064', k: 'order', w: ['If', 'I', 'see', 'Ana', ',', "I'll", 'give her', 'the message', '.'], alt: ["I'll give her the message if I see Ana"], why: 'If + presente, will + verbo.' },
      { id: 'b3u1-w065', k: 'order', w: ['If', 'you', 'have', 'any questions', ',', 'just', 'call me', '.'], alt: ['just call me if you have any questions'], why: 'If + presente, imperativo.' },
      { id: 'b3u1-w066', k: 'order', w: ['If', "I'm", 'tired', ',', 'I', 'might not', 'go out', '.'], alt: ["I might not go out if I'm tired"], why: 'might not = tal vez no.' },
      { id: 'b3u1-w067', k: 'order', w: ["I'll", 'call you', 'if', 'I', 'have', 'time', '.'], alt: ["if I have time I'll call you"], why: 'will + verbo + if + presente.' }
    ]},
    { title: '2 · Grammar: completa', note: 'Como en la plataforma: escribe el verbo entre paréntesis en la forma correcta.', items: [
      { id: 'b3u1-w068', k: 'blank', q: "If it ___ tomorrow, we'll go to the lake. (not rain)", a: ["doesn't rain", 'does not rain'], why: "Después de if: presente (doesn't rain)." },
      { id: 'b3u1-w069', k: 'blank', q: "If it doesn't rain tomorrow, we ___ to the lake. (go)", a: ["'ll go", 'will go'], show: 'will go', why: 'Resultado: will go.' },
      { id: 'b3u1-w070', k: 'blank', q: 'Mom ___ angry if we get home late. (be)', a: ['will be', "'ll be"], show: 'will be', why: 'Resultado: will be.' },
      { id: 'b3u1-w071', k: 'blank', q: "If you ___ this medicine, you'll feel better. (take)", a: ['take'], why: 'Después de if: presente.' },
      { id: 'b3u1-w072', k: 'blank', q: "If you don't study, you ___ the exam. (not pass)", a: ["won't pass", 'will not pass'], why: "Resultado negativo: won't pass." },
      { id: 'b3u1-w073', k: 'blank', q: 'If the light turns red, ___ the car! (stop)', a: ['stop'], why: 'Imperativo: stop.' },
      { id: 'b3u1-w074', k: 'blank', q: 'I ___ you if I need help. (call)', a: ["'ll call", 'will call'], show: 'will call', why: 'Resultado: will call.' },
      { id: 'b3u1-w075', k: 'blank', q: "You'll hurt yourself if you ___ careful. (not be)", a: ["aren't", 'are not', "'re not"], show: "aren't", why: "Después de if: aren't." }
    ]},
    { title: "3 · Pronunciation: la contracción 'll", note: "Como en la plataforma: escucha. ¿Dice 'll (contracción) o will completo?", items: [
      { id: 'b3u1-w076', k: 'mc', keepOrder: true, say: "I'll call you later.", o: ['contracted', 'not contracted'], a: 'contracted', why: "I'll call you later." },
      { id: 'b3u1-w077', k: 'mc', keepOrder: true, say: 'I will call you later.', o: ['contracted', 'not contracted'], a: 'not contracted', why: 'I will call you later.' },
      { id: 'b3u1-w078', k: 'mc', keepOrder: true, say: "She'll be fine.", o: ['contracted', 'not contracted'], a: 'contracted', why: "She'll be fine." },
      { id: 'b3u1-w079', k: 'mc', keepOrder: true, say: 'It will be cold tonight.', o: ['contracted', 'not contracted'], a: 'not contracted', why: 'It will be cold tonight.' },
      { id: 'b3u1-w080', k: 'mc', keepOrder: true, say: "We'll see.", o: ['contracted', 'not contracted'], a: 'contracted', why: "We'll see." },
      { id: 'b3u1-w081', k: 'mc', keepOrder: true, say: 'They will help you.', o: ['contracted', 'not contracted'], a: 'not contracted', why: 'They will help you.' },
      { id: 'b3u1-w082', k: 'mc', keepOrder: true, say: "You'll love it.", o: ['contracted', 'not contracted'], a: 'contracted', why: "You'll love it." }
    ]},
    { title: '4 · Vocabulary: une con el adjetivo', note: 'Como en la plataforma: une cada definición con su adjetivo.', items: [
      { id: 'b3u1-w083', k: 'match', pairs: [['worried before an exam or an interview', 'nervous'], ['very happy about good news', 'delighted'], ['quiet and relaxed', 'calm']], why: 'Lee cada definición con calma.' },
      { id: 'b3u1-w084', k: 'match', pairs: [["sad because you don't have friends near you", 'lonely'], ['sure that you can do something well', 'confident'], ['unhappy because of something bad', 'upset']], why: 'Lee cada definición con calma.' }
    ]},
    { title: '5 · Vocabulary: completa el adjetivo', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b3u1-w085', k: 'blank', q: "He gets angry when his girlfriend talks to other guys. He's so j___!", a: ['ealous', 'jealous'], show: 'jealous', why: 'jealous = celoso.' },
      { id: 'b3u1-w086', k: 'blank', q: 'I got 100 on the test, and my dad was very p___ of me.', a: ['roud', 'proud'], show: 'proud', why: 'proud of = orgulloso de.' },
      { id: 'b3u1-w087', k: 'blank', q: "You're always smiling. You're so c___!", a: ['heerful', 'cheerful'], show: 'cheerful', why: 'cheerful = alegre.' },
      { id: 'b3u1-w088', k: 'blank', q: "I forgot my mom's birthday. I feel so g___.", a: ['uilty', 'guilty'], show: 'guilty', why: 'guilty = culpable.' },
      { id: 'b3u1-w089', k: 'blank', q: 'It rained all week, and I was sick. I felt m___.', a: ['iserable', 'miserable'], show: 'miserable', why: 'miserable = muy triste (falso amigo).' },
      { id: 'b3u1-w090', k: 'blank', q: "Your new bike is amazing. I'm e___ of you!", a: ['nvious', 'envious'], show: 'envious', why: 'envious of = con envidia de.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1D ---------- */
U.pages.push({
  id: 'b3u1-ewb-1d', lesson: 'eWorkbook', skill: '1D · Skills', title: 'Como en tu eWorkbook: 1D',
  html: `<p class="lead">Lee el correo de Diego. La actividad 4 de la plataforma es escribir tu propio correo para pedir consejo: hazlo en tu cuaderno.</p>
<div class="reading paras">
  <div class="rtitle">Subject: I need your advice!</div>
  <p><span class="en" data-n="1">Hi Laura!</span><span class="en" data-n="2">How's it going? Are you still running every morning?</span><span class="en" data-n="3">I'm writing because I need some advice.</span><span class="en" data-n="4">I started my new job in Xela last month, and I love it, but I'm extremely stressed. I work until nine every night, and I can't sleep. I'm also eating a lot of junk food.</span><span class="en" data-n="5">What do you think I should do? You're always so calm!</span><span class="en" data-n="6">Anyway, my sister's getting married in May! I'm really excited.</span><span class="en" data-n="7">Do you feel like having coffee when I'm in the city next week? There's a nice café near your office.</span><span class="en" data-n="8">Take care, Diego</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: las partes del correo', note: 'Como en la plataforma: ¿en qué número del correo está cada parte?', items: [
      { id: 'b3u1-w091', k: 'drop', keepOrder: true, q: 'the greeting → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '1', why: '"Hi Laura!"' },
      { id: 'b3u1-w092', k: 'drop', keepOrder: true, q: 'asking about the other person → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '2', why: '"How\'s it going? Are you still running…?"' },
      { id: 'b3u1-w093', k: 'drop', keepOrder: true, q: 'the reason for writing → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '3', why: '"I\'m writing because…"' },
      { id: 'b3u1-w094', k: 'drop', keepOrder: true, q: 'the details of the problem → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '4', why: 'Explica el problema.' },
      { id: 'b3u1-w095', k: 'drop', keepOrder: true, q: 'asking for an answer → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '5', why: '"What do you think I should do?"' },
      { id: 'b3u1-w096', k: 'drop', keepOrder: true, q: 'a completely different subject → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '6', why: '"Anyway, my sister\'s getting married…"' },
      { id: 'b3u1-w097', k: 'drop', keepOrder: true, q: 'making an arrangement → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '7', why: '"Do you feel like having coffee…?"' },
      { id: 'b3u1-w098', k: 'drop', keepOrder: true, q: 'the ending → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '8', why: '"Take care, Diego".' }
    ]},
    { title: '2 · Writing: contracciones', note: 'Como en la plataforma: escribe la contracción.', items: [
      { id: 'b3u1-w099', k: 'blank', q: 'you are → ___', a: ["you're"], why: "you're." },
      { id: 'b3u1-w100', k: 'blank', q: 'she is → ___', a: ["she's"], why: "she's." },
      { id: 'b3u1-w101', k: 'blank', q: 'I am → ___', a: ["I'm"], why: "I'm." },
      { id: 'b3u1-w102', k: 'blank', q: 'it is → ___', a: ["it's"], why: "it's." },
      { id: 'b3u1-w103', k: 'blank', q: 'we have → ___', a: ["we've"], why: "we've." },
      { id: 'b3u1-w104', k: 'blank', q: 'does not → ___', a: ["doesn't"], why: "doesn't." },
      { id: 'b3u1-w105', k: 'blank', q: 'there is → ___', a: ["there's"], why: "there's." },
      { id: 'b3u1-w106', k: 'blank', q: 'will not → ___', a: ["won't"], why: "won't (irregular)." }
    ]},
    { title: '3 · Writing: ¿qué contracciones usa Diego?', note: 'Como en la plataforma: marca las cinco contracciones que están en el correo.', items: [
      { id: 'b3u1-w107', k: 'check', o: ["How's", "I'm", "can't", "won't", "sister's", "There's", "we've", "didn't"], a: ["How's", "I'm", "can't", "sister's", "There's"], why: "No usa won't, we've ni didn't." }
    ]},
    { title: '4 · Writing: modificadores', note: 'Como en la plataforma: usa extremely, not very, very o a little una vez cada uno.', items: [
      { id: 'b3u1-w108', k: 'drop', keepOrder: true, q: "I'm ___ nervous about the interview, but I'm OK.", o: ['extremely', 'not very', 'very', 'a little'], a: 'a little', why: 'Solo un poco: a little.' },
      { id: 'b3u1-w109', k: 'drop', keepOrder: true, q: "This soup is ___ hot. Wait five minutes, or you'll burn your mouth!", o: ['extremely', 'not very', 'very', 'a little'], a: 'extremely', why: 'Muchísimo: extremely.' },
      { id: 'b3u1-w110', k: 'drop', keepOrder: true, q: 'The new doctor is ___ friendly. She never smiles.', o: ['extremely', 'not very', 'very', 'a little'], a: 'not very', why: 'Lo contrario: not very.' },
      { id: 'b3u1-w111', k: 'drop', keepOrder: true, q: "My sister swims every day, so she's in ___ good shape.", o: ['extremely', 'not very', 'very', 'a little'], a: 'very', why: 'Mucho: very.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 1 ---------- */
U.pages.push({
  id: 'b3u1-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 1', title: 'Como en tu eWorkbook: Review 1',
  html: `<p class="lead">Un podcast sobre el sueño. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿lo dice?', note: 'Como en la plataforma: escucha y elige Yes o No.', audio: { label: 'Podcast: Health Today', say: ["Welcome to Health Today. Today, Dr. Ramírez talks about sleep. Doctor, do many people have problems sleeping?", "Yes, a lot of adults don't sleep well. Most adults need seven to nine hours a night. If you sleep less than that, you'll feel tired, and you might get sick more often.", "What causes sleep problems?", "Often it's our lifestyle: stress, coffee, and phones. The light from your phone tells your brain it's daytime. So you shouldn't use your phone in bed.", "Any other advice?", "Yes. Go to bed at the same time every night, and don't eat a big meal late. A short walk after dinner can help, too. And if you still can't sleep after a month, you should see a doctor."] }, items: [
      { id: 'b3u1-w112', k: 'mc', keepOrder: true, q: 'Many adults have problems sleeping.', o: ['Yes', 'No'], a: 'Yes', why: '"a lot of adults don\'t sleep well".' },
      { id: 'b3u1-w113', k: 'mc', keepOrder: true, q: 'Most adults need five hours of sleep.', o: ['Yes', 'No'], a: 'No', why: 'Dice "seven to nine hours".' },
      { id: 'b3u1-w114', k: 'mc', keepOrder: true, q: 'Our lifestyle can cause sleep problems.', o: ['Yes', 'No'], a: 'Yes', why: '"Often it\'s our lifestyle".' },
      { id: 'b3u1-w115', k: 'mc', keepOrder: true, q: "It's a good idea to use your phone in bed.", o: ['Yes', 'No'], a: 'No', why: '"you shouldn\'t use your phone in bed".' },
      { id: 'b3u1-w116', k: 'mc', keepOrder: true, q: 'A short walk after dinner can help.', o: ['Yes', 'No'], a: 'Yes', why: '"A short walk after dinner can help".' }
    ]},
    { title: '2 · Listening: completa con hasta tres palabras', note: 'Como en la plataforma: escucha otra vez.', items: [
      { id: 'b3u1-w117', k: 'blank', q: 'Most adults need ___ hours a night.', a: ['seven to nine', '7 to 9', '7-9'], show: 'seven to nine', why: '"seven to nine hours a night".' },
      { id: 'b3u1-w118', k: 'blank', q: 'If you sleep less, you might get ___ more often.', a: ['sick'], why: '"you might get sick more often".' },
      { id: 'b3u1-w119', k: 'blank', q: 'Stress, coffee, and ___ can cause sleep problems.', a: ['phones'], why: '"stress, coffee, and phones".' },
      { id: 'b3u1-w120', k: 'blank', q: 'Go to bed at the ___ every night.', a: ['same time'], why: '"at the same time every night".' },
      { id: 'b3u1-w121', k: 'blank', q: "Don't eat a ___ late.", a: ['big meal'], why: '"don\'t eat a big meal late".' },
      { id: 'b3u1-w122', k: 'blank', q: "If you still can't sleep after a ___, see a doctor.", a: ['month'], why: '"after a month".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 1 (lectura) ---------- */
U.pages.push({
  id: 'b3u1-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 1', title: 'Como en tu eWorkbook: Review 1 (lectura)',
  html: `<p class="lead"><span class="en">In our town, there are more than twenty people over ninety years old. We asked them for their secrets.</span></p>
<div class="reading paras">
  <div class="rtitle">The secrets of our oldest neighbors</div>
  <p><span class="en" data-n="1">Most of them walk every day. "I walk to the market every morning, and I never take the bus," says Doña Elvira, who is 93.</span><span class="en" data-n="2">They eat simply: beans, tortillas, vegetables, and very little sugar. Many of them grow their own fruit.</span><span class="en" data-n="3">Almost all of them see their friends and family often. "You shouldn't stay at home alone," says Don Pedro, who is 95.</span><span class="en" data-n="4">And they laugh a lot! "If you laugh every day, you'll feel younger," says Doña Elvira.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: une el título con el párrafo', note: 'Como en la plataforma: ¿qué título va con cada párrafo (1–4)?', items: [
      { id: 'b3u1-w123', k: 'drop', keepOrder: true, q: 'Laughter is medicine → ___', o: ['1', '2', '3', '4'], a: '4', why: 'Párrafo 4: "they laugh a lot".' },
      { id: 'b3u1-w124', k: 'drop', keepOrder: true, q: 'Simple food → ___', o: ['1', '2', '3', '4'], a: '2', why: 'Párrafo 2: "They eat simply".' },
      { id: 'b3u1-w125', k: 'drop', keepOrder: true, q: 'Keep moving → ___', o: ['1', '2', '3', '4'], a: '1', why: 'Párrafo 1: "walk every day".' },
      { id: 'b3u1-w126', k: 'drop', keepOrder: true, q: "Don't be lonely → ___", o: ['1', '2', '3', '4'], a: '3', why: 'Párrafo 3: amigos y familia.' }
    ]},
    { title: '2 · Reading: completa las oraciones', note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b3u1-w127', k: 'drop', q: 'There are ___ people over ninety in the town.', o: ['more than twenty', 'fewer than ten', 'about five'], a: 'more than twenty', why: 'Introducción.' },
      { id: 'b3u1-w128', k: 'drop', q: 'Doña Elvira walks to the ___ every morning.', o: ['market', 'church', 'park'], a: 'market', why: 'Párrafo 1.' },
      { id: 'b3u1-w129', k: 'drop', q: 'They eat very little ___.', o: ['sugar', 'beans', 'fruit'], a: 'sugar', why: 'Párrafo 2.' },
      { id: 'b3u1-w130', k: 'drop', q: "Don Pedro thinks you shouldn't ___.", o: ['stay at home alone', 'eat tortillas', 'walk every day'], a: 'stay at home alone', why: 'Párrafo 3.' },
      { id: 'b3u1-w131', k: 'drop', q: 'Doña Elvira says laughing makes you feel ___.', o: ['younger', 'tired', 'hungry'], a: 'younger', why: 'Párrafo 4.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u1-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.4 · 1A</td><td>1, 2</td><td>salud; los consejos raros</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.92 · Vocabulary practice 1A</td><td>1, 2</td><td>salud y medicina</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.5 · 1A</td><td>4A, 4B, 6A</td><td>should / shouldn't</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.76 · Grammar practice</td><td>1, 2, 3</td><td>should / shouldn't</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.6 · 1B</td><td>1, 2</td><td>do, make, have, take</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.93 · Vocabulary practice 1B</td><td>1, 2</td><td>do, make, have, take</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.7 · 1B</td><td>7</td><td>marcar dónde se unen las palabras</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.8 · 1C</td><td>1A, 2B, 3A, 3B</td><td>emociones; primer condicional</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.94 · Vocabulary practice 1C</td><td>1, 2</td><td>emociones y sentimientos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.77 · Grammar practice</td><td>1, 2</td><td>primer condicional</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.9 · 1C</td><td>5B, 6A, 7A</td><td>'ll; el quiz; tus condicionales</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.10–11 · 1D</td><td>2, 3, 4, 5, 8A, 8B, 9</td><td>correo informal; modificadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.11 · 1D</td><td>10B</td><td>escribir tu correo pidiendo consejo</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.122 · 1A</td><td>todos</td><td>should; salud</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.123 · 1B</td><td>los que no son de audio</td><td>colocaciones</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.124 · 1C</td><td>todos</td><td>primer condicional; emociones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.125 · 1D</td><td>todos</td><td>correo informal; modificadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.170 · Writing practice</td><td>todos</td><td>correo informal para pedir consejo</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.126–127</td><td>Review and Practice 1</td><td>repaso con lectura</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.7, ejercicios 4–5 y 8 (Learning Curve, pistas 1.6–1.9), y SB p.9, ejercicio 4 (pista 1.12).</li>
  <li><b>Communication practice</b> (SB p.106 y p.111: 1A y 1C) y las actividades en pareja.</li>
  <li><b>SB p.20–21</b> (Review and Practice de las unidades 1 y 2): déjalo para cuando termines la Unidad 2.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u1-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Salud</b></td><td>I have a headache / a cough / the flu · I cut my finger · My knee hurts</td></tr>
    <tr><td><b>should</b></td><td>What should I do? · You should rest. · I don't think you should go.</td></tr>
    <tr><td><b>Colocaciones</b></td><td>do your best · make a decision · have an argument · take a break</td></tr>
    <tr><td><b>Escuchar</b></td><td>escucha hasta el final · cuidado con las correcciones</td></tr>
    <tr><td><b>Emociones</b></td><td>calm · delighted · upset · proud of · envious of · guilty · lonely · miserable</td></tr>
    <tr><td><b>Primer condicional</b></td><td>If + presente, will / won't (o might, can) + verbo</td></tr>
    <tr><td><b>Correo informal</b></td><td>Hi · How's it going? · Anyway · Let me know · See you soon</td></tr>
    <tr><td><b>Modificadores</b></td><td>extremely · very · fairly · a little (negativos) · not very · not at all</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 2, <i>Risks and experiences</i>, trae el presente perfecto con <i>ever</i> y <i>never</i> (repaso del Libro 2), el segundo condicional, los <i>phrasal verbs</i>, la naturaleza, cómo adivinar palabras por el contexto, conectores para agregar información y cómo opinar en una conversación de grupo.</p>
<button class="cta next-unit" type="button" data-goto="b3u2-inicio">Ir a la Unidad 2</button>`,
  checklist: [
    'Digo qué me duele: I have a headache, my back hurts.',
    'Doy soluciones: see a doctor, take some pills, rest in bed.',
    'Pido y doy consejos con should y shouldn\'t.',
    'Uso I don\'t think you should… en vez de I think you shouldn\'t…',
    'Distingo do, make, have y take en sus combinaciones.',
    'Escucho hasta el final y noto cuando alguien se corrige.',
    'Nombro emociones: calm, delighted, upset, proud, guilty, lonely.',
    'Formo el primer condicional: If + presente, will + verbo.',
    'Pronuncio bien I\'ll, you\'ll, it\'ll.',
    'Escribo un correo informal con su estructura completa.',
    'Uso modificadores de extremely a not at all.'
  ]
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
