/* ws/fluids in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/fluids', {
"Investigation/liquid":
  "Investigación/líquido",
"Depth h (m) or diameters D_1, D_2 (m)":
  "Profundidad h (m) o diámetros D_1, D_2 (m)",
"Pressure (Pa) or head h_1, h_2 (m)":
  "Presión (Pa) o carga h_1, h_2 (m)",
"Block volume (m³)":
  "Volumen del bloque (m³)",
"Air weight (N)":
  "Peso en el aire (N)",
"Scale reading (N)":
  "Lectura de la balanza (N)",
"Weight in air W (N)":
  "Peso en el aire W (N)",
"Scale reading in water T (N)":
  "Lectura de la balanza en agua T (N)",
"Water caught V (m³)":
  "Agua recogida V (m³)",
"ρ = W/(gV) (kg/m³)":
  "ρ = W/(gV) (kg/m³)",
"Pressure, Buoyancy and Flow | VirtualDemos":
  "Presión, flotación y flujo | VirtualDemos",
"Pressure, Buoyancy and Flow":
  "Presión, flotación y flujo",
"<strong>Setups in the demo:</strong> “Pressure grows with depth”; “Floating and sinking”; “Iceberg”; “Weighing in water (Archimedes)”; “Mystery blocks: name the metal”; “Venturi tube”; “Torricelli’s tank”.":
  "<strong>Configuraciones en la demo:</strong> “La presión crece con la profundidad”; “Flotar y hundirse”; “Iceberg”; “Pesar en agua (Arquímedes)”; “Bloques misteriosos: identifica el metal”; “Tubo de Venturi”; “Tanque de Torricelli”.",
"Pressure: drag the probe up and down, or set it exactly with the Probe depth slider on the Tank and probe card, and read the depth ruler and the pressure gauge. Gauge and Absolute switch what the gauge shows.":
  "Presión: arrastra la sonda hacia arriba y abajo, o fíjala con exactitud con el control deslizante Profundidad de la sonda de la tarjeta Tanque y sonda, y lee la regla de profundidad y el manómetro. Manométrica y Absoluta cambian lo que muestra el manómetro.",
"Buoyancy: drag the block anywhere and let go; drag the grip on its corner to resize it. With the spring scale on, drag the scale up and down to lower the block into the liquid, and wait for the reading to settle.":
  "Flotación: arrastra el bloque a cualquier lugar y suéltalo; arrastra el agarre de su esquina para cambiar su tamaño. Con la balanza de resorte activada, arrastra la balanza hacia arriba y abajo para bajar el bloque al líquido, y espera a que la lectura se estabilice.",
"Flow: drag the grip on the throat wall to narrow or widen it, the grip on the inlet wall for \\(D_1\\), the round grip on the arrow for the inlet speed and the first standpipe’s level for the inlet pressure.":
  "Flujo: arrastra el agarre en la pared de la garganta para estrecharla o ensancharla, el agarre en la pared de la entrada para \\(D_1\\), el agarre redondo de la flecha para la rapidez de entrada y el nivel del primer tubo piezométrico para la presión de entrada.",
"Mystery blocks: five lettered metal cubes whose size and density are hidden. Weigh one on the spring scale, lower it into the full overflow can and read the water caught in the beaker (to {#} cm³).":
  "Bloques misteriosos: cinco cubos metálicos con letras cuyo tamaño y densidad están ocultos. Pesa uno en la balanza de resorte, bájalo al recipiente de desborde lleno y lee el agua recogida en el vaso (con resolución de {#} cm³).",
"Two liquids (in the Barometer scene): pour a lighter liquid into one arm of a U tube of water or mercury and read the heights of both liquids above the interface. The mystery oil’s density is hidden.":
  "Dos líquidos (en la escena Barómetro): vierte un líquido más ligero en un brazo de un tubo en U con agua o mercurio y lee las alturas de ambos líquidos sobre la interfaz. La densidad del aceite misterioso está oculta.",
"Record reading stores the current readings; Export to worksheet sends them here. Blind hides the model graph, the formula line, the force arrows, the computed pressures and \\(\\Delta h\\) and the worked numbers in the hints; the instruments stay.":
  "Registrar lectura guarda las lecturas actuales; Exportar a la hoja las envía aquí. A ciegas oculta la gráfica del modelo, la línea de la fórmula, las flechas de fuerza, las presiones calculadas y \\(\\Delta h\\), y los números resueltos de las pistas; los instrumentos se quedan.",
"\\(g = 9.81\\ \\text{m/s}^2\\) and standard air pressure \\(P_0 = 101.325\\ \\text{kPa}\\) on every free surface. Liquids: water {#}, oil {#}, seawater {#} and mercury {#} {#} kg/m³, all incompressible.":
  "\\(g = 9.81\\ \\text{m/s}^2\\) y presión atmosférica estándar \\(P_0 = 101.325\\ \\text{kPa}\\) en cada superficie libre. Líquidos: agua {#}, aceite {#}, agua de mar {#} y mercurio {#} {#} kg/m³, todos incompresibles.",
"Pressure: a liquid at rest, \\(P = P_0 + \\rho g d\\); the gauge reads to {#} Pa.":
  "Presión: un líquido en reposo, \\(P = P_0 + \\rho g d\\); el manómetro lee con resolución de {#} Pa.",
"Buoyancy: a cube in a tank {#} cm by {#} cm, pushed up by \\(\\rho_f V_{\\rm sub} g\\), with a small linear drag so it settles; the spring scale reads the string tension.":
  "Flotación: un cubo en un tanque de {#} cm por {#} cm, empujado hacia arriba por \\(\\rho_f V_{\\rm sub} g\\), con un pequeño arrastre lineal para que se estabilice; la balanza de resorte lee la tensión de la cuerda.",
"Flow: ideal flow (incompressible, inviscid, steady, uniform across each section) in a horizontal pipe; each open standpipe shows the gauge pressure at the pipe axis. If the throat pressure would fall below the liquid’s vapor pressure ({#} Pa for water) the demo flags cavitation and the ideal result no longer describes a real flow.":
  "Flujo: flujo ideal (incompresible, no viscoso, estacionario, uniforme en cada sección) en un tubo horizontal; cada tubo piezométrico abierto muestra la presión manométrica en el eje del tubo. Si la presión en la garganta cayera por debajo de la presión de vapor del líquido ({#} Pa para el agua) la demo señala cavitación y el resultado ideal ya no describe un flujo real.",
"Infer liquid density from pressure, test Archimedes’ principle and compare continuity with Bernoulli’s equation.":
  "Infiere la densidad de un líquido a partir de la presión, pon a prueba el principio de Arquímedes y compara la continuidad con la ecuación de Bernoulli.",
"At depth \\(d\\) in a liquid of density \\(\\rho\\) (§{#}), the absolute pressure is the atmospheric pressure \\(P_0\\) plus the gauge pressure \\(\\rho gd\\):":
  "A una profundidad \\(d\\) en un líquido de densidad \\(\\rho\\) (§{#}), la presión absoluta es la presión atmosférica \\(P_0\\) más la presión manométrica \\(\\rho gd\\):",
"\\[P=P_0+\\rho gd.\\]":
  "\\[P=P_0+\\rho gd.\\]",
"The buoyant force equals the weight of displaced liquid, of density \\(\\rho_f\\) and volume \\(V_{sub}\\), the submerged volume (§{#}):":
  "La fuerza de flotación es igual al peso del líquido desplazado, de densidad \\(\\rho_f\\) y volumen \\(V_{sub}\\), el volumen sumergido (§{#}):",
"\\[F_B=\\rho_f gV_{sub}.\\]":
  "\\[F_B=\\rho_f gV_{sub}.\\]",
"For steady incompressible flow (§§{#}–{#}),":
  "Para un flujo estacionario incompresible (§§{#}–{#}),",
"\\[\\begin{gathered} A_1v_1=A_2v_2, \\\\[4pt] P+\\frac12\\rho v^2+\\rho gy=\\text{constant}. \\end{gathered}\\]":
  "\\[\\begin{gathered} A_1v_1=A_2v_2, \\\\[4pt] P+\\frac12\\rho v^2+\\rho gy=\\text{constant}. \\end{gathered}\\]",
"A horizontal constriction trades pressure for flow speed when energy losses are negligible.":
  "Un estrechamiento horizontal intercambia presión por rapidez de flujo cuando las pérdidas de energía son despreciables.",
"What are the slope and intercept of gauge pressure against depth?":
  "¿Cuáles son la pendiente y la ordenada al origen de la presión manométrica en función de la profundidad?",
"How can a spring scale reading determine buoyant force?":
  "¿Cómo puede una lectura de la balanza de resorte determinar la fuerza de flotación?",
"If a pipe’s diameter halves at fixed flow rate, by what factor does its speed change?":
  "Si el diámetro de un tubo se reduce a la mitad con un caudal fijo, ¿por qué factor cambia su rapidez?",
"Water flows along a horizontal pipe into a narrow throat, where it moves faster. Is the pressure in the throat higher than, lower than or the same as in the wide part of the pipe?":
  "El agua fluye por una tubería horizontal hacia una garganta estrecha, donde se mueve más rápido. ¿La presión en la garganta es mayor, menor o igual que en la parte ancha de la tubería?",
"Keep water away from electrical equipment. Secure real pressure tubing and hanging masses, use a spill tray, and do not handle mercury without an approved laboratory procedure.":
  "Mantén el agua lejos del equipo eléctrico. Asegura los tubos de presión reales y las masas colgantes, usa una charola antiderrames, y no manipules mercurio sin un procedimiento de laboratorio aprobado.",
"<strong>Pressure.</strong> Press the <strong>“Pressure grows with depth”</strong> setup, press <strong>Gauge</strong> so the gauge shows gauge pressure, and pick <strong>Water</strong> under Liquid. Set the probe with the <strong>Probe depth</strong> slider (drag close, then arrow keys, {#} m a press) and press <strong>Record reading</strong> under Readings at five depths spread over the liquid (for example {#}, {#}, {#}, {#} and {#} m). Also compare absolute and gauge pressure at one depth: read the gauge after pressing <strong>Absolute</strong>, then <strong>Gauge</strong>.":
  "<strong>Presión.</strong> Pulsa la configuración <strong>“La presión crece con la profundidad”</strong>, pulsa <strong>Manométrica</strong> para que el manómetro muestre la presión manométrica, y elige <strong>Agua</strong> en Líquido. Fija la sonda con el control <strong>Profundidad de la sonda</strong> (arrastra cerca y luego las flechas, {#} m por pulsación) y pulsa <strong>Registrar lectura</strong> en Lecturas a cinco profundidades repartidas por el líquido (por ejemplo {#}, {#}, {#}, {#} y {#} m). Compara también la presión absoluta y la manométrica a una profundidad: lee el manómetro después de pulsar <strong>Absoluta</strong> y luego <strong>Manométrica</strong>.",
"<strong>Flow.</strong> Press the <strong>“Venturi tube”</strong> setup (a horizontal pipe). Hold <strong>Pipe diameter D₁</strong> and <strong>Inlet speed v₁</strong> fixed; set the <strong>Throat diameter D₂</strong> slider to at least five settings. At each, press <strong>Record reading</strong>: it stores the two diameters, the flow meter \\(Q\\) and both standpipe heads \\(h_1\\) and \\(h_2\\). If the demo says No reading, widen the throat. Avoid settings where cavitation or an empty standpipe prevents the required pressure measurement.":
  "<strong>Flujo.</strong> Pulsa la configuración <strong>“Tubo de Venturi”</strong> (un tubo horizontal). Mantén fijos <strong>Diámetro del tubo D₁</strong> y <strong>Rapidez de entrada v₁</strong>; fija el control <strong>Diámetro de la garganta D₂</strong> en al menos cinco valores. En cada uno, pulsa <strong>Registrar lectura</strong>: guarda los dos diámetros, el medidor de flujo \\(Q\\) y las alturas de ambos tubos verticales \\(h_1\\) y \\(h_2\\). Si el demo dice Sin lectura, ensancha la garganta. Evita los ajustes donde la cavitación o un tubo vertical vacío impidan la medición de presión necesaria.",
"<strong>Using the virtual apparatus.</strong> Tick <strong>Blind: hide predictions and answers</strong> (in the Lab fold); the instruments stay visible. For pressure, read the depth ruler and the gauge at each depth, and read both gauge and absolute pressure at one depth. For flow, keep the pipe diameter \\(D_1\\) and the inlet speed \\(v_1\\) fixed while you change the throat diameter \\(D_2\\), and read the flow meter and both standpipes. Press <strong>Export to worksheet</strong> when you finish each investigation, then <strong>Clear</strong>, so each one gets its own copy of the Data table.":
  "<strong>Uso del aparato virtual.</strong> Marca <strong>A ciegas: ocultar predicciones y respuestas</strong> (en el pliegue Laboratorio); los instrumentos siguen visibles. Para la presión, lee la regla de profundidad y el manómetro a cada profundidad, y lee tanto la presión manométrica como la absoluta a una profundidad. Para el flujo, mantén fijos el diámetro del tubo \\(D_1\\) y la rapidez de entrada \\(v_1\\) mientras cambias el diámetro de la garganta \\(D_2\\), y lee el medidor de flujo y ambos tubos verticales. Pulsa <strong>Exportar a la hoja</strong> cuando termines cada investigación y luego <strong>Borrar</strong>, para que cada una tenga su propia copia de la tabla de datos.",
"<strong>Density by displacement.</strong> Press the <strong>“Mystery blocks: name the metal”</strong> setup and use the blocks as it opens them (<strong>New mystery set</strong> changes every block). Tick <strong>Spring scale</strong> and <strong>Overflow can</strong>. For each of the blocks A to E (pick it with its letter button), drag the scale down until the block is completely under the water in the full overflow can, let the reading settle, and press <strong>Record reading</strong>: the row stores its weight in air, the scale reading and the water caught in the beaker. Export the five readings; they go to Table {#}.":
  "<strong>Densidad por desplazamiento.</strong> Pulsa la configuración <strong>“Bloques misteriosos: identifica el metal”</strong> y usa los bloques como los abre (<strong>Nuevo juego misterioso</strong> cambia todos los bloques). Marca <strong>Dinamómetro</strong> y <strong>Vaso de derrame</strong>. Para cada uno de los bloques de la A a la E (elígelo con su botón de letra), arrastra la báscula hacia abajo hasta que el bloque quede completamente bajo el agua en el vaso de derrame lleno, deja que la lectura se estabilice y pulsa <strong>Registrar lectura</strong>: la fila guarda su peso en el aire, la lectura de la báscula y el agua recogida en el vaso. Exporta las cinco lecturas; van a la Tabla {#}.",
"<span>A</span>Investigation/liquid":
  "<span>A</span>Investigación/líquido",
"<span>B</span>Depth \\(h\\) (m) or diameters \\(D_1, D_2\\) (m)":
  "<span>B</span>Profundidad \\(h\\) (m) o diámetros \\(D_1, D_2\\) (m)",
"<span>C</span>Pressure (Pa) or head \\(h_1, h_2\\) (m)":
  "<span>C</span>Presión (Pa) o carga \\(h_1, h_2\\) (m)",
"<span>D</span>Block volume (m³)":
  "<span>D</span>Volumen del bloque (m³)",
"<span>E</span>Air weight (N)":
  "<span>E</span>Peso en el aire (N)",
"<span>F</span>Scale reading (N)":
  "<span>F</span>Lectura de la balanza (N)",
"Investigation/liquid, row {#}":
  "Investigación/líquido, fila {#}",
"Depth h (m) or diameters D_1, D_2 (m), row {#}":
  "Profundidad h (m) o diámetros D_1, D_2 (m), fila {#}",
"Pressure (Pa) or head h_1, h_2 (m), row {#}":
  "Presión (Pa) o carga h_1, h_2 (m), fila {#}",
"Block volume (m³), row {#}":
  "Volumen del bloque (m³), fila {#}",
"Air weight (N), row {#}":
  "Peso en el aire (N), fila {#}",
"Scale reading (N), row {#}":
  "Lectura de la balanza (N), fila {#}",
"Q (m³/s), row {#}":
  "Q (m³/s), fila {#}",
"Depth h (m) or diameters D₁, D₂ (m)":
  "Profundidad h (m) o diámetros D₁, D₂ (m)",
"Pressure (Pa) or head h₁, h₂ (m)":
  "Presión (Pa) o carga h₁, h₂ (m)",
"Keep a separate copy for each part and label unused columns. Convert kPa, cm and L/s to SI before calculating.":
  "Usa una copia aparte para cada parte y rotula las columnas que no uses. Convierte kPa, cm y L/s al SI antes de calcular.",
"<strong>Table {#}: density by displacement.</strong>":
  "<strong>Tabla {#}: densidad por desplazamiento.</strong>",
"<span>A</span>Block":
  "<span>A</span>Bloque",
"<span>B</span>Weight in air \\(W\\) (N)":
  "<span>B</span>Peso en el aire \\(W\\) (N)",
"<span>C</span>Scale reading in water \\(T\\) (N)":
  "<span>C</span>Lectura de la balanza en agua \\(T\\) (N)",
"<span>D</span>Water caught \\(V\\) (m³)":
  "<span>D</span>Agua recogida \\(V\\) (m³)",
"<span>E</span>\\(\\rho = W/(gV)\\) (kg/m³)":
  "<span>E</span>\\(\\rho = W/(gV)\\) (kg/m³)",
"<span>F</span>Material":
  "<span>F</span>Material",
"Block, row {#}":
  "Bloque, fila {#}",
"Weight in air W (N), row {#}":
  "Peso en el aire W (N), fila {#}",
"Scale reading in water T (N), row {#}":
  "Lectura de la balanza en agua T (N), fila {#}",
"Water caught V (m³), row {#}":
  "Agua recogida V (m³), fila {#}",
"ρ = W/(gV) (kg/m³), row {#}":
  "ρ = W/(gV) (kg/m³), fila {#}",
"W - T (N), row {#}":
  "W - T (N), fila {#}",
"Fit gauge pressure against depth and infer \\(\\rho\\) from \\(\\text{slope}/g\\).":
  "Ajusta la presión manométrica en función de la profundidad e infiere \\(\\rho\\) a partir de \\(\\text{slope}/g\\).",
"Infer \\(v_1\\) and \\(v_2\\) from \\(Q/A\\). Calculate the pressure difference from Bernoulli and compare with \\(\\rho g(h_1 - h_2)\\).":
  "Infiere \\(v_1\\) y \\(v_2\\) a partir de \\(Q/A\\). Calcula la diferencia de presión con Bernoulli y compárala con \\(\\rho g(h_1 - h_2)\\).",
"Explain which assumptions would fail for viscous flow, strong turbulence or cavitation.":
  "Explica qué suposiciones fallarían para un flujo viscoso, una turbulencia fuerte o la cavitación.",
"For each block in Table {#}, find \\(\\rho = W/(gV)\\) and name the metal from the densities {#} (magnesium), {#} (aluminum), {#} (titanium), {#} (zinc), {#} (iron), {#} (copper), {#} (silver), {#} (lead) and {#} kg/m³ (gold). Then compare \\(W - T\\) with the weight of the water caught, \\(\\rho_w g V\\).":
  "Para cada bloque de la Tabla {#}, encuentra \\(\\rho = W/(gV)\\) y nombra el metal a partir de las densidades {#} (magnesio), {#} (aluminio), {#} (titanio), {#} (zinc), {#} (hierro), {#} (cobre), {#} (plata), {#} (plomo) y {#} kg/m³ (oro). Luego compara \\(W - T\\) con el peso del agua recogida, \\(\\rho_w g V\\).",
"From your Flow readings, give the standpipe heads \\(h_1\\) (wide part) and \\(h_2\\) (throat) for your widest and narrowest throats. Which way did the pressure change in the throat, and is that what you expected in Before the lab {#}? Use Bernoulli’s equation, and Newton’s second law for the water as it enters the throat, to explain it. Does a higher absolute pressure necessarily mean a larger pressure difference driving flow?":
  "A partir de tus lecturas de Flujo, da las alturas de los tubos verticales \\(h_1\\) (parte ancha) y \\(h_2\\) (garganta) para tus gargantas más ancha y más angosta. ¿Hacia dónde cambió la presión en la garganta, y es lo que esperabas en Antes del laboratorio {#}? Usa la ecuación de Bernoulli y la segunda ley de Newton para el agua al entrar a la garganta para explicarlo. ¿Una presión absoluta mayor significa necesariamente una mayor diferencia de presión que impulsa el flujo?",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"Propagate depth, diameter and scale resolution. Areas depend on diameter squared, and the dynamic pressure term depends on speed squared. Small differences between large pressure heads can be poorly resolved. Distinguish measurement resolution from the ideal model’s omission of viscous losses. Do not treat a cavitation warning as another ordinary steady flow data point. The beaker reads to {#} cm³ and the scale to {#} N, so the smallest block has the largest fractional uncertainty in its density.":
  "Propaga la resolución de la profundidad, el diámetro y la báscula. Las áreas dependen del diámetro al cuadrado, y el término de presión dinámica depende de la rapidez al cuadrado. Las diferencias pequeñas entre cargas de presión grandes pueden resolverse mal. Distingue la resolución de la medición de la omisión de las pérdidas viscosas en el modelo ideal. No trates una advertencia de cavitación como otro punto ordinario de flujo estacionario. El vaso lee a {#} cm³ y la báscula a {#} N, así que el bloque más pequeño tiene la mayor incertidumbre fraccional en su densidad.",
"Prelab answers, raw data/CSV, density fit, the Venturi calculations, the five metals, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.":
  "Respuestas del prelaboratorio, datos sin procesar/CSV, el ajuste de la densidad, los cálculos del Venturi, los cinco metales y las respuestas a las preguntas (y de Incertidumbre, si se asigna). Identifica los datos simulados.",
"Density of the block, from its weight and the water it pushed out":
  "Densidad del bloque, a partir de su peso y del agua que desplazó",
"Cross section of the pipe":
  "Sección transversal del tubo",
"Cross section at the inlet":
  "Sección transversal en la entrada",
"Cross section at the throat":
  "Sección transversal en la garganta",
"Diameter of the pipe at the inlet":
  "Diámetro del tubo en la entrada",
"Diameter of the throat":
  "Diámetro de la garganta",
"Difference between the standpipe heights":
  "Diferencia entre las alturas de los tubos piezométricos",
"Buoyant force":
  "Fuerza de flotación",
"Absolute pressure":
  "Presión absoluta",
"Atmospheric pressure":
  "Presión atmosférica",
"Volume flow rate":
  "Caudal volumétrico",
"Spring scale reading with the block in the liquid":
  "Lectura de la balanza de resorte con el bloque en el líquido",
"Volume of water caught in the beaker":
  "Volumen de agua recogida en el vaso",
"Submerged volume":
  "Volumen sumergido",
"Weight of the block in air":
  "Peso del bloque en el aire",
"Depth below the surface":
  "Profundidad bajo la superficie",
"Depth":
  "Profundidad",
"Height of the liquid in the inlet standpipe":
  "Altura del líquido en el tubo piezométrico de entrada",
"Height of the liquid in the throat standpipe":
  "Altura del líquido en el tubo piezométrico de la garganta",
"Density of the liquid":
  "Densidad del líquido",
"Density of the displaced liquid":
  "Densidad del líquido desplazado",
"Density of water":
  "Densidad del agua",
"Flow speed":
  "Rapidez del flujo",
"Flow speed at the inlet":
  "Rapidez del flujo en la entrada",
"Flow speed at the throat":
  "Rapidez del flujo en la garganta",
"Height":
  "Altura",
"Fluids":
  "Fluidos",
"Does a higher absolute pressure necessarily mean a larger pressure difference driving flow?":
  "¿Una presión absoluta más alta significa necesariamente una mayor diferencia de presión que impulsa el flujo?",
"Two blocks of the same metal but different sizes are weighed this way. Which of W, V and ρ differ between them?":
  "Dos bloques del mismo metal pero de distinto tamaño se pesan de esta manera. ¿Cuáles de W, V y ρ difieren entre ellos?",
"For each block in Table {#}, find \\(\\rho = W/(gV)\\) and name the metal from the densities {#} (magnesium), {#} (aluminum), {#} (titanium), {#} (zinc), {#} (iron), {#} (copper), {#} {#} (silver), {#} {#} (lead) and {#} {#} kg/m³ (gold). Then compare \\(W - T\\) with the weight of the water caught, \\(\\rho_w g V\\).":
  "Para cada bloque de la Tabla {#}, encuentra \\(\\rho = W/(gV)\\) e identifica el metal con las densidades {#} (magnesio), {#} (aluminio), {#} (titanio), {#} (zinc), {#} (hierro), {#} (cobre), {#} {#} (plata), {#} {#} (plomo) y {#} {#} kg/m³ (oro). Luego compara \\(W - T\\) con el peso del agua recogida, \\(\\rho_w g V\\).",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"Poured liquid":
  "Líquido vertido",
"Height above the interface h_1 (cm)":
  "Altura sobre la interfaz h_1 (cm)",
"Water above the interface h_2 (cm)":
  "Agua sobre la interfaz h_2 (cm)",
"<strong>Pressure.</strong> Record gauge pressure at five depths in one liquid, then repeat in a second liquid. Also compare absolute and gauge pressure at one depth.":
  "<strong>Presión.</strong> Registra la presión manométrica a cinco profundidades en un líquido, y luego repite en un segundo líquido. Compara también la presión absoluta y la manométrica a una profundidad.",
"<strong>Buoyancy.</strong> Measure the weight of a fully submerged supported block at several volumes, or immerse one block in several liquids. Record its weight in air and apparent weight in the liquid. Exclude contact with the bottom.":
  "<strong>Flotación.</strong> Mide el peso de un bloque sostenido y totalmente sumergido con varios volúmenes, o sumerge un bloque en varios líquidos. Registra su peso en el aire y su peso aparente en el líquido. Evita el contacto con el fondo.",
"<strong>Flow.</strong> Use a horizontal Venturi tube. Hold inlet diameter and inlet speed fixed; vary throat diameter through at least five settings. Record the two diameters, flow rate and pressure head readings. Avoid settings where cavitation or an empty standpipe prevents the required pressure measurement.":
  "<strong>Flujo.</strong> Usa un tubo de Venturi horizontal. Mantén fijos el diámetro y la rapidez de entrada; varía el diámetro de la garganta en al menos cinco valores. Registra los dos diámetros, el caudal y las lecturas de carga de presión. Evita los valores donde la cavitación o un tubo piezométrico vacío impidan la medición de presión requerida.",
"<strong>Using the virtual apparatus.</strong> Work with predictions and answers hidden; the instruments stay visible. For pressure, read the depth ruler and the gauge at each depth, and read both gauge and absolute pressure at one depth. For buoyancy, weigh the block on the spring scale in air and then fully under the liquid, and wait for the reading to settle before you record it. For flow, keep the pipe diameter \\(D_1\\) and the inlet speed \\(v_1\\) fixed while you change the throat diameter \\(D_2\\), and read the flow meter and both standpipes. Send each investigation to the worksheet when you finish it, then clear the readings, so each one gets its own copy of the Data table.":
  "<strong>Uso del aparato virtual.</strong> Trabaja con las predicciones y respuestas ocultas; los instrumentos siguen visibles. Para la presión, lee la regla de profundidad y el manómetro a cada profundidad, y lee la presión manométrica y la absoluta a una profundidad. Para la flotación, pesa el bloque en la balanza de resorte en el aire y luego totalmente dentro del líquido, y espera a que la lectura se estabilice antes de registrarla. Para el flujo, mantén fijos el diámetro del tubo \\(D_1\\) y la rapidez de entrada \\(v_1\\) mientras cambias el diámetro de la garganta \\(D_2\\), y lee el medidor de flujo y ambos tubos piezométricos. Envía cada investigación a la hoja de trabajo al terminarla, y luego borra las lecturas, para que cada una tenga su propia copia de la tabla de Datos.",
"<strong>Density by displacement.</strong> Use the mystery blocks as the demo opens them (a new set changes every block). For each of the five blocks, record its weight in air, then lower it until it is completely under the water in the full overflow can, let the reading settle, and record the scale reading and the water caught in the beaker. Send the five readings to the worksheet; they go to Table {#}.":
  "<strong>Densidad por desplazamiento.</strong> Usa los bloques misteriosos tal como los abre la demo (un juego nuevo cambia todos los bloques). Para cada uno de los cinco bloques, registra su peso en el aire, luego bájalo hasta que esté completamente bajo el agua en el recipiente de desborde lleno, deja que la lectura se estabilice, y registra la lectura de la balanza y el agua recogida en el vaso. Envía las cinco lecturas a la hoja de trabajo; van a la Tabla {#}.",
"<strong>Two liquids.</strong> In a U tube of water, pour the mystery oil into one arm. For five depths of oil from about {#} cm to {#} cm, record the height of the oil and the height of the water, both measured from the interface between them. Record these in Table {#} by hand. The demo deals a new mystery oil each time the page opens, so finish this part in one sitting.":
  "<strong>Dos líquidos.</strong> En un tubo en U con agua, vierte el aceite misterioso en un brazo. Para cinco profundidades de aceite de unos {#} cm a {#} cm, registra la altura del aceite y la altura del agua, ambas medidas desde la interfaz entre ellos. Anótalas a mano en la Tabla {#}. La demo asigna un aceite misterioso nuevo cada vez que se abre la página, así que termina esta parte en una sola sesión.",
"<strong>Table {#}: two liquids in a U tube of water.</strong>":
  "<strong>Tabla {#}: dos líquidos en un tubo en U con agua.</strong>",
"<span>B</span>Poured liquid":
  "<span>B</span>Líquido vertido",
"<span>C</span>Height above the interface \\(h_1\\) (cm)":
  "<span>C</span>Altura sobre la interfaz \\(h_1\\) (cm)",
"<span>D</span>Water above the interface \\(h_2\\) (cm)":
  "<span>D</span>Agua sobre la interfaz \\(h_2\\) (cm)",
"Poured liquid, row {#}":
  "Líquido vertido, fila {#}",
"Height above the interface h_1 (cm), row {#}":
  "Altura sobre la interfaz h_1 (cm), fila {#}",
"Water above the interface h_2 (cm), row {#}":
  "Agua sobre la interfaz h_2 (cm), fila {#}",
"Height above the interface h₁ (cm)":
  "Altura sobre la interfaz h₁ (cm)",
"Water above the interface h₂ (cm)":
  "Agua sobre la interfaz h₂ (cm)",
"Calculate \\(F_B = W_\\text{air} - T\\). Compare with displaced liquid weight and, for a floating block, the displaced fraction with \\(\\rho_\\text{block}/\\rho_\\text{liquid}\\).":
  "Calcula \\(F_B = W_\\text{air} - T\\). Compárala con el peso del líquido desplazado y, para un bloque que flota, la fracción desplazada con \\(\\rho_\\text{block}/\\rho_\\text{liquid}\\).",
"Plot \\(h_2\\) against \\(h_1\\) from Table {#} and fit a line. From \\(\\rho_1 h_1 = \\rho_w h_2\\) at the level of the interface, find the oil’s density \\(\\rho_1\\) from the slope.":
  "Grafica \\(h_2\\) en función de \\(h_1\\) con la Tabla {#} y ajusta una recta. A partir de \\(\\rho_1 h_1 = \\rho_w h_2\\) al nivel de la interfaz, encuentra la densidad del aceite \\(\\rho_1\\) con la pendiente.",
"Propagate depth, diameter and scale resolution. Areas depend on diameter squared, and the dynamic pressure term depends on speed squared. Small differences between large pressure heads can be poorly resolved. Distinguish measurement resolution from the ideal model’s omission of viscous losses. Do not treat a cavitation warning as another ordinary steady flow data point. The beaker reads to {#} cm³ and the scale to {#} N, so the smallest block has the largest fractional uncertainty in its density; the U tube heights read to {#} cm.":
  "Propaga la resolución de la profundidad, del diámetro y de la balanza. Las áreas dependen del diámetro al cuadrado, y el término de presión dinámica depende de la rapidez al cuadrado. Las diferencias pequeñas entre cargas de presión grandes pueden resolverse mal. Distingue la resolución de la medición de la omisión de las pérdidas viscosas en el modelo ideal. No trates una advertencia de cavitación como otro punto de datos ordinario de flujo estacionario. El vaso lee con resolución de {#} cm³ y la balanza de {#} N, así que el bloque más pequeño tiene la mayor incertidumbre relativa en su densidad; las alturas del tubo en U se leen con resolución de {#} cm.",
"Why does hydrostatic pressure depend on depth rather than vessel shape?":
  "¿Por qué la presión hidrostática depende de la profundidad y no de la forma del recipiente?",
"Why does a submerged block feel lighter without losing mass?":
  "¿Por qué un bloque sumergido se siente más ligero sin perder masa?",
"Why does faster flow through a horizontal throat have lower static pressure in this model?":
  "¿Por qué, en este modelo, el flujo más rápido por una garganta horizontal tiene menor presión estática?",
"Prelab answers, raw data/CSV, density fit, buoyancy and Venturi calculations, the five metals and the oil’s density, uncertainty and answers to the questions. Identify simulated data.":
  "Respuestas previas al laboratorio, datos crudos/CSV, ajuste de la densidad, cálculos de flotación y de Venturi, los cinco metales y la densidad del aceite, incertidumbre y respuestas a las preguntas. Identifica los datos simulados.",
"Height of the poured liquid above the interface":
  "Altura del líquido vertido sobre la interfaz",
"Height of the water above the interface":
  "Altura del agua sobre la interfaz",
"Density of the poured liquid":
  "Densidad del líquido vertido",
"Density of the block":
  "Densidad del bloque"
});
