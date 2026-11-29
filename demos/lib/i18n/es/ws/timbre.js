/* ws/timbre in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/timbre', {
"Run or preset":
  "Corrida o configuración",
"Harmonic n":
  "Armónico n",
"Frequency (Hz)":
  "Frecuencia (Hz)",
"Relative amplitude":
  "Amplitud relativa",
"Level (dB)":
  "Nivel (dB)",
"RMS / period / notes":
  "RMS / periodo / notas",
"Spread σ (harmonics)":
  "Dispersión σ (armónicos)",
"Center n_0":
  "Centro n_0",
"Timbre and Harmonics | VirtualDemos":
  "Timbre y armónicos | VirtualDemos",
"Timbre and Harmonics":
  "Timbre y armónicos",
"<strong>Setups in the demo</strong> (the Presets chips)<strong>:</strong> “Square wave”; “Sawtooth wave”; “Triangle wave”; “Like a clarinet”; “Like a flute”; “Missing fundamental”; “Wave packet”; “Vowels”. The demo opens on “Sawtooth wave” with f₁ = {#} Hz (A3); “Square wave”, “Triangle wave”, “Missing fundamental”, “Wave packet” and “Vowels” also set {#} Hz, “Like a clarinet” sets D3 ({#} Hz) and “Like a flute” A4 ({#} Hz).":
  "<strong>Configuraciones en la demo</strong> (las fichas de Configuraciones predefinidas)<strong>:</strong> “Onda cuadrada”; “Onda de diente de sierra”; “Onda triangular”; “Como un clarinete”; “Como una flauta”; “Fundamental ausente”; “Paquete de ondas”; “Vocales”. La demostración abre en “Onda de diente de sierra” con f₁ = {#} Hz (La3); “Onda cuadrada”, “Onda triangular”, “Fundamental ausente”, “Paquete de ondas” y “Vocales” también fijan {#} Hz, “Como un clarinete” fija Re3 ({#} Hz) y “Como una flauta” La4 ({#} Hz).",
"The picture is a harmonic synthesizer: {#} bars for the amplitudes of harmonics {#} to {#} with a phase dial under each, the spectrum (its dots can be dragged to set levels in dB), the waveform (the sum, with its repetition period bracketed; drag the end of the bracket to change f₁) and a ladder showing each harmonic as a mode of a <strong>String</strong>, <strong>Open pipe</strong> or <strong>Closed pipe</strong>. Drag the bars (sweep across several to paint them) and the dials. Keys: left and right arrows select a harmonic, up and down change its amplitude by {#} ({#} with Shift), the bracket keys turn its phase by {#}°, {#} or Delete silences it.":
  "La imagen es un sintetizador de armónicos: {#} barras para las amplitudes de los armónicos {#} a {#} con un cuadrante de fase debajo de cada una, el espectro (sus puntos se pueden arrastrar para fijar niveles en dB), la forma de onda (la suma, con su periodo de repetición marcado con un corchete; arrastra el extremo del corchete para cambiar f₁) y una escalera que muestra cada armónico como un modo de una <strong>Cuerda</strong>, un <strong>Tubo abierto</strong> o un <strong>Tubo cerrado</strong>. Arrastra las barras (pasa sobre varias para pintarlas) y los cuadrantes. Teclas: las flechas izquierda y derecha eligen un armónico, arriba y abajo cambian su amplitud en {#} ({#} con Shift), las teclas de corchete giran su fase {#}°, {#} o Supr lo silencian.",
"<strong>Fundamental f₁</strong> moves in steps of one cent from three octaves below A4 to one octave above it, and the piano keyboard plays C3 to C5 in equal temperament. Buttons: <strong>Pure tone</strong> (harmonic {#} alone), <strong>All equal</strong>, <strong>Randomize phases</strong>, <strong>All phases zero</strong>; ticks <strong>Remove harmonic {#} (the fundamental)</strong> and <strong>Also remove harmonic {#}</strong>. The <strong>Compare instruments</strong> slider blends five illustrative spectra (flute, clarinet, oboe, trumpet and bowed string like).":
  "<strong>Fundamental f₁</strong> se mueve en pasos de un cent desde tres octavas por debajo de A4 hasta una octava por encima, y el teclado de piano toca de C3 a C5 en temperamento igual. Botones: <strong>Tono puro</strong> (el armónico {#} solo), <strong>Todos iguales</strong>, <strong>Fases aleatorias</strong>, <strong>Todas las fases en cero</strong>; casillas <strong>Quitar el armónico {#} (la fundamental)</strong> y <strong>Quitar también el armónico {#}</strong>. El deslizador <strong>Comparar instrumentos</strong> mezcla cinco espectros ilustrativos (parecidos a flauta, clarinete, oboe, trompeta y cuerda frotada).",
"Readouts: <strong>Period T₁ = {#}/f₁</strong> and where harmonic {#} lies; <strong>Waveform repeats every</strong> and <strong>Pitch from the period</strong>; the <strong>Strongest partials</strong> table, the six strongest harmonics with their frequencies and levels relative to the strongest, which is {#} dB; <strong>Peak / RMS</strong> and <strong>RMS (bar units)</strong>. The folded Inharmonic partials section has <strong>Detune harmonic</strong> ({#} to {#}) <strong>by Δf</strong> (−{#} to {#} Hz in {#} Hz steps), <strong>Stiffness B</strong> ({#} to {#}), the readouts <strong>Shape cycles every</strong> and <strong>Partial {#} / {#} f₁</strong>, and <strong>Back to exact harmonics</strong>.":
  "Lecturas: <strong>Periodo T₁ = {#}/f₁</strong> y dónde está el armónico {#}; <strong>La forma de onda se repite cada</strong> y <strong>Tono a partir del periodo</strong>; la tabla <strong>Parciales más fuertes</strong>, los seis armónicos más fuertes con sus frecuencias y niveles relativos al más fuerte, que es {#} dB; <strong>Pico / RMS</strong> y <strong>RMS (unidades de barra)</strong>. La sección plegada Parciales inarmónicos tiene <strong>Desafinar el armónico</strong> ({#} a {#}) <strong>en Δf</strong> (−{#} a {#} Hz en pasos de {#} Hz), <strong>Rigidez B</strong> ({#} a {#}), las lecturas <strong>La forma completa un ciclo cada</strong> y <strong>Parcial {#} / {#} f₁</strong>, y <strong>Volver a armónicos exactos</strong>.",
"<strong>Record harmonics {#} to {#}</strong> adds six rows for the tone as it is now: the run number and preset name, n, frequency, amplitude relative to the strongest partial, level in dB ({#} dB for the strongest, “off” for a silent harmonic) and phase in degrees, with the RMS, peak/RMS, repetition period, f₁, B, Δf and any removed harmonics in the notes of the first row. <strong>Export to worksheet</strong> fills the Data table in order: Run or preset, n, Frequency, Relative amplitude, Level, Phase, notes.":
  "<strong>Registrar armónicos {#} a {#}</strong> añade seis filas para el tono tal como está: el número de corrida y el nombre de la configuración, n, la frecuencia, la amplitud relativa al parcial más fuerte, el nivel en dB ({#} dB para el más fuerte, “apagado” para un armónico silencioso) y la fase en grados, con el RMS, pico/RMS, el periodo de repetición, f₁, B, Δf y los armónicos quitados en las notas de la primera fila. <strong>Exportar a la hoja</strong> llena en orden la tabla de Datos: Corrida o configuración, n, Frecuencia, Amplitud relativa, Nivel, Fase, notas.",
"With <strong>Sound</strong> on you hear exactly the drawn sum, {#} sine oscillators, scaled to one RMS level so the presets compare fairly; harmonics above {#} kHz play {#} dB quieter.":
  "Con <strong>Sonido</strong> activado escuchas exactamente la suma dibujada, {#} osciladores senoidales, escalada a un mismo nivel RMS para que las configuraciones se comparen con justicia; los armónicos por encima de {#} kHz suenan {#} dB más bajo.",
"Each harmonic is a pure sine held steady with no attack or decay, \\(x(t) = \\sum_n a_n\\sin(2\\pi f_n t + \\phi_n),\\qquad f_n = n f_1,\\) and a dial points along \\(\\phi_n\\), measured counterclockwise from the right. Real instruments change their spectrum during every note.":
  "Cada armónico es un seno puro mantenido constante sin ataque ni decaimiento, \\(x(t) = \\sum_n a_n\\sin(2\\pi f_n t + \\phi_n),\\qquad f_n = n f_1,\\) y un cuadrante apunta a lo largo de \\(\\phi_n\\), medida en sentido antihorario desde la derecha. Los instrumentos reales cambian su espectro durante cada nota.",
"Levels are \\(20\\log_{10}(a_n/a_{\\rm ref})\\) with the strongest partial as the {#} dB reference (in the spectrum, the top of a bar); the RMS is \\(\\sqrt{\\tfrac12\\sum_n a_n^2}\\) in bar units; the repetition period comes from the greatest common factor of the harmonic numbers present, and a tone with a detuned or stretched partial never repeats exactly. Equal temperament: \\(f = 440\\ \\text{Hz}\\times 2^{k/12},\\) k semitones from A4.":
  "Los niveles son \\(20\\log_{10}(a_n/a_{\\rm ref})\\) con el parcial más fuerte como referencia de {#} dB (en el espectro, la parte superior de una barra); el RMS es \\(\\sqrt{\\tfrac12\\sum_n a_n^2}\\) en unidades de barra; el periodo de repetición sale del máximo común divisor de los números de armónico presentes, y un tono con un parcial desafinado o estirado nunca se repite exactamente. Temperamento igual: \\(f = 440\\ \\text{Hz}\\times 2^{k/12},\\) con k semitonos desde A4.",
"Square wave, Sawtooth wave and Triangle wave are the exact Fourier series cut off at {#} harmonics, which causes the ripples near the jumps: \\(a_n = 1/n\\) for every harmonic (sawtooth), \\(a_n = 1/n\\) for odd n (square) and \\(a_n = 1/n^2\\) for odd n with harmonics {#}, {#}, {#} and {#} inverted (triangle). The Like a clarinet and “Like a flute” presets and the instrument slider are illustrative spectra chosen to show one feature, not measurements of real instruments.":
  "Onda cuadrada, Onda de diente de sierra y Onda triangular son las series de Fourier exactas cortadas en {#} armónicos, lo que causa las ondulaciones cerca de los saltos: \\(a_n = 1/n\\) para cada armónico (diente de sierra), \\(a_n = 1/n\\) para n impar (cuadrada) y \\(a_n = 1/n^2\\) para n impar con los armónicos {#}, {#}, {#} y {#} invertidos (triangular). Las configuraciones Como un clarinete y “Como una flauta” y el deslizador de instrumentos son espectros ilustrativos elegidos para mostrar una característica, no mediciones de instrumentos reales.",
"Inharmonic partials: a detuned harmonic is shifted by Δf, so the shape drifts through a full cycle every \\(1/\\lvert \\Delta f\\rvert\\); stiffness stretches every partial as \\(f_n = n f_1\\sqrt{\\frac{1 + Bn^2}{1 + B}},\\) scaled so partial {#} stays at \\(f_1\\). The ladder shows ideal string and pipe modes with no end correction, slowed so f₁ is drawn at {#} Hz.":
  "Parciales inarmónicos: un armónico desafinado se desplaza en Δf, así que la forma pasa por un ciclo completo cada \\(1/\\lvert \\Delta f\\rvert\\); la rigidez estira cada parcial como \\(f_n = n f_1\\sqrt{\\frac{1 + Bn^2}{1 + B}},\\) escalado para que el parcial {#} se quede en \\(f_1\\). La escalera muestra modos ideales de cuerda y de tubo sin corrección de extremo, ralentizados para que f₁ se dibuje a {#} Hz.",
"The readings are simulated: the tone is synthesized, not recorded.":
  "Las lecturas son simuladas: el tono es sintetizado, no grabado.",
"Find how a sound’s harmonic amplitudes and phases affect its waveform, repetition period and timbre.":
  "Averigua cómo las amplitudes y las fases de los armónicos de un sonido afectan su forma de onda, su periodo de repetición y su timbre.",
"A steady musical tone can be built by adding sine waves. Harmonics have frequencies that are whole number multiples of a fundamental:":
  "Un tono musical constante se puede construir sumando ondas senoidales. Los armónicos tienen frecuencias que son múltiplos enteros de una fundamental:",
"\\[x(t)=\\sum_n a_n\\sin(2\\pi n f_1t+\\phi_n).\\]":
  "\\[x(t)=\\sum_n a_n\\sin(2\\pi n f_1t+\\phi_n).\\]",
"The amplitudes \\(a_n\\) tell us how much of each harmonic is present. The phases \\(\\phi_n\\) tell us where each sine wave starts in its cycle. Changing either can change the waveform.":
  "Las amplitudes \\(a_n\\) nos dicen cuánto de cada armónico está presente. Las fases \\(\\phi_n\\) nos dicen dónde empieza cada onda senoidal en su ciclo. Cambiar cualquiera de ellas puede cambiar la forma de onda.",
"For distinct harmonics, the rms signal is":
  "Para armónicos distintos, la señal rms es",
"\\[x_{\\rm rms}=\\sqrt{\\frac12\\sum_n a_n^2}.\\]":
  "\\[x_{\\rm rms}=\\sqrt{\\frac12\\sum_n a_n^2}.\\]",
"A relative amplitude can be written in decibels:":
  "Una amplitud relativa se puede escribir en decibeles:",
"\\[L_n=20\\log_{10}\\left(\\frac{a_n}{a_{\\rm ref}}\\right).\\]":
  "\\[L_n=20\\log_{10}\\left(\\frac{a_n}{a_{\\rm ref}}\\right).\\]",
"The waveform’s shortest repetition period depends on all the harmonics present, not just the lowest frequency you can see in the spectrum.":
  "El periodo de repetición más corto de la forma de onda depende de todos los armónicos presentes, no solo de la frecuencia más baja que puedes ver en el espectro.",
"<strong>Wave packets.</strong> A sum of harmonics with amplitudes \\(a_n = \\exp\\left(-(n - n_0)^2/2\\sigma^2\\right)\\), all with a crest at the same place, is a short bump, a wave packet, centered on harmonic \\(n_0\\). Seen against position, harmonic \\(n\\) has wave number \\(k_n = n k_1\\) with \\(k_1 = 2\\pi/\\lambda_1\\). If \\(\\Delta k\\) is the spread of the wave numbers in it and \\(\\Delta x\\) the width of the packet, both as root mean square spreads of the squared amplitudes, then for a Gaussian with nothing cut off":
  "<strong>Paquetes de ondas.</strong> Una suma de armónicos con amplitudes \\(a_n = \\exp\\left(-(n - n_0)^2/2\\sigma^2\\right)\\), todos con una cresta en el mismo lugar, es un bulto corto, un paquete de ondas, centrado en el armónico \\(n_0\\). Visto en función de la posición, el armónico \\(n\\) tiene número de onda \\(k_n = n k_1\\) con \\(k_1 = 2\\pi/\\lambda_1\\). Si \\(\\Delta k\\) es la dispersión de los números de onda que contiene y \\(\\Delta x\\) el ancho del paquete, ambos como dispersiones cuadráticas medias de las amplitudes al cuadrado, entonces para una gaussiana sin nada cortado",
"\\[\\Delta x\\,\\Delta k = \\frac12,\\]":
  "\\[\\Delta x\\,\\Delta k = \\frac12,\\]",
"the smallest the product can be for any shape. A narrow packet needs a wide spread of wave numbers.":
  "lo más pequeño que puede ser el producto para cualquier forma. Un paquete angosto necesita una dispersión amplia de números de onda.",
"A tone contains harmonics {#}, {#}, {#} and {#} of {#} Hz. Must its repetition frequency be {#} Hz because harmonic {#} is missing?":
  "Un tono contiene los armónicos {#}, {#}, {#} y {#} de {#} Hz. ¿Debe su frecuencia de repetición ser {#} Hz porque falta el armónico {#}?",
"What does halving an amplitude do to its level in dB?":
  "¿Qué le hace a su nivel en dB reducir una amplitud a la mitad?",
"Suppose every harmonic of a sawtooth is given a new, random phase and keeps its amplitude. Which of these will change: the shape of the waveform, the levels in the spectrum, the RMS, the peak/RMS ratio, the repetition period?":
  "Supón que a cada armónico de una onda diente de sierra se le da una fase nueva y aleatoria y conserva su amplitud. ¿Cuáles de estas cosas cambiarán: la forma de la onda, los niveles del espectro, el valor rms, la razón pico/rms, el periodo de repetición?",
"A packet is made twice as narrow. What must happen to the spread of wave numbers in it?":
  "Un paquete se hace dos veces más angosto. ¿Qué debe pasar con la dispersión de números de onda que contiene?",
"Use a comfortable listening level with real speakers or headphones. High volume is unnecessary for comparing tones. All quantitative parts can be completed from the plots if sound is unavailable.":
  "Usa un nivel de escucha cómodo con bocinas o audífonos reales. No hace falta un volumen alto para comparar tonos. Todas las partes cuantitativas se pueden completar con las gráficas si no hay sonido disponible.",
"<strong>Compare spectra.</strong> Press the <strong>“Sawtooth wave”</strong>, <strong>“Square wave”</strong> and <strong>“Triangle wave”</strong> presets in turn; each sets \\(f_1 = 220\\ \\text{Hz}\\) (check the <strong>Fundamental f₁</strong> readout). After each one press <strong>Record harmonics {#} to {#}</strong>, which records the frequency, relative amplitude and level of harmonics {#} to {#}, with the RMS and peak/RMS in the notes of the first row. Note which harmonics are missing (“off”) and how the three waveforms look. Press <strong>Export to worksheet</strong>, then <strong>Clear</strong>.":
  "<strong>Compara espectros.</strong> Pulsa por turno las configuraciones <strong>“Onda de diente de sierra”</strong>, <strong>“Onda cuadrada”</strong> y <strong>“Onda triangular”</strong>; cada una fija \\(f_1 = 220\\ \\text{Hz}\\) (comprueba la lectura <strong>Fundamental f₁</strong>). Después de cada una pulsa <strong>Registrar armónicos {#} a {#}</strong>, que registra la frecuencia, la amplitud relativa y el nivel de los armónicos {#} a {#}, con el RMS y el pico/RMS en las notas de la primera fila. Anota qué armónicos faltan (“off”) y cómo se ven las tres formas de onda. Pulsa <strong>Exportar a la hoja</strong> y luego <strong>Borrar</strong>.",
"<strong>Change the harmonics.</strong> Press <strong>“Missing fundamental”</strong> and then <strong>Record harmonics {#} to {#}</strong>; the repetition period (the <strong>Waveform repeats every</strong> readout) goes in the notes. Tick <strong>Also remove harmonic {#}</strong> and record again. Next press <strong>Pure tone</strong>, make bars {#}, {#}, {#} and {#} equal (drag each to the top, or select it with the left and right arrow keys and press the up arrow), then select bar {#} and press {#}, so only those four sound. Record again and compare this period with the Missing fundamental period. Export to worksheet, then Clear.":
  "<strong>Cambia los armónicos.</strong> Pulsa <strong>“Fundamental ausente”</strong> y luego <strong>Registrar armónicos {#} a {#}</strong>; el periodo de repetición (la lectura <strong>La forma de onda se repite cada</strong>) va en las notas. Marca <strong>Quitar también el armónico {#}</strong> y registra de nuevo. Después pulsa <strong>Tono puro</strong>, iguala las barras {#}, {#}, {#} y {#} (arrastra cada una hasta arriba, o selecciónala con las flechas izquierda y derecha y pulsa la flecha arriba), luego selecciona la barra {#} y pulsa {#}, de modo que suenen solo esas cuatro. Registra de nuevo y compara este periodo con el periodo de Fundamental ausente. Exporta a la hoja y luego Borrar.",
"<strong>Change phase.</strong> Press <strong>“Sawtooth wave”</strong> again and record. Then press <strong>Randomize phases</strong> three times, pressing <strong>Record harmonics {#} to {#}</strong> after each, so the Phase column and the RMS and peak/RMS in the notes show what changed and what did not. Write down what changes in the waveform and spectrum. If listening, describe the sound separately from the numerical results. Export to worksheet, then Clear.":
  "<strong>Cambia la fase.</strong> Pulsa <strong>“Onda de diente de sierra”</strong> otra vez y registra. Luego pulsa <strong>Fases aleatorias</strong> tres veces, pulsando <strong>Registrar armónicos {#} a {#}</strong> después de cada una, para que la columna Fase y el RMS y el pico/RMS en las notas muestren qué cambió y qué no. Anota qué cambia en la forma de onda y en el espectro. Si escuchas, describe el sonido aparte de los resultados numéricos. Exporta a la hoja y luego Borrar.",
"<strong>Wave packets.</strong> Press the <strong>“Wave packet”</strong> preset, which plots the waveform against position with <strong>Packet center n₀</strong> at {#}. In the In space section, set <strong>Packet spread σ</strong> to {#}, {#}, {#} and {#} harmonics ({#} a step) and copy <strong>Spread in k, Δk</strong> and <strong>Packet width Δx</strong> into the Wave packets table by hand (these are not exported; Δx below {#} m shows in cm, so convert to m). Watch the spectrum as \\(\\sigma\\) grows.":
  "<strong>Paquetes de ondas.</strong> Pulsa la configuración <strong>“Paquete de ondas”</strong>, que grafica la forma de onda en función de la posición con el <strong>Centro del paquete n₀</strong> en {#}. En la sección En el espacio, fija la <strong>Dispersión del paquete σ</strong> en {#}, {#}, {#} y {#} armónicos ({#} por paso) y copia <strong>Dispersión en k, Δk</strong> y <strong>Ancho del paquete Δx</strong> en la tabla Paquetes de ondas a mano (no se exportan; Δx menor que {#} m se muestra en cm, así que conviértelo a m). Observa el espectro a medida que \\(\\sigma\\) crece.",
"<strong>Using the virtual apparatus.</strong> Adjust amplitudes with the harmonic bars and phases with the dials. Read frequencies and relative levels in <strong>Strongest partials</strong>, which lists the six strongest harmonics. Use <strong>Waveform repeats every</strong>, <strong>RMS (bar units)</strong> and <strong>Peak / RMS</strong> for the comparisons. <strong>Record harmonics {#} to {#}</strong> records the six harmonics of the tone on screen as six rows, with \\(f_1\\), \\(B\\) and \\(\\Delta f\\) in the notes. Send each part to the worksheet before clearing, so each part gets its own copy of the Data table.":
  "<strong>Uso del aparato virtual.</strong> Ajusta las amplitudes con las barras de armónicos y las fases con los cuadrantes. Lee las frecuencias y los niveles relativos en <strong>Parciales más fuertes</strong>, que lista los seis armónicos más fuertes. Usa <strong>La forma de onda se repite cada</strong>, <strong>RMS (unidades de barra)</strong> y <strong>Pico / RMS</strong> para las comparaciones. <strong>Registrar armónicos {#} a {#}</strong> registra los seis armónicos del tono en pantalla como seis filas, con \\(f_1\\), \\(B\\) y \\(\\Delta f\\) en las notas. Envía cada parte a la hoja de trabajo antes de borrar, para que cada parte tenga su propia copia de la tabla de datos.",
"<span>A</span>Run or preset":
  "<span>A</span>Corrida o configuración",
"<span>B</span>Harmonic \\(n\\)":
  "<span>B</span>Armónico \\(n\\)",
"<span>C</span>Frequency (Hz)":
  "<span>C</span>Frecuencia (Hz)",
"<span>D</span>Relative amplitude":
  "<span>D</span>Amplitud relativa",
"<span>E</span>Level (dB)":
  "<span>E</span>Nivel (dB)",
"<span>F</span>Phase":
  "<span>F</span>Fase",
"<span>G</span>RMS / period / notes":
  "<span>G</span>RMS / periodo / notas",
"Run or preset, row {#}":
  "Corrida o configuración, fila {#}",
"Harmonic n, row {#}":
  "Armónico n, fila {#}",
"Frequency (Hz), row {#}":
  "Frecuencia (Hz), fila {#}",
"Relative amplitude, row {#}":
  "Amplitud relativa, fila {#}",
"Level (dB), row {#}":
  "Nivel (dB), fila {#}",
"Phase, row {#}":
  "Fase, fila {#}",
"RMS / period / notes, row {#}":
  "RMS / periodo / notas, fila {#}",
"Use rows for all requested harmonics and phase comparisons. State which partial is the dB reference.":
  "Usa filas para todos los armónicos y comparaciones de fase pedidos. Indica qué parcial es la referencia de dB.",
"<strong>Wave packets.</strong> Work out the last two columns yourself.":
  "<strong>Paquetes de ondas.</strong> Calcula tú mismo las últimas dos columnas.",
"<span>A</span>Spread \\(\\sigma\\) (harmonics)":
  "<span>A</span>Dispersión \\(\\sigma\\) (armónicos)",
"<span>B</span>Center \\(n_0\\)":
  "<span>B</span>Centro \\(n_0\\)",
"<span>C</span>\\(\\Delta k\\) (rad/m)":
  "<span>C</span>\\(\\Delta k\\) (rad/m)",
"<span>D</span>\\(\\Delta x\\) (m)":
  "<span>D</span>\\(\\Delta x\\) (m)",
"<span>E</span>\\(\\Delta x\\,\\Delta k\\)":
  "<span>E</span>\\(\\Delta x\\,\\Delta k\\)",
"<span>F</span>\\(1/\\Delta k\\) (m)":
  "<span>F</span>\\(1/\\Delta k\\) (m)",
"Spread σ (harmonics), row {#}":
  "Dispersión σ (armónicos), fila {#}",
"Center n_0, row {#}":
  "Centro n_0, fila {#}",
"Δ k (rad/m), row {#}":
  "Δ k (rad/m), fila {#}",
"Δ x (m), row {#}":
  "Δ x (m), fila {#}",
"Δ x Δ k, row {#}":
  "Δ x Δ k, fila {#}",
"{#}/Δ k (m), row {#}":
  "{#}/Δ k (m), fila {#}",
"Center n₀":
  "Centro n₀",
"Compare amplitudes with \\(1/n\\) for Sawtooth and odd only Square, and with \\(1/n^2\\) for the odd harmonics of Triangle. Calculate one relative dB level yourself.":
  "Compara las amplitudes con \\(1/n\\) para Diente de sierra y para Cuadrado solo impares, y con \\(1/n^2\\) para los armónicos impares de Triangular. Calcula tú un nivel relativo en dB.",
"Calculate rms from the amplitudes of the Square wave and compare with the display. The presets hold {#} harmonics, following the formulas in Analysis {#}, while the table lists only the first six.":
  "Calcula el rms a partir de las amplitudes de la onda cuadrada y compáralo con la pantalla. Las configuraciones contienen {#} armónicos, según las fórmulas del Análisis {#}, mientras que la tabla lista solo los primeros seis.",
"Explain each missing fundamental period using the common factor of the harmonic numbers present.":
  "Explica cada periodo con fundamental ausente usando el factor común de los números de armónico presentes.",
"Plot \\(\\Delta x\\) (vertical) against \\(1/\\Delta k\\) (horizontal) from the Wave packets table, with a free intercept. Compare the slope with {#}/{#}. At which \\(\\sigma\\) does \\(\\Delta x\\,\\Delta k\\) start to rise above {#}/{#}, and why? (Look at which harmonics the packet would need.)":
  "Grafica \\(\\Delta x\\) (vertical) en función de \\(1/\\Delta k\\) (horizontal) a partir de la tabla Paquetes de ondas, con ordenada al origen libre. Compara la pendiente con {#}/{#}. ¿En qué \\(\\sigma\\) empieza \\(\\Delta x\\,\\Delta k\\) a subir por encima de {#}/{#}, y por qué? (Fíjate en qué armónicos necesitaría el paquete.)",
"A short click of sound has a wide spread of frequencies, a long steady tone a narrow one. Explain this from \\(\\Delta x\\,\\Delta k \\ge 1/2\\), using \\(x = vt\\) and \\(k = 2\\pi f/v\\).":
  "Un chasquido corto tiene una dispersión amplia de frecuencias, un tono largo y constante una angosta. Explica esto a partir de \\(\\Delta x\\,\\Delta k \\ge 1/2\\), usando \\(x = vt\\) y \\(k = 2\\pi f/v\\).",
"Which of your answers to Before the lab {#} held up in the Change phase runs? Say what changed and what stayed put, and explain each from the rms formula in Background and from where the crests of the harmonics fall. Then say what a comparison of steady spectra alone still leaves out of a real instrument’s sound.":
  "¿Cuáles de tus respuestas de Antes del laboratorio {#} se sostuvieron en las corridas de Cambiar la fase? Di qué cambió y qué se quedó igual, y explica cada cosa a partir de la fórmula del rms de Fondo y de dónde caen las crestas de los armónicos. Luego di qué deja todavía fuera la comparación de espectros estacionarios solos respecto del sonido de un instrumento real.",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"State the resolution of the frequency and amplitude controls and how closely you can read waveform timing. Compare calculations with the displayed digits rather than inventing random scatter. If you estimate a peak from a plotted curve, give a reading interval. Listening impressions are observations, but they are not calibrated measurements of amplitude or loudness.":
  "Indica la resolución de los controles de frecuencia y de amplitud y con qué precisión puedes leer los tiempos de la forma de onda. Compara los cálculos con los dígitos mostrados en vez de inventar una dispersión aleatoria. Si estimas un pico a partir de una curva graficada, da un intervalo de lectura. Las impresiones al escuchar son observaciones, pero no son mediciones calibradas de amplitud o sonoridad.",
"Give the slope and intercept of your Analysis {#} fit with their standard errors, and say whether the intercept is zero within its standard error.":
  "Da la pendiente y la ordenada al origen de tu ajuste del Análisis {#} con sus errores estándar, y di si la ordenada al origen es cero dentro de su error estándar.",
"Prelab answers, the table and screenshots, dB and rms calculations, period explanations, the Wave packets table with its graph, and answers to the questions (and to Uncertainty, if assigned). State whether you listened as well as using the plots.":
  "Respuestas previas al laboratorio, la tabla y las capturas de pantalla, los cálculos de dB y rms, las explicaciones de los periodos, la tabla de Paquetes de ondas con su gráfica, y las respuestas a las preguntas (y de Incertidumbre, si se asigna). Indica si escuchaste además de usar las gráficas.",
"Wave number":
  "Número de onda",
"Position along the wave":
  "Posición a lo largo de la onda",
"Stiffness (inharmonicity) coefficient":
  "Coeficiente de rigidez (inarmonicidad)",
"Spread of the wave numbers in the packet (RMS, weighted by aₙ²)":
  "Dispersión de los números de onda en el paquete (RMS, ponderada por aₙ²)",
"Width of the packet (RMS width of its squared envelope)":
  "Ancho del paquete (ancho RMS de su envolvente al cuadrado)",
"Level of harmonic n":
  "Nivel del armónico n",
"Amplitude of harmonic n":
  "Amplitud del armónico n",
"Amplitude of the strongest partial (the {#} dB reference)":
  "Amplitud del parcial más fuerte (la referencia de {#} dB)",
"Frequency (Δf: detuning of a harmonic)":
  "Frecuencia (Δf: desafinación de un armónico)",
"Fundamental frequency":
  "Frecuencia fundamental",
"Frequency of harmonic n":
  "Frecuencia del armónico n",
"Number of semitones from A4":
  "Número de semitonos desde A4",
"Wave number of the fundamental, {#}π/λ₁":
  "Número de onda de la fundamental, {#}π/λ₁",
"Wave number of harmonic n, n k₁":
  "Número de onda del armónico n, n k₁",
"Wavelength of the fundamental in air":
  "Longitud de onda de la fundamental en el aire",
"Harmonic number":
  "Número de armónico",
"Harmonic at the center of the wave packet":
  "Armónico en el centro del paquete de ondas",
"Phase of harmonic n":
  "Fase del armónico n",
"Spread of the wave packet, in harmonics":
  "Dispersión del paquete de ondas, en armónicos",
"Speed of sound in air":
  "Rapidez del sonido en el aire",
"Signal, sum of the harmonics":
  "Señal, suma de los armónicos",
"rms value of the signal":
  "valor rms de la señal",
"Does the rms formula depend on harmonic phase?":
  "¿Depende la fórmula rms de la fase de los armónicos?",
"Compare amplitudes with \\(1/n\\) for Sawtooth and odd only Square, and with \\(1/n^2\\) for the odd harmonics of Triangle. Calculate two relative dB levels yourself.":
  "Compara las amplitudes con \\(1/n\\) para Diente de sierra y la Cuadrada solo con impares, y con \\(1/n^2\\) para los armónicos impares de la Triangular. Calcula tú mismo dos niveles relativos en dB.",
"Why do Square and Triangle sound different even though both have only odd harmonics?":
  "¿Por qué la Cuadrada y la Triangular suenan distinto aunque ambas tienen solo armónicos impares?",
"What part of a real instrument’s sound is missing from a comparison of steady spectra alone?":
  "¿Qué parte del sonido de un instrumento real falta en una comparación de espectros constantes solamente?",
"<strong>Setups in the demo</strong> (the Presets chips)<strong>:</strong> Square wave; Sawtooth wave; Triangle wave; Like a clarinet; Like a flute; Missing fundamental; Wave packet. The demo opens on Sawtooth wave with f₁ = {#} Hz (A3); Square wave, Triangle wave and Missing fundamental also set {#} Hz, Like a clarinet sets D3 ({#} Hz) and Like a flute A4 ({#} Hz).":
  "<strong>Configuraciones en la demo</strong> (las fichas de Configuraciones)<strong>:</strong> Onda cuadrada; Onda de diente de sierra; Onda triangular; Como un clarinete; Como una flauta; Fundamental ausente; Paquete de ondas. La demo se abre en Onda de diente de sierra con f₁ = {#} Hz (A3); Onda cuadrada, Onda triangular y Fundamental ausente también fijan {#} Hz, Como un clarinete fija D3 ({#} Hz) y Como una flauta A4 ({#} Hz).",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"<strong>Compare spectra.</strong> Set \\(f_1 = 220\\ \\text{Hz}\\). Compare <strong>Sawtooth wave</strong>, <strong>Square wave</strong> and <strong>Triangle wave</strong>. Record the amplitudes, frequencies and levels of harmonics {#} to {#}. Note missing harmonics. Read the rms value and compare the waveforms.":
  "<strong>Compara espectros.</strong> Fija \\(f_1 = 220\\ \\text{Hz}\\). Compara <strong>Onda de diente de sierra</strong>, <strong>Onda cuadrada</strong> y <strong>Onda triangular</strong>. Registra las amplitudes, frecuencias y niveles de los armónicos {#} a {#}. Anota los armónicos ausentes. Lee el valor rms y compara las formas de onda.",
"<strong>Change the harmonics.</strong> Use <strong>Missing fundamental</strong>, then remove harmonic {#} as well. Record the repetition period. Next use <strong>Pure tone</strong>, set harmonics {#}, {#}, {#} and {#} to equal heights and turn harmonic {#} down to zero, so only those four sound. Record the new period and compare it with the first case.":
  "<strong>Cambia los armónicos.</strong> Usa <strong>Fundamental ausente</strong>, y luego quita también el armónico {#}. Registra el periodo de repetición. Después usa <strong>Tono puro</strong>, pon los armónicos {#}, {#}, {#} y {#} a la misma altura y baja el armónico {#} a cero, para que solo suenen esos cuatro. Registra el nuevo periodo y compáralo con el primer caso.",
"<strong>Change phase.</strong> Return to Sawtooth. Record the rms and peak/rms ratio, then use <strong>Randomize phases</strong> three times. Record what changes in the waveform and spectrum. If listening, describe the sound separately from the numerical results.":
  "<strong>Cambia la fase.</strong> Regresa a Diente de sierra. Registra el rms y el cociente pico/rms, y luego usa <strong>Fases aleatorias</strong> tres veces. Registra qué cambia en la forma de onda y en el espectro. Si escuchas, describe el sonido aparte de los resultados numéricos.",
"<strong>Detune a partial.</strong> Return to Sawtooth. In the Inharmonic partials section, set <strong>Detune harmonic</strong> to {#} and <strong>by Δf</strong> to +{#} Hz, and watch the shape drift. Then select <strong>Back to exact harmonics</strong> and compare stiffness \\(B = 0\\), {#}, {#} and {#}. Record the first, third and fifth partial frequencies.":
  "<strong>Desafina un parcial.</strong> Regresa a Diente de sierra. En la sección Parciales inarmónicos, pon <strong>Desafinar el armónico</strong> en {#} y <strong>en Δf</strong> en +{#} Hz, y observa cómo deriva la forma. Luego elige <strong>Volver a armónicos exactos</strong> y compara la rigidez \\(B = 0\\), {#}, {#} y {#}. Registra las frecuencias del primer, tercer y quinto parciales.",
"<strong>Wave packets.</strong> Use the Wave packet setup, which shows the waveform against position. With the packet centered on \\(n_0 = 8\\), record \\(\\Delta k\\) and \\(\\Delta x\\) for a spread \\(\\sigma\\) of {#}, {#}, {#}, {#}, {#} and {#} harmonics. Watch the spectrum as \\(\\sigma\\) grows.":
  "<strong>Paquetes de ondas.</strong> Usa la configuración Paquete de ondas, que muestra la forma de onda en función de la posición. Con el paquete centrado en \\(n_0 = 8\\), registra \\(\\Delta k\\) y \\(\\Delta x\\) para una dispersión \\(\\sigma\\) de {#}, {#}, {#}, {#}, {#} y {#} armónicos. Observa el espectro a medida que \\(\\sigma\\) crece.",
"<strong>Using the virtual apparatus.</strong> Adjust amplitudes with the harmonic bars and phases with the dials. Read frequencies and relative levels in <strong>Strongest partials</strong>, which lists the six strongest harmonics. Use <strong>Waveform repeats every</strong>, <strong>RMS (bar units)</strong> and <strong>Peak / RMS</strong> for the comparisons. <strong>Record harmonics {#} to {#}</strong> records the six harmonics of the tone on screen as six rows. Send each part to the worksheet before clearing, so each part gets its own copy of the Data table. Keep \\(f_1\\), \\(B\\) and \\(\\Delta f\\) written beside each run. <strong>Detune harmonic</strong> and <strong>Stiffness B</strong> are in the folded Inharmonic partials section.":
  "<strong>Uso del aparato virtual.</strong> Ajusta las amplitudes con las barras de armónicos y las fases con los cuadrantes. Lee las frecuencias y los niveles relativos en <strong>Parciales más fuertes</strong>, que lista los seis armónicos más fuertes. Usa <strong>La forma de onda se repite cada</strong>, <strong>RMS (unidades de barra)</strong> y <strong>Pico / RMS</strong> para las comparaciones. <strong>Registrar armónicos {#} a {#}</strong> registra los seis armónicos del tono en pantalla como seis filas. Envía cada parte a la hoja de trabajo antes de borrar, para que cada parte tenga su propia copia de la tabla de Datos. Anota \\(f_1\\), \\(B\\) y \\(\\Delta f\\) junto a cada corrida. <strong>Desafinar el armónico</strong> y <strong>Rigidez B</strong> están en la sección plegada Parciales inarmónicos.",
"Calculate rms from the amplitudes and compare with the display. The presets hold {#} harmonics, following the formulas in Analysis {#}, while the table lists only the first six.":
  "Calcula el rms a partir de las amplitudes y compáralo con la pantalla. Las configuraciones contienen {#} armónicos, según las fórmulas del Análisis {#}, mientras que la tabla lista solo los primeros seis.",
"Calculate the frequency of the detuned third partial and the relative phase drift time \\(1/\\lvert\\Delta f\\rvert\\).":
  "Calcula la frecuencia del tercer parcial desafinado y el tiempo de deriva de la fase relativa \\(1/\\lvert\\Delta f\\rvert\\).",
"Compare the stiffness results with":
  "Compara los resultados de rigidez con",
"Plot \\(\\Delta x\\) against \\(1/\\Delta k\\) for the wave packets, with a free intercept. Compare the slope with {#}/{#}. At which \\(\\sigma\\) does \\(\\Delta x\\,\\Delta k\\) start to rise above {#}/{#}, and why? (Look at which harmonics the packet would need.)":
  "Grafica \\(\\Delta x\\) en función de \\(1/\\Delta k\\) para los paquetes de ondas, con ordenada al origen libre. Compara la pendiente con {#}/{#}. ¿En qué \\(\\sigma\\) empieza \\(\\Delta x\\,\\Delta k\\) a subir por encima de {#}/{#}, y por qué? (Fíjate en qué armónicos necesitaría el paquete.)",
"\\[f_n=nf_1\\sqrt{\\frac{1+Bn^2}{1+B}}.\\]":
  "\\[f_n=nf_1\\sqrt{\\frac{1+Bn^2}{1+B}}.\\]",
"Why can phase change the waveform without changing rms?":
  "¿Por qué la fase puede cambiar la forma de onda sin cambiar el rms?",
"Why can a tone still repeat at the original fundamental frequency after harmonic {#} is removed?":
  "¿Por qué un tono todavía puede repetirse a la frecuencia fundamental original después de quitar el armónico {#}?",
"Prelab answers, the table and screenshots, dB and rms calculations, period explanations, the detuning and stiffness comparison, the Wave packets table with its graph, and answers to the questions. State whether you listened as well as using the plots.":
  "Respuestas previas al laboratorio, la tabla y las capturas de pantalla, los cálculos de dB y rms, las explicaciones de los periodos, la comparación de desafinación y rigidez, la tabla de Paquetes de ondas con su gráfica, y las respuestas a las preguntas. Indica si escuchaste además de usar las gráficas."
});
