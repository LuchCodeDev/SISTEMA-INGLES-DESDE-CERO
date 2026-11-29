/* =========================================================
   Inglés desde Cero · la biblioteca
   Los 4 libros siguen los 4 niveles de Personal Best (American English).
   Cada libro tiene 8 unidades. Un libro está listo cuando
   tiene unidades cargadas (src/data/libroN/unidadM.js).
   ========================================================= */
window.BIBLIOTECA = (function(){
  var PALETA = ['#FF5E57', '#12B5A5', '#F5A524', '#3B7BF6', '#E5489A', '#38AE5E', '#8B5CF6', '#FF8A3D'];

  function plan(lista){
    return lista.map(function(u, i){
      return { n: i + 1, title: u[0], es: u[1], color: PALETA[i] };
    });
  }

  var libros = [
    {
      id: '1', n: 1, level: 'A1', source: 'Personal Best Level 1',
      color: '#5B4BE8', ink: '#FFFFFF',
      plan: plan([
        ['You and me', 'Tú y yo'],
        ['Work and play', 'Trabajo y diversión'],
        ['People in my life', 'Las personas de mi vida'],
        ['Home and away', 'En casa y de viaje'],
        ['What are you wearing?', '¿Qué llevas puesto?'],
        ['Homes and cities', 'Casas y ciudades'],
        ['Food and drink', 'Comida y bebida'],
        ['In the past', 'En el pasado']
      ]),
      intro: [], units: []
    },
    {
      id: '2', n: 2, level: 'A2', source: 'Personal Best Level 2',
      color: '#0F9E90', ink: '#FFFFFF',
      plan: plan([
        ['Education, education!', '¡Educación, educación!'],
        ['People', 'Las personas'],
        ['On the move', 'En movimiento'],
        ['Enjoy yourself!', '¡Diviértete!'],
        ['All about me', 'Todo sobre mí'],
        ['Stories and pictures', 'Historias e imágenes'],
        ['Keep on traveling', 'Sigue viajando'],
        ['The working world', 'El mundo del trabajo']
      ]),
      intro: [], units: []
    },
    {
      id: '3', n: 3, level: 'B1', source: 'Personal Best Level 3',
      color: '#E2504A', ink: '#FFFFFF',
      plan: plan([
        ['Mind and body', 'Mente y cuerpo'],
        ['Risks and experiences', 'Riesgos y experiencias'],
        ['City living', 'La vida en la ciudad'],
        ['Food for thought', 'Comida para pensar'],
        ['Money and shopping', 'Dinero y compras'],
        ['Sports and fitness', 'Deporte y forma física'],
        ['At home', 'En casa'],
        ['People and relationships', 'Personas y relaciones']
      ]),
      intro: [], units: []
    },
    {
      id: '4', n: 4, level: 'B1+', source: 'Personal Best Level 4',
      color: '#F2A93B', ink: '#2B1B05',
      plan: plan([
        ['Communication', 'Comunicación'],
        ['Tell me a story', 'Cuéntame una historia'],
        ['People', 'Las personas'],
        ['Places and homes', 'Lugares y casas'],
        ['Money and shopping', 'Dinero y compras'],
        ['Work and education', 'Trabajo y educación'],
        ['Entertainment', 'Entretenimiento'],
        ['Sport and health', 'Deporte y salud']
      ]),
      intro: [], units: []
    }
  ];

  return {
    name: 'Inglés desde Cero',
    libros: libros,
    libro: function(id){
      return libros.filter(function(b){ return b.id === String(id); })[0];
    }
  };
})();
