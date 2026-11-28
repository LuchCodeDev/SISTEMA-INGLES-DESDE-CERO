/* =========================================================
   Libro 1 · Unidad 7 · Food and drink
   Student's Book p.58–65 · Workbook p.158–163
   ========================================================= */
(function(){
var U = { n: 7, title: 'Food and drink', es: 'Comida y bebida', color: '#8B5CF6', sb: 'p.58–65', wb: 'p.158–163', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u7-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás nombrar la comida y la bebida, distinguir lo que se cuenta de lo que no, decir cuánto comes o bebes, leer un texto rápido para captar la idea general y pedir comida con cortesía en un restaurante.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Sustantivos contables e incontables con <i>some / any</i></li><li><i>(how) much, (how) many, a lot of, a few, a little</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Comida y bebida</li><li>Recipientes y porciones</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>some</i> y <i>any</i></li><li>La forma débil de <i>of</i></li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Leer rápido: skimming</li><li>Pronombres y adjetivos posesivos</li><li>En un restaurante</li><li>Pedir algo con cortesía</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">7A</span><span class="lt"><b>Food to your door</b><span>Comida a tu puerta</span></span><span class="lp">SB p.58</span></div>
    <div class="lesson"><span class="lc">7B</span><span class="lt"><b>Stopping for lunch</b><span>Una pausa para almorzar</span></span><span class="lp">SB p.60</span></div>
    <div class="lesson"><span class="lc">7C</span><span class="lt"><b>Are you hungry?</b><span>¿Tienes hambre?</span></span><span class="lp">SB p.62</span></div>
    <div class="lesson"><span class="lc">7D</span><span class="lt"><b>Out for dinner</b><span>A cenar fuera</span></span><span class="lp">SB p.64</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso de unidades anteriores que vas a usar</div>
    <ul>
      <li><b>some / any con plurales</b> y <b>there is / there are</b> (6A): ahora se usan también con lo que no se cuenta.</li>
      <li><b>a / an</b> (2A): solo van con lo que se puede contar.</li>
      <li><b>have breakfast, have lunch, have dinner</b> (4A).</li>
      <li><b>Pronombres</b> (1A y 4D) y <b>adjetivos posesivos</b> (1C): en 7B los usas para no repetir.</li>
      <li><b>Would you like to…?</b> (3D) y <b>Can I…?</b> (5C y 5D): en 7D pides y ofreces comida.</li>
    </ul>
  </div>`
});

/* ---------- 7A Comida y bebida ---------- */
U.pages.push({
  id: 'u7-comida', lesson: '7A', skill: 'Vocabulario', title: 'Comida y bebida',
  html: `
<p class="lead">En 7A lees sobre las cajas de comida que llegan a tu casa (SB p.58). Vocabulary practice (SB p.103) ordena la comida en grupos.</p>
<h3>Fruta (fruit)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">apple</span><span class="es">manzana</span></div>
  <div class="vcard"><span class="en">banana</span><span class="es">banano</span></div>
  <div class="vcard"><span class="en">orange</span><span class="es">naranja</span></div>
  <div class="vcard"><span class="en">lemon</span><span class="es">limón</span></div>
  <div class="vcard"><span class="en">strawberry</span><span class="es">fresa</span></div>
  <div class="vcard"><span class="en">grapes</span><span class="es">uvas</span></div>
  <div class="vcard"><span class="en">melon</span><span class="es">melón</span></div>
  <div class="vcard"><span class="en">pear</span><span class="es">pera</span></div>
</div>
<h3>Verduras (vegetables)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">tomato</span><span class="es">tomate</span></div>
  <div class="vcard"><span class="en">potato</span><span class="es">papa</span></div>
  <div class="vcard"><span class="en">onion</span><span class="es">cebolla</span></div>
  <div class="vcard"><span class="en">carrot</span><span class="es">zanahoria</span></div>
  <div class="vcard"><span class="en">pepper</span><span class="es">chile pimiento</span></div>
  <div class="vcard"><span class="en">cucumber</span><span class="es">pepino</span></div>
  <div class="vcard"><span class="en">cabbage</span><span class="es">repollo</span></div>
  <div class="vcard"><span class="en">mushroom</span><span class="es">hongo, champiñón</span></div>
  <div class="vcard"><span class="en">beans</span><span class="es">frijoles, ejotes</span></div>
  <div class="vcard"><span class="en">peas</span><span class="es">arvejas</span></div>
</div>
<h3>Granos (grains)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">bread</span><span class="es">pan</span></div>
  <div class="vcard"><span class="en">rice</span><span class="es">arroz</span></div>
  <div class="vcard"><span class="en">pasta</span><span class="es">pasta</span></div>
  <div class="vcard"><span class="en">cereal</span><span class="es">cereal</span></div>
</div>
<h3>Proteína y lácteos (protein and dairy)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">meat</span><span class="es">carne</span></div>
  <div class="vcard"><span class="en">beef</span><span class="es">carne de res</span></div>
  <div class="vcard"><span class="en">chicken</span><span class="es">pollo</span></div>
  <div class="vcard"><span class="en">fish</span><span class="es">pescado</span></div>
  <div class="vcard"><span class="en">eggs</span><span class="es">huevos</span></div>
  <div class="vcard"><span class="en">cheese</span><span class="es">queso</span></div>
  <div class="vcard"><span class="en">milk</span><span class="es">leche</span></div>
  <div class="vcard"><span class="en">yogurt</span><span class="es">yogur</span></div>
  <div class="vcard"><span class="en">ice cream</span><span class="es">helado</span></div>
</div>
<h3>Otros y bebidas (snacks, others and drinks)</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">soup</span><span class="es">sopa</span></div>
  <div class="vcard"><span class="en">salad</span><span class="es">ensalada</span></div>
  <div class="vcard"><span class="en">cake</span><span class="es">pastel</span></div>
  <div class="vcard"><span class="en">cookies</span><span class="es">galletas</span></div>
  <div class="vcard"><span class="en">French fries</span><span class="es">papas fritas</span></div>
  <div class="vcard"><span class="en">potato chips</span><span class="es">papalinas, papitas de bolsa</span></div>
  <div class="vcard"><span class="en">coffee</span><span class="es">café</span></div>
  <div class="vcard"><span class="en">tea</span><span class="es">té</span></div>
  <div class="vcard"><span class="en">juice</span><span class="es">jugo</span></div>
  <div class="vcard"><span class="en">cola</span><span class="es">gaseosa de cola</span></div>
</div>
<div class="note imp"><div class="nt">French fries o potato chips</div><p>En inglés de Estados Unidos, <b>French fries</b> son las papas fritas del restaurante y <b>potato chips</b> son las de bolsa (papalinas).</p></div>`
});

/* ---------- 7A Contables e incontables ---------- */
U.pages.push({
  id: 'u7-contables', lesson: '7A', skill: 'Gramática', title: 'Contables e incontables con <i>some</i> y <i>any</i>',
  html: `
<p class="lead">En inglés, los sustantivos se dividen en <b>contables</b> (se pueden contar) e <b>incontables</b> (no se cuentan). Está en el cuadro Grammar de SB p.59 y en Grammar practice (SB p.88).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Contables</th><th>Incontables</th></tr></thead>
  <tbody>
    <tr><td>Tienen singular y plural: <b>an egg, three eggs</b>.</td><td>Normalmente no tienen plural: <b>rice</b>, nunca "rices".</td></tr>
    <tr><td>Con el singular puedes usar <b>a / an</b>: <span class="en">a banana</span></td><td>No llevan <b>a / an</b>: <span class="en">cheese</span>, no "a cheese".</td></tr>
    <tr><td>apple, tomato, onion, strawberry, cookie, egg</td><td>rice, pasta, bread, meat, cheese, milk, water, juice, fruit, sugar</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Cuidado: en español sí se cuentan</div>
  <p><b>bread</b> (pan), <b>fruit</b> (fruta) y <b>money</b> (dinero, en Grammar practice p.88) son incontables en inglés. Van con el verbo en singular:</p>
  <div class="pair"><span class="wrong"><span>I want a bread.</span></span><span class="right">I want some bread.</span></div>
  <div class="pair"><span class="wrong"><span>The fruits are fresh.</span></span><span class="right">The fruit is fresh.</span></div>
</div>

<h3>some y any</h3>
<p>Como en 6A: <b>some</b> en afirmativo, <b>any</b> en negativo y en preguntas. La novedad es que también van con los incontables:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Contable singular</th><th>Contable plural</th><th>Incontable</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">There's an apple.</span></td><td><span class="en">There are some apples.</span></td><td><span class="en">There's some rice.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">There's no onion.</span></td><td><span class="en">There aren't any onions.</span></td><td><span class="en">There isn't any milk.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">Is there an egg?</span></td><td><span class="en">Are there any eggs?</span></td><td><span class="en">Is there any juice?</span></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">We need some potatoes.</span><span class="es">Necesitamos unas papas.</span></li>
  <li><span class="en">Do we have any pasta?</span><span class="es">¿Tenemos pasta?</span></li>
  <li><span class="en">I don't want any cheese.</span><span class="es">No quiero queso.</span></li>
</ul>
<div class="note tip"><div class="nt">El cuadro Look! (SB p.88)</div><p>Cuando <b>ofreces</b> algo, usas <b>some</b> aunque sea pregunta: <span class="en">Would you like some coffee?</span> <span class="en">Do you want some soup?</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>There are some milk.</span></span><span class="right">There's some milk.</span></div>
  <div class="pair"><span class="wrong"><span>Is there any tomatoes?</span></span><span class="right">Are there any tomatoes?</span></div>
  <div class="pair"><span class="wrong"><span>I'd like a rice.</span></span><span class="right">I'd like some rice.</span></div>
</div>`
});

/* ---------- 7A Pronunciación some / any ---------- */
U.pages.push({
  id: 'u7-pron-some', lesson: '7A', skill: 'Pronunciación', title: 'Cómo suenan <i>some</i> y <i>any</i>',
  html: `
<p class="lead">En SB p.59 (ejercicio 5) el libro pregunta cómo se dicen <b>some</b> y <b>any</b> y si llevan acento. La respuesta: van <b>suaves</b>. Lo fuerte es la comida y el verbo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Cómo suena en la oración</th></tr></thead>
  <tbody>
    <tr><td><b>some</b></td><td>débil, con la /ə/ de 2B: casi "sm"</td></tr>
    <tr><td><b>any</b></td><td>rápido y sin fuerza: "eni"</td></tr>
  </tbody>
</table></div>
<p>Escucha y repite. Las palabras en negrita se dicen fuerte:</p>
<ul class="ex-list stress">
  <li><span class="en">I <b>need</b> some <b>eggs</b>.</span></li>
  <li><span class="en">There's some <b>cheese</b> in the <b>fridge</b>.</span></li>
  <li><span class="en">We <b>don't</b> have any <b>rice</b>.</span></li>
  <li><span class="en">Is there any <b>juice</b>?</span></li>
  <li><span class="en">I'd <b>like</b> some <b>soup</b>, <b>please</b>.</span></li>
</ul>`
});

/* ---------- 7B Skimming ---------- */
U.pages.push({
  id: 'u7-skimming', lesson: '7B', skill: 'Lectura', title: 'Leer rápido: skimming',
  html: `
<p class="lead">En 7B lees cómo se almuerza en tres países (SB p.60–61). La destreza es <b>skimming</b>: leer rápido para entender las <b>ideas principales</b> (cuadro Skill, SB p.60).</p>
<ol>
  <li>Lee la <b>primera oración</b> de cada párrafo para saber el tema.</li>
  <li>Lee el resto del párrafo <b>rápido</b>. No te preocupes si no entiendes cada palabra.</li>
  <li>Busca la <b>idea general</b> del texto.</li>
</ol>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>scanning (3B)</th><th>skimming (7B)</th></tr></thead>
  <tbody>
    <tr><td>Buscas <b>un dato</b>: una hora, un nombre, un precio.</td><td>Buscas <b>la idea general</b> de cada párrafo.</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · 6D</div><p>La primera oración de cada párrafo es la <b>oración temática</b> que aprendiste a escribir en 6D. Por eso leerla te dice de qué trata el párrafo.</p></div>

<h3>Practica: lee rápido</h3>
<p>Lee el texto en menos de un minuto. Fíjate sobre todo en la primera oración de cada párrafo.</p>
<div class="reading paras">
  <div class="rtitle">Lunch in Guatemala</div>
  <p><span class="en" data-n="1">In Guatemala, lunch is usually the biggest meal of the day. A lot of people have lunch between twelve and two o'clock.</span><span class="en" data-n="2">Marta works in an office in Guatemala City, and her lunch break is short. She often goes to a small restaurant near the office with her colleagues. They have chicken or beef with rice, and the food isn't expensive at all.</span><span class="en" data-n="3">Luis lives in a small village, and he always has lunch at home with his family. His wife makes black beans, eggs, and tortillas, and they drink coffee. After lunch, he goes back to work in the fields.</span><span class="en" data-n="4">Sofía is a student, and she doesn't go home for lunch. She takes a sandwich and an apple to school. She eats them in the park with her friends.</span></p>
</div>
<div class="gloss">
  <span><b>the biggest meal</b> la comida más grande</span>
  <span><b>lunch break</b> hora de almuerzo</span>
  <span><b>colleagues</b> compañeros de trabajo</span>
  <span><b>fields</b> el campo, los cultivos</span>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Las ideas principales', items: [
      { id: 'u7-r1', k: 'mc', q: 'What is paragraph 1 about?', o: ['Lunch is an important meal in Guatemala.', 'Marta\'s job.', 'Food for students.'], a: 'Lunch is an important meal in Guatemala.', why: 'La primera oración lo dice: lunch is the biggest meal of the day.' },
      { id: 'u7-r2', k: 'mc', q: 'Who has lunch at home with the family?', o: ['Luis', 'Marta', 'Sofía'], a: 'Luis', why: '"he always has lunch at home with his family."' },
      { id: 'u7-r3', k: 'mc', q: 'Who has lunch with colleagues?', o: ['Marta', 'Luis', 'Sofía'], a: 'Marta', why: '"She often goes to a small restaurant… with her colleagues."' },
      { id: 'u7-r4', k: 'mc', q: 'In paragraph 4, "She eats them…" What does them mean?', o: ['a sandwich and an apple', 'her friends', 'the park'], a: 'a sandwich and an apple', why: 'them reemplaza a lo que lleva a la escuela: a sandwich and an apple.' }
    ]}
  ]
});

