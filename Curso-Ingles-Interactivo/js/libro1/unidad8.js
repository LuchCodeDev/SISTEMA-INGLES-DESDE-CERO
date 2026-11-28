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

/* ---------- Como en tu eWorkbook: 8A y 8B ---------- */
U.pages.push({
  id: 'u8-wb-8ab', lesson: 'eWorkbook', skill: '8A y 8B · WB p.164–165', title: 'Como en tu eWorkbook: 8A y 8B',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de tu eWorkbook (Workbook p.164–165). La Unidad 8 aún no la haces en la plataforma: practica aquí primero y después hazla allá.</p><div data-sets></div>`,
  sets: [
    { title: 'A. was, were, there was, there were', note: 'Como WB 8A, ejercicio 1.', items: [
      { id: 'u8-w01', k: 'mc', q: 'The test ___ easy. I got 100%!', o: ['were', 'was'], a: 'was', why: 'The test = it → was.' },
      { id: 'u8-w02', k: 'mc', q: "My grandparents ___ rich, but they were happy.", o: ["weren't", "wasn't"], a: "weren't", why: 'They → weren\'t.' },
      { id: 'u8-w03', k: 'mc', q: 'It was a cold day, so there ___ many people in the park.', o: ["wasn't", "weren't"], a: "weren't", why: 'people es plural: there weren\'t.' },
      { id: 'u8-w04', k: 'mc', q: 'There ___ a TV in my room when I was a child.', o: ['was', 'were'], a: 'was', why: 'Una tele: there was.' }
    ]},
    { title: 'B. Pasado de verbos irregulares', note: 'Como WB 8A, ejercicio 2: completa el relato.', items: [
      { id: 'u8-w05', k: 'blank', q: 'Last summer, I ___ (go) to Petén with my family.', a: ['went'], why: 'go → went.' },
      { id: 'u8-w06', k: 'blank', q: 'We ___ (have) a really good time.', a: ['had'], why: 'have → had.' },
      { id: 'u8-w07', k: 'blank', q: 'We ___ (see) the temples of Tikal.', a: ['saw'], why: 'see → saw.' },
      { id: 'u8-w08', k: 'blank', q: 'I ___ (take) a lot of photos.', a: ['took'], why: 'take → took.' },
      { id: 'u8-w09', k: 'blank', q: 'I ___ (buy) a hat at the market.', a: ['bought'], why: 'buy → bought.' },
      { id: 'u8-w10', k: 'blank', q: 'We ___ (eat) some fantastic meals.', a: ['ate'], why: 'eat → ate.' },
      { id: 'u8-w11', k: 'blank', q: 'We ___ (come) home on Sunday.', a: ['came'], why: 'come → came.' }
    ]},
    { title: 'C. Inventos', note: 'Como WB 8A, ejercicios 3 y 4.', items: [
      { id: 'u8-w12', k: 'mc', q: "I can't live without my ___. I call my friends and play games on it.", o: ['smartphone', 'toaster', 'dishwasher'], a: 'smartphone', why: 'smartphone = teléfono inteligente.' },
      { id: 'u8-w13', k: 'mc', q: 'I make toast for breakfast in the ___.', o: ['toaster', 'freezer', 'GPS'], a: 'toaster', why: 'toaster = tostadora.' },
      { id: 'u8-w14', k: 'mc', q: 'You put plates and cups in this, and it washes them.', o: ['dishwasher', 'dryer', 'microwave'], a: 'dishwasher', why: 'dishwasher = lavaplatos.' },
      { id: 'u8-w15', k: 'mc', q: 'You keep ice cream in this.', o: ['freezer', 'toaster', 'laptop'], a: 'freezer', why: 'freezer = congelador.' }
    ]},
    { title: 'D. Etapas de la vida, irregulares y frases', note: 'Como WB 8B, ejercicios 1, 4 y 5.', items: [
      { id: 'u8-w16', k: 'write', instr: 'Ordena las letras para formar una etapa de la vida:', q: 'G E T · D E I R R A M', a: ['get married'], why: 'get married = casarse.' },
      { id: 'u8-w17', k: 'write', instr: 'Ordena las letras para formar una etapa de la vida:', q: 'E R I T E R', a: ['retire'], why: 'retire = jubilarse.' },
      { id: 'u8-w18', k: 'write', instr: 'Ordena las letras para formar una etapa de la vida:', q: 'E B · B R O N', a: ['be born'], why: 'be born = nacer.' },
      { id: 'u8-w19', k: 'write', instr: 'Escribe el pasado:', q: 'begin', a: ['began'], why: 'begin → began.' },
      { id: 'u8-w20', k: 'write', instr: 'Escribe el pasado:', q: 'know', a: ['knew'], why: 'know → knew.' },
      { id: 'u8-w21', k: 'write', instr: 'Escribe el pasado:', q: 'think', a: ['thought'], why: 'think → thought.' },
      { id: 'u8-w22', k: 'write', instr: 'Ordena las palabras para formar la frase:', q: 'for / bye / now', a: ['Bye for now'], show: 'Bye for now!', why: 'Frase hecha: Bye for now!' },
      { id: 'u8-w23', k: 'write', instr: 'Ordena las palabras para formar la frase:', q: 'course / you / of / can', a: ['Of course you can'], show: 'Of course you can!', why: 'Frase hecha: Of course you can!' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 8C y 8D ---------- */
U.pages.push({
  id: 'u8-wb-8cd', lesson: 'eWorkbook', skill: '8C y 8D · WB p.166–167', title: 'Como en tu eWorkbook: 8C y 8D',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 8C y 8D (p.166–167): expresiones de tiempo, verbos regulares, el sonido de -ed y secuenciadores.</p><div data-sets></div>`,
  sets: [
    { title: 'A. last, ago, yesterday o in', note: 'Como WB 8C, ejercicio 1.', items: [
      { id: 'u8-w24', k: 'mc', keepOrder: true, q: '___ week', o: ['last', 'ago', 'yesterday', 'in'], a: 'last', why: 'last week.' },
      { id: 'u8-w25', k: 'mc', keepOrder: true, q: 'two days ___', o: ['last', 'ago', 'yesterday', 'in'], a: 'ago', why: 'tiempo + ago.' },
      { id: 'u8-w26', k: 'mc', keepOrder: true, q: '___ 1998', o: ['last', 'ago', 'yesterday', 'in'], a: 'in', why: 'in + año.' },
      { id: 'u8-w27', k: 'mc', keepOrder: true, q: '___ afternoon', o: ['last', 'ago', 'yesterday', 'in'], a: 'yesterday', why: 'yesterday afternoon.' },
      { id: 'u8-w28', k: 'mc', keepOrder: true, q: '___ night', o: ['last', 'ago', 'yesterday', 'in'], a: 'last', why: 'last night, nunca yesterday night.' },
      { id: 'u8-w29', k: 'mc', keepOrder: true, q: '___ the 21st century', o: ['last', 'ago', 'yesterday', 'in'], a: 'in', why: 'in + siglo.' }
    ]},
    { title: 'B. Verbos regulares', note: 'Como WB 8C, ejercicios 2 y 3.', items: [
      { id: 'u8-w30', k: 'blank', q: 'It was a great party. We ___ (dance) all night.', a: ['danced'], why: 'Termina en e: + d.' },
      { id: 'u8-w31', k: 'blank', q: 'I ___ (study) really hard for the exam.', a: ['studied'], why: 'Consonante + y: ied.' },
      { id: 'u8-w32', k: 'blank', q: "They ___ (plan) a big party for Ana's birthday.", a: ['planned'], why: 'plan duplica la n.' },
      { id: 'u8-w33', k: 'blank', q: 'I ___ (not like) the movie, but my sister loved it.', a: ["didn't like", 'did not like'], why: "didn't + verbo base." },
      { id: 'u8-w34', k: 'blank', q: 'I ___ (call) you last night, but there was no answer.', a: ['called'], why: 'call → called.' },
      { id: 'u8-w35', k: 'blank', q: 'She went shopping, but she ___ (not save) any money.', a: ["didn't save", 'did not save'], why: "didn't + verbo base." }
    ]},
    { title: 'C. ¿Cómo suena la -ed?', note: 'Como WB 8C, ejercicio 5.', items: [
      { id: 'u8-w36', k: 'mc', keepOrder: true, q: 'needed', o: ['/t/', '/d/', '/ɪd/'], a: '/ɪd/', why: 'Termina en d: una sílaba más, nee-ded.' },
      { id: 'u8-w37', k: 'mc', keepOrder: true, q: 'cooked', o: ['/t/', '/d/', '/ɪd/'], a: '/t/', why: 'Después de k: /t/, "cukt".' },
      { id: 'u8-w38', k: 'mc', keepOrder: true, q: 'lived', o: ['/t/', '/d/', '/ɪd/'], a: '/d/', why: 'Después de v (sonoro): /d/.' },
      { id: 'u8-w39', k: 'mc', keepOrder: true, q: 'watched', o: ['/t/', '/d/', '/ɪd/'], a: '/t/', why: 'Después de ch: /t/.' },
      { id: 'u8-w40', k: 'mc', keepOrder: true, q: 'started', o: ['/t/', '/d/', '/ɪd/'], a: '/ɪd/', why: 'Termina en t: star-ted.' }
    ]},
    { title: 'D. Secuenciadores', note: 'Como WB 8D, ejercicio 2.', items: [
      { id: 'u8-w41', k: 'blank', q: 'I had a busy day. ___, I went to the bank.', a: ['First'], why: 'El primer hecho: First.' },
      { id: 'u8-w42', k: 'blank', q: '___ the bank, I had lunch with my sister.', a: ['After'], why: 'After + sustantivo.' },
      { id: 'u8-w43', k: 'blank', q: 'I always have a coffee ___ I start work.', a: ['before'], why: 'before + oración.' },
      { id: 'u8-w44', k: 'blank', q: 'I worked all afternoon. ___, at 9 p.m., I went home.', a: ['Later', 'Then'], why: 'Later (o Then) para el siguiente hecho.' },
      { id: 'u8-w45', k: 'mc', q: 'Para planear tu historia, "When did it happen?" pregunta…', o: ['cuándo pasó', 'dónde estabas', 'cómo te sentiste'], a: 'cuándo pasó', why: 'When = cuándo.' }
    ]}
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
