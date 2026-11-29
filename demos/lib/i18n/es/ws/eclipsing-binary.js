/* ws/eclipsing-binary in es: English key, translation (tools/i18n.cjs todo and merge; see demos/lib/i18n.md) */
VDI18N.add('es', 'ws/eclipsing-binary', {
"Time t (h)":
  "Tiempo t (h)",
"Brightness":
  "Brillo",
"Star {#} velocity v_1 (km/s)":
  "Velocidad de la estrella {#} v_1 (km/s)",
"Star {#} velocity v_2 (km/s)":
  "Velocidad de la estrella {#} v_2 (km/s)",
"Eclipsing Binary Stars | VirtualDemos":
  "Estrellas binarias eclipsantes | VirtualDemos",
"Eclipsing Binary Stars":
  "Estrellas binarias eclipsantes",
"Textbook: OpenStax <em>University Physics</em>, Vol. {#}, §§{#} and {#} (orbits and Kepler’s laws) and §{#} (center of mass), and Vol. {#}, §{#} (blackbody radiation and the Stefan–Boltzmann law). Access for free at https://openstax.org/details/books/university-physics-volume-{#}.":
  "Libro de texto: OpenStax <em>University Physics</em>, Vol. {#}, §§{#} y {#} (órbitas y leyes de Kepler) y §{#} (centro de masa), y Vol. {#}, §{#} (radiación de cuerpo negro y ley de Stefan–Boltzmann). Acceso gratuito en https://openstax.org/details/books/university-physics-volume-{#}.",
"<strong>Setups in the demo:</strong> Star and planet, with its own setups; Two stars, with “Sun and red dwarf”; “Twin stars”; “Hot star, cool giant”; “Partial eclipses”; “Eccentric pair”; and a Mystery system with its own button. This worksheet uses <strong>Two stars</strong>.":
  "<strong>Configuraciones en la demo:</strong> Estrella y planeta, con sus propias configuraciones; Dos estrellas, con “Sol y enana roja”; “Estrellas gemelas”; “Estrella caliente, gigante fría”; “Eclipses parciales”; “Par excéntrico”; y un Sistema misterioso con su propio botón. Esta hoja de trabajo usa <strong>Dos estrellas</strong>.",
"Two stars orbit their center of mass. The top view (or 3D) shows the orbit, what the telescope sees shows the two disks as they pass in front of each other, and below are the light curve and both stars’ radial velocities. Drag a star or either graph to move in time.":
  "Dos estrellas orbitan alrededor de su centro de masa. La vista superior (o 3D) muestra la órbita, Lo que ve el telescopio muestra los dos discos cuando pasan uno frente al otro, y abajo están la curva de luz y las velocidades radiales de ambas estrellas. Arrastra una estrella o cualquiera de las gráficas para moverte en el tiempo.",
"The light curve can show the full orbit, or zoom on the eclipse of star {#} (star {#} in front) or on the eclipse of star {#} (star {#} behind). Time is counted from the middle of the eclipse of star {#}.":
  "La curva de luz puede mostrar la órbita completa, o acercarse al eclipse de la estrella {#} (la estrella {#} delante) o al eclipse de la estrella {#} (la estrella {#} detrás). El tiempo se cuenta desde la mitad del eclipse de la estrella {#}.",
"The sliders set each star’s mass, radius and temperature, the pair’s velocity γ along our line of sight, and the orbit. Noise adds random scatter to every measurement.":
  "Los deslizadores fijan la masa, el radio y la temperatura de cada estrella, la velocidad γ del par a lo largo de nuestra línea de visión y la órbita. Ruido agrega dispersión aleatoria a cada medición.",
"The mystery system hides everything but star {#}’s temperature (as its spectrum would give it) and adds noise.":
  "El sistema misterioso oculta todo excepto la temperatura de la estrella {#} (como la daría su espectro) y agrega ruido.",
"Record reading stores the time at the cursor, the brightness and both stars’ velocities (with noise, the measurements nearest the cursor). Export to worksheet sends the readings to the data table below. Clear starts a new series, which goes into a new copy of the table.":
  "Registrar lectura guarda el tiempo en el cursor, el brillo y las velocidades de ambas estrellas (con ruido, las mediciones más cercanas al cursor). Exportar a la hoja envía las lecturas a la tabla de datos de abajo. Borrar empieza una serie nueva, que va a una copia nueva de la tabla.",
"The model: two spherical stars in a Kepler orbit, each with one temperature over its surface, in bolometric light (every wavelength counted), with the same limb darkening. Tidal stretching, reflected light, gravity darkening and light travel time are ignored.":
  "El modelo: dos estrellas esféricas en una órbita de Kepler, cada una con una sola temperatura en toda su superficie, en luz bolométrica (contando todas las longitudes de onda), con el mismo oscurecimiento del limbo. Se ignoran el estiramiento por mareas, la luz reflejada, el oscurecimiento gravitacional y el tiempo de viaje de la luz.",
"Weigh and measure two stars: find their masses from their velocities, their radii from the timing of the eclipses, and the second star’s temperature from the depth of an eclipse.":
  "Pesa y mide dos estrellas: encuentra sus masas a partir de sus velocidades, sus radios a partir de los tiempos de los eclipses y la temperatura de la segunda estrella a partir de la profundidad de un eclipse.",
"<strong>Velocities and masses.</strong> Both stars orbit the center of mass, so \\(M_1 v_1 = -M_2 v_2\\) for their velocities relative to it, and the velocity semi amplitudes obey \\(K_1/K_2 = M_2/M_1\\). The measured velocities also include the pair’s own velocity γ. For a circular orbit seen edge on (\\(i = 90°\\)), the stars’ relative speed is \\(v = K_1 + K_2 = 2\\pi a/P\\), and Kepler’s third law \\(G(M_1 + M_2)P^2 = 4\\pi^2 a^3\\) gives":
  "<strong>Velocidades y masas.</strong> Ambas estrellas orbitan alrededor del centro de masa, así que \\(M_1 v_1 = -M_2 v_2\\) para sus velocidades relativas a él, y las semiamplitudes de velocidad cumplen \\(K_1/K_2 = M_2/M_1\\). Las velocidades medidas también incluyen la velocidad propia γ del par. Para una órbita circular vista de canto (\\(i = 90°\\)), la rapidez relativa de las estrellas es \\(v = K_1 + K_2 = 2\\pi a/P\\), y la tercera ley de Kepler \\(G(M_1 + M_2)P^2 = 4\\pi^2 a^3\\) da",
"\\[M_1 + M_2 = \\frac{P(K_1 + K_2)^3}{2\\pi G}.\\]":
  "\\[M_1 + M_2 = \\frac{P(K_1 + K_2)^3}{2\\pi G}.\\]",
"If the orbit is tilted, the velocities give \\(M\\sin^3 i\\); eclipses happen only when \\(i\\) is close to {#}°, which is why eclipsing binaries give true masses.":
  "Si la órbita está inclinada, las velocidades dan \\(M\\sin^3 i\\); los eclipses solo ocurren cuando \\(i\\) está cerca de {#}°, por eso las binarias eclipsantes dan masas verdaderas.",
"<strong>Radii from the contacts.</strong> An eclipse has four contacts: first (the disks touch), second (the smaller disk is entirely in front of or behind the larger), third and fourth. For a central eclipse the smaller star crosses in a nearly straight line at the speed \\(v\\), so":
  "<strong>Radios a partir de los contactos.</strong> Un eclipse tiene cuatro contactos: primero (los discos se tocan), segundo (el disco menor está completamente delante o detrás del mayor), tercero y cuarto. Para un eclipse central, la estrella menor cruza en una línea casi recta con la rapidez \\(v\\), así que",
"\\[R_{\\text{large}} + R_{\\text{small}} = \\tfrac12 v\\,(t_4 - t_1),\\qquad R_{\\text{large}} - R_{\\text{small}} = \\tfrac12 v\\,(t_3 - t_2).\\]":
  "\\[R_{\\text{large}} + R_{\\text{small}} = \\tfrac12 v\\,(t_4 - t_1),\\qquad R_{\\text{large}} - R_{\\text{small}} = \\tfrac12 v\\,(t_3 - t_2).\\]",
"<strong>Light and temperature.</strong> A star’s luminosity is \\(L = 4\\pi R^2\\sigma T^4\\). When the smaller star is completely hidden (a total eclipse), the brightness left is the larger star’s share of the light, \\(f = L_1/(L_1 + L_2)\\). When equal areas are hidden, the eclipse depths are in the ratio of the surface brightnesses, \\(T^4\\).":
  "<strong>Luz y temperatura.</strong> La luminosidad de una estrella es \\(L = 4\\pi R^2\\sigma T^4\\). Cuando la estrella menor queda completamente oculta (un eclipse total), el brillo que queda es la parte de la luz de la estrella mayor, \\(f = L_1/(L_1 + L_2)\\). Cuando se ocultan áreas iguales, las profundidades de los eclipses están en la proporción de los brillos superficiales, \\(T^4\\).",
"\\[G = 6.674\\times10^{-11}\\ \\text{N m}^2/\\text{kg}^2,\\quad M_\\odot = 1.988\\times10^{30}\\ \\text{kg},\\quad R_\\odot = 6.957\\times10^{8}\\ \\text{m}.\\]":
  "\\[G = 6.674\\times10^{-11}\\ \\text{N m}^2/\\text{kg}^2,\\quad M_\\odot = 1.988\\times10^{30}\\ \\text{kg},\\quad R_\\odot = 6.957\\times10^{8}\\ \\text{m}.\\]",
"Star {#} swings by \\(K_1 = 45\\) km/s and star {#} by \\(K_2 = 150\\) km/s. Which star is heavier, and what is \\(M_2/M_1\\)?":
  "La estrella {#} oscila con \\(K_1 = 45\\) km/s y la estrella {#} con \\(K_2 = 150\\) km/s. ¿Qué estrella es más pesada, y cuánto vale \\(M_2/M_1\\)?",
"With \\(P = 1.665\\) days and those values of K, find \\(M_1 + M_2\\) in solar masses (assume \\(i = 90°\\)), then each mass.":
  "Con \\(P = 1.665\\) días y esos valores de K, encuentra \\(M_1 + M_2\\) en masas solares (supón \\(i = 90°\\)), y luego cada masa.",
"Two stars of equal size: one eclipse is {#} times deeper than the other. What is the ratio of their temperatures?":
  "Dos estrellas del mismo tamaño: un eclipse es {#} veces más profundo que el otro. ¿Cuál es el cociente de sus temperaturas?",
"In the “Sun and red dwarf” system, star {#} is like the Sun ({#} \\(R_\\odot\\), {#} K) and star {#} is a red dwarf ({#} \\(R_\\odot\\), {#} K). Once an orbit the red dwarf passes in front of the Sun; half an orbit later it is hidden behind the Sun. Which dip in the light will be deeper: the one with the red dwarf in front, the one with it hidden, or are they about the same? Explain your choice.":
  "En el sistema “Sol y enana roja”, la estrella {#} es como el Sol ({#} \\(R_\\odot\\), {#} K) y la estrella {#} es una enana roja ({#} \\(R_\\odot\\), {#} K). Una vez por órbita la enana roja pasa por delante del Sol; media órbita después queda oculta detrás del Sol. ¿Cuál descenso de la luz será más profundo: el de la enana roja al frente, el de la enana oculta, o son casi iguales? Explica tu elección.",
"Press <strong>Two stars</strong> at the top of the panel and leave <strong>Noise</strong> at {#}. Press <strong>Pause</strong>. To move in time, drag either chart, or click a chart and use the left and right arrow keys (Shift for bigger steps); the time is the <strong>Cursor: time from the eclipse of star {#}</strong> readout.":
  "Pulsa <strong>Dos estrellas</strong> arriba del panel y deja <strong>Ruido</strong> en {#}. Pulsa <strong>Pausa</strong>. Para moverte en el tiempo, arrastra cualquiera de las gráficas, o haz clic en una gráfica y usa las flechas izquierda y derecha (Mayús para pasos más grandes); el tiempo es la lectura <strong>Cursor: tiempo desde el eclipse de la estrella {#}</strong>.",
"<strong>Part {#}. Velocities.</strong> Press <strong>“Sun and red dwarf”</strong>. Record readings (<strong>Record reading</strong>) at twelve times spread evenly over one orbit, about \\(P/12\\) apart (the <strong>Period</strong> readout gives \\(P\\)), and also at the times of both stars’ largest velocities toward and away from us. Press <strong>Export to worksheet</strong>.":
  "<strong>Parte {#}. Velocidades.</strong> Pulsa <strong>“Sol y enana roja”</strong>. Registra lecturas (<strong>Registrar lectura</strong>) en doce momentos repartidos uniformemente a lo largo de una órbita, separados unos \\(P/12\\) (la lectura <strong>Periodo</strong> da \\(P\\)), y también en los momentos de máxima velocidad de ambas estrellas hacia nosotros y alejándose. Pulsa <strong>Exportar a la hoja</strong>.",
"<strong>Part {#}. Eclipses.</strong> Press <strong>Clear</strong>. Press <strong>Eclipse of star {#}</strong> above the light curve (star {#} passes in front of star {#}). Step through it with the arrow keys, watching the two disks in what the telescope sees, and record readings at the first, second, third and fourth contacts and at the middle. Do the same after pressing <strong>Eclipse of star {#}</strong> (star {#} passes behind star {#}). Export them; they go into a new copy of the table.":
  "<strong>Parte {#}. Eclipses.</strong> Pulsa <strong>Borrar</strong>. Pulsa <strong>Eclipse de la estrella {#}</strong> arriba de la curva de luz (la estrella {#} pasa por delante de la estrella {#}). Avanza paso a paso con las flechas, observando los dos discos en lo que ve el telescopio, y registra lecturas en el primer, segundo, tercer y cuarto contacto y en la mitad. Haz lo mismo después de pulsar <strong>Eclipse de la estrella {#}</strong> (la estrella {#} pasa por detrás de la estrella {#}). Expórtalas; van a una copia nueva de la tabla.",
"<strong>Readings.</strong> One copy of the table for each series.":
  "<strong>Lecturas.</strong> Una copia de la tabla para cada serie.",
"<span>B</span>Time \\(t\\) (h)":
  "<span>B</span>Tiempo \\(t\\) (h)",
"<span>C</span>Phase":
  "<span>C</span>Fase",
"<span>D</span>Brightness":
  "<span>D</span>Brillo",
"<span>E</span>Star {#} velocity \\(v_1\\) (km/s)":
  "<span>E</span>Velocidad de la estrella {#} \\(v_1\\) (km/s)",
"<span>F</span>Star {#} velocity \\(v_2\\) (km/s)":
  "<span>F</span>Velocidad de la estrella {#} \\(v_2\\) (km/s)",
"Time t (h), row {#}":
  "Tiempo t (h), fila {#}",
"Phase, row {#}":
  "Fase, fila {#}",
"Brightness, row {#}":
  "Brillo, fila {#}",
"Star {#} velocity v_1 (km/s), row {#}":
  "Velocidad de la estrella {#} v_1 (km/s), fila {#}",
"Star {#} velocity v_2 (km/s), row {#}":
  "Velocidad de la estrella {#} v_2 (km/s), fila {#}",
"Star {#} velocity v₁ (km/s)":
  "Velocidad de la estrella {#} v₁ (km/s)",
"Star {#} velocity v₂ (km/s)":
  "Velocidad de la estrella {#} v₂ (km/s)",
"Graph \\(v_1\\) and \\(v_2\\) (vertical) against t (horizontal) for Part {#}. Read the period, γ and both semi amplitudes \\(K_1\\) and \\(K_2\\).":
  "Grafica \\(v_1\\) y \\(v_2\\) (vertical) en función de t (horizontal) para la Parte {#}. Lee el periodo, γ y ambas semiamplitudes \\(K_1\\) y \\(K_2\\).",
"Find \\(M_1 + M_2\\), then \\(M_1\\) and \\(M_2\\).":
  "Encuentra \\(M_1 + M_2\\), y luego \\(M_1\\) y \\(M_2\\).",
"From Part {#}, find both radii from the contact times. Which eclipse is total and which is annular (the smaller star in front of the larger)?":
  "Con la Parte {#}, encuentra ambos radios a partir de los tiempos de contacto. ¿Qué eclipse es total y cuál es anular (la estrella menor delante de la mayor)?",
"Use the brightness at the middle of the total eclipse to find \\(L_2/L_1\\), then \\(T_2\\) from \\(T_1\\) and the radii.":
  "Usa el brillo a la mitad del eclipse total para encontrar \\(L_2/L_1\\), y luego \\(T_2\\) a partir de \\(T_1\\) y los radios.",
"Choose “Partial eclipses”. Why can’t you find both radii from its contact times alone?":
  "Elige “Eclipses parciales”. ¿Por qué no puedes encontrar ambos radios solo con sus tiempos de contacto?",
"Choose “Eccentric pair”. Why does the second eclipse not come half an orbit after the first, and why do the two eclipses last different times?":
  "Elige “Par excéntrico”. ¿Por qué el segundo eclipse no llega media órbita después del primero, y por qué los dos eclipses duran tiempos distintos?",
"Choose “Twin stars”. Why are both eclipses exactly half the light deep?":
  "Elige “Estrellas gemelas”. ¿Por qué ambos eclipses tienen una profundidad de exactamente la mitad de la luz?",
"The “Sun and red dwarf” again: the brightness at the middle of each eclipse in Part {#} decides Before the lab {#}. How deep was each dip, and which was deeper? Explain the difference from what is hidden in each eclipse and how bright each star’s surface is, and say whether it agrees with your temperatures.":
  "Otra vez el “Sol y la enana roja”: el brillo a la mitad de cada eclipse en la Parte {#} decide Antes del laboratorio {#}. ¿Qué tan profundo fue cada descenso, y cuál fue más profundo? Explica la diferencia a partir de lo que se oculta en cada eclipse y de qué tan brillante es la superficie de cada estrella, e indica si concuerda con tus temperaturas.",
"For courses that treat measurement uncertainty. This section is not counted in the {#} minutes; do it when your instructor assigns it.":
  "Para cursos que tratan la incertidumbre de medición. Esta sección no cuenta dentro de los {#} minutos; hazla cuando tu profesor la asigne.",
"For the “Sun and red dwarf”, compare your masses and radii with the slider values; the radii come out slightly large because the stars cross on a curved path, not a straight line, so say by how much.":
  "Para “Sol y enana roja”, compara tus masas y radios con los valores de los controles deslizantes; los radios salen un poco grandes porque las estrellas cruzan por una trayectoria curva, no por una recta, así que di por cuánto.",
"Prelab answers, the table copies with their graphs, K₁, K₂, γ and the period, both masses, both radii and \\(T_2\\) with their percent errors against the slider values, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data: every reading in this lab is simulated.":
  "Respuestas previas al laboratorio, las copias de la tabla con sus gráficas, K₁, K₂, γ y el periodo, ambas masas, ambos radios y \\(T_2\\) con sus errores porcentuales respecto a los valores de los controles deslizantes, y las respuestas a las preguntas (y de Incertidumbre, si se asigna). Identifica los datos simulados: todas las lecturas de este laboratorio son simuladas.",
"Velocity semi amplitude of star {#}":
  "Semiamplitud de velocidad de la estrella {#}",
"Luminosity of a star":
  "Luminosidad de una estrella",
"Luminosity of star {#}":
  "Luminosidad de la estrella {#}",
"Mass of a star":
  "Masa de una estrella",
"Mass of star {#}":
  "Masa de la estrella {#}",
"Mass of the Sun":
  "Masa del Sol",
"Orbital period":
  "Periodo orbital",
"Radius of a star":
  "Radio de una estrella",
"Radius of the larger star":
  "Radio de la estrella mayor",
"Radius of the Sun":
  "Radio del Sol",
"Radius of the smaller star":
  "Radio de la estrella menor",
"Surface temperature of a star":
  "Temperatura superficial de una estrella",
"Surface temperature of star {#}":
  "Temperatura superficial de la estrella {#}",
"Separation of the stars (semi major axis of the relative orbit)":
  "Separación de las estrellas (semieje mayor de la órbita relativa)",
"Brightness left in a total eclipse, as a share of the full brightness":
  "Brillo que queda en un eclipse total, como fracción del brillo completo",
"Inclination of the orbit ({#}° is edge on)":
  "Inclinación de la órbita ({#}° es de canto)",
"Stefan–Boltzmann constant":
  "Constante de Stefan–Boltzmann",
"{#}… × {#}⁻⁸ W/(m²·K⁴), exact":
  "{#}… × {#}⁻⁸ W/(m²·K⁴), exacta",
"Time from the middle of the eclipse of star {#}":
  "Tiempo desde la mitad del eclipse de la estrella {#}",
"Time of first contact":
  "Tiempo del primer contacto",
"Time of second contact":
  "Tiempo del segundo contacto",
"Time of third contact":
  "Tiempo del tercer contacto",
"Time of fourth contact":
  "Tiempo del cuarto contacto",
"Relative speed of the two stars":
  "Rapidez relativa de las dos estrellas",
"Line of sight velocity of star {#}":
  "Velocidad a lo largo de la línea de visión de la estrella {#}",
"Finding Exoplanets":
  "Encontrar exoplanetas",
"Compare the depths of the two eclipses. Which star’s surface is brighter, and does that agree with your temperatures?":
  "Compara las profundidades de los dos eclipses. ¿La superficie de qué estrella es más brillante, y concuerda eso con tus temperaturas?",
"<a>Virtual Physics Demos</a>":
  "<a>Demos virtuales de física</a>",
"From first to fourth contact an eclipse lasts {#} h, and from second to third {#} h. With \\(v = K_1 + K_2\\), find both radii in solar radii.":
  "Del primer al cuarto contacto un eclipse dura {#} h, y del segundo al tercero {#} h. Con \\(v = K_1 + K_2\\), encuentra ambos radios en radios solares.",
"In a total eclipse the brightness drops to {#} of its full value. Star {#} has \\(T_1 = 5772\\) K and \\(R_1 = 1.00\\ R_\\odot\\), star {#} \\(R_2 = 0.30\\ R_\\odot\\). Find \\(L_2/L_1\\) and \\(T_2\\).":
  "En un eclipse total el brillo baja a {#} de su valor completo. La estrella {#} tiene \\(T_1 = 5772\\) K y \\(R_1 = 1.00\\ R_\\odot\\), la estrella {#} \\(R_2 = 0.30\\ R_\\odot\\). Encuentra \\(L_2/L_1\\) y \\(T_2\\).",
"Use Two stars, without noise, for Parts {#} and {#}.":
  "Usa Dos estrellas, sin ruido, para las Partes {#} y {#}.",
"<strong>Part {#}. Velocities.</strong> Choose Sun and red dwarf. Record readings at about twelve times spread evenly over one orbit, including the times of both stars’ largest velocities toward and away from us. Send them to the worksheet.":
  "<strong>Parte {#}. Velocidades.</strong> Elige Sol y enana roja. Registra lecturas en unos doce momentos repartidos uniformemente a lo largo de una órbita, incluyendo los momentos de máxima velocidad de ambas estrellas hacia nosotros y alejándose. Envíalas a la hoja.",
"<strong>Part {#}. Eclipses.</strong> Clear the readings. Zoom on the eclipse of star {#}, when star {#} passes in front of it, and record readings at its first, second, third and fourth contacts and at its middle. Do the same for the eclipse of star {#}, when star {#} passes behind star {#}. Send them to the worksheet; they go into a new copy of the table.":
  "<strong>Parte {#}. Eclipses.</strong> Borra las lecturas. Acércate al eclipse de la estrella {#}, cuando la estrella {#} pasa por delante de ella, y registra lecturas en su primer, segundo, tercer y cuarto contacto y en su mitad. Haz lo mismo con el eclipse de la estrella {#}, cuando la estrella {#} pasa por detrás de la estrella {#}. Envíalas a la hoja; van a una copia nueva de la tabla.",
"<strong>Part {#}. A mystery binary.</strong> Clear the readings and make a mystery system. Repeat Parts {#} and {#} for it, sending each set of readings, before you reveal it.":
  "<strong>Parte {#}. Una binaria misteriosa.</strong> Borra las lecturas y crea un sistema misterioso. Repite para él las Partes {#} y {#}, enviando cada conjunto de lecturas, antes de revelarlo.",
"Graph \\(v_1\\) and \\(v_2\\) against t for Part {#}. Read the period, γ and both semi amplitudes \\(K_1\\) and \\(K_2\\).":
  "Grafica \\(v_1\\) y \\(v_2\\) en función de t para la Parte {#}. Lee el periodo, γ y ambas semiamplitudes \\(K_1\\) y \\(K_2\\).",
"Graph \\(v_2\\) against \\(v_1\\). Explain why the points lie on a straight line, and use its slope to find \\(M_1/M_2\\). Where does the line cross \\(v_1 = v_2\\), and what is that velocity?":
  "Grafica \\(v_2\\) en función de \\(v_1\\). Explica por qué los puntos quedan sobre una recta, y usa su pendiente para encontrar \\(M_1/M_2\\). ¿Dónde cruza la recta \\(v_1 = v_2\\), y qué velocidad es esa?",
"Do all of this for the mystery binary, then reveal it and find the percent error of each mass, radius and temperature.":
  "Haz todo esto para la binaria misteriosa, luego revélala y encuentra el error porcentual de cada masa, radio y temperatura.",
"For the Sun and red dwarf, compare your masses and radii with the slider values; the radii come out slightly large because the stars cross on a curved path, not a straight line, so say by how much. For the mystery binary, estimate how far each contact time could be off in the noise, and carry that into the radii; carry the scatter of the velocities into the masses.":
  "Para Sol y enana roja, compara tus masas y radios con los valores de los deslizadores; los radios salen un poco grandes porque las estrellas cruzan por una trayectoria curva, no por una recta, así que di por cuánto. Para la binaria misteriosa, estima cuánto podría desviarse cada tiempo de contacto por el ruido, y llévalo a los radios; lleva la dispersión de las velocidades a las masas.",
"Why do we get true masses, not just \\(M\\sin^3 i\\), from an eclipsing binary?":
  "¿Por qué obtenemos masas verdaderas, y no solo \\(M\\sin^3 i\\), de una binaria eclipsante?",
"Choose Hot star, cool giant. Which eclipse is deeper, and why, though the cool star is larger?":
  "Elige Estrella caliente, gigante fría. ¿Qué eclipse es más profundo, y por qué, aunque la estrella fría es más grande?",
"Most stars’ masses and radii that astronomers quote were measured this way. Why are eclipsing binaries so valuable for checking models of stars?":
  "La mayoría de las masas y radios estelares que citan los astrónomos se midieron así. ¿Por qué son tan valiosas las binarias eclipsantes para poner a prueba los modelos de estrellas?",
"Prelab answers, the table copies with their graphs, K₁, K₂, γ and the period, both masses, both radii and \\(T_2\\) for both systems with their percent errors, and answers to the questions. Identify simulated data: every reading in this lab is simulated.":
  "Respuestas previas al laboratorio, las copias de la tabla con sus gráficas, K₁, K₂, γ y el periodo, ambas masas, ambos radios y \\(T_2\\) para ambos sistemas con sus errores porcentuales, y las respuestas a las preguntas. Identifica los datos simulados: todas las lecturas de este laboratorio son simuladas.",
"Radius of star {#}":
  "Radio de la estrella {#}"
});
