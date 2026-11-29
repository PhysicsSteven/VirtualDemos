# Measuring a Cepheid on CCD Images
Student laboratory · Astronomy

Textbook: OpenStax *University Physics*, Vol. 3, §11.6 (the distance ladder behind the Hubble law). Access for free at https://openstax.org/details/books/university-physics-volume-3.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/distance-ladder.html?ws=cepheid-photometry&setup=phot)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "1 Parallax"; "Spectroscopic parallax"; "Main sequence fitting"; "2 Cepheids"; "Cepheid photometry"; "3 Type Ia"; "4 Hubble's law"; "Whole ladder". This worksheet uses **Cepheid photometry**.

**Using the demo.**

- Cepheid photometry shows one simulated CCD image per night of a Cepheid variable in the Large Magellanic Cloud, with three comparison stars of known V magnitude: S1 (13.85), S2 (14.62) and S3 (15.10). The Cepheid chips choose which of five Cepheids is in the field; the night slider and the Previous night and Next night buttons step through the nights.
- Two apertures sit on the image: one on the Cepheid and one on a comparison star. Drag either to another star; dropped, it centers itself on the star's light. The aperture radius slider sets the size of both.
- Each aperture adds up the counts of the pixels inside it and takes away the sky, measured as the median of a ring 3 to 8 px outside the aperture. The readouts give both net counts, the instrumental difference, the Cepheid's V, its uncertainty from the photon counts, the raw instrumental magnitude, and the night's seeing and sky.
- Record reading stores the night, its time, the comparison star, both net counts and the results. The light curve under the image draws your readings as you take them. Export to worksheet sends readings from several nights to the first data table below and readings at several aperture sizes on one night to the second. Clear starts a new series, which goes into a new copy of the table.
- The model: the images are simulated. Each star is a Gaussian blur of the night's seeing (2.2 to 4.0 px wide at half maximum) on a flat sky, dimmed by the night's thin cloud (transparency 60 to 100%), with photon noise and 5 electrons of read noise. No other star lies within 14 px of the Cepheid or a comparison star.

</details>

## Goal

Measure a Cepheid's brightness night by night from CCD images, build its light curve, find its period and mean magnitude, and use the Leavitt law to find the distance to the Large Magellanic Cloud.

## Background

**Differential photometry.** A CCD counts the light of each star. Clouds and seeing change from night to night, but they dim or blur every star in the image by the same factor, so the ratio of the Cepheid's counts $$N_V$$ to a comparison star's counts $$N_C$$ does not depend on them. With the comparison star's magnitude $$V_C$$ known,

$$V = V_C + \Delta m,\qquad \Delta m = -2.5\log_{10}\frac{N_V}{N_C}.$$

**Photon noise.** Counting $$N$$ photons has a random scatter of $$\sqrt{N}$$. With the sky and the read noise, the variance of a net count is $$\sigma^2 = N + n_{\text{pix}}(\text{sky} + 5^2)$$, and the uncertainty in a magnitude is about $$1.0857\,\sigma/N$$.

**Cepheids.** A Cepheid pulsates with a fixed period, a few days to months. Leavitt found that the longer the period, the more luminous the star. As this demo calibrates it (Benedict et al. 2007, from Hubble Space Telescope parallaxes of Milky Way Cepheids),

$$M_V = -2.43\,(\log_{10}P - 1) - 4.05,$$

with P in days. The mean apparent magnitude and $$M_V$$ give the distance modulus $$m - M = 5\log_{10}(d/10\ \text{pc})$$.

## Before the lab

1. On one night the Cepheid gives 5200 net counts and S1 ($$V = 13.85$$) gives 10 400. Find the Cepheid's V.
2. The next night thin cloud lets through only 70% of the light. What happens to $$N_V$$, $$N_C$$, $$\Delta m$$ and V?
3. A Cepheid has a period of 11.4 days and a mean V of 14.30. Find $$M_V$$, the distance modulus and the distance in kpc.
4. A light curve is sampled once a night for 26 nights. About how many cycles of an 11 day Cepheid does that cover? Could a 0.9 day period be told apart from it with once a night sampling? (Think about what you would see.)
5. Part 2 measures one night's images through apertures from 2 to 9 px in radius. Which radius do you expect to give the Cepheid's V the smallest uncertainty $$\sigma_V$$: the smallest, one in between, or the largest, which takes in the most starlight? Do you expect V itself to change with the radius? Say why.

## Safety

No hazards in the virtual lab.

## Procedure

**Part 1. The light curve.** Press the **"Cepheid photometry"** setup. It opens on Cepheid **C3**, night 1 of 39, with the comparison aperture on S1 and the **Aperture radius** at 6 px (check the readouts). Press **Record reading**, then **Next night**, and repeat until you have recorded every night from 1 to 26. Press **Export to worksheet**.

**Part 2. The aperture size.** Press **Clear**. With the comparison aperture still on S1, set the **Night** slider to 5. Record a reading at each whole aperture radius from 2 to 9 px (2, 3, 4, 5, 6, 7, 8 and 9 px, set with the **Aperture radius** slider). Export the readings; they fill the second table.

## Data

**The Cepheid, night by night.**

| Reading | Night | Time $$t$$ (d) | Comparison star | $$V_C$$ of the comparison | Cepheid net counts $$N_V$$ | Comparison net counts $$N_C$$ | $$\Delta m$$ | Cepheid $$V$$ | Uncertainty $$\sigma_V$$ | Raw instrumental magnitude | Seeing (px) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |

**One night, several apertures.**

| Reading | Aperture radius (px) | Cepheid net counts $$N_V$$ | Comparison net counts $$N_C$$ | $$\Delta m$$ | Cepheid $$V$$ | Uncertainty $$\sigma_V$$ |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

## Analysis

1. Graph V (vertical) against t (horizontal) for Part 1 (put brighter, smaller V, upward if your graph allows, or note that it is upside down). Describe the shape of one cycle: is the rise as fast as the fall?
2. Find the period two ways: from the times of two maxima several cycles apart, divided by the number of cycles, and from a sine fit to V against t ($$P = 1/f$$). Which do you trust more, and why?
3. Find the mean V as the average of the fitted curve over one cycle (the sine fit's C), and from the brightest and faintest V.
4. Use the Leavitt law to find $$M_V$$, then the distance modulus and the distance to the Large Magellanic Cloud. Compare with the measured 49.6 kpc (Pietrzyński et al. 2019).
5. From Part 2, graph $$\sigma_V$$ (vertical) against the aperture radius (horizontal). Which radius gives the smallest uncertainty? Does V itself change with the radius?

## Questions

1. A comparison star that is itself slightly variable would do what to the light curve?
2. How did your choice in Before the lab 5 compare with Part 2? Use the variance $$\sigma^2 = N + n_{\text{pix}}(\text{sky} + 5^2)$$ from Photon noise to explain where the best radius falls, and explain what V itself did as the radius grew.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

Compare the scatter of your V points about the fitted curve with the uncertainties $$\sigma_V$$ the demo gives. Remember that real Cepheids of one period also differ by about 0.1 mag in $$M_V$$, the width of the instability strip, so one Cepheid gives the distance only to about 5%.

Give the period and the mean V from the sine fit with their uncertainties, and say whether the two periods from Analysis 2 agree within them.

## What to hand in

Prelab answers, the table copies with their graphs and fits, the period and mean V, the distance to the Large Magellanic Cloud, the comparison of the aperture sizes, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data: the CCD images and the Cepheid's light curve are simulated.
