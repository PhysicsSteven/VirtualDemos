/* ws/heating-curve in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/heating-curve', {
"Balance m (g)":
  "Balanza m (g)",
"Stage":
  "Etapa",
"Heating Curve and Latent Heat | VirtualDemos":
  "Curva de calentamiento y calor latente | VirtualDemos",
"Heating Curve and Latent Heat":
  "Curva de calentamiento y calor latente",
"<strong>Setups in the demo:</strong> “Heat a crystal”; “Higher pressure”; “Cool a vapor” (these three use the Atoms view, the subject of the second worksheet); “Ice to steam”; “Boil ethanol” (Beaker view).":
  "<strong>Configuraciones en la demo:</strong> “Calentar un cristal”; “Presión más alta”; “Enfriar un vapor” (estas tres usan la vista Átomos, el tema de la segunda hoja de trabajo); “Del hielo al vapor”; “Hervir etanol” (vista Vaso de precipitados).",
"The Beaker view heats a sample in an open beaker on a hot plate. The hot plate and beaker stand on a balance that has been tared, so it reads the mass of the sample only. A thermometer reads the sample’s temperature to {#} °C and a timer reads the time to {#} s.":
  "La vista Vaso de precipitados calienta una muestra en un vaso de precipitados abierto sobre una parrilla. La parrilla y el vaso están sobre una balanza tarada, así que solo lee la masa de la muestra. Un termómetro lee la temperatura de la muestra con resolución de {#} °C y un cronómetro lee el tiempo con resolución de {#} s.",
"The model is ideal: every joule from the heater goes into the sample, none into the glass or the room, and the sample is at one temperature throughout. The vapor leaves the open beaker, so the balance reading falls while the sample boils. Evaporation below the boiling point is left out.":
  "El modelo es ideal: cada joule del calentador va a la muestra, nada al vidrio ni al cuarto, y la muestra está a una sola temperatura en todo su volumen. El vapor sale del vaso abierto, así que la lectura de la balanza baja mientras la muestra hierve. Se omite la evaporación por debajo del punto de ebullición.",
"A covered beaker stands beside the open one: the same sample on the same hot plate, with a lid. Its vapor condenses on the lid and runs back, so its balance keeps reading the whole mass. The lid passes the heat on to the room, which the model leaves out, so the covered sample stays at the boiling point. You can hide it.":
  "Junto al vaso abierto hay un vaso tapado: la misma muestra sobre la misma parrilla, con tapa. Su vapor se condensa en la tapa y escurre de regreso, así que su balanza sigue leyendo toda la masa. La tapa pasa el calor al cuarto, lo que el modelo omite, así que la muestra tapada se queda en el punto de ebullición. Puedes ocultarlo.",
"The specific heats and latent heats are the textbook’s (Tables {#} and {#}), so your results can be checked against them.":
  "Los calores específicos y los calores latentes son los del libro de texto (Tablas {#} y {#}), así que tus resultados pueden compararse con ellos.",
"The speed buttons run the clock {#}, {#} or {#} times faster than real time. The timer always shows the time in the experiment, so the speed does not change your results.":
  "Los botones de rapidez hacen correr el reloj {#}, {#} o {#} veces más rápido que el tiempo real. El cronómetro siempre muestra el tiempo del experimento, así que la rapidez no cambia tus resultados.",
"Record reading stores the time, temperature and balance reading shown. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.":
  "Registrar lectura guarda el tiempo, la temperatura y la lectura de la balanza mostrados. Exportar a la hoja envía las lecturas a la tabla de datos de abajo; Borrar empieza una nueva serie, que va a una nueva copia de la tabla.",
"Changing the substance, mass, heater power or starting temperature starts the run again from the beginning.":
  "Cambiar la sustancia, la masa, la potencia del calentador o la temperatura inicial reinicia la corrida desde el principio.",
"Blind hides the heating curve under the picture, so you can make your own graph first.":
  "A ciegas oculta la curva de calentamiento bajo la imagen, para que puedas hacer primero tu propia gráfica.",
"Measure the specific heats of ice and water and the latent heats of fusion and vaporization of water from a heating curve.":
  "Mide los calores específicos del hielo y del agua y los calores latentes de fusión y de vaporización del agua a partir de una curva de calentamiento.",
"Heat \\(Q\\) delivered at a constant power \\(P\\) for a time \\(t\\) is \\(Q = Pt\\). While a sample of mass \\(m\\) stays in one phase, its temperature rises (§{#}):":
  "El calor \\(Q\\) entregado a una potencia constante \\(P\\) durante un tiempo \\(t\\) es \\(Q = Pt\\). Mientras una muestra de masa \\(m\\) se mantiene en una fase, su temperatura sube (§{#}):",
"\\[Q = mc\\,\\Delta T \\quad\\Rightarrow\\quad \\frac{dT}{dt} = \\frac{P}{mc}.\\]":
  "\\[Q = mc\\,\\Delta T \\quad\\Rightarrow\\quad \\frac{dT}{dt} = \\frac{P}{mc}.\\]",
"During a phase change the temperature stays at the melting or boiling point while the heat changes the phase (§{#}):":
  "Durante un cambio de fase la temperatura se mantiene en el punto de fusión o de ebullición mientras el calor cambia la fase (§{#}):",
"\\[Q = mL_\\mathrm{f} \\;\\text{(melting)}, \\qquad Q = mL_\\mathrm{v} \\;\\text{(boiling)}.\\]":
  "\\[Q = mL_\\mathrm{f} \\;\\text{(fusión)}, \\qquad Q = mL_\\mathrm{v} \\;\\text{(ebullición)}.\\]",
"While the sample boils away at a steady rate, the balance reading falls at":
  "Mientras la muestra se evapora hirviendo a una tasa constante, la lectura de la balanza baja a razón de",
"\\[\\left|\\frac{dm}{dt}\\right| = \\frac{P}{L_\\mathrm{v}}.\\]":
  "\\[\\left|\\frac{dm}{dt}\\right| = \\frac{P}{L_\\mathrm{v}}.\\]",
"Sketch the temperature against time for ice starting at −{#} °C heated at a constant power until it has all boiled away. Label each part with what is in the beaker.":
  "Haz un esquema de la temperatura en función del tiempo para hielo que empieza a −{#} °C y se calienta a potencia constante hasta que todo se ha evaporado. Etiqueta cada parte con lo que hay en el vaso.",
"Which part of your sketch do you expect to last longest: warming the ice from −{#} °C, melting it, warming the water from {#} °C to {#} °C, or boiling it away? Which comes second? Say why.":
  "¿Qué parte de tu bosquejo esperas que dure más: calentar el hielo desde −{#} °C, fundirlo, calentar el agua de {#} °C a {#} °C, o evaporarla por completo hirviendo? ¿Cuál queda en segundo lugar? Explica por qué.",
"Water’s specific heat is about twice that of ice. Which sloping part of the curve is steeper, and by what factor?":
  "El calor específico del agua es alrededor del doble del del hielo. ¿Qué parte inclinada de la curva es más empinada, y por qué factor?",
"Where does the heat go during a flat part of the curve, if the temperature does not change?":
  "¿A dónde va el calor durante una parte plana de la curva, si la temperatura no cambia?",
"A real hot plate and boiling water can burn. Use tongs or heat resistant gloves, never heat a closed container, and keep the balance away from spills.":
  "Una parrilla real y el agua hirviendo pueden quemar. Usa pinzas o guantes resistentes al calor, nunca calientes un recipiente cerrado y mantén la balanza lejos de los derrames.",
"<strong>Ice to steam.</strong> ({#}) Press the “Ice to steam” setup (Beaker view): {#} g of ice at −{#} °C on a {#} W hot plate. ({#}) Pick the {#}× speed and press Play. Press Record reading while it runs (or press Play again to pause first) about every {#} s of timer time while the ice warms, about every {#} s while it melts and while the water warms, and about every {#} s while it boils, until the beaker is empty; switch to {#}× or {#}× for the long stages if you like, since the timer shows the experiment’s time. ({#}) Write the stage (ice warming, melting, water warming, boiling) beside each reading in the Stage column.":
  "<strong>Del hielo al vapor.</strong> ({#}) Pulsa la configuración “Del hielo al vapor” (vista Vaso de precipitados): {#} g de hielo a −{#} °C sobre una placa caliente de {#} W. ({#}) Elige la rapidez {#}× y pulsa Iniciar. Pulsa Registrar lectura mientras corre (o pulsa Iniciar otra vez para pausar primero) más o menos cada {#} s del tiempo del cronómetro mientras el hielo se calienta, cada {#} s mientras se funde y mientras el agua se calienta, y cada {#} s mientras hierve, hasta que el vaso esté vacío; cambia a {#}× o {#}× para las etapas largas si quieres, ya que el cronómetro muestra el tiempo del experimento. ({#}) Escribe la etapa (hielo calentándose, fusión, agua calentándose, ebullición) junto a cada lectura en la columna Etapa.",
"<strong>One copy of the table for each stage.</strong> At the end of each stage, pause with Play, press Record reading, then Export to worksheet and Clear, and press Record reading once more before you play on. That puts the reading at each end of a stage in both copies, and gives four copies of the Data table: ice warming, melting, water warming and boiling.":
  "<strong>Una copia de la tabla para cada etapa.</strong> Al final de cada etapa, pausa con Iniciar, pulsa Registrar lectura, luego Exportar a la hoja y Borrar, y pulsa Registrar lectura una vez más antes de seguir. Así la lectura en cada extremo de una etapa queda en ambas copias, y tienes cuatro copias de la tabla de datos: hielo calentándose, fusión, agua calentándose y ebullición.",
"<strong>A second run.</strong> Change Sample mass to {#} g (or Heater power to {#} W), which starts the run again, and press Record reading only where melting and boiling begin and end: when the temperature reaches {#} °C, when it starts to rise above {#} °C, when it reaches {#} °C, and when the balance reads {#}.":
  "<strong>Una segunda corrida.</strong> Cambia Masa de la muestra a {#} g (o Potencia del calentador a {#} W), lo que reinicia la corrida, y pulsa Registrar lectura solo donde empiezan y terminan la fusión y la ebullición: cuando la temperatura llega a {#} °C, cuando empieza a subir por encima de {#} °C, cuando llega a {#} °C y cuando la balanza marca {#}.",
"<strong>Ethanol.</strong> Press the “Boil ethanol” setup ({#} g at {#} °C, {#} W) and record only its boiling stage: press Record reading about every {#} s from when the thermometer stops rising until the balance reads {#}, then Export to worksheet. The flat part of its curve is its boiling point.":
  "<strong>Etanol.</strong> Pulsa la configuración “Hervir etanol” ({#} g a {#} °C, {#} W) y registra solo su etapa de ebullición: pulsa Registrar lectura más o menos cada {#} s desde que el termómetro deja de subir hasta que la balanza marque {#}, luego Exportar a la hoja. La parte plana de su curva es su punto de ebullición.",
"<span>B</span>Time \\(t\\) (s)":
  "<span>B</span>Tiempo \\(t\\) (s)",
"<span>C</span>Temperature \\(T\\) (°C)":
  "<span>C</span>Temperatura \\(T\\) (°C)",
"<span>D</span>Balance \\(m\\) (g)":
  "<span>D</span>Balanza \\(m\\) (g)",
"<span>E</span>Stage":
  "<span>E</span>Etapa",
"Balance m (g), row {#}":
  "Balanza m (g), fila {#}",
"Stage, row {#}":
  "Etapa, fila {#}",
"Record the substance, sample mass, heater power and starting temperature for each run.":
  "Registra la sustancia, la masa de la muestra, la potencia del calentador y la temperatura inicial de cada corrida.",
"Fit \\(T\\) against \\(t\\) for the ice warming stage. From the slope find the specific heat of ice, \\(c = P/(m\\,\\text{slope})\\).":
  "Ajusta \\(T\\) en función de \\(t\\) para la etapa de hielo calentándose. A partir de la pendiente encuentra el calor específico del hielo, \\(c = P/(m\\,\\text{slope})\\).",
"Do the same for the water warming stage and find the specific heat of water.":
  "Haz lo mismo para la etapa de agua calentándose y encuentra el calor específico del agua.",
"From the time the melting stage lasts, find the latent heat of fusion, \\(L_\\mathrm{f} = P\\,\\Delta t/m\\).":
  "A partir de la duración de la etapa de fusión, encuentra el calor latente de fusión, \\(L_\\mathrm{f} = P\\,\\Delta t/m\\).",
"Fit the balance reading \\(m\\) against \\(t\\) for the boiling stage. From the slope find the latent heat of vaporization, \\(L_\\mathrm{v} = P/\\lvert\\text{slope}\\rvert\\). Do the same for the ethanol run, and read its boiling point from the thermometer.":
  "Ajusta la lectura de la balanza \\(m\\) en función de \\(t\\) para la etapa de ebullición. A partir de la pendiente encuentra el calor latente de vaporización, \\(L_\\mathrm{v} = P/\\lvert\\text{slope}\\rvert\\). Haz lo mismo con la corrida del etanol y lee su punto de ebullición en el termómetro.",
"Compare all four values for water, and the ethanol boiling point and latent heat, with the textbook’s Tables {#} and {#}, as percentage differences.":
  "Compara los cuatro valores del agua, y el punto de ebullición y el calor latente del etanol, con las Tablas {#} y {#} del libro de texto, como diferencias porcentuales.",
"Use your second run to check that the time melting lasts and the time boiling lasts are each in proportion to \\(m/P\\).":
  "Usa tu segunda corrida para comprobar que el tiempo que dura la fusión y el tiempo que dura la ebullición son cada uno proporcionales a \\(m/P\\).",
"While the open beaker boils away, what does the covered beaker’s balance read, and why? What does this say about where the mass of the open beaker went?":
  "Mientras el vaso abierto se evapora hirviendo, ¿qué lee la balanza del vaso tapado, y por qué? ¿Qué dice esto sobre a dónde fue la masa del vaso abierto?",
"How long did each of the four stages of your first run last? Line them up against your order in Before the lab {#}, and use \\(Q = mc\\,\\Delta T\\) and \\(Q = mL\\) to explain the order you measured. Then say why a burn from steam at {#} °C does more harm than one from the same mass of water at {#} °C.":
  "¿Cuánto duró cada una de las cuatro etapas de tu primera corrida? Alinéalas con tu orden de Antes del laboratorio {#}, y usa \\(Q = mc\\,\\Delta T\\) y \\(Q = mL\\) para explicar el orden que mediste. Luego explica por qué una quemadura con vapor a {#} °C hace más daño que una con la misma masa de agua a {#} °C.",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"The timer reads to {#} s, the thermometer to {#} °C and the balance to {#} g; the model has no noise, so the residuals of your fits show only rounding. A stage’s start and end are known only to within your spacing between readings, which limits the time in Analysis {#}. Give each fitted slope with its standard error and each specific heat and latent heat with its uncertainty. In a real experiment heat lost to the beaker and the room makes every measured specific and latent heat come out too large; say which way each would move.":
  "El cronómetro lee con resolución de {#} s, el termómetro de {#} °C y la balanza de {#} g; el modelo no tiene ruido, así que los residuos de tus ajustes muestran solo el redondeo. El inicio y el final de una etapa se conocen solo dentro de tu espaciado entre lecturas, lo que limita el tiempo del Análisis {#}. Da cada pendiente ajustada con su error estándar y cada calor específico y calor latente con su incertidumbre. En un experimento real el calor perdido hacia el vaso y el cuarto hace que todo calor específico y latente medido salga demasiado grande; di en qué sentido se movería cada uno.",
"Prelab answers, the run settings, the table copies (four for water, one for ethanol) with their graphs and fits, the four measured values for water and the ethanol values, the comparisons, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.":
  "Respuestas del prelaboratorio, los ajustes de la corrida, las copias de la tabla (cuatro para el agua, una para el etanol) con sus gráficas y ajustes, los cuatro valores medidos para el agua y los valores del etanol, las comparaciones, y las respuestas a las preguntas (y de Incertidumbre, si se asigna). Identifica los datos simulados.",
"Latent heat of fusion":
  "Calor latente de fusión",
"Latent heat of vaporization":
  "Calor latente de vaporización",
"Heater power":
  "Potencia del calentador",
"Heat delivered":
  "Calor entregado",
"Specific heat":
  "Calor específico",
"Mass of the sample":
  "Masa de la muestra",
"States of Matter (Beaker)":
  "Estados de la materia (vaso de precipitados)",
"Which part of your sketch do you expect to last longest, and why?":
  "¿Qué parte de tu esquema esperas que dure más, y por qué?",
"Why does a burn from steam at {#} °C do more harm than one from the same mass of water at {#} °C?":
  "¿Por qué una quemadura con vapor a {#} °C hace más daño que una con la misma masa de agua a {#} °C?",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"<strong>Ice to steam.</strong> Start with the Ice to steam setup: {#} g of ice at −{#} °C on a {#} W hot plate. Record time, temperature and balance reading about every {#} s while the ice warms, about every {#} s while it melts and while the water warms, and about every {#} s while it boils, until the beaker is empty. Write the stage (ice warming, melting, water warming, boiling) beside each reading.":
  "<strong>Del hielo al vapor.</strong> Empieza con la configuración Del hielo al vapor: {#} g de hielo a −{#} °C sobre una parrilla de {#} W. Registra el tiempo, la temperatura y la lectura de la balanza cada {#} s aproximadamente mientras el hielo se calienta, cada {#} s aproximadamente mientras se funde y mientras el agua se calienta, y cada {#} s aproximadamente mientras hierve, hasta que el vaso quede vacío. Escribe la etapa (hielo calentándose, fusión, agua calentándose, ebullición) junto a cada lectura.",
"<strong>One copy of the table for each stage.</strong> Send each stage to the worksheet before clearing, so each stage gets its own copy of the Data table: ice warming, melting, water warming and boiling. Include the readings at both ends of each stage.":
  "<strong>Una copia de la tabla para cada etapa.</strong> Envía cada etapa a la hoja de trabajo antes de borrar, para que cada etapa tenga su propia copia de la tabla de datos: hielo calentándose, fusión, agua calentándose y ebullición. Incluye las lecturas de ambos extremos de cada etapa.",
"<strong>A second run.</strong> Repeat the run with a different mass or heater power, and record only the times at which each stage begins and ends.":
  "<strong>Una segunda corrida.</strong> Repite la corrida con otra masa u otra potencia del calentador, y registra solo los tiempos en que empieza y termina cada etapa.",
"<strong>Ethanol.</strong> Boil {#} g of ethanol from {#} °C and measure its boiling point and latent heat of vaporization the same way.":
  "<strong>Etanol.</strong> Hierve {#} g de etanol desde {#} °C y mide de la misma manera su punto de ebullición y su calor latente de vaporización.",
"Fit the balance reading \\(m\\) against \\(t\\) for the boiling stage. From the slope find the latent heat of vaporization, \\(L_\\mathrm{v} = P/\\lvert\\text{slope}\\rvert\\). Compare it with \\(P\\,\\Delta t/m\\) from the time the boiling stage lasts. Do the same for the ethanol run, and read its boiling point from the thermometer.":
  "Ajusta la lectura de la balanza \\(m\\) en función de \\(t\\) para la etapa de ebullición. A partir de la pendiente encuentra el calor latente de vaporización, \\(L_\\mathrm{v} = P/\\lvert\\text{slope}\\rvert\\). Compáralo con \\(P\\,\\Delta t/m\\) a partir de la duración de la etapa de ebullición. Haz lo mismo para la corrida de etanol, y lee su punto de ebullición en el termómetro.",
"Use your second run to check that the time each stage lasts is in proportion to \\(m/P\\).":
  "Usa tu segunda corrida para comprobar que la duración de cada etapa es proporcional a \\(m/P\\).",
"The timer reads to {#} s, the thermometer to {#} °C and the balance to {#} g; the model has no noise, so the residuals of your fits show only rounding. A stage’s start and end are known only to within your spacing between readings, which limits the times in Analysis {#} and {#}. In a real experiment heat lost to the beaker and the room makes every measured specific and latent heat come out too large; say which way each would move.":
  "El cronómetro lee con resolución de {#} s, el termómetro de {#} °C y la balanza de {#} g; el modelo no tiene ruido, así que los residuos de tus ajustes muestran solo el redondeo. El inicio y el final de una etapa se conocen solo dentro de tu espaciado entre lecturas, lo que limita los tiempos de los puntos {#} y {#} del Análisis. En un experimento real el calor perdido hacia el vaso y el cuarto hace que todo calor específico y latente medido salga demasiado grande; di en qué sentido se movería cada uno.",
"In the Ice to steam run, melting takes eight times as long as warming the ice from −{#} °C to {#} °C, yet the temperature does not change at all while it melts. Why does melting need so much heat?":
  "En la corrida Del hielo al vapor, la fusión tarda ocho veces más que calentar el hielo de −{#} °C a {#} °C y, sin embargo, la temperatura no cambia en absoluto mientras se funde. ¿Por qué la fusión necesita tanto calor?",
"Ethanol boils away much faster than the same mass of water on the same hot plate. Which property of ethanol does that measure?":
  "El etanol se evapora hirviendo mucho más rápido que la misma masa de agua sobre la misma parrilla. ¿Qué propiedad del etanol mide eso?",
"In a real beaker some water evaporates well below {#} °C. How would that change the balance reading and your value of \\(c\\) for water?":
  "En un vaso real algo de agua se evapora muy por debajo de {#} °C. ¿Cómo cambiaría eso la lectura de la balanza y tu valor de \\(c\\) para el agua?",
"Prelab answers, the run settings, the table copies (four for water, two for ethanol) with their graphs and fits, the four measured values for water and the ethanol values with uncertainties and comparisons, and answers to the questions. Identify simulated data.":
  "Respuestas del prelaboratorio, los ajustes de la corrida, las copias de la tabla (cuatro para el agua, dos para el etanol) con sus gráficas y ajustes, los cuatro valores medidos para el agua y los valores del etanol con incertidumbres y comparaciones, y respuestas a las preguntas. Identifica los datos simulados."
});
