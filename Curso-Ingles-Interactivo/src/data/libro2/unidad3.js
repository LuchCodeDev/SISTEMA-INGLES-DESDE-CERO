/* =========================================================
   Libro 2 · Unidad 3 · On the move
   Student's Book p.22–29 · Workbook p.134–139
   ========================================================= */
(function(){
var U = { n: 3, title: 'On the move', es: 'En movimiento', color: '#F5A524', sb: 'p.22–29', wb: 'p.134–139', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u3-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás hablar de cómo te mueves, decir lo que tienes que hacer y lo que no es necesario, contar tus planes de vacaciones, decir qué tan seguro estás de algo y registrarte en un hotel.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li><i>have to / don't have to</i></li><li><i>be going to</i> y expresiones de futuro</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Viajes y transporte</li><li>Actividades de vacaciones</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li><i>have to / has to</i></li><li>El acento de la oración</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Leer buscando detalles</li><li>Adverbios de probabilidad</li><li>Llegar a un hotel</li><li>Confirmar información</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">3A</span><span class="lt"><b>Getting to work</b><span>Cómo llegar al trabajo</span></span><span class="lp">SB p.22</span></div>
    <div class="lesson"><span class="lc">3B</span><span class="lt"><b>Looking for Elizabeth Gallagher</b><span>Buscando a Elizabeth Gallagher</span></span><span class="lp">SB p.24</span></div>
    <div class="lesson"><span class="lc">3C</span><span class="lt"><b>Road trip</b><span>Viaje por carretera</span></span><span class="lp">SB p.26</span></div>
    <div class="lesson"><span class="lc">3D</span><span class="lt"><b>At a hotel</b><span>En un hotel</span></span><span class="lp">SB p.28</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso del Libro 1 que vas a usar</div>
    <ul>
      <li><b>can't</b> para lo que no está permitido (Libro 1, 5C): en 3A lo comparas con <i>don't have to</i>.</li>
      <li><b>Presente continuo</b> (Libro 1, 4C) y <b>last / ago</b> (Libro 1, 8C): en 3C aprendes <i>next, tomorrow, this…</i> para el futuro.</li>
      <li><b>skimming y scanning</b> (Libro 1, 7B y 3B): en 3B lees buscando detalles.</li>
      <li><b>Deletrear</b> (Libro 1, 1D) para dar tu apellido en el hotel.</li>
    </ul>
  </div>`
});

/* ---------- 3A Transporte ---------- */
U.pages.push({
  id: 'b2u3-transporte', lesson: '3A', skill: 'Vocabulario', title: 'Viajes y transporte',
  html: `
<p class="lead">En 3A lees sobre tres formas muy especiales de ir al trabajo (SB p.22). Vocabulary practice (SB p.96) te da los medios de transporte con <b>by</b>.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Por tierra (on land)</th><th>Por agua (by water)</th><th>Por aire (by air)</th></tr></thead>
  <tbody>
    <tr><td><span class="en">by car</span> · <span class="en">by bus</span> · <span class="en">by taxi</span> · <span class="en">by train</span> · <span class="en">by subway</span> · <span class="en">by streetcar</span> · <span class="en">by bike</span> · <span class="en">by motorcycle</span> · <span class="en">by scooter</span> · <span class="en">by truck</span> · <span class="en">by van</span> · <span class="en">on foot</span></td><td><span class="en">by boat</span> · <span class="en">by ferry</span> · <span class="en">by ship</span></td><td><span class="en">by plane</span> · <span class="en">by helicopter</span></td></tr>
  </tbody>
</table></div>
<div class="gloss">
  <span><b>subway</b> metro</span>
  <span><b>streetcar</b> tranvía</span>
  <span><b>scooter</b> scooter, motoneta</span>
  <span><b>truck</b> camión</span>
  <span><b>van</b> camioneta</span>
  <span><b>ferry</b> ferry, lancha grande</span>
</div>
<div class="note err"><div class="nt">on foot, no "by foot"</div>
  <div class="pair"><span class="wrong"><span>I go to work by foot.</span></span><span class="right">I go to work on foot. / I walk to work.</span></div>
  <p>Con <b>by</b> no va artículo: <i>by bus</i>, nunca "by the bus". Con un verbo sí: <span class="en">I take the bus.</span></p>
</div>
<h3>Ir al trabajo (SB p.22, ejercicio 2)</h3>
<ul class="ex-list">
  <li><span class="en">commute</span><span class="es">(verbo) viajar al trabajo · (sustantivo) el viaje al trabajo</span></li>
  <li><span class="en">commuters</span><span class="es">las personas que viajan al trabajo</span></li>
  <li><span class="en">My commute is an hour by bus.</span><span class="es">Mi viaje al trabajo es de una hora en bus.</span></li>
</ul>`
});

/* ---------- 3A have to ---------- */
U.pages.push({
  id: 'b2u3-haveto', lesson: '3A', skill: 'Gramática', title: '<i>have to / don\'t have to</i>',
  html: `
<p class="lead"><b>have to</b> dice que algo es <b>necesario</b> ("tener que"). <b>don't have to</b> dice que algo <b>no es necesario</b> (cuadro Grammar de SB p.23 y Grammar practice p.80).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">I have to work tomorrow.</span></td><td><span class="en">She has to take two buses to work.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">We don't have to buy the books.</span></td><td><span class="en">He doesn't have to start at 7:30.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">Do you have to work on Saturdays?</span><br><span class="es">Yes, I do. / No, I don't.</span></td><td><span class="en">Does she have to leave at six?</span><br><span class="es">Yes, she does. / No, she doesn't.</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">don't have to no es "no debes"</div>
  <p><b>don't have to</b> = no es necesario, puedes elegir. <b>can't</b> (Libro 1, 5C) = no está permitido.</p>
  <ul class="ex-list">
    <li><span class="en">You don't have to pay. It's free.</span><span class="es">No tienes que pagar: es gratis.</span></li>
    <li><span class="en">You can't park here.</span><span class="es">No puedes estacionarte aquí: está prohibido.</span></li>
  </ul>
</div>
<div class="note tip"><div class="nt">Pasado y futuro</div><p>El cuadro Look! (SB p.80) da el pasado: <b>had to / didn't have to</b>. <span class="en">I had to walk to school.</span> Para el futuro se usa igual que en presente: <span class="en">I don't have to get up early tomorrow.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>She have to work.</span></span><span class="right">She has to work.</span></div>
  <div class="pair"><span class="wrong"><span>He doesn't has to go.</span></span><span class="right">He doesn't have to go.</span></div>
  <div class="pair"><span class="wrong"><span>I have to going now.</span></span><span class="right">I have to go now.</span></div>
</div>`
});

/* ---------- 3A Pronunciación have to ---------- */
U.pages.push({
  id: 'b2u3-pron-haveto', lesson: '3A', skill: 'Pronunciación', title: 'Cómo suenan <i>have to</i> y <i>has to</i>',
  html: `
<p class="lead">En SB p.23 (ejercicio 5) escuchas que en <b>have to</b> la <i>v</i> suena como <b>f</b>, y en <b>has to</b> la <i>s</i> suena <b>s</b> (no z). <i>to</i> va débil.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Se escribe</th><th>Suena más o menos</th></tr></thead>
  <tbody>
    <tr><td><span class="en">have to</span></td><td>"jáf-ta"</td></tr>
    <tr><td><span class="en">has to</span></td><td>"jás-ta"</td></tr>
  </tbody>
</table></div>
<h3>Escucha y repite</h3>
<ul class="ex-list">
  <li><span class="en">I have to take the subway.</span><span class="es">Tengo que tomar el metro.</span></li>
  <li><span class="en">She has to work on Saturdays.</span><span class="es">Ella tiene que trabajar los sábados.</span></li>
  <li><span class="en">We don't have to pay for the bus.</span><span class="es">No tenemos que pagar el bus.</span></li>
  <li><span class="en">Does he have to get up at five?</span><span class="es">¿Él tiene que levantarse a las cinco?</span></li>
</ul>`
});

/* ---------- 3B Leer buscando detalles ---------- */
U.pages.push({
  id: 'b2u3-detalle', lesson: '3B', skill: 'Lectura', title: 'Leer buscando detalles',
  html: `
<p class="lead">En 3B lees la historia de un viaje muy extraño alrededor del mundo (SB p.24–25). El cuadro Skill explica cómo encontrar detalles.</p>
<ol>
  <li>Mira las <b>imágenes y el título</b>, y lee rápido para la idea general (skimming, Libro 1, 7B).</li>
  <li>Lee las <b>preguntas con cuidado</b> y subraya las palabras clave.</li>
  <li>Busca la <b>parte del texto</b> con esa información y léela despacio.</li>
  <li>Ojo: la pregunta puede repetir las palabras del texto o decir lo mismo <b>con otras palabras</b>.</li>
</ol>
<div class="reading">
  <div class="rtitle">Two friends, two bikes</div>
  <p><span class="en">Last year, Marta and Lucía, two friends from Xela, decided to ride their bikes from Guatemala to Panama.</span> <span class="en">They didn't want to travel by bus or by plane because they wanted to see the small towns.</span> <span class="en">The trip was more than 1,500 kilometers, and it took them two months.</span> <span class="en">At night, they usually stayed with local families, so they didn't have to pay for hotels.</span> <span class="en">Their favorite place was a small beach in Costa Rica.</span> <span class="en">"The hardest part was the hills," says Lucía.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Busca el detalle', items: [
      { id: 'b2u3-r1', k: 'mc', q: 'How long was the trip?', o: ['Two months.', 'Two weeks.', 'One year.'], a: 'Two months.', why: '"it took them two months". La pregunta usa How long; el texto, took.' },
      { id: 'b2u3-r2', k: 'mc', q: 'Why didn\'t they take the bus?', o: ['They wanted to see the small towns.', 'The bus was expensive.', "There weren't any buses."], a: 'They wanted to see the small towns.', why: '"because they wanted to see the small towns".' },
      { id: 'b2u3-r3', k: 'mc', q: 'Where did they sleep?', o: ['With local families.', 'In hotels.', 'At campsites.'], a: 'With local families.', why: 'sleep = stayed at night: "they usually stayed with local families".' },
      { id: 'b2u3-r4', k: 'mc', q: 'What was the most difficult thing?', o: ['The hills.', 'The beaches.', 'The hotels.'], a: 'The hills.', why: 'most difficult = hardest: "The hardest part was the hills".' }
    ]}
  ]
});

