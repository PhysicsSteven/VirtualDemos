/* ws/center-of-mass in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/center-of-mass', {
"Setup and masses":
  "Configuración y masas",
"Mass share f":
  "Fracción de masa f",
"Center of mass x (m)":
  "Centro de masa x (m)",
"Center of mass y (m)":
  "Centro de masa y (m)",
"Unexploded x (m)":
  "Sin explotar x (m)",
"Unexploded y (m)":
  "Sin explotar y (m)",
"Walked (m)":
  "Caminado (m)",
"Boat moved (m)":
  "Movimiento del bote (m)",
"Direction (°)":
  "Dirección (°)",
"Front piece lands at x (m)":
  "La pieza delantera cae en x (m)",
"Back piece lands at x (m)":
  "La pieza trasera cae en x (m)",
"Mass weighted landing point (m)":
  "Punto de caída ponderado por masa (m)",
"Unexploded landing point (m)":
  "Punto de caída sin explotar (m)",
"With calculus":
  "Con cálculo",
"Center of Mass | VirtualDemos":
  "Centro de masa | VirtualDemos",
"Center of Mass":
  "Centro de masa",
"<strong>Setups in the demo:</strong> “Masses on a plate”; “Exploding firework”; “Walking on a boat”.":
  "<strong>Configuraciones en la demo:</strong> “Masas sobre una placa”; “Cohete de fuegos artificiales que explota”; “Caminar sobre un bote”.",
"<strong>“Masses on a plate”:</strong> up to four masses on a {#} m × {#} m plate. Drag a mass to move it (or select it with the keys {#} to {#} and move it with the arrow keys in {#} m steps), add or remove masses, and set the selected mass. The readouts give each mass and its position, the total mass and the center of mass.":
  "<strong>“Masas sobre una placa”:</strong> hasta cuatro masas sobre una placa de {#} m × {#} m. Arrastra una masa para moverla (o selecciónala con las teclas {#} a {#} y muévela con las flechas en pasos de {#} m), agrega o quita masas, y fija la masa seleccionada. Las lecturas dan cada masa y su posición, la masa total y el centro de masa.",
"<strong>Exploding firework:</strong> a firework launched at {#} m/s and {#}° splits into two pieces at the top of its flight. Set the front piece’s share of the mass, the speed the explosion gives the pieces apart and the direction the front piece is thrown. Launch pauses and resumes the flight; Reset goes back to the launch. The readouts give the time, the center of mass of the pieces, where the unexploded firework would be, and where each piece lands.":
  "<strong>Cohete de fuegos artificiales que explota:</strong> un cohete lanzado a {#} m/s y {#}° se divide en dos piezas en la cima de su vuelo. Fija la fracción de la masa de la pieza delantera, la rapidez con que la explosión separa las piezas y la dirección en que se lanza la pieza delantera. Lanzar pausa y reanuda el vuelo; Reiniciar regresa al lanzamiento. Las lecturas dan el tiempo, el centro de masa de las piezas, dónde estaría el cohete sin explotar y dónde cae cada pieza.",
"<strong>“Walking on a boat”:</strong> a person walks from the back of a {#} m boat to the front at {#} m/s relative to the boat. Set the person’s and the boat’s masses; Walk starts and pauses the walk. The readouts give how far the person has walked, how far the boat has moved and the center of mass of person and boat; a post on the dock is a fixed reference.":
  "<strong>“Caminar sobre un bote”:</strong> una persona camina de la parte trasera de un bote de {#} m a la delantera a {#} m/s respecto al bote. Fija las masas de la persona y del bote; Caminar inicia y pausa la caminata. Las lecturas dan cuánto ha caminado la persona, cuánto se ha movido el bote y el centro de masa de la persona y el bote; un poste en el muelle es una referencia fija.",
"Record reading stores the current setup’s readouts, including the mass share \\(f\\): the share of the total mass in mass {#} (plate, with two masses), in the front piece (firework) or in the person (boat). Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.":
  "Registrar lectura guarda las lecturas de la configuración actual, incluida la fracción de masa \\(f\\): la parte de la masa total en la masa {#} (placa, con dos masas), en la pieza delantera (cohete) o en la persona (bote). Exportar a la hoja envía las lecturas a la tabla de Datos de abajo; Borrar inicia una serie nueva, que va a una nueva copia de la tabla.",
"Blind hides the center of mass marker, its coordinates and the predicted boat shift, and in the firework also the unexploded path, the Unexploded range and the Mass weighted landing point. The firework can be recorded with Blind on; the plate and the boat cannot.":
  "A ciegas oculta el marcador del centro de masa, sus coordenadas y el corrimiento previsto del bote, y en el cohete de fuegos artificiales también la trayectoria sin explotar, el Alcance sin explotar y el Punto de caída ponderado por la masa. El cohete se puede registrar con A ciegas activado; la placa y el bote no.",
"Point masses on a massless plate. The firework is a point mass with no air resistance and \\(g = 9.81\\ \\text{m/s}^2\\); the explosion gives the two pieces equal and opposite momentum changes. A piece stops where it lands.":
  "Masas puntuales sobre una placa sin masa. El cohete es una masa puntual sin resistencia del aire y \\(g = 9.81\\ \\text{m/s}^2\\); la explosión da a las dos piezas cambios de momento iguales y opuestos. Una pieza se detiene donde cae.",
"The boat floats with no water drag, so no horizontal force acts on the person and boat together.":
  "El bote flota sin arrastre del agua, así que ninguna fuerza horizontal actúa sobre la persona y el bote juntos.",
"Locate the center of mass of a set of masses, show that the center of mass of a firework keeps to its parabola after the firework explodes, and use the center of mass to predict how far a boat moves when someone walks along it.":
  "Ubica el centro de masa de un conjunto de masas, muestra que el centro de masa de un cohete de fuegos artificiales sigue su parábola después de que el cohete explota, y usa el centro de masa para predecir cuánto se mueve un bote cuando alguien camina sobre él.",
"The center of mass of point masses \\(m_i\\) at positions \\(x_i\\) is the mass weighted average position (§{#}),":
  "El centro de masa de masas puntuales \\(m_i\\) en las posiciones \\(x_i\\) es la posición promedio ponderada por masa (§{#}),",
"\\[x_\\text{cm} = \\frac{\\sum m_i x_i}{M}, \\qquad M = \\sum m_i,\\]":
  "\\[x_\\text{cm} = \\frac{\\sum m_i x_i}{M}, \\qquad M = \\sum m_i,\\]",
"and the same for \\(y\\). For two masses on a line, with \\(f = m_2/M\\) the share of the mass in mass {#},":
  "y lo mismo para \\(y\\). Para dos masas sobre una recta, con \\(f = m_2/M\\) la fracción de la masa en la masa {#},",
"\\[x_\\text{cm} = x_1 + f\\,(x_2 - x_1),\\]":
  "\\[x_\\text{cm} = x_1 + f\\,(x_2 - x_1),\\]",
"so the center of mass sits the fraction \\(f\\) of the way from mass {#} to mass {#}.":
  "así que el centro de masa está a la fracción \\(f\\) del camino de la masa {#} a la masa {#}.",
"The center of mass of a system moves as if all the mass were there and all the external forces acted on it: \\(M\\vec a_\\text{cm} = \\vec F_\\text{ext}\\). Forces between parts of the system, such as an explosion, cancel in pairs and cannot change its motion. A firework’s pieces therefore have a center of mass that keeps following the unexploded firework’s parabola, until the ground pushes on one of them. On a boat with no water drag there is no external horizontal force, so the center of mass of person and boat stays where it was. If the person, of mass \\(m\\), walks a length \\(L\\) along a boat of mass \\(M_\\text{b}\\), the boat moves":
  "El centro de masa de un sistema se mueve como si toda la masa estuviera ahí y todas las fuerzas externas actuaran sobre él: \\(M\\vec a_\\text{cm} = \\vec F_\\text{ext}\\). Las fuerzas entre partes del sistema, como una explosión, se cancelan por pares y no pueden cambiar su movimiento. Por lo tanto, las piezas de un cohete tienen un centro de masa que sigue la parábola del cohete sin explotar, hasta que el suelo empuja a una de ellas. En un bote sin arrastre del agua no hay fuerza horizontal externa, así que el centro de masa de la persona y el bote se queda donde estaba. Si la persona, de masa \\(m\\), camina una longitud \\(L\\) a lo largo de un bote de masa \\(M_\\text{b}\\), el bote se mueve",
"\\[\\Delta x_\\text{boat} = -\\frac{m}{m + M_\\text{b}}\\,L = -fL.\\]":
  "\\[\\Delta x_\\text{boat} = -\\frac{m}{m + M_\\text{b}}\\,L = -fL.\\]",
"A {#} kg mass sits at \\(x = 0.20\\) m and a {#} kg mass at \\(x = 0.80\\) m. Where is the center of mass? Is it nearer the heavier mass or the lighter one?":
  "Una masa de {#} kg está en \\(x = 0.20\\) m y una masa de {#} kg en \\(x = 0.80\\) m. ¿Dónde está el centro de masa? ¿Está más cerca de la masa más pesada o de la más ligera?",
"A firework splits into two equal pieces at the top of its flight, and the explosion throws them apart horizontally. Predict how the two landing points compare with where the unexploded firework would have landed.":
  "Un cohete se divide en dos piezas iguales en la cima de su vuelo, y la explosión las separa horizontalmente. Predice cómo se comparan los dos puntos de caída con el lugar donde habría caído el cohete sin explotar.",
"A {#} kg person walks {#} m along a {#} kg boat floating at rest, with no water drag. Which way does the boat move while the person walks, and about how far? And when the person stops at the end of the walk, does the boat stop at the same moment, keep drifting for a while or drift back?":
  "Una persona de {#} kg camina {#} m a lo largo de un bote de {#} kg que flota en reposo, sin arrastre del agua. ¿Hacia dónde se mueve el bote mientras la persona camina, y aproximadamente cuánto? Y cuando la persona se detiene al final del recorrido, ¿el bote se detiene en el mismo instante, sigue a la deriva un rato o regresa?",
"There is no hazard in the simulation. In a real lab, keep loaded plates on a stable support. Fireworks are for licensed operators only; do not stand up and walk about in a small boat.":
  "No hay riesgos en la simulación. En un laboratorio real, mantén las placas cargadas sobre un soporte estable. Los fuegos artificiales son solo para operadores autorizados; no te pongas de pie ni camines en un bote pequeño.",
"<strong>Two masses on the plate.</strong> Press the <strong>“Masses on a plate”</strong> setup. Use two masses only: the plate opens with three, so click the picture, press {#} to select mass {#} and press <strong>Remove the selected mass</strong>. Select a mass with the key {#} or {#}, move it by dragging or with the arrow keys ({#} m a press), and set it with the <strong>Selected mass</strong> slider; the Readouts give each mass and its position. Put mass {#}, of {#} kg, at ({#}, {#}) m and mass {#} at ({#}, {#}) m. For mass {#} of {#}, {#}, {#}, {#} and {#} kg, press <strong>Record reading</strong> under Readings, then <strong>Export to worksheet</strong> and <strong>Clear</strong>.":
  "<strong>Dos masas sobre la placa.</strong> Pulsa la configuración <strong>“Masas sobre una placa”</strong>. Usa solo dos masas: la placa se abre con tres, así que haz clic en la imagen, pulsa {#} para seleccionar la masa {#} y pulsa <strong>Quitar la masa seleccionada</strong>. Selecciona una masa con la tecla {#} o {#}, muévela arrastrando o con las teclas de flecha ({#} m por pulsación) y fíjala con el control deslizante <strong>Masa seleccionada</strong>; las Lecturas en pantalla dan cada masa y su posición. Pon la masa {#}, de {#} kg, en ({#}, {#}) m y la masa {#} en ({#}, {#}) m. Para la masa {#} de {#}, {#}, {#}, {#} y {#} kg, pulsa <strong>Registrar lectura</strong> bajo Lecturas, luego <strong>Exportar a la hoja</strong> y <strong>Borrar</strong>.",
"<strong>Firework thrown apart horizontally.</strong> Press the <strong>“Exploding firework”</strong> setup and tick <strong>Blind: hide predictions and answers</strong> (Lab fold), so the demo does not show the landing point you will work out. Set <strong>Mass of the front piece, fraction of the total</strong> to {#}, <strong>Speed the explosion gives the pieces apart</strong> to {#} m/s and <strong>Direction the front piece is thrown</strong> to {#}° (horizontal), and press ×½ above the picture. Press <strong>Launch</strong>; the button becomes Pause. Each time the <strong>Time</strong> readout nears {#}, {#}, {#} and {#} s, press <strong>Pause</strong>, press <strong>Record reading</strong> (it stores the <strong>Time</strong>, <strong>Center of mass of the pieces</strong> and <strong>Unexploded firework would be at</strong> readouts), then press <strong>Launch</strong> to resume. When both pieces are down, copy the <strong>Front piece lands at</strong> and <strong>Back piece lands at</strong> readouts into the Landing points table and work out the mass weighted landing point from them. Then untick Blind, copy the <strong>Unexploded range</strong> readout and check your value against the <strong>Mass weighted landing point</strong> readout. Press <strong>Export to worksheet</strong> and <strong>Clear</strong>.":
  "<strong>Cohete lanzado y separado horizontalmente.</strong> Pulsa la configuración <strong>“Cohete de fuegos artificiales que explota”</strong> y marca <strong>A ciegas: ocultar predicciones y respuestas</strong> (sección Laboratorio), para que la demostración no muestre el punto de caída que vas a calcular. Fija <strong>Masa de la pieza delantera, fracción del total</strong> en {#}, <strong>Rapidez que la explosión da a las piezas al separarlas</strong> en {#} m/s y <strong>Dirección en que se lanza la pieza delantera</strong> en {#}° (horizontal), y pulsa ×½ sobre la imagen. Pulsa <strong>Lanzar</strong>; el botón se convierte en Pausa. Cada vez que la lectura de <strong>Tiempo</strong> se acerque a {#}, {#}, {#} y {#} s, pulsa <strong>Pausa</strong>, pulsa <strong>Registrar lectura</strong> (guarda las lecturas <strong>Tiempo</strong>, <strong>Centro de masa de las piezas</strong> y <strong>El cohete sin explotar estaría en</strong>), y luego pulsa <strong>Lanzar</strong> para continuar. Cuando las dos piezas hayan caído, copia las lecturas <strong>La pieza delantera cae en</strong> y <strong>La pieza trasera cae en</strong> en la tabla de Puntos de caída y calcula con ellas el punto de caída ponderado por la masa. Luego desmarca A ciegas, copia la lectura <strong>Alcance sin explotar</strong> y compara tu valor con la lectura <strong>Punto de caída ponderado por la masa</strong>. Pulsa <strong>Exportar a la hoja</strong> y <strong>Borrar</strong>.",
"<strong>Firework thrown apart at an angle.</strong> Press <strong>Reset</strong>, tick Blind again, keep the share and the speed, set the direction to {#}° and repeat. Include readings between the moment the first piece lands and the moment the second does.":
  "<strong>Cohete lanzado y separado en ángulo.</strong> Pulsa <strong>Reiniciar</strong>, marca A ciegas otra vez, conserva la fracción y la rapidez, fija la dirección en {#}° y repite. Incluye lecturas entre el momento en que cae la primera pieza y el momento en que cae la segunda.",
"<strong>Walking on a boat.</strong> Press the <strong>“Walking on a boat”</strong> setup and set the <strong>Person’s mass</strong> slider to {#} kg. For each boat mass of {#}, {#}, {#} and {#} kg, set the <strong>Boat’s mass</strong> slider, press <strong>Walk</strong> and wait until the walk stops (<strong>Person walked along the boat</strong> stops changing), then press <strong>Record reading</strong>. Export the four readings. In the {#} kg walk, keep an eye on the <strong>Boat has moved</strong> readout at the moment the person stops; write what it does, with your {#} kg reading, in your answer to Question {#}.":
  "<strong>Caminar sobre un bote.</strong> Pulsa la configuración <strong>“Caminar sobre un bote”</strong> y fija el control deslizante <strong>Masa de la persona</strong> en {#} kg. Para cada masa de bote de {#}, {#}, {#} y {#} kg, fija el control deslizante <strong>Masa del bote</strong>, pulsa <strong>Caminar</strong> y espera a que termine la caminata (<strong>La persona caminó a lo largo del bote</strong> deja de cambiar), luego pulsa <strong>Registrar lectura</strong>. Exporta las cuatro lecturas. En la caminata con {#} kg, observa la lectura <strong>El bote se ha movido</strong> en el momento en que la persona se detiene; anota qué hace, junto con tu lectura de {#} kg, en tu respuesta a la pregunta {#}.",
"<strong>Using the virtual apparatus.</strong> Blind must be off to record the plate and the boat; the firework records with Blind on. Send each part to the worksheet before clearing, so each part gets its own copy of the Data table.":
  "<strong>Uso del aparato virtual.</strong> A ciegas debe estar desactivado para registrar la placa y el bote; el cohete se registra con A ciegas activado. Envía cada parte a la hoja antes de borrar, para que cada parte tenga su propia copia de la tabla de Datos.",
"<span>B</span>Setup and masses":
  "<span>B</span>Configuración y masas",
"<span>C</span>Mass share \\(f\\)":
  "<span>C</span>Fracción de masa \\(f\\)",
"<span>D</span>Time \\(t\\) (s)":
  "<span>D</span>Tiempo \\(t\\) (s)",
"<span>E</span>Center of mass \\(x\\) (m)":
  "<span>E</span>Centro de masa \\(x\\) (m)",
"<span>F</span>Center of mass \\(y\\) (m)":
  "<span>F</span>Centro de masa \\(y\\) (m)",
"<span>G</span>Unexploded \\(x\\) (m)":
  "<span>G</span>Sin explotar \\(x\\) (m)",
"<span>H</span>Unexploded \\(y\\) (m)":
  "<span>H</span>Sin explotar \\(y\\) (m)",
"<span>I</span>Walked (m)":
  "<span>I</span>Caminado (m)",
"<span>J</span>Boat moved (m)":
  "<span>J</span>Movimiento del bote (m)",
"Setup and masses, row {#}":
  "Configuración y masas, fila {#}",
"Mass share f, row {#}":
  "Fracción de masa f, fila {#}",
"Center of mass x (m), row {#}":
  "Centro de masa x (m), fila {#}",
"Center of mass y (m), row {#}":
  "Centro de masa y (m), fila {#}",
"Unexploded x (m), row {#}":
  "Sin explotar x (m), fila {#}",
"Unexploded y (m), row {#}":
  "Sin explotar y (m), fila {#}",
"Walked (m), row {#}":
  "Caminado (m), fila {#}",
"Boat moved (m), row {#}":
  "Movimiento del bote (m), fila {#}",
"Keep the plate, the two firework runs and the boat in separate copies of the table.":
  "Mantén la placa, las dos corridas del cohete y el bote en copias separadas de la tabla.",
"Landing points":
  "Puntos de caída",
"<span>A</span>Direction (°)":
  "<span>A</span>Dirección (°)",
"<span>B</span>Front piece lands at \\(x\\) (m)":
  "<span>B</span>La pieza delantera cae en \\(x\\) (m)",
"<span>C</span>Back piece lands at \\(x\\) (m)":
  "<span>C</span>La pieza trasera cae en \\(x\\) (m)",
"<span>D</span>Mass weighted landing point (m)":
  "<span>D</span>Punto de caída ponderado por masa (m)",
"<span>E</span>Unexploded landing point (m)":
  "<span>E</span>Punto de caída sin explotar (m)",
"Front piece lands at x (m), row {#}":
  "La pieza delantera cae en x (m), fila {#}",
"Back piece lands at x (m), row {#}":
  "La pieza trasera cae en x (m), fila {#}",
"Mass weighted landing point (m), row {#}":
  "Punto de caída ponderado por masa (m), fila {#}",
"Unexploded landing point (m), row {#}":
  "Punto de caída sin explotar (m), fila {#}",
"Graph the center of mass \\(x\\) against the mass share \\(f\\) for the plate and fit a line. Explain the slope and the intercept using the positions of the two masses. What happened to the center of mass \\(y\\), and why?":
  "Grafica el centro de masa \\(x\\) en función de la fracción de masa \\(f\\) para la placa y ajusta una recta. Explica la pendiente y la ordenada al origen usando las posiciones de las dos masas. ¿Qué le pasó al centro de masa \\(y\\), y por qué?",
"For the horizontal firework, compare the center of mass of the pieces with the unexploded firework at each time. Work out the mass weighted landing point of the pieces from your Landing points table (check it against the <strong>Mass weighted landing point</strong> readout) and compare it with the unexploded landing point.":
  "Para el cohete horizontal, compara el centro de masa de las piezas con el del cohete sin explotar en cada instante. Calcula el punto de caída de las piezas ponderado por la masa a partir de tu tabla Puntos de caída (compruébalo con la lectura <strong>Punto de caída ponderado por la masa</strong>) y compáralo con el punto de caída sin explotar.",
"For the firework thrown at {#}°, find when the center of mass first leaves the unexploded parabola. What external force acts then that did not act before? Compare the mass weighted landing point with the unexploded landing point.":
  "Para el cohete separado a {#}°, encuentra cuándo deja por primera vez el centro de masa la parábola sin explotar. ¿Qué fuerza externa actúa entonces que no actuaba antes? Compara el punto de caída ponderado por masa con el punto de caída sin explotar.",
"Graph how far the boat moved against the person’s mass share \\(f\\) and fit a line. Use the slope to find how far the person walked along the boat, and compare with the boat’s length.":
  "Grafica cuánto se movió el bote en función de la fracción de masa \\(f\\) de la persona y ajusta una recta. Usa la pendiente para encontrar cuánto caminó la persona a lo largo del bote, y compáralo con la longitud del bote.",
"How far did the {#} kg boat move, and what did it do when the person stopped? Check both against your answer to Before the lab {#}, then use the center of mass of person and boat, and their total momentum, to explain them. A person on a frictionless frozen pond throws a ball to the east: what happens to the person, and where is the center of mass of person and ball afterwards?":
  "¿Cuánto se movió el bote de {#} kg y qué hizo cuando la persona se detuvo? Compara ambas cosas con tu respuesta a Antes del laboratorio {#} y luego usa el centro de masa de la persona y el bote, y su cantidad de movimiento total, para explicarlas. Una persona sobre un estanque congelado sin fricción lanza una pelota hacia el este: ¿qué le pasa a la persona y dónde queda después el centro de masa de la persona y la pelota?",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"Mass positions on the plate are set to {#} m and the masses to {#} kg; the demo gives positions to {#} m. Estimate how far a {#} m error in placing mass {#} moves the center of mass for your smallest and largest \\(f\\). For the firework, your readings are at the moments you paused; explain why that does not matter for the comparison in Analysis {#}. On a real boat, water drag would act while the boat moves: say how that would change the boat’s final position.":
  "Las posiciones de las masas sobre la placa se fijan con precisión de {#} m y las masas de {#} kg; la demo da las posiciones con precisión de {#} m. Estima cuánto mueve el centro de masa un error de {#} m al colocar la masa {#} para tu \\(f\\) más pequeña y la más grande. Para el cohete, tus lecturas son en los momentos en que pausaste; explica por qué eso no importa para la comparación del Análisis {#}. En un bote real, el arrastre del agua actuaría mientras el bote se mueve: di cómo cambiaría eso la posición final del bote.",
"For courses that use calculus. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que usan cálculo. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"Differentiate \\(Mx_\\text{cm} = \\sum m_ix_i\\) twice to show that \\(M\\,d^2x_\\text{cm}/dt^2 = \\sum F_{x,i}\\), and explain why the forces between the pieces drop out of the sum. With gravity the only external force on the firework, integrate \\(d^2y_\\text{cm}/dt^2 = -g\\) twice. Use your horizontal firework readings of the center of mass \\(y\\) at {#} and {#} s to find its starting height and upward velocity, then predict its \\(y\\) at {#} and {#} s and compare with your readings.":
  "Deriva dos veces \\(Mx_\\text{cm} = \\sum m_ix_i\\) para demostrar que \\(M\\,d^2x_\\text{cm}/dt^2 = \\sum F_{x,i}\\), y explica por qué las fuerzas entre las piezas se cancelan en la suma. Con la gravedad como única fuerza externa sobre el cohete pirotécnico, integra dos veces \\(d^2y_\\text{cm}/dt^2 = -g\\). Usa tus lecturas del cohete horizontal para el \\(y\\) del centro de masa en {#} y {#} s y halla su altura inicial y su velocidad hacia arriba; luego predice su \\(y\\) en {#} y {#} s y compara con tus lecturas.",
"On the boat, \\(m\\,v_\\text{person} + M_\\text{b}\\,v_\\text{boat} = 0\\) at every instant. Integrate it over the walk, using the fact that the person moves the length \\(L\\) relative to the boat (\\(\\Delta x_\\text{person} = \\Delta x_\\text{boat} + L\\)), and derive \\(\\Delta x_\\text{boat} = -fL\\). Check it against your {#} kg reading. Why does the result not depend on how fast or how unevenly the person walks?":
  "En el bote, \\(m\\,v_\\text{person} + M_\\text{b}\\,v_\\text{boat} = 0\\) en todo instante. Intégrala sobre la caminata, usando que la persona se mueve la longitud \\(L\\) respecto al bote (\\(\\Delta x_\\text{person} = \\Delta x_\\text{boat} + L\\)), y deduce \\(\\Delta x_\\text{boat} = -fL\\). Compruébalo con tu lectura de {#} kg. ¿Por qué el resultado no depende de qué tan rápido o qué tan irregularmente camine la persona?",
"A rod of length \\(L\\) has a mass per length that grows in proportion to the distance from one end: \\(\\lambda = \\lambda_0x/L\\). Use \\(x_\\text{cm} = \\int x\\,dm\\big/\\!\\int dm\\) to find its center of mass. Is it nearer the light end or the heavy end, and by how much does it differ from a uniform rod’s?":
  "Una varilla de longitud \\(L\\) tiene una masa por unidad de longitud que crece en proporción a la distancia a uno de sus extremos: \\(\\lambda = \\lambda_0x/L\\). Usa \\(x_\\text{cm} = \\int x\\,dm\\big/\\!\\int dm\\) para hallar su centro de masa. ¿Está más cerca del extremo ligero o del pesado, y en cuánto difiere del de una varilla uniforme?",
"Prelab answers, the table copies with the plate and boat graphs and fits, the firework comparisons and landing points, the boat length from your fit, and answers to the questions (and to Uncertainty and With calculus, if assigned). Identify simulated data.":
  "Respuestas del prelaboratorio, las copias de las tablas con las gráficas y ajustes de la placa y del bote, las comparaciones del cohete pirotécnico y sus puntos de caída, la longitud del bote a partir de tu ajuste, y las respuestas a las preguntas (y de Incertidumbre y Con cálculo, si se asignan). Identifica los datos simulados.",
"Net external force":
  "Fuerza externa neta",
"Distance the person walks along the boat":
  "Distancia que camina la persona a lo largo del bote",
"Total mass":
  "Masa total",
"Mass of the boat":
  "Masa del bote",
"Acceleration of the center of mass":
  "Aceleración del centro de masa",
"Mass share of mass {#}, m₂/M":
  "Fracción de masa de la masa {#}, m₂/M",
"Mass of the person":
  "Masa de la persona",
"Mass {#}":
  "Masa {#}",
"Mass of point i":
  "Masa del punto i",
"Horizontal position":
  "Posición horizontal",
"Position of mass {#}":
  "Posición de la masa {#}",
"Position of the boat":
  "Posición del bote",
"Position of the center of mass":
  "Posición del centro de masa",
"Position of point i":
  "Posición del punto i",
"Vertical position":
  "Posición vertical",
"Prelab answers, the table copies with the plate and boat graphs and fits, the firework comparisons and landing points, the boat length from your fit, the uncertainty discussion and answers to the questions. Identify simulated data.":
  "Respuestas previas al laboratorio, las copias de la tabla con las gráficas y ajustes de la placa y del bote, las comparaciones de los fuegos artificiales y los puntos de aterrizaje, la longitud del bote a partir de tu ajuste, el análisis de la incertidumbre y las respuestas a las preguntas. Identifica los datos simulados.",
"A {#} kg person walks {#} m along a {#} kg boat floating at rest. Predict which way and how far the boat moves.":
  "Una persona de {#} kg camina {#} m a lo largo de un bote de {#} kg que flota en reposo. Predice hacia dónde y cuánto se mueve el bote.",
"<strong>Two masses on the plate.</strong> Press the <strong>Masses on a plate</strong> setup. Use two masses only: the plate opens with three, so click the picture, press {#} to select mass {#} and press <strong>Remove the selected mass</strong>. Select a mass with the key {#} or {#}, move it by dragging or with the arrow keys ({#} m a press), and set it with the <strong>Selected mass</strong> slider; the Readouts give each mass and its position. Put mass {#}, of {#} kg, at ({#}, {#}) m and mass {#} at ({#}, {#}) m. For mass {#} of {#}, {#}, {#}, {#} and {#} kg, press <strong>Record reading</strong> under Readings, then <strong>Export to worksheet</strong> and <strong>Clear</strong>. Then tick <strong>Blind: hide predictions and answers</strong> (Lab fold), press <strong>Add a mass</strong>, and drag it anywhere on the plate. Predict the new center of mass from the readouts of the three masses, then untick Blind and check your prediction against the <strong>Center of mass</strong> readout.":
  "<strong>Dos masas sobre la placa.</strong> Pulsa la configuración <strong>Masas sobre una placa</strong>. Usa solo dos masas: la placa abre con tres, así que haz clic en la imagen, pulsa {#} para seleccionar la masa {#} y pulsa <strong>Quitar la masa seleccionada</strong>. Selecciona una masa con la tecla {#} o {#}, muévela arrastrando o con las flechas ({#} m por pulsación) y fíjala con el control <strong>Masa seleccionada</strong>; las Lecturas en pantalla dan cada masa y su posición. Pon la masa {#}, de {#} kg, en ({#}, {#}) m y la masa {#} en ({#}, {#}) m. Para la masa {#} de {#}, {#}, {#}, {#} y {#} kg, pulsa <strong>Registrar lectura</strong> en Lecturas, luego <strong>Exportar a la hoja</strong> y <strong>Borrar</strong>. Luego marca <strong>A ciegas: ocultar predicciones y respuestas</strong> (pliegue Laboratorio), pulsa <strong>Agregar una masa</strong> y arrástrala a cualquier lugar de la placa. Predice el nuevo centro de masa a partir de las lecturas de las tres masas, luego desmarca A ciegas y comprueba tu predicción con la lectura de <strong>Centro de masa</strong>.",
"<strong>Walking on a boat.</strong> Press the <strong>Walking on a boat</strong> setup and set the <strong>Person’s mass</strong> slider to {#} kg. For each boat mass of {#}, {#}, {#} and {#} kg, set the <strong>Boat’s mass</strong> slider, press <strong>Walk</strong> and wait until the walk stops (<strong>Person walked along the boat</strong> stops changing), then press <strong>Record reading</strong>. Export the four readings.":
  "<strong>Caminar sobre un bote.</strong> Pulsa la configuración <strong>Caminar sobre un bote</strong> y fija el control <strong>Masa de la persona</strong> en {#} kg. Para cada masa del bote de {#}, {#}, {#} y {#} kg, fija el control <strong>Masa del bote</strong>, pulsa <strong>Caminar</strong> y espera a que termine la caminata (<strong>La persona caminó a lo largo del bote</strong> deja de cambiar), y luego pulsa <strong>Registrar lectura</strong>. Exporta las cuatro lecturas.",
"A person on a frictionless frozen pond throws a ball to the east. What happens to the person, and where is the center of mass of person and ball afterwards?":
  "Una persona sobre un estanque congelado sin fricción lanza una pelota hacia el este. ¿Qué le pasa a la persona, y dónde está después el centro de masa de la persona y la pelota?",
"Prelab answers, the table copies with the plate and boat graphs and fits, the third mass prediction and check, the firework comparisons and landing points, the boat length from your fit, the uncertainty discussion and answers to the questions. Identify simulated data.":
  "Respuestas previas al laboratorio, las copias de la tabla con las gráficas y los ajustes de la placa y del bote, la predicción y la comprobación de la tercera masa, las comparaciones y los puntos de caída del cohete, la longitud del bote según tu ajuste, la discusión de la incertidumbre y las respuestas a las preguntas. Identifica los datos simulados.",
"Blind hides the center of mass marker, its coordinates and the predicted boat shift. Nothing can be recorded while Blind is on.":
  "A ciegas oculta el marcador del centro de masa, sus coordenadas y el desplazamiento predicho del bote. No se puede registrar nada mientras A ciegas está activado.",
"<strong>Firework thrown apart horizontally.</strong> Press the <strong>Exploding firework</strong> setup. Set <strong>Mass of the front piece, fraction of the total</strong> to {#}, <strong>Speed the explosion gives the pieces apart</strong> to {#} m/s and <strong>Direction the front piece is thrown</strong> to {#}° (horizontal), and press ×½ above the picture. Press <strong>Launch</strong>; the button becomes Pause. Each time the <strong>Time</strong> readout nears {#}, {#}, {#} and {#} s, press <strong>Pause</strong>, press <strong>Record reading</strong> (it stores the <strong>Time</strong>, <strong>Center of mass of the pieces</strong> and <strong>Unexploded firework would be at</strong> readouts), then press <strong>Launch</strong> to resume. When both pieces are down, copy the <strong>Front piece lands at</strong>, <strong>Back piece lands at</strong> and <strong>Unexploded range</strong> readouts into the Landing points table, then <strong>Export to worksheet</strong> and <strong>Clear</strong>.":
  "<strong>Cohete de fuegos artificiales lanzado hacia los lados horizontalmente.</strong> Pulsa la configuración <strong>Cohete de fuegos artificiales que explota</strong>. Fija <strong>Masa de la pieza delantera, fracción del total</strong> en {#}, <strong>Rapidez con que la explosión separa las piezas</strong> en {#} m/s y <strong>Dirección en que se lanza la pieza delantera</strong> en {#}° (horizontal), y pulsa ×½ sobre la imagen. Pulsa <strong>Lanzar</strong>; el botón se convierte en Pausa. Cada vez que la lectura de <strong>Tiempo</strong> se acerque a {#}, {#}, {#} y {#} s, pulsa <strong>Pausa</strong>, pulsa <strong>Registrar lectura</strong> (guarda las lecturas de <strong>Tiempo</strong>, <strong>Centro de masa de las piezas</strong> y <strong>El cohete sin explotar estaría en</strong>), y luego pulsa <strong>Lanzar</strong> para continuar. Cuando ambas piezas hayan caído, copia las lecturas de <strong>La pieza delantera cae en</strong>, <strong>La pieza trasera cae en</strong> y <strong>Alcance sin explotar</strong> a la tabla Puntos de caída, luego <strong>Exportar a la hoja</strong> y <strong>Borrar</strong>.",
"<strong>Firework thrown apart at an angle.</strong> Press <strong>Reset</strong>, keep the share and the speed, set the direction to {#}° and repeat. Include readings between the moment the first piece lands and the moment the second does.":
  "<strong>Cohete lanzado hacia los lados con un ángulo.</strong> Pulsa <strong>Reiniciar</strong>, conserva la fracción y la rapidez, fija la dirección en {#}° y repite. Incluye lecturas entre el momento en que cae la primera pieza y el momento en que cae la segunda.",
"<strong>Using the virtual apparatus.</strong> Blind must be off to record. Send each part to the worksheet before clearing, so each part gets its own copy of the Data table.":
  "<strong>Uso del aparato virtual.</strong> A ciegas debe estar desactivado para registrar. Envía cada parte a la hoja antes de borrar, para que cada parte tenga su propia copia de la tabla de datos.",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"<strong>Two masses on the plate.</strong> Use two masses only. Put mass {#}, of {#} kg, at ({#}, {#}) m and mass {#} at ({#}, {#}) m. Record the center of mass for mass {#} of {#}, {#}, {#}, {#}, {#}, {#}, {#} and {#} kg. Then add a third mass anywhere on the plate, predict the new center of mass from the readouts of the masses, and check your prediction.":
  "<strong>Dos masas sobre la placa.</strong> Usa solo dos masas. Pon la masa {#}, de {#} kg, en ({#}, {#}) m y la masa {#} en ({#}, {#}) m. Registra el centro de masa para una masa {#} de {#}, {#}, {#}, {#}, {#}, {#}, {#} y {#} kg. Luego agrega una tercera masa en cualquier lugar de la placa, predice el nuevo centro de masa a partir de las lecturas de las masas, y comprueba tu predicción.",
"<strong>Firework thrown apart horizontally.</strong> Set the front piece’s share to {#}, the explosion speed to {#} m/s and the direction to {#}° (horizontal). Launch, and record the center of mass and the unexploded firework’s position at about {#} s intervals from {#} s to {#} s, both before and after the split. Note where each piece lands.":
  "<strong>Cohete separado horizontalmente.</strong> Fija la fracción de la pieza delantera en {#}, la rapidez de la explosión en {#} m/s y la dirección en {#}° (horizontal). Lanza, y registra el centro de masa y la posición del cohete sin explotar a intervalos de unos {#} s de {#} s a {#} s, antes y después de la división. Anota dónde cae cada pieza.",
"<strong>Firework thrown apart at an angle.</strong> Keep the share and the speed, set the direction to {#}° and repeat. Include readings between the moment the first piece lands and the moment the second does.":
  "<strong>Cohete separado en ángulo.</strong> Conserva la fracción y la rapidez, fija la dirección en {#}° y repite. Incluye lecturas entre el momento en que cae la primera pieza y el momento en que cae la segunda.",
"<strong>Walking on a boat.</strong> Set the person’s mass to {#} kg. For boat masses of {#}, {#}, {#}, {#}, {#}, {#} and {#} kg, let the person walk the full length of the boat and record the readings at the end of the walk.":
  "<strong>Caminar sobre un bote.</strong> Fija la masa de la persona en {#} kg. Para masas del bote de {#}, {#}, {#}, {#}, {#}, {#} y {#} kg, deja que la persona camine todo el largo del bote y registra las lecturas al final de la caminata.",
"<strong>Using the virtual apparatus.</strong> Pause the firework to record a moment, then resume. Blind must be off to record. Send each part to the worksheet before clearing, so each part gets its own copy of the Data table.":
  "<strong>Uso del aparato virtual.</strong> Pausa el cohete para registrar un momento y luego reanuda. A ciegas debe estar desactivado para registrar. Envía cada parte a la hoja antes de borrar, para que cada parte tenga su propia copia de la tabla de Datos.",
"For the horizontal firework, compare the center of mass of the pieces with the unexploded firework at each time. Work out the mass weighted landing point of the pieces and compare it with the unexploded landing point.":
  "Para el cohete horizontal, compara el centro de masa de las piezas con el cohete sin explotar en cada tiempo. Calcula el punto de caída ponderado por masa de las piezas y compáralo con el punto de caída sin explotar.",
"Before each walk the person stood at the back of the boat, {#} m behind its center, and the boat’s center was at {#}. Work out the center of mass then and compare it with the reading at the end of the walk.":
  "Antes de cada caminata la persona estaba en la parte trasera del bote, {#} m detrás de su centro, y el centro del bote estaba en {#}. Calcula el centro de masa en ese momento y compáralo con la lectura al final de la caminata.",
"Can the center of mass of an object be at a point where there is no mass? Give an example.":
  "¿Puede el centro de masa de un objeto estar en un punto donde no hay masa? Da un ejemplo.",
"Why can the explosion not change the motion of the firework’s center of mass?":
  "¿Por qué la explosión no puede cambiar el movimiento del centro de masa del cohete?",
"After both pieces have landed, the center of mass is no longer on the parabola. Does this break the rule \\(M\\vec a_\\text{cm} = \\vec F_\\text{ext}\\)? Explain.":
  "Después de que ambas piezas cayeron, el centro de masa ya no está sobre la parábola. ¿Rompe esto la regla \\(M\\vec a_\\text{cm} = \\vec F_\\text{ext}\\)? Explica."
});
