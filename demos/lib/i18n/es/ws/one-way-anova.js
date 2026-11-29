/* ws/one-way-anova in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/one-way-anova', {
"Gap between means (ms)":
  "Separación entre medias (ms)",
"Spread s (ms)":
  "Dispersión s (ms)",
"p value":
  "Valor p",
"Gap² (ms²)":
  "Separación² (ms²)",
"Groups k":
  "Grupos k",
"Points per group n":
  "Puntos por grupo n",
"Studies":
  "Estudios",
"False alarms":
  "Falsas alarmas",
"Fraction":
  "Fracción",
"One Way ANOVA: Gaps, Spreads and False Alarms | VirtualDemos":
  "ANOVA de un factor: separaciones, dispersiones y falsas alarmas | VirtualDemos",
"One Way ANOVA: Gaps, Spreads and False Alarms":
  "ANOVA de un factor: separaciones, dispersiones y falsas alarmas",
"Student laboratory · Statistics for physics":
  "Laboratorio para estudiantes · Estadística para la física",
"Textbook: OpenStax <em>Introductory Statistics 2e</em>, §§{#} to {#} (one way ANOVA, the F distribution and the F ratio, facts about the F distribution, the test of two variances, and the chapter’s ANOVA lab). Access for free at https://openstax.org/details/books/introductory-statistics-2e.":
  "Libro de texto: OpenStax <em>Introductory Statistics 2e</em>, §§{#} a {#} (ANOVA de un factor, la distribución F y el cociente F, propiedades de la distribución F, la prueba de dos varianzas y el laboratorio de ANOVA del capítulo). Acceso gratuito en https://openstax.org/details/books/introductory-statistics-2e.",
"<strong>Setups in the demo:</strong> “Three ways to time a pendulum”; “Four lab groups measure g”; “Five batches of {#} Ω resistors”; “Three fertilizers and plant growth”; “All means equal: false alarms”; “Two variances: is the new thermometer steadier?”; “Two variances: two stopwatch timers”.":
  "<strong>Configuraciones de la demo:</strong> “Tres formas de medir el tiempo de un péndulo”; “Cuatro equipos de laboratorio miden g”; “Cinco lotes de resistencias de {#} Ω”; “Tres fertilizantes y el crecimiento de plantas”; “Todas las medias iguales: falsas alarmas”; “Dos varianzas: ¿es más estable el termómetro nuevo?”; “Dos varianzas: dos cronometristas”.",
"Each column of dots is one group’s sample. The thick bar is the group’s mean, and the bracket with two open circles marks one standard deviation s above and below it. The dashed line across is the grand mean of all the points. Thin gray lines join each point to its own group’s mean (the within groups scatter); the thick colored lines join each group mean to the grand mean (the between groups differences).":
  "Cada columna de puntos es la muestra de un grupo. La barra gruesa es la media del grupo, y el corchete con dos círculos huecos marca una desviación estándar s arriba y abajo de ella. La línea punteada horizontal es la media global de todos los puntos. Las líneas grises delgadas unen cada punto con la media de su propio grupo (la variación dentro de los grupos); las líneas gruesas de color unen la media de cada grupo con la media global (las diferencias entre grupos).",
"Drag a mean bar up or down, or drag an open circle to stretch or squeeze a group. Or use the sliders in the <strong>Means and spreads</strong> card: <strong>Gap between means</strong> spaces the group means evenly that far apart, and <strong>Spread s within groups</strong> gives every group that standard deviation. Click a slider’s number to type a value. <strong>Points per group n</strong> and <strong>Groups k</strong> are in <strong>The groups</strong> card; <strong>New draw</strong> gives the groups new shapes.":
  "Arrastra una barra de media hacia arriba o hacia abajo, o arrastra un círculo hueco para estirar o encoger un grupo. O usa los deslizadores de la tarjeta <strong>Medias y dispersiones</strong>: <strong>Separación entre medias</strong> espacia las medias de grupo por igual a esa distancia, y <strong>Dispersión s dentro de los grupos</strong> da a cada grupo esa desviación estándar. Haz clic en el número de un deslizador para escribir un valor. <strong>Puntos por grupo n</strong> y <strong>Grupos k</strong> están en la tarjeta <strong>Los grupos</strong>; <strong>Nueva muestra</strong> da a los grupos nuevas formas.",
"Beside the dots, two squares have the two mean squares as their areas: between groups and within groups. Their ratio is F. The ANOVA table under the picture lists SS, df, MS, F and the <strong>p value</strong>, with the decision at the <strong>Significance level α</strong> in <strong>The test</strong> card.":
  "Junto a los puntos, dos cuadrados tienen como áreas los dos cuadrados medios: entre grupos y dentro de los grupos. Su cociente es F. La tabla ANOVA debajo de la imagen da SC, gl, CM, F y el <strong>valor p</strong>, con la decisión al <strong>Nivel de significancia α</strong> de la tarjeta <strong>La prueba</strong>.",
"<strong>Play</strong> runs {#} studies in which every group comes from populations with the same mean (H₀ true), and fills the histogram of their F values under the F curve. The line under it tallies <strong>Null studies</strong>, <strong>False alarms</strong> (F beyond the critical value) and the <strong>Fraction</strong>. Changing α recounts the same studies.":
  "<strong>Iniciar</strong> realiza {#} estudios en los que cada grupo viene de poblaciones con la misma media (H₀ verdadera), y llena el histograma de sus valores de F debajo de la curva F. La línea de abajo cuenta <strong>Estudios nulos</strong>, <strong>Falsas alarmas</strong> (F más allá del valor crítico) y la <strong>Fracción</strong>. Cambiar α vuelve a contar los mismos estudios.",
"<strong>Two variances</strong> (top of the picture, or the two variances setups) compares the spreads of two groups with F = s₁²/s₂².":
  "<strong>Dos varianzas</strong> (arriba de la imagen, o las configuraciones de dos varianzas) compara las dispersiones de dos grupos con F = s₁²/s₂².",
"<strong>Record reading</strong> stores the settings, F, the p value and the tally of the null studies. <strong>Export to worksheet</strong> fills the Data tables below; <strong>Clear</strong> starts a new series. All data are simulated; Draw {#} is the same for everyone.":
  "<strong>Registrar lectura</strong> guarda los ajustes, F, el valor p y el conteo de los estudios nulos. <strong>Exportar a la hoja</strong> llena las tablas de Datos de abajo; <strong>Borrar</strong> empieza una nueva serie. Todos los datos son simulados; la Muestra {#} es la misma para todos.",
"See what the F ratio of a one way ANOVA measures: make the gaps between group means bigger and the scatter within groups smaller and watch F grow as a ratio of two variances. Then run many studies with every mean equal and count how often ANOVA raises a false alarm.":
  "Ve lo que mide el cociente F de un ANOVA de un factor: haz más grandes las separaciones entre las medias de grupo y más pequeña la variación dentro de los grupos, y observa cómo crece F como cociente de dos varianzas. Luego realiza muchos estudios con todas las medias iguales y cuenta qué tan seguido ANOVA da una falsa alarma.",
"<strong>The question.</strong> You have k groups (three ways of timing a pendulum, five batches of resistors) with \\(n_j\\) measurements each. Are the population means all equal? H₀: \\(\\mu_1 = \\mu_2 = \\cdots = \\mu_k\\). Hₐ: not all the means are equal. Comparing the groups two at a time with t tests would raise the chance of a false alarm with every comparison; ANOVA asks the question once.":
  "<strong>La pregunta.</strong> Tienes k grupos (tres formas de medir el tiempo de un péndulo, cinco lotes de resistencias) con \\(n_j\\) mediciones cada uno. ¿Son iguales todas las medias de las poblaciones? H₀: \\(\\mu_1 = \\mu_2 = \\cdots = \\mu_k\\). Hₐ: no todas las medias son iguales. Comparar los grupos de dos en dos con pruebas t aumentaría la probabilidad de una falsa alarma con cada comparación; ANOVA hace la pregunta una sola vez.",
"<strong>Two estimates of one variance.</strong> If H₀ is true and every group has the same population variance σ², there are two independent ways to estimate σ²:":
  "<strong>Dos estimaciones de una varianza.</strong> Si H₀ es verdadera y cada grupo tiene la misma varianza de población σ², hay dos formas independientes de estimar σ²:",
"<strong>Within groups.</strong> Each group’s own variance \\(s_j^2\\) estimates σ², however far apart the means are. Pooled: \\(MS_{within} = \\frac{SS_{within} }{N - k}, \\quad SS_{within} = \\sum_j (n_j - 1)s_j^2,\\) with N the total number of points.":
  "<strong>Dentro de los grupos.</strong> La varianza propia de cada grupo \\(s_j^2\\) estima σ², sin importar qué tan separadas estén las medias. Agrupada: \\(MS_{within} = \\frac{SS_{within} }{N - k}, \\quad SS_{within} = \\sum_j (n_j - 1)s_j^2,\\) con N el número total de puntos.",
"<strong>Between groups.</strong> The group means scatter about the grand mean \\(\\bar{x}\\); if H₀ is true that scatter comes only from chance, and \\(MS_{between} = \\frac{SS_{between} }{k - 1}, \\quad SS_{between} = \\sum_j n_j(\\bar{x}_j - \\bar{x})^2,\\) also estimates σ². If the means really differ, \\(MS_{between}\\) is larger.":
  "<strong>Entre grupos.</strong> Las medias de grupo se dispersan alrededor de la media global \\(\\bar{x}\\); si H₀ es verdadera, esa dispersión viene solo del azar, y \\(MS_{between} = \\frac{SS_{between} }{k - 1}, \\quad SS_{between} = \\sum_j n_j(\\bar{x}_j - \\bar{x})^2,\\) también estima σ². Si las medias realmente difieren, \\(MS_{between}\\) es mayor.",
"<strong>The F ratio.</strong> \\(F = MS_{between}/MS_{within}\\). When H₀ is true, F is near {#} and follows the F distribution with \\(df_{num} = k - 1\\) and \\(df_{denom} = N - k\\). The F distribution is never negative and is skewed to the right; its mean is \\(df_{denom}/(df_{denom} - 2)\\), a little more than {#}. The p value is the area to the right of your F, so ANOVA is always a right tailed test. ANOVA assumes each population is normal, the samples are independent, and the population variances are equal.":
  "<strong>El cociente F.</strong> \\(F = MS_{between}/MS_{within}\\). Cuando H₀ es verdadera, F está cerca de {#} y sigue la distribución F con \\(df_{num} = k - 1\\) y \\(df_{denom} = N - k\\). La distribución F nunca es negativa y está sesgada a la derecha; su media es \\(df_{denom}/(df_{denom} - 2)\\), un poco más que {#}. El valor p es el área a la derecha de tu F, así que ANOVA es siempre una prueba de cola derecha. ANOVA supone que cada población es normal, que las muestras son independientes y que las varianzas de las poblaciones son iguales.",
"<strong>Equal gaps.</strong> For k = {#} groups of n points each, with means a gap d apart and every group’s standard deviation s, \\(SS_{between} = n\\,(d^2 + 0 + d^2) = 2nd^2\\), so \\(MS_{between} = nd^2\\) and \\(MS_{within} = s^2\\):":
  "<strong>Separaciones iguales.</strong> Para k = {#} grupos de n puntos cada uno, con medias separadas por una distancia d y la misma desviación estándar s en cada grupo, \\(SS_{between} = n\\,(d^2 + 0 + d^2) = 2nd^2\\), así que \\(MS_{between} = nd^2\\) y \\(MS_{within} = s^2\\):",
"\\[F = \\frac{n d^2}{s^2}.\\]":
  "\\[F = \\frac{n d^2}{s^2}.\\]",
"<strong>The test of two variances.</strong> To ask whether two populations have the same variance, \\(F = s_1^2 / s_2^2\\) with df \\(n_1 - 1\\) and \\(n_2 - 1\\). Values far above {#} or far below {#} are evidence the variances differ.":
  "<strong>La prueba de dos varianzas.</strong> Para saber si dos poblaciones tienen la misma varianza, \\(F = s_1^2 / s_2^2\\) con gl \\(n_1 - 1\\) y \\(n_2 - 1\\). Valores muy por encima de {#} o muy por debajo de {#} son evidencia de que las varianzas difieren.",
"Three groups of n = {#} have means {#}, {#} and {#} ms and each has s = {#} ms. Compute \\(MS_{between}\\), \\(MS_{within}\\) and F from the formulas above.":
  "Tres grupos de n = {#} tienen medias de {#}, {#} y {#} ms y cada uno tiene s = {#} ms. Calcula \\(MS_{between}\\), \\(MS_{within}\\) y F con las fórmulas de arriba.",
"What are \\(df_{num}\\) and \\(df_{denom}\\) for k = {#} groups of {#}? For {#} groups of {#}?":
  "¿Cuánto valen \\(df_{num}\\) y \\(df_{denom}\\) para k = {#} grupos de {#}? ¿Y para {#} grupos de {#}?",
"Predict before you look: if you double the gap between the means and keep the spread, by what factor will F change? If you double the spread and keep the gap? And when every mean is equal and you run {#} studies at α = {#}, about how many will give a false alarm? Write your guesses and one sentence of reasoning for each.":
  "Predice antes de mirar: si duplicas la separación entre las medias y mantienes la dispersión, ¿por qué factor cambiará F? ¿Y si duplicas la dispersión y mantienes la separación? Y cuando todas las medias son iguales y realizas {#} estudios con α = {#}, ¿aproximadamente cuántos darán una falsa alarma? Escribe tus predicciones y una oración de razonamiento para cada una.",
"<strong>A. The gap between means.</strong> Press the setup <strong>“Three ways to time a pendulum”</strong> (k = {#}, n = {#}, spread s = {#} ms). In the <strong>Means and spreads</strong> card, set <strong>Gap between means</strong> to {#} (click its number and type {#}) and press <strong>Record reading</strong> in the Readings section. Repeat with a gap of {#}, {#}, {#}, {#} and {#} ms, recording each time. Watch the between groups square grow. Press <strong>Export to worksheet</strong> (Table {#}), then <strong>Clear</strong>. In Table {#}, fill the column Gap² for each row.":
  "<strong>A. La separación entre medias.</strong> Presiona la configuración <strong>“Tres formas de medir el tiempo de un péndulo”</strong> (k = {#}, n = {#}, dispersión s = {#} ms). En la tarjeta <strong>Medias y dispersiones</strong>, fija <strong>Separación entre medias</strong> en {#} (haz clic en su número y escribe {#}) y presiona <strong>Registrar lectura</strong> en la sección de Lecturas. Repite con una separación de {#}, {#}, {#}, {#} y {#} ms, registrando cada vez. Observa cómo crece el cuadrado entre grupos. Presiona <strong>Exportar a la hoja</strong> (Tabla {#}) y luego <strong>Borrar</strong>. En la Tabla {#}, llena la columna Separación² para cada fila.",
"<strong>B. The spread within groups.</strong> Set <strong>Gap between means</strong> to {#} ms. Set <strong>Spread s within groups</strong> to {#} ms and record; repeat with {#}, {#}, {#} and {#} ms. Watch the within groups square grow. Export to worksheet (Table {#}), then Clear. Fill the column {#}/s² for each row.":
  "<strong>B. La dispersión dentro de los grupos.</strong> Fija <strong>Separación entre medias</strong> en {#} ms. Fija <strong>Dispersión s dentro de los grupos</strong> en {#} ms y registra; repite con {#}, {#}, {#} y {#} ms. Observa cómo crece el cuadrado dentro de los grupos. Exporta a la hoja (Tabla {#}) y luego Borrar. Llena la columna {#}/s² para cada fila.",
"<strong>C. False alarms.</strong> Press the setup <strong>“All means equal: false alarms”</strong> (every group mean equal, so H₀ is true). Press <strong>Play</strong> and wait for the {#} null studies to finish. With <strong>Significance level α</strong> at {#} record a reading; then choose {#} and record; then {#} and record. Then set α to {#}, choose <strong>Groups k</strong> = {#}, press <strong>Play</strong>, and record when it ends. Finally set <strong>Groups k</strong> = {#} and <strong>Points per group n</strong> = {#}, press <strong>Play</strong>, and record when it ends. Export to worksheet (Table {#}), then Clear.":
  "<strong>C. Falsas alarmas.</strong> Presiona la configuración <strong>“Todas las medias iguales: falsas alarmas”</strong> (todas las medias de grupo iguales, así que H₀ es verdadera). Presiona <strong>Iniciar</strong> y espera a que terminen los {#} estudios nulos. Con el <strong>Nivel de significancia α</strong> en {#} registra una lectura; luego elige {#} y registra; luego {#} y registra. Después fija α en {#}, elige <strong>Grupos k</strong> = {#}, presiona <strong>Iniciar</strong> y registra cuando termine. Por último fija <strong>Grupos k</strong> = {#} y <strong>Puntos por grupo n</strong> = {#}, presiona <strong>Iniciar</strong> y registra cuando termine. Exporta a la hoja (Tabla {#}) y luego Borrar.",
"<strong>D. Two variances.</strong> Press the setup <strong>“Two variances: is the new thermometer steadier?”</strong> (old thermometer s₁ = {#} °C, new s₂ = {#} °C, ten readings each, right tailed). Record a reading. Then set <strong>Spread s₁ of group {#}</strong> to {#} °C and record again. Export to worksheet (Table {#}).":
  "<strong>D. Dos varianzas.</strong> Presiona la configuración <strong>“Dos varianzas: ¿es más estable el termómetro nuevo?”</strong> (termómetro viejo s₁ = {#} °C, nuevo s₂ = {#} °C, diez lecturas cada uno, cola derecha). Registra una lectura. Luego fija <strong>Dispersión s₁ del grupo {#}</strong> en {#} °C y registra otra vez. Exporta a la hoja (Tabla {#}).",
"Table {#}. The gap between means, three groups of {#}, spread {#} ms.":
  "Tabla {#}. La separación entre medias, tres grupos de {#}, dispersión {#} ms.",
"<span>B</span>Gap between means (ms)":
  "<span>B</span>Separación entre medias (ms)",
"<span>C</span>Spread s (ms)":
  "<span>C</span>Dispersión s (ms)",
"<span>E</span>p value":
  "<span>E</span>Valor p",
"<span>F</span>Gap² (ms²)":
  "<span>F</span>Separación² (ms²)",
"Gap between means (ms), row {#}":
  "Separación entre medias (ms), fila {#}",
"Spread s (ms), row {#}":
  "Dispersión s (ms), fila {#}",
"F, row {#}":
  "F, fila {#}",
"p value, row {#}":
  "Valor p, fila {#}",
"Gap² (ms²), row {#}":
  "Separación² (ms²), fila {#}",
"Table {#}. The spread within groups, three groups of {#}, gap {#} ms.":
  "Tabla {#}. La dispersión dentro de los grupos, tres grupos de {#}, separación {#} ms.",
"{#}/s² ({#}/ms²), row {#}":
  "{#}/s² ({#}/ms²), fila {#}",
"Table {#}. False alarms: {#} studies with every mean equal.":
  "Tabla {#}. Falsas alarmas: {#} estudios con todas las medias iguales.",
"<span>B</span>Groups k":
  "<span>B</span>Grupos k",
"<span>C</span>Points per group n":
  "<span>C</span>Puntos por grupo n",
"<span>E</span>Studies":
  "<span>E</span>Estudios",
"<span>F</span>False alarms":
  "<span>F</span>Falsas alarmas",
"<span>G</span>Fraction":
  "<span>G</span>Fracción",
"Groups k, row {#}":
  "Grupos k, fila {#}",
"Points per group n, row {#}":
  "Puntos por grupo n, fila {#}",
"α, row {#}":
  "α, fila {#}",
"Studies, row {#}":
  "Estudios, fila {#}",
"False alarms, row {#}":
  "Falsas alarmas, fila {#}",
"Fraction, row {#}":
  "Fracción, fila {#}",
"Table {#}. The test of two variances: old thermometer (group {#}) against new (group {#}).":
  "Tabla {#}. La prueba de dos varianzas: termómetro viejo (grupo {#}) contra el nuevo (grupo {#}).",
"s₁ (°C), row {#}":
  "s₁ (°C), fila {#}",
"s₂ (°C), row {#}":
  "s₂ (°C), fila {#}",
"Graph Table {#}: F (vertical) against Gap² (horizontal), and fit a straight line. What are its slope and intercept? Compare the slope with \\(n/s^2\\) for n = {#} and s = {#} ms.":
  "Grafica la Tabla {#}: F (vertical) contra Separación² (horizontal), y ajusta una recta. ¿Cuánto valen su pendiente y su ordenada al origen? Compara la pendiente con \\(n/s^2\\) para n = {#} y s = {#} ms.",
"From Table {#}, what is the smallest gap whose p value is below {#}? Explain in one sentence why a gap of {#} ms is not enough evidence, even though the three sample means are really different.":
  "Según la Tabla {#}, ¿cuál es la separación más pequeña cuyo valor p está por debajo de {#}? Explica en una oración por qué una separación de {#} ms no es evidencia suficiente, aunque las tres medias muestrales realmente son distintas.",
"Graph Table {#}: F against {#}/s², and fit a straight line. Compare its slope with \\(nd^2\\) for d = {#} ms. In words: what does making each group noisier do to the evidence that the means differ?":
  "Grafica la Tabla {#}: F contra {#}/s², y ajusta una recta. Compara su pendiente con \\(nd^2\\) para d = {#} ms. En palabras: ¿qué le hace a la evidencia de que las medias difieren el que cada grupo tenga más ruido?",
"For each row of Table {#}, compute the standard error of the fraction, \\(\\sqrt{f(1 - f)/1000}\\), and say whether the fraction is within two standard errors of α. Did the number of groups or the number of points per group change the false alarm rate?":
  "Para cada fila de la Tabla {#}, calcula el error estándar de la fracción, \\(\\sqrt{f(1 - f)/1000}\\), y di si la fracción está a menos de dos errores estándar de α. ¿Cambió la tasa de falsas alarmas con el número de grupos o con el número de puntos por grupo?",
"For Table {#}, first row: write H₀ and Hₐ, check F = s₁²/s₂² by hand, give df, and state the decision and a conclusion in words at α = {#}. Does the second row change the decision?":
  "Para la Tabla {#}, primera fila: escribe H₀ y Hₐ, comprueba F = s₁²/s₂² a mano, da los gl y escribe la decisión y una conclusión en palabras con α = {#}. ¿Cambia la decisión la segunda fila?",
"The F values and p values in Tables {#}, {#} and {#} are exact for the samples drawn: each group is rescaled so its mean and standard deviation are exactly the values you set, so the formula \\(F = nd^2/s^2\\) holds to the digits shown. The fractions in Table {#} come from {#} simulated studies and carry the counting uncertainty \\(\\sqrt{f(1 - f)/1000}\\), about {#} near {#}. Two fractions that differ by less than about two of these are not really different.":
  "Los valores de F y los valores p de las Tablas {#}, {#} y {#} son exactos para las muestras generadas: cada grupo se reescala para que su media y su desviación estándar sean exactamente los valores que fijas, así que la fórmula \\(F = nd^2/s^2\\) se cumple con las cifras mostradas. Las fracciones de la Tabla {#} vienen de {#} estudios simulados y tienen la incertidumbre de conteo \\(\\sqrt{f(1 - f)/1000}\\), unos {#} cerca de {#}. Dos fracciones que difieren en menos de unas dos de estas no son realmente distintas.",
"Look back at your predictions in Before the lab {#}. Did doubling the gap change F by the factor you guessed? Did doubling the spread? Use the two squares in the picture to explain why.":
  "Revisa tus predicciones de Antes del laboratorio {#}. ¿Cambió F por el factor que predijiste al duplicar la separación? ¿Y al duplicar la dispersión? Usa los dos cuadrados de la imagen para explicar por qué.",
"A student compares the three timing methods two at a time with three t tests at α = {#}, when in fact all three means are equal. Is the chance that at least one test falsely rejects more or less than {#}? Why does one ANOVA avoid this?":
  "Un estudiante compara los tres métodos de medición de dos en dos con tres pruebas t con α = {#}, cuando en realidad las tres medias son iguales. ¿La probabilidad de que al menos una prueba rechace falsamente es mayor o menor que {#}? ¿Por qué un solo ANOVA evita esto?",
"ANOVA assumes the groups have equal variances. Before running an ANOVA on the stopwatch, phone app and photogate timings, which test from this worksheet could you use to check that assumption for two of the methods, and what would make you worry?":
  "ANOVA supone que los grupos tienen varianzas iguales. Antes de hacer un ANOVA con los tiempos del cronómetro, la app del teléfono y la fotocompuerta, ¿qué prueba de esta hoja podrías usar para comprobar esa suposición para dos de los métodos, y qué te haría preocuparte?",
"Before the lab answers, the four data tables, the graphs of Tables {#} and {#} with their fits, and your answers to the Analysis and Questions. Say that the data are simulated by the demo, not measured.":
  "Las respuestas de Antes del laboratorio, las cuatro tablas de datos, las gráficas de las Tablas {#} y {#} con sus ajustes, y tus respuestas de Análisis y Preguntas. Indica que los datos los simula la demo, no se midieron.",
"One Way ANOVA":
  "ANOVA de un factor"
});
