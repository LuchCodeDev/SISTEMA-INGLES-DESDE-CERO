/* =========================================================
   Libro 1 · Unidad 1 · You and me
   Student's Book p.4–11 · Workbook p.122–127
   ========================================================= */
(function(){
var U = { n: 1, title: 'You and me', es: 'Tú y yo', color: '#FF5E57', sb: 'p.4–11', wb: 'p.122–127', pages: [] };

/* ---------- Inicio de unidad ---------- */
U.pages.push({
  id: 'u1-inicio', type: 'opener', skill: 'Inicio de unidad', title: 'En esta unidad',
  html: `
  <p class="lead">Al terminar esta unidad podrás saludar, presentarte, decir de dónde eres y cuántos años tienes, hablar de tus cosas y las de otras personas, y dar tus datos personales.</p>
  <div class="skillgrid">
    <div class="skill"><b>Gramática</b><ul><li>El verbo <i>be</i> (ser / estar)</li><li>Adjetivos posesivos</li><li>El posesivo <i>'s</i></li></ul></div>
    <div class="skill"><b>Vocabulario</b><ul><li>Países y nacionalidades</li><li>Números del 1 al 1,000</li><li>Objetos personales</li></ul></div>
    <div class="skill"><b>Pronunciación</b><ul><li>Contracciones de <i>be</i></li><li>Acento de la oración</li></ul></div>
    <div class="skill"><b>Lectura y habla</b><ul><li>Cómo acercarte a un texto</li><li>Oraciones simples con <i>be</i></li><li>Pedir y dar información personal</li><li>Pedir aclaración</li></ul></div>
  </div>
  <h3>Las cuatro lecciones</h3>
  <div class="lessons">
    <div class="lesson"><span class="lc">1A</span><span class="lt"><b>Meeting and greeting</b><span>Conocer gente y saludar</span></span><span class="lp">SB p.4</span></div>
    <div class="lesson"><span class="lc">1B</span><span class="lt"><b>My summer blog</b><span>Mi blog de verano</span></span><span class="lp">SB p.6</span></div>
    <div class="lesson"><span class="lc">1C</span><span class="lt"><b>Is that a "man bag"?</b><span>¿Eso es un "bolso de hombre"?</span></span><span class="lp">SB p.8</span></div>
    <div class="lesson"><span class="lc">1D</span><span class="lt"><b>Where's my wallet?</b><span>¿Dónde está mi billetera?</span></span><span class="lp">SB p.10</span></div>
  </div>
  <div class="note rev"><div class="nt">Repaso</div><p>Es la primera unidad, así que no hay temas anteriores. Todo lo que verás aquí es nuevo.</p></div>`
});

/* ---------- 1A Saludos ---------- */
U.pages.push({
  id: 'u1-saludos', lesson: '1A', skill: 'Habla', title: 'Saludos y presentaciones',
  html: `
<p class="lead">Lo primero en inglés es saludar, decir tu nombre y presentar a otra persona. Las tres conversaciones de 1A (SB p.4, ejercicio 5) usan estas frases.</p>

<h3>Frases para saludar y presentarte</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Inglés</th><th>Español</th><th>Cuándo</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Hello.</span> / <span class="en">Hi.</span></td><td>Hola.</td><td><i>Hi</i> es más informal.</td></tr>
    <tr><td><span class="en">My name's Rubén.</span></td><td>Me llamo Rubén.</td><td><i>name's</i> = <i>name is</i>.</td></tr>
    <tr><td><span class="en">I'm Rubén.</span></td><td>Soy Rubén.</td><td>Igual de común.</td></tr>
    <tr><td><span class="en">Nice to meet you.</span></td><td>Mucho gusto.</td><td>Al conocer a alguien.</td></tr>
    <tr><td><span class="en">You, too.</span></td><td>Igualmente.</td><td>Respuesta a <i>Nice to meet you</i>.</td></tr>
    <tr><td><span class="en">How are you?</span></td><td>¿Cómo estás?</td><td></td></tr>
    <tr><td><span class="en">I'm fine, thanks. And you?</span></td><td>Bien, gracias. ¿Y tú?</td><td></td></tr>
    <tr><td><span class="en">Good, thanks.</span></td><td>Bien, gracias.</td><td>Más informal.</td></tr>
    <tr><td><span class="en">This is Ana.</span></td><td>Te presento a Ana.</td><td>Para presentar a otra persona.</td></tr>
    <tr><td><span class="en">Where are you from?</span></td><td>¿De dónde eres?</td><td></td></tr>
    <tr><td><span class="en">How old are you?</span></td><td>¿Cuántos años tienes?</td><td></td></tr>
    <tr><td><span class="en">I'm 25 years old.</span></td><td>Tengo 25 años.</td><td>También: <i>I'm 25.</i></td></tr>
    <tr><td><span class="en">How do you spell your name?</span></td><td>¿Cómo se escribe tu nombre?</td><td>Te lo deletrean letra por letra.</td></tr>
  </tbody>
</table></div>

<h3>Una conversación completa</h3>
<p>Toca cada línea para escucharla, o escucha toda la conversación seguida.</p>
<div class="dialog" data-dlg="dlg-u1-saludos">
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">Hi! My name's Laura.</span><span class="es">¡Hola! Me llamo Laura.</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Hello, Laura. I'm Rubén. Nice to meet you.</span><span class="es">Hola, Laura. Soy Rubén. Mucho gusto.</span></span></div>
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">You, too. Where are you from?</span><span class="es">Igualmente. ¿De dónde eres?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I'm from Guatemala. And you?</span><span class="es">Soy de Guatemala. ¿Y tú?</span></span></div>
  <div class="dl"><span class="who">Laura</span><span class="says"><span class="en">I'm from Mexico. This is my friend Tom. He's from Canada.</span><span class="es">Soy de México. Te presento a mi amigo Tom. Es de Canadá.</span></span></div>
  <div class="dl"><span class="who">Tom</span><span class="says"><span class="en">Hi, Rubén. How are you?</span><span class="es">Hola, Rubén. ¿Cómo estás?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">I'm fine, thanks. And you?</span><span class="es">Bien, gracias. ¿Y tú?</span></span></div>
  <div class="dl"><span class="who">Tom</span><span class="says"><span class="en">Good, thanks!</span><span class="es">¡Bien, gracias!</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-u1-saludos">Escuchar toda la conversación</button>

<div class="note err"><div class="nt">Error muy común</div>
  <p>La edad se dice con <b>be</b> (ser / estar), nunca con <i>have</i> (tener).</p>
  <div class="pair"><span class="wrong"><span>I have 25 years.</span></span><span class="right">I'm 25. / I'm 25 years old.</span></div>
</div>
<div class="note tip"><div class="nt">Dato útil</div><p>En Estados Unidos se usa <i>Hi</i> casi siempre, incluso con personas que acabas de conocer.</p></div>`
});

/* ---------- 1A Verbo be ---------- */
U.pages.push({
  id: 'u1-be', lesson: '1A', skill: 'Gramática', title: 'El verbo <i>to be</i> (ser / estar)',
  html: `
<p class="lead"><b>Be</b> es el verbo más usado del inglés. Significa <b>ser</b> y <b>estar</b> al mismo tiempo, y en presente tiene tres formas: <b>am</b>, <b>is</b> y <b>are</b>. Está en SB p.5 (cuadro Grammar) y en Grammar practice p.76.</p>

<h3>¿Para qué se usa?</h3>
<ul class="ex-list">
  <li><span class="en">I'm Rubén.</span><span class="es">Decir quién eres.</span></li>
  <li><span class="en">She's Mexican. She's from Puebla.</span><span class="es">Nacionalidad y origen.</span></li>
  <li><span class="en">My sister is a teacher.</span><span class="es">El trabajo.</span></li>
  <li><span class="en">They're in the classroom.</span><span class="es">Dónde está alguien o algo.</span></li>
  <li><span class="en">How are you? I'm fine.</span><span class="es">Cómo estás.</span></li>
  <li><span class="en">I'm 25.</span><span class="es">La edad.</span></li>
</ul>

<h3>Los pronombres personales</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Inglés</th><th>Español</th><th>Nota</th></tr></thead>
  <tbody>
    <tr><td><span class="en">I</span></td><td>yo</td><td>Siempre con mayúscula.</td></tr>
    <tr><td><span class="en">you</span></td><td>tú / usted</td><td>Una sola palabra para los dos.</td></tr>
    <tr><td><span class="en">he</span></td><td>él</td><td></td></tr>
    <tr><td><span class="en">she</span></td><td>ella</td><td></td></tr>
    <tr><td><span class="en">it</span></td><td>(no se traduce)</td><td>Para cosas, animales y lugares.</td></tr>
    <tr><td><span class="en">we</span></td><td>nosotros / nosotras</td><td></td></tr>
    <tr><td><span class="en">you</span></td><td>ustedes</td><td>Igual que <i>you</i> singular.</td></tr>
    <tr><td><span class="en">they</span></td><td>ellos / ellas</td><td>También para cosas en plural.</td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">En inglés el sujeto es obligatorio</div>
  <p>En español decimos "Es de Guatemala" sin decir quién. En inglés siempre hay que poner el sujeto.</p>
  <div class="pair"><span class="wrong"><span>Is from Guatemala.</span></span><span class="right">He's from Guatemala.</span></div>
  <div class="pair"><span class="wrong"><span>Is a beautiful city.</span></span><span class="right">It's a beautiful city.</span></div>
</div>

<h3>Afirmativo</h3>
<div class="formula"><span class="lbl">Estructura</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">am / is / are</span><span class="op">+</span><span class="f">complemento</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Completa</th><th>Contracción</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>I am</td><td><b>I'm</b></td><td><span class="en">I'm Guatemalan.</span><span class="es">Soy guatemalteco.</span></td></tr>
    <tr><td>you are</td><td><b>you're</b></td><td><span class="en">You're my friend.</span><span class="es">Eres mi amigo.</span></td></tr>
    <tr><td>he is</td><td><b>he's</b></td><td><span class="en">He's a doctor.</span><span class="es">Él es doctor.</span></td></tr>
    <tr><td>she is</td><td><b>she's</b></td><td><span class="en">She's from Peru.</span><span class="es">Ella es de Perú.</span></td></tr>
    <tr><td>it is</td><td><b>it's</b></td><td><span class="en">It's a big city.</span><span class="es">Es una ciudad grande.</span></td></tr>
    <tr><td>we are</td><td><b>we're</b></td><td><span class="en">We're students.</span><span class="es">Somos estudiantes.</span></td></tr>
    <tr><td>they are</td><td><b>they're</b></td><td><span class="en">They're at home.</span><span class="es">Están en casa.</span></td></tr>
  </tbody>
</table></div>
<p>Al hablar casi siempre se usan las contracciones. La forma completa suena más formal o se usa para dar énfasis.</p>
<div class="note tip"><div class="nt">'s también va con nombres</div><p><span class="en">Sabine's here.</span> = Sabine is here. <span class="en">My sister's a nurse.</span> = My sister is a nurse.</p></div>

<h3>Negativo</h3>
<div class="formula"><span class="lbl">Estructura</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">am / is / are</span><span class="op">+</span><span class="f k">not</span><span class="op">+</span><span class="f">complemento</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Completa</th><th>Contracción 1</th><th>Contracción 2</th></tr></thead>
  <tbody>
    <tr><td>I am not</td><td><b>I'm not</b></td><td>(no hay otra)</td></tr>
    <tr><td>you / we / they are not</td><td><b>you're not</b></td><td><b>you aren't</b></td></tr>
    <tr><td>he / she / it is not</td><td><b>he's not</b></td><td><b>he isn't</b></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en">I'm not from Mexico. I'm from Guatemala.</span><span class="es">No soy de México. Soy de Guatemala.</span></li>
  <li><span class="en">She isn't here. She's at work.</span><span class="es">Ella no está aquí. Está en el trabajo.</span></li>
  <li><span class="en">They aren't American. They're Canadian.</span><span class="es">No son estadounidenses. Son canadienses.</span></li>
</ul>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>He no is a teacher.</span></span><span class="right">He isn't a teacher.</span></div>
  <div class="pair"><span class="wrong"><span>I amn't tired.</span></span><span class="right">I'm not tired.</span></div>
  <p>En inglés el <i>not</i> va después de <i>be</i>, no antes como el "no" del español. Y con <i>I</i> solo existe <i>I'm not</i>.</p>
</div>

<h3>Preguntas y respuestas cortas</h3>
<div class="formula"><span class="lbl">Estructura</span><span class="f k">Am / Is / Are</span><span class="op">+</span><span class="f">sujeto</span><span class="op">+</span><span class="f">complemento</span><span class="op">?</span></div>
<p>En español la pregunta solo cambia la entonación (¿Eres de México?). En inglés el verbo pasa <b>antes</b> del sujeto: <i>You are</i> → <i>Are you…?</i></p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Are you Guatemalan?</span></td><td>Yes, I am.</td><td>No, I'm not.</td></tr>
    <tr><td><span class="en">Is he a doctor?</span></td><td>Yes, he is.</td><td>No, he isn't.</td></tr>
    <tr><td><span class="en">Is it your phone?</span></td><td>Yes, it is.</td><td>No, it isn't.</td></tr>
    <tr><td><span class="en">Are we late?</span></td><td>Yes, you are.</td><td>No, you aren't.</td></tr>
    <tr><td><span class="en">Are they here?</span></td><td>Yes, they are.</td><td>No, they're not.</td></tr>
  </tbody>
</table></div>
<div class="note err"><div class="nt">Respuestas cortas</div>
  <div class="pair"><span class="wrong"><span>Yes, I'm.</span></span><span class="right">Yes, I am.</span></div>
  <p>En la respuesta corta afirmativa nunca se usa contracción. En la negativa sí: <i>No, I'm not.</i></p>
</div>

<h3>Preguntas con palabra interrogativa</h3>
<ul class="ex-list">
  <li><span class="en">What's your name?</span><span class="es">¿Cómo te llamas? (What's = What is)</span></li>
  <li><span class="en">Where are you from?</span><span class="es">¿De dónde eres?</span></li>
  <li><span class="en">How old are you?</span><span class="es">¿Cuántos años tienes?</span></li>
  <li><span class="en">How are you?</span><span class="es">¿Cómo estás?</span></li>
</ul>`
});

/* ---------- 1A Pronunciación: contracciones ---------- */
U.pages.push({
  id: 'u1-contracciones', lesson: '1A', skill: 'Pronunciación', title: 'Contracciones de <i>be</i>',
  html: `
<p class="lead">Los hablantes nativos casi siempre dicen las formas cortas. Escúchalas y repítelas en voz alta hasta que te salgan sin pensar. Es el ejercicio 7 de SB p.5 (<i>Pronunciation: contractions of be</i>).</p>
<div class="vgrid">
  <div class="vcard"><span class="en">I'm</span><span class="ph">suena: áim</span><span class="es">yo soy / estoy</span></div>
  <div class="vcard"><span class="en">you're</span><span class="ph">suena: iúr</span><span class="es">tú eres / estás</span></div>
  <div class="vcard"><span class="en">he's</span><span class="ph">suena: jiis</span><span class="es">él es / está</span></div>
  <div class="vcard"><span class="en">she's</span><span class="ph">suena: shiis</span><span class="es">ella es / está</span></div>
  <div class="vcard"><span class="en">it's</span><span class="ph">suena: its</span><span class="es">es / está</span></div>
  <div class="vcard"><span class="en">we're</span><span class="ph">suena: uír</span><span class="es">somos / estamos</span></div>
  <div class="vcard"><span class="en">they're</span><span class="ph">suena: déir</span><span class="es">son / están</span></div>
  <div class="vcard"><span class="en">isn't</span><span class="ph">suena: ísent</span><span class="es">no es / no está</span></div>
  <div class="vcard"><span class="en">aren't</span><span class="ph">suena: árent</span><span class="es">no son / no están</span></div>
</div>
<div class="note imp"><div class="nt">El apóstrofo</div><p>El apóstrofo (') ocupa el lugar de la letra que se quita: I <b>a</b>m → I'm, you <b>a</b>re → you're, he <b>i</b>s → he's, is n<b>o</b>t → isn't.</p></div>
<div class="note tip"><div class="nt">El sonido th</div><p>En <i>they're</i> y <i>the</i>, el sonido <b>th</b> se hace con la punta de la lengua entre los dientes, como una "d" muy suave. La pronunciación aproximada es solo una ayuda: escucha siempre el audio.</p></div>

<h3>Practica en voz alta</h3>
<ul class="ex-list">
  <li><span class="en">I'm Guatemalan, and she's Mexican.</span><span class="es">Soy guatemalteco y ella es mexicana.</span></li>
  <li><span class="en">He's from Spain. He isn't from Italy.</span><span class="es">Él es de España. No es de Italia.</span></li>
  <li><span class="en">We're students, and they're teachers.</span><span class="es">Somos estudiantes y ellos son maestros.</span></li>
  <li><span class="en">It's my phone. It isn't your phone.</span><span class="es">Es mi teléfono. No es tu teléfono.</span></li>
  <li><span class="en">You're late!</span><span class="es">¡Llegas tarde!</span></li>
</ul>`
});

/* ---------- 1A Países y nacionalidades ---------- */
U.pages.push({
  id: 'u1-paises', lesson: '1A', skill: 'Vocabulario', title: 'Países y nacionalidades',
  html: `
<p class="lead">Estos son los países y nacionalidades de SB p.4, Vocabulary practice p.92 y WB p.122. En inglés, los países y las nacionalidades <b>siempre van con mayúscula</b>.</p>

<h3>Terminación -an / -ian</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>País</th><th>Nacionalidad</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Mexico</span></td><td><span class="en">Mexican</span></td><td>mexicano/a</td></tr>
    <tr><td><span class="en">the U.S.</span></td><td><span class="en">American</span></td><td>estadounidense</td></tr>
    <tr><td><span class="en">Canada</span></td><td><span class="en">Canadian</span></td><td>canadiense</td></tr>
    <tr><td><span class="en">Colombia</span></td><td><span class="en">Colombian</span></td><td>colombiano/a</td></tr>
    <tr><td><span class="en">Brazil</span></td><td><span class="en">Brazilian</span></td><td>brasileño/a</td></tr>
    <tr><td><span class="en">Argentina</span></td><td><span class="en">Argentinian</span></td><td>argentino/a</td></tr>
    <tr><td><span class="en">Peru</span></td><td><span class="en">Peruvian</span></td><td>peruano/a</td></tr>
    <tr><td><span class="en">Italy</span></td><td><span class="en">Italian</span></td><td>italiano/a</td></tr>
    <tr><td><span class="en">Russia</span></td><td><span class="en">Russian</span></td><td>ruso/a</td></tr>
    <tr><td><span class="en">Australia</span></td><td><span class="en">Australian</span></td><td>australiano/a</td></tr>
    <tr><td><span class="en">Egypt</span></td><td><span class="en">Egyptian</span></td><td>egipcio/a</td></tr>
    <tr><td><span class="en">Germany</span></td><td><span class="en">German</span></td><td>alemán / alemana</td></tr>
  </tbody>
</table></div>

<h3>Terminación -ish</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>País</th><th>Nacionalidad</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">Spain</span></td><td><span class="en">Spanish</span></td><td>español/a</td></tr>
    <tr><td><span class="en">England</span></td><td><span class="en">English</span></td><td>inglés / inglesa</td></tr>
    <tr><td><span class="en">Ireland</span></td><td><span class="en">Irish</span></td><td>irlandés / irlandesa</td></tr>
    <tr><td><span class="en">Scotland</span></td><td><span class="en">Scottish</span></td><td>escocés / escocesa</td></tr>
    <tr><td><span class="en">Turkey</span></td><td><span class="en">Turkish</span></td><td>turco/a</td></tr>
    <tr><td><span class="en">Poland</span></td><td><span class="en">Polish</span></td><td>polaco/a</td></tr>
    <tr><td><span class="en">Sweden</span></td><td><span class="en">Swedish</span></td><td>sueco/a</td></tr>
  </tbody>
</table></div>

<h3>Terminación -ese y nacionalidades irregulares</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>País</th><th>Nacionalidad</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">China</span></td><td><span class="en">Chinese</span></td><td>chino/a</td></tr>
    <tr><td><span class="en">Japan</span></td><td><span class="en">Japanese</span></td><td>japonés / japonesa</td></tr>
    <tr><td><span class="en">Portugal</span></td><td><span class="en">Portuguese</span></td><td>portugués / portuguesa</td></tr>
    <tr><td><span class="en">Vietnam</span></td><td><span class="en">Vietnamese</span></td><td>vietnamita</td></tr>
    <tr><td><span class="en">the U.K.</span></td><td><span class="en">British</span></td><td>británico/a</td></tr>
    <tr><td><span class="en">France</span></td><td><span class="en">French</span></td><td>francés / francesa</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Tu país</div><p>Guatemala no está en la lista del libro, pero lo vas a usar siempre: <span class="en">I'm from Guatemala. I'm Guatemalan.</span></p></div>
<div class="note imp"><div class="nt">"the" con algunos países</div><p>Dos países llevan <i>the</i>: <b>the U.S.</b> (Estados Unidos) y <b>the U.K.</b> (Reino Unido). La mayoría no: Guatemala, Mexico, Japan.</p></div>

<h3>Cómo usarlo</h3>
<div class="formula"><span class="f">I'm from</span><span class="op">+</span><span class="f k">país</span><span class="op">·</span><span class="f">I'm</span><span class="op">+</span><span class="f k">nacionalidad</span></div>
<ul class="ex-list">
  <li><span class="en">I'm from Guatemala. I'm Guatemalan.</span><span class="es">Soy de Guatemala. Soy guatemalteco.</span></li>
  <li><span class="en">She's from Japan. She's Japanese.</span><span class="es">Ella es de Japón. Es japonesa.</span></li>
  <li><span class="en">Where are you from? I'm from Mexico.</span><span class="es">¿De dónde eres? Soy de México.</span></li>
</ul>
<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>I'm from Guatemalan.</span></span><span class="right">I'm from Guatemala.</span></div>
  <div class="pair"><span class="wrong"><span>I'm guatemalan.</span></span><span class="right">I'm Guatemalan.</span></div>
  <p>Después de <i>from</i> va el país. La nacionalidad siempre va con mayúscula.</p>
</div>`
});

/* ---------- 1A Números ---------- */
U.pages.push({
  id: 'u1-numeros', lesson: '1A', skill: 'Vocabulario', title: 'Números del 0 al 1,000',
  html: `
<p class="lead">Los números te sirven para la edad, el teléfono, la dirección y los precios. Aprende de memoria del 0 al 20; el resto se forma con reglas. Están en SB p.5 (ejercicio 10) y en Vocabulary practice p.92.</p>

<h3>Del 0 al 20</h3>
<div class="vgrid">
  <div class="vcard"><span class="big">0</span><span class="en">zero</span><span class="es">también "oh"</span></div>
  <div class="vcard"><span class="big">1</span><span class="en">one</span></div>
  <div class="vcard"><span class="big">2</span><span class="en">two</span></div>
  <div class="vcard"><span class="big">3</span><span class="en">three</span></div>
  <div class="vcard"><span class="big">4</span><span class="en">four</span></div>
  <div class="vcard"><span class="big">5</span><span class="en">five</span></div>
  <div class="vcard"><span class="big">6</span><span class="en">six</span></div>
  <div class="vcard"><span class="big">7</span><span class="en">seven</span></div>
  <div class="vcard"><span class="big">8</span><span class="en">eight</span></div>
  <div class="vcard"><span class="big">9</span><span class="en">nine</span></div>
  <div class="vcard"><span class="big">10</span><span class="en">ten</span></div>
  <div class="vcard"><span class="big">11</span><span class="en">eleven</span></div>
  <div class="vcard"><span class="big">12</span><span class="en">twelve</span></div>
  <div class="vcard"><span class="big">13</span><span class="en">thirteen</span></div>
  <div class="vcard"><span class="big">14</span><span class="en">fourteen</span></div>
  <div class="vcard"><span class="big">15</span><span class="en">fifteen</span></div>
  <div class="vcard"><span class="big">16</span><span class="en">sixteen</span></div>
  <div class="vcard"><span class="big">17</span><span class="en">seventeen</span></div>
  <div class="vcard"><span class="big">18</span><span class="en">eighteen</span></div>
  <div class="vcard"><span class="big">19</span><span class="en">nineteen</span></div>
  <div class="vcard"><span class="big">20</span><span class="en">twenty</span></div>
</div>

<h3>Las decenas</h3>
<div class="vgrid">
  <div class="vcard"><span class="big">30</span><span class="en">thirty</span></div>
  <div class="vcard"><span class="big">40</span><span class="en">forty</span></div>
  <div class="vcard"><span class="big">50</span><span class="en">fifty</span></div>
  <div class="vcard"><span class="big">60</span><span class="en">sixty</span></div>
  <div class="vcard"><span class="big">70</span><span class="en">seventy</span></div>
  <div class="vcard"><span class="big">80</span><span class="en">eighty</span></div>
  <div class="vcard"><span class="big">90</span><span class="en">ninety</span></div>
  <div class="vcard"><span class="big">100</span><span class="en">a hundred</span></div>
</div>
<div class="note tip"><div class="nt">-teen o -ty: escucha el acento</div>
  <p><span class="en">thirteen</span> (13) lleva la fuerza al final: thir-<b>TEEN</b>. <span class="en">thirty</span> (30) la lleva al principio: <b>THIR</b>-ty. Lo mismo pasa con 14/40, 15/50, 16/60…</p>
  <p>Ojo con la escritura: <b>forty</b> (40) no lleva "u", aunque <i>four</i> (4) sí.</p>
</div>

<h3>Números compuestos</h3>
<div class="formula"><span class="f">decena</span><span class="op">-</span><span class="f">unidad</span><span class="op">→</span><span class="f k">twenty-one</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Número</th><th>En inglés</th></tr></thead>
  <tbody>
    <tr><td class="num">21</td><td><span class="en">twenty-one</span></td></tr>
    <tr><td class="num">35</td><td><span class="en">thirty-five</span></td></tr>
    <tr><td class="num">48</td><td><span class="en">forty-eight</span></td></tr>
    <tr><td class="num">143</td><td><span class="en">a hundred and forty-three</span></td></tr>
    <tr><td class="num">208</td><td><span class="en">two hundred and eight</span></td></tr>
    <tr><td class="num">364</td><td><span class="en">three hundred and sixty-four</span></td></tr>
    <tr><td class="num">750</td><td><span class="en">seven hundred and fifty</span></td></tr>
    <tr><td class="num">1,000</td><td><span class="en">a thousand</span> / <span class="en">one thousand</span></td></tr>
  </tbody>
</table></div>
<div class="note imp"><div class="nt">Tres reglas</div>
  <p><b>1.</b> <i>hundred</i> no lleva -s después de un número: two hundred (no "two hundreds").</p>
  <p><b>2.</b> El libro usa <i>and</i> después de hundred (two hundred <b>and</b> eight). En Estados Unidos muchos lo omiten: las dos formas son correctas.</p>
  <p><b>3.</b> Los miles se separan con <b>coma</b>: 1,000. Y en teléfonos y números de habitación el 0 se dice <b>oh</b>: room 403 = <span class="en" data-say="room four oh three">four-oh-three</span>.</p>
</div>`
});

/* ---------- 1B Lectura ---------- */
U.pages.push({
  id: 'u1-lectura', lesson: '1B', skill: 'Lectura', title: 'Cómo leer un texto y oraciones simples con <i>be</i>',
  html: `
<p class="lead">En 1B lees el blog de una estudiante en Londres (SB p.7). Antes de leer palabra por palabra, el libro te enseña a <b>predecir</b> de qué trata el texto.</p>

<h3>Destreza: approaching a text</h3>
<ol>
  <li><b>Lee el título.</b> ¿Qué crees que significa?</li>
  <li><b>Mira las imágenes.</b> ¿Qué personas, lugares y cosas ves?</li>
  <li><b>Lee los subtítulos</b> de cada sección. ¿De qué trata cada parte?</li>
</ol>
<p>Así entiendes la idea general aunque no conozcas todas las palabras. Al principio es normal no reconocer todo el vocabulario de un texto real.</p>

<h3>Text builder: oraciones simples con be</h3>
<div class="formula"><span class="lbl">Estructura</span><span class="f">Sujeto</span><span class="op">+</span><span class="f k">be</span><span class="op">+</span><span class="f">complemento</span></div>
<p>En el ejercicio 6 del libro marcas el sujeto con un recuadro, el verbo <i>be</i> con un círculo y subrayas el complemento. Se ve así:</p>
<div class="parse"><span class="s">My name</span><span class="v">is</span><span class="c">Sofía</span>.</div>
<div class="parse"><span class="s">I</span><span class="v">'m</span><span class="c">from Guatemala</span>.</div>
<div class="parse"><span class="s">My classmates</span><span class="v">are</span><span class="c">very friendly</span>.</div>
<div class="parse"><span class="s">Toronto</span><span class="v">is</span><span class="c">a big city</span>.</div>
<div class="legend"><span><i class="ls"></i>sujeto</span><span><i class="lv"></i>verbo be</span><span><i class="lc"></i>complemento</span></div>

<h3>Lectura de práctica</h3>
<p>Un texto corto escrito con lo que ya sabes. Primero lee el título y el vocabulario; luego lee el texto. Toca cada oración para escucharla.</p>
<div class="reading">
  <div class="rtitle">My new life in Toronto</div>
  <p><span class="en">Hi! I'm Sofía.</span> <span class="en">I'm 19 years old, and I'm from Quetzaltenango, in Guatemala.</span> <span class="en">I'm a student.</span> <span class="en">Right now, I'm in Canada.</span> <span class="en">I'm at a language school in Toronto.</span> <span class="en">My teacher's name is Mr. Brown.</span> <span class="en">He's Canadian, and he's very nice.</span> <span class="en">My classmates are from Japan, Brazil, and Turkey.</span> <span class="en">They're very friendly!</span> <span class="en">Toronto is a big city.</span> <span class="en">It's beautiful, but it's cold!</span></p>
</div>
<div class="gloss">
  <span><b>right now</b> ahora mismo</span>
  <span><b>language school</b> escuela de idiomas</span>
  <span><b>teacher</b> maestro/a</span>
  <span><b>nice</b> amable</span>
  <span><b>classmates</b> compañeros de clase</span>
  <span><b>friendly</b> amigables</span>
  <span><b>big</b> grande</span>
  <span><b>beautiful</b> hermosa</span>
  <span><b>but</b> pero</span>
  <span><b>cold</b> frío</span>
</div>
<div data-sets></div>
<div class="note tip"><div class="nt">En tu libro</div><p>Usa la misma estrategia con el blog de María en SB p.7 y con el blog de Paula en WB p.123.</p></div>`,
  sets: [
    { title: '¿Entendiste?', note: 'Responde sobre la lectura.', items: [
      { id: 'u1-r1', k: 'mc', q: 'Where is Sofía from?', o: ['Canada', 'Guatemala', 'Japan'], a: 'Guatemala', why: 'El texto dice: "I\'m from Quetzaltenango, in Guatemala."' },
      { id: 'u1-r2', k: 'mc', q: 'Where is she right now?', o: ['In Guatemala', 'In Canada', 'In Brazil'], a: 'In Canada', why: '"Right now, I\'m in Canada."' },
      { id: 'u1-r3', k: 'mc', q: 'Who is Mr. Brown?', o: ['Her teacher', 'Her classmate', 'Her father'], a: 'Her teacher', why: '"My teacher\'s name is Mr. Brown."' },
      { id: 'u1-r4', k: 'mc', q: 'Toronto is ___.', o: ['small and hot', 'big and cold', 'big and hot'], a: 'big and cold', why: '"Toronto is a big city. It\'s beautiful, but it\'s cold!"' },
      { id: 'u1-r5', k: 'write', instr: 'Reto: ¿cuántas veces aparece el verbo be (am, is, are, \'m, \'s, \'re) en el texto? Escribe el número.', a: ['14', 'fourteen'], why: 'Son 14. Ojo: en "My teacher\'s name" la \'s es posesivo (el nombre de mi maestro), no el verbo be.' }
    ]}
  ]
});

/* ---------- 1C Adjetivos posesivos ---------- */
U.pages.push({
  id: 'u1-posesivos', lesson: '1C', skill: 'Gramática', title: 'Adjetivos posesivos',
  html: `
<p class="lead">Los adjetivos posesivos van antes de un sustantivo y dicen de quién es algo: mi, tu, su, nuestro. Están en SB p.8 (cuadro Grammar) y en Grammar practice p.77.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pronombre</th><th>Posesivo</th><th>Español</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>I</td><td><b>my</b></td><td>mi, mis</td><td><span class="en">This is my phone.</span></td></tr>
    <tr><td>you</td><td><b>your</b></td><td>tu, tus / su (de usted)</td><td><span class="en">Where's your bag?</span></td></tr>
    <tr><td>he</td><td><b>his</b></td><td>su, sus (de él)</td><td><span class="en">His name is Carlos.</span></td></tr>
    <tr><td>she</td><td><b>her</b></td><td>su, sus (de ella)</td><td><span class="en">Her sister is a doctor.</span></td></tr>
    <tr><td>it</td><td><b>its</b></td><td>su, sus (de una cosa o animal)</td><td><span class="en">The cat likes its toy.</span></td></tr>
    <tr><td>we</td><td><b>our</b></td><td>nuestro/a/os/as</td><td><span class="en">Our house is small.</span></td></tr>
    <tr><td>they</td><td><b>their</b></td><td>su, sus (de ellos)</td><td><span class="en">Their car is new.</span></td></tr>
  </tbody>
</table></div>

<h3>Tres reglas clave</h3>
<ol>
  <li><b>No cambian con el plural.</b> <span class="en">my key</span> / <span class="en">my keys</span>. En español "mi / mis" cambia; en inglés <i>my</i> siempre es igual.</li>
  <li><b>"Su" tiene cinco traducciones.</b> Eliges según quién es el dueño: <i>his</i> (de él), <i>her</i> (de ella), <i>its</i> (de una cosa), <i>their</i> (de ellos), <i>your</i> (de usted).</li>
  <li><b>Siempre van seguidos de un sustantivo:</b> my bag, our teacher, their names.</li>
</ol>

<div class="note err"><div class="nt">El posesivo depende del dueño, no de la cosa</div>
  <p>"Carlos y su hermana": la hermana es mujer, pero el dueño (Carlos) es hombre, así que va <i>his</i>.</p>
  <div class="pair"><span class="wrong"><span>Carlos and her sister.</span></span><span class="right">Carlos and his sister.</span></div>
  <div class="pair"><span class="wrong"><span>Ana and his brother.</span></span><span class="right">Ana and her brother.</span></div>
</div>
<div class="note imp"><div class="nt">its no es it's</div>
  <p><b>its</b> (sin apóstrofo) = su, de una cosa: <span class="en">The city is famous for its food.</span></p>
  <p><b>it's</b> (con apóstrofo) = it is: <span class="en">It's a big city.</span></p>
</div>
<div class="note tip"><div class="nt">Suenan igual</div><p><span class="en">their</span> (su, de ellos) y <span class="en">they're</span> (ellos son) se pronuncian igual. Fíjate en cómo se escriben.</p></div>

<h3>Más ejemplos</h3>
<ul class="ex-list">
  <li><span class="en">I'm Spanish. My name is Raúl.</span><span class="es">Soy español. Mi nombre es Raúl.</span></li>
  <li><span class="en">Are you ready? Your taxi's here.</span><span class="es">¿Estás listo? Tu taxi está aquí.</span></li>
  <li><span class="en">She's at work, but her bag is at home.</span><span class="es">Ella está en el trabajo, pero su bolso está en casa.</span></li>
  <li><span class="en">They're not here. Their train is late.</span><span class="es">No están aquí. Su tren viene tarde.</span></li>
</ul>`
});

/* ---------- 1C Posesivo 's ---------- */
U.pages.push({
  id: 'u1-posesivo-s', lesson: '1C', skill: 'Gramática', title: 'El posesivo <i>\'s</i>',
  html: `
<p class="lead">Para decir de quién es algo usando el nombre del dueño, el inglés usa <b>'s</b> y cambia el orden del español: el carro de Juan → <span class="en">Juan's car</span>.</p>
<div class="formula"><span class="lbl">Estructura</span><span class="f">dueño</span><span class="op">+</span><span class="f k">'s</span><span class="op">+</span><span class="f">cosa</span></div>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Caso</th><th>Regla</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Nombre o sustantivo singular</td><td><b>+ 's</b></td><td><span class="en">Carl's bag</span><span class="es">la bolsa de Carl</span><span class="en">my sister's phone</span><span class="es">el teléfono de mi hermana</span></td></tr>
    <tr><td>Plural regular (termina en -s)</td><td><b>+ '</b> (solo apóstrofo)</td><td><span class="en">my parents' car</span><span class="es">el carro de mis padres</span></td></tr>
    <tr><td>Plural irregular (no termina en -s)</td><td><b>+ 's</b></td><td><span class="en">the children's toys</span><span class="es">los juguetes de los niños</span><span class="en">the men's umbrellas</span><span class="es">los paraguas de los hombres</span></td></tr>
  </tbody>
</table></div>

<h3>Plurales irregulares que aparecen</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Singular</th><th>Plural</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">man</span></td><td><span class="en">men</span></td><td>hombre / hombres</td></tr>
    <tr><td><span class="en">woman</span></td><td><span class="en">women</span></td><td>mujer / mujeres</td></tr>
    <tr><td><span class="en">child</span></td><td><span class="en">children</span></td><td>niño / niños</td></tr>
    <tr><td><span class="en">person</span></td><td><span class="en">people</span></td><td>persona / personas</td></tr>
  </tbody>
</table></div>

<div class="note err"><div class="nt">Errores comunes</div>
  <div class="pair"><span class="wrong"><span>the car of Juan</span></span><span class="right">Juan's car</span></div>
  <div class="pair"><span class="wrong"><span>my parents's car</span></span><span class="right">my parents' car</span></div>
  <div class="pair"><span class="wrong"><span>the mens' umbrellas</span></span><span class="right">the men's umbrellas</span></div>
</div>
<div class="note imp"><div class="nt">Con cosas se usa of</div>
  <p>Grammar practice (SB p.77) aclara que normalmente no se usa 's cuando el dueño es una cosa. Se usa <i>of</i>: <span class="en">the front of the bus</span> (el frente del autobús), <span class="en">the end of the vacation</span> (el final de las vacaciones).</p>
</div>
<div class="note tip"><div class="nt">¿'s es "is" o es posesivo?</div>
  <p>Si después viene una cosa (un sustantivo), es posesivo: <span class="en">Juan's car</span> (el carro de Juan).</p>
  <p>Si después viene un lugar, un adjetivo u otra palabra, es <i>is</i>: <span class="en">Juan's here.</span> (= Juan is here).</p>
</div>`
});

/* ---------- 1C Objetos personales ---------- */
U.pages.push({
  id: 'u1-objetos', lesson: '1C', skill: 'Vocabulario', title: 'Objetos personales',
  html: `
<p class="lead">Las cosas que llevas en tu bolso, mochila o billetera. La lección 1C compara lo que llevan hombres y mujeres en su bolso. Están en SB p.8 y en Vocabulary practice p.93.</p>
<div class="vgrid">
  <div class="vcard"><span class="en">key</span><span class="es">llave</span></div>
  <div class="vcard"><span class="en">wallet</span><span class="es">billetera</span></div>
  <div class="vcard"><span class="en">cell phone</span><span class="es">celular</span></div>
  <div class="vcard"><span class="en">sunglasses</span><span class="es">lentes de sol</span></div>
  <div class="vcard"><span class="en">glasses</span><span class="es">anteojos, lentes</span></div>
  <div class="vcard"><span class="en">mirror</span><span class="es">espejo</span></div>
  <div class="vcard"><span class="en">gloves</span><span class="es">guantes</span></div>
  <div class="vcard"><span class="en">hairbrush</span><span class="es">cepillo de pelo</span></div>
  <div class="vcard"><span class="en">comb</span><span class="es">peine</span></div>
  <div class="vcard"><span class="en">tissues</span><span class="es">pañuelos desechables</span></div>
  <div class="vcard"><span class="en">chewing gum</span><span class="es">chicle</span></div>
  <div class="vcard"><span class="en">candy</span><span class="es">dulces</span></div>
  <div class="vcard"><span class="en">photo</span><span class="es">foto</span></div>
  <div class="vcard"><span class="en">stamps</span><span class="es">estampillas</span></div>
  <div class="vcard"><span class="en">identity card</span><span class="es">documento de identidad</span></div>
  <div class="vcard"><span class="en">watch</span><span class="es">reloj de pulsera</span></div>
  <div class="vcard"><span class="en">umbrella</span><span class="es">paraguas</span></div>
  <div class="vcard"><span class="en">flashlight</span><span class="es">linterna</span></div>
  <div class="vcard"><span class="en">change purse</span><span class="es">monedero</span></div>
  <div class="vcard"><span class="en">tablet</span><span class="es">tableta</span></div>
  <div class="vcard"><span class="en">handbag</span><span class="es">bolso de mano</span></div>
  <div class="vcard"><span class="en">backpack</span><span class="es">mochila</span></div>
</div>
<div class="note imp"><div class="nt">Siempre en plural</div><p><i>glasses</i> y <i>sunglasses</i> son plurales (son dos lentes), por eso van con <i>are</i>: <span class="en">My glasses are on the table.</span></p></div>

<h3>Cómo se escribe el plural</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Regla</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td>La mayoría: <b>+ s</b></td><td>key → keys · stamp → stamps · photo → photos · tablet → tablets</td></tr>
    <tr><td>Termina en <b>ch, sh, s, x, z</b>: <b>+ es</b></td><td>watch → watches · hairbrush → hairbrushes · glass → glasses</td></tr>
  </tbody>
</table></div>

<h3>Habla de lo que llevas</h3>
<ul class="ex-list">
  <li><span class="en">What's in your bag?</span><span class="es">¿Qué hay en tu bolsa?</span></li>
  <li><span class="en">Here are my keys and my wallet.</span><span class="es">Aquí están mis llaves y mi billetera.</span></li>
  <li><span class="en">Is it Manuel's watch?</span><span class="es">¿Es el reloj de Manuel?</span></li>
  <li><span class="en">Are they Maria's glasses?</span><span class="es">¿Son los lentes de María?</span></li>
</ul>`
});

/* ---------- 1C Pronunciación ---------- */
U.pages.push({
  id: 'u1-pron-1c', lesson: '1C', skill: 'Pronunciación', title: 'La -s del plural y el acento de la oración',
  html: `
<p class="lead">La lección 1C practica el <b>acento de la oración</b> (SB p.9, ejercicio 5). Y en Vocabulary practice (SB p.93, ejercicio 4) el libro explica cómo suena la -s de los plurales.</p>

<h3>La -s del plural tiene tres sonidos (SB p.93)</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sonido</th><th>Cuándo</th><th>Ejemplos</th></tr></thead>
  <tbody>
    <tr><td class="num ipa">/s/</td><td>Después de los sonidos p, t, k, f</td><td><span class="en">stamps</span> · <span class="en">wallets</span> · <span class="en">books</span></td></tr>
    <tr><td class="num ipa">/z/</td><td>Después de sonidos sonoros y vocales</td><td><span class="en">keys</span> · <span class="en">phones</span> · <span class="en">photos</span> · <span class="en">combs</span></td></tr>
    <tr><td class="num ipa">/ɪz/</td><td>Después de ch, sh, s, x, z: se agrega una sílaba</td><td><span class="en">watches</span> · <span class="en">glasses</span> · <span class="en">hairbrushes</span></td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Truco</div><p>Si el plural se escribe con <b>-es</b> después de ch, sh, s, x o z, tiene una sílaba más: watch (1 sílaba) → watch-es (2 sílabas). Esta regla la vas a usar otra vez en la Unidad 2 con los verbos.</p></div>

<h3>Acento de la oración (SB p.9)</h3>
<p>En inglés las palabras importantes se dicen más fuerte, más largas y más claras. Las palabras pequeñas se dicen rápido y suave.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Fuertes (dan la información)</th><th>Débiles (conectan)</th></tr></thead>
  <tbody>
    <tr><td>Sustantivos, verbos principales, adjetivos, palabras de pregunta (what, where)</td><td>a, the, in, on, at, to, and, is / are en medio de la oración</td></tr>
  </tbody>
</table></div>
<p>Escucha y repite. Las palabras en mayúscula se dicen fuerte:</p>
<ul class="ex-list stress">
  <li><span class="en"><b>What's</b> in your <b>bag</b>?</span></li>
  <li><span class="en"><b>Here</b> are my <b>keys</b>.</span></li>
  <li><span class="en">My <b>sunglasses</b> are on the <b>table</b>.</span></li>
  <li><span class="en"><b>Where's</b> my <b>wallet</b>?</span></li>
  <li><span class="en">Her <b>phone</b> is <b>new</b>.</span></li>
</ul>`
});

/* ---------- 1D Información personal ---------- */
U.pages.push({
  id: 'u1-datos', lesson: '1D', skill: 'Habla', title: 'Pedir y dar información personal',
  html: `
<p class="lead">En 1D practicas cómo pedir y dar tus datos, por ejemplo en una oficina de objetos perdidos (Lost and Found). También aprendes a pedir que te repitan algo.</p>

<h3>Preguntas para pedir datos</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Pregunta</th><th>Español</th></tr></thead>
  <tbody>
    <tr><td><span class="en">What's your first name?</span></td><td>¿Cuál es tu nombre?</td></tr>
    <tr><td><span class="en">What's your last name?</span></td><td>¿Cuál es tu apellido?</td></tr>
    <tr><td><span class="en">How do you spell that, please?</span></td><td>¿Cómo se escribe, por favor?</td></tr>
    <tr><td><span class="en">What's your address?</span></td><td>¿Cuál es tu dirección?</td></tr>
    <tr><td><span class="en">What's your zip code?</span></td><td>¿Cuál es tu código postal?</td></tr>
    <tr><td><span class="en">What's your cell-phone number?</span></td><td>¿Cuál es tu número de celular?</td></tr>
    <tr><td><span class="en">What's your home phone number?</span></td><td>¿Cuál es el teléfono de tu casa?</td></tr>
    <tr><td><span class="en">Do you have an e-mail address?</span></td><td>¿Tienes correo electrónico?</td></tr>
  </tbody>
</table></div>
<div class="note tip"><div class="nt">Estados Unidos y Reino Unido</div><p>El libro usa palabras de los dos países: <b>last name</b> = surname (apellido), <b>cell phone</b> = mobile (celular), <b>zip code</b> = postal code o postcode (código postal).</p></div>

<h3>Cómo decir un número de teléfono</h3>
<p>Se dice dígito por dígito, el 0 se dice <b>oh</b> y se hace una pausa entre los grupos.</p>
<ul class="ex-list">
  <li><span class="en" data-say="five, five, oh, two... one, four, seven, eight">5502-1478</span><span class="es">five, five, oh, two… one, four, seven, eight</span></li>
</ul>

<h3>Cómo decir un correo electrónico</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Símbolo</th><th>Se dice</th></tr></thead>
  <tbody>
    <tr><td class="num">@</td><td><span class="en">at</span></td></tr>
    <tr><td class="num">.</td><td><span class="en">dot</span></td></tr>
    <tr><td class="num">_</td><td><span class="en">underscore</span></td></tr>
  </tbody>
</table></div>
<ul class="ex-list">
  <li><span class="en" data-say="ruben underscore two four, at, mail dot com">ruben_24@mail.com</span><span class="es">ruben underscore two four at mail dot com</span></li>
</ul>

<h3>Pedir aclaración (asking for clarification)</h3>
<p>Cuando no entiendes algo, pide ayuda con <b>Sorry, could you…?</b> y <b>please</b>. Así suenas educado.</p>
<ul class="ex-list">
  <li><span class="en">Sorry, could you say that again, please?</span><span class="es">Perdón, ¿podría decirlo otra vez, por favor?</span></li>
  <li><span class="en">How do you spell that, please?</span><span class="es">¿Cómo se escribe, por favor?</span></li>
</ul>
<p>El cuadro Skill (SB p.11) da dos formas de pedir ayuda: que te <b>repitan la oración</b> o que te <b>deletreen la palabra</b>.</p>
<div class="note imp"><div class="nt">Entonación educada</div><p>En <i>Could you say that again, please?</i> la voz sube al final. Una entonación plana suena brusca.</p></div>

<h3>Conversación modelo</h3>
<div class="dialog" data-dlg="dlg-u1-datos">
  <div class="dl"><span class="who">Assistant</span><span class="says"><span class="en">Good morning. What's your first name, please?</span><span class="es">Buenos días. ¿Cuál es su nombre, por favor?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">It's Rubén.</span><span class="es">Es Rubén.</span></span></div>
  <div class="dl"><span class="who">Assistant</span><span class="says"><span class="en">And what's your last name?</span><span class="es">¿Y su apellido?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en" data-say="Castillo. C, A, S, T, I, double L, O.">Castillo. C-A-S-T-I-L-L-O.</span><span class="es">Castillo. Ce, a, ese…</span></span></div>
  <div class="dl"><span class="who">Assistant</span><span class="says"><span class="en">Thanks. What's your cell-phone number?</span><span class="es">Gracias. ¿Cuál es su número de celular?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en" data-say="It's five, five, oh, two... one, four, seven, eight.">It's 5502-1478.</span><span class="es">Es el 5502-1478.</span></span></div>
  <div class="dl"><span class="who">Assistant</span><span class="says"><span class="en">Sorry, could you say that again, please?</span><span class="es">Perdón, ¿podría repetirlo, por favor?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en">Five, five, oh, two, one, four, seven, eight.</span><span class="es">Cinco, cinco, cero, dos…</span></span></div>
  <div class="dl"><span class="who">Assistant</span><span class="says"><span class="en">Great. Do you have an e-mail address?</span><span class="es">Muy bien. ¿Tiene correo electrónico?</span></span></div>
  <div class="dl"><span class="who">Rubén</span><span class="says"><span class="en" data-say="Yes, it's ruben underscore two four, at, mail dot com.">Yes, it's ruben_24@mail.com.</span><span class="es">Sí, es ruben_24@mail.com.</span></span></div>
</div>
<button class="sayall" type="button" data-dlg="dlg-u1-datos">Escuchar toda la conversación</button>`
});

/* ---------- 1D Deletrear (1A ej. 5, 1D ej. 4) ---------- */
U.pages.push({
  id: 'u1-alfabeto', lesson: '1D', skill: 'Habla', title: 'Deletrear: <i>How do you spell that?</i>',
  html: `
<p class="lead">El libro te pide deletrear en 1A (SB p.4, ejercicio 5: <i>M-E-I-K-O</i>), en 1D (SB p.10, ejercicio 4: <i>M-C-R-E-A</i>) y en Communication practice 1A (<i>How do you spell it?</i>). Para hacerlo necesitas el nombre de cada letra en inglés, que suena muy distinto que en español.</p>
<div class="vgrid letters">
  <div class="vcard"><span class="big en noicon" data-say="A">A</span><span class="ph">éi</span></div>
  <div class="vcard"><span class="big en noicon" data-say="B">B</span><span class="ph">bi</span></div>
  <div class="vcard"><span class="big en noicon" data-say="C">C</span><span class="ph">si</span></div>
  <div class="vcard"><span class="big en noicon" data-say="D">D</span><span class="ph">di</span></div>
  <div class="vcard"><span class="big en noicon" data-say="E">E</span><span class="ph">i</span></div>
  <div class="vcard"><span class="big en noicon" data-say="F">F</span><span class="ph">ef</span></div>
  <div class="vcard"><span class="big en noicon" data-say="G">G</span><span class="ph">yi</span></div>
  <div class="vcard"><span class="big en noicon" data-say="H">H</span><span class="ph">éich</span></div>
  <div class="vcard"><span class="big en noicon" data-say="I">I</span><span class="ph">ái</span></div>
  <div class="vcard"><span class="big en noicon" data-say="J">J</span><span class="ph">yéi</span></div>
  <div class="vcard"><span class="big en noicon" data-say="K">K</span><span class="ph">kéi</span></div>
  <div class="vcard"><span class="big en noicon" data-say="L">L</span><span class="ph">el</span></div>
  <div class="vcard"><span class="big en noicon" data-say="M">M</span><span class="ph">em</span></div>
  <div class="vcard"><span class="big en noicon" data-say="N">N</span><span class="ph">en</span></div>
  <div class="vcard"><span class="big en noicon" data-say="O">O</span><span class="ph">óu</span></div>
  <div class="vcard"><span class="big en noicon" data-say="P">P</span><span class="ph">pi</span></div>
  <div class="vcard"><span class="big en noicon" data-say="Q">Q</span><span class="ph">kiú</span></div>
  <div class="vcard"><span class="big en noicon" data-say="R">R</span><span class="ph">ar</span></div>
  <div class="vcard"><span class="big en noicon" data-say="S">S</span><span class="ph">es</span></div>
  <div class="vcard"><span class="big en noicon" data-say="T">T</span><span class="ph">ti</span></div>
  <div class="vcard"><span class="big en noicon" data-say="U">U</span><span class="ph">iú</span></div>
  <div class="vcard"><span class="big en noicon" data-say="V">V</span><span class="ph">vi</span></div>
  <div class="vcard"><span class="big en noicon" data-say="W">W</span><span class="ph">dábel-iu</span></div>
  <div class="vcard"><span class="big en noicon" data-say="X">X</span><span class="ph">eks</span></div>
  <div class="vcard"><span class="big en noicon" data-say="Y">Y</span><span class="ph">uái</span></div>
  <div class="vcard"><span class="big en noicon" data-say="Z">Z</span><span class="ph">zi</span></div>
</div>
<div class="note err"><div class="nt">Las letras que más confunden</div>
  <p><b>A</b> se dice "éi", <b>E</b> se dice "i" e <b>I</b> se dice "ái". <b>G</b> se dice "yi" y <b>J</b> "yéi". <b>H</b> es "éich". La <b>Z</b> en Estados Unidos es "zi" (en Reino Unido, "zed").</p>
</div>

<h3>Cómo deletrear</h3>
<ul class="ex-list">
  <li><span class="en" data-say="R, U, B, E, N">R-U-B-E-N</span><span class="es">ar, iú, bi, i, en</span></li>
  <li><span class="en" data-say="B, E, double L, A">B-E-L-L-A</span><span class="es">Las letras repetidas se dicen con <i>double</i>: bi, i, dábel el, éi</span></li>
  <li><span class="en" data-say="M, O, double R, I, S">M-O-R-R-I-S</span><span class="es">em, óu, dábel ar, ái, es</span></li>
</ul>
<div class="note tip"><div class="nt">Practica</div><p>Deletrea en voz alta tu nombre y tu apellido. Es lo que te piden en 1D (ejercicio 9) al llenar el formulario de Lost and Found.</p></div>`
});

/* ---------- Retos y verbos ---------- */
U.pages.push({
  id: 'u1-retos', lesson: 'Retos', skill: 'Personal Best', title: 'Retos y resumen de <i>be</i>',
  html: `
<p class="lead">Cada lección del libro termina con un reto Personal Best. Hazlos en voz alta o por escrito: son la prueba de que ya usas el inglés por tu cuenta.</p>
<div class="lessons">
  <div class="lesson"><span class="lc">1A</span><span class="lt"><b>Conoce a una persona famosa</b><span>Escribe la conversación: preséntate y pregúntale su nombre, de dónde es y cuántos años tiene.</span></span><span class="lp">SB p.5</span></div>
  <div class="lesson"><span class="lc">1B</span><span class="lt"><b>Caza el verbo be</b><span>Cuenta cuántas veces aparece be en el blog del libro o en la lectura de este libro web.</span></span><span class="lp">SB p.7</span></div>
  <div class="lesson"><span class="lc">1C</span><span class="lt"><b>El bolso de alguien que conoces</b><span>Di qué tiene en su bolso: <i>Her keys, her phone, and her sunglasses are in her bag.</i></span></span><span class="lp">SB p.9</span></div>
  <div class="lesson"><span class="lc">1D</span><span class="lt"><b>Cinco contactos</b><span>Escribe el correo y el teléfono de cinco personas y dilos en inglés.</span></span><span class="lp">SB p.11</span></div>
</div>

<h3>Verbo nuevo de la unidad: be</h3>
<p>En esta unidad hay un solo verbo que debes dominar. Aquí está completo:</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Sujeto</th><th>Afirmativo</th><th>Negativo</th><th>Pregunta</th></tr></thead>
  <tbody>
    <tr><td>I</td><td>I'm</td><td>I'm not</td><td>Am I…?</td></tr>
    <tr><td>you</td><td>you're</td><td>you aren't</td><td>Are you…?</td></tr>
    <tr><td>he / she / it</td><td>he's</td><td>he isn't</td><td>Is he…?</td></tr>
    <tr><td>we</td><td>we're</td><td>we aren't</td><td>Are we…?</td></tr>
    <tr><td>they</td><td>they're</td><td>they aren't</td><td>Are they…?</td></tr>
  </tbody>
</table></div>
<div class="note rev"><div class="nt">Otros verbos que ya aparecen</div><p>En los textos verás <i>live, love, like, play, speak, learn</i>. No te preocupes: se estudian en la Unidad 2 con el presente simple.</p></div>`
});

/* ---------- Práctica 1: gramática ---------- */
U.pages.push({
  id: 'u1-practica-1', lesson: 'Práctica', skill: 'Gramática', title: 'Práctica 1: be, posesivos y \'s',
  html: `<p class="lead">Ejercicios propios con lo que aprendiste. Si fallas, lee la explicación y vuelve a intentarlo.</p><div data-sets></div>`,
  sets: [
    { title: 'A. El verbo be: afirmativo', note: 'Elige am, is o are.', items: [
      { id: 'u1-g01', k: 'mc', q: 'I ___ Guatemalan.', o: ['am', 'is', 'are'], a: 'am', why: 'Con I siempre va am.' },
      { id: 'u1-g02', k: 'mc', q: 'She ___ a teacher.', o: ['am', 'is', 'are'], a: 'is', why: 'Con he, she e it va is.' },
      { id: 'u1-g03', k: 'mc', q: 'My parents ___ in Antigua this week.', o: ['am', 'is', 'are'], a: 'are', why: 'My parents = they, y con they va are.' },
      { id: 'u1-g04', k: 'mc', q: 'It ___ nice to meet you.', o: ['am', 'is', 'are'], a: 'is', why: 'Con it va is.' },
      { id: 'u1-g05', k: 'mc', q: 'We ___ in the same class.', o: ['am', 'is', 'are'], a: 'are', why: 'Con we va are.' },
      { id: 'u1-g06', k: 'mc', q: 'You ___ my best friend.', o: ['am', 'is', 'are'], a: 'are', why: 'Con you va are, sea singular o plural.' }
    ]},
    { title: 'B. Negativo, preguntas y respuestas cortas', items: [
      { id: 'u1-g07', k: 'write', instr: 'Escribe la oración en negativo:', q: '"I am American."', a: ["I'm not American", 'I am not American'], why: 'Con I solo existe I\'m not (o I am not).' },
      { id: 'u1-g08', k: 'write', instr: 'Escribe la oración en negativo:', q: '"He is a doctor."', a: ["He's not a doctor", "He isn't a doctor", 'He is not a doctor'], show: "He isn't a doctor.", why: 'El not va después de is: he\'s not o he isn\'t.' },
      { id: 'u1-g09', k: 'write', instr: 'Escribe la oración en negativo:', q: '"They are at home."', a: ["They're not at home", "They aren't at home", 'They are not at home'], show: "They aren't at home.", why: 'They are not → they\'re not o they aren\'t.' },
      { id: 'u1-g10', k: 'mc', instr: '¿Cuál es la pregunta correcta para "¿Eres de México?"', o: ['Are you from Mexico?', 'You are from Mexico?', 'Is you from Mexico?'], a: 'Are you from Mexico?', why: 'En las preguntas, el verbo be va antes del sujeto. Y con you va are.' },
      { id: 'u1-g11', k: 'write', instr: 'Responde con una respuesta corta afirmativa:', q: 'Is she a nurse? (Sí)', a: ['Yes, she is'], show: 'Yes, she is.', why: 'En la respuesta corta afirmativa no se usa contracción: Yes, she is (no "Yes, she\'s").' },
      { id: 'u1-g12', k: 'write', instr: 'Responde con una respuesta corta negativa:', q: 'Are they from Peru? (No)', a: ["No, they're not", "No, they aren't", 'No, they are not'], show: "No, they aren't.", why: 'En la negativa sí se puede usar contracción.' },
      { id: 'u1-g13', k: 'mc', instr: 'How old are you?', o: ['I have 25 years.', "I'm 25.", "I'm 25 years."], a: "I'm 25.", why: 'La edad se dice con be. Si agregas years, también va old: I\'m 25 years old.' }
    ]},
    { title: 'C. Adjetivos posesivos', note: 'Recuerda: depende del dueño.', items: [
      { id: 'u1-g14', k: 'mc', q: 'This is Carlos. ___ car is red.', o: ['His', 'Her', 'Its'], a: 'His', why: 'El dueño es Carlos (él): his.' },
      { id: 'u1-g15', k: 'mc', q: 'Ana and ___ brother are from Cobán.', o: ['his', 'her', 'their'], a: 'her', why: 'El dueño es Ana (ella): her, aunque el hermano sea hombre.' },
      { id: 'u1-g16', k: 'mc', q: 'We live in Guatemala. ___ house is small.', o: ['My', 'Our', 'Their'], a: 'Our', why: 'We → our.' },
      { id: 'u1-g17', k: 'mc', q: 'Look at the cat! ___ toy is under the table.', o: ["It's", 'Its', 'His'], a: 'Its', why: 'Para una cosa o animal: its, sin apóstrofo. It\'s significa it is.' },
      { id: 'u1-g18', k: 'mc', q: "They're from Italy. ___ names are Marco and Lucia.", o: ["They're", 'Their', 'They'], a: 'Their', why: 'Their = su, de ellos. They\'re = they are.' }
    ]},
    { title: 'D. El posesivo \'s', items: [
      { id: 'u1-g19', k: 'write', instr: 'Reescribe usando \'s:', q: '"the phone of my sister"', a: ["my sister's phone"], why: 'Dueño + \'s + cosa.' },
      { id: 'u1-g20', k: 'write', instr: 'Reescribe usando \' o \'s:', q: '"the car of my parents"', a: ["my parents' car"], why: 'Parents termina en -s, así que solo se agrega el apóstrofo.' },
      { id: 'u1-g21', k: 'write', instr: 'Reescribe usando \' o \'s:', q: '"the toys of the children"', a: ["the children's toys"], why: 'Children es un plural irregular (no termina en -s): se agrega \'s.' },
      { id: 'u1-g22', k: 'mc', instr: 'En "Juan\'s here", la \'s significa…', o: ['is', 'posesivo (de Juan)'], a: 'is', why: 'Después viene here (un lugar), no una cosa: Juan\'s here = Juan is here.' }
    ]}
  ]
});

/* ---------- Práctica 2: vocabulario y comunicación ---------- */
U.pages.push({
  id: 'u1-practica-2', lesson: 'Práctica', skill: 'Vocabulario', title: 'Práctica 2: vocabulario, números y datos',
  html: `<p class="lead">Vocabulario de la unidad y ejercicios para escuchar. Usa los botones de audio; si vas muy rápido, prueba "Más lento".</p><div data-sets></div>`,
  sets: [
    { title: 'A. Países y nacionalidades', items: [
      { id: 'u1-v01', k: 'blank', q: "I'm from Italy. I'm ___.", a: ['Italian'], why: 'Italy → Italian (con mayúscula).' },
      { id: 'u1-v02', k: 'blank', q: "She's from Japan. She's ___.", a: ['Japanese'], why: 'Japan → Japanese.' },
      { id: 'u1-v03', k: 'blank', q: "He's from Germany. He's ___.", a: ['German'], why: 'Germany → German.' },
      { id: 'u1-v04', k: 'blank', q: "We're from Spain. We're ___.", a: ['Spanish'], why: 'Spain → Spanish.' },
      { id: 'u1-v05', k: 'blank', q: "They're from ___. They're Brazilian.", a: ['Brazil'], why: 'Después de from va el país: Brazil.' },
      { id: 'u1-v06', k: 'mc', instr: '¿Cuál está bien escrita?', o: ["I'm guatemalan.", "I'm Guatemalan.", "I'm from Guatemalan."], a: "I'm Guatemalan.", why: 'Las nacionalidades van con mayúscula, y después de from va el país.' }
    ]},
    { title: 'B. Números', items: [
      { id: 'u1-v07', k: 'write', instr: 'Escribe el número en palabras:', q: '47', a: ['forty-seven'], why: 'forty (sin u) + seven, con guion.' },
      { id: 'u1-v08', k: 'write', instr: 'Escribe el número en palabras:', q: '256', a: ['two hundred and fifty-six', 'two hundred fifty-six'], why: 'two hundred (sin -s) + and + fifty-six.' },
      { id: 'u1-v09', k: 'listen', instr: 'Escucha: ¿13 o 30? Escribe el número con cifras.', say: 'thirteen', a: ['13', 'thirteen'], why: 'thir-TEEN, con la fuerza al final, es 13.' },
      { id: 'u1-v10', k: 'listen', instr: 'Escucha y escribe el número con cifras.', say: 'seventy-eight', a: ['78', 'seventy-eight'], why: 'seventy-eight = 78.' },
      { id: 'u1-v11', k: 'listen', instr: 'Escucha y escribe el número con cifras.', say: 'three hundred and sixty-four', a: ['364', 'three hundred and sixty-four', 'three hundred sixty-four'], why: 'three hundred and sixty-four = 364.' }
    ]},
    { title: 'C. Objetos personales', items: [
      { id: 'u1-v12', k: 'write', instr: 'Traduce al inglés:', q: 'billetera', a: ['wallet', 'a wallet'], why: 'billetera = wallet.' },
      { id: 'u1-v13', k: 'write', instr: 'Traduce al inglés:', q: 'lentes de sol', a: ['sunglasses'], why: 'lentes de sol = sunglasses (siempre en plural).' },
      { id: 'u1-v14', k: 'write', instr: 'Traduce al inglés:', q: 'llave', a: ['key', 'a key'], why: 'llave = key.' },
      { id: 'u1-v15', k: 'write', instr: 'Traduce al inglés:', q: 'paraguas', a: ['umbrella', 'an umbrella'], why: 'paraguas = umbrella.' },
      { id: 'u1-v16', k: 'mc', instr: 'El plural de watch es…', o: ['watchs', 'watches', "watch's"], a: 'watches', why: 'Termina en ch: se agrega -es.' }
    ]},
    { title: 'D. Datos personales y deletreo', items: [
      { id: 'u1-v17', k: 'listen', instr: 'Escucha cómo se deletrea un nombre y escríbelo.', say: 'M, A, R, T, A', a: ['Marta'], why: 'em, éi, ar, ti, éi = MARTA.' },
      { id: 'u1-v18', k: 'listen', instr: 'Escucha el número de teléfono y escríbelo con cifras.', say: 'five, five, oh, two... one, four, seven, eight', a: ['55021478', '5502 1478', '5502-1478'], show: '5502-1478', why: 'oh = 0.' },
      { id: 'u1-v19', k: 'mc', instr: 'Para pedir educadamente que te repitan algo, dices…', o: ['Sorry, could you say that again, please?', 'Say again!', 'What?'], a: 'Sorry, could you say that again, please?', why: 'Sorry + could you + please es la forma educada.' },
      { id: 'u1-v20', k: 'mc', instr: '"What\'s your last name?" pregunta por tu…', o: ['nombre', 'apellido', 'dirección'], a: 'apellido', why: 'last name = apellido; first name = nombre.' },
      { id: 'u1-v21', k: 'mc', instr: 'En un correo electrónico, "@" se dice…', o: ['at', 'dot', 'underscore'], a: 'at', why: '@ = at, . = dot, _ = underscore.' }
    ]}
  ]
});

/* ---------- Como en tu eWorkbook: 1A ---------- */
U.pages.push({
 "id": "u1-ewb-1a",
 "lesson": "eWorkbook",
 "skill": "1A · Language",
 "title": "Como en tu eWorkbook: 1A",
 "html": "<p class=\"lead\">Las mismas actividades de tu plataforma (<i>Level 1 eWorkbook</i>, Unit 1), en el mismo orden y con el mismo tipo de respuesta, pero con oraciones nuevas. Cada actividad dice tu nota en la plataforma (primer intento / último) para que sepas dónde reforzar.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: el verbo be",
   "note": "Como en la plataforma: elige la forma correcta. Tu nota en la plataforma: 100% / 88%.",
   "items": [
    {
     "id": "u1-ew001",
     "k": "mc",
     "q": "I ___ from Antigua.",
     "o": [
      "am",
      "is",
      "are"
     ],
     "a": "am",
     "why": "I → am."
    },
    {
     "id": "u1-ew002",
     "k": "mc",
     "q": "My brother ___ a doctor.",
     "o": [
      "am",
      "is",
      "are"
     ],
     "a": "is",
     "why": "He (my brother) → is."
    },
    {
     "id": "u1-ew003",
     "k": "mc",
     "q": "___ they your friends?",
     "o": [
      "Am",
      "Is",
      "Are"
     ],
     "a": "Are",
     "why": "they → Are."
    },
    {
     "id": "u1-ew004",
     "k": "mc",
     "q": "We ___ at school today. It's Sunday.",
     "o": [
      "am not",
      "isn't",
      "aren't"
     ],
     "a": "aren't",
     "why": "we → aren't."
    },
    {
     "id": "u1-ew005",
     "k": "mc",
     "q": "You ___ my teacher.",
     "o": [
      "am",
      "is",
      "are"
     ],
     "a": "are",
     "why": "you → are."
    },
    {
     "id": "u1-ew006",
     "k": "mc",
     "q": "___ he Mexican?",
     "o": [
      "Am",
      "Is",
      "Are"
     ],
     "a": "Is",
     "why": "he → Is."
    },
    {
     "id": "u1-ew007",
     "k": "mc",
     "q": "I ___ tired.",
     "o": [
      "'m not",
      "isn't",
      "aren't"
     ],
     "a": "'m not",
     "why": "I → 'm not."
    },
    {
     "id": "u1-ew008",
     "k": "mc",
     "q": "It ___ a nice day.",
     "o": [
      "am",
      "is",
      "are"
     ],
     "a": "is",
     "why": "it → is."
    }
   ]
  },
  {
   "title": "2 · Grammar: completa con be",
   "note": "Como en la plataforma: escribe la forma correcta de be. Tu nota en la plataforma: 75% / 63%.",
   "items": [
    {
     "id": "u1-ew009",
     "k": "blank",
     "q": "\"Where's Ana?\" \"I don't know. She ___ here.\"",
     "a": [
      "isn't",
      "'s not",
      "is not"
     ],
     "show": "isn't",
     "why": "Negativo: isn't."
    },
    {
     "id": "u1-ew010",
     "k": "blank",
     "q": "\"Are you twenty-five?\" \"No, I ___ thirty.\"",
     "a": [
      "'m",
      "am"
     ],
     "show": "'m",
     "why": "I → 'm / am."
    },
    {
     "id": "u1-ew011",
     "k": "blank",
     "q": "My grandparents ___ in Cobán this week.",
     "a": [
      "are",
      "'re"
     ],
     "show": "are",
     "why": "they → are."
    },
    {
     "id": "u1-ew012",
     "k": "blank",
     "q": "\"Is Luis your cousin?\" \"No. He ___ my brother.\"",
     "a": [
      "'s",
      "is"
     ],
     "show": "'s",
     "why": "he → 's / is."
    },
    {
     "id": "u1-ew013",
     "k": "blank",
     "q": "\"Where are the kids?\" \"They ___ at home. They're at the park.\"",
     "a": [
      "aren't",
      "'re not",
      "are not"
     ],
     "show": "aren't",
     "why": "Negativo: aren't."
    },
    {
     "id": "u1-ew014",
     "k": "blank",
     "q": "\"___ we late?\" \"No, we're early.\"",
     "a": [
      "Are"
     ],
     "why": "Pregunta con we: Are…?"
    },
    {
     "id": "u1-ew015",
     "k": "blank",
     "q": "You ___ a student. You're a teacher!",
     "a": [
      "aren't",
      "'re not",
      "are not"
     ],
     "show": "aren't",
     "why": "Negativo: aren't."
    },
    {
     "id": "u1-ew016",
     "k": "blank",
     "q": "\"___ she Guatemalan?\" \"No, she's Mexican.\"",
     "a": [
      "Is"
     ],
     "why": "Pregunta con she: Is…?"
    }
   ]
  },
  {
   "title": "3 · Pronunciation: las contracciones",
   "note": "En la plataforma subrayas las contracciones y grabas tu voz. Aquí escucha, escribe la contracción y repite. Tu nota en la plataforma: 100% / 100%.",
   "items": [
    {
     "id": "u1-ew017",
     "k": "blank",
     "say": "No, I'm twenty.",
     "q": "\"Are you nineteen?\" \"No, ___ twenty.\" (I am)",
     "a": [
      "I'm"
     ],
     "why": "I am → I'm."
    },
    {
     "id": "u1-ew018",
     "k": "blank",
     "say": "He's at work.",
     "q": "\"Where's Pedro?\" \"___ at work.\" (He is)",
     "a": [
      "He's"
     ],
     "why": "He is → He's."
    },
    {
     "id": "u1-ew019",
     "k": "blank",
     "say": "We're in the same class.",
     "q": "___ in the same class. (We are)",
     "a": [
      "We're"
     ],
     "why": "We are → We're."
    },
    {
     "id": "u1-ew020",
     "k": "blank",
     "say": "She's a nurse.",
     "q": "Rosa is my aunt. ___ a nurse. (She is)",
     "a": [
      "She's"
     ],
     "why": "She is → She's."
    },
    {
     "id": "u1-ew021",
     "k": "blank",
     "say": "They're my friends.",
     "q": "___ my friends. (They are)",
     "a": [
      "They're"
     ],
     "why": "They are → They're."
    },
    {
     "id": "u1-ew022",
     "k": "blank",
     "say": "You're Ana's brother.",
     "q": "I know you. ___ Ana's brother. (You are)",
     "a": [
      "You're"
     ],
     "why": "You are → You're."
    },
    {
     "id": "u1-ew023",
     "k": "blank",
     "say": "No, it's Japanese.",
     "q": "\"Is your car American?\" \"No, ___ Japanese.\" (it is)",
     "a": [
      "it's"
     ],
     "why": "it is → it's."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: números",
   "note": "Como en la plataforma: escribe el número en palabras o en cifras. Tu nota en la plataforma: 70% / 60%.",
   "items": [
    {
     "id": "u1-ew024",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "64",
     "a": [
      "sixty-four",
      "sixty four"
     ],
     "show": "sixty-four.",
     "why": "sixty-four."
    },
    {
     "id": "u1-ew025",
     "k": "write",
     "instr": "Escríbelo con cifras:",
     "q": "thirty-eight",
     "a": [
      "38"
     ],
     "show": "38.",
     "why": "38."
    },
    {
     "id": "u1-ew026",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "3,000",
     "a": [
      "three thousand"
     ],
     "show": "three thousand.",
     "why": "three thousand."
    },
    {
     "id": "u1-ew027",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "17",
     "a": [
      "seventeen"
     ],
     "show": "seventeen.",
     "why": "seventeen."
    },
    {
     "id": "u1-ew028",
     "k": "write",
     "instr": "Escríbelo con cifras:",
     "q": "five hundred and twenty",
     "a": [
      "520"
     ],
     "show": "520.",
     "why": "520."
    },
    {
     "id": "u1-ew029",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "909",
     "a": [
      "nine hundred and nine",
      "nine hundred nine"
     ],
     "show": "nine hundred and nine.",
     "why": "nine hundred and nine."
    },
    {
     "id": "u1-ew030",
     "k": "write",
     "instr": "Escríbelo con cifras:",
     "q": "seventy-three",
     "a": [
      "73"
     ],
     "show": "73.",
     "why": "73."
    },
    {
     "id": "u1-ew031",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "11",
     "a": [
      "eleven"
     ],
     "show": "eleven.",
     "why": "eleven."
    },
    {
     "id": "u1-ew032",
     "k": "write",
     "instr": "Escríbelo en palabras:",
     "q": "1,000",
     "a": [
      "one thousand",
      "a thousand"
     ],
     "show": "one thousand.",
     "why": "one thousand."
    },
    {
     "id": "u1-ew033",
     "k": "write",
     "instr": "Escríbelo con cifras:",
     "q": "fourteen",
     "a": [
      "14"
     ],
     "show": "14.",
     "why": "14."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: país y nacionalidad",
   "note": "En la plataforma unes banderas con nacionalidades. Aquí une cada país con su nacionalidad. Tu nota en la plataforma: 100% / -.",
   "items": [
    {
     "id": "u1-ew034",
     "k": "match",
     "pairs": [
      [
       "Mexico",
       "Mexican"
      ],
      [
       "Japan",
       "Japanese"
      ],
      [
       "Germany",
       "German"
      ]
     ],
     "why": "-an, -ese, irregular."
    },
    {
     "id": "u1-ew035",
     "k": "match",
     "pairs": [
      [
       "Brazil",
       "Brazilian"
      ],
      [
       "Poland",
       "Polish"
      ],
      [
       "Egypt",
       "Egyptian"
      ]
     ],
     "why": "-ian, -ish."
    }
   ]
  },
  {
   "title": "6 · Vocabulary: completa",
   "note": "Como en la plataforma: escribe el país o la nacionalidad. Tu nota en la plataforma: 80% / 90%.",
   "items": [
    {
     "id": "u1-ew036",
     "k": "blank",
     "q": "My uncle is from Mexico. He's ___.",
     "a": [
      "Mexican"
     ],
     "why": "Mexico → Mexican."
    },
    {
     "id": "u1-ew037",
     "k": "blank",
     "q": "Our neighbor is from ___. She's Japanese.",
     "a": [
      "Japan"
     ],
     "why": "Japanese → Japan."
    },
    {
     "id": "u1-ew038",
     "k": "blank",
     "q": "I'm from Brazil. I'm ___.",
     "a": [
      "Brazilian"
     ],
     "why": "Brazil → Brazilian."
    },
    {
     "id": "u1-ew039",
     "k": "blank",
     "q": "Her teacher is from ___. He's German.",
     "a": [
      "Germany"
     ],
     "why": "German → Germany."
    },
    {
     "id": "u1-ew040",
     "k": "blank",
     "q": "Ana is from Spain. She's ___.",
     "a": [
      "Spanish"
     ],
     "why": "Spain → Spanish."
    },
    {
     "id": "u1-ew041",
     "k": "blank",
     "q": "My friend is from the U.K. He's ___.",
     "a": [
      "British"
     ],
     "why": "the U.K. → British."
    },
    {
     "id": "u1-ew042",
     "k": "blank",
     "q": "They're ___. They're from China.",
     "a": [
      "Chinese"
     ],
     "why": "China → Chinese."
    },
    {
     "id": "u1-ew043",
     "k": "blank",
     "q": "We're from Canada. We're ___.",
     "a": [
      "Canadian"
     ],
     "why": "Canada → Canadian."
    },
    {
     "id": "u1-ew044",
     "k": "blank",
     "q": "Paolo is ___. He's from Italy.",
     "a": [
      "Italian"
     ],
     "why": "Italy → Italian."
    },
    {
     "id": "u1-ew045",
     "k": "blank",
     "q": "Amir is from ___. He's Egyptian.",
     "a": [
      "Egypt"
     ],
     "why": "Egyptian → Egypt."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 1B ---------- */
U.pages.push({
 "id": "u1-ewb-1b",
 "lesson": "eWorkbook",
 "skill": "1B · Skills",
 "title": "Como en tu eWorkbook: 1B",
 "html": "<p class=\"lead\">Diego escribe un blog sobre su viaje. Antes de leer, mira el título y los encabezados.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">My trip with the soccer team</div>\n  <p><span class=\"en\" data-n=\"1\">Hi! I'm Diego, and I'm from Guatemala. I (1) ___ a student, but I'm also in a soccer team for young people. Right now, I'm on a trip with my team. We're in Mexico City for a big tournament!</span><span class=\"en\" data-n=\"2\">DAY 1: These are my friends from the team. They (2) ___ very funny! Carlos (3) ___ seventeen, and Mario is eighteen. Our hotel (4) ___ near a big park, and it's very nice.</span><span class=\"en\" data-n=\"3\">DAY 2: Our coach's name is Mr. Ramos. He (5) ___ from Mexico, but he lives in Guatemala. He (6) ___ very tall, but he's a great coach.</span><span class=\"en\" data-n=\"4\">DAY 3: Today (7) ___ our first game. I'm a little nervous! \"(8) ___ you ready for the game?\" We are!</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: ¿qué tipo de texto es?",
   "note": "Como en la plataforma: mira el título y los encabezados, y elige la mejor descripción. Tu nota en la plataforma: 100% / 100%.",
   "items": [
    {
     "id": "u1-ew046",
     "k": "mc",
     "q": "What is the text?",
     "o": [
      "a blog about a trip with a team",
      "a story about a famous soccer player",
      "an e-mail to a teacher"
     ],
     "a": "a blog about a trip with a team",
     "why": "El título y los días (DAY 1, DAY 2…) lo dicen."
    }
   ]
  },
  {
   "title": "2 · Reading: completa con be",
   "note": "Como en la plataforma: escribe la forma correcta de be en los espacios (1)–(8). Tu nota en la plataforma: 100% / 83%.",
   "items": [
    {
     "id": "u1-ew047",
     "k": "blank",
     "q": "(1) I ___ a student.",
     "a": [
      "am",
      "'m"
     ],
     "show": "am",
     "why": "I → am."
    },
    {
     "id": "u1-ew048",
     "k": "blank",
     "q": "(2) They ___ very funny!",
     "a": [
      "are",
      "'re"
     ],
     "show": "are",
     "why": "they → are."
    },
    {
     "id": "u1-ew049",
     "k": "blank",
     "q": "(3) Carlos ___ seventeen.",
     "a": [
      "is",
      "'s"
     ],
     "show": "is",
     "why": "he → is."
    },
    {
     "id": "u1-ew050",
     "k": "blank",
     "q": "(4) Our hotel ___ near a big park.",
     "a": [
      "is",
      "'s"
     ],
     "show": "is",
     "why": "it → is."
    },
    {
     "id": "u1-ew051",
     "k": "blank",
     "q": "(5) He ___ from Mexico.",
     "a": [
      "is",
      "'s"
     ],
     "show": "is",
     "why": "he → is."
    },
    {
     "id": "u1-ew052",
     "k": "blank",
     "q": "(6) He ___ very tall, but he's a great coach.",
     "a": [
      "isn't",
      "'s not",
      "is not"
     ],
     "show": "isn't",
     "why": "but → negativo: isn't."
    },
    {
     "id": "u1-ew053",
     "k": "blank",
     "q": "(7) Today ___ our first game.",
     "a": [
      "is",
      "'s"
     ],
     "show": "is",
     "why": "it → is."
    },
    {
     "id": "u1-ew054",
     "k": "blank",
     "q": "(8) \"___ you ready for the game?\"",
     "a": [
      "Are"
     ],
     "why": "Pregunta con you: Are…?"
    }
   ]
  },
  {
   "title": "3 · Reading: ¿verdadero, falso o no lo dice?",
   "note": "Como en la plataforma: lee otra vez y elige. Tu nota en la plataforma: 50% / 63%.",
   "items": [
    {
     "id": "u1-ew055",
     "k": "mc",
     "keepOrder": true,
     "q": "Diego is from Mexico.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "False",
     "why": "Es de Guatemala."
    },
    {
     "id": "u1-ew056",
     "k": "mc",
     "keepOrder": true,
     "q": "Diego is on a trip with his team.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "True",
     "why": "\"I'm on a trip with my team.\""
    },
    {
     "id": "u1-ew057",
     "k": "mc",
     "keepOrder": true,
     "q": "Carlos is Diego's brother.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "False",
     "why": "Es su amigo del equipo."
    },
    {
     "id": "u1-ew058",
     "k": "mc",
     "keepOrder": true,
     "q": "Mario is eighteen.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "True",
     "why": "\"Mario is eighteen.\""
    },
    {
     "id": "u1-ew059",
     "k": "mc",
     "keepOrder": true,
     "q": "The hotel is expensive.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "Doesn't say",
     "why": "No lo dice."
    },
    {
     "id": "u1-ew060",
     "k": "mc",
     "keepOrder": true,
     "q": "Mr. Ramos is Guatemalan.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "False",
     "why": "Es de México."
    },
    {
     "id": "u1-ew061",
     "k": "mc",
     "keepOrder": true,
     "q": "Mr. Ramos is very tall.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "False",
     "why": "\"He isn't very tall.\""
    },
    {
     "id": "u1-ew062",
     "k": "mc",
     "keepOrder": true,
     "q": "Diego's team wins the first game.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "Doesn't say",
     "why": "No lo dice."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 1C ---------- */
U.pages.push({
 "id": "u1-ewb-1c",
 "lesson": "eWorkbook",
 "skill": "1C · Language",
 "title": "Como en tu eWorkbook: 1C",
 "html": "<p class=\"lead\">Los posesivos, el acento de la oración y los objetos personales, como en tu plataforma.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Grammar: elige la opción correcta",
   "note": "Como en la plataforma: elige el posesivo correcto. Tu nota en la plataforma: 75% / 50%.",
   "items": [
    {
     "id": "u1-ew063",
     "k": "mc",
     "q": "My brother and I love ___ grandmother.",
     "o": [
      "our",
      "his",
      "their"
     ],
     "a": "our",
     "why": "my brother and I = we → our."
    },
    {
     "id": "u1-ew064",
     "k": "mc",
     "q": "\"What's your ___ name?\" \"His name's Pablo.\"",
     "o": [
      "brother's",
      "brothers",
      "brothers'"
     ],
     "a": "brother's",
     "why": "Un hermano: brother's."
    },
    {
     "id": "u1-ew065",
     "k": "mc",
     "q": "\"Is this ___ pen?\" \"Yes, thanks. It's mine.\"",
     "o": [
      "your",
      "my",
      "her"
     ],
     "a": "your",
     "why": "Le preguntas a la otra persona: your."
    },
    {
     "id": "u1-ew066",
     "k": "mc",
     "q": "I like ___ new car. It's beautiful!",
     "o": [
      "Rosa's",
      "Rosas",
      "Rosas'"
     ],
     "a": "Rosa's",
     "why": "El carro de Rosa: Rosa's."
    },
    {
     "id": "u1-ew067",
     "k": "mc",
     "q": "\"Where does Ana live?\" \"___ house is over there.\"",
     "o": [
      "Her",
      "His",
      "Its"
     ],
     "a": "Her",
     "why": "Ana → her."
    },
    {
     "id": "u1-ew068",
     "k": "mc",
     "q": "\"Are the boys at home?\" \"No. Their ___ car isn't here.\"",
     "o": [
      "parents'",
      "parent's",
      "parents"
     ],
     "a": "parents'",
     "why": "Dos padres: parents'."
    },
    {
     "id": "u1-ew069",
     "k": "mc",
     "q": "I have a cat. ___ name is Luna.",
     "o": [
      "Its",
      "Their",
      "My"
     ],
     "a": "Its",
     "why": "Un animal: its."
    },
    {
     "id": "u1-ew070",
     "k": "mc",
     "q": "This store sells ___ clothes.",
     "o": [
      "children's",
      "childrens",
      "childrens'"
     ],
     "a": "children's",
     "why": "children es plural irregular: children's."
    }
   ]
  },
  {
   "title": "2 · Grammar: los posesivos",
   "note": "Como en la plataforma: completa el texto de Sofía con my, your, his, her, its, our o their. Tu nota en la plataforma: 25% / 38%.",
   "items": [
    {
     "id": "u1-ew071",
     "k": "blank",
     "q": "I'm Sofía, and this is a photo of ___ family.",
     "a": [
      "my"
     ],
     "why": "I → my."
    },
    {
     "id": "u1-ew072",
     "k": "blank",
     "q": "This is my brother. ___ name's Tomás.",
     "a": [
      "His"
     ],
     "why": "my brother → his."
    },
    {
     "id": "u1-ew073",
     "k": "blank",
     "q": "And these are ___ grandparents. (de mi hermano y mío)",
     "a": [
      "our"
     ],
     "why": "my brother and I → our."
    },
    {
     "id": "u1-ew074",
     "k": "blank",
     "q": "___ house is in Xela. (de los abuelos)",
     "a": [
      "Their"
     ],
     "why": "my grandparents → their."
    },
    {
     "id": "u1-ew075",
     "k": "blank",
     "q": "This is my mom. ___ job is very interesting.",
     "a": [
      "Her"
     ],
     "why": "my mom → her."
    },
    {
     "id": "u1-ew076",
     "k": "blank",
     "q": "My dad loves ___ car.",
     "a": [
      "his"
     ],
     "why": "my dad → his."
    },
    {
     "id": "u1-ew077",
     "k": "blank",
     "q": "We have a dog, too. ___ name is Toby.",
     "a": [
      "Its"
     ],
     "why": "un perro → its."
    },
    {
     "id": "u1-ew078",
     "k": "blank",
     "q": "What about you? What's ___ family like?",
     "a": [
      "your"
     ],
     "why": "you → your."
    }
   ]
  },
  {
   "title": "3 · Pronunciation: las palabras con acento",
   "note": "En la plataforma subrayas las palabras con acento. Aquí escucha y elige las palabras que llevan acento. Después repite. Tu nota en la plataforma: 15% / -.",
   "items": [
    {
     "id": "u1-ew079",
     "k": "mc",
     "say": "Is the phone in his bag?",
     "q": "Is the phone in his bag?",
     "o": [
      "phone · bag",
      "is · the",
      "in · his"
     ],
     "a": "phone · bag",
     "why": "Los sustantivos llevan acento."
    },
    {
     "id": "u1-ew080",
     "k": "mc",
     "say": "These are your keys.",
     "q": "These are your keys.",
     "o": [
      "these · keys",
      "are · your",
      "your · are"
     ],
     "a": "these · keys",
     "why": "these y keys."
    },
    {
     "id": "u1-ew081",
     "k": "mc",
     "say": "My wallet is on the table.",
     "q": "My wallet is on the table.",
     "o": [
      "wallet · table",
      "my · is",
      "on · the"
     ],
     "a": "wallet · table",
     "why": "Los sustantivos."
    },
    {
     "id": "u1-ew082",
     "k": "mc",
     "say": "Is that her umbrella?",
     "q": "Is that her umbrella?",
     "o": [
      "that · umbrella",
      "is · her",
      "her · is"
     ],
     "a": "that · umbrella",
     "why": "that y umbrella."
    },
    {
     "id": "u1-ew083",
     "k": "mc",
     "say": "Their car is new.",
     "q": "Their car is new.",
     "o": [
      "car · new",
      "their · is",
      "is · their"
     ],
     "a": "car · new",
     "why": "Sustantivo y adjetivo."
    },
    {
     "id": "u1-ew084",
     "k": "mc",
     "say": "Where are my glasses?",
     "q": "Where are my glasses?",
     "o": [
      "where · glasses",
      "are · my",
      "my · are"
     ],
     "a": "where · glasses",
     "why": "where y glasses."
    }
   ]
  },
  {
   "title": "4 · Vocabulary: ¿qué objeto es?",
   "note": "Como en la plataforma: une cada definición con el objeto. Tu nota en la plataforma: 100% / 100%.",
   "items": [
    {
     "id": "u1-ew085",
     "k": "match",
     "pairs": [
      [
       "You use these to see better.",
       "glasses"
      ],
      [
       "You use this to open a door.",
       "key"
      ],
      [
       "You put your money and cards in this.",
       "wallet"
      ]
     ],
     "why": "glasses, key, wallet."
    },
    {
     "id": "u1-ew086",
     "k": "match",
     "pairs": [
      [
       "You use this when it rains.",
       "umbrella"
      ],
      [
       "You look at this to know the time.",
       "watch"
      ],
      [
       "You put this on a letter.",
       "stamp"
      ]
     ],
     "why": "umbrella, watch, stamp."
    }
   ]
  },
  {
   "title": "5 · Vocabulary: completa las palabras",
   "note": "Como en la plataforma: ya tienes el principio; escribe el resto. Tu nota en la plataforma: 100% / 100%.",
   "items": [
    {
     "id": "u1-ew087",
     "k": "blank",
     "q": "I have a ph___ of my grandparents on my desk.",
     "a": [
      "oto",
      "photo"
     ],
     "show": "photo",
     "why": "photo = foto."
    },
    {
     "id": "u1-ew088",
     "k": "blank",
     "q": "I need a st___ for this letter.",
     "a": [
      "amp",
      "stamp"
     ],
     "show": "stamp",
     "why": "stamp = estampilla."
    },
    {
     "id": "u1-ew089",
     "k": "blank",
     "q": "It's dark. Where's my fl___?",
     "a": [
      "ashlight",
      "flashlight"
     ],
     "show": "flashlight",
     "why": "flashlight = linterna."
    },
    {
     "id": "u1-ew090",
     "k": "blank",
     "q": "My name and photo are on my id___ card.",
     "a": [
      "entity",
      "identity"
     ],
     "show": "identity",
     "why": "identity card."
    },
    {
     "id": "u1-ew091",
     "k": "blank",
     "q": "Don't eat c___ before dinner!",
     "a": [
      "andy",
      "candy"
     ],
     "show": "candy",
     "why": "candy = dulces."
    },
    {
     "id": "u1-ew092",
     "k": "blank",
     "q": "I can't see the board without my gl___.",
     "a": [
      "asses",
      "glasses"
     ],
     "show": "glasses",
     "why": "glasses = lentes."
    },
    {
     "id": "u1-ew093",
     "k": "blank",
     "q": "It's cold. Where are my gl___?",
     "a": [
      "oves",
      "gloves"
     ],
     "show": "gloves",
     "why": "gloves = guantes."
    },
    {
     "id": "u1-ew094",
     "k": "blank",
     "q": "Look at your hair in the m___.",
     "a": [
      "irror",
      "mirror"
     ],
     "show": "mirror",
     "why": "mirror = espejo."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: 1D ---------- */
U.pages.push({
 "id": "u1-ewb-1d",
 "lesson": "eWorkbook",
 "skill": "1D · Skills",
 "title": "Como en tu eWorkbook: 1D",
 "html": "<p class=\"lead\">Ana quiere inscribirse en una escuela de inglés. La recepcionista le pide sus datos.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Speaking: ¿dónde está Ana?",
   "note": "Como en la plataforma: escucha la conversación y elige la oración correcta. Tu nota en la plataforma: 100% / 0%.",
   "audio": {
    "label": "At Lago English School",
    "say": [
     "Good morning. Welcome to Lago English School. Can I help you?",
     "Yes, I'd like to take an English class, please.",
     "Sure. What's your first name?",
     "Ana.",
     "And what's your last name?",
     "Ixcot. I, X, C, O, T.",
     "Sorry, can you say that again, please?",
     "Yes. I, X, C, O, T.",
     "Thank you. Do you have an e-mail address?",
     "Yes, it's ana dot ixcot at mail dot com.",
     "And what's your phone number?",
     "It's five, five, two, one, three, eight, four, seven.",
     "What's your address?",
     "It's twenty-seven Rosas Street.",
     "How do you spell Rosas?",
     "R, O, S, A, S.",
     "And what's your zip code?",
     "It's zero, one, zero, one, zero.",
     "Thank you, Ana. Welcome to Lago English School!"
    ]
   },
   "items": [
    {
     "id": "u1-ew095",
     "k": "mc",
     "q": "Which sentence is correct?",
     "o": [
      "Ana is at a school.",
      "Ana is at a hotel.",
      "Ana is on the phone."
     ],
     "a": "Ana is at a school.",
     "why": "\"Welcome to Lago English School.\""
    }
   ]
  },
  {
   "title": "2 · Speaking: las preguntas",
   "note": "Como en la plataforma: escucha otra vez y completa las preguntas. Tu nota en la plataforma: 17% / 50%.",
   "items": [
    {
     "id": "u1-ew096",
     "k": "blank",
     "q": "What's your f___ name?",
     "a": [
      "irst",
      "first"
     ],
     "show": "first",
     "why": "first name = nombre."
    },
    {
     "id": "u1-ew097",
     "k": "blank",
     "q": "And what's your l___ name?",
     "a": [
      "ast",
      "last"
     ],
     "show": "last",
     "why": "last name = apellido."
    },
    {
     "id": "u1-ew098",
     "k": "blank",
     "q": "Do you have an e-m___ address?",
     "a": [
      "ail",
      "mail"
     ],
     "show": "mail",
     "why": "e-mail address."
    },
    {
     "id": "u1-ew099",
     "k": "blank",
     "q": "What's your ph___ number?",
     "a": [
      "one",
      "phone"
     ],
     "show": "phone",
     "why": "phone number."
    },
    {
     "id": "u1-ew100",
     "k": "blank",
     "q": "What's your a___?",
     "a": [
      "ddress",
      "address"
     ],
     "show": "address",
     "why": "address = dirección."
    },
    {
     "id": "u1-ew101",
     "k": "blank",
     "q": "And what's your z___ code?",
     "a": [
      "ip",
      "zip"
     ],
     "show": "zip",
     "why": "zip code = código postal."
    }
   ]
  },
  {
   "title": "3 · Speaking: el formulario",
   "note": "Como en la plataforma: escucha otra vez y completa el formulario de Ana. Tu nota en la plataforma: 57% / -.",
   "items": [
    {
     "id": "u1-ew102",
     "k": "blank",
     "q": "First name: ___",
     "a": [
      "Ana"
     ],
     "why": "Ana."
    },
    {
     "id": "u1-ew103",
     "k": "blank",
     "q": "Last name: ___",
     "a": [
      "Ixcot"
     ],
     "why": "I-X-C-O-T."
    },
    {
     "id": "u1-ew104",
     "k": "blank",
     "q": "E-mail: ___@mail.com",
     "a": [
      "ana.ixcot",
      "anaixcot"
     ],
     "show": "ana.ixcot",
     "why": "ana dot ixcot."
    },
    {
     "id": "u1-ew105",
     "k": "blank",
     "q": "Phone number: ___",
     "a": [
      "5521-3847",
      "55213847",
      "5521 3847"
     ],
     "show": "5521-3847",
     "why": "five, five, two, one, three, eight, four, seven."
    },
    {
     "id": "u1-ew106",
     "k": "blank",
     "q": "Address: ___ Rosas Street",
     "a": [
      "27",
      "twenty-seven"
     ],
     "show": "27",
     "why": "twenty-seven."
    },
    {
     "id": "u1-ew107",
     "k": "blank",
     "q": "Zip code: ___",
     "a": [
      "01010"
     ],
     "why": "zero, one, zero, one, zero."
    }
   ]
  },
  {
   "title": "4 · Speaking: ¿pide aclaración?",
   "note": "Como en la plataforma: ¿la recepcionista pide aclaración en cada dato? Escucha otra vez. Tu nota en la plataforma: 86% / -.",
   "items": [
    {
     "id": "u1-ew108",
     "k": "mc",
     "keepOrder": true,
     "q": "first name",
     "o": [
      "She asks Ana to repeat.",
      "She asks \"How do you spell that?\"",
      "She doesn't ask."
     ],
     "a": "She doesn't ask.",
     "why": "Solo dice \"Ana\" y sigue."
    },
    {
     "id": "u1-ew109",
     "k": "mc",
     "keepOrder": true,
     "q": "last name",
     "o": [
      "She asks Ana to repeat.",
      "She asks \"How do you spell that?\"",
      "She doesn't ask."
     ],
     "a": "She asks Ana to repeat.",
     "why": "\"Sorry, can you say that again, please?\""
    },
    {
     "id": "u1-ew110",
     "k": "mc",
     "keepOrder": true,
     "q": "e-mail address",
     "o": [
      "She asks Ana to repeat.",
      "She asks \"How do you spell that?\"",
      "She doesn't ask."
     ],
     "a": "She doesn't ask.",
     "why": "No pide aclaración."
    },
    {
     "id": "u1-ew111",
     "k": "mc",
     "keepOrder": true,
     "q": "phone number",
     "o": [
      "She asks Ana to repeat.",
      "She asks \"How do you spell that?\"",
      "She doesn't ask."
     ],
     "a": "She doesn't ask.",
     "why": "No pide aclaración."
    },
    {
     "id": "u1-ew112",
     "k": "mc",
     "keepOrder": true,
     "q": "address",
     "o": [
      "She asks Ana to repeat.",
      "She asks \"How do you spell that?\"",
      "She doesn't ask."
     ],
     "a": "She asks \"How do you spell that?\"",
     "why": "\"How do you spell Rosas?\""
    },
    {
     "id": "u1-ew113",
     "k": "mc",
     "keepOrder": true,
     "q": "zip code",
     "o": [
      "She asks Ana to repeat.",
      "She asks \"How do you spell that?\"",
      "She doesn't ask."
     ],
     "a": "She doesn't ask.",
     "why": "No pide aclaración."
    }
   ]
  },
  {
   "title": "5 · Speaking: corrige el formulario",
   "note": "Como en la plataforma: escucha a Marta y elige el dato correcto. Tu nota en la plataforma: 83% / -.",
   "audio": {
    "label": "Marta",
    "say": [
     "Hi. My name's Marta Pérez. M, A, R, T, A.",
     "My phone number is four, four, one, zero, two, two, nine, seven.",
     "And my address is fifteen Pine Street."
    ]
   },
   "items": [
    {
     "id": "u1-ew114",
     "k": "mc",
     "keepOrder": true,
     "q": "First name:",
     "o": [
      "Marta",
      "Maria"
     ],
     "a": "Marta",
     "why": "\"My name's Marta.\""
    },
    {
     "id": "u1-ew115",
     "k": "mc",
     "keepOrder": true,
     "q": "Phone number:",
     "o": [
      "4410-2279",
      "4410-2297"
     ],
     "a": "4410-2297",
     "why": "\"…two, two, nine, seven.\""
    },
    {
     "id": "u1-ew116",
     "k": "mc",
     "keepOrder": true,
     "q": "Address: 15 Pine ___",
     "o": [
      "Street",
      "Road"
     ],
     "a": "Street",
     "why": "\"Pine Street\"."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 1 ---------- */
U.pages.push({
 "id": "u1-ewb-rev",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 1",
 "title": "Como en tu eWorkbook: Review 1",
 "html": "<p class=\"lead\">Un podcast visita una calle muy internacional. Las dos actividades usan el mismo audio.</p>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Listening: ¿verdadero o falso?",
   "note": "Como en la plataforma: escucha y elige True o False. Tu nota en la plataforma: 88% / 88%.",
   "audio": {
    "label": "Podcast: Avenida Las Flores",
    "say": [
     "Welcome to City Walk. Today we're on Avenida Las Flores. It's a very international street.",
     "This is Kenji. He's Japanese. His store sells tea. It has one hundred and twenty kinds of tea!",
     "Next is Mrs. Olsen. She's from Sweden, and she's a baker. She has two bakeries on this street.",
     "Carlos is Mexican. He's a cook, and he has a small restaurant with twelve tables. His wife is from Colombia.",
     "Amira is Egyptian. She sells phones. She has three children.",
     "People from forty different countries live in this neighborhood."
    ]
   },
   "items": [
    {
     "id": "u1-ew117",
     "k": "mc",
     "keepOrder": true,
     "q": "Avenida Las Flores is an international street.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"a very international street\"."
    },
    {
     "id": "u1-ew118",
     "k": "mc",
     "keepOrder": true,
     "q": "Kenji is Chinese.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Es japonés."
    },
    {
     "id": "u1-ew119",
     "k": "mc",
     "keepOrder": true,
     "q": "Kenji's store sells tea.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"His store sells tea.\""
    },
    {
     "id": "u1-ew120",
     "k": "mc",
     "keepOrder": true,
     "q": "Mrs. Olsen is from Sweden.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"She's from Sweden.\""
    },
    {
     "id": "u1-ew121",
     "k": "mc",
     "keepOrder": true,
     "q": "Mrs. Olsen is a cook.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Es panadera (baker)."
    },
    {
     "id": "u1-ew122",
     "k": "mc",
     "keepOrder": true,
     "q": "Carlos's wife is Mexican.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Es de Colombia."
    },
    {
     "id": "u1-ew123",
     "k": "mc",
     "keepOrder": true,
     "q": "Amira sells phones.",
     "o": [
      "True",
      "False"
     ],
     "a": "True",
     "why": "\"She sells phones.\""
    },
    {
     "id": "u1-ew124",
     "k": "mc",
     "keepOrder": true,
     "q": "Amira has two children.",
     "o": [
      "True",
      "False"
     ],
     "a": "False",
     "why": "Tiene tres."
    }
   ]
  },
  {
   "title": "2 · Listening: los números",
   "note": "Como en la plataforma: escucha otra vez y completa con los números del cuadro. Sobran tres. Tu nota en la plataforma: 100% / 80%.",
   "bank": [
    "2",
    "3",
    "4",
    "12",
    "14",
    "30",
    "40",
    "120"
   ],
   "items": [
    {
     "id": "u1-ew125",
     "k": "drop",
     "q": "Kenji's store has ___ kinds of tea.",
     "o": [
      "2",
      "3",
      "4",
      "12",
      "14",
      "30",
      "40",
      "120"
     ],
     "a": "120",
     "why": "one hundred and twenty."
    },
    {
     "id": "u1-ew126",
     "k": "drop",
     "q": "Mrs. Olsen has ___ bakeries.",
     "o": [
      "2",
      "3",
      "4",
      "12",
      "14",
      "30",
      "40",
      "120"
     ],
     "a": "2",
     "why": "two."
    },
    {
     "id": "u1-ew127",
     "k": "drop",
     "q": "Carlos's restaurant has ___ tables.",
     "o": [
      "2",
      "3",
      "4",
      "12",
      "14",
      "30",
      "40",
      "120"
     ],
     "a": "12",
     "why": "twelve."
    },
    {
     "id": "u1-ew128",
     "k": "drop",
     "q": "Amira has ___ children.",
     "o": [
      "2",
      "3",
      "4",
      "12",
      "14",
      "30",
      "40",
      "120"
     ],
     "a": "3",
     "why": "three."
    },
    {
     "id": "u1-ew129",
     "k": "drop",
     "q": "People from ___ countries live in the neighborhood.",
     "o": [
      "2",
      "3",
      "4",
      "12",
      "14",
      "30",
      "40",
      "120"
     ],
     "a": "40",
     "why": "forty."
    }
   ]
  }
 ]
});

/* ---------- Como en tu eWorkbook: Review 1 (lectura) ---------- */
U.pages.push({
 "id": "u1-ewb-rev-r",
 "lesson": "eWorkbook",
 "skill": "Review and Practice 1",
 "title": "Como en tu eWorkbook: Review 1 (lectura)",
 "html": "<p class=\"lead\">Lucía escribe en un blog sobre su clase de inglés.</p>\n<div class=\"reading paras\">\n  <div class=\"rtitle\">Our international classroom</div>\n  <p><span class=\"en\" data-n=\"1\">My name's Lucía. I'm from Guatemala, but I'm a student in Toronto, Canada, now. My English class is very international.</span><span class=\"en\" data-n=\"2\">My teacher, Mr. Brown, is Canadian. My best friend in the class is Hana. She's from Japan. Her bag is always full of candy!</span><span class=\"en\" data-n=\"3\">Diego is from Mexico, and Ana and Pedro are Brazilian. They're brother and sister. We're all very different, but we're good friends.</span><span class=\"en\" data-n=\"4\">Our classroom is small, but it's very friendly. On my desk, there's a photo of my family and my dictionary.</span></p>\n</div>\n<div data-sets></div>",
 "sets": [
  {
   "title": "1 · Reading: las nacionalidades",
   "note": "Como en la plataforma: escribe la nacionalidad de cada persona. Tu nota en la plataforma: 0% / 0%.",
   "items": [
    {
     "id": "u1-ew130",
     "k": "blank",
     "q": "Lucía is ___.",
     "a": [
      "Guatemalan"
     ],
     "why": "Guatemala → Guatemalan."
    },
    {
     "id": "u1-ew131",
     "k": "blank",
     "q": "Mr. Brown is ___.",
     "a": [
      "Canadian"
     ],
     "why": "\"is Canadian\"."
    },
    {
     "id": "u1-ew132",
     "k": "blank",
     "q": "Hana is ___.",
     "a": [
      "Japanese"
     ],
     "why": "Japan → Japanese."
    },
    {
     "id": "u1-ew133",
     "k": "blank",
     "q": "Diego is ___.",
     "a": [
      "Mexican"
     ],
     "why": "Mexico → Mexican."
    },
    {
     "id": "u1-ew134",
     "k": "blank",
     "q": "Ana and Pedro are ___.",
     "a": [
      "Brazilian"
     ],
     "why": "\"are Brazilian\"."
    }
   ]
  },
  {
   "title": "2 · Reading: países y objetos",
   "note": "En la plataforma marcas los países y los objetos en el blog. Aquí elige los que aparecen. Tu nota en la plataforma: 80% / 80%.",
   "items": [
    {
     "id": "u1-ew135",
     "k": "check",
     "q": "Which countries are in the blog?",
     "o": [
      "Guatemala",
      "Canada",
      "Japan",
      "Spain",
      "Mexico"
     ],
     "a": [
      "Guatemala",
      "Canada",
      "Japan",
      "Mexico"
     ],
     "why": "Toronto es una ciudad; Spain no aparece."
    },
    {
     "id": "u1-ew136",
     "k": "check",
     "q": "Which personal objects are in the blog?",
     "o": [
      "bag",
      "candy",
      "umbrella",
      "photo",
      "keys"
     ],
     "a": [
      "bag",
      "candy",
      "photo"
     ],
     "why": "Párrafos 2 y 4."
    }
   ]
  },
  {
   "title": "3 · Reading: ¿verdadero, falso o no lo dice?",
   "note": "Como en la plataforma: lee otra vez y elige. Tu nota en la plataforma: 30% / -.",
   "items": [
    {
     "id": "u1-ew137",
     "k": "mc",
     "keepOrder": true,
     "q": "Lucía lives in Guatemala now.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "False",
     "why": "Vive en Toronto ahora."
    },
    {
     "id": "u1-ew138",
     "k": "mc",
     "keepOrder": true,
     "q": "Mr. Brown is from Canada.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "True",
     "why": "\"is Canadian\"."
    },
    {
     "id": "u1-ew139",
     "k": "mc",
     "keepOrder": true,
     "q": "Hana is Lucía's best friend.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "True",
     "why": "Párrafo 2."
    },
    {
     "id": "u1-ew140",
     "k": "mc",
     "keepOrder": true,
     "q": "Diego is twenty.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "Doesn't say",
     "why": "No dice su edad."
    },
    {
     "id": "u1-ew141",
     "k": "mc",
     "keepOrder": true,
     "q": "Ana and Pedro are brother and sister.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "True",
     "why": "Párrafo 3."
    },
    {
     "id": "u1-ew142",
     "k": "mc",
     "keepOrder": true,
     "q": "The classroom is very big.",
     "o": [
      "True",
      "False",
      "Doesn't say"
     ],
     "a": "False",
     "why": "\"Our classroom is small\"."
    }
   ]
  }
 ]
});

/* ---------- Ejercicios del libro ---------- */
U.pages.push({
  id: 'u1-libro', lesson: 'Libro', skill: 'Student\'s Book y Workbook', title: 'Qué ejercicios hacer en el libro',
  html: `
<p class="lead">No necesitas hacer todo. Empieza por los <b>esenciales</b>; los recomendados son para reforzar. SB = Student's Book, WB = Workbook.</p>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Dónde</th><th>Ejercicios</th><th>Qué practicas</th><th>Prioridad</th></tr></thead>
  <tbody>
    <tr><td><b>SB</b> p.4 · 1A</td><td>1, 2A, 3, 4B</td><td>países y nacionalidades; unir cada conversación con su foto</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.4–5 · 1A</td><td>5, 6</td><td>be en conversaciones de presentación</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.5 · 1A</td><td>8, 10</td><td>completar con be; números en palabras</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.76 · Grammar practice</td><td>1, 2, 3</td><td>be afirmativo, negativo, preguntas y respuestas cortas</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.92 · Vocabulary practice</td><td>Countries 1, 2 · Numbers 1, 2</td><td>nacionalidades y números</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.6–7 · 1B</td><td>3, 4, 6</td><td>leer el blog y marcar sujeto, be y complemento</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.8–9 · 1C</td><td>4, 6, 7, 9</td><td>posesivos y 's</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.77 · Grammar practice</td><td>1, 2, 3</td><td>posesivos y 's</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>SB</b> p.93 · Vocabulary practice</td><td>1, 2, 3, 4</td><td>objetos personales, plurales y su pronunciación</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>SB</b> p.10–11 · 1D</td><td>4, 5 y el cuadro Conversation builder</td><td>pedir y dar datos personales</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.122 · 1A</td><td>1, 2, 3, 5</td><td>be, números, nacionalidades</td><td><span class="prio p1">Esencial</span><span class="done">1 y 2 hechos: 8/8</span></td></tr>
    <tr><td><b>WB</b> p.123 · 1B</td><td>lectura y 1–3</td><td>leer con la estrategia de 1B</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.124 · 1C</td><td>1, 2, 3, 4</td><td>posesivos y objetos</td><td><span class="prio p1">Esencial</span></td></tr>
    <tr><td><b>WB</b> p.125 · 1D</td><td>2, 3</td><td>datos personales (con audio)</td><td><span class="prio p2">Recomendado</span></td></tr>
    <tr><td><b>WB</b> p.126–127</td><td>Review and Practice 1</td><td>repaso de la unidad con lectura y audio</td><td><span class="prio p2">Al final</span></td></tr>
  </tbody>
</table></div>

<h3>Puedes saltar por ahora</h3>
<ul>
  <li><b>Ejercicios solo de audio</b> (pistas 1.1, 1.3, 1.8…) si no tienes la plataforma digital.</li>
  <li><b>Communication practice</b> (SB p.107 y p.113): son actividades en pareja. Si estudias solo, haz las dos partes tú mismo.</li>
  <li><b>SB p.20–21</b> (Review and Practice de las unidades 1 y 2): déjalo para cuando termines la Unidad 2.</li>
</ul>`
});

/* ---------- Resumen ---------- */
U.pages.push({
  id: 'u1-resumen', lesson: 'Repaso', skill: 'Autoevaluación', title: 'Resumen y autoevaluación',
  html: `
<p class="lead">Marca lo que ya dominas. Cuando tengas casi todo marcado, pasa a la Unidad 2. Tus marcas se guardan.</p>
<div data-checklist></div>
<h3>Todo en una tabla</h3>
<div class="tbl-wrap"><table class="tbl">
  <thead><tr><th>Tema</th><th>Lo esencial</th></tr></thead>
  <tbody>
    <tr><td><b>be</b></td><td>I'm · you're · he's · she's · it's · we're · they're</td></tr>
    <tr><td><b>Negativo</b></td><td>I'm not · isn't · aren't</td></tr>
    <tr><td><b>Preguntas</b></td><td>Are you…? Is he…? → Yes, I am. / No, he isn't.</td></tr>
    <tr><td><b>Edad</b></td><td>I'm 25 (years old). Nunca "I have 25 years".</td></tr>
    <tr><td><b>Posesivos</b></td><td>my · your · his · her · its · our · their</td></tr>
    <tr><td><b>'s</b></td><td>Ana's bag · my parents' car · the children's toys</td></tr>
    <tr><td><b>Nacionalidad</b></td><td>I'm from Guatemala. I'm Guatemalan.</td></tr>
    <tr><td><b>Aclaración</b></td><td>Sorry, could you say that again, please?</td></tr>
  </tbody>
</table></div>
<h3>Lo que sigue</h3>
<p>La Unidad 2, <i>Work and play</i>, usa todo esto para hablar de trabajos, rutinas y tiempo libre con el presente simple.</p>
<button class="cta next-unit" type="button" data-goto="u2-inicio">Ir a la Unidad 2</button>`,
  checklist: [
    'Saludo, me presento y presento a otra persona.',
    'Digo mi edad con be (I\'m 25), no con have.',
    'Uso am, is y are en afirmativo, negativo y preguntas.',
    'Respondo con respuestas cortas: Yes, I am / No, I\'m not.',
    'Digo de dónde soy y mi nacionalidad, con mayúscula.',
    'Digo y escribo números del 0 al 1,000.',
    'Uso my, your, his, her, its, our y their según el dueño.',
    'Uso \'s y \' para la posesión: Juan\'s car, my parents\' car.',
    'Nombro al menos 15 objetos personales en inglés.',
    'Deletreo mi nombre con el alfabeto en inglés.',
    'Digo mi teléfono y mi correo en inglés.',
    'Pido que me repitan algo de forma educada.'
  ]
});

window.BIBLIOTECA.libro('1').units.push(U);
})();