/* ---------- 7B Pronombres y posesivos ---------- */
U.pages.push({
  id: 'u7-pronombres', lesson: '7B', skill: 'Lectura', title: 'Pronombres y adjetivos posesivos',
  html: `
<p class="lead">El Text builder de 7B (SB p.60) recuerda que los pronombres y los adjetivos posesivos sirven para <b>no repetir</b> nombres y cosas. Al leer, tienes que saber a qué se refiere cada uno.</p>
<h3>Repaso: 1A, 1C y 4D</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pronombre</th><th>Posesivo</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>I</td><td>my</td><td><span class="en">I love my lunch break.</span></td></tr>
    <tr><td>you</td><td>your</td><td><span class="en">You can bring your lunch.</span></td></tr>
    <tr><td>he</td><td>his</td><td><span class="en">He eats with his family.</span></td></tr>
    <tr><td>she</td><td>her</td><td><span class="en">She eats at her desk.</span></td></tr>
    <tr><td>it</td><td>its</td><td><span class="en">It's a café. Its food is good.</span></td></tr>
    <tr><td>we</td><td>our</td><td><span class="en">We go to our favorite restaurant.</span></td></tr>
    <tr><td>they</td><td>their</td><td><span class="en">They have lunch with their colleagues.</span></td></tr>
  </tbody>
</table></div>
<h3>Así se evita repetir</h3>
<div class="pair"><span class="wrong"><span>I buy a sandwich. I eat the sandwich at my desk.</span></span><span class="right">I buy a sandwich. I eat it at my desk.</span></div>
<div class="pair"><span class="wrong"><span>My parents love cooking. My parents' kitchen is big.</span></span><span class="right">My parents love cooking. Their kitchen is big.</span></div>
<div class="note imp"><div class="nt">it y them después del verbo</div><p>En el texto del libro, <i>it</i> y <i>them</i> también van después de un verbo para no repetir una cosa: <span class="en">I eat it at my desk.</span> <span class="en">People buy them from a supermarket.</span> (them = los sándwiches).</p></div>
<div class="note err"><div class="nt">its o it's (1C)</div>
  <div class="pair"><span class="wrong"><span>This café is great. It's food is fantastic.</span></span><span class="right">This café is great. Its food is fantastic.</span></div>
  <p><b>its</b> = su (de una cosa). <b>it's</b> = it is.</p>
</div>
<h3>¿A qué se refiere?</h3>
<ul class="ex-list">
  <li><span class="en">My sister is a great cook. She makes delicious soup.</span><span class="es">She = my sister.</span></li>
  <li><span class="en">My lunch break is an hour, but it's longer on Fridays.</span><span class="es">it = my lunch break.</span></li>
  <li><span class="en">The students eat with their teacher.</span><span class="es">their = de los estudiantes.</span></li>
</ul>`
});

