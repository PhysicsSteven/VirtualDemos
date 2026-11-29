/* ws/magnetic-force in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/magnetic-force', {
"Run/sample":
  "Corrida/muestra",
"v (m/s) or I (A)":
  "v (m/s) o I (A)",
"B direction and magnitude (T)":
  "Dirección y magnitud de B (T)",
"r (m) or thickness t (m)":
  "r (m) o espesor t (m)",
"Turns":
  "Vueltas",
"Elapsed time (s)":
  "Tiempo transcurrido (s)",
"T (s) or V_H (V)":
  "T (s) o V_H (V)",
"Pitch angle α (°)":
  "Ángulo de paso α (°)",
"Escaped or trapped":
  "Escapó o quedó atrapado",
"Turning points":
  "Puntos de retorno",
"Bounce period (s)":
  "Periodo de rebote (s)",
"μ now against the start":
  "μ ahora comparado con el inicio",
"Orbits and the Magnetic Bottle | VirtualDemos":
  "Órbitas y la botella magnética | VirtualDemos",
"Orbits and the Magnetic Bottle":
  "Órbitas y la botella magnética",
"<strong>Setups in the demo:</strong> “Circular motion”; “Electron vs proton”; “E × B drift”; “Velocity selector”; “Mass spectrometer”; “Cyclotron”; “Magnetic bottle”; “Hall effect”. This worksheet uses “Circular motion” and “Magnetic bottle”; the “Hall effect” has its own worksheet, The Hall Effect.":
  "<strong>Configuraciones en el demo:</strong> “Movimiento circular”; “Electrón contra protón”; “Deriva E × B”; “Selector de velocidades”; “Espectrómetro de masas”; “Ciclotrón”; “Botella magnética”; “Efecto Hall”. Esta hoja de trabajo usa “Movimiento circular” y “Botella magnética”; el “efecto Hall” tiene su propia hoja, El efecto Hall.",
"Drag the arrow tip on the drawing to aim and set the speed, and the ring to move the launch point. Speeds stop at \\(10^7\\) m/s (\\(v/c = 0.033\\)) so the nonrelativistic motion stays accurate.":
  "Arrastra la punta de la flecha en el dibujo para apuntar y fijar la rapidez, y el anillo para mover el punto de lanzamiento. Las rapideces se detienen en \\(10^7\\) m/s (\\(v/c = 0.033\\)) para que el movimiento no relativista siga siendo exacto.",
"Lay the ruler across the track: drag its two ends onto opposite sides of the circle. It reads to one screen pixel, so zoom in (wheel or +) for a finer reading. The timer counts time in the simulation and stops while paused. Start it as the particle passes a mark, such as the launch ring, and stop it after a whole number of turns. Keys on the drawing: M ruler, T timer, S picks what the arrow keys move.":
  "Coloca la regla a través de la trayectoria: arrastra sus dos extremos a lados opuestos del círculo. Mide con una precisión de un pixel de pantalla, así que acerca la vista (rueda o +) para una lectura más fina. El cronómetro cuenta el tiempo de la simulación y se detiene en pausa. Inícialo cuando la partícula pase por una marca, como el anillo de lanzamiento, y detenlo después de un número entero de vueltas. Teclas sobre el dibujo: M regla, T cronómetro, S elige qué mueven las flechas.",
"The “Magnetic bottle” setup computes the field of its two coils exactly (Biot–Savart for each ring) and steps the proton through it with the Boris method, which keeps the speed exact.":
  "La configuración “Botella magnética” calcula el campo de sus dos bobinas de forma exacta (Biot–Savart para cada anillo) y hace avanzar al protón por él con el método de Boris, que mantiene exacta la rapidez.",
"Record reading stores what you read: the particle, the settings as displayed (q, m, v, B, E), your ruler reading and your timer reading divided by the turns timed. It never stores the model’s r or T. Cells can be edited; rows stay through setup changes until Clear.":
  "Registrar lectura guarda lo que lees: la partícula, la configuración tal como se muestra (q, m, v, B, E), tu lectura de la regla y tu lectura del cronómetro dividida entre las vueltas cronometradas. Nunca guarda el r ni el T del modelo. Las celdas se pueden editar; las filas se conservan al cambiar la configuración hasta que pulses Borrar.",
"Blind hides the r, T, f, turns, drift and pitch readouts, the r label, the circle’s center, the dashed path ahead and the period axis, and in the other setups the predicted speeds, landing points, \\(f_c\\) and \\(K_{\\max}\\). In the magnetic bottle it hides the largest field, the mirror ratio, the loss cone, the mirror prediction, the orbit radius and the period of one turn. The ruler, the timer, the settings and the speed and energy readouts stay.":
  "A ciegas oculta las lecturas de r, T, f, vueltas, deriva y paso, la etiqueta de r, el centro del círculo, la trayectoria punteada por delante y el eje del periodo, y en las otras configuraciones las rapideces predichas, los puntos de aterrizaje, \\(f_c\\) y \\(K_{\\max}\\). En la botella magnética oculta el campo máximo, la razón de espejo, el cono de pérdida, la predicción del espejo, el radio de la órbita y el periodo de una vuelta. La regla, el cronómetro, los ajustes y las lecturas de rapidez y energía permanecen.",
"Measure a charged particle’s orbit and period, then find the loss cone of a magnetic bottle.":
  "Mide la órbita y el periodo de una partícula cargada, y luego encuentra el cono de pérdida de una botella magnética.",
"A magnetic field exerts a force perpendicular to particle velocity (§{#}):":
  "Un campo magnético ejerce una fuerza perpendicular a la velocidad de la partícula (§{#}):",
"\\[\\mathbf F=q\\mathbf v\\times\\mathbf B.\\]":
  "\\[\\mathbf F=q\\mathbf v\\times\\mathbf B.\\]",
"For nonrelativistic motion perpendicular to a uniform field,":
  "Para movimiento no relativista perpendicular a un campo uniforme,",
"\\[r=\\frac{mv}{\\lvert q\\rvert B},\\qquad T=\\frac{2\\pi m}{\\lvert q\\rvert B}.\\]":
  "\\[r=\\frac{mv}{\\lvert q\\rvert B},\\qquad T=\\frac{2\\pi m}{\\lvert q\\rvert B}.\\]",
"A magnetic bottle (§{#}) is a field that is weaker in the middle than at its ends. While the field changes little over one turn, the magnetic moment of the circling charge,":
  "Una botella magnética (§{#}) es un campo más débil en el centro que en sus extremos. Mientras el campo cambie poco en una vuelta, el momento magnético de la carga que gira,",
"\\[\\mu=\\frac{mv_\\perp^2}{2B},\\]":
  "\\[\\mu=\\frac{mv_\\perp^2}{2B},\\]",
"stays constant. The speed is constant too, so \\(\\sin^2\\alpha/B\\) stays fixed, where \\(\\alpha\\) is the pitch angle between \\(\\mathbf v\\) and \\(\\mathbf B\\). A charge that starts at field \\(B_0\\) turns round where \\(B=B_0/\\sin^2\\alpha\\). If that is more than the largest field \\(B_{\\max}\\) on its path, it escapes: it is trapped only when":
  "se mantiene constante. La rapidez también es constante, así que \\(\\sin^2\\alpha/B\\) se mantiene fijo, donde \\(\\alpha\\) es el ángulo de paso entre \\(\\mathbf v\\) y \\(\\mathbf B\\). Una carga que parte de un campo \\(B_0\\) da la vuelta donde \\(B=B_0/\\sin^2\\alpha\\). Si eso es más que el campo más grande \\(B_{\\max}\\) en su trayectoria, escapa: solo queda atrapada cuando",
"\\[\\sin^2\\alpha>\\frac{B_0}{B_{\\max}}.\\]":
  "\\[\\sin^2\\alpha>\\frac{B_0}{B_{\\max}}.\\]",
"Predict the changes in \\(r\\) and \\(T\\) when \\(v\\) doubles.":
  "Predice los cambios en \\(r\\) y \\(T\\) cuando \\(v\\) se duplica.",
"Why does a magnetic field alone leave the particle’s speed unchanged?":
  "¿Por qué un campo magnético por sí solo deja sin cambio la rapidez de la partícula?",
"A charge moves into a stronger field in a magnetic bottle. Its speed stays the same. Predict what happens to \\(v_\\perp\\) and to \\(v_\\parallel\\).":
  "Una carga entra en un campo más intenso dentro de una botella magnética. Su rapidez no cambia. Predice qué les pasa a \\(v_\\perp\\) y a \\(v_\\parallel\\).",
"A proton circles in a {#} T field at {#} × {#}⁵ m/s across the field. It is launched again with the same speed across the field plus an equal speed along \\(\\mathbf B\\), so it moves faster overall. Seen looking along \\(\\mathbf B\\), is its circle bigger, smaller or the same size, and is its period longer, shorter or the same? Explain your reasoning.":
  "Un protón describe un círculo en un campo de {#} T a {#} × {#}⁵ m/s perpendicular al campo. Se lanza de nuevo con la misma rapidez perpendicular al campo más una rapidez igual a lo largo de \\(\\mathbf B\\), de modo que se mueve más rápido en total. Visto a lo largo de \\(\\mathbf B\\), ¿su círculo es más grande, más pequeño o del mismo tamaño, y su periodo es más largo, más corto o igual? Explica tu razonamiento.",
"Follow the real apparatus limits for magnet current. Switch off before rewiring, keep magnetic materials away from the pole gap, and do not touch an energized electron beam tube.":
  "Respeta los límites reales del aparato para la corriente del imán. Apaga antes de volver a conectar, mantén los materiales magnéticos lejos del entrehierro y no toques un tubo de haz de electrones energizado.",
"<strong>Particle orbit.</strong> Choose the setup “Circular motion” (a proton, the Magnitude slider under Fields at \\(B\\) = {#} T, no electric field, perpendicular launch). Keep the particle and \\(B\\) fixed. Take four speeds: set the Speed in the page, v⊥ slider near {#}, {#}, {#} and {#} × {#}⁵ m/s (it moves in log steps, so use the value it shows). At each, read the diameter with the ruler, set Turns timed to {#} and time {#} complete turns, then press Record reading.":
  "<strong>Órbita de la partícula.</strong> Elige la configuración “Movimiento circular” (un protón, el control Magnitud en Campos con \\(B\\) = {#} T, sin campo eléctrico, lanzamiento perpendicular). Mantén fijos la partícula y \\(B\\). Toma cuatro rapideces: fija el control Rapidez en la página, v⊥ cerca de {#}, {#}, {#} y {#} × {#}⁵ m/s (se mueve en pasos logarítmicos, así que usa el valor que muestra). En cada una, lee el diámetro con la regla, fija Vueltas cronometradas en {#} y cronometra {#} vueltas completas, y luego pulsa Registrar lectura.",
"<strong>Adding motion along B.</strong> Set the Speed in the page, v⊥ slider back to {#} × {#}⁵ m/s, then drag the Velocity along B, v∥ slider to its right end (v∥ equal to v⊥) and press Reset (beside Pause). Measure the diameter with the ruler and time {#} turns as before, but do not record them; they go in your answer to Question {#}. Set v∥ back to {#} afterward.":
  "<strong>Añadir movimiento a lo largo de B.</strong> Vuelve a fijar el control deslizante Rapidez en la página, v⊥ en {#} × {#}⁵ m/s, luego arrastra el control deslizante Velocidad a lo largo de B, v∥ hasta su extremo derecho (v∥ igual a v⊥) y pulsa Reiniciar (junto a Pausa). Mide el diámetro con la regla y cronometra {#} vueltas como antes, pero no los registres; van en tu respuesta a la pregunta {#}. Después vuelve a fijar v∥ en {#}.",
"<strong>Magnetic bottle.</strong> Use protons at \\(v = 1.0\\times10^5\\) m/s, starting on the axis at the center, with the coils {#} cm apart and \\(B_0 = 0.20\\) T. Set the Pitch angle α at the start slider to {#}°, {#}°, {#}°, {#}° and {#}° and press Reset (beside Pause) to launch each. For each, record whether the proton escapes through a coil or stays trapped (several turning points), and for a trapped proton the bounce period. Then narrow the search in {#}° steps to find the smallest pitch angle that stays trapped. Repeat {#}° and {#}° at \\(B_0 = 0.05\\) T and watch the Magnetic moment readout. Record reading after each run; the bottle rows go to Table {#}.":
  "<strong>Botella magnética.</strong> Usa protones con \\(v = 1.0\\times10^5\\) m/s, que empiezan sobre el eje en el centro, con las bobinas separadas {#} cm y \\(B_0 = 0.20\\) T. Fija el control Ángulo de paso α al inicio en {#}°, {#}°, {#}°, {#}° y {#}° y pulsa Reiniciar (junto a Pausa) para lanzar cada uno. En cada caso, anota si el protón escapa por una bobina o queda atrapado (varios puntos de retorno) y, si queda atrapado, el periodo de rebote. Luego acota la búsqueda en pasos de {#}° para encontrar el ángulo de paso más pequeño que queda atrapado. Repite con {#}° y {#}° con \\(B_0 = 0.05\\) T y observa la lectura Momento magnético. Pulsa Registrar lectura después de cada corrida; las filas de la botella van a la Tabla {#}.",
"<strong>Using the virtual apparatus.</strong> Choose the circular proton setup and enable <strong>Blind: hide predictions and answers</strong>. Turn on <strong>Show ruler</strong>, select <strong>Diameter</strong> under <strong>Ruler reads</strong>, and drag both ruler ends onto opposite sides of the track. Use <strong>Start timer</strong>, <strong>Stop timer</strong>, <strong>Reset timer</strong> and <strong>Turns timed</strong> to measure several orbits. <strong>Record reading</strong> stores your ruler/timer measurements; <strong>Export to worksheet</strong> sends them to the Data table. Plot <strong>r against v</strong>. For the bottle, choose <strong>“Magnetic bottle”</strong> and set <strong>Coil spacing</strong>, <strong>Field at the center B₀</strong>, <strong>Speed v</strong>, <strong>Pitch angle α at the start</strong> and <strong>Start off the axis by ρ</strong>; read <strong>Turning points so far</strong>, <strong>Bounce period, measured</strong> and <strong>Magnetic moment μ = mv⊥²/2B, now against the start</strong>. Raising the playback <strong>Speed</strong> to ×{#} or ×{#} saves waiting; it does not change the motion. In the bottle setup, <strong>Record reading</strong> stores the readouts shown and <strong>Export to worksheet</strong> sends the bottle rows to Table {#}.":
  "<strong>Uso del aparato virtual.</strong> Elige la configuración del protón circular y activa <strong>A ciegas: ocultar predicciones y respuestas</strong>. Activa <strong>Mostrar regla</strong>, selecciona <strong>Diámetro</strong> en <strong>La regla mide</strong> y arrastra ambos extremos de la regla hasta lados opuestos de la trayectoria. Usa <strong>Iniciar el cronómetro</strong>, <strong>Detener el cronómetro</strong>, <strong>Reiniciar el cronómetro</strong> y <strong>Vueltas cronometradas</strong> para medir varias órbitas. <strong>Registrar lectura</strong> guarda tus mediciones de regla y cronómetro; <strong>Exportar a la hoja</strong> las envía a la tabla de datos. Grafica <strong>r en función de v</strong>. Para la botella, elige <strong>“Botella magnética”</strong> y fija <strong>Separación entre bobinas</strong>, <strong>Campo en el centro B₀</strong>, <strong>Rapidez v</strong>, <strong>Ángulo de paso α al inicio</strong> e <strong>Inicio a una distancia ρ del eje</strong>; lee <strong>Puntos de retorno hasta ahora</strong>, <strong>Periodo de rebote, medido</strong> y <strong>Momento magnético μ = mv⊥²/2B, ahora comparado con el inicio</strong>. Subir la <strong>Rapidez</strong> de reproducción a ×{#} o ×{#} ahorra espera; no cambia el movimiento. En la configuración de la botella, <strong>Registrar lectura</strong> guarda las lecturas que se muestran y <strong>Exportar a la hoja</strong> envía las filas de la botella a la Tabla {#}.",
"<span>A</span>Run/sample":
  "<span>A</span>Corrida/muestra",
"<span>B</span>\\(v\\) (m/s) or \\(I\\) (A)":
  "<span>B</span>\\(v\\) (m/s) o \\(I\\) (A)",
"<span>C</span>\\(B\\) direction and magnitude (T)":
  "<span>C</span>Dirección y magnitud de \\(B\\) (T)",
"<span>D</span>\\(r\\) (m) or thickness \\(t\\) (m)":
  "<span>D</span>\\(r\\) (m) o espesor \\(t\\) (m)",
"<span>E</span>Turns":
  "<span>E</span>Vueltas",
"<span>F</span>Elapsed time (s)":
  "<span>F</span>Tiempo transcurrido (s)",
"<span>G</span>\\(T\\) (s) or \\(V_H\\) (V)":
  "<span>G</span>\\(T\\) (s) o \\(V_H\\) (V)",
"Run/sample, row {#}":
  "Corrida/muestra, fila {#}",
"v (m/s) or I (A), row {#}":
  "v (m/s) o I (A), fila {#}",
"B direction and magnitude (T), row {#}":
  "Dirección y magnitud de B (T), fila {#}",
"r (m) or thickness t (m), row {#}":
  "r (m) o espesor t (m), fila {#}",
"Turns, row {#}":
  "Vueltas, fila {#}",
"Elapsed time (s), row {#}":
  "Tiempo transcurrido (s), fila {#}",
"T (s) or V_H (V), row {#}":
  "T (s) o V_H (V), fila {#}",
"The orbit rows fill this table: \\(v\\), \\(B\\), \\(r\\), Turns, Elapsed time and \\(T\\).":
  "Las filas de la órbita llenan esta tabla: \\(v\\), \\(B\\), \\(r\\), Vueltas, Tiempo transcurrido y \\(T\\).",
"<strong>Table {#}: magnetic bottle.</strong>":
  "<strong>Tabla {#}: botella magnética.</strong>",
"<span>B</span>Pitch angle \\(\\alpha\\) (°)":
  "<span>B</span>Ángulo de paso \\(\\alpha\\) (°)",
"<span>D</span>Escaped or trapped":
  "<span>D</span>Escapó o quedó atrapado",
"<span>E</span>Turning points":
  "<span>E</span>Puntos de retorno",
"<span>F</span>Bounce period (s)":
  "<span>F</span>Periodo de rebote (s)",
"<span>G</span>\\(\\mu\\) now against the start":
  "<span>G</span>\\(\\mu\\) ahora comparado con el inicio",
"Pitch angle α (°), row {#}":
  "Ángulo de paso α (°), fila {#}",
"B_0 (T), row {#}":
  "B_0 (T), fila {#}",
"Escaped or trapped, row {#}":
  "Escapó o quedó atrapado, fila {#}",
"Turning points, row {#}":
  "Puntos de retorno, fila {#}",
"Bounce period (s), row {#}":
  "Periodo de rebote (s), fila {#}",
"μ now against the start, row {#}":
  "μ ahora comparado con el inicio, fila {#}",
"Fit \\(r\\) against \\(v\\) and infer \\(\\lvert q\\rvert/m\\) from the slope and \\(B\\). Compare with the known particle ratio.":
  "Ajusta \\(r\\) contra \\(v\\) y deduce \\(\\lvert q\\rvert/m\\) a partir de la pendiente y de \\(B\\). Compara con la razón conocida de la partícula.",
"Compare your mean period with \\(2\\pi m/(\\lvert q\\rvert B)\\).":
  "Compara tu periodo medio con \\(2\\pi m/(\\lvert q\\rvert B)\\).",
"From the smallest trapped pitch angle \\(\\alpha^*\\) at {#} T, estimate the mirror ratio \\(B_{\\max}/B_0 = 1/\\sin^2\\alpha^*\\). Turn Blind off and compare with <strong>Mirror ratio B<sub>max</sub>/B<sub>{#}</sub></strong> and the loss cone.":
  "A partir del ángulo de paso atrapado más pequeño \\(\\alpha^*\\) a {#} T, estima la razón de espejo \\(B_{\\max}/B_0 = 1/\\sin^2\\alpha^*\\). Desactiva A ciegas y compara con <strong>Razón de espejo B<sub>max</sub>/B<sub>{#}</sub></strong> y el cono de pérdida.",
"Compare the bounce periods. How does the bounce period change as \\(\\alpha\\) approaches the loss cone?":
  "Compara los periodos de rebote. ¿Cómo cambia el periodo de rebote cuando \\(\\alpha\\) se acerca al cono de pérdida?",
"The mirror ratio depends only on the coil shape, so the loss cone is the same at {#} T. Why do the protons at {#}° and {#}° escape at {#} T anyway? Compare the orbit radius with the coil radius, {#} cm.":
  "La razón de espejo depende solo de la forma de las bobinas, así que el cono de pérdida es el mismo a {#} T. ¿Por qué escapan de todos modos los protones a {#}° y {#}° con {#} T? Compara el radio de la órbita con el radio de la bobina, {#} cm.",
"Earth’s field traps protons and electrons in the Van Allen belts. Why do charged particles reach the atmosphere mainly near the poles?":
  "El campo de la Tierra atrapa protones y electrones en los cinturones de Van Allen. ¿Por qué las partículas cargadas llegan a la atmósfera sobre todo cerca de los polos?",
"When you added v∥, what happened to the diameter and the {#} turn time? Check them against Before the lab {#}, then use the direction of \\(q\\mathbf v\\times\\mathbf B\\) to explain why the motion along \\(\\mathbf B\\) has the effect it does on the circle and the period.":
  "Cuando añadiste v∥, ¿qué pasó con el diámetro y con el tiempo de {#} vueltas? Compáralos con Antes del laboratorio {#}, y luego usa la dirección de \\(q\\mathbf v\\times\\mathbf B\\) para explicar por qué el movimiento a lo largo de \\(\\mathbf B\\) tiene el efecto que tiene sobre el círculo y el periodo.",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"Estimate radius uncertainty from the ruler’s screen resolution and placement. Timing several turns reduces the fractional error from starting and stopping; use simulation time rather than wall clock time. Record that the data are simulated.":
  "Estima la incertidumbre del radio a partir de la resolución de la regla en pantalla y de cómo la colocas. Cronometrar varias vueltas reduce el error fraccional de iniciar y detener; usa el tiempo de la simulación y no el del reloj de pared. Anota que los datos son simulados.",
"Give \\(\\lvert q\\rvert/m\\) with the standard error of the slope, and say whether it agrees with the known value within that error. Say whether your mean period agrees with \\(2\\pi m/(\\lvert q\\rvert B)\\) within the rounding of the timer reading. Give the range the mirror ratio \\(B_{\\max}/B_0\\) could have, given that {#}° smaller escapes.":
  "Da \\(\\lvert q\\rvert/m\\) con el error estándar de la pendiente, y di si concuerda con el valor conocido dentro de ese error. Di si tu periodo medio concuerda con \\(2\\pi m/(\\lvert q\\rvert B)\\) dentro del redondeo de la lectura del cronómetro. Da el intervalo en que podría estar la razón de espejo \\(B_{\\max}/B_0\\), sabiendo que {#}° menos escapa.",
"Prelab answers, orbit CSV, bottle table with the smallest trapped pitch angle and mirror ratio, the graph, inferred \\(\\lvert q\\rvert/m\\) and answers to the questions (and to Uncertainty, if assigned).":
  "Respuestas del prelaboratorio, el CSV de la órbita, la tabla de la botella con el ángulo de paso atrapado más pequeño y la razón de espejo, la gráfica, el valor inferido de \\(\\lvert q\\rvert/m\\) y las respuestas a las preguntas (y de Incertidumbre, si se asigna).",
"Field where the charge starts, the center of the bottle":
  "Campo donde parte la carga, el centro de la botella",
"Largest field on the charge's path":
  "Campo más grande en la trayectoria de la carga",
"Magnetic force":
  "Fuerza magnética",
"Current in the strip":
  "Corriente en la tira",
"Largest kinetic energy the cyclotron gives":
  "Mayor energía cinética que da el ciclotrón",
"Period of the circular motion":
  "Periodo del movimiento circular",
"Hall voltage":
  "Voltaje Hall",
"Pitch angle between the velocity and the field":
  "Ángulo de paso entre la velocidad y el campo",
"Cyclotron frequency":
  "Frecuencia de ciclotrón",
"Mass of the particle":
  "Masa de la partícula",
"Magnetic moment of the circling charge, mv⊥²/(2B)":
  "Momento magnético de la carga que gira, mv⊥²/(2B)",
"Charge of the particle or carrier":
  "Carga de la partícula o del portador",
"Radius of the circular path":
  "Radio de la trayectoria circular",
"Thickness of the strip":
  "Espesor de la tira",
"Speed of the particle":
  "Rapidez de la partícula",
"Velocity component along the field":
  "Componente de la velocidad a lo largo del campo",
"Velocity component across the field":
  "Componente de la velocidad perpendicular al campo",
"Charges in Magnetic Fields":
  "Cargas en campos magnéticos",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"Magnetic Motion and the Hall Effect | VirtualDemos":
  "Movimiento magnético y efecto Hall | VirtualDemos",
"Magnetic Motion and the Hall Effect":
  "Movimiento magnético y efecto Hall",
"Textbook: OpenStax <em>University Physics</em>, Vol. {#}, §§{#}, {#}–{#}. Access for free at https://openstax.org/details/books/university-physics-volume-{#}.":
  "Libro de texto: OpenStax <em>University Physics</em>, Vol. {#}, §§{#}, {#}–{#}. Acceso gratuito en https://openstax.org/details/books/university-physics-volume-{#}.",
"<strong>Setups in the demo:</strong> Circular motion; Electron vs proton; E × B drift; Velocity selector; Mass spectrometer; Cyclotron; Magnetic bottle; Hall effect.":
  "<strong>Configuraciones en la demo:</strong> Movimiento circular; Electrón contra protón; Deriva E × B; Selector de velocidades; Espectrómetro de masas; Ciclotrón; Botella magnética; Efecto Hall.",
"The Magnetic bottle setup computes the field of its two coils exactly (Biot–Savart for each ring) and steps the proton through it with the Boris method, which keeps the speed exact. The Hall effect setup starts the current at \\(t = 0\\) and shows the edge charge building up; its voltmeter reads the voltage now, so wait until it stops changing.":
  "La configuración Botella magnética calcula el campo de sus dos bobinas de manera exacta (Biot–Savart para cada anillo) y avanza el protón a través de él con el método de Boris, que mantiene exacta la rapidez. La configuración Efecto Hall enciende la corriente en \\(t = 0\\) y muestra cómo se acumula la carga en los bordes; su voltímetro lee el voltaje en ese momento, así que espera a que deje de cambiar.",
"Blind hides the r, T, f, turns, drift and pitch readouts, the r label, the circle’s center, the dashed path ahead and the period axis, and in the other setups the predicted speeds, landing points, \\(f_c\\) and \\(K_{\\max}\\). In the magnetic bottle it hides the largest field, the mirror ratio, the loss cone, the mirror prediction, the orbit radius and the period of one turn. In the Hall strip it renames the samples and hides the carriers, \\(n\\), \\(R_H\\), \\(v_d\\), the build up time and the path angle. The ruler, the timer, the settings, the Hall voltmeter and the speed and energy readouts stay.":
  "A ciegas oculta las lecturas de r, T, f, vueltas, deriva y paso, la etiqueta de r, el centro del círculo, la trayectoria discontinua por delante y el eje del periodo, y en las otras configuraciones las rapideces predichas, los puntos de llegada, \\(f_c\\) y \\(K_{\\max}\\). En la botella magnética oculta el campo más grande, la razón de espejo, el cono de pérdida, la predicción del espejo, el radio de la órbita y el periodo de una vuelta. En la tira Hall cambia el nombre de las muestras y oculta los portadores, \\(n\\), \\(R_H\\), \\(v_d\\), el tiempo de acumulación y el ángulo de la trayectoria. La regla, el cronómetro, la configuración, el voltímetro Hall y las lecturas de rapidez y energía se quedan.",
"Measure a charged particle’s orbit and period, find the loss cone of a magnetic bottle, then use Hall voltage to identify carrier sign and estimate carrier density.":
  "Mide la órbita y el periodo de una partícula cargada, encuentra el cono de pérdida de una botella magnética, y luego usa el voltaje Hall para identificar el signo de los portadores y estimar su densidad.",
"In a Hall strip (§{#}), charge builds up until the electric and magnetic forces on drifting carriers balance. For one carrier type,":
  "En una tira Hall (§{#}), la carga se acumula hasta que las fuerzas eléctrica y magnética sobre los portadores que derivan se equilibran. Para un solo tipo de portador,",
"\\[\\lvert V_H\\rvert=\\frac{I\\lvert B\\rvert}{n\\lvert q\\rvert t},\\]":
  "\\[\\lvert V_H\\rvert=\\frac{I\\lvert B\\rvert}{n\\lvert q\\rvert t},\\]",
"where \\(t\\) is thickness along \\(B\\). The voltage sign depends on carrier sign, field direction and which edge is connected to the positive meter lead.":
  "donde \\(t\\) es el espesor a lo largo de \\(B\\). El signo del voltaje depende del signo de los portadores, de la dirección del campo y de qué borde está conectado a la punta positiva del medidor.",
"Predict what reversing \\(B\\) does to the Hall voltage while conventional current keeps the same direction.":
  "Predice qué le hace invertir \\(B\\) al voltaje Hall mientras la corriente convencional mantiene la misma dirección.",
"Follow the real apparatus limits for magnet current and Hall sample current. Switch off before rewiring, keep magnetic materials away from the pole gap, and do not touch an energized electron beam tube.":
  "Respeta los límites del aparato real para la corriente del imán y la corriente de la muestra Hall. Apaga antes de recablear, mantén los materiales magnéticos lejos del entrehierro, y no toques un tubo de haz de electrones energizado.",
"<strong>Particle orbit.</strong> Keep particle type and \\(B\\) fixed. Take five speeds, measuring radius and the time for several complete turns. Repeat one speed with a different \\(B\\). Use a perpendicular launch and no electric field.":
  "<strong>Órbita de la partícula.</strong> Mantén fijos el tipo de partícula y \\(B\\). Toma cinco rapideces, midiendo el radio y el tiempo de varias vueltas completas. Repite una rapidez con un \\(B\\) distinto. Usa un lanzamiento perpendicular y sin campo eléctrico.",
"<strong>Magnetic bottle.</strong> Use protons at \\(v = 1.0\\times10^5\\) m/s, starting on the axis at the center, with the coils {#} cm apart and \\(B_0 = 0.20\\) T. Launch at pitch angles {#}°, {#}°, {#}°, {#}° and {#}°. For each, record whether the proton escapes through a coil or stays trapped (several turning points), and for a trapped proton the bounce period. Then narrow the search in {#}° steps to find the smallest pitch angle that stays trapped. Repeat {#}° and {#}° at \\(B_0 = 0.05\\) T and watch the magnetic moment.":
  "<strong>Botella magnética.</strong> Usa protones con \\(v = 1.0\\times10^5\\) m/s, que parten sobre el eje en el centro, con las bobinas a {#} cm una de otra y \\(B_0 = 0.20\\) T. Lánzalos con ángulos de paso de {#}°, {#}°, {#}°, {#}° y {#}°. Para cada uno, anota si el protón escapa a través de una bobina o se queda atrapado (varios puntos de retorno), y para un protón atrapado, el periodo de rebote. Luego afina la búsqueda en pasos de {#}° para encontrar el ángulo de paso más pequeño que queda atrapado. Repite {#}° y {#}° con \\(B_0 = 0.05\\) T y observa el momento magnético.",
"<strong>Hall strip.</strong> Keep sample and thickness fixed. Start the current and wait until the Hall voltage stops changing before you read it. At \\(I = 20\\ \\text{mA}\\), measure Hall voltage at \\(B\\) magnitudes {#}, {#}, {#}, {#} and {#} T. Reverse \\(B\\) and repeat two points. Then keep \\(B\\) fixed and vary \\(I\\). Compare samples and repeat one setting at twice the thickness. Draw the current, field direction, top edge and bottom edge.":
  "<strong>Tira Hall.</strong> Mantén fijos la muestra y el espesor. Enciende la corriente y espera a que el voltaje Hall deje de cambiar antes de leerlo. Con \\(I = 20\\ \\text{mA}\\), mide el voltaje Hall con magnitudes de \\(B\\) de {#}, {#}, {#}, {#} y {#} T. Invierte \\(B\\) y repite dos puntos. Luego mantén \\(B\\) fijo y varía \\(I\\). Compara las muestras y repite un ajuste con el doble de espesor. Dibuja la corriente, la dirección del campo, el borde superior y el borde inferior.",
"<strong>Using the virtual apparatus.</strong> Choose the circular proton setup and enable <strong>Blind: hide predictions and answers</strong>. Turn on <strong>Show ruler</strong>, select <strong>Diameter</strong> under <strong>Ruler reads</strong>, and drag both ruler ends onto opposite sides of the track. Use <strong>Start timer</strong>, <strong>Stop timer</strong>, <strong>Reset timer</strong> and <strong>Turns timed</strong> to measure several orbits. <strong>Record reading</strong> stores your ruler/timer measurements; <strong>Export to worksheet</strong> sends them to the Data table. Plot <strong>r against v</strong> and <strong>T against v</strong>. For the bottle, choose <strong>Magnetic bottle</strong> and set <strong>Coil spacing</strong>, <strong>Field at the center B₀</strong>, <strong>Speed v</strong>, <strong>Pitch angle α at the start</strong> and <strong>Start off the axis by ρ</strong>; read <strong>Turning points so far</strong>, <strong>Bounce period, measured</strong> and <strong>Magnetic moment μ = mv⊥²/2B, now against the start</strong>. Raising the playback <strong>Speed</strong> to ×{#} or ×{#} saves waiting; it does not change the motion. For the Hall part, choose <strong>Hall effect</strong> and use <strong>Current I</strong>, <strong>Field |B| at the strip</strong>, <strong>Thickness t (along B)</strong> and <strong>⊗ Into page</strong> / <strong>⊙ Out</strong>. Blind gives anonymous samples; leave it on until you infer the carrier sign and density. <strong>Hall voltage now, V<sub>top</sub> − V<sub>bottom</sub></strong> is the strip’s voltmeter. In the bottle and Hall setups, <strong>Record reading</strong> stores the readouts shown and <strong>Export to worksheet</strong> sends Hall rows to the Data table and bottle rows to Table {#}.":
  "<strong>Uso del aparato virtual.</strong> Elige la configuración circular con protón y activa <strong>A ciegas: ocultar predicciones y respuestas</strong>. Activa <strong>Mostrar la regla</strong>, elige <strong>Diámetro</strong> en <strong>La regla mide</strong>, y arrastra ambos extremos de la regla a lados opuestos de la trayectoria. Usa <strong>Iniciar el cronómetro</strong>, <strong>Detener el cronómetro</strong>, <strong>Reiniciar el cronómetro</strong> y <strong>Vueltas cronometradas</strong> para medir varias órbitas. <strong>Registrar lectura</strong> guarda tus mediciones con la regla y el cronómetro; <strong>Exportar a la hoja</strong> las envía a la tabla de Datos. Grafica <strong>r en función de v</strong> y <strong>T en función de v</strong>. Para la botella, elige <strong>Botella magnética</strong> y ajusta <strong>Separación entre bobinas</strong>, <strong>Campo en el centro B₀</strong>, <strong>Rapidez v</strong>, <strong>Ángulo de paso α al inicio</strong> e <strong>Inicio a una distancia ρ del eje</strong>; lee <strong>Puntos de retorno hasta ahora</strong>, <strong>Periodo de rebote, medido</strong> y <strong>Momento magnético μ = mv⊥²/2B, ahora comparado con el inicio</strong>. Subir la <strong>Rapidez</strong> de reproducción a ×{#} o ×{#} ahorra espera; no cambia el movimiento. Para la parte Hall, elige <strong>Efecto Hall</strong> y usa <strong>Corriente I</strong>, <strong>Campo |B| en la tira</strong>, <strong>Espesor t (a lo largo de B)</strong> y <strong>⊗ Hacia dentro</strong> / <strong>⊙ Hacia fuera</strong>. A ciegas da muestras anónimas; déjalo activado hasta que deduzcas el signo y la densidad de los portadores. <strong>Voltaje Hall ahora, V<sub>top</sub> − V<sub>bottom</sub></strong> es el voltímetro de la tira. En la botella y en el efecto Hall, <strong>Registrar lectura</strong> guarda las lecturas que se muestran y <strong>Exportar a la hoja</strong> envía las filas Hall a la tabla de Datos y las de la botella a la Tabla {#}.",
"Keep separate copies for the orbit and Hall measurements. Label the last column and state meter polarity.":
  "Usa copias separadas para las mediciones de órbita y las Hall. Etiqueta la última columna e indica la polaridad del medidor.",
"Plot \\(T\\) against \\(v\\). Compare your mean period with \\(2\\pi m/(\\lvert q\\rvert B)\\).":
  "Grafica \\(T\\) contra \\(v\\). Compara tu periodo medio con \\(2\\pi m/(\\lvert q\\rvert B)\\).",
"Plot \\(V_H\\) against signed \\(B_z\\), taking out of the page as positive. Use the current direction and meter polarity to derive the slope’s sign before identifying carriers.":
  "Grafica \\(V_H\\) contra \\(B_z\\) con signo, tomando hacia fuera de la página como positivo. Usa la dirección de la corriente y la polaridad del medidor para deducir el signo de la pendiente antes de identificar los portadores.",
"Infer \\(n\\) from the slope magnitude \\(I/(n\\lvert q\\rvert t)\\), taking \\(\\lvert q\\rvert = e\\). Check the current and thickness scalings and reveal the sample labels afterward.":
  "Deduce \\(n\\) a partir de la magnitud de la pendiente \\(I/(n\\lvert q\\rvert t)\\), tomando \\(\\lvert q\\rvert = e\\). Comprueba cómo escala con la corriente y el espesor, y después revela las etiquetas de las muestras.",
"Estimate radius uncertainty from the ruler’s screen resolution and placement. Timing several turns reduces the fractional error from starting and stopping; use simulation time rather than wall clock time. Include current, field, thickness and voltage resolution in the Hall density estimate. Record whether the data are simulated; repeated deterministic readings are not independent noisy experiments.":
  "Estima la incertidumbre del radio a partir de la resolución en pantalla de la regla y de su colocación. Cronometrar varias vueltas reduce el error fraccional del inicio y la detención; usa el tiempo de la simulación y no el del reloj de pared. Incluye la resolución de la corriente, el campo, el espesor y el voltaje en la estimación de la densidad Hall. Registra si los datos son simulados; lecturas deterministas repetidas no son experimentos ruidosos independientes.",
"Why does \\(r\\) change with speed while the nonrelativistic period does not?":
  "¿Por qué \\(r\\) cambia con la rapidez mientras que el periodo no relativista no?",
"Why does reversing \\(q\\) reverse curvature without changing the magnetic force’s work?":
  "¿Por qué invertir \\(q\\) invierte la curvatura sin cambiar el trabajo de la fuerza magnética?",
"Why can Hall voltage reveal carrier sign when an ordinary resistance measurement cannot?":
  "¿Por qué el voltaje Hall puede revelar el signo de los portadores cuando una medición ordinaria de resistencia no puede?",
"Why is the Hall voltage larger for a thinner strip at fixed current?":
  "¿Por qué el voltaje Hall es mayor para una tira más delgada a corriente fija?",
"Prelab answers, orbit CSV, bottle table with the smallest trapped pitch angle and mirror ratio, Hall data and polarity sketch, three graphs, inferred \\(\\lvert q\\rvert/m\\) and \\(n\\) with uncertainty, scaling checks and answers to the questions.":
  "Respuestas previas al laboratorio, CSV de la órbita, tabla de la botella con el ángulo de paso atrapado más pequeño y la razón de espejo, datos Hall y esquema de polaridad, tres gráficas, \\(\\lvert q\\rvert/m\\) y \\(n\\) deducidos con su incertidumbre, comprobaciones de escalamiento y respuestas a las preguntas.",
"Field component out of the page":
  "Componente del campo hacia fuera de la página",
"Hall coefficient":
  "Coeficiente Hall",
"Density of charge carriers in the Hall strip":
  "Densidad de portadores de carga en la tira Hall",
"Drift velocity of the carriers":
  "Velocidad de deriva de los portadores"
});