/* ---------- 3B Adverbios de probabilidad ---------- */
U.pages.push({
  id: 'b2u3-probabilidad', lesson: '3B', skill: 'Lectura', title: 'Adverbios de probabilidad',
  html: `
<p class="lead">El Text builder de 3B (SB p.24) explica cómo decir qué tan seguro estás de algo.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Qué tan seguro</th><th>Adverbios</th></tr></thead>
  <tbody>
    <tr><td>Es seguro</td><td><span class="en">definitely</span> (definitivamente) · <span class="en">certainly</span> (sin duda)</td></tr>
    <tr><td>Es casi seguro</td><td><span class="en">probably</span> (probablemente)</td></tr>
    <tr><td>No es seguro</td><td><span class="en">maybe</span> · <span class="en">perhaps</span> (tal vez) · <span class="en">possibly</span> (posiblemente)</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Dónde van</div>
  <p><b>maybe</b> y <b>perhaps</b> suelen ir al <b>principio</b>: <span class="en">Maybe they're at home.</span></p>
  <p>Los demás van <b>antes del verbo principal</b> o <b>después de be</b>, como <i>always</i> (Libro 1, 3A):</p>
  <ul class="ex-list">
    <li><span class="en">She's probably at work now.</span><span class="es">Probablemente está en el trabajo ahora.</span></li>
    <li><span class="en">The museum is possibly closed on Mondays.</span><span class="es">Posiblemente el museo cierra los lunes.</span></li>
    <li><span class="en">I definitely want to visit Tikal.</span><span class="es">Definitivamente quiero visitar Tikal.</span></li>
  </ul>
</div>`
});

/* ---------- 3C Actividades de vacaciones ---------- */
U.pages.push({
  id: 'b2u3-vacaciones', lesson: '3C', skill: 'Vocabulario', title: 'Actividades de vacaciones',
  html: `
<p class="lead">En 3C lees sobre un viaje en carro de Estados Unidos a Chile (SB p.26). Las actividades de vacaciones están en SB p.26 (ejercicio 1) y Vocabulary practice (SB p.97).</p>
<h3>Con go</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">go sightseeing</span><span class="es">hacer turismo</span></div>
  <div class="vcard"><span class="en">go hiking</span><span class="es">ir de caminata</span></div>
  <div class="vcard"><span class="en">go surfing</span><span class="es">hacer surf</span></div>
  <div class="vcard"><span class="en">go to the beach</span><span class="es">ir a la playa</span></div>
  <div class="vcard"><span class="en">go to the mountains</span><span class="es">ir a las montañas</span></div>
  <div class="vcard"><span class="en">go shopping for gifts</span><span class="es">ir a comprar regalos</span></div>
</div>
<h3>Dónde te quedas: stay…</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">stay at a hotel</span><span class="es">quedarse en un hotel</span></div>
  <div class="vcard"><span class="en">stay at an apartment</span><span class="es">en un apartamento</span></div>
  <div class="vcard"><span class="en">stay at a campsite</span><span class="es">en un campamento</span></div>
  <div class="vcard"><span class="en">stay with friends</span><span class="es">con amigos</span></div>
</div>
<h3>Otras</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">relax on the beach</span><span class="es">descansar en la playa</span></div>
  <div class="vcard"><span class="en">relax by the pool</span><span class="es">descansar junto a la piscina</span></div>
  <div class="vcard"><span class="en">visit a museum / an art gallery</span><span class="es">visitar un museo</span></div>
  <div class="vcard"><span class="en">visit a castle</span><span class="es">visitar un castillo</span></div>
</div>
<div class="note rev"><div class="nt">Repaso · Libro 1, 3C</div><p>Como <i>go swimming</i> o <i>go shopping</i>: <b>go + -ing</b> para actividades: <i>go hiking, go surfing, go sightseeing</i>.</p></div>`
});

/* ---------- 3C be going to ---------- */
U.pages.push({
  id: 'b2u3-goingto', lesson: '3C', skill: 'Gramática', title: '<i>be going to</i> y expresiones de futuro',
  html: `
<p class="lead">Para hablar de <b>planes</b> para el futuro usas <b>be going to + verbo base</b> ("voy a…"). Está en el cuadro Grammar de SB p.27 y en Grammar practice p.81.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th></th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>+</b></td><td><span class="en">I'm going to visit my cousins in Petén.</span><br><span class="en">She's going to stay with her aunt.</span></td></tr>
    <tr><td><b>−</b></td><td><span class="en">We're not going to take the bus.</span><br><span class="en">He isn't going to come with us.</span></td></tr>
    <tr><td><b>?</b></td><td><span class="en">Are you going to rent a car?</span><br><span class="es">Yes, I am. / No, I'm not.</span><br><span class="en">What are they going to do in Antigua?</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">El cuadro Look! (SB p.81)</div><p>Con el verbo <b>go</b>, normalmente no se repite <i>to go</i>: <span class="en">Are you going surfing tomorrow?</span> (También es correcto <i>going to go surfing</i>.)</p></div>
<h3>Expresiones de futuro</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Expresión</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td><b>this</b> + tiempo</td><td>this morning · this weekend · this summer</td></tr>
    <tr><td><b>tonight</b></td><td>tonight (nunca "this night")</td></tr>
    <tr><td><b>tomorrow</b> (+ parte del día)</td><td>tomorrow · tomorrow morning · tomorrow night</td></tr>
    <tr><td><b>next</b> + tiempo</td><td>next week · next month · next Monday · next year</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Repaso · Libro 1, 8C</div><p>Para el pasado usabas <b>last</b> (last week); para el futuro usas <b>next</b> (next week).</p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I going to travel.</span></span><span class="right">I'm going to travel.</span></div>
  <div class="pair"><span class="wrong"><span>She's going to visits Peru.</span></span><span class="right">She's going to visit Peru.</span></div>
  <div class="pair"><span class="wrong"><span>We're going to stay this night.</span></span><span class="right">We're going to stay tonight.</span></div>
</div>
<h3>Pronunciación: el acento (SB p.27, ejercicio 5)</h3>
<p><i>going to</i> se dice rápido y suave (al hablar rápido suena casi "góna"). Lo fuerte es el verbo principal y las palabras importantes:</p>
<ul class="ex-list stress">
  <li><span class="en">We're going to <b>visit</b> <b>Tikal</b>.</span></li>
  <li><span class="en">He's <b>not</b> going to <b>take</b> the <b>bus</b>.</span></li>
  <li><span class="en">Are you going to <b>go</b> <b>hiking</b>?</span></li>
</ul>`
});