/* ---------- 7C Recipientes y porciones ---------- */
U.pages.push({
  id: 'u7-porciones', lesson: '7C', skill: 'Vocabulario', title: 'Recipientes y porciones',
  html: `
<p class="lead">En 7C conoces la dieta 5:2 de Gary y la lista de lo que come (SB p.62). Para contar lo incontable, el inglés usa <b>recipientes y porciones</b> (Vocabulary practice, SB p.104).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Inglés</th><th>Español</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>a cup of</b></td><td>una taza de</td><td><span class="en">a cup of coffee</span></td></tr>
    <tr><td><b>a glass of</b></td><td>un vaso de</td><td><span class="en">a glass of water</span></td></tr>
    <tr><td><b>a bottle of</b></td><td>una botella de</td><td><span class="en">a bottle of olive oil</span></td></tr>
    <tr><td><b>a can of</b></td><td>una lata de</td><td><span class="en">a can of tomatoes</span></td></tr>
    <tr><td><b>a carton of</b></td><td>un envase de cartón de</td><td><span class="en">a carton of milk</span></td></tr>
    <tr><td><b>a jar of</b></td><td>un frasco de</td><td><span class="en">a jar of honey</span></td></tr>
    <tr><td><b>a bag of</b></td><td>una bolsa de</td><td><span class="en">a bag of potato chips</span></td></tr>
    <tr><td><b>a box of</b></td><td>una caja de</td><td><span class="en">a box of cookies</span></td></tr>
    <tr><td><b>a packet of</b></td><td>un paquete de</td><td><span class="en">a packet of pasta</span></td></tr>
    <tr><td><b>a bowl of</b></td><td>un tazón de</td><td><span class="en">a bowl of soup</span></td></tr>
    <tr><td><b>a bar of</b></td><td>una barra de</td><td><span class="en">a bar of chocolate</span></td></tr>
    <tr><td><b>a piece of</b></td><td>un pedazo de</td><td><span class="en">a piece of cheese</span></td></tr>
    <tr><td><b>a slice of</b></td><td>una rebanada de</td><td><span class="en">a slice of bread</span></td></tr>
    <tr><td><b>a spoonful of</b></td><td>una cucharada de</td><td><span class="en">a spoonful of sugar</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Así se cuenta lo incontable</div>
  <p>No dices "a bread" ni "two breads": cuentas el recipiente o la porción. El plural va en el recipiente:</p>
  <ul class="ex-list">
    <li><span class="en">two slices of bread</span><span class="es">dos rebanadas de pan</span></li>
    <li><span class="en">three cups of coffee</span><span class="es">tres tazas de café</span></li>
    <li><span class="en">two cans of cola</span><span class="es">dos latas de gaseosa</span></li>
  </ul>
</div>
<div class="note tip"><div class="nt">tin = can</div><p>En la lista de Gary (SB p.62) aparece <i>tins of tomatoes</i>: <b>tin</b> es otra palabra para <b>can</b> (lata).</p></div>
<p>Otras palabras de Vocabulary practice (SB p.104): <span class="en">olive oil</span> (aceite de oliva), <span class="en">honey</span> (miel), <span class="en">jam</span> (mermelada), <span class="en">olives</span> (aceitunas) y <span class="en">lemonade</span> (limonada).</p>
<h3>Palabras del texto de Gary</h3>
<div class="gloss">
  <span><b>on a diet</b> a dieta</span>
  <span><b>snack</b> refacción</span>
  <span><b>toast</b> pan tostado</span>
  <span><b>nuts</b> nueces, manías</span>
  <span><b>healthy</b> saludable</span>
  <span><b>junk food</b> comida chatarra</span>
</div>`
});

/* ---------- 7C Cuantificadores ---------- */
U.pages.push({
  id: 'u7-cuantificadores', lesson: '7C', skill: 'Gramática', title: '<i>(how) much, (how) many, a lot of, a few, a little</i>',
  html: `
<p class="lead">Para decir <b>cuánto</b> comes o bebes, la palabra cambia si el sustantivo es contable o incontable (cuadro Grammar, SB p.63, y Grammar practice p.89).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Contables (plural)</th><th>Incontables</th></tr></thead>
  <tbody>
    <tr><td><b>¿Cuánto?</b></td><td><span class="en">How many oranges do you eat?</span></td><td><span class="en">How much rice do you eat?</span></td></tr>
    <tr><td><b>Mucho</b></td><td><span class="en">I eat a lot of tomatoes.</span></td><td><span class="en">I drink a lot of water.</span></td></tr>
    <tr><td><b>Mucho, en pregunta</b></td><td><span class="en">Do you eat many bananas?</span></td><td><span class="en">Do you drink a lot of tea?</span></td></tr>
    <tr><td><b>No mucho</b></td><td><span class="en">I don't eat many cookies.</span></td><td><span class="en">I don't eat much cheese.</span></td></tr>
    <tr><td><b>Un poco</b></td><td><span class="en">I eat a few grapes.</span></td><td><span class="en">I want a little sugar.</span></td></tr>
    <tr><td><b>Respuesta corta</b></td><td><span class="en">A lot. · A few. · Not many.</span></td><td><span class="en">A lot. · A little. · Not much.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Las reglas de Grammar practice (SB p.89)</div>
  <p><b>a lot of</b> (o <b>lots of</b>) va con los dos tipos, en afirmativo, negativo y preguntas.</p>
  <p><b>much</b> y <b>many</b> van en negativo (<i>not much, not many</i>). Para preguntar "¿mucho?", el libro usa <i>many</i> con contables y <i>a lot of</i> con incontables.</p>
  <p><b>a few</b> (unos pocos) con contables y <b>a little</b> (un poco de) con incontables, en afirmativo y preguntas.</p>
</div>
<div class="note tip"><div class="nt">El cuadro Look! (SB p.89)</div><p>Si no dices la comida después, quitas <b>of</b>: <span class="en">Do you have any milk? Yes, we have a lot.</span> Nunca "a lot of." al final.</p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I eat much vegetables.</span></span><span class="right">I eat a lot of vegetables.</span></div>
  <div class="pair"><span class="wrong"><span>How many milk do you drink?</span></span><span class="right">How much milk do you drink?</span></div>
  <div class="pair"><span class="wrong"><span>I want a few sugar.</span></span><span class="right">I want a little sugar.</span></div>
</div>`
});

