---
title: Fourier Circles
level: Sophomore physics and engineering (waves, signals, differential equations); advanced calculus or linear algebra; a first look for intro physics students studying sound
time: 20 to 30 minutes
---
## What students should come away with

- Any closed loop traced over and over is a periodic function, and it can be built from circular motions whose speeds are whole numbers of turns per trip.
- Each term cₙe^(2πint/T) is one circle: radius |cₙ|, starting angle arg cₙ, turning n times per trip. Negative n turns the other way. Adding the terms is adding vectors tip to tail.
- A smooth curve needs only a few slow circles. Corners and narrow parts need many fast ones.
- Symmetry decides which terms appear: a square and a five pointed star skip most values of n.
- A real periodic signal is a sum of sines. A jump leaves an overshoot of about 9% of the jump however many terms are used (the Gibbs phenomenon).

## Before class

Students should know that a point moving steadily around a circle has x and y that are cosine and sine of the time. Complex numbers help but are not needed: the page can be read as arrows added tip to tail. **Projector** enlarges the lines. The page opens on **Square** with 16 circles. For **Import a picture**, have a simple dark silhouette on a light background ready. The **About this setup** text gives hints away, so close it before asking for predictions.

## Running it in class

1. **The chain.** Press **Play**: the pencil goes once around in 12 s at **1×**. Ask what each circle is doing. Use the speed menu (**¼×** to **2×**) to slow it down, and **Reset** to return the pencil to the start.
2. **Add circles one at a time.** Press **1** under **Number of circles**, then **2**, **4**, **8**, **16** and **64**, or drag the slider. Watch the corners sharpen and read **Average miss (RMS)** and **Worst miss**. Clear **Show the circles** to see the curve alone, and **Show the original** to hide the faint target.
3. **Read the spectrum.** The **Spectrum** chart shows the radius for each speed n from −30 to 30, and **Biggest circles in use** lists n, radius and start angle. Ask Q1 for the square.
4. **Symmetry.** Press **Star** and compare which n appear (Q2).
5. **Smooth against sharp.** With 8 circles, compare **Heart**, **Square** and **Letter π** (Q3).
6. **Draw your own.** Press **Draw your own**, draw one loop, and let the class guess how many circles it needs. Press the chip again to clear it.
7. **A picture.** **Import a picture** traces the outer edge of the largest dark shape. Adjust **Dark and light cutoff** or check **Trace the light part instead** if the red outline is wrong. The picture stays on the computer.
8. **Waves.** Press **Square wave**. Now only the height of the pencil matters. Step through 1, 4, 16 and 64 circles and watch the peak beside each jump (Q4). Then press **Sawtooth wave** and **Triangle wave** (Q5).

For a homework extension, **Every coefficient in use** and **Copy as CSV** give the numbers for a spreadsheet.

## Questions

**Q1.** For the square, the largest circle turns once per trip (n = 1). The next turns 3 times the other way (n = −3). Predict the ratio of their radii from the spectrum chart or the table. What pattern do the radii follow, and which n are missing?

**Q2.** The star's circles have n = 1, −4, 6, −9, 11 and so on. Why do the values of n step by 5? What would you expect for the square, and for a triangle with equal sides?

**Q3.** With 8 circles, which outline is drawn best: the heart, the square or the letter π? Explain using corners and narrow parts.

**Q4.** For the square wave, compare 4 terms with 64 terms. Which gets smaller, the average miss, the height of the highest peak, or both?

**Q5.** The triangle wave's terms fall as 1/k², the square wave's as 1/k. With 8 terms each, which has the smaller average miss, and why?

**Q6.** At **1×**, how long does the n = −3 circle take to turn once, and which way does it turn?

## Common misconceptions

- **"The circles are the planets' epicycles, so this is how orbits work."** The chain can draw any closed curve, which is why adding epicycles could always improve an old astronomical model without explaining it.
- **"Enough terms remove the overshoot at a jump."** The overshoot gets narrower but its height stays near 9% of the jump. The average miss still goes to zero.
- **"A negative n means a negative radius or a negative frequency that cannot exist."** It only means the circle turns clockwise.
- **"The terms must be used in order of speed."** For outlines, this demo uses the largest circles first, which gives the closest curve for a given number. For the waves it uses the first terms in order of k.
- **"A sum of smooth circles can never make a corner."** A finite sum is smooth, but the corner appears in the limit of many terms.

## How the demo works

- The outline is sampled at 512 points equally spaced along its length, and the coefficients are computed with the discrete Fourier transform, cₙ = (1/N) Σ zⱼ e^(−2πinj/N), for n from −256 to 255.
- With K circles the chain uses the K largest |cₙ| apart from n = 0, which is the fixed point the chain hangs from. The slider goes up to 256.
- The curve is sampled, so very fine detail below the spacing of the 512 points is not captured. **Average miss (RMS)** and **Worst miss** are measured at the sample points, as a percentage of the larger of the outline's width and height.
- The pencil moves at a steady speed along the outline, because the samples are equally spaced in length. A different timing would give different coefficients for the same shape.
- The waves use the exact Fourier sine coefficients: square bₖ = 4/(πk) for odd k; sawtooth bₖ = 2(−1)^(k+1)/(πk); triangle bₖ = 8(−1)^((k−1)/2)/(π²k²) for odd k. Each wave runs from −1 to 1, and its misses are a percentage of that full height, 2.
- Imported pictures are scaled to at most 320 pixels on a side and made black and white at the cutoff, which starts at Otsu's threshold. Holes and inner lines are skipped, because one pencil draws one loop.
