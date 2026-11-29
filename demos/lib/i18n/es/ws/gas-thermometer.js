/* ws/gas-thermometer in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/gas-thermometer', {
"Bath":
  "Baño",
"Bath temperature T (°C)":
  "Temperatura del baño T (°C)",
"Gas n (mmol)":
  "Gas n (mmol)",
"Pressure P (kPa)":
  "Presión P (kPa)",
"Gas Thermometer and Absolute Zero | VirtualDemos":
  "Termómetro de gas y cero absoluto | VirtualDemos",
"Gas Thermometer and Absolute Zero":
  "Termómetro de gas y cero absoluto",
"<strong>Setups in the demo:</strong> “Gas thermometer” (the Thermometer view, the subject of this worksheet); “Hot metal, cool water”; “Mystery block”; “Rod in a water bath”; “Water near {#} °C”; “House wall in winter” (the other three worksheets; a fifth worksheet, on cooling, uses the Cooling view).":
  "<strong>Configuraciones en la demo:</strong> “Termómetro de gas” (la vista Termómetro, el tema de esta hoja de trabajo); “Metal caliente, agua fría”; “Bloque misterioso”; “Varilla en un baño de agua”; “Agua cerca de {#} °C”; “Pared de una casa en invierno” (las otras tres hojas de trabajo; una quinta hoja de trabajo, sobre el enfriamiento, usa la vista Enfriamiento).",
"The Thermometer view has a glass bulb of fixed volume {#} L holding an ideal gas, joined to a pressure gauge that reads to {#} kPa. You choose the amount of gas, from {#} to {#} mmol, and the bath the bulb sits in.":
  "La vista Termómetro tiene un bulbo de vidrio de volumen fijo {#} L que contiene un gas ideal, unido a un manómetro que lee con precisión de {#} kPa. Tú eliges la cantidad de gas, de {#} a {#} mmol, y el baño en que está el bulbo.",
"The baths are at {#} atm, on today’s temperature scale (ITS-{#}): liquid nitrogen boils at −{#} °C, dry ice sublimes at −{#} °C, ice water is at {#} °C and water boils at {#} °C. Room air is {#} °C. The mystery bath is somewhere between {#} °C and {#} °C.":
  "Los baños están a {#} atm, en la escala de temperatura actual (ITS-{#}): el nitrógeno líquido hierve a −{#} °C, el hielo seco se sublima a −{#} °C, el agua con hielo está a {#} °C y el agua hierve a {#} °C. El aire del cuarto está a {#} °C. El baño misterioso está en algún punto entre {#} °C y {#} °C.",
"The gas takes time to reach the bath’s temperature (a time constant of {#} s), so wait until the gauge stops changing before you record.":
  "El gas tarda en alcanzar la temperatura del baño (una constante de tiempo de {#} s), así que espera a que el manómetro deje de cambiar antes de registrar.",
"The model is an exactly ideal gas; the bulb’s expansion and the gas in the tube to the gauge are neglected.":
  "El modelo es un gas exactamente ideal; se desprecian la dilatación del bulbo y el gas del tubo que va al manómetro.",
"Record reading stores the bath, its temperature (hidden for the mystery bath), the amount of gas, the time in the bath and the pressure. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.":
  "Registrar lectura guarda el baño, su temperatura (oculta para el baño misterioso), la cantidad de gas, el tiempo en el baño y la presión. Exportar a la hoja envía las lecturas a la tabla de Datos de abajo; Borrar empieza una nueva serie, que va a una nueva copia de la tabla.",
"Blind hides the predictions in the readouts.":
  "A ciegas oculta las predicciones en las lecturas.",
"Calibrate a constant volume gas thermometer, find the temperature at which its pressure would fall to zero, and use it to measure an unknown temperature.":
  "Calibra un termómetro de gas a volumen constante, encuentra la temperatura a la que su presión bajaría a cero, y úsalo para medir una temperatura desconocida.",
"A gas held at constant volume has a pressure that rises in a straight line with temperature. The ideal gas law (§{#}) gives":
  "Un gas mantenido a volumen constante tiene una presión que sube en línea recta con la temperatura. La ley del gas ideal (§{#}) da",
"\\[P = \\frac{nR}{V}\\,T_\\mathrm{K} = \\frac{nR}{V}\\,(T_\\mathrm{C} + 273.15).\\]":
  "\\[P = \\frac{nR}{V}\\,T_\\mathrm{K} = \\frac{nR}{V}\\,(T_\\mathrm{C} + 273.15).\\]",
"Plotted against the Celsius temperature, the line reaches \\(P = 0\\) at \\(T_\\mathrm{C} = -273.15\\ ^\\circ\\)C, whatever the amount of gas. That temperature is <strong>absolute zero</strong>, the zero of the Kelvin scale (§{#}). Gas thermometers at low pressure agree with each other whatever the gas, which is why the Kelvin scale can be defined this way.":
  "Graficada en función de la temperatura Celsius, la recta llega a \\(P = 0\\) en \\(T_\\mathrm{C} = -273.15\\ ^\\circ\\)C, sea cual sea la cantidad de gas. Esa temperatura es el <strong>cero absoluto</strong>, el cero de la escala Kelvin (§{#}). Los termómetros de gas a baja presión coinciden entre sí sea cual sea el gas, por eso la escala Kelvin se puede definir así.",
"Sketch \\(P\\) against \\(T_\\mathrm{C}\\) for a fixed amount of gas in a fixed volume. Where does the line cross the temperature axis?":
  "Dibuja \\(P\\) contra \\(T_\\mathrm{C}\\) para una cantidad fija de gas en un volumen fijo. ¿Dónde cruza la recta el eje de temperatura?",
"How would the line change if the bulb held twice as much gas? Would the crossing point move?":
  "¿Cómo cambiaría la recta si el bulbo contuviera el doble de gas? ¿Se movería el punto de cruce?",
"Predict the gauge reading for {#} mmol in the {#} L bulb in ice water.":
  "Predice la lectura del manómetro para {#} mmol en el bulbo de {#} L en agua con hielo.",
"Why must you wait after moving the bulb to a new bath before reading the gauge?":
  "¿Por qué debes esperar después de pasar el bulbo a un baño nuevo antes de leer el manómetro?",
"With {#} mmol in the bulb, you move it from Room air, at {#} °C, to Boiling water, near {#} °C: five times as many degrees Celsius. Once the gauge settles, will the pressure be about five times as large as in room air, about twice, about one and a quarter times, or the same?":
  "Con {#} mmol en el bulbo, lo pasas de Aire de la habitación, a {#} °C, a Agua hirviendo, cerca de {#} °C: cinco veces más grados Celsius. Cuando el manómetro se estabilice, ¿la presión será aproximadamente cinco veces la del aire de la habitación, aproximadamente el doble, aproximadamente una vez y un cuarto, o la misma?",
"Liquid nitrogen and dry ice cause severe cold burns, and boiling water scalds. In a real lab wear eye protection and insulated gloves, and never seal liquid nitrogen or dry ice in a closed container.":
  "El nitrógeno líquido y el hielo seco causan quemaduras graves por frío, y el agua hirviendo escalda. En un laboratorio real usa protección para los ojos y guantes aislantes, y nunca selles nitrógeno líquido ni hielo seco en un recipiente cerrado.",
"<strong>Calibrate.</strong> Press the “Gas thermometer” button under Setups (Thermometer view, Gas in the bulb {#} mmol). Press each of the five known baths in turn on the card (Liquid nitrogen, Dry ice, Ice water, Boiling water, Room air). Pressing a bath starts the clock; wait until the Pressure gauge readout stops changing (about a minute of model time, t = {#} s in this bath) and press Record reading.":
  "<strong>Calibración.</strong> Pulsa el botón “Termómetro de gas” en Configuraciones (vista Termómetro, Gas en el bulbo {#} mmol). Pulsa en turno cada uno de los cinco baños conocidos de la tarjeta (Nitrógeno líquido, Hielo seco, Agua con hielo, Agua hirviendo, Aire de la habitación). Pulsar un baño inicia el reloj; espera hasta que la lectura del Manómetro deje de cambiar (cerca de un minuto de tiempo del modelo, t = {#} s en este baño) y pulsa Registrar lectura.",
"<strong>More gas.</strong> Press Export to worksheet and Clear, then set the Gas in the bulb slider to {#} mmol and repeat the five baths. Press Export to worksheet to send this run to a new copy of the table, then Clear.":
  "<strong>Más gas.</strong> Pulsa Exportar a la hoja y Borrar, y luego fija el control deslizante Gas en el bulbo en {#} mmol y repite los cinco baños. Pulsa Exportar a la hoja para enviar esta corrida a una copia nueva de la tabla, y luego Borrar.",
"<strong>Mystery bath.</strong> Set Gas in the bulb back to {#} mmol, press Mystery bath, wait for the gauge to settle, press Record reading and Export to worksheet. Its temperature stays hidden.":
  "<strong>Baño misterioso.</strong> Vuelve a fijar Gas en el bulbo en {#} mmol, pulsa Baño misterioso, espera a que el manómetro se estabilice, pulsa Registrar lectura y Exportar a la hoja. Su temperatura permanece oculta.",
"<span>B</span>Bath":
  "<span>B</span>Baño",
"<span>C</span>Bath temperature \\(T\\) (°C)":
  "<span>C</span>Temperatura del baño \\(T\\) (°C)",
"<span>D</span>Gas \\(n\\) (mmol)":
  "<span>D</span>Gas \\(n\\) (mmol)",
"<span>E</span>Pressure \\(P\\) (kPa)":
  "<span>E</span>Presión \\(P\\) (kPa)",
"Bath, row {#}":
  "Baño, fila {#}",
"Bath temperature T (°C), row {#}":
  "Temperatura del baño T (°C), fila {#}",
"Gas n (mmol), row {#}":
  "Gas n (mmol), fila {#}",
"Pressure P (kPa), row {#}":
  "Presión P (kPa), fila {#}",
"Fit \\(P\\) (vertical) against \\(T\\) (horizontal) for each of the two calibration copies. Find the temperature at which each line reaches \\(P = 0\\), and compare both with −{#} °C.":
  "Ajusta \\(P\\) (vertical) en función de \\(T\\) (horizontal) para cada una de las dos copias de calibración. Encuentra la temperatura a la que cada recta llega a \\(P = 0\\), y compara ambas con −{#} °C.",
"From each slope find \\(R = (\\text{slope})\\,V/n\\) and compare it with {#} J/(mol·K).":
  "A partir de cada pendiente encuentra \\(R = (\\text{slope})\\,V/n\\) y compáralo con {#} J/(mol·K).",
"Use your {#} mmol calibration line to find the mystery bath’s temperature.":
  "Usa tu recta de calibración de {#} mmol para encontrar la temperatura del baño misterioso.",
"Convert all five known bath temperatures to kelvins and, for the {#} mmol run, plot \\(P\\) (vertical) against \\(T_\\mathrm{K}\\) (horizontal). What should the intercept be?":
  "Convierte a kelvin las cinco temperaturas de los baños conocidos y, para la corrida de {#} mmol, grafica \\(P\\) (vertical) en función de \\(T_\\mathrm{K}\\) (horizontal). ¿Cuál debería ser la ordenada al origen?",
"Why is it reasonable to call −{#} °C the lowest possible temperature, even though no gas stays a gas that cold?":
  "¿Por qué es razonable llamar a −{#} °C la temperatura más baja posible, aunque ningún gas siga siendo gas a esa temperatura?",
"Both lines met the axis at the same temperature. What does the amount of gas change?":
  "Ambas rectas cortaron el eje a la misma temperatura. ¿Qué cambia la cantidad de gas?",
"A real gas thermometer is extrapolated to zero gas density. Why does that make different gases agree?":
  "Un termómetro de gas real se extrapola a densidad de gas cero. ¿Por qué eso hace que gases distintos coincidan?",
"What is the temperature of the boiling liquid nitrogen in kelvins and in degrees Fahrenheit?":
  "¿Cuál es la temperatura del nitrógeno líquido en ebullición en kelvin y en grados Fahrenheit?",
"Divide your {#} mmol Boiling water pressure by your Room air pressure. Is the ratio the one you chose in Before the lab {#}? Explain the ratio from the ideal gas law, and say what a ratio of two temperatures has to be measured from for it to predict a ratio of pressures.":
  "Divide tu presión de {#} mmol en Agua hirviendo entre tu presión en Aire de la habitación. ¿Es la razón la que elegiste en Antes del laboratorio {#}? Explica la razón a partir de la ley del gas ideal, y di desde dónde hay que medir una razón de dos temperaturas para que prediga una razón de presiones.",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"The gauge reads to {#} kPa and the model has no noise, so the residuals of your fits show only rounding and whether you waited long enough. Estimate how far a reading taken too early (say at t = {#} s in this bath, after pressing a new bath) is from the settled value. In a real gas thermometer the bulb expands a little when heated and the gas departs from the ideal gas law; say how each would bend your line. Give the temperature at which each line reaches \\(P = 0\\) with its uncertainty from the fit, and the mystery bath temperature with its uncertainty.":
  "El manómetro lee con precisión de {#} kPa y el modelo no tiene ruido, así que los residuos de tus ajustes muestran solo el redondeo y si esperaste lo suficiente. Estima qué tan lejos del valor estabilizado está una lectura tomada demasiado pronto (por ejemplo en t = {#} s en este baño, después de pulsar un baño nuevo). En un termómetro de gas real el bulbo se dilata un poco al calentarse y el gas se aparta de la ley del gas ideal; di cómo curvaría tu recta cada efecto. Da la temperatura a la que cada recta llega a \\(P = 0\\) con su incertidumbre a partir del ajuste, y la temperatura del baño misterioso con su incertidumbre.",
"Prelab answers, both table copies with their graphs and fits, your values of absolute zero and \\(R\\), the mystery bath temperature, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.":
  "Respuestas previas al laboratorio, ambas copias de la tabla con sus gráficas y ajustes, tus valores del cero absoluto y de \\(R\\), la temperatura del baño misterioso, y las respuestas a las preguntas (y de Incertidumbre, si se asigna). Identifica los datos simulados.",
"Bath temperature":
  "Temperatura del baño",
"Temperature in degrees Celsius":
  "Temperatura en grados Celsius",
"Temperature in kelvins":
  "Temperatura en kelvin",
"Volume of the gas":
  "Volumen del gas",
"Amount of gas":
  "Cantidad de gas",
"Temperature and Heat (Thermometer)":
  "Temperatura y calor (Termómetro)",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"<strong>Calibrate.</strong> Start with the Gas thermometer setup ({#} mmol). Put the bulb in each of the five known baths in turn, running the clock until the gauge settles, and record a reading in each.":
  "<strong>Calibra.</strong> Empieza con la configuración Termómetro de gas ({#} mmol). Pon el bulbo en cada uno de los cinco baños conocidos por turno, corriendo el reloj hasta que el manómetro se estabilice, y registra una lectura en cada uno.",
"<strong>More gas.</strong> Send the readings to the worksheet and clear them, then change the amount of gas to {#} mmol and repeat the five baths. Send this run to a new copy of the table.":
  "<strong>Más gas.</strong> Envía las lecturas a la hoja de trabajo y bórralas, y luego cambia la cantidad de gas a {#} mmol y repite los cinco baños. Envía esta corrida a una nueva copia de la tabla.",
"<strong>Mystery bath.</strong> Return to {#} mmol, put the bulb in the mystery bath and record the settled pressure.":
  "<strong>Baño misterioso.</strong> Regresa a {#} mmol, pon el bulbo en el baño misterioso y registra la presión estabilizada.",
"Fit \\(P\\) against \\(T\\) for each run. Find the temperature at which each line reaches \\(P = 0\\), with its uncertainty from the fit, and compare both with −{#} °C.":
  "Ajusta \\(P\\) contra \\(T\\) para cada corrida. Encuentra la temperatura a la que cada recta llega a \\(P = 0\\), con su incertidumbre a partir del ajuste, y compara ambas con −{#} °C.",
"Convert all five known bath temperatures to kelvins and plot \\(P\\) against \\(T_\\mathrm{K}\\). What should the intercept be?":
  "Convierte a kelvin las cinco temperaturas de los baños conocidos y grafica \\(P\\) contra \\(T_\\mathrm{K}\\). ¿Cuál debería ser la ordenada al origen?",
"The gauge reads to {#} kPa and the model has no noise, so the residuals of your fits show only rounding and whether you waited long enough. Estimate how far a reading taken too early (say {#} s after moving the bulb) is from the settled value. In a real gas thermometer the bulb expands a little when heated and the gas departs from the ideal gas law; say how each would bend your line.":
  "El manómetro lee con precisión de {#} kPa y el modelo no tiene ruido, así que los residuos de tus ajustes muestran solo el redondeo y si esperaste lo suficiente. Estima qué tan lejos del valor estabilizado está una lectura tomada demasiado pronto (por ejemplo {#} s después de mover el bulbo). En un termómetro de gas real el bulbo se dilata un poco al calentarse y el gas se aparta de la ley del gas ideal; di cómo curvaría tu recta cada efecto."
});
