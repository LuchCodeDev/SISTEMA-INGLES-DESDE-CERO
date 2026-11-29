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

/* ---------- Como en tu eWorkbook: 7A ---------- */
U.pages.push({
 "id": "u7-ewb-7a",
 "lesson": "eWorkbook",
 "skill": "7A · Language",
 "title": "Como en tu eWorkbook: 7A",
 "html": "<p class=\"lead\">Las mismas actividades de tu plataforma (<i>Level 1 eWorkbook</i>, Unit 7), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Esta unidad aún no la has hecho en la plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: ¿contable o incontable?",
   "note": "Como en la plataforma: elige Countable o Uncountable.",
   "items": [
    {
     "id": "u7-ew001",
     "k": "mc",
     "keepOrder": true,
     "q": "rice",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Uncountable",
     "why": "No decimos \"two rices\"."
    },
    {
     "id": "u7-ew002",
     "k": "mc",
     "keepOrder": true,
     "q": "egg",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Countable",
     "why": "one egg, two eggs."
    },
    {
     "id": "u7-ew003",
     "k": "mc",
     "keepOrder": true,
     "q": "milk",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Uncountable",
     "why": "Un líquido."
    },
    {
     "id": "u7-ew004",
     "k": "mc",
     "keepOrder": true,
     "q": "banana",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Countable",
     "why": "one banana, two bananas."
    },
    {
     "id": "u7-ew005",
     "k": "mc",
     "keepOrder": true,
     "q": "bread",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Uncountable",
     "why": "Decimos some bread o a piece of bread."
    },
    {
     "id": "u7-ew006",
     "k": "mc",
     "keepOrder": true,
     "q": "tomato",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Countable",
     "why": "tomatoes."
    },
    {
     "id": "u7-ew007",
     "k": "mc",
     "keepOrder": true,
     "q": "sugar",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Uncountable",
     "why": "No se cuenta."
    },
    {
     "id": "u7-ew008",
     "k": "mc",
     "keepOrder": true,
     "q": "cookie",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Countable",
     "why": "cookies."
    },
    {
     "id": "u7-ew009",
     "k": "mc",
     "keepOrder": true,
     "q": "water",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Uncountable",
     "why": "Un líquido."
    },
    {
     "id": "u7-ew010",
     "k": "mc",
     "keepOrder": true,
     "q": "onion",
     "o": [
      "Countable",
      "Uncountable"
     ],
     "a": "Countable",
     "why": "onions."
    }
   ]
  },
  {
   "title": "2 · Grammar: some o any",
   "note": "Como en la plataforma: elige some o any.",
   "items": [
    {
     "id": "u7-ew011",
     "k": "mc",
     "keepOrder": true,
     "q": "Is there ___ milk in the refrigerator?",
     "o": [
      "some",
      "any"
     ],
     "a": "any",
     "why": "Pregunta: any."
    },
    {
     "id": "u7-ew012",
     "k": "mc",
     "keepOrder": true,
     "q": "I'd like ___ coffee, please.",
     "o": [
      "some",
      "any"
     ],
     "a": "some",
     "why": "Pedir algo: some."
    },
    {
     "id": "u7-ew013",
     "k": "mc",
     "keepOrder": true,
     "q": "We don't have ___ eggs.",
     "o": [
      "some",
      "any"
     ],
     "a": "any",
     "why": "Negativo: any."
    },
    {
     "id": "u7-ew014",
     "k": "mc",
     "keepOrder": true,
     "q": "There are ___ apples on the table.",
     "o": [
      "some",
      "any"
     ],
     "a": "some",
     "why": "Afirmativo: some."
    },
    {
     "id": "u7-ew015",
     "k": "mc",
     "keepOrder": true,
     "q": "Would you like ___ cake?",
     "o": [
      "some",
      "any"
     ],
     "a": "some",
     "why": "Ofrecer: some."
    },
    {
     "id": "u7-ew016",
     "k": "mc",
     "keepOrder": true,
     "q": "Are there ___ tortillas?",
     "o": [
      "some",
      "any"
     ],
     "a": "any",
     "why": "Pregunta: any."
    },
    {
     "id": "u7-ew017",
     "k": "mc",
     "keepOrder": true,
     "q": "There isn't ___ cheese.",
     "o": [
      "some",
      "any"
     ],
     "a": "any",
     "why": "Negativo: any."
    },
    {
     "id": "u7-ew018",
     "k": "mc",
     "keepOrder": true,
     "q": "I need ___ potatoes for the soup.",
     "o": [
      "some",
      "any"
     ],
     "a": "some",
     "why": "Afirmativo: some."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: some y any",
   "note": "En la plataforma grabas tu voz. Aquí escucha: ¿some y any llevan acento? Normalmente no: suenan débiles. Después repite.",
   "items": [
    {
     "id": "u7-ew019",
     "k": "mc",
     "keepOrder": true,
     "say": "I want some bread.",
     "q": "I want some bread.",
     "o": [
      "some",
      "bread"
     ],
     "a": "bread",
     "why": "some suena débil: /səm/."
    },
    {
     "id": "u7-ew020",
     "k": "mc",
     "keepOrder": true,
     "say": "Do you have any eggs?",
     "q": "Do you have any eggs?",
     "o": [
      "any",
      "eggs"
     ],
     "a": "eggs",
     "why": "any va débil; eggs lleva acento."
    },
    {
     "id": "u7-ew021",
     "k": "mc",
     "keepOrder": true,
     "say": "There are some apples.",
     "q": "There are some apples.",
     "o": [
      "some",
      "apples"
     ],
     "a": "apples",
     "why": "some débil."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: la cena",
   "note": "Como en la plataforma: completa la conversación con las palabras del cuadro. Sobran dos.",
   "bank": [
    "cake",
    "cereal",
    "chicken",
    "cookies",
    "ice cream",
    "juice",
    "mushroom",
    "peas",
    "potatoes",
    "tea"
   ],
   "items": [
    {
     "id": "u7-ew022",
     "k": "drop",
     "q": "Eva: Grandpa is coming for dinner. I can make ___ soup. He loves it.",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "mushroom",
     "why": "mushroom soup."
    },
    {
     "id": "u7-ew023",
     "k": "drop",
     "q": "Miguel: We have some fish. Do we have any ___? I can make French fries.",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "potatoes",
     "why": "French fries = papas fritas."
    },
    {
     "id": "u7-ew024",
     "k": "drop",
     "q": "Eva: Yes. And we can have some ___, too. They're green and small.",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "peas",
     "why": "peas = arvejas."
    },
    {
     "id": "u7-ew025",
     "k": "drop",
     "q": "Miguel: What about dessert? Is there any ___ in the freezer?",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "ice cream",
     "why": "ice cream va en el congelador."
    },
    {
     "id": "u7-ew026",
     "k": "drop",
     "q": "Eva: No, but I can bake a chocolate ___.",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "cake",
     "why": "bake a cake."
    },
    {
     "id": "u7-ew027",
     "k": "drop",
     "q": "Miguel: Great! And to drink? Do we have any orange ___?",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "juice",
     "why": "orange juice."
    },
    {
     "id": "u7-ew028",
     "k": "drop",
     "q": "Eva: Yes. And for Grandpa, a cup of ___. He doesn't drink coffee.",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "tea",
     "why": "a cup of tea."
    },
    {
     "id": "u7-ew029",
     "k": "drop",
     "q": "Miguel: And for breakfast tomorrow? Is there any ___?",
     "o": [
      "cake",
      "cereal",
      "chicken",
      "cookies",
      "ice cream",
      "juice",
      "mushroom",
      "peas",
      "potatoes",
      "tea"
     ],
     "a": "cereal",
     "why": "cereal para el desayuno."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: las definiciones",
   "note": "Como en la plataforma: escribe la comida. La primera letra ya está.",
   "items": [
    {
     "id": "u7-ew030",
     "k": "blank",
     "q": "It's long and green. You eat it in salads. c___",
     "a": [
      "ucumber",
      "cucumber"
     ],
     "show": "cucumber",
     "why": "cucumber = pepino."
    },
    {
     "id": "u7-ew031",
     "k": "blank",
     "q": "It's small, red, and sweet. s___",
     "a": [
      "trawberry",
      "strawberry"
     ],
     "show": "strawberry",
     "why": "strawberry = fresa."
    },
    {
     "id": "u7-ew032",
     "k": "blank",
     "q": "It's orange, long, and grows under the ground. c___",
     "a": [
      "arrot",
      "carrot"
     ],
     "show": "carrot",
     "why": "carrot = zanahoria."
    },
    {
     "id": "u7-ew033",
     "k": "blank",
     "q": "It's a yellow fruit. Monkeys love it. b___",
     "a": [
      "anana",
      "banana"
     ],
     "show": "banana",
     "why": "banana."
    },
    {
     "id": "u7-ew034",
     "k": "blank",
     "q": "It's white or brown, and chickens make it. e___",
     "a": [
      "gg",
      "egg"
     ],
     "show": "egg",
     "why": "egg = huevo."
    },
    {
     "id": "u7-ew035",
     "k": "blank",
     "q": "It's meat from a cow. b___",
     "a": [
      "eef",
      "beef"
     ],
     "show": "beef",
     "why": "beef = carne de res."
    },
    {
     "id": "u7-ew036",
     "k": "blank",
     "q": "They're black or red, and we eat them with tortillas. b___",
     "a": [
      "eans",
      "beans"
     ],
     "show": "beans",
     "why": "beans = frijoles."
    },
    {
     "id": "u7-ew037",
     "k": "blank",
     "q": "It's a hot drink. Many people drink it in the morning. c___",
     "a": [
      "offee",
      "coffee"
     ],
     "show": "coffee",
     "why": "coffee = café."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 7B ---------- */
U.pages.push({
 "id": "u7-ewb-7b",
 "lesson": "eWorkbook",
 "skill": "7B · Skills",
 "title": "Como en tu eWorkbook: 7B",
 "html": "<p class=\"lead\">Lee rápido el texto (skimming) para entender la idea general.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">School lunch around the world</div>\n  <p><span class=\"en\" data-n=\"1\">Lunch at school is important because it gives students energy for the afternoon. But students eat very different things around the world.</span><span class=\"en\" data-n=\"2\">In Guatemala, many students eat rice, chicken, and tortillas. They often drink a fruit drink, too. Lucía eats lunch with her friends every day. They sit and talk about their classes.</span><span class=\"en\" data-n=\"3\">In Japan, students often have rice, fish, and vegetables. Ken's school cook makes lunch, and her food is delicious.</span><span class=\"en\" data-n=\"4\">In the U.S., some students have a sandwich and an apple. Emma doesn't have time for lunch on Mondays. Her Mondays are too busy!</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: una palabra",
   "note": "Como en la plataforma: lee rápido y contesta con una palabra.",
   "items": [
    {
     "id": "u7-ew038",
     "k": "blank",
     "q": "School lunch gives students ___ for the afternoon.",
     "a": [
      "energy"
     ],
     "why": "Párrafo 1."
    },
    {
     "id": "u7-ew039",
     "k": "blank",
     "q": "In Guatemala, many students eat rice, chicken, and ___.",
     "a": [
      "tortillas"
     ],
     "why": "Párrafo 2."
    },
    {
     "id": "u7-ew040",
     "k": "blank",
     "q": "Lucía eats lunch with her ___.",
     "a": [
      "friends"
     ],
     "why": "Párrafo 2."
    },
    {
     "id": "u7-ew041",
     "k": "blank",
     "q": "In Japan, students often eat rice, fish, and ___.",
     "a": [
      "vegetables"
     ],
     "why": "Párrafo 3."
    },
    {
     "id": "u7-ew042",
     "k": "blank",
     "q": "In the U.S., some students have a sandwich and an ___.",
     "a": [
      "apple"
     ],
     "why": "Párrafo 4."
    },
    {
     "id": "u7-ew043",
     "k": "blank",
     "q": "Emma doesn't have ___ for lunch on Mondays.",
     "a": [
      "time"
     ],
     "why": "Párrafo 4."
    }
   ]
  },
  {
   "title": "2 · Reading: elige la opción correcta",
   "note": "Como en la plataforma: elige la respuesta.",
   "items": [
    {
     "id": "u7-ew044",
     "k": "mc",
     "q": "Why is school lunch important?",
     "o": [
      "It gives students energy.",
      "It helps students sleep.",
      "It's cheap."
     ],
     "a": "It gives students energy.",
     "why": "Párrafo 1."
    },
    {
     "id": "u7-ew045",
     "k": "mc",
     "q": "What do Guatemalan students often drink?",
     "o": [
      "a fruit drink",
      "coffee",
      "milk"
     ],
     "a": "a fruit drink",
     "why": "Párrafo 2."
    },
    {
     "id": "u7-ew046",
     "k": "mc",
     "q": "What do Lucía and her friends talk about?",
     "o": [
      "their classes",
      "TV",
      "soccer"
     ],
     "a": "their classes",
     "why": "Párrafo 2."
    },
    {
     "id": "u7-ew047",
     "k": "mc",
     "q": "Who makes Ken's lunch?",
     "o": [
      "the school cook",
      "his mother",
      "Ken"
     ],
     "a": "the school cook",
     "why": "Párrafo 3."
    },
    {
     "id": "u7-ew048",
     "k": "mc",
     "q": "Is Ken's lunch good?",
     "o": [
      "Yes, it's delicious.",
      "No, it isn't.",
      "The text doesn't say."
     ],
     "a": "Yes, it's delicious.",
     "why": "\"her food is delicious\"."
    },
    {
     "id": "u7-ew049",
     "k": "mc",
     "q": "Why doesn't Emma eat lunch on Mondays?",
     "o": [
      "Her Mondays are busy.",
      "She doesn't like lunch.",
      "She's on a diet."
     ],
     "a": "Her Mondays are busy.",
     "why": "Párrafo 4."
    }
   ]
  },
  {
   "title": "3 · Reading: los pronombres",
   "note": "Como en la plataforma: elige el pronombre o posesivo correcto.",
   "items": [
    {
     "id": "u7-ew050",
     "k": "mc",
     "q": "Lucía eats with her friends. ___ sit and talk.",
     "o": [
      "They",
      "She",
      "We"
     ],
     "a": "They",
     "why": "Lucía y sus amigos → they."
    },
    {
     "id": "u7-ew051",
     "k": "mc",
     "q": "Emma has no time for lunch. ___ Mondays are too busy.",
     "o": [
      "Her",
      "Its",
      "Their"
     ],
     "a": "Her",
     "why": "Emma → her."
    },
    {
     "id": "u7-ew052",
     "k": "mc",
     "q": "The school cook makes lunch. ___ food is delicious.",
     "o": [
      "Her",
      "His",
      "Their"
     ],
     "a": "Her",
     "why": "the cook (ella) → her."
    },
    {
     "id": "u7-ew053",
     "k": "mc",
     "q": "I love tortillas. I eat ___ every day.",
     "o": [
      "them",
      "it",
      "they"
     ],
     "a": "them",
     "why": "tortillas → them."
    },
    {
     "id": "u7-ew054",
     "k": "mc",
     "q": "Rice? Yes, I eat ___ every day.",
     "o": [
      "it",
      "them",
      "its"
     ],
     "a": "it",
     "why": "rice → it."
    },
    {
     "id": "u7-ew055",
     "k": "mc",
     "q": "My brother and I make lunch. ___ make sandwiches.",
     "o": [
      "We",
      "They",
      "Us"
     ],
     "a": "We",
     "why": "my brother and I → we."
    },
    {
     "id": "u7-ew056",
     "k": "mc",
     "q": "The café is small, but ___ food is great.",
     "o": [
      "its",
      "it's",
      "their"
     ],
     "a": "its",
     "why": "Posesivo de la cosa: its."
    },
    {
     "id": "u7-ew057",
     "k": "mc",
     "q": "Ask Pedro. ___ knows a good restaurant.",
     "o": [
      "He",
      "Him",
      "His"
     ],
     "a": "He",
     "why": "Sujeto: he."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 7C ---------- */
U.pages.push({
 "id": "u7-ewb-7c",
 "lesson": "eWorkbook",
 "skill": "7C · Language",
 "title": "Como en tu eWorkbook: 7C",
 "html": "<p class=\"lead\">Las cantidades, la forma débil de <i>of</i> y los recipientes, como en tu plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: elige la opción correcta",
   "note": "Como en la plataforma: elige el cuantificador correcto.",
   "items": [
    {
     "id": "u7-ew058",
     "k": "mc",
     "q": "I'm drinking ___ water today. I want to be healthy.",
     "o": [
      "a lot of",
      "many",
      "a few"
     ],
     "a": "a lot of",
     "why": "Incontable afirmativo: a lot of."
    },
    {
     "id": "u7-ew059",
     "k": "mc",
     "q": "Can I have ___ sugar in my coffee, please?",
     "o": [
      "a little",
      "a few",
      "many"
     ],
     "a": "a little",
     "why": "Incontable, poco: a little."
    },
    {
     "id": "u7-ew060",
     "k": "mc",
     "q": "How ___ eggs do we need?",
     "o": [
      "many",
      "much",
      "little"
     ],
     "a": "many",
     "why": "Contable: How many."
    },
    {
     "id": "u7-ew061",
     "k": "mc",
     "q": "There isn't ___ milk.",
     "o": [
      "much",
      "many",
      "a few"
     ],
     "a": "much",
     "why": "Incontable negativo: much."
    },
    {
     "id": "u7-ew062",
     "k": "mc",
     "q": "I have ___ friends in Xela, maybe three or four.",
     "o": [
      "a few",
      "a little",
      "much"
     ],
     "a": "a few",
     "why": "Contable, pocos: a few."
    },
    {
     "id": "u7-ew063",
     "k": "mc",
     "q": "How ___ coffee do you drink?",
     "o": [
      "much",
      "many",
      "few"
     ],
     "a": "much",
     "why": "Incontable: How much."
    },
    {
     "id": "u7-ew064",
     "k": "mc",
     "q": "We don't have ___ tomatoes. Only two.",
     "o": [
      "many",
      "much",
      "a little"
     ],
     "a": "many",
     "why": "Contable negativo: many."
    }
   ]
  },
  {
   "title": "2 · Grammar: completa el texto",
   "note": "Como en la plataforma: escribe una palabra en cada espacio.",
   "items": [
    {
     "id": "u7-ew065",
     "k": "blank",
     "q": "People often ask me how to stay healthy. I have a ___ good ideas.",
     "a": [
      "few"
     ],
     "why": "a few + contable."
    },
    {
     "id": "u7-ew066",
     "k": "blank",
     "q": "First, I don't eat ___ cookies. Maybe one a week.",
     "a": [
      "many"
     ],
     "why": "many + contable, negativo."
    },
    {
     "id": "u7-ew067",
     "k": "blank",
     "q": "I don't drink ___ coffee, just one cup in the morning.",
     "a": [
      "much"
     ],
     "why": "much + incontable, negativo."
    },
    {
     "id": "u7-ew068",
     "k": "blank",
     "q": "I eat a ___ of vegetables every day.",
     "a": [
      "lot"
     ],
     "why": "a lot of."
    },
    {
     "id": "u7-ew069",
     "k": "blank",
     "q": "I put a ___ salt on my food, not much.",
     "a": [
      "little"
     ],
     "why": "a little + incontable."
    },
    {
     "id": "u7-ew070",
     "k": "blank",
     "q": "How ___ water do you drink? I drink two liters a day.",
     "a": [
      "much"
     ],
     "why": "How much + incontable."
    },
    {
     "id": "u7-ew071",
     "k": "blank",
     "q": "How ___ hours do you sleep? I sleep eight hours.",
     "a": [
      "many"
     ],
     "why": "How many + contable."
    },
    {
     "id": "u7-ew072",
     "k": "blank",
     "q": "I eat a lot ___ fruit, too.",
     "a": [
      "of"
     ],
     "why": "a lot of."
    },
    {
     "id": "u7-ew073",
     "k": "blank",
     "q": "And I walk a ___ every day!",
     "a": [
      "lot"
     ],
     "why": "a lot (sin of al final)."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: of",
   "note": "En la plataforma grabas tu voz. Aquí escucha: of suena débil, /əv/. Elige lo que oyes y repite.",
   "items": [
    {
     "id": "u7-ew074",
     "k": "mc",
     "keepOrder": true,
     "say": "a cup of tea",
     "q": "a cup ___ tea",
     "o": [
      "of",
      "off"
     ],
     "a": "of",
     "why": "\"a cup-əv tea\"."
    },
    {
     "id": "u7-ew075",
     "k": "mc",
     "keepOrder": true,
     "say": "a bottle of water",
     "q": "a bottle ___ water",
     "o": [
      "of",
      "off"
     ],
     "a": "of",
     "why": "\"a bottle-əv water\"."
    },
    {
     "id": "u7-ew076",
     "k": "mc",
     "keepOrder": true,
     "say": "a lot of rice",
     "q": "a lot ___ rice",
     "o": [
      "of",
      "off"
     ],
     "a": "of",
     "why": "\"a lot-əv rice\"."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: los recipientes",
   "note": "Como en la plataforma: une las dos partes de la oración.",
   "items": [
    {
     "id": "u7-ew077",
     "k": "match",
     "pairs": [
      [
       "Could we have a can",
       "of beans, please?"
      ],
      [
       "I need a bottle",
       "of water. I'm thirsty!"
      ],
      [
       "Can you buy a box",
       "of cereal for breakfast?"
      ]
     ],
     "why": "can, bottle, box."
    },
    {
     "id": "u7-ew078",
     "k": "match",
     "pairs": [
      [
       "There is a carton",
       "of milk in the refrigerator."
      ],
      [
       "Would you like a cup",
       "of coffee?"
      ]
     ],
     "why": "carton, cup."
    },
    {
     "id": "u7-ew079",
     "k": "match",
     "pairs": [
      [
       "I eat a piece",
       "of fruit after lunch."
      ],
      [
       "Pass me the bag",
       "of tortillas, please."
      ]
     ],
     "why": "piece, bag."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: completa las palabras",
   "note": "Como en la plataforma: completa. La primera letra ya está.",
   "items": [
    {
     "id": "u7-ew080",
     "k": "blank",
     "q": "I'm going to the store for a c___ of milk.",
     "a": [
      "arton",
      "carton"
     ],
     "show": "carton",
     "why": "carton = cartón."
    },
    {
     "id": "u7-ew081",
     "k": "blank",
     "q": "There are no fresh tomatoes. Buy some in a c___.",
     "a": [
      "an",
      "can"
     ],
     "show": "can",
     "why": "can = lata."
    },
    {
     "id": "u7-ew082",
     "k": "blank",
     "q": "Can I have a g___ of water, please?",
     "a": [
      "lass",
      "glass"
     ],
     "show": "glass",
     "why": "glass = vaso."
    },
    {
     "id": "u7-ew083",
     "k": "blank",
     "q": "I want a s___ of cake.",
     "a": [
      "lice",
      "slice"
     ],
     "show": "slice",
     "why": "slice = rebanada."
    },
    {
     "id": "u7-ew084",
     "k": "blank",
     "q": "My grandma makes strawberry jam. It's in that j___.",
     "a": [
      "ar",
      "jar"
     ],
     "show": "jar",
     "why": "jar = frasco."
    },
    {
     "id": "u7-ew085",
     "k": "blank",
     "q": "A b___ of soup is perfect on a cold day.",
     "a": [
      "owl",
      "bowl"
     ],
     "show": "bowl",
     "why": "bowl = tazón."
    },
    {
     "id": "u7-ew086",
     "k": "blank",
     "q": "Buy a b___ of chocolates for Mom.",
     "a": [
      "ox",
      "box"
     ],
     "show": "box",
     "why": "box = caja."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 7D ---------- */
U.pages.push({
 "id": "u7-ewb-7d",
 "lesson": "eWorkbook",
 "skill": "7D · Skills",
 "title": "Como en tu eWorkbook: 7D",
 "html": "<p class=\"lead\">En un restaurante: reservar, pedir y hablar con cortesía.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Speaking: ¿qué piden?",
   "note": "Como en la plataforma: escucha y elige lo que piden los clientes.",
   "audio": {
    "label": "At the restaurant",
    "say": [
     "Good evening. Are you ready to order?",
     "Yes. I'd like the chicken with rice, please.",
     "And for you?",
     "I'd like the vegetable soup, please.",
     "Anything to drink?",
     "Could we have two glasses of orange juice, please?",
     "Of course."
    ]
   },
   "items": [
    {
     "id": "u7-ew087",
     "k": "mc",
     "q": "What do the customers order?",
     "o": [
      "chicken with rice and vegetable soup",
      "fish and vegetable soup",
      "chicken with French fries and salad"
     ],
     "a": "chicken with rice and vegetable soup",
     "why": "Pollo con arroz y sopa de verduras."
    },
    {
     "id": "u7-ew088",
     "k": "mc",
     "q": "What do they drink?",
     "o": [
      "orange juice",
      "water",
      "coffee"
     ],
     "a": "orange juice",
     "why": "\"two glasses of orange juice\"."
    }
   ]
  },
  {
   "title": "2 · Speaking: ordena la conversación",
   "note": "Como en la plataforma: ordena las frases de la llamada. Está en dos partes.",
   "items": [
    {
     "id": "u7-ew089",
     "k": "order",
     "lines": true,
     "q": "Parte 1",
     "w": [
      "Hello, La Fonda Restaurant. How can I help you?",
      "Hello. Do you have a table for eight o'clock tonight, please?",
      "For how many people?",
      "For four people."
     ],
     "why": "Saludo → pregunta → cuántos → respuesta."
    },
    {
     "id": "u7-ew090",
     "k": "order",
     "lines": true,
     "q": "Parte 2",
     "w": [
      "Yes, we have a table at eight. What's your name, please?",
      "It's Rubén López.",
      "Thank you, Mr. López. See you tonight.",
      "Thank you. Bye."
     ],
     "why": "Mesa → nombre → gracias → adiós."
    }
   ]
  },
  {
   "title": "3 · Speaking: pedir con cortesía",
   "note": "Como en la plataforma: completa las frases para pedir con cortesía.",
   "items": [
    {
     "id": "u7-ew091",
     "k": "blank",
     "q": "We'___ both like the fish, please.",
     "a": [
      "d"
     ],
     "show": "'d",
     "why": "We'd = We would."
    },
    {
     "id": "u7-ew092",
     "k": "blank",
     "q": "I'd ___ the chicken and rice, please.",
     "a": [
      "like"
     ],
     "why": "I'd like…"
    },
    {
     "id": "u7-ew093",
     "k": "blank",
     "q": "___ we have some water, please?",
     "a": [
      "Could",
      "Can"
     ],
     "show": "Could",
     "why": "Could we have…?"
    },
    {
     "id": "u7-ew094",
     "k": "blank",
     "q": "Can I ___ the check, please?",
     "a": [
      "have"
     ],
     "why": "Can I have the check?"
    }
   ]
  },
  {
   "title": "4 · Speaking: contesta al mesero",
   "note": "En la plataforma practicas tu entonación y contestas al mesero. Aquí elige la respuesta más cortés; después dila en voz alta.",
   "items": [
    {
     "id": "u7-ew095",
     "k": "mc",
     "q": "Waiter: Are you ready to order?",
     "o": [
      "Yes, I'd like the soup, please.",
      "Soup.",
      "Give me soup."
     ],
     "a": "Yes, I'd like the soup, please.",
     "why": "I'd like… please."
    },
    {
     "id": "u7-ew096",
     "k": "mc",
     "q": "Waiter: Anything to drink?",
     "o": [
      "Could I have a lemonade, please?",
      "Lemonade now.",
      "I want lemonade."
     ],
     "a": "Could I have a lemonade, please?",
     "why": "Could I have…?"
    },
    {
     "id": "u7-ew097",
     "k": "mc",
     "q": "Waiter: Would you like dessert?",
     "o": [
      "No, thank you. Just the check, please.",
      "No.",
      "Check!"
     ],
     "a": "No, thank you. Just the check, please.",
     "why": "No, thank you…"
    },
    {
     "id": "u7-ew098",
     "k": "mc",
     "q": "Waiter: How was your meal?",
     "o": [
      "It was delicious, thank you.",
      "OK.",
      "Bad."
     ],
     "a": "It was delicious, thank you.",
     "why": "Amable."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 7 ---------- */
U.pages.push({
 "id": "u7-ewb-rev",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 7",
 "title": "Como en tu eWorkbook: Review 7",
 "html": "<p class=\"lead\">Un podcast visita un café internacional. Las tres actividades usan el mismo audio.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: ¿en qué orden?",
   "note": "Como en la plataforma: toca las palabras en el orden en que las oyes.",
   "audio": {
    "label": "Podcast: An international café",
    "say": [
     "Today we're at the World Café. The manager is Sofía Ramos. She's from Colombia, but she lives in Miami now.",
     "People from ten countries cook in the café.",
     "On the menu today, there's fish with beans from Brazil, carrot soup from France, and bread from Germany.",
     "For dessert, there is a chocolate cake from Spain, and of course there is coffee from Colombia.",
     "Sofía's favorite food is her mother's chicken soup."
    ]
   },
   "items": [
    {
     "id": "u7-ew099",
     "k": "order",
     "w": [
      "fish",
      "beans",
      "carrot",
      "bread",
      "cake",
      "coffee"
     ],
     "why": "Así aparecen en el podcast."
    }
   ]
  },
  {
   "title": "2 · Listening: ¿verdadero o falso?",
   "note": "Como en la plataforma: escucha otra vez y elige.",
   "items": [
    {
     "id": "u7-ew100",
     "k": "mc",
     "keepOrder": true,
     "q": "Sofía is the manager of the café.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"The manager is Sofía Ramos.\""
    },
    {
     "id": "u7-ew101",
     "k": "mc",
     "keepOrder": true,
     "q": "Only American people cook in the café.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Personas de diez países."
    },
    {
     "id": "u7-ew102",
     "k": "mc",
     "keepOrder": true,
     "q": "The bread is from Germany.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "Lo dice el menú."
    },
    {
     "id": "u7-ew103",
     "k": "mc",
     "keepOrder": true,
     "q": "Sofía's favorite food is carrot soup.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Es la sopa de pollo de su mamá."
    }
   ]
  },
  {
   "title": "3 · Listening: una o dos palabras",
   "note": "Como en la plataforma: escucha otra vez y completa.",
   "items": [
    {
     "id": "u7-ew104",
     "k": "blank",
     "q": "Sofía is from ___.",
     "a": [
      "Colombia"
     ],
     "why": "\"She's from Colombia\"."
    },
    {
     "id": "u7-ew105",
     "k": "blank",
     "q": "Sofía lives in ___ now.",
     "a": [
      "Miami"
     ],
     "why": "\"she lives in Miami\"."
    },
    {
     "id": "u7-ew106",
     "k": "blank",
     "q": "People from ___ countries cook in the café.",
     "a": [
      "ten",
      "10"
     ],
     "show": "ten",
     "why": "\"ten countries\"."
    },
    {
     "id": "u7-ew107",
     "k": "blank",
     "q": "The fish with beans is from ___.",
     "a": [
      "Brazil"
     ],
     "why": "\"fish with beans from Brazil\"."
    },
    {
     "id": "u7-ew108",
     "k": "blank",
     "q": "The chocolate cake is from ___.",
     "a": [
      "Spain"
     ],
     "why": "\"a chocolate cake from Spain\"."
    },
    {
     "id": "u7-ew109",
     "k": "blank",
     "q": "Sofía's favorite food is her mother's chicken ___.",
     "a": [
      "soup"
     ],
     "why": "\"chicken soup\"."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 7 (lectura) ---------- */
U.pages.push({
 "id": "u7-ewb-rev-r",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 7",
 "title": "Como en tu eWorkbook: Review 7 (lectura)",
 "html": "<p class=\"lead\">Andrés no come azúcar durante una semana.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">A week without sugar</div>\n  <p><span class=\"en\" data-n=\"1\">This week, I'm not eating any sugar. I'm not very excited – I love cookies and ice cream!</span><span class=\"en\" data-n=\"2\">Day 1: For breakfast, I have eggs and black beans. For lunch, chicken, rice, and carrots. Not bad!</span><span class=\"en\" data-n=\"3\">Day 2: I can't drink cola, so I drink a lot of water. I have fish and potatoes for dinner.</span><span class=\"en\" data-n=\"4\">Day 3–5: More eggs and beans. I eat a lot of fruit, too: bananas and oranges are sweet, but they're healthy.</span><span class=\"en\" data-n=\"5\">At the end of the week, I feel great. Maybe I can eat less sugar every week!</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: ¿qué come?",
   "note": "Como en la plataforma: marca lo que come Andrés durante la semana.",
   "items": [
    {
     "id": "u7-ew110",
     "k": "check",
     "q": "What does Andrés eat? (1)",
     "o": [
      "eggs",
      "beans",
      "cookies",
      "chicken",
      "ice cream"
     ],
     "a": [
      "eggs",
      "beans",
      "chicken"
     ],
     "why": "Esta semana no come galletas ni helado."
    },
    {
     "id": "u7-ew111",
     "k": "check",
     "q": "What does Andrés eat or drink? (2)",
     "o": [
      "cola",
      "water",
      "fish",
      "bananas",
      "cake"
     ],
     "a": [
      "water",
      "fish",
      "bananas"
     ],
     "why": "No toma cola ni come pastel."
    }
   ]
  },
  {
   "title": "2 · Reading: elige la respuesta",
   "note": "Como en la plataforma: elige.",
   "items": [
    {
     "id": "u7-ew112",
     "k": "mc",
     "q": "How does Andrés feel at the start of the week?",
     "o": [
      "He isn't very excited.",
      "He's very excited.",
      "He's sick."
     ],
     "a": "He isn't very excited.",
     "why": "\"I'm not very excited\"."
    },
    {
     "id": "u7-ew113",
     "k": "mc",
     "q": "What does he love?",
     "o": [
      "cookies and ice cream",
      "fish and potatoes",
      "eggs"
     ],
     "a": "cookies and ice cream",
     "why": "Párrafo 1."
    },
    {
     "id": "u7-ew114",
     "k": "mc",
     "q": "Why doesn't he drink cola?",
     "o": [
      "It has sugar.",
      "He doesn't like it.",
      "It's expensive."
     ],
     "a": "It has sugar.",
     "why": "No come azúcar esta semana."
    },
    {
     "id": "u7-ew115",
     "k": "mc",
     "q": "What does he have for dinner on Day 2?",
     "o": [
      "fish and potatoes",
      "chicken and rice",
      "eggs and beans"
     ],
     "a": "fish and potatoes",
     "why": "Párrafo 3."
    },
    {
     "id": "u7-ew116",
     "k": "mc",
     "q": "What fruit does he eat?",
     "o": [
      "bananas and oranges",
      "apples",
      "strawberries"
     ],
     "a": "bananas and oranges",
     "why": "Párrafo 4."
    },
    {
     "id": "u7-ew117",
     "k": "mc",
     "q": "How does he feel at the end?",
     "o": [
      "great",
      "tired",
      "hungry"
     ],
     "a": "great",
     "why": "\"I feel great.\""
    }
   ]
  }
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
