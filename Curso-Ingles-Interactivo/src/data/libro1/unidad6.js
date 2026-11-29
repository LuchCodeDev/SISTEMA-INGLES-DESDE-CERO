/* =========================================================
   Libro 1 · Unidad 6 · Homes and cities
   Student's Book p.48–57 · Workbook p.152–157
   ========================================================= */
(function(){
var U = { n: 6, title: 'Homes and cities', es: 'Casas y ciudades', color: '#38AE5E', sb: 'p.48–57', wb: 'p.152–157', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u6-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás describir tu casa, decir qué hay en cada cuarto y dónde están las cosas, describir lugares con más o menos fuerza (<i>very, pretty, not … at all</i>), nombrar los lugares de una ciudad y escribir una descripción de tu ciudad.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li><i>there is / there are</i> con <i>some / any</i></li><li>Preposiciones de lugar</li><li>Modificadores: <i>very, pretty…</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Cuartos y muebles</li><li>Adjetivos comunes</li><li>Lugares de una ciudad</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>there's</i> y <i>there are</i></li><li>El acento de la oración</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Identificar las ideas clave</li><li>Las contracciones</li><li>Oraciones temáticas</li><li>Describir lugares</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">6A</span><span class="lt"><b>A small space</b><span>Un espacio pequeño</span></span><span class="lp">SB p.48</span></div>
    <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Amazing homes</b><span>Casas increíbles</span></span><span class="lp">SB p.50</span></div>
    <div class="lesson"><span class="lc">6C</span><span class="lt"><b>The Big Apple</b><span>La Gran Manzana (Nueva York)</span></span><span class="lp">SB p.52</span></div>
    <div class="lesson"><span class="lc">6D</span><span class="lt"><b>Beautiful places</b><span>Lugares hermosos</span></span><span class="lp">SB p.54</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso de unidades anteriores que vas a usar</div>
    <ul>
      <li><b>a / an</b> (2A): <i>There's <b>a</b> TV. There's <b>an</b> armchair.</i></li>
      <li><b>Las contracciones de be</b> (1A) y el <b>'s que significa is</b> (1C): <i>there's, it's, the bed's</i>.</li>
      <li><b>El plural</b> (1C): lo necesitas con <i>there are</i>.</li>
      <li><b>El adjetivo antes del sustantivo</b> (5B): <i>a modern kitchen</i>.</li>
      <li><b>can para posibilidad</b> (5C): <i>You can visit…, you can buy…</i></li>
    </ul>
  </div>`
});

/* ---------- 6A Cuartos y muebles ---------- */
U.pages.push({
  id: 'u6-casa', lesson: '6A', skill: 'Vocabulario', title: 'Cuartos y muebles',
  html: `
<p class="lead">En 6A conoces el microapartamento de un arquitecto de Hong Kong, que mueve las paredes para crear distintos "cuartos" (SB p.48). Vocabulary practice (SB p.101) te da los cuartos y los muebles.</p>
<h3>Cuartos y partes de la casa</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">kitchen</span><span class="es">cocina</span></div>
  <div class="vcard"><span class="en">living room</span><span class="es">sala</span></div>
  <div class="vcard"><span class="en">dining room</span><span class="es">comedor</span></div>
  <div class="vcard"><span class="en">bedroom</span><span class="es">dormitorio, cuarto</span></div>
  <div class="vcard"><span class="en">bathroom</span><span class="es">baño</span></div>
  <div class="vcard"><span class="en">study</span><span class="es">estudio</span></div>
  <div class="vcard"><span class="en">hall</span><span class="es">pasillo, recibidor</span></div>
  <div class="vcard"><span class="en">stairs</span><span class="es">escaleras</span></div>
  <div class="vcard"><span class="en">attic</span><span class="es">ático, desván</span></div>
  <div class="vcard"><span class="en">basement</span><span class="es">sótano</span></div>
  <div class="vcard"><span class="en">garage</span><span class="es">garaje</span></div>
  <div class="vcard"><span class="en">balcony</span><span class="es">balcón</span></div>
  <div class="vcard"><span class="en">yard</span><span class="es">patio, jardín</span></div>
  <div class="vcard"><span class="en">backyard</span><span class="es">patio de atrás</span></div>
</div>
<h3>Muebles y aparatos</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">bed</span><span class="es">cama</span></div>
  <div class="vcard"><span class="en">double bed</span><span class="es">cama matrimonial</span></div>
  <div class="vcard"><span class="en">sofa</span><span class="es">sofá</span></div>
  <div class="vcard"><span class="en">armchair</span><span class="es">sillón</span></div>
  <div class="vcard"><span class="en">chair</span><span class="es">silla</span></div>
  <div class="vcard"><span class="en">table</span><span class="es">mesa</span></div>
  <div class="vcard"><span class="en">desk</span><span class="es">escritorio</span></div>
  <div class="vcard"><span class="en">shelf · shelves</span><span class="es">repisa · repisas</span></div>
  <div class="vcard"><span class="en">closet</span><span class="es">clóset, ropero</span></div>
  <div class="vcard"><span class="en">cabinet</span><span class="es">gabinete, alacena</span></div>
  <div class="vcard"><span class="en">mirror</span><span class="es">espejo</span></div>
  <div class="vcard"><span class="en">stove</span><span class="es">estufa</span></div>
  <div class="vcard"><span class="en">sink</span><span class="es">lavatrastos, lavamanos</span></div>
  <div class="vcard"><span class="en">washing machine</span><span class="es">lavadora</span></div>
  <div class="vcard"><span class="en">bathtub</span><span class="es">tina, bañera</span></div>
</div>
<div class="note imp"><div class="nt">closet o cabinet</div><p>En el repaso del libro (SB p.57): el <b>closet</b> es el mueble del dormitorio donde guardas la ropa; el <b>cabinet</b> es el mueble de la cocina, con puerta, donde guardas cosas.</p></div>
<div class="note tip"><div class="nt">Un plural especial</div><p><b>shelf → shelves</b>: la <i>f</i> cambia a <i>ves</i>. No es como los plurales de 1C (+s, +es).</p></div>`
});

/* ---------- 6A there is / there are ---------- */
U.pages.push({
  id: 'u6-there', lesson: '6A', skill: 'Gramática', title: '<i>there is / there are</i> con <i>some</i> y <i>any</i>',
  html: `
<p class="lead">Para decir que algo <b>hay</b> o <b>existe</b> en un lugar, el inglés usa <b>there is</b> (una cosa) y <b>there are</b> (varias). Está en el cuadro Grammar de SB p.49 y en Grammar practice (SB p.86).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Singular (una cosa)</th><th>Plural (varias)</th></tr></thead>
  <tbody>
    <tr><td><b>Afirmativo</b></td><td><span class="en">There's a mirror.</span><br><span class="en">There's an armchair.</span></td><td><span class="en">There are some chairs.</span></td></tr>
    <tr><td><b>Negativo</b></td><td><span class="en">There's no garage.</span></td><td><span class="en">There are no shelves.</span><br><span class="en">There aren't any shelves.</span></td></tr>
    <tr><td><b>Pregunta</b></td><td><span class="en">Is there a desk?</span></td><td><span class="en">Are there any cabinets?</span></td></tr>
    <tr><td><b>Respuestas</b></td><td><span class="en">Yes, there is.</span><br><span class="en">No, there's not.</span><br><span class="en">No, there isn't.</span></td><td><span class="en">Yes, there are.</span><br><span class="en">No, there aren't.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">"Hay" siempre lleva there</div>
  <div class="pair"><span class="wrong"><span>Have a sofa in the living room.</span></span><span class="right">There's a sofa in the living room.</span></div>
  <div class="pair"><span class="wrong"><span>Is a balcony in your house?</span></span><span class="right">Is there a balcony in your house?</span></div>
  <p>En español decimos "hay" sin sujeto. En inglés necesitas <b>there</b> + <b>is / are</b>.</p>
</div>
<div class="note tip"><div class="nt">El cuadro Look! (SB p.49)</div><p>Casi siempre se dice <b>there's</b> (= there is). Pero <b>there are</b> no se contrae.</p></div>

<h3>some, any y no</h3>
<p>Con sustantivos en plural usas <b>some</b> o <b>any</b>. Significan "más de uno", pero sin decir cuántos exactamente (Grammar practice p.86).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Cuándo</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>some</b></td><td>afirmativo</td><td><span class="en">There are some shelves in the study.</span><span class="es">Hay unas repisas en el estudio.</span></td></tr>
    <tr><td><b>any</b></td><td>negativo y preguntas en plural</td><td><span class="en">There aren't any chairs.</span><span class="es">No hay sillas.</span><span class="en">Are there any shelves?</span><span class="es">¿Hay repisas?</span></td></tr>
    <tr><td><b>no</b></td><td>con el verbo en afirmativo, en singular o plural</td><td><span class="en">There's no balcony.</span><span class="es">No hay balcón.</span><span class="en">There are no chairs.</span><span class="es">No hay sillas.</span></td></tr>
  </tbody>
</table></div>
<p>Grammar practice muestra que <b>no</b> y <b>any</b> también funcionan con <i>have</i>:</p>
<ul class="ex-list">
  <li><span class="en">I have no brothers or sisters.</span><span class="es">No tengo hermanos.</span></li>
  <li><span class="en">I don't have any brothers or sisters.</span><span class="es">Lo mismo, con any.</span></li>
</ul>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>There is two bathrooms.</span></span><span class="right">There are two bathrooms.</span></div>
  <div class="pair"><span class="wrong"><span>Are there some chairs?</span></span><span class="right">Are there any chairs?</span></div>
  <div class="pair"><span class="wrong"><span>There aren't no shelves.</span></span><span class="right">There aren't any shelves. / There are no shelves.</span></div>
  <p>Nunca juntes dos negativos: o <i>aren't any</i>, o <i>are no</i>.</p>
</div>`
});

/* ---------- 6A Pronunciación there's / there are ---------- */
U.pages.push({
  id: 'u6-pron-there', lesson: '6A', skill: 'Pronunciación', title: 'Cómo suenan <i>there\'s</i> y <i>there are</i>',
  html: `
<p class="lead">En SB p.49 (ejercicio 5) escuchas cómo se pronuncian <b>there's</b> y <b>there are</b> dentro de la oración.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma</th><th>Cómo suena</th></tr></thead>
  <tbody>
    <tr><td><b>there's</b></td><td>una sola sílaba, rápida: algo como "ders"</td></tr>
    <tr><td><b>there are</b></td><td>la <i>r</i> de <i>there</i> se une con <i>are</i>, que va débil: algo como "dérer"</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · 1A y 4C</div><p>El sonido <b>th</b> de <i>there</i> es el de <i>the</i> y <i>they're</i> (1A): la punta de la lengua entre los dientes. Y en 4C aprendiste a unir consonante + vocal: <i>there<i class="lk"></i>are</i> suena como una sola palabra.</p></div>
<h3>Escucha y repite</h3>
<ul class="ex-list">
  <li><span class="en">There's a mirror in the bathroom.</span><span class="es">Hay un espejo en el baño.</span></li>
  <li><span class="en" data-say="There are three bedrooms.">There<i class="lk"></i>are three bedrooms.</span><span class="es">Hay tres dormitorios.</span></li>
  <li><span class="en">There's no garage.</span><span class="es">No hay garaje.</span></li>
  <li><span class="en">There aren't any chairs in the kitchen.</span><span class="es">No hay sillas en la cocina.</span></li>
  <li><span class="en" data-say="There are some shelves in the study.">There<i class="lk"></i>are some shelves in the study.</span><span class="es">Hay unas repisas en el estudio.</span></li>
</ul>`
});

/* ---------- 6A Preposiciones de lugar ---------- */
U.pages.push({
  id: 'u6-preposiciones', lesson: '6A', skill: 'Gramática', title: 'Preposiciones de lugar',
  html: `
<p class="lead">Las preposiciones de lugar dicen <b>dónde está</b> algo o alguien. Están en SB p.49 (ejercicio 6 y cuadro Grammar) y en Grammar practice (SB p.86).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Preposición</th><th>Español</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>in</b></td><td>en, dentro de</td><td><span class="en">My clothes are in the closet.</span></td></tr>
    <tr><td><b>on</b></td><td>en, sobre (tocando)</td><td><span class="en">The books are on the shelves.</span></td></tr>
    <tr><td><b>under</b></td><td>debajo de</td><td><span class="en">My shoes are under the bed.</span></td></tr>
    <tr><td><b>next to</b></td><td>al lado de</td><td><span class="en">The desk is next to the window.</span></td></tr>
    <tr><td><b>between</b></td><td>entre (dos cosas)</td><td><span class="en">The table is between the two armchairs.</span></td></tr>
    <tr><td><b>behind</b></td><td>detrás de</td><td><span class="en">The backyard is behind the house.</span></td></tr>
    <tr><td><b>in front of</b></td><td>delante de</td><td><span class="en">There's a car in front of the garage.</span></td></tr>
    <tr><td><b>across from</b></td><td>enfrente de, al otro lado</td><td><span class="en">The bathroom is across from the bedroom.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">in front of o across from</div>
  <p>En español las dos pueden ser "enfrente de".</p>
  <p><b>in front of</b> = delante, del mismo lado: <span class="en">The bus stop is in front of my house.</span> (la parada está delante de mi casa).</p>
  <p><b>across from</b> = frente a frente, al otro lado: <span class="en">The bank is across from my house.</span> (el banco está al otro lado de la calle).</p>
</div>
<div class="note err"><div class="nt">in o on</div>
  <div class="pair"><span class="wrong"><span>The photos are in the wall.</span></span><span class="right">The photos are on the wall.</span></div>
  <p>Para algo sobre una superficie (pared, mesa, repisas) usas <b>on</b>. Para algo dentro de un lugar (un cuarto, un mueble, el patio) usas <b>in</b>.</p>
</div>
<div class="note tip"><div class="nt">Dos más que aparecen en el libro</div><p><b>above</b> (encima de, sin tocar) en Communication practice (SB p.111): <span class="en">Is there a mirror above the bed?</span> · <b>near</b> (cerca de) en Grammar practice (SB p.86): <span class="en">near stores and a park</span>.</p></div>

<h3>Describe un cuarto</h3>
<p>El ejercicio 7 y el reto de SB p.49 piden describir un cuarto con <i>there is / there are</i> y preposiciones. Así se ve:</p>
<div class="reading">
  <div class="rtitle">My bedroom</div>
  <p><span class="en">This is my bedroom.</span> <span class="en">There's a big bed next to the window, and there's a small table between the bed and the closet.</span> <span class="en">There are some shelves above the desk.</span> <span class="en">My books are on the shelves, and my shoes are under the bed.</span> <span class="en">Across from the bed, there's a mirror.</span> <span class="en">There's no TV in my bedroom!</span></p>
</div>`
});

/* ---------- 6B Adjetivos comunes ---------- */
U.pages.push({
  id: 'u6-adjetivos', lesson: '6B', skill: 'Vocabulario', title: 'Adjetivos comunes: los opuestos',
  html: `
<p class="lead">En 6B ves casas poco comunes de varias partes del mundo (SB p.50). Los adjetivos de la lección se aprenden en pares de opuestos (Vocabulary practice, SB p.101).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Adjetivo</th><th>Opuesto</th></tr></thead>
  <tbody>
    <tr><td><span class="en">expensive</span><span class="es">caro</span></td><td><span class="en">cheap</span><span class="es">barato</span></td></tr>
    <tr><td><span class="en">clean</span><span class="es">limpio</span></td><td><span class="en">dirty</span><span class="es">sucio</span></td></tr>
    <tr><td><span class="en">narrow</span><span class="es">angosto, estrecho</span></td><td><span class="en">wide</span><span class="es">ancho</span></td></tr>
    <tr><td><span class="en">noisy</span><span class="es">ruidoso</span></td><td><span class="en">quiet</span><span class="es">tranquilo, silencioso</span></td></tr>
    <tr><td><span class="en">comfortable</span><span class="es">cómodo</span></td><td><span class="en">uncomfortable</span><span class="es">incómodo</span></td></tr>
    <tr><td><span class="en">heavy</span><span class="es">pesado</span></td><td><span class="en">light</span><span class="es">ligero, liviano</span></td></tr>
    <tr><td><span class="en">modern</span><span class="es">moderno</span></td><td><span class="en">traditional</span><span class="es">tradicional</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">un- = no</div><p><b>uncomfortable</b> es <i>comfortable</i> con <b>un-</b> adelante, como "in-" en español (cómodo → incómodo).</p></div>
<div class="note imp"><div class="nt">light tiene dos significados</div><p>Además de "ligero", <b>light</b> describe un cuarto con mucha luz: <span class="en">The windows are really big, and the room is very light.</span></p></div>
<div class="note rev"><div class="nt">Repaso · 5B</div><p>El adjetivo va antes del sustantivo o después de <i>be</i>: <span class="en">My parents have a modern kitchen.</span> <span class="en">Their kitchen is modern.</span></p></div>`
});

/* ---------- 6B Ideas clave y contracciones ---------- */
U.pages.push({
  id: 'u6-escucha', lesson: '6B', skill: 'Escucha', title: 'Identificar las ideas clave',
  html: `
<p class="lead">En 6B escuchas un programa sobre casas poco comunes (SB p.50–51). La destreza es encontrar las <b>ideas clave</b>: lo importante que dice cada persona.</p>
<h3>Destreza: identifying key points (SB p.50)</h3>
<ol>
  <li><b>No te preocupes</b> si no entiendes cada palabra.</li>
  <li>Muchas veces la persona da un <b>ejemplo</b> de su idea clave con <span class="en">for example</span>, <span class="en">such as</span> o <i>e.g.</i> (por ejemplo).</li>
  <li>Fíjate en las <b>palabras fuertes</b>: la gente acentúa las ideas más importantes.</li>
</ol>
<ul class="ex-list stress">
  <li><span class="en">My <b>house</b> is <b>really</b> <b>old</b>. For example, the <b>kitchen</b> is from <b>1920</b>.</span><span class="es">Idea clave: la casa es muy vieja. Lo demás es el ejemplo.</span></li>
</ul>

<h3>Listening builder: las contracciones (SB p.51)</h3>
<p>Al hablar, casi siempre se contraen los verbos. Si los reconoces, entiendes más rápido:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Forma completa</th><th>Así se oye</th></tr></thead>
  <tbody>
    <tr><td><span class="en">She is cooking.</span></td><td><span class="en">She's cooking.</span></td></tr>
    <tr><td><span class="en">My room is not big.</span></td><td><span class="en">My room isn't big.</span></td></tr>
    <tr><td><span class="en">We do not have a garage.</span></td><td><span class="en">We don't have a garage.</span></td></tr>
    <tr><td><span class="en">There is a sofa.</span></td><td><span class="en">There's a sofa.</span></td></tr>
    <tr><td><span class="en">My bed is next to the window.</span></td><td><span class="en">My bed's next to the window.</span></td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · 1C: ¿'s es is o es posesivo?</div>
  <p>En el ejercicio 8 del libro aparece <i>My bed's…</i> = My bed <b>is</b>. Recuerda la regla de 1C:</p>
  <p>Si después viene un sustantivo, es posesivo: <span class="en">Maria's house</span> (la casa de María).</p>
  <p>Si viene un lugar o un adjetivo, es <i>is</i>: <span class="en">Maria's in the kitchen.</span> (= Maria is).</p>
</div>

<h3>Practica: ¿cuál es la idea clave?</h3>
<p>Escucha cada audio. Busca las palabras fuertes y lo que viene antes de <i>for example</i> o <i>such as</i>.</p>
<div data-sets></div>`,
  sets: [
    { items: [
      { id: 'u6-e01', k: 'listen', instr: '¿Cómo es el apartamento? Escribe el adjetivo.', say: "My apartment is pretty small. For example, the kitchen is very small, and there's only one bedroom.", a: ['small', 'pretty small'], show: 'small', why: 'La idea clave es small. Después de for example vienen los detalles.' },
      { id: 'u6-e02', k: 'listen', instr: '¿Cómo es la casa? Escribe el adjetivo.', say: "We love our house because it's really modern. There are some new things, such as a big stove and a washing machine.", a: ['modern', 'really modern'], show: 'modern', why: 'really modern es la idea clave; such as da ejemplos.' },
      { id: 'u6-e03', k: 'listen', instr: '¿Cuál es su cuarto favorito? Escríbelo en inglés.', say: "My favorite room is the living room. There are two big sofas, and it's very light.", a: ['living room', 'the living room'], show: 'the living room', why: 'My favorite room is the living room. Lo demás describe ese cuarto.' }
    ]}
  ]
});

/* ---------- 6C Modificadores ---------- */
U.pages.push({
  id: 'u6-modificadores', lesson: '6C', skill: 'Gramática', title: 'Modificadores: <i>very, really, pretty, not very, not … at all</i>',
  html: `
<p class="lead">En 6C, Harry describe sus lugares favoritos de Nueva York (SB p.52). Para decir <b>qué tan</b> bonito, caro o famoso es algo, usa <b>modificadores</b> antes del adjetivo (SB p.53 y Grammar practice p.87).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Modificador</th><th>Qué hace</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>very</b> · <b>really</b></td><td>hace el adjetivo más fuerte: "muy"</td><td><span class="en">The cathedral is very old.</span><span class="es">La catedral es muy vieja.</span></td></tr>
    <tr><td><b>pretty</b></td><td>lo hace un poco más débil: "bastante"</td><td><span class="en">The museum is pretty interesting.</span><span class="es">El museo es bastante interesante.</span></td></tr>
    <tr><td><b>not very</b></td><td>da el significado opuesto, suave: "no muy"</td><td><span class="en">My street isn't very noisy.</span><span class="es">= Es bastante tranquila.</span></td></tr>
    <tr><td><b>not … at all</b></td><td>da el opuesto, fuerte: "nada"</td><td><span class="en">This hotel isn't expensive at all.</span><span class="es">= Es muy barato.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">pretty aquí no es "bonito"</div><p>Antes de un adjetivo, <b>pretty</b> significa "bastante": <span class="en">a pretty old building</span> = un edificio bastante viejo. Solo, como adjetivo, sí es "bonito": <span class="en">a pretty building</span>.</p></div>

<h3>Dónde van</h3>
<p>Grammar practice (SB p.87) muestra las dos posiciones. Con un sustantivo, <b>a</b> va antes del modificador:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>modificador + adjetivo</th><th>a + modificador + adjetivo + sustantivo</th></tr></thead>
  <tbody>
    <tr><td><span class="en">The park is really big.</span></td><td><span class="en">It's a really big park.</span></td></tr>
    <tr><td><span class="en">The park is pretty big.</span></td><td><span class="en">It's a pretty big park.</span></td></tr>
    <tr><td><span class="en">The park isn't very big.</span></td><td><span class="en">It's not a very big park.</span></td></tr>
    <tr><td><span class="en">The park isn't big at all.</span></td><td><span class="en">It's not a big park at all.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>It's very a big park.</span></span><span class="right">It's a very big park.</span></div>
  <div class="pair"><span class="wrong"><span>It's a park very big.</span></span><span class="right">It's a very big park.</span></div>
  <div class="pair"><span class="wrong"><span>The hotel is cheap at all.</span></span><span class="right">The hotel isn't cheap at all.</span></div>
  <p><i>at all</i> siempre va con un verbo en negativo, y al final.</p>
</div>`
});

/* ---------- 6C Pronunciación: acento de la oración ---------- */
U.pages.push({
  id: 'u6-pron-acento', lesson: '6C', skill: 'Pronunciación', title: 'Acento de la oración con modificadores',
  html: `
<p class="lead">Repaso de 1C, 3A y 4A: las palabras importantes se dicen fuerte. En SB p.53 (ejercicio 7) practicas oraciones con modificadores: el <b>modificador</b>, el <b>adjetivo</b> y el <b>sustantivo</b> van fuertes.</p>
<p>Escucha y repite. Las palabras en negrita se dicen fuerte:</p>
<ul class="ex-list stress">
  <li><span class="en">It's a <b>really</b> <b>beautiful</b> <b>square</b>.</span></li>
  <li><span class="en">The <b>market</b> is <b>very</b> <b>busy</b>.</span></li>
  <li><span class="en">The <b>museum</b> is <b>pretty</b> <b>interesting</b>.</span></li>
  <li><span class="en">This <b>hotel</b> <b>isn't</b> <b>very</b> <b>nice</b>.</span></li>
  <li><span class="en">The <b>park</b> <b>isn't</b> <b>clean</b> at <b>all</b>.</span></li>
</ul>
<div class="note tip"><div class="nt">Las palabras pequeñas van suaves</div><p><i>a, the, is, it's</i> casi desaparecen. Las negativas como <i>isn't</i> suelen sonar fuertes, como <i>can't</i> en 5C.</p></div>`
});

/* ---------- 6C Lugares de una ciudad ---------- */
U.pages.push({
  id: 'u6-ciudad', lesson: '6C', skill: 'Vocabulario', title: 'Lugares de una ciudad',
  html: `
<p class="lead">Los lugares de una ciudad están en SB p.53 (ejercicio 8) y en Vocabulary practice (SB p.102).</p>
<div class="vgrid">
  <div class="vcard"><span class="en">apartment building</span><span class="es">edificio de apartamentos</span></div>
  <div class="vcard"><span class="en">office building</span><span class="es">edificio de oficinas</span></div>
  <div class="vcard"><span class="en">skyscraper</span><span class="es">rascacielos</span></div>
  <div class="vcard"><span class="en">bridge</span><span class="es">puente</span></div>
  <div class="vcard"><span class="en">park</span><span class="es">parque</span></div>
  <div class="vcard"><span class="en">square</span><span class="es">plaza</span></div>
  <div class="vcard"><span class="en">market</span><span class="es">mercado</span></div>
  <div class="vcard"><span class="en">monument</span><span class="es">monumento</span></div>
  <div class="vcard"><span class="en">cathedral</span><span class="es">catedral</span></div>
  <div class="vcard"><span class="en">mosque</span><span class="es">mezquita</span></div>
  <div class="vcard"><span class="en">library</span><span class="es">biblioteca</span></div>
  <div class="vcard"><span class="en">theater</span><span class="es">teatro</span></div>
  <div class="vcard"><span class="en">concert hall</span><span class="es">sala de conciertos</span></div>
  <div class="vcard"><span class="en">stadium</span><span class="es">estadio</span></div>
</div>
<div class="note err"><div class="nt">library no es "librería"</div><p><b>library</b> = biblioteca. El repaso del libro la define así (SB p.57): un edificio donde puedes leer y pedir libros prestados. La tienda de libros es otra palabra: <i>bookshop</i>, como en el Workbook (WB p.157).</p></div>
<h3>Agrupados como en Vocabulary practice (SB p.102, ejercicio 2)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para…</th><th>Lugares</th></tr></thead>
  <tbody>
    <tr><td>vivir</td><td>apartment building</td></tr>
    <tr><td>divertirse</td><td>theater · concert hall · stadium</td></tr>
    <tr><td>la religión</td><td>cathedral · mosque</td></tr>
    <tr><td>edificios altos</td><td>skyscraper · office building</td></tr>
    <tr><td>estudiar en silencio</td><td>library</td></tr>
  </tbody>
</table></div>

<h3>Practica: lee sobre una ciudad</h3>
<p>Como en SB p.52 (ejercicio 3), busca qué adjetivos y modificadores usa el autor para cada lugar.</p>
<div class="reading">
  <div class="rtitle">My city</div>
  <p><span class="en">Guatemala City is the capital of Guatemala.</span> <span class="en">It's a really big city, and it's pretty noisy, but there are some very interesting places.</span> <span class="en">The Metropolitan Cathedral is next to the main square, and it's very old.</span> <span class="en">Behind the cathedral, there's the Central Market.</span> <span class="en">It's really busy, and you can buy food and clothes there.</span> <span class="en">The National Theater is a pretty famous building.</span> <span class="en">It's blue and white, and it's very modern.</span> <span class="en">The city isn't quiet at all, but I love it!</span></p>
</div>
<div class="gloss">
  <span><b>capital</b> capital</span>
  <span><b>main square</b> plaza principal</span>
  <span><b>busy</b> concurrido, lleno de gente</span>
  <span><b>famous</b> famoso</span>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Comprensión', items: [
      { id: 'u6-r1', k: 'mc', q: 'Is Guatemala City quiet?', o: ["No, it isn't quiet at all.", 'Yes, it is very quiet.', "The text doesn't say."], a: "No, it isn't quiet at all.", why: 'El texto dice "pretty noisy" y "isn\'t quiet at all".' },
      { id: 'u6-r2', k: 'mc', q: 'Where is the Central Market?', o: ['Behind the cathedral.', 'In front of the theater.', 'Next to the park.'], a: 'Behind the cathedral.', why: '"Behind the cathedral, there\'s the Central Market."' },
      { id: 'u6-r3', k: 'mc', q: 'How does the writer describe the Central Market?', o: ['really busy', 'very old', 'pretty famous'], a: 'really busy', why: 'very old es la catedral y pretty famous es el teatro.' },
      { id: 'u6-r4', k: 'mc', q: 'What is the National Theater like?', o: ['Very modern.', 'Very old.', 'Very small.'], a: 'Very modern.', why: '"It\'s blue and white, and it\'s very modern."' }
    ]}
  ]
});

/* ---------- 6D Oraciones temáticas ---------- */
U.pages.push({
  id: 'u6-topic', lesson: '6D', skill: 'Escritura', title: 'Oraciones temáticas',
  html: `
<p class="lead">En 6D lees una descripción de Lisboa, en Portugal (SB p.54). El cuadro Skill (SB p.55) enseña a organizar un texto en párrafos con <b>oraciones temáticas</b> (<i>topic sentences</i>).</p>
<div class="note imp"><div class="nt">La regla</div>
  <p><b>1.</b> Cada párrafo tiene <b>un solo tema</b>.</p>
  <p><b>2.</b> La <b>primera oración</b> del párrafo presenta ese tema: es la oración temática.</p>
  <p><b>3.</b> Las demás oraciones dan detalles sobre ese tema.</p>
</div>
<p>El ejemplo del libro: en el primer párrafo sobre Lisboa, la oración temática es <span class="en">Lisbon's the capital city of Portugal.</span> Después vienen los detalles: dónde está y cuántas personas viven ahí.</p>
<h3>Un párrafo con su oración temática</h3>
<p>En color: <span class="hl-oc">la oración temática</span>.</p>
<div class="reading">
  <p><span class="en"><span class="hl-oc">There are lots of places to eat in my neighborhood.</span></span> <span class="en">There's a pretty cheap café next to the park.</span> <span class="en">Across from the market, there's a very good pizza restaurant.</span> <span class="en">And on Sundays, the market has delicious food.</span></p>
</div>
<div class="note tip"><div class="nt">Cómo saber si funciona</div><p>Lee solo las oraciones temáticas de un texto. Si con eso entiendes de qué habla cada párrafo, están bien escritas.</p></div>

<h3>Practica: elige la oración temática</h3>
<div data-sets></div>`,
  sets: [
    { note: 'Elige la mejor primera oración para cada párrafo.', items: [
      { id: 'u6-t01', k: 'mc', q: '"___ There\'s a café near the park, and the market has good, cheap food."', o: ['There are lots of places to eat in my town.', 'My town is in the mountains.', 'The best time to visit is in November.'], a: 'There are lots of places to eat in my town.', why: 'Todo el párrafo habla de dónde comer.' },
      { id: 'u6-t02', k: 'mc', q: '"___ About 46,000 people live there, and it\'s near three volcanoes."', o: ['Antigua is a small city in Guatemala.', 'There are lots of places to go out.', 'If you want to go on a day trip, go to the lake.'], a: 'Antigua is a small city in Guatemala.', why: 'El párrafo da información geográfica: la oración temática presenta la ciudad.' },
      { id: 'u6-t03', k: 'mc', q: '"___ It\'s usually sunny and dry, and it doesn\'t rain very much."', o: ['November to April is a great time to visit.', 'The market is very busy.', 'There are wonderful views from the hill.'], a: 'November to April is a great time to visit.', why: 'El párrafo habla del clima, es decir, de cuándo visitar.' }
    ]}
  ]
});

/* ---------- 6D Describir lugares ---------- */
U.pages.push({
  id: 'u6-describir', lesson: '6D', skill: 'Escritura', title: 'Describir tu ciudad',
  html: `
<p class="lead">El Text builder de 6D (SB p.55) te da las frases para describir un lugar y recomendar qué hacer ahí.</p>
<h3>Ubicación y geografía</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Guatemala City is the capital city of Guatemala.</span></td><td>… es la capital de …</td></tr>
    <tr><td><span class="en">Brasília is in the middle of the country.</span></td><td>… está en el centro del país.</td></tr>
    <tr><td><span class="en">London is on the River Thames.</span></td><td>… está a orillas del río …</td></tr>
    <tr><td><span class="en">Lima is next to the ocean.</span></td><td>… está junto al mar.</td></tr>
    <tr><td><span class="en">About 46,000 people live in Antigua.</span></td><td>Unas … personas viven en …</td></tr>
  </tbody>
</table></div>
<h3>Recomendar lugares</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Frase</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">There are wonderful views of the city from the hill.</span></td><td>Hay vistas maravillosas de … desde …</td></tr>
    <tr><td><span class="en">If you want to go on a day trip, go to the lake.</span></td><td>Si quieres hacer un paseo de un día, ve a …</td></tr>
    <tr><td><span class="en">The market is a good place for shopping.</span></td><td>… es un buen lugar para …</td></tr>
    <tr><td><span class="en">Walking is a great way to see the city.</span></td><td>… es una gran forma de …</td></tr>
    <tr><td><span class="en">There are lots of places to eat.</span></td><td>Hay muchos lugares para …</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · 5C</div><p>Para recomendar también sirve <b>can</b> de posibilidad: <span class="en">You can visit the cathedral.</span> <span class="en">You can buy food at the market.</span></p></div>

<h3>La estructura (SB p.55, ejercicio 6)</h3>
<ol>
  <li><b>Párrafo 1:</b> ubicación y población.</li>
  <li><b>Párrafo 2:</b> una zona interesante para visitar.</li>
  <li><b>Párrafo 3:</b> un lugar cercano para un paseo de un día.</li>
  <li><b>Párrafo 4:</b> buenas zonas para salir (restaurantes, tiendas).</li>
  <li><b>Párrafo 5:</b> la mejor época para visitar.</li>
</ol>

<h3>Descripción modelo</h3>
<p>Toca cada párrafo para escucharlo. En color: <span class="hl-oc">oraciones temáticas</span> y <span class="hl-cn">frases del Text builder</span>.</p>
<div class="reading paras">
  <div class="rtitle">Antigua Guatemala</div>
  <p><span class="en" data-n="1"><span class="hl-oc">Antigua Guatemala is a small city in the mountains of Guatemala.</span> It's about 40 kilometers from Guatemala City, and it's near three volcanoes: Agua, Fuego, and Acatenango. <span class="hl-cn">About 46,000 people live there.</span></span><span class="en" data-n="2"><span class="hl-oc">The center of Antigua is really beautiful.</span> There are old churches, colorful houses, and narrow streets. The Santa Catalina Arch <span class="hl-cn">is a good place for</span> taking photos. <span class="hl-cn">There are wonderful views of</span> the city <span class="hl-cn">from</span> Cerro de la Cruz.</span><span class="en" data-n="3"><span class="hl-oc">There are some great places near Antigua.</span> <span class="hl-cn">If you want to go on a day trip, go to</span> Pacaya Volcano. Walking <span class="hl-cn">is a great way to</span> see the volcano and the mountains.</span><span class="en" data-n="4"><span class="hl-oc">Antigua is a good city for eating and going out.</span> <span class="hl-cn">There are lots of places to</span> eat near Central Park, and the coffee is really good. The market is pretty busy, but it isn't expensive at all.</span><span class="en" data-n="5"><span class="hl-oc">November to April is a great time to visit.</span> It's usually sunny and dry. It's warm in the afternoon, but it's pretty cold at night in December and January.</span></p>
</div>
<div class="gloss">
  <span><b>volcano</b> volcán</span>
  <span><b>arch</b> arco</span>
  <span><b>views</b> vistas</span>
  <span><b>day trip</b> paseo de un día</span>
  <span><b>colorful</b> de colores</span>
  <span><b>dry</b> seco</span>
</div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'u6-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos en una sola tabla.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">6A</span><span class="lt"><b>Tu salón de clases</b><span>Escribe un párrafo que describa qué hay en tu salón. Usa there is / there are y preposiciones.</span></span><span class="lp">SB p.49</span></div>
  <div class="lesson"><span class="lc">6B</span><span class="lt"><b>Una casa</b><span>Escribe un párrafo sobre tu casa o la casa de otra persona. Usa los adjetivos de 6B.</span></span><span class="lp">SB p.51</span></div>
  <div class="lesson"><span class="lc">6C</span><span class="lt"><b>Edificios de tu ciudad</b><span>Elige tres o cuatro edificios interesantes y descríbelos para una página web de viajes. Usa modificadores.</span></span><span class="lp">SB p.53</span></div>
  <div class="lesson"><span class="lc">6D</span><span class="lt"><b>Tu zona favorita</b><span>Escribe sobre tu zona favorita de tu ciudad: ¿por qué te gusta? ¿Qué puedes hacer ahí?</span></span><span class="lp">SB p.55</span></div>
</div>

<h3>Verbos nuevos de la Unidad 6</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>he / she / it</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">move</span></td><td>moves</td><td>mover</td></tr>
    <tr><td><span class="en">create</span></td><td>creates</td><td>crear</td></tr>
    <tr><td><span class="en">cover</span></td><td>covers</td><td>cubrir</td></tr>
    <tr><td><span class="en">keep</span></td><td>keeps</td><td>guardar</td></tr>
    <tr><td><span class="en">carry</span></td><td>carries</td><td>cargar, llevar</td></tr>
    <tr><td><span class="en">borrow</span></td><td>borrows</td><td>pedir prestado</td></tr>
    <tr><td><span class="en">relax</span></td><td>relaxes</td><td>relajarse</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · 2A</div><p><i>carry → carries</i> (consonante + y cambia a <b>ies</b>) y <i>relax → relaxes</i> (después de x va <b>es</b>), con las reglas de ortografía de 2A.</p></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u6-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: there is / there are, preposiciones y modificadores',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. there is / there are con some, any y no', items: [
      { id: 'u6-g01', k: 'mc', q: '___ a big mirror in the bathroom.', o: ["There's", 'There are', 'It has'], a: "There's", why: 'Un solo espejo (singular): There\'s.' },
      { id: 'u6-g02', k: 'mc', q: '___ two bedrooms in my apartment.', o: ['There are', "There's", 'Have'], a: 'There are', why: 'Dos dormitorios (plural): There are.' },
      { id: 'u6-g03', k: 'mc', q: 'There are ___ shelves in the kitchen.', o: ['some', 'any', 'a'], a: 'some', why: 'Afirmativo en plural: some.' },
      { id: 'u6-g04', k: 'mc', q: "There aren't ___ chairs in the living room.", o: ['any', 'some', 'a'], a: 'any', why: 'Negativo en plural: any.' },
      { id: 'u6-g05', k: 'mc', q: 'Are there ___ cabinets in the kitchen?', o: ['any', 'some', 'a'], a: 'any', why: 'Pregunta en plural: any.' },
      { id: 'u6-g06', k: 'blank', q: '___ there a washing machine in the apartment?', a: ['Is'], why: 'Singular: Is there…?' },
      { id: 'u6-g07', k: 'mc', instr: '¿Cuál es correcta?', o: ["There's no balcony.", "There's not balcony.", "There isn't no balcony."], a: "There's no balcony.", why: 'no + sustantivo, con el verbo en afirmativo: There\'s no balcony.' },
      { id: 'u6-g08', k: 'mc', q: "There are no stairs. = There ___ any stairs.", o: ["aren't", 'are', "isn't"], a: "aren't", why: 'are no = aren\'t any.' },
      { id: 'u6-g09', k: 'mc', instr: '"Hay una mesa en la cocina."', o: ["There's a table in the kitchen.", 'Has a table in the kitchen.', 'Is a table in the kitchen.'], a: "There's a table in the kitchen.", why: 'hay = there is / there are. En inglés siempre necesitas there.' },
      { id: 'u6-g10', k: 'mc', instr: '¿Cuál es correcta, según el libro?', o: ["There're some cabinets.", 'There are some cabinets.'], a: 'There are some cabinets.', why: 'El cuadro Look! (SB p.49): there are no se contrae.' },
      { id: 'u6-g11', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Is there a desk in your bedroom? (Sí)', a: ['Yes, there is'], show: 'Yes, there is.', why: 'Yes, there is. En la respuesta corta afirmativa no se contrae.' },
      { id: 'u6-g12', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Are there any shelves in the living room? (No)', a: ["No, there aren't", 'No, there are not'], show: "No, there aren't.", why: 'Plural: No, there aren\'t.' },
      { id: 'u6-g13', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'there / any / armchairs / are', a: ['Are there any armchairs'], show: 'Are there any armchairs?', why: 'Are + there + any + plural.' },
      { id: 'u6-g14', k: 'write', instr: 'Corrige la oración:', q: 'There is two bathrooms in the house.', a: ['There are two bathrooms in the house'], show: 'There are two bathrooms in the house.', why: 'Dos baños (plural): There are.' },
      { id: 'u6-g15', k: 'write', instr: 'Corrige la oración:', q: 'Are there some chairs in the kitchen?', a: ['Are there any chairs in the kitchen'], show: 'Are there any chairs in the kitchen?', why: 'En preguntas en plural: any.' }
    ]},
    { title: 'B. Preposiciones de lugar', items: [
      { id: 'u6-g16', k: 'mc', q: 'The cat is ___ the bed. (debajo)', o: ['under', 'on', 'behind'], a: 'under', why: 'debajo de = under.' },
      { id: 'u6-g17', k: 'mc', q: 'The bathroom is ___ the two bedrooms.', o: ['between', 'next to', 'under'], a: 'between', why: 'Entre dos cosas: between.' },
      { id: 'u6-g18', k: 'mc', q: 'Our photos are ___ the wall.', o: ['on', 'in', 'under'], a: 'on', why: 'Sobre una superficie (la pared): on.' },
      { id: 'u6-g19', k: 'mc', q: 'My brother is ___ the backyard.', o: ['in', 'on', 'under'], a: 'in', why: 'Dentro de un lugar: in the backyard.' },
      { id: 'u6-g20', k: 'mc', q: 'The bank is ___ the school, on the other side of the street.', o: ['across from', 'in front of', 'under'], a: 'across from', why: 'Al otro lado de la calle, frente a frente: across from.' },
      { id: 'u6-g21', k: 'mc', q: "There's a small yard ___ the house, and a big backyard behind it.", o: ['in front of', 'between', 'under'], a: 'in front of', why: 'Delante de la casa: in front of. Detrás: behind.' },
      { id: 'u6-g22', k: 'blank', q: 'The lamp is ___ to the bed. (al lado)', a: ['next'], why: 'al lado de = next to.' }
    ]},
    { title: 'C. Modificadores', items: [
      { id: 'u6-g23', k: 'mc', q: '"The museum is pretty interesting." Quiere decir que el museo es…', o: ['bastante interesante', 'bonito e interesante', 'nada interesante'], a: 'bastante interesante', why: 'pretty + adjetivo = bastante. Aquí pretty no es "bonito".' },
      { id: 'u6-g24', k: 'mc', q: '"My street isn\'t very noisy." Quiere decir que la calle es…', o: ['bastante tranquila', 'muy ruidosa', 'nada tranquila'], a: 'bastante tranquila', why: 'not very noisy = pretty quiet: el opuesto, suave.' },
      { id: 'u6-g25', k: 'mc', instr: '¿Cuál es correcta?', o: ["It's a really beautiful house.", "It's a beautiful really house.", "It's a house really beautiful."], a: "It's a really beautiful house.", why: 'a + modificador + adjetivo + sustantivo.' },
      { id: 'u6-g26', k: 'mc', instr: '¿Cuál es correcta?', o: ["This café isn't expensive at all.", 'This café is expensive at all.', "This café isn't at all."], a: "This café isn't expensive at all.", why: 'not … at all: verbo en negativo y at all al final.' },
      { id: 'u6-g27', k: 'write', instr: 'Reescribe empezando con This is a:', q: 'This hotel is really nice.', a: ['This is a really nice hotel'], show: 'This is a really nice hotel.', why: 'a + really + adjetivo + sustantivo.' },
      { id: 'u6-g28', k: 'write', instr: "Reescribe empezando con It's not a:", q: "The park isn't very big.", a: ["It's not a very big park", 'It is not a very big park'], show: "It's not a very big park.", why: 'not + a + very + adjetivo + sustantivo.' },
      { id: 'u6-g29', k: 'write', instr: 'Pon el modificador en su lugar:', q: 'The cathedral is old. (pretty)', a: ['The cathedral is pretty old', "The cathedral's pretty old"], show: 'The cathedral is pretty old.', why: 'El modificador va antes del adjetivo.' },
      { id: 'u6-g30', k: 'write', instr: 'Pon el modificador en su lugar:', q: 'This street is noisy. (not … at all)', a: ["This street isn't noisy at all", 'This street is not noisy at all', "This street's not noisy at all"], show: "This street isn't noisy at all.", why: 'Verbo en negativo y at all al final.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario y destrezas ---------- */
U.pages.push({
  id: 'u6-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: casa, adjetivos, ciudad y escritura',
  html: `<p class="lead">Vocabulario de la unidad, contracciones y frases para describir lugares.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Cuartos y muebles', items: [
      { id: 'u6-v01', k: 'write', instr: 'Traduce al inglés:', q: 'cocina', a: ['kitchen', 'a kitchen', 'the kitchen'], why: 'cocina = kitchen.' },
      { id: 'u6-v02', k: 'write', instr: 'Traduce al inglés:', q: 'sala', a: ['living room', 'a living room', 'the living room'], why: 'sala = living room.' },
      { id: 'u6-v03', k: 'write', instr: 'Traduce al inglés:', q: 'espejo', a: ['mirror', 'a mirror'], why: 'espejo = mirror.' },
      { id: 'u6-v04', k: 'mc', q: 'You cook food on a ___.', o: ['stove', 'sofa', 'closet'], a: 'stove', why: 'estufa = stove.' },
      { id: 'u6-v05', k: 'mc', q: 'I keep my clothes in the ___.', o: ['closet', 'stove', 'sink'], a: 'closet', why: 'La ropa se guarda en el closet.' },
      { id: 'u6-v06', k: 'mc', q: 'There are a lot of old boxes in the ___, under the house.', o: ['basement', 'balcony', 'study'], a: 'basement', why: 'Debajo de la casa: basement (sótano).' },
      { id: 'u6-v07', k: 'mc', q: 'One shelf, two ___.', o: ['shelves', 'shelfs', 'shelfes'], a: 'shelves', why: 'shelf → shelves: la f cambia a ves.' }
    ]},
    { title: 'B. Adjetivos opuestos', items: [
      { id: 'u6-v08', k: 'write', instr: 'Escribe el opuesto:', q: 'clean', a: ['dirty'], why: 'clean ↔ dirty.' },
      { id: 'u6-v09', k: 'write', instr: 'Escribe el opuesto:', q: 'narrow', a: ['wide'], why: 'narrow ↔ wide.' },
      { id: 'u6-v10', k: 'write', instr: 'Escribe el opuesto:', q: 'heavy', a: ['light'], why: 'heavy ↔ light.' },
      { id: 'u6-v11', k: 'write', instr: 'Escribe el opuesto:', q: 'noisy', a: ['quiet'], why: 'noisy ↔ quiet.' },
      { id: 'u6-v12', k: 'write', instr: 'Escribe el opuesto:', q: 'modern', a: ['traditional'], why: 'El par del libro: modern ↔ traditional.' },
      { id: 'u6-v13', k: 'mc', q: 'This sofa is really ___. I love watching movies on it.', o: ['comfortable', 'uncomfortable', 'dirty'], a: 'comfortable', why: 'Te encanta ver películas ahí: es cómodo.' }
    ]},
    { title: 'C. Lugares de una ciudad', items: [
      { id: 'u6-v14', k: 'write', instr: 'Traduce al inglés:', q: 'biblioteca', a: ['library', 'a library', 'the library'], why: 'biblioteca = library. No es "librería".' },
      { id: 'u6-v15', k: 'write', instr: 'Traduce al inglés:', q: 'rascacielos', a: ['skyscraper', 'a skyscraper'], why: 'rascacielos = skyscraper.' },
      { id: 'u6-v16', k: 'write', instr: 'Traduce al inglés:', q: 'puente', a: ['bridge', 'a bridge'], why: 'puente = bridge.' },
      { id: 'u6-v17', k: 'mc', q: 'We watch soccer games at the ___.', o: ['stadium', 'mosque', 'library'], a: 'stadium', why: 'Partidos: stadium (estadio).' },
      { id: 'u6-v18', k: 'mc', q: 'A cathedral and a ___ are religious buildings.', o: ['mosque', 'market', 'theater'], a: 'mosque', why: 'Edificios religiosos: cathedral y mosque.' },
      { id: 'u6-v19', k: 'mc', q: 'People live in an ___.', o: ['apartment building', 'office building', 'concert hall'], a: 'apartment building', why: 'Para vivir: apartment building.' }
    ]},
    { title: 'D. Contracciones', items: [
      { id: 'u6-v20', k: 'mc', q: '"My bed\'s next to the window." Aquí bed\'s significa…', o: ['bed is', 'bed has', 'of the bed'], a: 'bed is', why: 'Después viene un lugar: \'s = is.' },
      { id: 'u6-v21', k: 'mc', q: '"Maria\'s house is very modern." Aquí Maria\'s significa…', o: ['la casa de María', 'María es', 'María está'], a: 'la casa de María', why: 'Después viene un sustantivo (house): es posesivo, como en 1C.' },
      { id: 'u6-v22', k: 'mc', q: '"We don\'t have a garage." La forma completa es…', o: ['We do not have a garage.', 'We does not have a garage.', 'We are not have a garage.'], a: 'We do not have a garage.', why: "don't = do not." }
    ]},
    { title: 'E. Describir lugares', items: [
      { id: 'u6-v23', k: 'mc', q: 'The square is a good place ___ taking photos.', o: ['for', 'to', 'of'], a: 'for', why: 'Text builder: … is a good place for …' },
      { id: 'u6-v24', k: 'mc', q: '___ you want to go on a day trip, go to the lake.', o: ['If', 'But', 'Or'], a: 'If', why: 'Text builder: If you want to go on a day trip, go to …' },
      { id: 'u6-v25', k: 'mc', q: 'There are wonderful views of the city ___ the hill.', o: ['from', 'in', 'between'], a: 'from', why: 'Text builder: There are wonderful views of … from …' },
      { id: 'u6-v26', k: 'mc', q: 'Walking is a great way ___ see the city.', o: ['to', 'for', 'of'], a: 'to', why: 'Text builder: … is a great way to + verbo.' },
      { id: 'u6-v27', k: 'listen', instr: '¿Desde dónde hay vistas maravillosas? Escribe el lugar en inglés.', say: 'There are wonderful views of the city from the bridge.', a: ['the bridge', 'bridge'], show: 'the bridge', why: 'views of the city from the bridge: desde el puente.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 6A ---------- */
U.pages.push({
 "id": "u6-ewb-6a",
 "lesson": "eWorkbook",
 "skill": "6A · Language",
 "title": "Como en tu eWorkbook: 6A",
 "html": "<p class=\"lead\">Las mismas actividades de tu plataforma (<i>Level 1 eWorkbook</i>, Unit 6), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Esta unidad aún no la has hecho en la plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: mi cuarto",
   "note": "Como en la plataforma: completa la descripción con las palabras del cuadro.",
   "bank": [
    "are",
    "Are there",
    "any",
    "is",
    "some",
    "There",
    "There are",
    "There's"
   ],
   "items": [
    {
     "id": "u6-ew001",
     "k": "drop",
     "q": "This is my bedroom. ___ a big window next to my bed.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "There's",
     "why": "Una cosa: There's."
    },
    {
     "id": "u6-ew002",
     "k": "drop",
     "q": "___ two shelves on the wall.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "There are",
     "why": "Dos cosas: There are."
    },
    {
     "id": "u6-ew003",
     "k": "drop",
     "q": "There are ___ books on the shelves.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "some",
     "why": "Afirmativo plural: some."
    },
    {
     "id": "u6-ew004",
     "k": "drop",
     "q": "There aren't ___ pictures on the walls.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "any",
     "why": "Negativo: any."
    },
    {
     "id": "u6-ew005",
     "k": "drop",
     "q": "___ any chairs? Yes, there is one.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "Are there",
     "why": "Pregunta plural: Are there…?"
    },
    {
     "id": "u6-ew006",
     "k": "drop",
     "q": "There ___ a lamp on the desk.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "is",
     "why": "Una cosa: There is."
    },
    {
     "id": "u6-ew007",
     "k": "drop",
     "q": "___ is a small desk across from the bed.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "There",
     "why": "There is…"
    },
    {
     "id": "u6-ew008",
     "k": "drop",
     "q": "My clothes ___ in the closet.",
     "o": [
      "are",
      "Are there",
      "any",
      "is",
      "some",
      "There",
      "There are",
      "There's"
     ],
     "a": "are",
     "why": "my clothes → are."
    }
   ]
  },
  {
   "title": "2 · Grammar: ¿qué preposición NO es correcta?",
   "note": "Como en la plataforma: dos opciones son posibles; elige la que NO es correcta.",
   "items": [
    {
     "id": "u6-ew009",
     "k": "mc",
     "q": "The cat is ___ the sofa.",
     "o": [
      "on",
      "under",
      "between"
     ],
     "a": "between",
     "why": "between necesita dos cosas."
    },
    {
     "id": "u6-ew010",
     "k": "mc",
     "q": "The lamp is ___ the bed.",
     "o": [
      "next to",
      "in",
      "behind"
     ],
     "a": "in",
     "why": "Una lámpara no está dentro de la cama."
    },
    {
     "id": "u6-ew011",
     "k": "mc",
     "q": "The car is ___ the house.",
     "o": [
      "in front of",
      "behind",
      "on"
     ],
     "a": "on",
     "why": "El carro no está encima de la casa."
    },
    {
     "id": "u6-ew012",
     "k": "mc",
     "q": "The bank is ___ the park.",
     "o": [
      "across from",
      "near",
      "under"
     ],
     "a": "under",
     "why": "Un banco no está debajo de un parque."
    },
    {
     "id": "u6-ew013",
     "k": "mc",
     "q": "My shoes are ___ the bed.",
     "o": [
      "under",
      "between",
      "next to"
     ],
     "a": "between",
     "why": "between necesita dos cosas."
    },
    {
     "id": "u6-ew014",
     "k": "mc",
     "q": "The picture is ___ the wall.",
     "o": [
      "on",
      "under",
      "in front of"
     ],
     "a": "under",
     "why": "Un cuadro va en la pared."
    },
    {
     "id": "u6-ew015",
     "k": "mc",
     "q": "The store is ___ the bank and the café.",
     "o": [
      "between",
      "next to",
      "on"
     ],
     "a": "on",
     "why": "between … and…"
    },
    {
     "id": "u6-ew016",
     "k": "mc",
     "q": "The keys are ___ the drawer.",
     "o": [
      "in",
      "on",
      "across from"
     ],
     "a": "across from",
     "why": "across from es para lugares."
    },
    {
     "id": "u6-ew017",
     "k": "mc",
     "q": "The boy is ___ the door.",
     "o": [
      "in front of",
      "behind",
      "between"
     ],
     "a": "between",
     "why": "between necesita dos cosas."
    },
    {
     "id": "u6-ew018",
     "k": "mc",
     "q": "My desk is ___ the window.",
     "o": [
      "next to",
      "near",
      "in"
     ],
     "a": "in",
     "why": "Un escritorio no está dentro de la ventana."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: there's y there are",
   "note": "En la plataforma grabas tu voz. Aquí escucha: ¿there's o there are? Después repite.",
   "items": [
    {
     "id": "u6-ew019",
     "k": "mc",
     "keepOrder": true,
     "say": "There's a park near my house.",
     "q": "___ a park near my house.",
     "o": [
      "There's",
      "There are"
     ],
     "a": "There's",
     "why": "Una cosa."
    },
    {
     "id": "u6-ew020",
     "k": "mc",
     "keepOrder": true,
     "say": "There are two bathrooms.",
     "q": "___ two bathrooms.",
     "o": [
      "There's",
      "There are"
     ],
     "a": "There are",
     "why": "Se une: \"there-rare\"."
    },
    {
     "id": "u6-ew021",
     "k": "mc",
     "keepOrder": true,
     "say": "There are some chairs in the kitchen.",
     "q": "___ some chairs in the kitchen.",
     "o": [
      "There's",
      "There are"
     ],
     "a": "There are",
     "why": "Plural."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: ordena las letras",
   "note": "Como en la plataforma: ordena las letras para escribir el cuarto o mueble.",
   "items": [
    {
     "id": "u6-ew022",
     "k": "blank",
     "q": "My clothes are in the (STOCLE) ___.",
     "a": [
      "closet"
     ],
     "why": "closet = clóset."
    },
    {
     "id": "u6-ew023",
     "k": "blank",
     "q": "We watch TV in the (GLIVIN MORO) ___.",
     "a": [
      "living room"
     ],
     "why": "living room = sala."
    },
    {
     "id": "u6-ew024",
     "k": "blank",
     "q": "I sit in my (RACHAMIR) ___ to read.",
     "a": [
      "armchair"
     ],
     "why": "armchair = sillón."
    },
    {
     "id": "u6-ew025",
     "k": "blank",
     "q": "The old toys are in the (MENTBASE) ___.",
     "a": [
      "basement"
     ],
     "why": "basement = sótano."
    },
    {
     "id": "u6-ew026",
     "k": "blank",
     "q": "My mom is cooking in the (CHITKEN) ___.",
     "a": [
      "kitchen"
     ],
     "why": "kitchen = cocina."
    },
    {
     "id": "u6-ew027",
     "k": "blank",
     "q": "We play soccer in the (DRAYBACK) ___.",
     "a": [
      "backyard"
     ],
     "why": "backyard = patio trasero."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: las definiciones",
   "note": "Como en la plataforma: escribe la palabra. La primera letra ya está.",
   "items": [
    {
     "id": "u6-ew028",
     "k": "blank",
     "q": "You look at your face in this. m___",
     "a": [
      "irror",
      "mirror"
     ],
     "show": "mirror",
     "why": "mirror = espejo."
    },
    {
     "id": "u6-ew029",
     "k": "blank",
     "q": "You keep food cold in this. r___",
     "a": [
      "efrigerator",
      "refrigerator"
     ],
     "show": "refrigerator",
     "why": "refrigerator = refrigerador."
    },
    {
     "id": "u6-ew030",
     "k": "blank",
     "q": "You sleep in this. b___",
     "a": [
      "ed",
      "bed"
     ],
     "show": "bed",
     "why": "bed = cama."
    },
    {
     "id": "u6-ew031",
     "k": "blank",
     "q": "You sit on this with your family to watch TV. s___",
     "a": [
      "ofa",
      "sofa"
     ],
     "show": "sofa",
     "why": "sofa = sofá."
    },
    {
     "id": "u6-ew032",
     "k": "blank",
     "q": "You put books on this. sh___",
     "a": [
      "elf",
      "shelf"
     ],
     "show": "shelf",
     "why": "shelf = estante."
    },
    {
     "id": "u6-ew033",
     "k": "blank",
     "q": "You cook on this. st___",
     "a": [
      "ove",
      "stove"
     ],
     "show": "stove",
     "why": "stove = estufa."
    },
    {
     "id": "u6-ew034",
     "k": "blank",
     "q": "You take a shower in this room. b___",
     "a": [
      "athroom",
      "bathroom"
     ],
     "show": "bathroom",
     "why": "bathroom = baño."
    },
    {
     "id": "u6-ew035",
     "k": "blank",
     "q": "You eat dinner in this room. d___ room",
     "a": [
      "ining",
      "dining"
     ],
     "show": "dining",
     "why": "dining room = comedor."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 6B ---------- */
U.pages.push({
 "id": "u6-ewb-6b",
 "lesson": "eWorkbook",
 "skill": "6B · Skills",
 "title": "Como en tu eWorkbook: 6B",
 "html": "<p class=\"lead\">Un programa de TV visita una casa junto al lago. Escucha los puntos clave.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: los puntos clave",
   "note": "Como en la plataforma: escucha y marca los puntos clave de los que hablan.",
   "audio": {
    "label": "TV show: Amazing homes",
    "say": [
     "Welcome to Amazing Homes! Today we're in a small house next to Lake Atitlán.",
     "It's made of wood and stone. From the living room, you can see the lake and the volcanoes.",
     "The house has one bedroom upstairs and a small kitchen.",
     "The furniture is old and traditional, but it's very comfortable.",
     "The colors are great: the kitchen is green, and the bedroom is orange.",
     "It's a small house, but it's perfect for two people."
    ]
   },
   "items": [
    {
     "id": "u6-ew036",
     "k": "check",
     "q": "What do they talk about?",
     "o": [
      "the furniture",
      "the colors of the rooms",
      "the backyard",
      "the size of the house",
      "the neighbors"
     ],
     "a": [
      "the furniture",
      "the colors of the rooms",
      "the size of the house"
     ],
     "why": "No hablan del patio ni de los vecinos."
    }
   ]
  },
  {
   "title": "2 · Listening: completa",
   "note": "Como en la plataforma: escucha otra vez y completa.",
   "items": [
    {
     "id": "u6-ew037",
     "k": "blank",
     "q": "The house is next to Lake ___.",
     "a": [
      "Atitlán",
      "Atitlan"
     ],
     "show": "Atitlán",
     "why": "\"next to Lake Atitlán\"."
    },
    {
     "id": "u6-ew038",
     "k": "blank",
     "q": "The house is made of wood and ___.",
     "a": [
      "stone"
     ],
     "why": "\"wood and stone\"."
    },
    {
     "id": "u6-ew039",
     "k": "blank",
     "q": "From the living room, you can see the lake and the ___.",
     "a": [
      "volcanoes"
     ],
     "why": "\"the lake and the volcanoes\"."
    },
    {
     "id": "u6-ew040",
     "k": "blank",
     "q": "The house has one ___ upstairs.",
     "a": [
      "bedroom"
     ],
     "why": "\"one bedroom upstairs\"."
    },
    {
     "id": "u6-ew041",
     "k": "blank",
     "q": "The furniture is old and ___.",
     "a": [
      "traditional"
     ],
     "why": "\"old and traditional\"."
    },
    {
     "id": "u6-ew042",
     "k": "blank",
     "q": "The furniture is very ___. (cómodo)",
     "a": [
      "comfortable"
     ],
     "why": "\"very comfortable\"."
    },
    {
     "id": "u6-ew043",
     "k": "blank",
     "q": "The kitchen is ___.",
     "a": [
      "green"
     ],
     "why": "\"the kitchen is green\"."
    },
    {
     "id": "u6-ew044",
     "k": "blank",
     "q": "It's perfect for ___ people.",
     "a": [
      "two",
      "2"
     ],
     "show": "two",
     "why": "\"perfect for two people\"."
    }
   ]
  },
  {
   "title": "3 · Listening: las contracciones",
   "note": "Como en la plataforma: escribe la forma completa o la contracción de las palabras indicadas.",
   "items": [
    {
     "id": "u6-ew045",
     "k": "write",
     "instr": "Escribe la forma completa:",
     "q": "She's at home. (She's)",
     "a": [
      "She is"
     ],
     "show": "She is.",
     "why": "She's = She is."
    },
    {
     "id": "u6-ew046",
     "k": "write",
     "instr": "Escribe la contracción:",
     "q": "There is a lamp on the desk. (There is)",
     "a": [
      "There's"
     ],
     "show": "There's.",
     "why": "There is = There's."
    },
    {
     "id": "u6-ew047",
     "k": "write",
     "instr": "Escribe la forma completa:",
     "q": "They're very nice. (They're)",
     "a": [
      "They are"
     ],
     "show": "They are.",
     "why": "They're = They are."
    },
    {
     "id": "u6-ew048",
     "k": "write",
     "instr": "Escribe la forma completa:",
     "q": "The house isn't big. (isn't)",
     "a": [
      "is not"
     ],
     "show": "is not.",
     "why": "isn't = is not."
    },
    {
     "id": "u6-ew049",
     "k": "write",
     "instr": "Escribe la contracción:",
     "q": "I am in the kitchen. (I am)",
     "a": [
      "I'm"
     ],
     "show": "I'm.",
     "why": "I am = I'm."
    },
    {
     "id": "u6-ew050",
     "k": "write",
     "instr": "¿Es contracción? Si es posesivo, escríbelo igual:",
     "q": "Ana's bedroom is blue. (Ana's)",
     "a": [
      "Ana's"
     ],
     "show": "Ana's.",
     "why": "Aquí 's es posesivo: no se cambia."
    },
    {
     "id": "u6-ew051",
     "k": "write",
     "instr": "Escribe la contracción:",
     "q": "We are not at home. (are not)",
     "a": [
      "aren't"
     ],
     "show": "aren't.",
     "why": "are not = aren't."
    },
    {
     "id": "u6-ew052",
     "k": "write",
     "instr": "Escribe la forma completa:",
     "q": "It's a modern house. (It's)",
     "a": [
      "It is"
     ],
     "show": "It is.",
     "why": "It's = It is."
    }
   ]
  },
  {
   "title": "4 · Listening: los opuestos",
   "note": "Como en la plataforma: une los opuestos.",
   "items": [
    {
     "id": "u6-ew053",
     "k": "match",
     "pairs": [
      [
       "clean",
       "dirty"
      ],
      [
       "cheap",
       "expensive"
      ],
      [
       "heavy",
       "light"
      ]
     ],
     "why": "Pares de opuestos."
    },
    {
     "id": "u6-ew054",
     "k": "match",
     "pairs": [
      [
       "narrow",
       "wide"
      ],
      [
       "noisy",
       "quiet"
      ]
     ],
     "why": "Pares de opuestos."
    },
    {
     "id": "u6-ew055",
     "k": "match",
     "pairs": [
      [
       "comfortable",
       "uncomfortable"
      ],
      [
       "modern",
       "traditional"
      ]
     ],
     "why": "Pares de opuestos."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 6C ---------- */
U.pages.push({
 "id": "u6-ewb-6c",
 "lesson": "eWorkbook",
 "skill": "6C · Language",
 "title": "Como en tu eWorkbook: 6C",
 "html": "<p class=\"lead\">Los modificadores y los lugares de una ciudad, como en tu plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: elige la opción correcta",
   "note": "Como en la plataforma: elige el modificador correcto.",
   "items": [
    {
     "id": "u6-ew056",
     "k": "mc",
     "q": "I love your house! It's ___ beautiful.",
     "o": [
      "really",
      "not very",
      "not at all"
     ],
     "a": "really",
     "why": "Muy positivo: really."
    },
    {
     "id": "u6-ew057",
     "k": "mc",
     "q": "I don't like this shirt. It's ___ nice.",
     "o": [
      "not very",
      "really",
      "pretty"
     ],
     "a": "not very",
     "why": "Negativo suave: not very."
    },
    {
     "id": "u6-ew058",
     "k": "mc",
     "q": "The museum is ___ interesting. I go every month.",
     "o": [
      "very",
      "not at all",
      "not very"
     ],
     "a": "very",
     "why": "Positivo: very."
    },
    {
     "id": "u6-ew059",
     "k": "mc",
     "q": "This sofa isn't comfortable ___.",
     "o": [
      "at all",
      "very",
      "pretty"
     ],
     "a": "at all",
     "why": "not … at all."
    },
    {
     "id": "u6-ew060",
     "k": "mc",
     "q": "Xela is ___ cold in December. Bring a coat!",
     "o": [
      "pretty",
      "not at all",
      "not very"
     ],
     "a": "pretty",
     "why": "pretty = bastante."
    },
    {
     "id": "u6-ew061",
     "k": "mc",
     "q": "The hotel isn't ___ expensive. It's OK.",
     "o": [
      "very",
      "really",
      "pretty"
     ],
     "a": "very",
     "why": "not very."
    },
    {
     "id": "u6-ew062",
     "k": "mc",
     "q": "The market is ___ noisy. I can't hear you!",
     "o": [
      "really",
      "not very",
      "not at all"
     ],
     "a": "really",
     "why": "Muy: really."
    },
    {
     "id": "u6-ew063",
     "k": "mc",
     "q": "The park is ___ big, but it's nice.",
     "o": [
      "not very",
      "at all",
      "really not"
     ],
     "a": "not very",
     "why": "not very + adjetivo."
    }
   ]
  },
  {
   "title": "2 · Grammar: ordena las palabras",
   "note": "Como en la plataforma: toca las palabras en orden.",
   "items": [
    {
     "id": "u6-ew064",
     "k": "order",
     "w": [
      "It's",
      "not",
      "very",
      "sunny",
      "today",
      "."
     ],
     "why": "not very + adjetivo."
    },
    {
     "id": "u6-ew065",
     "k": "order",
     "w": [
      "Pedro",
      "is",
      "a",
      "pretty",
      "good",
      "student",
      "."
     ],
     "why": "a + pretty + adjetivo + sustantivo."
    },
    {
     "id": "u6-ew066",
     "k": "order",
     "w": [
      "The",
      "city",
      "is",
      "really",
      "beautiful",
      "."
     ],
     "why": "really + adjetivo."
    },
    {
     "id": "u6-ew067",
     "k": "order",
     "w": [
      "My",
      "apartment",
      "isn't",
      "big",
      "at all",
      "."
     ],
     "why": "isn't + adjetivo + at all."
    },
    {
     "id": "u6-ew068",
     "k": "order",
     "w": [
      "This",
      "is",
      "a",
      "very",
      "old",
      "church",
      "."
     ],
     "why": "a + very + adjetivo + sustantivo."
    },
    {
     "id": "u6-ew069",
     "k": "order",
     "w": [
      "The",
      "food",
      "isn't",
      "very",
      "good",
      "."
     ],
     "why": "isn't very + adjetivo."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: el acento de la oración",
   "note": "En la plataforma subrayas las palabras con acento. Aquí escucha y elige el grupo con acento. Después repite.",
   "items": [
    {
     "id": "u6-ew070",
     "k": "mc",
     "say": "It's not very big.",
     "q": "It's not very big.",
     "o": [
      "not · big",
      "it's · very",
      "very · it"
     ],
     "a": "not · big",
     "why": "not y el adjetivo."
    },
    {
     "id": "u6-ew071",
     "k": "mc",
     "say": "Her house is really nice.",
     "q": "Her house is really nice.",
     "o": [
      "house · really · nice",
      "her · is",
      "is · her · house"
     ],
     "a": "house · really · nice",
     "why": "really y nice."
    },
    {
     "id": "u6-ew072",
     "k": "mc",
     "say": "The park is pretty quiet.",
     "q": "The park is pretty quiet.",
     "o": [
      "park · pretty · quiet",
      "the · is",
      "is · the"
     ],
     "a": "park · pretty · quiet",
     "why": "Sustantivo, modificador y adjetivo."
    },
    {
     "id": "u6-ew073",
     "k": "mc",
     "say": "It isn't noisy at all.",
     "q": "It isn't noisy at all.",
     "o": [
      "noisy · all",
      "it · isn't",
      "at · it"
     ],
     "a": "noisy · all",
     "why": "\"NOISY at ALL\"."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: lugares de la ciudad",
   "note": "Como en la plataforma: ordena las letras para escribir el lugar.",
   "items": [
    {
     "id": "u6-ew074",
     "k": "blank",
     "q": "KRAP → ___",
     "a": [
      "park"
     ],
     "why": "park = parque."
    },
    {
     "id": "u6-ew075",
     "k": "blank",
     "q": "BRARYLI → ___",
     "a": [
      "library"
     ],
     "why": "library = biblioteca."
    },
    {
     "id": "u6-ew076",
     "k": "blank",
     "q": "DUMASTI → ___",
     "a": [
      "stadium"
     ],
     "why": "stadium = estadio."
    },
    {
     "id": "u6-ew077",
     "k": "blank",
     "q": "RETEATH → ___",
     "a": [
      "theater"
     ],
     "why": "theater = teatro."
    },
    {
     "id": "u6-ew078",
     "k": "blank",
     "q": "KETRAM → ___",
     "a": [
      "market"
     ],
     "why": "market = mercado."
    },
    {
     "id": "u6-ew079",
     "k": "blank",
     "q": "GRIDBE → ___",
     "a": [
      "bridge"
     ],
     "why": "bridge = puente."
    },
    {
     "id": "u6-ew080",
     "k": "blank",
     "q": "QUERAS → ___",
     "a": [
      "square"
     ],
     "why": "square = plaza."
    },
    {
     "id": "u6-ew081",
     "k": "blank",
     "q": "DRATHECAL → ___",
     "a": [
      "cathedral"
     ],
     "why": "cathedral = catedral."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: completa las palabras",
   "note": "Como en la plataforma: completa. La primera letra ya está.",
   "items": [
    {
     "id": "u6-ew082",
     "k": "blank",
     "q": "My mom buys fruit at the m___ every morning.",
     "a": [
      "arket",
      "market"
     ],
     "show": "market",
     "why": "market."
    },
    {
     "id": "u6-ew083",
     "k": "blank",
     "q": "There are many tall s___ in Zone 10.",
     "a": [
      "kyscrapers",
      "skyscrapers"
     ],
     "show": "skyscrapers",
     "why": "skyscrapers = rascacielos."
    },
    {
     "id": "u6-ew084",
     "k": "blank",
     "q": "We watch soccer games at the s___.",
     "a": [
      "tadium",
      "stadium"
     ],
     "show": "stadium",
     "why": "stadium."
    },
    {
     "id": "u6-ew085",
     "k": "blank",
     "q": "I borrow books from the l___.",
     "a": [
      "ibrary",
      "library"
     ],
     "show": "library",
     "why": "library = biblioteca."
    },
    {
     "id": "u6-ew086",
     "k": "blank",
     "q": "People sit and talk in the main s___ of the town.",
     "a": [
      "quare",
      "square"
     ],
     "show": "square",
     "why": "square = plaza."
    },
    {
     "id": "u6-ew087",
     "k": "blank",
     "q": "My uncle works in an o___ building.",
     "a": [
      "ffice",
      "office"
     ],
     "show": "office",
     "why": "office building."
    },
    {
     "id": "u6-ew088",
     "k": "blank",
     "q": "There's a concert at the c___ hall tonight.",
     "a": [
      "oncert",
      "concert"
     ],
     "show": "concert",
     "why": "concert hall."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 6D ---------- */
U.pages.push({
 "id": "u6-ewb-6d",
 "lesson": "eWorkbook",
 "skill": "6D · Skills",
 "title": "Como en tu eWorkbook: 6D",
 "html": "<p class=\"lead\">Un texto sobre Quetzaltenango. A cada párrafo le falta su oración temática (topic sentence).</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">Quetzaltenango</div>\n  <p><span class=\"en\" data-n=\"A\">(1) ___ It's in the west of the country, in the mountains. A lot of people call it Xela.</span><span class=\"en\" data-n=\"B\">(2) ___ In the dry season, the days are sunny, but the nights are very cold.</span><span class=\"en\" data-n=\"C\">(3) ___ You can visit the central park, the cathedral, and some old buildings.</span><span class=\"en\" data-n=\"D\">(4) ___ There are many language schools, and students come from all over the world.</span><span class=\"en\" data-n=\"E\">(5) ___ You can go to the hot springs or walk up a volcano.</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Writing: las oraciones temáticas",
   "note": "Como en la plataforma: elige la oración temática de cada párrafo.",
   "items": [
    {
     "id": "u6-ew089",
     "k": "mc",
     "q": "Paragraph A (1)",
     "o": [
      "Quetzaltenango is the second city of Guatemala.",
      "The weather in Xela is pretty cold.",
      "The center of the city is very beautiful.",
      "Xela is a great place to study Spanish.",
      "There are fun things to do near the city."
     ],
     "a": "Quetzaltenango is the second city of Guatemala.",
     "why": "Presenta la ciudad."
    },
    {
     "id": "u6-ew090",
     "k": "mc",
     "q": "Paragraph B (2)",
     "o": [
      "Quetzaltenango is the second city of Guatemala.",
      "The weather in Xela is pretty cold.",
      "The center of the city is very beautiful.",
      "Xela is a great place to study Spanish.",
      "There are fun things to do near the city."
     ],
     "a": "The weather in Xela is pretty cold.",
     "why": "Habla del clima."
    },
    {
     "id": "u6-ew091",
     "k": "mc",
     "q": "Paragraph C (3)",
     "o": [
      "Quetzaltenango is the second city of Guatemala.",
      "The weather in Xela is pretty cold.",
      "The center of the city is very beautiful.",
      "Xela is a great place to study Spanish.",
      "There are fun things to do near the city."
     ],
     "a": "The center of the city is very beautiful.",
     "why": "Habla del centro."
    },
    {
     "id": "u6-ew092",
     "k": "mc",
     "q": "Paragraph D (4)",
     "o": [
      "Quetzaltenango is the second city of Guatemala.",
      "The weather in Xela is pretty cold.",
      "The center of the city is very beautiful.",
      "Xela is a great place to study Spanish.",
      "There are fun things to do near the city."
     ],
     "a": "Xela is a great place to study Spanish.",
     "why": "Escuelas de idiomas."
    },
    {
     "id": "u6-ew093",
     "k": "mc",
     "q": "Paragraph E (5)",
     "o": [
      "Quetzaltenango is the second city of Guatemala.",
      "The weather in Xela is pretty cold.",
      "The center of the city is very beautiful.",
      "Xela is a great place to study Spanish.",
      "There are fun things to do near the city."
     ],
     "a": "There are fun things to do near the city.",
     "why": "Cosas que hacer cerca."
    }
   ]
  },
  {
   "title": "2 · Writing: completa",
   "note": "Como en la plataforma: completa cada oración sobre Antigua con una palabra.",
   "items": [
    {
     "id": "u6-ew094",
     "k": "blank",
     "q": "Antigua is a very ___ city. It's more than 400 years old.",
     "a": [
      "old"
     ],
     "why": "Muy antigua."
    },
    {
     "id": "u6-ew095",
     "k": "blank",
     "q": "It ___ near three volcanoes.",
     "a": [
      "is",
      "'s"
     ],
     "show": "is",
     "why": "It is near…"
    },
    {
     "id": "u6-ew096",
     "k": "blank",
     "q": "There ___ many old churches.",
     "a": [
      "are"
     ],
     "why": "There are + plural."
    },
    {
     "id": "u6-ew097",
     "k": "blank",
     "q": "The streets are ___ and narrow. (de piedra: viejas, tradicionales)",
     "a": [
      "traditional",
      "old"
     ],
     "show": "traditional",
     "why": "traditional streets."
    },
    {
     "id": "u6-ew098",
     "k": "blank",
     "q": "Many tourists ___ the city every year.",
     "a": [
      "visit"
     ],
     "why": "visit = visitar."
    },
    {
     "id": "u6-ew099",
     "k": "blank",
     "q": "It's a ___ place to take photos. (genial)",
     "a": [
      "great",
      "beautiful",
      "good",
      "nice"
     ],
     "show": "great",
     "why": "great place."
    }
   ]
  },
  {
   "title": "3 · Writing: tu ciudad",
   "note": "En la plataforma escribes sobre una ciudad que conoces. Aquí elige la mejor oración temática; después escribe tu texto en tu cuaderno.",
   "items": [
    {
     "id": "u6-ew100",
     "k": "mc",
     "q": "Para empezar un párrafo sobre la comida:",
     "o": [
      "The food in my city is fantastic.",
      "I eat tortillas.",
      "It is very."
     ],
     "a": "The food in my city is fantastic.",
     "why": "Presenta el tema del párrafo."
    },
    {
     "id": "u6-ew101",
     "k": "mc",
     "q": "Para empezar un párrafo sobre los lugares:",
     "o": [
      "There are many interesting places to visit.",
      "The museum.",
      "I go."
     ],
     "a": "There are many interesting places to visit.",
     "why": "Presenta el tema."
    },
    {
     "id": "u6-ew102",
     "k": "mc",
     "q": "Para empezar un párrafo sobre el clima:",
     "o": [
      "The weather is warm all year.",
      "Yesterday rain.",
      "Is sunny."
     ],
     "a": "The weather is warm all year.",
     "why": "Presenta el tema."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 6 ---------- */
U.pages.push({
 "id": "u6-ewb-rev",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 6",
 "title": "Como en tu eWorkbook: Review 6",
 "html": "<p class=\"lead\">Un podcast visita una casa poco común. Las tres actividades usan el mismo audio.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: ¿qué tiene de raro?",
   "note": "Como en la plataforma: escucha y elige.",
   "audio": {
    "label": "Podcast: An unusual house",
    "say": [
     "Today we're visiting Sara and Mario. They live in Guatemala City, and their house is very unusual: it's made of plastic bottles!",
     "There are six thousand bottles in the walls.",
     "The house has a kitchen, a living room, two bedrooms, and a bathroom.",
     "Mario says: It's cheap, and it's good for the planet.",
     "Sara loves the house because it's cool in the hot season."
    ]
   },
   "items": [
    {
     "id": "u6-ew103",
     "k": "mc",
     "q": "What is unusual about the house?",
     "o": [
      "It's made of plastic bottles.",
      "There is no furniture.",
      "It's very dirty."
     ],
     "a": "It's made of plastic bottles.",
     "why": "\"it's made of plastic bottles!\""
    }
   ]
  },
  {
   "title": "2 · Listening: ¿verdadero o falso?",
   "note": "Como en la plataforma: escucha otra vez y elige.",
   "items": [
    {
     "id": "u6-ew104",
     "k": "mc",
     "keepOrder": true,
     "q": "Sara and Mario live in the country.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Viven en la Ciudad de Guatemala."
    },
    {
     "id": "u6-ew105",
     "k": "mc",
     "keepOrder": true,
     "q": "There are bottles in the walls.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"bottles in the walls\"."
    },
    {
     "id": "u6-ew106",
     "k": "mc",
     "keepOrder": true,
     "q": "There are six hundred bottles.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Hay seis mil."
    },
    {
     "id": "u6-ew107",
     "k": "mc",
     "keepOrder": true,
     "q": "The house has two bedrooms.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"two bedrooms\"."
    },
    {
     "id": "u6-ew108",
     "k": "mc",
     "keepOrder": true,
     "q": "The house has two bathrooms.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Tiene un baño."
    },
    {
     "id": "u6-ew109",
     "k": "mc",
     "keepOrder": true,
     "q": "Mario thinks the house is expensive.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "\"It's cheap\"."
    },
    {
     "id": "u6-ew110",
     "k": "mc",
     "keepOrder": true,
     "q": "Sara likes the house.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"Sara loves the house\"."
    },
    {
     "id": "u6-ew111",
     "k": "mc",
     "keepOrder": true,
     "q": "The house is hot in the hot season.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "\"it's cool in the hot season\"."
    }
   ]
  },
  {
   "title": "3 · Listening: las partes de la casa",
   "note": "Como en la plataforma: escucha otra vez y marca las partes de la casa que mencionan.",
   "items": [
    {
     "id": "u6-ew112",
     "k": "check",
     "q": "Which rooms do they mention? (1)",
     "o": [
      "kitchen",
      "dining room",
      "bedroom",
      "backyard"
     ],
     "a": [
      "kitchen",
      "bedroom"
     ],
     "why": "No mencionan comedor ni patio."
    },
    {
     "id": "u6-ew113",
     "k": "check",
     "q": "Which rooms do they mention? (2)",
     "o": [
      "living room",
      "bathroom",
      "hall",
      "basement"
     ],
     "a": [
      "living room",
      "bathroom"
     ],
     "why": "No mencionan pasillo ni sótano."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 6 (lectura) ---------- */
U.pages.push({
 "id": "u6-ewb-rev-r",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 6",
 "title": "Como en tu eWorkbook: Review 6 (lectura)",
 "html": "<p class=\"lead\">Un blog sobre un fin de semana en Antigua.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">A weekend in Antigua</div>\n  <p><span class=\"en\" data-n=\"1\">Antigua is a beautiful old city near three volcanoes. The streets are narrow and traditional, and the buildings are yellow, red, and blue.</span><span class=\"en\" data-n=\"2\">Don't miss the central park. There's a famous fountain, and people sit there and talk. Across from the park, there's a big cathedral.</span><span class=\"en\" data-n=\"3\">For food, go to the market. It's noisy, but the fruit is cheap and delicious.</span><span class=\"en\" data-n=\"4\">In the evening, walk up to the hill above the city. You can see the volcanoes and all the city lights. It's really beautiful!</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: ¿qué párrafo?",
   "note": "En la plataforma pones las fotos con su párrafo. Aquí elige el párrafo de cada foto.",
   "items": [
    {
     "id": "u6-ew114",
     "k": "mc",
     "keepOrder": true,
     "q": "A photo of fruit at the market",
     "o": [
      "1",
      "2",
      "3",
      "4"
     ],
     "a": "3",
     "why": "Párrafo 3."
    },
    {
     "id": "u6-ew115",
     "k": "mc",
     "keepOrder": true,
     "q": "A photo of colorful old buildings",
     "o": [
      "1",
      "2",
      "3",
      "4"
     ],
     "a": "1",
     "why": "Párrafo 1."
    },
    {
     "id": "u6-ew116",
     "k": "mc",
     "keepOrder": true,
     "q": "A photo of the city at night",
     "o": [
      "1",
      "2",
      "3",
      "4"
     ],
     "a": "4",
     "why": "Párrafo 4."
    },
    {
     "id": "u6-ew117",
     "k": "mc",
     "keepOrder": true,
     "q": "A photo of a fountain",
     "o": [
      "1",
      "2",
      "3",
      "4"
     ],
     "a": "2",
     "why": "Párrafo 2."
    }
   ]
  },
  {
   "title": "2 · Reading: elige la opción correcta",
   "note": "Como en la plataforma: completa según el blog.",
   "items": [
    {
     "id": "u6-ew118",
     "k": "mc",
     "q": "Antigua is near ___",
     "o": [
      "three volcanoes.",
      "the beach.",
      "a big lake."
     ],
     "a": "three volcanoes.",
     "why": "Párrafo 1."
    },
    {
     "id": "u6-ew119",
     "k": "mc",
     "q": "The streets in Antigua are ___",
     "o": [
      "narrow.",
      "wide.",
      "modern."
     ],
     "a": "narrow.",
     "why": "Párrafo 1."
    },
    {
     "id": "u6-ew120",
     "k": "mc",
     "q": "In the central park, there's a ___",
     "o": [
      "fountain.",
      "market.",
      "stadium."
     ],
     "a": "fountain.",
     "why": "Párrafo 2."
    },
    {
     "id": "u6-ew121",
     "k": "mc",
     "q": "The cathedral is ___ the park.",
     "o": [
      "across from",
      "behind",
      "in"
     ],
     "a": "across from",
     "why": "Párrafo 2."
    },
    {
     "id": "u6-ew122",
     "k": "mc",
     "q": "The market is ___",
     "o": [
      "noisy.",
      "quiet.",
      "expensive."
     ],
     "a": "noisy.",
     "why": "Párrafo 3."
    },
    {
     "id": "u6-ew123",
     "k": "mc",
     "q": "From the hill, you can see ___",
     "o": [
      "the volcanoes.",
      "the sea.",
      "the stadium."
     ],
     "a": "the volcanoes.",
     "why": "Párrafo 4."
    }
   ]
  }
 ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u6-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>. Al terminar esta unidad toca el repaso de las unidades 5 y 6 (SB p.56–57). SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.48 · 6A</td><td>1, 2, 3</td><td>cuartos y muebles; leer sobre el microapartamento</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.101 · Vocabulary practice</td><td>6A: 1, 2</td><td>cuartos y muebles</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.49 · 6A</td><td>4A, 4B, 6B</td><td>there is / there are; las reglas de some y any; preposiciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.86 · Grammar practice</td><td>1, 2, 3</td><td>there is / there are, some, any y preposiciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.50 · 6B</td><td>1, 2</td><td>adjetivos comunes; describir casas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.101 · Vocabulary practice</td><td>6B: 1, 2</td><td>adjetivos opuestos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.51 · 6B</td><td>8A</td><td>completar con contracciones (Listening builder)</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.52 · 6C</td><td>2B, 3, 4</td><td>leer sobre Nueva York; adjetivos y modificadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.53 · 6C</td><td>5, 6, 8</td><td>reescribir con This is; la opinión de John sobre el hotel; lugares</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.87 · Grammar practice</td><td>1, 2, 3</td><td>modificadores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.102 · Vocabulary practice</td><td>1, 2, 3</td><td>lugares de una ciudad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.54–55 · 6D</td><td>2, 3, 4A, 4B, 5, 6</td><td>la descripción de Lisboa; oraciones temáticas; Text builder; tu descripción</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.56–57</td><td>Review and Practice 5 y 6</td><td>repaso de las dos unidades</td><td><span class="prio p1">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.152 · 6A</td><td>1, 2, 3, 4</td><td>there is / there are, preposiciones, cuartos y muebles</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.153 · 6B</td><td>3, 4</td><td>contracciones; pares de adjetivos opuestos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.154 · 6C</td><td>1, 2, 3, 4</td><td>modificadores y lugares de una ciudad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.155 · 6D</td><td>1, 2, 3</td><td>oraciones temáticas; describir una ciudad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.172 · Writing practice</td><td>1, 2, 3</td><td>oraciones temáticas de un texto sobre compras en París; frases para describir lugares; tu texto sobre dónde comprar</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.156–157</td><td>Review and Practice 6</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 6.4, 6.5, 6.6, 6.9, 6.10, 6.13, 6.16…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.111 y p.117: 6A y 6C): son en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
</ul>
<div class="note tip"><div class="nt">Tu examen de las unidades 5 y 6</div><p>En SB p.57 hay un cuadro Personal Best con una pregunta de cada lección (5A a 6D). Respóndelo completo sin mirar: si puedes, estás listo para la Unidad 7.</p></div>`
});

/* ---------- Repaso de las unidades 5 y 6 ---------- */
U.pages.push({
  id: 'u6-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 5 y 6',
  html: `
<p class="lead">El repaso del libro para las unidades 5 y 6 está en SB p.56–57. Aquí tienes ejercicios propios que mezclan las dos unidades, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.57)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Gramática', items: [
      { id: 'u6-rp01', k: 'mc', q: 'I usually work in Xela, but this week ___ in Antigua.', o: ["I'm working", 'I work', 'I working'], a: "I'm working", why: 'Lo normal en presente simple; lo de esta semana en continuo (5A).' },
      { id: 'u6-rp02', k: 'mc', q: 'My mother ___ speak three languages.', o: ['can', 'can to', 'cans'], a: 'can', why: 'can + verbo base, igual con todas las personas (5C).' },
      { id: 'u6-rp03', k: 'mc', q: "Sorry, I ___ come tonight.", o: ["can't", "don't", 'am not'], a: "can't", why: "No poder = can't (5C)." },
      { id: 'u6-rp04', k: 'mc', q: '___ three bedrooms in our house.', o: ['There are', "There's", "They're"], a: 'There are', why: 'Plural: There are (6A).' },
      { id: 'u6-rp05', k: 'mc', q: '___ a good market near here?', o: ['Is there', "There's", 'Is it'], a: 'Is there', why: 'Pregunta en singular: Is there…? (6A).' },
      { id: 'u6-rp06', k: 'mc', q: 'The bank is ___ the pharmacy and the café.', o: ['between', 'behind', 'under'], a: 'between', why: 'Entre dos cosas: between (6A).' },
      { id: 'u6-rp07', k: 'mc', q: 'Our books are ___ the shelves.', o: ['on', 'in', 'at'], a: 'on', why: 'Sobre una superficie: on (6A).' },
      { id: 'u6-rp08', k: 'blank', q: 'Look! It ___ (rain).', a: ['is raining', "'s raining"], why: 'Look! = está pasando ahora: presente continuo (5A).' },
      { id: 'u6-rp09', k: 'write', instr: 'Pon el modificador en su lugar:', q: 'The museum is interesting. (really)', a: ['The museum is really interesting', "The museum's really interesting"], show: 'The museum is really interesting.', why: 'El modificador va antes del adjetivo (6C).' },
      { id: 'u6-rp10', k: 'write', instr: 'Escribe en negativo:', q: 'She can drive.', a: ["She can't drive", 'She cannot drive'], show: "She can't drive.", why: "can't + verbo base (5C)." }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'u6-rp11', k: 'mc', q: 'kitchen · bedroom · sofa · bathroom', o: ['sofa', 'kitchen', 'bedroom', 'bathroom'], a: 'sofa', why: 'sofa es un mueble; los demás son cuartos (6A).' },
      { id: 'u6-rp12', k: 'mc', q: 'boots · sandals · sneakers · belt', o: ['belt', 'boots', 'sandals', 'sneakers'], a: 'belt', why: 'belt no se pone en los pies (5A).' },
      { id: 'u6-rp13', k: 'mc', q: 'knit · sew · bake · shorts', o: ['shorts', 'knit', 'sew', 'bake'], a: 'shorts', why: 'shorts es ropa; los demás son pasatiempos (5C).' },
      { id: 'u6-rp14', k: 'mc', q: 'first · third · fifth · five', o: ['five', 'first', 'third', 'fifth'], a: 'five', why: 'five es un número normal; los demás son ordinales (5A).' },
      { id: 'u6-rp15', k: 'mc', q: 'stadium · theater · cathedral · armchair', o: ['armchair', 'stadium', 'theater', 'cathedral'], a: 'armchair', why: 'armchair es un mueble; los demás son lugares de una ciudad (6C).' },
      { id: 'u6-rp16', k: 'mc', q: 'Lo opuesto de wide es…', o: ['narrow', 'light', 'dirty'], a: 'narrow', why: 'wide ↔ narrow (6B).' }
    ]}
  ],
  checklist: [
    '5A · Describo lo que llevo puesto hoy.',
    '5A · Nombro otras cinco prendas de ropa.',
    '5C · Nombro tres pasatiempos con play.',
    '5C · Escribo tres cosas que sé hacer bien.',
    '5C · Escribo tres cosas que no se pueden hacer en la universidad o en el trabajo.',
    '5D · Digo tres frases para comprar ropa.',
    '6A · Nombro cinco cuartos de una casa.',
    '6A · Escribo cuatro oraciones sobre mi casa con there\'s, there\'s no, there are y there are no.',
    '6B · Digo cuatro pares de adjetivos opuestos.',
    '6C · Nombro cuatro adjetivos para describir ciudades.',
    '6C · Escribo una oración con pretty o really.',
    '6D · Escribo tres oraciones para describir mi ciudad.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u6-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Cuartos</b></td><td>kitchen · living room · bedroom · bathroom · dining room · garage · basement</td></tr>
    <tr><td><b>Muebles</b></td><td>bed · sofa · armchair · desk · shelves · closet · cabinet · mirror · stove</td></tr>
    <tr><td><b>there is / are</b></td><td>There's a desk. · There are some chairs. · There's no garage. · There aren't any shelves.</td></tr>
    <tr><td><b>Preguntas</b></td><td>Is there a balcony? Yes, there is. · Are there any cabinets? No, there aren't.</td></tr>
    <tr><td><b>Preposiciones</b></td><td>in · on · under · next to · between · behind · in front of · across from</td></tr>
    <tr><td><b>Opuestos</b></td><td>cheap / expensive · clean / dirty · narrow / wide · quiet / noisy · heavy / light</td></tr>
    <tr><td><b>Modificadores</b></td><td>very / really · pretty · not very · not … at all</td></tr>
    <tr><td><b>Con sustantivo</b></td><td>It's a <b>really</b> big park. · It's not a big park <b>at all</b>.</td></tr>
    <tr><td><b>Ciudad</b></td><td>square · market · bridge · skyscraper · library · stadium · theater · cathedral</td></tr>
    <tr><td><b>Escribir</b></td><td>Una oración temática al inicio de cada párrafo. · If you want to go on a day trip, go to…</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Antes de seguir, haz el repaso de las unidades 5 y 6 (SB p.56–57). Según el índice del libro, la Unidad 7, <i>Food and drink</i>, trae los sustantivos contables e incontables con <i>some / any</i>, <i>how much / how many</i>, <i>a lot of, a few, a little</i>, la comida y la bebida, y cómo pedir en un restaurante.</p>
<button class="cta next-unit" type="button" data-goto="u7-inicio">Ir a la Unidad 7</button>`,
  checklist: [
    'Nombro los cuartos de una casa y los muebles de cada uno.',
    'Distingo closet y cabinet, y sé que el plural de shelf es shelves.',
    'Uso there\'s para una cosa y there are para varias.',
    'Uso some en afirmativo y any en negativo y en preguntas.',
    'Digo que algo no hay con there\'s no o there aren\'t any.',
    'Pregunto Is there…? y Are there any…? y respondo corto.',
    'Digo dónde están las cosas con las ocho preposiciones de lugar.',
    'Distingo in front of y across from.',
    'Conozco los siete pares de adjetivos opuestos de 6B.',
    'Escucho buscando la idea clave y reconozco las contracciones.',
    'Uso very, really, pretty, not very y not … at all en el orden correcto.',
    'Nombro los lugares de una ciudad y sé que library es biblioteca.',
    'Empiezo cada párrafo con una oración temática.',
    'Describo mi ciudad con las frases del Text builder.'
  ]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
