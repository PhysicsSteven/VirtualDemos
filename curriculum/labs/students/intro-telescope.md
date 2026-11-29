# Building a Telescope
Student worksheet · Astro 2203

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/instrument-builder.html?setup=kepler&ws=intro-telescope)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Magnifier"; "Compound microscope"; "Keplerian telescope"; "Galilean telescope"; "Terrestrial telescope"; "Start from scratch".

**Using the demo.**

- The rail is drawn to scale from the side, in centimeters. Light from the object (here the Moon, far away) passes through the lenses into the eye, and every ray is traced. Two small pictures show what the eye sees through the instrument and what it would see without it, at the same scale.
- Click a lens to change its focal length, its diameter or its place on the rail; click the eye to change the size of its pupil or its place. "Put it at the exit pupil" moves the eye to the spot where all the light leaving the eyepiece passes through.
- The readouts give the angular magnification M (how many times bigger things look; a minus sign means the view is upside down), the exit pupil (the width of the beam that leaves the eyepiece), the apparent field of view, the image brightness and **Light from a star**: how many times more light from a star reaches the eye through the telescope than reaches the bare eye.
- The telescope's eyepiece carries a **field stop**, a ring at its focal point that frames the view, sized for a 25° apparent field. It moves and shrinks with the eyepiece, so a shorter eyepiece shows a smaller piece of sky, as in a real telescope.
- The lenses are ideal thin lenses, with one color of light and no blur from diffraction (its limit is quoted under Light and field). Real lenses split colors, as the Lenses, Mirrors and Color worksheet shows.
- Record reading stores the focal lengths, the objective's diameter and every readout. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.

</details>

## Goal

Build a simple telescope from two lenses and find out what sets its magnification and what sets how much light it gathers.

## Background

**Two lenses.** A refracting telescope has a large lens at the front, the **objective**, and a small lens near the eye, the **eyepiece**. The objective makes a small image of a distant object at its focal point, a distance $$f_1$$ (its focal length) behind it. The eyepiece, placed so that its own focal point falls on that image, works as a magnifying glass. The two lenses are then $$f_1 + f_2$$ apart and the light leaves the eyepiece parallel, so a relaxed eye sees the image sharply.

**Magnification.** The telescope makes things look bigger by the ratio of the focal lengths: magnification = $$f_1 / f_2$$. A long objective and a short eyepiece give a high magnification. The image is upside down, which does not matter in astronomy.

**Light gathering.** A star is so far away that it looks like a point, even through a telescope. What a telescope does for a star is collect more of its light. The light collected depends on the area of the objective, and area goes as the square of the diameter $$D$$: a lens twice as wide collects four times as much light. Your eye at night collects light through its pupil, about 7 mm (0.7 cm) across when it has adjusted to the dark.

## Before the lab

1. A telescope has an objective of focal length 50 cm and an eyepiece of focal length 5 cm. What is its magnification? How far apart should the two lenses be?
2. If you swap the 5 cm eyepiece for a 2.5 cm one, keeping the same objective, what happens to the magnification? Does a star then look brighter, dimmer or about the same through the telescope? Make a guess and give a reason.
3. Telescope A has an objective 3 cm across and telescope B one 6 cm across. Which collects more light from a star, and how many times more?

## Safety

Never look at the Sun through a telescope, binoculars or a camera without a proper solar filter: the concentrated sunlight can blind you instantly. No hazards in the virtual lab.

## Procedure

To change a part, click it on the rail (or in the list of parts under Build); to type an exact value, click the number beside a slider.

**Part 1. Magnification.** Choose the "Keplerian telescope", which looks at the full Moon. Set Eye pupil diameter to 7 mm, its size at night. Record a reading (the 5 cm eyepiece). Then (1) click the eyepiece and set Focal length to 2.5 cm; (2) set Eyepiece: position z to 52.5 cm, which is f₁ + f₂ behind the objective (the final image is then at infinity); (3) press Put it at the exit pupil; (4) record a reading. Do the same with a 4.0 cm eyepiece at position z = 54.0 cm. As you go, watch the Exit pupil and Image brightness readouts (for Question 2). Export the three readings to the worksheet, then press Clear.

**Part 2. Light gathering.** Choose the "Keplerian telescope" again and check that Eye pupil diameter is still 7 mm. Keeping the 5 cm eyepiece, click the objective and record a reading with its Clear diameter D set to 2, 3, 4, 5, 6 and 7 cm (six readings). Export them to the worksheet.

## Data

| Reading | Objective focal length f₁ (cm) | Eyepiece focal length f₂ (cm) | Objective diameter D (cm) | Magnification M | Exit pupil (mm) | Light from a star (× the eye) | True field (°) | D² (cm²) |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |

Fill in D² for Part 2, in the second copy of the table (the diameter times itself).

## Analysis

1. For each reading in Part 1, divide f₁ by f₂ and compare the result with the magnification M the demo measured. (Ignore the minus sign: it only means the view is upside down.)
2. The full Moon is 0.518° across. How big does it look through the telescope with the 2.5 cm eyepiece? The true field is the piece of sky you can see at once: does the whole Moon fit in the view with each eyepiece? How does the true field change as the eyepiece gets shorter?
3. Graph Light from a star (up) against D² (across) for Part 2. Is it a straight line through the origin? What does that tell you about how the light gathered depends on the diameter?
4. Divide 1 by the slope of your graph and take the square root. Compare the result with the diameter of the eye's pupil, 0.7 cm. Why does the pupil's size appear here?
5. Using your data, how many times more light does the 6 cm objective gather than the 3 cm one? Compare with your answer to Before the lab 3.
6. The Hubble Space Telescope's mirror is 2.4 m (240 cm) across and each Keck telescope's is 10 m (1000 cm). Using (D ÷ 0.7 cm)², how many times more light than your dark adapted eye does each collect from a star?

## Questions

1. What did Light from a star do across your three Part 1 readings, at magnifications 10, 20 and 12.5, and what did it do in Part 2, where only the diameter changed? How did your guess about the star in Before the lab 2 hold up? Explain what sets how bright a star looks through a telescope, and use it to say why amateur astronomers say the diameter of a telescope matters more than its magnification.
2. You can make a telescope magnify as much as you like by using a shorter eyepiece. What happens to the exit pupil, and to the image brightness readout, as the magnification goes up?
3. Through the telescope the Moon looks bigger but no brighter than to the bare eye, while a star looks many times brighter. What is the difference between a star and the Moon that explains this?
4. Why do astronomers build telescopes with bigger and bigger mirrors, when the stars they look at would stay points at any magnification?

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The demo traces ideal lenses, so a repeated reading gives exactly the same numbers. Name two things a real telescope has that the demo leaves out (think about the lenses, the light and the air above the telescope), and say for each whether it would make the view sharper or blurrier.

## What to hand in

Prelab answers, the two table copies, the graph, the answers to the analysis section and to the questions (and to Uncertainty, if assigned). Identify simulated data.
