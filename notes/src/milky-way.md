---
title: The Milky Way and Galaxy Rotation Curves
level: Astronomy (galaxies and dark matter; OpenStax Astronomy 2e chapters 25 and 26); majors astronomy (circular orbits, Doppler shift)
time: 25 to 35 minutes for the first part, 15 to 25 for the second
---
The demo has two parts, switched under **Part** in the sidebar: **Our galaxy, the Milky Way** (Shapley's clusters, Two populations, Galactic year and Spiral arms; Q1 to Q9) and **Rotation curves and dark matter** (the mass model, the measured curves, the Doppler view and the solar system for contrast; Q10 to Q16). The second part was the separate demo Galaxy Rotation Curves until December 2026. The Galactic year view's **Weigh the Milky Way from its rotation curve** button opens the second part on the Milky Way setup.

## What students should come away with

**Our galaxy, the Milky Way**

- We see the Milky Way from inside its dusty disk, so counting stars along the disk (Herschel) puts us in the middle of whatever we can see. The globular clusters sit above and below the dust, and their swarm is centered far away toward Sagittarius: the Sun is about 26,000 light years from the center (Shapley, 1918).
- A distance from a standard candle, d = √(L/b), is only as good as the luminosity you assume and the dust you correct for. Shapley had the right idea and a wrong ruler, so his Galaxy came out about twice too big.
- The Galaxy has two populations: metal poor globular clusters in a big round halo (old, made first from nearly pristine gas) and metal rich stars and clusters in the disk and bulge (younger, made from gas earlier stars had enriched).
- The Sun goes around in about 220 million years, the galactic year, and its orbit weighs the mass inside it: M = v²r/G, the same as Kepler's M = a³/P².
- Stars all orbit at nearly the same speed, so a spiral arm made of the same stars would wind up in a few hundred million years. Real arms are a density wave, a traffic jam that stars drive through, lit by young blue stars that die before they leave it.

**Rotation curves and dark matter**

- For a circular orbit, v² = GM(<r)/r. Measuring v at radius r weighs the mass inside r, M(<r) = v²r/G.
- With nearly all the mass in the middle, as in the solar system, v ∝ r^(−1/2). A galaxy's visible stars and gas predict a similar fall beyond a few disk scale lengths.
- Measured rotation curves stay nearly flat far out. A flat curve means M(<r) keeps growing in proportion to r, well beyond where the light runs out: a halo of dark matter whose density falls roughly as 1/r².
- Speeds are measured with Doppler shifts of spectral lines; the 21 cm line of neutral hydrogen traces gas far beyond the stars.

## Before class

**Our galaxy, the Milky Way**

Students should know the inverse square law for brightness (b = L/d²), that dust dims and reddens light, the idea of a standard candle, and Kepler's third law in the form M = a³/P² (a in AU, P in years, M in solar masses). The demo has four views. **Shapley's clusters**: 157 real globular clusters (Harris 1996, 2010 edition) on a map of the Galaxy seen from above or edge on, measured brightest first from their RR Lyrae stars, with the median center of the swarm and a sky map in galactic coordinates. **Two populations**: the clusters seen from the side, colored by metal share [Fe/H], with a histogram you can split. **Galactic year**: the Sun and a second star orbiting, with the measured rotation curve (Eilers et al. 2019) and a Kepler ghost. **Spiral arms**: a disk of simulated stars and gas where the arms are either the same stars or a density wave. The galaxy drawn behind the clusters and the stars in the arms view are simulated; the clusters are real.

**Rotation curves and dark matter**

Students should know the circular orbit speed v = √(GM/r) and the Doppler shift Δλ/λ = v/c. The canvas shows the galaxy (**Face on**, or **Edge on, Doppler**) on the left and the rotation curve on the right. Pick a radius with the **Radius r** slider, the dashed ring or the vertical line on the plot. Round handles on each component's curve change its mass and size; on the canvas, H toggles the halo and V the view. Turn on **Projector**.

## Running it in class

**Our galaxy, the Milky Way**

1. **Herschel's fog.** With the dust fog on, the stars we can see in the disk look the same in every direction. Turn it off: the clusters were above and below the dust all along.
2. **Where is the center?** Press Play and watch the clusters come in, brightest first. Stop at 20 and at the end (Q1, Q2).
3. **Shapley's ruler** (Q3). Then turn Correct for dust back on and set L to 50 L☉.
4. **Old means metal poor.** Read the counts and the median heights and distances on each side of the split (Q4).
5. **The Sun's lap** and **A star 40,000 ly out** (Q5, Q6). **Half the distance, same speed** (Q7).
6. **Arms that wind up**, then **Traffic jam** and **Riding with the arms** (Q8, Q9).

**Rotation curves and dark matter**

7. **Solar system (Kepler).** Drag the radius from Mercury out to Neptune. The speed falls from 47.7 to 5.4 km/s, yet every planet gives M(<r) = 1.0000 M_sun. Ask Q10 before moving on.
8. **Visible matter only.** Stars and gas of a Milky Way like galaxy. Their curve peaks near 5 kpc at about 180 km/s and falls to 116 km/s at 20 kpc; the measured circles stay between 200 and 230 km/s. Let the class say what that means.
9. **Add a dark matter halo.** The halo's own speed levels off, and the total runs flat through the data. At 20 kpc the readout says 69% of v² is the halo. Press H on the canvas to toggle it and watch the curve drop back.
10. **Milky Way.** The Sun's orbit at 8.2 kpc: 231 km/s, 218 Myr per orbit, 1.02 × 10¹¹ M_sun inside (Q12). Slide out to 20 or 25 kpc and read how the visible fraction of the mass shrinks (Q16).
11. **Measure with Doppler.** The edge on view puts a slit along the disk: one side blueshifted, the other redshifted. At 12 kpc the outer edge of the 21 cm line is shifted by 1062 kHz, which gives 224 km/s. Switch the **Spectral line** to **Hα 656.28 nm**: at 12 kpc there is no emission, because the demo's Hα gas ends at 10.4 kpc (Q15).
12. **NGC 3198.** The galaxy whose flat 21 cm curve made the case for dark halos. Disk and gas alone fall to 71 km/s at 30 kpc; the data stay near 150 km/s.

## Questions

**Q1.** Select NGC 104 (47 Tuc). Its RR Lyrae stars look 4.46 × 10⁻¹⁷ times as bright as the Sun does from 1 AU, and the dust in front of it has E(B−V) = 0.04. Assume each RR Lyrae star gives out 50 times the Sun's light. How far away is the cluster, before and after you correct for the dust? Compare with the catalog's 4.5 kpc.

**Q2.** In the Where is the center? setup, how many of the first 20 clusters lie in the half of the sky toward Sagittarius, and how far is the center of their swarm? After all 141, how many lie on that side and how far is the center? Why does the center move out as fainter clusters come in, and why does it end a little short of the modern 26,673 ly?

**Q3.** In Shapley's ruler, the dust correction is off and L = 80 L☉. Where does the center of the swarm land? Find it also with only one of the two mistakes (dust off with L = 50 L☉, then dust on with L = 80 L☉). Which mistake mattered more?

**Q4.** In Old means metal poor (split at [Fe/H] = −0.8), how many clusters are metal rich and how many metal poor, and what are each group's median height above the disk and median distance from the center? What does this say about which formed first?

**Q5.** The Sun is 8.178 kpc from the center and moves at 229 km/s. How long is the galactic year, and how many times has the Sun gone around since it formed 4.57 billion years ago?

**Q6.** The book's star is 40,000 ly from the center and moves at 230 km/s. Find its period, its orbit's size in AU, and the mass inside its orbit from M = a³/P². Compare with the mass inside the Sun's orbit. What does it mean that the outer orbit holds more?

**Q7.** In Half the distance, same speed, how do the two stars' laps compare? With the ghost on, how fast would a star at 40,000 ly move if all the mass were inside the Sun's orbit? What does the flat measured curve say?

**Q8.** In Arms that wind up, what is the pitch of the arms at the Sun after 500 million years and after 2 billion years? Real spiral arms are open, pitched 10° to 20°. What does that rule out?

**Q9.** In Traffic jam (pattern speed 25 km/s/kpc), where is corotation, and how often does the Sun meet an arm? In Riding with the arms (28 km/s/kpc), the Sun meets an arm much less often. Why? Why are the arms lined with young blue stars but not with old red ones?

**Q10.** Predict: in a galaxy the stars and gas are spread out, but most of the light comes from within about 10 kpc of the center. If that visible matter were all there is, how should the orbital speed at 20 kpc compare with the speed at 5 kpc? Sketch the curve you expect, then press **Visible matter only**.

**Q11.** Mercury orbits at 0.387 AU and Neptune at 30.07 AU. What fraction of Mercury's speed (47.9 km/s) is Neptune's? Check with **Solar system (Kepler)**.

**Q12.** The Sun orbits the center of the Milky Way at about 230 km/s, 8.2 kpc out. Find the orbital period in millions of years and the mass inside the Sun's orbit. Use G = 4.30 × 10⁻⁶ kpc (km/s)²/M_sun and 1 kpc/(km/s) = 978 Myr.

**Q13.** The measured Milky Way curve gives about 209 km/s at 20 kpc. How much mass must lie inside 20 kpc? The visible mass inside 20 kpc in the model is 5.6 × 10¹⁰ M_sun. How many times more mass is needed than we can see? Check against the readouts in the **Milky Way** preset at r = 20 kpc.

**Q14.** Explain why a flat rotation curve (v the same at every large r) requires M(<r) ∝ r. What does this say about how the density of the extra matter falls with r? Why does the halo in **Add a dark matter halo** have a density that falls as 1/r² far out?

**Q15.** At 12 kpc in **Measure with Doppler** the gas moves at 224 km/s along our line of sight. How big is the shift of the 21 cm line, whose frequency is 1420.41 MHz? How big would the shift of Hα (656.28 nm) be, if there were Hα emission there? Check with the **Spectral line** buttons, and explain what the demo shows for Hα at 12 kpc. Why do radio astronomers use 21 cm to trace the outer parts of galaxies?

**Q16.** In the **Milky Way** preset, read the **Dark matter share of v²** at r = 3, 8.2 and 20 kpc. Does dark matter matter more in the inner or the outer galaxy? Why could astronomers measuring only the bright inner parts of galaxies miss it?

## Common misconceptions

**Our galaxy, the Milky Way**

- **"The Sun is at the center of the Galaxy, since the Milky Way looks the same all around the sky."** Dust limits how far we see along the disk to a few thousand light years; the Galaxy is ten times bigger.
- **"Spiral arms are made of a fixed set of stars that turn with the galaxy."** They would wind up within a few galactic years. Stars pass through the arms.
- **"Arms have far more stars than the space between."** In the old stars they are only modestly denser; they stand out because the young, bright, short lived stars are made there.
- **"Stars far from the center orbit more slowly, like planets."** The measured rotation curve is nearly flat: the mass keeps growing outward, most of it unseen.

**Rotation curves and dark matter**

- **"Stars in a galaxy orbit like the planets, slower farther out."** Only if the mass were concentrated at the center; measured speeds stay nearly flat.
- **"A flat rotation curve means the galaxy turns like a solid wheel."** A wheel has v ∝ r. With a flat curve the period grows in proportion to r, so the disk shears.
- **"Dark matter must be in the disk with the stars."** The model's halo is a sphere much larger than the disk, dominant where the light runs out.
- **"M = v²r/G is exact for any galaxy."** Only for spherical mass; for a flat disk it reads up to 35% high.

## Physics behind the demo

**Our galaxy, the Milky Way**

- **Clusters.** Harris (1996, 2010 edition): galactic l, b, distance from the Sun, [Fe/H] and E(B−V). Positions use R₀ = 8.178 kpc (GRAVITY 2019). The RR Lyrae luminosity is the catalog's M_V(HB) = 0.16[Fe/H] + 0.84, about 48 L☉ at [Fe/H] = −1.5; the student chooses an assumed L (50 L☉ is the book's value). A_V = 3.1 E(B−V). Clusters with E(B−V) > 1.5 count as found only in infrared. The swarm's center is the median of each coordinate. The survey order is brightest first, as seen through the dust.
- **Orbits.** Circular, t = 2πr/v; M = v²r/G = a³/P² (the two agree to 10⁻⁹). Rotation curve v = 229 − 1.7(R − 8.122) km/s from 5 to 25 kpc (Eilers et al. 2019); the ghost is v₀√(R₀/r).
- **Arms.** Stars on circles with v = 229 km/s × r/√(r² + 1 kpc²). Material arms start at 18° pitch and shear as tan i = 1/(1/tan i₀ + r t |dΩ/dr|). The density wave is a kinematic sketch: the pattern turns rigidly at Ω_p and each star slows by 1 + J g(θ) in an arm (g = 1 at its middle); it is not a self gravitating solution (Lin and Shu 1964). Corotation is where Ω(r) = Ω_p.

