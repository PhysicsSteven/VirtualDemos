# Star Colors and Temperatures
Student worksheet · Astro 2203

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/blackbody.html?ws=intro-blackbody)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Human skin"; "Light bulb"; "Sun"; "Betelgeuse"; "Rigel"; "Cosmic background".

**Using the demo.**

- The chart shows the spectrum of an ideal glowing object, a **blackbody**: how much light it gives off at each wavelength. The shaded band is visible light, from violet at 380 nm to red at 750 nm.
- Change the temperature by dragging the peak of the curve or with the temperature slider (300 K to 50,000 K). The star setups also set the star's radius, in units of the Sun's radius.
- The picture under the chart shows the glowing object in the color your eye would see, its light spread by a prism onto a screen, and a radiometer reading the light from each square meter. 3D shows it as a glowing ball you can turn (drag, or two fingers on a phone); Flat shows the same as a flat picture. The readouts give the wavelength of the peak, the spectral class and color of a star at that temperature, the light given off by each square meter of surface, the share of it that is visible light, and, for a star, its luminosity (its total light output) compared with the Sun's.
- Pin this curve keeps a curve on the chart so you can compare it with the next one.
- Real stars are close to blackbodies, with dark absorption lines on top. The temperature of a star here is its surface temperature.
- Record reading stores the temperature and the readouts. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.

</details>

## Goal

Find out how a star's temperature sets its color and how much light each square meter of its surface gives off.

## Background

**Everything glows.** Every object gives off light because of its temperature. Cool objects, like you, glow in the infrared, which your eyes cannot see. Hotter objects glow red, then white, then blue white. Stars are hot balls of gas whose light is close to that of an ideal glowing object, a **blackbody**. Temperatures are measured in kelvins (K): 0 K is absolute zero, and the Sun's surface is about 5800 K.

**Wien's law: color.** The wavelength where a blackbody is brightest, its **peak wavelength**, is inversely proportional to its temperature. Twice as hot means a peak at half the wavelength. In numbers, peak wavelength × temperature is always about 2,900,000 nm·K. Hot stars peak in the blue or ultraviolet and look blue white; cool stars peak in the red or infrared and look orange or red.

**The Stefan and Boltzmann law: brightness.** The light given off by each square meter of surface goes as the temperature to the fourth power. Twice as hot means 2 × 2 × 2 × 2 = 16 times as much light from each square meter. A star's total light output, its **luminosity**, also depends on how much surface it has.

**Spectral classes.** Astronomers sort stars by temperature into the classes O, B, A, F, G, K and M, from hottest to coolest. The Sun is a G star.

## Before the lab

1. Star X is twice as hot as star Y. Which has the shorter peak wavelength, and by what factor? Which looks bluer?
2. How many times more light does each square meter of star X give off than each square meter of star Y?
3. If one star is four times as hot as another, by what factor does the light from each square meter change? (Multiply 4 by itself four times.)
4. Betelgeuse (3600 K) looks red and Rigel (12,100 K) looks blue white. Which gives off more red light at 700 nm from each square meter: Betelgeuse, Rigel, or about the same from both? Why do you think so?

## Safety

No hazards in the virtual lab.

## Procedure

**Part 1. Three stars.** Under Glowing objects, press "Betelgeuse", then press Record reading. Do the same for Sun and for Rigel. Press Export to worksheet, then Clear. (The table's Light from each square meter column is the readout Flux from the surface σT⁴.)

**Two stars on one graph.** Press "Betelgeuse" again and press Pin this curve (under Compare), then press "Rigel". Above the graph, press Log beside B so that both curves show, and compare them at 700 nm, the red end of the visible band: which star's curve is higher there, and at longer wavelengths? Write it in your answer to Question 5. Then press Linear beside B and Clear pins.

**Part 2. Four times hotter.** Drag the Temperature T slider until the value beside it reads 3000 K (click the slider and use the arrow keys for the last few steps), then press Record reading. Do the same at 12,000 K. Press Export to worksheet.

## Data

| Reading | Temperature T (K) | Peak wavelength (nm) | Light from each square meter (W/m²) | Visible share (%) | Spectral class | Traditional color |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

## Analysis

1. For each of your readings, multiply the peak wavelength by the temperature. Is the product the same every time? Compare with the 2,900,000 nm·K of the Background.
2. In Part 2 the temperature went up four times. Divide the peak wavelength at 3000 K by the one at 12,000 K. Is the peak four times shorter at the higher temperature, as Wien's law says?
3. In Part 2, divide the light from each square meter at 12,000 K by that at 3000 K. Compare with your answer to Before the lab 3.
4. Rigel is about 2.1 times as hot as the Sun (12,100 K ÷ 5772 K). Predict how many times more light each square meter of Rigel gives off, then check it: divide Rigel's light from each square meter by the Sun's, from your Part 1 table.
5. List your three stars with their colors and spectral classes. Which of them peaks in visible light, and which outside it? Where is each one's peak: ultraviolet (shorter than 380 nm), visible (380 to 750 nm) or infrared (longer than 750 nm)?
6. The Sun's peak is in the green part of the spectrum, yet the Sun looks white from space. Use its visible share and the shape of its curve to explain why the Sun does not look green.

## Questions

1. Betelgeuse is cooler than the Sun, so each square meter gives off less light, yet Betelgeuse is about 90,000 times more luminous than the Sun. It is 760 times wider than the Sun. The luminosity compared with the Sun is (radius ratio)² × (temperature ratio)⁴. Use the "Betelgeuse" and "Sun" temperatures from your Part 1 table to check the 90,000.
2. If you see a red star and a blue star that have the same size, which is more luminous? Why?
3. Your body is at about 305 K. Use Wien's law to estimate your peak wavelength, in micrometers (1 µm = 1000 nm). Why can a thermal camera see you in the dark?
4. Astronomers measure the temperatures of stars without ever touching them. Describe how, using what you learned here.
5. Which star's curve was higher at 700 nm, and does that match your answer to Before the lab 4? Using Wien's law and the Stefan and Boltzmann law from the Background, explain how the hotter star can give off more red light than the red star from each square meter and still look blue white.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The demo computes an ideal blackbody, so a repeated reading gives exactly the same numbers. Real stars have dark absorption lines, and the light from their surface is not quite a blackbody's. Would a star's measured color still give a good estimate of its temperature? Explain briefly.

## What to hand in

Prelab answers, the two table copies, the answers to the analysis section and to the questions (and to Uncertainty, if assigned). Identify simulated data.
