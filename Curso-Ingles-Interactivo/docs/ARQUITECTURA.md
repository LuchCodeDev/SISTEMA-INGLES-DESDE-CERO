# Arquitectura del Curso Interactivo

El curso es un sitio web estático. Se abre con **doble clic en `index.html`**
(Edge, Chrome o Firefox). No necesita servidor, instalaciones ni compilar nada.

## Estructura

```
Curso-Ingles-Interactivo/
├── index.html                 la página: pantallas y orden de carga
├── assets/
│   └── css/                   estilos separados por módulo (se cargan en este orden)
│       ├── base.css           colores, temas claro/oscuro, tipografía
│       ├── barra-superior.css
│       ├── biblioteca.css     estante 3D
│       ├── lector.css         libro de argollas
│       ├── paginas.css        contenido de las páginas
│       ├── ejercicios.css
│       ├── paginas-especiales.css
│       ├── indice.css         índice lateral
│       ├── aviso.css          aviso flotante (toast)
│       ├── escenario.css      escala del libro, "Ir a la página"
│       ├── marcas.css         lápiz, marcador, post-its…
│       ├── herramientas.css   barra de herramientas de marcas
│       └── responsive.css     pantallas pequeñas (va al final a propósito)
├── src/
│   ├── data/                  CONTENIDO (lo único que se toca para agregar temas)
│   │   ├── biblioteca.js      catálogo de los 4 libros y sus 8 unidades
│   │   └── libro1 … libro4/   libro.js (introducción) + unidad1.js … unidad8.js
│   ├── core/                  NÚCLEO: no dibuja pantallas
│   │   ├── namespace.js       crea window.IDC (ver abajo)
│   │   ├── estado.js          progreso guardado (localStorage)
│   │   ├── util.js            íconos, crear elementos, comparar respuestas, avisos
│   │   ├── tema.js            claro / oscuro
│   │   ├── voz.js             voz en inglés del navegador
│   │   └── sonidos.js         sonidos con Web Audio
│   ├── components/            COMPONENTES: cada uno maneja una parte de la pantalla
│   │   ├── ejercicios.js      dibuja y corrige los 8 tipos de ejercicio
│   │   ├── bloques.js         convierte las unidades en bloques
│   │   ├── paginacion.js      reparte los bloques en páginas sin cortar nada
│   │   ├── lector.js          libro de dos páginas, pasar página, pestañas
│   │   ├── indice.js          índice lateral, voz, reiniciar progreso
│   │   ├── puntaje.js         ejercicios resueltos
│   │   ├── abrir-libro.js     de la biblioteca al libro y de regreso
│   │   ├── estante.js         biblioteca con los libros en 3D
│   │   ├── marcas.js          lápiz, marcador, figuras, post-its y texto
│   │   └── ir-a-pagina.js     saltar a una página por su número
│   └── main.js                ARRANQUE: eventos generales y apertura inicial
└── docs/
    └── ARQUITECTURA.md        este archivo
```

## Capas y orden de carga

`index.html` carga los scripts en cuatro capas, siempre en este orden:

1. **data**: llena `window.BIBLIOTECA` con el contenido de los libros.
2. **core**: estado, utilidades, tema, voz y sonidos.
3. **components**: las partes de la pantalla.
4. **main.js**: conecta los eventos y abre la biblioteca (o el libro del enlace `#libro-N`).

Una capa solo usa lo de las capas anteriores. Por eso el orden de los
`<script>` importa.

## Cómo se comunican los módulos

No se usan módulos de JavaScript (`import`/`export`), porque el navegador los
bloquea al abrir el archivo con doble clic (`file://`). En su lugar se usa el
**patrón módulo** con un espacio de nombres global:

```js
(function(IDC){
  'use strict';

  /* lo que usa de otros módulos (ya cargados) */
  var el = IDC.util.el, toast = IDC.util.toast;

  /* de módulos que se cargan después: se buscan en el momento de usarlas */
  function updateScores(){ return IDC.puntaje.updateScores.apply(null, arguments); }

  function algo(){ … }

  /* lo que este módulo ofrece a los demás */
  IDC.miModulo = { algo: algo };
})(window.IDC);
```

- `window.IDC` (IDC = Inglés Desde Cero) guarda un objeto por módulo:
  `IDC.estado`, `IDC.util`, `IDC.lector`, `IDC.estante`, `IDC.marcas`…
- `IDC.ui` guarda el poco estado de pantalla que comparten varios módulos:
  libro elegido en el estante (`sel`), índice abierto (`drawerOpen`), etc.
- Cada archivo empieza con **lo que usa** y termina con **lo que ofrece**.

## Datos guardados en el navegador

Estas claves de `localStorage` no cambian, así se conservan el progreso y las marcas:

| Clave | Qué guarda |
|---|---|
| `inglesDesdeCero.v2` | tema, libro elegido, voz, sonido, respuestas de cada libro |
| `inglesDesdeCero.marcas.v1` | marcas sobre las páginas (lápiz, post-its, texto…) |
| `inglesDesdeCero.libro1.v1` | versión antigua; se pasa sola a la nueva |

## Cómo agregar o cambiar contenido

Solo se toca `src/data/`. Cada unidad es un archivo así:

```js
(function(){
var U = { n: 1, title: 'You and me', es: 'Tú y yo', color: '#FF5E57',
          sb: 'p.4–11', wb: 'p.122–127', pages: [] };

U.pages.push({
  id: 'u1-be', lesson: '1A', skill: 'Gramática', title: 'El verbo be',
  html: `<p>Explicación en español…</p>`,
  sets: [{ title: 'Practica', items: [
    { id: 'u1-be-1', k: 'mc', q: 'I ___ from Guatemala.', o: ['am', 'is', 'are'], a: 'am' }
  ]}]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
```

Tipos de ejercicio (`k`): `mc` (opción múltiple), `blank` (un espacio `___`),
`write` (escribir), `listen` (escuchar y escribir), `drop` (fichas), `order`
(ordenar), `match` (parejas) y `check` (varias respuestas).

Los `id` de páginas y ejercicios no deben cambiar: con ellos se guardan las
respuestas y las marcas.

Para una unidad nueva: crea `src/data/libroN/unidadM.js` y agrega su
`<script>` en `index.html`, en la sección de datos, después de las otras
unidades de ese libro.

## Revisar desde la consola del navegador

`window.InglesDesdeCero` sirve para pruebas (F12 → Consola):

- `InglesDesdeCero.irAPagina(10)`: salta a la página 11.
- `InglesDesdeCero.rehacer()`: vuelve a paginar el libro.
- `InglesDesdeCero.estado`: libro abierto, páginas y ejercicios.