/* ---------- 7C Pronunciación: of ---------- */
U.pages.push({
  id: 'u7-pron-of', lesson: '7C', skill: 'Pronunciación', title: 'La forma débil de <i>of</i>',
  html: `
<p class="lead">En SB p.63 (ejercicio 6) escuchas que <b>of</b> casi no se oye: es débil, con la /ə/ de 2B, y se pega a la palabra anterior como en 4C.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Se escribe</th><th>Suena más o menos</th></tr></thead>
  <tbody>
    <tr><td><span class="en">a cup of coffee</span></td><td>"a cápav cáfi"</td></tr>
    <tr><td><span class="en">a glass of water</span></td><td>"a glásav uárer"</td></tr>
    <tr><td><span class="en">a lot of rice</span></td><td>"a lárav ráis"</td></tr>
  </tbody>
</table></div>
<h3>Escucha y repite</h3>
<ul class="ex-list">
  <li><span class="en" data-say="a slice of bread">a slice<i class="lk"></i>of bread</span><span class="es">una rebanada de pan</span></li>
  <li><span class="en" data-say="a bowl of soup">a bowl<i class="lk"></i>of soup</span><span class="es">un tazón de sopa</span></li>
  <li><span class="en" data-say="I drink a lot of juice.">I drink a lot<i class="lk"></i>of juice.</span><span class="es">Tomo mucho jugo.</span></li>
  <li><span class="en" data-say="Can I have a piece of cake, please?">Can I have a piece<i class="lk"></i>of cake, please?</span><span class="es">¿Me da un pedazo de pastel, por favor?</span></li>
</ul>
<div class="note tip"><div class="nt">La pronunciación aproximada es solo una ayuda</div><p>Escucha siempre el audio. Lo importante: no digas <i>of</i> fuerte ni separado.</p></div>`
});

/* ---------- 7D En un restaurante ---------- */
U.pages.push({
  id: 'u7-restaurante', lesson: '7D', skill: 'Habla', title: 'En un restaurante',
  html: `
<p class="lead">En 7D, Simon y Kate van a cenar al restaurante de Jack y Lance (SB p.64). El Conversation builder te da las frases para cada momento.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Momento</th><th>Frase</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><b>Reservar</b></td><td><span class="en">Do you have a table for Friday, please?</span></td><td>¿Tiene una mesa para el viernes?</td></tr>
    <tr><td></td><td><span class="en">It's for four people.</span></td><td>Es para cuatro personas.</td></tr>
    <tr><td><b>Llegar</b></td><td><span class="en">We have a table reserved in the name of López.</span></td><td>Tenemos una mesa reservada a nombre de López.</td></tr>
    <tr><td><b>Pedir</b></td><td><span class="en">I'd like the chicken, please.</span></td><td>Quisiera el pollo, por favor.</td></tr>
    <tr><td></td><td><span class="en">I'll have the soup.</span></td><td>Voy a pedir la sopa.</td></tr>
    <tr><td></td><td><span class="en">Could I have a salad?</span><br><span class="en">Can I have a salad?</span></td><td>¿Me podría traer una ensalada?</td></tr>
    <tr><td></td><td><span class="en">The same for me, please.</span><br><span class="en">Me too.</span></td><td>Lo mismo para mí. · Yo también.</td></tr>
    <tr><td><b>Pagar</b></td><td><span class="en">Could we have the check, please?</span></td><td>¿Nos trae la cuenta, por favor?</td></tr>
  </tbody>
</table></div>

<h3>Lo que pregunta el mesero</h3>
<p>Estas preguntas salen en SB p.64–65 y en Communication practice (SB p.112):</p>
<ul class="ex-list">
  <li><span class="en">How can I help you?</span><span class="es">¿En qué le puedo ayudar?</span></li>
  <li><span class="en">For how many people?</span><span class="es">¿Para cuántas personas?</span></li>
  <li><span class="en">Would you like a starter?</span><span class="es">¿Le gustaría una entrada?</span></li>
  <li><span class="en">Are you ready to order your main course?</span><span class="es">¿Está listo para pedir el plato fuerte?</span></li>
  <li><span class="en">Can I get you any drinks?</span><span class="es">¿Le traigo algo de tomar?</span></li>
  <li><span class="en">Would you like anything for dessert?</span><span class="es">¿Le gustaría algo de postre?</span></li>
  <li><span class="en">Would you like to pay by cash or credit card?</span><span class="es">¿Va a pagar en efectivo o con tarjeta?</span></li>
</ul>
<div class="gloss">
  <span><b>waiter</b> mesero</span>
  <span><b>menu</b> menú</span>
  <span><b>starter</b> entrada</span>
  <span><b>main course</b> plato fuerte</span>
  <span><b>dessert</b> postre</span>
  <span><b>check</b> cuenta</span>
</div>
<div class="note rev"><div class="nt">Repaso · 3D</div><p><b>Would you like…?</b> ya lo usaste para invitar: <i>Would you like <b>to</b> go…?</i> (con verbo). Para ofrecer comida va con un sustantivo, sin <i>to</i>: <span class="en">Would you like a starter?</span></p></div>`
});

