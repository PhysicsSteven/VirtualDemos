---
title: Resolution and Star Images
level: Intro physics and astronomy (wave optics: circular apertures and the Rayleigh criterion; telescopes: aberrations, the Strehl ratio, seeing and adaptive optics)
time: 15 to 30 minutes for each view
---
## What students should come away with

- Light through a round hole does not make a point: it makes the Airy pattern, a bright central disk with faint rings. The first dark ring is at sin θ = 1.22 λ/D, so a larger hole or a shorter wavelength makes a smaller disk.
- Two point sources make two overlapping Airy patterns. By Rayleigh's criterion they are just resolved when the center of one falls on the first dark ring of the other: θ_min = 1.22 λ/D. The intensity midway between them then dips to about 73.5% of the peaks.
- Every optical instrument has this limit: the pupil of the eye, a telescope's mirror, a camera lens. Bigger apertures resolve finer detail.
- The 1.22 is not a fudge factor: it is the first zero of the Bessel function J₁, 3.8317, divided by π.
- Close to the hole the far field pattern has not formed yet. Seen from a point on the screen, the hole holds N_F = D²/4λL Fresnel zones; neighboring zones nearly cancel, so the center of the pattern is bright for an odd number of zones and dark for an even number. Far away (N_F ≪ 1) the Airy pattern returns.
- The shadow of a small round disk has a bright spot at its center, as bright as the beam itself: the Poisson (or Arago) spot, the observation that settled the wave theory of light in 1818.
- Even a perfect telescope blurs a star into an Airy disk, 1.22 λ/D across to its first dark ring. Anything more is an aberration (or the air), and the Strehl ratio, the star's peak brightness compared with a perfect telescope's, measures how much. A Strehl ratio of 0.8 or more counts as diffraction limited.
- Each aberration has its own fingerprint and its own fix. Out of focus: a ring with a dark center, fixed by focusing. Spherical aberration: no focus is sharp and the star differs inside and outside focus, fixed by a parabola. Coma: a comet that grows with the angle from the center of the view, fixed by a corrector. Astigmatism: lines that turn by 90° through focus, fixed by removing the stress. Color: each color sharp at its own focus, fixed by an achromat.
- Spherical aberration falls steeply with the focal ratio (as 1/N³), so a slow sphere can be good enough and a fast telescope must be a parabola. Coma grows as θ/N², so fast parabolas are sharp only near the center of the view.
- Hubble's 1990 mirror was about 2.2 µm too flat at the edge: spherical aberration, which no focus could fix. Corrective optics with the opposite error fixed it in 1993.
- On the ground, moving air limits a telescope to about λ/r₀, where r₀ (about 10 cm on an average night) is the size of the air's smooth patches. A bigger telescope does not see finer detail through the air; adaptive optics does, best in the infrared, where r₀ is larger.

## Before class

Students should know single slit diffraction (sin θ = mλ/a for the dark fringes). The demo has two views, switched at the top of the sidebar. The first, **Light through a hole**, has eight setups: **Laser through a pinhole** (a screen at distance L, positions in mm), **Two point sources** (an iris in front of a lens, angles in µrad), **Headlights and the eye**, **Hubble and two stars**, **Camera lens** (positions on the sensor in µm), **Mystery pinhole**, and two near field setups, **Near the hole: Fresnel zones** and **A disk: the Poisson spot**. The graph under the picture is the intensity along the line through the sources; the orange cursor reads position and intensity anywhere on it.

The second view, **A star through a telescope**, has twelve setups: **Through moving air** (it opens there, paused), **Perfect telescope**, **Out of focus**, **Spherical mirror**, **Star off center: coma**, **Pinched mirror: astigmatism**, **Single lens: color**, **Achromatic lens**, **Hubble in 1990**, **Hubble fixed (1993)**, **Adaptive optics** and **Mystery telescope**. The left side of the picture is the telescope seen from the side, with the rays near the camera magnified; the right side is the computed star image, and the graph under it is the brightness along a line through the star, with a perfect telescope's for comparison. **Star test** shows the star a little inside and outside the focus.

## Running it in class

Light through a hole:

