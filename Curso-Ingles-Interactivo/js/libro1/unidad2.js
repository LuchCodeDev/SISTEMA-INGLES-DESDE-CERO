/* =========================================================
   Libro 1 · Unidad 2 · Work and play
   Student's Book p.12–21 · Workbook p.128–133
   ========================================================= */
(function(){
var U = { n: 2, title: 'Work and play', es: 'Trabajo y diversión', color: '#12B5A5', sb: 'p.12–21', wb: 'p.128–133', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u2-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de tu trabajo y tu rutina, preguntar a otras personas qué hacen, contar tus actividades de tiempo libre y escribir un correo informal.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente simple: afirmativo y negativo</li><li>Presente simple: preguntas</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Trabajos y verbos de trabajo</li><li>Actividades de tiempo libre</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Terminaciones -s y -es</li><li><i>do</i> y <i>does</i> en preguntas</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>Escuchar nombres, lugares, días y horas</li><li>Introducción al sonido /ə/</li><li>Abrir y cerrar un correo informal</li><li>Conectores and, but, or</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">2A</span><span class="lt"><b>What I do</b><span>Lo que hago</span></span><span class="lp">SB p.12</span></div>
    <div class="lesson"><span class="lc">2B</span><span class="lt"><b>Weekdays, weekends</b><span>Entre semana y fines de semana</span></span><span class="lp">SB p.14</span></div>
    <div class="lesson"><span class="lc">2C</span><span class="lt"><b>Find a roommate</b><span>Busca un compañero de cuarto</span></span><span class="lp">SB p.16</span></div>
    <div class="lesson"><span class="lc">2D</span><span class="lt"><b>A new city</b><span>Una ciudad nueva</span></span><span class="lp">SB p.18</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso de la Unidad 1 que vas a usar</div>
    <ul>
      <li><b>El verbo be</b> (1A) para decir tu trabajo: <i>I'm a teacher.</i></li>
      <li><b>Los posesivos</b> (1C): <i>my job, her family</i>.</li>
      <li><b>Los sonidos /s/ /z/ /ɪz/</b> (1C): ahora con verbos en vez de plurales.</li>
      <li><b>El acento de la oración</b> (1C): te ayuda a escuchar nombres, lugares y horas.</li>
    </ul>
  </div>`
});

/* ---------- 2A Presente simple afirmativo ---------- */
U.pages.push({
  id: 'u2-presente', lesson: '2A', skill: 'Gramática', title: 'Presente simple: afirmativo',
  html: `
<p class="lead">El presente simple sirve para hablar de <b>hechos</b> y de <b>rutinas</b>: lo que haces normalmente. Es el tiempo verbal más usado después de <i>be</i>.</p>

<h3>¿Cuándo se usa?</h3>
<ul class="ex-list">
  <li><span class="en">I live in Guatemala City.</span><span class="es">Hecho: vivo en la Ciudad de Guatemala.</span></li>
  <li><span class="en">She works in a hospital.</span><span class="es">Hecho: ella trabaja en un hospital.</span></li>
  <li><span class="en">I work every day.</span><span class="es">Rutina: trabajo todos los días.</span></li>
  <li><span class="en">We go to the movies on the weekend.</span><span class="es">Rutina: vamos al cine el fin de semana.</span></li>
</ul>

<h3>Español e inglés: el inglés es más fácil</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Persona</th><th>Español</th><th>Inglés</th></tr></thead>
  <tbody>
    <tr><td>yo</td><td>trabaj<b>o</b></td><td><span class="en">I work</span></td></tr>
    <tr><td>tú</td><td>trabaj<b>as</b></td><td><span class="en">you work</span></td></tr>
    <tr><td>él / ella</td><td>trabaj<b>a</b></td><td><span class="en">he works</span> · <span class="en">she works</span></td></tr>
    <tr><td>nosotros</td><td>trabaj<b>amos</b></td><td><span class="en">we work</span></td></tr>
    <tr><td>ustedes</td><td>trabaj<b>an</b></td><td><span class="en">you work</span></td></tr>
    <tr><td>ellos / ellas</td><td>trabaj<b>an</b></td><td><span class="en">they work</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">La regla más importante de la unidad</div><p>En español el verbo cambia con cada persona. En inglés solo cambia con <b>he, she, it</b>: se le agrega una <b>-s</b>.</p></div>
<div class="formula"><span class="lbl">Estructura</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">verbo (+s con he / she / it)</span><span class="op">+</span><span class="f">complemento</span></div>
<ul class="ex-list">
  <li><span class="en">I teach English. He teaches Japanese.</span><span class="es">Yo enseño inglés. Él enseña japonés.</span></li>
  <li><span class="en">My parents cook the food.</span><span class="es">Mis padres cocinan la comida.</span></li>
  <li><span class="en">My sister helps, too.</span><span class="es">Mi hermana también ayuda.</span></li>
  <li><span class="en">They have a new car. She has a beautiful apartment.</span><span class="es">Tienen un carro nuevo. Ella tiene un apartamento bonito.</span></li>
</ul>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>She work in a bank.</span></span><span class="right">She works in a bank.</span></div>
  <div class="pair"><span class="wrong"><span>I works at home.</span></span><span class="right">I work at home.</span></div>
  <div class="pair"><span class="wrong"><span>Works in a hospital.</span></span><span class="right">He works in a hospital.</span></div>
  <p>Como en la Unidad 1: el sujeto siempre se dice.</p>
</div>`
});

/* ---------- 2A Negativo y ortografía ---------- */
U.pages.push({
  id: 'u2-negativo', lesson: '2A', skill: 'Gramática', title: 'Presente simple: negativo y ortografía',
  html: `
<p class="lead">Para el negativo se usa un ayudante: <b>don't</b> o <b>doesn't</b>. Después, el verbo vuelve a su forma base, sin -s.</p>
<div class="formula"><span class="lbl">Estructura</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">don't / doesn't</span><span class="op">+</span><span class="f">verbo base</span><span class="op">+</span><span class="f">complemento</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sujeto</th><th>Negativo</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>I / you / we / they</td><td><b>don't</b> (do not)</td><td><span class="en">I don't have a lot of free time.</span><span class="es">No tengo mucho tiempo libre.</span></td></tr>
    <tr><td>he / she / it</td><td><b>doesn't</b> (does not)</td><td><span class="en">He doesn't drive a taxi.</span><span class="es">Él no maneja un taxi.</span></td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>He doesn't works.</span></span><span class="right">He doesn't work.</span></div>
  <p>La -s ya está en <i>doesn't</i>; el verbo no la repite.</p>
  <div class="pair"><span class="wrong"><span>I no work on Sundays.</span></span><span class="right">I don't work on Sundays.</span></div>
  <p>En inglés no se pone "no" antes del verbo como en español.</p>
  <div class="pair"><span class="wrong"><span>He don't like coffee.</span></span><span class="right">He doesn't like coffee.</span></div>
</div>

<h3>Cómo se escribe la forma de he / she / it</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Regla</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>La mayoría: <b>+ s</b></td><td>work → works · live → lives · help → helps</td></tr>
    <tr><td>Termina en <b>ch, sh, x, s</b>: <b>+ es</b></td><td>watch → watches · finish → finishes · teach → teaches · fix → fixes</td></tr>
    <tr><td>Consonante + <b>y</b>: y → <b>ies</b></td><td>study → studies</td></tr>
    <tr><td>Vocal + <b>y</b>: <b>+ s</b></td><td>play → plays</td></tr>
    <tr><td>Irregulares</td><td>go → <b>goes</b> · do → <b>does</b> · have → <b>has</b></td></tr>
  </tbody>
</table></div>

<h3>¿be o don't / doesn't?</h3>
<div class="note rev"><div class="nt">Repaso · Unidad 1, lección 1A</div>
  <p>Con <i>be</i> el negativo es <i>am / is / are + not</i>. Con todos los demás verbos se usa <i>don't / doesn't</i>. Nunca se mezclan.</p>
  <div class="pair"><span class="wrong"><span>I don't be a teacher.</span></span><span class="right">I'm not a teacher.</span></div>
  <div class="pair"><span class="wrong"><span>She isn't work here.</span></span><span class="right">She doesn't work here.</span></div>
</div>`
});

/* ---------- 2A Pronunciación -s/-es ---------- */
U.pages.push({
  id: 'u2-pron-s', lesson: '2A', skill: 'Pronunciación', title: 'Terminaciones -s y -es',
  html: `
<p class="lead">La -s de he / she / it suena de tres maneras. Es la misma regla que aprendiste con los plurales.</p>
<div class="note rev"><div class="nt">Repaso · Unidad 1, lección 1C</div><p>Plurales: keys suena /z/, stamps suena /s/, watches suena /ɪz/. Con los verbos pasa exactamente lo mismo.</p></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sonido</th><th>Cuándo</th><th>Verbos</th></tr></thead>
  <tbody>
    <tr><td class="num ipa">/s/</td><td>Después de los sonidos p, t, k, f</td><td><span class="en">helps</span> · <span class="en">works</span> · <span class="en">likes</span> · <span class="en">makes</span></td></tr>
    <tr><td class="num ipa">/z/</td><td>Después de sonidos sonoros y vocales</td><td><span class="en">goes</span> · <span class="en">lives</span> · <span class="en">drives</span> · <span class="en">sells</span> · <span class="en">plays</span></td></tr>
    <tr><td class="num ipa">/ɪz/</td><td>Después de ch, sh, s, x, z: una sílaba más</td><td><span class="en">teaches</span> · <span class="en">watches</span> · <span class="en">finishes</span> · <span class="en">fixes</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Dos que suenan raro</div><p><span class="en">does</span> suena "das", no "dous". <span class="en">goes</span> suena "góus".</p></div>
<h3>Practica en voz alta</h3>
<ul class="ex-list">
  <li><span class="en">She teaches Spanish.</span><span class="es">Ella enseña español.</span></li>
  <li><span class="en">He lives in Antigua.</span><span class="es">Él vive en Antigua.</span></li>
  <li><span class="en">My dad works from 8 a.m. to 4 p.m.</span><span class="es">Mi papá trabaja de 8 a 4.</span></li>
  <li><span class="en">She watches TV after work.</span><span class="es">Ella ve televisión después del trabajo.</span></li>
  <li><span class="en">He fixes cars in a garage.</span><span class="es">Él repara carros en un taller.</span></li>
  <li><span class="en">My mom sells clothes.</span><span class="es">Mi mamá vende ropa.</span></li>
</ul>`
});

/* ---------- 2A Trabajos ---------- */
U.pages.push({
  id: 'u2-trabajos', lesson: '2A', skill: 'Vocabulario', title: 'Trabajos',
  html: `
<p class="lead">Las profesiones de la lección 2A. Para decir tu trabajo usas <b>be + a / an + trabajo</b>.</p>
<div class="vgrid">
  <div class="vcard"><span class="en">doctor</span><span class="es">doctor/a</span></div>
  <div class="vcard"><span class="en">nurse</span><span class="es">enfermero/a</span></div>
  <div class="vcard"><span class="en">dentist</span><span class="es">dentista</span></div>
  <div class="vcard"><span class="en">lawyer</span><span class="es">abogado/a</span></div>
  <div class="vcard"><span class="en">accountant</span><span class="es">contador/a</span></div>
  <div class="vcard"><span class="en">teacher</span><span class="es">maestro/a</span></div>
  <div class="vcard"><span class="en">police officer</span><span class="es">policía</span></div>
  <div class="vcard"><span class="en">electrician</span><span class="es">electricista</span></div>
  <div class="vcard"><span class="en">mechanic</span><span class="es">mecánico/a</span></div>
  <div class="vcard"><span class="en">taxi driver</span><span class="es">taxista</span></div>
  <div class="vcard"><span class="en">tour guide</span><span class="es">guía de turistas</span></div>
  <div class="vcard"><span class="en">hairdresser</span><span class="es">estilista</span></div>
  <div class="vcard"><span class="en">waiter</span><span class="es">mesero</span></div>
  <div class="vcard"><span class="en">waitress</span><span class="es">mesera</span></div>
  <div class="vcard"><span class="en">chef</span><span class="es">chef, cocinero/a</span></div>
  <div class="vcard"><span class="en">receptionist</span><span class="es">recepcionista</span></div>
  <div class="vcard"><span class="en">businessperson</span><span class="es">empresario/a</span></div>
  <div class="vcard"><span class="en">construction worker</span><span class="es">obrero/a de construcción</span></div>
  <div class="vcard"><span class="en">salesclerk</span><span class="es">vendedor/a de tienda</span></div>
  <div class="vcard"><span class="en">flight attendant</span><span class="es">sobrecargo, azafata</span></div>
  <div class="vcard"><span class="en">singer</span><span class="es">cantante</span></div>
  <div class="vcard"><span class="en">student</span><span class="es">estudiante</span></div>
</div>

<h3>a / an con los trabajos</h3>
<div class="formula"><span class="f">I'm</span><span class="op">+</span><span class="f k">a / an</span><span class="op">+</span><span class="f">trabajo</span></div>
<div class="note err"><div class="nt">Error muy común</div>
  <div class="pair"><span class="wrong"><span>I'm teacher.</span></span><span class="right">I'm a teacher.</span></div>
  <p>En español decimos "Soy maestro" sin artículo. En inglés el <i>a / an</i> es obligatorio.</p>
</div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>a (antes de sonido de consonante)</th><th>an (antes de sonido de vocal)</th></tr></thead>
  <tbody>
    <tr><td><span class="en">a doctor</span> · <span class="en">a nurse</span> · <span class="en">a mechanic</span></td><td><span class="en">an accountant</span> · <span class="en">an electrician</span> · <span class="en">an English teacher</span></td></tr>
  </tbody>
</table></div>

<h3>Preguntar por el trabajo</h3>
<ul class="ex-list">
  <li><span class="en">What do you do? I'm a nurse.</span><span class="es">¿A qué te dedicas? Soy enfermera.</span></li>
  <li><span class="en">What does she do? She's a lawyer.</span><span class="es">¿A qué se dedica ella? Es abogada.</span></li>
</ul>

<h3>Dónde trabajas: as, for, at, in</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Para decir</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>as</b></td><td>el puesto</td><td><span class="en">I work as a receptionist.</span></td></tr>
    <tr><td><b>for</b></td><td>la empresa</td><td><span class="en">I work for an IT company.</span></td></tr>
    <tr><td><b>at</b></td><td>un lugar concreto</td><td><span class="en">He works at a garage.</span></td></tr>
    <tr><td><b>in</b></td><td>dentro de un lugar o una ciudad</td><td><span class="en">She works in a hospital.</span></td></tr>
  </tbody>
</table></div>`
});

/* ---------- 2A Verbos de trabajo ---------- */
U.pages.push({
  id: 'u2-verbos-trabajo', lesson: '2A', skill: 'Vocabulario', title: 'Verbos de trabajo',
  html: `
<p class="lead">Estos verbos van con palabras fijas. Apréndelos en pareja (verbo + complemento), no sueltos.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo + complemento</th><th>he / she</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">cook food</span></td><td>cooks</td><td>cocinar comida</td></tr>
    <tr><td><span class="en">drive a taxi</span></td><td>drives</td><td>manejar un taxi</td></tr>
    <tr><td><span class="en">fix cars</span></td><td>fixes</td><td>reparar carros</td></tr>
    <tr><td><span class="en">make clothes</span></td><td>makes</td><td>hacer ropa</td></tr>
    <tr><td><span class="en">serve food</span></td><td>serves</td><td>servir comida</td></tr>
    <tr><td><span class="en">wear a suit</span></td><td>wears</td><td>llevar puesto un traje</td></tr>
    <tr><td><span class="en">start work</span></td><td>starts</td><td>empezar a trabajar</td></tr>
    <tr><td><span class="en">finish work</span></td><td>finishes</td><td>terminar de trabajar</td></tr>
    <tr><td><span class="en">cut hair</span></td><td>cuts</td><td>cortar el pelo</td></tr>
    <tr><td><span class="en">help people</span></td><td>helps</td><td>ayudar a la gente</td></tr>
    <tr><td><span class="en">sell books</span></td><td>sells</td><td>vender libros</td></tr>
    <tr><td><span class="en">teach English</span></td><td>teaches</td><td>enseñar inglés</td></tr>
  </tbody>
</table></div>

<h3>¿Quién hace qué?</h3>
<ul class="ex-list">
  <li><span class="en">A mechanic fixes cars.</span><span class="es">Un mecánico repara carros.</span></li>
  <li><span class="en">A chef cooks food.</span><span class="es">Un chef cocina.</span></li>
  <li><span class="en">A waiter serves food.</span><span class="es">Un mesero sirve la comida.</span></li>
  <li><span class="en">A hairdresser cuts hair.</span><span class="es">Una estilista corta el pelo.</span></li>
  <li><span class="en">A salesclerk sells things in a store.</span><span class="es">Un vendedor vende cosas en una tienda.</span></li>
  <li><span class="en">A tour guide helps tourists.</span><span class="es">Un guía ayuda a los turistas.</span></li>
  <li><span class="en">A lawyer wears a suit.</span><span class="es">Un abogado usa traje.</span></li>
</ul>
<div class="note tip"><div class="nt">wear, no use</div>
  <div class="pair"><span class="wrong"><span>I use a uniform.</span></span><span class="right">I wear a uniform.</span></div>
  <p>"Usar ropa" o "llevar puesto" es <i>wear</i>.</p>
</div>`
});

/* ---------- 2B Actividades ---------- */
U.pages.push({
  id: 'u2-actividades', lesson: '2B', skill: 'Vocabulario', title: 'Actividades de tiempo libre',
  html: `
<p class="lead">Cada actividad va con un verbo fijo. Apréndelas como frases completas.</p>

<h3>Con go</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">go to the movies</span><span class="es">ir al cine</span></div>
  <div class="vcard"><span class="en">go out for dinner</span><span class="es">salir a cenar</span></div>
  <div class="vcard"><span class="en">go out for coffee</span><span class="es">salir a tomar café</span></div>
  <div class="vcard"><span class="en">go for a walk</span><span class="es">salir a caminar</span></div>
  <div class="vcard"><span class="en">go running</span><span class="es">salir a correr</span></div>
</div>
<h3>Con play</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">play tennis</span><span class="es">jugar tenis</span></div>
  <div class="vcard"><span class="en">play soccer</span><span class="es">jugar fútbol</span></div>
  <div class="vcard"><span class="en">play the guitar</span><span class="es">tocar la guitarra</span></div>
</div>
<h3>Con listen, watch y read</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">listen to music</span><span class="es">escuchar música</span></div>
  <div class="vcard"><span class="en">listen to the radio</span><span class="es">escuchar la radio</span></div>
  <div class="vcard"><span class="en">watch TV</span><span class="es">ver televisión</span></div>
  <div class="vcard"><span class="en">watch soccer</span><span class="es">ver fútbol</span></div>
  <div class="vcard"><span class="en">read a book</span><span class="es">leer un libro</span></div>
  <div class="vcard"><span class="en">read the newspaper</span><span class="es">leer el periódico</span></div>
</div>
<h3>Otras</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">meet friends</span><span class="es">reunirse con amigos</span></div>
  <div class="vcard"><span class="en">spend time with my family</span><span class="es">pasar tiempo con mi familia</span></div>
  <div class="vcard"><span class="en">see a movie</span><span class="es">ver una película</span></div>
  <div class="vcard"><span class="en">study</span><span class="es">estudiar</span></div>
  <div class="vcard"><span class="en">relax</span><span class="es">descansar, relajarse</span></div>
</div>
<div class="note imp"><div class="nt">play con deportes e instrumentos</div><p><b>play + deporte</b>, sin <i>the</i>: play tennis. <b>play the + instrumento</b>: play the guitar.</p></div>
<div class="note err"><div class="nt">Errores típicos</div>
  <div class="pair"><span class="wrong"><span>I listen music.</span></span><span class="right">I listen to music.</span></div>
  <div class="pair"><span class="wrong"><span>We play the tennis.</span></span><span class="right">We play tennis.</span></div>
  <div class="pair"><span class="wrong"><span>We go the movies.</span></span><span class="right">We go to the movies.</span></div>
  <div class="pair"><span class="wrong"><span>I meet the friends.</span></span><span class="right">I meet friends. / I meet my friends.</span></div>
</div>
<h3>Habla de ti</h3>
<ul class="ex-list">
  <li><span class="en">I listen to music in the car.</span><span class="es">Escucho música en el carro.</span></li>
  <li><span class="en">I don't go to the movies.</span><span class="es">No voy al cine.</span></li>
  <li><span class="en">My brother plays soccer on Saturdays.</span><span class="es">Mi hermano juega fútbol los sábados.</span></li>
</ul>`
});

/* ---------- 2B Días, horas e in/on/at (cuadro Skill de 2B) ---------- */
U.pages.push({
  id: 'u2-tiempo', lesson: '2B', skill: 'Escucha', title: 'Días, horas e <i>in, on, at</i> al escuchar',
  html: `
<p class="lead">La destreza de 2B (SB p.14) es escuchar <b>nombres, lugares, días y horas</b>. El cuadro Skill dice que antes de esos datos suelen ir <b>in, on</b> y <b>at</b>: <i>in France, on Monday, at 6:30</i>. Esto es lo que necesitas para reconocerlos.</p>
<h3>Los días de la semana</h3>
<p>El cuadro Skill recuerda que los días se escriben con <b>mayúscula</b>, igual que los nombres y los lugares.</p>
<div class="vgrid">
  <div class="vcard"><span class="en">Monday</span><span class="es">lunes</span></div>
  <div class="vcard"><span class="en">Tuesday</span><span class="es">martes</span></div>
  <div class="vcard"><span class="en">Wednesday</span><span class="es">miércoles</span></div>
  <div class="vcard"><span class="en">Thursday</span><span class="es">jueves</span></div>
  <div class="vcard"><span class="en">Friday</span><span class="es">viernes</span></div>
  <div class="vcard"><span class="en">Saturday</span><span class="es">sábado</span></div>
  <div class="vcard"><span class="en">Sunday</span><span class="es">domingo</span></div>
  <div class="vcard"><span class="en">the weekend</span><span class="es">el fin de semana</span></div>
</div>
<h3>in, on, at en el cuadro Skill</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Va antes de…</th><th>Ejemplos de la unidad</th></tr></thead>
  <tbody>
    <tr><td><b>in</b></td><td>un lugar (país o ciudad)</td><td><span class="en">in France</span> · <span class="en">in Boston</span></td></tr>
    <tr><td><b>on</b></td><td>un día</td><td><span class="en">on Monday</span> · <span class="en">on Saturdays</span></td></tr>
    <tr><td><b>at</b></td><td>una hora</td><td><span class="en">at 6:30</span> · <span class="en">at seven o'clock</span></td></tr>
  </tbody>
</table></div>
<h3>Expresiones de tiempo que aparecen en la unidad</h3>
<ul class="ex-list">
  <li><span class="en">She works from 9 a.m. to 5 p.m. during the week.</span><span class="es">Trabaja de 9 a 5 entre semana. (2A, Zoe)</span></li>
  <li><span class="en">I help my parents in the evening and on the weekend.</span><span class="es">Ayudo a mis padres en la noche y el fin de semana. (2A, Luisa)</span></li>
  <li><span class="en">He's a taxi driver, and he works every day.</span><span class="es">Es taxista y trabaja todos los días. (2A, Isaac)</span></li>
  <li><span class="en">She goes running on Monday mornings.</span><span class="es">Sale a correr los lunes en la mañana. (2B, video)</span></li>
  <li><span class="en">Terry works at night.</span><span class="es">Terry trabaja de noche. (Vocabulary practice p.94)</span></li>
</ul>
<h3>Decir la hora</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Escrito</th><th>Se dice</th><th>Dónde aparece</th></tr></thead>
  <tbody>
    <tr><td class="num">6:30</td><td><span class="en" data-say="six thirty">six thirty</span></td><td>Cuadro Skill, 2B</td></tr>
    <tr><td class="num">7:00</td><td><span class="en" data-say="seven o'clock">seven o'clock</span></td><td>WB p.129</td></tr>
    <tr><td class="num">11:30</td><td><span class="en" data-say="eleven thirty">eleven thirty</span></td><td>2C, ejercicio 4</td></tr>
    <tr><td class="num">9 a.m.</td><td><span class="en" data-say="nine A M">nine a.m.</span> (de la mañana)</td><td>2A, Zoe</td></tr>
    <tr><td class="num">5 p.m.</td><td><span class="en" data-say="five P M">five p.m.</span> (de la tarde)</td><td>2A, Zoe</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">En tu libro</div><p>Lo practicas en WB p.129, ejercicio 2: completas oraciones con <i>in, on</i> o <i>at</i>.</p></div>
<div class="note rev"><div class="nt">Más adelante</div><p>Según el índice del libro, las preposiciones de tiempo se estudian completas en la Unidad 4.</p></div>`
});

/* ---------- 2B Escucha y schwa ---------- */
U.pages.push({
  id: 'u2-escucha', lesson: '2B', skill: 'Escucha', title: 'Escuchar datos clave y el sonido /ə/',
  html: `
<p class="lead">Al escuchar no necesitas entender cada palabra. Busca los datos clave: <b>nombres, lugares, días y horas</b>.</p>
<h3>Destreza: listening for names, places, days, and times</h3>
<ul>
  <li>Estos datos se dicen con más fuerza. Recuerda el acento de la oración de la Unidad 1 (1C).</li>
  <li>Antes de un lugar, día u hora casi siempre hay <b>in, on o at</b>. Cuando los oigas, pon atención a la palabra que sigue.</li>
  <li>Al escribirlos, usa mayúscula en nombres, lugares y días.</li>
</ul>
<h3>Practica: escucha y escribe el dato</h3>
<div data-sets></div>

<h3>El sonido schwa /ə/</h3>
<p>Es el sonido de vocal más común del inglés: una vocal corta, relajada y casi tragada. Aparece en las sílabas sin acento, sin importar qué letra esté escrita.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Suena</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>a</td><td class="ipa">/ə/</td><td><span class="en">She's a doctor.</span></td></tr>
    <tr><td>to</td><td class="ipa">/tə/</td><td><span class="en">I want to go.</span></td></tr>
    <tr><td>do (en preguntas)</td><td class="ipa">/də/</td><td><span class="en">What do you do?</span></td></tr>
    <tr><td>and</td><td class="ipa">/ən/</td><td><span class="en">Steve and Susie</span></td></tr>
    <tr><td>for</td><td class="ipa">/fər/</td><td><span class="en">I work for a bank.</span></td></tr>
    <tr><td>doctor, teacher</td><td class="ipa">/ˈdɑktər/ /ˈtiːtʃər/</td><td><span class="en">My sister's a teacher.</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Por qué el inglés suena tan rápido</div><p>Las palabras pequeñas casi desaparecen al hablar. No intentes pronunciar cada letra con claridad: di fuerte las palabras importantes y deja suaves las demás.</p></div>`,
  sets: [
    { items: [
      { id: 'u2-e01', k: 'listen', instr: '¿En qué ciudad vive Maria?', say: 'Maria lives in Boston.', a: ['Boston'], why: 'Escuchaste "in Boston": in va antes de ciudades.' },
      { id: 'u2-e02', k: 'listen', instr: '¿Qué día juega tenis Daniel?', say: 'Daniel plays tennis on Thursday.', a: ['Thursday', 'on Thursday'], why: 'on Thursday: on va antes de los días.' },
      { id: 'u2-e03', k: 'listen', instr: '¿A qué hora empieza a trabajar Ana? Escribe la hora con números.', say: 'Ana starts work at seven thirty.', a: ['7:30', '7.30', 'seven thirty'], show: '7:30', why: 'at seven thirty = a las 7:30.' }
    ]}
  ]
});

/* ---------- 2C Preguntas ---------- */
U.pages.push({
  id: 'u2-preguntas', lesson: '2C', skill: 'Gramática', title: 'Presente simple: preguntas',
  html: `
<p class="lead">Para preguntar en presente simple (con todos los verbos menos <i>be</i>) necesitas el ayudante <b>do</b> o <b>does</b> al principio.</p>
<div class="formula"><span class="lbl">Estructura</span><span class="f k">Do / Does</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo base</span><span class="op">+</span><span class="f">complemento</span><span class="op">?</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Do you work long hours?</span></td><td>Yes, I do.</td><td>No, I don't.</td></tr>
    <tr><td><span class="en">Does she go out a lot?</span></td><td>Yes, she does.</td><td>No, she doesn't.</td></tr>
    <tr><td><span class="en">Do they like music?</span></td><td>Yes, they do.</td><td>No, they don't.</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>Does he works?</span></span><span class="right">Does he work?</span></div>
  <div class="pair"><span class="wrong"><span>You like pizza?</span></span><span class="right">Do you like pizza?</span></div>
  <p>En español basta con la entonación (¿Te gusta la pizza?). En inglés necesitas <i>do / does</i>.</p>
  <div class="pair"><span class="wrong"><span>Yes, I like.</span></span><span class="right">Yes, I do.</span></div>
</div>

<h3>Palabras para preguntar</h3>
<div class="formula"><span class="f k">What / Where…</span><span class="op">+</span><span class="f">do / does</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">verbo</span><span class="op">?</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Palabra</th><th>Español</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>what</b></td><td>qué</td><td><span class="en">What do you do in your free time?</span></td></tr>
    <tr><td><b>where</b></td><td>dónde</td><td><span class="en">Where do you work?</span></td></tr>
    <tr><td><b>when</b></td><td>cuándo</td><td><span class="en">When does the class start?</span></td></tr>
    <tr><td><b>who</b></td><td>quién, con quién</td><td><span class="en">Who do you live with?</span></td></tr>
    <tr><td><b>why</b></td><td>por qué</td><td><span class="en">Why do you like soccer?</span></td></tr>
    <tr><td><b>how</b></td><td>cómo</td><td><span class="en">How do you get to work?</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">What do you do?</div><p>Tiene dos <i>do</i>: el primero es el ayudante (no se traduce) y el segundo es el verbo "hacer". Significa <b>¿A qué te dedicas?</b></p></div>
<div class="note rev"><div class="nt">Repaso · Unidad 1, lección 1A</div>
  <p>Con <i>be</i> no se usa <i>do</i>: el verbo be se mueve solo.</p>
  <ul class="ex-list">
    <li><span class="en">Are you from Mexico?</span><span class="es">be: ¿Eres de México?</span></li>
    <li><span class="en">Do you live in Mexico?</span><span class="es">live: ¿Vives en México?</span></li>
  </ul>
  <div class="pair"><span class="wrong"><span>Do you are a student?</span></span><span class="right">Are you a student?</span></div>
</div>`
});

/* ---------- 2C Pronunciación y preguntas para conocer gente ---------- */
U.pages.push({
  id: 'u2-roommate', lesson: '2C', skill: 'Pronunciación', title: '<i>do / does</i> en preguntas y preguntas para conocer gente',
  html: `
<p class="lead">En las preguntas, <i>do</i> y <i>does</i> casi no se oyen: se dicen rápido y débil. Las palabras importantes van fuertes.</p>
<h3>do y does débiles</h3>
<p><i>do</i> suena /də/ y <i>does</i> suena /dəz/. "Do you" suena casi como "diu". Escucha y repite; las palabras en mayúscula van fuertes:</p>
<ul class="ex-list stress">
  <li><span class="en"><b>Where</b> do you <b>live</b>?</span></li>
  <li><span class="en"><b>What</b> does he <b>do</b> after <b>work</b>?</span></li>
  <li><span class="en">Do you <b>listen</b> to <b>music</b>?</span></li>
  <li><span class="en"><b>When</b> do you <b>finish</b> <b>work</b>?</span></li>
</ul>

<h3>Preguntas para conocer a un compañero de cuarto</h3>
<p>En 2C, Bruce busca roommate en un evento de <i>speed-roommating</i>: conversaciones rápidas para conocer candidatos. Estas preguntas te sirven para conocer a cualquier persona:</p>
<ul class="ex-list">
  <li><span class="en">Where do you live now?</span><span class="es">¿Dónde vives ahora?</span></li>
  <li><span class="en">What do you do?</span><span class="es">¿A qué te dedicas?</span></li>
  <li><span class="en">Do you work in the evening?</span><span class="es">¿Trabajas en la noche?</span></li>
  <li><span class="en">What do you do in your free time?</span><span class="es">¿Qué haces en tu tiempo libre?</span></li>
  <li><span class="en">Who do you live with?</span><span class="es">¿Con quién vives?</span></li>
  <li><span class="en">What time do you go to bed?</span><span class="es">¿A qué hora te acuestas?</span></li>
  <li><span class="en">Are you a neat person?</span><span class="es">¿Eres una persona ordenada? (con be, sin do)</span></li>
</ul>
<div class="note tip"><div class="nt">Reto</div><p>Responde en voz alta las siete preguntas sobre ti. Usa respuestas completas: <i>I live in Mixco. I'm a student.</i></p></div>`
});

/* ---------- 2D Correo informal ---------- */
U.pages.push({
  id: 'u2-correo', lesson: '2D', skill: 'Escritura', title: 'Escribir un correo informal',
  html: `
<p class="lead">Un correo informal es para amigos y familia. Tiene un saludo, párrafos cortos y una despedida.</p>
<h3>Abrir y cerrar</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Para abrir</th><th>Para cerrar</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Hi Sofía,</span></td><td><span class="en">Write soon.</span></td></tr>
    <tr><td><span class="en">Hello!</span></td><td><span class="en">Take care.</span></td></tr>
    <tr><td><span class="en">Hey!</span></td><td><span class="en">See you soon.</span></td></tr>
    <tr><td></td><td><span class="en" data-say="Love, Ana">Love, Ana xx</span> <span class="es">Para familia y amigos muy cercanos. Las xx son besos.</span></td></tr>
  </tbody>
</table></div>

<h3>La estructura</h3>
<ol>
  <li><b>Saludo:</b> Hi + nombre.</li>
  <li><b>Pregunta amistosa:</b> How are you? / How are things?</li>
  <li><b>Párrafo 1:</b> dónde vives y con quién.</li>
  <li><b>Párrafo 2:</b> tu trabajo o tus estudios.</li>
  <li><b>Párrafo 3:</b> tu tiempo libre.</li>
  <li><b>Despedida</b> y tu nombre.</li>
</ol>

<h3>Correo modelo</h3>
<p>Toca cada párrafo para escucharlo. En color: <span class="hl-oc">saludo y despedida</span> y <span class="hl-cn">conectores</span>.</p>
<div class="email">
  <div class="ehead"><span><b>Para:</b> Sofía</span><span><b>Asunto:</b> My new life</span></div>
  <div class="ebody">
    <span class="en"><span class="hl-oc">Hi Sofía,</span></span>
    <span class="en">How are things in Toronto? I'm fine here in Antigua. I live in a small house with my brother. He's a chef, <span class="hl-cn">and</span> he cooks very well!</span>
    <span class="en">I work at a hotel as a receptionist. I start work at 7 a.m., <span class="hl-cn">and</span> I finish at 3 p.m. I like my job, <span class="hl-cn">but</span> I don't have a lot of free time.</span>
    <span class="en">In the evening, I study English, <span class="hl-cn">or</span> I watch TV. On the weekend, I meet friends, <span class="hl-cn">or</span> I go for a walk.</span>
    <span class="en"><span class="hl-oc">Write soon,</span><br>Rubén</span>
  </div>
</div>

<h3>Planea tu correo (SB p.19, ejercicio 9)</h3>
<ul>
  <li>¿Dónde vives? ¿Con quién? ¿Te cae bien?</li>
  <li>¿Tienes trabajo? ¿Qué haces?</li>
  <li>¿Qué haces en tu tiempo libre en casa? ¿Y cuando sales?</li>
</ul>
<p>Escríbelo en tu cuaderno con tres párrafos, saludo y despedida.</p>`
});

/* ---------- 2D Conectores ---------- */
U.pages.push({
  id: 'u2-conectores', lesson: '2D', skill: 'Escritura', title: 'Conectores <i>and, but, or</i>',
  html: `
<p class="lead"><i>and, but</i> y <i>or</i> unen ideas. Sin ellos escribes oraciones sueltas; con ellos, un texto.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Conector</th><th>Para qué</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>and</b> (y)</td><td>agregar información</td><td><span class="en">I live with my brother, and he's a chef.</span></td></tr>
    <tr><td><b>but</b> (pero)</td><td>una idea diferente o contraria</td><td><span class="en">I like my job, but I don't have much free time.</span></td></tr>
    <tr><td><b>or</b> (o)</td><td>otra posibilidad</td><td><span class="en">In the evening, I study, or I watch TV.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">La coma</div><p>Antes de <i>but</i> casi siempre va coma. Con <i>and</i> y <i>or</i>, pon coma cuando unen dos oraciones completas.</p></div>
<div class="note err"><div class="nt">Elige bien</div>
  <div class="pair"><span class="wrong"><span>I like coffee and I don't like tea.</span></span><span class="right">I like coffee, but I don't like tea.</span></div>
  <p>Si las dos ideas se oponen, usa <i>but</i>.</p>
</div>
<h3>Más ejemplos</h3>
<ul class="ex-list">
  <li><span class="en">Are you a teacher or a student?</span><span class="es">¿Eres maestro o estudiante?</span></li>
  <li><span class="en">She's from Brazil, but she lives in Portugal.</span><span class="es">Es de Brasil, pero vive en Portugal.</span></li>
  <li><span class="en">I have two jobs. I work at a café, and I drive a taxi.</span><span class="es">Tengo dos trabajos: trabajo en un café y manejo un taxi.</span></li>
  <li><span class="en">On Sundays, we eat at a restaurant, or we cook at home.</span><span class="es">Los domingos comemos en un restaurante o cocinamos en casa.</span></li>
</ul>`
});

/* ---------- Retos y banco de verbos ---------- */
U.pages.push({
  id: 'u2-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y banco de verbos',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y todos los verbos nuevos en una sola tabla.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">2A</span><span class="lt"><b>Tu trabajo soñado</b><span>Escribe oraciones sobre él: <i>I'm a… I work… I don't…</i></span></span><span class="lp">SB p.13</span></div>
  <div class="lesson"><span class="lc">2B</span><span class="lt"><b>Personas que conoces</b><span>Escribe una oración sobre cada persona del video, o sobre tres personas que conoces: nombre, ciudad, actividad y día.</span></span><span class="lp">SB p.15</span></div>
  <div class="lesson"><span class="lc">2C</span><span class="lt"><b>El peor roommate</b><span>Imagina que conoces a un candidato terrible. Escribe la conversación con preguntas con do / does.</span></span><span class="lp">SB p.17</span></div>
  <div class="lesson"><span class="lc">2D</span><span class="lt"><b>Adivina la ciudad</b><span>Describe una ciudad de otro país sin decir su nombre. Quien te escuche adivina cuál es.</span></span><span class="lp">SB p.19</span></div>
</div>

<h3>Banco de verbos de la Unidad 2</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>he / she / it</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">have</span></td><td>has</td><td>tener</td></tr>
    <tr><td><span class="en">do</span></td><td>does</td><td>hacer</td></tr>
    <tr><td><span class="en">go</span></td><td>goes</td><td>ir</td></tr>
    <tr><td><span class="en">work</span></td><td>works</td><td>trabajar</td></tr>
    <tr><td><span class="en">live</span></td><td>lives</td><td>vivir</td></tr>
    <tr><td><span class="en">cook</span></td><td>cooks</td><td>cocinar</td></tr>
    <tr><td><span class="en">serve</span></td><td>serves</td><td>servir</td></tr>
    <tr><td><span class="en">drive</span></td><td>drives</td><td>manejar</td></tr>
    <tr><td><span class="en">fix</span></td><td>fixes</td><td>reparar</td></tr>
    <tr><td><span class="en">make</span></td><td>makes</td><td>hacer, fabricar</td></tr>
    <tr><td><span class="en">sell</span></td><td>sells</td><td>vender</td></tr>
    <tr><td><span class="en">cut</span></td><td>cuts</td><td>cortar</td></tr>
    <tr><td><span class="en">help</span></td><td>helps</td><td>ayudar</td></tr>
    <tr><td><span class="en">teach</span></td><td>teaches</td><td>enseñar</td></tr>
    <tr><td><span class="en">start</span></td><td>starts</td><td>empezar</td></tr>
    <tr><td><span class="en">finish</span></td><td>finishes</td><td>terminar</td></tr>
    <tr><td><span class="en">wear</span></td><td>wears</td><td>llevar puesto</td></tr>
    <tr><td><span class="en">play</span></td><td>plays</td><td>jugar, tocar (un instrumento)</td></tr>
    <tr><td><span class="en">read</span></td><td>reads</td><td>leer</td></tr>
    <tr><td><span class="en">listen to</span></td><td>listens to</td><td>escuchar</td></tr>
    <tr><td><span class="en">watch</span></td><td>watches</td><td>ver, mirar</td></tr>
    <tr><td><span class="en">study</span></td><td>studies</td><td>estudiar</td></tr>
    <tr><td><span class="en">meet</span></td><td>meets</td><td>reunirse con, conocer</td></tr>
    <tr><td><span class="en">spend time</span></td><td>spends time</td><td>pasar tiempo</td></tr>
    <tr><td><span class="en">see</span></td><td>sees</td><td>ver</td></tr>
    <tr><td><span class="en">relax</span></td><td>relaxes</td><td>descansar</td></tr>
    <tr><td><span class="en">like</span></td><td>likes</td><td>gustar</td></tr>
    <tr><td><span class="en">love</span></td><td>loves</td><td>encantar, amar</td></tr>
    <tr><td><span class="en">want</span></td><td>wants</td><td>querer</td></tr>
    <tr><td><span class="en">know</span></td><td>knows</td><td>saber, conocer</td></tr>
    <tr><td><span class="en">speak</span></td><td>speaks</td><td>hablar (un idioma)</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">like funciona al revés que "gustar"</div><p><span class="en">I like music.</span> = Me gusta la música. En inglés el sujeto es la persona: <span class="en">She likes her job.</span> = A ella le gusta su trabajo.</p></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u2-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: presente simple',
  html: `<p class="lead">Afirmativo, negativo y preguntas. Fíjate siempre en el sujeto: ¿es he, she o it?</p><div data-sets></div>`,
  sets: [
    { title: 'A. Afirmativo', note: 'Escribe el verbo en la forma correcta.', items: [
      { id: 'u2-g01', k: 'blank', q: 'She ___ (work) in a hospital.', a: ['works'], why: 'She → verbo + s: works.' },
      { id: 'u2-g02', k: 'blank', q: 'My parents ___ (cook) the food.', a: ['cook'], why: 'My parents = they: el verbo no cambia.' },
      { id: 'u2-g03', k: 'blank', q: 'He ___ (teach) English.', a: ['teaches'], why: 'teach termina en ch: + es.' },
      { id: 'u2-g04', k: 'blank', q: 'Ana ___ (study) at night.', a: ['studies'], why: 'Consonante + y: y → ies.' },
      { id: 'u2-g05', k: 'blank', q: 'My dad ___ (have) two jobs.', a: ['has'], why: 'have es irregular: he / she has.' },
      { id: 'u2-g06', k: 'mc', q: 'Tom ___ to work by bus.', o: ['go', 'goes', 'gos'], a: 'goes', why: 'go es irregular: goes.' }
    ]},
    { title: 'B. Negativo', items: [
      { id: 'u2-g07', k: 'blank', q: 'I ___ (not / have) a car.', a: ["don't have", 'do not have'], why: 'I → don\'t + verbo base.' },
      { id: 'u2-g08', k: 'blank', q: 'He ___ (not / like) his job.', a: ["doesn't like", 'does not like'], why: 'He → doesn\'t + verbo base (sin -s).' },
      { id: 'u2-g09', k: 'blank', q: 'We ___ (not / work) on Sundays.', a: ["don't work", 'do not work'], why: 'We → don\'t.' },
      { id: 'u2-g10', k: 'mc', instr: '¿Cuál es correcta?', o: ["She doesn't works here.", "She doesn't work here.", "She don't work here."], a: "She doesn't work here.", why: 'She → doesn\'t, y el verbo sin -s.' },
      { id: 'u2-g11', k: 'mc', instr: '¿Cuál es correcta?', o: ['I no work on Sundays.', "I don't work on Sundays.", 'I not work on Sundays.'], a: "I don't work on Sundays.", why: 'En inglés el negativo necesita don\'t.' }
    ]},
    { title: 'C. Preguntas y respuestas cortas', items: [
      { id: 'u2-g12', k: 'mc', q: '___ you like soccer?', o: ['Do', 'Does', 'Are'], a: 'Do', why: 'You → Do.' },
      { id: 'u2-g13', k: 'mc', q: '___ she work on weekends?', o: ['Do', 'Does', 'Is'], a: 'Does', why: 'She → Does.' },
      { id: 'u2-g14', k: 'mc', q: '___ you a student?', o: ['Do', 'Are', 'Does'], a: 'Are', why: 'Con be no se usa do: Are you a student?' },
      { id: 'u2-g15', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'where / they / live', a: ['Where do they live'], show: 'Where do they live?', why: 'Palabra de pregunta + do + sujeto + verbo.' },
      { id: 'u2-g16', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'what / he / do / in his free time', a: ['What does he do in his free time'], show: 'What does he do in his free time?', why: 'He → does, y el verbo do queda en forma base.' },
      { id: 'u2-g17', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'who / you / live with', a: ['Who do you live with'], show: 'Who do you live with?', why: 'En inglés la preposición with va al final.' },
      { id: 'u2-g18', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Do you speak English? (Sí)', a: ['Yes, I do'], show: 'Yes, I do.', why: 'Se responde con el ayudante: Yes, I do (no "Yes, I speak").' },
      { id: 'u2-g19', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Does she live in Peru? (No)', a: ["No, she doesn't", 'No, she does not'], show: "No, she doesn't.", why: 'She → doesn\'t.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario, escucha y escritura ---------- */
U.pages.push({
  id: 'u2-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: trabajos, actividades y conectores',
  html: `<p class="lead">Vocabulario, preposiciones, conectores y dos ejercicios para escuchar.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Trabajos', items: [
      { id: 'u2-v01', k: 'write', instr: 'Traduce al inglés:', q: 'mecánico', a: ['mechanic', 'a mechanic'], why: 'mecánico = mechanic.' },
      { id: 'u2-v02', k: 'write', instr: 'Traduce al inglés:', q: 'contador', a: ['accountant', 'an accountant'], why: 'contador = accountant.' },
      { id: 'u2-v03', k: 'mc', q: "I'm ___ accountant.", o: ['a', 'an', '(nada)'], a: 'an', why: 'accountant empieza con sonido de vocal: an.' },
      { id: 'u2-v04', k: 'mc', q: "She's ___ nurse.", o: ['a', 'an', '(nada)'], a: 'a', why: 'nurse empieza con consonante: a. Y en inglés el artículo es obligatorio.' },
      { id: 'u2-v05', k: 'mc', q: 'A waiter ___ food.', o: ['serves', 'wears', 'fixes'], a: 'serves', why: 'Un mesero sirve comida: serves food.' },
      { id: 'u2-v06', k: 'mc', q: 'A hairdresser ___ hair.', o: ['cooks', 'cuts', 'sells'], a: 'cuts', why: 'cut hair = cortar el pelo.' }
    ]},
    { title: 'B. Actividades', items: [
      { id: 'u2-v07', k: 'mc', q: 'I listen ___ music.', o: ['to', 'at', '(nada)'], a: 'to', why: 'Siempre listen to.' },
      { id: 'u2-v08', k: 'mc', q: 'My brother plays ___ guitar.', o: ['the', 'a', '(nada)'], a: 'the', why: 'play the + instrumento.' },
      { id: 'u2-v09', k: 'mc', q: 'We play ___ tennis on Saturdays.', o: ['the', 'a', '(nada)'], a: '(nada)', why: 'play + deporte, sin artículo: play tennis.' },
      { id: 'u2-v10', k: 'write', instr: 'Traduce al inglés:', q: 'ir al cine', a: ['go to the movies'], why: 'ir al cine = go to the movies.' },
      { id: 'u2-v11', k: 'write', instr: 'Traduce al inglés:', q: 'reunirse con amigos', a: ['meet friends', 'meet my friends'], why: 'reunirse con amigos = meet friends.' }
    ]},
    { title: 'C. in, on, at', items: [
      { id: 'u2-v12', k: 'mc', q: 'I start work ___ 8 a.m.', o: ['in', 'on', 'at'], a: 'at', why: 'Con horas: at.' },
      { id: 'u2-v13', k: 'mc', q: 'She plays tennis ___ Monday.', o: ['in', 'on', 'at'], a: 'on', why: 'Con días: on.' },
      { id: 'u2-v14', k: 'mc', q: 'We watch TV ___ the evening.', o: ['in', 'on', 'at'], a: 'in', why: 'Con partes del día: in the evening.' }
    ]},
    { title: 'D. Conectores y correo', items: [
      { id: 'u2-v15', k: 'mc', q: "I like my job, ___ I don't like my boss.", o: ['and', 'but', 'or'], a: 'but', why: 'Las ideas se oponen: but.' },
      { id: 'u2-v16', k: 'mc', q: "She works at a bank, ___ she's an accountant.", o: ['and', 'but', 'or'], a: 'and', why: 'Agrega información: and.' },
      { id: 'u2-v17', k: 'mc', q: 'In the evening, I watch TV, ___ I read a book.', o: ['and', 'but', 'or'], a: 'or', why: 'Otra posibilidad: or.' },
      { id: 'u2-v18', k: 'mc', instr: '¿Cuál sirve para cerrar un correo informal?', o: ['Write soon.', 'Dear Sir,', 'Sincerely yours,'], a: 'Write soon.', why: 'Write soon, Take care y See you soon son informales.' }
    ]},
    { title: 'E. Escucha', items: [
      { id: 'u2-v19', k: 'listen', instr: 'Escucha y escribe el trabajo.', say: "He's a taxi driver.", a: ['taxi driver', 'a taxi driver'], why: 'taxi driver = taxista.' },
      { id: 'u2-v20', k: 'listen', instr: '¿Qué día enseña inglés?', say: 'She teaches English on Tuesdays.', a: ['Tuesday', 'Tuesdays', 'on Tuesdays', 'on Tuesday'], show: 'Tuesday', why: 'on Tuesdays = los martes.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2A ---------- */
U.pages.push({
  id: 'u2-wb-2a', lesson: 'eWorkbook', skill: '2A · WB p.128', title: 'Como en tu eWorkbook: 2A',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de tu eWorkbook (Workbook p.128). Al lado de cada parte va tu nota en la plataforma. Aquí lo más bajo fue completar el correo con el verbo (14%) y escribir los trabajos (38%).</p><div data-sets></div>`,
  sets: [
    { title: 'A. Elige la forma correcta', note: 'Como WB 2A, ejercicio 1. En la plataforma: 83%.', items: [
      { id: 'u2-w01', k: 'mc', q: 'My uncle ___ a bus every day.', o: ['drives', 'drive', "don't drive"], a: 'drives', why: 'He (my uncle) → verbo + s.' },
      { id: 'u2-w02', k: 'mc', q: 'I ___ Italian, but I speak English.', o: ["don't speak", "doesn't speak", 'speaks'], a: "don't speak", why: 'I → don\'t + verbo base.' },
      { id: 'u2-w03', k: 'mc', q: 'The restaurant ___ on Mondays. It opens on Tuesday.', o: ["doesn't open", "don't open", 'opens'], a: "doesn't open", why: 'It (the restaurant) → doesn\'t + verbo base.' }
    ]},
    { title: 'B. Completa el correo con el verbo', note: 'Como WB 2A, ejercicio 2: son las oraciones de un correo. En la plataforma: 14%.', items: [
      { id: 'u2-w04', k: 'blank', q: 'Hi Daniel! I ___ (work) in a big hotel now.', a: ['work'], why: 'I → verbo sin -s.' },
      { id: 'u2-w05', k: 'blank', q: 'My brother ___ (study) in Xela.', a: ['studies'], why: 'Consonante + y: y → ies.' },
      { id: 'u2-w06', k: 'blank', q: 'He ___ (not / like) the cold weather there.', a: ["doesn't like", 'does not like'], why: 'He → doesn\'t + verbo base, sin -s.' },
      { id: 'u2-w07', k: 'blank', q: 'My parents ___ (have) a small store.', a: ['have'], why: 'They (my parents) → have.' },
      { id: 'u2-w08', k: 'blank', q: 'My mom ___ (fix) phones in the store.', a: ['fixes'], why: 'Termina en x: + es.' },
      { id: 'u2-w09', k: 'blank', q: 'They ___ (not / open) on Sundays.', a: ["don't open", 'do not open'], why: 'They → don\'t + verbo base.' },
      { id: 'u2-w10', k: 'blank', q: 'My dad ___ (have) a guitar, and he plays every night.', a: ['has'], why: 'have es irregular: he has.' },
      { id: 'u2-w11', k: 'blank', q: 'My sister ___ (watch) TV every evening.', a: ['watches'], why: 'Termina en ch: + es.' },
      { id: 'u2-w12', k: 'blank', q: 'Everyone in my family ___ (love) music!', a: ['loves'], why: 'everyone funciona como he / she: loves.' }
    ]},
    { title: 'C. Ordena las letras: ¿qué trabajo es?', note: 'Como WB 2A, ejercicio 3. En la plataforma: 38%. Fíjate bien en cómo se escribe cada trabajo.', items: [
      { id: 'u2-w13', k: 'write', instr: 'Ordena las letras para formar un trabajo:', q: 'S U R N E', a: ['nurse'], why: 'nurse = enfermero/a.' },
      { id: 'u2-w14', k: 'write', instr: 'Ordena las letras para formar un trabajo:', q: 'W E L R Y A', a: ['lawyer'], why: 'lawyer = abogado/a.' },
      { id: 'u2-w15', k: 'write', instr: 'Ordena las letras para formar un trabajo:', q: 'T I R A W E', a: ['waiter'], why: 'waiter = mesero.' },
      { id: 'u2-w16', k: 'write', instr: 'Ordena las letras para formar un trabajo:', q: 'R E C H E T A', a: ['teacher'], why: 'teacher = maestro/a.' },
      { id: 'u2-w17', k: 'write', instr: 'Ordena las letras para formar un trabajo:', q: 'S E S D R E R A H I R', a: ['hairdresser'], why: 'hairdresser = peluquero/a.' },
      { id: 'u2-w18', k: 'write', instr: 'Ordena las letras para formar un trabajo:', q: 'K R C S E L A S E L', a: ['salesclerk'], why: 'salesclerk = vendedor/a de tienda.' },
      { id: 'u2-w19', k: 'write', instr: 'Ordena las letras (son dos palabras):', q: 'L I C O P E · F O R I C E F', a: ['police officer'], why: 'police officer = policía.' }
    ]},
    { title: 'D. Verbos de trabajo', note: 'Como WB 2A, ejercicio 4. En la plataforma: 88%.', items: [
      { id: 'u2-w20', k: 'mc', q: 'A waiter ___ food to customers.', o: ['serves', 'cuts', 'fixes'], a: 'serves', why: 'serve food = servir comida.' },
      { id: 'u2-w21', k: 'mc', q: 'A hairdresser ___ hair.', o: ['cuts', 'drives', 'teaches'], a: 'cuts', why: 'cut hair = cortar el pelo.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2B ---------- */
U.pages.push({
  id: 'u2-wb-2b', lesson: 'eWorkbook', skill: '2B · WB p.129', title: 'Como en tu eWorkbook: 2B',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 2B (p.129): escuchar datos, <i>in / on / at</i>, actividades y el sonido /ə/. En la plataforma te falta el ejercicio 4 y sacaste 0% en el de /ə/.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Escucha nombres, lugares, días y horas', note: 'Como WB 2B, ejercicio 1. En la plataforma: 60%.', items: [
      { id: 'u2-w22', k: 'listen', instr: 'Escucha y escribe el nombre.', say: "My friend's name is Ricardo. R, I, C, A, R, D, O.", a: ['Ricardo'], why: 'R-I-C-A-R-D-O.' },
      { id: 'u2-w23', k: 'listen', instr: '¿En qué ciudad juegan fútbol? Escribe el nombre.', say: 'We play soccer in Antigua on Saturdays.', a: ['Antigua'], why: 'in Antigua: después de in suele venir el lugar.' },
      { id: 'u2-w24', k: 'listen', instr: '¿Qué día es la clase? Escribe el día en inglés.', say: 'The English class is on Thursday evening.', a: ['Thursday', 'on Thursday'], why: 'on + día: on Thursday.' },
      { id: 'u2-w25', k: 'listen', instr: '¿A qué hora empieza la película? (por ejemplo: 7:15)', say: 'The movie starts at eight fifteen.', a: ['8:15'], why: 'at + hora: eight fifteen = 8:15.' }
    ]},
    { title: 'B. in, on o at', note: 'Como WB 2B, ejercicio 2. En la plataforma: 67%.', items: [
      { id: 'u2-w26', k: 'mc', q: 'I play tennis ___ Saturday mornings.', o: ['on', 'in', 'at'], a: 'on', why: 'Con días: on.' },
      { id: 'u2-w27', k: 'mc', q: "The class starts ___ seven o'clock.", o: ['at', 'in', 'on'], a: 'at', why: 'Con horas: at.' },
      { id: 'u2-w28', k: 'mc', q: 'My cousin lives ___ Houston.', o: ['in', 'on', 'at'], a: 'in', why: 'Con ciudades y países: in.' },
      { id: 'u2-w29', k: 'mc', q: 'We watch movies ___ Friday evenings.', o: ['on', 'at', 'in'], a: 'on', why: 'Día + parte del día: on Friday evenings.' }
    ]},
    { title: 'C. Actividades: ¿qué palabra falta?', note: 'Como WB 2B, ejercicio 3. En la plataforma: 63%.', items: [
      { id: 'u2-w30', k: 'mc', q: 'I listen ___ music on the bus.', o: ['to', 'at', '(nada)'], a: 'to', why: 'listen to music.' },
      { id: 'u2-w31', k: 'mc', q: 'We go out ___ dinner on Saturdays.', o: ['for', 'to', 'at'], a: 'for', why: 'go out for dinner.' },
      { id: 'u2-w32', k: 'mc', q: 'I spend time ___ my family on Sundays.', o: ['with', 'to', 'for'], a: 'with', why: 'spend time with.' },
      { id: 'u2-w33', k: 'mc', q: 'My brother plays ___ guitar.', o: ['the', 'a', '(nada)'], a: 'the', why: 'play the + instrumento.' },
      { id: 'u2-w34', k: 'mc', q: 'Do you want to see ___ movie tonight?', o: ['a', 'the', '(nada)'], a: 'a', why: 'see a movie.' }
    ]},
    { title: 'D. Completa con actividades (afirmativo o negativo)', note: 'Como WB 2B, ejercicio 4. En la plataforma: sin hacer.', items: [
      { id: 'u2-w35', k: 'blank', q: 'I ___ (not / watch) TV in the morning.', a: ["don't watch", 'do not watch'], why: 'I → don\'t + verbo base.' },
      { id: 'u2-w36', k: 'blank', q: 'My dad ___ (read) the newspaper every day.', a: ['reads'], why: 'He → reads.' },
      { id: 'u2-w37', k: 'blank', q: 'My sister ___ (not / go) running. She plays tennis.', a: ["doesn't go", 'does not go'], why: 'She → doesn\'t + verbo base.' }
    ]},
    { title: 'E. El sonido /ə/', note: 'Como WB 2B, ejercicio 5. En la plataforma: 0%. Elige la palabra que suena débil, con /ə/.', items: [
      { id: 'u2-w38', k: 'mc', q: '"I want to play tennis."', o: ['to', 'want', 'tennis'], a: 'to', why: 'to suena /tə/, muy suave.' },
      { id: 'u2-w39', k: 'mc', q: '"My brother\'s a doctor."', o: ['a', 'brother', 'My'], a: 'a', why: 'a suena /ə/.' },
      { id: 'u2-w40', k: 'mc', q: '"What do you do?"', o: ['do (la primera)', 'What', 'you'], a: 'do (la primera)', why: 'El primer do es auxiliar y suena /də/. El último do es el verbo y suena fuerte.' },
      { id: 'u2-w41', k: 'mc', q: '"I work for a bank."', o: ['for', 'work', 'bank'], a: 'for', why: 'for suena /fər/, débil.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2C ---------- */
U.pages.push({
  id: 'u2-wb-2c', lesson: 'eWorkbook', skill: '2C · WB p.130', title: 'Como en tu eWorkbook: 2C',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 2C (p.130): preguntas en presente simple. En la plataforma sacaste 40% al completar preguntas y 0% al escribirlas con pistas. Recuerda el orden: <b>palabra de pregunta + do / does + sujeto + verbo base</b>.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Completa la pregunta o la respuesta', note: 'Como WB 2C, ejercicio 1. En la plataforma: 40%.', items: [
      { id: 'u2-w42', k: 'blank', q: '___ you play the guitar?', a: ['Do'], why: 'you → Do.' },
      { id: 'u2-w43', k: 'blank', q: '"Does your brother work here?" "Yes, he ___."', a: ['does'], why: 'Respuesta corta: Yes, he does.' },
      { id: 'u2-w44', k: 'blank', q: '"Do they like cats?" "No, they ___."', a: ["don't", 'do not'], why: 'Respuesta corta: No, they don\'t.' },
      { id: 'u2-w45', k: 'blank', q: '"___ does she live?" "In Mixco."', a: ['Where'], why: 'Un lugar: Where.' },
      { id: 'u2-w46', k: 'blank', q: '"___ do you go to the gym?" "On Mondays and Fridays."', a: ['When'], why: 'Un momento: When.' },
      { id: 'u2-w47', k: 'blank', q: '"___ do you have lunch with?" "With my sister."', a: ['Who'], why: 'Una persona: Who.' },
      { id: 'u2-w48', k: 'blank', q: '"___ does your mom do?" "She\'s a nurse."', a: ['What'], why: 'What does she do? = ¿A qué se dedica?' },
      { id: 'u2-w49', k: 'blank', q: '"___ do you spell your name?" "R-U-B-E-N."', a: ['How'], why: 'How do you spell…?' }
    ]},
    { title: 'B. Ordena las palabras', note: 'Como WB 2C, ejercicio 2. En la plataforma: 75%.', items: [
      { id: 'u2-w50', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'does / where / work / your sister', a: ['Where does your sister work'], show: 'Where does your sister work?', why: 'Where + does + sujeto + verbo.' },
      { id: 'u2-w51', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'they / do / Spanish / speak', a: ['Do they speak Spanish'], show: 'Do they speak Spanish?', why: 'Do + sujeto + verbo.' }
    ]},
    { title: 'C. Escribe preguntas sobre Carlos', note: 'Como WB 2C, ejercicio 3. En la plataforma: 0%. Puedes usar Carlos o he.', items: [
      { id: 'u2-w52', k: 'write', instr: 'Escribe la pregunta:', q: 'where / work', a: ['Where does Carlos work', 'Where does he work'], show: 'Where does Carlos work?', why: 'Carlos = he → does, y el verbo sin -s.' },
      { id: 'u2-w53', k: 'write', instr: 'Escribe la pregunta:', q: 'how / go to work', a: ['How does Carlos go to work', 'How does he go to work'], show: 'How does Carlos go to work?', why: 'How + does + Carlos + go…' },
      { id: 'u2-w54', k: 'write', instr: 'Escribe la pregunta:', q: 'when / finish work', a: ['When does Carlos finish work', 'When does he finish work'], show: 'When does Carlos finish work?', why: 'finish, sin -es, porque does ya lleva la -es.' },
      { id: 'u2-w55', k: 'write', instr: 'Escribe la pregunta de sí o no:', q: 'study / English', a: ['Does Carlos study English', 'Does he study English'], show: 'Does Carlos study English?', why: 'Pregunta de sí o no: Does + Carlos + study.' },
      { id: 'u2-w56', k: 'write', instr: 'Escribe la pregunta:', q: 'what / do / on the weekend', a: ['What does Carlos do on the weekend', 'What does he do on the weekend', 'What does Carlos do on weekends', 'What does he do on weekends'], show: 'What does Carlos do on the weekend?', why: 'What + does + Carlos + do.' },
      { id: 'u2-w57', k: 'write', instr: 'Escribe la pregunta:', q: 'who / live with', a: ['Who does Carlos live with', 'Who does he live with'], show: 'Who does Carlos live with?', why: 'with va al final: Who does he live with?' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 2D y repaso ---------- */
U.pages.push({
  id: 'u2-wb-2d', lesson: 'eWorkbook', skill: '2D y Review · WB p.131–133', title: 'Como en tu eWorkbook: 2D y repaso',
  html: `<p class="lead">Ejercicios nuevos del mismo tipo que los de WB 2D (p.131) y el repaso de la unidad (WB p.132–133). En la plataforma bajaste en encontrar los conectores (0%), en la escucha del repaso (0–33%) y en ordenar preguntas (25%).</p><div data-sets></div>`,
  sets: [
    { title: 'A. ¿Cuál es el conector?', note: 'Como WB 2D, ejercicio 2. En la plataforma: 0%. Los conectores son and, but y or.', items: [
      { id: 'u2-w58', k: 'mc', q: '"I like coffee, but I don\'t like tea."', o: ['but', 'like', 'coffee'], a: 'but', why: 'but une dos ideas opuestas.' },
      { id: 'u2-w59', k: 'mc', q: '"Is she your sister or your cousin?"', o: ['or', 'your', 'is'], a: 'or', why: 'or da dos opciones.' },
      { id: 'u2-w60', k: 'mc', q: '"I work in a hotel, and I study English at night."', o: ['and', 'in', 'at'], a: 'and', why: 'and suma dos ideas.' }
    ]},
    { title: 'B. Elige and, but u or', note: 'Como WB 2D, ejercicios 3 y 4. En la plataforma: 100% y 83%.', items: [
      { id: 'u2-w61', k: 'blank', q: "I'm from Guatemala, ___ I live in Mexico now.", a: ['but'], why: 'Idea opuesta: but.' },
      { id: 'u2-w62', k: 'blank', q: 'Do you want tea ___ coffee?', a: ['or'], why: 'Dos opciones: or.' },
      { id: 'u2-w63', k: 'blank', q: 'I have two brothers: Luis ___ Pedro.', a: ['and'], why: 'Sumar: and.' },
      { id: 'u2-w64', k: 'mc', instr: '¿Cuál sirve para cerrar un correo informal?', o: ['Take care,', 'Hi Lucy,', 'How are things?'], a: 'Take care,', why: 'Take care, Write soon, See you soon cierran el correo.' }
    ]},
    { title: 'C. Escucha y responde', note: 'Como la escucha del repaso, WB p.132. En la plataforma: 33%, 0% y 25%.', items: [
      { id: 'u2-w65', k: 'listen', instr: '¿Cuál es el trabajo de Pablo? Escribe la palabra en inglés.', say: "Hi, I'm Pablo. I'm a nurse, and I work at night in a hospital.", a: ['nurse', 'a nurse'], why: '"I\'m a nurse."' },
      { id: 'u2-w66', k: 'listen', instr: '¿A qué hora empieza a trabajar Lucía? (por ejemplo: 9:00)', say: "I'm Lucía. I'm a receptionist in a hotel, and I start work at seven o'clock.", a: ['7:00', '7', 'seven'], show: '7:00', why: "at seven o'clock = 7:00." },
      { id: 'u2-w67', k: 'listen', instr: '¿Qué instrumento toca Tom? Escribe la palabra en inglés.', say: "On the weekend, Tom plays the guitar and meets friends. He doesn't watch TV.", a: ['guitar', 'the guitar'], why: '"Tom plays the guitar."' },
      { id: 'u2-w68', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'do / what / you / do / on the weekend', a: ['What do you do on the weekend'], show: 'What do you do on the weekend?', why: 'What + do + you + do…' },
      { id: 'u2-w69', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'every day / do / work / you', a: ['Do you work every day'], show: 'Do you work every day?', why: 'Do + you + work + every day.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u2-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>. Al terminar esta unidad toca el repaso de las unidades 1 y 2 (SB p.20–21).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.12 · 2A</td><td>3, 4</td><td>leer sobre personas con dos trabajos; verbos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.13 · 2A</td><td>5, 6, 8</td><td>reglas del presente simple y -s / -es</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.78 · Grammar practice</td><td>1, 2, 3</td><td>afirmativo, negativo y ortografía</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.94 · Vocabulary practice</td><td>1, 2, 3</td><td>trabajos y verbos de trabajo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.14 · 2B</td><td>1, 2</td><td>actividades de tiempo libre</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.95 · Vocabulary practice</td><td>1, 2, 3</td><td>actividades y errores típicos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.16 · 2C</td><td>4, 5</td><td>preguntas y respuestas cortas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.17 · 2C</td><td>7A, 8A</td><td>completar preguntas; quiz del roommate</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.79 · Grammar practice</td><td>1, 2, 3</td><td>orden de palabras y respuestas cortas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.18–19 · 2D</td><td>3, 5, 7, 9</td><td>correo informal, conectores y tu propio correo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.20–21</td><td>Review and Practice 1 y 2</td><td>repaso de las dos unidades</td><td><span class="prio p1">Al terminar</span></td></tr>
    <tr><td><b>WB</b> p.128 · 2A</td><td>1, 2, 3, 4</td><td>presente simple y trabajos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.129 · 2B</td><td>2, 3, 4</td><td>in / on / at y actividades</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.130 · 2C</td><td>1, 2, 3</td><td>preguntas con do / does</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.131 · 2D</td><td>1, 3, 4, 5</td><td>correo y conectores</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.170 · Writing practice</td><td>1, 2, 3, 4</td><td>el correo de Andreas; and, but, or; abrir y cerrar un correo; tu correo a un amigo nuevo</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.132–133</td><td>Review and Practice 2</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 2.4, 2.8, 2.9, 2.11…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.108 y p.114): actividades en pareja.</li>
</ul>
<div class="note tip"><div class="nt">Tu examen de las unidades 1 y 2</div><p>En SB p.21 hay un cuadro Personal Best con una pregunta de cada lección (1A a 2D). Respóndelo completo sin mirar: si puedes, estás listo para la Unidad 3.</p></div>`
});

/* ---------- Repaso de las unidades 1 y 2 ---------- */
U.pages.push({
  id: 'u2-repaso', lesson: 'Repaso', skill: 'Review and Practice', title: 'Repaso de las unidades 1 y 2',
  html: `
<p class="lead">El libro cierra cada dos unidades con un repaso (Review and Practice, SB p.20–21). Aquí tienes ejercicios propios que mezclan las unidades 1 y 2, como lo hace el libro. Después haz el repaso del libro.</p>
<div data-sets></div>
<h3>El cuadro Personal Best (SB p.21)</h3>
<p>Una tarea por lección. Hazla sin mirar tus notas y marca la que puedas hacer bien:</p>
<div data-checklist></div>`,
  sets: [
    { title: 'A. Gramática', items: [
      { id: 'u2-rp01', k: 'mc', q: 'My brother ___ in Mixco.', o: ['works', 'work', 'working'], a: 'works', why: 'He (my brother) → verbo + s (2A).' },
      { id: 'u2-rp02', k: 'mc', q: '___ your wife Guatemalan?', o: ['Is', 'Does', 'Are'], a: 'Is', why: 'Guatemalan es un adjetivo: va con be (1A). Is your wife…?' },
      { id: 'u2-rp03', k: 'mc', q: 'What ___ you do on the weekend?', o: ['do', 'does', 'are'], a: 'do', why: 'Pregunta en presente simple con you: do (2C).' },
      { id: 'u2-rp04', k: 'mc', q: "Jack isn't ___ electrician.", o: ['an', 'a', 'the'], a: 'an', why: 'Trabajos con a / an; electrician empieza con sonido de vocal (2A).' },
      { id: 'u2-rp05', k: 'mc', q: 'My sister lives with ___ husband.', o: ['her', 'his', 'their'], a: 'her', why: 'El esposo de mi hermana: her (1C).' },
      { id: 'u2-rp06', k: 'mc', q: 'This is ___ car. (el carro de Juan)', o: ["Juan's", 'Juan', "Juans'"], a: "Juan's", why: "Posesivo: nombre + 's (1C)." },
      { id: 'u2-rp07', k: 'blank', q: 'He ___ (not / work) on Sundays.', a: ["doesn't work", 'does not work'], why: 'He → doesn\'t + verbo base (2A).' },
      { id: 'u2-rp08', k: 'blank', q: 'She ___ (teach) English.', a: ['teaches'], why: 'teach termina en ch: + es (2A).' },
      { id: 'u2-rp09', k: 'write', instr: 'Ordena las palabras para formar la pregunta:', q: 'do / where / work / you', a: ['Where do you work'], show: 'Where do you work?', why: 'Palabra de pregunta + do + sujeto + verbo (2C).' },
      { id: 'u2-rp10', k: 'write', instr: 'Escribe la pregunta con does:', q: 'your brother / play the guitar', a: ['Does your brother play the guitar'], show: 'Does your brother play the guitar?', why: 'Does + sujeto + verbo base (2C).' }
    ]},
    { title: 'B. Vocabulario: ¿cuál es diferente?', items: [
      { id: 'u2-rp11', k: 'mc', q: 'Mexico · Irish · Brazil · Peru', o: ['Irish', 'Mexico', 'Brazil', 'Peru'], a: 'Irish', why: 'Irish es nacionalidad; los demás son países (1A).' },
      { id: 'u2-rp12', k: 'mc', q: 'nurse · waiter · fix · accountant', o: ['fix', 'nurse', 'waiter', 'accountant'], a: 'fix', why: 'fix es un verbo de trabajo; los demás son trabajos (2A).' },
      { id: 'u2-rp13', k: 'mc', q: 'wallet · keys · umbrella · Japanese', o: ['Japanese', 'wallet', 'keys', 'umbrella'], a: 'Japanese', why: 'Japanese es nacionalidad; los demás son objetos personales (1C).' },
      { id: 'u2-rp14', k: 'mc', q: 'sixty · thirteen · eighty · fifty', o: ['thirteen', 'sixty', 'eighty', 'fifty'], a: 'thirteen', why: 'thirteen termina en -teen; los demás son decenas con -ty (1A).' },
      { id: 'u2-rp15', k: 'mc', instr: 'Para cerrar un correo informal escribes…', o: ['Write soon,', 'Dear Sir,', 'How are you?'], a: 'Write soon,', why: 'Write soon, Take care y See you soon cierran un correo informal (2D).' },
      { id: 'u2-rp16', k: 'mc', instr: 'No entendiste algo. Dices…', o: ['Sorry, could you say that again, please?', 'What?', 'Again!'], a: 'Sorry, could you say that again, please?', why: 'Así se pide aclaración con cortesía (1D).' },
      { id: 'u2-rp17', k: 'mc', q: 'I like tea, ___ I don\'t like coffee.', o: ['but', 'or', 'and'], a: 'but', why: 'but une dos ideas opuestas (2D).' }
    ]}
  ],
  checklist: [
    '1A · Nombro cinco nacionalidades.',
    '1A · Escribo dos oraciones sobre mí con be: una afirmativa y una negativa.',
    '1B · Escribo tres oraciones simples con be.',
    '1C · Nombro cinco cosas que llevo en mi bolsa.',
    '1C · Escribo tres oraciones con his, her y their.',
    '1D · Digo dos frases para pedir aclaración.',
    '2A · Nombro cinco trabajos.',
    '2A · Escribo tres oraciones sobre mis amigos en presente simple.',
    '2C · Escribo una pregunta de sí o no con do o does.',
    '2C · Escribo tres preguntas para alguien que acabo de conocer.',
    '2D · Digo dos expresiones para cerrar un correo informal.',
    '2D · Escribo una oración con but y otra con or.'
  ]
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u2-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Afirmativo</b></td><td>I work · she work<b>s</b> · he teach<b>es</b> · she stud<b>ies</b> · he <b>has</b></td></tr>
    <tr><td><b>Negativo</b></td><td>I <b>don't</b> work · she <b>doesn't</b> work</td></tr>
    <tr><td><b>Preguntas</b></td><td><b>Do</b> you work? <b>Does</b> she work? → Yes, I do. / No, she doesn't.</td></tr>
    <tr><td><b>Wh-</b></td><td>What / Where / When / Who / Why / How + do / does…?</td></tr>
    <tr><td><b>be o do</b></td><td>Are you a student? · Do you study?</td></tr>
    <tr><td><b>Trabajo</b></td><td>I'm <b>a</b> nurse. She's <b>an</b> accountant. What do you do?</td></tr>
    <tr><td><b>Actividades</b></td><td>play tennis · play the guitar · listen to music · go to the movies</td></tr>
    <tr><td><b>Tiempo</b></td><td>at 7:30 · on Monday · in the evening</td></tr>
    <tr><td><b>Correo</b></td><td>Hi…, / Write soon. · and · but · or</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>La Unidad 3, <i>People in my life</i>, trae los adverbios de frecuencia (always, never…), los verbos love, like, hate, enjoy y don't mind con -ing, el vocabulario de la familia y cómo hacer planes. Empiézala cuando termines el repaso de SB p.20–21.</p>
<button class="cta next-unit" type="button" data-goto="u3-inicio">Ir a la Unidad 3</button>`,
  checklist: [
    'Uso el presente simple para hechos y rutinas.',
    'Agrego -s, -es o -ies con he, she e it.',
    'Hago el negativo con don\'t / doesn\'t + verbo base.',
    'Hago preguntas con do / does y respondo Yes, I do / No, she doesn\'t.',
    'Uso what, where, when, who, why y how en preguntas.',
    'Sé cuándo usar be y cuándo usar do.',
    'Digo mi trabajo con a / an: I\'m a nurse.',
    'Conozco 20 trabajos y sus verbos: fix cars, serve food…',
    'Hablo de mi tiempo libre con el verbo correcto: play tennis, listen to music.',
    'Uso in, on y at con horas, días y partes del día.',
    'Reconozco el sonido /ə/ en las palabras pequeñas.',
    'Escribo un correo informal con saludo, despedida y conectores.'
  ]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