/* ---------- 7D Pedir con cortesía ---------- */
U.pages.push({
  id: 'u7-cortesia', lesson: '7D', skill: 'Habla', title: 'Pedir algo con cortesía',
  html: `
<p class="lead">El cuadro Skill de 7D (SB p.65) explica que en lugar de <i>I want</i> hay que usar formas amables. Y la entonación también cuenta.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Menos amable</th><th>Amable</th></tr></thead>
  <tbody>
    <tr><td>I want a coffee.</td><td><span class="en">I'd like a cup of coffee, please.</span></td></tr>
    <tr><td>Give me orange juice.</td><td><span class="en">Could I have a glass of orange juice, please?</span></td></tr>
    <tr><td>We want cake.</td><td><span class="en">Can we have two slices of cake, please?</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">I'd like = I would like</div><p>Significa "quisiera". Después va lo que pides: <span class="en">I'd like the fish.</span> <b>Could I have…?</b> es un poco más formal que <b>Can I have…?</b>; las dos son amables.</p></div>
<div class="note tip"><div class="nt">Entonación amable</div><p>Habla con la voz relajada, que suba y baje, y agrega <b>please</b>. Una voz plana y seca suena brusca aunque las palabras sean correctas.</p></div>

<h3>Conversación modelo</h3>
<div class="dialog" data-dlg="dlg-u7-restaurante">
  <div class="dl"><span class="who">Waiter</span><span class="says"><span class="en">Good evening. Can I help you?</span><span class="es">Buenas noches. ¿Le puedo ayudar?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes. We have a table reserved in the name of López.</span><span class="es">Sí. Tenemos una mesa reservada a nombre de López.</span></span></div>
  <div class="dl"><span class="who">Waiter</span><span class="says"><span class="en">Ah, yes. Follow me, please. Would you like a starter?</span><span class="es">Ah, sí. Síganme, por favor. ¿Les gustaría una entrada?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes. Could I have the vegetable soup, please?</span><span class="es">Sí. ¿Me podría traer la sopa de verduras, por favor?</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">The same for me, please.</span><span class="es">Lo mismo para mí, por favor.</span></span></div>
  <div class="dl"><span class="who">Waiter</span><span class="says"><span class="en">And are you ready to order your main course?</span><span class="es">¿Y están listos para pedir el plato fuerte?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I'd like the chicken with rice, please.</span><span class="es">Quisiera el pollo con arroz, por favor.</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">I'll have the fish.</span><span class="es">Yo voy a pedir el pescado.</span></span></div>
  <div class="dl"><span class="who">Waiter</span><span class="says"><span class="en">Can I get you any drinks?</span><span class="es">¿Les traigo algo de tomar?</span></span></div>
  <div class="dl"><span class="who">Ana</span><span class="says"><span class="en">Can we have a bottle of water, please?</span><span class="es">¿Nos trae una botella de agua, por favor?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Thank you. Could we have the check, please?</span><span class="es">Gracias. ¿Nos trae la cuenta, por favor?</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-u7-restaurante">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'u7-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos en una sola tabla.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">7A</span><span class="lt"><b>La caja de comida perfecta</b><span>Piensa en alguien que conoces y arma su caja de comida ideal. Descríbela con some, any, a y an.</span></span><span class="lp">SB p.59</span></div>
  <div class="lesson"><span class="lc">7B</span><span class="lt"><b>Tu almuerzo</b><span>Escribe un párrafo sobre un almuerzo típico en un día de trabajo o estudio.</span></span><span class="lp">SB p.61</span></div>
  <div class="lesson"><span class="lc">7C</span><span class="lt"><b>Una dieta nueva</b><span>Planea una dieta para que la gente sea más saludable: ¿qué puede comer y beber cada día o semana?</span></span><span class="lp">SB p.63</span></div>
  <div class="lesson"><span class="lc">7D</span><span class="lt"><b>Tu restaurante ideal</b><span>Planea el menú de tu restaurante ideal y descríbelo: entradas, platos fuertes y postres.</span></span><span class="lp">SB p.65</span></div>
</div>

<h3>Verbos nuevos de la Unidad 7</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>he / she / it</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">deliver</span></td><td>delivers</td><td>entregar a domicilio</td></tr>
    <tr><td><span class="en">order</span></td><td>orders</td><td>pedir (en un restaurante)</td></tr>
    <tr><td><span class="en">reserve</span></td><td>reserves</td><td>reservar</td></tr>
    <tr><td><span class="en">bring</span></td><td>brings</td><td>traer</td></tr>
    <tr><td><span class="en">sell</span></td><td>sells</td><td>vender</td></tr>
    <tr><td><span class="en">close</span></td><td>closes</td><td>cerrar</td></tr>
    <tr><td><span class="en">put</span></td><td>puts</td><td>poner</td></tr>
    <tr><td><span class="en">follow</span></td><td>follows</td><td>seguir</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · 2A</div><p><i>close → closes</i> suena con una sílaba extra, /ɪz/, como las terminaciones -es de 2A.</p></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u7-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: contables, some / any y cuantificadores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. ¿Contable o incontable?', items: [
      { id: 'u7-g01', k: 'mc', q: 'rice', o: ['Contable', 'Incontable'], a: 'Incontable', why: 'No dices "two rices": rice es incontable.' },
      { id: 'u7-g02', k: 'mc', q: 'egg', o: ['Contable', 'Incontable'], a: 'Contable', why: 'an egg, two eggs: se cuenta.' },
      { id: 'u7-g03', k: 'mc', q: 'bread', o: ['Contable', 'Incontable'], a: 'Incontable', why: 'En inglés bread es incontable: some bread, a slice of bread.' },
      { id: 'u7-g04', k: 'mc', q: 'strawberry', o: ['Contable', 'Incontable'], a: 'Contable', why: 'a strawberry, two strawberries.' },
      { id: 'u7-g05', k: 'mc', q: 'money', o: ['Contable', 'Incontable'], a: 'Incontable', why: 'money es incontable (Grammar practice p.88): Do you have any money?' }
    ]},
    { title: 'B. a, an, some, any', items: [
      { id: 'u7-g06', k: 'blank', q: "There's ___ apple on the table.", a: ['an'], why: 'apple es contable singular y empieza con sonido de vocal: an.' },
      { id: 'u7-g07', k: 'blank', q: "There's ___ cheese in the fridge.", a: ['some'], why: 'cheese es incontable, en afirmativo: some.' },
      { id: 'u7-g08', k: 'blank', q: "We don't have ___ bread.", a: ['any'], why: 'Negativo: any.' },
      { id: 'u7-g09', k: 'blank', q: 'Are there ___ tomatoes?', a: ['any'], why: 'Pregunta: any.' },
      { id: 'u7-g10', k: 'blank', q: 'I need ___ onion for the soup.', a: ['an'], why: 'Una cebolla (contable singular, sonido de vocal): an.' },
      { id: 'u7-g11', k: 'mc', instr: 'Le ofreces comida a un amigo. ¿Qué dices?', o: ['Would you like some cookies?', 'Would you like a cookies?', 'Would you like cookie?'], a: 'Would you like some cookies?', why: 'Para ofrecer se usa some, aunque sea pregunta (SB p.88).' },
      { id: 'u7-g12', k: 'write', instr: 'Corrige la oración:', q: 'I have a bread.', a: ['I have some bread', 'I have bread', 'I have a piece of bread', 'I have a slice of bread'], show: 'I have some bread.', why: 'bread es incontable: no lleva a.' },
      { id: 'u7-g13', k: 'write', instr: 'Corrige la oración:', q: 'There are some milk in the fridge.', a: ["There's some milk in the fridge", 'There is some milk in the fridge'], show: "There's some milk in the fridge.", why: 'milk es incontable: va con singular, there\'s.' },
      { id: 'u7-g14', k: 'write', instr: 'Corrige la oración:', q: 'Is there any tomatoes?', a: ['Are there any tomatoes'], show: 'Are there any tomatoes?', why: 'tomatoes es plural: Are there…?' }
    ]},
    { title: 'C. Cuantificadores', items: [
      { id: 'u7-g15', k: 'mc', q: 'How ___ eggs do you eat a week?', o: ['many', 'much'], a: 'many', why: 'eggs se cuenta: How many.' },
      { id: 'u7-g16', k: 'mc', q: 'How ___ water do you drink a day?', o: ['many', 'much'], a: 'much', why: 'water no se cuenta: How much.' },
      { id: 'u7-g17', k: 'mc', q: "I don't eat ___ meat.", o: ['much', 'many', 'a few'], a: 'much', why: 'Negativo con incontable: not much.' },
      { id: 'u7-g18', k: 'mc', q: "She doesn't eat ___ cookies.", o: ['many', 'much', 'a little'], a: 'many', why: 'Negativo con contable: not many.' },
      { id: 'u7-g19', k: 'mc', q: 'I put ___ sugar in my coffee.', o: ['a little', 'a few', 'many'], a: 'a little', why: 'sugar es incontable: a little.' },
      { id: 'u7-g20', k: 'mc', q: 'I eat ___ grapes after lunch.', o: ['a few', 'a little', 'much'], a: 'a few', why: 'grapes se cuentan: a few.' },
      { id: 'u7-g21', k: 'mc', instr: '¿Cuál es correcta?', o: ['I drink a lot of coffee.', 'I drink much coffee.', 'I drink many coffee.'], a: 'I drink a lot of coffee.', why: 'En afirmativo, para "mucho": a lot of.' },
      { id: 'u7-g22', k: 'mc', q: '"Do you have any rice?" "Yes, we have ___."', o: ['a lot', 'a lot of', 'many of'], a: 'a lot', why: 'Sin comida después, no se dice of (Look!, SB p.89).' },
      { id: 'u7-g23', k: 'write', instr: 'Escribe la pregunta con How much o How many:', q: 'cups of coffee / you / drink / a day', a: ['How many cups of coffee do you drink a day'], show: 'How many cups of coffee do you drink a day?', why: 'cups se cuentan: How many.' },
      { id: 'u7-g24', k: 'write', instr: 'Escribe la pregunta con How much o How many:', q: 'sugar / you / eat / a week', a: ['How much sugar do you eat a week'], show: 'How much sugar do you eat a week?', why: 'sugar no se cuenta: How much.' },
      { id: 'u7-g25', k: 'write', instr: 'Responde corto con "un poco":', q: 'How much fruit do you eat?', a: ['A little'], show: 'A little.', why: 'fruit es incontable: A little.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario y destrezas ---------- */
U.pages.push({
  id: 'u7-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: comida, porciones, pronombres y restaurante',
  html: `<p class="lead">Vocabulario de la unidad, pronombres y las frases para el restaurante. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Comida y bebida', items: [
      { id: 'u7-v01', k: 'write', instr: 'Traduce al inglés:', q: 'fresa', a: ['strawberry', 'a strawberry', 'strawberries'], show: 'strawberry', why: 'fresa = strawberry.' },
      { id: 'u7-v02', k: 'write', instr: 'Traduce al inglés:', q: 'cebolla', a: ['onion', 'an onion'], why: 'cebolla = onion.' },
      { id: 'u7-v03', k: 'write', instr: 'Traduce al inglés de Estados Unidos:', q: 'papalinas (papitas de bolsa)', a: ['potato chips', 'chips'], show: 'potato chips', why: 'Las de bolsa son potato chips; las del restaurante, French fries.' },
      { id: 'u7-v04', k: 'write', instr: 'Traduce al inglés:', q: 'queso', a: ['cheese'], why: 'queso = cheese.' },
      { id: 'u7-v05', k: 'mc', q: 'Which one is a vegetable?', o: ['cabbage', 'grapes', 'yogurt'], a: 'cabbage', why: 'cabbage (repollo) es verdura; grapes es fruta; yogurt es lácteo.' },
      { id: 'u7-v06', k: 'mc', q: 'Which one is a drink?', o: ['tea', 'cereal', 'beef'], a: 'tea', why: 'tea (té) es bebida.' }
    ]},
    { title: 'B. Recipientes y porciones', items: [
      { id: 'u7-v07', k: 'mc', q: 'a ___ of water', o: ['glass', 'slice', 'bar'], a: 'glass', why: 'a glass of water: un vaso de agua.' },
      { id: 'u7-v08', k: 'mc', q: 'a ___ of bread', o: ['slice', 'can', 'glass'], a: 'slice', why: 'a slice of bread: una rebanada de pan.' },
      { id: 'u7-v09', k: 'mc', q: 'a ___ of chocolate', o: ['bar', 'bowl', 'cup'], a: 'bar', why: 'a bar of chocolate: una barra de chocolate.' },
      { id: 'u7-v10', k: 'mc', q: 'a ___ of soup', o: ['bowl', 'slice', 'bar'], a: 'bowl', why: 'a bowl of soup: un tazón de sopa.' },
      { id: 'u7-v11', k: 'mc', q: 'a ___ of milk', o: ['carton', 'slice', 'piece'], a: 'carton', why: 'a carton of milk: un envase de leche.' },
      { id: 'u7-v12', k: 'write', instr: 'Traduce al inglés:', q: 'una taza de café', a: ['a cup of coffee'], why: 'taza = cup.' },
      { id: 'u7-v13', k: 'write', instr: 'Escribe en plural con three:', q: 'a can of cola', a: ['three cans of cola', '3 cans of cola'], show: 'three cans of cola', why: 'El plural va en el recipiente: cans of cola.' },
      { id: 'u7-v14', k: 'listen', instr: 'Escucha y escribe lo que pide (recipiente + bebida).', say: 'Can I have a glass of orange juice, please?', a: ['a glass of orange juice', 'glass of orange juice'], show: 'a glass of orange juice', why: 'a glass of orange juice: un vaso de jugo de naranja.' }
    ]},
    { title: 'C. Pronombres y posesivos', items: [
      { id: 'u7-v15', k: 'mc', q: 'Lucía buys a sandwich. She eats ___ at her desk.', o: ['it', 'its', 'they'], a: 'it', why: 'it = the sandwich, después del verbo.' },
      { id: 'u7-v16', k: 'mc', q: 'My parents love cooking. ___ kitchen is very big.', o: ['Their', 'They', 'Its'], a: 'Their', why: 'La cocina de mis papás: their.' },
      { id: 'u7-v17', k: 'mc', q: 'This restaurant is great. ___ food is fantastic.', o: ['Its', "It's", 'Their'], a: 'Its', why: 'Posesivo de una cosa: its, sin apóstrofo.' },
      { id: 'u7-v18', k: 'mc', q: 'Carlos is a chef. ___ makes great soup.', o: ['He', 'His', 'She'], a: 'He', why: 'Sujeto, un hombre: he.' }
    ]},
    { title: 'D. En el restaurante', items: [
      { id: 'u7-v19', k: 'mc', instr: 'Para reservar una mesa dices…', o: ['Do you have a table for four, please?', 'Give me a table for four.', 'I want table four people.'], a: 'Do you have a table for four, please?', why: 'Frase del Conversation builder.' },
      { id: 'u7-v20', k: 'mc', instr: 'Llegas y ya tienes reservación. Dices…', o: ['We have a table reserved in the name of López.', 'My name López table.', 'I reserve López.'], a: 'We have a table reserved in the name of López.', why: 'in the name of = a nombre de.' },
      { id: 'u7-v21', k: 'mc', instr: 'Para pedir la cuenta dices…', o: ['Could we have the check, please?', 'Give me the check.', 'How much the check?'], a: 'Could we have the check, please?', why: 'check = cuenta.' },
      { id: 'u7-v22', k: 'mc', instr: 'Tu amiga pide pescado y tú quieres lo mismo. Dices…', o: ['The same for me, please.', 'Me same.', 'Also me fish.'], a: 'The same for me, please.', why: 'The same for me, please. o Me too.' },
      { id: 'u7-v23', k: 'mc', instr: '¿Cuál es la forma más amable?', o: ["I'd like a glass of water, please.", 'I want water.', 'Water.'], a: "I'd like a glass of water, please.", why: "En lugar de I want, usa I'd like (cuadro Skill, SB p.65)." },
      { id: 'u7-v24', k: 'write', instr: 'Hazlo amable con Could I have…?', q: 'I want a cup of tea.', a: ['Could I have a cup of tea, please', 'Could I have a cup of tea'], show: 'Could I have a cup of tea, please?', why: 'Could I have…? + please.' },
      { id: 'u7-v25', k: 'mc', q: '"Would you like a starter?" significa…', o: ['¿Le gustaría una entrada?', '¿Quiere pagar ahora?', '¿Está listo para pedir?'], a: '¿Le gustaría una entrada?', why: 'starter = entrada.' },
      { id: 'u7-v26', k: 'listen', instr: 'Escucha al mesero. ¿Qué te ofrece? Escribe la palabra en inglés.', say: 'Would you like anything for dessert?', a: ['dessert'], why: 'dessert = postre.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7A y 7B ---------- */
U.pages.push({
  id: 'u7-wb-7ab', lesson: 'eWorkbook', skill: '7A y 7B · WB p.158–159', title: 'Como en tu eWorkbook: 7A y 7B',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de tu eWorkbook (Workbook p.158–159). La Unidad 7 aún no la haces en la plataforma: practica aquí primero y después hazla allá.</p><div data-sets></div>`,
  sets: [
    { title: 'A. ¿Contable o incontable?', note: 'Como WB 7A, ejercicio 1.', items: [
      { id: 'u7-w01', k: 'mc', keepOrder: true, q: 'sugar', o: ['Contable', 'Incontable'], a: 'Incontable', why: 'No dices "two sugars": sugar es incontable.' },
      { id: 'u7-w02', k: 'mc', keepOrder: true, q: 'apple', o: ['Contable', 'Incontable'], a: 'Contable', why: 'an apple, two apples.' },
      { id: 'u7-w03', k: 'mc', keepOrder: true, q: 'water', o: ['Contable', 'Incontable'], a: 'Incontable', why: 'water es incontable: a glass of water.' },
      { id: 'u7-w04', k: 'mc', keepOrder: true, q: 'chair', o: ['Contable', 'Incontable'], a: 'Contable', why: 'a chair, two chairs.' },
      { id: 'u7-w05', k: 'mc', keepOrder: true, q: 'money', o: ['Contable', 'Incontable'], a: 'Incontable', why: 'money es incontable en inglés.' }
    ]},
    { title: 'B. some o any', note: 'Como WB 7A, ejercicio 2.', items: [
      { id: 'u7-w06', k: 'blank', q: 'Is there ___ milk in the fridge?', a: ['any'], why: 'Pregunta normal: any.' },
      { id: 'u7-w07', k: 'blank', q: "I'd like ___ coffee, please.", a: ['some'], why: 'Pedir algo: some.' },
      { id: 'u7-w08', k: 'blank', q: "There isn't ___ bread.", a: ['any'], why: 'Negativo: any.' },
      { id: 'u7-w09', k: 'blank', q: 'Would you like ___ cake?', a: ['some'], why: 'Ofrecer algo: some.' },
      { id: 'u7-w10', k: 'blank', q: 'We need ___ onions for the soup.', a: ['some'], why: 'Afirmativo: some.' }
    ]},
    { title: 'C. ¿Qué comida es?', note: 'Como WB 7A, ejercicios 3 y 4.', items: [
      { id: 'u7-w11', k: 'mc', q: 'You make French fries with this vegetable.', o: ['potato', 'onion', 'pepper'], a: 'potato', why: 'potato = papa.' },
      { id: 'u7-w12', k: 'mc', q: 'Cows give us this white drink.', o: ['milk', 'juice', 'tea'], a: 'milk', why: 'milk = leche.' },
      { id: 'u7-w13', k: 'mc', q: 'You make an omelet with these.', o: ['eggs', 'grapes', 'peas'], a: 'eggs', why: 'eggs = huevos.' },
      { id: 'u7-w14', k: 'mc', q: 'People eat this sweet food on their birthday.', o: ['cake', 'soup', 'rice'], a: 'cake', why: 'cake = pastel.' },
      { id: 'u7-w15', k: 'mc', q: 'People often drink this hot in the morning, with milk.', o: ['coffee', 'cola', 'juice'], a: 'coffee', why: 'coffee = café.' }
    ]},
    { title: 'D. Pronombres y posesivos', note: 'Como WB 7B, ejercicio 3.', items: [
      { id: 'u7-w16', k: 'mc', q: 'Mario eats with his family. ___ sit and talk together.', o: ['They', 'He', 'We'], a: 'They', why: 'Mario y su familia: they.' },
      { id: 'u7-w17', k: 'mc', q: "Ana doesn't have time for breakfast. ___ mornings are very busy.", o: ['Her', 'She', 'Its'], a: 'Her', why: 'Las mañanas de Ana: her.' },
      { id: 'u7-w18', k: 'mc', q: 'This café is great. ___ coffee is fantastic.', o: ['Its', "It's", 'It'], a: 'Its', why: 'Posesivo de una cosa: its.' },
      { id: 'u7-w19', k: 'mc', q: 'We love Sundays. ___ favorite restaurant opens at noon.', o: ['Our', 'We', 'Their'], a: 'Our', why: 'De nosotros: our.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 7C y 7D ---------- */
U.pages.push({
  id: 'u7-wb-7cd', lesson: 'eWorkbook', skill: '7C y 7D · WB p.160–161', title: 'Como en tu eWorkbook: 7C y 7D',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 7C y 7D (p.160–161): cuantificadores, recipientes y responder al mesero.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Cuantificadores', note: 'Como WB 7C, ejercicio 1.', items: [
      { id: 'u7-w20', k: 'mc', q: 'How ___ meals do you eat a day?', o: ['many', 'much', 'a little'], a: 'many', why: 'meals se cuenta: How many.' },
      { id: 'u7-w21', k: 'mc', q: "I'm really thirsty. Can I have ___ water?", o: ['a little', 'a few', 'many'], a: 'a little', why: 'water es incontable: a little.' },
      { id: 'u7-w22', k: 'mc', q: 'There are ___ eggs in the fridge, but not many.', o: ['a few', 'a little', 'much'], a: 'a few', why: 'eggs se cuenta: a few.' },
      { id: 'u7-w23', k: 'mc', q: "He doesn't eat ___ meat.", o: ['much', 'many', 'a few'], a: 'much', why: 'Negativo con incontable: much.' },
      { id: 'u7-w24', k: 'mc', q: 'She eats ___ fruit. She loves it!', o: ['a lot of', 'many', 'a few'], a: 'a lot of', why: 'Afirmativo, "mucha": a lot of.' }
    ]},
    { title: 'B. Una palabra en cada espacio', note: 'Como WB 7C, ejercicio 2.', items: [
      { id: 'u7-w25', k: 'blank', q: 'I have ___ lot of ideas for a healthy diet.', a: ['a'], why: 'a lot of.' },
      { id: 'u7-w26', k: 'blank', q: "I don't eat ___ cookies.", a: ['many'], why: 'cookies se cuentan: not many.' },
      { id: 'u7-w27', k: 'blank', q: 'How ___ coffee do you drink?', a: ['much'], why: 'coffee no se cuenta: How much.' },
      { id: 'u7-w28', k: 'blank', q: 'I eat a ___ chocolate sometimes.', a: ['little'], why: 'chocolate no se cuenta: a little.' },
      { id: 'u7-w29', k: 'blank', q: 'How ___ glasses of water do you drink?', a: ['many'], why: 'glasses se cuentan: How many.' }
    ]},
    { title: 'C. Recipientes y porciones', note: 'Como WB 7C, ejercicios 3 y 4.', items: [
      { id: 'u7-w30', k: 'mc', q: 'a ___ of cereal', o: ['box', 'bar', 'glass'], a: 'box', why: 'a box of cereal.' },
      { id: 'u7-w31', k: 'mc', q: 'a ___ of chocolate', o: ['bar', 'bowl', 'cup'], a: 'bar', why: 'a bar of chocolate.' },
      { id: 'u7-w32', k: 'mc', q: 'a ___ of potato chips', o: ['bag', 'slice', 'jar'], a: 'bag', why: 'a bag of potato chips.' },
      { id: 'u7-w33', k: 'mc', q: 'a ___ of jam', o: ['jar', 'carton', 'bar'], a: 'jar', why: 'a jar of jam.' },
      { id: 'u7-w34', k: 'mc', q: 'a ___ of cake', o: ['piece', 'can', 'bottle'], a: 'piece', why: 'a piece of cake (o a slice of cake).' }
    ]},
    { title: 'D. Responde al mesero', note: 'Como WB 7D, ejercicio 5: usa las palabras entre paréntesis.', items: [
      { id: 'u7-w35', k: 'write', instr: 'Responde con cortesía:', q: '"Hello, Café Luna. How can I help?" (you / table / four people?)', a: ['Do you have a table for four people', 'Do you have a table for four people please', 'Do you have a table for four', 'Do you have a table for four please'], show: 'Do you have a table for four people, please?', why: 'Do you have a table for…?' },
      { id: 'u7-w36', k: 'write', instr: 'Responde con cortesía:', q: '"Good evening. Can I help you?" (have / reserved / name / Pérez)', a: ['We have a table reserved in the name of Perez', 'I have a table reserved in the name of Perez'], show: 'We have a table reserved in the name of Pérez.', why: 'We have a table reserved in the name of…' },
      { id: 'u7-w37', k: 'write', instr: 'Responde con cortesía:', q: '"Would you like a starter?" (like / chicken soup)', a: ["I'd like the chicken soup", "I'd like the chicken soup please", "I'd like chicken soup", "I'd like chicken soup please", 'I would like the chicken soup', 'I would like the chicken soup please', "Yes I'd like the chicken soup", "Yes I'd like the chicken soup please"], show: "I'd like the chicken soup, please.", why: "I'd like + la comida." },
      { id: 'u7-w38', k: 'write', instr: 'Responde con cortesía:', q: '"Can I get you any drinks?" (could / have / orange juice?)', a: ['Could I have an orange juice', 'Could I have an orange juice please', 'Could I have orange juice', 'Could I have orange juice please', 'Could I have a glass of orange juice', 'Could I have a glass of orange juice please', 'Could I have some orange juice', 'Could I have some orange juice please'], show: 'Could I have a glass of orange juice, please?', why: 'Could I have…? + please.' },
      { id: 'u7-w39', k: 'write', instr: 'Responde con cortesía:', q: '"Anything else?" (we / have / check?)', a: ['Could we have the check', 'Could we have the check please', 'Can we have the check', 'Can we have the check please', 'No thanks could we have the check please', 'No thank you could we have the check please'], show: 'Could we have the check, please?', why: 'Could / Can we have the check, please?' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u7-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.58 · 7A</td><td>1B, 2, 4B</td><td>nombrar comida; leer sobre las cajas de comida; las reglas de contables</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.103 · Vocabulary practice</td><td>1, 2</td><td>comida y bebida por grupos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.59 · 7A</td><td>6A, 6B</td><td>contable o incontable; oraciones con a, an, some</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.88 · Grammar practice</td><td>1, 2, 3</td><td>a, an, some, any</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.60–61 · 7B</td><td>2, 3, 6</td><td>skimming; preguntas del texto; a qué se refieren los pronombres</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.60–61 · 7B</td><td>4</td><td>lugares del texto</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.62–63 · 7C</td><td>2A, 2B, 3A</td><td>la dieta de Gary; recipientes y porciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.104 · Vocabulary practice</td><td>1, 2, 3</td><td>recipientes y porciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.63 · 7C</td><td>5A, 7A</td><td>las reglas de much, many, a lot of; How much o How many</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.89 · Grammar practice</td><td>1, 2, 3</td><td>cuantificadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.64–65 · 7D</td><td>1, 4A, 6B</td><td>momentos en el restaurante; mini conversaciones; responder al mesero con cortesía</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.65 · 7D</td><td>7</td><td>tu conversación completa con el menú</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.158 · 7A</td><td>1, 2, 3, 4</td><td>contables, some/any y comida</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.159 · 7B</td><td>1, 2, 3</td><td>skimming y pronombres</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.160 · 7C</td><td>1, 2, 3, 4</td><td>cuantificadores, recipientes y porciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.161 · 7D</td><td>2, 3, 5</td><td>ordenar la conversación; pedir con cortesía; responder al mesero</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.162–163</td><td>Review and Practice 7</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 7.2, 7.3, 7.5, 7.7, 7.9, 7.11, 7.12, 7.13…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.111–112 y p.117–118: 7A, 7C y 7D): son en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
  <li><b>SB p.74–75</b> (Review and Practice de las unidades 7 y 8): déjalo para cuando termines la Unidad 8.</li>
</ul>
<div class="note tip"><div class="nt">SB p.65, ejercicio 7, si estudias solo</div><p>Escribe la conversación completa con el menú del libro: una vez eres el cliente y otra el mesero. Usa las frases del Conversation builder y del cuadro Skill.</p></div>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u7-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Comida</b></td><td>apple · banana · onion · potato · rice · bread · chicken · cheese · milk · juice</td></tr>
    <tr><td><b>Contables</b></td><td>an egg · two eggs · There are some apples.</td></tr>
    <tr><td><b>Incontables</b></td><td>rice · bread · fruit · money · There's some milk.</td></tr>
    <tr><td><b>some / any</b></td><td>There's some cheese. · We don't have any bread. · Is there any juice? · Would you like some cake?</td></tr>
    <tr><td><b>Porciones</b></td><td>a cup of · a glass of · a slice of · a piece of · a bottle of · a can of</td></tr>
    <tr><td><b>¿Cuánto?</b></td><td>How many eggs…? · How much water…?</td></tr>
    <tr><td><b>Cantidades</b></td><td>a lot of · not many / not much · a few / a little</td></tr>
    <tr><td><b>Skimming</b></td><td>Lee rápido la primera oración de cada párrafo.</td></tr>
    <tr><td><b>Restaurante</b></td><td>Do you have a table for…? · I'd like… · Could we have the check, please?</td></tr>
    <tr><td><b>Cortesía</b></td><td>I'd like… · Can I have…? · Could I have…? + please</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 8, <i>In the past</i>, trae el pasado de <i>be</i> (<i>was / were</i>), <i>there was / there were</i>, el pasado simple de verbos regulares e irregulares, los inventos y las etapas de la vida. Al terminarla toca el repaso de las unidades 7 y 8 (SB p.74–75).</p>
<button class="cta next-unit" type="button" data-goto="u8-inicio">Ir a la Unidad 8</button>`,
  checklist: [
    'Nombro frutas, verduras, granos, proteínas, lácteos y bebidas.',
    'Distingo los sustantivos contables de los incontables.',
    'Sé que bread, fruit y money son incontables en inglés.',
    'Uso a / an solo con contables en singular.',
    'Uso some en afirmativo y al ofrecer, y any en negativo y preguntas.',
    'Cuento lo incontable con recipientes y porciones: a slice of bread.',
    'Pregunto How much…? y How many…? según el sustantivo.',
    'Uso a lot of, not much, not many, a few y a little.',
    'Leo rápido un texto para entender la idea general (skimming).',
    'Sé a qué se refiere cada pronombre y adjetivo posesivo en un texto.',
    'Reservo una mesa, pido la comida y pido la cuenta.',
    'Pido con cortesía: I\'d like…, Can I have…?, Could I have…?'
  ]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