1. **Laser through a pinhole.** Ask Q1. 632.8 nm, 200 µm, 2.00 m: the first dark ring is 7.72 mm from the center. Tick **Bring out the faint rings** to see the rings, which are only 1.75% as bright as the center. Change D and λ.
2. **Two point sources.** Ask Q2. With a 5 mm iris at 550 nm the limit is 134 µrad; start at 160 µrad (resolved), then close the gap or the iris until the two merge. Tick **Show each source alone** to see each pattern as a dashed curve: at the limit one peak sits on the other's zero.
3. **Headlights and the eye.** Ask Q3. Move the car away: with a 3.00 mm pupil the headlights merge at 5.81 km. Open the pupil to 8 mm (night) and they stay separate to 15.5 km.
4. **Hubble and two stars.** Ask Q4. 2.40 m mirror, 550 nm: 2.80 × 10⁻⁷ rad, so stars at 2.48 million ly must be 0.69 ly apart.
5. **Camera lens.** Ask Q5. Step from f/4 to f/22 and watch the two points blur together as the Airy disk grows (2.44 λN: 5.4 µm at f/4, 29.5 µm at f/22).
6. **Near the hole: Fresnel zones.** Ask Q6. A 2.00 mm hole with the screen 0.50 m away holds 3.16 zones and the center is 3.75 times as bright as the beam. Press **Move the screen**: the center goes dark at 0.790 m (two zones) and reaches 4.00 times the beam at 1.580 m (one zone), while the inset shows the zones in the hole.
7. **A disk: the Poisson spot.** Ask Q7 before showing it. The center of the shadow is as bright as the open beam; zoom to 4× to see the spot and its first dark ring.

A star through a telescope (press it under View):

8. **Perfect telescope.** Ask Q8. A 200 mm parabola at f/8 in 550 nm light: the Airy disk, Strehl ratio 1, half light diameter 0.596″.
9. **Out of focus.** Ask Q9, then move the focus back to 0.
10. **Spherical mirror.** Ask Q10. At f/6 the best Strehl ratio is 0.243; at f/12 it is 0.964. Mask the edge of the aperture to see the blur shrink, then switch the mirror to a parabola.
11. **Star off center: coma.** Ask Q11. Move the star from 0′ to 20′ and watch the comet grow; add the corrector.
12. **Pinched mirror: astigmatism.** Turn on the star test: the line turns by 90° from inside to outside the focus.
13. **Single lens: color**, then **Achromatic lens.** Ask Q12. Step through the filters and find each color's best focus.
14. **Hubble in 1990** and **Hubble fixed (1993).** Ask Q13. Bring out faint light to see the 1990 halo.
15. **Through moving air.** Ask Q14. Let the air move, then take a long exposure.
16. **Adaptive optics.** Ask Q15. Switch it off and on, then change to green light.
17. **Mystery telescope.** Let students (or the class by vote) test, name the cause and fix it. Each New mystery picks a cause at random.

## Questions

**Q1.** A 632.8 nm laser lights a pinhole 200 µm across. How far from the center of a screen 2.00 m away is the first dark ring? What happens to it if the pinhole is made smaller?

**Q2.** Two point sources are seen through a 5.0 mm iris in 550 nm light. What is the smallest angle between them that can be resolved? What happens if the iris is closed to 2.5 mm?

**Q3.** A pupil is 3.00 mm across and the light is 550 nm. How far away can a car be with its headlights, 1.30 m apart, still seen as two?

**Q4.** The Hubble Space Telescope's mirror is 2.40 m across. What angle can it resolve at 550 nm, and how far apart must two stars 2.48 million light years away be for Hubble to see them as two?

**Q5.** A 50 mm lens is stopped down from f/4 to f/22. What happens to the size of the Airy disk on the sensor?
**Q6.** A round hole 2.00 mm across is lit by a 632.8 nm beam and the screen starts 0.50 m behind it. As the screen moves away, where does the center of the pattern first go dark, and where is it brightest? How bright is that, compared with the beam with no hole?

**Q7.** Predict: an opaque disk 2.00 mm across sits in the same beam, the screen 1.00 m behind it. What is at the center of its shadow?

**Q8.** A perfect 200 mm telescope at f/8 looks at a star in 550 nm light. How big is the Airy disk on the sky (1.22 λ/D, in arcseconds), and how far from the center is its first dark ring on the camera?

