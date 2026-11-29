# Lenses, Mirrors and Color
Student worksheet · Astro 2203

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/optics-bench.html?ws=intro-mirrors)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** this worksheet uses "Lens in white light" and "Mirror in white light". The other setups ("Converging lens", "Magnifier", "Camera", "Concave mirror", "Telescope", "Prism", "Total internal reflection", "Microscope", "Refracting surface", "Apparent depth", "A shape, point by point", "A shape in a magnifier", "Fermat: the quickest path") belong to other worksheets.

**Using the demo.**

- A parallel beam of white light, like the light from a distant star, falls on a lens or a curved mirror. The rays are traced as they bend or bounce. Where they cross is the **focus**.
- White light is split into seven colors from violet (400 nm) to red (700 nm), each traced on its own. The small "on the screen" picture shows the spot the light makes on the screen, enlarged when the spot is only a few millimeters across (a 1 mm grid gives the scale).
- The "close up of the focus" picture shows the same traced rays in the few centimeters around where they cross the axis, stretched so that a spread of a millimeter shows. Its scale bar gives lengths along the axis; heights are stretched by the factor it names.
- Click the lens to choose what it is made of: flint glass, crown glass, or an ideal lens that bends every color the same. Click the mirror to change its curve.
- The glass is modeled with its measured refractive index at each wavelength (the Sellmeier formula with the maker's data for Schott N-BK7 crown glass and F2 flint glass). A thin lens of fixed shape has a focal length proportional to 1/(n − 1), so the colors that bend more focus nearer the lens.
- Record reading stores the focal length of the lens or mirror at each of the seven colors, one row each (select the lens or mirror first if the bench has more than one). Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.

</details>

## Goal

Compare how a glass lens and a curved mirror focus white light, and see why every large modern telescope uses a mirror.

## Background

**Lenses bend light.** A lens focuses light by **refraction**: light slows down in glass and changes direction as it enters and leaves. How much it bends depends on the glass's **refractive index**, and the index is a little different for each color. Glass bends violet light more than red light, which is how a prism makes a rainbow.

**Chromatic aberration.** Because violet bends more, a lens brings violet light to a focus a little closer than red light. No single place is in focus for every color, so a star seen through a simple lens has a colored fringe. This is called **chromatic aberration**. Early refracting telescopes suffered badly from it.

**Mirrors reflect light.** A curved mirror focuses light by **reflection**. The angle at which light bounces off a mirror does not depend on its color, so a mirror brings all colors to the same focus. Its focal length is half its radius of curvature, f = R/2, for every color.

## Before the lab

1. A lens is made of glass whose refractive index is larger for violet light than for red. Which color do you expect to focus closest to the lens?
2. A concave mirror has a radius of curvature of 40 cm. What is its focal length? Will that be different for red and violet light?
3. Isaac Newton built one of the first reflecting telescopes in 1668. Based on the Background, why might he have wanted a mirror instead of a lens?
4. In Part 1 the screen sits where yellow light comes to a focus, and the white light makes a small round spot on it. Before you look, decide what color the outer edge of the spot will be: red, violet, or white with no colored edge. Give a reason.

## Safety

No hazards in the virtual lab.

## Procedure

**Part 1. A flint glass lens.** Choose "Lens in white light": a flint glass lens with a focal length of 20 cm (for yellow light, 589 nm). Look at the "on the screen" picture and note the colors of the spot, from the middle out. Record a reading (it adds seven rows, one per color), export it to the worksheet, then press Clear.

**Part 2. A crown glass lens.** Click the lens and choose Crown glass; its focal length stays 20 cm at 589 nm. Look at the "on the screen" picture again and note the colors from the middle out, as in Part 1; write the colors for both lenses in your answer to Question 4. Record a reading, export it to the worksheet, then press Clear.

**Part 3. A mirror.** Choose "Mirror in white light": a concave mirror with a radius of curvature of 40 cm. In the "close up of the focus" picture, watch where the colors cross. Record a reading and export it to the worksheet.

## Data

| Reading | Element | Material | Wavelength λ (nm) | Focal length f (cm) |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

## Analysis

1. For the flint glass lens, which color has the shortest focal length and which the longest? Was your prediction in Before the lab 1 right?
2. For the flint glass lens, subtract the focal length at 400 nm from the one at 700 nm. This spread is how far apart the violet and red foci are. Do the same for the crown glass lens. Which glass has less chromatic aberration?
3. Divide each spread by 20 cm and give it as a percent of the focal length.
4. What is the spread for the mirror? Compare its focal length with your answer to Before the lab 2.
5. The spread grows in proportion to the focal length. A refracting telescope with a crown glass lens of focal length 20 m (2000 cm) would have a spread how many centimeters long? Use your percent from Analysis 3.

## Questions

1. Give two reasons why every large telescope built in the last century is a reflector. (Think about color, about how a big lens must be held only at its edge while a mirror can be supported from behind, and about how much glass the light has to pass through.)
2. Lens makers reduce chromatic aberration by cementing a crown glass lens to a flint glass lens of the opposite shape. Using your results, explain in words why two glasses can do better than one.
3. The largest refracting telescope ever used for research has a lens about 1 m across, while today's largest telescopes have mirrors about 10 m across. Using what you learned about light gathering, how many times more light does a 10 m mirror collect than a 1 m lens?
4. Which color was on the outside of the spot for each lens, and is it the one you chose in Before the lab 4? Why is that color on the outside? (Hint: the screen is at the focus for yellow light; ask which colors have already crossed.) Why is the colored edge wider for flint glass than for crown glass?

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The demo's lens is a thin lens with the glass makers' measured indices, and its mirror is a perfect sphere. Real lenses and spherical mirrors also blur the focus because rays far from the center do not cross at quite the same place as rays near it (spherical aberration). In the "close up of the focus" picture for the mirror, do the outer rays cross at exactly the same place as the inner ones? Say how this would affect a star's image. In Part 3, look at the "close up of the focus" picture and note whether the outer rays cross at the same place as the inner ones.

## What to hand in

Prelab answers, the three table copies, the answers to the analysis section and to the questions (and to Uncertainty, if assigned). Identify simulated data.
