/* ws/mp-radiobiology in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/mp-radiobiology', {
"Cells":
  "Células",
"Oxygen p (mmHg)":
  "Oxígeno p (mmHg)",
"Dose D (Gy)":
  "Dosis D (Gy)",
"S in air":
  "S en aire",
"ln S in air":
  "ln S en aire",
"S without oxygen":
  "S sin oxígeno",
"ln S without oxygen":
  "ln S sin oxígeno",
"OER at D":
  "OER a D",
"Dose in air D (Gy)":
  "Dosis en aire D (Gy)",
"S at p":
  "S a p",
"ln S at p":
  "ln S a p",
"Dose ratio D_p/D_air for the same survival":
  "Cociente de dosis D_p/D_air para la misma supervivencia",
"Cells seeded per flask":
  "Células sembradas por frasco",
"Colonies, flask {#}":
  "Colonias, frasco {#}",
"Mean colonies":
  "Media de colonias",
"Plating efficiency PE":
  "Eficiencia de siembra PE",
"Surviving fraction SF":
  "Fracción de supervivencia SF",
"Standard error of SF":
  "Error estándar de SF",
"ln SF":
  "ln SF",
"Standard error of ln SF":
  "Error estándar de ln SF",
"Radiobiology: Cell Survival, Oxygen and the Clonogenic Assay | VirtualDemos":
  "Radiobiología: supervivencia celular, oxígeno y ensayo clonogénico | VirtualDemos",
"Radiobiology: Cell Survival, Oxygen and the Clonogenic Assay":
  "Radiobiología: supervivencia celular, oxígeno y ensayo clonogénico",
"<strong>Setups in the demo:</strong> “V79 in air and without oxygen”; “OER at a high dose”; “A little oxygen goes a long way”; “Human kidney cells”; “A curve with a shoulder”; “Clonogenic assay of V79”; “A mystery cell line”; “{#} Gy in {#} fractions”; “{#} Gy at once”; “Five fractions, same late effect”; “Prostate in {#} fractions”; “Protons at low LET”; “End of range, low α/β”; “Smaller fractions, higher RBE”.":
  "<strong>Configuraciones en la demo:</strong> “V79 en aire y sin oxígeno”; “OER a dosis alta”; “Un poco de oxígeno rinde mucho”; “Células de riñón humano”; “Una curva con hombro”; “Ensayo clonogénico de V79”; “Una línea celular misteriosa”; “{#} Gy en {#} fracciones”; “{#} Gy de una vez”; “Cinco fracciones, mismo efecto tardío”; “Próstata en {#} fracciones”; “Protones a baja LET”; “Final del alcance, α/β bajo”; “Fracciones más pequeñas, RBE mayor”.",
"The strip across the top switches between four views: Survival and oxygen, Clonogenic assay, Fractionation, and Proton RBE.":
  "La franja de arriba cambia entre cuatro vistas: Supervivencia y oxígeno, Ensayo clonogénico, Fraccionamiento y RBE de protones.",
"<strong>Survival and oxygen</strong> draws the surviving fraction of a cell line against the dose of low LET radiation given at once, in air and without oxygen, with the α and β parts of the curve in air. Two cell lines are built in, V79 hamster lung cells and T1 human kidney cells, or you can set your own α and β. Below are the effect of oxygen against its pressure at the chosen dose, and the oxygen enhancement ratio against dose. Drag across the top chart, or type a dose, to read the curves.":
  "<strong>Supervivencia y oxígeno</strong> dibuja la fracción de supervivencia de una línea celular en función de la dosis de radiación de baja LET aplicada de una vez, en aire y sin oxígeno, con las partes α y β de la curva en aire. Hay dos líneas celulares incluidas, células de pulmón de hámster V79 y células de riñón humano T1, o puedes fijar tus propios α y β. Abajo están el efecto del oxígeno en función de su presión a la dosis elegida y el cociente de potenciación por oxígeno en función de la dosis. Arrastra sobre la gráfica de arriba, o escribe una dosis, para leer las curvas.",
"<strong>Clonogenic assay</strong> simulates the classic experiment: seed a known number of cells into each of three flasks, irradiate them, and count the colonies that grow. The counts carry the random scatter of counting (Poisson), so each experiment gives slightly different numbers; New experiment repeats the whole assay. “A mystery cell line” has hidden α, β and plating efficiency, set by its code.":
  "<strong>Ensayo clonogénico</strong> simula el experimento clásico: siembra un número conocido de células en cada uno de tres frascos, irrádialos y cuenta las colonias que crecen. Los conteos llevan la dispersión aleatoria del conteo (Poisson), así que cada experimento da números un poco distintos; Nuevo experimento repite todo el ensayo. “Una línea celular misteriosa” tiene α, β y eficiencia de siembra ocultos, fijados por su código.",
"<strong>Fractionation</strong> splits a total dose into {#} to {#} equal fractions, five a week, and gives the biologically effective dose and the EQD2 for tumors and early responding tissue (α/β {#} Gy), late responding normal tissue ({#} Gy), prostate cancer ({#} Gy) and a tissue of your choosing. Keep the late effect fixed makes the total dose follow the number of fractions so that late responding tissue always gets the same effect.":
  "<strong>Fraccionamiento</strong> divide una dosis total en {#} a {#} fracciones iguales, cinco por semana, y da la dosis biológicamente efectiva y la EQD2 para tumores y tejido de respuesta temprana (α/β {#} Gy), tejido normal de respuesta tardía ({#} Gy), cáncer de próstata ({#} Gy) y un tejido que tú elijas. Mantener fijo el efecto tardío hace que la dosis total siga al número de fracciones para que el tejido de respuesta tardía reciba siempre el mismo efecto.",
"<strong>Proton RBE</strong> gives the relative biological effectiveness of protons against the dose averaged LET and the dose per fraction, from a published model fitted to cell experiments, and compares it with the constant {#} used in the clinic.":
  "<strong>RBE de protones</strong> da la efectividad biológica relativa de los protones en función de la LET promediada en dosis y de la dosis por fracción, a partir de un modelo publicado ajustado a experimentos con células, y la compara con la constante {#} que se usa en la clínica.",
"Record reading stores the numbers for the view on show. Export to worksheet sends the readings to the matching Data table below; Clear starts a new series, which goes into a new copy of the table.":
  "Registrar lectura guarda los números de la vista que se muestra. Exportar a la hoja envía las lecturas a la tabla de datos correspondiente de abajo; Borrar empieza una serie nueva, que va a una copia nueva de la tabla.",
"Read and fit linear quadratic survival curves, measure how oxygen changes them, and measure a survival curve yourself with a simulated clonogenic assay and find its α and β with uncertainties.":
  "Lee y ajusta curvas de supervivencia lineales cuadráticas, mide cómo las cambia el oxígeno, y mide tú mismo una curva de supervivencia con un ensayo clonogénico simulado y encuentra sus α y β con incertidumbres.",
"<strong>Cell survival.</strong> A cell “survives” radiation if it can still divide without limit, which a clonogenic assay tests: a surviving cell grows into a colony of {#} or more cells. In the linear quadratic (LQ) model the surviving fraction after a dose \\(D\\) given at once is \\(S = e^{-\\alpha D - \\beta D^2}\\). The linear term is lethal damage from one track; the quadratic term is damage from two tracks that interact, which a cell can repair if the two arrive far enough apart in time. The ratio \\(\\alpha/\\beta\\) is the dose at which the two terms kill equally. Tumors and early responding tissues usually have \\(\\alpha/\\beta \\approx 10\\) Gy, late responding normal tissues (spinal cord, lung, kidney, rectum) about {#} Gy (Hall and Giaccia). The surviving fraction at {#} Gy, SF2, is a common way to compare cell lines.":
  "<strong>Supervivencia celular.</strong> Una célula “sobrevive” a la radiación si todavía puede dividirse sin límite, lo que pone a prueba un ensayo clonogénico: una célula que sobrevive crece hasta formar una colonia de {#} o más células. En el modelo lineal cuadrático (LQ), la fracción de supervivencia después de una dosis \\(D\\) aplicada de una vez es \\(S = e^{-\\alpha D - \\beta D^2}\\). El término lineal es daño letal de una sola traza; el término cuadrático es daño de dos trazas que interactúan, que una célula puede reparar si las dos llegan suficientemente separadas en el tiempo. El cociente \\(\\alpha/\\beta\\) es la dosis a la que los dos términos matan por igual. Los tumores y los tejidos de respuesta temprana suelen tener \\(\\alpha/\\beta \\approx 10\\) Gy, y los tejidos normales de respuesta tardía (médula espinal, pulmón, riñón, recto) unos {#} Gy (Hall y Giaccia). La fracción de supervivencia a {#} Gy, SF2, es una forma común de comparar líneas celulares.",
"<strong>Oxygen.</strong> Oxygen fixes radiation damage that the cell could otherwise repair, so well oxygenated cells are more sensitive. The oxygen enhancement ratio is the ratio of the doses that give the same survival without and with oxygen, \\(\\mathrm{OER} = D_{hypoxic}/D_{air}\\); for low LET radiation it is about {#} to {#}. Most of the effect is reached by about {#} mmHg, far below the {#} mmHg of air, but many tumors hold regions with less oxygen than that, and those cells resist radiation.":
  "<strong>Oxígeno.</strong> El oxígeno fija el daño por radiación que la célula de otro modo podría reparar, así que las células bien oxigenadas son más sensibles. El cociente de potenciación por oxígeno es el cociente de las dosis que dan la misma supervivencia sin y con oxígeno, \\(\\mathrm{OER} = D_{hypoxic}/D_{air}\\); para radiación de baja LET vale de {#} a {#}. La mayor parte del efecto se alcanza hacia los {#} mmHg, muy por debajo de los {#} mmHg del aire, pero muchos tumores tienen regiones con menos oxígeno que eso, y esas células resisten la radiación.",
"<strong>The clonogenic assay.</strong> Cells seeded without radiation do not all make colonies. The plating efficiency is \\(\\mathrm{PE} =\\) colonies / cells seeded, measured in unirradiated control flasks, and the surviving fraction after a dose \\(D\\) is \\(\\mathrm{SF} =\\) colonies / (cells seeded × PE). Since a colony count is a count of independent events, its standard error is about the square root of the count.":
  "<strong>El ensayo clonogénico.</strong> No todas las células sembradas sin radiación forman colonias. La eficiencia de siembra es \\(\\mathrm{PE} =\\) colonias / células sembradas, medida en frascos de control sin irradiar, y la fracción de supervivencia después de una dosis \\(D\\) es \\(\\mathrm{SF} =\\) colonias / (células sembradas × PE). Como un conteo de colonias es un conteo de eventos independientes, su error estándar es aproximadamente la raíz cuadrada del conteo.",
"For \\(S = e^{-\\alpha D - \\beta D^2}\\), find \\(\\frac{d \\ln S}{dD}\\). What is the slope of ln \\(S\\) at \\(D = 0\\), and at what dose are the linear and quadratic parts of \\(-\\ln S\\) equal?":
  "Para \\(S = e^{-\\alpha D - \\beta D^2}\\), encuentra \\(\\frac{d \\ln S}{dD}\\). ¿Cuál es la pendiente de ln \\(S\\) en \\(D = 0\\), y a qué dosis son iguales las partes lineal y cuadrática de \\(-\\ln S\\)?",
"Show that the dose for a given effect \\(E = \\alpha D + \\beta D^2\\) is \\(D = \\frac{-\\alpha + \\sqrt{\\alpha^2 + 4\\beta E}}{2\\beta}\\). Use it to show that the OER tends to \\(\\alpha_{air}/\\alpha_{hyp}\\) as \\(D \\to 0\\) and to \\(\\sqrt{\\beta_{air}/\\beta_{hyp}}\\) as \\(D \\to \\infty\\).":
  "Muestra que la dosis para un efecto dado \\(E = \\alpha D + \\beta D^2\\) es \\(D = \\frac{-\\alpha + \\sqrt{\\alpha^2 + 4\\beta E}}{2\\beta}\\). Úsala para mostrar que el OER tiende a \\(\\alpha_{air}/\\alpha_{hyp}\\) cuando \\(D \\to 0\\) y a \\(\\sqrt{\\beta_{air}/\\beta_{hyp}}\\) cuando \\(D \\to \\infty\\).",
"A control flask gives \\(c_0\\) colonies from \\(N_0\\) cells, and a flask at dose \\(D\\) gives \\(c\\) colonies from \\(N\\) cells. Write SF in terms of these and show that, if each count has a standard error of its square root, the relative standard error of SF is \\(\\sqrt{1/c + 1/c_0}\\). What does this say about how many colonies you want to count?":
  "Un frasco de control da \\(c_0\\) colonias a partir de \\(N_0\\) células, y un frasco a dosis \\(D\\) da \\(c\\) colonias a partir de \\(N\\) células. Escribe SF en términos de estas cantidades y muestra que, si cada conteo tiene un error estándar igual a su raíz cuadrada, el error estándar relativo de SF es \\(\\sqrt{1/c + 1/c_0}\\). ¿Qué te dice esto sobre cuántas colonias conviene contar?",
"Decide before Part {#}: for V79 cells, is the oxygen enhancement ratio at {#} Gy larger than, about equal to, or smaller than the OER at {#} Gy? Write down a reason.":
  "Decide antes de la Parte {#}: para células V79, ¿la razón de mejora por oxígeno a {#} Gy es mayor que, casi igual a, o menor que la OER a {#} Gy? Escribe una razón.",
"No hazards in the virtual lab. In a real radiobiology lab, irradiators are radiation hazards and cell culture needs sterile technique and the lab’s biosafety rules.":
  "No hay riesgos en el laboratorio virtual. En un laboratorio real de radiobiología, los irradiadores son un riesgo de radiación y el cultivo celular necesita técnica estéril y las reglas de bioseguridad del laboratorio.",
"<strong>Part {#}: survival curves.</strong> In the Survival and oxygen view, choose V79 (hamster lung) in the cell line list and set Oxygen pO₂ to {#} mmHg (in air). Click the Dose D value, type each whole dose from {#} to {#} Gy, and press Record reading at each (one reading stores both the air and the no oxygen survival). Press Export to worksheet and Clear.":
  "<strong>Parte {#}: curvas de supervivencia.</strong> En la vista Supervivencia y oxígeno, elige V79 (pulmón de hámster) en la lista de líneas celulares y fija Oxígeno pO₂ en {#} mmHg (en aire). Haz clic en el valor de Dosis D, escribe cada dosis entera de {#} a {#} Gy y pulsa Registrar lectura en cada una (una lectura guarda tanto la supervivencia en aire como la supervivencia sin oxígeno). Pulsa Exportar a la hoja y Borrar.",
"<strong>Part {#}: how much oxygen it takes.</strong> Choose V79 (hamster lung) and set Dose D to {#} Gy. Click the Oxygen pO₂ value and type {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#} and {#} mmHg in turn, recording a reading at each. Export the readings to the worksheet (they go to the oxygen table) and clear them.":
  "<strong>Parte {#}: cuánto oxígeno se necesita.</strong> Elige V79 (pulmón de hámster) y fija Dosis D en {#} Gy. Haz clic en el valor de Oxígeno pO₂ y escribe {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#} y {#} mmHg uno tras otro, registrando una lectura en cada uno. Exporta las lecturas a la hoja (van a la tabla de oxígeno) y bórralas.",
"<strong>Part {#}: a clonogenic assay.</strong> In the Clonogenic assay view, choose “A mystery cell line” and set Mystery line code to the code your instructor gives you (code {#} if none). Do not press New experiment. Set Dose D to {#} Gy and Cells seeded per flask to {#}, press Plate and count, and record a reading. Then do the same at {#} Gy with {#} cells, {#} Gy with {#}, {#} Gy with {#}, {#} Gy with {#} and {#} Gy with {#} cells per flask. Export the readings to the worksheet and clear them.":
  "<strong>Parte {#}: un ensayo clonogénico.</strong> En la vista Ensayo clonogénico, elige “Una línea celular misteriosa” y fija Código de la línea misteriosa en el código que te dé tu instructor (código {#} si no te da ninguno). No pulses Nuevo experimento. Fija Dosis D en {#} Gy y Células sembradas por frasco en {#}, pulsa Sembrar y contar, y registra una lectura. Luego haz lo mismo con {#} Gy y {#} células, {#} Gy con {#}, {#} Gy con {#}, {#} Gy con {#} y {#} Gy con {#} células por frasco. Exporta las lecturas a la hoja y bórralas.",
"<span>B</span>Cells":
  "<span>B</span>Células",
"<span>C</span>Oxygen \\(p\\) (mmHg)":
  "<span>C</span>Oxígeno \\(p\\) (mmHg)",
"<span>D</span>Dose \\(D\\) (Gy)":
  "<span>D</span>Dosis \\(D\\) (Gy)",
"<span>E</span>\\(S\\) in air":
  "<span>E</span>\\(S\\) en aire",
"<span>F</span>ln \\(S\\) in air":
  "<span>F</span>ln \\(S\\) en aire",
"<span>G</span>\\(S\\) without oxygen":
  "<span>G</span>\\(S\\) sin oxígeno",
"<span>H</span>ln \\(S\\) without oxygen":
  "<span>H</span>ln \\(S\\) sin oxígeno",
"<span>I</span>OER at \\(D\\)":
  "<span>I</span>OER a \\(D\\)",
"Cells, row {#}":
  "Células, fila {#}",
"Oxygen p (mmHg), row {#}":
  "Oxígeno p (mmHg), fila {#}",
"Dose D (Gy), row {#}":
  "Dosis D (Gy), fila {#}",
"S in air, row {#}":
  "S en aire, fila {#}",
"ln S in air, row {#}":
  "ln S en aire, fila {#}",
"S without oxygen, row {#}":
  "S sin oxígeno, fila {#}",
"ln S without oxygen, row {#}":
  "ln S sin oxígeno, fila {#}",
"OER at D, row {#}":
  "OER a D, fila {#}",
"Oxygen at a fixed dose":
  "Oxígeno a dosis fija",
"<span>B</span>Oxygen \\(p\\) (mmHg)":
  "<span>B</span>Oxígeno \\(p\\) (mmHg)",
"<span>C</span>Dose in air \\(D\\) (Gy)":
  "<span>C</span>Dosis en aire \\(D\\) (Gy)",
"<span>D</span>\\(S\\) at \\(p\\)":
  "<span>D</span>\\(S\\) a \\(p\\)",
"<span>E</span>ln \\(S\\) at \\(p\\)":
  "<span>E</span>ln \\(S\\) a \\(p\\)",
"<span>F</span>Dose ratio \\(D_p/D_{air}\\) for the same survival":
  "<span>F</span>Cociente de dosis \\(D_p/D_{air}\\) para la misma supervivencia",
"Dose in air D (Gy), row {#}":
  "Dosis en aire D (Gy), fila {#}",
"S at p, row {#}":
  "S a p, fila {#}",
"ln S at p, row {#}":
  "ln S a p, fila {#}",
"Dose ratio D_p/D_air for the same survival, row {#}":
  "Cociente de dosis D_p/D_air para la misma supervivencia, fila {#}",
"Clonogenic assay (simulated counts)":
  "Ensayo clonogénico (conteos simulados)",
"<span>C</span>Dose \\(D\\) (Gy)":
  "<span>C</span>Dosis \\(D\\) (Gy)",
"<span>D</span>Cells seeded per flask":
  "<span>D</span>Células sembradas por frasco",
"<span>E</span>Colonies, flask {#}":
  "<span>E</span>Colonias, frasco {#}",
"<span>F</span>Colonies, flask {#}":
  "<span>F</span>Colonias, frasco {#}",
"<span>G</span>Colonies, flask {#}":
  "<span>G</span>Colonias, frasco {#}",
"<span>H</span>Mean colonies":
  "<span>H</span>Media de colonias",
"<span>I</span>Plating efficiency PE":
  "<span>I</span>Eficiencia de siembra PE",
"<span>J</span>Surviving fraction SF":
  "<span>J</span>Fracción de supervivencia SF",
"<span>K</span>Standard error of SF":
  "<span>K</span>Error estándar de SF",
"<span>L</span>ln SF":
  "<span>L</span>ln SF",
"<span>M</span>Standard error of ln SF":
  "<span>M</span>Error estándar de ln SF",
"Cells seeded per flask, row {#}":
  "Células sembradas por frasco, fila {#}",
"Colonies, flask {#}, row {#}":
  "Colonias, frasco {#}, fila {#}",
"Mean colonies, row {#}":
  "Media de colonias, fila {#}",
"Plating efficiency PE, row {#}":
  "Eficiencia de siembra PE, fila {#}",
"Surviving fraction SF, row {#}":
  "Fracción de supervivencia SF, fila {#}",
"Standard error of SF, row {#}":
  "Error estándar de SF, fila {#}",
"ln SF, row {#}":
  "ln SF, fila {#}",
"Standard error of ln SF, row {#}":
  "Error estándar de ln SF, fila {#}",
"Graph ln \\(S\\) in air against \\(D\\) for V79. Use ln \\(S\\) at {#} Gy and at {#} Gy in \\(\\ln S = -\\alpha D - \\beta D^2\\) (two equations) to find \\(\\alpha\\) and \\(\\beta\\), and so \\(\\alpha/\\beta\\) and SF2.":
  "Grafica ln \\(S\\) en aire en función de \\(D\\) para V79. Usa ln \\(S\\) a {#} Gy y a {#} Gy en \\(\\ln S = -\\alpha D - \\beta D^2\\) (dos ecuaciones) para encontrar \\(\\alpha\\) y \\(\\beta\\), y con ellas \\(\\alpha/\\beta\\) y SF2.",
"Do the same with ln \\(S\\) without oxygen. From your four values, find the OER at low and at high dose (Before the lab question {#}) and compare them with the OER column.":
  "Haz lo mismo con ln \\(S\\) sin oxígeno. A partir de tus cuatro valores, encuentra la OER a dosis baja y a dosis alta (pregunta {#} de Antes del laboratorio) y compáralas con la columna OER.",
"From the oxygen table, the dose ratio is the OER at {#} mmHg and {#} in air. At about what oxygen pressure is it halfway between? Arterial blood carries about {#} mmHg and venous blood about {#} mmHg. Why does it matter for radiotherapy that a tumor has regions below about {#} mmHg, but hardly matters whether normal tissue sits at {#} or {#} mmHg?":
  "En la tabla de oxígeno, el cociente de dosis es el OER a {#} mmHg y {#} en aire. ¿Aproximadamente a qué presión de oxígeno está a la mitad? La sangre arterial lleva unos {#} mmHg y la sangre venosa unos {#} mmHg. ¿Por qué importa para la radioterapia que un tumor tenga regiones por debajo de unos {#} mmHg, pero casi no importa si el tejido normal está a {#} o a {#} mmHg?",
"From the assay table, check the plating efficiency and every surviving fraction and its standard error from the colony counts (Before the lab question {#}). Graph ln SF against \\(D\\) and fit a quadratic. Find α and β of the mystery line with their standard errors, and so α/β, SF2 and the dose \\(D_{10}\\) that leaves {#} % surviving. Does the fit’s intercept agree with zero?":
  "En la tabla del ensayo, comprueba la eficiencia de siembra y cada fracción de supervivencia con su error estándar a partir de los conteos de colonias (pregunta {#} de Antes del laboratorio). Grafica ln SF en función de \\(D\\) y ajusta una cuadrática. Encuentra α y β de la línea misteriosa con sus errores estándar, y con ellos α/β, SF2 y la dosis \\(D_{10}\\) que deja {#} % de supervivencia. ¿La ordenada al origen del ajuste concuerda con cero?",
"Why does the procedure seed more cells at higher doses? Use the counts you would get at {#} Gy from only {#} cells to explain, with Before the lab question {#}.":
  "¿Por qué el procedimiento siembra más células a dosis más altas? Usa los conteos que obtendrías a {#} Gy con solo {#} células para explicarlo, junto con la pregunta {#} de Antes del laboratorio.",
"Only the assay readings carry random error here: the survival and oxygen readings come straight from the model, whose uncertainty is in its parameters. For each dose in the assay table, compare the spread of the three flask counts with the square root of their mean: do they agree, as they should for counting statistics alone? Real assays scatter more than Poisson counting, from clumps of cells, uneven plating and colonies that merge.":
  "Aquí solo las lecturas del ensayo tienen error aleatorio: las lecturas de supervivencia y de oxígeno vienen directamente del modelo, cuya incertidumbre está en sus parámetros. Para cada dosis de la tabla del ensayo, compara la dispersión de los tres conteos de frascos con la raíz cuadrada de su media: ¿coinciden, como debería ocurrir solo con la estadística de conteo? Los ensayos reales se dispersan más que el conteo de Poisson, por grumos de células, siembra despareja y colonias que se fusionan.",
"Hypoxic cells in a tumor are the ones that tend to survive. Was your answer to Before the lab {#} right? Read the OER column at {#}, {#} and {#} Gy, and explain from your α and β in air and without oxygen (Analyses {#} and {#}) why the OER changes with dose the way it does. Which of these values matters most for a course given in {#} Gy fractions?":
  "Las células hipóxicas de un tumor son las que tienden a sobrevivir. ¿Fue correcta tu respuesta de Antes del laboratorio {#}? Lee la columna OER a {#}, {#} y {#} Gy, y explica a partir de tus α y β en aire y sin oxígeno (Análisis {#} y {#}) por qué la OER cambia con la dosis como lo hace. ¿Cuál de estos valores importa más para un curso administrado en fracciones de {#} Gy?",
"Prelab answers, every Data table with its graphs, the answers to the analysis and uncertainty sections, and the answer to the question. Identify simulated data: every assay count here is simulated.":
  "Respuestas previas al laboratorio, cada tabla de Datos con sus gráficas, las respuestas a las secciones de análisis e incertidumbre, y la respuesta a la pregunta. Identifica los datos simulados: aquí cada conteo del ensayo es simulado.",
"Absorbed dose given at once (for protons, the proton dose)":
  "Dosis absorbida aplicada de una vez (para protones, la dosis de protones)",
"Dose that leaves {#} % of the cells surviving":
  "Dosis con la que sobrevive el {#} % de las células",
"Dose in air ({#} mmHg)":
  "Dosis en aire ({#} mmHg)",
"Dose without oxygen that gives the same survival":
  "Dosis sin oxígeno que da la misma supervivencia",
"Dose at oxygen pressure p that gives the same survival as D in air":
  "Dosis a la presión de oxígeno p que da la misma supervivencia que D en aire",
"Biological effect, −ln S summed over the fractions":
  "Efecto biológico, −ln S sumado sobre las fracciones",
"Cells seeded in a flask at dose D":
  "Células sembradas en un frasco a dosis D",
"Cells seeded in a control flask":
  "Células sembradas en un frasco de control",
"Surviving fraction: the share of cells that can still form a colony":
  "Fracción de supervivencia: la parte de las células que todavía puede formar una colonia",
"Linear quadratic coefficient for single track (lethal) damage":
  "Coeficiente lineal cuadrático para daño de una traza (letal)",
"α in air":
  "α en aire",
"α without oxygen (hypoxic)":
  "α sin oxígeno (hipóxico)",
"Linear quadratic coefficient for two track (repairable) damage":
  "Coeficiente lineal cuadrático para daño de dos trazas (reparable)",
"β in air":
  "β en aire",
"β without oxygen (hypoxic)":
  "β sin oxígeno (hipóxico)",
"Colonies counted in a flask at dose D":
  "Colonias contadas en un frasco a dosis D",
"Colonies counted in a control ({#} Gy) flask":
  "Colonias contadas en un frasco de control ({#} Gy)",
"Dose per fraction":
  "Dosis por fracción",
"Oxygen partial pressure":
  "Presión parcial de oxígeno",
"Radiobiology: Cell Survival and Fractionation":
  "Radiobiología: supervivencia celular y fraccionamiento",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"Student worksheet · Medical Physics":
  "Hoja de trabajo del estudiante · Física médica",
"Do the same with ln \\(S\\) without oxygen. From your four values, find the OER at low and at high dose (Before the lab question {#}) and compare them with the OER column. Does the OER of V79 rise or fall with dose?":
  "Haz lo mismo con ln \\(S\\) sin oxígeno. A partir de tus cuatro valores, encuentra el OER a dosis baja y a dosis alta (pregunta {#} de Antes del laboratorio) y compáralos con la columna OER. ¿El OER de V79 sube o baja con la dosis?",
"Hypoxic cells in a tumor are the ones that tend to survive. Using your α and β in air and without oxygen from Analyses {#} and {#}, find the dose that leaves {#} % of V79 cells surviving in each case (use the formula in Before the lab {#}) and the ratio of the two doses. How does that ratio compare with the OER at {#} Gy in your table, and why are they close?":
  "Las células hipóxicas de un tumor son las que tienden a sobrevivir. Con tus α y β en aire y sin oxígeno de los Análisis {#} y {#}, encuentra la dosis que deja con vida al {#} % de las células V79 en cada caso (usa la fórmula de Antes del laboratorio {#}) y el cociente de las dos dosis. ¿Cómo se compara ese cociente con el OER a {#} Gy de tu tabla, y por qué son cercanos?",
"Fractions n":
  "Fracciones n",
"Dose per fraction d (Gy)":
  "Dosis por fracción d (Gy)",
"Total dose (Gy)":
  "Dosis total (Gy)",
"BED, α/β {#} Gy (Gy)":
  "BED, α/β {#} Gy (Gy)",
"EQD2, α/β {#} Gy (Gy)":
  "EQD2, α/β {#} Gy (Gy)",
"Late effect held at":
  "Efecto tardío fijado en",
"LET_d (keV/µm)":
  "LET_d (keV/µm)",
"Proton dose D (Gy)":
  "Dosis de protones D (Gy)",
"RBE_max":
  "RBE_max",
"RBE_min":
  "RBE_min",
"RBE":
  "RBE",
"RBE weighted dose (Gy(RBE))":
  "Dosis ponderada por RBE (Gy(RBE))",
"With RBE {#} (Gy(RBE))":
  "Con RBE {#} (Gy(RBE))",
"Radiobiology: Cell Survival and Fractionation | VirtualDemos":
  "Radiobiología: supervivencia celular y fraccionamiento | VirtualDemos",
"Read and fit linear quadratic survival curves, measure how oxygen changes them, measure a survival curve yourself with a simulated clonogenic assay and find its α and β with uncertainties, compare fractionation schedules with BED and EQD2, and see when the proton RBE of {#} underestimates the effect.":
  "Lee y ajusta curvas de supervivencia lineales cuadráticas, mide cómo las cambia el oxígeno, mide tú mismo una curva de supervivencia con un ensayo clonogénico simulado y encuentra sus α y β con incertidumbres, compara esquemas de fraccionamiento con BED y EQD2, y ve cuándo la RBE de protones de {#} subestima el efecto.",
"<strong>Fractionation.</strong> If a dose is split into \\(n\\) fractions of \\(d\\) with full repair between them, each fraction has the same effect \\(\\alpha d + \\beta d^2\\) and the effects add: \\(E = n(\\alpha d + \\beta d^2)\\). The biologically effective dose \\(\\mathrm{BED} = E/\\alpha = nd\\left(1 + \\frac{d}{\\alpha/\\beta}\\right)\\) is the total dose that would have the same effect if given in very small fractions. The equivalent dose in {#} Gy fractions is \\(\\mathrm{EQD2} = \\mathrm{BED}/(1 + 2/(\\alpha/\\beta))\\). A tissue with a small α/β is more sensitive to the size of each fraction.":
  "<strong>Fraccionamiento.</strong> Si una dosis se divide en \\(n\\) fracciones de \\(d\\) con reparación completa entre ellas, cada fracción tiene el mismo efecto \\(\\alpha d + \\beta d^2\\) y los efectos se suman: \\(E = n(\\alpha d + \\beta d^2)\\). La dosis biológicamente efectiva \\(\\mathrm{BED} = E/\\alpha = nd\\left(1 + \\frac{d}{\\alpha/\\beta}\\right)\\) es la dosis total que tendría el mismo efecto si se aplicara en fracciones muy pequeñas. La dosis equivalente en fracciones de {#} Gy es \\(\\mathrm{EQD2} = \\mathrm{BED}/(1 + 2/(\\alpha/\\beta))\\). Un tejido con α/β pequeño es más sensible al tamaño de cada fracción.",
"<strong>Proton RBE.</strong> The relative biological effectiveness is the ratio of the photon dose to the proton dose that give the same effect. Clinics use {#} everywhere. Measured RBE rises with the linear energy transfer, which grows toward the end of the proton range, and rises as the dose per fraction falls and as the tissue’s α/β falls (Paganetti {#}). The model in the demo (McNamara, Schuemann and Paganetti {#}) writes the proton α and β as \\(\\alpha_p = \\mathrm{RBE}_{max}\\,\\alpha_x\\) and \\(\\sqrt{\\beta_p} = \\mathrm{RBE}_{min}\\sqrt{\\beta_x}\\), with RBE\\(_{max}\\) and RBE\\(_{min}\\) linear in LET\\(_d\\).":
  "<strong>RBE de protones.</strong> La efectividad biológica relativa es el cociente de la dosis de fotones entre la dosis de protones que dan el mismo efecto. Las clínicas usan {#} en todas partes. La RBE medida aumenta con la transferencia lineal de energía, que crece hacia el final del alcance del protón, y aumenta al disminuir la dosis por fracción y al disminuir el α/β del tejido (Paganetti {#}). El modelo de la demo (McNamara, Schuemann y Paganetti {#}) escribe los α y β de protones como \\(\\alpha_p = \\mathrm{RBE}_{max}\\,\\alpha_x\\) y \\(\\sqrt{\\beta_p} = \\mathrm{RBE}_{min}\\sqrt{\\beta_x}\\), con RBE\\(_{max}\\) y RBE\\(_{min}\\) lineales en LET\\(_d\\).",
"Derive the BED and EQD2 formulas in the Background from \\(E = n(\\alpha d + \\beta d^2)\\). Then show that the dose per fraction that gives a BED of \\(B\\) in \\(n\\) fractions is \\(d = \\frac{\\alpha/\\beta}{2}\\left(\\sqrt{1 + \\frac{4B}{n\\,(\\alpha/\\beta)}} - 1\\right)\\).":
  "Deduce las fórmulas de BED y EQD2 de los Antecedentes a partir de \\(E = n(\\alpha d + \\beta d^2)\\). Luego muestra que la dosis por fracción que da una BED de \\(B\\) en \\(n\\) fracciones es \\(d = \\frac{\\alpha/\\beta}{2}\\left(\\sqrt{1 + \\frac{4B}{n\\,(\\alpha/\\beta)}} - 1\\right)\\).",
"Using \\(\\alpha_p = \\mathrm{RBE}_{max}\\,\\alpha_x\\) and \\(\\beta_p = \\mathrm{RBE}_{min}^2\\,\\beta_x\\), set the photon effect at dose \\(D_x\\) equal to the proton effect at dose \\(D\\) and solve for \\(\\mathrm{RBE} = D_x/D\\). Show that RBE tends to RBE\\(_{max}\\) at low dose and to RBE\\(_{min}\\) at high dose.":
  "Usando \\(\\alpha_p = \\mathrm{RBE}_{max}\\,\\alpha_x\\) y \\(\\beta_p = \\mathrm{RBE}_{min}^2\\,\\beta_x\\), iguala el efecto de fotones a la dosis \\(D_x\\) con el efecto de protones a la dosis \\(D\\) y despeja \\(\\mathrm{RBE} = D_x/D\\). Muestra que la RBE tiende a RBE\\(_{max}\\) a dosis baja y a RBE\\(_{min}\\) a dosis alta.",
"<strong>Part {#}: survival curves.</strong> In the Survival and oxygen view, choose V79 cells in air ({#} mmHg). Record a reading at every whole dose from {#} to {#} Gy. Send the readings to the worksheet and clear them. Then do the same for T1 cells, and send those as a second copy of the table.":
  "<strong>Parte {#}: curvas de supervivencia.</strong> En la vista Supervivencia y oxígeno, elige células V79 en aire ({#} mmHg). Registra una lectura a cada dosis entera de {#} a {#} Gy. Envía las lecturas a la hoja y bórralas. Luego haz lo mismo con células T1, y envíalas como una segunda copia de la tabla.",
"<strong>Part {#}: how much oxygen it takes.</strong> Choose V79 cells and a dose of {#} Gy. Record a reading at an oxygen pressure of {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#} and {#} mmHg. Send the readings to the worksheet (they go to the oxygen table) and clear them.":
  "<strong>Parte {#}: cuánto oxígeno se necesita.</strong> Elige células V79 y una dosis de {#} Gy. Registra una lectura a una presión de oxígeno de {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#}, {#} y {#} mmHg. Envía las lecturas a la hoja (van a la tabla de oxígeno) y bórralas.",
"<strong>Part {#}: a clonogenic assay.</strong> In the Clonogenic assay view, choose the mystery cell line with the code your instructor gives you (code {#} if none). Keep the experiment number. Plate the {#} Gy flasks with {#} cells each and record a reading. Then plate and record {#} Gy with {#} cells, {#} Gy with {#}, {#} Gy with {#}, {#} Gy with {#} and {#} Gy with {#} {#} cells per flask. Send the readings to the worksheet and clear them.":
  "<strong>Parte {#}: un ensayo clonogénico.</strong> En la vista Ensayo clonogénico, elige la línea celular misteriosa con el código que te dé tu instructor (código {#} si no te da ninguno). Conserva el número de experimento. Siembra los frascos de {#} Gy con {#} células cada uno y registra una lectura. Luego siembra y registra {#} Gy con {#} células, {#} Gy con {#}, {#} Gy con {#}, {#} Gy con {#} y {#} Gy con {#} {#} células por frasco. Envía las lecturas a la hoja y bórralas.",
"<strong>Part {#}: fractionation.</strong> In the Fractionation view, set a total of {#} Gy. Record a reading with {#}, {#}, {#}, {#}, {#}, {#} and {#} fractions. Send the readings to the worksheet and clear them. Then set {#} Gy in {#} fractions, keep the late effect fixed, and record a reading with {#}, {#}, {#}, {#}, {#}, {#} and {#} fractions; send those as a second copy of the table and clear them. Last, with the late effect no longer fixed, record {#} Gy in {#} fractions and {#} Gy in {#} fractions and send those as a third copy.":
  "<strong>Parte {#}: fraccionamiento.</strong> En la vista Fraccionamiento, fija un total de {#} Gy. Registra una lectura con {#}, {#}, {#}, {#}, {#}, {#} y {#} fracciones. Envía las lecturas a la hoja y bórralas. Luego fija {#} Gy en {#} fracciones, mantén fijo el efecto tardío y registra una lectura con {#}, {#}, {#}, {#}, {#}, {#} y {#} fracciones; envíalas como una segunda copia de la tabla y bórralas. Por último, con el efecto tardío ya no fijo, registra {#} Gy en {#} fracciones y {#} Gy en {#} fracciones y envíalas como una tercera copia.",
"<strong>Part {#}: proton RBE.</strong> In the Proton RBE view, set {#} Gy per fraction and \\((\\alpha/\\beta)_x\\) = {#} Gy. Record a reading at an LET\\(_d\\) of {#}, {#}, {#}, {#}, {#}, {#} and {#} keV/µm. Send them to the worksheet and clear them. Repeat with \\((\\alpha/\\beta)_x\\) = {#} Gy as a second copy. Then set LET\\(_d\\) = {#} keV/µm and \\((\\alpha/\\beta)_x\\) = {#} Gy, record a reading at {#}, {#}, {#}, {#} and {#} Gy per fraction, and send those as a third copy.":
  "<strong>Parte {#}: RBE de protones.</strong> En la vista RBE de protones, fija {#} Gy por fracción y \\((\\alpha/\\beta)_x\\) = {#} Gy. Registra una lectura a una LET\\(_d\\) de {#}, {#}, {#}, {#}, {#}, {#} y {#} keV/µm. Envíalas a la hoja y bórralas. Repite con \\((\\alpha/\\beta)_x\\) = {#} Gy como una segunda copia. Luego fija LET\\(_d\\) = {#} keV/µm y \\((\\alpha/\\beta)_x\\) = {#} Gy, registra una lectura a {#}, {#}, {#}, {#} y {#} Gy por fracción, y envíalas como una tercera copia.",
"Fractionation":
  "Fraccionamiento",
"<span>B</span>Fractions \\(n\\)":
  "<span>B</span>Fracciones \\(n\\)",
"<span>C</span>Dose per fraction \\(d\\) (Gy)":
  "<span>C</span>Dosis por fracción \\(d\\) (Gy)",
"<span>D</span>Total dose (Gy)":
  "<span>D</span>Dosis total (Gy)",
"<span>E</span>BED, α/β {#} Gy (Gy)":
  "<span>E</span>BED, α/β {#} Gy (Gy)",
"<span>F</span>EQD2, α/β {#} Gy (Gy)":
  "<span>F</span>EQD2, α/β {#} Gy (Gy)",
"<span>G</span>BED, α/β {#} Gy (Gy)":
  "<span>G</span>BED, α/β {#} Gy (Gy)",
"<span>H</span>EQD2, α/β {#} Gy (Gy)":
  "<span>H</span>EQD2, α/β {#} Gy (Gy)",
"<span>I</span>BED, α/β {#} Gy (Gy)":
  "<span>I</span>BED, α/β {#} Gy (Gy)",
"<span>J</span>EQD2, α/β {#} Gy (Gy)":
  "<span>J</span>EQD2, α/β {#} Gy (Gy)",
"<span>K</span>Late effect held at":
  "<span>K</span>Efecto tardío fijado en",
"Fractions n, row {#}":
  "Fracciones n, fila {#}",
"Dose per fraction d (Gy), row {#}":
  "Dosis por fracción d (Gy), fila {#}",
"Total dose (Gy), row {#}":
  "Dosis total (Gy), fila {#}",
"BED, α/β {#} Gy (Gy), row {#}":
  "BED, α/β {#} Gy (Gy), fila {#}",
"EQD2, α/β {#} Gy (Gy), row {#}":
  "EQD2, α/β {#} Gy (Gy), fila {#}",
"Late effect held at, row {#}":
  "Efecto tardío fijado en, fila {#}",
"Proton RBE":
  "RBE de protones",
"<span>B</span>LET\\(_d\\) (keV/µm)":
  "<span>B</span>LET\\(_d\\) (keV/µm)",
"<span>C</span>Proton dose \\(D\\) (Gy)":
  "<span>C</span>Dosis de protones \\(D\\) (Gy)",
"<span>D</span>\\((\\alpha/\\beta)_x\\) (Gy)":
  "<span>D</span>\\((\\alpha/\\beta)_x\\) (Gy)",
"<span>E</span>RBE\\(_{max}\\)":
  "<span>E</span>RBE\\(_{max}\\)",
"<span>F</span>RBE\\(_{min}\\)":
  "<span>F</span>RBE\\(_{min}\\)",
"<span>G</span>RBE":
  "<span>G</span>RBE",
"<span>H</span>RBE weighted dose (Gy(RBE))":
  "<span>H</span>Dosis ponderada por RBE (Gy(RBE))",
"<span>I</span>With RBE {#} (Gy(RBE))":
  "<span>I</span>Con RBE {#} (Gy(RBE))",
"LET_d (keV/µm), row {#}":
  "LET_d (keV/µm), fila {#}",
"Proton dose D (Gy), row {#}":
  "Dosis de protones D (Gy), fila {#}",
"(α/β)_x (Gy), row {#}":
  "(α/β)_x (Gy), fila {#}",
"RBE_max, row {#}":
  "RBE_max, fila {#}",
"RBE_min, row {#}":
  "RBE_min, fila {#}",
"RBE, row {#}":
  "RBE, fila {#}",
"RBE weighted dose (Gy(RBE)), row {#}":
  "Dosis ponderada por RBE (Gy(RBE)), fila {#}",
"With RBE {#} (Gy(RBE)), row {#}":
  "Con RBE {#} (Gy(RBE)), fila {#}",
"Graph ln \\(S\\) in air against \\(D\\) for V79 and fit a quadratic, ln \\(S = a + bD + cD^2\\). Find α and β from the coefficients. These readings are exact model values, so \\(a\\) comes out zero and the standard errors are tiny; the test of the intercept belongs to the assay fit in Analysis {#}. Find α/β and SF2.":
  "Grafica ln \\(S\\) en aire en función de \\(D\\) para V79 y ajusta una cuadrática, ln \\(S = a + bD + cD^2\\). Encuentra α y β a partir de los coeficientes. Estas lecturas son valores exactos del modelo, así que \\(a\\) sale cero y los errores estándar son diminutos; la prueba de la ordenada al origen corresponde al ajuste del ensayo en el Análisis {#}. Encuentra α/β y SF2.",
"Do the same with ln \\(S\\) without oxygen. From your four fitted values, find the OER at low and at high dose (Before the lab question {#}) and compare them with the OER column. Does the OER of V79 rise or fall with dose? Does that of T1 (second copy of the table)?":
  "Haz lo mismo con ln \\(S\\) sin oxígeno. A partir de tus cuatro valores ajustados, encuentra el OER a dosis baja y a dosis alta (pregunta {#} de Antes del laboratorio) y compáralos con la columna OER. ¿El OER de V79 sube o baja con la dosis? ¿Y el de T1 (segunda copia de la tabla)?",
"From the first fractionation table, graph EQD2 against \\(n\\) for the three tissues. Which tissue’s EQD2 changes most as the {#} Gy is split into fewer fractions, and why? What does that mean for giving a whole course in one or a few large fractions?":
  "Con la primera tabla de fraccionamiento, grafica la EQD2 en función de \\(n\\) para los tres tejidos. ¿La EQD2 de qué tejido cambia más cuando los {#} Gy se dividen en menos fracciones, y por qué? ¿Qué significa eso para dar un curso completo en una o pocas fracciones grandes?",
"From the second fractionation table, with the late effect held fixed, how does the tumor’s EQD2 (α/β {#} Gy) change with \\(n\\)? Use the Your tissue α/β control to find what α/β a tumor would need for fewer, larger fractions to cost it nothing. Explain the answer from the BED formula.":
  "Con la segunda tabla de fraccionamiento, con el efecto tardío fijo, ¿cómo cambia la EQD2 del tumor (α/β {#} Gy) con \\(n\\)? Usa el control α/β de tu tejido para encontrar qué α/β necesitaría un tumor para que menos fracciones más grandes no le costaran nada. Explica la respuesta a partir de la fórmula de la BED.",
"From the third table, compare {#} Gy in {#} fractions with {#} Gy in {#} for prostate cancer (α/β {#} Gy) and for late responding tissue ({#} Gy). Why could a shorter course be at least as good for prostate cancer?":
  "Con la tercera tabla, compara {#} Gy en {#} fracciones con {#} Gy en {#} para el cáncer de próstata (α/β {#} Gy) y para el tejido de respuesta tardía ({#} Gy). ¿Por qué un curso más corto podría ser al menos igual de bueno para el cáncer de próstata?",
"From the proton tables, graph RBE against LET\\(_d\\) for \\((\\alpha/\\beta)_x\\) = {#} and {#} Gy and fit straight lines. Find the slopes with their standard errors. At what LET\\(_d\\) does the RBE pass {#} for each tissue? (For one of them every reading is already above {#}: extend its line below your lowest LET.) Which tissue’s RBE depends more strongly on LET, and why does the model make it so?":
  "Con las tablas de protones, grafica la RBE en función de LET\\(_d\\) para \\((\\alpha/\\beta)_x\\) = {#} y {#} Gy y ajusta rectas. Encuentra las pendientes con sus errores estándar. ¿A qué LET\\(_d\\) pasa la RBE de {#} para cada tejido? (Para uno de ellos todas las lecturas ya están por encima de {#}: extiende su recta por debajo de tu LET más baja.) ¿La RBE de qué tejido depende más fuertemente de la LET, y por qué el modelo lo hace así?",
"From the third proton table, graph RBE against the dose per fraction. Does the RBE head toward the RBE\\(_{max}\\) and RBE\\(_{min}\\) columns at the two ends? A distal edge with LET\\(_d\\) = {#} keV/µm sits inside the brainstem and gets {#} Gy per fraction: what RBE weighted dose does it get per fraction, against what RBE {#} gives?":
  "Con la tercera tabla de protones, grafica la RBE en función de la dosis por fracción. ¿Se acerca la RBE a las columnas RBE\\(_{max}\\) y RBE\\(_{min}\\) en los dos extremos? Un borde distal con LET\\(_d\\) = {#} keV/µm queda dentro del tronco encefálico y recibe {#} Gy por fracción: ¿qué dosis ponderada por RBE recibe por fracción, frente a la que da una RBE de {#}?",
"Only the assay readings carry random error here: the survival, fractionation and RBE readings come straight from the models, whose uncertainty is in their parameters. For each dose in the assay table, compare the spread of the three flask counts with the square root of their mean: do they agree, as they should for counting statistics alone? Then repeat the whole assay with two new experiments and refit. Do the three sets of α and β agree within the standard errors of your first fit? Real assays scatter more than Poisson counting, from clumps of cells, uneven plating and colonies that merge. Last, the α/β of prostate cancer is {#} Gy with a range of {#} to {#} Gy (Brenner and Hall {#}): find the EQD2 of {#} Gy in {#} fractions at both ends of that range, and say how much that uncertainty matters for the comparison in Analysis {#}.":
  "Aquí solo las lecturas del ensayo llevan error aleatorio: las lecturas de supervivencia, fraccionamiento y RBE salen directamente de los modelos, cuya incertidumbre está en sus parámetros. Para cada dosis de la tabla del ensayo, compara la dispersión de los conteos de los tres frascos con la raíz cuadrada de su media: ¿concuerdan, como deberían si solo hubiera estadística de conteo? Luego repite todo el ensayo con dos experimentos nuevos y vuelve a ajustar. ¿Concuerdan los tres conjuntos de α y β dentro de los errores estándar de tu primer ajuste? Los ensayos reales se dispersan más que el conteo de Poisson, por grumos de células, siembra desigual y colonias que se fusionan. Por último, el α/β del cáncer de próstata es {#} Gy con un intervalo de {#} a {#} Gy (Brenner y Hall {#}): encuentra la EQD2 de {#} Gy en {#} fracciones en ambos extremos de ese intervalo, y di cuánto importa esa incertidumbre para la comparación del Análisis {#}.",
"Why are tumors and early responding tissues usually given α/β ≈ {#} Gy and late responding tissues ≈ {#} Gy? What property of the cells does a large α/β reflect?":
  "¿Por qué a los tumores y tejidos de respuesta temprana se les suele dar α/β ≈ {#} Gy y a los tejidos de respuesta tardía ≈ {#} Gy? ¿Qué propiedad de las células refleja un α/β grande?",
"Radiotherapy is usually given in {#} Gy fractions over six to seven weeks. The model in the demo ignores the time over which a course is given. What happens in a tumor during the weeks of a course that it leaves out, and would it favor shorter or longer courses?":
  "La radioterapia suele darse en fracciones de {#} Gy a lo largo de seis a siete semanas. El modelo de la demo ignora el tiempo durante el que se da un curso. ¿Qué pasa en un tumor durante las semanas de un curso que el modelo deja fuera, y favorecería eso cursos más cortos o más largos?",
"Stereotactic treatments give {#} to {#} Gy in one to five fractions. Why is the linear quadratic model questioned at these doses per fraction, and what does the demo’s curve with its quadratic term predict at very high dose?":
  "Los tratamientos estereotácticos dan de {#} a {#} Gy en una a cinco fracciones. ¿Por qué se cuestiona el modelo lineal cuadrático a estas dosis por fracción, y qué predice la curva de la demo, con su término cuadrático, a dosis muy altas?",
"Hypoxic tumor cells may reoxygenate between fractions as the better oxygenated cells die. Why does that favor fractionation?":
  "Las células tumorales hipóxicas pueden reoxigenarse entre fracciones a medida que mueren las células mejor oxigenadas. ¿Por qué eso favorece el fraccionamiento?",
"Proton plans are often designed to stop the beam just before an organ at risk. Using your RBE results, explain why the clinic worries about the RBE at the end of the range, and why the constant {#} is still used.":
  "Los planes con protones a menudo se diseñan para detener el haz justo antes de un órgano en riesgo. Usando tus resultados de RBE, explica por qué en la clínica preocupa la RBE al final del alcance, y por qué todavía se usa la constante {#}.",
"Prelab answers, every Data table with its graphs, the answers to the analysis and uncertainty sections, and answers to the questions. Identify simulated data: every assay count here is simulated.":
  "Respuestas previas al laboratorio, cada tabla de datos con sus gráficas, las respuestas a las secciones de análisis e incertidumbre, y las respuestas a las preguntas. Identifica los datos simulados: aquí cada conteo del ensayo es simulado.",
"Quadratic coefficient of the fit":
  "Coeficiente cuadrático del ajuste",
"Biologically effective dose aimed at":
  "Dosis biológicamente efectiva buscada",
"Photon dose that gives the same effect as the proton dose D":
  "Dosis de fotones que da el mismo efecto que la dosis de protones D",
"Intercept of the fit (ln S at D = {#})":
  "Ordenada al origen del ajuste (ln S en D = {#})",
"α for the protons":
  "α para los protones",
"α for photons (the reference radiation)":
  "α para fotones (la radiación de referencia)",
"Linear coefficient of the fit":
  "Coeficiente lineal del ajuste",
"β for the protons":
  "β para los protones",
"β for photons (the reference radiation)":
  "β para fotones (la radiación de referencia)",
"Number of equal fractions":
  "Número de fracciones iguales"
});