**Q9.** Predict: the camera is moved 0.400 mm beyond the focus of the same telescope. What does the star look like, and how big is the wavefront error, in wavelengths?

**Q10.** A spherical mirror's wavefront error at its edge is D/(512 N³). How big is it, in waves of 550 nm, for a 200 mm mirror at f/6 and at f/12? Which would you expect to be diffraction limited?

**Q11.** A parabola at f/4 images a star 20′ from the center of its view. How long is the comet (3θ/16N²), in arcseconds, compared with the 0.69″ Airy disk?

**Q12.** A single crown glass lens (N-BK7, V = 64.2) has a focal length of 900 mm. How far apart are its blue (486 nm) and red (656 nm) foci?

**Q13.** Hubble's mirror was only about 2.2 µm (0.0022 mm) too flat at the edge. Why did such a tiny error ruin its images?

**Q14.** On a night with r₀ = 11.2 cm at 550 nm, how big is the seeing disk (λ/r₀), and how does it compare with a perfect 1.0 m telescope's 1.22 λ/D?

**Q15.** Why does adaptive optics on a 3.5 m telescope work far better at 2.2 µm than at 550 nm?

## Common misconceptions

- **"A perfect lens focuses a point to a point."** Diffraction at the edge of the aperture always spreads the image into an Airy disk; a perfect lens is only diffraction limited.
- **"Magnifying the image more will separate the two stars."** Magnification enlarges both Airy disks along with their separation; it cannot split two patterns that already overlap.
- **"Smaller apertures always give sharper pictures."** A smaller aperture reduces aberrations and increases depth of field, but the Airy disk grows as 1/D.
- **"The 1.22 comes from rounding."** It is 3.8317/π, from the first zero of J₁; the textbook rounds it to two decimals.
- **"A shadow's middle is the darkest place."** Behind a round disk every point on the axis sees the same ring of uncovered zones around the edge, so the center of the shadow is as bright as the beam.
- **"Light through a hole can never be brighter than the beam."** Near the hole the center can reach four times the beam's intensity (one zone exactly fills the hole); the light is taken from elsewhere on the screen, so energy is conserved.
- **"A perfect telescope makes a point."** Diffraction always spreads the star into an Airy disk; aberrations add to it.
- **"Any blur can be focused away."** Only defocus can. Spherical aberration, coma, astigmatism and color have no sharp focus; the best focus is a compromise.
- **"Hubble was badly out of focus."** Its mirror had the wrong shape (spherical aberration). Its best focus still left most of the light in a halo about 1.5″ across.
- **"A bigger telescope always sees finer detail."** On the ground the air sets the limit, about λ/r₀, for any telescope larger than r₀; a bigger mirror collects more light but the seeing disk stays the same size.
- **"Twinkling is the star changing."** It is the air in front of the telescope; the speckle pattern changes in milliseconds as the wind carries the air across the aperture.

## Physics behind the demo

