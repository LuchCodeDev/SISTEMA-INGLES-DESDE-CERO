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
<p class="lead">El presente simple sirve para hablar de <b>hechos</b> y de <b>rutinas</b>: lo que haces normalmente. Es el tiempo verbal más usado después de <i>be</i>. Está en SB p.13 (cuadro Grammar) y en Grammar practice p.78.</p>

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
<p class="lead">Para el negativo se usa un ayudante: <b>don't</b> o <b>doesn't</b>. Después, el verbo vuelve a su forma base, sin -s. Está en SB p.13 (cuadro Grammar) y en Grammar practice p.78.</p>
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
<p class="lead">La -s de he / she / it suena de tres maneras. Es la misma regla que aprendiste con los plurales. Es el ejercicio 7 de SB p.13 (<i>Pronunciation: -s and -es endings</i>).</p>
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
<p class="lead">Las profesiones de la lección 2A. Para decir tu trabajo usas <b>be + a / an + trabajo</b>. Están en SB p.12 y en Vocabulary practice p.94.</p>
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
<p class="lead">Estos verbos van con palabras fijas. Apréndelos en pareja (verbo + complemento), no sueltos. Están en Vocabulary practice p.94.</p>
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
<p class="lead">Cada actividad va con un verbo fijo. Apréndelas como frases completas. Están en SB p.14 y en Vocabulary practice p.95.</p>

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
<p class="lead">Al escuchar no necesitas entender cada palabra. Busca los datos clave: <b>nombres, lugares, días y horas</b>. Es el cuadro Skill de SB p.14 y el Listening builder de SB p.15.</p>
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
<p class="lead">Para preguntar en presente simple (con todos los verbos menos <i>be</i>) necesitas el ayudante <b>do</b> o <b>does</b> al principio. Está en SB p.16 (cuadro Grammar) y en Grammar practice p.79.</p>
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
<p class="lead">En las preguntas, <i>do</i> y <i>does</i> casi no se oyen: se dicen rápido y débil. Las palabras importantes van fuertes. Es el ejercicio 6 de SB p.17 (<i>Pronunciation: auxiliary verbs do and does in questions</i>).</p>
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
<p class="lead"><i>and, but</i> y <i>or</i> unen ideas. Sin ellos escribes oraciones sueltas; con ellos, un texto. Es el Text builder de SB p.19.</p>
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
 "id": "u2-ewb-2a",
 "lesson": "eWorkbook",
 "skill": "2A · Language",
 "title": "Como en tu eWorkbook: 2A",
 "html": "<p class=\"lead\">Las mismas actividades de tu plataforma (<i>Level 1 eWorkbook</i>, Unit 2), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Cada actividad dice tu nota en la plataforma (primer intento / último).</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: elige la forma correcta",
   "note": "Como en la plataforma: elige la forma del presente simple. Tu nota en la plataforma: 83% / 83%.",
   "items": [
    {
     "id": "u2-ew001",
     "k": "mc",
     "q": "My dad ___ a taxi in Guatemala City.",
     "o": [
      "drives",
      "drive",
      "don't drive"
     ],
     "a": "drives",
     "why": "he → drives."
    },
    {
     "id": "u2-ew002",
     "k": "mc",
     "q": "Ana is a nurse. She ___ English.",
     "o": [
      "doesn't teach",
      "teach",
      "teaches not"
     ],
     "a": "doesn't teach",
     "why": "Negativo: doesn't + verbo."
    },
    {
     "id": "u2-ew003",
     "k": "mc",
     "q": "We ___ work at eight o'clock.",
     "o": [
      "start",
      "starts",
      "doesn't start"
     ],
     "a": "start",
     "why": "we → start."
    },
    {
     "id": "u2-ew004",
     "k": "mc",
     "q": "My cousins ___ in Mixco.",
     "o": [
      "live",
      "lives",
      "doesn't live"
     ],
     "a": "live",
     "why": "they → live."
    },
    {
     "id": "u2-ew005",
     "k": "mc",
     "q": "Pedro ___ meat. He eats only vegetables.",
     "o": [
      "doesn't eat",
      "don't eat",
      "eats"
     ],
     "a": "doesn't eat",
     "why": "he → doesn't eat."
    },
    {
     "id": "u2-ew006",
     "k": "mc",
     "q": "I ___ a uniform at work.",
     "o": [
      "don't wear",
      "doesn't wear",
      "wears"
     ],
     "a": "don't wear",
     "why": "I → don't wear."
    }
   ]
  },
  {
   "title": "2 · Grammar: el correo de Lucía",
   "note": "Como en la plataforma: completa con el presente simple del verbo entre paréntesis. Tu nota en la plataforma: 71% / 14%.",
   "items": [
    {
     "id": "u2-ew007",
     "k": "blank",
     "q": "I ___ (work) in a hotel in Antigua.",
     "a": [
      "work"
     ],
     "why": "I → work."
    },
    {
     "id": "u2-ew008",
     "k": "blank",
     "q": "My job ___ (start) at seven in the morning.",
     "a": [
      "starts"
     ],
     "why": "it → starts."
    },
    {
     "id": "u2-ew009",
     "k": "blank",
     "q": "I ___ (not have) a car, so I take the bus.",
     "a": [
      "don't have",
      "do not have"
     ],
     "show": "don't have",
     "why": "I → don't have."
    },
    {
     "id": "u2-ew010",
     "k": "blank",
     "q": "My manager ___ (speak) three languages.",
     "a": [
      "speaks"
     ],
     "why": "he → speaks."
    },
    {
     "id": "u2-ew011",
     "k": "blank",
     "q": "He ___ (teach) me new words every day.",
     "a": [
      "teaches"
     ],
     "why": "teach → teaches (+es)."
    },
    {
     "id": "u2-ew012",
     "k": "blank",
     "q": "The guests ___ (not go) to bed early.",
     "a": [
      "don't go",
      "do not go"
     ],
     "show": "don't go",
     "why": "they → don't go."
    },
    {
     "id": "u2-ew013",
     "k": "blank",
     "q": "My sister ___ (study) English, too.",
     "a": [
      "studies"
     ],
     "why": "study → studies (y → ies)."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: /s/, /z/ o /ɪz/",
   "note": "Como en la plataforma: escucha y elige el sonido final del verbo. Después repite. Tu nota en la plataforma: 13% / 38%.",
   "items": [
    {
     "id": "u2-ew014",
     "k": "mc",
     "keepOrder": true,
     "say": "Mario works in a bank.",
     "q": "Mario works in a bank.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/s/",
     "why": "works: /s/."
    },
    {
     "id": "u2-ew015",
     "k": "mc",
     "keepOrder": true,
     "say": "Rosa teaches English.",
     "q": "Rosa teaches English.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/ɪz/",
     "why": "teaches: /ɪz/ (sílaba extra)."
    },
    {
     "id": "u2-ew016",
     "k": "mc",
     "keepOrder": true,
     "say": "He lives in Xela.",
     "q": "He lives in Xela.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/z/",
     "why": "lives: /z/."
    },
    {
     "id": "u2-ew017",
     "k": "mc",
     "keepOrder": true,
     "say": "She fixes computers.",
     "q": "She fixes computers.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/ɪz/",
     "why": "fixes: /ɪz/."
    },
    {
     "id": "u2-ew018",
     "k": "mc",
     "keepOrder": true,
     "say": "My brother drives a bus.",
     "q": "My brother drives a bus.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/z/",
     "why": "drives: /z/."
    },
    {
     "id": "u2-ew019",
     "k": "mc",
     "keepOrder": true,
     "say": "Ana cooks dinner.",
     "q": "Ana cooks dinner.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/s/",
     "why": "cooks: /s/."
    },
    {
     "id": "u2-ew020",
     "k": "mc",
     "keepOrder": true,
     "say": "The store closes at nine.",
     "q": "The store closes at nine.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/ɪz/",
     "why": "closes: /ɪz/."
    },
    {
     "id": "u2-ew021",
     "k": "mc",
     "keepOrder": true,
     "say": "He plays the guitar.",
     "q": "He plays the guitar.",
     "o": [
      "/s/",
      "/z/",
      "/ɪz/"
     ],
     "a": "/z/",
     "why": "plays: /z/."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: ordena las letras",
   "note": "Como en la plataforma: ordena las letras para escribir el trabajo. Tu nota en la plataforma: 88% / -.",
   "items": [
    {
     "id": "u2-ew022",
     "k": "blank",
     "q": "My aunt is a (SERUN) ___. She works in a hospital.",
     "a": [
      "nurse"
     ],
     "why": "nurse = enfermera."
    },
    {
     "id": "u2-ew023",
     "k": "blank",
     "q": "A (CHEMINAC) ___ fixes cars.",
     "a": [
      "mechanic"
     ],
     "why": "mechanic."
    },
    {
     "id": "u2-ew024",
     "k": "blank",
     "q": "My uncle is a (WAYLER) ___. He works in an office in Zone 10.",
     "a": [
      "lawyer"
     ],
     "why": "lawyer = abogado."
    },
    {
     "id": "u2-ew025",
     "k": "blank",
     "q": "The (TIAWRE) ___ brings our food.",
     "a": [
      "waiter"
     ],
     "why": "waiter = mesero."
    },
    {
     "id": "u2-ew026",
     "k": "blank",
     "q": "Our (HECTARE) ___ is very nice. She teaches us math.",
     "a": [
      "teacher"
     ],
     "why": "teacher."
    },
    {
     "id": "u2-ew027",
     "k": "blank",
     "q": "A (SITTEND) ___ looks at your teeth.",
     "a": [
      "dentist"
     ],
     "why": "dentist."
    },
    {
     "id": "u2-ew028",
     "k": "blank",
     "q": "Ask the (TROUGUEDI) ___. He knows Antigua very well.",
     "a": [
      "tour guide"
     ],
     "why": "tour guide = guía de turistas."
    },
    {
     "id": "u2-ew029",
     "k": "blank",
     "q": "My (RESSDRAIHER) ___ cuts my hair every month.",
     "a": [
      "hairdresser"
     ],
     "why": "hairdresser = estilista."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: verbos de trabajo",
   "note": "Como en la plataforma: completa con el verbo de trabajo correcto. Tu nota en la plataforma: 100% / -.",
   "items": [
    {
     "id": "u2-ew030",
     "k": "blank",
     "q": "A chef ___ food in a restaurant.",
     "a": [
      "cooks"
     ],
     "why": "cook → cooks."
    },
    {
     "id": "u2-ew031",
     "k": "blank",
     "q": "A taxi driver ___ a car all day.",
     "a": [
      "drives"
     ],
     "why": "drive → drives."
    },
    {
     "id": "u2-ew032",
     "k": "blank",
     "q": "A salesclerk ___ things in a store.",
     "a": [
      "sells"
     ],
     "why": "sell → sells."
    },
    {
     "id": "u2-ew033",
     "k": "blank",
     "q": "A mechanic ___ cars.",
     "a": [
      "fixes",
      "repairs"
     ],
     "show": "fixes",
     "why": "fix → fixes."
    },
    {
     "id": "u2-ew034",
     "k": "blank",
     "q": "A businessperson usually ___ a suit.",
     "a": [
      "wears"
     ],
     "why": "wear a suit."
    },
    {
     "id": "u2-ew035",
     "k": "blank",
     "q": "A police officer ___ people.",
     "a": [
      "helps"
     ],
     "why": "help → helps."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 2B ---------- */
U.pages.push({
 "id": "u2-ewb-2b",
 "lesson": "eWorkbook",
 "skill": "2B · Skills",
 "title": "Como en tu eWorkbook: 2B",
 "html": "<p class=\"lead\">Janet y Daniel hablan por teléfono. Escucha nombres, lugares, días y horas.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: nombres y lugares",
   "note": "Como en la plataforma: escucha y elige el nombre o lugar que oyes. Tu nota en la plataforma: 60% / -.",
   "audio": {
    "label": "Two friends",
    "say": [
     "Hi, Janet! It's Daniel. How are you?",
     "Hi, Daniel! I'm good. I'm in Denver with my sister, Valeria.",
     "Oh, nice! What does Valeria do there?",
     "She works in a pharmacy on Oak Street. She plays volleyball at six o'clock every morning.",
     "Wow! And on the weekend?",
     "On Saturday, we go out for dinner at a Mexican restaurant. In the evening, we watch a movie.",
     "Sounds great! Say hi to Valeria from me."
    ]
   },
   "items": [
    {
     "id": "u2-ew036",
     "k": "mc",
     "keepOrder": true,
     "q": "Name 1",
     "o": [
      "Janet",
      "Jenny",
      "Jane"
     ],
     "a": "Janet",
     "why": "\"Hi, Janet!\""
    },
    {
     "id": "u2-ew037",
     "k": "mc",
     "keepOrder": true,
     "q": "Name 2",
     "o": [
      "Danny",
      "Daniel",
      "David"
     ],
     "a": "Daniel",
     "why": "\"It's Daniel.\""
    },
    {
     "id": "u2-ew038",
     "k": "mc",
     "keepOrder": true,
     "q": "City",
     "o": [
      "Dallas",
      "Denver",
      "Detroit"
     ],
     "a": "Denver",
     "why": "\"I'm in Denver\"."
    },
    {
     "id": "u2-ew039",
     "k": "mc",
     "keepOrder": true,
     "q": "Janet's sister",
     "o": [
      "Victoria",
      "Valeria",
      "Vanessa"
     ],
     "a": "Valeria",
     "why": "\"my sister, Valeria\"."
    },
    {
     "id": "u2-ew040",
     "k": "mc",
     "keepOrder": true,
     "q": "Street",
     "o": [
      "Oak Street",
      "Park Street",
      "Main Street"
     ],
     "a": "Oak Street",
     "why": "\"on Oak Street\"."
    }
   ]
  },
  {
   "title": "2 · Listening: in, on, at",
   "note": "Como en la plataforma: completa con in, on o at. Después escucha otra vez. Tu nota en la plataforma: 67% / -.",
   "items": [
    {
     "id": "u2-ew041",
     "k": "mc",
     "keepOrder": true,
     "q": "Valeria works ___ a pharmacy.",
     "o": [
      "in",
      "on",
      "at"
     ],
     "a": "in",
     "why": "in + un lugar."
    },
    {
     "id": "u2-ew042",
     "k": "mc",
     "keepOrder": true,
     "q": "The pharmacy is ___ Oak Street.",
     "o": [
      "in",
      "on",
      "at"
     ],
     "a": "on",
     "why": "on + calle."
    },
    {
     "id": "u2-ew043",
     "k": "mc",
     "keepOrder": true,
     "q": "She plays volleyball ___ six o'clock.",
     "o": [
      "in",
      "on",
      "at"
     ],
     "a": "at",
     "why": "at + hora."
    },
    {
     "id": "u2-ew044",
     "k": "mc",
     "keepOrder": true,
     "q": "They go out for dinner ___ Saturday.",
     "o": [
      "in",
      "on",
      "at"
     ],
     "a": "on",
     "why": "on + día."
    },
    {
     "id": "u2-ew045",
     "k": "mc",
     "keepOrder": true,
     "q": "They watch a movie ___ the evening.",
     "o": [
      "in",
      "on",
      "at"
     ],
     "a": "in",
     "why": "in the evening."
    },
    {
     "id": "u2-ew046",
     "k": "mc",
     "keepOrder": true,
     "q": "Janet is ___ Denver.",
     "o": [
      "in",
      "on",
      "at"
     ],
     "a": "in",
     "why": "in + ciudad."
    }
   ]
  },
  {
   "title": "3 · Listening: une las actividades",
   "note": "Como en la plataforma: une el verbo con el resto de la actividad. Tu nota en la plataforma: 63% / -.",
   "items": [
    {
     "id": "u2-ew047",
     "k": "match",
     "pairs": [
      [
       "play",
       "the guitar"
      ],
      [
       "read",
       "the newspaper"
      ],
      [
       "meet",
       "friends"
      ]
     ],
     "why": "Actividades del libro."
    },
    {
     "id": "u2-ew048",
     "k": "match",
     "pairs": [
      [
       "spend time",
       "with my family"
      ],
      [
       "go out",
       "for coffee"
      ],
      [
       "watch",
       "TV"
      ]
     ],
     "why": "Frases fijas."
    },
    {
     "id": "u2-ew049",
     "k": "match",
     "pairs": [
      [
       "listen",
       "to the radio"
      ],
      [
       "go",
       "to the movies"
      ]
     ],
     "why": "listen to; go to."
    }
   ]
  },
  {
   "title": "4 · Listening: completa con actividades",
   "note": "Como en la plataforma: completa con una actividad del ejercicio 3 en la forma correcta. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u2-ew050",
     "k": "blank",
     "q": "Rosa is a singer, and she also ___. (la guitarra)",
     "a": [
      "plays the guitar"
     ],
     "why": "she → plays."
    },
    {
     "id": "u2-ew051",
     "k": "blank",
     "q": "My grandfather ___ every morning with his coffee. (el periódico)",
     "a": [
      "reads the newspaper"
     ],
     "why": "he → reads."
    },
    {
     "id": "u2-ew052",
     "k": "blank",
     "q": "On Sundays, I ___. We have lunch at my grandma's house. (familia)",
     "a": [
      "spend time with my family"
     ],
     "why": "spend time with my family."
    },
    {
     "id": "u2-ew053",
     "k": "blank",
     "q": "We don't cook on Fridays. We ___. (salir a cenar)",
     "a": [
      "go out for dinner"
     ],
     "why": "go out for dinner."
    },
    {
     "id": "u2-ew054",
     "k": "blank",
     "q": "My brother ___ in the car. He likes the news. (la radio)",
     "a": [
      "listens to the radio"
     ],
     "why": "he → listens to."
    },
    {
     "id": "u2-ew055",
     "k": "blank",
     "q": "On Saturday night, we ___. We love popcorn! (al cine)",
     "a": [
      "go to the movies"
     ],
     "why": "go to the movies."
    }
   ]
  },
  {
   "title": "5 · Listening: el sonido /ə/",
   "note": "En la plataforma subrayas las palabras con /ə/. Aquí escucha y elige la palabra que suena débil, con /ə/. Después repite. Tu nota en la plataforma: 0% / -.",
   "items": [
    {
     "id": "u2-ew056",
     "k": "mc",
     "keepOrder": true,
     "say": "Do you like music?",
     "q": "Do you like music?",
     "o": [
      "do",
      "like",
      "music"
     ],
     "a": "do",
     "why": "do suena débil: /də/."
    },
    {
     "id": "u2-ew057",
     "k": "mc",
     "keepOrder": true,
     "say": "My sister's a teacher.",
     "q": "My sister's a teacher.",
     "o": [
      "sister",
      "a",
      "teacher"
     ],
     "a": "a",
     "why": "a suena /ə/."
    },
    {
     "id": "u2-ew058",
     "k": "mc",
     "keepOrder": true,
     "say": "I go to the gym.",
     "q": "I go to the gym.",
     "o": [
      "go",
      "to",
      "gym"
     ],
     "a": "to",
     "why": "to suena /tə/."
    },
    {
     "id": "u2-ew059",
     "k": "mc",
     "keepOrder": true,
     "say": "Tea or coffee?",
     "q": "Tea or coffee?",
     "o": [
      "tea",
      "or",
      "coffee"
     ],
     "a": "or",
     "why": "or suena débil."
    },
    {
     "id": "u2-ew060",
     "k": "mc",
     "keepOrder": true,
     "say": "I have a cat and a dog.",
     "q": "I have a cat and a dog.",
     "o": [
      "have",
      "and",
      "dog"
     ],
     "a": "and",
     "why": "and suena /ən/."
    },
    {
     "id": "u2-ew061",
     "k": "mc",
     "keepOrder": true,
     "say": "She works from nine to five.",
     "q": "She works from nine to five.",
     "o": [
      "works",
      "from",
      "nine"
     ],
     "a": "from",
     "why": "from suena /frəm/."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 2C ---------- */
U.pages.push({
 "id": "u2-ewb-2c",
 "lesson": "eWorkbook",
 "skill": "2C · Language",
 "title": "Como en tu eWorkbook: 2C",
 "html": "<p class=\"lead\">Las preguntas en presente simple y la pronunciación de <i>do</i> y <i>does</i>, como en tu plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: completa con el cuadro",
   "note": "Como en la plataforma: completa con las palabras del cuadro. Tu nota en la plataforma: 60% / 40%.",
   "bank": [
    "Do",
    "Does",
    "does",
    "don't",
    "What",
    "Where",
    "When",
    "Who",
    "How",
    "doesn't"
   ],
   "items": [
    {
     "id": "u2-ew062",
     "k": "drop",
     "q": "___ you play basketball?",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "Do",
     "why": "you → Do."
    },
    {
     "id": "u2-ew063",
     "k": "drop",
     "q": "\"Does Marta live here?\" \"Yes, she ___.\"",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "does",
     "why": "Respuesta corta: Yes, she does."
    },
    {
     "id": "u2-ew064",
     "k": "drop",
     "q": "___ does your brother work? In a bank?",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "Where",
     "why": "Where = dónde."
    },
    {
     "id": "u2-ew065",
     "k": "drop",
     "q": "\"Do you like fish?\" \"No, I ___.\"",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "don't",
     "why": "Respuesta corta: No, I don't."
    },
    {
     "id": "u2-ew066",
     "k": "drop",
     "q": "___ do you live with? With my parents.",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "Who",
     "why": "Who = quién."
    },
    {
     "id": "u2-ew067",
     "k": "drop",
     "q": "___ do you finish work? At six.",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "When",
     "why": "When = cuándo."
    },
    {
     "id": "u2-ew068",
     "k": "drop",
     "q": "___ your sister speak English?",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "Does",
     "why": "she → Does."
    },
    {
     "id": "u2-ew069",
     "k": "drop",
     "q": "___ do you do on weekends?",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "What",
     "why": "What = qué."
    },
    {
     "id": "u2-ew070",
     "k": "drop",
     "q": "___ does he get to work? By bus.",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "How",
     "why": "How = cómo."
    },
    {
     "id": "u2-ew071",
     "k": "drop",
     "q": "\"Does Luis drive?\" \"No, he ___.\"",
     "o": [
      "Do",
      "Does",
      "does",
      "don't",
      "What",
      "Where",
      "When",
      "Who",
      "How",
      "doesn't"
     ],
     "a": "doesn't",
     "why": "Respuesta corta: No, he doesn't."
    }
   ]
  },
  {
   "title": "2 · Grammar: ordena las preguntas",
   "note": "Como en la plataforma: toca las palabras en orden para formar la pregunta. Tu nota en la plataforma: 75% / -.",
   "items": [
    {
     "id": "u2-ew072",
     "k": "order",
     "w": [
      "Where",
      "does",
      "she",
      "work",
      "?"
     ],
     "why": "Where + does + she + verbo."
    },
    {
     "id": "u2-ew073",
     "k": "order",
     "w": [
      "Do",
      "you",
      "live",
      "in",
      "Mixco",
      "?"
     ],
     "why": "Do + you + verbo."
    },
    {
     "id": "u2-ew074",
     "k": "order",
     "w": [
      "What",
      "time",
      "do",
      "they",
      "start",
      "?"
     ],
     "why": "What time + do + they."
    },
    {
     "id": "u2-ew075",
     "k": "order",
     "w": [
      "Does",
      "your",
      "dad",
      "cook",
      "?"
     ],
     "why": "Does + sujeto + verbo."
    },
    {
     "id": "u2-ew076",
     "k": "order",
     "w": [
      "How",
      "do",
      "you",
      "get",
      "to",
      "school",
      "?"
     ],
     "why": "How + do + you + verbo."
    },
    {
     "id": "u2-ew077",
     "k": "order",
     "w": [
      "When",
      "does",
      "the",
      "store",
      "open",
      "?"
     ],
     "why": "When + does + sujeto."
    },
    {
     "id": "u2-ew078",
     "k": "order",
     "w": [
      "Who",
      "do",
      "you",
      "live",
      "with",
      "?"
     ],
     "why": "La preposición va al final."
    },
    {
     "id": "u2-ew079",
     "k": "order",
     "w": [
      "What",
      "does",
      "Ana",
      "do",
      "?"
     ],
     "why": "¿A qué se dedica Ana?"
    }
   ]
  },
  {
   "title": "3 · Grammar: preguntas sobre Óscar",
   "note": "Como en la plataforma: escribe la pregunta con las palabras dadas. Tu nota en la plataforma: 0% / 0%.",
   "items": [
    {
     "id": "u2-ew080",
     "k": "write",
     "q": "where / Óscar / live?",
     "a": [
      "Where does Óscar live",
      "Where does he live",
      "Where does Oscar live"
     ],
     "show": "Where does Óscar live?",
     "why": "Where + does + sujeto + verbo."
    },
    {
     "id": "u2-ew081",
     "k": "write",
     "q": "how / he / get to work?",
     "a": [
      "How does he get to work",
      "How does Óscar get to work",
      "How does Oscar get to work"
     ],
     "show": "How does he get to work?",
     "why": "How + does + he."
    },
    {
     "id": "u2-ew082",
     "k": "write",
     "q": "what time / he / start work?",
     "a": [
      "What time does he start work",
      "What time does Óscar start work",
      "What time does Oscar start work"
     ],
     "show": "What time does he start work?",
     "why": "What time + does."
    },
    {
     "id": "u2-ew083",
     "k": "write",
     "q": "he / like / his job?",
     "a": [
      "Does he like his job",
      "Does Óscar like his job",
      "Does Oscar like his job"
     ],
     "show": "Does he like his job?",
     "why": "Pregunta de sí/no: Does…?"
    },
    {
     "id": "u2-ew084",
     "k": "write",
     "q": "what / he / do / on weekends?",
     "a": [
      "What does he do on weekends",
      "What does Óscar do on weekends",
      "What does Oscar do on weekends"
     ],
     "show": "What does he do on weekends?",
     "why": "What + does + he + do."
    },
    {
     "id": "u2-ew085",
     "k": "write",
     "q": "he / have / any children?",
     "a": [
      "Does he have any children",
      "Does Óscar have any children",
      "Does Oscar have any children"
     ],
     "show": "Does he have any children?",
     "why": "Does + he + have."
    }
   ]
  },
  {
   "title": "4 · Pronunciation: do y does",
   "note": "En la plataforma grabas tu voz. Aquí escucha: en las preguntas, ¿do y does suenan fuertes o débiles? Después repite. Tu nota en la plataforma: 100% / -.",
   "items": [
    {
     "id": "u2-ew086",
     "k": "mc",
     "keepOrder": true,
     "say": "Where do you live?",
     "q": "Where do you live?",
     "o": [
      "débil",
      "fuerte"
     ],
     "a": "débil",
     "why": "En la pregunta: /də/."
    },
    {
     "id": "u2-ew087",
     "k": "mc",
     "keepOrder": true,
     "say": "Does she work here?",
     "q": "Does she work here?",
     "o": [
      "débil",
      "fuerte"
     ],
     "a": "débil",
     "why": "En la pregunta: /dəz/."
    },
    {
     "id": "u2-ew088",
     "k": "mc",
     "keepOrder": true,
     "say": "Yes, I do.",
     "q": "\"Do you like it?\" \"Yes, I do.\"",
     "o": [
      "débil",
      "fuerte"
     ],
     "a": "fuerte",
     "why": "Al final, en la respuesta corta: fuerte."
    },
    {
     "id": "u2-ew089",
     "k": "mc",
     "keepOrder": true,
     "say": "Yes, he does.",
     "q": "\"Does he drive?\" \"Yes, he does.\"",
     "o": [
      "débil",
      "fuerte"
     ],
     "a": "fuerte",
     "why": "En la respuesta corta: fuerte."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 2D ---------- */
U.pages.push({
 "id": "u2-ewb-2d",
 "lesson": "eWorkbook",
 "skill": "2D · Skills",
 "title": "Como en tu eWorkbook: 2D",
 "html": "<p class=\"lead\">Carla le escribe un correo informal a su amiga Sara.</p>\n<div class=\"email\">\n  <div class=\"ehead\"><b>To:</b> Sara<br><b>Subject:</b> My new job!</div>\n  <div class=\"ebody\"><p>Hi Sara,</p><p>How are you? I have big news: I have a new job, and I love it! I work at a hotel in Panajachel. The people are nice and friendly, so I'm very happy. I work in the mornings or in the afternoons.</p><p>I have a dog now, too. His name is Toby. He's small, but he eats a lot! Do you want to visit in July or August? You can meet him, and we can go to the lake.</p><p>Write soon,<br>Carla</p></div>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Writing: ¿para abrir o para cerrar?",
   "note": "Como en la plataforma: ¿la frase abre o cierra un correo? Tu nota en la plataforma: 100% / -.",
   "items": [
    {
     "id": "u2-ew090",
     "k": "mc",
     "keepOrder": true,
     "q": "Hi Sara,",
     "o": [
      "Opening phrase",
      "Closing phrase"
     ],
     "a": "Opening phrase",
     "why": "Saludo."
    },
    {
     "id": "u2-ew091",
     "k": "mc",
     "keepOrder": true,
     "q": "Write soon,",
     "o": [
      "Opening phrase",
      "Closing phrase"
     ],
     "a": "Closing phrase",
     "why": "Despedida."
    },
    {
     "id": "u2-ew092",
     "k": "mc",
     "keepOrder": true,
     "q": "How are you?",
     "o": [
      "Opening phrase",
      "Closing phrase"
     ],
     "a": "Opening phrase",
     "why": "Al principio."
    },
    {
     "id": "u2-ew093",
     "k": "mc",
     "keepOrder": true,
     "q": "See you soon!",
     "o": [
      "Opening phrase",
      "Closing phrase"
     ],
     "a": "Closing phrase",
     "why": "Despedida."
    },
    {
     "id": "u2-ew094",
     "k": "mc",
     "keepOrder": true,
     "q": "Dear Tom,",
     "o": [
      "Opening phrase",
      "Closing phrase"
     ],
     "a": "Opening phrase",
     "why": "Saludo."
    },
    {
     "id": "u2-ew095",
     "k": "mc",
     "keepOrder": true,
     "q": "Love,",
     "o": [
      "Opening phrase",
      "Closing phrase"
     ],
     "a": "Closing phrase",
     "why": "Antes del nombre, al final."
    }
   ]
  },
  {
   "title": "2 · Writing: los conectores del correo",
   "note": "En la plataforma subrayas los conectores. Aquí marca los conectores que hay en el correo de Carla. Tu nota en la plataforma: 0% / -.",
   "items": [
    {
     "id": "u2-ew096",
     "k": "check",
     "q": "Which connectors are in the first paragraph?",
     "o": [
      "and",
      "but",
      "or",
      "so"
     ],
     "a": [
      "and",
      "or",
      "so"
     ],
     "why": "\"and I love it\", \"nice and friendly\", \"so I'm very happy\", \"mornings or afternoons\"."
    },
    {
     "id": "u2-ew097",
     "k": "check",
     "q": "Which connectors are in the second paragraph?",
     "o": [
      "and",
      "but",
      "or",
      "because"
     ],
     "a": [
      "and",
      "but",
      "or"
     ],
     "why": "\"but he eats a lot\", \"July or August\", \"and we can go\"."
    }
   ]
  },
  {
   "title": "3 · Writing: elige el conector",
   "note": "Como en la plataforma: elige and, but u or. Tu nota en la plataforma: 100% / -.",
   "items": [
    {
     "id": "u2-ew098",
     "k": "mc",
     "keepOrder": true,
     "q": "I like tea, ___ I don't like coffee.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "but",
     "why": "Contraste: but."
    },
    {
     "id": "u2-ew099",
     "k": "mc",
     "keepOrder": true,
     "q": "Is she your aunt ___ your cousin?",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "or",
     "why": "Opción: or."
    },
    {
     "id": "u2-ew100",
     "k": "mc",
     "keepOrder": true,
     "q": "My brother plays soccer ___ basketball.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "and",
     "why": "Suma: and."
    },
    {
     "id": "u2-ew101",
     "k": "mc",
     "keepOrder": true,
     "q": "The café is small, ___ it's very nice.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "but",
     "why": "Contraste: but."
    },
    {
     "id": "u2-ew102",
     "k": "mc",
     "keepOrder": true,
     "q": "Do you want rice ___ potatoes?",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "or",
     "why": "Opción: or."
    },
    {
     "id": "u2-ew103",
     "k": "mc",
     "keepOrder": true,
     "q": "I get up ___ have breakfast.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "and",
     "why": "Suma: and."
    }
   ]
  },
  {
   "title": "4 · Writing: completa el correo",
   "note": "Como en la plataforma: completa el correo de Tomás con and, but u or. Tu nota en la plataforma: 33% / 83%.",
   "items": [
    {
     "id": "u2-ew104",
     "k": "mc",
     "keepOrder": true,
     "q": "I'm on vacation in Flores. The lake is beautiful ___ quiet.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "and",
     "why": "Dos cosas buenas: and."
    },
    {
     "id": "u2-ew105",
     "k": "mc",
     "keepOrder": true,
     "q": "It's very hot, ___ I love it here.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "but",
     "why": "Contraste: but."
    },
    {
     "id": "u2-ew106",
     "k": "mc",
     "keepOrder": true,
     "q": "Every day, I swim ___ go for a walk.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "or",
     "why": "Una cosa u otra: or."
    },
    {
     "id": "u2-ew107",
     "k": "mc",
     "keepOrder": true,
     "q": "The hotel is small, ___ the food is great.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "but",
     "why": "Contraste: but."
    },
    {
     "id": "u2-ew108",
     "k": "mc",
     "keepOrder": true,
     "q": "My mom ___ my sister are here, too.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "and",
     "why": "Suma: and."
    },
    {
     "id": "u2-ew109",
     "k": "mc",
     "keepOrder": true,
     "q": "I'll call you ___ write another e-mail soon.",
     "o": [
      "and",
      "but",
      "or"
     ],
     "a": "or",
     "why": "Una cosa u otra: or."
    }
   ]
  },
  {
   "title": "5 · Writing: tu correo",
   "note": "En la plataforma escribes un correo a un amigo de otro país. Aquí elige la mejor frase; después escribe tu correo en tu cuaderno con and, but y or. Tu nota en la plataforma: - / -.",
   "items": [
    {
     "id": "u2-ew110",
     "k": "mc",
     "q": "Para empezar tu correo:",
     "o": [
      "Hi Tom, How are you?",
      "Bye, Tom.",
      "Write soon, Tom."
     ],
     "a": "Hi Tom, How are you?",
     "why": "Saludo + pregunta."
    },
    {
     "id": "u2-ew111",
     "k": "mc",
     "q": "Para hablar de tu trabajo:",
     "o": [
      "I work in a store, and I study at night.",
      "I work in a store, or I study at night.",
      "I work in a store, but and I study."
     ],
     "a": "I work in a store, and I study at night.",
     "why": "Suma: and."
    },
    {
     "id": "u2-ew112",
     "k": "mc",
     "q": "Para terminar:",
     "o": [
      "Write soon, Rubén",
      "Hi, Rubén",
      "Dear Rubén"
     ],
     "a": "Write soon, Rubén",
     "why": "Despedida."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 2 ---------- */
U.pages.push({
 "id": "u2-ewb-rev",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 2",
 "title": "Como en tu eWorkbook: Review 2",
 "html": "<p class=\"lead\">Un podcast entrevista a Andrea sobre su trabajo. Las tres actividades usan el mismo audio.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: elige la respuesta",
   "note": "Como en la plataforma: escucha y elige. Tu nota en la plataforma: 67% / 33%.",
   "audio": {
    "label": "Podcast: An interesting job",
    "say": [
     "Today our guest is Andrea. Andrea, what's your job?",
     "I test video games. I play new games and find problems. I really love my job.",
     "Do you play games every day?",
     "Yes, I play for about six hours a day, from Monday to Friday. I usually start at ten in the morning.",
     "What kind of games do you like?",
     "I like sports games, but I don't like scary games.",
     "And what do you do in your free time?",
     "I play video games, of course! My hobby is my job."
    ]
   },
   "items": [
    {
     "id": "u2-ew113",
     "k": "mc",
     "q": "What is Andrea's job?",
     "o": [
      "She tests video games.",
      "She sells video games.",
      "She makes movies."
     ],
     "a": "She tests video games.",
     "why": "\"I test video games.\""
    },
    {
     "id": "u2-ew114",
     "k": "mc",
     "q": "Which sentence is true?",
     "o": [
      "Her hobby is also her job.",
      "She doesn't like her job.",
      "She works on weekends."
     ],
     "a": "Her hobby is also her job.",
     "why": "\"My hobby is my job.\""
    },
    {
     "id": "u2-ew115",
     "k": "mc",
     "q": "What games does she like?",
     "o": [
      "sports games",
      "scary games",
      "all games"
     ],
     "a": "sports games",
     "why": "\"I like sports games\"."
    }
   ]
  },
  {
   "title": "2 · Listening: una o dos palabras",
   "note": "Como en la plataforma: escucha otra vez y completa con una o dos palabras. Tu nota en la plataforma: 50% / 0%.",
   "items": [
    {
     "id": "u2-ew116",
     "k": "blank",
     "q": "Andrea really loves her ___.",
     "a": [
      "job"
     ],
     "why": "\"I really love my job.\""
    },
    {
     "id": "u2-ew117",
     "k": "blank",
     "q": "She plays new games and finds ___.",
     "a": [
      "problems"
     ],
     "why": "\"find problems\"."
    },
    {
     "id": "u2-ew118",
     "k": "blank",
     "q": "She plays for about ___ hours a day.",
     "a": [
      "six",
      "6"
     ],
     "show": "six",
     "why": "\"about six hours a day\"."
    },
    {
     "id": "u2-ew119",
     "k": "blank",
     "q": "She works from Monday to ___.",
     "a": [
      "Friday"
     ],
     "why": "\"from Monday to Friday\"."
    },
    {
     "id": "u2-ew120",
     "k": "blank",
     "q": "She doesn't like ___ games.",
     "a": [
      "scary"
     ],
     "why": "\"I don't like scary games.\""
    },
    {
     "id": "u2-ew121",
     "k": "blank",
     "q": "In her free time, she plays video ___.",
     "a": [
      "games"
     ],
     "why": "\"I play video games\"."
    }
   ]
  },
  {
   "title": "3 · Listening: ordena las preguntas",
   "note": "Como en la plataforma: ordena las palabras para formar las preguntas del podcast. Tu nota en la plataforma: 50% / 25%.",
   "items": [
    {
     "id": "u2-ew122",
     "k": "order",
     "w": [
      "What",
      "'s",
      "your",
      "job",
      "?"
     ],
     "why": "What's your job?"
    },
    {
     "id": "u2-ew123",
     "k": "order",
     "w": [
      "Do",
      "you",
      "play",
      "games",
      "every day",
      "?"
     ],
     "why": "Do + you + verbo."
    },
    {
     "id": "u2-ew124",
     "k": "order",
     "w": [
      "What",
      "kind of",
      "games",
      "do",
      "you",
      "like",
      "?"
     ],
     "why": "What kind of + sustantivo + do you."
    },
    {
     "id": "u2-ew125",
     "k": "order",
     "w": [
      "What",
      "do",
      "you",
      "do",
      "in your free time",
      "?"
     ],
     "why": "What do you do…?"
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 2 (lectura) ---------- */
U.pages.push({
 "id": "u2-ewb-rev-r",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 2",
 "title": "Como en tu eWorkbook: Review 2 (lectura)",
 "html": "<p class=\"lead\">Marcos escribe un blog sobre el trabajo y el tiempo libre.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">Work less, live more</div>\n  <p><span class=\"en\" data-n=\"1\">Hi, I'm Marcos. A lot of people tell me about their day: \"I get up at six, I eat lunch at my desk, and I go home at nine at night.\" That isn't good for you!</span><span class=\"en\" data-n=\"2\">In my town, most people start work at eight and finish at five. Then they meet friends, go for a walk, or watch TV. On weekends, they play soccer or spend time with their family.</span><span class=\"en\" data-n=\"3\">I work from nine to four. After work, I go running or read a book. On Saturdays, I go to the movies with my wife. Life is short – make time for the things you love!</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: contesta",
   "note": "Como en la plataforma: contesta las preguntas sobre el blog. Tu nota en la plataforma: 100% / 100%.",
   "items": [
    {
     "id": "u2-ew126",
     "k": "blank",
     "q": "What time do most people in Marcos's town start work? At ___.",
     "a": [
      "eight",
      "8",
      "8:00"
     ],
     "show": "eight",
     "why": "Párrafo 2."
    },
    {
     "id": "u2-ew127",
     "k": "blank",
     "q": "What time does Marcos finish work? At ___.",
     "a": [
      "four",
      "4",
      "4:00"
     ],
     "show": "four",
     "why": "\"from nine to four\"."
    },
    {
     "id": "u2-ew128",
     "k": "blank",
     "q": "Who does Marcos go to the movies with? With his ___.",
     "a": [
      "wife"
     ],
     "why": "Párrafo 3."
    }
   ]
  },
  {
   "title": "2 · Reading: ¿Marcos dice esto?",
   "note": "Como en la plataforma: elige Yes o No. Tu nota en la plataforma: 38% / 63%.",
   "items": [
    {
     "id": "u2-ew129",
     "k": "mc",
     "keepOrder": true,
     "q": "Many people eat lunch at their desk.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Lo cuenta en el párrafo 1."
    },
    {
     "id": "u2-ew130",
     "k": "mc",
     "keepOrder": true,
     "q": "Most people in his town finish work at five.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Párrafo 2."
    },
    {
     "id": "u2-ew131",
     "k": "mc",
     "keepOrder": true,
     "q": "People in his town never watch TV.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "\"or watch TV\"."
    },
    {
     "id": "u2-ew132",
     "k": "mc",
     "keepOrder": true,
     "q": "On weekends, people play soccer.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "Párrafo 2."
    },
    {
     "id": "u2-ew133",
     "k": "mc",
     "keepOrder": true,
     "q": "Marcos starts work at eight.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "Trabaja de nueve a cuatro."
    },
    {
     "id": "u2-ew134",
     "k": "mc",
     "keepOrder": true,
     "q": "Marcos reads a book after work.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "Yes",
     "why": "\"I go running or read a book.\""
    },
    {
     "id": "u2-ew135",
     "k": "mc",
     "keepOrder": true,
     "q": "Marcos goes to the movies on Sundays.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "Los sábados."
    },
    {
     "id": "u2-ew136",
     "k": "mc",
     "keepOrder": true,
     "q": "Marcos thinks work is more important than free time.",
     "o": [
      "Yes",
      "No"
     ],
     "a": "No",
     "why": "\"make time for the things you love!\""
    }
   ]
  },
  {
   "title": "3 · Reading: las actividades",
   "note": "En la plataforma marcas las actividades de tiempo libre. Aquí elige las que están en el blog. Tu nota en la plataforma: 55% / 64%.",
   "items": [
    {
     "id": "u2-ew137",
     "k": "check",
     "q": "Which free-time activities are in paragraph 2?",
     "o": [
      "meet friends",
      "go for a walk",
      "play tennis",
      "watch TV"
     ],
     "a": [
      "meet friends",
      "go for a walk",
      "watch TV"
     ],
     "why": "play tennis no aparece."
    },
    {
     "id": "u2-ew138",
     "k": "check",
     "q": "Which free-time activities are in paragraphs 2 and 3?",
     "o": [
      "play soccer",
      "go running",
      "listen to music",
      "go to the movies"
     ],
     "a": [
      "play soccer",
      "go running",
      "go to the movies"
     ],
     "why": "listen to music no aparece."
    }
   ]
  }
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
