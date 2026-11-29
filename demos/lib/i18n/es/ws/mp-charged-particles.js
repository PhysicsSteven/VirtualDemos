/* ws/mp-charged-particles in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/mp-charged-particles', {
"Particle and material":
  "Partícula y material",
"Kinetic energy T (MeV)":
  "Energía cinética T (MeV)",
"Mass stopping power S/ρ (MeV cm²/g)":
  "Poder de frenado másico S/ρ (MeV cm²/g)",
"CSDA range R (g/cm²)":
  "Alcance CSDA R (g/cm²)",
"Relative stopping power":
  "Poder de frenado relativo",
"ln T":
  "ln T",
"ln(S/ρ)":
  "ln(S/ρ)",
"Charged Particles in Matter: Stopping Power and Range | VirtualDemos":
  "Partículas cargadas en la materia: poder de frenado y alcance | VirtualDemos",
"Charged Particles in Matter: Stopping Power and Range":
  "Partículas cargadas en la materia: poder de frenado y alcance",
"<strong>Setups in the demo:</strong> “Proton {#} MeV”; “Proton {#} MeV”; “Proton {#} MeV”; “Bone in the way”; “Lung in the way”; “Lead range shifter”; “Alpha {#} MeV/u”; “Carbon {#} MeV/u”; “No straggling”; “Stopping power curves”; “Range against PSTAR”. This worksheet uses “Stopping power curves” and “Range against PSTAR”.":
  "<strong>Configuraciones en la demo:</strong> “Protón {#} MeV”; “Protón {#} MeV”; “Protón {#} MeV”; “Hueso en el camino”; “Pulmón en el camino”; “Desplazador de alcance de plomo”; “Alfa {#} MeV/u”; “Carbono {#} MeV/u”; “Sin fluctuación”; “Curvas de poder de frenado”; “Alcance contra PSTAR”. Esta hoja de trabajo usa “Curvas de poder de frenado” y “Alcance contra PSTAR”.",
"<strong>Beam in water</strong> is a side view of a water tank, with or without a slab of another material in front of the water. Fire sends particles in one at a time; each track is drawn colored by its energy, and a dot marks a proton lost to a nuclear reaction. The graph under the tank shows the dose against depth: the model’s curve for a broad beam, and the dose the drawn tracks have put down so far. Clear tracks starts the count again.":
  "<strong>Haz en agua</strong> es una vista lateral de un tanque de agua, con o sin una placa de otro material delante del agua. Disparar envía partículas una a una; cada traza se dibuja coloreada según su energía, y un punto marca un protón perdido por una reacción nuclear. La gráfica bajo el tanque muestra la dosis en función de la profundidad: la curva del modelo para un haz amplio, y la dosis que han depositado hasta ahora las trazas dibujadas. Borrar trazas reinicia la cuenta.",
"The detector is a small chamber at the depth set on the card (drag it in the tank or on the graph, or type a depth). The readouts give the dose there as a percentage of the peak, the mean energy of the protons still going there, and the stopping power at that energy. They also give the number of tracks that stopped, the mean depth where they stopped and the spread (standard deviation) of those depths.":
  "El detector es una cámara pequeña a la profundidad fijada en la tarjeta (arrástralo en el tanque o en la gráfica, o escribe una profundidad). Las lecturas dan la dosis ahí como porcentaje del pico, la energía media de los protones que aún siguen ahí y el poder de frenado a esa energía. También dan el número de trazas que se detuvieron, la profundidad media donde se detuvieron y la dispersión (desviación estándar) de esas profundidades.",
"<strong>Stopping power</strong> and <strong>Range</strong> graph the mass stopping power and the CSDA range against kinetic energy on log scales, for the particle and the material chosen on the card. The energy slider moves the marked point. The Range graph also shows the NIST PSTAR ranges of protons in water and a power law fitted to them.":
  "<strong>Poder de frenado</strong> y <strong>Alcance</strong> grafican el poder de frenado másico y el alcance CSDA en función de la energía cinética en escalas logarítmicas, para la partícula y el material elegidos en la tarjeta. El deslizador de energía mueve el punto marcado. La gráfica de Alcance también muestra los alcances de protones en agua de NIST PSTAR y una ley de potencia ajustada a ellos.",
"Blind (in the Lab fold) hides the model’s ranges, peak depth and widths, so you find them with the detector.":
  "A ciegas (en el pliegue Laboratorio) oculta los alcances, la profundidad del pico y los anchos del modelo, para que los encuentres con el detector.",
"Record reading stores, in the Beam view, the beam, the slab, the detector depth and what it reads, and the track statistics; in the Stopping power and Range views, the particle, material, energy, stopping power, range and stopping power relative to water. Export to worksheet sends graph readings to the Data table. Clear starts a new series.":
  "Registrar lectura guarda, en la vista del haz, el haz, la placa, la profundidad del detector y lo que lee, y las estadísticas de las trayectorias; en las vistas de Poder de frenado y de Alcance, la partícula, el material, la energía, el poder de frenado, el alcance y el poder de frenado relativo al agua. Exportar a la hoja envía las lecturas de la gráfica a la tabla de datos. Borrar inicia una serie nueva.",
"Find how fast protons lose energy in water and other materials, and test the continuous slowing down range against the NIST PSTAR table.":
  "Encuentra qué tan rápido pierden energía los protones en agua y en otros materiales, y prueba el alcance de frenado continuo (CSDA) contra la tabla PSTAR del NIST.",
"A charged particle moving through matter loses energy mostly to the electrons it passes. The mean energy lost per unit path is the stopping power \\(S = -dE/dx\\); divided by the density \\(\\rho\\) it becomes the mass stopping power \\(S/\\rho\\), in MeV cm²/g, which depends much less on the material. For a particle of charge \\(ze\\) and speed \\(\\beta c\\), the Bethe formula is":
  "Una partícula cargada que se mueve en la materia pierde energía sobre todo con los electrones junto a los que pasa. La energía media perdida por unidad de trayectoria es el poder de frenado \\(S = -dE/dx\\); dividido entre la densidad \\(\\rho\\) se convierte en el poder de frenado másico \\(S/\\rho\\), en MeV cm²/g, que depende mucho menos del material. Para una partícula de carga \\(ze\\) y rapidez \\(\\beta c\\), la fórmula de Bethe es",
"\\[\\frac{S}{\\rho} = K z^2 \\frac{Z}{A} \\frac{1}{\\beta^2} \\left[ \\frac{1}{2} \\ln\\frac{2 m_e c^2 \\beta^2 \\gamma^2 W_{max}}{I^2} - \\beta^2 \\right],\\]":
  "\\[\\frac{S}{\\rho} = K z^2 \\frac{Z}{A} \\frac{1}{\\beta^2} \\left[ \\frac{1}{2} \\ln\\frac{2 m_e c^2 \\beta^2 \\gamma^2 W_{max}}{I^2} - \\beta^2 \\right],\\]",
"with \\(K = 0.307075\\) MeV cm²/mol, \\(Z/A\\) the material’s electrons per unit atomic mass, \\(I\\) its mean excitation energy ({#} eV for water in PSTAR) and \\(W_{max}\\) the largest energy one collision can give an electron. Below a few hundred MeV the \\(1/\\beta^2\\) factor dominates: the slower the particle, the faster it loses energy.":
  "con \\(K = 0.307075\\) MeV cm²/mol, \\(Z/A\\) los electrones del material por unidad de masa atómica, \\(I\\) su energía media de excitación ({#} eV para el agua en PSTAR) y \\(W_{max}\\) la mayor energía que un choque puede dar a un electrón. Por debajo de unos cientos de MeV domina el factor \\(1/\\beta^2\\): cuanto más lenta la partícula, más rápido pierde energía.",
"If the particle loses energy continuously at the mean rate, the path it travels before stopping is the CSDA (continuous slowing down approximation) range":
  "Si la partícula pierde energía de forma continua a la tasa media, el camino que recorre antes de detenerse es el alcance CSDA (aproximación de frenado continuo)",
"\\[R(E) = \\int_0^E \\frac{dE'}{S(E')}.\\]":
  "\\[R(E) = \\int_0^E \\frac{dE'}{S(E')}.\\]",
"For protons in water over the therapy range, \\(R\\) follows the Bragg–Kleeman rule \\(R = \\alpha E^p\\) closely, with \\(p\\) near {#}. The dose a broad beam puts down at depth \\(z\\) is the fluence times \\(S/\\rho\\) there. As the protons slow, \\(S\\) rises, so the dose rises with depth and peaks just before the protons stop: the Bragg peak. Energy loss is a random process, so protons of the same energy stop at slightly different depths (range straggling), which, with any energy spread of the beam, keeps the peak finite.":
  "Para protones en agua en el intervalo de la terapia, \\(R\\) sigue de cerca la regla de Bragg–Kleeman \\(R = \\alpha E^p\\), con \\(p\\) cercano a {#}. La dosis que un haz ancho deposita a la profundidad \\(z\\) es la fluencia por \\(S/\\rho\\) ahí. Al frenarse los protones, \\(S\\) aumenta, así que la dosis aumenta con la profundidad y alcanza su máximo justo antes de que los protones se detengan: el pico de Bragg. La pérdida de energía es un proceso aleatorio, así que protones de la misma energía se detienen a profundidades ligeramente distintas (fluctuación del alcance), lo que, junto con cualquier dispersión de energía del haz, mantiene finito el pico.",
"NIST PSTAR CSDA ranges of protons in liquid water (from the NIST PSTAR database, Berger, Coursey, Zucker and Chang, with the methods of ICRU Report {#}; values as tabulated on the UCL proton therapy wiki):":
  "Alcances CSDA de protones en agua líquida de NIST PSTAR (de la base de datos NIST PSTAR, Berger, Coursey, Zucker y Chang, con los métodos del Informe ICRU {#}; valores como se tabulan en la wiki de protonterapia de UCL):",
"Show that if \\(R = \\alpha E^p\\), then \\(S = E^{1-p}/(\\alpha p)\\), and that a proton with residual range \\(r\\) has \\(S = r^{1/p - 1}/(p\\,\\alpha^{1/p})\\). Why does this predict a dose that grows without limit at the end of the range, and what in a real beam keeps the peak finite?":
  "Demuestra que si \\(R = \\alpha E^p\\), entonces \\(S = E^{1-p}/(\\alpha p)\\), y que un protón con alcance residual \\(r\\) tiene \\(S = r^{1/p - 1}/(p\\,\\alpha^{1/p})\\). ¿Por qué esto predice una dosis que crece sin límite al final del alcance, y qué mantiene finito el pico en un haz real?",
"From the PSTAR ranges at {#} MeV and {#} MeV, find \\(p\\) and \\(\\alpha\\) (with \\(R\\) in g/cm² and \\(E\\) in MeV). Use them to predict the range at {#} MeV and compare with the table.":
  "Con los alcances PSTAR a {#} MeV y {#} MeV, encuentra \\(p\\) y \\(\\alpha\\) (con \\(R\\) en g/cm² y \\(E\\) en MeV). Úsalos para predecir el alcance a {#} MeV y compáralo con la tabla.",
"An alpha particle has twice the proton’s charge and about four times its mass. At {#} MeV per nucleon ({#} MeV in all) it moves at almost exactly the speed of a {#} MeV proton. How far does it go in water compared with the {#} MeV proton: about a quarter as far, about half, about as far, or about four times as far? Decide before you open the demo.":
  "Una partícula alfa tiene el doble de la carga del protón y unas cuatro veces su masa. A {#} MeV por nucleón ({#} MeV en total) se mueve a casi exactamente la rapidez de un protón de {#} MeV. ¿Qué tan lejos llega en agua comparada con el protón de {#} MeV: cerca de una cuarta parte, cerca de la mitad, más o menos lo mismo, o cerca de cuatro veces? Decídelo antes de abrir la demo.",
"No hazards in the virtual lab. In a real proton beam room, nobody stays in the room while the beam is on; the treatment room is entered only after the beam is off and the interlocks allow it.":
  "No hay riesgos en el laboratorio virtual. En una sala de haz de protones real, nadie permanece en la sala mientras el haz está encendido; a la sala de tratamiento solo se entra después de apagar el haz y cuando los enclavamientos lo permiten.",
"<strong>Part {#}: Stopping power and range.</strong> ({#}) Choose the “Stopping power curves” setup. For protons in water, set Energy per nucleon to {#}, {#}, {#}, {#}, {#}, {#}, {#} and {#} MeV (click its value and type each energy), and press Record reading at each. Press Export to worksheet, then Clear. ({#}) Set Energy per nucleon to {#} MeV and, choosing each in Material for the graph, record a reading for Compact bone, Lung tissue, PMMA, Aluminum and Lead. For each, also write down the Material: ρ, I, Z/A readout (Analysis {#} uses it). ({#}) Switch to the Range view and check that its CSDA range R readout matches the one recorded. Export these readings to the worksheet before you clear them. ({#}) With Material for the graph on Water and Energy per nucleon at {#} MeV, choose Alpha particle (⁴He) in Particle and write its Mass stopping power S/ρ and CSDA range R readouts in your answer to Question {#} (no reading to record). Then set Particle back to Proton.":
  "<strong>Parte {#}: poder de frenado y alcance.</strong> ({#}) Elige la configuración “Curvas de poder de frenado”. Para protones en agua, fija Energía por nucleón en {#}, {#}, {#}, {#}, {#}, {#}, {#} y {#} MeV (haz clic en su valor y escribe cada energía), y pulsa Registrar lectura en cada una. Pulsa Exportar a la hoja y luego Borrar. ({#}) Fija Energía por nucleón en {#} MeV y, eligiendo cada uno en Material para la gráfica, registra una lectura para Hueso compacto, Tejido pulmonar, PMMA, Aluminio y Plomo. Para cada uno, anota también la lectura Material: ρ, I, Z/A (el Análisis {#} la usa). ({#}) Cambia a la vista Alcance y comprueba que su lectura Alcance CSDA R coincida con la que registraste. Exporta estas lecturas a la hoja antes de borrarlas. ({#}) Con Material para la gráfica en Agua y Energía por nucleón en {#} MeV, elige Partícula alfa (⁴He) en Partícula y escribe sus lecturas Poder de frenado másico S/ρ y Alcance CSDA R en tu respuesta a la Pregunta {#} (no hay lectura que registrar). Luego vuelve a poner Partícula en Protón.",
"<span>B</span>Particle and material":
  "<span>B</span>Partícula y material",
"<span>C</span>Kinetic energy \\(T\\) (MeV)":
  "<span>C</span>Energía cinética \\(T\\) (MeV)",
"<span>D</span>Mass stopping power \\(S/\\rho\\) (MeV cm²/g)":
  "<span>D</span>Poder de frenado másico \\(S/\\rho\\) (MeV cm²/g)",
"<span>E</span>CSDA range \\(R\\) (g/cm²)":
  "<span>E</span>Alcance CSDA \\(R\\) (g/cm²)",
"<span>F</span>Relative stopping power":
  "<span>F</span>Poder de frenado relativo",
"<span>G</span>\\(\\ln T\\)":
  "<span>G</span>\\(\\ln T\\)",
"<span>H</span>\\(\\ln(S/\\rho)\\)":
  "<span>H</span>\\(\\ln(S/\\rho)\\)",
"Particle and material, row {#}":
  "Partícula y material, fila {#}",
"Kinetic energy T (MeV), row {#}":
  "Energía cinética T (MeV), fila {#}",
"Mass stopping power S/ρ (MeV cm²/g), row {#}":
  "Poder de frenado másico S/ρ (MeV cm²/g), fila {#}",
"CSDA range R (g/cm²), row {#}":
  "Alcance CSDA R (g/cm²), fila {#}",
"Relative stopping power, row {#}":
  "Poder de frenado relativo, fila {#}",
"ln T, row {#}":
  "ln T, fila {#}",
"ln(S/ρ), row {#}":
  "ln(S/ρ), fila {#}",
"Graph \\(\\ln(S/\\rho)\\) against \\(\\ln T\\) for protons in water and look at the residuals of the straight line fit. Work out the slope between {#} and {#} MeV from those two points and compare it with \\(1 - p\\) from Before the lab {#}. Over what energies is a single power law a poor description, and why?":
  "Grafica \\(\\ln(S/\\rho)\\) en función de \\(\\ln T\\) para protones en agua y observa los residuos del ajuste lineal. Calcula la pendiente entre {#} y {#} MeV con esos dos puntos y compárala con \\(1 - p\\) de Antes del laboratorio {#}. ¿En qué energías una sola ley de potencia describe mal los datos, y por qué?",
"Compare the recorded CSDA ranges with PSTAR at the same energies (in mm of water).":
  "Compara los alcances CSDA registrados con PSTAR a las mismas energías (en mm de agua).",
"At {#} MeV, compare the mass stopping powers of bone, lung, PMMA, aluminum and lead with water’s. Using the Bethe formula, explain the order from \\(Z/A\\) and \\(I\\) (the demo’s readouts give both). Why is the relative stopping power (per centimeter) of lead so different from its mass stopping power ratio?":
  "A {#} MeV, compara los poderes de frenado másicos del hueso, el pulmón, el PMMA, el aluminio y el plomo con el del agua. Usando la fórmula de Bethe, explica el orden a partir de \\(Z/A\\) e \\(I\\) (las lecturas de la demo dan ambos). ¿Por qué el poder de frenado relativo (por centímetro) del plomo es tan distinto de su razón de poderes de frenado másicos?",
"Use the fit’s standard errors for slopes and intercepts. The model itself differs from PSTAR by less than {#} mm in range from {#} to {#} MeV; compare that with the differences you found in Analysis {#}.":
  "Usa los errores estándar del ajuste para las pendientes y las ordenadas al origen. El modelo mismo difiere de PSTAR en menos de {#} mm de alcance de {#} a {#} MeV; compáralo con las diferencias que encontraste en el Análisis {#}.",
"ICRU Report {#} recommends \\(I\\) = {#} eV for water instead of PSTAR’s {#} eV. From the Bethe formula, estimate by how much the stopping power at {#} MeV and the range would change.":
  "El Informe ICRU {#} recomienda \\(I\\) = {#} eV para el agua en lugar de los {#} eV de PSTAR. Con la fórmula de Bethe, estima cuánto cambiarían el poder de frenado a {#} MeV y el alcance.",
"Was Before the lab {#} right? Compare the alpha particle’s stopping power and range from Part {#} ({#}) with the proton’s at {#} MeV, as ratios. Account for both ratios with the \\(z^2\\) in the Bethe formula and the range integral \\(R(E) = \\int_0^E dE'/S(E')\\).":
  "¿Tenía razón Antes del laboratorio {#}? Compara el poder de frenado y el alcance de la partícula alfa de la Parte {#} ({#}) con los del protón a {#} MeV, como razones. Explica ambas razones con el \\(z^2\\) de la fórmula de Bethe y la integral del alcance \\(R(E) = \\int_0^E dE'/S(E')\\).",
"Prelab answers, the table with its graph and fit, the comparisons with PSTAR, the stopping powers of the materials, and answers to the questions. Identify simulated data.":
  "Respuestas del prelaboratorio, la tabla con su gráfica y ajuste, las comparaciones con PSTAR, los poderes de frenado de los materiales y las respuestas a las preguntas. Identifica los datos simulados.",
"Charge number of the particle (its charge is ze)":
  "Número de carga de la partícula (su carga es ze)",
"Charge number of the particle ({#} for a proton)":
  "Número de carga de la partícula ({#} para un protón)",
"Atomic mass (in Z/A, per gram per mole)":
  "Masa atómica (en Z/A, por gramo por mol)",
"Kinetic energy of the particle":
  "Energía cinética de la partícula",
"Kinetic energy, the variable of integration":
  "Energía cinética, la variable de integración",
"Mean excitation energy of the material":
  "Energía media de excitación del material",
"{#} eV for water in PSTAR":
  "{#} eV para el agua en PSTAR",
"Bethe constant, {#}π N_A rₑ² mₑc²":
  "Constante de Bethe, {#}π N_A rₑ² mₑc²",
"CSDA range, the path a particle travels while slowing to rest at the mean rate":
  "Alcance CSDA, el camino que recorre una partícula al frenarse hasta el reposo a la tasa media",
"divide by the density for cm":
  "divide entre la densidad para obtener cm",
"Stopping power, the mean energy a particle loses per unit path, −dE/dx":
  "Poder de frenado, la energía media que pierde una partícula por unidad de trayectoria, −dE/dx",
"divided by ρ it is the mass stopping power, MeV cm²/g":
  "dividido entre ρ es el poder de frenado másico, MeV cm²/g",
"Largest energy one collision can give an electron":
  "Mayor energía que un choque puede dar a un electrón",
"Atomic number (in Z/A, electrons per atom)":
  "Número atómico (en Z/A, electrones por átomo)",
"Bragg–Kleeman coefficient in R = αE^p":
  "Coeficiente de Bragg–Kleeman en R = αE^p",
"Bortfeld: {#} cm MeV⁻ᵖ for water":
  "Bortfeld: {#} cm MeV⁻ᵖ para el agua",
"Speed of the particle as a fraction of the speed of light, v/c":
  "Rapidez de la partícula como fracción de la rapidez de la luz, v/c",
"Lorentz factor of the particle, {#}/√({#} − β²)":
  "Factor de Lorentz de la partícula, {#}/√({#} − β²)",
"Bragg–Kleeman exponent in R = αE^p":
  "Exponente de Bragg–Kleeman en R = αE^p",
"about {#} for protons in water":
  "cerca de {#} para protones en agua",
"Residual range, the range a proton still has left":
  "Alcance residual, el alcance que todavía le queda a un protón",
"Density of the material":
  "Densidad del material",
"Path length traveled in the material":
  "Longitud de trayectoria recorrida en el material",
"Depth in the tank":
  "Profundidad en el tanque",
"Charged Particles in Matter":
  "Partículas cargadas en la materia",
"<strong>Part {#}: Stopping power and range.</strong> ({#}) Choose the Stopping power curves setup. For protons in water, set Energy per nucleon to {#}, {#}, {#}, {#}, {#}, {#}, {#} and {#} MeV (click its value and type each energy), and press Record reading at each. Press Export to worksheet, then Clear. ({#}) Set Energy per nucleon to {#} MeV and, choosing each in Material for the graph, record a reading for Compact bone, Lung tissue, PMMA, Aluminum and Lead. For each, also write down the Material: ρ, I, Z/A readout (Analysis {#} uses it). ({#}) Switch to the Range view and check that its CSDA range R readout matches the one recorded. Export these readings to the worksheet before you clear them.":
  "<strong>Parte {#}: poder de frenado y alcance.</strong> ({#}) Elige la configuración Curvas de poder de frenado. Para protones en agua, fija Energía por nucleón en {#}, {#}, {#}, {#}, {#}, {#}, {#} y {#} MeV (haz clic en su valor y escribe cada energía), y pulsa Registrar lectura en cada una. Pulsa Exportar a la hoja y luego Borrar. ({#}) Fija Energía por nucleón en {#} MeV y, eligiendo cada uno en Material para la gráfica, registra una lectura para Hueso compacto, Tejido pulmonar, PMMA, Aluminio y Plomo. Para cada uno, anota también la lectura Material: ρ, I, Z/A (el Análisis {#} la usa). ({#}) Cambia a la vista Alcance y comprueba que su lectura Alcance CSDA R coincida con la que registraste. Exporta estas lecturas a la hoja antes de borrarlas.",
"Prelab answers, the table with its graph and fit, the comparisons with PSTAR, the stopping powers of the materials, and the answer to the question. Identify simulated data.":
  "Respuestas del prelaboratorio, la tabla con su gráfica y su ajuste, las comparaciones con PSTAR, los poderes de frenado de los materiales y la respuesta a la pregunta. Identifica los datos simulados.",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"Beam and slab":
  "Haz y placa",
"Depth z (cm)":
  "Profundidad z (cm)",
"Dose (% of the peak)":
  "Dosis (% del pico)",
"Mean energy (MeV)":
  "Energía media (MeV)",
"Tracks stopped":
  "Trazas detenidas",
"Mean end depth (cm)":
  "Profundidad final media (cm)",
"Spread of end depths (cm)":
  "Dispersión de las profundidades finales (cm)",
"Entrance dose (% of the peak)":
  "Dosis de entrada (% del pico)",
"Peak depth (cm)":
  "Profundidad del pico (cm)",
"PSTAR range (cm)":
  "Alcance PSTAR (cm)",
"R_80 − PSTAR (mm)":
  "R_80 − PSTAR (mm)",
"Mean end depth bar z (cm)":
  "Profundidad final media bar z (cm)",
"Spread σ (cm)":
  "Dispersión σ (cm)",
"Uncertainty of σ (cm)":
  "Incertidumbre de σ (cm)",
"σ/bar z (%)":
  "σ/bar z (%)",
"ln bar z":
  "ln bar z",
"ln σ":
  "ln σ",
"Slab":
  "Placa",
"Thickness t (cm)":
  "Espesor t (cm)",
"R_80 with the slab (cm)":
  "R_80 con la placa (cm)",
"Shift (cm)":
  "Desplazamiento (cm)",
"t_w = shift + t (cm)":
  "t_w = desplazamiento + t (cm)",
"Measured t_w/t":
  "t_w/t medido",
"Relative stopping power from Part {#}":
  "Poder de frenado relativo de la Parte {#}",
"Charged Particles in Matter: Stopping Power, Range and the Bragg Peak | VirtualDemos":
  "Partículas cargadas en la materia: poder de frenado, alcance y el pico de Bragg | VirtualDemos",
"Charged Particles in Matter: Stopping Power, Range and the Bragg Peak":
  "Partículas cargadas en la materia: poder de frenado, alcance y el pico de Bragg",
"<strong>Setups in the demo:</strong> Proton {#} MeV; Proton {#} MeV; Proton {#} MeV; Bone in the way; Lung in the way; Lead range shifter; Alpha {#} MeV/u; Carbon {#} MeV/u; No straggling; Stopping power curves; Range against PSTAR. This worksheet uses Stopping power curves, Range against PSTAR, the three proton setups, No straggling and Bone in the way.":
  "<strong>Configuraciones en la demo:</strong> Protón {#} MeV; Protón {#} MeV; Protón {#} MeV; Hueso en el camino; Pulmón en el camino; Desplazador de alcance de plomo; Alfa {#} MeV/u; Carbono {#} MeV/u; Sin fluctuación; Curvas de poder de frenado; Alcance contra PSTAR. Esta hoja de trabajo usa Curvas de poder de frenado, Alcance contra PSTAR, las tres configuraciones de protones, Sin fluctuación y Hueso en el camino.",
"Record reading stores, in the Beam view, the beam, the slab, the detector depth and what it reads, and the track statistics; in the Stopping power and Range views, the particle, material, energy, stopping power, range and stopping power relative to water. Export to worksheet sends graph readings to the first Data table and beam readings to the second. Clear starts a new series.":
  "Registrar lectura guarda, en la vista Haz, el haz, la placa, la profundidad del detector y lo que marca, y la estadística de las trazas; en las vistas Poder de frenado y Alcance, la partícula, el material, la energía, el poder de frenado, el alcance y el poder de frenado relativo al agua. Exportar a la hoja envía las lecturas de gráficas a la primera tabla de datos y las del haz a la segunda. Borrar inicia una serie nueva.",
"Find how fast protons lose energy in water and other materials, test the continuous slowing down range against the NIST PSTAR table, measure the Bragg peak and its distal edge at several energies, measure range straggling from individual proton histories, and find the water equivalent thickness of bone, lung and lead.":
  "Encuentra qué tan rápido pierden energía los protones en agua y en otros materiales, pon a prueba el alcance de frenado continuo contra la tabla NIST PSTAR, mide el pico de Bragg y su borde distal a varias energías, mide la fluctuación del alcance a partir de historias individuales de protones, y encuentra el espesor equivalente en agua del hueso, el pulmón y el plomo.",
"For protons in water over the therapy range, \\(R\\) follows the Bragg–Kleeman rule \\(R = \\alpha E^p\\) closely, with \\(p\\) near {#}. The dose a broad beam puts down at depth \\(z\\) is the fluence times \\(S/\\rho\\) there. As the protons slow, \\(S\\) rises, so the dose rises with depth and peaks just before the protons stop: the Bragg peak. Energy loss is a random process, so protons of the same energy stop at slightly different depths (range straggling, a spread of about {#} % of the range for protons in water). The straggling, any energy spread of the beam and the loss of about {#} % of the protons per centimeter to nuclear reactions set the height and width of the peak.":
  "Para protones en agua en el intervalo de terapia, \\(R\\) sigue de cerca la regla de Bragg–Kleeman \\(R = \\alpha E^p\\), con \\(p\\) cercano a {#}. La dosis que deposita un haz amplio a la profundidad \\(z\\) es la fluencia por \\(S/\\rho\\) ahí. Conforme los protones se frenan, \\(S\\) aumenta, así que la dosis crece con la profundidad y tiene su pico justo antes de que los protones se detengan: el pico de Bragg. La pérdida de energía es un proceso aleatorio, así que protones de la misma energía se detienen a profundidades un poco distintas (fluctuación del alcance, una dispersión de cerca de {#} % del alcance para protones en agua). La fluctuación, cualquier dispersión de energía del haz y la pérdida de cerca de {#} % de los protones por centímetro en reacciones nucleares fijan la altura y el ancho del pico.",
"A slab of another material moves the peak. Its water equivalent thickness \\(t_w\\) is the depth of water that takes away the same energy; to a good approximation \\(t_w = t \\, \\rho \\, (S/\\rho)_m / (S/\\rho)_w\\), the thickness times the relative stopping power.":
  "Una placa de otro material mueve el pico. Su espesor equivalente en agua \\(t_w\\) es la profundidad de agua que quita la misma energía; en buena aproximación \\(t_w = t \\, \\rho \\, (S/\\rho)_m / (S/\\rho)_w\\), el espesor por el poder de frenado relativo.",
"For a {#} MeV proton (\\(m_p c^2\\) = {#} MeV), find \\(\\gamma\\), \\(\\beta^2\\) and \\(\\beta^2\\gamma^2\\). With \\(W_{max} \\approx 2 m_e c^2 \\beta^2\\gamma^2\\) (the exact value is {#} % smaller), \\(Z/A\\) = {#} and \\(I\\) = {#} eV, evaluate the Bethe formula for water.":
  "Para un protón de {#} MeV (\\(m_p c^2\\) = {#} MeV), encuentra \\(\\gamma\\), \\(\\beta^2\\) y \\(\\beta^2\\gamma^2\\). Con \\(W_{max} \\approx 2 m_e c^2 \\beta^2\\gamma^2\\) (el valor exacto es {#} % menor), \\(Z/A\\) = {#} e \\(I\\) = {#} eV, evalúa la fórmula de Bethe para el agua.",
"A proton beam of {#} MeV crosses {#} cm of compact bone ({#} g/cm³) whose mass stopping power is {#} times that of water. Find the relative stopping power, the water equivalent thickness, and how far the Bragg peak moves toward the surface.":
  "Un haz de protones de {#} MeV atraviesa {#} cm de hueso compacto ({#} g/cm³) cuyo poder de frenado másico es {#} veces el del agua. Encuentra el poder de frenado relativo, el espesor equivalente en agua y cuánto se mueve el pico de Bragg hacia la superficie.",
"If range straggling is {#} % of the range, estimate the spread of the stopping depths at {#} MeV and at {#} MeV. Which peak will be wider and lower compared with the entrance dose?":
  "Si la fluctuación del alcance es {#} % del alcance, estima la dispersión de las profundidades de detención a {#} MeV y a {#} MeV. ¿Qué pico será más ancho y más bajo comparado con la dosis de entrada?",
"<strong>Part {#}: Stopping power and range.</strong> Choose Stopping power curves. For protons in water, record readings at {#}, {#}, {#}, {#}, {#}, {#}, {#} and {#} MeV (type each energy into the readout), and send them to the worksheet. Clear the readings; then, at {#} MeV, record readings for compact bone, lung tissue, PMMA, aluminum and lead. Switch to the Range view and check that the CSDA ranges are the same as those recorded. Send the readings to the worksheet before you clear them.":
  "<strong>Parte {#}: Poder de frenado y alcance.</strong> Elige Curvas de poder de frenado. Para protones en agua, registra lecturas a {#}, {#}, {#}, {#}, {#}, {#}, {#} y {#} MeV (escribe cada energía en la lectura) y envíalas a la hoja. Borra las lecturas; luego, a {#} MeV, registra lecturas para hueso compacto, tejido pulmonar, PMMA, aluminio y plomo. Cambia a la vista Alcance y comprueba que los alcances CSDA son los mismos que los registrados. Envía las lecturas a la hoja antes de borrarlas.",
"<strong>Part {#}: The Bragg curve.</strong> Turn on Blind. Choose Proton {#} MeV (energy spread {#}, straggling and nuclear reactions on). With the detector, record the dose at the entrance (depth {#}), at the peak (find the depth of largest dose to {#} cm) and at the depths on the far side of the peak, to {#} cm, where the dose is nearest {#} %, {#} % and {#} % of the peak. Do the same at {#}, {#} and {#} MeV. Then choose No straggling and find the depth of the peak at {#} MeV. Send the readings to the worksheet before you clear them.":
  "<strong>Parte {#}: La curva de Bragg.</strong> Activa A ciegas. Elige Protón {#} MeV (dispersión de energía {#}, fluctuación y reacciones nucleares activadas). Con el detector, registra la dosis en la entrada (profundidad {#}), en el pico (encuentra la profundidad de mayor dosis con precisión de {#} cm) y en las profundidades del lado lejano del pico, con precisión de {#} cm, donde la dosis está más cerca de {#} %, {#} % y {#} % del pico. Haz lo mismo a {#}, {#} y {#} MeV. Luego elige Sin fluctuación y encuentra la profundidad del pico a {#} MeV. Envía las lecturas a la hoja antes de borrarlas.",
"<strong>Part {#}: Range straggling.</strong> In the Beam view at {#} MeV, turn off nuclear reactions (so every proton reaches its end) and fire at least {#} tracks; then record a reading. Clear the tracks between energies, and do the same at {#}, {#} and {#} MeV. Send the readings to the worksheet before you clear them.":
  "<strong>Parte {#}: Fluctuación del alcance.</strong> En la vista Haz a {#} MeV, desactiva las reacciones nucleares (para que cada protón llegue a su final) y dispara al menos {#} trazas; luego registra una lectura. Borra las trazas entre energías, y haz lo mismo a {#}, {#} y {#} MeV. Envía las lecturas a la hoja antes de borrarlas.",
"<strong>Part {#}: Slabs in the beam.</strong> Turn nuclear reactions back on. Choose Bone in the way ({#} MeV, {#} cm of compact bone). Find the depth of the distal {#} % dose, as in Part {#}, and record it. Do the same with {#} cm of lung tissue, {#} cm of PMMA and {#} cm of lead, and with no slab. Send the readings to the worksheet.":
  "<strong>Parte {#}: Placas en el haz.</strong> Vuelve a activar las reacciones nucleares. Elige Hueso en el camino ({#} MeV, {#} cm de hueso compacto). Encuentra la profundidad de la dosis distal de {#} %, como en la Parte {#}, y regístrala. Haz lo mismo con {#} cm de tejido pulmonar, {#} cm de PMMA y {#} cm de plomo, y sin placa. Envía las lecturas a la hoja.",
"<span>B</span>Beam and slab":
  "<span>B</span>Haz y placa",
"<span>C</span>Depth \\(z\\) (cm)":
  "<span>C</span>Profundidad \\(z\\) (cm)",
"<span>D</span>Dose (% of the peak)":
  "<span>D</span>Dosis (% del pico)",
"<span>E</span>Mean energy (MeV)":
  "<span>E</span>Energía media (MeV)",
"<span>F</span>Tracks stopped":
  "<span>F</span>Trazas detenidas",
"<span>G</span>Mean end depth (cm)":
  "<span>G</span>Profundidad final media (cm)",
"<span>H</span>Spread of end depths (cm)":
  "<span>H</span>Dispersión de las profundidades finales (cm)",
"Beam and slab, row {#}":
  "Haz y placa, fila {#}",
"Depth z (cm), row {#}":
  "Profundidad z (cm), fila {#}",
"Dose (% of the peak), row {#}":
  "Dosis (% del pico), fila {#}",
"Mean energy (MeV), row {#}":
  "Energía media (MeV), fila {#}",
"Tracks stopped, row {#}":
  "Trazas detenidas, fila {#}",
"Mean end depth (cm), row {#}":
  "Profundidad final media (cm), fila {#}",
"Spread of end depths (cm), row {#}":
  "Dispersión de las profundidades finales (cm), fila {#}",
"Bragg curves":
  "Curvas de Bragg",
"<span>B</span>Entrance dose (% of the peak)":
  "<span>B</span>Dosis de entrada (% del pico)",
"<span>C</span>Peak depth (cm)":
  "<span>C</span>Profundidad del pico (cm)",
"<span>G</span>PSTAR range (cm)":
  "<span>G</span>Alcance PSTAR (cm)",
"<span>H</span>\\(R_{80}\\) − PSTAR (mm)":
  "<span>H</span>\\(R_{80}\\) − PSTAR (mm)",
"T (MeV), row {#}":
  "T (MeV), fila {#}",
"Entrance dose (% of the peak), row {#}":
  "Dosis de entrada (% del pico), fila {#}",
"Peak depth (cm), row {#}":
  "Profundidad del pico (cm), fila {#}",
"R_90 (cm), row {#}":
  "R_90 (cm), fila {#}",
"R_80 (cm), row {#}":
  "R_80 (cm), fila {#}",
"R_20 (cm), row {#}":
  "R_20 (cm), fila {#}",
"PSTAR range (cm), row {#}":
  "Alcance PSTAR (cm), fila {#}",
"R_80 − PSTAR (mm), row {#}":
  "R_80 − PSTAR (mm), fila {#}",
"R₈{#} − PSTAR (mm)":
  "R₈{#} − PSTAR (mm)",
"Range straggling":
  "Fluctuación del alcance",
"<span>B</span>Mean end depth \\(\\bar z\\) (cm)":
  "<span>B</span>Profundidad final media \\(\\bar z\\) (cm)",
"<span>C</span>Spread \\(\\sigma\\) (cm)":
  "<span>C</span>Dispersión \\(\\sigma\\) (cm)",
"<span>D</span>Uncertainty of \\(\\sigma\\) (cm)":
  "<span>D</span>Incertidumbre de \\(\\sigma\\) (cm)",
"<span>E</span>\\(\\sigma/\\bar z\\) (%)":
  "<span>E</span>\\(\\sigma/\\bar z\\) (%)",
"<span>F</span>\\(\\ln \\bar z\\)":
  "<span>F</span>\\(\\ln \\bar z\\)",
"<span>G</span>\\(\\ln \\sigma\\)":
  "<span>G</span>\\(\\ln \\sigma\\)",
"Mean end depth bar z (cm), row {#}":
  "Profundidad final media bar z (cm), fila {#}",
"Spread σ (cm), row {#}":
  "Dispersión σ (cm), fila {#}",
"Uncertainty of σ (cm), row {#}":
  "Incertidumbre de σ (cm), fila {#}",
"σ/bar z (%), row {#}":
  "σ/bar z (%), fila {#}",
"ln bar z, row {#}":
  "ln bar z, fila {#}",
"ln σ, row {#}":
  "ln σ, fila {#}",
"Water equivalent thickness":
  "Espesor equivalente en agua",
"<span>A</span>Slab":
  "<span>A</span>Placa",
"<span>B</span>Thickness \\(t\\) (cm)":
  "<span>B</span>Espesor \\(t\\) (cm)",
"<span>C</span>\\(R_{80}\\) with the slab (cm)":
  "<span>C</span>\\(R_{80}\\) con la placa (cm)",
"<span>D</span>Shift (cm)":
  "<span>D</span>Desplazamiento (cm)",
"<span>E</span>\\(t_w\\) = shift + \\(t\\) (cm)":
  "<span>E</span>\\(t_w\\) = desplazamiento + \\(t\\) (cm)",
"<span>F</span>Measured \\(t_w/t\\)":
  "<span>F</span>\\(t_w/t\\) medido",
"<span>G</span>Relative stopping power from Part {#}":
  "<span>G</span>Poder de frenado relativo de la Parte {#}",
"Slab, row {#}":
  "Placa, fila {#}",
"Thickness t (cm), row {#}":
  "Espesor t (cm), fila {#}",
"R_80 with the slab (cm), row {#}":
  "R_80 con la placa (cm), fila {#}",
"Shift (cm), row {#}":
  "Desplazamiento (cm), fila {#}",
"t_w = shift + t (cm), row {#}":
  "t_w = desplazamiento + t (cm), fila {#}",
"Measured t_w/t, row {#}":
  "t_w/t medido, fila {#}",
"Relative stopping power from Part {#}, row {#}":
  "Poder de frenado relativo de la Parte {#}, fila {#}",
"R₈{#} with the slab (cm)":
  "R₈{#} con la placa (cm)",
"Compare the recorded CSDA ranges with PSTAR at the same energies (in mm of water). Fit \\(\\ln R\\) against \\(\\ln T\\) for the PSTAR table from {#} to {#} MeV and give \\(\\alpha\\) and \\(p\\) with their uncertainties. Compare with Bortfeld’s values for water, \\(\\alpha\\) = {#} cm MeV⁻ᵖ and \\(p\\) = {#}.":
  "Compara los alcances CSDA registrados con PSTAR a las mismas energías (en mm de agua). Ajusta \\(\\ln R\\) en función de \\(\\ln T\\) para la tabla PSTAR de {#} a {#} MeV y da \\(\\alpha\\) y \\(p\\) con sus incertidumbres. Compáralos con los valores de Bortfeld para el agua, \\(\\alpha\\) = {#} cm MeV⁻ᵖ y \\(p\\) = {#}.",
"Fill in the Bragg curves table. How does \\(R_{80}\\) compare with the CSDA range? How do the entrance dose and the width \\(R_{20} - R_{80}\\) change with energy? What does the No straggling peak depth tell you about where the end of range is compared with the peak?":
  "Llena la tabla de curvas de Bragg. ¿Cómo se compara \\(R_{80}\\) con el alcance CSDA? ¿Cómo cambian la dosis de entrada y el ancho \\(R_{20} - R_{80}\\) con la energía? ¿Qué te dice la profundidad del pico de Sin fluctuación sobre dónde está el final del alcance comparado con el pico?",
"Fill in the Range straggling table, with the uncertainty of each spread \\(\\sigma/\\sqrt{2(N-1)}\\) for \\(N\\) tracks. Graph \\(\\ln \\sigma\\) against \\(\\ln \\bar z\\) and find the slope and intercept. Compare with Bortfeld’s fit \\(\\sigma = 0.012 \\, \\bar z^{0.935}\\) (cm). Then compare \\(R_{20} - R_{80}\\) from Part {#} with \\(\\sigma\\) at the same energy and find their ratio.":
  "Llena la tabla de fluctuación del alcance, con la incertidumbre de cada dispersión \\(\\sigma/\\sqrt{2(N-1)}\\) para \\(N\\) trazas. Grafica \\(\\ln \\sigma\\) en función de \\(\\ln \\bar z\\) y encuentra la pendiente y la ordenada al origen. Compáralas con el ajuste de Bortfeld \\(\\sigma = 0.012 \\, \\bar z^{0.935}\\) (cm). Luego compara \\(R_{20} - R_{80}\\) de la Parte {#} con \\(\\sigma\\) a la misma energía y encuentra su razón.",
"Fill in the Water equivalent thickness table and compare the measured \\(t_w/t\\) with the relative stopping power at {#} MeV from Part {#}. Why might they differ slightly?":
  "Llena la tabla de espesor equivalente en agua y compara el \\(t_w/t\\) medido con el poder de frenado relativo a {#} MeV de la Parte {#}. ¿Por qué podrían diferir un poco?",
"The detector depth is read to {#} cm, so each depth found by stepping it is uncertain by about half a step; on the distal edge the dose changes by several percent per {#} cm, so the dose you read at the depth nearest a level also tells you how far from the level you are. The spread of \\(N\\) simulated stopping depths has a statistical uncertainty of about \\(\\sigma/\\sqrt{2(N-1)}\\), and their mean one of \\(\\sigma/\\sqrt{N}\\); carry these into Analysis {#} and use the fit’s standard errors for the slope and intercept. The model itself differs from PSTAR by less than {#} mm in range from {#} to {#} MeV; compare that with your other uncertainties.":
  "La profundidad del detector se lee con precisión de {#} cm, así que cada profundidad encontrada moviéndolo paso a paso tiene una incertidumbre de cerca de medio paso; en el borde distal la dosis cambia varios por ciento cada {#} cm, así que la dosis que lees a la profundidad más cercana a un nivel también te dice qué tan lejos estás de ese nivel. La dispersión de \\(N\\) profundidades de detención simuladas tiene una incertidumbre estadística de cerca de \\(\\sigma/\\sqrt{2(N-1)}\\), y su media una de \\(\\sigma/\\sqrt{N}\\); llévalas al Análisis {#} y usa los errores estándar del ajuste para la pendiente y la ordenada al origen. El modelo mismo difiere de PSTAR en menos de {#} mm de alcance de {#} a {#} MeV; compara eso con tus otras incertidumbres.",
"Turn nuclear reactions off and on at {#} MeV. What happens to the entrance dose compared with the peak, and why does the effect grow with energy?":
  "Desactiva y activa las reacciones nucleares a {#} MeV. ¿Qué le pasa a la dosis de entrada comparada con el pico, y por qué el efecto crece con la energía?",
"Choose Carbon {#} MeV/u. Its range is close to that of {#} MeV protons. Why is its peak so much narrower? What does a real carbon beam show past its peak that this model leaves out?":
  "Elige Carbono {#} MeV/u. Su alcance es cercano al de protones de {#} MeV. ¿Por qué su pico es mucho más angosto? ¿Qué muestra un haz de carbono real más allá de su pico que este modelo omite?",
"Choose Lung in the way. PSTAR’s lung tissue has a density of {#} g/cm³, but an inflated lung has about a quarter of that. How would the peak move for a real lung, and why does an error in the lung density in a treatment plan matter more for protons than for X rays?":
  "Elige Pulmón en el camino. El tejido pulmonar de PSTAR tiene una densidad de {#} g/cm³, pero un pulmón inflado tiene más o menos la cuarta parte. ¿Cómo se movería el pico en un pulmón real, y por qué un error en la densidad pulmonar en un plan de tratamiento importa más para protones que para rayos X?",
"Treatment plans often allow {#} % of the range plus {#} mm for range uncertainty. For a tumor whose distal edge is {#} cm deep, how many millimeters is that, and how does it compare with the straggling width you measured?":
  "Los planes de tratamiento suelen dejar {#} % del alcance más {#} mm por la incertidumbre del alcance. Para un tumor cuyo borde distal está a {#} cm de profundidad, ¿cuántos milímetros son, y cómo se compara con el ancho de fluctuación que mediste?",
"Choose Lead range shifter and turn on Stretch the tracks sideways. Why does lead widen the beam so much more than the same water equivalent thickness of plastic would?":
  "Elige Desplazador de alcance de plomo y activa Estirar las trazas hacia los lados. ¿Por qué el plomo ensancha el haz mucho más de lo que lo haría el mismo espesor equivalente en agua de plástico?",
"Prelab answers, the tables with their graphs and fits, the ranges, widths and water equivalent thicknesses with uncertainties and comparisons with PSTAR and Bortfeld, and answers to the questions. Identify simulated data.":
  "Respuestas del prelaboratorio, las tablas con sus gráficas y ajustes, los alcances, anchos y espesores equivalentes en agua con incertidumbres y comparaciones con PSTAR y Bortfeld, y las respuestas a las preguntas. Identifica los datos simulados.",
"Number of tracks that stopped":
  "Número de trazas que se detuvieron",
"Depth beyond the peak where the dose has fallen to {#} % of the peak":
  "Profundidad más allá del pico donde la dosis ha bajado a {#} % del pico",
"Mean depth where the simulated protons stopped":
  "Profundidad media donde se detuvieron los protones simulados",
"Proton mass":
  "Masa del protón",
"{#} × {#}⁻²⁷ kg (CODATA {#})":
  "{#} × {#}⁻²⁷ kg (CODATA {#})",
"Spread (standard deviation) of the depths where the protons stopped":
  "Dispersión (desviación estándar) de las profundidades donde se detuvieron los protones",
"Thickness of a slab":
  "Espesor de una placa",
"Water equivalent thickness of a slab, the depth of water that takes away the same energy":
  "Espesor equivalente en agua de una placa, la profundidad de agua que quita la misma energía"
});
