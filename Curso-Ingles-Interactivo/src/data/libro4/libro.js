/* =========================================================
   Libro 4 · páginas de introducción
   (La portada, la página de título y el índice los arma src/components/paginacion.js.)
   Cada unidad está en src/data/libro4/unidadN.js.
   ========================================================= */
window.BIBLIOTECA.libro('4').intro.push({
  id: 'como-usar',
  title: 'Cómo usar este libro',
  skill: 'Guía',
  html: `
<p class="lead">Este es el Libro 4: sigue a <i>Personal Best Level 4</i> (nivel B1+). Es el último libro del curso y el más avanzado: los textos son más largos, se repasa mucha gramática de los libros anteriores con más detalle y se agregan temas nuevos. Funciona igual que los otros libros: cada unidad sigue el orden de tu libro, con cuatro lecciones (A, B, C, D) explicadas en español, ejemplos que puedes escuchar, ejercicios y una guía de qué hacer en tu libro físico.</p>

<div class="note rev"><div class="nt">Lo que ya sabes</div><p>Cuando un tema ya lo viste, aparece como <b>repaso</b> con la lección donde lo aprendiste, por ejemplo <i>(Libro 3, 6C)</i> o <i>(Libro 2, 1A)</i>. Si no lo recuerdas, vuelve a esa sección desde la Biblioteca.</p></div>

<h3>Pasar las páginas</h3>
<ul>
  <li>Usa los botones <b>Anterior</b> y <b>Siguiente</b>, la <b>rueda del ratón</b> o las flechas <b>←</b> y <b>→</b>.</li>
  <li>El botón <b>Índice</b> te lleva a cualquier sección. <b>Biblioteca</b> te regresa al estante.</li>
  <li>En <b>Ir a la página</b>, escribe un número y presiona <b>Enter</b>.</li>
</ul>

<h3>Marcar tu libro</h3>
<p>Tienes las mismas herramientas de los otros libros: lápiz, marcador, borrador, figuras, post-its, texto, deshacer y rehacer. Tus marcas se guardan solas en este navegador, separadas de las de los otros libros.</p>

<h3>Escuchar el inglés</h3>
<p>Toca cualquier texto con este estilo para oírlo: <span class="en">Are you from around here?</span> En el Índice puedes elegir voz <b>normal</b> o <b>lenta</b>.</p>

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

<h3>Como en tu eWorkbook</h3>
<p>Antes de la guía del libro, cada unidad tiene secciones <b>"Como en tu eWorkbook"</b> (A, B, C, D y Review) que siguen las actividades de tu plataforma (<i>Personal Best Level 4 eWorkbook</i>) en el mismo orden y con el mismo tipo de respuesta: elegir de una lista, escribir, ordenar fichas, unir parejas, marcar varias o escuchar un audio. Las oraciones son nuevas. Hazlas aquí primero y después haz las de la plataforma.</p>
<h3>Tu libro físico</h3>
<p><b>SB</b> = Student's Book y <b>WB</b> = Workbook (al final del mismo PDF, <i>PB_Level_4</i>). Las páginas se indican así: <b>SB p.4</b>, <b>WB p.122</b>. Los ejercicios con número de pista (1.3, 1.6…) necesitan el audio de la plataforma; si no lo tienes, sáltalos: aquí cada ejemplo tiene audio.</p>
`
});