/* ---------- 3D Llegar a un hotel ---------- */
U.pages.push({
  id: 'b2u3-hotel', lesson: '3D', skill: 'Habla', title: 'Llegar a un hotel',
  html: `
<p class="lead">En 3D, Ethan y Penny llegan a un hotel (SB p.28). El Conversation builder te da las frases del huésped y del recepcionista.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Huésped (guest)</th><th>Recepcionista</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I reserved a room under the name of López.</span></td><td><span class="en">Welcome to the Lake Hotel.</span></td></tr>
    <tr><td><span class="en">I have a reservation in the name of López.</span></td><td><span class="en">Checking in?</span></td></tr>
    <tr><td><span class="en">Which floor did you say?</span></td><td><span class="en">Could you spell your last name, please?</span></td></tr>
    <tr><td><span class="en">What's the WiFi password?</span></td><td><span class="en">Can I have your ID / credit card, please?</span></td></tr>
    <tr><td></td><td><span class="en">Can you sign this form, please?</span></td></tr>
    <tr><td></td><td><span class="en">Here's your room key.</span></td></tr>
  </tbody>
</table></div>
<div class="gloss">
  <span><b>check in</b> registrarse al llegar</span>
  <span><b>check out</b> entregar el cuarto al irse</span>
  <span><b>reservation</b> reservación</span>
  <span><b>floor</b> piso</span>
  <span><b>standard / deluxe room</b> cuarto estándar / de lujo</span>
  <span><b>ID</b> identificación</span>
</div>`
});

