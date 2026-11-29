# Spinning Up a Pulsar
Student laboratory · Astronomy

Textbook: OpenStax *Astronomy 2e*, §23.4 (pulsars and the discovery of neutron stars). Access for free at https://openstax.org/details/books/astronomy-2e. The physics behind it: OpenStax *University Physics*, Vol. 1, §11.3 (conservation of angular momentum) and §10.4 (moment of inertia), and Vol. 3, §10.1 (nuclear sizes and densities). Access for free at https://openstax.org/details/books/university-physics-volume-1 and https://openstax.org/details/books/university-physics-volume-3.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/neutron-stars.html?ws=pulsar-spin)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** Collapse, with "A core 2,000 km in radius turning once a day"; "1,000 km, once every 12 hours"; "If the Sun collapsed"; "Heaviest neutron star known". Lighthouse, with "Bell's first pulsar: one pulse a turn"; "Both beams cross us: two pulses"; "The beams miss us". Spin down, with "The Crab pulsar"; "The Vela pulsar"; "Bell's first pulsar, slowing".

**Using the demo.**

- The three buttons above the picture switch modes: **Collapse** (a spinning star's core shrinks to a neutron star), **Lighthouse** (the beams sweep past us, and the graph below shows the pulses a radio telescope records) and **Spin down** (a real pulsar slowing over thousands of years).
- **Play** runs the stage; the time scale is written at the top of the picture. Drag the picture to turn the view. Click a slider's readout (the number beside its name) to type an exact value.
- The readouts list what the demo works out. **Blind** (in the Lab section) hides the answers, so you can work them out first.
- **Record reading** stores the setup and the readouts of the mode you are in. **Export to worksheet** sends the readings to the table for that mode below; **Clear** starts a new series.
- The model: the core keeps its spin and its magnetic field lines as it shrinks, with its shape unchanged. The pulse timing is exact for beams of the set width around each magnetic pole. The slowing uses the standard model for a spinning magnet in empty space, with the moment of inertia astronomers assume, and real periods and slowing rates from the ATNF Pulsar Catalogue. The star's look and the beams' shape are schematic.

</details>

## Goal

Follow a dying star's core as it collapses into a neutron star: find how fast it ends up spinning, how strong its magnetic field and how dense it becomes, then see why we see it as a pulsar, or don't, and how it slows down.

## Background

**A city sized nucleus.** When the iron core of a heavy star collapses, its electrons are crushed into its protons, and what is left is a ball of neutrons about 20 km across, holding more than the Sun's mass: a **neutron star**. Its average density is

$$\rho = \frac{M}{\tfrac43\pi R^3},$$

about the density of an atomic nucleus, $$2.7\times10^{17}$$ kg/m³. Neutrons resist being packed any tighter, the way electrons do in a white dwarf, and that holds the star up.

**Spin up.** Every star's core turns, slowly. As it shrinks it keeps its spin (its angular momentum), like a skater pulling in her arms: it turns faster. If its radius shrinks by a factor $$f = R_0/R$$, it turns $$f^2$$ times faster, so the time for one turn, the **spin period**, goes down by $$f^2$$:

$$P = \frac{P_0}{f^2}.$$

The same squeeze packs the star's magnetic field lines together, so the field grows by the same factor: $$B = B_0 f^2$$. A point on the equator moves at $$v = 2\pi R/P$$.

**The lighthouse.** A neutron star's magnetic poles are tilted from its spin axis, as the Earth's are. Charged particles stream out along the field and send radio beams from both magnetic poles. As the star spins, the beams sweep around the sky like a lighthouse's. Each time a beam sweeps across the Earth, a radio telescope sees a pulse. Such a star is a **pulsar**, and the time between its pulses is set by its spin.

**Slowing down.** A pulsar's spinning magnet loses energy to the radiation and particles it sends out, so it slows. The rate at which its period grows, $$\dot P$$ (seconds per second), is tiny but measurable. The energy it loses each second is what lights up the gas around young pulsars, such as the Crab Nebula. The Sun gives off $$L_\odot = 3.83\times10^{26}$$ W.

$$M_\odot = 1.99\times10^{30}\ \text{kg},\qquad 1\ \text{day} = 86{,}400\ \text{s},\qquad 1\ \text{yr} = 3.156\times10^{7}\ \text{s}.$$

## Before the lab

1. A neutron star has $$2.0\ M_\odot$$ and a radius of 12 km. Find its density. How does it compare with an atomic nucleus, and with a white dwarf such as Sirius B ($$2.4\times10^{9}$$ kg/m³)?
2. A star's core of radius 2,000 km turns once a day. It collapses to a neutron star of radius 10 km. By what factor does it shrink? What is its new spin period, in seconds?
3. The Crab pulsar spins about 30 times a second and has a radius of about 10 km. What is its spin period, and how fast does its equator move?
4. A neutron star spins 30 times a second and sends out two strong radio beams, one from each magnetic pole. Will a radio telescope on Earth always see pulses from it? If it does, how many pulses will it see each turn? Write your answer and one sentence of reasoning before you open the demo.

## Safety

No hazards in the virtual lab.

## Procedure

**Part 1. Collapse.** The demo opens in **Collapse** with the setup **"A core 2,000 km in radius turning once a day"**: a core of 1.4 $$M_\odot$$ with a field of 1,000 T, shrinking to 10 km. The slider **Collapse so far** says how far it has gone. Click its readout and type 0, then press **Record reading**. Do the same at 20, 40, 60, 80 and 100%. Then press the setup **"1,000 km, once every 12 hours"**, set **Collapse so far** to 100 the same way and press **Record reading**. That makes seven readings. Press **Export to worksheet**: they go into Table 1. Press **Play** on either setup to watch a collapse.

**Part 2. Lighthouse.** Press **Clear**. Switch to **Lighthouse**. Press the setup **"Bell's first pulsar: one pulse a turn"**, press **Play**, and watch the beams sweep past the Earth and the pulses on the graph below. Press **Record reading**. Do the same for **"Both beams cross us: two pulses"** and **"The beams miss us"**. Then, with **"The beams miss us"** still chosen, click the readout beside **Our line of sight ζ (from the spin axis)**, type 25 and press **Record reading**. That makes four readings. Press **Export to worksheet**: they go into Table 2. Count the pulses you saw in each turn of each setup and write the counts down.

**Part 3. Spin down.** Press **Clear**. Switch to **Spin down**. Press **"The Crab pulsar"**, **"The Vela pulsar"** and **"Bell's first pulsar, slowing"** in turn, and press **Record reading** after each: each opens at the pulsar's age today. That makes three readings. Press **Export to worksheet**: they go into Table 3. Then press **"The Crab pulsar"** again and **Play** to watch it slow over the next tens of thousands of years.

## Data

**Table 1. Collapse.** Six stages of the 2,000 km core, then the 1,000 km core at the end. Type $$f^2$$ yourself.

| Reading | Radius R (km) | Shrink factor f | Spin period P (s) | Magnetic field B (T) | Density (kg/m³) | f² |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

**Table 2. Lighthouse.** One reading for each setup; the last with the line of sight moved to 25°.

| Reading | Setup | Magnetic tilt α (°) | Line of sight ζ (°) | Spin period P (s) | Pulses each turn | Pulse width (° of a turn) |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

**Table 3. Spin down.** Three real pulsars, today.

| Reading | Setup | Age (yr) | Spin period P (s) | Slowing Ṗ (s/s) | Energy lost (W) | Energy lost (L☉) |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

## Analysis

1. For the first six readings in Table 1, multiply each spin period by $$f^2$$. What do you get every time, and what is it? Do the same for the magnetic field, dividing by $$f^2$$.
2. At the end of the collapse (reading 6), compare the spin period with your answer to Before the lab 2. How many times stronger than the Earth's field (about $$5\times10^{-5}$$ T) is the neutron star's field?
3. Compare the density at the end of the collapse with Before the lab 1 and with an atomic nucleus. Why is it different from your answer to Before the lab 1? (Look at the mass and radius.)
4. Reading 7 is a core half as big, turning twice as fast. Find its shrink factor and its spin period by hand, and check them against the table.
5. From Table 3, by how many seconds does the Crab pulsar's period grow in one year? (Multiply $$\dot P$$ by the seconds in a year.) How many Suns' worth of power does it lose?

## Questions

1. Press **"Heaviest neutron star known"** in **Collapse** and set **Collapse so far** to 100. What are its mass, radius and density? About $$3\ M_\odot$$ is thought to be the most a neutron star can hold. What happens to a core heavier than that?
2. A white dwarf has a radius of about 5,800 km. How fast would its equator move if it spun 30 times a second, like the Crab? Compare with the speed of light, $$300{,}000$$ km/s. How does this show that pulsars must be neutron stars, not white dwarfs?
3. The Crab Nebula still glows brightly about a thousand years after its supernova. Use Table 3 to explain where the energy comes from.
4. Look back at your prediction in Before the lab 4. How many pulses each turn did the three setups in Part 2 give, and what changed when you moved the line of sight in the last reading? Explain why one neutron star can be seen as a pulsar from one place and not at all from another, and say whether every neutron star is a pulsar to us.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The demo, like the pulsar catalog, assumes a neutron star of radius 10 km. Measured radii are closer to 12 km. Its moment of inertia, which sets the energy lost, goes as the radius squared for the same mass. By how many percent would the Crab's energy loss go up if its radius were 12 km instead of 10?

## What to hand in

Answers to Before the lab, the three tables, the pulse counts you wrote down in Part 2, and your answers to Analysis and Questions (and to Uncertainty, if assigned). Identify simulated data: every reading in this lab comes from the demo's model, and the pulsar periods and slowing rates in Part 3 are real measurements from the ATNF Pulsar Catalogue.
