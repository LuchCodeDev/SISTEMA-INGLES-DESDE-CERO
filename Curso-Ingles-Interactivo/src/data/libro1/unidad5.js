/* =========================================================
   Libro 1 · Unidad 5 · What are you wearing?
   Student's Book p.40–47 · Workbook p.146–151
   ========================================================= */
(function(){
var U = { n: 5, title: 'What are you wearing?', es: '¿Qué llevas puesto?', color: '#E5489A', sb: 'p.40–47', wb: 'p.146–151', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u5-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás describir la ropa, decir fechas, diferenciar lo que haces siempre de lo que estás haciendo ahora, decir lo que puedes y no puedes hacer, dar tu opinión y comprar ropa en una tienda.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente simple y presente continuo</li><li><i>can</i> y <i>can't</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>La ropa</li><li>Números ordinales</li><li>Pasatiempos</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Las fechas</li><li><i>can</i> y <i>can't</i></li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Distinguir hechos y opiniones</li><li>Los adjetivos</li><li>Comprar ropa</li><li>Ofrecer ayuda</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">5A</span><span class="lt"><b>Party time</b><span>Hora de fiesta</span></span><span class="lp">SB p.40</span></div>
    <div class="lesson"><span class="lc">5B</span><span class="lt"><b>Don't tell me what to wear</b><span>No me digas qué ponerme</span></span><span class="lp">SB p.42</span></div>
    <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Do the things you love</b><span>Haz lo que te encanta</span></span><span class="lp">SB p.44</span></div>
    <div class="lesson"><span class="lc">5D</span><span class="lt"><b>Can I try it on?</b><span>¿Me lo puedo probar?</span></span><span class="lp">SB p.46</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso de unidades anteriores que vas a usar</div>
    <ul>
      <li><b>El presente simple</b> (2A, 2C) y <b>el presente continuo</b> (4C): en 5A el libro los compara.</li>
      <li><b>Los números del 1 al 1,000</b> (1A): de ahí salen los ordinales.</li>
      <li><b>on + día</b> y <b>in + mes</b> (4A): para las fechas. <i>on March 7th, in April</i>.</li>
      <li><b>love, like, don't mind</b> (3C): para hablar de tus gustos al comprar.</li>
      <li><b>can</b> ya apareció en frases fijas: <i>Can we go at 8 p.m.?</i> (3D), <i>you can see…</i> (4D). En 5C lo estudias completo.</li>
    </ul>
  </div>`
});

/* ---------- 5A La ropa ---------- */
U.pages.push({
  id: 'u5-ropa', lesson: '5A', skill: 'Vocabulario', title: 'La ropa',
  html: `
<p class="lead">En 5A, tres personas cuentan qué ropa se pone la gente en sus fiestas (SB p.40). Vocabulary practice (SB p.99) te da la ropa y las joyas.</p>
<h3>Ropa</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">shirt</span><span class="es">camisa</span></div>
  <div class="vcard"><span class="en">T-shirt</span><span class="es">playera, camiseta</span></div>
  <div class="vcard"><span class="en">blouse</span><span class="es">blusa</span></div>
  <div class="vcard"><span class="en">top</span><span class="es">blusa, prenda de arriba</span></div>
  <div class="vcard"><span class="en">sweater</span><span class="es">suéter</span></div>
  <div class="vcard"><span class="en">jacket</span><span class="es">chaqueta</span></div>
  <div class="vcard"><span class="en">coat</span><span class="es">abrigo</span></div>
  <div class="vcard"><span class="en">suit</span><span class="es">traje</span></div>
  <div class="vcard"><span class="en">dress</span><span class="es">vestido</span></div>
  <div class="vcard"><span class="en">skirt</span><span class="es">falda</span></div>
  <div class="vcard"><span class="en">pants</span><span class="es">pantalón</span></div>
  <div class="vcard"><span class="en">jeans</span><span class="es">jeans, pantalón de lona</span></div>
  <div class="vcard"><span class="en">shorts</span><span class="es">pantalón corto, shorts</span></div>
  <div class="vcard"><span class="en">pajamas</span><span class="es">pijama</span></div>
</div>
<h3>En los pies</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">shoes</span><span class="es">zapatos</span></div>
  <div class="vcard"><span class="en">sneakers</span><span class="es">tenis</span></div>
  <div class="vcard"><span class="en">boots</span><span class="es">botas</span></div>
  <div class="vcard"><span class="en">sandals</span><span class="es">sandalias</span></div>
  <div class="vcard"><span class="en">socks</span><span class="es">calcetines</span></div>
</div>
<h3>Accesorios y joyas</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">hat</span><span class="es">sombrero, gorro</span></div>
  <div class="vcard"><span class="en">scarf</span><span class="es">bufanda</span></div>
  <div class="vcard"><span class="en">gloves</span><span class="es">guantes</span></div>
  <div class="vcard"><span class="en">belt</span><span class="es">cinturón</span></div>
  <div class="vcard"><span class="en">tie</span><span class="es">corbata</span></div>
  <div class="vcard"><span class="en">jewelry</span><span class="es">joyas</span></div>
  <div class="vcard"><span class="en">necklace</span><span class="es">collar</span></div>
  <div class="vcard"><span class="en">bracelet</span><span class="es">pulsera</span></div>
  <div class="vcard"><span class="en">earrings</span><span class="es">aretes</span></div>
</div>
<div class="note imp"><div class="nt">Siempre en plural</div>
  <p><i>pants, jeans, shorts</i> y <i>pajamas</i> son plurales en inglés (como <i>glasses</i> en 1C). Van con <b>are</b> y sin <i>a</i>:</p>
  <div class="pair"><span class="wrong"><span>I'm wearing a pants. My jeans is new.</span></span><span class="right">I'm wearing pants. My jeans are new.</span></div>
</div>
<div class="note rev"><div class="nt">Repaso · 2A y 4C</div><p>"Llevar puesto" es <b>wear</b> (2A). Para lo que llevas ahora mismo usas el presente continuo (4C): <span class="en">What are you wearing? I'm wearing a blue shirt and jeans.</span></p></div>`
});

/* ---------- 5A Presente simple y continuo ---------- */
U.pages.push({
  id: 'u5-presentes', lesson: '5A', skill: 'Gramática', title: 'Presente simple y presente continuo',
  html: `
<p class="lead">Ya conoces los dos tiempos (2A y 4C). En 5A el libro los compara (SB p.41 y Grammar practice p.84). La pregunta clave es: ¿pasa <b>siempre</b> o pasa <b>ahora</b>?</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Presente simple</th><th>Presente continuo</th></tr></thead>
  <tbody>
    <tr><td><b>Para…</b></td><td>hechos y cosas que pasan con regularidad</td><td>lo que pasa ahora o algo temporal</td></tr>
    <tr><td><b>Forma</b></td><td>I work · she works</td><td>I'm working · she's working</td></tr>
    <tr><td><b>Ejemplo</b></td><td><span class="en">I live in Mixco.</span><span class="es">Vivo en Mixco.</span></td><td><span class="en">I'm visiting Antigua this week.</span><span class="es">Esta semana estoy de visita en Antigua.</span></td></tr>
    <tr><td><b>Palabras</b></td><td>always, usually, often, never, every year</td><td>now, right now, today, this week</td></tr>
  </tbody>
</table></div>

<h3>Lo normal y lo de hoy, juntos</h3>
<p>Grammar practice muestra que muchas veces se usan los dos para contrastar lo normal con lo de ahora:</p>
<ul class="ex-list">
  <li><span class="en">I usually wear jeans to work, but today I'm wearing a suit.</span><span class="es">Normalmente llevo jeans al trabajo, pero hoy llevo traje.</span></li>
  <li><span class="en">It usually doesn't rain in November, but it's raining today.</span><span class="es">Normalmente no llueve en noviembre, pero hoy está lloviendo.</span></li>
  <li><span class="en">My sister lives in Xela, but she's staying with us this month.</span><span class="es">Mi hermana vive en Xela, pero este mes se está quedando con nosotros.</span></li>
</ul>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>Look! It rains.</span></span><span class="right">Look! It's raining.</span></div>
  <div class="pair"><span class="wrong"><span>I'm going to the gym every day.</span></span><span class="right">I go to the gym every day.</span></div>
  <p>Si es una rutina (every day, usually), presente simple. Si pasa en este momento (Look!, now), presente continuo.</p>
</div>

<h3>Verbos que no van con -ing</h3>
<p>Grammar practice (SB p.84) explica que algunos verbos describen un <b>estado</b>, no una acción. Normalmente no se usan en presente continuo:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tipo</th><th>Verbos</th></tr></thead>
  <tbody>
    <tr><td>Sentimientos</td><td>like · love · hate · want · prefer · need</td></tr>
    <tr><td>Pensamientos y opiniones</td><td>know · believe · remember · forget · understand · think</td></tr>
    <tr><td>Estados</td><td>be · belong · have (para relaciones o cosas que tienes)</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Así no</div>
  <div class="pair"><span class="wrong"><span>Sorry, I'm not understanding.</span></span><span class="right">Sorry, I don't understand.</span></div>
  <div class="pair"><span class="wrong"><span>I'm having a new phone.</span></span><span class="right">I have a new phone.</span></div>
  <div class="pair"><span class="wrong"><span>I'm wanting a coffee.</span></span><span class="right">I want a coffee.</span></div>
</div>
<div class="note tip"><div class="nt">have con -ing sí existe</div><p>Cuando <i>have</i> es una acción (comer, pasarla), sí va con -ing, como viste en 4C: <span class="en">I'm having dinner.</span> <span class="en">We're having a great time.</span> Lo que no lleva -ing es <i>have</i> = tener algo.</p></div>`
});

/* ---------- 5A Ordinales y fechas ---------- */
U.pages.push({
  id: 'u5-fechas', lesson: '5A', skill: 'Vocabulario', title: 'Números ordinales y fechas',
  html: `
<p class="lead">Los ordinales (primero, segundo…) sirven para decir las fechas. Están en Vocabulary practice (SB p.99) y en SB p.41 (ejercicios 5 y 6).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Número</th><th>Ordinal</th><th>Número</th><th>Ordinal</th></tr></thead>
  <tbody>
    <tr><td class="num">1st</td><td><span class="en">first</span></td><td class="num">11th</td><td><span class="en">eleventh</span></td></tr>
    <tr><td class="num">2nd</td><td><span class="en">second</span></td><td class="num">12th</td><td><span class="en">twelfth</span></td></tr>
    <tr><td class="num">3rd</td><td><span class="en">third</span></td><td class="num">13th</td><td><span class="en">thirteenth</span></td></tr>
    <tr><td class="num">4th</td><td><span class="en">fourth</span></td><td class="num">20th</td><td><span class="en">twentieth</span></td></tr>
    <tr><td class="num">5th</td><td><span class="en">fifth</span></td><td class="num">21st</td><td><span class="en">twenty-first</span></td></tr>
    <tr><td class="num">6th</td><td><span class="en">sixth</span></td><td class="num">22nd</td><td><span class="en">twenty-second</span></td></tr>
    <tr><td class="num">7th</td><td><span class="en">seventh</span></td><td class="num">23rd</td><td><span class="en">twenty-third</span></td></tr>
    <tr><td class="num">8th</td><td><span class="en">eighth</span></td><td class="num">30th</td><td><span class="en">thirtieth</span></td></tr>
    <tr><td class="num">9th</td><td><span class="en">ninth</span></td><td class="num">31st</td><td><span class="en">thirty-first</span></td></tr>
    <tr><td class="num">10th</td><td><span class="en">tenth</span></td><td class="num">50th</td><td><span class="en">fiftieth</span></td></tr>
    <tr><td class="num">14th</td><td><span class="en">fourteenth</span></td><td class="num">40th</td><td><span class="en">fortieth</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Cómo se forman</div>
  <p>La mayoría: número + <b>th</b> (sixth, tenth). Los irregulares son <b>first, second, third</b>, y cambian un poco <b>fifth, eighth, ninth, twelfth</b>.</p>
  <p>Las decenas cambian la <i>y</i> por <b>ie</b>: twenty → twent<b>ie</b>th, thirty → thirt<b>ie</b>th.</p>
  <p>En los compuestos solo cambia el último: twenty-<b>first</b>, twenty-<b>second</b>.</p>
</div>

<h3>Decir la fecha</h3>
<p>Hay dos formas de decir la misma fecha (SB p.41, ejercicio 6):</p>
<ul class="ex-list">
  <li><span class="en">It's September fifteenth.</span><span class="es">Es 15 de septiembre.</span></li>
  <li><span class="en">It's the fifteenth of September.</span><span class="es">Lo mismo, de la otra forma.</span></li>
</ul>
<p>Se escribe <b>September 15th</b>: el mes primero y el ordinal después.</p>
<div class="note rev"><div class="nt">Repaso · 4A: on + fecha, in + mes</div>
  <ul class="ex-list">
    <li><span class="en">When's your birthday? My birthday's on May 3rd.</span><span class="es">¿Cuándo es tu cumpleaños? Es el 3 de mayo.</span></li>
    <li><span class="en">Christmas is on December 25th.</span><span class="es">La Navidad es el 25 de diciembre.</span></li>
    <li><span class="en">My birthday's in May.</span><span class="es">Mi cumpleaños es en mayo.</span></li>
  </ul>
</div>

<h3>Pronunciación: las fechas</h3>
<p>En SB p.41 (ejercicio 6) escuchas que se dicen fuerte el <b>mes</b> y el <b>número</b>; <i>the</i> y <i>of</i> van suaves.</p>
<ul class="ex-list stress">
  <li><span class="en">It's <b>September</b> <b>fifteenth</b>.</span></li>
  <li><span class="en">It's the <b>first</b> of <b>January</b>.</span></li>
  <li><span class="en">It's <b>December</b> <b>twenty-fifth</b>.</span></li>
</ul>`
});

/* ---------- 5B Hechos y opiniones ---------- */
U.pages.push({
  id: 'u5-opiniones', lesson: '5B', skill: 'Lectura', title: 'Distinguir hechos y opiniones',
  html: `
<p class="lead">En 5B cinco personas dicen qué piensan de los uniformes (SB p.43). La destreza es separar los <b>hechos</b> de las <b>opiniones</b> (cuadro Skill, SB p.42).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Hecho (fact)</th><th>Opinión (opinion)</th></tr></thead>
  <tbody>
    <tr><td>Información verdadera, que se puede comprobar.</td><td>Lo que alguien piensa de algo.</td></tr>
    <tr><td><span class="en">Christmas is on December 25th.</span></td><td><span class="en">I think Christmas is fantastic.</span></td></tr>
  </tbody>
</table></div>
<h3>Cómo se expresa una opinión</h3>
<p>El cuadro Skill da dos pistas:</p>
<ul>
  <li><b>Un verbo:</b> <span class="en">I think (that)…</span> (creo que…), <span class="en">I don't think (that)…</span> (no creo que…), <span class="en">I agree</span> (estoy de acuerdo), <span class="en">I don't agree</span> (no estoy de acuerdo).</li>
  <li><b>Un adjetivo positivo o negativo:</b> <span class="en">good, fun, fantastic</span> · <span class="en">bad, horrible</span>.</li>
</ul>
<div class="note tip"><div class="nt">Truco para encontrarlas</div><p>Si ves <i>I think</i> o un adjetivo como <i>great</i> o <i>terrible</i>, casi seguro es una opinión. Si hay números, fechas, nombres o lugares, casi seguro es un hecho.</p></div>

<h3>Practica: ¿hecho u opinión?</h3>
<div class="reading">
  <div class="rtitle">My school uniform</div>
  <p><span class="en">I'm Lucía, and I'm fifteen.</span> <span class="en">I wear a uniform to school from Monday to Friday.</span> <span class="en">It's a white blouse, a blue skirt, and black shoes.</span> <span class="en">I think it's pretty boring.</span> <span class="en">But my mom says uniforms are a good idea, and I agree.</span> <span class="en">In the morning, I don't need to choose my clothes!</span></p>
</div>
<div class="gloss">
  <span><b>blouse</b> blusa</span>
  <span><b>pretty boring</b> bastante aburrido</span>
  <span><b>a good idea</b> una buena idea</span>
  <span><b>choose</b> elegir</span>
</div>
<div data-sets></div>`,
  sets: [
    { title: '¿Hecho u opinión?', note: 'Decide si cada oración es un hecho o una opinión.', items: [
      { id: 'u5-r1', k: 'mc', q: '"I wear a uniform to school from Monday to Friday."', o: ['Hecho', 'Opinión'], a: 'Hecho', why: 'Es información que se puede comprobar: días y uniforme.' },
      { id: 'u5-r2', k: 'mc', q: '"I think it\'s pretty boring."', o: ['Hecho', 'Opinión'], a: 'Opinión', why: 'I think + boring (adjetivo negativo): es lo que ella piensa.' },
      { id: 'u5-r3', k: 'mc', q: '"It\'s a white blouse, a blue skirt, and black shoes."', o: ['Hecho', 'Opinión'], a: 'Hecho', why: 'Describe cómo es el uniforme, sin opinar.' },
      { id: 'u5-r4', k: 'mc', q: '"Uniforms are a good idea, and I agree."', o: ['Hecho', 'Opinión'], a: 'Opinión', why: 'a good idea e I agree expresan opiniones.' },
      { id: 'u5-r5', k: 'mc', q: 'Does Lucía like her uniform?', o: ['Yes, she loves it.', 'No, she thinks it\'s boring.', 'The text doesn\'t say.'], a: 'No, she thinks it\'s boring.', why: '"I think it\'s pretty boring."' }
    ]}
  ]
});

/* ---------- 5B Adjetivos ---------- */
U.pages.push({
  id: 'u5-adjetivos', lesson: '5B', skill: 'Lectura', title: 'Los adjetivos',
  html: `
<p class="lead">El Text builder de 5B (SB p.42) explica que los adjetivos muchas veces muestran la opinión de alguien, y dónde van en la oración.</p>
<div class="formula"><span class="lbl">Antes del sustantivo</span><span class="f">a</span><span class="op">+</span><span class="f k">adjetivo</span><span class="op">+</span><span class="f">sustantivo</span></div>
<div class="formula"><span class="lbl">Después de be</span><span class="f">sustantivo</span><span class="op">+</span><span class="f">be</span><span class="op">+</span><span class="f k">adjetivo</span></div>
<ul class="ex-list">
  <li><span class="en">We wear a nice uniform.</span><span class="es">Usamos un uniforme bonito.</span></li>
  <li><span class="en">Our uniform is nice.</span><span class="es">Nuestro uniforme es bonito.</span></li>
  <li><span class="en">It's a terrible hat.</span><span class="es">Es un sombrero horrible.</span></li>
  <li><span class="en">The hat's terrible.</span><span class="es">El sombrero es horrible.</span></li>
</ul>
<div class="note err"><div class="nt">El adjetivo va antes</div>
  <div class="pair"><span class="wrong"><span>a uniform great</span></span><span class="right">a great uniform</span></div>
  <div class="pair"><span class="wrong"><span>a shirt blue</span></span><span class="right">a blue shirt</span></div>
  <p>En español decimos "camisa azul". En inglés el adjetivo va <b>antes</b> del sustantivo. Y no cambia en plural: <i>blue shirts</i>, no "blues shirts".</p>
</div>
<h3>Adjetivos de opinión de la lección</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">great</span><span class="es">genial</span></div>
  <div class="vcard"><span class="en">nice</span><span class="es">bonito, agradable</span></div>
  <div class="vcard"><span class="en">fantastic</span><span class="es">fantástico</span></div>
  <div class="vcard"><span class="en">fashionable</span><span class="es">a la moda</span></div>
  <div class="vcard"><span class="en">attractive</span><span class="es">atractivo</span></div>
  <div class="vcard"><span class="en">fun</span><span class="es">divertido</span></div>
  <div class="vcard"><span class="en">OK</span><span class="es">aceptable</span></div>
  <div class="vcard"><span class="en">boring</span><span class="es">aburrido</span></div>
  <div class="vcard"><span class="en">bad</span><span class="es">malo</span></div>
  <div class="vcard"><span class="en">terrible</span><span class="es">horrible, terrible</span></div>
  <div class="vcard"><span class="en">horrible</span><span class="es">horrible</span></div>
</div>
<p>Otros adjetivos del texto: <span class="en">important</span> (importante), <span class="en">necessary</span> (necesario), <span class="en">simple</span> (sencillo), <span class="en">similar</span> (parecido), <span class="en">special</span> (especial), <span class="en">dirty</span> (sucio).</p>`
});

/* ---------- 5C Pasatiempos ---------- */
U.pages.push({
  id: 'u5-pasatiempos', lesson: '5C', skill: 'Vocabulario', title: 'Pasatiempos',
  html: `
<p class="lead">En 5C conoces a personas que ganan dinero con su pasatiempo (SB p.44). Vocabulary practice (SB p.100) te da los pasatiempos, cada uno con su verbo.</p>
<h3>Hacer cosas con las manos</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">make jewelry</span><span class="es">hacer joyas</span></div>
  <div class="vcard"><span class="en">sew</span><span class="es">coser</span></div>
  <div class="vcard"><span class="en">knit</span><span class="es">tejer</span></div>
  <div class="vcard"><span class="en">bake</span><span class="es">hornear (pasteles, galletas)</span></div>
  <div class="vcard"><span class="en">paint</span><span class="es">pintar</span></div>
  <div class="vcard"><span class="en">draw</span><span class="es">dibujar</span></div>
</div>
<h3>Con take, write y collect</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">take photos</span><span class="es">tomar fotos</span></div>
  <div class="vcard"><span class="en">write a blog</span><span class="es">escribir un blog</span></div>
  <div class="vcard"><span class="en">collect stamps</span><span class="es">coleccionar estampillas</span></div>
  <div class="vcard"><span class="en">collect coins</span><span class="es">coleccionar monedas</span></div>
</div>
<h3>Con play, y música</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">play chess</span><span class="es">jugar ajedrez</span></div>
  <div class="vcard"><span class="en">play online games</span><span class="es">jugar en línea</span></div>
  <div class="vcard"><span class="en">play the drums</span><span class="es">tocar la batería</span></div>
  <div class="vcard"><span class="en">sing</span><span class="es">cantar</span></div>
  <div class="vcard"><span class="en">dance</span><span class="es">bailar</span></div>
</div>
<div class="note rev"><div class="nt">Repaso · 2B y 3C</div><p>Igual que antes: <b>play the</b> + instrumento (play the drums, como play the guitar o the violin) y <b>play</b> + juego sin <i>the</i> (play chess).</p></div>
<h3>Hablar de tu pasatiempo</h3>
<ul class="ex-list">
  <li><span class="en">Do you have a hobby?</span><span class="es">¿Tienes un pasatiempo?</span></li>
  <li><span class="en">Yes, I take photos. I love photography.</span><span class="es">Sí, tomo fotos. Me encanta la fotografía.</span></li>
  <li><span class="en">My grandmother knits sweaters for the family.</span><span class="es">Mi abuela teje suéteres para la familia.</span></li>
</ul>`
});

/* ---------- 5C can y can't ---------- */
U.pages.push({
  id: 'u5-can', lesson: '5C', skill: 'Gramática', title: '<i>can</i> y <i>can\'t</i>',
  html: `
<p class="lead"><b>can</b> significa "poder" o "saber hacer". El libro lo usa para tres cosas (SB p.45 y Grammar practice p.85).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Uso</th><th>Ejemplo</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><b>Habilidad</b></td><td><span class="en">My mom can sew.</span></td><td>Mi mamá sabe coser.</td></tr>
    <tr><td><b>Posibilidad</b></td><td><span class="en">You can buy fruit at the market.</span></td><td>Puedes comprar fruta en el mercado.</td></tr>
    <tr><td><b>Permiso</b></td><td><span class="en">You can park here.</span></td><td>Puedes estacionarte aquí.</td></tr>
  </tbody>
</table></div>

<h3>La forma</h3>
<div class="formula"><span class="lbl">Afirmativo</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">can</span><span class="op">+</span><span class="f">verbo base</span></div>
<div class="formula"><span class="lbl">Negativo</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">can't</span><span class="op">+</span><span class="f">verbo base</span></div>
<div class="formula"><span class="lbl">Pregunta</span><span class="f k">Can</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo base</span><span class="op">?</span></div>
<ul class="ex-list">
  <li><span class="en">I can speak Spanish, but I can't speak Italian.</span><span class="es">Sé hablar español, pero no italiano.</span></li>
  <li><span class="en">Can you dance? Yes, I can. / No, I can't.</span><span class="es">¿Sabes bailar? Sí. / No.</span></li>
  <li><span class="en">Can I pay with a credit card?</span><span class="es">¿Puedo pagar con tarjeta de crédito?</span></li>
</ul>
<div class="note imp"><div class="nt">Tres reglas del libro (SB p.45, ejercicio 4)</div>
  <p><b>1.</b> Después de <i>can</i> va el verbo base, <b>sin to</b>.</p>
  <p><b>2.</b> <i>can</i> es igual con todas las personas: <b>she can</b>, nunca "she cans".</p>
  <p><b>3.</b> El negativo es <b>can't</b>. La forma completa, <i>cannot</i>, casi no se usa.</p>
</div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>She cans swim.</span></span><span class="right">She can swim.</span></div>
  <div class="pair"><span class="wrong"><span>I can to cook.</span></span><span class="right">I can cook.</span></div>
  <div class="pair"><span class="wrong"><span>I don't can drive.</span></span><span class="right">I can't drive.</span></div>
  <div class="pair"><span class="wrong"><span>Do you can play chess?</span></span><span class="right">Can you play chess?</span></div>
  <div class="pair"><span class="wrong"><span>He can plays the drums.</span></span><span class="right">He can play the drums.</span></div>
</div>
<div class="note rev"><div class="nt">Ya lo usaste</div><p>En 3D: <span class="en">Can we go at 6:30?</span> En 4D: <span class="en">In the second photo, you can see…</span> Ahora sabes por qué: es <i>can</i> + verbo base.</p></div>`
});

/* ---------- 5C Pronunciación can / can't ---------- */
U.pages.push({
  id: 'u5-pron-can', lesson: '5C', skill: 'Pronunciación', title: 'Cómo suenan <i>can</i> y <i>can\'t</i>',
  html: `
<p class="lead">En SB p.45 (ejercicio 5) escuchas que <b>can</b> y <b>can't</b> suenan distinto. Es importante, porque la <i>t</i> de <i>can't</i> casi no se oye.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma</th><th>Cómo suena</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>can</b> en una oración</td><td>débil, rápido: /kən/, casi "kn"</td><td><span class="en">I can swim.</span></td></tr>
    <tr><td><b>can't</b></td><td>fuerte, con la vocal larga: /kænt/</td><td><span class="en">I can't swim.</span></td></tr>
    <tr><td><b>can</b> en respuesta corta</td><td>fuerte: /kæn/</td><td><span class="en">Yes, I can.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Cómo distinguirlos al escuchar</div><p>Si <i>can</i> pasa rápido y el verbo que sigue suena fuerte, es afirmativo. Si la palabra suena fuerte y larga ("kaaant"), es negativo.</p></div>
<h3>Escucha y repite</h3>
<ul class="ex-list">
  <li><span class="en">My dad can bake great cakes.</span><span class="es">Mi papá sabe hornear pasteles buenísimos.</span></li>
  <li><span class="en">I can't knit.</span><span class="es">No sé tejer.</span></li>
  <li><span class="en">Can you sing? Yes, I can.</span><span class="es">¿Sabes cantar? Sí.</span></li>
  <li><span class="en">She can draw, but she can't paint.</span><span class="es">Sabe dibujar, pero no sabe pintar.</span></li>
</ul>`
});

/* ---------- 5D Comprar ropa ---------- */
U.pages.push({
  id: 'u5-tienda', lesson: '5D', skill: 'Habla', title: 'Comprar ropa',
  html: `
<p class="lead">En 5D, Simon, Kate y Jack buscan ropa para un evento especial (SB p.46). El cuadro Conversation builder (SB p.47) te da las frases para comprar.</p>

<h3>Pedir información</h3>
<ul class="ex-list">
  <li><span class="en">Do you have this shirt in blue?</span><span class="es">¿Tiene esta camisa en azul?</span></li>
  <li><span class="en">Do you have these jeans in a size 32?</span><span class="es">¿Tiene estos jeans en talla 32?</span></li>
  <li><span class="en">Do you have this jacket in a medium?</span><span class="es">¿Tiene esta chaqueta en mediana?</span></li>
  <li><span class="en">What colors are there?</span><span class="es">¿Qué colores hay?</span></li>
  <li><span class="en">Do you sell pajamas?</span><span class="es">¿Venden pijamas?</span></li>
  <li><span class="en">Where are the men's dressing rooms, please?</span><span class="es">¿Dónde están los probadores de hombres, por favor?</span></li>
  <li><span class="en">How much is it? How much are they?</span><span class="es">¿Cuánto cuesta? ¿Cuánto cuestan?</span></li>
</ul>
<h3>Pedir permiso (con can, de 5C)</h3>
<ul class="ex-list">
  <li><span class="en">Can I try this jacket on, please?</span><span class="es">¿Me puedo probar esta chaqueta, por favor?</span></li>
  <li><span class="en">Can I pay with cash?</span><span class="es">¿Puedo pagar en efectivo?</span></li>
  <li><span class="en">Can I pay by credit card?</span><span class="es">¿Puedo pagar con tarjeta de crédito?</span></li>
</ul>
<div class="gloss">
  <span><b>size</b> talla</span>
  <span><b>small · medium · large</b> pequeña · mediana · grande</span>
  <span><b>changing rooms / dressing rooms</b> probadores</span>
  <span><b>try on</b> probarse</span>
  <span><b>cash</b> efectivo</span>
  <span><b>credit card</b> tarjeta de crédito</span>
</div>

<h3>this, that, these, those</h3>
<p>El Conversation builder los usa para señalar la ropa:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Cerca (aquí)</th><th>Lejos (allá)</th></tr></thead>
  <tbody>
    <tr><td><b>Singular</b></td><td><span class="en">I like this shirt.</span><span class="es">Me gusta esta camisa.</span></td><td><span class="en">I like that shirt.</span><span class="es">Me gusta esa camisa.</span></td></tr>
    <tr><td><b>Plural</b></td><td><span class="en">I like these shirts.</span><span class="es">Me gustan estas camisas.</span></td><td><span class="en">I like those shirts.</span><span class="es">Me gustan esas camisas.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">is o are</div><p>Con lo plural, todo va en plural: <span class="en">How much are these jeans?</span> <span class="en">They're $30.</span> Recuerda que <i>jeans, pants</i> y <i>shorts</i> son plurales.</p></div>

<h3>Precios</h3>
<ul class="ex-list">
  <li><span class="en" data-say="It's nineteen ninety-nine.">It's $19.99.</span><span class="es">Se dice "nineteen ninety-nine".</span></li>
  <li><span class="en" data-say="They're forty dollars.">They're $40.</span><span class="es">Se dice "forty dollars".</span></li>
</ul>

<h3>Dónde compras</h3>
<p>En SB p.46 (ejercicio 1) el libro pregunta dónde te gusta comprar:</p>
<div class="vgrid">
  <div class="vcard"><span class="en">department store</span><span class="es">tienda departamental</span></div>
  <div class="vcard"><span class="en">supermarket</span><span class="es">supermercado</span></div>
  <div class="vcard"><span class="en">market</span><span class="es">mercado</span></div>
  <div class="vcard"><span class="en">local store</span><span class="es">tienda del barrio</span></div>
  <div class="vcard"><span class="en">shopping mall</span><span class="es">centro comercial</span></div>
  <div class="vcard"><span class="en">online</span><span class="es">en línea, por internet</span></div>
</div>`
});

/* ---------- 5D Ofrecer ayuda ---------- */
U.pages.push({
  id: 'u5-ayuda', lesson: '5D', skill: 'Habla', title: 'Ofrecer ayuda',
  html: `
<p class="lead">El cuadro Skill de 5D (SB p.47) enseña a ofrecer ayuda, como hace un vendedor en una tienda.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Frase</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>Preguntar si necesita ayuda</td><td><span class="en">Are you all right?</span><br><span class="en">Do you need any help?</span></td><td>¿Está bien? · ¿Necesita ayuda?</td></tr>
    <tr><td>Preguntar si puedes ayudar</td><td><span class="en">Can I help you?</span></td><td>¿Le puedo ayudar?</td></tr>
    <tr><td>Decir qué vas a hacer</td><td><span class="en">Just a minute. I'll check.</span></td><td>Un momento. Lo reviso.</td></tr>
    <tr><td></td><td><span class="en">I'll show you where they are.</span></td><td>Le muestro dónde están.</td></tr>
    <tr><td></td><td><span class="en">Let me ask someone.</span></td><td>Déjeme preguntarle a alguien.</td></tr>
    <tr><td></td><td><span class="en">I'll be right back.</span></td><td>Ya regreso.</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">I'll</div><p>En estas frases, <b>I'll</b> (= I will) dice lo que vas a hacer en este momento para ayudar. Apréndelas como frases fijas.</p></div>

<h3>Conversación modelo</h3>
<div class="dialog" data-dlg="dlg-u5-tienda">
  <div class="dl"><span class="who">Salesclerk</span><span class="says"><span class="en">Hello. Can I help you?</span><span class="es">Hola. ¿Le puedo ayudar?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes, please. Do you have this jacket in a large?</span><span class="es">Sí, por favor. ¿Tiene esta chaqueta en grande?</span></span></div>
  <div class="dl"><span class="who">Salesclerk</span><span class="says"><span class="en">Just a minute. I'll check.</span><span class="es">Un momento. Lo reviso.</span></span></div>
  <div class="dl"><span class="who">Salesclerk</span><span class="says"><span class="en">Yes, here you are.</span><span class="es">Sí, aquí tiene.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Thanks. What colors are there?</span><span class="es">Gracias. ¿Qué colores hay?</span></span></div>
  <div class="dl"><span class="who">Salesclerk</span><span class="says"><span class="en">We have it in black, blue, and green.</span><span class="es">La tenemos en negro, azul y verde.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Can I try the blue one on, please?</span><span class="es">¿Me puedo probar la azul, por favor?</span></span></div>
  <div class="dl"><span class="who">Salesclerk</span><span class="says"><span class="en">Of course. I'll show you where the dressing rooms are.</span><span class="es">Claro. Le muestro dónde están los probadores.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Thank you. How much is it?</span><span class="es">Gracias. ¿Cuánto cuesta?</span></span></div>
  <div class="dl"><span class="who">Salesclerk</span><span class="says"><span class="en" data-say="It's forty-five dollars.">It's $45.</span><span class="es">Cuesta 45 dólares.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Great. Can I pay by credit card?</span><span class="es">Perfecto. ¿Puedo pagar con tarjeta de crédito?</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-u5-tienda">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'u5-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos en una sola tabla.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">5A</span><span class="lt"><b>¿Qué llevan hoy?</b><span>Escribe sobre personas que ves seguido (en clase, en el trabajo o en casa): qué ropa llevan normalmente y qué llevan hoy.</span></span><span class="lp">SB p.41</span></div>
  <div class="lesson"><span class="lc">5B</span><span class="lt"><b>Diseña un uniforme</b><span>Elige una profesión y describe un uniforme ideal para hombres y para mujeres.</span></span><span class="lp">SB p.43</span></div>
  <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Tu pasatiempo favorito</b><span>¿Cuándo lo haces? ¿Con otras personas? ¿Puedes ganar dinero con él?</span></span><span class="lp">SB p.45</span></div>
  <div class="lesson"><span class="lc">5D</span><span class="lt"><b>En la tienda</b><span>Escribe una conversación entre un cliente y un vendedor en una tienda de ropa.</span></span><span class="lp">SB p.47</span></div>
</div>

<h3>Verbos nuevos de la Unidad 5</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>he / she / it</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">celebrate</span></td><td>celebrates</td><td>celebrar</td></tr>
    <tr><td><span class="en">sew</span></td><td>sews</td><td>coser</td></tr>
    <tr><td><span class="en">knit</span></td><td>knits</td><td>tejer</td></tr>
    <tr><td><span class="en">bake</span></td><td>bakes</td><td>hornear</td></tr>
    <tr><td><span class="en">paint</span></td><td>paints</td><td>pintar</td></tr>
    <tr><td><span class="en">draw</span></td><td>draws</td><td>dibujar</td></tr>
    <tr><td><span class="en">collect</span></td><td>collects</td><td>coleccionar</td></tr>
    <tr><td><span class="en">earn</span></td><td>earns</td><td>ganar (dinero)</td></tr>
    <tr><td><span class="en">try on</span></td><td>tries on</td><td>probarse (ropa)</td></tr>
    <tr><td><span class="en">pay</span></td><td>pays</td><td>pagar</td></tr>
    <tr><td><span class="en">need</span></td><td>needs</td><td>necesitar</td></tr>
    <tr><td><span class="en">show</span></td><td>shows</td><td>mostrar</td></tr>
    <tr><td><span class="en">think</span></td><td>thinks</td><td>pensar, creer</td></tr>
    <tr><td><span class="en">agree</span></td><td>agrees</td><td>estar de acuerdo</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">can no está en la tabla</div><p><i>can</i> no lleva -s ni -ing: es igual con todas las personas (5C).</p></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u5-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: los dos presentes y can',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. ¿Presente simple o continuo?', items: [
      { id: 'u5-g01', k: 'mc', q: 'I usually ___ jeans, but today I\'m wearing a suit.', o: ['wear', 'am wearing', 'wears'], a: 'wear', why: 'usually = rutina: presente simple.' },
      { id: 'u5-g02', k: 'mc', q: 'Look! ___', o: ['It rains.', "It's raining.", 'It rain.'], a: "It's raining.", why: 'Look! = está pasando ahora: presente continuo.' },
      { id: 'u5-g03', k: 'mc', q: 'My brother ___ in Quetzaltenango. He works there.', o: ['lives', 'is living', 'live'], a: 'lives', why: 'Es un hecho permanente: presente simple.' },
      { id: 'u5-g04', k: 'mc', q: 'We ___ at my aunt\'s house this week.', o: ['stay', 'are staying', 'stays'], a: 'are staying', why: 'this week = algo temporal: presente continuo.' },
      { id: 'u5-g05', k: 'blank', q: 'What ___ you doing right now?', a: ['are'], why: 'right now: presente continuo. What are you doing?' },
      { id: 'u5-g06', k: 'blank', q: 'She ___ (not / drink) coffee very often.', a: ["doesn't drink", 'does not drink'], why: 'very often = frecuencia: presente simple.' },
      { id: 'u5-g07', k: 'blank', q: 'Be quiet! The baby ___ (sleep).', a: ['is sleeping', "'s sleeping"], why: 'Está pasando ahora: is sleeping.' }
    ]},
    { title: 'B. Verbos de estado', items: [
      { id: 'u5-g08', k: 'mc', instr: '¿Cuál es correcta?', o: ["Sorry, I don't understand.", "Sorry, I'm not understanding."], a: "Sorry, I don't understand.", why: 'understand es un verbo de estado: no va con -ing.' },
      { id: 'u5-g09', k: 'mc', instr: '¿Cuál es correcta?', o: ["I'm having a new jacket.", 'I have a new jacket.'], a: 'I have a new jacket.', why: 'have = tener algo: no va con -ing.' },
      { id: 'u5-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ['We want a new car.', "We're wanting a new car."], a: 'We want a new car.', why: 'want es un verbo de estado.' },
      { id: 'u5-g11', k: 'mc', instr: '¿Cuál es correcta?', o: ["We're having lunch now.", 'We have lunch now.'], a: "We're having lunch now.", why: 'Aquí have es una acción (almorzar) y pasa ahora: sí va con -ing.' }
    ]},
    { title: 'C. can y can\'t', items: [
      { id: 'u5-g12', k: 'mc', instr: '¿Cuál es correcta?', o: ['She can swim.', 'She cans swim.', 'She can swims.'], a: 'She can swim.', why: 'can no cambia y el verbo va en forma base.' },
      { id: 'u5-g13', k: 'mc', instr: '¿Cuál es correcta?', o: ['I can cook.', 'I can to cook.', 'I can cooking.'], a: 'I can cook.', why: 'Después de can, verbo base sin to.' },
      { id: 'u5-g14', k: 'write', instr: 'Escribe en negativo:', q: 'My dad can dance.', a: ["My dad can't dance", 'My dad cannot dance'], show: "My dad can't dance.", why: 'Negativo: can\'t + verbo base.' },
      { id: 'u5-g15', k: 'write', instr: 'Escribe la pregunta:', q: 'you / play / the drums', a: ['Can you play the drums'], show: 'Can you play the drums?', why: 'Can + sujeto + verbo base.' },
      { id: 'u5-g16', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Can your sister sew? (Sí)', a: ['Yes, she can'], show: 'Yes, she can.', why: 'Yes + sujeto + can.' },
      { id: 'u5-g17', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Can I park here? (No)', a: ["No, you can't", 'No, you cannot'], show: "No, you can't.", why: 'Si preguntan "Can I…?", respondes con you: No, you can\'t.' },
      { id: 'u5-g18', k: 'mc', q: '"Puedes pagar con tarjeta." Este can es de…', o: ['habilidad', 'posibilidad o permiso', 'pasado'], a: 'posibilidad o permiso', why: 'Dice lo que se puede o se permite hacer, no una habilidad.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario y destrezas ---------- */
U.pages.push({
  id: 'u5-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: ropa, fechas, pasatiempos y compras',
  html: `<p class="lead">Vocabulario de la unidad, adjetivos y las frases para comprar. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. La ropa', items: [
      { id: 'u5-v01', k: 'write', instr: 'Traduce al inglés:', q: 'falda', a: ['skirt', 'a skirt'], why: 'falda = skirt.' },
      { id: 'u5-v02', k: 'write', instr: 'Traduce al inglés:', q: 'zapatos tenis', a: ['sneakers'], why: 'tenis = sneakers.' },
      { id: 'u5-v03', k: 'write', instr: 'Traduce al inglés:', q: 'bufanda', a: ['scarf', 'a scarf'], why: 'bufanda = scarf.' },
      { id: 'u5-v04', k: 'mc', q: 'My new jeans ___ blue.', o: ['are', 'is'], a: 'are', why: 'jeans es plural: are.' },
      { id: 'u5-v05', k: 'mc', q: 'Men often wear a ___ with a suit.', o: ['tie', 'skirt', 'bracelet'], a: 'tie', why: 'Con traje se usa corbata: tie.' }
    ]},
    { title: 'B. Ordinales y fechas', items: [
      { id: 'u5-v06', k: 'write', instr: 'Escribe el ordinal en palabras:', q: '3rd', a: ['third'], why: '3rd = third (irregular).' },
      { id: 'u5-v07', k: 'write', instr: 'Escribe el ordinal en palabras:', q: '12th', a: ['twelfth'], why: '12th = twelfth: twelve cambia ve por f.' },
      { id: 'u5-v08', k: 'write', instr: 'Escribe el ordinal en palabras:', q: '20th', a: ['twentieth'], why: 'twenty → twentieth (la y cambia a ie).' },
      { id: 'u5-v09', k: 'listen', instr: 'Escucha la fecha y escríbela con número y mes en inglés (por ejemplo: May 3).', say: "It's the twenty-second of October.", a: ['October 22', 'October 22nd', '22 October', 'October twenty-second'], show: 'October 22nd', why: 'the twenty-second of October = October 22nd.' },
      { id: 'u5-v10', k: 'mc', q: 'My birthday is ___ June 4th.', o: ['on', 'in', 'at'], a: 'on', why: 'Con una fecha (día): on.' }
    ]},
    { title: 'C. Opiniones y adjetivos', items: [
      { id: 'u5-v11', k: 'mc', instr: '¿Cuál es una opinión?', o: ['I think this dress is beautiful.', 'This dress is $30.', 'The store opens at 9 a.m.'], a: 'I think this dress is beautiful.', why: 'I think + adjetivo: opinión.' },
      { id: 'u5-v12', k: 'mc', instr: '¿Cuál es correcta?', o: ['She has a red dress.', 'She has a dress red.', 'She has a reds dress.'], a: 'She has a red dress.', why: 'El adjetivo va antes del sustantivo.' },
      { id: 'u5-v13', k: 'mc', instr: '"No estoy de acuerdo."', o: ["I don't agree.", "I'm not agree.", "I no agree."], a: "I don't agree.", why: 'agree es un verbo: I don\'t agree.' }
    ]},
    { title: 'D. Pasatiempos', items: [
      { id: 'u5-v14', k: 'mc', q: 'My sister ___ photos of animals.', o: ['takes', 'makes', 'does'], a: 'takes', why: 'take photos.' },
      { id: 'u5-v15', k: 'mc', q: 'I collect ___.', o: ['coins', 'chess', 'the drums'], a: 'coins', why: 'collect stamps, collect coins.' },
      { id: 'u5-v16', k: 'mc', q: 'He plays ___ drums in a band.', o: ['the', 'a', '(nada)'], a: 'the', why: 'play the + instrumento.' },
      { id: 'u5-v17', k: 'write', instr: 'Traduce al inglés:', q: 'tejer', a: ['knit', 'to knit'], why: 'tejer = knit.' }
    ]},
    { title: 'E. En la tienda', items: [
      { id: 'u5-v18', k: 'mc', q: 'Can I try this jacket ___, please?', o: ['on', 'in', 'at'], a: 'on', why: 'try on = probarse.' },
      { id: 'u5-v19', k: 'mc', q: 'How much ___ these shoes?', o: ['is', 'are'], a: 'are', why: 'these shoes es plural: are.' },
      { id: 'u5-v20', k: 'mc', q: 'I like ___ shirts over there.', o: ['those', 'these', 'this'], a: 'those', why: 'Plural y lejos (over there): those.' },
      { id: 'u5-v21', k: 'mc', instr: 'Un vendedor quiere ofrecer ayuda. Dice…', o: ['Can I help you?', 'What do you want?', 'Help you?'], a: 'Can I help you?', why: 'Can I help you? es la frase del cuadro Skill.' },
      { id: 'u5-v22', k: 'mc', instr: 'El vendedor no sabe la respuesta. Dice…', o: ['Let me ask someone.', "I don't know.", 'No.'], a: 'Let me ask someone.', why: 'Let me ask someone = déjeme preguntarle a alguien.' },
      { id: 'u5-v23', k: 'listen', instr: 'Escucha el precio y escríbelo con números (por ejemplo: 25.50).', say: "They're thirty-nine ninety-nine.", a: ['39.99', '$39.99'], show: '$39.99', why: 'thirty-nine ninety-nine = $39.99.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5A ---------- */
U.pages.push({
 "id": "u5-ewb-5a",
 "lesson": "eWorkbook",
 "skill": "5A · Language",
 "title": "Como en tu eWorkbook: 5A",
 "html": "<p class=\"lead\">Las mismas actividades de tu plataforma (<i>Level 1 eWorkbook</i>, Unit 5), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Cada actividad que ya hiciste dice tu nota (primer intento / último).</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: ¿simple o continuo?",
   "note": "Como en la plataforma: elige la forma correcta. Tu nota en la plataforma: 75% / -.",
   "items": [
    {
     "id": "u5-ew001",
     "k": "mc",
     "keepOrder": true,
     "q": "Carla is Mexican. She ___ Mexico.",
     "o": [
      "comes from",
      "is coming from"
     ],
     "a": "comes from",
     "why": "Un dato fijo: presente simple."
    },
    {
     "id": "u5-ew002",
     "k": "mc",
     "keepOrder": true,
     "q": "My uncle ___ in a bank. He loves his job.",
     "o": [
      "is working",
      "works"
     ],
     "a": "works",
     "why": "Rutina: presente simple."
    },
    {
     "id": "u5-ew003",
     "k": "mc",
     "keepOrder": true,
     "q": "Shh! The baby ___.",
     "o": [
      "is sleeping",
      "sleeps"
     ],
     "a": "is sleeping",
     "why": "Ahora mismo: continuo."
    },
    {
     "id": "u5-ew004",
     "k": "mc",
     "keepOrder": true,
     "q": "I ___ this song. It's great!",
     "o": [
      "am liking",
      "like"
     ],
     "a": "like",
     "why": "like es de estado: no va en continuo."
    },
    {
     "id": "u5-ew005",
     "k": "mc",
     "keepOrder": true,
     "q": "Today Ana ___ a dress. She usually wears jeans.",
     "o": [
      "is wearing",
      "wears"
     ],
     "a": "is wearing",
     "why": "Hoy: continuo."
    },
    {
     "id": "u5-ew006",
     "k": "mc",
     "keepOrder": true,
     "q": "We ___ to the beach every summer.",
     "o": [
      "are going",
      "go"
     ],
     "a": "go",
     "why": "Costumbre: presente simple."
    },
    {
     "id": "u5-ew007",
     "k": "mc",
     "keepOrder": true,
     "q": "\"What are you doing?\" \"I ___ my homework.\"",
     "o": [
      "'m doing",
      "do"
     ],
     "a": "'m doing",
     "why": "Ahora: continuo."
    },
    {
     "id": "u5-ew008",
     "k": "mc",
     "keepOrder": true,
     "q": "Do you ___ the answer?",
     "o": [
      "know",
      "knowing"
     ],
     "a": "know",
     "why": "know es de estado."
    }
   ]
  },
  {
   "title": "2 · Grammar: en la fiesta",
   "note": "Como en la plataforma: completa con el presente simple o continuo del verbo entre paréntesis. Tu nota en la plataforma: 0% / -.",
   "items": [
    {
     "id": "u5-ew009",
     "k": "blank",
     "q": "Hi! I'm Andy. ___ (you / have) a good time?",
     "a": [
      "Are you having"
     ],
     "why": "Ahora mismo, en la fiesta: continuo."
    },
    {
     "id": "u5-ew010",
     "k": "blank",
     "q": "Hi! Where ___ (you / come from)?",
     "a": [
      "do you come from"
     ],
     "why": "Dato fijo: simple."
    },
    {
     "id": "u5-ew011",
     "k": "blank",
     "q": "I ___ (come) from Antigua.",
     "a": [
      "come"
     ],
     "why": "Dato fijo."
    },
    {
     "id": "u5-ew012",
     "k": "blank",
     "q": "What ___ (you / do)? Are you a student?",
     "a": [
      "do you do"
     ],
     "why": "¿A qué te dedicas? simple."
    },
    {
     "id": "u5-ew013",
     "k": "blank",
     "q": "Yes, I ___ (study) tourism.",
     "a": [
      "study"
     ],
     "why": "Rutina."
    },
    {
     "id": "u5-ew014",
     "k": "blank",
     "q": "Look at Pedro! He ___ (dance) with Ana.",
     "a": [
      "is dancing",
      "'s dancing"
     ],
     "show": "is dancing",
     "why": "Ahora: continuo."
    },
    {
     "id": "u5-ew015",
     "k": "blank",
     "q": "He ___ (not / usually / dance). He's very shy.",
     "a": [
      "doesn't usually dance",
      "does not usually dance"
     ],
     "show": "doesn't usually dance",
     "why": "Costumbre: simple."
    },
    {
     "id": "u5-ew016",
     "k": "blank",
     "q": "I ___ (love) this music!",
     "a": [
      "love"
     ],
     "why": "love: estado."
    },
    {
     "id": "u5-ew017",
     "k": "blank",
     "q": "My sister ___ (wear) my new shoes tonight!",
     "a": [
      "is wearing",
      "'s wearing"
     ],
     "show": "is wearing",
     "why": "Esta noche: continuo."
    },
    {
     "id": "u5-ew018",
     "k": "blank",
     "q": "She always ___ (take) my things!",
     "a": [
      "takes"
     ],
     "why": "always: simple."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: las fechas",
   "note": "En la plataforma subrayas las palabras con acento en las fechas. Aquí escucha y elige la fecha que oyes. Después repite. Tu nota en la plataforma: 50% / -.",
   "items": [
    {
     "id": "u5-ew019",
     "k": "mc",
     "keepOrder": true,
     "say": "My birthday is on March third.",
     "q": "My birthday is on ___.",
     "o": [
      "March third",
      "March thirteenth",
      "May third"
     ],
     "a": "March third",
     "why": "third = 3rd."
    },
    {
     "id": "u5-ew020",
     "k": "mc",
     "keepOrder": true,
     "say": "The party is on July twenty-first.",
     "q": "The party is on ___.",
     "o": [
      "July twenty-first",
      "June twenty-first",
      "July twenty-third"
     ],
     "a": "July twenty-first",
     "why": "21st = twenty-first."
    },
    {
     "id": "u5-ew021",
     "k": "mc",
     "keepOrder": true,
     "say": "School starts on January fifteenth.",
     "q": "School starts on ___.",
     "o": [
      "January fifteenth",
      "January fifth",
      "June fifteenth"
     ],
     "a": "January fifteenth",
     "why": "fifteenth = 15th."
    },
    {
     "id": "u5-ew022",
     "k": "mc",
     "keepOrder": true,
     "say": "Independence Day is on September fifteenth.",
     "q": "Independence Day is on ___.",
     "o": [
      "September fifteenth",
      "September fifth",
      "December fifteenth"
     ],
     "a": "September fifteenth",
     "why": "El 15 de septiembre."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: la ropa",
   "note": "Como en la plataforma: une cada definición con la ropa. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew023",
     "k": "match",
     "pairs": [
      [
       "You wear these at the beach. They are short pants.",
       "shorts"
      ],
      [
       "This keeps your neck warm.",
       "scarf"
      ],
      [
       "You wear these on your feet before your shoes.",
       "socks"
      ]
     ],
     "why": "shorts, scarf, socks."
    },
    {
     "id": "u5-ew024",
     "k": "match",
     "pairs": [
      [
       "Men wear this with a shirt and a suit.",
       "tie"
      ],
      [
       "You wear this to sleep.",
       "pajamas"
      ],
      [
       "You wear this over your clothes when it's very cold.",
       "coat"
      ]
     ],
     "why": "tie, pajamas, coat."
    },
    {
     "id": "u5-ew025",
     "k": "match",
     "pairs": [
      [
       "You wear these to run or play sports.",
       "sneakers"
      ],
      [
       "You wear this around your pants.",
       "belt"
      ]
     ],
     "why": "sneakers, belt."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: los ordinales",
   "note": "Como en la plataforma: escribe el número ordinal en palabras. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew026",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "2nd",
     "a": [
      "second"
     ],
     "show": "second.",
     "why": "second."
    },
    {
     "id": "u5-ew027",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "5th",
     "a": [
      "fifth"
     ],
     "show": "fifth.",
     "why": "fifth."
    },
    {
     "id": "u5-ew028",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "1st",
     "a": [
      "first"
     ],
     "show": "first.",
     "why": "first."
    },
    {
     "id": "u5-ew029",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "9th",
     "a": [
      "ninth"
     ],
     "show": "ninth.",
     "why": "ninth (sin e)."
    },
    {
     "id": "u5-ew030",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "12th",
     "a": [
      "twelfth"
     ],
     "show": "twelfth.",
     "why": "twelfth."
    },
    {
     "id": "u5-ew031",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "20th",
     "a": [
      "twentieth"
     ],
     "show": "twentieth.",
     "why": "twentieth."
    },
    {
     "id": "u5-ew032",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "3rd",
     "a": [
      "third"
     ],
     "show": "third.",
     "why": "third."
    },
    {
     "id": "u5-ew033",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "31st",
     "a": [
      "thirty-first",
      "thirty first"
     ],
     "show": "thirty-first.",
     "why": "thirty-first."
    },
    {
     "id": "u5-ew034",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "8th",
     "a": [
      "eighth"
     ],
     "show": "eighth.",
     "why": "eighth."
    },
    {
     "id": "u5-ew035",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "22nd",
     "a": [
      "twenty-second",
      "twenty second"
     ],
     "show": "twenty-second.",
     "why": "twenty-second."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 5B ---------- */
U.pages.push({
 "id": "u5-ewb-5b",
 "lesson": "eWorkbook",
 "skill": "5B · Skills",
 "title": "Como en tu eWorkbook: 5B",
 "html": "<p class=\"lead\">Sofía escribe sobre ropa en su blog. Busca hechos y opiniones.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">Sofía's style blog</div>\n  <p><span class=\"en\" data-n=\"A\">Today I'm wearing my favorite red dress. I think it's beautiful, and it's very comfortable, too.</span><span class=\"en\" data-n=\"B\">These are my new boots. They're from a store in Zone 4. They cost Q300.</span><span class=\"en\" data-n=\"C\">My brother hates shopping, but he loves his old blue jacket. I think it's terrible!</span><span class=\"en\" data-n=\"D\">Look at my grandmother's scarf. It's from Chichicastenango, and it's fantastic.</span><span class=\"en\" data-n=\"E\">It's raining today, so I'm wearing my yellow raincoat. It's a little big, but I love it.</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: ¿qué párrafo?",
   "note": "En la plataforma unes párrafos con fotos. Aquí elige el párrafo que habla de cada cosa. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew036",
     "k": "mc",
     "keepOrder": true,
     "q": "a red dress",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "A",
     "why": "Párrafo A."
    },
    {
     "id": "u5-ew037",
     "k": "mc",
     "keepOrder": true,
     "q": "a yellow raincoat",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "E",
     "why": "Párrafo E."
    },
    {
     "id": "u5-ew038",
     "k": "mc",
     "keepOrder": true,
     "q": "new boots",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "B",
     "why": "Párrafo B."
    },
    {
     "id": "u5-ew039",
     "k": "mc",
     "keepOrder": true,
     "q": "a grandmother's scarf",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "D",
     "why": "Párrafo D."
    },
    {
     "id": "u5-ew040",
     "k": "mc",
     "keepOrder": true,
     "q": "an old blue jacket",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "a": "C",
     "why": "Párrafo C."
    }
   ]
  },
  {
   "title": "2 · Reading: los adjetivos",
   "note": "Como en la plataforma: ordena las letras para escribir el adjetivo. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew041",
     "k": "blank",
     "q": "TIFUBALUE → ___",
     "a": [
      "beautiful"
     ],
     "why": "beautiful = hermoso."
    },
    {
     "id": "u5-ew042",
     "k": "blank",
     "q": "BLEERRIT → ___",
     "a": [
      "terrible"
     ],
     "why": "terrible."
    },
    {
     "id": "u5-ew043",
     "k": "blank",
     "q": "TFANSATIC → ___",
     "a": [
      "fantastic"
     ],
     "why": "fantastic."
    },
    {
     "id": "u5-ew044",
     "k": "blank",
     "q": "BLEFORTCOMA → ___",
     "a": [
      "comfortable"
     ],
     "why": "comfortable = cómodo."
    },
    {
     "id": "u5-ew045",
     "k": "blank",
     "q": "CENI → ___",
     "a": [
      "nice"
     ],
     "why": "nice = bonito, agradable."
    },
    {
     "id": "u5-ew046",
     "k": "blank",
     "q": "LUGY → ___",
     "a": [
      "ugly"
     ],
     "why": "ugly = feo."
    }
   ]
  },
  {
   "title": "3 · Reading: ¿opinión o hecho?",
   "note": "Como en la plataforma: ¿es una opinión o un hecho? Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew047",
     "k": "mc",
     "keepOrder": true,
     "q": "Shopping for clothes is boring.",
     "o": [
      "Opinion",
      "Fact"
     ],
     "a": "Opinion",
     "why": "boring es una opinión."
    },
    {
     "id": "u5-ew048",
     "k": "mc",
     "keepOrder": true,
     "q": "The boots cost Q300.",
     "o": [
      "Opinion",
      "Fact"
     ],
     "a": "Fact",
     "why": "Un precio es un hecho."
    },
    {
     "id": "u5-ew049",
     "k": "mc",
     "keepOrder": true,
     "q": "This dress is beautiful.",
     "o": [
      "Opinion",
      "Fact"
     ],
     "a": "Opinion",
     "why": "beautiful es una opinión."
    },
    {
     "id": "u5-ew050",
     "k": "mc",
     "keepOrder": true,
     "q": "The scarf is from Chichicastenango.",
     "o": [
      "Opinion",
      "Fact"
     ],
     "a": "Fact",
     "why": "Un lugar es un hecho."
    },
    {
     "id": "u5-ew051",
     "k": "mc",
     "keepOrder": true,
     "q": "My brother's jacket is terrible.",
     "o": [
      "Opinion",
      "Fact"
     ],
     "a": "Opinion",
     "why": "terrible es una opinión."
    },
    {
     "id": "u5-ew052",
     "k": "mc",
     "keepOrder": true,
     "q": "It's raining today.",
     "o": [
      "Opinion",
      "Fact"
     ],
     "a": "Fact",
     "why": "El clima de hoy es un hecho."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 5C ---------- */
U.pages.push({
 "id": "u5-ewb-5c",
 "lesson": "eWorkbook",
 "skill": "5C · Language",
 "title": "Como en tu eWorkbook: 5C",
 "html": "<p class=\"lead\"><i>can / can't</i> y los pasatiempos, como en tu plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: can o can't",
   "note": "Como en la plataforma: elige can o can't. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew053",
     "k": "mc",
     "keepOrder": true,
     "q": "I ___ read the board. I don't have my glasses.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can't",
     "why": "Sin lentes no puede."
    },
    {
     "id": "u5-ew054",
     "k": "mc",
     "keepOrder": true,
     "q": "\"___ you help me, please?\" \"Yes, of course!\"",
     "o": [
      "Can",
      "Can't"
     ],
     "a": "Can",
     "why": "Pedir ayuda: Can you…?"
    },
    {
     "id": "u5-ew055",
     "k": "mc",
     "keepOrder": true,
     "q": "My grandma ___ make beautiful jewelry.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can",
     "why": "Habilidad."
    },
    {
     "id": "u5-ew056",
     "k": "mc",
     "keepOrder": true,
     "q": "You ___ use your phone in the exam.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can't",
     "why": "Prohibido."
    },
    {
     "id": "u5-ew057",
     "k": "mc",
     "keepOrder": true,
     "q": "Fish ___ swim.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can",
     "why": "Habilidad."
    },
    {
     "id": "u5-ew058",
     "k": "mc",
     "keepOrder": true,
     "q": "I ___ come to the party. I'm working.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can't",
     "why": "No es posible."
    },
    {
     "id": "u5-ew059",
     "k": "mc",
     "keepOrder": true,
     "q": "\"___ I sit here?\" \"Sure!\"",
     "o": [
      "Can",
      "Can't"
     ],
     "a": "Can",
     "why": "Pedir permiso."
    },
    {
     "id": "u5-ew060",
     "k": "mc",
     "keepOrder": true,
     "q": "My dog ___ talk!",
     "o": [
      "can",
      "can't"
     ],
     "a": "can't",
     "why": "Los perros no hablan."
    },
    {
     "id": "u5-ew061",
     "k": "mc",
     "keepOrder": true,
     "q": "We ___ go to the park. The weather is nice.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can",
     "why": "Es posible."
    },
    {
     "id": "u5-ew062",
     "k": "mc",
     "keepOrder": true,
     "q": "He ___ play the drums. He's terrible!",
     "o": [
      "can",
      "can't"
     ],
     "a": "can't",
     "why": "No sabe."
    }
   ]
  },
  {
   "title": "2 · Grammar: can o can't + verbo",
   "note": "Como en la plataforma: completa con can o can't y un verbo del cuadro. Tu nota en la plataforma: - / -.",
   "bank": [
    "ask",
    "cook",
    "hear",
    "paint",
    "play",
    "swim"
   ],
   "items": [
    {
     "id": "u5-ew063",
     "k": "blank",
     "q": "\"___ I ask you a question?\" \"Yes, what is it?\" (ask)",
     "a": [
      "Can"
     ],
     "why": "Pedir permiso: Can I…?"
    },
    {
     "id": "u5-ew064",
     "k": "blank",
     "q": "Rosa ___ chess, but she likes watching it. (play)",
     "a": [
      "can't play",
      "cannot play"
     ],
     "show": "can't play",
     "why": "No sabe jugar."
    },
    {
     "id": "u5-ew065",
     "k": "blank",
     "q": "My brother ___ beautiful pictures. (paint)",
     "a": [
      "can paint"
     ],
     "why": "Habilidad."
    },
    {
     "id": "u5-ew066",
     "k": "blank",
     "q": "I ___ you. Please speak louder. (hear)",
     "a": [
      "can't hear",
      "cannot hear"
     ],
     "show": "can't hear",
     "why": "No te oigo."
    },
    {
     "id": "u5-ew067",
     "k": "blank",
     "q": "Your brother ___ very well. He's a great cook. (cook)",
     "a": [
      "can cook"
     ],
     "why": "Habilidad."
    },
    {
     "id": "u5-ew068",
     "k": "blank",
     "q": "We ___ in the lake. It's too cold. (swim)",
     "a": [
      "can't swim",
      "cannot swim"
     ],
     "show": "can't swim",
     "why": "No es posible."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: can y can't",
   "note": "En la plataforma grabas tu voz. Aquí escucha: ¿oíste can o can't? can suena débil; can't suena fuerte. Después repite. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew069",
     "k": "mc",
     "keepOrder": true,
     "say": "I can swim.",
     "q": "I ___ swim.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can",
     "why": "\"I kən swim\": débil."
    },
    {
     "id": "u5-ew070",
     "k": "mc",
     "keepOrder": true,
     "say": "She can't dance.",
     "q": "She ___ dance.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can't",
     "why": "can't es fuerte y larga."
    },
    {
     "id": "u5-ew071",
     "k": "mc",
     "keepOrder": true,
     "say": "We can't come tonight.",
     "q": "We ___ come tonight.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can't",
     "why": "can't es fuerte."
    },
    {
     "id": "u5-ew072",
     "k": "mc",
     "keepOrder": true,
     "say": "He can cook very well.",
     "q": "He ___ cook very well.",
     "o": [
      "can",
      "can't"
     ],
     "a": "can",
     "why": "can débil."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: une los pasatiempos",
   "note": "Como en la plataforma: une las dos partes de la oración. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew073",
     "k": "match",
     "pairs": [
      [
       "My aunt makes",
       "jewelry, like bracelets and rings."
      ],
      [
       "My grandpa collects",
       "stamps. He has thousands!"
      ],
      [
       "My sister writes",
       "a blog about food."
      ]
     ],
     "why": "make jewelry, collect stamps, write a blog."
    },
    {
     "id": "u5-ew074",
     "k": "match",
     "pairs": [
      [
       "My cousin plays",
       "the drums in a band."
      ],
      [
       "My mom bakes",
       "cakes for birthdays."
      ],
      [
       "My friend takes",
       "photos of birds."
      ]
     ],
     "why": "play the drums, bake cakes, take photos."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: el verbo correcto",
   "note": "Como en la plataforma: completa con el verbo correcto. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew075",
     "k": "blank",
     "q": "My little sister ___ animals. She loves pencils and paper. (dibuja)",
     "a": [
      "draws"
     ],
     "why": "draw → draws."
    },
    {
     "id": "u5-ew076",
     "k": "blank",
     "q": "Grandma ___ sweaters for the family. (teje)",
     "a": [
      "knits"
     ],
     "why": "knit → knits."
    },
    {
     "id": "u5-ew077",
     "k": "blank",
     "q": "I ___ chess with my dad on Sundays.",
     "a": [
      "play"
     ],
     "why": "play chess."
    },
    {
     "id": "u5-ew078",
     "k": "blank",
     "q": "Luis ___ coins from different countries.",
     "a": [
      "collects"
     ],
     "why": "collect → collects."
    },
    {
     "id": "u5-ew079",
     "k": "blank",
     "q": "We ___ cookies for Christmas.",
     "a": [
      "bake"
     ],
     "why": "bake = hornear."
    },
    {
     "id": "u5-ew080",
     "k": "blank",
     "q": "My mom ___ her own clothes. (cose)",
     "a": [
      "sews"
     ],
     "why": "sew → sews."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 5D ---------- */
U.pages.push({
 "id": "u5-ewb-5d",
 "lesson": "eWorkbook",
 "skill": "5D · Skills",
 "title": "Como en tu eWorkbook: 5D",
 "html": "<p class=\"lead\">Comprar ropa y ofrecer ayuda en una tienda.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Speaking: ¿qué ropa oyes?",
   "note": "Como en la plataforma: escucha a Tim y marca la ropa que oyes. Tu nota en la plataforma: - / -.",
   "audio": {
    "label": "Shopping with Tim",
    "say": [
     "I'm going to Canada in December, so I need warm clothes.",
     "I'm buying a coat, a scarf, and a sweater.",
     "I also need a new shirt for a party.",
     "I don't need boots. My brother has some."
    ]
   },
   "items": [
    {
     "id": "u5-ew081",
     "k": "check",
     "q": "Which clothes do you hear? (1)",
     "o": [
      "coat",
      "boots",
      "scarf",
      "gloves",
      "shirt"
     ],
     "a": [
      "coat",
      "boots",
      "scarf",
      "shirt"
     ],
     "why": "Dice boots, pero no las compra."
    },
    {
     "id": "u5-ew082",
     "k": "check",
     "q": "Which clothes do you hear? (2)",
     "o": [
      "sweater",
      "sandals",
      "shorts",
      "socks"
     ],
     "a": [
      "sweater"
     ],
     "why": "Solo sweater."
    }
   ]
  },
  {
   "title": "2 · Speaking: completa las preguntas",
   "note": "Como en la plataforma: completa con las palabras del cuadro. Tu nota en la plataforma: - / -.",
   "bank": [
    "changing",
    "colors",
    "in",
    "much",
    "pay",
    "sell"
   ],
   "items": [
    {
     "id": "u5-ew083",
     "k": "drop",
     "q": "Do you have this shirt ___ black?",
     "o": [
      "changing",
      "colors",
      "in",
      "much",
      "pay",
      "sell"
     ],
     "a": "in",
     "why": "in + color."
    },
    {
     "id": "u5-ew084",
     "k": "drop",
     "q": "Do you ___ sandals?",
     "o": [
      "changing",
      "colors",
      "in",
      "much",
      "pay",
      "sell"
     ],
     "a": "sell",
     "why": "Do you sell…?"
    },
    {
     "id": "u5-ew085",
     "k": "drop",
     "q": "What ___ do you have?",
     "o": [
      "changing",
      "colors",
      "in",
      "much",
      "pay",
      "sell"
     ],
     "a": "colors",
     "why": "What colors…?"
    },
    {
     "id": "u5-ew086",
     "k": "drop",
     "q": "How ___ is this jacket?",
     "o": [
      "changing",
      "colors",
      "in",
      "much",
      "pay",
      "sell"
     ],
     "a": "much",
     "why": "How much…?"
    },
    {
     "id": "u5-ew087",
     "k": "drop",
     "q": "Where are the ___ rooms?",
     "o": [
      "changing",
      "colors",
      "in",
      "much",
      "pay",
      "sell"
     ],
     "a": "changing",
     "why": "changing rooms = probadores."
    },
    {
     "id": "u5-ew088",
     "k": "drop",
     "q": "Can I ___ by card?",
     "o": [
      "changing",
      "colors",
      "in",
      "much",
      "pay",
      "sell"
     ],
     "a": "pay",
     "why": "pay by card."
    }
   ]
  },
  {
   "title": "3 · Speaking: pregunta y respuesta",
   "note": "Como en la plataforma: une cada pregunta con la respuesta del vendedor. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew089",
     "k": "match",
     "pairs": [
      [
       "Do you have this shirt in black?",
       "Just a minute. I'll check."
      ],
      [
       "Do you sell sandals?",
       "Yes, we do. They're over there."
      ],
      [
       "What colors do you have?",
       "Blue, red, and white."
      ]
     ],
     "why": "Respuestas lógicas."
    },
    {
     "id": "u5-ew090",
     "k": "match",
     "pairs": [
      [
       "How much is this jacket?",
       "It's Q350."
      ],
      [
       "Where are the changing rooms?",
       "Next to the stairs."
      ],
      [
       "Can I pay by card?",
       "Yes, of course."
      ]
     ],
     "why": "Respuestas lógicas."
    }
   ]
  },
  {
   "title": "4 · Speaking: ¿qué hace el vendedor?",
   "note": "Como en la plataforma: escucha. ¿El vendedor ofrece ayuda o dice que va a hacer algo? Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew091",
     "k": "mc",
     "keepOrder": true,
     "say": "Hello. Can I help you?",
     "q": "Conversación 1",
     "o": [
      "asks if the customer needs help",
      "says he will do something"
     ],
     "a": "asks if the customer needs help",
     "why": "\"Can I help you?\""
    },
    {
     "id": "u5-ew092",
     "k": "mc",
     "keepOrder": true,
     "say": "A medium? I'll get it for you.",
     "q": "Conversación 2",
     "o": [
      "asks if the customer needs help",
      "says he will do something"
     ],
     "a": "says he will do something",
     "why": "\"I'll get it for you.\""
    },
    {
     "id": "u5-ew093",
     "k": "mc",
     "keepOrder": true,
     "say": "Are you OK? Do you need any help?",
     "q": "Conversación 3",
     "o": [
      "asks if the customer needs help",
      "says he will do something"
     ],
     "a": "asks if the customer needs help",
     "why": "\"Do you need any help?\""
    },
    {
     "id": "u5-ew094",
     "k": "mc",
     "keepOrder": true,
     "say": "In blue? Just a minute. I'll check.",
     "q": "Conversación 4",
     "o": [
      "asks if the customer needs help",
      "says he will do something"
     ],
     "a": "says he will do something",
     "why": "\"I'll check.\""
    },
    {
     "id": "u5-ew095",
     "k": "mc",
     "keepOrder": true,
     "say": "Good morning. Are you looking for something?",
     "q": "Conversación 5",
     "o": [
      "asks if the customer needs help",
      "says he will do something"
     ],
     "a": "asks if the customer needs help",
     "why": "\"Are you looking for something?\""
    }
   ]
  },
  {
   "title": "5 · Speaking: lo que dice el vendedor",
   "note": "Como en la plataforma: completa lo que dice el vendedor. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew096",
     "k": "blank",
     "q": "Are you OK? Do you ___ any help?",
     "a": [
      "need"
     ],
     "why": "Do you need any help?"
    },
    {
     "id": "u5-ew097",
     "k": "blank",
     "q": "Can I help ___?",
     "a": [
      "you"
     ],
     "why": "Can I help you?"
    },
    {
     "id": "u5-ew098",
     "k": "blank",
     "q": "Just a minute. I'___ check.",
     "a": [
      "ll"
     ],
     "show": "'ll",
     "why": "I'll = I will."
    },
    {
     "id": "u5-ew099",
     "k": "blank",
     "q": "A large? I'll ___ it for you.",
     "a": [
      "get"
     ],
     "why": "I'll get it."
    },
    {
     "id": "u5-ew100",
     "k": "blank",
     "q": "Are you looking ___ something?",
     "a": [
      "for"
     ],
     "why": "look for = buscar."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 5 ---------- */
U.pages.push({
 "id": "u5-ewb-rev",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 5",
 "title": "Como en tu eWorkbook: Review 5",
 "html": "<p class=\"lead\">Un podcast habla de un concurso de cocina. Las dos actividades usan el mismo audio.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: elige la respuesta",
   "note": "Como en la plataforma: escucha y elige. Tu nota en la plataforma: 33% / -.",
   "audio": {
    "label": "Podcast: Young Chef",
    "say": [
     "Today we're talking about a cooking competition for teenagers: Young Chef of Guatemala.",
     "Young people from all over the country enter the competition.",
     "This year's winner is Daniela Cruz. She's seventeen, and she's from Cobán.",
     "Daniela can cook Italian and Mexican food, but she can't bake bread!",
     "She cooks for her family every weekend.",
     "The prize is a new kitchen and a trip to Mexico City."
    ]
   },
   "items": [
    {
     "id": "u5-ew101",
     "k": "mc",
     "keepOrder": true,
     "q": "How old is Daniela?",
     "o": [
      "16",
      "17",
      "18"
     ],
     "a": "17",
     "why": "\"She's seventeen\"."
    },
    {
     "id": "u5-ew102",
     "k": "mc",
     "q": "What can't Daniela do?",
     "o": [
      "bake bread",
      "cook Italian food",
      "cook Mexican food"
     ],
     "a": "bake bread",
     "why": "\"she can't bake bread!\""
    },
    {
     "id": "u5-ew103",
     "k": "mc",
     "q": "Where is Daniela from?",
     "o": [
      "Cobán",
      "Antigua",
      "Mexico City"
     ],
     "a": "Cobán",
     "why": "\"she's from Cobán\"."
    }
   ]
  },
  {
   "title": "2 · Listening: una o dos palabras",
   "note": "Como en la plataforma: escucha otra vez y completa. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew104",
     "k": "blank",
     "q": "The competition is for ___.",
     "a": [
      "teenagers"
     ],
     "why": "\"for teenagers\"."
    },
    {
     "id": "u5-ew105",
     "k": "blank",
     "q": "Young people from all over the ___ enter.",
     "a": [
      "country"
     ],
     "why": "\"all over the country\"."
    },
    {
     "id": "u5-ew106",
     "k": "blank",
     "q": "Daniela can cook Italian and ___ food.",
     "a": [
      "Mexican"
     ],
     "why": "\"Italian and Mexican food\"."
    },
    {
     "id": "u5-ew107",
     "k": "blank",
     "q": "She cooks for her family every ___.",
     "a": [
      "weekend"
     ],
     "why": "\"every weekend\"."
    },
    {
     "id": "u5-ew108",
     "k": "blank",
     "q": "The prize is a new ___.",
     "a": [
      "kitchen"
     ],
     "why": "\"a new kitchen\"."
    },
    {
     "id": "u5-ew109",
     "k": "blank",
     "q": "She also wins a trip to Mexico ___.",
     "a": [
      "City"
     ],
     "why": "\"Mexico City\"."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 5 (lectura) ---------- */
U.pages.push({
 "id": "u5-ewb-rev-r",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 5",
 "title": "Como en tu eWorkbook: Review 5 (lectura)",
 "html": "<p class=\"lead\">Luisa y Marco opinan sobre la ropa que la gente usa en una boda.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">What to wear to a wedding</div>\n  <p><span class=\"en\" data-n=\"1\">Luisa: Look at this man. He's wearing a gray suit and a pink tie. His shoes are black. I think he looks fantastic!</span><span class=\"en\" data-n=\"2\">Marco: I don't agree. The suit is nice, but the tie is terrible. And this woman is wearing sneakers. Sneakers at a wedding? That isn't a good idea.</span><span class=\"en\" data-n=\"3\">Luisa: You're right about the sneakers. But I love her green dress and her hat. And her bag is beautiful.</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: contesta",
   "note": "Como en la plataforma: contesta las preguntas. Tu nota en la plataforma: 100% / 100%.",
   "items": [
    {
     "id": "u5-ew110",
     "k": "blank",
     "q": "What color is the man's tie? ___",
     "a": [
      "pink"
     ],
     "why": "Párrafo 1."
    },
    {
     "id": "u5-ew111",
     "k": "blank",
     "q": "What does Marco think of the tie? It's ___.",
     "a": [
      "terrible"
     ],
     "why": "Párrafo 2."
    },
    {
     "id": "u5-ew112",
     "k": "blank",
     "q": "What color is the woman's dress? ___",
     "a": [
      "green"
     ],
     "why": "Párrafo 3."
    }
   ]
  },
  {
   "title": "2 · Reading: ¿es correcto?",
   "note": "Como en la plataforma: elige Yes o No. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u5-ew113",
     "k": "mc",
     "keepOrder": true,
     "q": "Luisa likes the man's clothes.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "\"he looks fantastic!\""
    },
    {
     "id": "u5-ew114",
     "k": "mc",
     "keepOrder": true,
     "q": "Marco agrees with Luisa about the man.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "\"I don't agree.\""
    },
    {
     "id": "u5-ew115",
     "k": "mc",
     "keepOrder": true,
     "q": "The man's shoes are brown.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "\"His shoes are black.\""
    },
    {
     "id": "u5-ew116",
     "k": "mc",
     "keepOrder": true,
     "q": "The woman is wearing sneakers.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Párrafo 2."
    },
    {
     "id": "u5-ew117",
     "k": "mc",
     "keepOrder": true,
     "q": "Marco thinks sneakers are good for a wedding.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "\"That isn't a good idea.\""
    },
    {
     "id": "u5-ew118",
     "k": "mc",
     "keepOrder": true,
     "q": "Luisa agrees with Marco about the sneakers.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "\"You're right about the sneakers.\""
    },
    {
     "id": "u5-ew119",
     "k": "mc",
     "keepOrder": true,
     "q": "Luisa doesn't like the woman's bag.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "\"her bag is beautiful\"."
    },
    {
     "id": "u5-ew120",
     "k": "mc",
     "keepOrder": true,
     "q": "The woman is wearing a hat.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Párrafo 3."
    }
   ]
  },
  {
   "title": "3 · Reading: la ropa",
   "note": "En la plataforma marcas la ropa del blog. Aquí elige la que aparece. Tu nota en la plataforma: 65% / -.",
   "items": [
    {
     "id": "u5-ew121",
     "k": "check",
     "q": "Which clothes are in paragraphs 1 and 2?",
     "o": [
      "suit",
      "tie",
      "shoes",
      "scarf",
      "sneakers"
     ],
     "a": [
      "suit",
      "tie",
      "shoes",
      "sneakers"
     ],
     "why": "scarf no aparece."
    },
    {
     "id": "u5-ew122",
     "k": "check",
     "q": "Which clothes are in paragraph 3?",
     "o": [
      "dress",
      "hat",
      "skirt",
      "belt"
     ],
     "a": [
      "dress",
      "hat"
     ],
     "why": "skirt y belt no aparecen."
    }
   ]
  }
 ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u5-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">No necesitas hacer todo. Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.40 · 5A</td><td>1, 2A, 2B</td><td>la ropa; leer sobre tres celebraciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.99 · Vocabulary practice</td><td>Clothes 1, 2 · Ordinal numbers 1, 2</td><td>ropa y ordinales</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.41 · 5A</td><td>3, 4A, 5</td><td>las reglas de los dos presentes; la entrevista; fechas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.84 · Grammar practice</td><td>1, 2, 3</td><td>presente simple y presente continuo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.42–43 · 5B</td><td>2A, 3, 4, 5</td><td>hechos y opiniones; adjetivos; tu párrafo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.44 · 5C</td><td>1, 2B, 3</td><td>pasatiempos; leer sobre personas que ganan dinero con ellos</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.100 · Vocabulary practice</td><td>1, 2, 3</td><td>pasatiempos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.45 · 5C</td><td>4, 6A, 7A</td><td>reglas de can; reglas de una tienda; oraciones sobre ti</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.85 · Grammar practice</td><td>1, 2, 3</td><td>can y can't</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.47 · 5D</td><td>6, 7, 8</td><td>preguntar en una tienda; ofrecer ayuda; tus conversaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.146 · 5A</td><td>1, 2, 3, 4</td><td>los dos presentes, ropa y ordinales</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.147 · 5B</td><td>1, 2, 3</td><td>hechos, opiniones y adjetivos</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.148 · 5C</td><td>1, 2, 3, 4</td><td>can, can't y pasatiempos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.149 · 5D</td><td>2, 5</td><td>preguntas en una tienda; lo que dice el vendedor</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.150–151</td><td>Review and Practice 5</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 5.3, 5.6, 5.10, 5.11, 5.12…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.110 y p.116: 5A, 5C y 5D): son en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
  <li><b>SB p.56</b> (Review and Practice de las unidades 5 y 6): déjalo para cuando termines la Unidad 6.</li>
</ul>
<div class="note tip"><div class="nt">SB p.47, ejercicio 8, si estudias solo</div><p>Escribe las dos situaciones completas: una vez eres el cliente y otra el vendedor. Usa las frases del Conversation builder y del cuadro Skill.</p></div>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u5-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Cuando tengas casi todo marcado, pasa a la Unidad 6. Tus marcas se guardan.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Ropa</b></td><td>shirt · dress · pants · jeans · shoes · sneakers · hat · scarf</td></tr>
    <tr><td><b>Dos presentes</b></td><td>I usually <b>wear</b> jeans, but today I<b>'m wearing</b> a suit.</td></tr>
    <tr><td><b>Sin -ing</b></td><td>like · want · need · know · understand · have (tener)</td></tr>
    <tr><td><b>Ordinales</b></td><td>first · second · third · fifth · twelfth · twentieth</td></tr>
    <tr><td><b>Fechas</b></td><td>September 15th · the fifteenth of September · on May 3rd</td></tr>
    <tr><td><b>Opiniones</b></td><td>I think… · I don't think… · I agree · I don't agree</td></tr>
    <tr><td><b>Adjetivos</b></td><td>a <b>great</b> uniform · The uniform's <b>great</b>.</td></tr>
    <tr><td><b>Pasatiempos</b></td><td>sew · knit · bake · paint · draw · take photos · collect stamps</td></tr>
    <tr><td><b>can</b></td><td>I can swim. · She can't drive. · Can you sing? Yes, I can.</td></tr>
    <tr><td><b>Compras</b></td><td>Do you have this in a medium? · How much is it? · Can I try it on?</td></tr>
    <tr><td><b>Ayuda</b></td><td>Can I help you? · Just a minute. I'll check.</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 6, <i>Homes and cities</i>, trae <i>there is / there are</i> con <i>some / any</i>, las preposiciones de lugar, los modificadores, los cuartos y muebles, adjetivos comunes y los lugares de una ciudad. Al terminarla toca el repaso de las unidades 5 y 6 (SB p.56).</p>
<button class="cta next-unit" type="button" data-goto="u6-inicio">Ir a la Unidad 6</button>`,
  checklist: [
    'Nombro la ropa, los zapatos y las joyas en inglés.',
    'Sé que pants, jeans y shorts son plurales.',
    'Uso el presente simple para lo normal y el continuo para lo de ahora.',
    'No uso -ing con verbos de estado: I don\'t understand, I have.',
    'Digo los ordinales y escribo bien first, second, third, twelfth.',
    'Digo una fecha de las dos formas y pregunto When\'s your birthday?',
    'Distingo un hecho de una opinión.',
    'Pongo el adjetivo antes del sustantivo: a blue shirt.',
    'Nombro pasatiempos con su verbo: take photos, collect coins.',
    'Uso can y can\'t para habilidad, posibilidad y permiso.',
    'Pregunto precios, tallas y colores, y pido probarme la ropa.',
    'Ofrezco ayuda: Can I help you? I\'ll check.'
  ]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
