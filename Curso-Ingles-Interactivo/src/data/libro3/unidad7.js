/* =========================================================
   Libro 3 · Unidad 7 · At home
   Student's Book p.58–65 · Workbook p.158–163
   ========================================================= */
(function(){
var U = { n: 7, title: 'At home', es: 'En casa', color: '#8B5CF6', sb: 'p.58–65', wb: 'p.158–163', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b3u7-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás nombrar los objetos de la casa y las tareas del hogar, usar bien los verbos que van con <i>-ing</i> o con <i>to</i>, describir materiales y ropa, usar los artículos en más casos, y escribir una descripción interesante de un lugar, con los adjetivos en el orden correcto.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Verbos + <i>-ing</i> o infinitivo</li><li>Artículos: <i>a/an, the</i> o nada</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Objetos de la casa</li><li>Tareas del hogar</li><li>Materiales y ropa</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>El acento de la oración</li><li><i>the</i>: /ðə/ y /ði/</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Entender e interpretar información</li><li>Palabras que se omiten</li><li>Escribir de forma interesante</li><li>El orden de los adjetivos</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">7A</span><span class="lt"><b>Dream home</b><span>La casa de tus sueños</span></span><span class="lp">SB p.58</span></div>
    <div class="lesson"><span class="lc">7B</span><span class="lt"><b>The truth about housework</b><span>La verdad sobre las tareas del hogar</span></span><span class="lp">SB p.60</span></div>
    <div class="lesson"><span class="lc">7C</span><span class="lt"><b>Technology you can wear</b><span>Tecnología que te puedes poner</span></span><span class="lp">SB p.62</span></div>
    <div class="lesson"><span class="lc">7D</span><span class="lt"><b>House exchange</b><span>Intercambio de casas</span></span><span class="lp">SB p.64</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Verbo + to</b> (Libro 2, 1C) y <b>love / enjoy + -ing</b> (Libro 1, 3C).</li>
      <li><b>Artículos</b> (Libro 2, 4D) y <b>a / an</b> con los trabajos (Libro 1, 2A).</li>
      <li><b>Cuartos y muebles</b> (Libro 1, 6A) y <b>la ropa</b> (Libro 1, 5A).</li>
      <li><b>Conectores</b> (Libro 3, 2B, 4B y Libro 2, 5D) para que tu texto sea más interesante.</li>
    </ul>
  </div>`
});

/* ---------- 7A Objetos de la casa ---------- */
U.pages.push({
  id: 'b3u7-casa', lesson: '7A', skill: 'Vocabulario', title: 'Objetos de la casa',
  html: `
<p class="lead">En 7A lees sobre una familia que dejó Londres para construir su casa en una isla del Pacífico (SB p.58). Vocabulary practice (SB p.102) da los objetos de la casa; amplía los muebles del Libro 1 (6A).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Lugar</th><th>Objetos</th></tr></thead>
  <tbody>
    <tr><td><b>Cocina</b></td><td><span class="en">oven</span> horno · <span class="en">stove</span> estufa · <span class="en">sink</span> fregadero · <span class="en">faucet</span> grifo, chorro · <span class="en">refrigerator</span> refrigerador · <span class="en">dishwasher</span> lavaplatos · <span class="en">trash can</span> basurero</td></tr>
    <tr><td><b>Dormitorio</b></td><td><span class="en">sheets</span> sábanas · <span class="en">blanket</span> cobija · <span class="en">comforter</span> edredón · <span class="en">pillow</span> almohada · <span class="en">chest of drawers</span> cómoda · <span class="en">closet</span> clóset</td></tr>
    <tr><td><b>Sala</b></td><td><span class="en">cushion</span> cojín · <span class="en">rug</span> alfombra pequeña · <span class="en">carpet</span> alfombra de pared a pared</td></tr>
    <tr><td><b>Otros</b></td><td><span class="en">washing machine</span> lavadora · <span class="en">iron</span> plancha · <span class="en">air-conditioning</span> aire acondicionado · <span class="en">central heating</span> calefacción</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">pillow ≠ cushion</div><p><b>pillow</b> es la almohada de la cama; <b>cushion</b> es el cojín del sofá.</p></div>`
});

/* ---------- 7A Verbos + -ing o infinitivo ---------- */
U.pages.push({
  id: 'b3u7-verbos', lesson: '7A', skill: 'Gramática', title: 'Verbos + <i>-ing</i> o infinitivo',
  html: `
<p class="lead">Cuando un verbo va después de otro, el segundo va en <b>-ing</b> o en <b>to + verbo</b>, según el primero (cuadro Grammar de SB p.59 y Grammar practice p.88). Ya viste algunos en el Libro 1 (3C) y el Libro 2 (1C).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>+ -ing</th><th>+ to + verbo</th></tr></thead>
  <tbody>
    <tr><td>enjoy · imagine · finish · don't mind · suggest · miss · feel like · keep · spend (time)</td><td>want · decide · hope · plan · learn · manage · can afford · expect · forget · agree · offer · promise · arrange</td></tr>
    <tr><td><span class="en">I enjoy cooking for my family.</span><br><span class="en">She suggested taking a taxi.</span><br><span class="en">I miss living near the beach.</span></td><td><span class="en">We decided to paint the kitchen.</span><br><span class="en">He offered to help me.</span><br><span class="en">I can't afford to buy a house.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Con los dos (cuadro Look!)</div><p><b>start</b> y <b>begin</b> aceptan los dos sin cambiar el sentido: <span class="en">I started learning English.</span> = <span class="en">I started to learn English.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I enjoy to swim.</span></span><span class="right">I enjoy swimming.</span></div>
  <div class="pair"><span class="wrong"><span>She decided moving to Xela.</span></span><span class="right">She decided to move to Xela.</span></div>
  <div class="pair"><span class="wrong"><span>Do you feel like to go out?</span></span><span class="right">Do you feel like going out?</span></div>
</div>
<h3>Pronunciación: el acento (SB p.59, ejercicio 7)</h3>
<p><b>to</b> va débil, "tə"; lo fuerte son los verbos y las palabras importantes:</p>
<ul class="ex-list stress">
  <li><span class="en">We <b>decided</b> to <b>move</b>.</span></li>
  <li><span class="en">I <b>enjoy</b> <b>reading</b> in <b>bed</b>.</span></li>
</ul>`
});

/* ---------- 7B Tareas del hogar ---------- */
U.pages.push({
  id: 'b3u7-tareas', lesson: '7B', skill: 'Vocabulario', title: 'Las tareas del hogar',
  html: `
<p class="lead">En 7B, Learning Curve pregunta si de verdad odiamos las tareas del hogar (SB p.60). Vocabulary practice (SB p.103) da las tareas con su verbo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Tareas</th></tr></thead>
  <tbody>
    <tr><td><b>do</b></td><td><span class="en">do the laundry</span> lavar la ropa · <span class="en">do the ironing</span> planchar</td></tr>
    <tr><td><b>make</b></td><td><span class="en">make the bed</span> tender la cama</td></tr>
    <tr><td><b>wash / load</b></td><td><span class="en">wash the dishes</span> lavar los trastes · <span class="en">load the dishwasher</span> llenar el lavaplatos</td></tr>
    <tr><td><b>set / clear</b></td><td><span class="en">set the table</span> poner la mesa · <span class="en">clear the table</span> levantar la mesa</td></tr>
    <tr><td><b>limpiar</b></td><td><span class="en">sweep the floor</span> barrer · <span class="en">mop the floor</span> trapear · <span class="en">vacuum the carpet</span> aspirar · <span class="en">dust the furniture</span> sacudir los muebles</td></tr>
    <tr><td><b>otras</b></td><td><span class="en">take out the trash</span> sacar la basura · <span class="en">water the plants</span> regar las plantas · <span class="en">hang out the clothes</span> tender la ropa · <span class="en">put away the toys</span> guardar los juguetes</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">make the bed</div><p>"Tender la cama" es <b>make</b> the bed, no "do" ni "lay".</p></div>`
});

/* ---------- 7B Interpretar y omitir ---------- */
U.pages.push({
  id: 'b3u7-escucha', lesson: '7B', skill: 'Escucha', title: 'Interpretar información y palabras omitidas',
  html: `
<p class="lead">El cuadro Skill de 7B (SB p.60) ayuda a entender lo que oyes aunque usen <b>otras palabras</b>:</p>
<ol>
  <li>Mira las preguntas y <b>subraya las palabras clave</b>.</li>
  <li>Piensa en <b>otras palabras</b> que la persona podría usar para decir lo mismo (por ejemplo: <i>prefer</i> → <i>I'd rather, I like… more</i>).</li>
  <li>Al escuchar, pon atención a todas esas palabras.</li>
</ol>
<div class="note tip"><div class="nt">Listening builder (SB p.61): palabras que se omiten</div>
  <p>Al hablar, la gente omite palabras cuando el sentido es obvio:</p>
  <ul>
    <li>pronombres: <span class="en">(I) Don't really like cleaning.</span></li>
    <li>artículos: <span class="en">(The) Washing machine's broken.</span></li>
    <li>be y auxiliares: <span class="en">(Are you) Coming?</span></li>
    <li>there is/are: <span class="en">(Is there) Any coffee left?</span></li>
  </ul>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha e interpreta', note: 'Piensa en otras formas de decir lo mismo.', items: [
      { id: 'b3u7-e01', k: 'listen', instr: '¿Qué tarea prefiere? Escribe la tarea en inglés.', say: "I'd rather do the ironing than wash the dishes. Ironing is kind of relaxing.", a: ['do the ironing', 'ironing', 'the ironing'], show: 'do the ironing', why: '"I\'d rather" = prefiere: do the ironing.' },
      { id: 'b3u7-e02', k: 'listen', instr: '¿Qué está roto? Escribe el objeto en inglés.', say: "Dishwasher's broken again. Washing everything by hand.", a: ['dishwasher', 'the dishwasher'], show: 'the dishwasher', why: 'Omite "The" y "I\'m": (The) Dishwasher\'s broken. (I\'m) Washing…' },
      { id: 'b3u7-e03', k: 'listen', instr: '¿Quiere té? Escribe yes o no.', say: "Tea? No, thanks. Already had two cups.", a: ['no'], why: 'Omite palabras: (Do you want) Tea? (I\'ve) Already had two cups.' }
    ]}
  ]
});

/* ---------- 7C Materiales y ropa ---------- */
U.pages.push({
  id: 'b3u7-materiales', lesson: '7C', skill: 'Vocabulario', title: 'Materiales y ropa',
  html: `
<p class="lead">En 7C lees sobre ropa con tecnología (SB p.62). Vocabulary practice (SB p.104) da los materiales y adjetivos para la ropa (ya conoces las prendas del Libro 1, 5A).</p>
<h3>Materiales: It's made of…</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">cotton</span><span class="es">algodón</span></div>
  <div class="vcard"><span class="en">wool</span><span class="es">lana</span></div>
  <div class="vcard"><span class="en">silk</span><span class="es">seda</span></div>
  <div class="vcard"><span class="en">denim</span><span class="es">mezclilla</span></div>
  <div class="vcard"><span class="en">leather</span><span class="es">cuero</span></div>
  <div class="vcard"><span class="en">fur</span><span class="es">piel (con pelo)</span></div>
  <div class="vcard"><span class="en">wood</span><span class="es">madera</span></div>
  <div class="vcard"><span class="en">metal</span><span class="es">metal</span></div>
  <div class="vcard"><span class="en">glass</span><span class="es">vidrio</span></div>
  <div class="vcard"><span class="en">plastic</span><span class="es">plástico</span></div>
</div>
<div class="note tip"><div class="nt">Como adjetivo</div><p>El material va antes del sustantivo sin cambiar: <span class="en">a leather jacket</span>, <span class="en">a wool sweater</span>, <span class="en">a wood table</span>.</p></div>
<h3>Opuestos (SB p.104, ejercicio 2)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Adjetivo</th><th>Opuesto</th></tr></thead>
  <tbody>
    <tr><td><span class="en">plain</span> liso</td><td><span class="en">striped</span> a rayas</td></tr>
    <tr><td><span class="en">formal</span> formal</td><td><span class="en">casual</span> informal</td></tr>
    <tr><td><span class="en">stylish</span> a la moda, elegante</td><td><span class="en">old-fashioned</span> pasado de moda</td></tr>
    <tr><td><span class="en">tight</span> apretado</td><td><span class="en">loose</span> flojo, holgado</td></tr>
  </tbody>
</table></div>`
});

/* ---------- 7C Artículos ---------- */
U.pages.push({
  id: 'b3u7-articulos', lesson: '7C', skill: 'Gramática', title: 'Artículos: más casos',
  html: `
<p class="lead">Los artículos son <b>repaso</b> del Libro 2 (4D). El cuadro Grammar de SB p.63 y Grammar practice p.89 agregan más casos:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Artículo</th><th>Cuándo</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>a / an</b></td><td>la primera vez</td><td><span class="en">I bought a lamp.</span></td></tr>
    <tr><td><b>a / an</b></td><td>trabajos (Libro 1, 2A)</td><td><span class="en">My mom is a nurse.</span></td></tr>
    <tr><td><b>a / an</b></td><td>medidas y frecuencia</td><td><span class="en">twice a week · 50 quetzales an hour</span></td></tr>
    <tr><td><b>the</b></td><td>algo ya mencionado</td><td><span class="en">The lamp is in the living room.</span></td></tr>
    <tr><td><b>the</b></td><td>algo único</td><td><span class="en">the sun · the moon · the Internet</span></td></tr>
    <tr><td><b>the</b></td><td>lugares específicos de la ciudad</td><td><span class="en">the bank · the park · the gym</span></td></tr>
    <tr><td><b>nada</b></td><td>en general (plural o incontable)</td><td><span class="en">I love old houses.</span></td></tr>
    <tr><td><b>nada</b></td><td>lugares a los que vas seguido</td><td><span class="en">go to work · go to school · go home · go to bed</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Errores comunes en español</div>
  <div class="pair"><span class="wrong"><span>I go to the work by bus.</span></span><span class="right">I go to work by bus.</span></div>
  <div class="pair"><span class="wrong"><span>The life is beautiful.</span></span><span class="right">Life is beautiful.</span></div>
</div>
<h3>Pronunciación: the (SB p.63, ejercicio 8)</h3>
<p>Antes de <b>consonante</b>: "dhə" (<span class="en">the sun, the gym</span>). Antes de <b>sonido de vocal</b>: "dhi" (<span class="en">the answer, the office, the hour</span>).</p>`
});

/* ---------- 7D Escribir de forma interesante ---------- */
U.pages.push({
  id: 'b3u7-descripcion', lesson: '7D', skill: 'Escritura', title: 'Escribir de forma interesante',
  html: `
<p class="lead">En 7D lees la descripción de un apartamento para un sitio de intercambio de casas (SB p.64). El cuadro Skill da técnicas para que tu texto sea más interesante:</p>
<ul>
  <li>Usa <b>adjetivos variados</b>: <span class="en">a sunny, peaceful garden</span>.</li>
  <li>Usa <b>sinónimos</b> para no repetir: <i>big → large, spacious</i>; <i>beautiful → gorgeous, attractive</i>.</li>
  <li>Usa <b>conectores</b> de razón (<i>so, because</i>), contraste (<i>but, although</i>) y adición (<i>also, as well</i>).</li>
  <li>Al describir un lugar, usa <b>where</b> + lo que se puede hacer: <span class="en">a terrace, where you can have breakfast</span>.</li>
</ul>
<div class="reading paras">
  <div class="rtitle">A cozy house in Antigua</div>
  <p><span class="en" data-n="1">Our home is a <span class="hl-cn">charming old</span> house, just five minutes from Central Park in Antigua Guatemala.</span><span class="en" data-n="2">The <span class="hl-cn">spacious</span> living room has a <span class="hl-cn">comfortable brown leather</span> sofa and <span class="hl-cn">gorgeous</span> views of Agua Volcano. The kitchen is small, <span class="hl-oc">but</span> it has everything you'll need. There's <span class="hl-oc">also</span> a <span class="hl-cn">sunny</span> patio, <span class="hl-oc">where</span> you can enjoy a cup of local coffee.</span><span class="en" data-n="3">The street is <span class="hl-cn">peaceful</span>, <span class="hl-oc">although</span> there are lots of restaurants nearby, <span class="hl-oc">so</span> it's an ideal place to explore the city.</span></p>
</div>`
});

/* ---------- 7D Orden de los adjetivos ---------- */
U.pages.push({
  id: 'b3u7-orden', lesson: '7D', skill: 'Escritura', title: 'El orden de los adjetivos',
  html: `
<p class="lead">El Text builder de 7D (SB p.65): cuando usas varios adjetivos antes de un sustantivo, van en este orden.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Orden</th><th>Tipo</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td class="num">1</td><td>opinión</td><td>beautiful, comfortable, ugly</td></tr>
    <tr><td class="num">2</td><td>tamaño</td><td>big, small, large</td></tr>
    <tr><td class="num">3</td><td>forma</td><td>round, square</td></tr>
    <tr><td class="num">4</td><td>edad</td><td>old, new, young</td></tr>
    <tr><td class="num">5</td><td>color</td><td>red, white, blue</td></tr>
    <tr><td class="num">6</td><td>nacionalidad</td><td>Mexican, Italian, Guatemalan</td></tr>
    <tr><td class="num">7</td><td>material</td><td>wood, cotton, leather</td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">a lovely small round table</span><span class="es">una mesa redonda, pequeña y bonita</span></li>
  <li><span class="en">an old Guatemalan wool blanket</span><span class="es">una cobija de lana guatemalteca antigua</span></li>
</ul>
<div class="note err"><div class="nt">En español el orden es casi al revés</div>
  <div class="pair"><span class="wrong"><span>a wood old table</span></span><span class="right">an old wood table</span></div>
</div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b3u7-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">7A</span><span class="lt"><b>Un cuarto de tu casa</b><span>Describe un cuarto de tu casa con los objetos de la unidad.</span></span><span class="lp">SB p.59</span></div>
  <div class="lesson"><span class="lc">7B</span><span class="lt"><b>Una conversación corta</b><span>Escribe una conversación sobre las tareas del hogar en la que se omitan palabras.</span></span><span class="lp">SB p.61</span></div>
  <div class="lesson"><span class="lc">7C</span><span class="lt"><b>Tu ropa</b><span>Describe tu ropa favorita: el material y cómo es.</span></span><span class="lp">SB p.63</span></div>
  <div class="lesson"><span class="lc">7D</span><span class="lt"><b>Un lugar que conoces</b><span>Escribe una descripción corta e interesante de tu trabajo, tu escuela, un restaurante o una tienda.</span></span><span class="lp">SB p.65</span></div>
</div>
<h3>Verbos nuevos de la Unidad 7</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">sweep</span></td><td>swept</td><td>swept</td><td>barrer</td></tr>
    <tr><td><span class="en">mop</span></td><td>mopped</td><td>mopped</td><td>trapear</td></tr>
    <tr><td><span class="en">vacuum</span></td><td>vacuumed</td><td>vacuumed</td><td>aspirar</td></tr>
    <tr><td><span class="en">dust</span></td><td>dusted</td><td>dusted</td><td>sacudir el polvo</td></tr>
    <tr><td><span class="en">hang out</span></td><td>hung out</td><td>hung out</td><td>tender (la ropa)</td></tr>
    <tr><td><span class="en">manage</span></td><td>managed</td><td>managed</td><td>lograr</td></tr>
    <tr><td><span class="en">suggest</span></td><td>suggested</td><td>suggested</td><td>sugerir</td></tr>
    <tr><td><span class="en">promise</span></td><td>promised</td><td>promised</td><td>prometer</td></tr>
    <tr><td><span class="en">imagine</span></td><td>imagined</td><td>imagined</td><td>imaginar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b3u7-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: -ing o to, artículos y adjetivos',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. -ing o to + verbo', items: [
      { id: 'b3u7-g01', k: 'blank', q: 'I don\'t mind ___ (wash) the dishes.', a: ['washing'], why: "don't mind + -ing." },
      { id: 'b3u7-g02', k: 'blank', q: 'We decided ___ (paint) the bedroom blue.', a: ['to paint'], why: 'decide + to.' },
      { id: 'b3u7-g03', k: 'blank', q: 'He finally managed ___ (fix) the faucet.', a: ['to fix'], why: 'manage + to.' },
      { id: 'b3u7-g04', k: 'blank', q: 'Have you finished ___ (clean) the kitchen?', a: ['cleaning'], why: 'finish + -ing.' },
      { id: 'b3u7-g05', k: 'blank', q: 'My sister offered ___ (lend) me her iron.', a: ['to lend'], why: 'offer + to.' },
      { id: 'b3u7-g06', k: 'mc', instr: '¿Cuál es correcta?', o: ['I miss living with my parents.', 'I miss to live with my parents.', 'I miss live with my parents.'], a: 'I miss living with my parents.', why: 'miss + -ing.' },
      { id: 'b3u7-g07', k: 'mc', q: 'It started ___ while we were hanging out the clothes.', o: ['raining', 'rain', 'rained'], a: 'raining', why: 'start + -ing o to (to rain también sirve).' }
    ]},
    { title: 'B. Artículos', items: [
      { id: 'b3u7-g08', k: 'mc', q: 'My father is ___ electrician.', o: ['an', 'a', 'the'], a: 'an', why: 'Trabajo + a/an; electrician empieza con vocal.' },
      { id: 'b3u7-g09', k: 'mc', q: 'I go to the gym three times ___ week.', o: ['a', 'the', '(nada)'], a: 'a', why: 'Frecuencia: three times a week.' },
      { id: 'b3u7-g10', k: 'mc', q: 'What time do you usually go to ___ bed?', o: ['(nada)', 'the', 'a'], a: '(nada)', why: 'go to bed, sin artículo.', keepOrder: true },
      { id: 'b3u7-g11', k: 'mc', q: '___ moon looks huge tonight!', o: ['The', 'A', '(nada)'], a: 'The', why: 'Algo único: the moon.' },
      { id: 'b3u7-g12', k: 'write', instr: 'Corrige la oración:', q: 'I hate the housework.', a: ['I hate housework'], show: 'I hate housework.', why: 'En general, sin artículo.' }
    ]},
    { title: 'C. Orden de los adjetivos', items: [
      { id: 'b3u7-g13', k: 'mc', instr: '¿Cuál está en el orden correcto?', o: ['a beautiful old wood table', 'a wood old beautiful table', 'an old beautiful wood table'], a: 'a beautiful old wood table', why: 'opinión → edad → material.' },
      { id: 'b3u7-g14', k: 'mc', instr: '¿Cuál está en el orden correcto?', o: ['a small red Italian car', 'a red small Italian car', 'an Italian small red car'], a: 'a small red Italian car', why: 'tamaño → color → nacionalidad.' },
      { id: 'b3u7-g15', k: 'write', instr: 'Ordena los adjetivos: (cotton / white / new) shirt', q: 'a ___ shirt', a: ['a new white cotton shirt', 'new white cotton'], show: 'a new white cotton shirt', why: 'edad → color → material.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b3u7-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: casa, tareas y materiales',
  html: `<p class="lead">Vocabulario de la unidad. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Objetos de la casa', items: [
      { id: 'b3u7-v01', k: 'mc', q: 'Put the dirty plates in the ___.', o: ['sink', 'oven', 'closet'], a: 'sink', why: 'sink = fregadero.' },
      { id: 'b3u7-v02', k: 'mc', q: "It's cold tonight. Can I have another ___ for my bed?", o: ['blanket', 'cushion', 'faucet'], a: 'blanket', why: 'blanket = cobija.' },
      { id: 'b3u7-v03', k: 'mc', q: 'I put my head on the ___ when I sleep.', o: ['pillow', 'cushion', 'rug'], a: 'pillow', why: 'pillow = almohada de la cama.' },
      { id: 'b3u7-v04', k: 'write', instr: 'Traduce al inglés:', q: 'lavadora', a: ['washing machine', 'a washing machine', 'the washing machine'], show: 'washing machine', why: 'washing machine.' }
    ]},
    { title: 'B. Tareas del hogar', items: [
      { id: 'b3u7-v05', k: 'mc', q: 'Every morning, I ___ my bed.', o: ['make', 'do', 'set'], a: 'make', why: 'make the bed.' },
      { id: 'b3u7-v06', k: 'mc', q: 'Dinner is ready. Can you ___ the table?', o: ['set', 'clear', 'mop'], a: 'set', why: 'Poner la mesa: set the table.' },
      { id: 'b3u7-v07', k: 'mc', q: "It's Thursday. Don't forget to take ___ the trash.", o: ['out', 'away', 'off'], a: 'out', why: 'take out the trash.' },
      { id: 'b3u7-v08', k: 'mc', q: 'I ___ the plants every evening.', o: ['water', 'wash', 'dust'], a: 'water', why: 'water the plants = regar.' },
      { id: 'b3u7-v09', k: 'blank', q: 'I do the ___ on Saturdays: shirts, pants, everything!', a: ['ironing', 'laundry'], show: 'ironing', why: 'do the ironing / do the laundry.' }
    ]},
    { title: 'C. Materiales y ropa', items: [
      { id: 'b3u7-v10', k: 'mc', q: 'Jeans are made of ___.', o: ['denim', 'silk', 'leather'], a: 'denim', why: 'denim = mezclilla.' },
      { id: 'b3u7-v11', k: 'mc', q: 'These pants are too ___. I can\'t move!', o: ['tight', 'loose', 'plain'], a: 'tight', why: 'tight = apretado.' },
      { id: 'b3u7-v12', k: 'mc', q: 'For the wedding, you need ___ clothes, not jeans.', o: ['formal', 'casual', 'loose'], a: 'formal', why: 'formal ≠ casual.' },
      { id: 'b3u7-v13', k: 'write', instr: 'Escribe el opuesto:', q: 'plain', a: ['striped'], why: 'plain ↔ striped.' },
      { id: 'b3u7-v14', k: 'listen', instr: 'Escucha. ¿De qué material es la chaqueta? Escribe la palabra.', say: "I'm looking for a black leather jacket, size medium.", a: ['leather'], why: '"a black leather jacket".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7A ---------- */
U.pages.push({
  id: 'b3u7-ewb-7a', lesson: 'eWorkbook', skill: '7A · Language', title: 'Como en tu eWorkbook: 7A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 3 eWorkbook</i>, Unit 7), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Vocabulary: ordena las letras', note: 'Como en la plataforma: lee la descripción y ordena las letras.', items: [
      { id: 'b3u7-w001', k: 'blank', q: 'A thick, warm cover for your bed: FROTMOCER → ___', a: ['comforter'], why: 'comforter = edredón.' },
      { id: 'b3u7-w002', k: 'blank', q: 'You turn it on to get water in the sink: TAUCEF → ___', a: ['faucet'], why: 'faucet = llave del agua, grifo.' },
      { id: 'b3u7-w003', k: 'blank', q: 'It washes your clothes: SHINGAW CHINAME → ___', a: ['washing machine'], why: 'washing machine = lavadora.' },
      { id: 'b3u7-w004', k: 'blank', q: 'Furniture with drawers where you keep your clothes: SCHET FO SWARDER → ___', a: ['chest of drawers'], why: 'chest of drawers = cómoda.' },
      { id: 'b3u7-w005', k: 'blank', q: 'You sleep between these two pieces of cloth: STEESH → ___', a: ['sheets'], why: 'sheets = sábanas.' },
      { id: 'b3u7-w006', k: 'blank', q: 'A system that keeps the whole house warm: LANTREC GAINTHE → ___', a: ['central heating'], why: 'central heating = calefacción central.' }
    ]},
    { title: '2 · Grammar: -ing o to + verbo', note: 'Como en la plataforma: elige la forma correcta.', items: [
      { id: 'b3u7-w007', k: 'mc', keepOrder: true, q: 'My brother never offers ___ with the housework.', o: ['helping', 'to help'], a: 'to help', why: 'offer + to.' },
      { id: 'b3u7-w008', k: 'mc', keepOrder: true, q: 'Do you feel like ___ a movie tonight?', o: ['watching', 'to watch'], a: 'watching', why: 'feel like + -ing.' },
      { id: 'b3u7-w009', k: 'mc', keepOrder: true, q: "We can't afford ___ a new refrigerator.", o: ['buying', 'to buy'], a: 'to buy', why: 'can afford + to.' },
      { id: 'b3u7-w010', k: 'mc', keepOrder: true, q: "I really miss ___ my grandma's cooking.", o: ['eating', 'to eat'], a: 'eating', why: 'miss + -ing.' },
      { id: 'b3u7-w011', k: 'mc', keepOrder: true, q: "They've decided ___ the living room yellow.", o: ['painting', 'to paint'], a: 'to paint', why: 'decide + to.' },
      { id: 'b3u7-w012', k: 'mc', keepOrder: true, q: 'Can you imagine ___ in a house without electricity?', o: ['living', 'to live'], a: 'living', why: 'imagine + -ing.' },
      { id: 'b3u7-w013', k: 'mc', keepOrder: true, q: 'She promised ___ her room before dinner.', o: ['cleaning', 'to clean'], a: 'to clean', why: 'promise + to.' },
      { id: 'b3u7-w014', k: 'mc', keepOrder: true, q: 'Have you finished ___ the clothes?', o: ['ironing', 'to iron'], a: 'ironing', why: 'finish + -ing.' },
      { id: 'b3u7-w015', k: 'mc', keepOrder: true, q: 'He suggested ___ the sofa near the window.', o: ['putting', 'to put'], a: 'putting', why: 'suggest + -ing.' },
      { id: 'b3u7-w016', k: 'mc', keepOrder: true, q: 'I hope ___ my own apartment next year.', o: ['having', 'to have'], a: 'to have', why: 'hope + to.' }
    ]},
    { title: '3 · Grammar: vivir con una amiga', note: 'Como en la plataforma: Mariela cuenta su historia. Escribe el verbo en -ing o con to. Las oraciones van en orden.', items: [
      { id: 'b3u7-w017', k: 'blank', q: "Last year, I decided ___ out of my parents' house. (move)", a: ['to move'], why: 'decide + to.' },
      { id: 'b3u7-w018', k: 'blank', q: 'At first, I really missed ___ with my family. (live)', a: ['living'], why: 'miss + -ing.' },
      { id: 'b3u7-w019', k: 'blank', q: "I couldn't afford ___ a big apartment, (rent)", a: ['to rent'], why: 'afford + to.' },
      { id: 'b3u7-w020', k: 'blank', q: 'so I arranged ___ one with my friend Lucía. (share)', a: ['to share'], why: 'arrange + to.' },
      { id: 'b3u7-w021', k: 'blank', q: 'We agreed ___ the housework together. (do)', a: ['to do'], why: 'agree + to.' },
      { id: 'b3u7-w022', k: 'blank', q: 'Lucía enjoys ___, (cook)', a: ['cooking'], why: 'enjoy + -ing.' },
      { id: 'b3u7-w023', k: 'blank', q: "and I don't mind ___ the bathroom. (clean)", a: ['cleaning'], why: "don't mind + -ing." },
      { id: 'b3u7-w024', k: 'blank', q: "Next month, we're planning ___ a party. (have)", a: ['to have'], why: 'plan + to.' }
    ]},
    { title: '4 · Pronunciation: to débil', note: 'En la plataforma grabas tu voz. Aquí escucha, marca las dos palabras fuertes y repite. Fíjate: to suena débil, "tə".', items: [
      { id: 'b3u7-w025', k: 'check', keepOrder: true, say: 'We decided to move.', q: 'We decided to move. (2)', o: ['We', 'decided', 'to', 'move'], a: ['decided', 'move'], why: 'Fuertes: decided, move. to es débil.' },
      { id: 'b3u7-w026', k: 'check', keepOrder: true, say: 'I hope to see you.', q: 'I hope to see you. (2)', o: ['I', 'hope', 'to', 'see', 'you'], a: ['hope', 'see'], why: 'Fuertes: hope, see.' },
      { id: 'b3u7-w027', k: 'check', keepOrder: true, say: 'She wants to leave.', q: 'She wants to leave. (2)', o: ['She', 'wants', 'to', 'leave'], a: ['wants', 'leave'], why: 'Fuertes: wants, leave.' },
      { id: 'b3u7-w028', k: 'check', keepOrder: true, say: 'They agreed to help.', q: 'They agreed to help. (2)', o: ['They', 'agreed', 'to', 'help'], a: ['agreed', 'help'], why: 'Fuertes: agreed, help.' },
      { id: 'b3u7-w029', k: 'check', keepOrder: true, say: 'He forgot to call.', q: 'He forgot to call. (2)', o: ['He', 'forgot', 'to', 'call'], a: ['forgot', 'call'], why: 'Fuertes: forgot, call.' },
      { id: 'b3u7-w030', k: 'check', keepOrder: true, say: "I'm planning to cook.", q: "I'm planning to cook. (2)", o: ["I'm", 'planning', 'to', 'cook'], a: ['planning', 'cook'], why: 'Fuertes: planning, cook.' }
    ]},
    { title: '5 · Vocabulary: crucigrama', note: 'En la plataforma es un crucigrama. Aquí lee cada pista y escribe la palabra (el número dice cuántas letras tiene).', items: [
      { id: 'b3u7-w031', k: 'blank', q: 'You bake a cake in it. (4) → ___', a: ['oven'], why: 'oven = horno.' },
      { id: 'b3u7-w032', k: 'blank', q: 'You put your head on it in bed. (6) → ___', a: ['pillow'], why: 'pillow = almohada.' },
      { id: 'b3u7-w033', k: 'blank', q: 'It keeps your food cold. (12) → ___', a: ['refrigerator'], why: 'refrigerator = refrigerador.' },
      { id: 'b3u7-w034', k: 'blank', q: 'You use it to make your clothes smooth. (4) → ___', a: ['iron'], why: 'iron = plancha.' },
      { id: 'b3u7-w035', k: 'blank', q: 'You hang your clothes in it. (6) → ___', a: ['closet'], why: 'closet = clóset, ropero.' },
      { id: 'b3u7-w036', k: 'blank', q: 'You put dirty plates in it, and it washes them. (10) → ___', a: ['dishwasher'], why: 'dishwasher = lavaplatos.' },
      { id: 'b3u7-w037', k: 'blank', q: 'A soft thing you put on a sofa. (7) → ___', a: ['cushion'], why: 'cushion = cojín.' },
      { id: 'b3u7-w038', k: 'blank', q: 'A small carpet. (3) → ___', a: ['rug'], why: 'rug = alfombra pequeña, tapete.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7B ---------- */
U.pages.push({
  id: 'b3u7-ewb-7b', lesson: 'eWorkbook', skill: '7B · Skills', title: 'Como en tu eWorkbook: 7B',
  html: `<p class="lead">Andrea y su hermano Tomás hablan de las tareas de la casa. Las actividades 1–4 usan el mismo audio. Al hablar, a veces se omiten palabras: fíjate en eso.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la conversación.', audio: { label: 'Andrea y Tomás', say: ["Tomás, got a minute? We need to talk about the housework.", "Sure. What's the problem?", "Well, I always do the laundry and the ironing. And you never make your bed.", "That's not true! Made it this morning.", "OK, but who washed the dishes last night? Me. Again.", "Sorry. Had a lot of homework. Look, I don't mind taking out the trash and vacuuming the carpets.", "Great. And could you water the plants? Mom's away all week.", "No problem. Anything else?", "Yes. Dishwasher's broken, so we have to wash everything by hand.", "Oh, no. Want me to call someone to fix it?", "That would be great. Any coffee left, by the way?", "Nope. Finished it this morning."] }, items: [
      { id: 'b3u7-w039', k: 'mc', keepOrder: true, q: 'Andrea always does the laundry.', o: ['True', 'False'], a: 'True', why: '"I always do the laundry".' },
      { id: 'b3u7-w040', k: 'mc', keepOrder: true, q: "Tomás didn't make his bed this morning.", o: ['True', 'False'], a: 'False', why: '"Made it this morning."' },
      { id: 'b3u7-w041', k: 'mc', keepOrder: true, q: 'Tomás washed the dishes last night.', o: ['True', 'False'], a: 'False', why: 'Andrea los lavó: "Me. Again."' },
      { id: 'b3u7-w042', k: 'mc', keepOrder: true, q: 'Tomás had a lot of homework.', o: ['True', 'False'], a: 'True', why: '"Had a lot of homework."' },
      { id: 'b3u7-w043', k: 'mc', keepOrder: true, q: "Tomás doesn't mind vacuuming.", o: ['True', 'False'], a: 'True', why: '"I don\'t mind… vacuuming the carpets."' },
      { id: 'b3u7-w044', k: 'mc', keepOrder: true, q: 'Their mom is at home this week.', o: ['True', 'False'], a: 'False', why: '"Mom\'s away all week."' },
      { id: 'b3u7-w045', k: 'mc', keepOrder: true, q: 'The washing machine is broken.', o: ['True', 'False'], a: 'False', why: 'Lo que está roto es el dishwasher.' },
      { id: 'b3u7-w046', k: 'mc', keepOrder: true, q: "There isn't any coffee.", o: ['True', 'False'], a: 'True', why: '"Nope. Finished it this morning."' }
    ]},
    { title: '2 · Listening: las palabras exactas', note: 'Como en la plataforma: la idea está con otras palabras. Escribe la palabra que usan en la conversación.', items: [
      { id: 'b3u7-w047', k: 'blank', q: '"Do you have time?" → Tomás, ___ a minute?', a: ['got'], why: 'got a minute? = ¿tienes un minuto?' },
      { id: 'b3u7-w048', k: 'blank', q: '"I\'m happy to take out the trash." → I don\'t ___ taking out the trash.', a: ['mind'], why: "I don't mind = no me molesta." },
      { id: 'b3u7-w049', k: 'blank', q: '"Our mother isn\'t here this week." → Mom\'s ___ all week.', a: ['away'], why: 'away = fuera, de viaje.' },
      { id: 'b3u7-w050', k: 'blank', q: '"Do you need anything more?" → Anything ___?', a: ['else'], why: 'Anything else?' },
      { id: 'b3u7-w051', k: 'blank', q: '"Shall I phone someone to repair it?" → Want me to call someone to ___ it?', a: ['fix'], why: 'fix = arreglar.' },
      { id: 'b3u7-w052', k: 'blank', q: '"Is there any coffee?" → Any coffee ___, by the way?', a: ['left'], why: 'left = que queda.' }
    ]},
    { title: '3 · Listening: palabras omitidas', note: 'Como en la plataforma: escribe la palabra o las palabras que se omiten.', items: [
      { id: 'b3u7-w053', k: 'blank', q: '(___) Made it this morning.', a: ['I'], why: 'Se omite el pronombre: (I) made it.' },
      { id: 'b3u7-w054', k: 'blank', q: '(___) Had a lot of homework.', a: ['I'], why: 'Se omite el pronombre: (I) had.' },
      { id: 'b3u7-w055', k: 'blank', q: "(___) Dishwasher's broken.", a: ['The'], why: 'Se omite el artículo: (The) dishwasher.' },
      { id: 'b3u7-w056', k: 'blank', q: '(___) Want me to call someone?', a: ['Do you'], why: 'Se omiten el auxiliar y el pronombre.' },
      { id: 'b3u7-w057', k: 'blank', q: '(___) Any coffee left?', a: ['Is there'], why: 'Se omite there is: (Is there) any coffee left?' }
    ]},
    { title: '4 · Listening: ¿qué se omite?', note: 'Como en la plataforma: une cada ejemplo con lo que se omite.', items: [
      { id: 'b3u7-w058', k: 'match', pairs: [['(I) Had a lot of homework.', 'a pronoun'], ["(The) Dishwasher's broken.", 'an article'], ['(Is there) Any coffee left?', 'there is / there are']], why: 'Se omiten palabras que se entienden por el contexto.' },
      { id: 'b3u7-w059', k: 'match', pairs: [['(Are you) Ready?', 'be or an auxiliary verb'], ['"Who washed the dishes?" "Me."', 'words from the question']], why: '"Me" = I washed the dishes; no repite la pregunta.' }
    ]},
    { title: '5 · Vocabulary: tareas de la casa', note: 'Como en la plataforma: une el verbo con el resto de la tarea.', items: [
      { id: 'b3u7-w060', k: 'match', pairs: [['do', 'the laundry'], ['make', 'the bed'], ['load', 'the dishwasher']], why: 'do the laundry, make the bed, load the dishwasher.' },
      { id: 'b3u7-w061', k: 'match', pairs: [['set', 'the table'], ['sweep', 'the floor'], ['take out', 'the trash']], why: 'set the table, sweep the floor, take out the trash.' },
      { id: 'b3u7-w062', k: 'match', pairs: [['water', 'the plants'], ['hang out', 'the clothes']], why: 'water the plants, hang out the clothes.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7C ---------- */
U.pages.push({
  id: 'b3u7-ewb-7c', lesson: 'eWorkbook', skill: '7C · Language', title: 'Como en tu eWorkbook: 7C',
  html: `<p class="lead">Artículos, la pronunciación de <i>the</i> y materiales de la ropa, como en tu plataforma.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: une las dos partes', note: 'Como en la plataforma: une el principio con el final correcto.', items: [
      { id: 'b3u7-w063', k: 'match', pairs: [['My uncle is', 'an engineer.'], ['I usually go to', 'bed at eleven.'], ['Can you open', 'the window, please?']], why: 'Trabajo: an; go to bed: sin artículo; una ventana concreta: the.' },
      { id: 'b3u7-w064', k: 'match', pairs: [['We have English class twice', 'a week.'], ['Look at', 'the moon tonight!'], ['I really love', 'old houses.']], why: 'Frecuencia: a; algo único: the; en general: sin artículo.' },
      { id: 'b3u7-w065', k: 'match', pairs: [['I bought a lamp yesterday.', 'The lamp is in my bedroom.'], ['Do you want to go to', 'the park on Sunday?']], why: 'Ya mencionado: the; lugar de la ciudad: the.' }
    ]},
    { title: '2 · Grammar: ¿a, an, the o nada?', note: 'Como en la plataforma: elige el artículo. – significa sin artículo.', items: [
      { id: 'b3u7-w066', k: 'drop', keepOrder: true, q: 'My sister is ___ architect.', o: ['a', 'an', 'the', '–'], a: 'an', why: 'Trabajo; architect empieza con vocal: an.' },
      { id: 'b3u7-w067', k: 'drop', keepOrder: true, q: "Let's meet at ___ bank on Sixth Avenue.", o: ['a', 'an', 'the', '–'], a: 'the', why: 'Lugar específico de la ciudad: the.' },
      { id: 'b3u7-w068', k: 'drop', keepOrder: true, q: 'I go to ___ school by bike.', o: ['a', 'an', 'the', '–'], a: '–', why: 'go to school: sin artículo.' },
      { id: 'b3u7-w069', k: 'drop', keepOrder: true, q: '___ Internet is very slow today.', o: ['A', 'An', 'The', '–'], a: 'The', why: 'Algo único: the Internet.' },
      { id: 'b3u7-w070', k: 'drop', keepOrder: true, q: 'I bought a sofa and two chairs. ___ sofa is blue.', o: ['A', 'An', 'The', '–'], a: 'The', why: 'Ya mencionado: the.' },
      { id: 'b3u7-w071', k: 'drop', keepOrder: true, q: '___ dogs are great pets.', o: ['A', 'An', 'The', '–'], a: '–', why: 'En general (plural): sin artículo.' },
      { id: 'b3u7-w072', k: 'drop', keepOrder: true, q: 'The plumber charges 200 quetzales ___ hour.', o: ['a', 'an', 'the', '–'], a: 'an', why: 'Medida; hour suena con vocal: an.' },
      { id: 'b3u7-w073', k: 'drop', keepOrder: true, q: 'What time do you usually get to ___ work?', o: ['a', 'an', 'the', '–'], a: '–', why: 'get to work: sin artículo.' },
      { id: 'b3u7-w074', k: 'drop', keepOrder: true, q: 'My grandpa is ___ farmer.', o: ['a', 'an', 'the', '–'], a: 'a', why: 'Trabajo: a.' },
      { id: 'b3u7-w075', k: 'drop', keepOrder: true, q: 'I go to ___ gym three times a week.', o: ['a', 'an', 'the', '–'], a: 'the', why: 'Lugar de la ciudad: the gym.' }
    ]},
    { title: '3 · Grammar: una reseña', note: 'Como en la plataforma: completa la reseña (review) de un apartamento. Las oraciones van en orden.', items: [
      { id: 'b3u7-w076', k: 'drop', keepOrder: true, q: 'We stayed in ___ lovely apartment in Quetzaltenango.', o: ['a', 'an', 'the', '–'], a: 'a', why: 'Primera vez que se menciona: a.' },
      { id: 'b3u7-w077', k: 'drop', keepOrder: true, q: 'We were there for ___ week.', o: ['a', 'an', 'the', '–'], a: 'a', why: 'Medida de tiempo: a week.' },
      { id: 'b3u7-w078', k: 'drop', keepOrder: true, q: '___ apartment was very clean and comfortable.', o: ['A', 'An', 'The', '–'], a: 'The', why: 'Ya mencionado: the.' },
      { id: 'b3u7-w079', k: 'drop', keepOrder: true, q: 'It was near ___ park, so we walked everywhere.', o: ['a', 'an', 'the', '–'], a: 'the', why: 'Lugar de la ciudad: the park.' },
      { id: 'b3u7-w080', k: 'drop', keepOrder: true, q: 'The owner, Doña Rosa, is ___ artist.', o: ['a', 'an', 'the', '–'], a: 'an', why: 'Trabajo; artist empieza con vocal: an.' },
      { id: 'b3u7-w081', k: 'drop', keepOrder: true, q: '___ children will love the garden.', o: ['A', 'An', 'The', '–'], a: '–', why: 'En general (plural): sin artículo.' },
      { id: 'b3u7-w082', k: 'drop', keepOrder: true, q: 'We paid 300 quetzales ___ night.', o: ['a', 'an', 'the', '–'], a: 'a', why: 'Precio por noche: a night.' }
    ]},
    { title: '4 · Pronunciation: the', note: 'Como en la plataforma: escucha y repite. ¿the suena "dhə" (antes de consonante) o "dhi" (antes de sonido de vocal)?', items: [
      { id: 'b3u7-w083', k: 'mc', keepOrder: true, say: 'the oven', q: 'the oven', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ði/ "dhi"', why: 'oven empieza con vocal.' },
      { id: 'b3u7-w084', k: 'mc', keepOrder: true, say: 'the sink', q: 'the sink', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ðə/ "dhə"', why: 'sink empieza con consonante.' },
      { id: 'b3u7-w085', k: 'mc', keepOrder: true, say: 'the iron', q: 'the iron', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ði/ "dhi"', why: 'iron empieza con sonido de vocal ("áiern").' },
      { id: 'b3u7-w086', k: 'mc', keepOrder: true, say: 'the hour', q: 'the hour', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ði/ "dhi"', why: 'La h de hour no suena: empieza con vocal.' },
      { id: 'b3u7-w087', k: 'mc', keepOrder: true, say: 'the house', q: 'the house', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ðə/ "dhə"', why: 'La h de house sí suena.' },
      { id: 'b3u7-w088', k: 'mc', keepOrder: true, say: 'the umbrella', q: 'the umbrella', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ði/ "dhi"', why: 'umbrella empieza con vocal.' },
      { id: 'b3u7-w089', k: 'mc', keepOrder: true, say: 'the university', q: 'the university', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ðə/ "dhə"', why: 'university empieza con sonido "yu", como consonante.' },
      { id: 'b3u7-w090', k: 'mc', keepOrder: true, say: 'the closet', q: 'the closet', o: ['/ðə/ "dhə"', '/ði/ "dhi"'], a: '/ðə/ "dhə"', why: 'closet empieza con consonante.' }
    ]},
    { title: '5 · Vocabulary: materiales', note: 'Como en la plataforma: completa con las palabras del cuadro.', bank: ['casual', 'fur', 'metal', 'silk', 'wood', 'wool'], items: [
      { id: 'b3u7-w091', k: 'drop', keepOrder: true, q: "This scarf is made of ___. It's soft and shiny.", o: ['casual', 'fur', 'metal', 'silk', 'wood', 'wool'], a: 'silk', why: 'silk = seda.' },
      { id: 'b3u7-w092', k: 'drop', keepOrder: true, q: "My grandma made me a ___ sweater. It's really warm.", o: ['casual', 'fur', 'metal', 'silk', 'wood', 'wool'], a: 'wool', why: 'wool = lana.' },
      { id: 'b3u7-w093', k: 'drop', keepOrder: true, q: "These chairs are made of ___, so they're cold in the morning.", o: ['casual', 'fur', 'metal', 'silk', 'wood', 'wool'], a: 'metal', why: 'metal = metal.' },
      { id: 'b3u7-w094', k: 'drop', keepOrder: true, q: 'We bought a ___ table. It was made from an old tree.', o: ['casual', 'fur', 'metal', 'silk', 'wood', 'wool'], a: 'wood', why: 'wood = madera.' },
      { id: 'b3u7-w095', k: 'drop', keepOrder: true, q: "I don't wear coats made of real ___.", o: ['casual', 'fur', 'metal', 'silk', 'wood', 'wool'], a: 'fur', why: 'fur = piel con pelo.' },
      { id: 'b3u7-w096', k: 'drop', keepOrder: true, q: 'On Fridays, we can wear ___ clothes to the office, like jeans.', o: ['casual', 'fur', 'metal', 'silk', 'wood', 'wool'], a: 'casual', why: 'casual = informal.' }
    ]},
    { title: '6 · Vocabulary: ropa', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b3u7-w097', k: 'blank', q: 'My dad wears a black l___ jacket on his motorcycle.', a: ['eather', 'leather'], show: 'leather', why: 'leather = cuero.' },
      { id: 'b3u7-w098', k: 'blank', q: 'You need f___ clothes for the wedding, like a suit and tie.', a: ['ormal', 'formal'], show: 'formal', why: 'formal = formal.' },
      { id: 'b3u7-w099', k: 'blank', q: 'This T-shirt is made of 100% c___.', a: ['otton', 'cotton'], show: 'cotton', why: 'cotton = algodón.' },
      { id: 'b3u7-w100', k: 'blank', q: 'Jeans are made of d___.', a: ['enim', 'denim'], show: 'denim', why: 'denim = mezclilla.' },
      { id: 'b3u7-w101', k: 'blank', q: 'These pants are too t___. I need a bigger size.', a: ['ight', 'tight'], show: 'tight', why: 'tight = apretado.' },
      { id: 'b3u7-w102', k: 'blank', q: 'I prefer p___ shirts, without stripes.', a: ['lain', 'plain'], show: 'plain', why: 'plain = liso.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7D ---------- */
U.pages.push({
  id: 'b3u7-ewb-7d', lesson: 'eWorkbook', skill: '7D · Skills', title: 'Como en tu eWorkbook: 7D',
  html: `<p class="lead">Daniel describe su apartamento para un sitio de intercambio de casas. Elige el conector de cada número (1)–(9). Las actividades 4 y 5 de la plataforma son escribir tu propia descripción: hazlo en tu cuaderno.</p>
<div class="reading">
  <div class="rtitle">A bright apartment in Guatemala City</div>
  <p>Our apartment is on the fifth floor, (1) … it has amazing views of the volcanoes. The living room is large and bright, and it has a small balcony, (2) … you can have breakfast in the sun. The kitchen is small (3) … modern, and it has everything you'll need. There's (4) … a washing machine.</p>
  <p>(5) … the apartment is in the city, it's very quiet at night. There's a park across the street, and we love it (6) … it's perfect for running. There are some great cafés nearby (7) … . It's close to a bus stop, (8) … it's easy to get around the city. We think it's perfect for families (9) … there's a lot of space for children to play.</p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: conectores', note: 'Como en la plataforma: completa con las palabras del cuadro. Algunas se usan dos veces.', bank: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], items: [
      { id: 'b3u7-w103', k: 'drop', keepOrder: true, q: '(1) on the fifth floor, ___ it has amazing views', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'so', why: 'Resultado: so.' },
      { id: 'b3u7-w104', k: 'drop', keepOrder: true, q: '(2) a small balcony, ___ you can have breakfast in the sun', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'where', why: 'Lugar + lo que puedes hacer: where.' },
      { id: 'b3u7-w105', k: 'drop', keepOrder: true, q: '(3) The kitchen is small ___ modern', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'but', why: 'Contraste: but.' },
      { id: 'b3u7-w106', k: 'drop', keepOrder: true, q: '(4) There\'s ___ a washing machine.', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'also', why: 'Adición, en medio de la oración: also.' },
      { id: 'b3u7-w107', k: 'drop', keepOrder: true, q: '(5) ___ the apartment is in the city, it\'s very quiet', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'although', why: 'Contraste al inicio de la oración: although.' },
      { id: 'b3u7-w108', k: 'drop', keepOrder: true, q: '(6) we love it ___ it\'s perfect for running', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'because', why: 'Razón: because.' },
      { id: 'b3u7-w109', k: 'drop', keepOrder: true, q: '(7) There are some great cafés nearby ___.', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'as well', why: 'Adición al final de la oración: as well.' },
      { id: 'b3u7-w110', k: 'drop', keepOrder: true, q: '(8) It\'s close to a bus stop, ___ it\'s easy to get around', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'so', why: 'Resultado: so.' },
      { id: 'b3u7-w111', k: 'drop', keepOrder: true, q: '(9) perfect for families ___ there\'s a lot of space', o: ['also', 'although', 'as well', 'because', 'but', 'so', 'where'], a: 'because', why: 'Razón: because.' }
    ]},
    { title: '2 · Writing: el orden de los adjetivos', note: 'Como en la plataforma: ordena las palabras. Recuerda: opinión, tamaño, forma, edad, color, nacionalidad, material.', items: [
      { id: 'b3u7-w112', k: 'order', w: ['a', 'comfortable', 'big', 'leather', 'sofa'], why: 'opinión + tamaño + material.' },
      { id: 'b3u7-w113', k: 'order', w: ['a', 'small', 'round', 'glass', 'table'], why: 'tamaño + forma + material.' },
      { id: 'b3u7-w114', k: 'order', w: ['an', 'old', 'Mexican', 'silk', 'scarf'], why: 'edad + nacionalidad + material.' },
      { id: 'b3u7-w115', k: 'order', w: ['a', 'beautiful', 'white', 'wood', 'door'], why: 'opinión + color + material.' },
      { id: 'b3u7-w116', k: 'order', w: ['an', 'ugly', 'old', 'green', 'rug'], why: 'opinión + edad + color.' },
      { id: 'b3u7-w117', k: 'order', w: ['a', 'tiny', 'blue', 'plastic', 'chair'], why: 'tamaño + color + material.' },
      { id: 'b3u7-w118', k: 'order', w: ['a', 'gorgeous', 'Guatemalan', 'wool', 'blanket'], why: 'opinión + nacionalidad + material.' },
      { id: 'b3u7-w119', k: 'order', w: ['a', 'large', 'square', 'white', 'kitchen'], why: 'tamaño + forma + color.' }
    ]},
    { title: '3 · Writing: sinónimos', note: 'Como en la plataforma: une cada palabra con un sinónimo más interesante.', items: [
      { id: 'b3u7-w120', k: 'match', pairs: [['big', 'spacious'], ['beautiful', 'gorgeous'], ['small', 'tiny'], ['quiet', 'peaceful']], why: 'Usa sinónimos para no repetir y para que tu texto sea más interesante.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 7 ---------- */
U.pages.push({
  id: 'b3u7-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 7', title: 'Como en tu eWorkbook: Review 7',
  html: `<p class="lead">Gabriela le enseña su apartamento nuevo a su amigo Diego. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿en qué orden?', note: 'Como en la plataforma: escucha. ¿En qué orden (1–8) mencionan cada cosa?', audio: { label: 'My new apartment', say: ["Welcome to my new apartment, Diego! Come in. This is the living room.", "Wow, it's really nice. I love the rug.", "Thanks! It was a present from my mom. And I made these cushions myself.", "Really? Did you buy the furniture?", "No, the furniture came with the apartment. Let me show you the kitchen. The refrigerator is new, but the stove is pretty old. I hope to buy a new one next year.", "Is there a dishwasher?", "No, there isn't. But I don't mind washing the dishes. Now, this is my bedroom. There's a big closet for my clothes, and look at my new comforter!", "It looks really warm. Is there air-conditioning?", "No, but there's a fan. It doesn't get very hot here. Oh, and the washing machine is outside, on the balcony.", "It's perfect, Gabriela. Do you miss living with your parents?", "Sometimes. I miss eating my mom's food! But I really enjoy having my own place."] }, items: [
      { id: 'b3u7-w121', k: 'drop', keepOrder: true, q: 'stove → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '4', why: '"the stove is pretty old".' },
      { id: 'b3u7-w122', k: 'drop', keepOrder: true, q: 'closet → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '6', why: '"a big closet for my clothes".' },
      { id: 'b3u7-w123', k: 'drop', keepOrder: true, q: 'rug → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '1', why: '"I love the rug."' },
      { id: 'b3u7-w124', k: 'drop', keepOrder: true, q: 'washing machine → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '8', why: 'Al final: "on the balcony".' },
      { id: 'b3u7-w125', k: 'drop', keepOrder: true, q: 'refrigerator → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '3', why: '"The refrigerator is new".' },
      { id: 'b3u7-w126', k: 'drop', keepOrder: true, q: 'comforter → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '7', why: '"look at my new comforter!"' },
      { id: 'b3u7-w127', k: 'drop', keepOrder: true, q: 'cushions → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '2', why: '"I made these cushions myself."' },
      { id: 'b3u7-w128', k: 'drop', keepOrder: true, q: 'dishwasher → ___', o: ['1', '2', '3', '4', '5', '6', '7', '8'], a: '5', why: '"Is there a dishwasher?"' }
    ]},
    { title: '2 · Listening: ¿sí o no?', note: 'Como en la plataforma: escucha otra vez y responde Yes o No.', items: [
      { id: 'b3u7-w129', k: 'mc', keepOrder: true, q: "Was the rug a present from Gabriela's mom?", o: ['Yes', 'No'], a: 'Yes', why: '"It was a present from my mom."' },
      { id: 'b3u7-w130', k: 'mc', keepOrder: true, q: 'Did Gabriela buy the cushions?', o: ['Yes', 'No'], a: 'No', why: 'Ella los hizo: "I made these cushions myself."' },
      { id: 'b3u7-w131', k: 'mc', keepOrder: true, q: 'Did Gabriela buy the furniture?', o: ['Yes', 'No'], a: 'No', why: 'Venían con el apartamento.' },
      { id: 'b3u7-w132', k: 'mc', keepOrder: true, q: 'Is the stove new?', o: ['Yes', 'No'], a: 'No', why: '"the stove is pretty old".' },
      { id: 'b3u7-w133', k: 'mc', keepOrder: true, q: 'Is there a dishwasher?', o: ['Yes', 'No'], a: 'No', why: '"No, there isn\'t."' },
      { id: 'b3u7-w134', k: 'mc', keepOrder: true, q: 'Is there a fan?', o: ['Yes', 'No'], a: 'Yes', why: '"No, but there\'s a fan."' },
      { id: 'b3u7-w135', k: 'mc', keepOrder: true, q: 'Is the washing machine on the balcony?', o: ['Yes', 'No'], a: 'Yes', why: '"outside, on the balcony".' },
      { id: 'b3u7-w136', k: 'mc', keepOrder: true, q: 'Does Gabriela enjoy having her own place?', o: ['Yes', 'No'], a: 'Yes', why: '"I really enjoy having my own place."' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 7 (lectura) ---------- */
U.pages.push({
  id: 'b3u7-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 7', title: 'Como en tu eWorkbook: Review 7 (lectura)',
  html: `<p class="lead">Lee el blog de Kevin, un estudiante universitario.</p>
<div class="reading paras">
  <div class="rtitle">Sharing a house with four friends</div>
  <p><span class="en" data-n="1">When I started university, I couldn't afford to rent an apartment on my own, so I decided to share a house with four friends. We each have our own bedroom, but we share the kitchen, the living room and two bathrooms.</span><span class="en" data-n="2">At first, there were a lot of problems. Nobody wanted to clean the bathrooms, and Marcos never took out the trash. Then Ana suggested making a list of chores. Now everyone does something different every week. This week, I have to mop the floors and water the plants.</span><span class="en" data-n="3">Living with friends is a lot of fun. We often cook dinner together, and on Fridays we watch movies in the living room. Of course, sometimes I miss having some peace and quiet, but I wouldn't change it!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: marca las oraciones correctas', note: 'Como en la plataforma: marca todas las oraciones correctas.', items: [
      { id: 'b3u7-w137', k: 'check', q: 'Which sentences are correct? (1)', o: ['Kevin lives with four friends.', 'Each person has their own bathroom.', "At first, Marcos didn't take out the trash."], a: ['Kevin lives with four friends.', "At first, Marcos didn't take out the trash."], why: 'Comparten dos baños.' },
      { id: 'b3u7-w137b', k: 'check', q: 'Which sentences are correct? (2)', o: ['Ana suggested a list of chores.', 'Kevin has to vacuum this week.', 'They often cook dinner together.'], a: ['Ana suggested a list of chores.', 'They often cook dinner together.'], why: 'Esta semana Kevin trapea y riega las plantas.' }
    ]},
    { title: '2 · Reading: ¿verdadero, falso o no se dice?', note: 'Como en la plataforma: elige True, False o Not enough information.', items: [
      { id: 'b3u7-w138', k: 'mc', keepOrder: true, q: "Kevin couldn't pay for an apartment on his own.", o: ['True', 'False', 'Not enough information'], a: 'True', why: '"I couldn\'t afford to rent an apartment on my own".' },
      { id: 'b3u7-w139', k: 'mc', keepOrder: true, q: 'The five friends share two bathrooms.', o: ['True', 'False', 'Not enough information'], a: 'True', why: '"we share… two bathrooms".' },
      { id: 'b3u7-w140', k: 'mc', keepOrder: true, q: 'Kevin enjoys cleaning the bathrooms.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no lo dice.' },
      { id: 'b3u7-w141', k: 'mc', keepOrder: true, q: 'Everyone does the same chore every week.', o: ['True', 'False', 'Not enough information'], a: 'False', why: '"everyone does something different every week".' },
      { id: 'b3u7-w142', k: 'mc', keepOrder: true, q: 'Ana is studying medicine.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no dice qué estudia.' },
      { id: 'b3u7-w143', k: 'mc', keepOrder: true, q: 'They watch movies on Saturdays.', o: ['True', 'False', 'Not enough information'], a: 'False', why: 'Los viernes: "on Fridays".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b3u7-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.58 · 7A</td><td>2, 3</td><td>la casa en la isla; objetos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.102 · Vocabulary practice 7A</td><td>1, 2</td><td>objetos de la casa</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.59 · 7A</td><td>5A, 5B, 6A, 6B, 8A, 9A</td><td>-ing o infinitivo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.88 · Grammar practice</td><td>1, 2, 3</td><td>-ing o infinitivo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.60 · 7B</td><td>2</td><td>tareas del hogar</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.103 · Vocabulary practice 7B</td><td>1, 2</td><td>tareas del hogar</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.61 · 7B</td><td>5A</td><td>subrayar palabras clave</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.62 · 7C</td><td>2, 4</td><td>materiales; ropa con tecnología</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.104 · Vocabulary practice 7C</td><td>1, 2, 3</td><td>materiales y ropa</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.63 · 7C</td><td>6, 7</td><td>artículos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.89 · Grammar practice</td><td>1, 2, 3</td><td>artículos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.64–65 · 7D</td><td>3, 4A, 5, 6, 7, 8</td><td>escribir de forma interesante; orden de adjetivos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.65 · 7D</td><td>10B</td><td>describir tu casa</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.158 · 7A</td><td>todos</td><td>-ing o infinitivo; objetos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.159 · 7B</td><td>los que no son de audio</td><td>tareas del hogar</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.160 · 7C</td><td>todos</td><td>artículos; materiales</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.161 · 7D</td><td>todos</td><td>descripción; orden de adjetivos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.173 · Writing practice</td><td>todos</td><td>escribir de forma interesante</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.162–163</td><td>Review and Practice 7</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.60–61, ejercicios 4, 5B, 7 y 8 (Learning Curve, pistas 7.7–7.11); SB p.63, ejercicio 9 (pista 7.17).</li>
  <li><b>Communication practice</b> (SB p.116: 7A; p.110 y p.115: 7C) y las actividades en pareja.</li>
  <li><b>SB p.74–75</b> (Review and Practice de las unidades 7 y 8): déjalo para cuando termines la Unidad 8.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b3u7-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Casa</b></td><td>oven · sink · faucet · pillow ≠ cushion · rug · blanket · washing machine</td></tr>
    <tr><td><b>-ing / to</b></td><td>enjoy, finish, miss, suggest + -ing · decide, manage, offer, afford + to · start: los dos</td></tr>
    <tr><td><b>Tareas</b></td><td>make the bed · do the laundry · set / clear the table · take out the trash · sweep · mop</td></tr>
    <tr><td><b>Escuchar</b></td><td>palabras clave · otras formas de decirlo · palabras omitidas</td></tr>
    <tr><td><b>Materiales</b></td><td>cotton · wool · silk · denim · leather · plain ≠ striped · tight ≠ loose</td></tr>
    <tr><td><b>Artículos</b></td><td>a (trabajos, twice a week) · the (único, lugares de la ciudad) · nada (go to work, en general)</td></tr>
    <tr><td><b>Escribir</b></td><td>adjetivos variados · sinónimos · conectores · …, where you can…</td></tr>
    <tr><td><b>Orden</b></td><td>opinión · tamaño · forma · edad · color · nacionalidad · material</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 8, <i>People and relationships</i>, la última del Libro 3, trae las oraciones de relativo (<i>who, that, where</i>), más usos de <i>-ing</i> y del infinitivo, las relaciones y sus verbos, cómo interpretar datos y cantidades aproximadas, y cómo agradecer y responder con modestia. <button class="cta next-unit" type="button" data-goto="b3u8-inicio">Ir a la Unidad 8</button></p>`,
  checklist: [
    'Nombro objetos de la cocina, el dormitorio y la sala.',
    'Sé qué verbos van con -ing y cuáles con to.',
    'Nombro las tareas del hogar con su verbo correcto.',
    'Al escuchar, pienso en otras formas de decir las palabras clave.',
    'Entiendo frases cortas en las que se omiten palabras.',
    'Describo materiales y ropa: leather, wool, tight, striped.',
    'Uso a/an, the o nada en todos los casos de la unidad.',
    'Pronuncio the como "dhə" o "dhi" según la palabra siguiente.',
    'Escribo una descripción con adjetivos variados, sinónimos y where.',
    'Pongo varios adjetivos en el orden correcto.'
  ]
});

window.BIBLIOTECA.libro('3').units.push(U);
})();