/* ---------- 3D Confirmar información ---------- */
U.pages.push({
  id: 'b2u3-confirmar', lesson: '3D', skill: 'Habla', title: 'Confirmar información',
  html: `
<p class="lead">El cuadro Skill de 3D (SB p.29) enseña a confirmar algo cuando no estás seguro de haber entendido.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Estilo</th><th>Frase</th></tr></thead>
  <tbody>
    <tr><td><b>Formal</b></td><td><span class="en">Your flight is at six in the morning. Is that correct?</span></td></tr>
    <tr><td><b>Neutral</b></td><td><span class="en">Did you say room 305?</span></td></tr>
    <tr><td><b>Informal</b></td><td><span class="en">The WiFi is free, right?</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Entonación</div><p>Al confirmar, la voz <b>sube ⤴</b> al final, porque esperas un sí o un no.</p></div>
<h3>Conversación modelo</h3>
<div class="dialog" data-dlg="dlg-b2u3">
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">Welcome to the Lake Hotel. Checking in?</span><span class="es">Bienvenido al Hotel del Lago. ¿Se va a registrar?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes. I have a reservation in the name of López.</span><span class="es">Sí. Tengo una reservación a nombre de López.</span></span></div>
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">A single room for four nights, until Tuesday. Is that correct?</span><span class="es">Un cuarto sencillo por cuatro noches, hasta el martes. ¿Es correcto?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Yes, that's right.</span><span class="es">Sí, así es.</span></span></div>
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">Can I have your ID, please?</span><span class="es">¿Me da su identificación, por favor?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Here you are.</span><span class="es">Aquí tiene.</span></span></div>
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">Thank you. Here's your room key. You're in room 512.</span><span class="es">Gracias. Aquí está su llave. Está en el cuarto 512.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Did you say 512? And the WiFi is free, right?</span><span class="es">¿Dijo 512? Y el WiFi es gratis, ¿verdad?</span></span></div>
  <div class="dl"><span class="who">Receptionist</span><span class="says"><span class="en">That's right. The password is on your key card.</span><span class="es">Así es. La contraseña está en su tarjeta-llave.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-b2u3">Escuchar toda la conversación</button>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u3-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos con su pasado.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">3A</span><span class="lt"><b>Tu transporte favorito</b><span>Escribe un párrafo sobre tu medio de transporte favorito y por qué te gusta.</span></span><span class="lp">SB p.23</span></div>
  <div class="lesson"><span class="lc">3B</span><span class="lt"><b>Un correo desde el viaje</b><span>Imagina que eres Jordan o Elizabeth y escribe a un amigo sobre el viaje.</span></span><span class="lp">SB p.25</span></div>
  <div class="lesson"><span class="lc">3C</span><span class="lt"><b>Tu viaje por carretera</b><span>Vas a hacer un viaje en carro. Escribe un correo a un amigo con tus planes, usando be going to.</span></span><span class="lp">SB p.27</span></div>
  <div class="lesson"><span class="lc">3D</span><span class="lt"><b>En un hotel de tu ciudad</b><span>Escribe la conversación de Ethan registrándose en un hotel de tu ciudad.</span></span><span class="lp">SB p.29</span></div>
</div>
<h3>Verbos nuevos de la Unidad 3</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">commute</span></td><td>commuted</td><td>viajar al trabajo</td></tr>
    <tr><td><span class="en">reserve</span></td><td>reserved</td><td>reservar</td></tr>
    <tr><td><span class="en">cancel</span></td><td>canceled</td><td>cancelar</td></tr>
    <tr><td><span class="en">check in / out</span></td><td>checked in / out</td><td>registrarse / entregar el cuarto</td></tr>
    <tr><td><span class="en">sign</span></td><td>signed</td><td>firmar</td></tr>
    <tr><td><span class="en">camp</span></td><td>camped</td><td>acampar</td></tr>
    <tr><td><span class="en">reach</span></td><td>reached</td><td>llegar a</td></tr>
    <tr><td><span class="en">break up</span></td><td>broke up</td><td>terminar una relación</td></tr>
    <tr><td><span class="en">fly</span></td><td>flew</td><td>volar</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u3-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: have to, be going to y probabilidad',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. have to / don\'t have to', items: [
      { id: 'b2u3-g01', k: 'blank', q: 'My sister ___ (have to) get up at five every day.', a: ['has to'], why: 'She → has to.' },
      { id: 'b2u3-g02', k: 'blank', q: "It's Sunday. We ___ (not / have to) work today.", a: ["don't have to", 'do not have to'], why: 'No es necesario: don\'t have to.' },
      { id: 'b2u3-g03', k: 'blank', q: '___ you have to wear a uniform at work?', a: ['Do'], why: 'you → Do you have to…?' },
      { id: 'b2u3-g04', k: 'blank', q: "He ___ (not / have to) pay. It's free.", a: ["doesn't have to", 'does not have to'], why: 'He → doesn\'t have to.' },
      { id: 'b2u3-g05', k: 'mc', q: '"You ___ park here." (Está prohibido.)', o: ["can't", "don't have to", 'have to'], a: "can't", why: 'Prohibido: can\'t. No necesario: don\'t have to.' },
      { id: 'b2u3-g06', k: 'mc', q: 'Yesterday I ___ walk to work because my car was broken.', o: ['had to', 'have to', 'has to'], a: 'had to', why: 'Pasado: had to.' },
      { id: 'b2u3-g07', k: 'write', instr: 'Corrige la oración:', q: "She doesn't has to go.", a: ["She doesn't have to go"], show: "She doesn't have to go.", why: 'Después de doesn\'t: have (sin s).' }
    ]},
    { title: 'B. be going to', items: [
      { id: 'b2u3-g08', k: 'blank', q: 'I ___ (visit) my grandparents this weekend.', a: ["'m going to visit", 'am going to visit'], why: 'I → am going to + verbo.' },
      { id: 'b2u3-g09', k: 'blank', q: 'They ___ (not / travel) by plane.', a: ["'re not going to travel", "aren't going to travel", 'are not going to travel'], why: 'They → aren\'t going to + verbo.' },
      { id: 'b2u3-g10', k: 'blank', q: '___ she going to come with us?', a: ['Is'], why: 'she → Is she going to…?' },
      { id: 'b2u3-g11', k: 'write', instr: 'Escribe la pregunta con be going to:', q: 'where / you / stay', a: ['Where are you going to stay'], show: 'Where are you going to stay?', why: 'Where + are + you + going to + stay.' },
      { id: 'b2u3-g12', k: 'write', instr: 'Responde con una respuesta corta:', q: 'Are you going to go hiking? (Sí)', a: ['Yes, I am'], show: 'Yes, I am.', why: 'Yes, I am.' },
      { id: 'b2u3-g13', k: 'mc', q: "We're going to have a party ___.", o: ['tonight', 'this night', 'last night'], a: 'tonight', why: 'tonight, nunca "this night".' },
      { id: 'b2u3-g14', k: 'mc', q: "I'm going to start a new job ___ month.", o: ['next', 'last', 'ago'], a: 'next', why: 'Futuro: next month.' }
    ]},
    { title: 'C. Adverbios de probabilidad', items: [
      { id: 'b2u3-g15', k: 'mc', instr: '¿Cuál es correcta?', o: ["She's probably at home.", 'She probably is at home.', "She's at home probably the."], a: "She's probably at home.", why: 'Después de be: She\'s probably…' },
      { id: 'b2u3-g16', k: 'mc', instr: '¿Cuál es correcta?', o: ['Maybe they are late.', 'They are late maybe the.', 'They maybe are late.'], a: 'Maybe they are late.', why: 'maybe va al principio.' },
      { id: 'b2u3-g17', k: 'mc', q: '"I\'m 100% sure." ¿Qué adverbio usas?', o: ['definitely', 'possibly', 'maybe'], a: 'definitely', why: 'Seguro: definitely o certainly.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u3-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: transporte, vacaciones y hotel',
  html: `<p class="lead">Vocabulario de la unidad y frases para el hotel. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Transporte', items: [
      { id: 'b2u3-v01', k: 'mc', q: 'I go to work ___. I live next to the office.', o: ['on foot', 'by foot', 'by the foot'], a: 'on foot', why: 'Caminando: on foot.' },
      { id: 'b2u3-v02', k: 'mc', q: 'We crossed the lake by ___.', o: ['ferry', 'subway', 'truck'], a: 'ferry', why: 'Por agua: by ferry o by boat.' },
      { id: 'b2u3-v03', k: 'write', instr: 'Traduce al inglés:', q: 'en metro', a: ['by subway'], why: 'metro = subway.' },
      { id: 'b2u3-v04', k: 'write', instr: 'Traduce al inglés:', q: 'en avión', a: ['by plane'], why: 'avión = plane.' },
      { id: 'b2u3-v05', k: 'mc', q: 'People who travel to work every day are ___.', o: ['commuters', 'drivers', 'tourists'], a: 'commuters', why: 'commuters = quienes viajan al trabajo.' }
    ]},
    { title: 'B. Vacaciones', items: [
      { id: 'b2u3-v06', k: 'mc', q: 'I love walking in the mountains. I go ___ every weekend.', o: ['hiking', 'surfing', 'sightseeing'], a: 'hiking', why: 'go hiking = ir de caminata.' },
      { id: 'b2u3-v07', k: 'mc', q: "We're going to stay ___ a campsite.", o: ['at', 'in the', 'on'], a: 'at', why: 'stay at a hotel / a campsite.' },
      { id: 'b2u3-v08', k: 'mc', q: 'I want to see the famous places. I\'m going to go ___.', o: ['sightseeing', 'surfing', 'hiking'], a: 'sightseeing', why: 'go sightseeing = hacer turismo.' },
      { id: 'b2u3-v09', k: 'mc', q: "I don't like the beach. I prefer to relax ___ the pool.", o: ['by', 'on', 'at the'], a: 'by', why: 'relax by the pool.' }
    ]},
    { title: 'C. En el hotel', items: [
      { id: 'b2u3-v10', k: 'mc', instr: 'Al llegar al hotel dices…', o: ['I have a reservation in the name of López.', 'I want room.', 'Give me the key.'], a: 'I have a reservation in the name of López.', why: 'Frase del Conversation builder.' },
      { id: 'b2u3-v11', k: 'mc', instr: 'El recepcionista te pide…', o: ['Can I have your ID, please?', 'Give me ID.', 'Your ID!'], a: 'Can I have your ID, please?', why: 'Forma amable de pedir.' },
      { id: 'b2u3-v12', k: 'mc', instr: 'Quieres confirmar el número del cuarto de manera neutral:', o: ['Did you say room 214?', 'Room 214!', 'What room?'], a: 'Did you say room 214?', why: 'Neutral: Did you say…?' },
      { id: 'b2u3-v13', k: 'blank', q: 'The pool is open until ten, ___?', a: ['right'], why: 'Informal: …, right?' },
      { id: 'b2u3-v14', k: 'listen', instr: 'Escucha. ¿En qué piso está el cuarto? Escribe el número.', say: "Here's your room key. Your room is on the eleventh floor.", a: ['11', '11th', 'eleventh', 'eleven'], show: '11', why: 'eleventh floor = piso 11.' },
      { id: 'b2u3-v15', k: 'listen', instr: 'Escucha y escribe el apellido que deletrea.', say: 'My last name is Morales. M, O, R, A, L, E, S.', a: ['Morales'], why: 'M-O-R-A-L-E-S.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3A ---------- */
U.pages.push({
  id: 'b2u3-ewb-3a', lesson: 'eWorkbook', skill: '3A · Language', title: 'Como en tu eWorkbook: 3A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 2 eWorkbook</i>, Unit 3), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: have to / don\'t have to', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b2u3-e001', k: 'mc', q: 'My sister ___ wear a uniform at her new job.', o: ['has to', 'have to', "don't have to"], a: 'has to', why: 'she → has to.' },
      { id: 'b2u3-e002', k: 'mc', q: 'Do you ___ take two buses to get to work?', o: ['have to', 'has to', 'have'], a: 'have to', why: 'Pregunta: Do you have to…?' },
      { id: 'b2u3-e003', k: 'mc', q: "It's Sunday, so he ___ go to work today.", o: ["doesn't have to", "don't have to", 'has to'], a: "doesn't have to", why: "he → doesn't have to." },
      { id: 'b2u3-e004', k: 'mc', q: "You ___ pay for the tickets. They're free!", o: ["don't have to", 'have to', 'has to'], a: "don't have to", why: 'No es necesario.' },
      { id: 'b2u3-e005', k: 'mc', q: "We ___ leave now, or we'll miss the ferry.", o: ['have to', 'has to', "doesn't have to"], a: 'have to', why: 'we → have to.' },
      { id: 'b2u3-e006', k: 'mc', q: "I ___ get up early tomorrow. It's a holiday!", o: ["don't have to", 'has to', "doesn't have to"], a: "don't have to", why: "I → don't have to." },
      { id: 'b2u3-e007', k: 'mc', q: 'Does she ___ work on Saturdays?', o: ['have to', 'has to', 'have'], a: 'have to', why: 'Con does: have to (sin -s).' },
      { id: 'b2u3-e008', k: 'mc', q: "You ___ try the pepián at my mom's restaurant!", o: ['have to', 'has to', "doesn't have to"], a: 'have to', why: 'Para recomendar mucho: You have to…!' }
    ]},
    { title: '2 · Grammar: completa el correo', note: 'Como en la plataforma: escribe have, has, don\'t o doesn\'t. Es un correo de un papá a su hijo.', items: [
      { id: 'b2u3-e009', k: 'blank', q: 'Your sister works on Saturdays because she ___ to save money for a trip.', a: ['has'], why: 'she has to.' },
      { id: 'b2u3-e010', k: 'blank', q: 'Do you ___ to take the bus to college, or can you walk?', a: ['have'], why: 'Do you have to…?' },
      { id: 'b2u3-e011', k: 'blank', q: 'I hope you ___ have to get up too early.', a: ["don't", 'do not'], why: "you don't have to." },
      { id: 'b2u3-e012', k: 'blank', q: "Remember, healthy food ___ have to be expensive.", a: ["doesn't", 'does not'], why: "food (it) doesn't have to." },
      { id: 'b2u3-e013', k: 'blank', q: "Your mom ___ to work on Saturday, but she's free on Sunday.", a: ['has'], why: 'she has to.' },
      { id: 'b2u3-e014', k: 'blank', q: "We ___ have to stay at a hotel. Your aunt lives near you.", a: ["don't", 'do not'], why: "we don't have to." }
    ]},
    { title: '3 · Pronunciation: have to y has to', note: 'En la plataforma grabas tu voz. Aquí escucha, elige y repite: "hafta" y "hasta".', items: [
      { id: 'b2u3-e015', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'Does he have to wear a tie?', o: ['have to', 'has to'], a: 'have to', why: 'Does he have to wear a tie?' },
      { id: 'b2u3-e016', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'She has to finish her project.', o: ['have to', 'has to'], a: 'has to', why: 'She has to finish her project.' },
      { id: 'b2u3-e017', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'We have to catch the bus at six.', o: ['have to', 'has to'], a: 'have to', why: 'We have to catch the bus at six.' },
      { id: 'b2u3-e018', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'My dad has to work late.', o: ['have to', 'has to'], a: 'has to', why: 'My dad has to work late.' },
      { id: 'b2u3-e019', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: "I don't have to cook tonight.", o: ['have to', 'has to'], a: 'have to', why: "I don't have to cook tonight." },
      { id: 'b2u3-e020', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué oyes?', say: 'He has to take a taxi.', o: ['have to', 'has to'], a: 'has to', why: 'He has to take a taxi.' }
    ]},
    { title: '4 · Vocabulary: ordena las letras', note: 'Como en la plataforma: ordena las letras para formar palabras de transporte.', items: [
      { id: 'b2u3-e021', k: 'blank', q: 'We crossed the lake by TABO. → ___', a: ['boat'], why: 'boat = lancha, barco.' },
      { id: 'b2u3-e022', k: 'blank', q: 'My uncle goes to work by RTYCOLMEOC. → ___', a: ['motorcycle'], why: 'motorcycle = moto.' },
      { id: 'b2u3-e023', k: 'blank', q: 'My cousin delivers pizzas on a OESCORT. → ___', a: ['scooter'], why: 'scooter = motoneta.' },
      { id: 'b2u3-e024', k: 'blank', q: 'We took a YREFR to the island. → ___', a: ['ferry'], why: 'ferry = transbordador.' },
      { id: 'b2u3-e025', k: 'blank', q: 'The doctor arrived by POCHEETLIR. → ___', a: ['helicopter'], why: 'helicopter = helicóptero.' },
      { id: 'b2u3-e026', k: 'blank', q: 'Twelve people can travel in our NAV. → ___', a: ['van'], why: 'van = camioneta.' }
    ]},
    { title: '5 · Vocabulary: mira el dibujo', note: 'Como en la plataforma: escribe la palabra del dibujo.', items: [
      { id: 'b2u3-e027', k: 'write', q: '<span class="emo">🚁</span>', a: ['helicopter', 'a helicopter'], show: 'helicopter', why: 'helicopter.' },
      { id: 'b2u3-e028', k: 'write', q: '<span class="emo">✈️</span>', a: ['plane', 'airplane', 'a plane'], show: 'plane', why: 'plane / airplane.' },
      { id: 'b2u3-e029', k: 'write', q: '<span class="emo">🚕</span>', a: ['taxi', 'cab', 'a taxi'], show: 'taxi', why: 'taxi.' },
      { id: 'b2u3-e030', k: 'write', q: '<span class="emo">🛵</span>', a: ['scooter', 'a scooter', 'motorcycle'], show: 'scooter', why: 'scooter.' },
      { id: 'b2u3-e031', k: 'write', q: '<span class="emo">🚆</span>', a: ['train', 'a train'], show: 'train', why: 'train.' },
      { id: 'b2u3-e032', k: 'write', q: '<span class="emo">🚌</span>', a: ['bus', 'a bus'], show: 'bus', why: 'bus.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3B ---------- */
U.pages.push({
  id: 'b2u3-ewb-3b', lesson: 'eWorkbook', skill: '3B · Skills', title: 'Como en tu eWorkbook: 3B',
  html: `<p class="lead">Mira el título y lee el texto. Las cuatro actividades de lectura usan este texto, como en la plataforma.</p>
<div class="reading paras">
  <div class="rtitle">One trip, two opinions</div>
  <p><span class="en" data-n="1">Carlos: Before the trip to Flores, I was really excited. I wanted to see the Maya ruins and take a boat ride on the lake. We did everything! We spent a lot of money because we took tours every day, but it was worth it. My favorite part was climbing a temple at sunrise. I definitely want to go on another adventure vacation with Marcos.</span><span class="en" data-n="2">Marcos: I was tired before the trip, so I wanted to relax by the pool. But Carlos woke me up at four every morning! The tours were expensive, and it was very hot. The best part for me was the food. Next year, I'm probably going to go to the beach … alone!</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿de qué trata?', note: 'Como en la plataforma: mira el título. ¿De qué crees que trata el texto?', items: [
      { id: 'b2u3-e033', k: 'mc', q: 'What is the text about?', o: ['two friends with different opinions about a trip', 'two friends who had a terrible trip', 'two friends who work at a hotel'], a: 'two friends with different opinions about a trip', why: 'El título: "One trip, two opinions".' }
    ]},
    { title: '2 · Reading: completa las preguntas', note: 'Como en la plataforma: completa las preguntas con las palabras del cuadro. Sobran dos.', bank: ['feel', 'do', 'money', 'best', 'Marcos', 'time', 'Carlos'], items: [
      { id: 'b2u3-e034', k: 'drop', keepOrder: true, q: 'How did Carlos ___ before the trip?', o: ['feel', 'do', 'money', 'best', 'Marcos', 'time', 'Carlos'], a: 'feel', why: 'How did he feel…?' },
      { id: 'b2u3-e035', k: 'drop', keepOrder: true, q: 'What did Marcos want to ___ on vacation?', o: ['feel', 'do', 'money', 'best', 'Marcos', 'time', 'Carlos'], a: 'do', why: 'What did he want to do…?' },
      { id: 'b2u3-e036', k: 'drop', keepOrder: true, q: 'Why did they spend a lot of ___?', o: ['feel', 'do', 'money', 'best', 'Marcos', 'time', 'Carlos'], a: 'money', why: 'spend money.' },
      { id: 'b2u3-e037', k: 'drop', keepOrder: true, q: 'What did Carlos like ___ about the trip?', o: ['feel', 'do', 'money', 'best', 'Marcos', 'time', 'Carlos'], a: 'best', why: 'like best = gustar más.' },
      { id: 'b2u3-e038', k: 'drop', keepOrder: true, q: 'Where is ___ probably going to go next year?', o: ['feel', 'do', 'money', 'best', 'Marcos', 'time', 'Carlos'], a: 'Marcos', why: 'Marcos habla de la playa.' }
    ]},
    { title: '3 · Reading: responde las preguntas', note: 'Como en la plataforma: elige la respuesta a las preguntas del ejercicio 2.', items: [
      { id: 'b2u3-e039', k: 'mc', q: 'How did Carlos feel before the trip?', o: ['excited', 'tired', 'bored'], a: 'excited', why: '"I was really excited".' },
      { id: 'b2u3-e040', k: 'mc', q: 'What did Marcos want to do on vacation?', o: ['relax by the pool', 'see the ruins', 'take a boat ride'], a: 'relax by the pool', why: '"I wanted to relax by the pool".' },
      { id: 'b2u3-e041', k: 'mc', q: 'Why did they spend a lot of money?', o: ['They took tours every day.', 'Their hotel was expensive.', 'They bought a lot of souvenirs.'], a: 'They took tours every day.', why: '"because we took tours every day".' },
      { id: 'b2u3-e042', k: 'mc', q: 'What did Carlos like best about the trip?', o: ['climbing a temple at sunrise', 'the food', 'the pool'], a: 'climbing a temple at sunrise', why: '"My favorite part was climbing a temple".' },
      { id: 'b2u3-e043', k: 'mc', q: 'Where is Marcos probably going to go next year?', o: ['to the beach, alone', 'to Flores, with Carlos', 'to the mountains'], a: 'to the beach, alone', why: '"I\'m probably going to go to the beach … alone!"' }
    ]},
    { title: '4 · Reading: ordena las palabras', note: 'Como en la plataforma: ordena las palabras. Fíjate dónde va definitely, probably, maybe…', items: [
      { id: 'b2u3-e044', k: 'order', w: ['I', 'definitely', 'want', 'to', 'travel', 'with', 'Marcos', 'again', '.'], why: 'definitely va antes del verbo principal.' },
      { id: 'b2u3-e045', k: 'order', w: ['Maybe', 'Marcos', 'prefers', 'quiet', 'vacations', '.'], why: 'maybe va al principio.' },
      { id: 'b2u3-e046', k: 'order', w: ['We', 'probably', 'spent', 'too', 'much', 'money', '.'], why: 'probably va antes del verbo principal.' },
      { id: 'b2u3-e047', k: 'order', w: ['Perhaps', "we're", 'going', 'to', 'travel', 'next', 'year', '.'], alt: ["perhaps next year we're going to travel"], why: 'perhaps va al principio.' },
      { id: 'b2u3-e048', k: 'order', w: ['I', 'certainly', 'enjoyed', 'the', 'food', '.'], why: 'certainly va antes del verbo principal.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3C ---------- */
U.pages.push({
  id: 'b2u3-ewb-3c', lesson: 'eWorkbook', skill: '3C · Language', title: 'Como en tu eWorkbook: 3C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: be going to', note: 'Como en la plataforma: elige de la lista.', items: [
      { id: 'b2u3-e049', k: 'drop', q: '___ your parents going to visit you?', o: ['Are', 'Is', 'Am'], a: 'Are', why: 'your parents (they) → Are.' },
      { id: 'b2u3-e050', k: 'drop', q: "I ___ going to watch the game tonight. I'm too tired.", o: ["'m not", "'re not", "'s not"], a: "'m not", why: "I'm not going to…" },
      { id: 'b2u3-e051', k: 'drop', q: '"Are you going to wear that jacket?" "Yes, I ___."', o: ['am', 'are', 'is'], a: 'am', why: 'Yes, I am.' },
      { id: 'b2u3-e052', k: 'drop', q: 'They ___ to rent a car.', o: ["'re not going", "'s not going", 'not going'], a: "'re not going", why: "They're not going to…" },
      { id: 'b2u3-e053', k: 'drop', q: '"Is she going to take the bus?" "No, she ___."', o: ["'s not", "'re not", 'is'], a: "'s not", why: "No, she's not." },
      { id: 'b2u3-e054', k: 'drop', q: '___ he going to stay with his aunt?', o: ['Is', 'Are', 'Am'], a: 'Is', why: 'he → Is.' },
      { id: 'b2u3-e055', k: 'drop', q: 'We ___ to go camping this weekend.', o: ['are going', 'is going', 'going'], a: 'are going', why: 'We are going to…' },
      { id: 'b2u3-e056', k: 'drop', q: '"Are the kids going to come with us?" "Yes, they ___."', o: ['are', 'is', "aren't"], a: 'are', why: 'Yes, they are.' }
    ]},
    { title: '2 · Grammar: completa con going to', note: 'Como en la plataforma: escribe la forma correcta de going to (+ afirmativo, − negativo, ? pregunta).', items: [
      { id: 'b2u3-e057', k: 'blank', q: "This summer, I ___ work at my uncle's store. (+)", a: ['am going to', "'m going to"], show: 'am going to', why: 'I am going to…' },
      { id: 'b2u3-e058', k: 'blank', q: "I ___ spend much money because I want to save. (−)", a: ['am not going to', "'m not going to"], show: 'am not going to', why: 'I am not going to…' },
      { id: 'b2u3-e059', k: 'blank', q: 'Then my cousin Lucía ___ come from Mexico. (+)', a: ['is going to', "'s going to"], show: 'is going to', why: 'she is going to…' },
      { id: 'b2u3-e060', k: 'blank', q: 'We ___ travel around Petén together. (+)', a: ['are going to', "'re going to"], show: 'are going to', why: 'we are going to…' },
      { id: 'b2u3-e061', k: 'blank', q: 'Her parents ___ come with us. (−)', a: ["aren't going to", 'are not going to', "'re not going to"], show: "aren't going to", why: "they aren't going to…" },
      { id: 'b2u3-e062', k: 'blank', q: "Where ___ stay? I don't know yet! (we, ?)", a: ['are we going to'], why: 'Pregunta: are we going to…?' },
      { id: 'b2u3-e063', k: 'blank', q: 'It ___ be an expensive trip. (−)', a: ["isn't going to", 'is not going to', "'s not going to"], show: "isn't going to", why: "it isn't going to…" }
    ]},
    { title: '3 · Pronunciation: oraciones con going to', note: 'En la plataforma grabas tu voz. Aquí escucha, decide qué tipo de oración es y repite.', items: [
      { id: 'b2u3-e064', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué tipo de oración es?', say: "I'm going to stay with my grandparents.", o: ['afirmativa', 'negativa', 'pregunta'], a: 'afirmativa', why: "I'm going to stay with my grandparents." },
      { id: 'b2u3-e065', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué tipo de oración es?', say: "You're not going to run a marathon.", o: ['afirmativa', 'negativa', 'pregunta'], a: 'negativa', why: "You're not going to run a marathon." },
      { id: 'b2u3-e066', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué tipo de oración es?', say: 'Are you going to see Elena tonight?', o: ['afirmativa', 'negativa', 'pregunta'], a: 'pregunta', why: 'Are you going to see Elena tonight?' },
      { id: 'b2u3-e067', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué tipo de oración es?', say: "We're going to be more organized.", o: ['afirmativa', 'negativa', 'pregunta'], a: 'afirmativa', why: "We're going to be more organized." },
      { id: 'b2u3-e068', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué tipo de oración es?', say: "He's not going to have an interview.", o: ['afirmativa', 'negativa', 'pregunta'], a: 'negativa', why: "He's not going to have an interview." },
      { id: 'b2u3-e069', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué tipo de oración es?', say: 'Is she going to swim with us?', o: ['afirmativa', 'negativa', 'pregunta'], a: 'pregunta', why: 'Is she going to swim with us?' }
    ]},
    { title: '4 · Vocabulary: completa el correo', note: 'Como en la plataforma: elige de la lista. Es un correo de Sofía desde la playa.', items: [
      { id: 'b2u3-e070', k: 'drop', q: "We're ___ at a small hotel near the beach.", o: ['staying', 'going', 'visiting'], a: 'staying', why: 'stay at a hotel.' },
      { id: 'b2u3-e071', k: 'drop', q: 'I love relaxing ___ the pool.', o: ['by', 'on', 'to'], a: 'by', why: 'relax by the pool.' },
      { id: 'b2u3-e072', k: 'drop', q: 'Every morning, my brother goes ___ because the waves are big.', o: ['surfing', 'hiking', 'camping'], a: 'surfing', why: 'go surfing.' },
      { id: 'b2u3-e073', k: 'drop', q: 'Tomorrow, Mom and Dad want to go ___ in the town.', o: ['sightseeing', 'museums', 'beach'], a: 'sightseeing', why: 'go sightseeing.' },
      { id: 'b2u3-e074', k: 'drop', q: "I don't want to visit ___. I don't like old buildings!", o: ['museums', 'campsites', 'pools'], a: 'museums', why: 'visit museums.' },
      { id: 'b2u3-e075', k: 'drop', q: 'Next year, we want to go to the ___ to see the volcanoes.', o: ['mountains', 'beach', 'pool'], a: 'mountains', why: 'go to the mountains.' }
    ]},
    { title: '5 · Vocabulary: completa la palabra', note: 'Como en la plataforma: la primera letra ya está; escribe el resto.', items: [
      { id: 'b2u3-e076', k: 'blank', q: "Next month, we're going on v___ to Mexico.", a: ['acation', 'vacation'], show: 'vacation', why: 'go on vacation.' },
      { id: 'b2u3-e077', k: 'blank', q: "Let's go to the b___! I want to swim in the ocean.", a: ['each', 'beach'], show: 'beach', why: 'go to the beach.' },
      { id: 'b2u3-e078', k: 'blank', q: 'My mom loves reading by the p___.', a: ['ool', 'pool'], show: 'pool', why: 'by the pool.' },
      { id: 'b2u3-e079', k: 'blank', q: "We're going h___ on the volcano.", a: ['iking', 'hiking'], show: 'hiking', why: 'go hiking.' },
      { id: 'b2u3-e080', k: 'blank', q: "We didn't stay at a hotel. We stayed at a c___.", a: ['ampsite', 'campsite'], show: 'campsite', why: 'stay at a campsite.' },
      { id: 'b2u3-e081', k: 'blank', q: 'Do you want to v___ the art gallery tomorrow?', a: ['isit', 'visit'], show: 'visit', why: 'visit an art gallery.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 3D ---------- */
U.pages.push({
  id: 'b2u3-ewb-3d', lesson: 'eWorkbook', skill: '3D · Skills', title: 'Como en tu eWorkbook: 3D',
  html: `<p class="lead">Una huésped llega al Hotel Casa Verde. Los ejercicios 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Speaking: elige la respuesta', note: 'Como en la plataforma: escucha la conversación en el hotel y elige.', audio: { label: 'En el hotel', say: ["Good evening. Welcome to the Hotel Casa Verde. Are you checking in?", "Yes. I have a reservation under the name Ixcot.", "Could you spell that, please?", "I, X, C, O, T.", "Thank you. You've reserved a room for two nights, and you're checking out on Sunday. Is that correct?", "Yes, that's right.", "Can I have your ID, please? Thank you. Can you sign here, please? Here's your key. Your room is on the fifth floor.", "What's the WiFi password?", "It's casaverde, all one word.", "Great. And what time is breakfast?", "From six thirty to ten.", "Sorry, which floor did you say? The fourth?", "The fifth. Enjoy your stay."] }, items: [
      { id: 'b2u3-e082', k: 'mc', keepOrder: true, q: 'Ms. Ixcot is staying for ___ nights.', o: ['two', 'three', 'four'], a: 'two', why: '"a room for two nights".' },
      { id: 'b2u3-e083', k: 'mc', keepOrder: true, q: 'Her room is on the ___ floor.', o: ['fourth', 'fifth', 'sixth'], a: 'fifth', why: '"The fifth. Enjoy your stay."' },
      { id: 'b2u3-e084', k: 'mc', keepOrder: true, q: 'Breakfast starts at ___.', o: ['six thirty', 'seven', 'ten'], a: 'six thirty', why: '"From six thirty to ten".' }
    ]},
    { title: '2 · Speaking: completa la conversación', note: 'Como en la plataforma: completa con las palabras del cuadro. Escucha otra vez para revisar.', bank: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], items: [
      { id: 'b2u3-e085', k: 'drop', keepOrder: true, q: 'Receptionist: Are you ___ in?', o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'checking', why: 'check in = registrarse.' },
      { id: 'b2u3-e086', k: 'drop', keepOrder: true, q: 'Guest: I have a ___ under the name Ixcot.', o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'reservation', why: 'reservation = reservación.' },
      { id: 'b2u3-e087', k: 'drop', keepOrder: true, q: 'Receptionist: Could you ___ that, please?', o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'spell', why: 'spell = deletrear.' },
      { id: 'b2u3-e088', k: 'drop', keepOrder: true, q: 'Receptionist: Can I have your ___, please?', o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'ID', why: 'ID = identificación.' },
      { id: 'b2u3-e089', k: 'drop', keepOrder: true, q: 'Receptionist: Can you ___ here, please?', o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'sign', why: 'sign = firmar.' },
      { id: 'b2u3-e090', k: 'drop', keepOrder: true, q: "Receptionist: Here's your ___.", o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'key', why: 'key = llave.' },
      { id: 'b2u3-e091', k: 'drop', keepOrder: true, q: "Guest: What's the WiFi ___?", o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'password', why: 'password = contraseña.' },
      { id: 'b2u3-e092', k: 'drop', keepOrder: true, q: 'Guest: Sorry, which ___ did you say?', o: ['checking', 'reservation', 'spell', 'ID', 'sign', 'key', 'password', 'floor'], a: 'floor', why: 'floor = piso.' }
    ]},
    { title: '3 · Speaking: frases para confirmar', note: 'Como en la plataforma: completa las frases para confirmar información.', items: [
      { id: 'b2u3-e093', k: 'blank', q: "You're checking out on Sunday. Is that ___?", a: ['correct', 'right'], show: 'correct', why: 'Is that correct?' },
      { id: 'b2u3-e094', k: 'blank', q: "My room's on the fifth floor, ___?", a: ['right'], why: '…, right?' },
      { id: 'b2u3-e095', k: 'blank', q: '___ you say breakfast starts at six thirty?', a: ['Did'], why: 'Did you say…?' }
    ]},
    { title: '4 · Speaking: ¿formal, neutral o informal?', note: 'Como en la plataforma: elige para cada frase del ejercicio 3.', items: [
      { id: 'b2u3-e096', k: 'mc', keepOrder: true, q: "You're checking out on Sunday. Is that correct?", o: ['Formal', 'Neutral', 'Informal'], a: 'Formal', why: 'Is that correct? es formal.' },
      { id: 'b2u3-e097', k: 'mc', keepOrder: true, q: "My room's on the fifth floor, right?", o: ['Formal', 'Neutral', 'Informal'], a: 'Informal', why: '…, right? es informal.' },
      { id: 'b2u3-e098', k: 'mc', keepOrder: true, q: 'Did you say breakfast starts at six thirty?', o: ['Formal', 'Neutral', 'Informal'], a: 'Neutral', why: 'Did you say…? es neutral.' }
    ]},
    { title: '5 · Speaking: ¿quién lo dice?', note: 'Como en la plataforma: escucha cada oración y elige quién la dice.', items: [
      { id: 'b2u3-e099', k: 'mc', keepOrder: true, say: 'Can I have your passport, please?', o: ['Receptionist', 'Guest'], a: 'Receptionist', why: 'Can I have your passport, please?' },
      { id: 'b2u3-e100', k: 'mc', keepOrder: true, say: 'Is there a gym in the hotel?', o: ['Receptionist', 'Guest'], a: 'Guest', why: 'Is there a gym in the hotel?' },
      { id: 'b2u3-e101', k: 'mc', keepOrder: true, say: 'Your room is on the third floor.', o: ['Receptionist', 'Guest'], a: 'Receptionist', why: 'Your room is on the third floor.' },
      { id: 'b2u3-e102', k: 'mc', keepOrder: true, say: 'What time do I have to check out?', o: ['Receptionist', 'Guest'], a: 'Guest', why: 'What time do I have to check out?' },
      { id: 'b2u3-e103', k: 'mc', keepOrder: true, say: 'Breakfast is from seven to ten.', o: ['Receptionist', 'Guest'], a: 'Receptionist', why: 'Breakfast is from seven to ten.' }
    ]},
    { title: '6 · Speaking: confirma la información', note: 'Como en la plataforma: eres huésped. Elige la frase que confirma la información con el tono que se pide.', items: [
      { id: 'b2u3-e104', k: 'mc', instr: '"Dinner is from 7:30 to 9:45." (neutral)', o: ['Did you say dinner is from 7:30?', 'Dinner is from 7:30, right?', 'Dinner is from 7:30. Is that correct?'], a: 'Did you say dinner is from 7:30?', why: 'Neutral: Did you say…?' },
      { id: 'b2u3-e105', k: 'mc', instr: '"The price for a double room is $90." (formal)', o: ['The price is $90. Is that correct?', 'The price is $90, right?', 'Did you say $90?'], a: 'The price is $90. Is that correct?', why: 'Formal: Is that correct?' },
      { id: 'b2u3-e106', k: 'mc', instr: '"There\'s WiFi in every room." (informal)', o: ["There's WiFi in every room, right?", 'Did you say there is WiFi?', 'There is WiFi in every room. Is that correct?'], a: "There's WiFi in every room, right?", why: 'Informal: …, right?' },
      { id: 'b2u3-e107', k: 'mc', instr: '"Your room is on the eleventh floor." (neutral)', o: ['Did you say the eleventh floor?', 'The eleventh floor, right?', 'The eleventh floor. Is that correct?'], a: 'Did you say the eleventh floor?', why: 'Neutral: Did you say…?' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 3 ---------- */
U.pages.push({
  id: 'b2u3-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 3', title: 'Como en tu eWorkbook: Review 3',
  html: `<p class="lead">Un podcast sobre un viaje poco común. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha el podcast sobre el viaje de Andrea.', audio: { label: 'Podcast: Travel Talk', say: ["Welcome back to Travel Talk. Today we're talking to Andrea, who is on a very unusual trip. Andrea, tell us about it.", "Sure! I'm traveling through all seven countries in Central America by bus. I started in Belize in January, and I'm going to finish in Panama in July.", "Why by bus?", "It's cheaper than flying, and you meet lots of people. I don't have to work for seven months, so I have time.", "Where are you now?", "I'm in Guatemala. Next week, I'm going to go hiking on a volcano. Then I'm going to El Salvador to go surfing.", "What do you like most?", "The food! And the people are really friendly."] }, items: [
      { id: 'b2u3-e108', k: 'mc', keepOrder: true, q: 'Andrea finished her trip in July.', o: ['True', 'False'], a: 'False', why: 'Todavía no termina: "I\'m going to finish in Panama in July".' },
      { id: 'b2u3-e109', k: 'mc', keepOrder: true, q: 'She is traveling by bus.', o: ['True', 'False'], a: 'True', why: '"by bus".' },
      { id: 'b2u3-e110', k: 'mc', keepOrder: true, q: 'She is going to go hiking on a volcano.', o: ['True', 'False'], a: 'True', why: '"I\'m going to go hiking on a volcano".' },
      { id: 'b2u3-e111', k: 'mc', keepOrder: true, q: 'She is going to go surfing in Guatemala.', o: ['True', 'False'], a: 'False', why: 'Va a surfear en El Salvador.' },
      { id: 'b2u3-e112', k: 'mc', keepOrder: true, q: 'She started her trip in Panama.', o: ['True', 'False'], a: 'False', why: 'Empezó en Belize.' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y elige.', items: [
      { id: 'b2u3-e113', k: 'mc', q: 'Where did Andrea start her trip?', o: ['Belize', 'Panama', 'Guatemala'], a: 'Belize', why: '"I started in Belize in January".' },
      { id: 'b2u3-e114', k: 'mc', q: 'Why is she traveling by bus?', o: ["It's cheaper.", "It's faster.", "She doesn't like planes."], a: "It's cheaper.", why: '"It\'s cheaper than flying".' },
      { id: 'b2u3-e115', k: 'mc', q: "She doesn't have to work for ___.", o: ['seven months', 'six months', 'one year'], a: 'seven months', why: '"I don\'t have to work for seven months".' },
      { id: 'b2u3-e116', k: 'mc', q: 'Where is she going to go surfing?', o: ['El Salvador', 'Guatemala', 'Belize'], a: 'El Salvador', why: '"Then I\'m going to El Salvador to go surfing".' },
      { id: 'b2u3-e117', k: 'mc', q: 'What does she like most?', o: ['the food', 'the buses', 'the hotels'], a: 'the food', why: '"The food!"' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 3 (lectura) ---------- */
U.pages.push({
  id: 'b2u3-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 3', title: 'Como en tu eWorkbook: Review 3 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Work and travel</div>
  <p><span class="en" data-n="1">Do you want to travel, but you don't have much money? You don't have to be rich! Here are three travelers who worked during their trips.</span><span class="en" data-n="2">LENA · Last year, Lena taught English at a village school near Lake Atitlán for three months. "The children were wonderful," she says. She didn't get paid, but the school gave her a room and her meals.</span><span class="en" data-n="3">TOM · Tom worked at a hostel in Antigua. He had to clean rooms for four hours every morning, but he didn't have to pay for his bed. "In the afternoons, I went sightseeing," he says.</span><span class="en" data-n="4">YUKI · Yuki picked coffee on a farm in Huehuetenango. "You have to be in shape. It's hard work, and you have to get up at five!" Next year, she's going to work on a farm in Colombia.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: ¿Lena, Tom o Yuki?', note: 'Como en la plataforma: elige el nombre.', items: [
      { id: 'b2u3-e118', k: 'drop', keepOrder: true, q: '___ worked with children.', o: ['Lena', 'Tom', 'Yuki'], a: 'Lena', why: 'Párrafo 2: enseñó en una escuela.' },
      { id: 'b2u3-e119', k: 'drop', keepOrder: true, q: '___ cleaned rooms.', o: ['Lena', 'Tom', 'Yuki'], a: 'Tom', why: 'Párrafo 3.' },
      { id: 'b2u3-e120', k: 'drop', keepOrder: true, q: '___ had to get up very early.', o: ['Lena', 'Tom', 'Yuki'], a: 'Yuki', why: 'Párrafo 4: "at five".' },
      { id: 'b2u3-e121', k: 'drop', keepOrder: true, q: '___ went sightseeing in the afternoons.', o: ['Lena', 'Tom', 'Yuki'], a: 'Tom', why: 'Párrafo 3.' },
      { id: 'b2u3-e122', k: 'drop', keepOrder: true, q: '___ is going to work in another country next year.', o: ['Lena', 'Tom', 'Yuki'], a: 'Yuki', why: 'Párrafo 4: Colombia.' }
    ]},
    { title: "2 · Reading: True, False o Doesn't say", note: 'Como en la plataforma: si el texto no lo dice, elige Doesn\'t say.', items: [
      { id: 'b2u3-e123', k: 'mc', keepOrder: true, q: 'You need a lot of money to travel.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"You don\'t have to be rich!"' },
      { id: 'b2u3-e124', k: 'mc', keepOrder: true, q: 'Lena got money for her work.', o: ['True', 'False', "Doesn't say"], a: 'False', why: '"She didn\'t get paid".' },
      { id: 'b2u3-e125', k: 'mc', keepOrder: true, q: 'The school gave Lena her meals.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"gave her a room and her meals".' },
      { id: 'b2u3-e126', k: 'mc', keepOrder: true, q: 'Tom visited a museum in Antigua.', o: ['True', 'False', "Doesn't say"], a: "Doesn't say", why: 'Dice que fue a pasear, pero no habla de museos.' },
      { id: 'b2u3-e127', k: 'mc', keepOrder: true, q: 'Yuki says picking coffee is hard work.', o: ['True', 'False', "Doesn't say"], a: 'True', why: '"It\'s hard work".' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u3-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.22 · 3A</td><td>1A, 2A, 2B, 3</td><td>transporte; las tres formas de ir al trabajo</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.96 · Vocabulary practice</td><td>1, 2, 3</td><td>viajes y transporte</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.23 · 3A</td><td>4A, 4B, 6A</td><td>have to / don't have to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.80 · Grammar practice</td><td>1, 2, 3</td><td>have to / don't have to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.24–25 · 3B</td><td>2, 3, 4, 5</td><td>leer buscando detalles; adverbios de probabilidad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.26 · 3C</td><td>1A, 2</td><td>actividades de vacaciones; el gran viaje por carretera</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.97 · Vocabulary practice</td><td>1, 2</td><td>actividades de vacaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.26–27 · 3C</td><td>4B, 6A</td><td>be going to</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.81 · Grammar practice</td><td>1, 2, 3</td><td>be going to y expresiones de futuro</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.28–29 · 3D</td><td>4A, 7A</td><td>llegar a un hotel; confirmar información</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.134 · 3A</td><td>todos</td><td>have to y transporte</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.135 · 3B</td><td>todos</td><td>leer buscando detalles</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.136 · 3C</td><td>todos</td><td>be going to y vacaciones</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.137 · 3D</td><td>los que no son de audio</td><td>confirmar información; frases del hotel</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.138–139</td><td>Review and Practice 3</td><td>repaso con lectura y podcast</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> (pistas 3.6, 3.10, 3.11 y 3.12: el video Learning Curve y la entrevista de 3C) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.108–109 y p.114–115: 3A, 3C y 3D): son en pareja.</li>
  <li><b>SB p.38–39</b> (Review and Practice de las unidades 3 y 4): déjalo para cuando termines la Unidad 4.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u3-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Transporte</b></td><td>by car · by bus · by subway · by ferry · by plane · on foot</td></tr>
    <tr><td><b>have to</b></td><td>I have to work. · She has to drive. · Do you have to…? · I had to…</td></tr>
    <tr><td><b>don't have to</b></td><td>no es necesario ≠ can't (prohibido)</td></tr>
    <tr><td><b>Probabilidad</b></td><td>definitely · certainly · probably · maybe · perhaps · possibly</td></tr>
    <tr><td><b>Vacaciones</b></td><td>go sightseeing · go hiking · stay at a hotel · relax by the pool</td></tr>
    <tr><td><b>be going to</b></td><td>I'm going to visit… · Are you going to stay…? · She isn't going to come.</td></tr>
    <tr><td><b>Futuro</b></td><td>tonight · tomorrow morning · this weekend · next week</td></tr>
    <tr><td><b>Hotel</b></td><td>I have a reservation in the name of… · Can I have your ID? · Here's your room key.</td></tr>
    <tr><td><b>Confirmar</b></td><td>Is that correct? · Did you say…? · …, right?</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el índice del libro, la Unidad 4, <i>Enjoy yourself!</i>, trae el presente perfecto con <i>ever</i> y <i>never</i>, el presente perfecto comparado con el pasado simple, el entretenimiento, los adjetivos de opinión y cómo escribir y responder una invitación.</p>
<button class="cta next-unit" type="button" data-goto="b2u4-inicio">Ir a la Unidad 4</button>`,
  checklist: [
    'Digo cómo voy a un lugar: by bus, by subway, on foot.',
    'Uso have to / has to para lo que es necesario.',
    'Uso don\'t have to para lo que no es necesario y lo distingo de can\'t.',
    'Pregunto Do you have to…? y uso had to para el pasado.',
    'Leo las preguntas, subrayo palabras clave y busco el detalle en el texto.',
    'Uso definitely, probably, maybe y perhaps en el lugar correcto.',
    'Nombro actividades de vacaciones con go, stay, relax y visit.',
    'Cuento mis planes con be going to.',
    'Uso tonight, tomorrow, this weekend y next week.',
    'Me registro en un hotel con las frases del Conversation builder.',
    'Confirmo información con Is that correct?, Did you say…? y …, right?'
  ]
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
