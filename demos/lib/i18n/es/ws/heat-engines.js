/* ws/heat-engines in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/heat-engines', {
"Cycle and gas":
  "Ciclo y gas",
"Setting (T_h, T_c or r)":
  "Parámetro (T_h, T_c o r)",
"Q_in (J)":
  "Q_in (J)",
"Q_out (J)":
  "Q_out (J)",
"W_net (J)":
  "W_net (J)",
"η = W/Q_in or COP":
  "η = W/Q_in o COP",
"Formula η or COP":
  "Fórmula de η o COP",
"{#}/T_h ({#}/K) or ln r":
  "{#}/T_h ({#}/K) o ln r",
"ln({#} - η)":
  "ln({#} - η)",
"Leg":
  "Tramo",
"Process":
  "Proceso",
"P start, end (kPa)":
  "P inicial, final (kPa)",
"V start, end (L)":
  "V inicial, final (L)",
"T start, end (K)":
  "T inicial, final (K)",
"W by hand":
  "W a mano",
"Q by hand":
  "Q a mano",
"Δ U by hand":
  "Δ U a mano",
"Demo’s Q, W, Δ U":
  "Q, W, Δ U de la demo",
"With calculus":
  "Con cálculo",
"Heat Engine Cycles | VirtualDemos":
  "Ciclos de máquinas térmicas | VirtualDemos",
"Heat Engine Cycles":
  "Ciclos de máquinas térmicas",
"Textbook: OpenStax <em>University Physics</em>, Vol. {#}, §§{#} to {#} and {#} to {#}. Access for free at https://openstax.org/details/books/university-physics-volume-{#}.":
  "Libro de texto: OpenStax <em>University Physics</em>, Vol. {#}, §§{#} a {#} y {#} a {#}. Acceso gratuito en https://openstax.org/details/books/university-physics-volume-{#}.",
"<strong>Setups in the demo:</strong> “Carnot cycle”; “Otto cycle (gasoline engine)”; “Diesel cycle”; “Stirling engine”; “Run it backward: refrigerator”; “Build your own cycle”.":
  "<strong>Configuraciones en la demo:</strong> “Ciclo de Carnot”; “Ciclo Otto (motor de gasolina)”; “Ciclo Diésel”; “Motor Stirling”; “Al revés: refrigerador”; “Construye tu propio ciclo”.",
"An ideal gas, monatomic (\\(\\gamma = 5/3\\)) or diatomic (\\(\\gamma = 7/5\\)), is taken around a cycle of isothermal, adiabatic, constant pressure and constant volume legs. You choose the cycle, the gas, the amount and the direction, and drag the corners or legs on the PV diagram, or use the sliders.":
  "Un gas ideal, monoatómico (\\(\\gamma = 5/3\\)) o diatómico (\\(\\gamma = 7/5\\)), recorre un ciclo de tramos isotérmicos, adiabáticos, a presión constante y a volumen constante. Tú eliges el ciclo, el gas, la cantidad y el sentido, y arrastras las esquinas o los tramos en el diagrama PV, o usas los deslizadores.",
"Each leg’s work, heat and change of internal energy are worked out on their own, so the first law \\(\\Delta U = Q - W\\) can be checked on every leg.":
  "El trabajo, el calor y el cambio de energía interna de cada tramo se calculan por separado, así que la primera ley \\(\\Delta U = Q - W\\) se puede verificar en cada tramo.",
"The Otto, Diesel and Brayton cycles start at {#} K and {#} kPa. Changing the Otto compression ratio keeps the peak temperature \\(T_3\\) at {#} K, so the heat taken in and the heat given off both change with \\(r\\). The Stirling engine has a regenerator that you can turn off.":
  "Los ciclos Otto, Diésel y Brayton empiezan a {#} K y {#} kPa. Al cambiar la razón de compresión del Otto, la temperatura máxima \\(T_3\\) se queda en {#} K, así que cambian con \\(r\\) tanto el calor que entra como el que sale. El motor Stirling tiene un regenerador que puedes apagar.",
"The efficiency panel shows the heat taken in, the heat given off and the net work, and the textbook formula for the cycle chosen.":
  "El panel de eficiencia muestra el calor absorbido, el calor cedido y el trabajo neto, y la fórmula del libro para el ciclo elegido.",
"Record reading stores the cycle, the gas, the amount, the direction, the cycle’s parameters (temperatures, compression ratio and so on), the heat in, the heat out, the net work and the lowest and highest temperatures. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.":
  "Registrar lectura guarda el ciclo, el gas, la cantidad, el sentido, los parámetros del ciclo (temperaturas, razón de compresión, etc.), el calor absorbido, el calor cedido, el trabajo neto y las temperaturas mínima y máxima. Exportar a la hoja envía las lecturas a la tabla de datos de abajo; Borrar empieza una serie nueva, que va a una copia nueva de la tabla.",
"Check the first law of thermodynamics on every leg of a cycle, measure the efficiency of the Carnot and Otto cycles as their settings change, compare them with the textbook formulas, and run a cycle backward as a refrigerator.":
  "Verifica la primera ley de la termodinámica en cada tramo de un ciclo, mide la eficiencia de los ciclos de Carnot y Otto al cambiar sus parámetros, compárala con las fórmulas del libro, y haz funcionar un ciclo al revés como refrigerador.",
"<strong>The first law</strong> (§§{#} to {#}). The gas in the cylinder is the system. When its volume changes, it does work on the piston,":
  "<strong>La primera ley</strong> (§§{#} a {#}). El gas en el cilindro es el sistema. Cuando su volumen cambia, realiza trabajo sobre el pistón,",
"\\[W = \\int_{V_1}^{V_2} P\\,dV,\\]":
  "\\[W = \\int_{V_1}^{V_2} P\\,dV,\\]",
"the area under its path on the PV diagram: positive when it expands, negative when it is compressed, and \\(W = P\\,\\Delta V\\) at constant pressure. Heat \\(Q\\) is energy that flows in because of a temperature difference, positive into the gas. The internal energy of an ideal gas depends only on its temperature, \\(U = nC_VT\\), with \\(C_V = \\tfrac{5}{2}R\\) for a diatomic gas and \\(\\tfrac{3}{2}R\\) for a monatomic one. The first law is energy conservation for the gas:":
  "el área bajo su trayectoria en el diagrama PV: positivo cuando se expande, negativo cuando se comprime, y \\(W = P\\,\\Delta V\\) a presión constante. El calor \\(Q\\) es energía que entra debido a una diferencia de temperatura, positivo hacia el gas. La energía interna de un gas ideal depende solo de su temperatura, \\(U = nC_VT\\), con \\(C_V = \\tfrac{5}{2}R\\) para un gas diatómico y \\(\\tfrac{3}{2}R\\) para uno monoatómico. La primera ley es la conservación de la energía para el gas:",
"\\[\\Delta U = Q - W.\\]":
  "\\[\\Delta U = Q - W.\\]",
"\\(\\Delta U\\) depends only on the end states, but \\(W\\) and \\(Q\\) depend on the path between them. On each kind of leg one term is simple: at constant volume \\(W = 0\\); at constant pressure \\(Q = nC_P\\Delta T\\) with \\(C_P = C_V + R\\); at constant temperature \\(\\Delta U = 0\\), so \\(Q = W = nRT\\ln(V_2/V_1)\\); on an adiabat \\(Q = 0\\), so \\(W = -\\Delta U\\).":
  "\\(\\Delta U\\) depende solo de los estados final e inicial, pero \\(W\\) y \\(Q\\) dependen de la trayectoria entre ellos. En cada tipo de tramo un término es sencillo: a volumen constante \\(W = 0\\); a presión constante \\(Q = nC_P\\Delta T\\) con \\(C_P = C_V + R\\); a temperatura constante \\(\\Delta U = 0\\), así que \\(Q = W = nRT\\ln(V_2/V_1)\\); en una adiabática \\(Q = 0\\), así que \\(W = -\\Delta U\\).",
"<strong>Cycles.</strong> An engine takes heat \\(Q_\\mathrm{in}\\) from a hot source, does net work \\(W\\) and gives heat \\(Q_\\mathrm{out}\\) to a cold one; over a whole cycle \\(W = Q_\\mathrm{in} - Q_\\mathrm{out}\\) (§{#}). Its efficiency is":
  "<strong>Ciclos.</strong> Una máquina toma calor \\(Q_\\mathrm{in}\\) de una fuente caliente, realiza un trabajo neto \\(W\\) y cede calor \\(Q_\\mathrm{out}\\) a una fría; en un ciclo completo \\(W = Q_\\mathrm{in} - Q_\\mathrm{out}\\) (§{#}). Su eficiencia es",
"\\[\\eta = \\frac{W}{Q_\\mathrm{in}}.\\]":
  "\\[\\eta = \\frac{W}{Q_\\mathrm{in}}.\\]",
"A <strong>“Carnot cycle”</strong>, two isotherms joined by two adiabats, has the highest efficiency possible between two temperatures (§{#}): \\(\\eta = 1 - T_c/T_h\\).":
  "Un <strong>“ciclo de Carnot”</strong>, dos isotermas unidas por dos adiabáticas, tiene la mayor eficiencia posible entre dos temperaturas (§{#}): \\(\\eta = 1 - T_c/T_h\\).",
"The <strong>Otto cycle</strong> models a gasoline engine: adiabatic compression by a ratio \\(r = V_1/V_2\\), heating at constant volume, adiabatic expansion, and cooling at constant volume. Along each adiabat \\(TV^{\\gamma-1}\\) is constant (§{#}), which gives":
  "El <strong>ciclo Otto</strong> modela un motor de gasolina: compresión adiabática con una razón \\(r = V_1/V_2\\), calentamiento a volumen constante, expansión adiabática y enfriamiento a volumen constante. A lo largo de cada adiabática \\(TV^{\\gamma-1}\\) es constante (§{#}), lo que da",
"\\[\\eta_\\mathrm{Otto} = 1 - r^{1-\\gamma}, \\qquad \\ln(1 - \\eta_\\mathrm{Otto}) = (1 - \\gamma)\\ln r.\\]":
  "\\[\\eta_\\mathrm{Otto} = 1 - r^{1-\\gamma}, \\qquad \\ln(1 - \\eta_\\mathrm{Otto}) = (1 - \\gamma)\\ln r.\\]",
"Run backward, a cycle is a refrigerator, with coefficient of performance \\(Q_c/W\\); for a Carnot cycle it is \\(T_c/(T_h - T_c)\\) (§§{#} and {#}).":
  "Funcionando al revés, un ciclo es un refrigerador, con coeficiente de desempeño \\(Q_c/W\\); para un ciclo de Carnot es \\(T_c/(T_h - T_c)\\) (§§{#} y {#}).",
"Find the Carnot efficiency between {#} K and {#} K.":
  "Encuentra la eficiencia de Carnot entre {#} K y {#} K.",
"Find the Otto efficiency for \\(r = 8\\) with air (\\(\\gamma = 7/5\\)).":
  "Encuentra la eficiencia Otto para \\(r = 8\\) con aire (\\(\\gamma = 7/5\\)).",
"Sketch \\(\\ln(1 - \\eta)\\) against \\(\\ln r\\) for the Otto cycle. What is the slope?":
  "Bosqueja \\(\\ln(1 - \\eta)\\) en función de \\(\\ln r\\) para el ciclo Otto. ¿Cuál es la pendiente?",
"Find the COP of a Carnot refrigerator between {#} K and {#} K. Then, before you work out any more, decide: if its cold side is made colder, {#} K, with the hot side still at {#} K, will each joule of work move more heat out of the cold side, less, or the same, and what makes you think so?":
  "Encuentra el COP de un refrigerador de Carnot entre {#} K y {#} K. Luego, antes de calcular más, decide: si su lado frío se enfría más, a {#} K, con el lado caliente todavía a {#} K, ¿cada joule de trabajo sacará más calor del lado frío, menos, o lo mismo, y qué te hace pensarlo?",
"No hazards in the virtual lab. Real engines get hot and have moving parts.":
  "No hay riesgos en el laboratorio virtual. Los motores reales se calientan y tienen partes móviles.",
"<strong>First law, leg by leg.</strong> ({#}) Under Gas press Diatomic, γ = {#}/{#}, leave Amount of gas n at {#} mol and the direction at Engine, then press Rectangle under Cycle (not a Setups button). ({#}) Read the pressure and volume of each corner from the Corners panel, and find each corner’s temperature from \\(PV = nRT\\); check it against the T (K) column of the Corners panel. ({#}) For each leg, work out \\(W\\), \\(Q\\) and \\(\\Delta U\\) by hand from the rules in the Background, and only then compare with that leg’s row in the Energy per leg panel. Record all four legs in the First law table.":
  "<strong>Primera ley, tramo por tramo.</strong> ({#}) Bajo Gas pulsa Diatómico, γ = {#}/{#}, deja la Cantidad de gas n en {#} mol y la dirección en Motor, y luego pulsa Rectángulo bajo Ciclo (no es un botón de Configuraciones). ({#}) Lee la presión y el volumen de cada esquina en el panel Esquinas, y encuentra la temperatura de cada esquina con \\(PV = nRT\\); compárala con la columna T (K) del panel Esquinas. ({#}) Para cada tramo, calcula \\(W\\), \\(Q\\) y \\(\\Delta U\\) a mano con las reglas de los Antecedentes, y solo entonces compáralos con la fila de ese tramo en el panel Energía por tramo. Registra los cuatro tramos en la tabla Primera ley.",
"<strong>Carnot.</strong> Press the “Carnot cycle” setup. Keep Cold temperature T<sub>c</sub> at {#} K, set Hot temperature T<sub>h</sub> to {#} K, {#} K and so on to {#} K (the slider moves in {#} K steps), and press Record reading at each.":
  "<strong>Carnot.</strong> Pulsa la configuración “Ciclo de Carnot”. Deja la Temperatura fría T<sub>c</sub> en {#} K, fija la Temperatura caliente T<sub>h</sub> en {#} K, {#} K y así hasta {#} K (el control deslizante se mueve en pasos de {#} K), y pulsa Registrar lectura en cada una.",
"<strong>Otto.</strong> Press Export to worksheet, then Clear, then press the “Otto cycle (gasoline engine)” setup (diatomic gas). Set Compression ratio r to {#}, {#}, {#} and so on to {#}, and press Record reading at each.":
  "<strong>Otto.</strong> Pulsa Exportar a la hoja, luego Borrar, y luego pulsa la configuración “Ciclo Otto (motor de gasolina)” (gas diatómico). Fija la Razón de compresión r en {#}, {#}, {#} y así hasta {#}, y pulsa Registrar lectura en cada una.",
"<strong>Otto, monatomic.</strong> Press Export to worksheet, then Clear. Press Monatomic, γ = {#}/{#} under Gas and repeat the Otto readings only at r = {#}, {#}, {#} and {#}.":
  "<strong>Otto, monoatómico.</strong> Pulsa Exportar a la hoja y luego Borrar. Pulsa Monoatómico, γ = {#}/{#} bajo Gas y repite las lecturas de Otto solo con r = {#}, {#}, {#} y {#}.",
"<strong>Refrigerator.</strong> Press Export to worksheet, then Clear, then press the “Run it backward: refrigerator” setup (\\(T_h\\) = {#} K, \\(T_c\\) = {#} K) and press Record reading. Then set Cold temperature T<sub>c</sub> to {#} K and to {#} K (it moves in {#} K steps) and record each. Read the COP from Refrigerator COP = Q<sub>c</sub>/W<sub>in</sub> in the Coefficient of performance panel. Press Export to worksheet.":
  "<strong>Refrigerador.</strong> Pulsa Exportar a la hoja, luego Borrar, y luego pulsa la configuración “Recorrerlo al revés: refrigerador” (\\(T_h\\) = {#} K, \\(T_c\\) = {#} K) y pulsa Registrar lectura. Luego fija la Temperatura fría T<sub>c</sub> en {#} K y en {#} K (se mueve en pasos de {#} K) y registra cada una. Lee el COP en Refrigerador COP = Q<sub>c</sub>/W<sub>in</sub> del panel Coeficiente de rendimiento. Pulsa Exportar a la hoja.",
"<span>B</span>Cycle and gas":
  "<span>B</span>Ciclo y gas",
"<span>C</span>Setting (\\(T_h\\), \\(T_c\\) or \\(r\\))":
  "<span>C</span>Parámetro (\\(T_h\\), \\(T_c\\) o \\(r\\))",
"<span>D</span>\\(Q_\\mathrm{in}\\) (J)":
  "<span>D</span>\\(Q_\\mathrm{in}\\) (J)",
"<span>E</span>\\(Q_\\mathrm{out}\\) (J)":
  "<span>E</span>\\(Q_\\mathrm{out}\\) (J)",
"<span>F</span>\\(W_\\mathrm{net}\\) (J)":
  "<span>F</span>\\(W_\\mathrm{net}\\) (J)",
"<span>G</span>\\(\\eta = W/Q_\\mathrm{in}\\) or COP":
  "<span>G</span>\\(\\eta = W/Q_\\mathrm{in}\\) o COP",
"<span>H</span>Formula \\(\\eta\\) or COP":
  "<span>H</span>Fórmula de \\(\\eta\\) o COP",
"<span>I</span>\\(1/T_h\\) ({#}/K) or \\(\\ln r\\)":
  "<span>I</span>\\(1/T_h\\) ({#}/K) o \\(\\ln r\\)",
"<span>J</span>\\(\\ln(1 - \\eta)\\)":
  "<span>J</span>\\(\\ln(1 - \\eta)\\)",
"Cycle and gas, row {#}":
  "Ciclo y gas, fila {#}",
"Setting (T_h, T_c or r), row {#}":
  "Parámetro (T_h, T_c o r), fila {#}",
"Q_in (J), row {#}":
  "Q_in (J), fila {#}",
"Q_out (J), row {#}":
  "Q_out (J), fila {#}",
"W_net (J), row {#}":
  "W_net (J), fila {#}",
"η = W/Q_in or COP, row {#}":
  "η = W/Q_in o COP, fila {#}",
"Formula η or COP, row {#}":
  "Fórmula de η o COP, fila {#}",
"{#}/T_h ({#}/K) or ln r, row {#}":
  "{#}/T_h ({#}/K) o ln r, fila {#}",
"ln({#} - η), row {#}":
  "ln({#} - η), fila {#}",
"<strong>First law.</strong> One row for each leg of the rectangle. Energies in kJ.":
  "<strong>Primera ley.</strong> Una fila por cada tramo del rectángulo. Energías en kJ.",
"<span>A</span>Leg":
  "<span>A</span>Tramo",
"<span>B</span>Process":
  "<span>B</span>Proceso",
"<span>C</span>\\(P\\) start, end (kPa)":
  "<span>C</span>\\(P\\) inicial, final (kPa)",
"<span>D</span>\\(V\\) start, end (L)":
  "<span>D</span>\\(V\\) inicial, final (L)",
"<span>E</span>\\(T\\) start, end (K)":
  "<span>E</span>\\(T\\) inicial, final (K)",
"<span>F</span>\\(W\\) by hand":
  "<span>F</span>\\(W\\) a mano",
"<span>G</span>\\(Q\\) by hand":
  "<span>G</span>\\(Q\\) a mano",
"<span>H</span>\\(\\Delta U\\) by hand":
  "<span>H</span>\\(\\Delta U\\) a mano",
"<span>J</span>Demo’s \\(Q\\), \\(W\\), \\(\\Delta U\\)":
  "<span>J</span>\\(Q\\), \\(W\\), \\(\\Delta U\\) de la demo",
"Leg, row {#}":
  "Tramo, fila {#}",
"Process, row {#}":
  "Proceso, fila {#}",
"P start, end (kPa), row {#}":
  "P inicial, final (kPa), fila {#}",
"V start, end (L), row {#}":
  "V inicial, final (L), fila {#}",
"T start, end (K), row {#}":
  "T inicial, final (K), fila {#}",
"W by hand, row {#}":
  "W a mano, fila {#}",
"Q by hand, row {#}":
  "Q a mano, fila {#}",
"Δ U by hand, row {#}":
  "Δ U a mano, fila {#}",
"Q - W, row {#}":
  "Q - W, fila {#}",
"Demo’s Q, W, Δ U, row {#}":
  "Q, W, Δ U de la demo, fila {#}",
"For two readings of your choice (one Carnot, one Otto), check that \\(W_\\mathrm{net} = Q_\\mathrm{in} - Q_\\mathrm{out}\\). The Efficiency panel shows the same sum for every reading.":
  "Para dos lecturas a tu elección (una de Carnot y una de Otto), comprueba que \\(W_\\mathrm{net} = Q_\\mathrm{in} - Q_\\mathrm{out}\\). El panel Eficiencia muestra la misma suma para cada lectura.",
"For the Carnot readings, plot \\(\\eta\\) against \\(1/T_h\\). What slope and intercept do you expect, and what do you find?":
  "Para las lecturas de Carnot, grafica \\(\\eta\\) en función de \\(1/T_h\\). ¿Qué pendiente y ordenada al origen esperas, y qué encuentras?",
"For the Otto readings, plot \\(\\ln(1 - \\eta)\\) against \\(\\ln r\\). From the slope find \\(\\gamma\\) for each gas.":
  "Para las lecturas de Otto, grafica \\(\\ln(1 - \\eta)\\) en función de \\(\\ln r\\). A partir de la pendiente encuentra \\(\\gamma\\) para cada gas.",
"For the refrigerator readings, find each COP and compare with \\(T_c/(T_h - T_c)\\).":
  "Para las lecturas del refrigerador, encuentra cada COP y compáralo con \\(T_c/(T_h - T_c)\\).",
"In the First law table, check \\(\\Delta U = Q - W\\) on every leg, and that \\(\\Delta U\\) adds to zero around the rectangle while \\(W\\) and \\(Q\\) do not. Show that the net work of the rectangle is its area on the PV diagram.":
  "En la tabla Primera ley, verifica \\(\\Delta U = Q - W\\) en cada tramo, y que \\(\\Delta U\\) suma cero alrededor del rectángulo mientras que \\(W\\) y \\(Q\\) no. Demuestra que el trabajo neto del rectángulo es su área en el diagrama PV.",
"Why does raising the compression ratio make a gasoline engine more efficient, and what limits how high it can go?":
  "¿Por qué aumentar la razón de compresión hace más eficiente un motor de gasolina, y qué limita qué tan alta puede ser?",
"A heat pump delivers more heat to a house than the electrical energy it uses. From your {#} K refrigerator reading, how much heat reached the {#} K side for each joule of work, and does that break the first law? Then turn to your guess in Before the lab {#}: what did lowering T<sub>c</sub> to {#} K do to the COP, and why?":
  "Una bomba de calor entrega más calor a una casa que la energía eléctrica que usa. Con tu lectura del refrigerador de {#} K, ¿cuánto calor llegó al lado de {#} K por cada joule de trabajo, y eso viola la primera ley? Luego vuelve a tu estimación de Antes del laboratorio {#}: ¿qué hizo bajar T<sub>c</sub> a {#} K al COP, y por qué?",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"The energies are shown to several significant figures and the model has no noise, so the residuals of your fits show only rounding. Real engines fall well short of these ideal cycles; give one reason.":
  "Las energías se muestran con varias cifras significativas y el modelo no tiene ruido, así que los residuos de tus ajustes muestran solo redondeo. Los motores reales quedan muy por debajo de estos ciclos ideales; menciona una razón.",
"Give the slope and intercept of each fit with their standard errors, and say whether each \\(\\gamma\\) agrees with its expected value within its uncertainty.":
  "Da la pendiente y la ordenada al origen de cada ajuste con sus errores estándar, y di si cada \\(\\gamma\\) coincide con su valor esperado dentro de su incertidumbre.",
"For courses that use calculus. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que usan cálculo. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"On an isothermal leg, put \\(P = nRT/V\\) into \\(W = \\int P\\,dV\\) and show that \\(W = nRT\\ln(V_2/V_1)\\). On an adiabatic leg \\(dQ = 0\\), so the first law gives \\(nC_V\\,dT = -P\\,dV\\). Put in \\(P = nRT/V\\), separate the variables, integrate, and show that \\(TV^{\\gamma-1}\\) stays constant, using \\(\\gamma = C_P/C_V\\) and \\(C_P = C_V + R\\).":
  "En un tramo isotérmico, mete \\(P = nRT/V\\) en \\(W = \\int P\\,dV\\) y demuestra que \\(W = nRT\\ln(V_2/V_1)\\). En un tramo adiabático \\(dQ = 0\\), así que la primera ley da \\(nC_V\\,dT = -P\\,dV\\). Pon \\(P = nRT/V\\), separa las variables, integra y demuestra que \\(TV^{\\gamma-1}\\) permanece constante, usando \\(\\gamma = C_P/C_V\\) y \\(C_P = C_V + R\\).",
"Differentiate \\(\\eta_\\mathrm{Otto} = 1 - r^{1-\\gamma}\\) to find \\(d\\eta/dr\\). From your diatomic Otto readings, estimate \\(d\\eta/dr\\) at \\(r = 5\\) (from the r = {#} and r = {#} rows) and at \\(r = 11\\) (from the r = {#} and r = {#} rows), each as the change in \\(\\eta\\) over the change in \\(r\\), and compare both with your formula at \\(\\gamma = 7/5\\). How much less does one more unit of compression ratio gain at r = {#} than at r = {#}?":
  "Deriva \\(\\eta_\\mathrm{Otto} = 1 - r^{1-\\gamma}\\) para hallar \\(d\\eta/dr\\). Con tus lecturas del Otto diatómico, estima \\(d\\eta/dr\\) en \\(r = 5\\) (a partir de las filas de r = {#} y r = {#}) y en \\(r = 11\\) (a partir de las filas de r = {#} y r = {#}), cada una como el cambio en \\(\\eta\\) entre el cambio en \\(r\\), y compara ambas con tu fórmula con \\(\\gamma = 7/5\\). ¿Cuánto menos se gana con una unidad más de razón de compresión en r = {#} que en r = {#}?",
"On an isotherm \\(T\\) is constant, so \\(\\int dQ/T = Q/T\\), and on an adiabat \\(dQ = 0\\). From your Carnot readings at \\(T_h\\) = {#} K and {#} K, work out \\(Q_\\mathrm{in}/T_h\\) and \\(Q_\\mathrm{out}/T_c\\) and show that \\(\\oint dQ/T = 0\\) around the cycle. Then use the first question of this section to find the volume ratio \\(V_2/V_1\\) of the hot isotherm (\\(n\\) = {#} mol).":
  "En una isoterma \\(T\\) es constante, así que \\(\\int dQ/T = Q/T\\), y en una adiabática \\(dQ = 0\\). Con tus lecturas del ciclo de Carnot en \\(T_h\\) = {#} K y {#} K, calcula \\(Q_\\mathrm{in}/T_h\\) y \\(Q_\\mathrm{out}/T_c\\) y demuestra que \\(\\oint dQ/T = 0\\) en todo el ciclo. Luego usa la primera pregunta de esta sección para hallar la razón de volúmenes \\(V_2/V_1\\) de la isoterma caliente (\\(n\\) = {#} mol).",
"Prelab answers, the table copies with their graphs and fits, the efficiencies and COPs with comparisons, your values of \\(\\gamma\\), and answers to the questions (and to Uncertainty and With calculus, if assigned). Identify simulated data.":
  "Respuestas del prelaboratorio, las copias de las tablas con sus gráficas y ajustes, las eficiencias y los COP con comparaciones, tus valores de \\(\\gamma\\) y las respuestas a las preguntas (y de Incertidumbre y Con cálculo, si se asignan). Identifica los datos simulados.",
"Molar heat capacity at constant pressure":
  "Capacidad calorífica molar a presión constante",
"Molar heat capacity at constant volume":
  "Capacidad calorífica molar a volumen constante",
"Heat into the gas":
  "Calor hacia el gas",
"Heat a refrigerator takes from the cold side":
  "Calor que un refrigerador toma del lado frío",
"Heat taken in from the hot side":
  "Calor absorbido del lado caliente",
"Heat given out to the cold side":
  "Calor cedido al lado frío",
"Temperature of the cold side":
  "Temperatura del lado frío",
"Temperature of the hot side":
  "Temperatura del lado caliente",
"Internal energy of the gas":
  "Energía interna del gas",
"Volume at the start of a leg":
  "Volumen al inicio de un tramo",
"Volume at the end of a leg":
  "Volumen al final de un tramo",
"Work done by the gas":
  "Trabajo realizado por el gas",
"Net work done in one cycle":
  "Trabajo neto realizado en un ciclo",
"Efficiency, W/Q_in":
  "Eficiencia, W/Q_in",
"Efficiency of the Otto cycle":
  "Eficiencia del ciclo Otto",
"Ratio of heat capacities, C_P/C_V":
  "Razón de capacidades caloríficas, C_P/C_V",
"Amount of gas":
  "Cantidad de gas",
"Compression ratio, V₁/V₂":
  "Razón de compresión, V₁/V₂",
"Prelab answers, the table copies with their graphs and fits, the efficiencies and COPs with comparisons, your values of \\(\\gamma\\), and answers to the questions. Identify simulated data.":
  "Respuestas del prelaboratorio, las copias de las tablas con sus gráficas y ajustes, las eficiencias y los COP con comparaciones, tus valores de \\(\\gamma\\), y las respuestas a las preguntas. Identifica los datos simulados.",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"Find the COP of a Carnot refrigerator between {#} K and {#} K.":
  "Encuentra el COP de un refrigerador de Carnot entre {#} K y {#} K.",
"For three readings of your choice (one Carnot, one Otto, one refrigerator), check that \\(W_\\mathrm{net} = Q_\\mathrm{in} - Q_\\mathrm{out}\\). The Efficiency panel shows the same sum for every reading.":
  "Para tres lecturas de tu elección (una de Carnot, una de Otto y una de refrigerador), comprueba que \\(W_\\mathrm{net} = Q_\\mathrm{in} - Q_\\mathrm{out}\\). El panel Eficiencia muestra la misma suma para cada lectura.",
"A heat pump delivers more heat to a house than the electrical energy it uses. Does that break the first law?":
  "Una bomba de calor entrega a una casa más calor que la energía eléctrica que usa. ¿Viola eso la primera ley?",
"One mole of a diatomic ideal gas expands at a constant {#} kPa from {#} L to {#} L. Find its starting and final temperatures, then \\(W\\), \\(\\Delta U\\) and \\(Q\\).":
  "Un mol de un gas ideal diatómico se expande a {#} kPa constantes de {#} L a {#} L. Encuentra sus temperaturas inicial y final, y luego \\(W\\), \\(\\Delta U\\) y \\(Q\\).",
"<strong>First law, leg by leg.</strong> Use the diatomic gas, {#} mol, run as an engine. Take the rectangular cycle of two constant pressure and two constant volume legs. Read the pressure and volume of each corner from the PV diagram, and find each corner’s temperature from \\(PV = nRT\\) (check it against the temperature shown when the gas is at that corner). For each leg, work out \\(W\\), \\(Q\\) and \\(\\Delta U\\) by hand from the rules in the Background, and only then compare with the demo’s energy for that leg. Then switch the cycle to Carnot between {#} K and {#} K, keeping the diatomic gas (the Carnot cycle setup would switch to the monatomic gas), and do the same for its four legs: read the corner volumes from the PV diagram for the two isotherms, and use the two temperatures for the two adiabats. Record all eight legs in the First law table.":
  "<strong>Primera ley, tramo por tramo.</strong> Usa el gas diatómico, {#} mol, funcionando como máquina. Toma el ciclo rectangular de dos tramos a presión constante y dos a volumen constante. Lee la presión y el volumen de cada esquina en el diagrama PV, y encuentra la temperatura de cada esquina con \\(PV = nRT\\) (compárala con la temperatura que se muestra cuando el gas está en esa esquina). Para cada tramo, calcula \\(W\\), \\(Q\\) y \\(\\Delta U\\) a mano con las reglas de los Antecedentes, y solo entonces compáralos con la energía de la demo para ese tramo. Luego cambia el ciclo a Carnot entre {#} K y {#} K, conservando el gas diatómico (la configuración Ciclo de Carnot cambiaría al gas monoatómico), y haz lo mismo con sus cuatro tramos: lee los volúmenes de las esquinas en el diagrama PV para las dos isotermas, y usa las dos temperaturas para las dos adiabáticas. Registra los ocho tramos en la tabla Primera ley.",
"<strong>Carnot.</strong> Pick Carnot cycle. Keep \\(T_c\\) at {#} K and record a reading for \\(T_h\\) from {#} K to {#} K in steps of {#} K.":
  "<strong>Carnot.</strong> Elige Ciclo de Carnot. Mantén \\(T_c\\) en {#} K y registra una lectura para \\(T_h\\) de {#} K a {#} K en pasos de {#} K.",
"<strong>Otto.</strong> Send the readings to the worksheet and clear them, then pick Otto cycle. Record a reading for compression ratios from {#} to {#}.":
  "<strong>Otto.</strong> Envía las lecturas a la hoja de trabajo y bórralas, luego elige Ciclo Otto. Registra una lectura para razones de compresión de {#} a {#}.",
"<strong>Otto, monatomic.</strong> Send the readings to the worksheet and clear them, then repeat the Otto readings with the monatomic gas.":
  "<strong>Otto, monoatómico.</strong> Envía las lecturas a la hoja de trabajo y bórralas, luego repite las lecturas de Otto con el gas monoatómico.",
"<strong>Refrigerator.</strong> Send the readings to the worksheet and clear them, then pick Run it backward: refrigerator and record a reading. Then change \\(T_c\\) in a few steps and record each.":
  "<strong>Refrigerador.</strong> Envía las lecturas a la hoja de trabajo y bórralas, luego elige Al revés: refrigerador y registra una lectura. Después cambia \\(T_c\\) en algunos pasos y registra cada uno.",
"<strong>Stirling.</strong> Pick Stirling engine and record a reading with the regenerator on and with it off. Send the refrigerator and Stirling readings to the worksheet.":
  "<strong>Stirling.</strong> Elige Motor Stirling y registra una lectura con el regenerador encendido y otra con él apagado. Envía las lecturas del refrigerador y del Stirling a la hoja de trabajo.",
"<strong>First law.</strong> One row for each leg, rectangle first, then Carnot. Energies in kJ.":
  "<strong>Primera ley.</strong> Una fila por cada tramo, primero el rectángulo y luego Carnot. Energías en kJ.",
"For every reading, check that \\(W_\\mathrm{net} = Q_\\mathrm{in} - Q_\\mathrm{out}\\).":
  "Para cada lectura, verifica que \\(W_\\mathrm{net} = Q_\\mathrm{in} - Q_\\mathrm{out}\\).",
"Compare the Stirling engine’s efficiency with and without the regenerator, and with the Carnot efficiency for its two temperatures.":
  "Compara la eficiencia del motor Stirling con y sin el regenerador, y con la eficiencia de Carnot para sus dos temperaturas.",
"In the First law table, check \\(\\Delta U = Q - W\\) on every leg, and that \\(\\Delta U\\) adds to zero around each cycle while \\(W\\) and \\(Q\\) do not. Show that the net work of the rectangle is its area on the PV diagram.":
  "En la tabla Primera ley, verifica \\(\\Delta U = Q - W\\) en cada tramo, y que \\(\\Delta U\\) suma cero alrededor de cada ciclo mientras que \\(W\\) y \\(Q\\) no. Demuestra que el trabajo neto del rectángulo es su área en el diagrama PV.",
"Two corners of the rectangle have the same temperature. Find \\(W\\), \\(Q\\) and \\(\\Delta U\\) for going from one to the other along each of the two routes around the rectangle (one route runs two legs backward, which reverses the sign of each term). Which of the three is the same for both routes, and why?":
  "Dos esquinas del rectángulo tienen la misma temperatura. Encuentra \\(W\\), \\(Q\\) y \\(\\Delta U\\) para ir de una a la otra por cada una de las dos rutas alrededor del rectángulo (una ruta recorre dos tramos al revés, lo que invierte el signo de cada término). ¿Cuál de los tres es igual para ambas rutas, y por qué?",
"The energies are shown to several significant figures and the model has no noise, so the residuals of your fits show only rounding. Real engines fall well short of these ideal cycles; list three reasons.":
  "Las energías se muestran con varias cifras significativas y el modelo no tiene ruido, así que los residuos de tus ajustes muestran solo redondeo. Los motores reales quedan muy por debajo de estos ciclos ideales; menciona tres razones.",
"Why can no engine between {#} K and {#} K beat {#}% efficiency?":
  "¿Por qué ninguna máquina entre {#} K y {#} K puede superar el {#}% de eficiencia?",
"Why does the regenerator raise the Stirling engine’s efficiency?":
  "¿Por qué el regenerador aumenta la eficiencia del motor Stirling?",
"In the Carnot cycle the two adiabats do equal and opposite work. Why, and why does the net work come only from the isotherms?":
  "En el ciclo de Carnot las dos adiabáticas realizan trabajos iguales y opuestos. ¿Por qué, y por qué el trabajo neto proviene solo de las isotermas?",
"<strong>First law, leg by leg.</strong> Use the diatomic gas, {#} mol, run as an engine. Take the rectangular cycle of two constant pressure and two constant volume legs. Read the pressure and volume of each corner from the PV diagram, and find each corner’s temperature from \\(PV = nRT\\) (check it against the temperature shown when the gas is at that corner). For each leg, work out \\(W\\), \\(Q\\) and \\(\\Delta U\\) by hand from the rules in the Background, and only then compare with the demo’s energy for that leg. Then take the Carnot cycle between {#} K and {#} K and do the same for its four legs: read the corner volumes from the PV diagram for the two isotherms, and use the two temperatures for the two adiabats. Record all eight legs in the First law table.":
  "<strong>Primera ley, tramo por tramo.</strong> Usa el gas diatómico, {#} mol, funcionando como máquina. Toma el ciclo rectangular de dos tramos a presión constante y dos a volumen constante. Lee la presión y el volumen de cada esquina en el diagrama PV, y encuentra la temperatura de cada esquina con \\(PV = nRT\\) (compárala con la temperatura que se muestra cuando el gas está en esa esquina). Para cada tramo, calcula \\(W\\), \\(Q\\) y \\(\\Delta U\\) a mano con las reglas de los Antecedentes, y solo entonces compáralos con la energía de la demo para ese tramo. Luego toma el ciclo de Carnot entre {#} K y {#} K y haz lo mismo con sus cuatro tramos: lee los volúmenes de las esquinas en el diagrama PV para las dos isotermas, y usa las dos temperaturas para las dos adiabáticas. Registra los ocho tramos en la tabla Primera ley."
});
