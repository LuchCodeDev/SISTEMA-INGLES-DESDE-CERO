/* =========================================================
   Libro 2 · Unidad 5 · All about me
   Student's Book p.40–47 · Workbook p.146–151
   ========================================================= */
(function(){
var U = { n: 5, title: 'All about me', es: 'Todo sobre mí', color: '#E5489A', sb: 'p.40–47', wb: 'p.146–151', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'b2u5-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Esta unidad junta mucho de lo que ya sabes del Libro 1 y le suma vocabulario nuevo: describirás la personalidad de tus amigos, hablarás de tus pasatiempos, distinguirás lo que haces siempre de lo que estás haciendo ahora, y planearás un texto con notas.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>Presente simple y frecuencia (repaso)</li><li>Presente continuo y presente simple (repaso)</li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Adjetivos de personalidad (2)</li><li>Pasatiempos y vida social</li><li>Verbos útiles que se confunden</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>La -s / -es final</li><li>El sonido /ŋ/</li></ul></div>
    <div class="skill"><b>Escucha y escritura</b><ul><li>La idea principal</li><li>Contracciones</li><li>Tomar notas</li><li><i>because, so, That's why</i></li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">5A</span><span class="lt"><b>The only friends you need</b><span>Los únicos amigos que necesitas</span></span><span class="lp">SB p.40</span></div>
    <div class="lesson"><span class="lc">5B</span><span class="lt"><b>21st century hobbies</b><span>Pasatiempos del siglo XXI</span></span><span class="lp">SB p.42</span></div>
    <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Famous families</b><span>Familias famosas</span></span><span class="lp">SB p.44</span></div>
    <div class="lesson"><span class="lc">5D</span><span class="lt"><b>Me in three objects</b><span>Yo en tres objetos</span></span><span class="lp">SB p.46</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso que vas a usar</div>
    <ul>
      <li><b>Presente simple</b> (Libro 1, 2A y 2C), <b>frecuencia</b> (Libro 1, 3A) y la <b>-s final</b> (Libro 1, 2A).</li>
      <li><b>Presente continuo</b> (Libro 1, 4C) y su comparación con el presente simple (Libro 1, 5A).</li>
      <li><b>Idea principal</b> (Libro 1, 4B), <b>contracciones</b> (Libro 1, 6B) y <b>tomar notas</b> (Libro 1, 8D).</li>
      <li><b>Personalidad</b> (Libro 2, 2C), <i>What does she look like?</i> (Libro 2, 2B) y <b>because / so</b> (Libro 2, 1B).</li>
    </ul>
  </div>`
});

/* ---------- 5A Personalidad (2) ---------- */
U.pages.push({
  id: 'b2u5-personalidad', lesson: '5A', skill: 'Vocabulario', title: 'Adjetivos de personalidad (2)',
  html: `
<p class="lead">En 5A lees sobre los cuatro tipos de amigos que todos necesitamos (SB p.40). Vocabulary practice (SB p.99) da más adjetivos de personalidad, muchos en pares de opuestos.</p>
<div class="note rev"><div class="nt">Repaso · Libro 2, 2C</div><p>Ya conoces <i>funny, polite, generous, shy</i> y <i>lazy</i>. Aquí los ves con su opuesto.</p></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Adjetivo</th><th>Opuesto</th></tr></thead>
  <tbody>
    <tr><td><span class="en">honest</span> honesto</td><td><span class="en">dishonest</span> deshonesto</td></tr>
    <tr><td><span class="en">patient</span> paciente</td><td><span class="en">impatient</span> impaciente</td></tr>
    <tr><td><span class="en">polite</span> educado</td><td><span class="en">rude</span> grosero</td></tr>
    <tr><td><span class="en">generous</span> generoso</td><td><span class="en">mean</span> tacaño · <span class="en">selfish</span> egoísta</td></tr>
    <tr><td><span class="en">hard-working</span> trabajador</td><td><span class="en">lazy</span> perezoso</td></tr>
    <tr><td><span class="en">sociable</span> sociable</td><td><span class="en">shy</span> tímido</td></tr>
    <tr><td><span class="en">funny</span> chistoso</td><td><span class="en">serious</span> serio</td></tr>
    <tr><td><span class="en">nice</span> amable, buena onda</td><td><span class="en">mean</span> malo, cruel</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Falsos amigos</div>
  <p><b>mean</b> no es "media": es tacaño o malo con los demás. <b>rude</b> no es "rudo": es grosero, maleducado.</p>
</div>
<div class="note imp"><div class="nt">El cuadro Look! (SB p.99)</div>
  <p>Para preguntar por la <b>personalidad</b>: <span class="en">What's your boss like?</span> <span class="es">¿Cómo es tu jefe?</span></p>
  <p>Para la <b>apariencia</b> (Libro 2, 2B): <span class="en">What does your boss look like?</span> <span class="es">¿Cómo es físicamente?</span></p>
</div>
<ul class="ex-list">
  <li><span class="en">My neighbor is very hard-working. She has two jobs.</span><span class="es">Mi vecina es muy trabajadora. Tiene dos trabajos.</span></li>
  <li><span class="en">Don't be so impatient! The bus is coming.</span><span class="es">¡No seas tan impaciente! Ya viene el bus.</span></li>
</ul>`
});

/* ---------- 5A Presente simple y frecuencia ---------- */
U.pages.push({
  id: 'b2u5-presente', lesson: '5A', skill: 'Gramática', title: 'Presente simple y frecuencia',
  html: `
<p class="lead">Este tema es un <b>repaso</b> del Libro 1 (2A, 2C y 3A). El cuadro Grammar de SB p.41 y Grammar practice p.84 lo organizan en dos usos.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Uso</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td><b>Cosas que siempre son verdad</b></td><td><span class="en">My aunt lives in Cobán.</span><br><span class="en">Do you speak Q'eqchi'? No, I don't.</span></td></tr>
    <tr><td><b>Rutinas y hábitos</b></td><td><span class="en">I usually call my mom on Sundays.</span><br><span class="en">How often do you go to the gym?</span></td></tr>
  </tbody>
</table></div>
<h3>Adverbios y expresiones de frecuencia</h3>
<p>always (100%) · usually · often · sometimes · hardly ever · never (0%)</p>
<ul>
  <li>Los <b>adverbios</b> van <b>antes del verbo principal</b>: <span class="en">She often works late.</span></li>
  <li>Pero <b>después de be</b>: <span class="en">He's hardly ever angry.</span></li>
  <li>Las <b>expresiones</b> van al <b>final</b>: <span class="en">I play soccer twice a week.</span></li>
</ul>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Expresión (cuadro Look!, SB p.41)</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">once a week</span></td><td>una vez a la semana</td></tr>
    <tr><td><span class="en">twice a month</span></td><td>dos veces al mes</td></tr>
    <tr><td><span class="en">three times a year</span></td><td>tres veces al año</td></tr>
    <tr><td><span class="en">every day / every weekend</span></td><td>todos los días / todos los fines de semana</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">El cuadro Look! (SB p.84)</div><p><b>be</b> y <b>can</b> son irregulares: no usan <i>do / does</i>. <span class="en">Are you busy?</span> · <span class="en">She can't come.</span></p></div>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>Always I drink coffee.</span></span><span class="right">I always drink coffee.</span></div>
  <div class="pair"><span class="wrong"><span>They never are late.</span></span><span class="right">They're never late.</span></div>
  <div class="pair"><span class="wrong"><span>She don't eat meat.</span></span><span class="right">She doesn't eat meat.</span></div>
</div>`
});

/* ---------- 5A Pronunciación -s/-es ---------- */
U.pages.push({
  id: 'b2u5-pron-s', lesson: '5A', skill: 'Pronunciación', title: 'La -s / -es final',
  html: `
<p class="lead">En SB p.41 (ejercicio 6) repasas los tres sonidos de la -s final (Libro 1, 2A).</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sonido</th><th>Cuándo</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td><b>/s/</b></td><td>después de p, t, k, f</td><td><span class="en">works · likes · eats · stops</span></td></tr>
    <tr><td><b>/z/</b></td><td>después de vocal y la mayoría de consonantes</td><td><span class="en">plays · lives · reads · calls</span></td></tr>
    <tr><td><b>/ɪz/</b> (una sílaba más)</td><td>después de s, z, sh, ch, x, ge</td><td><span class="en">watches · dances · washes · changes</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Dos verbos especiales</div>
  <p><span class="en">says</span> suena "sez" (no "seis"). <span class="en">does</span> suena "dass".</p>
</div>`
});

/* ---------- 5B Pasatiempos y vida social ---------- */
U.pages.push({
  id: 'b2u5-pasatiempos', lesson: '5B', skill: 'Vocabulario', title: 'Pasatiempos y vida social',
  html: `
<p class="lead">En 5B, el programa Learning Curve habla de pasatiempos de hoy (SB p.42). Las frases están en SB p.42 (ejercicio 1) y en Vocabulary practice (SB p.100).</p>
<h3>En línea</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">go on social media</span><span class="es">entrar a las redes sociales</span></div>
  <div class="vcard"><span class="en">download music / apps</span><span class="es">descargar música / apps</span></div>
  <div class="vcard"><span class="en">play video games</span><span class="es">jugar videojuegos</span></div>
  <div class="vcard"><span class="en">shop online</span><span class="es">comprar en línea</span></div>
  <div class="vcard"><span class="en">blog about your opinions</span><span class="es">escribir un blog con tus opiniones</span></div>
</div>
<h3>Vida social</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">get together with friends</span><span class="es">reunirse con amigos</span></div>
  <div class="vcard"><span class="en">go out at night</span><span class="es">salir de noche</span></div>
  <div class="vcard"><span class="en">spend time with the family</span><span class="es">pasar tiempo con la familia</span></div>
  <div class="vcard"><span class="en">meet new people</span><span class="es">conocer gente nueva</span></div>
  <div class="vcard"><span class="en">join a club</span><span class="es">unirse a un club</span></div>
</div>
<h3>Deportes y juegos</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">stay in shape</span><span class="es">mantenerse en forma</span></div>
  <div class="vcard"><span class="en">get exercise</span><span class="es">hacer ejercicio</span></div>
  <div class="vcard"><span class="en">play chess</span><span class="es">jugar ajedrez</span></div>
  <div class="vcard"><span class="en">do Pilates</span><span class="es">hacer Pilates</span></div>
  <div class="vcard"><span class="en">go to the gym</span><span class="es">ir al gimnasio</span></div>
</div>
<h3>Otros pasatiempos</h3>
<div class="vgrid">
  <div class="vcard"><span class="en">bake cupcakes / bread</span><span class="es">hornear cupcakes / pan</span></div>
  <div class="vcard"><span class="en">learn an instrument</span><span class="es">aprender un instrumento</span></div>
  <div class="vcard"><span class="en">collect stamps / coins</span><span class="es">coleccionar sellos / monedas</span></div>
  <div class="vcard"><span class="en">relax at home</span><span class="es">descansar en casa</span></div>
  <div class="vcard"><span class="en">go to concerts</span><span class="es">ir a conciertos</span></div>
</div>
<ul class="ex-list">
  <li><span class="en">I get together with my cousins once a month.</span><span class="es">Me reúno con mis primos una vez al mes.</span></li>
  <li><span class="en">She joined a running club to meet new people.</span><span class="es">Se unió a un club de correr para conocer gente nueva.</span></li>
</ul>`
});

/* ---------- 5B Idea principal y contracciones ---------- */
U.pages.push({
  id: 'b2u5-escucha', lesson: '5B', skill: 'Escucha', title: 'La idea principal y las contracciones',
  html: `
<p class="lead">Escuchar la idea principal ya lo practicaste en el Libro 1 (4B). El cuadro Skill de 5B (SB p.42) agrega estos consejos:</p>
<ol>
  <li>Piensa <b>quién habla</b> y <b>de qué</b> habla.</li>
  <li><b>No te preocupes</b> si no entiendes todas las palabras.</li>
  <li>Las personas suelen <b>repetir</b> la idea principal más de una vez.</li>
</ol>
<div class="note rev"><div class="nt">Listening builder (SB p.43) · Repaso del Libro 1, 6B</div>
  <p>Al hablar, casi siempre se usan <b>contracciones</b>. Si no las reconoces, no entiendes si la frase es positiva o negativa.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Completo</th><th>Se dice</th></tr></thead>
    <tbody>
      <tr><td>I am not</td><td><span class="en">I'm not</span></td></tr>
      <tr><td>He is not</td><td><span class="en">He's not</span> / <span class="en">He isn't</span></td></tr>
      <tr><td>They do not</td><td><span class="en">They don't</span></td></tr>
      <tr><td>She does not</td><td><span class="en">She doesn't</span></td></tr>
      <tr><td>We cannot</td><td><span class="en">We can't</span></td></tr>
    </tbody>
  </table></div>
</div>
<div data-sets></div>`,
  sets: [
    { title: 'Escucha', note: 'Primero la idea principal; después, las contracciones.', items: [
      { id: 'b2u5-e01', k: 'listen', instr: 'Escucha. ¿De qué habla principalmente: hobbies, family o work? Escribe la palabra.', say: "In my free time, I play chess online and I bake bread. On weekends, I collect old records. My hobbies are really important to me.", a: ['hobbies'], why: 'Habla de lo que hace en su tiempo libre y lo repite al final: "My hobbies…".' },
      { id: 'b2u5-e02', k: 'listen', instr: 'Escucha y escribe la contracción que oyes.', say: "She isn't at home right now.", a: ["isn't"], why: 'She isn\'t = she is not.' },
      { id: 'b2u5-e03', k: 'listen', instr: 'Escucha y escribe la contracción que oyes.', say: "They don't go out at night.", a: ["don't"], why: 'They don\'t = they do not.' }
    ]}
  ]
});

/* ---------- 5C Presente continuo y presente simple ---------- */
U.pages.push({
  id: 'b2u5-continuo', lesson: '5C', skill: 'Gramática', title: 'Presente continuo y presente simple',
  html: `
<p class="lead">En 5C conoces a los hijos y nietos de músicos famosos (SB p.44). Comparar estos dos tiempos es un <b>repaso</b> del Libro 1 (4C y 5A); el cuadro Grammar de SB p.44 y Grammar practice p.85 lo amplían.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Presente continuo</th><th>Presente simple</th></tr></thead>
  <tbody>
    <tr><td>Lo que pasa <b>ahora</b> o es <b>temporal</b></td><td>Lo que pasa <b>regularmente</b> o <b>siempre es verdad</b></td></tr>
    <tr><td><span class="en">My cousin is working in the capital this month.</span></td><td><span class="en">My cousin lives in Xela.</span></td></tr>
    <tr><td><span class="en">I'm eating at the office this week.</span></td><td><span class="en">I usually have lunch at home.</span></td></tr>
    <tr><td><span class="en">Are you studying right now?</span></td><td><span class="en">Do you study every day?</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">El cuadro Look! (SB p.85)</div><p>El continuo va con <b>(right) now, today, this week / month / year, at the moment</b>.</p></div>
<div class="note imp"><div class="nt">What does she do? ≠ What's she doing?</div>
  <p><span class="en">What does your sister do?</span> → <span class="en">She's a nurse.</span> (su trabajo)</p>
  <p><span class="en">What's your sister doing?</span> → <span class="en">She's sleeping.</span> (ahora)</p>
</div>
<div class="note rev"><div class="nt">Repaso · verbos de estado (Libro 1, 5A)</div><p>Verbos como <i>like, love, hate, want, need, know, understand, think</i> (opinión), <i>have</i> (tener) y <i>look like</i> casi nunca van en continuo: <span class="en">I know her.</span> (no "I'm knowing her").</p></div>
<h3>Al encontrarte a alguien (SB p.45, ejercicio 8)</h3>
<ul class="ex-list">
  <li><span class="en">How's it going?</span><span class="es">¿Cómo te va?</span></li>
  <li><span class="en">What are you doing here?</span><span class="es">¿Qué haces por aquí?</span></li>
  <li><span class="en">Where are you working right now?</span><span class="es">¿Dónde estás trabajando ahora?</span></li>
</ul>`
});

/* ---------- 5C Pronunciación /ŋ/ ---------- */
U.pages.push({
  id: 'b2u5-pron-ng', lesson: '5C', skill: 'Pronunciación', title: 'El sonido /ŋ/',
  html: `
<p class="lead">En SB p.45 (ejercicio 4) practicas el sonido <b>/ŋ/</b> de <i>-ng</i>. Ya lo viste en las formas -ing (Libro 1, 3C). Se hace con la parte de atrás de la lengua, como la "n" de <i>tengo</i>, y la <b>g no se pronuncia aparte</b>.</p>
<ul class="ex-list">
  <li><span class="en">sing · long · young · strong · wrong</span><span class="es">cantar · largo · joven · fuerte · equivocado</span></li>
  <li><span class="en">He's singing a long song.</span><span class="es">Está cantando una canción larga.</span></li>
  <li><span class="en">The young man is bringing the shopping.</span><span class="es">El joven está trayendo las compras.</span></li>
</ul>`
});

/* ---------- 5C Verbos útiles ---------- */
U.pages.push({
  id: 'b2u5-verbos', lesson: '5C', skill: 'Vocabulario', title: 'Verbos útiles que se confunden',
  html: `
<p class="lead">Vocabulary practice (SB p.101) presenta pares de verbos que en español a veces son una sola palabra.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Par</th><th>Diferencia</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td><b>wear / carry</b></td><td>llevar puesto / llevar en la mano</td><td><span class="en">She's wearing a red dress.</span><br><span class="en">He's carrying a heavy box.</span></td></tr>
    <tr><td><b>take / give</b></td><td>llevar a un lugar / dar</td><td><span class="en">I take my son to school.</span><br><span class="en">Can you give me a ride?</span></td></tr>
    <tr><td><b>look / look like</b></td><td>verse + adjetivo / parecerse a</td><td><span class="en">You look tired.</span><br><span class="en">He looks like his father.</span></td></tr>
    <tr><td><b>look forward to / expect</b></td><td>esperar con ganas / esperar que pase</td><td><span class="en">I'm looking forward to the weekend.</span><br><span class="en">I'm expecting a package today.</span></td></tr>
    <tr><td><b>say / tell</b></td><td>decir algo / decirle algo a alguien</td><td><span class="en">She said hello.</span><br><span class="en">He told me a secret.</span></td></tr>
    <tr><td><b>miss / lose</b></td><td>perder (bus, clase) o extrañar / perder (algo)</td><td><span class="en">I missed the bus.</span><br><span class="en">I lost my keys.</span></td></tr>
    <tr><td><b>hope / wait</b></td><td>esperar (desear) / esperar (a alguien)</td><td><span class="en">I hope you're well.</span><br><span class="en">I'm waiting for the bus.</span></td></tr>
    <tr><td><b>win / earn</b></td><td>ganar (premio, partido) / ganar (dinero)</td><td><span class="en">We won the game.</span><br><span class="en">She earns a good salary.</span></td></tr>
    <tr><td><b>remember / remind</b></td><td>recordar / recordarle a alguien</td><td><span class="en">I can't remember his name.</span><br><span class="en">Remind me to call Mom.</span></td></tr>
    <tr><td><b>go back / come back</b></td><td>regresar allá / regresar acá</td><td><span class="en">I want to go back to Tikal.</span><br><span class="en">Come back soon!</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">miss también es extrañar</div><p><span class="en">I miss my grandmother.</span> Extraño a mi abuela. (En 5C, a Eve le preguntan si extraña su ciudad.)</p></div>`
});

/* ---------- 5D Tomar notas ---------- */
U.pages.push({
  id: 'b2u5-notas', lesson: '5D', skill: 'Escritura', title: 'Tomar notas antes de escribir',
  html: `
<p class="lead">En 5D, unos estudiantes se presentan en un blog con tres objetos que los representan (SB p.46). Planear con notas ya lo hiciste en el Libro 1 (8D). El cuadro Skill (SB p.46) agrega el <b>mapa mental</b>:</p>
<ol>
  <li>Escribe <b>todas las ideas</b> que puedas sobre los temas principales.</li>
  <li>Usa <b>diagramas</b>, como un mapa mental, para ver las ideas con claridad.</li>
  <li>Elige las <b>mejores ideas</b> y organízalas en párrafos.</li>
</ol>
<h3>Un mapa mental: "Me in three objects"</h3>
<div class="skillgrid">
  <div class="skill"><b>my English book</b><ul><li>study one hour a day</li><li>want a better job</li></ul></div>
  <div class="skill"><b>my soccer ball</b><ul><li>play on Saturdays</li><li>stay in shape</li></ul></div>
  <div class="skill"><b>a photo of my grandmother</b><ul><li>very patient</li><li>miss her cooking</li></ul></div>
  <div class="skill"><b>my phone</b> (idea que no uso)<ul><li>everybody has one</li></ul></div>
</div>
<h3>El texto, en tres párrafos</h3>
<div class="reading paras">
  <div class="rtitle">Me in three objects</div>
  <p><span class="en" data-n="1">First, I chose my English book <span class="hl-cn">because</span> I'm studying English one hour every day. I want a better job, <span class="hl-cn">so</span> English is very important to me.</span><span class="en" data-n="2">I also chose my soccer ball. I play with my friends every Saturday, and it helps me stay in shape.</span><span class="en" data-n="3">Finally, I chose a photo of my grandmother. She lives in Huehuetenango, and I miss her a lot. She's the most patient person I know. <span class="hl-cn">That's why</span> I always call her on Sundays.</span></p>
</div>
<div class="note tip"><div class="nt">That's why = por eso</div><p>Va al principio de una oración nueva, después de punto: <span class="en">My sister loves animals. That's why she wants to be a vet.</span></p></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'b2u5-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y verbos de la unidad',
  html: `
<p class="lead">Los cuatro retos Personal Best de la unidad y los verbos nuevos.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">5A</span><span class="lt"><b>Tú y tu opuesto</b><span>Describe cómo eres y cómo es alguien que conoces que es lo opuesto a ti.</span></span><span class="lp">SB p.41</span></div>
  <div class="lesson"><span class="lc">5B</span><span class="lt"><b>Los pasatiempos</b><span>Escribe un párrafo: ¿es importante tener un pasatiempo? ¿Cuáles son populares en tu país?</span></span><span class="lp">SB p.43</span></div>
  <div class="lesson"><span class="lc">5C</span><span class="lt"><b>Alguien de tu familia</b><span>Escribe sobre un familiar con el presente simple y el presente continuo.</span></span><span class="lp">SB p.45</span></div>
  <div class="lesson"><span class="lc">5D</span><span class="lt"><b>Seis oraciones</b><span>Escribe seis oraciones sobre ti con because, so y That's why.</span></span><span class="lp">SB p.47</span></div>
</div>
<h3>Verbos nuevos de la Unidad 5</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">bake</span></td><td>baked</td><td>baked</td><td>hornear</td></tr>
    <tr><td><span class="en">collect</span></td><td>collected</td><td>collected</td><td>coleccionar</td></tr>
    <tr><td><span class="en">download</span></td><td>downloaded</td><td>downloaded</td><td>descargar</td></tr>
    <tr><td><span class="en">join</span></td><td>joined</td><td>joined</td><td>unirse a</td></tr>
    <tr><td><span class="en">carry</span></td><td>carried</td><td>carried</td><td>cargar, llevar</td></tr>
    <tr><td><span class="en">earn</span></td><td>earned</td><td>earned</td><td>ganar (dinero)</td></tr>
    <tr><td><span class="en">remind</span></td><td>reminded</td><td>reminded</td><td>recordarle a alguien</td></tr>
    <tr><td><span class="en">expect</span></td><td>expected</td><td>expected</td><td>esperar</td></tr>
    <tr><td><span class="en">lose</span></td><td>lost</td><td>lost</td><td>perder</td></tr>
    <tr><td><span class="en">tell</span></td><td>told</td><td>told</td><td>decirle a alguien</td></tr>
  </tbody>
</table></div>`
});

/* ---------- Práctica 1 ---------- */
U.pages.push({
  id: 'b2u5-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: presente simple, continuo y razones',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Presente simple y frecuencia', items: [
      { id: 'b2u5-g01', k: 'blank', q: 'My brother ___ (study) at night.', a: ['studies'], why: 'consonante + y → -ies.' },
      { id: 'b2u5-g02', k: 'blank', q: '___ your father work on Saturdays?', a: ['Does'], why: 'he → Does…?' },
      { id: 'b2u5-g03', k: 'blank', q: "Marta ___ (not / like) video games.", a: ["doesn't like", 'does not like'], why: 'She → doesn\'t like.' },
      { id: 'b2u5-g04', k: 'mc', instr: '¿Cuál es correcta?', o: ["I'm usually tired on Mondays.", 'I usually am tired on Mondays.', 'Usually I tired on Mondays.'], a: "I'm usually tired on Mondays.", why: 'Con be, el adverbio va después: I\'m usually…' },
      { id: 'b2u5-g05', k: 'mc', instr: '¿Cuál es correcta?', o: ['We sometimes eat out.', 'We eat sometimes out.', 'Sometimes we eats out.'], a: 'We sometimes eat out.', why: 'Antes del verbo principal.' },
      { id: 'b2u5-g06', k: 'write', instr: 'Escribe la pregunta:', q: 'how often / you / go to the gym', a: ['How often do you go to the gym'], show: 'How often do you go to the gym?', why: 'How often + do + you + verbo.' },
      { id: 'b2u5-g07', k: 'write', instr: 'Traduce al inglés:', q: 'dos veces a la semana', a: ['twice a week', 'two times a week'], show: 'twice a week', why: 'twice = dos veces.' }
    ]},
    { title: 'B. ¿Presente simple o continuo?', items: [
      { id: 'b2u5-g08', k: 'mc', q: "Shh! The baby ___.", o: ["'s sleeping", 'sleeps', 'sleep'], a: "'s sleeping", why: 'Ahora mismo: continuo.' },
      { id: 'b2u5-g09', k: 'mc', q: 'My uncle ___ in a hospital. He\'s a doctor.', o: ['works', "'s working", 'work'], a: 'works', why: 'Su trabajo, siempre: presente simple.' },
      { id: 'b2u5-g10', k: 'mc', q: "I usually drive to work, but this week I ___ the bus.", o: ["'m taking", 'take', 'takes'], a: "'m taking", why: 'this week = temporal: continuo.' },
      { id: 'b2u5-g11', k: 'blank', q: 'What ___ you doing right now?', a: ['are'], why: 'Continuo: are you doing.' },
      { id: 'b2u5-g12', k: 'mc', q: '"What does your sister do?"', o: ["She's a teacher.", "She's watching TV.", 'She does.'], a: "She's a teacher.", why: 'What does she do? = su trabajo.' },
      { id: 'b2u5-g13', k: 'mc', instr: '¿Cuál es correcta?', o: ['I know your brother.', "I'm knowing your brother.", 'I knowing your brother.'], a: 'I know your brother.', why: 'know es verbo de estado: no va en continuo.' },
      { id: 'b2u5-g14', k: 'blank', q: 'She ___ (live) in Xela, but this month she is living in Antigua.', a: ['lives'], why: 'Siempre: presente simple.' }
    ]},
    { title: 'C. because, so, That\'s why', items: [
      { id: 'b2u5-g15', k: 'mc', q: "I'm very hungry, ___ I'm going to make a sandwich.", o: ['so', 'because', "That's why"], a: 'so', why: 'Resultado en la misma oración: so.' },
      { id: 'b2u5-g16', k: 'mc', q: "I stayed at home ___ it was raining.", o: ['because', 'so', "That's why"], a: 'because', why: 'Razón: because.' },
      { id: 'b2u5-g17', k: 'mc', q: "My dad loves cooking. ___ he always makes dinner.", o: ["That's why", 'Because', 'So that'], a: "That's why", why: 'Resultado en oración nueva: That\'s why.' }
    ]}
  ]
});

/* ---------- Práctica 2 ---------- */
U.pages.push({
  id: 'b2u5-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: personalidad, pasatiempos y verbos útiles',
  html: `<p class="lead">Vocabulario de la unidad. Usa los audios donde aparezcan.</p><div data-sets></div>`,
  sets: [
    { title: 'A. Personalidad', items: [
      { id: 'b2u5-v01', k: 'mc', q: "He never shares his food or money. He's very ___.", o: ['mean', 'generous', 'patient'], a: 'mean', why: 'mean = tacaño.' },
      { id: 'b2u5-v02', k: 'mc', q: 'She works ten hours a day. She\'s really ___.', o: ['hard-working', 'lazy', 'rude'], a: 'hard-working', why: 'hard-working = trabajadora.' },
      { id: 'b2u5-v03', k: 'blank', q: 'The opposite of polite is ___.', a: ['rude'], why: 'polite ≠ rude.' },
      { id: 'b2u5-v04', k: 'blank', q: 'The opposite of honest is ___.', a: ['dishonest'], why: 'honest ≠ dishonest.' },
      { id: 'b2u5-v05', k: 'mc', q: 'Pregunta por la personalidad:', o: ["What's your best friend like?", 'What does your best friend look like?', 'How old is your best friend?'], a: "What's your best friend like?", why: 'Personalidad: What\'s… like?' }
    ]},
    { title: 'B. Pasatiempos', items: [
      { id: 'b2u5-v06', k: 'mc', q: 'I go to the gym three times a week to stay in ___.', o: ['shape', 'form', 'club'], a: 'shape', why: 'stay in shape.' },
      { id: 'b2u5-v07', k: 'mc', q: 'I want to ___ a club to meet new people.', o: ['join', 'collect', 'download'], a: 'join', why: 'join a club.' },
      { id: 'b2u5-v08', k: 'mc', q: 'My grandfather ___ old coins. He has more than 500!', o: ['collects', 'bakes', 'joins'], a: 'collects', why: 'collect coins.' },
      { id: 'b2u5-v09', k: 'write', instr: 'Traduce al inglés:', q: 'reunirse con amigos', a: ['get together with friends'], why: 'get together with friends.' }
    ]},
    { title: 'C. Verbos útiles', items: [
      { id: 'b2u5-v10', k: 'mc', q: "Hurry up! We don't want to ___ the bus.", o: ['miss', 'lose', 'wait'], a: 'miss', why: 'Perder el bus: miss.' },
      { id: 'b2u5-v11', k: 'mc', q: 'I can\'t find my wallet. I think I ___ it.', o: ['lost', 'missed', 'won'], a: 'lost', why: 'Perder un objeto: lose → lost.' },
      { id: 'b2u5-v12', k: 'mc', q: 'Can you ___ me your phone number?', o: ['tell', 'say', 'speak'], a: 'tell', why: 'tell + persona.' },
      { id: 'b2u5-v13', k: 'mc', q: 'She ___ a lot of money as a lawyer.', o: ['earns', 'wins', 'takes'], a: 'earns', why: 'Dinero por trabajo: earn.' },
      { id: 'b2u5-v14', k: 'mc', q: '___ me to buy bread, please.', o: ['Remind', 'Remember', 'Expect'], a: 'Remind', why: 'Recordarle a alguien: remind.' },
      { id: 'b2u5-v15', k: 'mc', q: "Baby Ana really ___ her mother. They have the same eyes.", o: ['looks like', 'looks', 'wears'], a: 'looks like', why: 'Parecerse a: look like.' },
      { id: 'b2u5-v16', k: 'blank', q: "I'm ___ for my friend. He's late again!", a: ['waiting'], why: 'Esperar a alguien: wait for.' },
      { id: 'b2u5-v17', k: 'listen', instr: 'Escucha. ¿Qué lleva en la mano? Escribe la palabra en inglés.', say: "She's wearing a black jacket, and she's carrying an umbrella.", a: ['umbrella', 'an umbrella'], show: 'an umbrella', why: 'carry = llevar en la mano: "carrying an umbrella". La chaqueta la lleva puesta (wearing).' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5A ---------- */
U.pages.push({
  id: 'b2u5-ewb-5a', lesson: 'eWorkbook', skill: '5A · Language', title: 'Como en tu eWorkbook: 5A',
  html: `<p class="lead">Las mismas actividades de tu plataforma (<i>Level 2 eWorkbook</i>, Unit 5), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: ordena las palabras', note: 'Como en la plataforma: toca las fichas en orden. Fíjate dónde va always, often, never…', items: [
      { id: 'b2u5-e001', k: 'order', w: ['Rosa', 'sometimes', 'meets', 'her friends', 'for coffee', '.'], why: 'El adverbio va antes del verbo.' },
      { id: 'b2u5-e002', k: 'order', w: ['My dad', 'hardly ever', 'takes', 'the bus', '.'], why: 'hardly ever va antes del verbo.' },
      { id: 'b2u5-e003', k: 'order', w: ['Do', 'you', 'often', 'walk', 'to school', '?'], why: 'Do + sujeto + often + verbo…?' },
      { id: 'b2u5-e004', k: 'order', w: ['Luis', 'never', 'does', 'the dishes', '.'], why: 'never va antes del verbo.' },
      { id: 'b2u5-e005', k: 'order', w: ['We', 'usually', 'watch', 'TV', 'after dinner', '.'], why: 'usually va antes del verbo.' },
      { id: 'b2u5-e006', k: 'order', w: ['I', 'always', 'call', 'my grandma', 'on Sundays', '.'], why: 'always va antes del verbo.' },
      { id: 'b2u5-e007', k: 'order', w: ['How', 'often', 'does', 'he', 'go', 'to the gym', '?'], why: 'How often + does + sujeto + verbo…?' },
      { id: 'b2u5-e008', k: 'order', w: ['They', "don't", 'usually', 'eat', 'breakfast', '.'], why: "don't + usually + verbo." }
    ]},
    { title: '2 · Grammar: presente simple', note: 'Como en la plataforma: escribe la forma correcta del verbo entre paréntesis.', items: [
      { id: 'b2u5-e009', k: 'blank', q: 'Elena ___ three sisters. (have)', a: ['has'], why: 'she → has.' },
      { id: 'b2u5-e010', k: 'blank', q: 'My dad ___ the car every Sunday. (wash)', a: ['washes'], why: 'Termina en -sh: + -es.' },
      { id: 'b2u5-e011', k: 'blank', q: 'Carlos ___ in a bank. (work)', a: ['works'], why: 'he → works.' },
      { id: 'b2u5-e012', k: 'blank', q: "My cousins ___ in Xela; they live in Cobán. (not live)", a: ["don't live", 'do not live'], why: "they → don't live." },
      { id: 'b2u5-e013', k: 'blank', q: '___ your sister speak English?', a: ['Does'], why: 'she → Does…?' },
      { id: 'b2u5-e014', k: 'blank', q: 'Ana ___ to Mexico every year. (fly)', a: ['flies'], why: 'Consonante + y: -ies.' },
      { id: 'b2u5-e015', k: 'blank', q: 'We ___ coffee. (not like)', a: ["don't like", 'do not like'], why: "we → don't like." },
      { id: 'b2u5-e016', k: 'blank', q: '___ they go to your school?', a: ['Do'], why: 'they → Do…?' }
    ]},
    { title: '3 · Pronunciation: la -s final', note: 'Como en la plataforma: escucha la terminación del verbo y elige cómo suena.', items: [
      { id: 'b2u5-e017', k: 'mc', keepOrder: true, q: 'He works in a bank.', say: 'He works in a bank.', o: ['/s/', '/z/', '/ɪz/'], a: '/s/', why: 'works → /s/.' },
      { id: 'b2u5-e018', k: 'mc', keepOrder: true, q: 'She plays the piano.', say: 'She plays the piano.', o: ['/s/', '/z/', '/ɪz/'], a: '/z/', why: 'plays → /z/.' },
      { id: 'b2u5-e019', k: 'mc', keepOrder: true, q: 'My mom washes the car.', say: 'My mom washes the car.', o: ['/s/', '/z/', '/ɪz/'], a: '/ɪz/', why: 'washes → /ɪz/.' },
      { id: 'b2u5-e020', k: 'mc', keepOrder: true, q: 'He reads every night.', say: 'He reads every night.', o: ['/s/', '/z/', '/ɪz/'], a: '/z/', why: 'reads → /z/.' },
      { id: 'b2u5-e021', k: 'mc', keepOrder: true, q: 'She dances very well.', say: 'She dances very well.', o: ['/s/', '/z/', '/ɪz/'], a: '/ɪz/', why: 'dances → /ɪz/.' },
      { id: 'b2u5-e022', k: 'mc', keepOrder: true, q: 'Luis eats a lot.', say: 'Luis eats a lot.', o: ['/s/', '/z/', '/ɪz/'], a: '/s/', why: 'eats → /s/.' },
      { id: 'b2u5-e023', k: 'mc', keepOrder: true, q: 'He relaxes on Sundays.', say: 'He relaxes on Sundays.', o: ['/s/', '/z/', '/ɪz/'], a: '/ɪz/', why: 'relaxes → /ɪz/.' },
      { id: 'b2u5-e024', k: 'mc', keepOrder: true, q: 'She lives near me.', say: 'She lives near me.', o: ['/s/', '/z/', '/ɪz/'], a: '/z/', why: 'lives → /z/.' }
    ]},
    { title: '4 · Vocabulary: une la descripción con el adjetivo', note: 'Como en la plataforma: une las parejas.', items: [
      { id: 'b2u5-e025', k: 'match', pairs: [['Pedro never shares his food.', 'selfish'], ['Ana works twelve hours a day.', 'hard-working'], ['Luis almost never laughs.', 'serious'], ["My grandma can wait for hours and doesn't get angry.", 'patient']], why: 'Lee cada descripción con calma.' },
      { id: 'b2u5-e026', k: 'match', pairs: [['Marta always tells the truth.', 'honest'], ['Beto said something unkind to his sister.', 'mean'], ['Sara loves parties and meeting people.', 'sociable'], ['Tomás never says "thank you."', 'rude']], why: 'Lee cada descripción con calma.' }
    ]},
    { title: '5 · Vocabulary: completa el adjetivo', note: 'Como en la plataforma: las primeras letras ya están; escribe el resto.', items: [
      { id: 'b2u5-e027', k: 'blank', q: "Don't lie to me. I want you to be ho___ with me.", a: ['nest', 'honest'], show: 'honest', why: 'honest = honesto.' },
      { id: 'b2u5-e028', k: 'blank', q: 'Wait a minute! Why are you so im___?', a: ['patient', 'impatient'], show: 'impatient', why: 'impatient = impaciente.' },
      { id: 'b2u5-e029', k: 'blank', q: "Pablo ate all the cake and didn't give me any. He's so se___!", a: ['lfish', 'selfish'], show: 'selfish', why: 'selfish = egoísta.' },
      { id: 'b2u5-e030', k: 'blank', q: "Don't talk with your mouth full. It's r___!", a: ['ude', 'rude'], show: 'rude', why: 'rude = maleducado.' },
      { id: 'b2u5-e031', k: 'blank', q: "My cousin goes out every weekend. She's very so___.", a: ['ciable', 'sociable'], show: 'sociable', why: 'sociable = sociable.' },
      { id: 'b2u5-e032', k: 'blank', q: "Your brother tells the best jokes. He's really f___!", a: ['unny', 'funny'], show: 'funny', why: 'funny = chistoso.' },
      { id: 'b2u5-e033', k: 'blank', q: "Our new neighbors brought us some bread. They're very n___.", a: ['ice', 'nice'], show: 'nice', why: 'nice = amable.' },
      { id: 'b2u5-e034', k: 'blank', q: "Get up and help me! Don't be so l___!", a: ['azy', 'lazy'], show: 'lazy', why: 'lazy = perezoso.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5B ---------- */
U.pages.push({
  id: 'b2u5-ewb-5b', lesson: 'eWorkbook', skill: '5B · Skills', title: 'Como en tu eWorkbook: 5B',
  html: `<p class="lead">Luis habla con Ana sobre sus planes para este mes. Los ejercicios 1 y 2 usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿verdadero o falso?', note: 'Como en la plataforma: escucha la conversación. ¿Son verdaderas o falsas las oraciones sobre Ana?', audio: { label: 'Luis y Ana', say: ["So, Ana, I hear you're changing your routine this month.", "Yes! I'm not going to watch TV after work. I realized I don't do anything in the evenings.", "What are you going to do?", "I'm going to go running with my neighbor three times a week, and I want to see my friends more. We never get together these days. It's crazy!", "Are you going to cook, too?", "Yes. My brother's staying with me, and he's really good at cooking. He's going to teach me. I can't wait!"] }, items: [
      { id: 'b2u5-e035', k: 'mc', keepOrder: true, q: "She isn't going to watch TV after work.", o: ['True', 'False'], a: 'True', why: '"I\'m not going to watch TV after work".' },
      { id: 'b2u5-e036', k: 'mc', keepOrder: true, q: 'She wants to change her evenings.', o: ['True', 'False'], a: 'True', why: '"I don\'t do anything in the evenings".' },
      { id: 'b2u5-e037', k: 'mc', keepOrder: true, q: 'She wants to spend less time with her friends.', o: ['True', 'False'], a: 'False', why: '"I want to see my friends more".' },
      { id: 'b2u5-e038', k: 'mc', keepOrder: true, q: "She's going to go running alone.", o: ['True', 'False'], a: 'False', why: 'Va a correr "with my neighbor".' },
      { id: 'b2u5-e039', k: 'mc', keepOrder: true, q: 'Her brother is going to teach her to cook.', o: ['True', 'False'], a: 'True', why: '"He\'s going to teach me".' },
      { id: 'b2u5-e040', k: 'mc', keepOrder: true, q: "She doesn't want to spend any time in the kitchen.", o: ['True', 'False'], a: 'False', why: 'Quiere aprender a cocinar.' }
    ]},
    { title: '2 · Listening: contracciones', note: 'Como en la plataforma: completa con la contracción correcta. Después escucha otra vez para revisar.', items: [
      { id: 'b2u5-e041', k: 'blank', q: 'So, Ana, I hear ___ changing your routine this month.', a: ["you're"], why: "you are → you're." },
      { id: 'b2u5-e042', k: 'blank', q: '___ not going to watch TV after work.', a: ["I'm"], why: "I am → I'm." },
      { id: 'b2u5-e043', k: 'blank', q: 'I realized I ___ do anything in the evenings.', a: ["don't"], why: "do not → don't." },
      { id: 'b2u5-e044', k: 'blank', q: "We never get together these days. ___ crazy!", a: ["It's"], why: "It is → It's." },
      { id: 'b2u5-e045', k: 'blank', q: 'My ___ staying with me.', a: ["brother's"], why: "brother is → brother's." },
      { id: 'b2u5-e046', k: 'blank', q: '___ really good at cooking.', a: ["He's"], why: "He is → He's." },
      { id: 'b2u5-e047', k: 'blank', q: 'I ___ wait!', a: ["can't"], why: "cannot → can't." }
    ]},
    { title: '3 · Vocabulary: completa con un verbo', note: 'Como en la plataforma: completa con los verbos del cuadro. Sobran dos.', bank: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], items: [
      { id: 'b2u5-e048', k: 'drop', keepOrder: true, q: 'I want to ___ more time with my grandparents.', o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'spend', why: 'spend time.' },
      { id: 'b2u5-e049', k: 'drop', keepOrder: true, q: 'He swims every morning to ___ in shape.', o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'stay', why: 'stay in shape.' },
      { id: 'b2u5-e050', k: 'drop', keepOrder: true, q: 'Do you ___ your cousins on weekends?', o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'get together with', why: 'get together with = reunirse con.' },
      { id: 'b2u5-e051', k: 'drop', keepOrder: true, q: 'My brothers ___ video games every night.', o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'play', why: 'play video games.' },
      { id: 'b2u5-e052', k: 'drop', keepOrder: true, q: 'On Sundays, my mom and I ___ banana bread.', o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'bake', why: 'bake = hornear.' },
      { id: 'b2u5-e053', k: 'drop', keepOrder: true, q: 'You need to ___ more exercise.', o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'get', why: 'get exercise.' },
      { id: 'b2u5-e054', k: 'drop', keepOrder: true, q: 'I ___ social media every day.', o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'go on', why: 'go on social media.' },
      { id: 'b2u5-e055', k: 'drop', keepOrder: true, q: "I don't like malls. I ___ online.", o: ['spend', 'stay', 'get together with', 'play', 'bake', 'get', 'go on', 'shop', 'collect', 'go out'], a: 'shop', why: 'shop online. Sobran collect y go out.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5C ---------- */
U.pages.push({
  id: 'b2u5-ewb-5c', lesson: 'eWorkbook', skill: '5C · Language', title: 'Como en tu eWorkbook: 5C',
  html: `<div data-sets></div>`,
  sets: [
    { title: '1 · Grammar: presente continuo o simple', note: 'Como en la plataforma: elige la opción correcta.', items: [
      { id: 'b2u5-e056', k: 'mc', keepOrder: true, q: "Mario can't talk now. ___ a shower.", o: ["He's taking", 'He takes'], a: "He's taking", why: 'Ahora mismo → presente continuo.' },
      { id: 'b2u5-e057', k: 'mc', keepOrder: true, q: 'This coffee is too sweet. ___ it.', o: ["I don't like", "I'm not liking"], a: "I don't like", why: 'like es verbo de estado: no va en -ing.' },
      { id: 'b2u5-e058', k: 'mc', keepOrder: true, q: '___ a lot in Xela in December?', o: ['Does it rain', 'Is it raining'], a: 'Does it rain', why: 'En general → presente simple.' },
      { id: 'b2u5-e059', k: 'mc', keepOrder: true, q: '___ for the exam right now.', o: ["We're studying", 'We study'], a: "We're studying", why: 'right now → presente continuo.' },
      { id: 'b2u5-e060', k: 'mc', keepOrder: true, q: 'Is that your teacher? ___ her.', o: ['I know', "I'm knowing"], a: 'I know', why: 'know es verbo de estado.' },
      { id: 'b2u5-e061', k: 'mc', keepOrder: true, q: "Ana is in the kitchen. ___ lunch.", o: ["She's making", 'She makes'], a: "She's making", why: 'Ahora → presente continuo.' },
      { id: 'b2u5-e062', k: 'mc', keepOrder: true, q: 'My uncle is a taxi driver. ___ all over the city.', o: ['He drives', "He's driving"], a: 'He drives', why: 'Su trabajo, en general → presente simple.' },
      { id: 'b2u5-e063', k: 'mc', keepOrder: true, q: "I'm free. ___ anything right now.", o: ["I'm not doing", "I don't do"], a: "I'm not doing", why: 'right now → presente continuo.' },
      { id: 'b2u5-e064', k: 'mc', keepOrder: true, q: '___ the bus to work every day.', o: ['Sara takes', 'Sara is taking'], a: 'Sara takes', why: 'every day → presente simple.' },
      { id: 'b2u5-e065', k: 'mc', keepOrder: true, q: '___ to the gym very often?', o: ['Does Raúl go', 'Is Raúl going'], a: 'Does Raúl go', why: 'very often → presente simple.' }
    ]},
    { title: '2 · Grammar: completa', note: 'Como en la plataforma: presente simple o presente continuo del verbo.', items: [
      { id: 'b2u5-e066', k: 'blank', q: 'Mr. López ___ his dog every morning. (walk)', a: ['walks'], why: 'every morning → walks.' },
      { id: 'b2u5-e067', k: 'blank', q: 'My parents ___ dinner right now. (have)', a: ['are having', "'re having"], show: 'are having', why: 'right now → are having.' },
      { id: 'b2u5-e068', k: 'blank', q: 'Laura ___ at a hotel this summer. (work)', a: ['is working', "'s working"], show: 'is working', why: 'Temporal: is working.' },
      { id: 'b2u5-e069', k: 'blank', q: 'Luca ___ tennis very often. (not play)', a: ["doesn't play", 'does not play'], why: "very often → doesn't play." },
      { id: 'b2u5-e070', k: 'blank', q: 'Olga and Iván ___ from Honduras. (be)', a: ['are'], why: 'they → are.' },
      { id: 'b2u5-e071', k: 'blank', q: '___ Helen usually study in the library?', a: ['Does'], why: 'usually → Does…?' },
      { id: 'b2u5-e072', k: 'blank', q: 'María ___ our new teacher is great. (think)', a: ['thinks'], why: 'think (opinión) es verbo de estado: thinks.' },
      { id: 'b2u5-e073', k: 'blank', q: 'Jorge ___ a red jacket today. (wear)', a: ['is wearing', "'s wearing"], show: 'is wearing', why: 'today → is wearing.' }
    ]},
    { title: '3 · Pronunciation: el sonido -ng', note: 'En la plataforma grabas tu voz. Aquí escucha la diferencia entre -ng y -n, elige y repite.', items: [
      { id: 'b2u5-e074', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué palabra oyes?', say: 'They rang the bell.', o: ['rang', 'ran'], a: 'rang', why: 'They rang the bell.' },
      { id: 'b2u5-e075', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué palabra oyes?', say: "She's singing a song.", o: ['song', 'son'], a: 'song', why: "She's singing a song." },
      { id: 'b2u5-e076', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué palabra oyes?', say: 'I need one more thing.', o: ['thing', 'thin'], a: 'thing', why: 'I need one more thing.' },
      { id: 'b2u5-e077', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué palabra oyes?', say: 'The bird hurt its wing.', o: ['wing', 'win'], a: 'wing', why: 'The bird hurt its wing.' },
      { id: 'b2u5-e078', k: 'mc', keepOrder: true, instr: 'Escucha. ¿Qué palabra oyes?', say: 'We sing in the car.', o: ['sing', 'sin'], a: 'sing', why: 'We sing in the car.' }
    ]},
    { title: '4 · Vocabulary: verbos útiles', note: 'Como en la plataforma: elige el verbo correcto de la lista.', items: [
      { id: 'b2u5-e079', k: 'drop', keepOrder: true, q: "I always ___ my umbrella. I can never find it!", o: ['lose', 'miss'], a: 'lose', why: 'lose = perder (una cosa).' },
      { id: 'b2u5-e080', k: 'drop', keepOrder: true, q: 'My sister ___ more money than me.', o: ['earns', 'wins'], a: 'earns', why: 'earn money = ganar (por trabajar).' },
      { id: 'b2u5-e081', k: 'drop', keepOrder: true, q: 'You ___ tired. Are you OK?', o: ['look', 'look like'], a: 'look', why: 'look + adjetivo.' },
      { id: 'b2u5-e082', k: 'drop', keepOrder: true, q: "It's late. Let's ___ home.", o: ['go back', 'come back'], a: 'go back', why: 'go back = regresar (allá).' },
      { id: 'b2u5-e083', k: 'drop', keepOrder: true, q: "He's ___ a heavy box.", o: ['carrying', 'wearing'], a: 'carrying', why: 'carry = cargar.' },
      { id: 'b2u5-e084', k: 'drop', keepOrder: true, q: 'Please ___ me to buy milk.', o: ['remind', 'remember'], a: 'remind', why: 'remind someone = recordarle a alguien.' },
      { id: 'b2u5-e085', k: 'drop', keepOrder: true, q: "I'm ___ for the bus.", o: ['waiting', 'hoping'], a: 'waiting', why: 'wait for = esperar (algo que va a llegar).' },
      { id: 'b2u5-e086', k: 'drop', keepOrder: true, q: "I'm really ___ the weekend!", o: ['looking forward to', 'expecting'], a: 'looking forward to', why: 'look forward to = tener muchas ganas de.' },
      { id: 'b2u5-e087', k: 'drop', keepOrder: true, q: 'She ___ me a funny story.', o: ['told', 'said'], a: 'told', why: 'tell someone something.' },
      { id: 'b2u5-e088', k: 'drop', keepOrder: true, q: 'Can you ___ your guitar to my party?', o: ['bring', 'take'], a: 'bring', why: 'bring = traer (hacia donde estoy).' }
    ]},
    { title: '5 · Vocabulary: completa la conversación', note: 'Como en la plataforma: usa verbos del ejercicio 4 en la forma correcta.', items: [
      { id: 'b2u5-e089', k: 'blank', q: "Ana: I'm really ___ the concert on Friday!", a: ['looking forward to'], why: 'looking forward to.' },
      { id: 'b2u5-e090', k: 'blank', q: "Laura: Me too! But I'm not ___ much money right now.", a: ['earning'], why: 'earn money.' },
      { id: 'b2u5-e091', k: 'blank', q: 'Ana: My sister ___ back from Mexico tomorrow.', a: ['comes', 'is coming'], show: 'comes', why: 'come back = regresar (aquí).' },
      { id: 'b2u5-e092', k: 'blank', q: 'Laura: Do you ___ my cousin Pablo?', a: ['remember'], why: 'remember = recordar.' },
      { id: 'b2u5-e093', k: 'blank', q: 'Ana: Yes! He ___ his dad, right? Tall, with curly hair.', a: ['looks like'], why: 'look like = parecerse a.' },
      { id: 'b2u5-e094', k: 'blank', q: 'Laura: That\'s him. I ___ he can come to the concert.', a: ['hope'], why: 'hope = ojalá, espero que.' },
      { id: 'b2u5-e095', k: 'blank', q: "Ana: Your aunt really ___ him when he's away.", a: ['misses'], why: 'miss someone = extrañar.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 5D ---------- */
U.pages.push({
  id: 'b2u5-ewb-5d', lesson: 'eWorkbook', skill: '5D · Skills', title: 'Como en tu eWorkbook: 5D',
  html: `<p class="lead">Lee el blog de Clara sobre tres personas importantes en su vida. Los números (1)–(5) son palabras que faltan. Las actividades 3 y 4 de la plataforma son escribir tus notas y tu blog: hazlas en tu cuaderno.</p>
<div class="reading paras">
  <div class="rtitle">Three important people</div>
  <p><span class="en" data-n="1">My little brother Tomás is only five, (1) … he can't play soccer with me yet, but he's really funny. (2) … I love spending time with him.</span><span class="en" data-n="2">My English teacher, Ms. Ramírez, is very patient. I failed my first exam, (3) … she gave me extra classes after school. Now I want to be a teacher, too!</span><span class="en" data-n="3">My grandma Rosa lives alone, but she's never lonely (4) … all her grandchildren visit her. She's generous and kind, (5) … everyone loves her.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Writing: ¿en qué orden aparece?', note: 'Como en la plataforma: toca la información de cada persona en el orden en que aparece.', items: [
      { id: 'b2u5-e096', k: 'order', lines: true, q: 'Tomás:', w: ['relationship to Clara', 'age', 'personality'], why: 'brother → five → funny.' },
      { id: 'b2u5-e097', k: 'order', lines: true, q: 'Ms. Ramírez:', w: ['her job', 'personality', 'how she helped Clara'], why: 'English teacher → patient → extra classes.' },
      { id: 'b2u5-e098', k: 'order', lines: true, q: 'Grandma Rosa:', w: ['lifestyle', 'personality', 'why everyone loves her'], why: 'lives alone → generous and kind → so everyone loves her.' }
    ]},
    { title: "2 · Writing: because, so o That's why", note: 'Como en la plataforma: elige la palabra para (1)–(5).', items: [
      { id: 'b2u5-e099', k: 'drop', keepOrder: true, q: "(1) Tomás is only five, ___ he can't play soccer with me yet.", o: ['because', 'so', "That's why"], a: 'so', why: 'so da el resultado.' },
      { id: 'b2u5-e100', k: 'drop', keepOrder: true, q: "(2) He's really funny. ___ I love spending time with him.", o: ['because', 'so', "That's why"], a: "That's why", why: "That's why empieza una oración nueva con el resultado." },
      { id: 'b2u5-e101', k: 'drop', keepOrder: true, q: '(3) I failed my first exam, ___ she gave me extra classes.', o: ['because', 'so', "That's why"], a: 'so', why: 'so da el resultado.' },
      { id: 'b2u5-e102', k: 'drop', keepOrder: true, q: "(4) She's never lonely ___ all her grandchildren visit her.", o: ['because', 'so', "That's why"], a: 'because', why: 'because da la razón.' },
      { id: 'b2u5-e103', k: 'drop', keepOrder: true, q: "(5) She's generous and kind, ___ everyone loves her.", o: ['because', 'so', "That's why"], a: 'so', why: 'so da el resultado.' }
    ]},
    { title: '3 · Writing: ¿razón o resultado?', note: 'Como en la plataforma: decide si la parte en MAYÚSCULAS es una razón o un resultado.', items: [
      { id: 'b2u5-e104', k: 'drop', keepOrder: true, q: "She's never lonely because ALL HER GRANDCHILDREN VISIT HER. → ___", o: ['reason', 'result'], a: 'reason', why: 'Después de because va la razón.' },
      { id: 'b2u5-e105', k: 'drop', keepOrder: true, q: "She's generous and kind, so EVERYONE LOVES HER. → ___", o: ['reason', 'result'], a: 'result', why: 'Después de so va el resultado.' },
      { id: 'b2u5-e106', k: 'drop', keepOrder: true, q: "He's really funny. That's why I LOVE SPENDING TIME WITH HIM. → ___", o: ['reason', 'result'], a: 'result', why: "Después de That's why va el resultado." }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 5 ---------- */
U.pages.push({
  id: 'b2u5-ewb-rev', lesson: 'eWorkbook', skill: 'Review and Practice 5', title: 'Como en tu eWorkbook: Review 5',
  html: `<p class="lead">Carmen habla de su mejor amiga en un podcast. Las dos actividades usan el mismo audio.</p>
<div data-sets></div>`,
  sets: [
    { title: '1 · Listening: ¿de qué habla?', note: 'Escucha y marca de qué habla Carmen.', audio: { label: 'Podcast: My best friend', say: ["My best friend is Lucía. We met at college ten years ago.", "She's a nurse, so she works very long hours, but we always go swimming together on Saturday mornings.", "She's quiet and a little shy, but she's really funny when you know her.", "We both love old movies, and we often watch them together.", "When I have a problem, she always listens. She's the most patient person I know."] }, items: [
      { id: 'b2u5-e107', k: 'check', q: 'What does Carmen say about Lucía?', o: ['her job', 'how they met', 'her personality', 'things they both like', 'her family', "Carmen's house"], a: ['her job', 'how they met', 'her personality', 'things they both like'], why: 'No habla de la familia de Lucía ni de su casa.' }
    ]},
    { title: '2 · Listening: elige la respuesta', note: 'Como en la plataforma: escucha otra vez y completa.', items: [
      { id: 'b2u5-e108', k: 'mc', q: 'Carmen sees Lucía ___', o: ['when they go swimming.', 'at work.', 'every evening.'], a: 'when they go swimming.', why: '"we always go swimming together on Saturday mornings".' },
      { id: 'b2u5-e109', k: 'mc', q: 'Lucía is ___', o: ['quiet and a little shy.', 'very sociable.', 'always serious.'], a: 'quiet and a little shy.', why: '"She\'s quiet and a little shy".' },
      { id: 'b2u5-e110', k: 'mc', q: 'They both love ___', o: ['old movies.', 'soccer.', 'cooking.'], a: 'old movies.', why: '"We both love old movies".' },
      { id: 'b2u5-e111', k: 'mc', q: 'When Carmen has a problem, Lucía ___', o: ['always listens.', 'gets angry.', 'calls her mom.'], a: 'always listens.', why: '"she always listens".' },
      { id: 'b2u5-e112', k: 'mc', q: 'Carmen thinks Lucía is ___ person she knows.', o: ['the most patient', 'the most talkative', 'the laziest'], a: 'the most patient', why: '"the most patient person I know".' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: Review 5 (lectura) ---------- */
U.pages.push({
  id: 'b2u5-ewb-rev-r', lesson: 'eWorkbook', skill: 'Review and Practice 5', title: 'Como en tu eWorkbook: Review 5 (lectura)',
  html: `<div class="reading paras">
  <div class="rtitle">Friends of different ages</div>
  <p><span class="en" data-n="1">Can a 22-year-old and a 70-year-old be best friends? Mateo and Don Ernesto say yes!</span><span class="en" data-n="2">Mateo: Don Ernesto is my neighbor. He's retired, and I'm studying engineering at the university. We play chess every Thursday evening, and he always wins! He has a lot of life experience, so he gives me great advice.</span><span class="en" data-n="3">Don Ernesto: My wife died three years ago, and I was very lonely. Then Mateo moved in next door. He's patient and honest, and he helps me with my phone. I teach him to cook, and he teaches me about technology. We have a lot in common: we both love chess and old cars.</span></p>
</div>
<div data-sets></div>`,
  sets: [
    { title: '1 · Reading: marca las oraciones correctas', note: 'Como en la plataforma: marca todas las oraciones correctas.', items: [
      { id: 'b2u5-e113', k: 'check', q: 'Which sentences are correct?', o: ['Mateo and Don Ernesto are the same age.', 'They play chess together.', 'Don Ernesto is married now.', 'Mateo helps Don Ernesto with technology.', "Don Ernesto is Mateo's grandfather."], a: ['They play chess together.', 'Mateo helps Don Ernesto with technology.'], why: 'Tienen 22 y 70 años; la esposa de Don Ernesto murió; son vecinos.' }
    ]},
    { title: '2 · Reading: True, False o Not enough information', note: 'Como en la plataforma: si el texto no da la información, elige Not enough information.', items: [
      { id: 'b2u5-e114', k: 'mc', keepOrder: true, q: 'Mateo is a university student.', o: ['True', 'False', 'Not enough information'], a: 'True', why: '"I\'m studying engineering at the university".' },
      { id: 'b2u5-e115', k: 'mc', keepOrder: true, q: 'Mateo usually wins at chess.', o: ['True', 'False', 'Not enough information'], a: 'False', why: '"he always wins!" (Don Ernesto).' },
      { id: 'b2u5-e116', k: 'mc', keepOrder: true, q: 'Don Ernesto has children.', o: ['True', 'False', 'Not enough information'], a: 'Not enough information', why: 'El texto no habla de hijos.' },
      { id: 'b2u5-e117', k: 'mc', keepOrder: true, q: 'Don Ernesto teaches Mateo to cook.', o: ['True', 'False', 'Not enough information'], a: 'True', why: '"I teach him to cook".' },
      { id: 'b2u5-e118', k: 'mc', keepOrder: true, q: 'Mateo is studying medicine.', o: ['True', 'False', 'Not enough information'], a: 'False', why: 'Estudia engineering.' }
    ]}
  ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'b2u5-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.40 · 5A</td><td>1, 2, 3A</td><td>personalidad; los cuatro amigos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.99 · Vocabulary practice 5A</td><td>1, 2A, 2B, 3</td><td>adjetivos de personalidad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.40–41 · 5A</td><td>4, 5A, 5B, 8</td><td>presente simple y frecuencia</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.84 · Grammar practice</td><td>1, 2, 3</td><td>presente simple y frecuencia</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.42 · 5B</td><td>1</td><td>pasatiempos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.100 · Vocabulary practice 5B</td><td>1, 2</td><td>pasatiempos y vida social</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.43 · 5B</td><td>8</td><td>contracciones</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.44 · 5C</td><td>1, 2, 3A, 3B</td><td>presente continuo y simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.85 · Grammar practice</td><td>1, 2, 3</td><td>presente continuo y simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.101 · Vocabulary practice 5C</td><td>1, 2A, 2B</td><td>verbos útiles</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.45 · 5C</td><td>6A, 7</td><td>presente continuo y simple</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.46–47 · 5D</td><td>1, 2, 3A, 3B, 4, 5, 6A</td><td>tomar notas; razones y resultados</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.47 · 5D</td><td>8A, 8B</td><td>tu mapa mental y tu blog "Me in three objects"</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.146 · 5A</td><td>todos</td><td>presente simple; personalidad</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.147 · 5B</td><td>los que no son de audio</td><td>pasatiempos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.148 · 5C</td><td>todos</td><td>presente continuo y simple; verbos útiles</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.149 · 5D</td><td>todos</td><td>tomar notas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.172 · Writing practice</td><td>todos</td><td>tomar notas y escribir</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.150–151</td><td>Review and Practice 5</td><td>repaso con lectura y audio</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>
<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio o video</b> si no tienes la plataforma digital: SB p.42–43, ejercicios 3–6 y 9 (Learning Curve, pistas 5.8, 5.9 y 5.11), y WB p.147, ejercicios 1–2.</li>
  <li><b>Communication practice</b> (SB p.110 y p.116: 5A y 5C) y las actividades en pareja.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'b2u5-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Tus marcas se guardan en este navegador.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>Personalidad</b></td><td>honest ≠ dishonest · patient ≠ impatient · polite ≠ rude · hard-working ≠ lazy · What's she like?</td></tr>
    <tr><td><b>Presente simple</b></td><td>verdades y rutinas · How often…? · once a week · twice a month</td></tr>
    <tr><td><b>Posición</b></td><td>I always eat… · She's never late. · I play twice a week.</td></tr>
    <tr><td><b>Pasatiempos</b></td><td>go on social media · get together with friends · stay in shape · join a club · collect stamps</td></tr>
    <tr><td><b>Escucha</b></td><td>la idea principal se repite · isn't, don't, can't</td></tr>
    <tr><td><b>Continuo vs simple</b></td><td>ahora / temporal ≠ siempre / regularmente · What does she do? ≠ What's she doing?</td></tr>
    <tr><td><b>Verbos útiles</b></td><td>wear/carry · miss/lose · say/tell · win/earn · remember/remind · hope/wait</td></tr>
    <tr><td><b>Notas</b></td><td>mapa mental → mejores ideas → párrafos</td></tr>
    <tr><td><b>Razones y resultados</b></td><td>because (razón) · so / That's why (resultado)</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>Según el libro, la Unidad 6, <i>Stories and pictures</i>, trae el pasado simple con expresiones de tiempo, los adjetivos con <i>-ed</i> y <i>-ing</i>, cómo abordar un texto, los secuenciadores, las preguntas, las etapas de la vida y cómo contar una historia personal mostrando interés.</p>
<button class="cta next-unit" type="button" data-goto="b2u6-inicio">Ir a la Unidad 6</button>`,
  checklist: [
    'Describo la personalidad con pares de opuestos.',
    'Distingo What\'s she like? de What does she look like?',
    'Uso el presente simple para verdades y rutinas.',
    'Pongo los adverbios antes del verbo y después de be.',
    'Pregunto How often…? y respondo con once a week, twice a month…',
    'Digo bien la -s final, says y does.',
    'Hablo de mis pasatiempos en línea, sociales y deportivos.',
    'Busco la idea principal y reconozco las contracciones al escuchar.',
    'Elijo entre presente continuo y presente simple.',
    'Uso bien los pares wear/carry, miss/lose, say/tell, win/earn, remember/remind.',
    'Hago un mapa mental antes de escribir.',
    'Uso because, so y That\'s why.'
  ]
});

window.BIBLIOTECA.libro('2').units.push(U);
})();
