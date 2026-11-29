# Speed of Sound
Student laboratory · Acoustics

Textbook: OpenStax *University Physics*, Vol. 1, §§17.2 and 17.4. Access for free at https://openstax.org/details/books/university-physics-volume-1.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/resonators.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo** (the Presets chips)**:** "Resonance tube, find c"; "Open vs closed pipe"; "Pluck at the middle"; "Guitar string"; "Bottle, blow across it"; "Fill the bottle". This handout uses "Resonance tube, find c", which the demo opens on: the **Pipes** view with **Resonance tube** chosen, 512 Hz, a 3.2 cm tube, Q = 30 and 20 °C.

**Using the demo.**

- The picture is a 1 m tube standing in water with a source over its open top. The pressure and the air displacement are drawn in the air column, and the level plot beside it shows the sound level against the water position: your swept trace and, unless Blind is on, the computed response and the true resonance positions. Captured readings are marked on the scale. With **Sound** on you hear a tone at f whose loudness follows the computed pressure in the tube, so it swells at each resonance.
- Controls on the card under the picture: **Source frequency f**, 250 to 1000 Hz in 1 Hz steps, with tuning fork chips at 256, 320, 384, 440 and 512 Hz; **Water surface below the top**, 2 to 98 cm in 1 mm steps (drag the water surface on the picture, or use the up and down arrows, Shift for 1 cm); **Tube inner diameter**, 2.0 to 6.0 cm; **Tube quality factor Q**, 10 to 80; and **Air temperature**, −10 to 40 °C in 0.5 °C steps.
- Readouts: **Speed of sound c** and the wavelength at the note under Air; under Resonance tube, the **Level in the tube** in dB, the **Nearest resonance** (its k and position), the **End correction 0.61a** and the **Spacing λ/2**.
- **Record reading** (or Enter on the picture) stores the frequency, the water position as read on the scale, the temperature, the diameter and the seed, and numbers the reading k from the top at that frequency; k and L can be edited in the table, which also shows the spacing to the reading with the next lower k. The plot below the table is L against (2k − 1)/4f with a least squares line, and the fit readouts give c from the spacings, the slope c, the intercept −ΔL and ΔL/a, with their standard errors.
- **Export to worksheet** sends f, k, the read L, the spacing and x = (2k − 1)/4f in milliseconds to the Data table's f, k, Captured/read L, Spacing and x columns; the bracket columns are yours to fill. **Export CSV** saves every column, including x = (2k − 1)/4f in milliseconds. The **Reading seed** (press **New** for another) fixes the reading scatter.
- **Blind** hides the computed response, the true resonance positions, the nearest resonance, the spacing λ/2 and the expected c and ΔL under the fit, and leaves the level, the trace, the readings and the fit.

**What the demo models.**

- Dry air: $$c = 331.3\sqrt{1 + \frac{t_{\rm C}}{273.15}}\ \text{m/s},$$ the ideal gas result $$\sqrt{\gamma RT/M}$$ with $$\gamma = 1.400$$ and $$M = 28.96$$ g/mol, which gives 331.3 m/s at 0 °C and 343.2 m/s at 20 °C. Humidity raises c slightly and is left out.
- One dimensional plane waves in a rigid tube. The water surface is rigid, and the open end reflects as if the tube were $$\Delta L = 0.6133a$$ longer (unflanged end, Levine and Schwinger 1948, valid for $$ka \ll 1$$), so the resonances are at $$L_k + \Delta L = (2k - 1)\frac{\lambda}{4},$$ successive ones $$\lambda/2$$ apart. For the 3.2 cm tube $$\Delta L = 0.98$$ cm.
- The level is the pressure amplitude at the water, with the source fixing the pressure at the effective open end: $$\frac{1}{\left\lvert\cos\!\left(\tilde k\,(L + \Delta L)\right)\right\rvert},\qquad \tilde k = \frac{2\pi f}{c}\left(1 - \frac{i}{2Q}\right),$$ with one quality factor Q for every resonance, a stand in for wall and radiation losses (real tubes have Q of tens). Its peaks sit about $$(L + \Delta L)/4Q^2$$ above the resonance positions, at most 0.25 mm at Q = 30 in a 1 m tube.
- The readings are simulated. Record reading stores the water position you chose, never the true resonance, plus a small error that stands for reading the meniscus: Gaussian like scatter with $$\sigma = 1.5\ \text{mm}$$, fixed by the seed, so a class sharing a seed gets the same numbers for the same positions.

</details>

## Goal

Measure the speed of sound by finding the lengths at which an air column resonates. Use the same data to estimate the open end correction.

## Background

Water closes the bottom of the tube. At the water surface, air displacement is nearly zero. At the open top, pressure variation is nearly zero. The shortest resonating column is about a quarter wavelength long. Each next resonance adds half a wavelength.

The pressure node sits slightly beyond the open end, so

$$L_k+\Delta L=\frac{(2k-1)\lambda}{4},\qquad \lambda=\frac{c}{f}.$$

Here $$k = 1$$ is the first resonance, and $$\Delta L$$ is the end correction. Neighboring resonances therefore give

$$c=2f(L_{k+1}-L_k).$$

We can also fit all the measurements at once:

$$L_k=c\left(\frac{2k-1}{4f}\right)-\Delta L.$$