**Rotation curves and dark matter**

- Circular orbits in the midplane; components add as v² = v_b² + v_d² + v_g² + v_h², since their potentials add.
- Bulge: Hernquist sphere, v² = GMr/(r + a)². Disks: infinitely thin exponentials (Freeman 1970), v² = 2GMy²[I₀(y)K₀(y) − I₁(y)K₁(y)]/R_d, y = R/2R_d; real neutral hydrogen is flatter than exponential. Gas mass includes helium.
- Halo: pseudo isothermal, ρ = ρ₀/(1 + r²/r_c²), or NFW, ρ = ρ_s/[(r/r_s)(1 + r/r_s)²].
- Measured points are approximate: the Milky Way circles are the linear fit of Eilers et al. (2019), v = 229 − 1.7(R − 8.122) km/s from 5 to 25 kpc; NGC 3198 points are rounded from Begeman (1989), good to about ±10 km/s. The Milky Way model was fitted to these for the demo.
- Edge on view: each sightline collects gas at many radii, so the line spreads toward zero; its outer edge (the tangent point) gives v(r). 21 cm gas reaches the plot edge, Hα gas four stellar scale lengths (10.4 kpc). Shifts: Δλ/λ = v/c, 10 km/s line width, recession removed.
- The drawn galaxy illustrates the model; bulge stars are drawn on circles, though real ones move on random orbits.

## Going further

**Rotation curves and dark matter**

- Homework: show that the pseudo isothermal halo gives v → √(4πGρ₀) r_c far out (186 km/s in **Add a dark matter halo**).
