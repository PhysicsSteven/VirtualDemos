/* demo/fourier-circles in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'demo/fourier-circles', {
"Nothing to draw yet.":
  "Todavía no hay nada que dibujar.",
"A square: four straight sides and four sharp corners. Corners need the small, fast circles, so watch them stay rounded until the chain is long.":
  "Un cuadrado: cuatro lados rectos y cuatro esquinas agudas. Las esquinas necesitan los círculos pequeños y rápidos, así que fíjate en cómo siguen redondeadas hasta que la cadena es larga.",
"Circles":
  "Círculos",
"Average miss (RMS)":
  "Error medio (RMS)",
"Worst miss":
  "Peor error",
"Misses are a percentage of the larger of the outline's width and height.":
  "Los errores son un porcentaje del mayor entre el ancho y el alto del contorno.",
"Biggest circles in use":
  "Círculos más grandes en uso",
"(center)":
  "(centro)",
"Bar height: circle radius |cₙ| for n = −{#} to {#}. Colored bars are the circles in use.":
  "Altura de la barra: radio del círculo |cₙ| para n = −{#} a {#}. Las barras de color son los círculos en uso.",
"The pencil goes once around in {s} s":
  "El lápiz da una vuelta completa en {s} s",
"Fourier Circles":
  "Círculos de Fourier",
"<a><span>←</span> <span>Timbre and Harmonics</span></a><a><span>Doppler Effect and Shock Waves</span> <span>→</span></a>":
  "<a><span>←</span> <span>Timbre y armónicos</span></a><a><span>Efecto Doppler y ondas de choque</span> <span>→</span></a>",
"A chain of circles, each riding on the rim of the one before and each turning a whole number of times per trip, guides a pencil around any closed outline. The chain is a Fourier series you can watch: pick a shape, draw your own, or import a picture, then change how many circles it uses.":
  "Una cadena de círculos, cada uno montado sobre el borde del anterior y cada uno girando un número entero de veces por vuelta, guía un lápiz alrededor de cualquier contorno cerrado. La cadena es una serie de Fourier que puedes ver: elige una figura, dibuja la tuya o importa una imagen, y luego cambia cuántos círculos usa.",
"The pencil goes once around in {#} s":
  "El lápiz da una vuelta completa en {#} s",
"A chain of circles, each centered on the rim of the one before, turning at whole number speeds. A pencil at the end of the chain draws a closed outline over the faint original.":
  "Una cadena de círculos, cada uno centrado en el borde del anterior, que giran a velocidades enteras. Un lápiz al final de la cadena dibuja un contorno cerrado sobre el original tenue.",
"Draw one closed loop here with your mouse, pen or finger.":
  "Dibuja aquí un lazo cerrado con el ratón, el lápiz o el dedo.",
"Set up the circles":
  "Configura los círculos",
"<span>Circles</span>":
  "<span>Círculos</span>",
"Number of circles":
  "Número de círculos",
"Jump to a number of circles":
  "Ir a un número de círculos",
"<span>Show the circles</span>":
  "<span>Mostrar los círculos</span>",
"<span>Show the original</span>":
  "<span>Mostrar el original</span>",
"<span>Show fewer</span>":
  "<span>Mostrar menos</span>",
"Square":
  "Cuadrado",
"Heart":
  "Corazón",
"Letter π":
  "Letra π",
"Draw your own":
  "Dibuja el tuyo",
"Import a picture":
  "Importar una imagen",
"Square wave":
  "Onda cuadrada",
"Sawtooth wave":
  "Onda de diente de sierra",
"Triangle wave":
  "Onda triangular",
"The picture":
  "La imagen",
"The imported picture with the outline the circles draw marked in red":
  "La imagen importada con el contorno que dibujan los círculos marcado en rojo",
"Dark and light cutoff":
  "Corte entre oscuro y claro",
"<span>Trace the light part instead</span>":
  "<span>Trazar la parte clara</span>",
"Spectrum":
  "Espectro",
"Bar chart of circle size against speed n":
  "Gráfica de barras del tamaño de cada círculo frente a la velocidad n",
"Radius":
  "Radio",
"Start angle":
  "Ángulo inicial",
"{#} (center)":
  "{#} (centro)",
"Every coefficient in use":
  "Todos los coeficientes en uso",
"Copy as CSV":
  "Copiar como CSV",
"z(t) = x(t) + i y(t) = Σₙ cₙ e^({#}πint/T) cₙ = ({#}/T) ∫₀ᵀ z(t) e^(−{#}πint/T) dt":
  "z(t) = x(t) + i y(t) = Σₙ cₙ e^({#}πint/T) cₙ = ({#}/T) ∫₀ᵀ z(t) e^(−{#}πint/T) dt",
"Read the page as the complex plane, so a closed outline traced once in a time T is a periodic complex function z(t). Each term of its Fourier series is one circle: radius |cₙ|, starting angle arg cₙ, turning n times per trip (negative n turns clockwise). The n = {#} term is the fixed point the chain hangs from. Adding the terms is adding vectors tip to tail, which is why the circles ride on each other.":
  "Lee la página como el plano complejo, de modo que un contorno cerrado recorrido una vez en un tiempo T es una función compleja periódica z(t). Cada término de su serie de Fourier es un círculo: radio |cₙ|, ángulo inicial arg cₙ, y gira n veces por vuelta (n negativo gira en sentido horario). El término n = {#} es el punto fijo del que cuelga la cadena. Sumar los términos es sumar vectores punta con cola, y por eso los círculos van montados unos sobre otros.",
"The demo samples the outline at {#} points equally spaced along its length and computes cₙ with the discrete Fourier transform, cₙ = ({#}/N) Σⱼ zⱼ e^(−{#}πinj/N), for n = −{#} to {#}. All {#} terms together would pass exactly through every sample; the slider stops at {#} circles. The number of circles, K, is how many terms the chain uses: the K largest |cₙ|, which draw the outline best for that many circles. The rest are left out.":
  "La demostración muestrea el contorno en {#} puntos igualmente espaciados a lo largo de su longitud y calcula cₙ con la transformada discreta de Fourier, cₙ = ({#}/N) Σⱼ zⱼ e^(−{#}πinj/N), para n = −{#} a {#}. Los {#} términos juntos pasarían exactamente por cada muestra; el deslizador llega hasta {#} círculos. El número de círculos, K, es cuántos términos usa la cadena: los K mayores |cₙ|, que dibujan el contorno lo mejor posible con esa cantidad de círculos. El resto se deja fuera.",
"Average miss is the root mean square distance between the pencil and the outline at the {#} sample times, and worst miss the largest of those distances, both as a percentage of the larger of the outline's width and height. Sharp corners need the small, fast circles, so a square keeps rounded corners until the chain is long.":
  "El error medio es la distancia cuadrática media entre el lápiz y el contorno en los {#} instantes de muestra, y el peor error es la mayor de esas distancias, ambos como porcentaje del mayor entre el ancho y el alto del contorno. Las esquinas agudas necesitan los círculos pequeños y rápidos, así que un cuadrado conserva las esquinas redondeadas hasta que la cadena es larga.",
"The waves":
  "Las ondas",
"f(t) = Σₖ bₖ sin(kωt) square: bₖ = {#}/(πk), k odd sawtooth: bₖ = {#}(−{#})^(k+{#})/(πk) triangle: bₖ = {#}(−{#})^((k−{#})/{#})/(π²k²), k odd":
  "f(t) = Σₖ bₖ sin(kωt) cuadrada: bₖ = {#}/(πk), k impar diente de sierra: bₖ = {#}(−{#})^(k+{#})/(πk) triangular: bₖ = {#}(−{#})^((k−{#})/{#})/(π²k²), k impar",
"For a real signal only the height of the pencil matters, and the circles become the sine series. Each wave has height {#} (from −{#} to {#}). The square wave overshoots each jump by about {#}% of the jump however many terms you add (the Gibbs phenomenon, peak {#}), and the miss readouts are a percentage of the full height, {#}.":
  "Para una señal real solo importa la altura del lápiz, y los círculos se convierten en la serie de senos. Cada onda tiene altura {#} (de −{#} a {#}). La onda cuadrada se pasa en cada salto alrededor del {#}% del salto, sin importar cuántos términos sumes (el fenómeno de Gibbs, pico {#}), y los errores mostrados son un porcentaje de la altura total, {#}.",
"Imported pictures":
  "Imágenes importadas",
"The picture is scaled to at most {#} pixels on a side and turned into black and white at the cutoff, which starts at Otsu's threshold (the cutoff that best separates the two brightness groups). The demo keeps the largest connected shape and walks once around its outer edge. Holes and inner lines are skipped, because one pencil draws one loop. Simple, high contrast pictures work best: silhouettes, letters, logos. The picture stays on this computer.":
  "La imagen se reduce a lo sumo a {#} píxeles por lado y se pasa a blanco y negro en el corte, que empieza en el umbral de Otsu (el corte que mejor separa los dos grupos de brillo). La demostración conserva la figura conectada más grande y recorre una vez su borde exterior. Los huecos y las líneas interiores se omiten, porque un lápiz dibuja un solo lazo. Funcionan mejor las imágenes sencillas y de alto contraste: siluetas, letras, logotipos. La imagen se queda en esta computadora.",
"<span>Feedback</span>":
  "<span>Comentarios</span>",
"{n} circles redraw the outline.":
  "{n} círculos vuelven a dibujar el contorno.",
"Average miss {a} %, worst miss {b} %.":
  "Error medio {a} %, peor error {b} %.",
"{#} circles redraw the outline.":
  "{#} círculos vuelven a dibujar el contorno.",
"Average miss {#} %, worst miss {#} %.":
  "Error medio {#} %, peor error {#} %.",
"A five pointed star: ten corners. Its spectrum has big terms only at n = {#}, −{#}, {#}, −{#}, {#}, …, steps of five, because the star looks the same after a fifth of a turn.":
  "Una estrella de cinco puntas: diez esquinas. Su espectro tiene términos grandes solo en n = {#}, −{#}, {#}, −{#}, {#}, …, en pasos de cinco, porque la estrella se ve igual tras un quinto de vuelta.",
"A heart drawn by a smooth formula: a few circles already get close, because a smooth curve needs only slow circles.":
  "Un corazón dibujado con una fórmula suave: unos pocos círculos ya se acercan, porque una curva suave solo necesita círculos lentos.",
"The letter π: thin legs and square ends. Narrow parts need many circles before the pencil stops cutting across them.":
  "La letra π: patas delgadas y extremos rectos. Las partes estrechas necesitan muchos círculos antes de que el lápiz deje de cortarlas de través.",
"Draw one closed loop on the paper. The demo joins the end back to the start, samples {#} points along it and finds the circles. Press Draw your own again to clear it.":
  "Dibuja un lazo cerrado sobre el papel. La demostración une el final con el inicio, toma {#} puntos a lo largo de él y encuentra los círculos. Pulsa Dibuja el tuyo otra vez para borrarlo.",
"Nothing drawn yet":
  "Todavía no hay nada dibujado",
"A square wave from odd harmonics only: bₖ = {#}/(πk). Each circle is one sine term; the pencil height is their sum, plotted to the right. Watch the overshoot at each jump stay at about {#}%.":
  "Una onda cuadrada solo con armónicos impares: bₖ = {#}/(πk). Cada círculo es un término seno; la altura del lápiz es su suma, graficada a la derecha. Fíjate en cómo el exceso en cada salto se queda alrededor del {#}%.",
"Misses are a percentage of the full height of the wave, {#}. A jump in the wave always leaves a big worst miss, since the sum passes through the middle there.":
  "Los errores son un porcentaje de la altura total de la onda, {#}. Un salto en la onda siempre deja un peor error grande, porque la suma pasa por el medio ahí.",
"Sine terms in use":
  "Términos seno en uso",
"Bar height: size of each sine term, k = {#} to {#}. Colored bars are the terms in use.":
  "Altura de la barra: tamaño de cada término seno, k = {#} a {#}. Las barras de color son los términos en uso.",
"One period of the lowest circle every {s} s":
  "Un periodo del círculo más lento cada {s} s",
"One period of the lowest circle every {#} s":
  "Un periodo del círculo más lento cada {#} s",
"A sawtooth from every harmonic, alternating in sign: bₖ = {#}(−{#})^(k+{#})/(πk).":
  "Un diente de sierra con todos los armónicos, de signo alterno: bₖ = {#}(−{#})^(k+{#})/(πk).",
"{n} circles build a sawtooth wave from sine terms.":
  "{n} círculos forman una onda de diente de sierra con términos seno.",
"{#} circles build a sawtooth wave from sine terms.":
  "{#} círculos forman una onda de diente de sierra con términos seno.",
"A triangle wave: odd harmonics falling as {#}/k², so it converges much faster than the square wave and has no overshoot.":
  "Una onda triangular: armónicos impares que caen como {#}/k², así que converge mucho más rápido que la onda cuadrada y no tiene exceso.",
"{n} circles build a triangle wave from sine terms.":
  "{n} círculos forman una onda triangular con términos seno.",
"{#} circles build a triangle wave from sine terms.":
  "{#} círculos forman una onda triangular con términos seno.",
"<span>Use the biggest circles, not the slowest</span>":
  "<span>Usar los círculos más grandes, no los más lentos</span>",
"The demo samples the outline at {#} points equally spaced along its length and computes cₙ with the discrete Fourier transform, cₙ = ({#}/N) Σⱼ zⱼ e^(−{#}πinj/N), for n = −{#} to {#}. All {#} terms together would pass exactly through every sample; the slider stops at {#} circles. The number of circles, K, is how many terms the chain uses; the rest are left out. Use the biggest circles keeps the K largest |cₙ|; with it off the chain keeps the K slowest, |n| from {#} up, which is the textbook partial sum. The two choices keep different terms, so the drawing changes when you switch, until K is large enough that both follow the outline closely.":
  "La demostración muestrea el contorno en {#} puntos igualmente espaciados a lo largo de su longitud y calcula cₙ con la transformada discreta de Fourier, cₙ = ({#}/N) Σⱼ zⱼ e^(−{#}πinj/N), para n = −{#} a {#}. Los {#} términos juntos pasarían exactamente por cada muestra; el deslizador llega hasta {#} círculos. El número de círculos, K, es cuántos términos usa la cadena; el resto se deja fuera. Usar los círculos más grandes conserva los K mayores |cₙ|; sin esa opción la cadena conserva los K más lentos, |n| desde {#} en adelante, que es la suma parcial de los libros de texto. Las dos opciones conservan términos distintos, así que el dibujo cambia al cambiar de opción, hasta que K es lo bastante grande para que ambas sigan el contorno de cerca.",
"<span>Biggest circles first</span>":
  "<span>Primero los círculos más grandes</span>",
"The demo samples the outline at {#} points equally spaced along its length and computes cₙ with the discrete Fourier transform, cₙ = ({#}/N) Σⱼ zⱼ e^(−{#}πinj/N), for n = −{#} to {#}. All {#} terms together would pass exactly through every sample; the slider stops at {#} circles. Biggest circles first keeps the K largest |cₙ|; with it off the chain keeps the K slowest, |n| from {#} up, which is the textbook partial sum.":
  "La demostración toma {#} puntos igualmente espaciados a lo largo del contorno y calcula cₙ con la transformada discreta de Fourier, cₙ = ({#}/N) Σⱼ zⱼ e^(−{#}πinj/N), para n = −{#} a {#}. Con los {#} círculos el lápiz pasa exactamente por cada muestra. Primero los círculos más grandes conserva los K mayores |cₙ|; si lo desactivas, la cadena conserva los K más lentos, |n| desde {#} hacia arriba, que es la suma parcial del libro de texto."
});
