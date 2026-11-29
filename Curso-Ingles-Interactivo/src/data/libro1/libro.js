/* =========================================================
   Libro 1 · páginas de introducción
   (La portada, la página de título y el índice los arma src/components/paginacion.js.)
   Para agregar una unidad nueva: crea src/data/libro1/unidadN.js
   copiando la estructura de unidad2.js y agrégala en index.html
   junto a las otras unidades (antes de src/core).
   ========================================================= */
window.BIBLIOTECA.libro('1').intro.push({
  id: 'como-usar',
  title: 'Cómo usar este libro',
  skill: 'Guía',
  html: `
<p class="lead">Cada unidad sigue el orden de tu libro: cuatro lecciones (A, B, C, D) explicadas en español, con ejemplos que puedes escuchar, ejercicios y una guía de qué hacer en tu libro físico.</p>

<h3>Pasar las páginas</h3>
<ul>
  <li>Usa los botones <b>Anterior</b> y <b>Siguiente</b> de abajo, o toca la <b>esquina inferior</b> de la página.</li>
  <li>En la computadora también funcionan la <b>rueda del ratón</b> y las flechas <b>←</b> y <b>→</b> del teclado.</li>
  <li>En el celular, desliza el dedo hacia la izquierda o la derecha.</li>
  <li>El botón <b>Índice</b> te lleva a cualquier sección. <b>Biblioteca</b> te regresa al estante.</li>
  <li>Abajo, en <b>Ir a la página</b>, escribe un número y presiona <b>Enter</b> para saltar a esa página.</li>
</ul>

<h3>Marcar tu libro</h3>
<p>A la izquierda tienes una barra de herramientas (en el celular está abajo). Toca una herramienta para ver sus opciones.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Herramienta</th><th>Para qué sirve</th></tr></thead>
  <tbody>
    <tr><td><b>Seleccionar</b></td><td>Usar el libro normal. También eliges un post-it, un texto o una figura para moverlo, cambiar su tamaño o quitarlo.</td></tr>
    <tr><td><b>Lápiz</b></td><td>Escribir o tachar con el ratón. Eliges el color y el grosor.</td></tr>
    <tr><td><b>Marcador</b></td><td>Resaltar palabras con cualquier color, con punta delgada o gruesa.</td></tr>
    <tr><td><b>Borrador</b></td><td>Borra lo que hiciste con el lápiz o el marcador.</td></tr>
    <tr><td><b>Figuras</b></td><td>Círculos y cuadrados. Puedes cambiar su ancho, alto, color y grosor.</td></tr>
    <tr><td><b>Post-its</b></td><td>Tres colores, cuadrados o rectangulares. Arrástralos a la página y escribe dentro.</td></tr>
    <tr><td><b>Texto</b></td><td>Dibuja un marco y escribe con el teclado.</td></tr>
    <tr><td><b>Deshacer</b> · <b>Rehacer</b> · <b>Borrar</b></td><td>Corrige errores o borra las marcas de las páginas abiertas o de todo el libro.</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Atajos</div><p>Mantén <b>Shift</b> para hacer líneas rectas, círculos redondos o cuadrados exactos. <b>Ctrl + Z</b> deshace, <b>Ctrl + Y</b> rehace y <b>Supr</b> quita lo que tengas elegido.</p></div>
<div class="note imp"><div class="nt">Tus marcas se guardan solas</div><p>Se guardan en este navegador. Si abres el libro en otro navegador o borras los datos de navegación, no aparecerán.</p></div>

<h3>Escuchar el inglés</h3>
<p>Todo el texto con este estilo se puede escuchar: toca <span class="en">Hello! Nice to meet you.</span> y oirás la pronunciación. Suena mejor en <b>Microsoft Edge</b> o <b>Google Chrome</b>. En el Índice puedes elegir voz <b>normal</b> o <b>lenta</b>.</p>

<h3>Los ejercicios</h3>
<p>Se corrigen al instante. Si fallas, verás la respuesta correcta y por qué. Tu página y tus respuestas correctas se guardan en este navegador; la estrella de arriba cuenta tus aciertos.</p>

<h3>Tu hora diaria</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Minutos</th><th>Qué hacer</th></tr></thead>
  <tbody>
    <tr><td class="num">0–10</td><td>Repasa lo de ayer y escucha su vocabulario en voz alta.</td></tr>
    <tr><td class="num">10–30</td><td>Lee la explicación nueva y repite cada ejemplo.</td></tr>
    <tr><td class="num">30–45</td><td>Haz los ejercicios de este libro.</td></tr>
    <tr><td class="num">45–60</td><td>Haz los ejercicios esenciales del libro y del Workbook.</td></tr>
  </tbody>
</table></div>

<h3>Qué significa cada etiqueta</h3>
<div class="tbl-wrap"><table class="tbl">
  <tbody>
    <tr><td><span class="badge">Gramática</span></td><td>Reglas para formar oraciones.</td></tr>
    <tr><td><span class="badge">Vocabulario</span></td><td>Palabras y frases nuevas.</td></tr>
    <tr><td><span class="badge">Pronunciación</span></td><td>Cómo suena el inglés.</td></tr>
    <tr><td><span class="badge">Lectura</span> <span class="badge">Escucha</span></td><td>Estrategias para entender textos y audios.</td></tr>
    <tr><td><span class="badge">Habla</span> <span class="badge">Escritura</span></td><td>Frases para conversar y escribir.</td></tr>
    <tr><td><span class="badge">Práctica</span></td><td>Ejercicios propios con corrección automática.</td></tr>
  </tbody>
</table></div>

<h3>Como en tu eWorkbook</h3>
<p>Antes de la guía del libro, cada unidad tiene secciones <b>"Como en tu eWorkbook"</b> (A, B, C, D y Review) que siguen las actividades de tu plataforma (<i>Personal Best Level 1 eWorkbook</i>) en el mismo orden y con el mismo tipo de respuesta: elegir de una lista, escribir, ordenar fichas, unir parejas, marcar varias o escuchar un audio. Las oraciones son nuevas. Cada actividad dice tu nota en la plataforma (primer intento / último) para que sepas dónde reforzar. Hazlas aquí primero y después haz las de la plataforma.</p>

<h3>Tu libro físico</h3>
<p><b>SB</b> = Student's Book (el libro de clase). <b>WB</b> = Workbook (el cuaderno de ejercicios que viene al final del mismo PDF). Las páginas se indican así: <b>SB p.4</b>, <b>WB p.122</b>.</p>
<div class="note tip"><div class="nt">Audio del libro</div><p>Los ejercicios con número de pista (1.1, 1.3, 2.8…) necesitan el audio del libro. Si usas la plataforma digital de Personal Best, ahí lo tienes. Si no, sáltalos por ahora: aquí cada ejemplo tiene audio.</p></div>
`
});
