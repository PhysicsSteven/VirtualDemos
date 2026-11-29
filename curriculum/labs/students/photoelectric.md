# Photoelectric Effect: Measuring Planck's Constant
Student laboratory · Modern Physics

Textbook: OpenStax *University Physics*, Vol. 3, §6.2. Access for free at https://openstax.org/details/books/university-physics-volume-3.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/photoelectric.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Blue on sodium"; "Red light, no luck"; "Brighter, not faster"; "Stopping voltage"; "UV on zinc"; "Measure h" (this one records six sodium points for you, so don't use it for your own data).

**Using the demo.**

- The apparatus opens in 3D: drag to turn it, scroll or pinch to zoom, double click to put it back; **Flat** shows the same bench as a drawing. The phototube is drawn 2.2 times its real size, with its plate turned toward you so you can see the electrons leave it. The knobs on the lamp, the monochromator and the supply work the same way in both views.
- Light of one wavelength, from 100 to 800 nm in 1 nm steps, falls on a clean metal plate in a vacuum tube. The mercury line buttons pick the five lines of a mercury lamp (365, 405, 436, 546 and 577 nm). Light power runs from 0 to 100 µW.
- The metals and their work functions are cesium 2.14 eV, potassium 2.30 eV, sodium 2.28 eV, calcium 2.87 eV, zinc 4.33 eV, copper 4.70 eV and platinum 5.65 eV. Most are Michaelson's preferred values for clean polycrystalline surfaces (J. Appl. Phys. 48, 4729, 1977); sodium and copper are the values in the HyperPhysics table. A work function depends on the crystal face and on how clean the surface is, so tables differ: Table 6.1 in the textbook lists sodium 2.46 eV, zinc 4.31 eV and platinum 6.35 eV.
- The collector voltage $$V$$ runs from −6 to +4 V in 0.01 V steps; a negative voltage pushes electrons back towards the plate. The picoammeter reads to 0.01 nA below 10 nA (0.1 nA up to 100 nA), so near the stopping voltage it reads to 0.01 nA. One absorbed photon in a thousand frees an electron.
- The current falls in a straight line from its full value at $$V = 0$$ to zero at the stopping voltage. This simple shape is the model's choice; real tubes give a rounder curve, but the stopping voltage means the same thing.
- **Record V₀** saves the collector voltage you have set, as a positive stopping voltage, with the wavelength, frequency, metal, power and the meter reading. Lower the voltage until the meter just reads 0.00 nA first: it warns you if the current had not reached zero. **Export to worksheet** sends the points to the Data table below; **Clear points** starts a new series, which goes into a new copy of the table.
- Untick **Theory line and answers** (in the Layers fold) to hide the model's $$K_\mathrm{max}$$, $$V_0$$, threshold wavelength and fitted $$h$$ while you measure. The work function readout stays visible.

</details>

## Goal

Measure the stopping voltage of photoelectrons at several frequencies of light, and find Planck's constant and the work function of two metals from the slope and intercept.

## Background

Einstein's photon picture (§6.2): light of frequency $$f$$ arrives in photons of energy $$hf$$. A photon absorbed at the surface of a metal gives all its energy to one electron, which needs at least the work function $$\phi$$ to escape. The fastest electrons leave with

$$K_\mathrm{max} = hf - \phi .$$

A negative collector voltage makes the electrons climb a potential hill. The current stops when even the fastest cannot climb it, at the stopping voltage $$V_0$$ where $$eV_0 = K_\mathrm{max}$$, so

$$V_0 = \frac{h}{e}\,f - \frac{\phi}{e}.$$

A graph of $$V_0$$ against $$f$$ is a straight line with slope $$h/e$$ and intercept $$-\phi/e$$. No electrons leave at all below the threshold frequency $$f_0 = \phi/h$$, however bright the light. Brighter light sends more photons per second, so it raises the current but not $$V_0$$.

## Before the lab

1. Find the frequency and the photon energy (in eV) of light of wavelength 405 nm.
2. Predict the stopping voltage for cesium ($$\phi = 2.14$$ eV) at 405 nm.
3. Find the threshold wavelength for cesium and for zinc ($$\phi = 4.33$$ eV).
4. The 405 nm light on cesium is turned up from 10 µW to 100 µW. What happens to the number of photons per second and to the current at $$V = 0$$? Does the stopping voltage rise about tenfold, rise a little, stay the same or fall?

## Safety

None for the virtual apparatus. A real mercury lamp gives off ultraviolet light: never look into it, and keep its shield in place.

## Procedure

Untick **Theory line and answers** (in the Layers fold) before you start. Every stopping voltage is found the same way: click the **Collector voltage V** readout and type a voltage close to it (press Enter), then click the slider and use the arrow keys (0.01 V a step) until the **Current I** readout just reads 0.00 nA, and press **Record V₀**.

**Threshold.** Pick Sodium in the Metal buttons and leave Collector voltage V at 0. Move the **Wavelength λ** slider (arrow keys give 1 nm steps) to find the longest wavelength, to the nearest nanometer, at which Current I is above 0.00 nA. Then set a wavelength 20 nm longer and drag **Light power** to 100 µW: does any current flow? Write your findings in the answer boxes below Analysis 1.

**Cesium.** Pick Cesium and set Light power to 40 µW. At 250 nm, 300 nm (click the Wavelength λ readout and type the value) and each of the five mercury lines (the buttons under Mercury lines), find and record the stopping voltage. Press Export to worksheet when the seven points are in.

**Zinc.** Press Clear points and pick Zinc. Do the same at 150, 175, 200, 225, 250 and 275 nm. Press Export to worksheet; this run goes into a new copy of the table.

**Brightness.** Press Clear points, pick Cesium and the 405 nm mercury line, and record the stopping voltage at Light power 10, 40 and 100 µW. For each power also set Collector voltage V to 0 and write the Current I reading in the answer box under Question 2 (the table has no column for it). Press Export to worksheet; this run goes into a third copy of the table.

## Data

| Reading | Metal | Wavelength $$\lambda$$ (nm) | Frequency $$f$$ (10¹⁴ Hz) | Stopping voltage $$V_0$$ (V) | Meter at $$V_0$$ (nA) |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

## Analysis

1. What threshold wavelength did you find for sodium, and what threshold frequency does it give? Compare with $$\phi/h$$ for sodium ($$\phi = 2.28$$ eV). What happened at full power beyond the threshold?
2. Graph $$V_0$$ (vertical) against $$f$$ (horizontal) for cesium, from the first copy of the table. From the slope find Planck's constant $$h$$, and from the intercept the work function $$\phi$$ in eV.
3. Do the same for zinc (second copy). Do the two metals give the same slope? Should they?

## Uncertainty

Each stopping voltage lies between the last voltage that gave a current and the first that gave none, 0.01 V apart. Estimate how this step limits the uncertainty of each $$V_0$$, and compare it with the scatter of your points about the line (the residuals). How does it limit your $$h$$?

## Questions

1. Millikan set out in 1916 to disprove Einstein's equation and ended up measuring $$h$$ from it to within 0.5%. Why was the result so convincing?
2. In the brightness run, how did the current at $$V = 0$$ and the stopping voltage depend on the power, and which of your answers to Before the lab 4 held up? What would a classical wave picture of light predict, and why does the photon picture give what you saw instead?

## What to hand in

Prelab answers, the threshold, the table copies with their graphs and fits, $$h$$ and both work functions with uncertainties, the brightness comparison, and answers to the questions. Identify simulated data.
