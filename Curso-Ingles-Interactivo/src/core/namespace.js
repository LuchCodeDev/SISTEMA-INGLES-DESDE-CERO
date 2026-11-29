/* =========================================================
   Inglés desde Cero · espacio de nombres de la aplicación
   Todos los módulos de src/core y src/components se guardan en
   window.IDC (IDC = Inglés Desde Cero). Cada archivo es una función
   que se ejecuta sola y deja lo que ofrece en IDC.<módulo>:

     IDC.estado, IDC.util, IDC.tema, IDC.voz, IDC.sonidos      (src/core)
     IDC.ejercicios, IDC.bloques, IDC.paginacion, IDC.lector,
     IDC.indice, IDC.puntaje, IDC.abrirLibro, IDC.estante,
     IDC.marcas, IDC.irAPagina                                 (src/components)

   No se usan módulos de JavaScript (import/export) ni herramientas:
   así el libro se abre con doble clic en index.html (file://).
   El orden de los <script> en index.html importa: cada módulo
   solo toma lo de los que ya se cargaron; lo de los que vienen
   después lo busca en el momento de usarlo.
   ========================================================= */
window.IDC = {
  /* estado de la pantalla que comparten varios módulos */
  ui: {
    sel: 0,             /* libro elegido en el estante (estante.js) */
    drawerOpen: false,  /* índice lateral abierto (indice.js) */
    armed: false,       /* "Reiniciar progreso" espera la confirmación (indice.js) */
    unitProg: {}        /* avance de cada unidad del libro abierto (indice.js) */
  }
};
