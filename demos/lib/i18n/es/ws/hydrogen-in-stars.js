/* ws/hydrogen-in-stars in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/hydrogen-in-stars', {
"Spectral class":
  "Clase espectral",
"N_II/N_I":
  "N_II/N_I",
"Share on n = {#}, N_2/N_total":
  "Fracción en n = {#}, N_2/N_total",
"Electron pressure P_e (N/m²)":
  "Presión electrónica P_e (N/m²)",
"Balmer peak temperature (K)":
  "Temperatura del pico de Balmer (K)",
"log₁₀ P_e":
  "log₁₀ P_e",
"Why Balmer Lines Peak in A Stars | VirtualDemos":
  "Por qué las líneas de Balmer alcanzan su máximo en las estrellas A | VirtualDemos",
"Why Balmer Lines Peak in A Stars":
  "Por qué las líneas de Balmer alcanzan su máximo en las estrellas A",
"Textbook: OpenStax <em>University Physics</em>, Vol. {#}, §{#} (Bohr’s model of the hydrogen atom). Access for free at https://openstax.org/details/books/university-physics-volume-{#}.":
  "Libro de texto: OpenStax <em>University Physics</em>, Vol. {#}, §{#} (el modelo de Bohr del átomo de hidrógeno). Acceso gratuito en https://openstax.org/details/books/university-physics-volume-{#}.",
"<strong>Setups in the demo:</strong> “Cool M star, {#} K”; “M star, {#} K”; “The Sun, {#} K”; “A star, {#} K”; “B star, {#} K”. This worksheet uses the <strong>Hydrogen in stars</strong> mode.":
  "<strong>Configuraciones en la demo:</strong> “Estrella M fría, {#} K”; “Estrella M, {#} K”; “El Sol, {#} K”; “Estrella A, {#} K”; “Estrella B, {#} K”. Esta hoja de trabajo usa el modo <strong>Hidrógeno en las estrellas</strong>.",
"The chart plots, against a star’s surface temperature (both axes logarithmic), three numbers for the hydrogen in its atmosphere: the ratio of atoms on level n = {#} to atoms on level n = {#} (Boltzmann), the share of all hydrogen that is still neutral (Saha), and their product, the share of all hydrogen on level n = {#}. The colored strip under the chart shows the Balmer absorption lines, drawn darker when more atoms are on n = {#}.":
  "La gráfica muestra, en función de la temperatura superficial de una estrella (ambos ejes logarítmicos), tres números para el hidrógeno de su atmósfera: la razón entre los átomos en el nivel n = {#} y los átomos en el nivel n = {#} (Boltzmann), la fracción de todo el hidrógeno que sigue neutro (Saha), y su producto, la fracción de todo el hidrógeno en el nivel n = {#}. La franja de color bajo la gráfica muestra las líneas de absorción de Balmer, dibujadas más oscuras cuando hay más átomos en n = {#}.",
"Change the temperature with the slider, the setups, or by dragging on the chart. The electron pressure slider sets how crowded the free electrons are, from {#} to {#} N/m².":
  "Cambia la temperatura con el control deslizante, con las configuraciones o arrastrando sobre la gráfica. El control deslizante de la presión electrónica fija qué tan apretados están los electrones libres, de {#} a {#} N/m².",
"The model is the one in Carroll and Ostlie, <em>An Introduction to Modern Astrophysics</em>, §{#}. It counts the neutral atom’s partition function as its ground level only and holds the electron pressure fixed while the temperature changes.":
  "El modelo es el de Carroll y Ostlie, <em>An Introduction to Modern Astrophysics</em>, §{#}. Cuenta la función de partición del átomo neutro solo con su nivel base y mantiene fija la presión electrónica mientras cambia la temperatura.",
"Record reading stores the temperature, the electron pressure, the spectral class, the three ratios and the temperature where the n = {#} share peaks at this pressure. Export to worksheet sends the readings to the first data table, or, when the readings were taken at different electron pressures, to the second. Clear starts a new series, which goes into a new copy of the table.":
  "Registrar lectura guarda la temperatura, la presión electrónica, la clase espectral, las tres razones y la temperatura a la que la fracción en n = {#} alcanza su máximo con esta presión. Exportar a la hoja envía las lecturas a la primera tabla de datos o, cuando las lecturas se tomaron a distintas presiones electrónicas, a la segunda. Borrar empieza una serie nueva, que va a una copia nueva de la tabla.",
"Find out why the hydrogen Balmer lines are weak in both cool and hot stars and strongest near {#} K, and how the pressure in a star’s atmosphere moves that peak.":
  "Descubre por qué las líneas de Balmer del hidrógeno son débiles tanto en las estrellas frías como en las calientes y más intensas cerca de {#} K, y cómo la presión de la atmósfera de una estrella desplaza ese máximo.",
"<strong>Balmer lines.</strong> A hydrogen atom absorbs a Balmer line (Hα at {#} nm, Hβ at {#} nm, and so on) when its electron jumps up from level n = {#}. Only atoms already on n = {#} can absorb them. The energy of level n is \\(E_n = -13.6\\ \\text{eV}/n^2\\), so \\(E_2 - E_1 = 10.2\\) eV.":
  "<strong>Líneas de Balmer.</strong> Un átomo de hidrógeno absorbe una línea de Balmer (Hα a {#} nm, Hβ a {#} nm, etc.) cuando su electrón salta desde el nivel n = {#}. Solo los átomos que ya están en n = {#} pueden absorberlas. La energía del nivel n es \\(E_n = -13.6\\ \\text{eV}/n^2\\), así que \\(E_2 - E_1 = 10.2\\) eV.",
"<strong>Boltzmann: excitation.</strong> In a gas at temperature \\(T\\), the ratio of atoms on two levels is":
  "<strong>Boltzmann: excitación.</strong> En un gas a temperatura \\(T\\), la razón entre los átomos de dos niveles es",
"\\[\\frac{N_2}{N_1} = \\frac{g_2}{g_1}\\,e^{-(E_2 - E_1)/kT},\\]":
  "\\[\\frac{N_2}{N_1} = \\frac{g_2}{g_1}\\,e^{-(E_2 - E_1)/kT},\\]",
"where \\(g_n = 2n^2\\) is the number of states on level n, so \\(g_2/g_1 = 4\\). Use \\(k = 8.617\\times10^{-5}\\) eV/K.":
  "donde \\(g_n = 2n^2\\) es el número de estados del nivel n, así que \\(g_2/g_1 = 4\\). Usa \\(k = 8.617\\times10^{-5}\\) eV/K.",
"<strong>Saha: ionization.</strong> Hot atoms also lose their electron. The ratio of ionized to neutral hydrogen is":
  "<strong>Saha: ionización.</strong> Los átomos calientes también pierden su electrón. La razón entre el hidrógeno ionizado y el neutro es",
"\\[\\frac{N_{II}}{N_I} = \\frac{2kT\\,Z_{II}}{P_e\\,Z_I}\\left(\\frac{2\\pi m_e kT}{h^2}\\right)^{3/2} e^{-\\chi/kT},\\]":
  "\\[\\frac{N_{II}}{N_I} = \\frac{2kT\\,Z_{II}}{P_e\\,Z_I}\\left(\\frac{2\\pi m_e kT}{h^2}\\right)^{3/2} e^{-\\chi/kT},\\]",
"with \\(\\chi = 13.6\\) eV the ionization energy, \\(P_e\\) the electron pressure, and partition functions \\(Z_I \\approx 2\\) (the neutral atom, ground level only) and \\(Z_{II} = 1\\) (a bare proton). More free electrons (a larger \\(P_e\\)) recapture more protons, so they keep more hydrogen neutral.":
  "con \\(\\chi = 13.6\\) eV la energía de ionización, \\(P_e\\) la presión electrónica, y funciones de partición \\(Z_I \\approx 2\\) (el átomo neutro, solo el nivel base) y \\(Z_{II} = 1\\) (un protón desnudo). Más electrones libres (una \\(P_e\\) mayor) recapturan más protones, así que mantienen neutro más hidrógeno.",
"<strong>Putting them together.</strong> The share of all hydrogen that sits on n = {#} is":
  "<strong>Todo junto.</strong> La fracción de todo el hidrógeno que está en n = {#} es",
"\\[\\frac{N_2}{N_{\\text{total}}} = \\frac{N_2/N_1}{1 + N_2/N_1}\\cdot\\frac{1}{1 + N_{II}/N_I}.\\]":
  "\\[\\frac{N_2}{N_{\\text{total}}} = \\frac{N_2/N_1}{1 + N_2/N_1}\\cdot\\frac{1}{1 + N_{II}/N_I}.\\]",
"The Sun’s Balmer lines are much weaker than an A star’s. Before you calculate anything, pick the explanation you find most likely: the Sun’s atmosphere holds less hydrogen; most of the Sun’s hydrogen is ionized; or most of it sits on n = {#}. Say why. Then find \\(N_2/N_1\\) at {#} K (the Sun) and at {#} K. How many times larger is it in the hotter star?":
  "Las líneas de Balmer del Sol son mucho más débiles que las de una estrella A. Antes de calcular nada, elige la explicación que te parezca más probable: la atmósfera del Sol tiene menos hidrógeno; la mayor parte del hidrógeno del Sol está ionizado; o la mayor parte está en n = {#}. Explica por qué. Luego encuentra \\(N_2/N_1\\) a {#} K (el Sol) y a {#} K. ¿Cuántas veces mayor es en la estrella más caliente?",
"At what temperature would \\(N_2/N_1\\) be {#}, so that n = {#} holds as many atoms as n = {#}? Is any star that hot? What happens to the hydrogen long before then?":
  "¿A qué temperatura sería \\(N_2/N_1\\) igual a {#}, de modo que n = {#} tenga tantos átomos como n = {#}? ¿Hay alguna estrella tan caliente? ¿Qué le pasa al hidrógeno mucho antes de eso?",
"In the Saha equation, which factor changes fastest with temperature near {#} {#} K? Explain in one sentence why ionization switches on over a narrow range of temperature.":
  "En la ecuación de Saha, ¿qué factor cambia más rápido con la temperatura cerca de {#} {#} K? Explica en una oración por qué la ionización se activa en un intervalo estrecho de temperatura.",
"Why can a share of atoms on n = {#} of only about \\(10^{-5}\\) still make the strongest lines in an A star’s spectrum? (Think about how many hydrogen atoms there are.)":
  "¿Por qué una fracción de átomos en n = {#} de solo unos \\(10^{-5}\\) puede producir aun así las líneas más intensas del espectro de una estrella A? (Piensa en cuántos átomos de hidrógeno hay.)",
"<strong>Part {#}. Across the spectral classes.</strong> The link opens the demo in <strong>Hydrogen in stars</strong> mode (if it does not, press that mode button) with the <strong>Electron pressure Pe</strong> slider at {#} N/m²; leave it there. Record readings at about ten temperatures from {#} K to {#} K, closer together between {#} K and {#} K, for example {#} K, The Sun ({#} K), {#} K, {#} K, A star ({#} K), the peak, {#} K, {#} K, B star ({#} K) and {#} K; whatever else you pick, keep The Sun and A star, which Question {#} compares. For each one: ({#}) set it with its setup button, or drag the <strong>Surface temperature T</strong> slider close and finish with the arrow keys (the value shows beside the slider; within {#} K is fine); ({#}) press <strong>Record reading</strong>. For the peak, set T to the value in the readout <strong>Balmer lines strongest at, this Pe</strong>. Then press <strong>Export to worksheet</strong> (the readings fill the first table) and <strong>Clear</strong>.":
  "<strong>Parte {#}. A lo largo de las clases espectrales.</strong> El enlace abre la demo en el modo <strong>Hidrógeno en las estrellas</strong> (si no, pulsa ese botón de modo) con el control deslizante <strong>Presión electrónica Pe</strong> en {#} N/m²; déjalo ahí. Registra lecturas a unas diez temperaturas de {#} K a {#} K, más juntas entre {#} K y {#} K, por ejemplo {#} K, El Sol ({#} K), {#} K, {#} K, Estrella A ({#} K), el pico, {#} K, {#} K, Estrella B ({#} K) y {#} K; cualesquiera otras que elijas, conserva El Sol y la Estrella A, que la Pregunta {#} compara. Para cada una: ({#}) fíjala con su botón de configuración, o arrastra el control deslizante <strong>Temperatura superficial T</strong> cerca y termina con las flechas (el valor aparece junto al control deslizante; con precisión de {#} K basta); ({#}) pulsa <strong>Registrar lectura</strong>. Para el pico, fija T en el valor de la lectura <strong>Líneas de Balmer más intensas en, esta Pe</strong>. Luego pulsa <strong>Exportar a la hoja</strong> (las lecturas llenan la primera tabla) y <strong>Borrar</strong>.",
"<strong>Part {#}. The pressure.</strong> The temperature does not matter here: the readout <strong>Balmer lines strongest at, this Pe</strong>, which is what this table records, is worked out for whatever pressure is set. Move the <strong>Electron pressure Pe</strong> slider to each of about six pressures from {#} to {#} N/m², spread evenly on a logarithmic scale (for example {#}, {#}, {#}, {#}, {#} and {#} N/m²; the value shows beside the slider), and press <strong>Record reading</strong> at each. Press <strong>Export to worksheet</strong>: readings at different pressures fill the second table. Type log₁₀ \\(P_e\\) into its last column yourself.":
  "<strong>Parte {#}. La presión.</strong> Aquí la temperatura no importa: la lectura <strong>Líneas de Balmer más intensas en, esta Pe</strong>, que es lo que registra esta tabla, se calcula para la presión que esté fijada. Mueve el control deslizante <strong>Presión electrónica Pe</strong> a cada una de unas seis presiones de {#} a {#} N/m², repartidas de forma uniforme en una escala logarítmica (por ejemplo {#}, {#}, {#}, {#}, {#} y {#} N/m²; el valor aparece junto al control deslizante), y pulsa <strong>Registrar lectura</strong> en cada una. Pulsa <strong>Exportar a la hoja</strong>: las lecturas a distintas presiones llenan la segunda tabla. Escribe tú mismo log₁₀ \\(P_e\\) en su última columna.",
"<strong>Part {#}. Electron pressure {#} N/m².</strong>":
  "<strong>Parte {#}. Presión electrónica {#} N/m².</strong>",
"<span>B</span>Temperature \\(T\\) (K)":
  "<span>B</span>Temperatura \\(T\\) (K)",
"<span>C</span>Spectral class":
  "<span>C</span>Clase espectral",
"<span>F</span>Share on n = {#}, \\(N_2/N_{\\text{total}}\\)":
  "<span>F</span>Fracción en n = {#}, \\(N_2/N_{\\text{total}}\\)",
"Spectral class, row {#}":
  "Clase espectral, fila {#}",
"N_2/N_1, row {#}":
  "N_2/N_1, fila {#}",
"N_II/N_I, row {#}":
  "N_II/N_I, fila {#}",
"Share on n = {#}, N_2/N_total, row {#}":
  "Fracción en n = {#}, N_2/N_total, fila {#}",
"Share on n = {#}, N₂/N_total":
  "Fracción en n = {#}, N₂/N_total",
"<strong>Part {#}. The peak against the electron pressure.</strong>":
  "<strong>Parte {#}. El pico en función de la presión electrónica.</strong>",
"<span>B</span>Electron pressure \\(P_e\\) (N/m²)":
  "<span>B</span>Presión electrónica \\(P_e\\) (N/m²)",
"<span>C</span>Balmer peak temperature (K)":
  "<span>C</span>Temperatura del pico de Balmer (K)",
"<span>D</span>log₁₀ \\(P_e\\)":
  "<span>D</span>log₁₀ \\(P_e\\)",
"Electron pressure P_e (N/m²), row {#}":
  "Presión electrónica P_e (N/m²), fila {#}",
"Balmer peak temperature (K), row {#}":
  "Temperatura del pico de Balmer (K), fila {#}",
"log₁₀ P_e, row {#}":
  "log₁₀ P_e, fila {#}",
"Graph the share on n = {#} (the last column of the first table) against T (across) for Part {#}. At what temperature is it largest, and what spectral class is that? Compare with Carroll and Ostlie’s {#} K.":
  "Grafica la fracción en n = {#} (la última columna de la primera tabla) en función de T (horizontal) para la Parte {#}. ¿A qué temperatura es máxima, y qué clase espectral es esa? Compara con los {#} K de Carroll y Ostlie.",
"Use your table to explain the rise and the fall of the curve. Which ratio controls the cool side, and which controls the hot side?":
  "Usa tu tabla para explicar la subida y la bajada de la curva. ¿Qué razón controla el lado frío, y cuál controla el lado caliente?",
"At the Balmer peak, what fraction of the hydrogen is ionized? (From the \\(N_{II}/N_I\\) column of your peak reading, the ionized fraction is \\((N_{II}/N_I)/(1 + N_{II}/N_I)\\).) Does the peak come before or after half the hydrogen is ionized, where \\(N_{II}/N_I = 1\\)?":
  "En el pico de Balmer, ¿qué fracción del hidrógeno está ionizada? (A partir de la columna \\(N_{II}/N_I\\) de tu lectura del pico, la fracción ionizada es \\((N_{II}/N_I)/(1 + N_{II}/N_I)\\).) ¿El pico llega antes o después de que la mitad del hidrógeno esté ionizada, donde \\(N_{II}/N_I = 1\\)?",
"Graph the Balmer peak temperature (vertical) against log₁₀ \\(P_e\\) (across) from the second table and fit a straight line. By how much does the peak move for a tenfold change in pressure?":
  "Grafica la temperatura del pico de Balmer (vertical) en función de log₁₀ \\(P_e\\) (horizontal) a partir de la segunda tabla y ajusta una recta. ¿Cuánto se mueve el pico por un cambio de diez veces en la presión?",
"Giant stars have thin atmospheres with low pressure; dwarf stars have dense ones. In which kind of star would Balmer lines peak at a lower temperature? Explain with your Part {#} results.":
  "Las estrellas gigantes tienen atmósferas tenues de baja presión; las estrellas enanas las tienen densas. ¿En qué tipo de estrella alcanzarían su máximo las líneas de Balmer a menor temperatura? Explica con tus resultados de la Parte {#}.",
"Which explanation did you pick in Before the lab {#}? Set your Part {#} readings for The Sun and the A star side by side (\\(N_2/N_1\\), \\(N_{II}/N_I\\) and the share on n = {#}) and say which explanation they support, and why. Before the Saha equation ({#}), astronomers thought that the strength of a star’s lines told its composition; Cecilia Payne used it in {#} to show that stars are mostly hydrogen. How does this worksheet show that weak hydrogen lines do not mean little hydrogen?":
  "¿Qué explicación elegiste en Antes del laboratorio {#}? Pon tus lecturas de la Parte {#} para El Sol y la estrella A lado a lado (\\(N_2/N_1\\), \\(N_{II}/N_I\\) y la fracción en n = {#}) y di qué explicación respaldan, y por qué. Antes de la ecuación de Saha ({#}), los astrónomos pensaban que la intensidad de las líneas de una estrella indicaba su composición; Cecilia Payne la usó en {#} para mostrar que las estrellas son sobre todo hidrógeno. ¿Cómo muestra esta hoja de trabajo que unas líneas débiles de hidrógeno no significan poco hidrógeno?",
"Ionized helium lines appear only in the hottest stars, O stars. Helium’s ionization energies ({#} eV and {#} eV) are larger than hydrogen’s. Explain why that puts helium’s lines at higher temperatures.":
  "Las líneas del helio ionizado aparecen solo en las estrellas más calientes, las estrellas O. Las energías de ionización del helio ({#} eV y {#} eV) son mayores que la del hidrógeno. Explica por qué eso pone las líneas del helio a temperaturas más altas.",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"The model makes several approximations, stated in the demo: only the ground level counts in the partition function, the electron pressure stays fixed while T changes, and the line strength is taken to follow the share on n = {#}. Pick one and explain how it could move the peak temperature, and in which direction if you can tell. Give the slope of your fit in Analysis {#} with its uncertainty.":
  "El modelo hace varias aproximaciones, indicadas en la demo: solo el nivel base cuenta en la función de partición, la presión electrónica se mantiene fija mientras cambia T, y se toma que la intensidad de las líneas sigue la fracción en n = {#}. Elige una y explica cómo podría mover la temperatura del pico, y en qué sentido si lo puedes decir. Da la pendiente de tu ajuste del Análisis {#} con su incertidumbre.",
"Prelab answers, the data tables, the graphs with the fit, the answers to the analysis section and to the questions (and to Uncertainty, if assigned). Identify simulated data.":
  "Respuestas del prelaboratorio, las tablas de datos, las gráficas con el ajuste, las respuestas de la sección de análisis y las respuestas a las preguntas (y de Incertidumbre, si se asigna). Identifica los datos simulados.",
"Energy of level n = {#}, the ground level":
  "Energía del nivel n = {#}, el nivel base",
"Energy of level n = {#}":
  "Energía del nivel n = {#}",
"Energy of level n":
  "Energía del nivel n",
"Number of hydrogen atoms on level n = {#}":
  "Número de átomos de hidrógeno en el nivel n = {#}",
"Number of neutral hydrogen atoms":
  "Número de átomos de hidrógeno neutros",
"Number of ionized hydrogen atoms (bare protons)":
  "Número de átomos de hidrógeno ionizados (protones desnudos)",
"Number of hydrogen atoms, neutral and ionized together":
  "Número de átomos de hidrógeno, neutros e ionizados juntos",
"Electron pressure":
  "Presión electrónica",
"Temperature of the star's atmosphere":
  "Temperatura de la atmósfera de la estrella",
"Partition function of neutral hydrogen, about {#} (the ground level only)":
  "Función de partición del hidrógeno neutro, aproximadamente {#} (solo el nivel base)",
"Partition function of ionized hydrogen, {#}":
  "Función de partición del hidrógeno ionizado, {#}",
"Ionization energy of hydrogen":
  "Energía de ionización del hidrógeno",
"Number of states on level n = {#}, {#}":
  "Número de estados del nivel n = {#}, {#}",
"Number of states on level n, 2n²":
  "Número de estados del nivel n, 2n²",
"Level number (the principal quantum number)":
  "Número del nivel (el número cuántico principal)",
"Spectra Explorer":
  "Explorador de espectros",
"Find \\(N_2/N_1\\) at {#} K (the Sun) and at {#} K. How many times larger is it in the hotter star?":
  "Encuentra \\(N_2/N_1\\) a {#} K (el Sol) y a {#} K. ¿Cuántas veces mayor es en la estrella más caliente?",
"<strong>Part {#}. Across the spectral classes.</strong> The link opens the demo in <strong>Hydrogen in stars</strong> mode (if it does not, press that mode button) with the <strong>Electron pressure Pe</strong> slider at {#} N/m²; leave it there. Record readings at about ten temperatures from {#} K to {#} K, closer together between {#} K and {#} K, for example {#} K, The Sun ({#} K), {#} K, {#} K, A star ({#} K), the peak, {#} K, {#} K, B star ({#} K) and {#} K. For each one: ({#}) set it with its setup button, or drag the <strong>Surface temperature T</strong> slider close and finish with the arrow keys (the value shows beside the slider; within {#} K is fine); ({#}) press <strong>Record reading</strong>. For the peak, set T to the value in the readout <strong>Balmer lines strongest at, this Pe</strong>. Then press <strong>Export to worksheet</strong> (the readings fill the first table) and <strong>Clear</strong>.":
  "<strong>Parte {#}. A lo largo de las clases espectrales.</strong> El enlace abre la demo en el modo <strong>Hidrógeno en las estrellas</strong> (si no, pulsa ese botón de modo) con el control deslizante <strong>Presión electrónica Pe</strong> en {#} N/m²; déjalo ahí. Registra lecturas a unas diez temperaturas de {#} K a {#} K, más juntas entre {#} K y {#} K, por ejemplo {#} K, El Sol ({#} K), {#} K, {#} K, Estrella A ({#} K), el pico, {#} K, {#} K, Estrella B ({#} K) y {#} K. Para cada una: ({#}) fíjala con su botón de configuración, o arrastra el control deslizante <strong>Temperatura superficial T</strong> cerca y termina con las flechas (el valor aparece junto al control deslizante; con precisión de {#} K basta); ({#}) pulsa <strong>Registrar lectura</strong>. Para el pico, fija T en el valor de la lectura <strong>Líneas de Balmer más intensas en, esta Pe</strong>. Luego pulsa <strong>Exportar a la hoja</strong> (las lecturas llenan la primera tabla) y <strong>Borrar</strong>.",
"The Sun is cooler than the Balmer peak, yet its Balmer lines are easy to see. Use your readings to explain why they are much weaker than in an A star.":
  "El Sol es más frío que el pico de Balmer, y aun así sus líneas de Balmer son fáciles de ver. Usa tus lecturas para explicar por qué son mucho más débiles que en una estrella A.",
"Before the Saha equation ({#}), astronomers thought that the strength of a star’s lines told its composition. Cecilia Payne used it in {#} to show that stars are mostly hydrogen. How does this worksheet show that weak hydrogen lines do not mean little hydrogen?":
  "Antes de la ecuación de Saha ({#}), los astrónomos pensaban que la intensidad de las líneas de una estrella indicaba su composición. Cecilia Payne la usó en {#} para mostrar que las estrellas son en su mayoría hidrógeno. ¿Cómo muestra esta hoja de trabajo que líneas de hidrógeno débiles no significan poco hidrógeno?",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"<strong>Setups in the demo:</strong> M star, {#} K; The Sun, {#} K; A star, {#} K; B star, {#} K. This worksheet uses the <strong>Hydrogen in stars</strong> mode.":
  "<strong>Configuraciones en la demo:</strong> Estrella M, {#} K; El Sol, {#} K; Estrella A, {#} K; Estrella B, {#} K. Esta hoja de trabajo usa el modo <strong>Hidrógeno en las estrellas</strong>.",
"Find out why the hydrogen Balmer lines are weak in both cool and hot stars and strongest near {#} {#} K, and how the pressure in a star’s atmosphere moves that peak.":
  "Descubre por qué las líneas de Balmer del hidrógeno son débiles tanto en las estrellas frías como en las calientes y más intensas cerca de {#} {#} K, y cómo la presión de la atmósfera de una estrella desplaza ese máximo.",
"Find \\(N_2/N_1\\) at {#} K (the Sun) and at {#} {#} K. How many times larger is it in the hotter star?":
  "Encuentra \\(N_2/N_1\\) a {#} K (el Sol) y a {#} {#} K. ¿Cuántas veces mayor es en la estrella más caliente?",
"<strong>Part {#}. Across the spectral classes.</strong> Choose Hydrogen in stars and keep the electron pressure at {#} N/m². Record readings at about ten temperatures from {#} K to {#} {#} K, closer together between {#} K and {#} {#} K. Include the temperature where the share on n = {#} is largest (the readout “Balmer lines strongest at”). Send the readings to the worksheet, then clear them.":
  "<strong>Parte {#}. A través de las clases espectrales.</strong> Elige Hidrógeno en las estrellas y mantén la presión electrónica en {#} N/m². Registra lecturas a unas diez temperaturas de {#} K a {#} {#} K, más juntas entre {#} K y {#} {#} K. Incluye la temperatura donde la fracción en n = {#} es máxima (la lectura “Líneas de Balmer más intensas a”). Envía las lecturas a la hoja de trabajo y luego bórralas.",
"<strong>Part {#}. The pressure.</strong> Set the temperature to the Balmer peak, then record one reading at each of about six electron pressures from {#} to {#} N/m², spread evenly on a logarithmic scale. Send them to the worksheet, where they fill the second table.":
  "<strong>Parte {#}. La presión.</strong> Pon la temperatura en el pico de Balmer y luego registra una lectura a cada una de unas seis presiones electrónicas de {#} a {#} N/m², repartidas de manera uniforme en una escala logarítmica. Envíalas a la hoja de trabajo, donde llenan la segunda tabla.",
"Graph the share on n = {#} against T for Part {#}. At what temperature is it largest, and what spectral class is that? Compare with Carroll and Ostlie’s {#} K.":
  "Grafica la fracción en n = {#} en función de T para la Parte {#}. ¿A qué temperatura es máxima, y qué clase espectral es esa? Compara con los {#} K de Carroll y Ostlie.",
"Check one reading by hand: compute \\(N_2/N_1\\) from the Boltzmann equation at one of your temperatures and compare with the demo.":
  "Comprueba una lectura a mano: calcula \\(N_2/N_1\\) con la ecuación de Boltzmann a una de tus temperaturas y compara con la demo.",
"At the Balmer peak, what fraction of the hydrogen is ionized? Does the peak come before or after half the hydrogen is ionized?":
  "En el pico de Balmer, ¿qué fracción del hidrógeno está ionizada? ¿El pico llega antes o después de que la mitad del hidrógeno esté ionizada?",
"Graph the peak temperature against log₁₀ \\(P_e\\) from Part {#} and fit a straight line. By how much does the peak move for a tenfold change in pressure?":
  "Grafica la temperatura del pico en función de log₁₀ \\(P_e\\) de la Parte {#} y ajusta una recta. ¿Cuánto se mueve el pico por un cambio de diez veces en la presión?"
});
