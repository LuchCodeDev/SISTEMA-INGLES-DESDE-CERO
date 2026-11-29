/* =========================================================
   Libro 1 · Unidad 8 · In the past
   Student's Book p.66–75 · Workbook p.164–169
   ========================================================= */
(function(){
var U = { n: 8, title: 'In the past', es: 'En el pasado', color: '#FF8A3D', sb: 'p.66–75', wb: 'p.164–169', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u8-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar del pasado: cómo era la vida antes, qué había en las casas, las etapas de tu vida y lo que hiciste ayer o el año pasado. También podrás escribir una historia sobre algo que te pasó.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>El pasado de <i>be</i>: <i>was / were</i></li><li><i>there was / there were</i></li><li>Pasado simple: verbos irregulares y regulares</li><li>Expresiones de tiempo pasado</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Inventos</li><li>Etapas de la vida</li><li>Verbos irregulares</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>was</i> y <i>were</i></li><li>Las terminaciones <i>-ed</i></li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Números, fechas y precios</li><li>Frases hechas</li><li>Planear y tomar notas</li><li>Secuenciadores</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">8A</span><span class="lt"><b>Technology through the ages</b><span>La tecnología a través del tiempo</span></span><span class="lp">SB p.66</span></div>
    <div class="lesson"><span class="lc">8B</span><span class="lt"><b>Life stories</b><span>Historias de vida</span></span><span class="lp">SB p.68</span></div>
    <div class="lesson"><span class="lc">8C</span><span class="lt"><b>Life in the 1980s</b><span>La vida en los años 80</span></span><span class="lp">SB p.70</span></div>
    <div class="lesson"><span class="lc">8D</span><span class="lt"><b>What happened to you?</b><span>¿Qué te pasó?</span></span><span class="lp">SB p.72</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso de unidades anteriores que vas a usar</div>
    <ul>
      <li><b>be</b> (1A) y <b>there is / there are</b> (6A): ahora en pasado.</li>
      <li><b>don't / doesn't + verbo base</b> (2A): el negativo del pasado funciona igual, con <i>didn't</i>.</li>
      <li><b>Ortografía de -ies</b> (2A) y de <b>-ing</b> (3C): las reglas de <i>-ed</i> se parecen mucho.</li>
      <li><b>-s, -es</b> (2A): la <i>-ed</i> también tiene tres sonidos.</li>
      <li><b>Números</b> (1A), <b>fechas</b> (5A) y <b>precios</b> (5D): en 8B los escuchas en historias.</li>
    </ul>
  </div>`
});

/* ---------- 8A Inventos ---------- */
U.pages.push({
  id: 'u8-inventos', lesson: '8A', skill: 'Vocabulario', title: 'Inventos',
  html: `
<p class="lead">En 8A, tres personas cuentan qué aparatos tenían en casa en los años 30, 60 y 90 (SB p.66). Vocabulary practice (SB p.105) te da los inventos.</p>
<h3>En la cocina y la casa</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">fridge</span><span class="es">refrigeradora</span></div>
  <div class="vcard"><span class="en">freezer</span><span class="es">congelador</span></div>
  <div class="vcard"><span class="en">microwave</span><span class="es">microondas</span></div>
  <div class="vcard"><span class="en">toaster</span><span class="es">tostadora</span></div>
  <div class="vcard"><span class="en">dishwasher</span><span class="es">lavaplatos (máquina)</span></div>
  <div class="vcard"><span class="en">washing machine</span><span class="es">lavadora</span></div>
  <div class="vcard"><span class="en">(clothes) dryer</span><span class="es">secadora</span></div>
  <div class="vcard"><span class="en">vacuum cleaner</span><span class="es">aspiradora</span></div>
</div>
<h3>Para ver, oír y comunicarse</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">black-and-white TV</span><span class="es">tele en blanco y negro</span></div>
  <div class="vcard"><span class="en">color TV</span><span class="es">tele a color</span></div>
  <div class="vcard"><span class="en">video player</span><span class="es">reproductor de video</span></div>
  <div class="vcard"><span class="en">DVD player</span><span class="es">reproductor de DVD</span></div>
  <div class="vcard"><span class="en">cassette player</span><span class="es">grabadora de casetes</span></div>
  <div class="vcard"><span class="en">CD player</span><span class="es">reproductor de CD</span></div>
  <div class="vcard"><span class="en">digital camera</span><span class="es">cámara digital</span></div>
  <div class="vcard"><span class="en">laptop</span><span class="es">computadora portátil</span></div>
  <div class="vcard"><span class="en">smartphone</span><span class="es">teléfono inteligente</span></div>
  <div class="vcard"><span class="en">GPS</span><span class="es">GPS, navegador</span></div>
</div>
<p>En el texto también aparecen: <span class="en">radio</span> (radio), <span class="en">telephone</span> (teléfono), <span class="en">cell phone</span> (celular), <span class="en">computer</span> (computadora) y <span class="en">the Internet</span> (internet).</p>
<div class="note rev"><div class="nt">Repaso · 6A y 5C</div><p>Con <i>there's</i> dices qué hay en tu casa (6A) y con <i>can</i> para qué sirve cada cosa (5C): <span class="en">You can use a microwave to cook food quickly.</span></p></div>`
});

/* ---------- 8A was / were ---------- */
U.pages.push({
  id: 'u8-was', lesson: '8A', skill: 'Gramática', title: 'El pasado de <i>be</i> y <i>there was / there were</i>',
  html: `
<p class="lead"><b>be</b> en pasado tiene dos formas: <b>was</b> y <b>were</b>. Significan "era / estaba / fue / estuvo". Está en el cuadro Grammar de SB p.67 y en Grammar practice (SB p.90).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Afirmativo</th><th>Negativo</th></tr></thead>
  <tbody>
    <tr><td><b>I / he / she / it</b></td><td><span class="en">I was at home.</span><span class="es">Estaba en casa.</span></td><td><span class="en">It wasn't easy.</span><span class="es">No fue fácil.</span></td></tr>
    <tr><td><b>you / we / they</b></td><td><span class="en">We were very happy.</span><span class="es">Éramos muy felices.</span></td><td><span class="en">My parents weren't rich.</span><span class="es">Mis papás no eran ricos.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Presente → pasado</div><p><b>am / is → was</b> · <b>are → were</b>. Los negativos: <b>wasn't</b> (= was not) y <b>weren't</b> (= were not).</p></div>

<h3>there was / there were</h3>
<p>Es el pasado de <i>there is / there are</i> (6A): "había".</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Singular</th><th>Plural</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">There was a radio in the kitchen.</span></td><td><span class="en">There were a lot of books.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">There was no TV.</span><br><span class="en">There wasn't a computer.</span></td><td><span class="en">There weren't any cell phones.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>We was at the beach.</span></span><span class="right">We were at the beach.</span></div>
  <div class="pair"><span class="wrong"><span>There was many cars.</span></span><span class="right">There were many cars.</span></div>
  <div class="pair"><span class="wrong"><span>Life no was easy.</span></span><span class="right">Life wasn't easy.</span></div>
</div>
<ul class="ex-list">
  <li><span class="en">When I was a child, there wasn't a microwave in our house.</span><span class="es">Cuando era niño, no había microondas en nuestra casa.</span></li>
  <li><span class="en">There were two bedrooms, and the kitchen was very small.</span><span class="es">Había dos dormitorios y la cocina era muy pequeña.</span></li>
</ul>`
});

/* ---------- 8A Pronunciación was / were ---------- */
U.pages.push({
  id: 'u8-pron-was', lesson: '8A', skill: 'Pronunciación', title: 'Cómo suenan <i>was</i> y <i>were</i>',
  html: `
<p class="lead">En SB p.67 (ejercicio 5) el libro pregunta qué formas llevan acento: las afirmativas o las negativas. La respuesta: las <b>negativas</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma</th><th>Cómo suena</th></tr></thead>
  <tbody>
    <tr><td><b>was</b>, <b>were</b></td><td>débiles, con la /ə/ de 2B: "wəz", "wər"</td></tr>
    <tr><td><b>wasn't</b>, <b>weren't</b></td><td>fuertes y claras: "uásnt", "uérnt"</td></tr>
  </tbody>
</table></div>
<p>Escucha y repite. Las palabras en negrita se dicen fuerte:</p>
<ul class="ex-list stress">
  <li><span class="en">The <b>radio</b> was in the <b>kitchen</b>.</span></li>
  <li><span class="en">My <b>grandparents</b> were <b>farmers</b>.</span></li>
  <li><span class="en">There <b>wasn't</b> a <b>TV</b>.</span></li>
  <li><span class="en">The <b>phones</b> <b>weren't</b> <b>cheap</b>.</span></li>
</ul>
<div class="note tip"><div class="nt">Por qué importa</div><p>Si dices <i>wasn't</i> débil, la otra persona puede oír <i>was</i> y entender lo contrario. Dale fuerza a la <b>n't</b>, como con <i>can't</i> en 5C.</p></div>`
});

/* ---------- 8A Pasado simple: irregulares ---------- */
U.pages.push({
  id: 'u8-irregulares', lesson: '8A', skill: 'Gramática', title: 'Pasado simple: verbos irregulares',
  html: `
<p class="lead">El <b>pasado simple</b> sirve para acciones y situaciones terminadas en el pasado. Muchos verbos comunes son <b>irregulares</b>: su pasado es una palabra distinta y hay que aprenderla (SB p.67 y Grammar practice p.90).</p>
<div class="formula"><span class="lbl">Afirmativo</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">verbo en pasado</span></div>
<div class="formula"><span class="lbl">Negativo</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">didn't</span><span class="op">+</span><span class="f">verbo base</span></div>
<ul class="ex-list">
  <li><span class="en">I had a black-and-white TV.</span><span class="es">Tenía una tele en blanco y negro.</span></li>
  <li><span class="en">We bought our first computer in 2005.</span><span class="es">Compramos nuestra primera computadora en 2005.</span></li>
  <li><span class="en">My grandmother didn't have a fridge.</span><span class="es">Mi abuela no tenía refrigeradora.</span></li>
</ul>
<div class="note imp"><div class="nt">Igual para todas las personas</div><p>El pasado no cambia: <b>I had, she had, they had</b>. Y el negativo siempre es <b>didn't</b> + verbo base, como <i>don't / doesn't</i> en 2A.</p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I didn't went to school.</span></span><span class="right">I didn't go to school.</span></div>
  <div class="pair"><span class="wrong"><span>She buyed a new phone.</span></span><span class="right">She bought a new phone.</span></div>
  <p>Después de <i>didn't</i>, el verbo va en forma base: el pasado ya está en <i>didn't</i>.</p>
</div>

<h3>Los verbos irregulares de la unidad</h3>
<p>Vienen de Vocabulary practice (SB p.106) y de los textos. La lista completa está en SB p.119.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>be</td><td><span class="en">was / were</span></td><td>ser, estar</td></tr>
    <tr><td>begin</td><td><span class="en">began</span></td><td>empezar</td></tr>
    <tr><td>buy</td><td><span class="en">bought</span></td><td>comprar</td></tr>
    <tr><td>come</td><td><span class="en">came</span></td><td>venir</td></tr>
    <tr><td>cost</td><td><span class="en">cost</span></td><td>costar</td></tr>
    <tr><td>do</td><td><span class="en">did</span></td><td>hacer</td></tr>
    <tr><td>drink</td><td><span class="en">drank</span></td><td>beber</td></tr>
    <tr><td>drive</td><td><span class="en">drove</span></td><td>manejar</td></tr>
    <tr><td>eat</td><td><span class="en">ate</span></td><td>comer</td></tr>
    <tr><td>feel</td><td><span class="en">felt</span></td><td>sentir(se)</td></tr>
    <tr><td>get</td><td><span class="en">got</span></td><td>conseguir, llegar</td></tr>
    <tr><td>give</td><td><span class="en">gave</span></td><td>dar</td></tr>
    <tr><td>go</td><td><span class="en">went</span></td><td>ir</td></tr>
    <tr><td>have</td><td><span class="en">had</span></td><td>tener</td></tr>
    <tr><td>hear</td><td><span class="en">heard</span></td><td>oír</td></tr>
    <tr><td>know</td><td><span class="en">knew</span></td><td>saber, conocer</td></tr>
    <tr><td>leave</td><td><span class="en">left</span></td><td>salir, dejar</td></tr>
    <tr><td>make</td><td><span class="en">made</span></td><td>hacer, preparar</td></tr>
    <tr><td>meet</td><td><span class="en">met</span></td><td>conocer, reunirse</td></tr>
    <tr><td>read</td><td><span class="en" data-say="red">read</span></td><td>leer (suena "red")</td></tr>
    <tr><td>run</td><td><span class="en">ran</span></td><td>correr</td></tr>
    <tr><td>say</td><td><span class="en">said</span></td><td>decir</td></tr>
    <tr><td>see</td><td><span class="en">saw</span></td><td>ver</td></tr>
    <tr><td>speak</td><td><span class="en">spoke</span></td><td>hablar</td></tr>
    <tr><td>take</td><td><span class="en">took</span></td><td>tomar, llevar</td></tr>
    <tr><td>tell</td><td><span class="en">told</span></td><td>contar, decir</td></tr>
    <tr><td>think</td><td><span class="en">thought</span></td><td>pensar</td></tr>
    <tr><td>wake up</td><td><span class="en">woke up</span></td><td>despertarse</td></tr>
    <tr><td>write</td><td><span class="en">wrote</span></td><td>escribir</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Cómo aprenderlos</div><p>Aprende unos cinco por día. Dilos en voz alta en grupos que se parecen: <i>buy → bought, think → thought</i>; <i>drink → drank, begin → began</i>; <i>cost → cost</i> no cambia.</p></div>`
});

/* ---------- 8B Etapas de la vida ---------- */
U.pages.push({
  id: 'u8-etapas', lesson: '8B', skill: 'Vocabulario', title: 'Etapas de la vida',
  html: `
<p class="lead">En 8B hablas de las etapas de la vida y escuchas historias de inventos (SB p.68). Vocabulary practice (SB p.106) te da las frases.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Pasado</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">be born</span></td><td>was / were born</td><td>nacer</td></tr>
    <tr><td><span class="en">start school</span></td><td>started school</td><td>empezar la escuela</td></tr>
    <tr><td><span class="en">finish school</span></td><td>finished school</td><td>terminar la escuela</td></tr>
    <tr><td><span class="en">go to college</span></td><td>went to college</td><td>ir a la universidad</td></tr>
    <tr><td><span class="en">get a degree</span></td><td>got a degree</td><td>graduarse, sacar un título</td></tr>
    <tr><td><span class="en">get a job</span></td><td>got a job</td><td>conseguir trabajo</td></tr>
    <tr><td><span class="en">meet someone</span></td><td>met someone</td><td>conocer a alguien</td></tr>
    <tr><td><span class="en">get married</span></td><td>got married</td><td>casarse</td></tr>
    <tr><td><span class="en">have a baby / a family</span></td><td>had a baby</td><td>tener un bebé, una familia</td></tr>
    <tr><td><span class="en">get divorced</span></td><td>got divorced</td><td>divorciarse</td></tr>
    <tr><td><span class="en">retire</span></td><td>retired</td><td>jubilarse</td></tr>
    <tr><td><span class="en">die</span></td><td>died</td><td>morir</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">"Nací" = I was born</div>
  <div class="pair"><span class="wrong"><span>I born in 1995.</span></span><span class="right">I was born in 1995.</span></div>
  <p>En inglés, nacer se dice con <b>be</b>: <i>I was born, she was born, we were born</i>.</p>
</div>
<div class="note tip"><div class="nt">get married to</div><p>Para decir con quién: <span class="en">She got married to my grandfather.</span> (Se casó con mi abuelo.)</p></div>
<h3>Una historia de vida</h3>
<ul class="ex-list">
  <li><span class="en">My grandmother was born in Cobán in 1950.</span><span class="es">Mi abuela nació en Cobán en 1950.</span></li>
  <li><span class="en">She finished school and got a job in a bank.</span><span class="es">Terminó la escuela y consiguió trabajo en un banco.</span></li>
  <li><span class="en">She got married when she was twenty-two.</span><span class="es">Se casó a los veintidós.</span></li>
  <li><span class="en">She retired in 2010.</span><span class="es">Se jubiló en 2010.</span></li>
</ul>`
});

/* ---------- 8B Números, fechas y precios ---------- */
U.pages.push({
  id: 'u8-numeros', lesson: '8B', skill: 'Escucha', title: 'Escuchar números, fechas y precios',
  html: `
<p class="lead">El cuadro Skill de 8B (SB p.68) da tres consejos para entender números, fechas y precios al escuchar.</p>
<ol>
  <li><b>Practica</b> escuchando números seguido, en la radio o la televisión.</li>
  <li>Si alguien habla del pasado, <b>prepárate</b> para oír años y fechas.</li>
  <li>Pon atención a los verbos <b>cost</b> (costar) y <b>spend</b> (gastar): se usan para hablar de precios.</li>
</ol>
<h3>Cómo se dicen los años</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Año</th><th>Se dice</th></tr></thead>
  <tbody>
    <tr><td class="num">1985</td><td><span class="en" data-say="nineteen eighty-five">nineteen eighty-five</span></td></tr>
    <tr><td class="num">1997</td><td><span class="en" data-say="nineteen ninety-seven">nineteen ninety-seven</span></td></tr>
    <tr><td class="num">2008</td><td><span class="en" data-say="two thousand eight">two thousand eight</span></td></tr>
    <tr><td class="num">2015</td><td><span class="en" data-say="twenty fifteen">twenty fifteen</span></td></tr>
  </tbody>
</table></div>
<p>Los años se dicen en dos partes: <i>19 | 85</i> = nineteen eighty-five. Del 2000 al 2009 se dice <i>two thousand…</i>.</p>
<h3>Décadas</h3>
<p>Communication practice (SB p.112) las dice así: <span class="en" data-say="the nineteen fifties">the 1950s</span> = "the nineteen fifties", <span class="en" data-say="the two thousands">the 2000s</span> = "the two thousands". Para decir cuándo: <span class="en" data-say="in the nineteen eighties">in the 1980s</span> (en los años 80).</p>
<div class="note rev"><div class="nt">Repaso · 5A y 5D</div><p>Fechas con ordinales: <span class="en">February 22nd</span>. Precios: <span class="en" data-say="It cost forty-nine ninety-nine.">It cost $49.99.</span></p></div>
<h3>Practica: escucha y escribe</h3>
<div data-sets></div>`,
  sets: [
    { items: [
      { id: 'u8-e01', k: 'listen', instr: 'Escucha y escribe el año con números.', say: 'My father was born in nineteen sixty-two.', a: ['1962'], why: 'nineteen sixty-two = 1962.' },
      { id: 'u8-e02', k: 'listen', instr: 'Escucha y escribe el año con números.', say: 'We bought our first computer in two thousand five.', a: ['2005'], why: 'two thousand five = 2005.' },
      { id: 'u8-e03', k: 'listen', instr: 'Escucha y escribe el precio con números (por ejemplo: 12.50).', say: 'My first cell phone cost eighty-nine dollars.', a: ['89', '$89', '89.00', '$89.00'], show: '$89', why: 'cost eighty-nine dollars = $89.' },
      { id: 'u8-e04', k: 'listen', instr: 'Escucha y escribe la década con números (por ejemplo: 1970s).', say: 'My grandparents got married in the nineteen sixties.', a: ['1960s', 'the 1960s', '60s'], show: 'the 1960s', why: 'the nineteen sixties = the 1960s.' }
    ]}
  ]
});

/* ---------- 8B Frases hechas ---------- */
U.pages.push({
  id: 'u8-frases', lesson: '8B', skill: 'Escucha', title: 'Frases hechas',
  html: `
<p class="lead">El Listening builder de 8B (SB p.69) explica que al hablar, sobre todo en situaciones informales, la gente usa <b>frases hechas</b>. Apréndelas completas, no palabra por palabra.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Español</th><th>Cuándo</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I'm just in time.</span></td><td>Llegué justo a tiempo.</td><td>al llegar casi tarde</td></tr>
    <tr><td><span class="en">Bye for now!</span></td><td>¡Hasta luego!</td><td>al despedirte</td></tr>
    <tr><td><span class="en">First of all…</span></td><td>Primero que todo…</td><td>al empezar a contar algo</td></tr>
    <tr><td><span class="en">Of course you can!</span></td><td>¡Claro que puedes!</td><td>al dar permiso</td></tr>
    <tr><td><span class="en">What do you do?</span></td><td>¿A qué te dedicas?</td><td>al preguntar por el trabajo</td></tr>
    <tr><td><span class="en">a cup of coffee</span></td><td>una taza de café</td><td>al ofrecer o pedir</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Ya conoces varias</div><p><i>What do you do?</i> viene de 2A, <i>a cup of coffee</i> de 7C y <i>can</i> para dar permiso de 5C. Aquí las practicas como bloques.</p></div>`
});

/* ---------- 8C Pasado simple: regulares ---------- */
U.pages.push({
  id: 'u8-regulares', lesson: '8C', skill: 'Gramática', title: 'Pasado simple: verbos regulares y expresiones de tiempo',
  html: `
<p class="lead">En 8C lees sobre una familia canadiense que vivió un año como en los años 80, sin internet ni celulares (SB p.70). Los verbos <b>regulares</b> forman el pasado con <b>-ed</b> (SB p.71 y Grammar practice p.91).</p>
<ul class="ex-list">
  <li><span class="en">We listened to cassettes.</span><span class="es">Escuchábamos casetes.</span></li>
  <li><span class="en">My brother worked in a hotel.</span><span class="es">Mi hermano trabajó en un hotel.</span></li>
  <li><span class="en">They didn't watch TV.</span><span class="es">No vieron televisión.</span></li>
</ul>
<p>El negativo es igual que con los irregulares: <b>didn't + verbo base</b>.</p>

<h3>Cómo se escribe la -ed (Grammar practice p.91)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Regla</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>La mayoría: <b>+ ed</b></td><td>work → worked · watch → watched</td></tr>
    <tr><td>Termina en <b>e</b>: <b>+ d</b></td><td>live → lived · dance → danced</td></tr>
    <tr><td>Consonante + <b>y</b>: <b>y → ied</b></td><td>study → studied · try → tried</td></tr>
    <tr><td>Vocal + <b>y</b>: <b>+ ed</b></td><td>play → played · enjoy → enjoyed</td></tr>
    <tr><td>Consonante + vocal + consonante: <b>duplica</b></td><td>stop → stopped · plan → planned</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · 2A y 3C</div><p>Son las mismas ideas que <i>study → studies</i> (2A) y <i>stop → stopping</i> (3C). Ojo: en inglés de Estados Unidos <b>travel → traveled</b>, con una sola l, como en el libro.</p></div>

<h3>Expresiones de tiempo pasado</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Expresión</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td><b>last</b> + tiempo</td><td><span class="en">last night · last week · last year · last summer</span></td></tr>
    <tr><td>tiempo + <b>ago</b></td><td><span class="en">two days ago · a week ago · a few years ago</span></td></tr>
    <tr><td><b>yesterday</b> + parte del día</td><td><span class="en">yesterday · yesterday morning · yesterday afternoon</span></td></tr>
    <tr><td><b>in</b> + año, década o siglo</td><td><span class="en">in 2010 · in the 1980s · in the 18th century</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Cuidado con el orden</div>
  <div class="pair"><span class="wrong"><span>I moved here ago five years.</span></span><span class="right">I moved here five years ago.</span></div>
  <div class="pair"><span class="wrong"><span>I watched a movie yesterday night.</span></span><span class="right">I watched a movie last night.</span></div>
  <p><i>ago</i> va <b>después</b> del tiempo (al revés que "hace" en español). Y el cuadro Look! (SB p.71) dice <b>last night</b>, nunca "yesterday night". Para la tarde-noche puedes decir <i>yesterday evening</i> o <i>last evening</i>.</p>
</div>`
});

/* ---------- 8C Pronunciación -ed ---------- */
U.pages.push({
  id: 'u8-pron-ed', lesson: '8C', skill: 'Pronunciación', title: 'Las terminaciones <i>-ed</i>',
  html: `
<p class="lead">En SB p.71 (ejercicio 6) escuchas que la <b>-ed</b> suena de tres maneras. Igual que la -s de 2A, depende del sonido final del verbo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sonido</th><th>Cuándo</th><th>Verbos</th></tr></thead>
  <tbody>
    <tr><td class="num ipa">/t/</td><td>después de sonidos sordos: p, k, s, sh, ch, f</td><td><span class="en">looked</span> · <span class="en">stopped</span> · <span class="en">watched</span> · <span class="en">worked</span></td></tr>
    <tr><td class="num ipa">/d/</td><td>después de sonidos sonoros y vocales</td><td><span class="en">changed</span> · <span class="en">played</span> · <span class="en">lived</span> · <span class="en">tried</span></td></tr>
    <tr><td class="num ipa">/ɪd/</td><td>después de <b>t</b> o <b>d</b>: una sílaba más</td><td><span class="en">wanted</span> · <span class="en">waited</span> · <span class="en">decided</span> · <span class="en">needed</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">El error más común</div><p>No digas "lúk-ed" ni "pléi-ed". Solo con <b>t</b> o <b>d</b> al final se agrega una sílaba: <i>wan-ted</i>, <i>de-ci-ded</i>. En los demás, la -ed es solo un sonido corto: <i>looked</i> suena "lukt".</p></div>
<h3>Escucha y repite</h3>
<ul class="ex-list">
  <li><span class="en">I cooked dinner last night.</span><span class="es">/t/ · Cociné la cena anoche.</span></li>
  <li><span class="en">We traveled to Petén last year.</span><span class="es">/d/ · Viajamos a Petén el año pasado.</span></li>
  <li><span class="en">She wanted a new laptop.</span><span class="es">/ɪd/ · Quería una laptop nueva.</span></li>
  <li><span class="en">They waited for the bus.</span><span class="es">/ɪd/ · Esperaron el bus.</span></li>
</ul>`
});

/* ---------- 8D Planear y tomar notas ---------- */
U.pages.push({
  id: 'u8-notas', lesson: '8D', skill: 'Escritura', title: 'Planear y tomar notas',
  html: `
<p class="lead">En 8D lees la historia de Tony y su terrible entrevista de trabajo (SB p.72). El cuadro Skill enseña a <b>planear</b> una historia sobre ti con cinco preguntas antes de escribir.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">When did it happen?</span></td><td>¿Cuándo pasó?</td></tr>
    <tr><td><span class="en">Where were you at the start?</span></td><td>¿Dónde estabas al principio?</td></tr>
    <tr><td><span class="en">What were the main events?</span></td><td>¿Qué pasó? (los hechos principales)</td></tr>
    <tr><td><span class="en">How did you feel at different times?</span></td><td>¿Cómo te sentiste en cada momento?</td></tr>
    <tr><td><span class="en">What happened in the end?</span></td><td>¿Qué pasó al final?</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Las preguntas con did</div><p>Úsalas como frases fijas para planear. Para responder, escribes notas cortas, no oraciones completas.</p></div>
<h3>Notas de ejemplo</h3>
<p>Así se ven las notas para la historia de la página siguiente:</p>
<div class="tbl-wrap"><table class="tbl">
  <tbody>
    <tr><td><b>When?</b></td><td>last month</td></tr>
    <tr><td><b>Where?</b></td><td>Guatemala City, bus station, with my brother</td></tr>
    <tr><td><b>Events</b></td><td>bus broke · waited 2 hours · lunch by the lake · boat to San Juan · photos</td></tr>
    <tr><td><b>Feelings</b></td><td>tired (bus) · worried (waiting) · happy (lake)</td></tr>
    <tr><td><b>The end</b></td><td>bought coffee for our parents · tired, but happy</td></tr>
  </tbody>
</table></div>
<h3>Palabras para decir cómo te sentiste</h3>
<div class="gloss">
  <span><b>tired</b> cansado</span>
  <span><b>stressed</b> estresado</span>
  <span><b>relaxed</b> relajado</span>
  <span><b>confident</b> seguro de mí</span>
  <span><b>surprised</b> sorprendido</span>
  <span><b>worried</b> preocupado</span>
</div>`
});

/* ---------- 8D Secuenciadores ---------- */
U.pages.push({
  id: 'u8-secuencia', lesson: '8D', skill: 'Escritura', title: 'Secuenciadores: <i>first, then, later, before, after</i>',
  html: `
<p class="lead">El Text builder de 8D (SB p.73) enseña palabras para ordenar los hechos de una historia en el tiempo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Español</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>First,</b></td><td>Primero,</td><td><span class="en">First, I got up late.</span></td></tr>
    <tr><td><b>Then</b></td><td>Luego, después</td><td><span class="en">Then I took a shower.</span></td></tr>
    <tr><td><b>Later,</b></td><td>Más tarde,</td><td><span class="en">Later, I went out for coffee.</span></td></tr>
    <tr><td><b>Before</b></td><td>Antes de</td><td><span class="en">Before work, I had breakfast.</span></td></tr>
    <tr><td><b>After</b></td><td>Después de</td><td><span class="en">After I arrived, I called my mom.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">before y after</div><p>Van con un sustantivo o con una oración: <span class="en">before the interview</span> · <span class="en">after I got home</span>. Ojo: <i>after</i> solo, sin nada después, no se usa para "después"; para eso está <b>then</b> o <b>later</b>.</p></div>

<h3>Historia modelo</h3>
<p>Toca cada párrafo para escucharlo. En color: <span class="hl-cn">secuenciadores</span> y <span class="hl-oc">verbos en pasado</span>.</p>
<div class="reading paras">
  <div class="rtitle">A long day at the lake</div>
  <p><span class="en" data-n="1">Last month, I <span class="hl-oc">went</span> to Lake Atitlán with my brother. We <span class="hl-oc">wanted</span> to spend the day in Panajachel.</span><span class="en" data-n="2"><span class="hl-cn">First,</span> we <span class="hl-oc">got</span> up very early and <span class="hl-oc">took</span> a bus from Guatemala City. I <span class="hl-oc">felt</span> very tired. <span class="hl-cn">Then</span> the bus <span class="hl-oc">stopped</span> because it was broken, and we <span class="hl-oc">waited</span> for two hours! I <span class="hl-oc">was</span> really worried. <span class="hl-cn">Later,</span> another bus <span class="hl-oc">arrived</span>, and we finally <span class="hl-oc">got</span> to Panajachel at two o'clock.</span><span class="en" data-n="3"><span class="hl-cn">After</span> we <span class="hl-oc">arrived</span>, we <span class="hl-oc">had</span> lunch in a small restaurant next to the lake. <span class="hl-cn">Then</span> we <span class="hl-oc">took</span> a boat to San Juan La Laguna. The views of the volcanoes <span class="hl-oc">were</span> amazing, and I <span class="hl-oc">took</span> a lot of photos.</span><span class="en" data-n="4"><span class="hl-cn">Before</span> we <span class="hl-oc">went</span> home, we <span class="hl-oc">bought</span> some coffee for our parents. We <span class="hl-oc">were</span> tired, but we <span class="hl-oc">were</span> very happy. It <span class="hl-oc">was</span> a great day!</span></p>
</div>
<div class="note tip"><div class="nt">La estructura del libro (SB p.73, ejercicio 10)</div><p>Primero una <b>introducción</b> (cuándo, dónde, con quién). Después los <b>hechos</b> en orden, con cómo te sentiste. Al final, <b>qué pasó</b>.</p></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'u8-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y verbos de los textos con su pasado.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">8A</span><span class="lt"><b>La casa de tu infancia</b><span>Escribe qué aparatos e inventos había en tu casa cuando eras niño. Usa there was / there were y had / didn't have.</span></span><span class="lp">SB p.67</span></div>
  <div class="lesson"><span class="lc">8B</span><span class="lt"><b>Una persona famosa</b><span>Escribe un párrafo sobre la vida de una persona famosa, con las etapas de la vida.</span></span><span class="lp">SB p.69</span></div>
  <div class="lesson"><span class="lc">8C</span><span class="lt"><b>Diez años de tu vida</b><span>Elige diez años de tu vida y escribe una cosa importante que pasó en cada uno.</span></span><span class="lp">SB p.71</span></div>
  <div class="lesson"><span class="lc">8D</span><span class="lt"><b>Adivina la película</b><span>Cuenta lo que pasa en una película conocida con secuenciadores, sin decir el nombre.</span></span><span class="lp">SB p.73</span></div>
</div>

<h3>Verbos regulares de los textos</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">share</span></td><td>shared</td><td>compartir</td></tr>
    <tr><td><span class="en">use</span></td><td>used</td><td>usar</td></tr>
    <tr><td><span class="en">decide</span></td><td>decided</td><td>decidir</td></tr>
    <tr><td><span class="en">stop</span></td><td>stopped</td><td>dejar de, parar</td></tr>
    <tr><td><span class="en">change</span></td><td>changed</td><td>cambiar</td></tr>
    <tr><td><span class="en">save</span></td><td>saved</td><td>ahorrar</td></tr>
    <tr><td><span class="en">worry</span></td><td>worried</td><td>preocuparse</td></tr>
    <tr><td><span class="en">travel</span></td><td>traveled</td><td>viajar</td></tr>
    <tr><td><span class="en">prepare</span></td><td>prepared</td><td>preparar</td></tr>
    <tr><td><span class="en">check</span></td><td>checked</td><td>revisar</td></tr>
    <tr><td><span class="en">miss</span></td><td>missed</td><td>perder (el tren, el bus)</td></tr>
    <tr><td><span class="en">arrive</span></td><td>arrived</td><td>llegar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u8-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: was / were y el pasado simple',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. was, were, there was, there were', items: [
      { id: 'u8-g01', k: 'blank', q: 'I ___ at home last night.', a: ['was'], why: 'I → was.' },
      { id: 'u8-g02', k: 'blank', q: 'My grandparents ___ farmers.', a: ['were'], why: 'they (my grandparents) → were.' },
      { id: 'u8-g03', k: 'blank', q: 'It ___ very cold yesterday. (negativo)', a: ["wasn't", 'was not'], why: 'It → wasn\'t.' },
      { id: 'u8-g04', k: 'blank', q: 'We ___ at school on Monday. (negativo)', a: ["weren't", 'were not'], why: 'We → weren\'t.' },
      { id: 'u8-g05', k: 'mc', q: "There ___ a radio in my grandmother's kitchen.", o: ['were', 'was'], a: 'was', why: 'Una radio (singular): there was.' },
      { id: 'u8-g06', k: 'mc', q: 'There ___ many cars in the 1930s.', o: ["weren't", "wasn't"], a: "weren't", why: 'cars es plural: there weren\'t.' },
      { id: 'u8-g07', k: 'write', instr: 'Traduce al inglés:', q: 'Nací en 1995.', a: ['I was born in 1995'], show: 'I was born in 1995.', why: 'nacer = be born: I was born, nunca "I born".' }
    ]},
    { title: 'B. Verbos irregulares', items: [
      { id: 'u8-g08', k: 'write', instr: 'Escribe el pasado:', q: 'go', a: ['went'], why: 'go → went.' },
      { id: 'u8-g09', k: 'write', instr: 'Escribe el pasado:', q: 'have', a: ['had'], why: 'have → had.' },
      { id: 'u8-g10', k: 'write', instr: 'Escribe el pasado:', q: 'buy', a: ['bought'], why: 'buy → bought.' },
      { id: 'u8-g11', k: 'write', instr: 'Escribe el pasado:', q: 'see', a: ['saw'], why: 'see → saw.' },
      { id: 'u8-g12', k: 'write', instr: 'Escribe el pasado:', q: 'eat', a: ['ate'], why: 'eat → ate.' },
      { id: 'u8-g13', k: 'write', instr: 'Escribe el pasado:', q: 'write', a: ['wrote'], why: 'write → wrote.' },
      { id: 'u8-g14', k: 'blank', q: 'We ___ (make) a cake yesterday.', a: ['made'], why: 'make → made.' },
      { id: 'u8-g15', k: 'mc', instr: '¿Cuál es correcta?', o: ["I didn't go to work yesterday.", "I didn't went to work yesterday.", "I don't went to work yesterday."], a: "I didn't go to work yesterday.", why: 'didn\'t + verbo base.' },
      { id: 'u8-g16', k: 'write', instr: 'Escribe en negativo:', q: 'She bought a new phone.', a: ["She didn't buy a new phone", 'She did not buy a new phone'], show: "She didn't buy a new phone.", why: 'didn\'t + buy (forma base).' }
    ]},
    { title: 'C. Verbos regulares y expresiones de tiempo', items: [
      { id: 'u8-g17', k: 'write', instr: 'Escribe el pasado:', q: 'study', a: ['studied'], why: 'Consonante + y: y → ied.' },
      { id: 'u8-g18', k: 'write', instr: 'Escribe el pasado:', q: 'stop', a: ['stopped'], why: 'Consonante + vocal + consonante: se duplica la p.' },
      { id: 'u8-g19', k: 'write', instr: 'Escribe el pasado:', q: 'play', a: ['played'], why: 'Vocal + y: solo + ed.' },
      { id: 'u8-g20', k: 'write', instr: 'Escribe el pasado:', q: 'live', a: ['lived'], why: 'Termina en e: solo + d.' },
      { id: 'u8-g21', k: 'blank', q: 'They ___ (travel) across Guatemala last year.', a: ['traveled', 'travelled'], why: 'En inglés de EE. UU.: traveled.' },
      { id: 'u8-g22', k: 'mc', q: 'I watched a movie ___ night.', o: ['last', 'yesterday', 'ago'], a: 'last', why: 'last night, nunca "yesterday night" (Look!, SB p.71).' },
      { id: 'u8-g23', k: 'mc', q: 'We moved to Mixco five years ___.', o: ['ago', 'last', 'in'], a: 'ago', why: 'tiempo + ago: five years ago.' },
      { id: 'u8-g24', k: 'mc', q: 'My dad opened his store ___ 1998.', o: ['in', 'ago', 'last'], a: 'in', why: 'Con un año: in 1998.' },
      { id: 'u8-g25', k: 'mc', q: 'She called me ___ morning.', o: ['yesterday', 'last', 'ago'], a: 'yesterday', why: 'yesterday morning.' },
      { id: 'u8-g26', k: 'write', instr: 'Corrige la oración:', q: 'I visited my aunt ago two weeks.', a: ['I visited my aunt two weeks ago'], show: 'I visited my aunt two weeks ago.', why: 'ago va después del tiempo.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario y destrezas ---------- */
U.pages.push({
  id: 'u8-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: inventos, etapas, frases y secuenciadores',
  html: `<p class="lead">Vocabulario de la unidad, frases, secuenciadores y la pronunciación de -ed.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Inventos', items: [
      { id: 'u8-v01', k: 'write', instr: 'Traduce al inglés:', q: 'refrigeradora', a: ['fridge', 'a fridge', 'refrigerator'], show: 'fridge', why: 'refrigeradora = fridge.' },
      { id: 'u8-v02', k: 'write', instr: 'Traduce al inglés:', q: 'aspiradora', a: ['vacuum cleaner', 'a vacuum cleaner'], why: 'aspiradora = vacuum cleaner.' },
      { id: 'u8-v03', k: 'write', instr: 'Traduce al inglés:', q: 'lavaplatos (la máquina)', a: ['dishwasher', 'a dishwasher'], why: 'lavaplatos = dishwasher.' },
      { id: 'u8-v04', k: 'mc', q: 'You use this to cook food quickly.', o: ['microwave', 'freezer', 'dryer'], a: 'microwave', why: 'microwave = microondas.' },
      { id: 'u8-v05', k: 'mc', q: 'You use this to find a place.', o: ['GPS', 'toaster', 'CD player'], a: 'GPS', why: 'El GPS te ayuda a encontrar un lugar.' }
    ]},
    { title: 'B. Etapas de la vida', items: [
      { id: 'u8-v06', k: 'mc', q: "My grandfather ___ when he was 65. Now he doesn't work.", o: ['retired', 'got married', 'started school'], a: 'retired', why: 'retire = jubilarse.' },
      { id: 'u8-v07', k: 'mc', q: 'Children ___ school when they are six.', o: ['start', 'retire', 'get'], a: 'start', why: 'start school = empezar la escuela.' },
      { id: 'u8-v08', k: 'mc', q: 'They got ___ in 2015, and they have two children now.', o: ['married', 'born', 'a degree'], a: 'married', why: 'get married = casarse.' },
      { id: 'u8-v09', k: 'write', instr: 'Traduce al inglés:', q: 'conseguir un trabajo', a: ['get a job'], why: 'conseguir trabajo = get a job.' },
      { id: 'u8-v10', k: 'write', instr: 'Traduce al inglés:', q: 'ir a la universidad', a: ['go to college'], why: 'En EE. UU.: go to college.' }
    ]},
    { title: 'C. Frases hechas', items: [
      { id: 'u8-v11', k: 'mc', q: 'A: "See you tomorrow." B: "___"', o: ['Bye for now!', 'First of all.', 'What do you do?'], a: 'Bye for now!', why: 'Bye for now! = ¡Hasta luego!' },
      { id: 'u8-v12', k: 'mc', q: 'A: "Can I use your phone?" B: "___"', o: ['Of course you can!', 'Bye for now!', "I'm just in time."], a: 'Of course you can!', why: 'Para dar permiso: Of course you can!' },
      { id: 'u8-v13', k: 'mc', q: '"First of all" significa…', o: ['primero que todo', 'por último', 'de vez en cuando'], a: 'primero que todo', why: 'First of all = primero que todo.' }
    ]},
    { title: 'D. Secuenciadores', items: [
      { id: 'u8-v14', k: 'mc', q: '___, I got up. Then I had breakfast.', o: ['First', 'After', 'Before'], a: 'First', why: 'Para el primer hecho: First.' },
      { id: 'u8-v15', k: 'mc', q: 'I always have a coffee ___ I go to work.', o: ['before', 'then', 'first'], a: 'before', why: 'before + oración: antes de ir al trabajo.' },
      { id: 'u8-v16', k: 'mc', q: '___ the movie, we went to a restaurant.', o: ['After', 'Then', 'First'], a: 'After', why: 'After + sustantivo (the movie).' },
      { id: 'u8-v17', k: 'mc', q: 'I felt very tired. ___, I fell asleep on the sofa.', o: ['Later', 'Before', 'After'], a: 'Later', why: 'Later = más tarde.' }
    ]},
    { title: 'E. El sonido de -ed', items: [
      { id: 'u8-v18', k: 'mc', q: '¿Cómo suena la -ed de wanted?', o: ['/ɪd/, una sílaba más', '/t/', '/d/'], a: '/ɪd/, una sílaba más', why: 'wanted termina en t: wan-ted.' },
      { id: 'u8-v19', k: 'mc', q: '¿Cómo suena la -ed de stopped?', o: ['/t/', '/ɪd/, una sílaba más', '/d/'], a: '/t/', why: 'Después de p (sonido sordo): /t/, "stopt".' },
      { id: 'u8-v20', k: 'mc', q: '¿Cómo suena la -ed de played?', o: ['/d/', '/t/', '/ɪd/, una sílaba más'], a: '/d/', why: 'Después de vocal: /d/, "pleid".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8A ---------- */
U.pages.push({
 "id": "u8-ewb-8a",
 "lesson": "eWorkbook",
 "skill": "8A · Language",
 "title": "Como en tu eWorkbook: 8A",
 "html": "<p class=\"lead\">Las mismas actividades de tu plataforma (<i>Level 1 eWorkbook</i>, Unit 8), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Esta unidad aún no la has hecho en la plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: was o were",
   "note": "Como en la plataforma: elige la forma correcta.",
   "items": [
    {
     "id": "u8-ew001",
     "k": "mc",
     "q": "My grandparents ___ farmers.",
     "o": [
      "were",
      "was",
      "wasn't"
     ],
     "a": "were",
     "why": "they → were."
    },
    {
     "id": "u8-ew002",
     "k": "mc",
     "q": "The movie ___ very long. Three hours!",
     "o": [
      "was",
      "were",
      "weren't"
     ],
     "a": "was",
     "why": "it → was."
    },
    {
     "id": "u8-ew003",
     "k": "mc",
     "q": "We ___ at home yesterday. We were at the beach.",
     "o": [
      "weren't",
      "wasn't",
      "was"
     ],
     "a": "weren't",
     "why": "we → weren't."
    },
    {
     "id": "u8-ew004",
     "k": "mc",
     "q": "There ___ a TV in my room when I was a child.",
     "o": [
      "wasn't",
      "weren't",
      "were"
     ],
     "a": "wasn't",
     "why": "Singular: there wasn't."
    },
    {
     "id": "u8-ew005",
     "k": "mc",
     "q": "There ___ two cars in the garage.",
     "o": [
      "were",
      "was",
      "wasn't"
     ],
     "a": "were",
     "why": "Plural: there were."
    },
    {
     "id": "u8-ew006",
     "k": "mc",
     "q": "I ___ tired, so I went to bed early.",
     "o": [
      "was",
      "were",
      "weren't"
     ],
     "a": "was",
     "why": "I → was."
    }
   ]
  },
  {
   "title": "2 · Grammar: el pasado simple",
   "note": "Como en la plataforma: completa con el pasado simple del verbo entre paréntesis.",
   "items": [
    {
     "id": "u8-ew007",
     "k": "blank",
     "q": "Last month, I ___ (be) in Petén.",
     "a": [
      "was"
     ],
     "why": "I → was."
    },
    {
     "id": "u8-ew008",
     "k": "blank",
     "q": "I ___ (go) with my cousins.",
     "a": [
      "went"
     ],
     "why": "go → went."
    },
    {
     "id": "u8-ew009",
     "k": "blank",
     "q": "We ___ (have) a great time.",
     "a": [
      "had"
     ],
     "why": "have → had."
    },
    {
     "id": "u8-ew010",
     "k": "blank",
     "q": "We ___ (see) the pyramids at Tikal.",
     "a": [
      "saw"
     ],
     "why": "see → saw."
    },
    {
     "id": "u8-ew011",
     "k": "blank",
     "q": "My cousin ___ (take) a lot of photos.",
     "a": [
      "took"
     ],
     "why": "take → took."
    },
    {
     "id": "u8-ew012",
     "k": "blank",
     "q": "We ___ (eat) fish next to the lake.",
     "a": [
      "ate"
     ],
     "why": "eat → ate."
    },
    {
     "id": "u8-ew013",
     "k": "blank",
     "q": "We ___ (not / sleep) much. It was very hot!",
     "a": [
      "didn't sleep",
      "did not sleep"
     ],
     "show": "didn't sleep",
     "why": "didn't + verbo."
    },
    {
     "id": "u8-ew014",
     "k": "blank",
     "q": "I ___ (buy) a hat for my mom.",
     "a": [
      "bought"
     ],
     "why": "buy → bought."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: el acento con was y were",
   "note": "En la plataforma subrayas las palabras con acento. Aquí escucha y elige el grupo con acento: was y were van débiles. Después repite.",
   "items": [
    {
     "id": "u8-ew015",
     "k": "mc",
     "say": "My dad was a teacher.",
     "q": "My dad was a teacher.",
     "o": [
      "dad · teacher",
      "my · was",
      "was · a"
     ],
     "a": "dad · teacher",
     "why": "was débil."
    },
    {
     "id": "u8-ew016",
     "k": "mc",
     "say": "We were in Xela.",
     "q": "We were in Xela.",
     "o": [
      "Xela",
      "we · were",
      "were · in"
     ],
     "a": "Xela",
     "why": "were débil."
    },
    {
     "id": "u8-ew017",
     "k": "mc",
     "say": "The food was delicious.",
     "q": "The food was delicious.",
     "o": [
      "food · delicious",
      "the · was",
      "was · the"
     ],
     "a": "food · delicious",
     "why": "was débil."
    },
    {
     "id": "u8-ew018",
     "k": "mc",
     "say": "It wasn't very cold.",
     "q": "It wasn't very cold.",
     "o": [
      "wasn't · cold",
      "it · very",
      "it · was"
     ],
     "a": "wasn't · cold",
     "why": "wasn't es fuerte."
    },
    {
     "id": "u8-ew019",
     "k": "mc",
     "say": "They weren't at home.",
     "q": "They weren't at home.",
     "o": [
      "weren't · home",
      "they · at",
      "at · they"
     ],
     "a": "weren't · home",
     "why": "weren't es fuerte."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: los inventos",
   "note": "Como en la plataforma: completa con las palabras del cuadro.",
   "bank": [
    "CD player",
    "digital camera",
    "dishwasher",
    "laptop",
    "microwave",
    "toaster",
    "washing machine"
   ],
   "items": [
    {
     "id": "u8-ew020",
     "k": "drop",
     "q": "I can't live without my ___. I use it for school and for work.",
     "o": [
      "CD player",
      "digital camera",
      "dishwasher",
      "laptop",
      "microwave",
      "toaster",
      "washing machine"
     ],
     "a": "laptop",
     "why": "laptop = computadora portátil."
    },
    {
     "id": "u8-ew021",
     "k": "drop",
     "q": "Heat your food in the ___. It only takes two minutes.",
     "o": [
      "CD player",
      "digital camera",
      "dishwasher",
      "laptop",
      "microwave",
      "toaster",
      "washing machine"
     ],
     "a": "microwave",
     "why": "microwave = microondas."
    },
    {
     "id": "u8-ew022",
     "k": "drop",
     "q": "Put the bread in the ___ for breakfast.",
     "o": [
      "CD player",
      "digital camera",
      "dishwasher",
      "laptop",
      "microwave",
      "toaster",
      "washing machine"
     ],
     "a": "toaster",
     "why": "toaster = tostadora."
    },
    {
     "id": "u8-ew023",
     "k": "drop",
     "q": "My grandma takes great photos with her ___.",
     "o": [
      "CD player",
      "digital camera",
      "dishwasher",
      "laptop",
      "microwave",
      "toaster",
      "washing machine"
     ],
     "a": "digital camera",
     "why": "digital camera."
    },
    {
     "id": "u8-ew024",
     "k": "drop",
     "q": "We don't wash the plates by hand. We have a ___.",
     "o": [
      "CD player",
      "digital camera",
      "dishwasher",
      "laptop",
      "microwave",
      "toaster",
      "washing machine"
     ],
     "a": "dishwasher",
     "why": "dishwasher = lavaplatos."
    },
    {
     "id": "u8-ew025",
     "k": "drop",
     "q": "My dad still listens to music on his old ___.",
     "o": [
      "CD player",
      "digital camera",
      "dishwasher",
      "laptop",
      "microwave",
      "toaster",
      "washing machine"
     ],
     "a": "CD player",
     "why": "CD player."
    },
    {
     "id": "u8-ew026",
     "k": "drop",
     "q": "Put your dirty clothes in the ___.",
     "o": [
      "CD player",
      "digital camera",
      "dishwasher",
      "laptop",
      "microwave",
      "toaster",
      "washing machine"
     ],
     "a": "washing machine",
     "why": "washing machine = lavadora."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: completa la conversación",
   "note": "Como en la plataforma: completa la conversación con la palabra correcta.",
   "items": [
    {
     "id": "u8-ew027",
     "k": "blank",
     "q": "Abuela: When I was a child, there wasn't a lot of ___. (tecnología)",
     "a": [
      "technology"
     ],
     "why": "technology."
    },
    {
     "id": "u8-ew028",
     "k": "blank",
     "q": "Abuela: We had a black and white ___.",
     "a": [
      "TV",
      "television"
     ],
     "show": "TV",
     "why": "black and white TV."
    },
    {
     "id": "u8-ew029",
     "k": "blank",
     "q": "Nieto: Really? There was no ___ TV?",
     "a": [
      "color"
     ],
     "why": "color TV."
    },
    {
     "id": "u8-ew030",
     "k": "blank",
     "q": "Abuela: No! And we didn't have a ___. We washed our clothes by hand. (lavadora)",
     "a": [
      "washing machine"
     ],
     "why": "washing machine."
    },
    {
     "id": "u8-ew031",
     "k": "blank",
     "q": "Nieto: Did you have a ___? (refrigeradora)",
     "a": [
      "fridge",
      "refrigerator"
     ],
     "show": "fridge",
     "why": "fridge."
    },
    {
     "id": "u8-ew032",
     "k": "blank",
     "q": "Abuela: Yes, but it was small. And we listened to the ___ every night.",
     "a": [
      "radio"
     ],
     "why": "radio."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 8B ---------- */
U.pages.push({
 "id": "u8-ewb-8b",
 "lesson": "eWorkbook",
 "skill": "8B · Skills",
 "title": "Como en tu eWorkbook: 8B",
 "html": "<p class=\"lead\">Las etapas de la vida y los números, fechas y precios al escuchar.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: ordena las letras",
   "note": "Como en la plataforma: ordena las letras para escribir la etapa de la vida.",
   "items": [
    {
     "id": "u8-ew033",
     "k": "blank",
     "q": "EB NORB → ___",
     "a": [
      "be born"
     ],
     "why": "be born = nacer."
    },
    {
     "id": "u8-ew034",
     "k": "blank",
     "q": "TEG DARRIME → ___",
     "a": [
      "get married"
     ],
     "why": "get married = casarse."
    },
    {
     "id": "u8-ew035",
     "k": "blank",
     "q": "TEG A GREEDE → ___",
     "a": [
      "get a degree"
     ],
     "why": "get a degree = graduarse."
    },
    {
     "id": "u8-ew036",
     "k": "blank",
     "q": "TEG A BOJ → ___",
     "a": [
      "get a job"
     ],
     "why": "get a job."
    },
    {
     "id": "u8-ew037",
     "k": "blank",
     "q": "VEHA A LYIMAF → ___",
     "a": [
      "have a family"
     ],
     "why": "have a family."
    },
    {
     "id": "u8-ew038",
     "k": "blank",
     "q": "OG OT LEGLOCE → ___",
     "a": [
      "go to college"
     ],
     "why": "go to college."
    },
    {
     "id": "u8-ew039",
     "k": "blank",
     "q": "TRATS LOHOSC → ___",
     "a": [
      "start school"
     ],
     "why": "start school."
    }
   ]
  },
  {
   "title": "2 · Listening: las etapas que oyes",
   "note": "Como en la plataforma: escucha la vida de don Mario y marca las etapas que oyes.",
   "audio": {
    "label": "Don Mario",
    "say": [
     "Don Mario was born in Mazatenango in 1950.",
     "He finished school when he was seventeen.",
     "In 1968, he got a job in a bank.",
     "He got married in 1975, and he had a family: two daughters.",
     "He retired in 2015.",
     "Last year, he wrote a book about his life. It costs ninety-five quetzales."
    ]
   },
   "items": [
    {
     "id": "u8-ew040",
     "k": "check",
     "q": "Which life stages do you hear? (1)",
     "o": [
      "be born",
      "go to college",
      "get married",
      "finish school"
     ],
     "a": [
      "be born",
      "get married",
      "finish school"
     ],
     "why": "No fue a la universidad."
    },
    {
     "id": "u8-ew041",
     "k": "check",
     "q": "Which life stages do you hear? (2)",
     "o": [
      "have a family",
      "get divorced",
      "retire"
     ],
     "a": [
      "have a family",
      "retire"
     ],
     "why": "No se divorció."
    }
   ]
  },
  {
   "title": "3 · Listening: números, fechas y precios",
   "note": "Como en la plataforma: escucha otra vez y completa con números.",
   "items": [
    {
     "id": "u8-ew042",
     "k": "blank",
     "q": "Don Mario was born in ___.",
     "a": [
      "1950"
     ],
     "why": "nineteen fifty."
    },
    {
     "id": "u8-ew043",
     "k": "blank",
     "q": "He finished school when he was ___.",
     "a": [
      "17",
      "seventeen"
     ],
     "show": "17",
     "why": "seventeen."
    },
    {
     "id": "u8-ew044",
     "k": "blank",
     "q": "He got a job in a bank in ___.",
     "a": [
      "1968"
     ],
     "why": "nineteen sixty-eight."
    },
    {
     "id": "u8-ew045",
     "k": "blank",
     "q": "He got married in ___.",
     "a": [
      "1975"
     ],
     "why": "nineteen seventy-five."
    },
    {
     "id": "u8-ew046",
     "k": "blank",
     "q": "He had ___ daughters.",
     "a": [
      "2",
      "two"
     ],
     "show": "two",
     "why": "two daughters."
    },
    {
     "id": "u8-ew047",
     "k": "blank",
     "q": "He retired in ___.",
     "a": [
      "2015"
     ],
     "why": "twenty fifteen."
    },
    {
     "id": "u8-ew048",
     "k": "blank",
     "q": "His book costs Q___.",
     "a": [
      "95",
      "ninety-five"
     ],
     "show": "95",
     "why": "ninety-five quetzales."
    }
   ]
  },
  {
   "title": "4 · Listening: pasados irregulares",
   "note": "Como en la plataforma: escribe el pasado irregular.",
   "items": [
    {
     "id": "u8-ew049",
     "k": "write",
     "instr": "Pasado de:",
     "q": "write",
     "a": [
      "wrote"
     ],
     "show": "wrote.",
     "why": "write → wrote."
    },
    {
     "id": "u8-ew050",
     "k": "write",
     "instr": "Pasado de:",
     "q": "get",
     "a": [
      "got"
     ],
     "show": "got.",
     "why": "get → got."
    },
    {
     "id": "u8-ew051",
     "k": "write",
     "instr": "Pasado de:",
     "q": "have",
     "a": [
      "had"
     ],
     "show": "had.",
     "why": "have → had."
    },
    {
     "id": "u8-ew052",
     "k": "write",
     "instr": "Pasado de:",
     "q": "go",
     "a": [
      "went"
     ],
     "show": "went.",
     "why": "go → went."
    },
    {
     "id": "u8-ew053",
     "k": "write",
     "instr": "Pasado de:",
     "q": "meet",
     "a": [
      "met"
     ],
     "show": "met.",
     "why": "meet → met."
    },
    {
     "id": "u8-ew054",
     "k": "write",
     "instr": "Pasado de:",
     "q": "make",
     "a": [
      "made"
     ],
     "show": "made.",
     "why": "make → made."
    },
    {
     "id": "u8-ew055",
     "k": "write",
     "instr": "Pasado de:",
     "q": "come",
     "a": [
      "came"
     ],
     "show": "came.",
     "why": "come → came."
    },
    {
     "id": "u8-ew056",
     "k": "write",
     "instr": "Pasado de:",
     "q": "know",
     "a": [
      "knew"
     ],
     "show": "knew.",
     "why": "know → knew."
    }
   ]
  },
  {
   "title": "5 · Listening: frases hechas",
   "note": "Como en la plataforma: toca las palabras en orden para formar la frase hecha.",
   "items": [
    {
     "id": "u8-ew057",
     "k": "order",
     "w": [
      "I'm",
      "just",
      "in",
      "time",
      "!"
     ],
     "why": "Llegué justo a tiempo."
    },
    {
     "id": "u8-ew058",
     "k": "order",
     "w": [
      "First",
      "of",
      "all",
      ","
     ],
     "why": "Primero que todo."
    },
    {
     "id": "u8-ew059",
     "k": "order",
     "w": [
      "Of",
      "course",
      "you",
      "can",
      "!"
     ],
     "why": "¡Claro que puedes!"
    },
    {
     "id": "u8-ew060",
     "k": "order",
     "w": [
      "What",
      "do",
      "you",
      "do",
      "?"
     ],
     "why": "¿A qué te dedicas?"
    },
    {
     "id": "u8-ew061",
     "k": "order",
     "w": [
      "See",
      "you",
      "tomorrow",
      "!"
     ],
     "why": "Nos vemos mañana."
    },
    {
     "id": "u8-ew062",
     "k": "order",
     "w": [
      "Nice",
      "to",
      "meet",
      "you",
      "!"
     ],
     "why": "Mucho gusto."
    },
    {
     "id": "u8-ew063",
     "k": "order",
     "w": [
      "Have",
      "a",
      "nice",
      "day",
      "!"
     ],
     "why": "Que tengas buen día."
    },
    {
     "id": "u8-ew064",
     "k": "order",
     "w": [
      "How",
      "are",
      "you",
      "doing",
      "?"
     ],
     "why": "¿Cómo te va?"
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 8C ---------- */
U.pages.push({
 "id": "u8-ewb-8c",
 "lesson": "eWorkbook",
 "skill": "8C · Language",
 "title": "Como en tu eWorkbook: 8C",
 "html": "<p class=\"lead\">El pasado regular, las expresiones de tiempo y la pronunciación de <i>-ed</i>, como en tu plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: last, ago, yesterday o in",
   "note": "Como en la plataforma: completa la expresión de tiempo.",
   "items": [
    {
     "id": "u8-ew065",
     "k": "mc",
     "keepOrder": true,
     "q": "___ night",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "last",
     "why": "last night."
    },
    {
     "id": "u8-ew066",
     "k": "mc",
     "keepOrder": true,
     "q": "three days ___",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "ago",
     "why": "X + ago."
    },
    {
     "id": "u8-ew067",
     "k": "mc",
     "keepOrder": true,
     "q": "___ morning",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "yesterday",
     "why": "yesterday morning."
    },
    {
     "id": "u8-ew068",
     "k": "mc",
     "keepOrder": true,
     "q": "___ 2019",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "in",
     "why": "in + año."
    },
    {
     "id": "u8-ew069",
     "k": "mc",
     "keepOrder": true,
     "q": "___ month",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "last",
     "why": "last month."
    },
    {
     "id": "u8-ew070",
     "k": "mc",
     "keepOrder": true,
     "q": "a week ___",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "ago",
     "why": "a week ago."
    },
    {
     "id": "u8-ew071",
     "k": "mc",
     "keepOrder": true,
     "q": "___ afternoon",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "yesterday",
     "why": "yesterday afternoon."
    },
    {
     "id": "u8-ew072",
     "k": "mc",
     "keepOrder": true,
     "q": "___ the 1990s",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "in",
     "why": "in the 1990s."
    },
    {
     "id": "u8-ew073",
     "k": "mc",
     "keepOrder": true,
     "q": "___ summer",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "last",
     "why": "last summer."
    },
    {
     "id": "u8-ew074",
     "k": "mc",
     "keepOrder": true,
     "q": "twenty minutes ___",
     "o": [
      "last",
      "ago",
      "yesterday",
      "in"
     ],
     "a": "ago",
     "why": "X + ago."
    }
   ]
  },
  {
   "title": "2 · Grammar: verbos regulares",
   "note": "Como en la plataforma: completa el pasado regular. La primera letra ya está.",
   "items": [
    {
     "id": "u8-ew075",
     "k": "blank",
     "q": "Where were you yesterday? I w___ to see you.",
     "a": [
      "anted",
      "wanted"
     ],
     "show": "wanted",
     "why": "want → wanted."
    },
    {
     "id": "u8-ew076",
     "k": "blank",
     "q": "It was a great party! We d___ all night.",
     "a": [
      "anced",
      "danced"
     ],
     "show": "danced",
     "why": "dance → danced."
    },
    {
     "id": "u8-ew077",
     "k": "blank",
     "q": "I st___ at home on Sunday. I was tired.",
     "a": [
      "ayed",
      "stayed"
     ],
     "show": "stayed",
     "why": "stay → stayed."
    },
    {
     "id": "u8-ew078",
     "k": "blank",
     "q": "My mom c___ a delicious dinner.",
     "a": [
      "ooked",
      "cooked"
     ],
     "show": "cooked",
     "why": "cook → cooked."
    },
    {
     "id": "u8-ew079",
     "k": "blank",
     "q": "We v___ my grandparents in Cobán.",
     "a": [
      "isited",
      "visited"
     ],
     "show": "visited",
     "why": "visit → visited."
    },
    {
     "id": "u8-ew080",
     "k": "blank",
     "q": "The bus arr___ late.",
     "a": [
      "ived",
      "arrived"
     ],
     "show": "arrived",
     "why": "arrive → arrived."
    },
    {
     "id": "u8-ew081",
     "k": "blank",
     "q": "I st___ English for two hours.",
     "a": [
      "udied",
      "studied"
     ],
     "show": "studied",
     "why": "study → studied."
    },
    {
     "id": "u8-ew082",
     "k": "blank",
     "q": "He st___ the car and drove away.",
     "a": [
      "opped",
      "stopped"
     ],
     "show": "stopped",
     "why": "stop → stopped."
    }
   ]
  },
  {
   "title": "3 · Grammar: completa las conversaciones",
   "note": "Como en la plataforma: usa el pasado simple de los verbos del cuadro.",
   "bank": [
    "arrive",
    "cook",
    "dance",
    "fail",
    "listen",
    "not like",
    "not study",
    "stay",
    "visit",
    "watch"
   ],
   "items": [
    {
     "id": "u8-ew083",
     "k": "blank",
     "q": "\"What did you do last night?\" \"Nothing much. We ___ TV.\"",
     "a": [
      "watched"
     ],
     "why": "watch → watched."
    },
    {
     "id": "u8-ew084",
     "k": "blank",
     "q": "\"How was the exam?\" \"Terrible! I ___, so I failed.\"",
     "a": [
      "didn't study",
      "did not study"
     ],
     "show": "didn't study",
     "why": "didn't study."
    },
    {
     "id": "u8-ew085",
     "k": "blank",
     "q": "\"…and I ___ the exam!\" (fail)",
     "a": [
      "failed"
     ],
     "why": "fail → failed."
    },
    {
     "id": "u8-ew086",
     "k": "blank",
     "q": "\"Was the concert good?\" \"Yes! We ___ all night.\"",
     "a": [
      "danced"
     ],
     "why": "dance → danced."
    },
    {
     "id": "u8-ew087",
     "k": "blank",
     "q": "\"Did you like the movie?\" \"No, I ___ it.\"",
     "a": [
      "didn't like",
      "did not like"
     ],
     "show": "didn't like",
     "why": "didn't like."
    },
    {
     "id": "u8-ew088",
     "k": "blank",
     "q": "\"When did your sister get here?\" \"She ___ at six.\"",
     "a": [
      "arrived"
     ],
     "why": "arrive → arrived."
    },
    {
     "id": "u8-ew089",
     "k": "blank",
     "q": "\"Where were you on Sunday?\" \"We ___ my uncle in Antigua.\"",
     "a": [
      "visited"
     ],
     "why": "visit → visited."
    },
    {
     "id": "u8-ew090",
     "k": "blank",
     "q": "\"Who made dinner?\" \"My dad ___ it.\"",
     "a": [
      "cooked"
     ],
     "why": "cook → cooked."
    },
    {
     "id": "u8-ew091",
     "k": "blank",
     "q": "\"Did you go out?\" \"No, we ___ at home.\"",
     "a": [
      "stayed"
     ],
     "why": "stay → stayed."
    },
    {
     "id": "u8-ew092",
     "k": "blank",
     "q": "\"Did you hear the news?\" \"Yes, I ___ to the radio.\"",
     "a": [
      "listened"
     ],
     "why": "listen → listened."
    }
   ]
  },
  {
   "title": "4 · Grammar: el viaje a México",
   "note": "Como en la plataforma: escribe una palabra en cada espacio.",
   "items": [
    {
     "id": "u8-ew093",
     "k": "blank",
     "q": "I tr___ to Mexico to see my brother last year.",
     "a": [
      "aveled",
      "traveled"
     ],
     "show": "traveled",
     "why": "travel → traveled."
    },
    {
     "id": "u8-ew094",
     "k": "blank",
     "q": "He moved there three years ___.",
     "a": [
      "ago"
     ],
     "why": "X years ago."
    },
    {
     "id": "u8-ew095",
     "k": "blank",
     "q": "I arrived ___ March.",
     "a": [
      "in"
     ],
     "why": "in + mes."
    },
    {
     "id": "u8-ew096",
     "k": "blank",
     "q": "My brother ___ me at the airport. (meet)",
     "a": [
      "met"
     ],
     "why": "meet → met."
    },
    {
     "id": "u8-ew097",
     "k": "blank",
     "q": "We ___ a lot of tacos!",
     "a": [
      "ate",
      "had"
     ],
     "show": "ate",
     "why": "eat → ate."
    },
    {
     "id": "u8-ew098",
     "k": "blank",
     "q": "___ week, I called him. He's fine.",
     "a": [
      "Last"
     ],
     "why": "Last week."
    },
    {
     "id": "u8-ew099",
     "k": "blank",
     "q": "I ___ a great time.",
     "a": [
      "had"
     ],
     "why": "have → had."
    },
    {
     "id": "u8-ew100",
     "k": "blank",
     "q": "I came home ___ the end of March.",
     "a": [
      "at"
     ],
     "why": "at the end of."
    }
   ]
  },
  {
   "title": "5 · Pronunciation: la terminación -ed",
   "note": "Como en la plataforma: escucha y elige el sonido de -ed. Después repite.",
   "items": [
    {
     "id": "u8-ew101",
     "k": "mc",
     "keepOrder": true,
     "say": "We played soccer.",
     "q": "We played soccer.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/d/",
     "why": "played: /d/."
    },
    {
     "id": "u8-ew102",
     "k": "mc",
     "keepOrder": true,
     "say": "She wanted a new phone.",
     "q": "She wanted a new phone.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/ɪd/",
     "why": "wanted: /ɪd/ (después de t)."
    },
    {
     "id": "u8-ew103",
     "k": "mc",
     "keepOrder": true,
     "say": "I watched TV.",
     "q": "I watched TV.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/t/",
     "why": "watched: /t/."
    },
    {
     "id": "u8-ew104",
     "k": "mc",
     "keepOrder": true,
     "say": "They visited Tikal.",
     "q": "They visited Tikal.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/ɪd/",
     "why": "visited: /ɪd/."
    },
    {
     "id": "u8-ew105",
     "k": "mc",
     "keepOrder": true,
     "say": "He cooked dinner.",
     "q": "He cooked dinner.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/t/",
     "why": "cooked: /t/."
    },
    {
     "id": "u8-ew106",
     "k": "mc",
     "keepOrder": true,
     "say": "We listened to music.",
     "q": "We listened to music.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/d/",
     "why": "listened: /d/."
    },
    {
     "id": "u8-ew107",
     "k": "mc",
     "keepOrder": true,
     "say": "She needed help.",
     "q": "She needed help.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/ɪd/",
     "why": "needed: /ɪd/ (después de d)."
    },
    {
     "id": "u8-ew108",
     "k": "mc",
     "keepOrder": true,
     "say": "I danced all night.",
     "q": "I danced all night.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/t/",
     "why": "danced: /t/."
    },
    {
     "id": "u8-ew109",
     "k": "mc",
     "keepOrder": true,
     "say": "They arrived late.",
     "q": "They arrived late.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/d/",
     "why": "arrived: /d/."
    },
    {
     "id": "u8-ew110",
     "k": "mc",
     "keepOrder": true,
     "say": "He stopped the car.",
     "q": "He stopped the car.",
     "o": [
      "/t/",
      "/d/",
      "/ɪd/"
     ],
     "a": "/t/",
     "why": "stopped: /t/."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 8D ---------- */
U.pages.push({
 "id": "u8-ewb-8d",
 "lesson": "eWorkbook",
 "skill": "8D · Skills",
 "title": "Como en tu eWorkbook: 8D",
 "html": "<p class=\"lead\">Javier cuenta su peor cumpleaños. Los espacios (1)–(6) son secuenciadores.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">A terrible birthday</div>\n  <p><span class=\"en\" data-n=\"1\">Last Saturday was my birthday, but it was a terrible day. (1) ___, I woke up late, and there was no hot water for a shower.</span><span class=\"en\" data-n=\"2\">(2) ___ breakfast, I took the bus to the city. It was very slow. (3) ___, it started to rain, and I didn't have an umbrella.</span><span class=\"en\" data-n=\"3\">I met my friends at a restaurant. (4) ___, the waiter dropped my birthday cake on the floor!</span><span class=\"en\" data-n=\"4\">(5) ___, I went home and watched TV. But (6) ___ I went to bed, my mom called me and sang \"Happy Birthday\". That was the best part of the day.</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Writing: el orden de la historia",
   "note": "En la plataforma ordenas dibujos. Aquí ordena lo que pasó.",
   "items": [
    {
     "id": "u8-ew111",
     "k": "order",
     "lines": true,
     "q": "Parte 1",
     "w": [
      "He woke up late.",
      "He took the bus.",
      "It started to rain.",
      "He met his friends."
     ],
     "why": "Párrafos 1 a 3."
    },
    {
     "id": "u8-ew112",
     "k": "order",
     "lines": true,
     "q": "Parte 2",
     "w": [
      "The waiter dropped the cake.",
      "He went home.",
      "His mom called him."
     ],
     "why": "Párrafos 3 y 4."
    }
   ]
  },
  {
   "title": "2 · Writing: los secuenciadores",
   "note": "Como en la plataforma: completa los espacios (1)–(6) con las palabras del cuadro.",
   "bank": [
    "After",
    "before",
    "First",
    "Later",
    "Then"
   ],
   "items": [
    {
     "id": "u8-ew113",
     "k": "drop",
     "q": "(1) ___, I woke up late.",
     "o": [
      "After",
      "before",
      "First",
      "Later",
      "Then"
     ],
     "a": "First",
     "why": "First = primero."
    },
    {
     "id": "u8-ew114",
     "k": "drop",
     "q": "(2) ___ breakfast, I took the bus.",
     "o": [
      "After",
      "before",
      "First",
      "Later",
      "Then"
     ],
     "a": "After",
     "why": "After + sustantivo."
    },
    {
     "id": "u8-ew115",
     "k": "drop",
     "q": "(3) ___, it started to rain.",
     "o": [
      "After",
      "before",
      "First",
      "Later",
      "Then"
     ],
     "a": "Later",
     "why": "Later = más tarde."
    },
    {
     "id": "u8-ew116",
     "k": "drop",
     "q": "(4) ___, the waiter dropped my cake!",
     "o": [
      "After",
      "before",
      "First",
      "Later",
      "Then"
     ],
     "a": "Then",
     "why": "Then = luego."
    },
    {
     "id": "u8-ew117",
     "k": "drop",
     "q": "(5) ___, I went home and watched TV.",
     "o": [
      "After",
      "before",
      "First",
      "Later",
      "Then"
     ],
     "a": "Later",
     "why": "Later = más tarde."
    },
    {
     "id": "u8-ew118",
     "k": "drop",
     "q": "(6) But ___ I went to bed, my mom called me.",
     "o": [
      "After",
      "before",
      "First",
      "Later",
      "Then"
     ],
     "a": "before",
     "why": "before + oración."
    }
   ]
  },
  {
   "title": "3 · Writing: contesta",
   "note": "Como en la plataforma: contesta las preguntas sobre el día de Javier.",
   "items": [
    {
     "id": "u8-ew119",
     "k": "blank",
     "q": "When was his birthday? Last ___.",
     "a": [
      "Saturday"
     ],
     "why": "Párrafo 1."
    },
    {
     "id": "u8-ew120",
     "k": "blank",
     "q": "How did he get to the city? By ___.",
     "a": [
      "bus"
     ],
     "why": "Párrafo 2."
    },
    {
     "id": "u8-ew121",
     "k": "blank",
     "q": "What did the waiter drop? The birthday ___.",
     "a": [
      "cake"
     ],
     "why": "Párrafo 3."
    },
    {
     "id": "u8-ew122",
     "k": "blank",
     "q": "Who called him? His ___.",
     "a": [
      "mom",
      "mother"
     ],
     "show": "mom",
     "why": "Párrafo 4."
    }
   ]
  },
  {
   "title": "4 · Writing: tu historia",
   "note": "En la plataforma escribes sobre un día bueno o malo. Aquí elige la mejor opción; después escribe tu historia en tu cuaderno con secuenciadores.",
   "items": [
    {
     "id": "u8-ew123",
     "k": "mc",
     "q": "Para empezar tu historia:",
     "o": [
      "Last Sunday was a great day.",
      "Sunday great day.",
      "Is a great day Sunday."
     ],
     "a": "Last Sunday was a great day.",
     "why": "Pasado + cuándo."
    },
    {
     "id": "u8-ew124",
     "k": "mc",
     "q": "Para seguir:",
     "o": [
      "First, I had breakfast with my family.",
      "First, I have breakfast with my family.",
      "First, breakfast family."
     ],
     "a": "First, I had breakfast with my family.",
     "why": "First + pasado."
    },
    {
     "id": "u8-ew125",
     "k": "mc",
     "q": "Para terminar:",
     "o": [
      "Later, I went to bed. It was a great day!",
      "Later, I go to bed.",
      "Later bed."
     ],
     "a": "Later, I went to bed. It was a great day!",
     "why": "Later + pasado."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 8 ---------- */
U.pages.push({
 "id": "u8-ewb-rev",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 8",
 "title": "Como en tu eWorkbook: Review 8",
 "html": "<p class=\"lead\">Ana cuenta su visita a un museo de tecnología antigua. Las tres actividades usan el mismo audio.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: ¿qué inventos NO oyes?",
   "note": "Como en la plataforma: marca los tres inventos que NO oyes.",
   "audio": {
    "label": "Podcast: The museum of old things",
    "say": [
     "Last week, I visited a museum of old technology in Guatemala City.",
     "I saw a radio from 1950. It was very big!",
     "There was also a black and white TV and an old camera.",
     "My favorite thing was a robot from the 1980s. It talked and walked, but very slowly!",
     "I wanted to buy a small robot in the museum store, but it was very expensive."
    ]
   },
   "items": [
    {
     "id": "u8-ew126",
     "k": "check",
     "q": "Which three inventions don't you hear?",
     "o": [
      "radio",
      "microwave",
      "TV",
      "toaster",
      "camera",
      "dishwasher"
     ],
     "a": [
      "microwave",
      "toaster",
      "dishwasher"
     ],
     "why": "Oyes radio, TV y camera."
    }
   ]
  },
  {
   "title": "2 · Listening: elige",
   "note": "Como en la plataforma: escucha otra vez y elige.",
   "items": [
    {
     "id": "u8-ew127",
     "k": "mc",
     "keepOrder": true,
     "q": "The radio was very ___.",
     "o": [
      "big",
      "small"
     ],
     "a": "big",
     "why": "\"It was very big!\""
    },
    {
     "id": "u8-ew128",
     "k": "mc",
     "keepOrder": true,
     "q": "The robot was from the ___.",
     "o": [
      "1980s",
      "1950s"
     ],
     "a": "1980s",
     "why": "\"from the 1980s\"."
    },
    {
     "id": "u8-ew129",
     "k": "mc",
     "keepOrder": true,
     "q": "The robot walked ___.",
     "o": [
      "quickly",
      "slowly"
     ],
     "a": "slowly",
     "why": "\"but very slowly!\""
    }
   ]
  },
  {
   "title": "3 · Listening: una o dos palabras",
   "note": "Como en la plataforma: escucha otra vez y completa.",
   "items": [
    {
     "id": "u8-ew130",
     "k": "blank",
     "q": "Ana visited the museum last ___.",
     "a": [
      "week"
     ],
     "why": "\"Last week\"."
    },
    {
     "id": "u8-ew131",
     "k": "blank",
     "q": "The museum is in Guatemala ___.",
     "a": [
      "City"
     ],
     "why": "\"in Guatemala City\"."
    },
    {
     "id": "u8-ew132",
     "k": "blank",
     "q": "The radio was from ___.",
     "a": [
      "1950"
     ],
     "why": "\"a radio from 1950\"."
    },
    {
     "id": "u8-ew133",
     "k": "blank",
     "q": "The TV was black and ___.",
     "a": [
      "white"
     ],
     "why": "\"black and white TV\"."
    },
    {
     "id": "u8-ew134",
     "k": "blank",
     "q": "Her favorite thing was a ___.",
     "a": [
      "robot"
     ],
     "why": "\"a robot from the 1980s\"."
    },
    {
     "id": "u8-ew135",
     "k": "blank",
     "q": "She didn't buy a robot because it was very ___.",
     "a": [
      "expensive"
     ],
     "why": "\"it was very expensive\"."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 8 (lectura) ---------- */
U.pages.push({
 "id": "u8-ewb-rev-r",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 8",
 "title": "Como en tu eWorkbook: Review 8 (lectura)",
 "html": "<p class=\"lead\">Un blog sobre el invento de una abuela.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">My grandmother's invention</div>\n  <p><span class=\"en\" data-n=\"1\">My grandmother, Doña Elena, was born in Totonicapán in 1940. She was a cook, and she knew a lot about food.</span><span class=\"en\" data-n=\"2\">In 1965, she opened a small restaurant. Her tortillas were famous, but making them by hand was slow.</span><span class=\"en\" data-n=\"3\">One day, she had an idea. She asked her brother, a carpenter, to make a wooden tortilla press. It was easy to use, and it was fast!</span><span class=\"en\" data-n=\"4\">Soon, all the women in the town wanted one. In 1980, my grandmother and her brother started a small business, and they sold hundreds of presses.</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: ¿verdadero o falso?",
   "note": "Como en la plataforma: elige True o False.",
   "items": [
    {
     "id": "u8-ew136",
     "k": "mc",
     "keepOrder": true,
     "q": "Doña Elena knew a lot about food.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "Párrafo 1."
    },
    {
     "id": "u8-ew137",
     "k": "mc",
     "keepOrder": true,
     "q": "She opened a restaurant in 1940.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Nació en 1940; abrió el restaurante en 1965."
    },
    {
     "id": "u8-ew138",
     "k": "mc",
     "keepOrder": true,
     "q": "Making tortillas by hand was fast.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "\"was slow\"."
    },
    {
     "id": "u8-ew139",
     "k": "mc",
     "keepOrder": true,
     "q": "Her brother made the first tortilla press.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "Párrafo 3."
    },
    {
     "id": "u8-ew140",
     "k": "mc",
     "keepOrder": true,
     "q": "The press was difficult to use.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "\"It was easy to use\"."
    },
    {
     "id": "u8-ew141",
     "k": "mc",
     "keepOrder": true,
     "q": "They sold hundreds of presses.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "Párrafo 4."
    }
   ]
  },
  {
   "title": "2 · Reading: ordena",
   "note": "Como en la plataforma: ordena lo que pasó.",
   "items": [
    {
     "id": "u8-ew142",
     "k": "order",
     "lines": true,
     "q": "Parte 1",
     "w": [
      "Elena was born.",
      "She opened a restaurant.",
      "She had an idea."
     ],
     "why": "Párrafos 1 a 3."
    },
    {
     "id": "u8-ew143",
     "k": "order",
     "lines": true,
     "q": "Parte 2",
     "w": [
      "Her brother made a tortilla press.",
      "All the women wanted one.",
      "They started a business."
     ],
     "why": "Párrafos 3 y 4."
    }
   ]
  }
 ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u8-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>. Al terminar esta unidad toca el repaso de las unidades 7 y 8 (SB p.74–75). SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.66 · 8A</td><td>1, 3A, 3B</td><td>inventos; leer sobre las casas de los años 30, 60 y 90</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.105 · Vocabulary practice</td><td>1, 2</td><td>inventos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.67 · 8A</td><td>4A, 4B, 6A, 6B, 7A</td><td>was / were; pasado de verbos irregulares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.90 · Grammar practice</td><td>1, 2, 3</td><td>was / were, there was / there were, irregulares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.68 · 8B</td><td>1, 2</td><td>etapas de la vida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.106 · Vocabulary practice</td><td>Life stages 1, 2 · Irregular verbs 1, 2</td><td>etapas de la vida y verbos irregulares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.69 · 8B</td><td>5A</td><td>el infinitivo de los pasados irregulares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.69 · 8B</td><td>8</td><td>frases hechas (Listening builder)</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.70 · 8C</td><td>2, 3, 4</td><td>leer "Back to the 1980s"; verdadero o falso; formas afirmativas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.71 · 8C</td><td>5A, 5B, 8A, 9A</td><td>verbos regulares; tus oraciones en pasado</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.91 · Grammar practice</td><td>1, 2, 3</td><td>regulares, ortografía de -ed y expresiones de tiempo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.72–73 · 8D</td><td>2, 3, 4, 5, 6, 7, 8, 10</td><td>la historia de Tony; planear; secuenciadores; tu historia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.74–75</td><td>Review and Practice 7 y 8</td><td>repaso de las dos unidades</td><td><span class="prio p1">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.164 · 8A</td><td>1, 2, 3, 4</td><td>was / were, irregulares e inventos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.165 · 8B</td><td>1, 4, 5</td><td>etapas de la vida, irregulares y frases hechas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.166 · 8C</td><td>1, 2, 3, 4</td><td>regulares y expresiones de tiempo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.166 · 8C</td><td>5</td><td>el sonido de -ed (revisa con el audio)</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.167 · 8D</td><td>1, 2, 3, 4</td><td>la historia de Roberto, secuenciadores y tu historia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.173 · Writing practice</td><td>1, 2, 3, 4</td><td>la historia de Sandra; secuenciadores; tu historia sobre una comida</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.168–169</td><td>Review and Practice 8</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 8.4, 8.6, 8.8, 8.10, 8.13, 8.14, 8.15…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.112 y p.118: 8A y 8C): son en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
</ul>
<div class="note tip"><div class="nt">Tu examen de las unidades 7 y 8</div><p>En SB p.75 hay un cuadro Personal Best con una pregunta de cada lección (7A a 8D). Respóndelo completo sin mirar: si puedes, terminaste el Libro 1.</p></div>
<div class="note rev"><div class="nt">La lista de verbos irregulares</div><p>Está en SB p.119. Tiene tres columnas: el verbo, el pasado y una tercera forma (past participle) que todavía no necesitas.</p></div>`
});

/* ---------- Repaso de las unidades 7 y 8 ---------- */
U.pages.push({
  id: 'u8-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 7 y 8',
  html: `
<p class="lead">El último repaso del libro está en SB p.74–75. Aquí tienes ejercicios propios que mezclan las unidades 7 y 8, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.75)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Gramática', items: [
      { id: 'u8-rp01', k: 'mc', q: 'How ___ water do you drink a day?', o: ['much', 'many', 'often'], a: 'much', why: 'water es incontable: How much (7C).' },
      { id: 'u8-rp02', k: 'mc', q: 'How ___ people are there for dinner?', o: ['many', 'much', 'often'], a: 'many', why: 'people se cuenta: How many (7C).' },
      { id: 'u8-rp03', k: 'mc', q: "There isn't ___ milk in the fridge.", o: ['any', 'some', 'a'], a: 'any', why: 'Negativo con incontable: any (7A).' },
      { id: 'u8-rp04', k: 'mc', q: 'I need some tomatoes and ___ onion.', o: ['an', 'some', 'any'], a: 'an', why: 'Una cebolla (contable singular): an (7A).' },
      { id: 'u8-rp05', k: 'mc', q: "My nephew doesn't eat ___ vegetables.", o: ['many', 'much', 'a little'], a: 'many', why: 'Negativo con contable: not many (7C).' },
      { id: 'u8-rp06', k: 'mc', q: 'Last night, there ___ any bread in the store.', o: ["wasn't", "weren't", "isn't"], a: "wasn't", why: 'bread es incontable y es pasado: there wasn\'t (8A).' },
      { id: 'u8-rp07', k: 'blank', q: 'When she ___ (be) seventeen, she moved to the city.', a: ['was'], why: 'she → was (8A).' },
      { id: 'u8-rp08', k: 'blank', q: 'We ___ (spend) three hours at the museum.', a: ['spent'], why: 'spend → spent (irregular, SB p.119).' },
      { id: 'u8-rp09', k: 'write', instr: 'Escribe en pasado empezando con Yesterday,', q: 'I eat breakfast at home.', a: ['Yesterday, I ate breakfast at home', 'Yesterday I ate breakfast at home'], show: 'Yesterday, I ate breakfast at home.', why: 'eat → ate (8B).' },
      { id: 'u8-rp10', k: 'write', instr: 'Escribe en pasado empezando con Last weekend,', q: 'They visit their grandparents.', a: ['Last weekend, they visited their grandparents', 'Last weekend they visited their grandparents'], show: 'Last weekend, they visited their grandparents.', why: 'visit → visited (regular, 8C).' }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'u8-rp11', k: 'mc', q: 'apple · pear · banana · cabbage', o: ['cabbage', 'apple', 'pear', 'banana'], a: 'cabbage', why: 'cabbage es verdura; las demás son frutas (7A).' },
      { id: 'u8-rp12', k: 'mc', q: 'bottle · jar · box · cheese', o: ['cheese', 'bottle', 'jar', 'box'], a: 'cheese', why: 'cheese es comida; los demás son recipientes (7C).' },
      { id: 'u8-rp13', k: 'mc', q: 'fridge · microwave · freezer · smartphone', o: ['smartphone', 'fridge', 'microwave', 'freezer'], a: 'smartphone', why: 'Los demás son aparatos de cocina (8A).' },
      { id: 'u8-rp14', k: 'mc', q: 'get married · retire · be born · dishwasher', o: ['dishwasher', 'get married', 'retire', 'be born'], a: 'dishwasher', why: 'dishwasher es un invento; los demás son etapas de la vida (8B).' },
      { id: 'u8-rp15', k: 'mc', instr: 'Para pedir la cuenta dices…', o: ['Could we have the check, please?', 'Give me the check.', 'I want check.'], a: 'Could we have the check, please?', why: 'Frase del Conversation builder (7D).' },
      { id: 'u8-rp16', k: 'mc', q: 'went es el pasado de…', o: ['go', 'want', 'win'], a: 'go', why: 'go → went. want → wanted y win → won.' }
    ]}
  ],
  checklist: [
    '7A · Nombro cinco verduras.',
    '7A · Digo tres comidas incontables.',
    '7B · Nombro dos pronombres y dos adjetivos posesivos.',
    '7C · Escribo dos preguntas: una con How much…? y otra con How many…?',
    '7C · Escribo una oración con a few.',
    '7D · Digo tres frases para pedir comida en un restaurante.',
    '8A · Nombro cinco aparatos de cocina.',
    '8A · Escribo una oración con there weren\'t.',
    '8B · Nombro seis etapas importantes de la vida.',
    '8C · Escribo dos oraciones que empiezan con a few years ago.',
    '8C · Escribo seis verbos regulares en pasado.',
    '8D · Escribo tres cosas que hice ayer con first, then y later.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u8-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Inventos</b></td><td>fridge · microwave · dishwasher · vacuum cleaner · laptop · smartphone · GPS</td></tr>
    <tr><td><b>was / were</b></td><td>I was · you were · it wasn't · they weren't</td></tr>
    <tr><td><b>Había</b></td><td>There was a radio. · There were a lot of books. · There wasn't a TV.</td></tr>
    <tr><td><b>Irregulares</b></td><td>went · had · bought · saw · ate · made · took · got</td></tr>
    <tr><td><b>Regulares</b></td><td>worked · lived · studied · played · stopped · traveled</td></tr>
    <tr><td><b>Negativo</b></td><td>I <b>didn't go</b>. · She <b>didn't buy</b> it.</td></tr>
    <tr><td><b>-ed</b></td><td>/t/ looked · /d/ played · /ɪd/ wanted</td></tr>
    <tr><td><b>Tiempo</b></td><td>last night · two days ago · yesterday morning · in 2010</td></tr>
    <tr><td><b>Etapas</b></td><td>I was born · start school · get a job · get married · retire</td></tr>
    <tr><td><b>Años</b></td><td>1985 nineteen eighty-five · 2008 two thousand eight · the 1980s</td></tr>
    <tr><td><b>Secuencia</b></td><td>First, … Then … Later, … Before … After …</td></tr>
  </tbody>
</table></div>
<h3>¡Terminaste el Libro 1!</h3>
<p>Antes de seguir, haz el repaso de las unidades 7 y 8: el de la sección anterior y el del libro (SB p.74–75). En la página siguiente tienes la lista completa de verbos irregulares del libro (SB p.119) para consultarla siempre. Después te toca el Libro 2 (Personal Best Level 2, nivel A2).</p>`,
  checklist: [
    'Nombro los inventos de la casa y para qué sirven.',
    'Uso was y were en afirmativo y negativo.',
    'Digo qué había antes con there was y there were.',
    'Digo dónde y cuándo nací: I was born in…',
    'Sé el pasado de los verbos irregulares de la unidad.',
    'Formo el pasado de los regulares con las reglas de ortografía de -ed.',
    'Hago el negativo con didn\'t + verbo base.',
    'Pronuncio bien la -ed: /t/, /d/ o /ɪd/.',
    'Uso last, ago, yesterday e in con el pasado.',
    'Entiendo y digo años, décadas y precios.',
    'Cuento las etapas de la vida de una persona.',
    'Planeo una historia con las cinco preguntas y la escribo con secuenciadores.'
  ]
});

/* ---------- Apéndice: verbos irregulares (SB p.119) ---------- */
U.pages.push({
  id: 'l1-irregulares', lesson: 'Apéndice', skill: 'SB p.119', title: 'Lista de verbos irregulares',
  html: `
<p class="lead">Es la lista de la última página del Student's Book (SB p.119): los 58 verbos irregulares del libro. Úsala para consultar el pasado de un verbo cuando escribas.</p>
<div class="note imp"><div class="nt">Las tres columnas del libro</div><p><b>Infinitive</b> es el verbo base (go). <b>Past simple</b> es el pasado que aprendiste en la Unidad 8 (went). <b>Past participle</b> es una tercera forma (gone) que todavía no necesitas; la verás más adelante.</p></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td>be</td><td><span class="en">was, were</span></td><td>been</td><td>ser, estar</td></tr>
    <tr><td>become</td><td><span class="en">became</span></td><td>become</td><td>llegar a ser</td></tr>
    <tr><td>begin</td><td><span class="en">began</span></td><td>begun</td><td>empezar</td></tr>
    <tr><td>bite</td><td><span class="en">bit</span></td><td>bitten</td><td>morder</td></tr>
    <tr><td>break</td><td><span class="en">broke</span></td><td>broken</td><td>romper</td></tr>
    <tr><td>bring</td><td><span class="en">brought</span></td><td>brought</td><td>traer</td></tr>
    <tr><td>build</td><td><span class="en">built</span></td><td>built</td><td>construir</td></tr>
    <tr><td>buy</td><td><span class="en">bought</span></td><td>bought</td><td>comprar</td></tr>
    <tr><td>choose</td><td><span class="en">chose</span></td><td>chosen</td><td>elegir</td></tr>
    <tr><td>come</td><td><span class="en">came</span></td><td>come</td><td>venir</td></tr>
    <tr><td>cost</td><td><span class="en">cost</span></td><td>cost</td><td>costar</td></tr>
    <tr><td>do</td><td><span class="en">did</span></td><td>done</td><td>hacer</td></tr>
    <tr><td>forbid</td><td><span class="en">forbade</span></td><td>forbidden</td><td>prohibir</td></tr>
    <tr><td>forget</td><td><span class="en">forgot</span></td><td>forgotten</td><td>olvidar</td></tr>
    <tr><td>forgive</td><td><span class="en">forgave</span></td><td>forgiven</td><td>perdonar</td></tr>
    <tr><td>get</td><td><span class="en">got</span></td><td>gotten</td><td>conseguir, llegar</td></tr>
    <tr><td>give</td><td><span class="en">gave</span></td><td>given</td><td>dar</td></tr>
    <tr><td>go</td><td><span class="en">went</span></td><td>gone</td><td>ir</td></tr>
    <tr><td>grow</td><td><span class="en">grew</span></td><td>grown</td><td>crecer, cultivar</td></tr>
    <tr><td>have</td><td><span class="en">had</span></td><td>had</td><td>tener</td></tr>
    <tr><td>hear</td><td><span class="en">heard</span></td><td>heard</td><td>oír</td></tr>
    <tr><td>hide</td><td><span class="en">hid</span></td><td>hidden</td><td>esconder</td></tr>
    <tr><td>hold</td><td><span class="en">held</span></td><td>held</td><td>sostener</td></tr>
    <tr><td>keep</td><td><span class="en">kept</span></td><td>kept</td><td>guardar</td></tr>
    <tr><td>know</td><td><span class="en">knew</span></td><td>known</td><td>saber, conocer</td></tr>
    <tr><td>leave</td><td><span class="en">left</span></td><td>left</td><td>salir, dejar</td></tr>
    <tr><td>let</td><td><span class="en">let</span></td><td>let</td><td>dejar, permitir</td></tr>
    <tr><td>lose</td><td><span class="en">lost</span></td><td>lost</td><td>perder</td></tr>
    <tr><td>make</td><td><span class="en">made</span></td><td>made</td><td>hacer, preparar</td></tr>
    <tr><td>meet</td><td><span class="en">met</span></td><td>met</td><td>conocer, reunirse</td></tr>
    <tr><td>pay</td><td><span class="en">paid</span></td><td>paid</td><td>pagar</td></tr>
    <tr><td>put</td><td><span class="en">put</span></td><td>put</td><td>poner</td></tr>
    <tr><td>read</td><td><span class="en" data-say="red">read</span></td><td>read</td><td>leer (el pasado suena "red")</td></tr>
    <tr><td>ride</td><td><span class="en">rode</span></td><td>ridden</td><td>andar en (bici, caballo)</td></tr>
    <tr><td>ring</td><td><span class="en">rang</span></td><td>rung</td><td>sonar, llamar</td></tr>
    <tr><td>rise</td><td><span class="en">rose</span></td><td>risen</td><td>subir, salir (el sol)</td></tr>
    <tr><td>run</td><td><span class="en">ran</span></td><td>run</td><td>correr</td></tr>
    <tr><td>say</td><td><span class="en">said</span></td><td>said</td><td>decir</td></tr>
    <tr><td>see</td><td><span class="en">saw</span></td><td>seen</td><td>ver</td></tr>
    <tr><td>sell</td><td><span class="en">sold</span></td><td>sold</td><td>vender</td></tr>
    <tr><td>send</td><td><span class="en">sent</span></td><td>sent</td><td>enviar</td></tr>
    <tr><td>sleep</td><td><span class="en">slept</span></td><td>slept</td><td>dormir</td></tr>
    <tr><td>speak</td><td><span class="en">spoke</span></td><td>spoken</td><td>hablar</td></tr>
    <tr><td>spend</td><td><span class="en">spent</span></td><td>spent</td><td>gastar, pasar (tiempo)</td></tr>
    <tr><td>stand</td><td><span class="en">stood</span></td><td>stood</td><td>estar de pie</td></tr>
    <tr><td>steal</td><td><span class="en">stole</span></td><td>stolen</td><td>robar</td></tr>
    <tr><td>stick</td><td><span class="en">stuck</span></td><td>stuck</td><td>pegar</td></tr>
    <tr><td>swim</td><td><span class="en">swam</span></td><td>swum</td><td>nadar</td></tr>
    <tr><td>take</td><td><span class="en">took</span></td><td>taken</td><td>tomar, llevar</td></tr>
    <tr><td>teach</td><td><span class="en">taught</span></td><td>taught</td><td>enseñar</td></tr>
    <tr><td>tell</td><td><span class="en">told</span></td><td>told</td><td>contar, decir</td></tr>
    <tr><td>think</td><td><span class="en">thought</span></td><td>thought</td><td>pensar</td></tr>
    <tr><td>throw</td><td><span class="en">threw</span></td><td>thrown</td><td>lanzar, tirar</td></tr>
    <tr><td>understand</td><td><span class="en">understood</span></td><td>understood</td><td>entender</td></tr>
    <tr><td>wake</td><td><span class="en">woke</span></td><td>woken</td><td>despertar(se)</td></tr>
    <tr><td>wear</td><td><span class="en">wore</span></td><td>worn</td><td>llevar puesto</td></tr>
    <tr><td>win</td><td><span class="en">won</span></td><td>won</td><td>ganar</td></tr>
    <tr><td>write</td><td><span class="en">wrote</span></td><td>written</td><td>escribir</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Tres que no están en esta lista</div><p>Vocabulary practice (SB p.106) también usa <b>drink → drank</b>, <b>drive → drove</b> y <b>eat → ate</b>. Y en la historia de 8D aparecen <b>feel → felt</b> y <b>fall → fell</b>.</p></div>
<div class="note rev"><div class="nt">Cómo estudiarla</div><p>Los que ya practicaste en la Unidad 8 están en la tabla de la sección "Pasado simple: verbos irregulares". Agrega cinco nuevos por día y di en voz alta una oración con cada uno: <span class="en">Yesterday, I wrote an e-mail.</span></p></div>`
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
