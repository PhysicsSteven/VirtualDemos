/* ws/ci-coverage in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/ci-coverage', {
"Interval":
  "Intervalo",
"Confidence level (%)":
  "Nivel de confianza (%)",
"Intervals":
  "Intervalos",
"Caught the truth":
  "Atraparon el valor real",
"Caught (%)":
  "Atraparon (%)",
"Mean width":
  "Ancho medio",
"Mean width (s)":
  "Ancho medio (s)",
"What {#} % Confident Means: Counting Intervals That Catch the Truth | VirtualDemos":
  "Qué significa {#} % de confianza: contar los intervalos que atrapan el valor real | VirtualDemos",
"What {#} % Confident Means: Counting Intervals That Catch the Truth":
  "Qué significa {#} % de confianza: contar los intervalos que atrapan el valor real",
"Student laboratory · Statistics for physics":
  "Laboratorio para estudiantes · Estadística para física",
"Textbook: OpenStax <em>Introductory Statistics 2e</em>, §§{#} (A Single Population Mean using the Normal Distribution), {#} (A Single Population Mean using the Student t Distribution), {#} (A Population Proportion), and the labs {#} to {#} (Confidence Interval: Home Costs, Place of Birth, Women’s Heights). Access for free at https://openstax.org/details/books/introductory-statistics-2e.":
  "Libro de texto: OpenStax <em>Introductory Statistics 2e</em>, §§{#} (A Single Population Mean using the Normal Distribution), {#} (A Single Population Mean using the Student t Distribution), {#} (A Population Proportion), y los laboratorios {#} a {#} (Confidence Interval: Home Costs, Place of Birth, Women’s Heights). Acceso gratuito en https://openstax.org/details/books/introductory-statistics-2e.",
"<strong>Setups in the demo:</strong> “A pendulum’s period: {#} % z intervals”; “{#}, {#} or {#} %: the same samples”; “n = {#}: t against z with s”; “Skewed decay times, t at n = {#}”; “Heights, t intervals, n = {#}”; “Width shrinks as {#}/√n”; “Photons through a polarizer at {#}°”; “A rare event, n = {#}: plus four”.":
  "<strong>Configuraciones en la demo:</strong> “El periodo de un péndulo: intervalos z al {#} %”; “{#}, {#} o {#} %: las mismas muestras”; “n = {#}: t contra z con s”; “Tiempos de decaimiento sesgados, t con n = {#}”; “Estaturas, intervalos t, n = {#}”; “El ancho se reduce como {#}/√n”; “Fotones a través de un polarizador a {#}°”; “Un evento raro, n = {#}: más cuatro”.",
"The pendulum population is a {#} m pendulum whose true period is T = {#}π√(L/g) = {#} s (g = {#} m/s²), timed by hand: each simulated timing is the true period plus a random error with σ = {#} s. The photon population: each photon passes a polarizer at angle θ with probability p = cos²θ (Malus’s law).":
  "La población del péndulo es un péndulo de {#} m cuyo periodo real es T = {#}π√(L/g) = {#} s (g = {#} m/s²), medido a mano: cada medición simulada es el periodo real más un error aleatorio con σ = {#} s. La población de fotones: cada fotón pasa un polarizador a un ángulo θ con probabilidad p = cos²θ (ley de Malus).",
"<strong>Draw one</strong> draws one sample of <strong>Sample size n</strong> values and builds its interval; <strong>Draw {#}</strong> and <strong>Draw {#}</strong> draw that many; <strong>Play</strong> draws them one at a time, then faster, up to the next {#}. The latest sample’s values are the dots at the top of the picture; below them each sample’s interval is a line with its estimate marked, newest on top, against the green line at the true value. An interval that misses the true value is red.":
  "<strong>Tomar uno</strong> toma una muestra de <strong>Tamaño de muestra n</strong> valores y construye su intervalo; <strong>Tomar {#}</strong> y <strong>Tomar {#}</strong> toman esa cantidad; <strong>Iniciar</strong> las toma una a una, luego más rápido, hasta las siguientes {#}. Los valores de la muestra más reciente son los puntos en la parte de arriba de la imagen; debajo, el intervalo de cada muestra es una línea con su estimación marcada, la más nueva arriba, frente a la línea verde en el valor real. Un intervalo que no atrapa el valor real es rojo.",
"<strong>Interval</strong> chooses the formula: <strong>z, σ known</strong>; <strong>z with s</strong> (the sample’s s in place of σ); <strong>t with s</strong>; and for a proportion <strong>Normal approximation</strong> or <strong>Plus four</strong>. With t chosen, <strong>Also draw z with s (thin)</strong> draws both intervals for every sample. <strong>Confidence level (%)</strong> takes a number, or press {#}, {#} or {#}.":
  "<strong>Intervalo</strong> elige la fórmula: <strong>z, σ conocida</strong>; <strong>z con s</strong> (la s de la muestra en lugar de σ); <strong>t con s</strong>; y para una proporción <strong>Aproximación normal</strong> o <strong>Más cuatro</strong>. Con t elegido, <strong>También dibujar z con s (delgado)</strong> dibuja ambos intervalos para cada muestra. <strong>Nivel de confianza (%)</strong> acepta un número, o presiona {#}, {#} o {#}.",
"The samples are kept when you change the confidence level or the interval, so the same samples are recounted. A new n, population, angle or draw set starts new samples; <strong>Reset</strong> clears them.":
  "Las muestras se conservan cuando cambias el nivel de confianza o el intervalo, así que se vuelven a contar las mismas muestras. Un n, una población, un ángulo o un conjunto de sorteo nuevos empiezan muestras nuevas; <strong>Reiniciar</strong> las borra.",
"The Readouts give <strong>Intervals drawn</strong>, <strong>Caught the truth</strong> (how many, and the percent), <strong>Mean width</strong>, the <strong>Critical value</strong>, and for the latest sample its estimate, its error bound (EBM or EBP) and the interval itself.":
  "Las lecturas en pantalla dan <strong>Intervalos tomados</strong>, <strong>Atraparon el valor real</strong> (cuántos, y el porcentaje), <strong>Ancho medio</strong>, el <strong>Valor crítico</strong>, y para la muestra más reciente su estimación, su margen de error (EBM o EBP) y el intervalo mismo.",
"The lower graph shows the share that caught the truth as the intervals pile up, or (switch under the Readouts) <strong>Width against n</strong>: the mean width at each n you drew, under the curve 2zσ/√n.":
  "La gráfica inferior muestra la proporción que atrapó el valor real conforme se apilan los intervalos, o (selector bajo las lecturas en pantalla) <strong>Ancho contra n</strong>: el ancho medio en cada n que tomaste, bajo la curva 2zσ/√n.",
"<strong>Record reading</strong> stores the interval, confidence level, n, the counts and the mean width (two rows when t and z with s are both drawn). <strong>Export to worksheet</strong> fills Table {#}, or Table {#} when the readings are one interval and level at several n. <strong>Clear</strong> empties the Readings list.":
  "<strong>Registrar lectura</strong> guarda el intervalo, el nivel de confianza, n, los conteos y el ancho medio (dos filas cuando se dibujan t y z con s). <strong>Exportar a la hoja</strong> llena la Tabla {#}, o la Tabla {#} cuando las lecturas son de un solo intervalo y nivel con varios n. <strong>Borrar</strong> vacía la lista de Lecturas.",
"Everything is simulated from a seeded random number generator (draw set {#} in the Lab section). No real timings or photons were measured.":
  "Todo es simulado con un generador de números aleatorios con semilla (conjunto de sorteo {#} en la sección Laboratorio). No se midió ningún tiempo ni ningún fotón real.",
"Draw {#} samples at a time, build each one’s confidence interval, and count how many catch the true value: at {#}, {#} and {#} %, with z and with t at a small n, and for a proportion. Then measure how the width of an interval depends on n.":
  "Toma {#} muestras a la vez, construye el intervalo de confianza de cada una y cuenta cuántos atrapan el valor real: al {#}, {#} y {#} %, con z y con t para un n pequeño, y para una proporción. Luego mide cómo depende de n el ancho de un intervalo.",
"A <strong>confidence interval</strong> for a population mean μ is \\(\\bar x \\pm \\text{EBM}\\), where the <strong>error bound for the mean</strong> (§{#}) with σ known is":
  "Un <strong>intervalo de confianza</strong> para una media de población μ es \\(\\bar x \\pm \\text{EBM}\\), donde el <strong>margen de error para la media</strong> (§{#}) con σ conocida es",
"\\[\\text{EBM} = z_{\\alpha/2}\\,\\frac{\\sigma}{\\sqrt n} .\\]":
  "\\[\\text{EBM} = z_{\\alpha/2}\\,\\frac{\\sigma}{\\sqrt n} .\\]",
"Here CL = {#} − α is the confidence level and \\(z_{\\alpha/2}\\) is the z with an area α/{#} above it: {#} for {#} %, {#} for {#} %, {#} for {#} %.":
  "Aquí CL = {#} − α es el nivel de confianza y \\(z_{\\alpha/2}\\) es la z con un área α/{#} por encima: {#} para {#} %, {#} para {#} %, {#} para {#} %.",
"“{#} % confident” is a statement about the method, not about one interval. Any one interval either contains μ or it does not. But if you repeat the whole process (draw a sample, build an interval) many times, about {#} % of the intervals will contain μ. Out of {#} intervals the number that do is a binomial count with mean {#} · CL and standard deviation \\(\\sqrt{100\\,\\text{CL}\\,(1-\\text{CL})}\\) ({#} for {#} %), so {#} or {#} is perfectly normal.":
  "“{#} % de confianza” es una afirmación sobre el método, no sobre un intervalo. Cualquier intervalo contiene a μ o no la contiene. Pero si repites todo el proceso (tomar una muestra, construir un intervalo) muchas veces, cerca del {#} % de los intervalos contendrán a μ. De {#} intervalos, el número que la contiene es un conteo binomial con media {#} · CL y desviación estándar \\(\\sqrt{100\\,\\text{CL}\\,(1-\\text{CL})}\\) ({#} para {#} %), así que {#} o {#} es perfectamente normal.",
"When σ is not known you must use the sample’s s instead. That adds uncertainty: s itself varies from sample to sample, and at small n it is often well below σ. W. S. Gosset (writing as “Student”) found the right multiplier (§{#}): use t with n − {#} degrees of freedom,":
  "Cuando σ no se conoce debes usar en su lugar la s de la muestra. Eso agrega incertidumbre: s misma varía de una muestra a otra, y con n pequeño a menudo queda muy por debajo de σ. W. S. Gosset (que firmaba como “Student”) encontró el multiplicador correcto (§{#}): usa t con n − {#} grados de libertad,",
"\\[\\text{EBM} = t_{\\alpha/2}\\,\\frac{s}{\\sqrt n} .\\]":
  "\\[\\text{EBM} = t_{\\alpha/2}\\,\\frac{s}{\\sqrt n} .\\]",
"For n = {#} at {#} %, t = {#}, against z = {#}. Using z with s at small n gives intervals that are too narrow and miss more often than the stated level. The t interval assumes the population is roughly normal; for a skewed population it needs a larger n.":
  "Para n = {#} al {#} %, t = {#}, contra z = {#}. Usar z con s con n pequeño da intervalos demasiado estrechos que fallan más a menudo que lo que dice el nivel. El intervalo t supone que la población es aproximadamente normal; para una población sesgada necesita un n mayor.",
"For a <strong>proportion</strong> (§{#}) with x successes in n trials, p′ = x/n, q′ = {#} − p′, and":
  "Para una <strong>proporción</strong> (§{#}) con x éxitos en n ensayos, p′ = x/n, q′ = {#} − p′, y",
"\\[\\text{EBP} = z_{\\alpha/2}\\sqrt{\\frac{p'q'}{n}} ,\\]":
  "\\[\\text{EBP} = z_{\\alpha/2}\\sqrt{\\frac{p'q'}{n}} ,\\]",
"a normal approximation to the binomial that the book uses when np′ and nq′ are both above {#}. When they are not, the book’s <strong>plus four</strong> method helps: add two successes and two failures, so p′ = (x + {#})/(n + {#}), and use n + {#} in EBP.":
  "una aproximación normal a la binomial que el libro usa cuando np′ y nq′ son ambos mayores que {#}. Cuando no lo son, ayuda el método <strong>más cuatro</strong> del libro: agrega dos éxitos y dos fracasos, de modo que p′ = (x + {#})/(n + {#}), y usa n + {#} en EBP.",
"All these error bounds have √n in the denominator, so the width of an interval, {#} · EBM, goes as {#}/√n: four times the sample for half the width.":
  "Todos estos márgenes de error tienen √n en el denominador, así que el ancho de un intervalo, {#} · EBM, va como {#}/√n: cuatro veces la muestra para la mitad del ancho.",
"A pendulum is timed {#} times by a method with σ = {#} s known. Find EBM at {#}, {#} and {#} %, and the width of each interval.":
  "Un péndulo se mide {#} veces con un método de σ = {#} s conocida. Encuentra EBM al {#}, {#} y {#} %, y el ancho de cada intervalo.",
"Of {#} intervals at {#} %, how many do you expect to catch the true value, and what range (mean ± {#} standard deviations of the binomial count) would not surprise you?":
  "De {#} intervalos al {#} %, ¿cuántos esperas que atrapen el valor real, y qué rango (media ± {#} desviaciones estándar del conteo binomial) no te sorprendería?",
"Predict before you look: with only n = {#} timings, will intervals built with z and the sample’s s catch the truth more often, less often or about {#} % of the time? And with t? One sentence of reasoning.":
  "Predice antes de mirar: con solo n = {#} mediciones, ¿los intervalos construidos con z y la s de la muestra atraparán el valor real más a menudo, menos a menudo o cerca del {#} % de las veces? ¿Y con t? Una oración de razonamiento.",
"<strong>A. One set of samples, three confidence levels.</strong> In the right panel, under Setups, press <strong>“A pendulum’s period: {#} % z intervals”</strong> (z, σ known, n = {#}). Press <strong>Play</strong> and watch about ten intervals join the stack, then press Play again to pause. Press <strong>Reset</strong>, then <strong>Draw {#}</strong>. Press <strong>Record reading</strong> in the Readings section. Press <strong>{#}</strong> beside Confidence level and press Record reading; press <strong>{#}</strong> and press Record reading. (The {#} samples stay the same; only the intervals change.)":
  "<strong>A. Un conjunto de muestras, tres niveles de confianza.</strong> En el panel derecho, en Configuraciones, presiona <strong>“El periodo de un péndulo: intervalos z al {#} %”</strong> (z, σ conocida, n = {#}). Presiona <strong>Iniciar</strong> y mira cómo unos diez intervalos se suman a la pila, luego presiona Iniciar otra vez para pausar. Presiona <strong>Reiniciar</strong>, luego <strong>Tomar {#}</strong>. Presiona <strong>Registrar lectura</strong> en la sección Lecturas. Presiona <strong>{#}</strong> junto a Nivel de confianza y presiona Registrar lectura; presiona <strong>{#}</strong> y presiona Registrar lectura. (Las {#} muestras siguen siendo las mismas; solo cambian los intervalos.)",
"<strong>B. Small n: t against z with s.</strong> Press the setup <strong>“n = {#}: t against z with s”</strong>. Press <strong>Draw {#}</strong> and press <strong>Record reading</strong> (it records two rows: t with s and z with s). Then press <strong>Draw {#}</strong> ({#} samples in all) and press Record reading again.":
  "<strong>B. n pequeño: t contra z con s.</strong> Presiona la configuración <strong>“n = {#}: t contra z con s”</strong>. Presiona <strong>Tomar {#}</strong> y presiona <strong>Registrar lectura</strong> (registra dos filas: t con s y z con s). Luego presiona <strong>Tomar {#}</strong> ({#} muestras en total) y presiona Registrar lectura otra vez.",
"<strong>C. A proportion.</strong> Press the setup <strong>“Photons through a polarizer at {#}°”</strong> (p = {#}, n = {#}). Press Draw {#} and Record reading. Then press <strong>“A rare event, n = {#}: plus four”</strong> (θ = {#}°, Normal approximation). Press Draw {#} and Record reading. Press <strong>Plus four</strong> in the Interval switch and press Record reading (the same {#} samples). Press <strong>Export to worksheet</strong> (Table {#}), then <strong>Clear</strong>.":
  "<strong>C. Una proporción.</strong> Presiona la configuración <strong>“Fotones a través de un polarizador a {#}°”</strong> (p = {#}, n = {#}). Presiona Tomar {#} y Registrar lectura. Luego presiona <strong>“Un evento raro, n = {#}: más cuatro”</strong> (θ = {#}°, Aproximación normal). Presiona Tomar {#} y Registrar lectura. Presiona <strong>Más cuatro</strong> en el selector Intervalo y presiona Registrar lectura (las mismas {#} muestras). Presiona <strong>Exportar a la hoja</strong> (Tabla {#}), luego <strong>Borrar</strong>.",
"<strong>D. Width against n.</strong> Press the setup <strong>“Width shrinks as {#}/√n”</strong> (z, σ known, {#} %). For n = {#}, {#}, {#}, {#}, {#} and {#}: type n in <strong>Sample size n</strong> (press Enter or click away), press <strong>Draw {#}</strong> and press <strong>Record reading</strong>. Export to worksheet (Table {#}). Then press <strong>t with s</strong> and read <strong>Mean width</strong> at n = {#}, and type n = {#}, press Draw {#} and read Mean width again.":
  "<strong>D. Ancho contra n.</strong> Presiona la configuración <strong>“El ancho se reduce como {#}/√n”</strong> (z, σ conocida, {#} %). Para n = {#}, {#}, {#}, {#}, {#} y {#}: escribe n en <strong>Tamaño de muestra n</strong> (presiona Enter o haz clic fuera), presiona <strong>Tomar {#}</strong> y presiona <strong>Registrar lectura</strong>. Exporta a la hoja (Tabla {#}). Luego presiona <strong>t con s</strong> y lee <strong>Ancho medio</strong> en n = {#}, y escribe n = {#}, presiona Tomar {#} y lee Ancho medio otra vez.",
"Table {#}. {#} intervals (or more) at a time: how many caught the true value.":
  "Tabla {#}. {#} intervalos (o más) a la vez: cuántos atraparon el valor real.",
"<span>B</span>Interval":
  "<span>B</span>Intervalo",
"<span>C</span>Confidence level (%)":
  "<span>C</span>Nivel de confianza (%)",
"<span>E</span>Intervals":
  "<span>E</span>Intervalos",
"<span>F</span>Caught the truth":
  "<span>F</span>Atraparon el valor real",
"<span>G</span>Caught (%)":
  "<span>G</span>Atraparon (%)",
"<span>H</span>Mean width":
  "<span>H</span>Ancho medio",
"Interval, row {#}":
  "Intervalo, fila {#}",
"Confidence level (%), row {#}":
  "Nivel de confianza (%), fila {#}",
"n, row {#}":
  "n, fila {#}",
"Intervals, row {#}":
  "Intervalos, fila {#}",
"Caught the truth, row {#}":
  "Atraparon el valor real, fila {#}",
"Caught (%), row {#}":
  "Atraparon (%), fila {#}",
"Mean width, row {#}":
  "Ancho medio, fila {#}",
"Table {#}. The pendulum, z intervals with σ known at {#} %: width against n.":
  "Tabla {#}. El péndulo, intervalos z con σ conocida al {#} %: ancho contra n.",
"<span>D</span>Mean width (s)":
  "<span>D</span>Ancho medio (s)",
"{#}/√n, row {#}":
  "{#}/√n, fila {#}",
"Mean width (s), row {#}":
  "Ancho medio (s), fila {#}",
"For the three rows of part A, is each count within {#} binomial standard deviations of {#} · CL? (Work out the standard deviation for each level.)":
  "Para las tres filas de la parte A, ¿está cada conteo a menos de {#} desviaciones estándar binomiales de {#} · CL? (Calcula la desviación estándar para cada nivel.)",
"From part A, divide the mean width at {#} % by the mean width at {#} %, and the mean width at {#} % by that at {#} %. Compare with the ratios of the z values in Background.":
  "De la parte A, divide el ancho medio al {#} % entre el ancho medio al {#} %, y el ancho medio al {#} % entre el del {#} %. Compara con los cocientes de los valores de z en Fondo.",
"From part B, what share of the {#} intervals did t with s catch, and what share did z with s catch? For a normal population the share z with s catches at n = {#} is the area of the t distribution with {#} degrees of freedom between −{#} and {#}, which is {#} %. Is your z with s share within {#} binomial standard deviations of {#} %?":
  "De la parte B, ¿qué fracción de los {#} intervalos atrapó t con s, y qué fracción atrapó z con s? Para una población normal, la fracción que atrapa z con s en n = {#} es el área de la distribución t con {#} grados de libertad entre −{#} y {#}, que es {#} %. ¿Está tu fracción de z con s a menos de {#} desviaciones estándar binomiales de {#} %?",
"From part C, compare the normal approximation and plus four at n = {#}. Which catches closer to {#} %? With p = {#} and n = {#}, what is the expected number of successes np, and why does that make the book’s condition (np′ and nq′ above {#}) fail for almost every sample?":
  "De la parte C, compara la aproximación normal y más cuatro en n = {#}. ¿Cuál atrapa más cerca del {#} %? Con p = {#} y n = {#}, ¿cuál es el número esperado de éxitos np, y por qué eso hace que la condición del libro (np′ y nq′ mayores que {#}) falle para casi todas las muestras?",
"Graph Table {#}, mean width (vertical) against {#}/√n (horizontal), and fit a straight line. The width is \\(2 z_{\\alpha/2}\\sigma/\\sqrt n\\), so the slope should be {#} · {#} · σ. Find σ from your slope and compare with {#} s. What is the intercept?":
  "Grafica la Tabla {#}, el ancho medio (vertical) contra {#}/√n (horizontal), y ajusta una recta. El ancho es \\(2 z_{\\alpha/2}\\sigma/\\sqrt n\\), así que la pendiente debería ser {#} · {#} · σ. Encuentra σ a partir de tu pendiente y compárala con {#} s. ¿Cuál es la ordenada al origen?",
"A count of intervals that catch the truth is binomial: out of N intervals at level CL its standard deviation is \\(\\sqrt{N\\,\\text{CL}(1-\\text{CL})}\\), so a share from {#} intervals is uncertain by about {#} percentage points at {#} % and from {#} by about {#}. In part D every z interval with σ known has exactly the same width at a given n, so Table {#} has no scatter at all: the fit should be exact up to the rounding of the readout. The t widths you read at the end do scatter, because each depends on its sample’s s.":
  "Un conteo de intervalos que atrapan el valor real es binomial: de N intervalos al nivel CL su desviación estándar es \\(\\sqrt{N\\,\\text{CL}(1-\\text{CL})}\\), así que una fracción de {#} intervalos tiene una incertidumbre de unos {#} puntos porcentuales al {#} % y de {#} de unos {#}. En la parte D cada intervalo z con σ conocida tiene exactamente el mismo ancho para un n dado, así que la Tabla {#} no tiene ninguna dispersión: el ajuste debería ser exacto salvo por el redondeo de la lectura. Los anchos t que lees al final sí se dispersan, porque cada uno depende de la s de su muestra.",
"Look back at your prediction in Before the lab {#}. Were you right about z with s and about t at n = {#}? Explain why z with s misses more often, using what you can see in the stack (which intervals miss: the wide ones or the narrow ones?).":
  "Revisa tu predicción de Antes del laboratorio {#}. ¿Acertaste sobre z con s y sobre t en n = {#}? Explica por qué z con s falla más a menudo, usando lo que puedes ver en la pila (¿qué intervalos fallan: los anchos o los estrechos?).",
"A classmate says: “My interval is {#} s to {#} s at {#} %, so there is a {#} % chance the true period is between {#} s and {#} s.” Rewrite the sentence so that it is correct.":
  "Un compañero dice: “Mi intervalo va de {#} s a {#} s al {#} %, así que hay una probabilidad del {#} % de que el periodo real esté entre {#} s y {#} s.” Reescribe la oración para que sea correcta.",
"At the end of part D, the t intervals were wider than the z intervals at n = {#} but nearly the same at n = {#}. Why?":
  "Al final de la parte D, los intervalos t fueron más anchos que los intervalos z en n = {#} pero casi iguales en n = {#}. ¿Por qué?",
"You want a {#} % interval for a pendulum’s period with an error bound of {#} s, by hand timing with σ = {#} s. How many timings do you need? (Solve EBM = zσ/√n for n, as the book does, and round up.)":
  "Quieres un intervalo al {#} % para el periodo de un péndulo con un margen de error de {#} s, midiendo a mano con σ = {#} s. ¿Cuántas mediciones necesitas? (Despeja n de EBM = zσ/√n, como hace el libro, y redondea hacia arriba.)",
"Before the lab answers, Tables {#} and {#}, the graph of Table {#} with its fit, and your answers to the Analysis and Questions. Say that the data are simulated by the demo, not measured.":
  "Las respuestas de Antes del laboratorio, las Tablas {#} y {#}, la gráfica de la Tabla {#} con su ajuste y tus respuestas al Análisis y a las Preguntas. Indica que los datos son simulados por la demo, no medidos.",
"Confidence Intervals":
  "Intervalos de confianza"
});
