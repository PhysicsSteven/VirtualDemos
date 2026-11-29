/* ws/projectile-drag in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/projectile-drag', {
"Shot":
  "Disparo",
"Air on/off":
  "Aire sí/no",
"Angle θ (°)":
  "Ángulo θ (°)",
"Launches n":
  "Lanzamientos n",
"Mean range R̄ (m)":
  "Alcance medio R̄ (m)",
"Standard deviation σ (m)":
  "Desviación estándar σ (m)",
"Standard error σ/√ n (m)":
  "Error estándar σ/√ n (m)",
"With calculus":
  "Con cálculo",
"Projectile Motion and Air Resistance | VirtualDemos":
  "Movimiento de proyectiles y resistencia del aire | VirtualDemos",
"Projectile Motion and Air Resistance":
  "Movimiento de proyectiles y resistencia del aire",
"<strong>Setups in the demo:</strong> “Baseball”; “Ping pong ball”; “Cannonball”; “Shot put”; “Soccer ball”; “Heavy vs light, same size”.":
  "<strong>Configuraciones en la demo:</strong> “Pelota de béisbol”; “Pelota de ping pong”; “Bala de cañón”; “Lanzamiento de bala”; “Balón de futbol”; “Pesada contra ligera, mismo tamaño”.",
"Many launches gives each shot its own angle and speed, drawn at random from normal distributions around the settings with the spreads you choose; it shows the landings, a histogram, the mean, the standard deviation (n − {#}) and the standard error. The random numbers come from a seeded generator, so the data are simulated.":
  "Muchos lanzamientos le da a cada disparo su propio ángulo y su propia rapidez, sacados al azar de distribuciones normales alrededor de los ajustes con las dispersiones que elijas; muestra los aterrizajes, un histograma, la media, la desviación estándar (n − {#}) y el error estándar. Los números aleatorios vienen de un generador con semilla, así que los datos son simulados.",
"R range, H highest point, T flight time. Settings that differ between shots are in bold. Click a shot to load its settings into the controls. Up to {#} shots; the oldest drops off.":
  "R alcance, H punto más alto, T tiempo de vuelo. Los ajustes que difieren entre disparos están en negritas. Haz clic en un disparo para cargar sus ajustes en los controles. Hasta {#} disparos; el más antiguo se descarta.",
"Drag in the view to aim, drag the arrow tip to change the speed too, and drag the hub up to raise the launcher. On the view, arrow keys change the angle,":
  "Arrastra en la vista para apuntar, arrastra la punta de la flecha para cambiar también la rapidez, y arrastra el eje hacia arriba para subir el lanzador. En la vista, las flechas cambian el ángulo,",
"the height,":
  "la altura,",
"launches.":
  "lanzamientos.",
"The time cursor sits on a dot of the selected shot: \\(t\\) is a whole number of dot intervals after launch. Click a time graph to place it, or use the buttons, or":
  "El cursor de tiempo está sobre un punto del disparo seleccionado: \\(t\\) es un número entero de intervalos entre puntos después del lanzamiento. Haz clic en una gráfica de tiempo para colocarlo, o usa los botones, o",
"on the view (":
  "en la vista (",
"jump to launch and the last dot). \\(x\\) and \\(y\\) read to {#} cm from the launcher’s foot; \\(R\\) is where the ball lands, to {#} cm.":
  "saltan al lanzamiento y al último punto). \\(x\\) y \\(y\\) se leen con resolución de {#} cm desde el pie del lanzador; \\(R\\) es donde aterriza la pelota, con resolución de {#} cm.",
"Record reading stores what you read for the selected shot: its settings as displayed, the cursor’s t, x and y, and its range R. Cells can be edited; rows stay through preset changes until Clear. The CSV also has x and every setting.":
  "Registrar lectura guarda lo que lees para el disparo seleccionado: sus ajustes tal como se muestran, la t, x e y del cursor, y su alcance R. Las celdas se pueden editar; las filas se conservan al cambiar de configuración hasta Borrar. El CSV también tiene x y todos los ajustes.",
"Turning air resistance off keeps you on Earth with the same ball and the same air; only the drag force is switched off. Moon removes the air itself but keeps Earth’s g = {#} m/s². A drag coefficient of {#} does the same thing gradually. Sea level is the standard atmosphere, {#} kg/m³ ({#} kPa, {#} °C); Denver is {#} kg/m³, the standard pressure at {#} m ({#} kPa) at about {#} °C.":
  "Desactivar la resistencia del aire te mantiene en la Tierra con la misma pelota y el mismo aire; solo se desactiva la fuerza de arrastre. Luna quita el aire mismo pero conserva la g terrestre = {#} m/s². Un coeficiente de arrastre de {#} hace lo mismo de manera gradual. Nivel del mar es la atmósfera estándar, {#} kg/m³ ({#} kPa, {#} °C); Denver es {#} kg/m³, la presión estándar a {#} m ({#} kPa) a unos {#} °C.",
"<strong>Current settings</strong> gives what the next shot will do; each shot in the list keeps its own numbers. <strong>Terminal speed</strong> gives \\(v_t\\) and \\(v_0/v_t\\): drag matters when the launch speed is comparable to or larger than \\(v_t\\).":
  "<strong>Ajustes actuales</strong> da lo que hará el próximo disparo; cada disparo de la lista conserva sus propios números. <strong>Rapidez terminal</strong> da \\(v_t\\) y \\(v_0/v_t\\): el arrastre importa cuando la rapidez de lanzamiento es comparable a \\(v_t\\) o mayor.",
"<strong>Plot and fit</strong>, under the captured readings, fits your rows: <strong>y against t</strong> with a parabola \\(y = a + bt + ct^2\\) (giving \\(g = -2c\\) and \\(b\\)), and <strong>R against sin {#}θ</strong> with a straight line (giving its slope and \\(g = v_0^2/\\text{slope}\\)), each with residuals. It fits the rows you have captured, so fit a scan before you clear it. The worksheet’s graph fits the same quadratic to \\(y\\) against \\(t\\) (choose a quadratic fit), with all three coefficients and their uncertainties and the residuals, and straight lines such as \\(x\\) against \\(t\\).":
  "<strong>Gráfica y ajuste</strong>, bajo las lecturas capturadas, ajusta tus filas: <strong>y en función de t</strong> con una parábola \\(y = a + bt + ct^2\\) (que da \\(g = -2c\\) y \\(b\\)), y <strong>R en función de sin {#}θ</strong> con una recta (que da su pendiente y \\(g = v_0^2/\\text{slope}\\)), cada una con residuos. Ajusta las filas que has capturado, así que ajusta un barrido antes de borrarlo. La gráfica de la hoja de trabajo ajusta la misma cuadrática a \\(y\\) en función de \\(t\\) (elige un ajuste cuadrático), con los tres coeficientes y sus incertidumbres y los residuos, y rectas como \\(x\\) en función de \\(t\\).",
"Blind hides g, the vacuum path, the next shot preview, the predicted range, height, time and best angles, the terminal speed, the model curves on the range graph and the drag graph. The flight of each shot, the dots, the cursor reading and the range of each shot stay, as a real camera and tape would give them. Reduce motion shows each shot already landed instead of flying.":
  "A ciegas oculta g, la trayectoria en el vacío, la vista previa del próximo disparo, el alcance, la altura y el tiempo predichos y los mejores ángulos, la rapidez terminal, las curvas del modelo en la gráfica de alcance y la gráfica de arrastre. El vuelo de cada disparo, los puntos, la lectura del cursor y el alcance de cada disparo se quedan, como los darían una cámara y una cinta reales. Reducir movimiento muestra cada disparo ya aterrizado en vez de volando.",
"From ground level in vacuum the best angle is {#}°. Drag lowers it. So does launching from above the ground, even with no air.":
  "Desde el nivel del suelo en el vacío el mejor ángulo es {#}°. El arrastre lo reduce. También lo reduce lanzar desde arriba del suelo, aun sin aire.",
"Model: drag \\(F = \\tfrac{1}{2}\\rho C_d A v^2\\) against the velocity with constant \\(C_d\\), no spin, no wind, flat ground, \\(g\\) and \\(\\rho\\) constant with height. Fourth order Runge–Kutta with steps of at most {#} ms; the landing point is interpolated within the last step. The balls are drawn larger than scale.":
  "Modelo: arrastre \\(F = \\tfrac{1}{2}\\rho C_d A v^2\\) en contra de la velocidad con \\(C_d\\) constante, sin giro, sin viento, suelo plano, \\(g\\) y \\(\\rho\\) constantes con la altura. Runge–Kutta de cuarto orden con pasos de a lo más {#} ms; el punto de aterrizaje se interpola dentro del último paso. Las pelotas se dibujan más grandes que a escala.",
"Infer gravitational acceleration from a trajectory and a range scan, then measure how air resistance changes the result.":
  "Infiere la aceleración de la gravedad a partir de una trayectoria y de un barrido de alcance, y luego mide cómo cambia el resultado la resistencia del aire.",
"With negligible air resistance and \\(y\\) positive upward (§{#}),":
  "Con resistencia del aire despreciable y \\(y\\) positiva hacia arriba (§{#}),",
"\\[\\begin{gathered} x=v_0\\cos\\theta\\,t, \\\\[4pt] y=y_0+v_0\\sin\\theta\\,t-\\frac12gt^2. \\end{gathered}\\]":
  "\\[\\begin{gathered} x=v_0\\cos\\theta\\,t, \\\\[4pt] y=y_0+v_0\\sin\\theta\\,t-\\frac12gt^2. \\end{gathered}\\]",
"If launch and landing heights are equal,":
  "Si las alturas de lanzamiento y de aterrizaje son iguales,",
"\\[R=\\frac{v_0^2}{g}\\sin(2\\theta).\\]":
  "\\[R=\\frac{v_0^2}{g}\\sin(2\\theta).\\]",
"Air resistance (§{#}) opposes the velocity. Its effect depends on speed, shape, area and mass, so the vacuum range formula is a comparison model rather than a general drag solution.":
  "La resistencia del aire (§{#}) se opone a la velocidad. Su efecto depende de la rapidez, la forma, el área y la masa, así que la fórmula de alcance en el vacío es un modelo de comparación y no una solución general con arrastre.",
"Predict which of {#}° and {#}° gives the larger range in vacuum at equal launch speed and height.":
  "Predice cuál de {#}° y {#}° da el mayor alcance en el vacío con igual rapidez y altura de lanzamiento.",
"Explain how a quadratic fit \\(y = a + bt + ct^2\\) can determine \\(g\\).":
  "Explica cómo un ajuste cuadrático \\(y = a + bt + ct^2\\) puede determinar \\(g\\).",
"Why does changing launch height invalidate the simple range formula?":
  "¿Por qué cambiar la altura de lanzamiento invalida la fórmula simple del alcance?",
"With air resistance off, a ball is launched upward at an angle. During its flight, does its horizontal speed decrease, stay the same or increase?":
  "Con la resistencia del aire desactivada, una pelota se lanza hacia arriba con cierto ángulo. Durante su vuelo, ¿su rapidez horizontal disminuye, queda igual o aumenta?",
"On a real projectile bench, keep the landing area clear and follow the instructor’s launcher and eye protection procedures. Do not aim toward people.":
  "En un banco de proyectiles real, mantén despejada la zona de aterrizaje y sigue los procedimientos del instructor para el lanzador y la protección ocular. No apuntes hacia las personas.",
"<strong>Trajectory.</strong> Launch from a measured height with air resistance negligible. Record at least eight positions and times over the flight. Use the same launch speed and angle throughout this run. From the <strong>Position x</strong> readings, find how far the ball moves horizontally in one time step early in the flight and in one late in the flight; both go in your answer to Question {#}.":
  "<strong>Trayectoria.</strong> Lanza desde una altura medida con resistencia del aire despreciable. Registra al menos ocho posiciones y tiempos durante el vuelo. Usa la misma rapidez y el mismo ángulo de lanzamiento durante toda esta corrida. A partir de las lecturas de <strong>Posición x</strong>, halla cuánto avanza la pelota horizontalmente en un paso de tiempo al principio del vuelo y en uno al final; ambos van en tu respuesta a la pregunta {#}.",
"<strong>Range.</strong> Use equal launch and landing heights and \\(v_0 = 20\\ \\text{m/s}\\) in the simulation, or assigned real values. Measure range at {#}°, {#}°, {#}°, {#}°, {#}°, {#}° and {#}°. Keep speed fixed.":
  "<strong>Alcance.</strong> Usa alturas de lanzamiento y de aterrizaje iguales y \\(v_0 = 20\\ \\text{m/s}\\) en la simulación, o los valores reales asignados. Mide el alcance a {#}°, {#}°, {#}°, {#}°, {#}°, {#}° y {#}°. Mantén fija la rapidez.",
"<strong>Drag.</strong> Repeat selected angles of the range scan (for example {#}°, {#}°, {#}° and {#}°) with air on, keeping ball properties fixed. Compare the range and angle of maximum range with the vacuum results. Compare heavy and light balls of the same size without changing their launch speed.":
  "<strong>Arrastre.</strong> Repite ángulos seleccionados del barrido de alcance (por ejemplo {#}°, {#}°, {#}° y {#}°) con el aire activado, manteniendo fijas las propiedades de la bola. Compara el alcance y el ángulo de alcance máximo con los resultados en el vacío. Compara bolas pesadas y ligeras del mismo tamaño sin cambiar su rapidez de lanzamiento.",
"<strong>Using the virtual apparatus.</strong> Start with <strong>Air resistance</strong> off (the Off button under Air), set <strong>Launch speed v₀</strong>, <strong>Launch angle θ</strong> and <strong>Launch height</strong> under Launch, and check <strong>Blind: hide predictions and answers</strong> before you press <strong>Launch</strong>. For the trajectory, pick a <strong>Dot interval</strong> under Measure ({#} s or {#} s gives eight or more dots), then step the cursor with <strong>Earlier dot</strong> and <strong>Later dot</strong> and press <strong>Record reading</strong> at each dot you use; it stores the Time t, Position x and Height y shown under Measure, and the range R. For the range scan, press Record reading once per shot. Send each scan to the worksheet before clearing (<strong>Export to worksheet</strong>, then <strong>Clear</strong> under Readings), so the trajectory and the range scan each get their own copy of the Data table. Fit the trajectory in the worksheet: a quadratic for \\(y\\) against \\(t\\) and a straight line for \\(x\\) against \\(t\\). The Data table has no \\(\\sin 2\\theta\\) column, so fit \\(R\\) against \\(\\sin 2\\theta\\) in the demo (the <strong>R against sin {#}θ</strong> button under Plot and fit) before you clear the range scan. Every recorded row keeps its shot’s settings, so do not mix launch speeds in one range fit. For drag, turn air resistance on and record the air density and the ball’s settings (Mass, Diameter and Drag coefficient under Ball, Air density ρ under Air). For the heavy and light balls, press the <strong>“Heavy vs light, same size”</strong> setup.":
  "<strong>Uso del aparato virtual.</strong> Empieza con <strong>Resistencia del aire</strong> desactivada (el botón Apagada en Aire), fija <strong>Rapidez de lanzamiento v₀</strong>, <strong>Ángulo de lanzamiento θ</strong> y <strong>Altura de lanzamiento</strong> en Lanzamiento, y marca <strong>A ciegas: ocultar predicciones y respuestas</strong> antes de pulsar <strong>Lanzar</strong>. Para la trayectoria, elige un <strong>Intervalo de puntos</strong> en Medir ({#} s o {#} s da ocho o más puntos), luego avanza el cursor con <strong>Punto anterior</strong> y <strong>Punto siguiente</strong> y pulsa <strong>Registrar lectura</strong> en cada punto que uses; guarda el Tiempo t, la Posición x y la Altura y que se muestran en Medir, y el alcance R. Para el barrido de alcance, pulsa Registrar lectura una vez por tiro. Envía cada barrido a la hoja antes de borrar (<strong>Exportar a la hoja</strong> y luego <strong>Borrar</strong> en Lecturas), para que la trayectoria y el barrido de alcance tengan cada uno su propia copia de la tabla de datos. Ajusta la trayectoria en la hoja: una cuadrática para \\(y\\) en función de \\(t\\) y una línea recta para \\(x\\) en función de \\(t\\). La tabla de datos no tiene una columna de \\(\\sin 2\\theta\\), así que ajusta \\(R\\) en función de \\(\\sin 2\\theta\\) en el demo (el botón <strong>R en función de sen {#}θ</strong> en Gráfica y ajuste) antes de borrar el barrido de alcance. Cada fila registrada conserva los ajustes de su tiro, así que no mezcles rapideces de lanzamiento en un mismo ajuste de alcance. Para el arrastre, activa la resistencia del aire y registra la densidad del aire y los ajustes de la bola (Masa, Diámetro y Coeficiente de arrastre en Bola, Densidad del aire ρ en Aire). Para las bolas pesada y ligera, pulsa la configuración <strong>“Pesada contra ligera, mismo tamaño”</strong>.",
"<span>A</span>Shot":
  "<span>A</span>Disparo",
"<span>C</span>\\(\\theta\\) (°)":
  "<span>C</span>\\(\\theta\\) (°)",
"<span>E</span>Air on/off":
  "<span>E</span>Aire sí/no",
"Shot, row {#}":
  "Disparo, fila {#}",
"v_0 (m/s), row {#}":
  "v_0 (m/s), fila {#}",
"y_0 (m), row {#}":
  "y_0 (m), fila {#}",
"Air on/off, row {#}":
  "Aire sí/no, fila {#}",
"x (m), row {#}":
  "x (m), fila {#}",
"y (m), row {#}":
  "y (m), fila {#}",
"R (m), row {#}":
  "R (m), fila {#}",
"Keep separate trajectory and range scans. Record ball mass, diameter, drag coefficient and air density above the drag table.":
  "Mantén separados los barridos de trayectoria y de alcance. Anota la masa, el diámetro y el coeficiente de arrastre de la pelota y la densidad del aire arriba de la tabla de arrastre.",
"<strong>Table {#}: many launches (for the Uncertainty section).</strong> \\(v_0\\) = {#} m/s, no air, \\(\\sigma_\\theta\\) = {#}°, \\(\\sigma_v/v_0\\) = {#}%.":
  "<strong>Tabla {#}: muchos lanzamientos (para la sección de Incertidumbre).</strong> \\(v_0\\) = {#} m/s, sin aire, \\(\\sigma_\\theta\\) = {#}°, \\(\\sigma_v/v_0\\) = {#}%.",
"<span>A</span>Angle \\(\\theta\\) (°)":
  "<span>A</span>Ángulo \\(\\theta\\) (°)",
"<span>B</span>Launches \\(n\\)":
  "<span>B</span>Lanzamientos \\(n\\)",
"<span>C</span>Mean range \\(\\bar R\\) (m)":
  "<span>C</span>Alcance medio \\(\\bar R\\) (m)",
"<span>D</span>Standard deviation \\(\\sigma\\) (m)":
  "<span>D</span>Desviación estándar \\(\\sigma\\) (m)",
"<span>E</span>Standard error \\(\\sigma/\\sqrt n\\) (m)":
  "<span>E</span>Error estándar \\(\\sigma/\\sqrt n\\) (m)",
"Angle θ (°), row {#}":
  "Ángulo θ (°), fila {#}",
"Launches n, row {#}":
  "Lanzamientos n, fila {#}",
"Mean range R̄ (m), row {#}":
  "Alcance medio R̄ (m), fila {#}",
"Standard deviation σ (m), row {#}":
  "Desviación estándar σ (m), fila {#}",
"Standard error σ/√ n (m), row {#}":
  "Error estándar σ/√ n (m), fila {#}",
"Fit \\(x\\) against \\(t\\) and \\(y\\) against \\(t\\). Infer horizontal velocity and \\(g\\); compare the fitted initial vertical velocity with \\(v_0 \\sin\\theta\\).":
  "Ajusta \\(x\\) en función de \\(t\\) y \\(y\\) en función de \\(t\\). Infiere la velocidad horizontal y \\(g\\); compara la velocidad vertical inicial ajustada con \\(v_0 \\sin\\theta\\).",
"Fit \\(R\\) against \\(\\sin(2\\theta)\\) in vacuum. Infer \\(g = v_0^2/\\text{slope}\\) and compare with the trajectory result.":
  "Ajusta \\(R\\) en función de \\(\\sin(2\\theta)\\) en el vacío. Infiere \\(g = v_0^2/\\text{slope}\\) y compáralo con el resultado de la trayectoria.",
"Quantify the range reduction with drag. Explain why equal size does not imply equal drag acceleration for different masses.":
  "Cuantifica la reducción del alcance con arrastre. Explica por qué igual tamaño no implica igual aceleración de arrastre para masas distintas.",
"Did the ball cover as much ground per time step late in the flight as early on? Give both steps and check them against your answer to Before the lab {#}. Name the forces on the ball in flight, and use them to explain why its horizontal motion can be uniform while its vertical motion accelerates.":
  "¿Recorrió la pelota tanto terreno por paso de tiempo al final del vuelo como al principio? Da ambos pasos y compáralos con tu respuesta a Antes del laboratorio {#}. Nombra las fuerzas sobre la pelota en vuelo y úsalas para explicar por qué su movimiento horizontal puede ser uniforme mientras que su movimiento vertical es acelerado.",
"Is a shorter observed range enough to prove that \\(g\\) is larger?":
  "¿Basta un alcance observado más corto para probar que \\(g\\) es mayor?",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"Report the fit parameters and both estimates of \\(g\\) with their uncertainties. Many launches: A real launcher never fires two shots exactly alike. With air resistance off, a baseball at {#} m/s and {#}° from the ground, and a spread of {#}° in angle and {#}% in speed, fire {#} launches, then {#} more, then {#} more, and record the number of launches, the mean range, the standard deviation and the standard error after each. Use the Many launches panel: set <strong>Angle spread σθ</strong> to {#}° and <strong>Speed spread σv/v₀</strong> to {#}%, press <strong>{#}</strong> (n = {#}), then <strong>{#}</strong> nine more times (n = {#}), then <strong>{#}</strong> nine times (n = {#}); read Launches n, Mean range, Standard deviation σ and Standard error σ/√n after each. Changing the angle starts a new set. Repeat at {#}°. Record these in Table {#} by hand. Then answer these. From Table {#}, how do the standard deviation and the standard error change as n grows from {#} to {#}? Which one tells you how well you know the mean range, and which one how far a single shot may land from it? In vacuum \\(R = v_0^2\\sin 2\\theta/g\\), so to first order \\(\\sigma_R^2 = \\left(\\frac{\\partial R}{\\partial\\theta}\\sigma_\\theta\\right)^2 + \\left(\\frac{\\partial R}{\\partial v_0}\\sigma_v\\right)^2\\) with \\(\\partial R/\\partial v_0 = 2R/v_0\\) and \\(\\partial R/\\partial\\theta = 2v_0^2\\cos 2\\theta/g\\) (θ in radians). Work out \\(\\sigma_R\\) at {#}° and at {#}° and compare with your σ for {#} launches. Why does the angle spread add almost nothing at {#}°?":
  "Reporta los parámetros del ajuste y ambas estimaciones de \\(g\\) con sus incertidumbres. Muchos lanzamientos: un lanzador real nunca dispara dos tiros exactamente iguales. Con la resistencia del aire desactivada, una pelota de béisbol a {#} m/s y {#}° desde el suelo, y una dispersión de {#}° en el ángulo y de {#}% en la rapidez, dispara {#} lanzamientos, luego {#} más y luego {#} más, y registra el número de lanzamientos, el alcance medio, la desviación estándar y el error estándar después de cada uno. Usa el panel Muchos lanzamientos: fija <strong>Dispersión del ángulo σθ</strong> en {#}° y <strong>Dispersión de la rapidez σv/v₀</strong> en {#}%, pulsa <strong>{#}</strong> (n = {#}), luego <strong>{#}</strong> nueve veces más (n = {#}), luego <strong>{#}</strong> nueve veces (n = {#}); lee Lanzamientos n, Alcance medio, Desviación estándar σ y Error estándar σ/√n después de cada uno. Cambiar el ángulo inicia un conjunto nuevo. Repite a {#}°. Anota estos datos a mano en la Tabla {#}. Luego responde lo siguiente. A partir de la Tabla {#}, ¿cómo cambian la desviación estándar y el error estándar cuando n crece de {#} a {#}? ¿Cuál te dice qué tan bien conoces el alcance medio, y cuál qué tan lejos de él puede caer un solo tiro? En el vacío \\(R = v_0^2\\sin 2\\theta/g\\), así que a primer orden \\(\\sigma_R^2 = \\left(\\frac{\\partial R}{\\partial\\theta}\\sigma_\\theta\\right)^2 + \\left(\\frac{\\partial R}{\\partial v_0}\\sigma_v\\right)^2\\) con \\(\\partial R/\\partial v_0 = 2R/v_0\\) y \\(\\partial R/\\partial\\theta = 2v_0^2\\cos 2\\theta/g\\) (θ en radianes). Calcula \\(\\sigma_R\\) a {#}° y a {#}° y compáralo con tu σ para {#} lanzamientos. ¿Por qué la dispersión del ángulo casi no aporta nada a {#}°?",
"Use the resolution of the position and time dots and the rounding of the range. Include launch speed uncertainty when inferring \\(g\\) from a range slope; speed is squared. In a real bench, include angle and height alignment. Deterministic simulation points do not acquire random uncertainty merely by repeating them. State whether errors come from reading, numerical approximation or an unsuitable model.":
  "Usa la resolución de los puntos de posición y de tiempo y el redondeo del alcance. Incluye la incertidumbre de la rapidez de lanzamiento al inferir \\(g\\) a partir de la pendiente del alcance; la rapidez está al cuadrado. En un banco real, incluye la alineación del ángulo y de la altura. Los puntos de una simulación determinista no adquieren incertidumbre aleatoria solo por repetirlos. Indica si los errores vienen de la lectura, de la aproximación numérica o de un modelo inadecuado.",
"For courses that use calculus. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que usan cálculo. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"With no air, the acceleration is \\(a_x = 0\\), \\(a_y = -g\\). Integrate each twice from the launch values to get \\(x(t)\\) and \\(y(t)\\) in the Background. For equal launch and landing heights, find the time of flight and \\(R(\\theta)\\), then set \\(dR/d\\theta = 0\\) to find the angle of largest range and use \\(d^2R/d\\theta^2\\) to show it is a maximum. Show that \\(R(45^\\circ \\pm \\delta) = R_{45}\\cos 2\\delta\\), and use it to explain why your {#}° and {#}° ranges are equal.":
  "Sin aire, la aceleración es \\(a_x = 0\\), \\(a_y = -g\\). Intégrala dos veces desde los valores de lanzamiento para obtener \\(x(t)\\) y \\(y(t)\\) de los Antecedentes. Para alturas de lanzamiento y de aterrizaje iguales, halla el tiempo de vuelo y \\(R(\\theta)\\); luego haz \\(dR/d\\theta = 0\\) para hallar el ángulo de mayor alcance y usa \\(d^2R/d\\theta^2\\) para demostrar que es un máximo. Demuestra que \\(R(45^\\circ \\pm \\delta) = R_{45}\\cos 2\\delta\\), y úsalo para explicar por qué tus alcances a {#}° y {#}° son iguales.",
"From your trajectory readings, estimate \\(v_y = dy/dt\\) at {#} s and at {#} s, each from the readings just before and just after that time (their difference over the time between them). Compare each with \\(v_0\\sin\\theta - gt\\). Between those two times \\(v_y\\) changes sign: interpolate to find when the ball is highest, compare with \\(v_0\\sin\\theta/g\\), and find the greatest height from \\(y(t)\\). Is it above every height you read?":
  "A partir de tus lecturas de la trayectoria, estima \\(v_y = dy/dt\\) en {#} s y en {#} s, cada una con las lecturas justo antes y justo después de ese tiempo (su diferencia entre el tiempo que las separa). Compara cada una con \\(v_0\\sin\\theta - gt\\). Entre esos dos tiempos \\(v_y\\) cambia de signo: interpola para hallar cuándo está más alta la pelota, compara con \\(v_0\\sin\\theta/g\\), y halla la altura máxima con \\(y(t)\\). ¿Está por encima de todas las alturas que leíste?",
"Prelab answers, settings and CSV, trajectory and range fits, both estimates of \\(g\\), the drag comparison and answers to the questions (and to Uncertainty and With calculus, if assigned). Identify simulated data.":
  "Respuestas del prelaboratorio, ajustes y CSV, ajustes de trayectoria y de alcance, ambas estimaciones de \\(g\\), la comparación con arrastre y las respuestas a las preguntas (y de Incertidumbre y Con cálculo, si se asignan). Identifica los datos simulados.",
"Cross section of the ball":
  "Sección transversal de la pelota",
"Drag coefficient":
  "Coeficiente de arrastre",
"Drag force":
  "Fuerza de arrastre",
"Range, where the ball lands":
  "Alcance, donde aterriza la pelota",
"Constant term of the fit of y against t":
  "Término constante del ajuste de y en función de t",
"Linear coefficient of the fit":
  "Coeficiente lineal del ajuste",
"Mean range of the launches":
  "Alcance medio de los lanzamientos",
"Quadratic coefficient of the fit":
  "Coeficiente cuadrático del ajuste",
"Number of launches":
  "Número de lanzamientos",
"Density of the air":
  "Densidad del aire",
"Standard deviation of the ranges":
  "Desviación estándar de los alcances",
"Spread of the range expected to first order":
  "Dispersión del alcance esperada a primer orden",
"Spread (standard deviation) of the launch angle":
  "Dispersión (desviación estándar) del ángulo de lanzamiento",
"Spread (standard deviation) of the launch speed":
  "Dispersión (desviación estándar) de la rapidez de lanzamiento",
"Time since launch":
  "Tiempo desde el lanzamiento",
"Launch angle":
  "Ángulo de lanzamiento",
"Speed of the ball":
  "Rapidez de la pelota",
"Launch speed":
  "Rapidez de lanzamiento",
"Terminal speed":
  "Rapidez terminal",
"Horizontal distance from the launcher's foot":
  "Distancia horizontal desde el pie del lanzador",
"Height above the ground":
  "Altura sobre el suelo",
"Launch height":
  "Altura de lanzamiento",
"Projectile Range":
  "Alcance de proyectiles",
"Mean range bar R (m)":
  "Alcance medio R barra (m)",
"Mean range bar R (m), row {#}":
  "Alcance medio R barra (m), fila {#}",
"Prelab answers, settings and CSV, trajectory and range fits, both estimates of \\(g\\) with uncertainty, the drag comparison, the many launches table and answers to the questions. Identify simulated data.":
  "Respuestas previas al laboratorio, ajustes y CSV, ajustes de la trayectoria y del alcance, ambas estimaciones de \\(g\\) con su incertidumbre, la comparación con arrastre, la tabla de muchos lanzamientos y las respuestas a las preguntas. Identifica los datos simulados.",
"<strong>Trajectory.</strong> Launch from a measured height with air resistance negligible. Record at least eight positions and times over the flight. Use the same launch speed and angle throughout this run.":
  "<strong>Trayectoria.</strong> Lanza desde una altura medida con resistencia del aire despreciable. Registra al menos ocho posiciones y tiempos durante el vuelo. Usa la misma rapidez y el mismo ángulo de lanzamiento en toda esta corrida.",
"Why can horizontal motion be uniform while vertical motion accelerates?":
  "¿Por qué el movimiento horizontal puede ser uniforme mientras el movimiento vertical acelera?",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"<strong>Drag.</strong> Repeat selected angles with air on, keeping ball properties fixed. Compare the range and angle of maximum range with the vacuum results. Compare heavy and light balls of the same size without changing their launch speed.":
  "<strong>Arrastre.</strong> Repite ángulos seleccionados con aire, manteniendo fijas las propiedades de la pelota. Compara el alcance y el ángulo de alcance máximo con los resultados en el vacío. Compara pelotas pesadas y ligeras del mismo tamaño sin cambiar su rapidez de lanzamiento.",
"<strong>Using the virtual apparatus.</strong> Start with air resistance off, set the launch speed, angle and height, and hide the predictions and answers before you launch. Show time dots at an interval you choose, and record the time and position at each dot you use. Send each scan to the worksheet before clearing, so the trajectory and the range scan each get their own copy of the Data table. Fit the trajectory in the worksheet: a quadratic for \\(y\\) against \\(t\\) and a straight line for \\(x\\) against \\(t\\). The Data table has no \\(\\sin 2\\theta\\) column, so fit \\(R\\) against \\(\\sin 2\\theta\\) in the demo before you clear the range scan. Every recorded row keeps its shot’s settings, so do not mix launch speeds in one range fit. For drag, turn air resistance on and record the air density and the ball’s settings.":
  "<strong>Uso del aparato virtual.</strong> Empieza con la resistencia del aire desactivada, fija la rapidez, el ángulo y la altura de lanzamiento, y oculta las predicciones y respuestas antes de lanzar. Muestra puntos de tiempo con un intervalo que elijas, y registra el tiempo y la posición en cada punto que uses. Envía cada barrido a la hoja de trabajo antes de borrar, para que la trayectoria y el barrido de alcance tengan cada uno su propia copia de la tabla de Datos. Ajusta la trayectoria en la hoja de trabajo: una cuadrática para \\(y\\) en función de \\(t\\) y una recta para \\(x\\) en función de \\(t\\). La tabla de Datos no tiene una columna de \\(\\sin 2\\theta\\), así que ajusta \\(R\\) en función de \\(\\sin 2\\theta\\) en la demo antes de borrar el barrido de alcance. Cada fila registrada conserva los ajustes de su disparo, así que no mezcles rapideces de lanzamiento en un mismo ajuste de alcance. Para el arrastre, activa la resistencia del aire y registra la densidad del aire y los ajustes de la pelota.",
"<strong>Many launches.</strong> A real launcher never fires two shots exactly alike. With air resistance off, a baseball at {#} m/s and {#}° from the ground, and a spread of {#}° in angle and {#}% in speed, fire {#} launches, then {#} more, then {#} more, and record the number of launches, the mean range, the standard deviation and the standard error after each. Repeat at {#}°. Record these in Table {#} by hand.":
  "<strong>Muchos lanzamientos.</strong> Un lanzador real nunca dispara dos tiros exactamente iguales. Con la resistencia del aire desactivada, una pelota de béisbol a {#} m/s y {#}° desde el suelo, y una dispersión de {#}° en el ángulo y {#}% en la rapidez, haz {#} lanzamientos, luego {#} más, luego {#} más, y registra el número de lanzamientos, el alcance medio, la desviación estándar y el error estándar después de cada tanda. Repite a {#}°. Anótalos a mano en la Tabla {#}.",
"Compare complementary angle pairs and inspect residuals from the vacuum fit.":
  "Compara pares de ángulos complementarios e inspecciona los residuos del ajuste en el vacío.",
"Why does a drag free equal height range peak at {#}°?":
  "¿Por qué el alcance sin arrastre a igual altura es máximo a {#}°?",
"Why does the vacuum fit generally fail when drag is on?":
  "¿Por qué el ajuste del vacío en general falla cuando hay arrastre?",
"At {#}° the mean range of many launches comes out slightly below the range with no spread. Why can a spread in angle only shorten the range there, never lengthen it on average?":
  "A {#}° el alcance medio de muchos lanzamientos sale un poco por debajo del alcance sin dispersión. ¿Por qué una dispersión del ángulo ahí solo puede acortar el alcance, y nunca alargarlo en promedio?"
});