The graph's slope is $$c$$ and its intercept is $$-\Delta L$$.

## Before the lab

1. Why are successive resonances half a wavelength apart rather than a quarter wavelength apart?
2. Which is a displacement node: the water surface or the open end?
3. Why does using the spacing remove the need to know the end correction first?
4. On a hot day the air in the tube is at 30 °C instead of 20 °C, and the source is the same 512 Hz. Make a guess before you measure: does the first resonance sit higher in the tube (a shorter air column), lower (a longer one), or in the same place? Say what you based it on.

## Safety

With real equipment, secure the glass tube and adjust the water slowly. Keep water away from electrical equipment. Use a comfortable sound level; loud sound is not needed to locate a resonance.

## Procedure

**Find resonances.** Record air temperature, tube inner diameter and the source frequency. Start with a short air column and lower the water slowly.

1. Find the first loud maximum at the first source frequency. Approach it from each direction and record a short interval that brackets the loudest position. Do this bracketing for that one resonance only.
2. Record the midpoint as your chosen length. Continue downward and find the next resonances, each as a single reading at its loudest position (no bracket).
3. Number them from the top. If you skip one, keep its order number in mind rather than calling the next peak the second.
4. Use a second source frequency without changing temperature or tube diameter.
5. Repeat two of the resonances at a second temperature, and compare how the peak width changes when the damping is changed.

**Using the virtual apparatus.** Choose **"Resonance tube, find c"**; it already has 20 °C, diameter 3.2 cm and 512 Hz. Under Instrument, write down the **Reading seed** and tick **Blind: hide the computed response, the true resonances and the expected values**. Clear the readings.

1. Move **Water surface below the top** (drag the water on the picture, or the up and down arrow keys in 1 mm steps) and watch **Level in the tube** under Resonance tube. Approaching the first maximum at 512 Hz from above, note where the level is highest; then do the same from below. Those two positions are the lower and upper brackets; leave the bracket columns blank for every other reading.
2. Set the water at the midpoint of the first resonance (at the loudest position for the others) and press **Record reading**: it stores the length as read on the scale, with a small simulated meniscus error, and numbers the reading $$k$$. Correct the editable $$k$$ column if you skipped a resonance.
3. At the end of the 512 Hz readings press **Export to worksheet**, then **Clear**. Set **Source frequency f** to 640 Hz and repeat, as a second copy.
4. Return to 512 Hz, set **Air temperature** to 30 °C, record the first two resonances and send them as a third copy. Before you record the first one, find where **Level in the tube** is highest, as in step 1, and write that water position in your answer to Question 2, with the loudest position you found at 20 °C in step 1.
5. Back at 20 °C and 512 Hz, set **Tube quality factor Q** to 15 and find the two water positions on each side of the first resonance where Level in the tube is 3 dB below its peak; repeat at Q = 60. Write the four positions below the table.

Use the swept level trace as a visual guide if sound is unavailable.

## Data

| $$f$$ (Hz) | Resonance $$k$$ | Lower bracket $$L$$ (cm) | Upper bracket $$L$$ (cm) | Captured/read $$L$$ (cm) | Spacing (cm) | $$x$$ (ms) |
|---|---|---|---|---|---|---|
| | 1 | | | | | |
| | 2 | | | | | |
| | 3 | | | | | |
| | | | | | | |

Here $$x = (2k - 1)/(4f)$$. Record temperature, tube diameter and seed above the table. Use a separate copy when temperature changes.

## Analysis

1. Calculate $$c$$ from each neighboring spacing. If you skipped an order, divide by the number of order steps between the two readings.
2. Plot $$L$$ against $$x = (2k - 1)/(4f)$$ for each frequency at 20 °C. Fit a line and find $$c$$ and $$\Delta L$$. With $$L$$ in centimeters and $$x$$ in milliseconds the slope is in cm/ms, and 1 cm/ms = 10 m/s.
3. Compare $$\Delta L$$ with $$0.6133a$$, where $$a$$ is the tube's inner radius.
4. Compare your speed with the dry air prediction after finishing the measurement:

   $$c=331.3\sqrt{1+\frac{t_{\rm C}}{273.15}}\ \mathrm{m/s}.$$

5. Describe how the width of the resonance changed with Q.

## Questions

1. How would mislabeling a skipped resonance affect your result?
2. Which way did the first resonance move between 20 °C and 30 °C, and by how much? Does the spacing of your 30 °C copy change in the same direction? Check this against Before the lab 4, and explain the move from how the speed of sound depends on temperature.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

Report $$c$$ and $$\Delta L$$ from your fits with their standard errors, and give the mean and standard error of your spacing values. Say whether $$\Delta L$$ agrees with $$0.6133a$$ and your speed with the dry air prediction within their uncertainties, and whether your 30 °C spacing agrees with the expected change given the reading scatter. Use your first bracket and the scatter of the fit to estimate uncertainty. Include the source frequency and temperature uncertainties if available. A common error in the scale's zero cancels from spacing, but changes the fitted end correction. This is one reason the end correction is often less precise than the speed. Discuss whether broad resonance peaks made the center hard to locate.

## What to hand in

Prelab answers, the data table and CSV, spacing calculations, the fitted graph and residuals, $$c$$ and $$\Delta L$$, the temperature and damping comparison, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data and give the seed.