- **Pattern.** The exact Fraunhofer pattern of a uniformly lit circular hole, I = I₀[2J₁(x)/x]² with x = πD sin θ/λ. J₁ comes from Bessel's integral by the trapezoid rule, good to about 13 digits; the tests check it against tabulated values and zeros (3.8317, 7.0156, 10.1735), the 1.75% first bright ring and the 83.8% of the power inside the first dark ring.
- **Two sources.** Equal and incoherent, so intensities add; each pattern depends on the angle from its own center (small angles). The lens or mirror is perfect: no aberrations, no turbulence, no central obstruction (a real Hubble has one, which changes the ring brightness a little).
- **Screen.** A plane wave lights the pinhole and the screen is in the far field (D²/λL ≤ 0.22 here). A point x from the center is at θ = arctan(x/L). The camera uses D = f/N with the marked f-numbers.
- **Numbers.** Hubble from the textbook's Example 4.6 in §4.5 (2.40 m, 550 nm), with Andromeda's measured distance of 2.48 million ly (Li et al. 2021) in place of the textbook's rounded 2.0 million; the eye from its Chapter 4 Problem 59 (3.00 mm pupil, headlights 1.30 m apart). Real eyes reach about one minute of arc (291 µrad, 20/20 vision), worse than the pupil's diffraction limit, because of aberrations and the spacing of receptors.
- **Near field (Fresnel).** Near the hole and A disk use the Fresnel form of the Kirchhoff integral for a plane wave of unit intensity, U(r) = −2iφ e^(ikr²/2L) ∫₀¹ J₀(kaur/L) e^(iφu²) u du with φ = πN_F, by Simpson's rule (J₀ from Abramowitz and Stegun 9.4.1 and 9.4.3, good to 5 × 10⁻⁸); the disk is the open beam minus the hole (Babinet). On the axis this gives 4 sin²(πN_F/2) for the hole and exactly 1 for the disk; the readouts compare it with the exact Rayleigh–Sommerfeld value, 1 + L²/R² − 2(L/R) cos k(R − L) and L²/R² with R = √(L² + a²), within 0.003 over the slider ranges. The tests check the far field limit (πN_F)²[2J₁(v)/v]², the power through the hole, Babinet's sum, and the Poisson spot's J₀² shape when many zones are covered. The edge is perfectly sharp and the beam perfectly even, both stated.
- **Image.** Fraunhofer diffraction: the star's image is |FFT of the pupil × e^(2πiW/λ)|² on a 512 × 512 grid, the pupil 128 samples across at 550 nm (scaled with wavelength so every color has the same angular pixel). W is the wavefront error from an exact ray trace, tilt removed. Where W changes by more than about half a wave between samples, a geometric ray picture is used instead.
- **Mirrors.** Exact conic surfaces (sphere K = 0, paraboloid K = −1), stop at the mirror, path measured to a reference sphere centered on the chief ray's image point. Third order theory is quoted only for comparison; the tests check the trace against it (spherical aberration, coma, astigmatism and defocus).
- **Lenses.** Exact spherical surfaces with Snell's law and the Schott Sellmeier formulas for N-BK7 and F2. The single lens is plano convex; the achromat's powers come from the Abbe numbers, its last radius is solved so the F and C foci coincide, and the crown's bending minimizes spherical aberration.
- **Hubble.** 2.4 m, f/24, primary radius of curvature 11.04 m, conic constant as made −1.0139 against the design's −1.0023 (Allen report, 1990). The error is the difference of the two surfaces, doubled on reflection: 0.47 waves rms at 547 nm after focusing (the report gives 0.5), best focus 22.5 mm beyond the paraxial focus. Obscuration 0.33 and supports 0.022 of the radius (the Tiny Tim pupil). The 1993 corrective optics are modeled as cancelling the error exactly.
- **Air.** A Kolmogorov phase screen (FFT method with three levels of subharmonics), r₀ given at 500 nm and scaled as λ^(6/5), carried across by a 10 m/s wind (shown slowed 100 times). The tests check its structure function against 6.88 (r/r₀)^(5/3) and the Noll residuals after removing Zernike shapes. A long exposure averages 48 moments. Adaptive optics is perfect removal of the first 2, 14 or 65 Zernike shapes, with no delay or noise.
- **Color.** White light is 9 equally weighted wavelengths from 420 to 660 nm, colored with the CIE 1931 functions (Wyman, Sloan and Shirley 2013 fit) in sRGB. Equal weighting is why an achromat's white light Strehl ratio stays near 0.5: violet and deep red still focus apart.
- **Puzzle.** A mystery is solved when the right cause is named, its fix made, the star, mask and filter are back where they started, and the Strehl ratio reaches 0.8 (0.5 through the air with adaptive optics; 0.4 for an achromat in white light). Every cause has been checked solvable at the hardest settings the puzzle picks.
- All data are simulated.

## Going further

- Homework: the Very Large Array spans about 36 km. What angle could it resolve at a radio wavelength of 21 cm, compared with Hubble in visible light?
- Pair with **Diffraction Grating** (single slit aperture) to compare 1.00 λ/a for a slit with 1.22 λ/D for a round hole, and with **The Eye** for the rest of the eye's optics.
- Pair with **Optics Bench** (rays through lenses and mirrors, chromatic aberration).
- Homework: the Extremely Large Telescope's mirror is 39 m across. What is its diffraction limit at 2.2 µm, and how much smaller is that than a 1″ seeing disk?
