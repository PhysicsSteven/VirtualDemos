#!/usr/bin/env python3
"""Build the site's index pages from curriculum/textbook-map.json, curriculum/catalog.json and curriculum/topics.json:
the course pages (physics-1.html, physics-2.html, phys-202.html, astro-2203.html and the acoustics, thermo, modern, astro and medical-physics
modules), one page per topic (topics/<id>.html), openstax.html (every textbook section with its demos), the home page below
its hero (Courses, All demos by topic, OpenStax by section), search.js, 404.html, misc.html (a redirect) and demos/lib/nav.js.

    python3 tools/courses.py          # write the pages and update index.html
    python3 tools/courses.py --check  # exit 1 if any output is out of date

Titles and descriptions come from curriculum/catalog.json, the list of every demo on the
site; thumbnails are thumbs/<demo>-light.webp and -dark.webp. Demo URLs are unchanged: every page only links to demos/<name>.html.
"""
import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import activities as ACT   # activity labels and Start here (2026-11-16)

ROOT = Path(__file__).resolve().parent.parent
MAP = ROOT / 'curriculum' / 'textbook-map.json'
INDEX = ROOT / 'index.html'
CATALOG = ROOT / 'curriculum' / 'catalog.json'
BOOK = {1: 'University Physics Volume 1', 2: 'University Physics Volume 2', 3: 'University Physics Volume 3'}
BOOK_URL = {1: 'https://openstax.org/details/books/university-physics-volume-1',
            2: 'https://openstax.org/details/books/university-physics-volume-2',
            3: 'https://openstax.org/details/books/university-physics-volume-3'}
BLURB = {
    'physics-1': ('Mechanics and oscillations', 'Measurement and vectors through oscillations, in the order of the course schedule. OpenStax University Physics Volume 1.'),
    'physics-2': ('Electricity and magnetism', 'Charges and fields through Maxwell’s equations and electromagnetic waves, then AC circuits, light and geometric optics, and wave optics. OpenStax University Physics Volume 2, and Volume 3 for optics.'),
    'acoustics': ('Waves and sound', 'Waves on strings, the speed of sound, resonance, musical tones and the Doppler effect, then two demos beyond the textbook. OpenStax University Physics Volume 1, chapters 16 and 17.'),
    'thermo': ('Heat and the laws of thermodynamics', 'Temperature and heat, phase changes, the kinetic theory of gases, and the first and second laws with engines and entropy. OpenStax University Physics Volume 2, chapters 1 to 4.'),
    'modern': ('Relativity, quanta, atoms and nuclei', 'Relativity, photons and matter waves, quantum mechanics, atoms, solids, nuclei, particles and cosmology. OpenStax University Physics Volume 3, chapters 5 to 11.'),
    'astro': ('Sky, planets, stars and galaxies', 'Seasons and the Moon, gravitation and orbits, how stars shine and age, and galaxies, dark matter and the expanding universe. OpenStax University Physics Volume 1, chapter 13, and Volume 3, chapters 10 and 11, where they apply.'),
    'astro+2203': ('Sky, planets, stars and galaxies', 'The sky from Earth, gravitation and orbits, telescopes and light, how stars shine and age, galaxies and the expanding universe, and the planets and their surfaces, with the Astro 2203 schedule at the bottom and its introductory worksheets on every card. OpenStax University Physics Volume 1, chapter 13, and Volume 3, chapters 10 and 11, where they apply.'),
    'astro+incl': ('Sky, planets, stars and galaxies', 'Every astronomy demo on the site: the sky from Earth, gravitation and orbits, telescopes and light, how stars shine and age, galaxies and the expanding universe, and the planets and their surfaces. Each card lists the Astro 2203 introductory worksheets too. OpenStax University Physics Volume 1, chapter 13, and Volume 3, chapters 10 and 11, where they apply.'),
    'astro-2203': ('Solar system astronomy', 'From the sky, gravity and light to the planets, their moons, the small bodies and planets around other stars, in three units of eight class days. Each week lists its class days through the Winter Quarter, with a test after each unit and one required worksheet most weeks. Readings are in OpenStax Astronomy 2e. The worksheets are written for an introductory class: algebra, ratios and short graphs.'),
    'phys-202': ('Electricity and magnetism, lecture by lecture', 'Charge, fields and Gauss\u2019s law, potential, capacitors, current and circuits, and magnetism, in the order of the PHYS 202 lectures, then the rest of the course in the order of the syllabus: sources of magnetic fields, induction, AC circuits, Maxwell\u2019s equations, and optics. The worksheets are the Physics II worksheets, written for a calculus based class. OpenStax University Physics Volume 2, and Volume 3 for optics.'),
    'medical-physics': ('Radiation physics and proton therapy', 'For the junior and senior medical physics track, beside the radiation physics class and ahead of the seniors\u2019 lab at the proton therapy center: sources and decay, photon interactions, charged particles in matter, dosimetry, radiobiology, shielding, proton therapy and imaging. Calculus throughout; the upper level worksheets read cited data tables and carry uncertainties, and the other worksheets on each card work as warm ups.'),
}
# A course with no textbook (Astro 2203, 2026-10-25): its units list demos only, and its worksheets are its own intro level
# handouts. COURSE_HANDOUTS[course] is the set of handouts written for that course: its page shows only those on each demo card
# (with any whose second line names the course), and the other course pages leave them out. See course_handouts.
COURSE_HANDOUTS = {'astro-2203': {'intro-seasons', 'intro-solar-system-formation', 'intro-kepler', 'intro-gravity', 'intro-scale', 'intro-moon', 'intro-precession', 'intro-celestial-sphere',
                                'intro-telescope', 'intro-resolution', 'intro-mirrors', 'intro-blackbody', 'intro-spectra', 'intro-em-spectrum', 'intro-planet-temperatures',
                                'intro-retrograde', 'intro-resonances', 'intro-craters', 'intro-mars-ages', 'intro-giant-planets'}}
COURSE_HANDOUTS['astro-2203'].add('intro-inside-a-planet')
COURSE_HANDOUTS['astro-2203'] |= {'intro-exoplanets', 'intro-tides', 'intro-lagrange', 'intro-parallax', 'intro-atmospheres'}
COURSE_HANDOUTS['astro-2203'].add('intro-sidereal-day')   # Reasons for Seasons, Sidereal and solar days and Sundial and clock, 2026-10-31
COURSE_HANDOUTS['astro-2203'].add('intro-constellations-3d')   # The Sky and the Celestial Sphere, Real distances, 2026-10-31
COURSE_HANDOUTS['astro-2203'].add('intro-aberrations')   # Telescope Aberrations, 2026-11-01
COURSE_HANDOUTS['astro-2203'].add('intro-seeing')   # split from intro-aberrations, 2026-11-16
COURSE_HANDOUTS['astro-2203'].add('intro-retrograde-venus')   # split from intro-retrograde, 2026-11-16
COURSE_HANDOUTS['astro-2203'] |= {'habitable-zones', 'comet-tails', 'binary-masses'}   # the Astronomy sheets the new Solar System lesson plans use, 2026-11-18
COURSE_HANDOUTS['medical-physics'] = {'mp-kerma-equilibrium', 'mp-proton-calibration', 'mp-technetium-generator', 'mp-x-ray-filtration', 'mp-shielding-barrier', 'mp-ultrasound-attenuation'}
COURSE_HANDOUTS['medical-physics'] |= {'mp-photon-interactions', 'mp-photon-interactions-beams'}
COURSE_HANDOUTS['medical-physics'] |= {'mp-charged-particles', 'mp-charged-particles-bragg', 'mp-bragg-peak', 'mp-proton-qa', 'mp-shielding-rooms', 'mp-ct-range', 'mp-ct-range-margins'}
COURSE_HANDOUTS['medical-physics'] |= {'mp-radiobiology', 'mp-radiobiology-fractionation'}
COURSE_HANDOUTS['medical-physics'] |= {'mp-ct-reconstruction'}   # 2026-11-16   # four worksheets split in two, 2026-11-16
# Medical Physics (2026-10-25) is upper level: its page lists its own worksheets first, then the demo's other worksheets as warm ups.
WARM_UPS = {'medical-physics'}
NO_BOOK = {'astro-2203', 'medical-physics'}
# Two ways one course can sit inside another (tools read the map through load_map, which applies them):
# MERGED folds a course into another: one page whose units take in its demos (MERGE_PLACE) and whose cards list both courses'
# worksheets, then its schedule at the bottom, topic by topic; <src>.html redirects there. Astro 2203 was folded into Astronomy
# 2026-10-25 ("for now combine them") and split again 2026-10-26.
# INCLUDED (Steve, 2026-10-26): the target holds every demo and worksheet of the source the same way (MERGE_PLACE, cards list
# both courses' worksheets), and the source keeps its own page, tile and Canvas file, listing only its subset in schedule order.
# Astronomy (general) holds every astronomy demo; Astro 2203 is the course's own page. Old links to the folded page's schedule
# (astro.html#astro-2203, #a2203-<topic>) are sent to astro-2203.html by a line on the Astronomy page (OLD_ANCHORS).
MERGED = {}
# SAME_AS (PHYS 202, 2026-11-07): a course page that lays out another course's demos and worksheets in its own order. The course
# (key) takes in every demo and activity of the other (value), and the other's worksheets count as its own (handout_courses).
# It stays off the topic cards and search chips, where it would only repeat the other course's name.
# The map names it: "same_as" on the course. Its sections keep the other course's `course` and `unit` fields.
SAME_AS = {c['id']: c['same_as'] for c in json.loads(MAP.read_text())['courses'] if c.get('same_as')}
INCLUDED = {'astro-2203': 'astro'}
MERGE_PLACE = {'units': 'sky', 'gyroscope': 'sky', 'rotation': 'gravitation',
               'instrument-builder': 'telescopes-light', 'optics-bench': 'telescopes-light', 'resolution': 'telescopes-light',
               'em-waves': 'telescopes-light', 'blackbody': 'telescopes-light', 'spectra': 'telescopes-light',
               'radioactive-decay': 'planets', 'fluids': 'planets', 'ideal-gas': 'planets', 'doppler': 'telescopes-light'}   # doppler: Astro 2203 Weeks 3 and 10 (Doppler shift, wobble method), 2026-11-18
MERGE_UNITS = {'telescopes-light': ('gravitation', {'id': 'telescopes-light', 'title': 'Telescopes and light', 'short': 'Telescopes and light',
                                                     'requirement': 'required', 'sections': [], 'demos': []})}   # new unit, after the named one
SCHEDULE_PREFIX = 'a2203-'
BLURB['astro'] = (BLURB['astro+2203'] if MERGED.get('astro-2203') == 'astro' else BLURB['astro+incl'] if INCLUDED.get('astro-2203') == 'astro'
                  else BLURB['astro'])
MODULES = {'acoustics', 'thermo', 'modern', 'astro'}   # modules follow the textbook chapters, not a course schedule
TILE_START, TILE_END = '<!-- COURSES START (tools/courses.py) -->', '<!-- COURSES END -->'
# The warm lab look (Steve 2026-11-08, direction C): one skin file, linked last so its tokens win, and one header band
# on every site page. demos/lib/paper.css holds the tokens and fonts; tools/paper.py links it into the demos.
PAPER_LINK = '<link rel="stylesheet" href="demos/lib/paper.css">'
MARK = ('<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="16" rx="13" ry="6" fill="none" stroke="currentColor" stroke-width="1.8" transform="rotate(-30 16 16)"/>'
        '<ellipse cx="16" cy="16" rx="13" ry="6" fill="none" stroke="currentColor" stroke-width="1.8" transform="rotate(30 16 16)"/><circle cx="16" cy="16" r="2.6" fill="currentColor"/></svg>')
NEW_BTN = ('<button type="button" class="ib newbtn" data-whats-new title="See the recent changes to the site"><svg viewBox="0 0 16 16" aria-hidden="true" width="14" height="14" fill="currentColor">'
           '<path d="M8 0.8l1.7 4.6 4.6 1.7-4.6 1.7L8 13.4 6.3 8.8 1.7 7.1l4.6-1.7z"/><path d="M13.2 10.6l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/></svg>What’s new</button>')


def top_bar(current=None, search=True, whats_new=False):
    """The header band on every site page: brand, the three ways into the library, search, What's new (home page only,
    Steve 2026-11-08), the theme switch, and the Courses link as the second layer (demo first, Steve 2026-11-08)."""
    tabs = [('demos', 'index.html#topics', 'Demos'), ('openstax', 'openstax.html', 'OpenStax'), ('notes', 'notes/index.html', 'Notes')]
    t = ''.join(f'<a class="tab" href="{h}"{" aria-current=\"page\"" if k == current else ""}>{l}</a>' for k, h, l in tabs)
    return (f'<header class="top" aria-label="Site">\n  <a class="brand" href="index.html">{MARK}Virtual Physics Demos</a>\n  <nav class="tabs" aria-label="Library">{t}</nav>\n'
            + (f'  {SEARCH_BOX.replace(chr(34) + "filter" + chr(34), chr(34) + "filter hfind" + chr(34), 1)}\n' if search else '  <span class="hfind"></span>\n')
            + f'  {NEW_BTN if whats_new else ""}<span data-vd-theme></span>\n'
            f'  <a class="courses" href="courses.html"{" aria-current=\"page\"" if current == "courses" else ""}><b>For a class</b> Courses</a>\n</header>')
esc = html.escape


def load_map():
    """curriculum/textbook-map.json with each MERGED course folded into its target and each INCLUDED course's demos added to its
    target (see MERGED). Demos keep their own course list as '_course', which course_handouts uses to list both courses'
    worksheets on the target's cards."""
    m = json.loads(MAP.read_text())
    for dst, src in SAME_AS.items():
        for d in m['demos'] + m.get('activities', []):
            if src in d['course'] and dst not in d['course']:
                d['course'] = d['course'] + [dst]
    fold = {**MERGED, **INCLUDED}
    if not fold:
        return m
    by_id = {c['id']: c for c in m['courses']}
    for d in m['demos']:
        d['_course'] = list(d['course'])
    for src, dst in fold.items():
        tgt = by_id[dst]
        for key, (after, unit) in MERGE_UNITS.items():
            if not any(u['id'] == key for u in tgt['units']):
                i = next(i for i, u in enumerate(tgt['units']) if u['id'] == after)
                tgt['units'].insert(i + 1, json.loads(json.dumps(unit)))
        units = {u['id']: u for u in tgt['units']}
        have = {d['demo'] for d in m['demos'] if dst in d['course']}
        for d in m['demos']:
            if src in d['course'] and d['demo'] not in have:
                units[MERGE_PLACE[d['demo']]].setdefault('demos', []).append(d['demo'])   # a new Astro 2203 demo needs a MERGE_PLACE entry
        if src in MERGED:
            for u in by_id[src]['units']:   # the schedule, at the bottom of the page
                tgt['units'].append(dict(u, id=SCHEDULE_PREFIX + u['id'], schedule=src,
                                         review=[SCHEDULE_PREFIX + r for r in u.get('review', [])] or None))
        for d in m['demos']:
            if src in d['course']:
                d['course'] = list(dict.fromkeys(dst if c == src and src in MERGED else c for c in d['course'] + [dst]))
        if src in MERGED:
            for a in m.get('activities', []):
                a['course'] = list(dict.fromkeys(MERGED.get(c, c) for c in a['course']))
    m['_merged_from'] = [by_id[src] for src in MERGED]
    m['courses'] = [c for c in m['courses'] if c['id'] not in MERGED]
    return m


def index_cards():
    """demo name -> title, description (inline HTML allowed), from curriculum/catalog.json"""
    return {d['demo']: d for sub in CATALOG_DATA()['subjects'] for d in sub['demos']}


def index_subjects():
    """[(subject title, [demo names])] in catalog order"""
    return [(sub['title'], [d['demo'] for d in sub['demos']]) for sub in CATALOG_DATA()['subjects']]


def CATALOG_DATA():
    return json.loads(CATALOG.read_text())


def sec_key(s):
    return (s['vol'], [int(x) for x in s['sec'].split('.')])


def chapters_of(secs):
    by_vol = {}
    for s in secs:
        by_vol.setdefault(s['vol'], set()).add(int(s['sec'].split('.')[0]))
    out = []
    for v, chs in sorted(by_vol.items()):
        chs = sorted(chs)
        runs, a = [], chs[0]
        for p, q in zip(chs, chs[1:] + [None]):
            if q != p + 1:
                runs.append(f'{a}' if a == p else f'{a}–{p}'); a = q
        out.append(f'Vol {v} · Ch. {", ".join(runs)}')
    return ' · '.join(out)


def thumb(name, alt, lazy=True):
    return (f'<picture class="thumb"><source srcset="thumbs/{name}-dark.webp" media="(prefers-color-scheme: dark)">'
            f'<img src="thumbs/{name}-light.webp" alt="{esc(alt)}" width="640" height="400"{" loading=\"lazy\"" if lazy else ""} decoding="async"></picture>')


DEMO_NOTE = {'needs-handout': 'Student handout being revised', 'needs-feature': 'Some parts still to come'}

# Beta (Steve 2026-12-28): a fast track demo, made quickly for a lecture, goes live with "status": "beta" in textbook-map.json
# and a "todo" list of what is left (accessibility, phones, frame rate, notes, worksheet...). It is listed like any demo, with a
# Beta tag on its cards and its page (nav.js), and gets no What's new entry until the tag comes off. docs/finish-later.md is
# written from the todo lists. Finishing: do the list, set "status": "usable", drop "todo", add the What's new entry.
BETA_TIP = 'Beta: the physics is checked and it is ready to teach from, but some extras are still being finished.'
DEMO_NOTE['beta'] = 'Beta'


def flag_html(demo):
    # "optional": true on a demo's map entry: a supplementary card in its courses, not part of the core sequence (Steve 2026-12-28,
    # Numerical Methods in Physics I's oscillations unit)
    opt = '<span class="flag">Supplementary</span>' if demo.get('optional') else ''
    flag = DEMO_NOTE.get(demo['status'])
    if not flag: return opt
    return opt + f'<span class="flag flag-beta" title="{esc(BETA_TIP)}">{flag}</span>' if demo['status'] == 'beta' else f'<span class="flag">{flag}</span>' + opt


def finish_later_md(m):
    """docs/finish-later.md: the Beta demos and every other demo with a todo list, from textbook-map.json."""
    rows = [d for d in m['demos'] if d['status'] == 'beta' or d.get('todo')]
    beta = [d for d in rows if d['status'] == 'beta']
    rest = [d for d in rows if d['status'] != 'beta']
    item = lambda d: (f"## {d.get('title') or d['demo']} (`{d['demo']}`)" + (' · Beta' if d['status'] == 'beta' else '') + '\n\n'
                      + ''.join(f'- [ ] {x}\n' for x in d.get('todo') or ['(no list yet: add a "todo" list to its textbook-map.json entry)']))
    return ('# Finish later\n\n'
            'Generated by `tools/courses.py` from the `status` and `todo` fields in `curriculum/textbook-map.json`: edit those, never\n'
            'this file. A fast track demo goes live as Beta (`"status": "beta"`), with what is left in `"todo"`; the tag comes off\n'
            '(`"status": "usable"`, `todo` removed, its What\'s new entry added) once the list is done. How: `docs/adding-a-demo.md`.\n'
            'Nothing about answers or keys goes here: this repository is public.\n\n'
            + f'{len(beta)} demo{"s" if len(beta) != 1 else ""} in Beta' + (f', {len(rest)} other{"s" if len(rest) != 1 else ""} with work left' if rest else '') + '.\n\n'
            + '\n'.join(item(d) for d in beta + rest))


# Link label for each student handout: "Worksheet: <topic>", or "Worksheet <n>: <topic>" when a demo has several
# (numbered in the map's order). Add an entry here when a handout is added to the map.
HANDOUT_TOPIC = {
    'sound-waves': 'Speed of Sound by Time of Flight', 'kundts-tube': "Kundt's Tube", 'wave-power': 'Power Carried by a Wave',
    'two-speaker': 'Two Speaker Interference', 'ultrasound': 'Ultrasound Echoes and Doppler Flow', 'sound-intensity': 'Sound Intensity and Decibels',
    'room-acoustics': 'Reverberation Time', 'anechoic-chamber': 'Anechoic Chamber',
    'force-table': 'Force Table',
    'vectors': 'Components, Sums and Products',
    'static-equilibrium': 'Support Forces and Cable Tension', 'catenary': 'Tension in a Hanging Chain',
    'double-pendulum': 'Normal Modes and Chaos', 'spherical-pendulum': 'Spherical Pendulum', 'taylor-small-angle': 'The Small Angle Approximation: How Small Is Small?', 'eddy-currents': 'Eddy Current Braking',
    'heating-curve': 'Heating Curve and Latent Heat', 'bonds-and-latent-heat': 'Bonds, Temperature and Latent Heat',
    'thermal-equilibrium': 'Thermal Equilibrium', 'gas-thermometer': 'Gas Thermometer and Absolute Zero', 'thermal-expansion': 'Thermal Expansion',
    'heat-conduction': 'Heat Conduction Through Layers', 'heat-capacities-of-gases': 'Heat Capacities of Gases', 'ruchardt': "Rüchardt's Ball",
    'free-expansion': 'Free Expansion', 'einstein-solids': 'Einstein Solids', 'second-law': 'Testing the Second Law',
    'ideal-gas': 'Gas in a Box', 'diffusion': "Diffusion and Graham's Law", 'heat-engines': 'Heat Engine Cycles', 'blackbody': 'Blackbody Radiation', 'convection': 'Cooling by Convection and Radiation',
    'velocity-addition': 'Adding Velocities Near c', 'relativistic-momentum': 'Momentum Under a Steady Force', 'relativistic-energy': "Bertozzi's Electrons",
    'photoelectric': "Photoelectric Effect and Planck's Constant",
    'compton': 'Compton Scattering',
    'franck-hertz': 'Franck–Hertz Experiment',
    'spacetime': 'Spacetime Diagrams and the Lorentz Transformation',
    'speed-of-light': 'Speed of Light with a Rotating Mirror',
    'rutherford': 'Rutherford Scattering',
    'spectra': 'The Hydrogen Spectrum and the Rydberg Constant',
    'wave-particle-duality': 'Wave and Particle Duality',
    'relativity-em': 'Magnetism from Relativity',
    'doppler-light': 'Doppler Effect for Light',
    'e-over-m': 'Charge to Mass Ratio of the Electron',
    'millikan': "Millikan's Oil Drops",
    'hearing': 'Hearing: Decibels, Phons and the Cochlea',
    'household-wiring': 'Household Wiring and Electrical Safety',
    'van-de-graaff': 'Van de Graaff Generator',
    'ink-jet-printer': 'Ink Jet Printer',
    'precipitator': 'Electrostatic Precipitator',
    'magnets-oersted': "Magnets and Oersted's Compass",
    'straight-wire-fields': 'Fields and Forces of Straight Wires', 'straight-wire-fields-ampere': "Ampère's Law and Straight Wires", 'loops-solenoids': 'Fields of Loops and Solenoids',
    'magnetism-in-matter': 'Magnetism in Matter',
    'induced-electric-field': 'Induced Electric Fields',
    'induction-at-work': 'Induction at Work',
    'transformers': 'Transformers and Power Lines',
    'displacement-current': 'Displacement Current',
    'huygens': "Huygens's Principle", 'ripple-tank': 'Ripple Tank: Wavelength, Refraction and Interference',
    'dispersion': 'Dispersion',
    'mirrors-refraction': 'Mirrors and Refracting Surfaces', 'lenses-instruments': 'Thin Lenses and the Depth of an Image', 'lenses-instruments-scopes': 'Magnifiers, Microscopes and Telescopes',
    'the-eye': 'The Eye', 'camera': 'The Camera',
    'resolution': 'Circular Apertures and Resolution',
    'double-slit': "Young's Double Slit", 'diffraction-grating': 'Diffraction Grating', 'single-slit': 'Single Slit Diffraction',
    'thin-films': 'Thin Film Interference', 'electron-diffraction': 'Electron Diffraction and de Broglie Waves',
    'x-ray-diffraction': 'X-Ray Diffraction', 'em-waves': 'Electromagnetic Waves: Fields, Intensity and Pressure',
    'motion-graphs': 'Motion Graphs', 'projectile-drag': 'Projectiles and Air Resistance', 'forces': 'Friction and Work',
    'potential-curves': 'Potential Energy Diagrams', 'impulse': 'Impulse and Momentum', 'collisions': 'Momentum and Collisions',
    'rotation': 'Torque and Angular Momentum', 'kepler-orbits': "Kepler's Third Law", 'stress-strain': "Young's Modulus", 'shear-bulk': 'Shear and Bulk Moduli',
    'fluids': 'Pressure, Buoyancy and Flow', 'viscometer': 'Viscosity', 'pipe-flow': 'Pipe Flow and Turbulence', 'cavendish': 'Measuring G', 'terminal-velocity': 'Terminal Velocity', 'springs': 'Spring Constant', 'springs-driven': 'Driven Oscillator and Resonance', 'springs-series-parallel': 'Springs in Series and Parallel', 'normal-modes': 'Normal Modes',
    'pendulum': 'Measuring g', 'measurement-uncertainty': 'Random Scatter and Bias', 'atwood': "Atwood's Machine", 'rotational-dynamics': 'Rotational Inertia', 'gyroscope': 'Gyroscope Precession', 'circular-motion': 'Speed Limits on Curves and Loops', 'rocket': 'The Rocket Equation', 'induction': 'Charging by Induction', 'neutral-attraction': 'Attracting a Neutral Insulator',
    'michelson': 'Michelson Interferometer',
    'holography': 'Holography: Fringes and Images',
    'gravity-near-earth': 'How g Changes with Height and Latitude', 'tides': 'Tidal Forces', 'gps-clocks': 'GPS Clocks and Relativity',
    'relative-motion': 'Relative Motion', 'apparent-weight': 'Apparent Weight', 'center-of-mass': 'Center of Mass',
    'coulomb-sandbox': 'Electric Field and Potential', 'coulomb-sandbox-energy': 'Rings, Arcs and Potential Energy', 'gauss-law': "Gauss's Law", 'capacitors': 'Capacitance and Dielectrics', 'capacitors-spheres': 'Spherical Capacitors, Polarization and Breakdown',
    'resistivity': 'Resistivity', 'current-sheet': 'Current in a Sheet', 'dc-circuits': "Kirchhoff's Rules", 'rc-circuits': 'RC Time Constant',
    'rlc-transients': 'RLC Oscillations and Damping', 'ac-circuits': 'AC Resonance', 'ac-reactance': 'Reactance and Phase', 'ac-power': 'Power in an AC Circuit',
    'magnetic-force': 'Orbits and the Magnetic Bottle', 'magnetic-force-hall': 'The Hall Effect', 'wire-force': 'Magnetic Force on a Wire', 'faraday': "Faraday's Law", 'faraday-mutual-induction': 'Mutual Induction and Motional emf',
    'string-density': 'Linear Density of a String', 'standing-waves': 'Standing Waves on a String', 'polarization': 'Polarization',
    # standalone activities
    'measurement-and-units': 'Units and Dimensions', 'estimation-and-evidence': 'Estimates and Uncertainty',
    # acoustics
    'resonators': 'Speed of Sound', 'timbre': 'Timbre and Harmonics', 'sampling-aliasing': 'Sampling and Aliasing', 'faraday-waves': 'Faraday Waves', 'acoustic-levitation': 'Acoustic Levitation',
    'chladni': 'Chladni Plates', 'doppler': 'Doppler Effect and Shock Waves',
    # modern, Vol. 3 ch. 9 to 11
    'radioactive-decay': 'Measuring a Half Life', 'decay-chains': 'Parent and Daughter',
    'alpha-and-beta-decay': 'Alpha and Beta Decay',
    'binding-energy': 'The Curve of Binding Energy',
    'gamma-spectroscopy': 'Calibrating a Detector', 'gamma-absorption': 'Absorbing Gamma Rays',
    'hubble-law': 'Measuring the Hubble Constant',
    'nuclear-reactions': 'Nuclear Reactions', 'critical-mass': 'Chain Reactions and Critical Size', 'fusion-gamow': 'Fusion and the Gamow Peak',
    'radiation-dose': 'Radiation Dose and Shielding',
    'particle-reactions': 'Conservation Laws for Particle Reactions', 'quark-model': 'Building Hadrons from Quarks', 'invariant-mass': 'Invariant Mass in a Bubble Chamber',
    'lattice-energy': 'Lattice Energy of Ionic Crystals', 'energy-bands': 'Energy Bands in a Chain of Atoms', 'energy-bands-periodic': 'Energy Bands in a Periodic Potential', 'semiconductor-doping': 'Carriers in Doped Silicon',
    'pn-junction': 'The pn Junction and LEDs',
    'junction-transistor': 'A Real Diode and the Junction Transistor',
    'cosmic-expansion': "Hubble's Law and the Age of the Universe", 'thermal-history': 'Thermal History of the Universe', 'big-bang-helium': 'Helium from the First Three Minutes',
    'molecular-bonds': 'Ionic and Covalent Bonds', 'hcl-spectrum': 'The Infrared Spectrum of HCl', 'hcl-spectrum-light': 'Molecules and Light',
    # modern, Vol. 3 ch. 7 and 8
    'orbital-magnetic-moment': 'The Orbital Magnetic Moment', 'stern-gerlach': 'The Stern–Gerlach Experiment', 'zeeman-effect': 'The Zeeman Effect',
    'periodic-table': 'Shells and the Periodic Table', 'x-ray-spectra': "X-Ray Spectra and Moseley's Law",
    'meissner-effect': 'The Meissner Effect and the Critical Field',
    'bose-einstein-condensation': 'Bose–Einstein Condensation',
    'exoplanets': 'Finding Exoplanets',
    # astro, 2026-10-24
    'seasons': 'Sunlight Through the Year', 'moon-phases': 'Phases and the Lunar Month', 'lagrange-points': 'Orbits Near the Lagrange Points',
    'rotation-curves': 'Weighing a Galaxy',
    'comet-tails': 'Comet Tails, Comet Orbits and Meteor Showers', 'habitable-zones': 'Habitable Zones and the Drake Equation',   # GenEd astronomy, 2026-11-17
    'star-formation': 'From Cold Cloud to Star', 'pulsar-spin': 'Spinning Up a Pulsar', 'interstellar-medium': 'Dust, Glowing Gas and the 21 cm Line', 'binary-masses': 'Weighing Binary Stars',   # GenEd astronomy, group B, 2026-11-17
    'galaxy-center': 'Finding the Center of the Galaxy and Weighing It', 'galaxy-tides': 'When Galaxies Collide', 'quasar-engine': 'Inside a Quasar', 'cluster-dark-matter': 'Weighing a Cluster of Galaxies',   # GenEd astronomy, group C, 2026-11-17
    'star-lifetimes': 'How Long Can a Star Shine?', 'sunspot-cycle': 'Sunspots and the Solar Cycle', 'star-census': "Counting the Sun's Neighbors", 'stellar-temperature': 'Star Colors, Lines and Temperature',   # GenEd astronomy, group A, 2026-11-17
    'cosmic-fate': 'How Will the Universe End?', 'black-hole-chirp': 'The Chirp of Merging Black Holes', 'equivalence-principle': 'Gravity or Acceleration?',   # GenEd astronomy, group D, 2026-11-17
    'black-holes': 'Gravitational Lensing', 'black-holes-near': 'Near a Black Hole', 'hr-diagram': 'Stellar Evolution', 'hr-diagram-cluster': 'Star Clusters', 'nearest-brightest': 'The Nearest Stars and the Brightest Stars',
    'ubv-colors': 'Star Colors Through U, B and V Filters', 'main-sequence-fitting': 'Distances from the Main Sequence',
    'cepheid-photometry': 'Measuring a Cepheid on CCD Images', 'galactic-habitable-zone': 'The Galactic Habitable Zone', 'eclipsing-binary': 'Eclipsing Binary Stars', 'hydrogen-in-stars': 'Why Balmer Lines Peak in A Stars', 'white-dwarf-cooling': 'White Dwarf Cooling and Crystallization',
    'ising': 'The Ising Phase Transition',
    # Astro 2203 intro worksheets (COURSE_HANDOUTS), 2026-10-25
    'intro-seasons': 'Why We Have Seasons (Astro 2203)',
    'intro-sidereal-day': 'Sidereal Days, Solar Days and Sundials (Astro 2203)',
    'intro-constellations-3d': 'Constellations in 3D (Astro 2203)',
    'intro-solar-system-formation': 'Building a Solar System (Astro 2203)',
    'intro-craters': 'Craters and the Ages of the Moon\'s Surface (Astro 2203)',
    'intro-mars-ages': 'Dating the Surface of Mars (Astro 2203)',
    'intro-kepler': "Kepler's Laws from Earth to Pluto (Astro 2203)",
    'intro-gravity': 'Gravity from the Ground to Orbit (Astro 2203)',
    'intro-scale': 'How Big Is the Solar System? (Astro 2203)',
    'intro-moon': 'Phases of the Moon and Eclipse Seasons (Astro 2203)', 'intro-precession': 'A Spinning Top and the Wandering Pole Star (Astro 2203)',
    'intro-stellarium-sky': 'Reading the Sky with Stellarium (Astro 2203)',
    'intro-celestial-sphere': 'The Sky and the Celestial Sphere (Astro 2203)',
    'intro-telescope': 'Building a Telescope (Astro 2203)', 'intro-resolution': 'Seeing Fine Detail (Astro 2203)', 'intro-aberrations': 'Fixing a Blurry Telescope (Astro 2203)',
    'intro-mirrors': 'Lenses, Mirrors and Color (Astro 2203)', 'intro-blackbody': 'Star Colors and Temperatures (Astro 2203)',
    'intro-spectra': 'Fingerprints of the Elements (Astro 2203)', 'intro-em-spectrum': 'The Electromagnetic Spectrum (Astro 2203)',
    'intro-planet-temperatures': 'Planet Temperatures and Habitable Zones (Astro 2203)',
    'intro-retrograde': 'Retrograde Motion and Synodic Periods (Astro 2203)', 'intro-retrograde-venus': 'Venus and the World Models (Astro 2203)', 'intro-seeing': 'Seeing and Adaptive Optics (Astro 2203)',
    'intro-giant-planets': 'Giant Planets, Rings and Moons (Astro 2203)',
    'mp-photon-interactions': 'Photon Interactions in Matter',
    'mp-photon-interactions-beams': 'Photon Beams in Matter: Attenuation, Buildup and Beam Hardening',
    'mp-radiobiology': 'Radiobiology: Cell Survival, Oxygen and the Clonogenic Assay',
    'mp-radiobiology-fractionation': 'Radiobiology: Fractionation and Proton RBE',
    'intro-resonances': 'Orbital Resonances (Astro 2203)',
    'intro-inside-a-planet': 'Inside a Planet (Astro 2203)',
    'mp-kerma-equilibrium': 'Kerma, Dose and Charged Particle Equilibrium (Medical Physics)', 'mp-proton-calibration': 'Calibrating a Proton Beam: TRS-398 Step by Step (Medical Physics)',
    'mp-technetium-generator': 'A Technetium Generator (Medical Physics)', 'mp-x-ray-filtration': 'Filtration and Half Value Layer (Medical Physics)',
    'mp-shielding-barrier': 'Shielding a PET Uptake Room (Medical Physics)', 'mp-ultrasound-attenuation': 'Attenuation in Tissue (Medical Physics)',
    'mp-charged-particles': 'Stopping Power and Range (Medical Physics)',
    'mp-charged-particles-bragg': 'The Bragg Peak and Slabs (Medical Physics)',
    'mp-bragg-peak': 'The Bragg Peak and the Spread Out Bragg Peak (Medical Physics)',
    'mp-proton-qa': 'Proton Therapy QA: Morning Checks, Drift and Patient Plans (Medical Physics)',
    'mp-shielding-rooms': 'Shielding Rooms: CT, Linac Vault and Proton Room (Medical Physics)',
    'color-vision': 'Cones, Mixing and Filters', 'galton-board': 'Chance, the Binomial and the Bell Curve', 'numerical-methods': 'How Good Is a Computed Motion?', 'vector-fields-work': 'Work Along Different Paths', 'meter-loading': 'Meter Loading', 'quantum-coin': 'Superposition and Measurement',
    'intro-exoplanets': 'Finding Planets Around Other Stars (Astro 2203)', 'intro-tides': 'Tides: Two Bulges, the Moon and the Sun (Astro 2203)',
    'intro-lagrange': 'Lagrange Points: Trojan Asteroids and Parking Spots in Space (Astro 2203)',
    'intro-parallax': 'Parallax: Measuring the Distance to a Star (Astro 2203)',
    'intro-atmospheres': 'Why Small, Hot Planets Lose Their Air (Astro 2203)',
    'mp-ct-range': 'CT Numbers and Proton Range: Calibration and Stopping Power (Medical Physics)',
    'mp-ct-range-margins': 'CT Numbers and Proton Range: Range Errors and Margins (Medical Physics)',
    'mp-ct-reconstruction': 'CT Image Reconstruction: From Projections to an Image (Medical Physics)',
    'slope-fields-cooling': 'Slope Fields: Cooling Tea and a Growing Culture',
    'integrals-error-order': 'How Fast Do Riemann Sums Converge?',
    # algebra based worksheets for high school Physics and College Physics 2e, 2026-11-19
    'hs-simple-machines': 'Simple Machines: Mechanical Advantage and Efficiency', 'hs-series-parallel': 'Series and Parallel Circuits',
    'hs-energy-skate': 'Energy on a Track: Height, Speed and Friction', 'hs-projectiles': 'Projectiles: Sideways and Up',
    'hs-half-life': 'Half Life and Radioactive Dating', 'hs-heat-engines': 'Heat Engines and Refrigerators',
    'surface-tension': 'Surface Tension and Capillary Rise',
    'osmosis': 'Diffusion and Osmosis: Random Walks, Osmotic Pressure and Red Cells',
    'derivatives-reading-graphs': 'Reading Derivatives from a Graph',
    # statistics for physics, on two physics demos (2026-11-19)
    'g-statistics': 'Is g Really 9.81? Statistics on a Pendulum', 'counting-statistics': 'Counting Statistics',
    'errors-and-power': 'Type I Errors, Type II Errors and Power',
    'one-way-anova': 'One Way ANOVA: Gaps, Spreads and False Alarms',
    'regression-fit': 'Fitting a Line and Judging the Fit',
    'describing-data': 'Describing a Data Set: Center, Spread and One Bad Timing',
    'sampling-methods': 'How You Sample Matters', 'central-limit-theorem': 'The Central Limit Theorem', 'ci-coverage': 'What 95 % Confident Means',
    'ws-probability': 'Dice and Cards: Predict, Simulate, Compare',
    'ws-chi-square': 'Chi-Square Tests: A Loaded Die, Decay Counts and a Table',
    'nerve-signals': 'Nerve Signals and the ECG: Conduction Speed and the Heart\'s Axis',
    'quantum-tunneling': 'Quantum Tunneling', 'energy-levels': 'Energy Levels in a Box and a Spring', 'uncertainty-principle': 'The Uncertainty Principle', 'hydrogen-atom': 'The Hydrogen Atom', 'laser-threshold': 'Laser Threshold, Efficiency and Cavity Modes', 'spin-resonance': 'Spin Resonance',
}


def handout_courses(h):
    """The courses a handout was written for: the course titles named after the · on its second line ("Student laboratory ·
    Physics II and Modern Physics"), matched against the titles in the map, so a new course is picked up by its title; plus
    any course whose COURSE_HANDOUTS lists it."""
    if h not in _OWNERS:
        titles = {c['title']: c['id'] for c in json.loads(MAP.read_text())['courses']}
        p = ROOT / 'curriculum' / 'labs' / 'students' / f'{h}.md'
        lines = p.read_text().split('\n') if p.exists() else []
        line = lines[1].split('·', 1)[1] if len(lines) > 1 and '·' in lines[1] else ''
        out = set()
        for t in sorted(titles, key=len, reverse=True):   # longest first: Physics II before Physics I
            if re.search(re.escape(t) + r'(?!\w)', line):
                out.add(titles[t]); line = line.replace(t, '')
        out |= {c for c, src in SAME_AS.items() if src in out}
        _OWNERS[h] = out | {c for c, hs in COURSE_HANDOUTS.items() if h in hs}
    return _OWNERS[h]


_OWNERS = {}


def course_handouts(cid, demo):
    """As _course_handouts; a course that MERGED folds others into (or INCLUDED adds others to) lists each such course's
    worksheets on the card in turn (its own first), without repeats."""
    fold = {**MERGED, **INCLUDED}
    if '_course' in demo and cid in fold.values():
        out = []
        for c in [cid] + [s for s, t in fold.items() if t == cid]:
            if c in demo['_course']:
                out += [h for h in _course_handouts(c, demo) if h not in out]
        return out
    return _course_handouts(cid, demo)


def _course_handouts(cid, demo):
    """The demo's handouts (with a students/<h>.md) that course cid shows (Steve, 2026-10-25): the ones written for that course
    (handout_courses). A course with none of its own on this demo shows them all, except those written only for a course
    in COURSE_HANDOUTS (Astro 2203's intro worksheets); a course in COURSE_HANDOUTS never borrows another course's, unless it is
    in WARM_UPS (Medical Physics), which lists its own and then the rest as warm ups.
    The demo's Handout and worksheet menu shows the same list when the demo was opened from that course (demos/lib/nav.js)."""
    hs = [h for h in demo.get('handouts') or [] if (ROOT / 'curriculum' / 'labs' / 'students' / f'{h}.md').exists()]
    own = [h for h in hs if cid in handout_courses(h)]
    rest = [h for h in hs if h not in own and not (handout_courses(h) and handout_courses(h) <= set(COURSE_HANDOUTS))]
    if cid in WARM_UPS:   # its own first, then the rest as warm ups
        return own + rest
    return own if own or cid in COURSE_HANDOUTS else rest


def handout_label(h, i=None):
    return f'Worksheet{f" {i}" if i else ""}: {HANDOUT_TOPIC[h]}'


def course_label(cid, h, i=None):
    """handout_label, marked (warm up) where a WARM_UPS course borrows another course's worksheet. On the page of the course a
    worksheet title names in parentheses ("... (Astro 2203)"), the name is left off: the page already says which course it is
    (QoL sweep, 2026-11-08)."""
    out = handout_label(h, i)
    if cid in TITLE and out.endswith(f' ({TITLE[cid]})'):
        out = out[:-len(f' ({TITLE[cid]})')]
    return out + (' (warm up)' if cid in WARM_UPS and cid not in handout_courses(h) else '')


def unit_dates(cid, u):
    """A course week's class days and its required worksheet (unit 'dates', 'required'; Astro 2203, 2026-10-26), for the meta row."""
    out = f'<span>{esc(u["dates"])}</span>' if u.get('dates') else ''
    if u.get('required'):
        out += (f'<span>Required: <a href="curriculum/labs/students/{u["required"]}.html?course={cid}">'
                f'{esc(course_label(cid, u["required"]))}</a></span>')
    elif u.get('dates') and not u.get('review'):
        out += '<span>No required worksheet</span>'
    return out


def week_section(u, us, ukeys, names, fresh, seen, activity_names, activities, demos, cards, notes, cid, first_unit):
    """One week of a course laid out by weeks (Astro 2203). Steve 2026-11-20: students see only what is required first, in its
    own part; everything else sits in a separate Supplementary part that stays closed until opened, so a week never overwhelms.
    Required: the demo with the week's required worksheet (unit 'required'), as one card with Open demo and the worksheet.
    Supplementary: the class days, the other demo cards and worksheets, that demo's other links, and demos carded in other weeks."""
    req = u.get('required')
    rdemo = next((n for n in names if req in course_handouts(cid, demos[n])), None) if req else None
    if req and rdemo:
        rbody = f'''    <ul class="list req-list">
{card(rdemo, demos[rdemo], ukeys, cards, notes, cid, req, hl=4, only=req)}
    </ul>'''
    elif req:
        rbody = f'''    <p class="noreq"><a href="curriculum/labs/students/{req}.html?course={cid}">{esc(course_label(cid, req))}</a></p>'''
    else:
        rbody = '    <p class="noreq">Nothing to hand in this week.</p>'
    items, n_demos, n_sheets = [], 0, 0
    lab, sh = ACT.labels(), ACT.start_here()
    if rdemo:   # the required demo's other links: Start here, its other worksheets, Notes
        more = []
        if rdemo in sh:
            more.append(f'<a href="{ACT.start_href(rdemo, sh[rdemo], "course=" + cid)}">Start here</a> <span class="where">(5 min)</span>')
        hs = course_handouts(cid, demos[rdemo])
        for i, h in enumerate(hs, 1):
            if h != req:
                more.append(f'<a href="curriculum/labs/students/{h}.html?course={cid}">{esc(course_label(cid, h, i if len(hs) > 1 else None))}</a>')
                n_sheets += 1
        if rdemo in notes:
            more.append(f'<a href="notes/{rdemo}.html">Notes</a>')
        if more:
            items.append(f'      <li class="also">More with {esc(cards[rdemo]["title"])}: ' + ' · '.join(more) + '</li>')
    for n in fresh:
        if n != rdemo:
            items.append(card(n, demos[n], ukeys, cards, notes, cid, None, hl=4, view=opened(u, n)))
            n_demos += 1
            n_sheets += len(course_handouts(cid, demos[n]))
    for a in activity_names:
        items.append(activity_card(activities[a], ukeys, cid, h=4))
        n_sheets += 1
    seen = [n for n in seen if n != rdemo]
    if seen:
        def sheets(n):
            hs = [h for h in course_handouts(cid, demos[n]) if h in u.get('worksheets', [])]
            return ''.join(f' with <a href="curriculum/labs/students/{h}.html?course={cid}">{esc(course_label(cid, h))}</a>' for h in hs)
        links = ' · '.join(f'<a href="demos/{n}.html?course={cid}">{esc(cards[n]["title"])}</a>{sheets(n)} '
                           f'<span class="where">(card under <a href="#{first_unit[n]["id"]}">{esc(first_unit[n].get("short", first_unit[n]["title"]))}</a>)</span>'
                           for n in seen)
        items.append(f'      <li class="also">Also used this week: {links}</li>')
        n_demos += len(seen)
        n_sheets += sum(1 for n in seen for h in course_handouts(cid, demos[n]) if h in u.get('worksheets', []))
    plural = lambda k, w: f'{k} {w}{"" if k == 1 else "s"}'
    count = ' and '.join(x for x in [plural(n_demos, 'demo') if n_demos else '', plural(n_sheets, 'worksheet') if n_sheets else ''] if x)
    note = f'\n    <p class="unote-h">This week’s lessons</p>\n    <p class="unote">{esc(u["note"])}</p>' if u.get('note') else ''
    supp = f'''
  <details class="supp">
    <summary><h3 id="{u['id']}-s">Supplementary</h3><span class="supp-sub">{count + ", not handed in" if count else "Not handed in"}</span></summary>{note}
    <ul class="list">
{chr(10).join(items)}
    </ul>
  </details>''' if items or note else ''
    return f'''  <section class="unit week" id="{u['id']}" aria-labelledby="{u['id']}-h">
    <h2 id="{u['id']}-h">{esc(u['title'])}</h2>
    <p class="meta">{f'<span>{esc(u["dates"])}</span>' if u.get('dates') else ''}</p>
  <div class="req-part">
    <h3 id="{u['id']}-r">Required</h3>
{rbody}
  </div>{supp}
  </section>'''


def opened(s, d):
    """A book section or course unit that opens a demo on one of its views ("open": {demo: query} in the map), e.g. the binding
    energy sections open Nuclear Reactions and Binding Energy on The curve of binding energy (2026-12-29)."""
    return (s.get('open') or {}).get(d) or ''


def card(name, demo, unit_secs, cards, notes, cid=None, required=None, hl=3, only=None, view=''):
    """required: the handout this unit requires (a course week, unit 'required'): listed first and marked Required.
    hl: the title's heading level (4 inside a week's Required and Supplementary parts). only: the week's required handout alone,
    with Open demo and no other links (the Required part of a week, Steve 2026-11-20)."""
    c = cards[name]
    q = f'?course={cid}' if cid else ''   # the demo shows this course's worksheets and steps through this course (nav.js)
    if view:   # the unit opens it on one of its views (opened())
        q += ('&' if q else '?') + view
    secs = sorted([s for s in demo['sections'] if (s['vol'], s['sec']) in unit_secs], key=sec_key)
    chips = ''.join(f'<li><span class="sec">{s["vol"]}:{s["sec"]}</span> {esc(s["title"])}</li>' for s in secs)
    links = [f'<a class="go" href="demos/{name}.html{q}">Open demo</a>']
    lab, sh = ACT.labels(), ACT.start_here()
    if only:
        meta = f'<span class="wsm">{ACT.sheet_meta(only, lab.get(only))}</span>' if lab.get(only) else ''
        tip = f' title="Before this: {esc(lab[only]["needs"])}"' if lab.get(only) else ''
        links.append(f'<a class="go2" href="curriculum/labs/students/{only}.html{q}"{tip}>{esc(course_label(cid, only))}{meta}</a>')
    if name in sh and not only:   # Start here, 5 min (2026-11-16)
        links.append(f'<a href="{ACT.start_href(name, sh[name], "course=" + cid if cid else "")}">Start here<span class="wsm">5 min</span></a>')
    hs = [] if only else course_handouts(cid, demo)
    for i, h in sorted(enumerate(hs, 1), key=lambda x: x[1] != required):
        tag = '<strong class="req">Required</strong> ' if h == required else ''
        meta = f'<span class="wsm">{ACT.sheet_meta(h, lab.get(h))}</span>' if lab.get(h) else ''
        tip = f' title="Before this: {esc(lab[h]["needs"])}"' if lab.get(h) else ''
        links.append(f'<a href="curriculum/labs/students/{h}.html{q}"{tip}>{tag}{esc(course_label(cid, h, i if len(hs) > 1 else None))}{meta}</a>')
    if name in notes and not only:
        links.append(f'<a href="notes/{name}.html">Notes</a>')
    role = 'Lab' if demo['role'] == 'lab' else 'Demo'
    flag = flag_html(demo)
    return f'''      <li class="item">
        <a class="pic" href="demos/{name}.html{q}" tabindex="-1" aria-hidden="true">{thumb(name, '')}</a>
        <div class="body">
          <p class="kind"><span class="role role-{demo['role']}">{role}</span>{flag}</p>
          <h{hl}><a href="demos/{name}.html{q}">{esc(c['title'])}</a></h{hl}>
          <p>{c['desc']}</p>{f'{chr(10)}          <ul class="secs" aria-label="Textbook sections">{chips}</ul>' if chips else ''}
          <p class="links">{' '.join(links)}</p>
        </div>
      </li>'''


def activity_card(activity, unit_secs, cid=None, h=3):
    """Standalone worksheet or reading (GPT's renderer patch, 2026-10-22): no demo or thumbnail."""
    secs = sorted([s for s in activity['sections'] if (s['vol'], s['sec']) in unit_secs], key=sec_key)
    chips = ''.join(f'<li><span class="sec">{s["vol"]}:{s["sec"]}</span> {esc(s["title"])}</li>' for s in secs)
    href = activity['url'].removesuffix('.md') + '.html'
    role = 'Worksheet' if activity['kind'] == 'worksheet' else 'Reading and data activity'
    label = course_label(cid, activity['id']) if activity['kind'] == 'worksheet' else f'Reading: {HANDOUT_TOPIC[activity["id"]]}'
    return f'''      <li class="item">
        <div class="body" style="grid-column: 1 / -1">
          <p class="kind"><span class="role">{role}</span></p>
          <h{h}><a href="{esc(href)}">{esc(activity['title'])}</a></h{h}>
          <p>{esc(activity['description'])}</p>
          {f'<ul class="secs" aria-label="Textbook sections">{chips}</ul>' if chips else ''}
          <p class="links"><a class="go" href="{esc(href)}">{esc(label)}</a></p>
        </div>
      </li>'''


def course_page(course, m, cards, notes):
    secs = {(s['vol'], s['sec']): s for s in m['sections']}
    demos = {d['demo']: d for d in m['demos']}
    activities = {a['id']: a for a in m.get('activities', [])}
    cid = course['id']
    title, lede = course['title'], BLURB[cid][1]
    jump, units = [], []
    n_demo, n_activity = set(), set()
    # each demo gets one full card, in the unit that holds it (card_homes); other units link to it in one line
    first_unit = home = card_homes(course, m, cards)
    # a standalone worksheet already linked from a demo card on this page gets no second card of its own (units, 2026-10-24)
    on_cards = {h for u in course['units'] for x in u['sections'] for d in secs[(x['vol'], x['sec'])]['demos']
                if d in demos and cid in demos[d]['course'] and d in cards for h in demos[d].get('handouts', [])}
    sched = [u for u in course['units'] if u.get('schedule')]
    weekly = any(u.get('dates') for u in course['units'])   # a course laid out by weeks: Required, then a closed Supplementary part
    for u in [u for u in course['units'] if not u.get('schedule')]:
        us = [secs[(x['vol'], x['sec'])] for x in u['sections']]
        ukeys = {(s['vol'], s['sec']) for s in us}
        names = []
        for d in [d for s in sorted(us, key=sec_key) for d in s['demos']] + u.get('demos', []):   # unit.demos: demos with no textbook section
            if d not in names and d in demos and cid in demos[d]['course'] and d in cards:
                names.append(d)
        activity_names = list(dict.fromkeys(a for a in [a for s in sorted(us, key=sec_key) for a in s.get('activities', [])] + u.get('activities', [])
                                            if a in activities and cid in activities[a]['course']
                                            and not set(activities[a].get('handouts', [])) <= on_cards))
        n_demo.update(names)
        n_activity.update(activity_names)
        covered = sum(1 for s in us if s['status'] == 'usable')
        gaps = [s for s in sorted(us, key=sec_key) if s['status'] != 'usable']
        opt = u['requirement'] == 'optional'
        jump.append(f'<li><a href="#{u["id"]}"{" class=\"opt\"" if opt else ""}>{esc(u.get("short", u["title"]))}</a></li>')   # short: a shorter jump label
        fresh = [n for n in names if home[n] is u]
        seen = [n for n in names if home[n] is not u]
        def unit_view(n):   # the unit's own "open", or the view every one of its sections listing the demo opens it on
            ws = [opened(x, n) for x in us if n in x['demos']]
            return opened(u, n) or (ws[0] if ws and all(w == ws[0] for w in ws) else '')
        items = [card(n, demos[n], ukeys, cards, notes, cid, u.get('required'), view=unit_view(n)) for n in fresh]
        items.extend(activity_card(activities[a], ukeys, cid) for a in activity_names)
        if seen:
            def where(n):
                refs = ', '.join(f'{s["vol"]}:{s["sec"]}' for s in sorted([x for x in demos[n]['sections'] if (x['vol'], x['sec']) in ukeys], key=sec_key))
                return f'(card under <a href="#{first_unit[n]["id"]}">{esc(first_unit[n]["title"])}</a>{"; " + refs if refs else ""})'
            def sheets(n):   # unit.worksheets: a worksheet on a demo carded elsewhere that this unit is about, named on the line
                hs = [h for h in course_handouts(cid, demos[n]) if h in u.get('worksheets', [])]
                return ''.join(f' with <a href="curriculum/labs/students/{h}.html?course={cid}">{esc(course_label(cid, h))}</a>' for h in hs)
            links = ' · '.join(f'<a href="demos/{n}.html?course={cid}">{esc(cards[n]["title"])}</a>{sheets(n)} <span class="where">{where(n)}</span>' for n in seen)
            items.append(f'      <li class="also">Also used in this unit: {links}</li>')
        if u.get('review'):   # a test week: link back to the demos of the units it covers
            rev = [x for x in course['units'] if x['id'] in u['review']]
            rlinks = ' · '.join(f'<a href="#{x["id"]}">{esc(x["title"])}</a>' for x in rev)
            back = list(dict.fromkeys(n for x in rev for n in x.get('demos', []) if n in cards and n in demos and cid in demos[n]['course']))
            items.append(f'      <li class="also">Review the units {rlinks}. Their demos: '
                         + ' · '.join(f'<a href="demos/{n}.html?course={cid}">{esc(cards[n]["title"])}</a>' for n in back) + '</li>')
        grid = '\n'.join(items) if items else '      <li class="none">No activity for this unit yet.</li>'
        gap_html = ''
        if gaps:
            rows = ''.join(f'<li><span class="sec">{s["vol"]}:{s["sec"]}</span> {esc(s["title"])}'
                           f'<span class="st st-{s["status"]}">{"partly covered" if s["status"] == "needs-feature" else "no activity yet"}</span></li>' for s in gaps)
            gap_html = f'''
    <details class="gaps">
      <summary>Sections without a full activity <span class="n">{len(gaps)}</span></summary>
      <ul>{rows}</ul>
    </details>'''
        if weekly and u.get('dates') and not u.get('review'):
            units.append(week_section(u, us, ukeys, names, fresh, seen, activity_names, activities, demos, cards, notes, cid, first_unit))
            continue
        units.append(f'''  <section class="unit{" optional" if opt else ""}" id="{u['id']}" aria-labelledby="{u['id']}-h">
    {'<p class="optnote">Optional, after the required sequence</p>' if opt else ''}
    <h2 id="{u['id']}-h">{esc(u['title'])}</h2>
    <p class="meta">{f'<span>{chapters_of(us)}</span><span>{covered} of {len(us)} sections with an activity</span>' if us else ('<span>Test review</span>' if u.get('review') else '' if cid in NO_BOOK else '<span>Not in the textbook</span>')}{unit_dates(cid, u)}</p>{f'{chr(10)}    <p class="unote">{esc(u["note"])}</p>' if u.get('note') else ''}
    <ul class="list">
{grid}
    </ul>{gap_html}
  </section>''')
    if sched:
        jump.append(f'<li><a href="#{sched[0]["schedule"]}">{esc(TITLE[sched[0]["schedule"]])} schedule</a></li>')
        units.append(schedule_section(sched, demos, cards, first_unit))
    vols = sorted({x['vol'] for u in course['units'] for x in u['sections']})
    books = ' · '.join(f'<a href="{BOOK_URL[v]}">{BOOK[v]}</a>' for v in vols)
    weeks = [u for u in course['units'] if u.get('dates') and not u.get('review')]
    first = (f'<li><span><strong>{len(weeks)}</strong> weeks</span></li><li><span><strong>{sum(1 for u in course["units"] if u.get("review"))}</strong> tests</span></li>'
             if weeks else f'<li><span><strong>{len(course["units"]) - len(sched)}</strong> units</span></li>')
    facts = (first + f'<li><span><strong>{len(n_demo)}</strong> demos and labs</span></li>'
             + (f'<li><span>Free textbook: {books}</span></li>' if vols else ''))
    if cid in NO_BOOK:   # no textbook readings: count the worksheets on its cards (and any standalone ones)
        n_activity = n_activity | {h for d in n_demo for h in course_handouts(cid, demos[d])}
    if n_activity:
        facts += (f'<li><span><strong>{len(n_activity)}</strong> worksheet{"s" if len(n_activity) != 1 else ""}'
                  f'{"" if cid in NO_BOOK else " and readings"}</span></li>')
    how = ('Units follow the course schedule, one per topic, with a review unit before each test. A demo can appear in more than one unit: '
           'it has one card, in the first unit that uses it, and later units link to it.') if cid in NO_BOOK else None
    if cid == 'medical-physics':
        how = ('Units follow the radiation physics topics, from sources to imaging. A demo can appear in more than one unit: it has one card, in the first '
               'unit that uses it, and later units link to it. Cards marked Coming are demos being built for this module.')
    inc = [x for x, t in INCLUDED.items() if t == cid]
    if inc:
        how = ('Units follow the topics, and a demo from another course or module is listed where it fits. Each card lists this module’s '
               'worksheets, then the introductory ' + ' and '.join(f'<a href="{x}.html">{esc(TITLE[x])}</a>' for x in inc) + ' worksheets. '
               'Section numbers are volume:section in OpenStax University Physics.')
    if any(u.get('required') for u in course['units']):   # a course laid out by weeks (Astro 2203, 2026-10-26)
        how = ('Units follow the weeks of the course, with each test where it falls. Each week opens with what is required: the demo and the '
               'worksheet you hand in. Everything else for the week, including the lessons, sits below it under Supplementary, closed until you '
               'open it; nothing there is handed in. A demo can appear in more than one week: it has one card, in the week that needs it most, '
               'and other weeks link to it.')
    if cid in SAME_AS:
        t = next(x['title'] for x in m['courses'] if x['id'] == SAME_AS[cid])
        how = ('Units follow the lectures, one per set of lecture notes, then the rest of the course in the order of the syllabus. Each card lists the '
               f'{esc(t)} worksheets. A demo can appear in more than one lecture: it has one card, in the first lecture that uses it, and later '
               'lectures link to it. Section numbers are volume:section in OpenStax University Physics, and sections with no activity yet are '
               f'listed under each unit. Every demo here is also on the <a href="{SAME_AS[cid]}.html">{esc(t)}</a> page, by topic.')
    if cid in INCLUDED:
        t = next(x['title'] for x in m['courses'] if x['id'] == INCLUDED[cid])
        how = (how or ('Units follow the course schedule, one per topic, with a review unit before each test. A demo can appear in more than one unit: '
               'it has one card, in the first unit that uses it, and later units link to it.')) + (
               f' Every demo here is also on the <a href="{INCLUDED[cid]}.html">{esc(t)}</a> page, with the other astronomy demos.')
    if sched:
        how = (f'Units follow the topics, and a demo from another course or module is listed where it fits. At the bottom, the '
               f'{TITLE[sched[0]["schedule"]]} schedule lists the same demos topic by topic with that course\u2019s introductory worksheets. '
               'Section numbers are volume:section in OpenStax University Physics.')
    return page_shell(title, BLURB[cid][0], lede, facts, ''.join(jump), '\n'.join(units), (how or
                      ('Units follow the textbook chapters.' if cid in MODULES else 'Units follow the course schedule.')
                      + ' Section numbers are volume:section in OpenStax University Physics. A demo can appear in more than one unit. Sections with no activity yet are listed under each unit.')
                      + ' Looking for one subject? Every demo is also under <a href="index.html#topics">All demos by topic</a>.', tab='courses',
                      hero_extra=OFFLINE_BUTTON if cid in OFFLINE else '')


TITLE = {'astro-2203': 'Astro 2203'}   # a folded course's name on the page it was folded into


def schedule_section(sched, demos, cards, first_unit):
    """A folded course's schedule (MERGED): one row per topic with each demo, opened with ?course=<folded course> so it steps
    through the schedule and picks that course's worksheets (nav.js, COURSE_WS), and that course's worksheets on it."""
    src = sched[0]['schedule']
    rows = []
    for u in sched:
        if u.get('review'):
            rev = [x for x in sched if x['id'] in u['review']]
            body = '<p class="unote">Review the topics ' + ' · '.join(f'<a href="#{x["id"]}">{esc(x["title"])}</a>' for x in rev) + '.</p>'
        else:
            parts = []
            for n in dict.fromkeys(u.get('demos', [])):
                if n not in demos or n not in cards:
                    continue
                hs = _course_handouts(src, demos[n])
                ws = ''.join(f' <a class="ws" href="curriculum/labs/students/{h}.html">{esc(handout_label(h, i if len(hs) > 1 else None))}</a>'
                             for i, h in enumerate(hs, 1))
                where = (f' <span class="where">(card under <a href="#{first_unit[n]["id"]}">{esc(first_unit[n]["title"])}</a>)</span>'
                         if n in first_unit else '')
                parts.append(f'<li><a href="demos/{n}.html?course={src}">{esc(cards[n]["title"])}</a>{ws}{where}</li>')
            body = f'<ul>{"".join(parts)}</ul>' if parts else '<p class="unote">No activity for this topic yet.</p>'
        note = f'<p class="unote">{esc(u["note"])}</p>' if u.get('note') else ''
        rows.append(f'    <li class="topic" id="{u["id"]}"><h3>{esc(u["title"])}</h3>{note}{body}</li>')
    n_rev = sum(1 for u in sched if u.get('review'))
    return (f'  <section class="unit schedule" id="{src}" aria-labelledby="{src}-h">\n'
            f'    <h2 id="{src}-h">{esc(TITLE[src])} schedule</h2>\n'
            f'    <p class="meta"><span>{len(sched) - n_rev} topics</span><span>{n_rev} test reviews</span></p>\n'
            f'    <p class="unote">For the {esc(TITLE[src])} class: the topics in the order of the course, each with its demos and the introductory '
            f'worksheets written for it. These links open the demos with the {esc(TITLE[src])} worksheets.</p>\n'
            f'    <ol class="topics">\n' + '\n'.join(rows) + '\n    </ol>\n  </section>')


# Topics and the textbook (Steve, 2026-10-28): besides the courses, the home page lists every demo by subject (curriculum/topics.json,
# one page per topic in topics/) and every OpenStax section with the demos that serve it (openstax.html). A demo lives once, at
# demos/<name>.html; courses, topics and the textbook only point at it. Opened from a topic page, a demo steps through that topic
# (nav.js) and keeps every worksheet; course pages, ?course= links and Canvas are unchanged.
TOPICS = ROOT / 'curriculum' / 'topics.json'
# The courses listed on the home page (Steve, 2026-10-28: "in courses we only have Astro 2203 right now", the rest is covered by the
# topics; new courses get added here as he adds them). The other course pages stay online, unlisted, for Canvas and old links.
LISTED = ['astro-2203']
# Download this course (Steve 2026-11-16): a button on these course pages that puts together a zip of every demo, worksheet and
# notes page the page links to, with the How this works videos, in the browser from the site as it is (demos/lib/vdoffline.js).
# Start with Astro 2203; add a course id to give another course page the button.
OFFLINE = {'astro-2203'}
OFFLINE_BUTTON = ('\n    <p class="dl-course"><button type="button" class="vd-dl-course" id="dlCourse" aria-haspopup="dialog">'
                  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M4.5 6.8 8 10.3l3.5-3.5M2.5 11.5v2h11v-2"/></svg>'
                  'Download this course</button> <span>Every demo and worksheet, to use without the internet</span></p>'
                  '\n    <script src="demos/lib/vdoffline.js" defer></script>'
                  '<script>/* tools/courses.py: Download this course (demos/lib/vdoffline.js) */ document.getElementById(\'dlCourse\')'
                  '.addEventListener(\'click\', function () { if (window.VDOffline) VDOffline.dialog(\'course\'); });</script>')
VOL_ABOUT = {1: 'Mechanics, waves and sound', 2: 'Thermodynamics, electricity and magnetism', 3: 'Optics and modern physics'}
# OpenStax Astronomy 2e by section (Steve 2026-11-19: "astro OpenStax categories, like we have for the university physics"):
# curriculum/astronomy-map.json lists every section with its demos and the worksheets that fit it, and groups the 30 chapters in
# four parts, which are the home page tiles and the bar on openstax-astronomy.html. Its own map, so the University Physics
# section numbers in search, topic cards and nav.js stay as they are.
ASTRO_MAP = ROOT / 'curriculum' / 'astronomy-map.json'
# OpenStax Calculus Volumes 1 to 3 by section (Steve 2026-11-19, the Calculus demos): curriculum/calculus-map.json, one part per
# volume (home page tiles and the bar on openstax-calculus.html). Section numbers restart in each volume, so anchors carry it.
CALC_MAP = ROOT / 'curriculum' / 'calculus-map.json'
CALC_ABOUT = {1: 'Functions, limits, derivatives and integrals', 2: 'Integration, differential equations, series and polar curves',
              3: 'Vectors, several variables, multiple integrals and vector calculus'}


def load_topics(cards):
    """curriculum/topics.json, checked: every catalog demo in at least one topic, every topic demo in the catalog, ids unique."""
    t = json.loads(TOPICS.read_text())
    ids = [x['id'] for f in t['families'] for x in f['topics']]
    placed = {d for f in t['families'] for x in f['topics'] for d in x['demos']}
    missing, unknown = [n for n in cards if n not in placed], sorted(placed - set(cards))
    if missing or unknown or len(ids) != len(set(ids)):
        raise SystemExit(f'curriculum/topics.json: in no topic {missing}; not in the catalog {unknown}; repeated ids {sorted({i for i in ids if ids.count(i) > 1})}')
    return t


def topics_of(t):
    """{demo: [(family, topic)]} in topics.json order."""
    out = {}
    for f in t['families']:
        for x in f['topics']:
            for d in x['demos']:
                out.setdefault(d, []).append((f, x))
    return out


def all_handouts(demo):
    return [h for h in demo.get('handouts') or [] if (ROOT / 'curriculum' / 'labs' / 'students' / f'{h}.md').exists()]


def topic_card(name, demo, topic, where, cards, notes, ctitle):
    """A demo card on a topic page: every worksheet (as the demo's own Handout and worksheet menu has them), the courses and
    modules that use it, and the other topics it is in. Its links open the demo with ?topic= so it steps through this topic."""
    c, q = cards[name], f'?topic={topic["id"]}'
    if topic.get('open', {}).get(name):   # a topic that opens a demo on one of its views ("open": {demo: query}), e.g. Kepler's Laws' Draw the ellipse
        q += '&' + topic['open'][name]
    hs = all_handouts(demo)
    lab, sh = ACT.labels(), ACT.start_here()
    links = [f'<a class="go" href="demos/{name}.html{q}">Open demo</a>']
    if name in sh:   # Start here, 5 min (and Explore further, 15 min), 2026-11-16
        links.append(f'<a href="{ACT.start_href(name, sh[name], "topic=" + topic["id"])}">Start here<span class="wsm">5 min{" · explore 15 min" if sh[name].get("explore") else ""}</span></a>')
    links += [f'<a href="curriculum/labs/students/{h}.html">{esc(handout_label(h, i if len(hs) > 1 else None))}'
              + (f'<span class="wsm">{ACT.sheet_meta(h, lab.get(h))}</span>' if lab.get(h) else '') + '</a>' for i, h in enumerate(hs, 1)]
    if name in notes:
        links.append(f'<a href="notes/{name}.html">Notes</a>')
    used = [x for x in demo['course'] if x in ctitle and x not in SAME_AS]
    rows = []
    if used:
        rows.append('In ' + ' · '.join(f'<a href="{x}.html">{esc(ctitle[x])}</a>' for x in used))
    others = [x for _, x in where if x['id'] != topic['id']]
    if others:
        rows.append('Also under ' + ' · '.join(f'<a href="topics/{x["id"]}.html">{esc(x["title"])}</a>' for x in others))
    secs = sorted(demo['sections'], key=sec_key)
    if secs:
        rows.append('OpenStax ' + ' '.join(f'<span class="sec">{s["vol"]}:{s["sec"]}</span>' for s in secs[:6]) + (' …' if len(secs) > 6 else ''))
    needs = [(i, lab[h]['needs']) for i, h in enumerate(hs, 1) if lab.get(h)]
    if needs:   # what a student should know first, per worksheet
        rows.append('<b>Before the worksheet' + ('s' if len(needs) > 1 else '') + ':</b> '
                    + ' · '.join((f'{i}. ' if len(hs) > 1 else '') + esc(n) for i, n in needs))
    role = 'Lab' if demo['role'] == 'lab' else 'Demo'
    flag = flag_html(demo)
    act = ACT.demo_kinds(name, hs, lab, sh)
    return f'''      <li class="item" data-act="{act}">
        <a class="pic" href="demos/{name}.html{q}" tabindex="-1" aria-hidden="true">{thumb(name, '')}</a>
        <div class="body">
          <p class="kind"><span class="role role-{demo['role']}">{role}</span>{flag}</p>
          <h3><a href="demos/{name}.html{q}">{esc(c['title'])}</a></h3>
          <p>{c['desc']}</p>
          {''.join(f'<p class="used{" needs" if r.startswith("<b>Before") else ""}">{r}</p>' for r in rows)}
          <p class="links">{' '.join(links)}</p>
        </div>
      </li>'''


def topic_page(fam, topic, t, m, cards, notes):   # tab='demos' is passed to page_shell below
    demos = {d['demo']: d for d in m['demos']}
    where = topics_of(t)
    ctitle = {c['id']: c['title'] for c in m['courses']}
    names = topic['demos']
    n_ws = len({h for n in names for h in all_handouts(demos[n])})
    secs = [s for n in names for s in demos[n]['sections']]
    facts = (f'<li><span><strong>{len(names)}</strong> demos</span></li><li><span><strong>{n_ws}</strong> worksheet{"s" if n_ws != 1 else ""}</span></li>'
             + (f'<li><span>OpenStax {chapters_of(secs)}</span></li>' if secs else ''))
    jump = ''.join(f'<li><a href="topics/{x["id"]}.html"{" aria-current=\"page\"" if x is topic else ""}>{esc(x["title"])}</a></li>' for x in fam['topics'])
    items = '\n'.join(topic_card(n, demos[n], topic, where[n], cards, notes, ctitle) for n in names)
    body = f'''  <section class="unit" aria-label="{esc(topic['title'])} demos">
    {ACT.FILTER_BAR}
    <ul class="list">
{items}
    </ul>
  </section>
{ACT.FILTER_JS}'''
    how = ('Every demo on this subject, from every course and module, with all of its worksheets. Opened from here, a demo steps through '
           'this topic with its previous and next links. The other topics in ' + esc(fam['title']) + ' are in the bar above; the '
           '<a href="index.html#topics">home page</a> lists them all.')
    return page_shell(topic['title'], fam['title'], topic['blurb'], facts, jump, body, how, base=True, back=('index.html#topics', 'Back to all topics'), tab='demos')


def openstax_page(m, cards, notes):
    demos = {d['demo']: d for d in m['demos']}
    activities = {a['id']: a for a in m.get('activities', [])}
    vols, jump = [], []
    for v in (1, 2, 3):
        ss = sorted((s for s in m['sections'] if s['vol'] == v), key=sec_key)
        chs = list(dict.fromkeys(s['chapter'] for s in ss))
        rows = []
        for ch in chs:
            cs = [s for s in ss if s['chapter'] == ch]
            lines, n_d = [], set()
            for s in cs:
                ds = [d for d in s['demos'] if d in cards and d in demos]
                n_d.update(ds)
                links = [f'<a href="demos/{d}.html{"?" + opened(s, d) if opened(s, d) else ""}">{esc(html.unescape(re.sub(r"<[^>]+>", "", cards[d]["title"])))}</a>' for d in ds]
                for a in s.get('activities', []):
                    if a in activities and activities[a].get('kind') and not set(activities[a].get('handouts', [])) & {h for d in ds for h in demos[d].get('handouts') or []}:
                        href = activities[a]['url'].removesuffix('.md') + '.html'
                        links.append(f'<a class="ws" href="{esc(href)}">{"Worksheet" if activities[a]["kind"] == "worksheet" else "Reading"}: {esc(activities[a]["title"])}</a>')
                st = '' if s['status'] == 'usable' else f'<span class="st st-{s["status"]}">{"partly covered" if s["status"] == "needs-feature" else "no activity yet"}</span>'
                sid = f's{v}-{s["sec"].replace(".", "-")}'
                lines.append(f'<li id="{sid}"><span class="sec">{v}:{s["sec"]}</span><span class="stitle">{esc(s["title"])}{st}</span>'
                             f'<span class="sdemos">{" · ".join(links)}</span></li>')
            rows.append(f'''    <details class="ch" id="v{v}-ch{ch}">
      <summary><span class="chn">Chapter {ch}</span> {esc(cs[0]['chapter_title'])} <span class="n">{len(cs)} sections · {len(n_d)} demo{"s" if len(n_d) != 1 else ""}</span></summary>
      <ol class="srows">{''.join(lines)}</ol>
    </details>''')
        jump.append(f'<li><a href="#vol-{v}">Volume {v}</a></li>')
        if v == 3: jump += [f'<li><a href="{b["page"]}">{esc(b["short"])}</a></li>' for b in BOOKS]
        if v == 3: jump.append('<li><a href="openstax-calculus.html">Calculus</a></li>')
        vols.append(f'''  <section class="unit" id="vol-{v}" aria-labelledby="vol-{v}-h">
    <h2 id="vol-{v}-h">Volume {v}: {VOL_ABOUT[v]}</h2>
    <p class="meta"><span>Ch. {chs[0]}–{chs[-1]}</span><span>{len(ss)} sections</span><span>{sum(1 for s in ss if s['status'] == 'usable')} with an activity</span><span><a href="{BOOK_URL[v]}">Free textbook: {BOOK[v]}</a></span></p>
{chr(10).join(rows)}
  </section>''')
    n = len(m['sections'])
    facts = (f'<li><span><strong>3</strong> volumes</span></li><li><span><strong>{n}</strong> sections</span></li>'
             f'<li><span><strong>{sum(1 for s in m["sections"] if s["status"] == "usable")}</strong> with an activity</span></li>')
    how = ('Every section of OpenStax University Physics with the demos that serve it, chapter by chapter. Open a chapter to see its sections; '
           'search for a section number such as 3.2 to jump straight to its demos. Section numbers match the book.')
    page = page_shell('OpenStax University Physics', 'By textbook section', 'The free OpenStax textbook, section by section, with the demos for each.',
                      facts, ''.join(jump), ALL_CH + '\n'.join(vols), how, tab='openstax')
    # a link to a chapter or section (#v1-ch3, #s1-3-2) opens its chapter
    return page.replace('<script src="search.js" defer></script>', '<script src="search.js" defer></script>\n' + OPEN_HASH, 1)


# Other OpenStax books by section, each from its own map in the astronomy-map.json format (Steve 2026-11-19: College Physics 2e,
# which the AP Courses edition shares section for section, and the high school Physics book). Section numbers stay each book's own;
# search, topic cards and nav.js still use University Physics numbers only. ch and sec are the anchor prefixes (#a-ch23, #sa-23-4).
BOOKS = [
    dict(key='astro', map=ASTRO_MAP, page='openstax-astronomy.html', ch='a-ch', sec='sa', short='Astronomy 2e',
         title='OpenStax Astronomy', lede='The free OpenStax astronomy textbook, section by section, with the demos and worksheets for each.',
         how='Worksheets marked Astro 2203 are written for an introductory class.', home='OpenStax Astronomy by section',
         note='Every section of the free astronomy textbook with the demos and worksheets that serve it.'),
    dict(key='cp', map=ROOT / 'curriculum' / 'college-physics-map.json', page='openstax-college-physics.html', ch='cp-ch', sec='scp',
         short='College Physics 2e', title='OpenStax College Physics',
         lede='The free OpenStax algebra based textbook, and its AP Courses edition, section by section, with the demos and worksheets for each.',
         how='College Physics for AP Courses 2e has the same chapters and section numbers, plus its Connection for AP Courses pages.',
         home='OpenStax College Physics and AP Physics by section',
         note='Every section of the free algebra based textbook (and its AP Courses edition) with the demos and worksheets that serve it.'),
    dict(key='hs', map=ROOT / 'curriculum' / 'hs-physics-map.json', page='openstax-hs-physics.html', ch='hs-ch', sec='shs',
         short='High school Physics', title='OpenStax Physics (high school)',
         lede='The free OpenStax high school textbook, section by section, with the demos and worksheets for each.',
         how='Worksheets written for this book use algebra only.', home='OpenStax high school Physics by section',
         note='Every section of the free high school textbook with the demos and worksheets that serve it.'),
    dict(key='stats', map=ROOT / 'curriculum' / 'statistics-map.json', page='openstax-statistics.html', ch='st-ch', sec='ss',
         short='Statistics', title='OpenStax Statistics',
         lede='The free OpenStax introductory statistics textbook, section by section, with the demos and worksheets for each.',
         how='The statistics demos come first, then the physics demos that measure and count. The lab sections at the end of each chapter are numbered as the book numbers them.',
         home='OpenStax Introductory Statistics by section',
         note='Every section of the free introductory statistics textbook with the statistics demos, and the physics demos that measure and count.'),
]


def astro_parts(a):
    """[(part, [chapters])] of a book map, every chapter in exactly one part."""
    out = [(p, [c for c in a['chapters'] if p['chapters'][0] <= c['chapter'] <= p['chapters'][1]]) for p in a['parts']]
    if sorted(c['chapter'] for _, cs in out for c in cs) != [c['chapter'] for c in a['chapters']]:
        raise SystemExit(f'{a["book"]["title"]} map: the parts must hold every chapter once')
    return out


def load_book(path, cards):
    """A book map (curriculum/astronomy-map.json and the others in BOOKS), checked: every demo in the catalog, every worksheet a
    student handout, no section still marked todo."""
    a = json.loads(path.read_text())
    bad = [f'{s["sec"]} {d}' for c in a['chapters'] for s in c['sections'] for d in s['demos'] if d not in cards]
    bad += [f'{s["sec"]} {h}' for c in a['chapters'] for s in c['sections'] for h in s.get('worksheets', [])
            if not (ROOT / 'curriculum' / 'labs' / 'students' / f'{h}.md').exists()]
    bad += [f'{s["sec"]} todo' for c in a['chapters'] for s in c['sections'] if s.get('todo')]
    if bad:
        raise SystemExit(f'{path.relative_to(ROOT)}: no such demo or worksheet: {bad}')
    return a


def load_astro(cards):
    return load_book(ASTRO_MAP, cards)


def openstax_book_page(b, a, cards):
    plain = lambda t: esc(html.unescape(re.sub(r'<[^>]+>', '', t)))
    secs = [s for c in a['chapters'] for s in c['sections']]
    parts, jump = [], []
    for p, cs in astro_parts(a):
        rows = []
        for c in cs:
            lines, n_d = [], set()
            for s in c['sections']:
                n_d.update(s['demos'])
                links = [f'<a href="demos/{d}.html{"?" + opened(s, d) if opened(s, d) else ""}">{plain(cards[d]["title"])}</a>' for d in s['demos']]
                links += [f'<a class="ws" href="curriculum/labs/students/{h}.html">{esc(handout_label(h))}</a>' for h in s.get('worksheets', [])]
                st = '' if s['demos'] else '<span class="st st-missing">no activity yet</span>'
                lines.append(f'<li id="{b["sec"]}-{s["sec"].replace(".", "-")}"><span class="sec">{s["sec"]}</span><span class="stitle">{esc(s["title"])}{st}</span>'
                             f'<span class="sdemos">{" · ".join(links)}</span></li>')
            rows.append(f'''    <details class="ch" id="{b['ch']}{c['chapter']}">
      <summary><span class="chn">Chapter {c['chapter']}</span> {esc(c['title'])} <span class="n">{len(c['sections'])} sections · {len(n_d)} demo{"s" if len(n_d) != 1 else ""}</span></summary>
      <ol class="srows">{''.join(lines)}</ol>
    </details>''')
        ss = [s for c in cs for s in c['sections']]
        jump.append(f'<li><a href="#{p["id"]}">{esc(p["title"])}</a></li>')
        parts.append(f'''  <section class="unit" id="{p['id']}" aria-labelledby="{p['id']}-h">
    <h2 id="{p['id']}-h">{esc(p['title'])}</h2>
    <p class="meta"><span>Ch. {cs[0]['chapter']}–{cs[-1]['chapter']}</span><span>{len(ss)} sections</span><span>{sum(1 for s in ss if s['demos'])} with an activity</span><span><a href="{a['book']['url']}">Free textbook: OpenStax {a['book']['title']}</a></span>{f'<span><a href="{a["book"]["also_url"]}">{esc(a["book"]["also"].split(" (")[0])}</a></span>' if a['book'].get('also_url') else ''}</p>
{chr(10).join(rows)}
  </section>''')
    jump.append('<li><a href="openstax.html">University Physics</a></li>')
    jump += [f'<li><a href="{o["page"]}">{esc(o["short"])}</a></li>' for o in BOOKS if o is not b]
    jump.append('<li><a href="openstax-calculus.html">Calculus</a></li>')
    n_d = len({d for s in secs for d in s['demos']})
    facts = (f'<li><span><strong>{len(a["chapters"])}</strong> chapters</span></li><li><span><strong>{len(secs)}</strong> sections</span></li>'
             f'<li><span><strong>{sum(1 for s in secs if s["demos"])}</strong> with an activity</span></li><li><span><strong>{n_d}</strong> demos</span></li>')
    how = (f'Every section of OpenStax {esc(a["book"]["title"])} with the demos that serve it, chapter by chapter, then the worksheets that fit the section best. '
           f'Open a chapter to see its sections. Section numbers match the book. {b["how"]}')
    page = page_shell(b['title'], 'By textbook section', b['lede'], facts, ''.join(jump), ALL_CH + '\n'.join(parts), how, tab='openstax')
    page = page.replace('from curriculum/textbook-map.json.', f'from {b["map"].relative_to(ROOT)}.', 1)
    return page.replace('<script src="search.js" defer></script>', '<script src="search.js" defer></script>\n' + OPEN_HASH, 1)


def load_calc(cards):
    """curriculum/calculus-map.json, checked: every demo in the catalog, every worksheet a student handout."""
    a = json.loads(CALC_MAP.read_text())
    secs = [(v['vol'], s) for v in a['volumes'] for c in v['chapters'] for s in c['sections']]
    bad = [f'V{v} {s["sec"]} {d}' for v, s in secs for d in s['demos'] if d not in cards]
    bad += [f'V{v} {s["sec"]} {h}' for v, s in secs for h in s.get('worksheets', [])
            if not (ROOT / 'curriculum' / 'labs' / 'students' / f'{h}.md').exists()]
    if bad:
        raise SystemExit(f'curriculum/calculus-map.json: no such demo or worksheet: {bad}')
    return a


def openstax_calc_page(a, cards):
    plain = lambda t: esc(html.unescape(re.sub(r'<[^>]+>', '', t)))
    secs = [s for v in a['volumes'] for c in v['chapters'] for s in c['sections']]
    parts, jump = [], []
    for V in a['volumes']:
        v, rows = V['vol'], []
        for c in V['chapters']:
            lines, n_d = [], set()
            for s in c['sections']:
                n_d.update(s['demos'])
                links = [f'<a href="demos/{d}.html{"?" + opened(s, d) if opened(s, d) else ""}">{plain(cards[d]["title"])}</a>' for d in s['demos']]
                links += [f'<a class="ws" href="curriculum/labs/students/{h}.html">{esc(handout_label(h))}</a>' for h in s.get('worksheets', [])]
                st = '' if s['demos'] else '<span class="st st-missing">no activity yet</span>'
                lines.append(f'<li id="sc-{v}-{s["sec"].replace(".", "-")}"><span class="sec">{v}:{s["sec"]}</span><span class="stitle">{esc(s["title"])}{st}</span>'
                             f'<span class="sdemos">{" · ".join(links)}</span></li>')
            rows.append(f'''    <details class="ch" id="c{v}-ch{c['chapter']}">
      <summary><span class="chn">Chapter {c['chapter']}</span> {esc(c['title'])} <span class="n">{len(c['sections'])} sections · {len(n_d)} demo{"s" if len(n_d) != 1 else ""}</span></summary>
      <ol class="srows">{''.join(lines)}</ol>
    </details>''')
        ss = [s for c in V['chapters'] for s in c['sections']]
        jump.append(f'<li><a href="#cvol-{v}">Volume {v}</a></li>')
        parts.append(f'''  <section class="unit" id="cvol-{v}" aria-labelledby="cvol-{v}-h">
    <h2 id="cvol-{v}-h">Volume {v}: {esc(CALC_ABOUT[v])}</h2>
    <p class="meta"><span>Ch. {V['chapters'][0]['chapter']}–{V['chapters'][-1]['chapter']}</span><span>{len(ss)} sections</span><span>{sum(1 for s in ss if s['demos'])} with an activity</span><span><a href="{V['url']}">Free textbook: OpenStax {esc(V['title'])}</a></span></p>
{chr(10).join(rows)}
  </section>''')
    jump.append('<li><a href="openstax.html">University Physics</a></li>')
    jump += [f'<li><a href="{b["page"]}">{esc(b["short"])}</a></li>' for b in BOOKS]
    n_d = len({d for s in secs for d in s['demos']})
    facts = (f'<li><span><strong>3</strong> volumes</span></li><li><span><strong>{len(secs)}</strong> sections</span></li>'
             f'<li><span><strong>{sum(1 for s in secs if s["demos"])}</strong> with an activity</span></li><li><span><strong>{n_d}</strong> demos</span></li>')
    how = ('Every section of OpenStax Calculus Volumes 1 to 3 with the demos that serve it, the math demos first and then the physics demos '
           'that use the same idea, and the worksheets that fit it. Open a chapter to see its sections. Section numbers match the book '
           '(1:4.2 is Volume 1, section 4.2). Volume 1 chapters 5 and 6 come back as Volume 2 chapters 1 and 2, and Volume 2 chapter 7 '
           'as Volume 3 chapter 1, with the same demos.')
    page = page_shell('OpenStax Calculus', 'By textbook section', 'The free OpenStax calculus textbooks, section by section, with the demos and worksheets for each.',
                      facts, ''.join(jump), ALL_CH + '\n'.join(parts), how, tab='openstax')
    page = page.replace('from curriculum/textbook-map.json.', 'from curriculum/calculus-map.json.', 1)
    return page.replace('<script src="search.js" defer></script>', '<script src="search.js" defer></script>\n' + OPEN_HASH, 1)


def openstax_astro_page(a, cards):
    return openstax_book_page(BOOKS[0], a, cards)


# Open or close every chapter at once (Steve, 2026-11-08: "I love this idea"), for a TA scanning the whole book.
ALL_CH = ('  <p class="allch"><button type="button" id="allCh" aria-pressed="false">Open every chapter</button></p>\n'
          "<script>/* tools/courses.py: open or close every chapter */ (function () { var b = document.getElementById('allCh'); if (!b) return; "
          "var ds = function () { return [].slice.call(document.querySelectorAll('details.ch')); }; "
          "function sync() { var all = ds().every(function (d) { return d.open; }); b.textContent = all ? 'Close every chapter' : 'Open every chapter'; b.setAttribute('aria-pressed', all ? 'true' : 'false'); } "
          "b.addEventListener('click', function () { var open = !ds().every(function (d) { return d.open; }); ds().forEach(function (d) { d.open = open; }); sync(); }); "
          "ds().forEach(function (d) { d.addEventListener('toggle', sync); }); })();</script>\n")

# The same for the subjects on the home page (Steve, 2026-11-08), which start closed.
ALL_SUBJ = ('  <p class="allch"><button type="button" id="allSubj" aria-pressed="false">Open every subject</button></p>'   # same line: main() drops the first newline then <script>
            "<script>/* tools/courses.py: open or close every subject */ (function () { var b = document.getElementById('allSubj'); if (!b) return; "
            "var ds = function () { return [].slice.call(document.querySelectorAll('details.famd')); }; "
            "function sync() { var all = ds().every(function (d) { return d.open; }); b.textContent = all ? 'Close every subject' : 'Open every subject'; b.setAttribute('aria-pressed', all ? 'true' : 'false'); } "
            "b.addEventListener('click', function () { var open = !ds().every(function (d) { return d.open; }); ds().forEach(function (d) { d.open = open; }); sync(); }); "
            "document.addEventListener('toggle', function (e) { if (e.target.matches && e.target.matches('details.famd')) sync(); }, true); })();</script>\n")

# Home page subjects: a link to one (the subject bar, #mechanics) opens it, and the subjects a visitor opened stay open for the
# rest of the visit (sessionStorage vd-fam-open), so the Back button from a demo comes back to the same view. Search opens the
# subjects with matches itself (search.js).
FAM_OPEN = ("<script>/* tools/courses.py: open the subject a link points to; keep opened subjects open for this visit */ (function () { "
            "var K = 'vd-fam-open', ds = [].slice.call(document.querySelectorAll('details.famd')); if (!ds.length) return; "
            "var keep = []; try { keep = JSON.parse(sessionStorage.getItem(K) || '[]'); } catch (e) {} "
            "ds.forEach(function (d) { if (keep.indexOf(d.parentNode.id) >= 0) d.open = true; }); "
            "function save() { try { sessionStorage.setItem(K, JSON.stringify(ds.filter(function (d) { return d.open && !d.hasAttribute('data-q'); }).map(function (d) { return d.parentNode.id; }))); } catch (e) {} } "
            "ds.forEach(function (d) { d.addEventListener('toggle', function () { setTimeout(save); }); }); "
            "function go() { var e = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!e) return; "
            "var d = e.closest('details.famd') || (e.querySelector && e.querySelector(':scope > details.famd')); if (d && !d.open) { d.open = true; e.scrollIntoView(); } } "
            "document.addEventListener('click', function (ev) { var a = ev.target.closest && ev.target.closest('a[href^=\"#\"]'); if (a && a.getAttribute('href') === location.hash) go(); }); "
            "addEventListener('hashchange', go); go(); })();</script>")

OPEN_HASH = ("<script>/* open the chapter a link points into (#v1-ch3, #s1-3-2) */ (function () { function go() { var e = location.hash.length > 1 && "
             "document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!e) return; var d = e.closest('details'); if (d) { d.open = true; e.scrollIntoView(); } } "
             "addEventListener('hashchange', go); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();</script>")

TOPIC_CSS = '''
/* topic and textbook pages (tools/courses.py) */
.jump a[aria-current] { background: var(--accent); border-color: var(--accent); color: var(--canvas); }
.item .used { font-size: 0.84rem; }
.item .used a { color: var(--accent); font-weight: 700; text-underline-offset: 3px; }
.item .used .sec { margin-right: 0; }
.allch { margin: 16px 0 0; }
.allch button { min-height: 36px; padding: 6px 14px; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--accent);
  font: inherit; font-size: 0.9rem; font-weight: 700; cursor: pointer; }
.allch button:hover { border-color: var(--accent); }
.allch button:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.ch { margin-top: 10px; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; }
.ch summary { cursor: pointer; padding: 10px 14px; font-weight: 700; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; min-height: 44px; }
.ch .chn { font-family: var(--font-mono); font-size: 0.78rem; font-weight: 600; color: var(--accent); }
.ch .n { margin-left: auto; font-family: var(--font-mono); font-size: 0.74rem; font-weight: 400; color: var(--muted); }
.srows { margin: 0; padding: 0 14px 12px; list-style: none; display: grid; gap: 0; }
.srows li { display: grid; grid-template-columns: 4.2em minmax(0, 16em) minmax(0, 1fr); gap: 2px 14px; padding: 7px 0; border-top: 1px solid var(--line); font-size: 0.9rem; align-items: baseline; }
.srows li:target { background: var(--canvas); }
.srows .stitle { display: flex; flex-wrap: wrap; gap: 2px 8px; align-items: baseline; }
.srows .st { margin-left: 0; padding-left: 0; }
.srows .sdemos a { color: var(--accent); font-weight: 700; text-underline-offset: 3px; }
.srows .sdemos a.ws { font-weight: 400; }
@media (max-width: 700px) {
  .srows li { grid-template-columns: 3.6em minmax(0, 1fr); }
  .srows .sdemos { grid-column: 2; }
  .ch .n { margin-left: 0; flex-basis: 100%; }
}
'''


def page_shell(title, sub, lede, facts, jump, body, how, base=False, back=('index.html', 'Back to the home page'), tab=None, hero_extra='', css=''):
    """base: the page sits one folder down (topics/<id>.html), so a <base> makes every link resolve from the site root; such a
    page has no #anchor links of its own, since they would resolve against the root too."""
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">{chr(10) + '<base href="../">' if base else ''}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script src="demos/lib/theme.js"></script>
<title>{esc(title)} · Virtual Physics Demos</title>
<meta name="description" content="{esc(title)}: {esc(lede)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap">
<style>
{shared_css()}
{COURSE_CSS}
{TOPIC_CSS}
{TILE_CSS}
{SEARCH_CSS}
{ACT.FILTER_CSS}{css}
</style>
{PAPER_LINK}
</head>
<body class="site">
<!-- Generated by tools/courses.py from curriculum/textbook-map.json. Edit the map or the script, not this file. -->
{top_bar(tab)}
<header class="hero phead">
  <div class="wrap">
    <p class="eyebrow"><b>{esc(sub)}</b></p>
    <h1>{esc(title)}</h1>
    <p class="lede">{esc(lede)}</p>
    <ul class="facts">{facts}</ul>{hero_extra}
  </div>
</header>
<nav class="tools" aria-label="Sections">
  <div class="wrap"><ul class="jump">{jump}</ul></div>
</nav>
<main class="wrap">
  <p class="how">{how}</p>
{body}
  <p class="more"><a href="{back[0]}">{esc(back[1])}</a></p>
</main>
{FOOTER}
<script src="search.js" defer></script>
{SPY}
</body>
</html>
'''


FOOTER = '''<footer>
  <div class="wrap">
    <p>© 2026 Steven Anderson. All rights reserved. Free to use for teaching and learning; see the <a href="LICENSE.html">terms of use</a>.</p>
    <p><a href="index.html#topics">All demos</a> · <a href="showcase.html">Showcase</a> · <a href="openstax.html">OpenStax by section</a> · <a href="courses.html">Courses</a> · <a href="notes/index.html">Teaching notes</a> · <a href="https://github.com/PhysicsSteven/VirtualDemos">Source on GitHub</a></p>
  </div>
</footer>'''


# The section bar marks the unit or week on screen as the page scrolls, and on a phone keeps that chip in view in the bar
# (QoL sweep, 2026-11-08). Only #links in the bar take part; on a topic page the bar scrolls to show the topic you are on.
SPY = ("<script>/* tools/courses.py: mark the unit on screen in the section bar */ (function () { var bar = document.querySelector('.jump'); "
       "if (!bar) return; var cu = bar.querySelector('a[aria-current]'); if (cu && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = cu.offsetLeft - bar.clientWidth / 2 + cu.offsetWidth / 2; "
       "if (!window.IntersectionObserver) return; var links = [].slice.call(bar.querySelectorAll('a[href^=\"#\"]')), on = {}, cur = null; "
       "var secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }); if (!links.length) return; "
       "function mark() { var best = null; secs.forEach(function (s, i) { if (s && on[s.id]) best = best === null ? i : best; }); if (best === null || best === cur) return; "
       "if (cur !== null) links[cur].classList.remove('here'); cur = best; var a = links[cur]; a.classList.add('here'); "
       "if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2, behavior: 'auto' }); } "
       "var io = new IntersectionObserver(function (es) { es.forEach(function (e) { on[e.target.id] = e.isIntersecting; }); mark(); }, { rootMargin: '-35% 0px -60% 0px' }); "
       "secs.forEach(function (s) { if (s) io.observe(s); }); })();</script>")


def shared_css():
    """The token, layout, hero, toolbar and footer rules from index.html, so both look alike."""
    css = re.search(r'<style>\n(.*?)\n</style>', INDEX.read_text(), re.S).group(1)
    return css.split('\n/* course tiles (tools/courses.py) */')[0]


COURSE_CSS = '''
/* course pages */
.dl-course { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin: 16px 0 0; font-size: 0.92rem; color: var(--muted); }
.vd-dl-course { display: inline-flex; align-items: center; gap: 8px; font: inherit; font-weight: 700; font-size: 0.95rem; padding: 8px 14px; color: var(--accent); background: color-mix(in srgb, var(--accent) 8%, transparent); border: 1.5px solid var(--accent); border-radius: 9px; cursor: pointer; }
.vd-dl-course:hover { background: color-mix(in srgb, var(--accent) 16%, transparent); }
.vd-dl-course:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.vd-dl-course svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
@media print { .dl-course { display: none; } }
.eyebrow a { color: var(--accent); font-weight: 600; text-underline-offset: 3px; }
.jump a.opt { border-style: dashed; }
.how { margin: 22px 0 0; max-width: 75ch; color: var(--muted); font-size: 0.92rem; }
.unit { padding-top: 34px; }
.unit h2 { display: flex; align-items: baseline; gap: 10px; margin: 0; font-size: 1.4rem; letter-spacing: -0.01em; }
.unit h2::after { content: ""; flex: 1; align-self: center; height: 1px; background: var(--line); }
.meta { display: flex; flex-wrap: wrap; gap: 4px 18px; margin: 4px 0 14px; font-family: var(--font-mono); font-size: 0.78rem; color: var(--muted); }
.meta:empty { display: none; }
.meta a { color: var(--accent); font-weight: 600; text-underline-offset: 3px; }
.item:not(:has(> .pic)) { align-self: start; }
.jump a.here { border-color: var(--accent); color: var(--accent); }
.unote { margin: 4px 0 14px; max-width: 75ch; color: var(--muted); }
.unit.optional { margin-top: 30px; padding: 24px 18px 18px; border: 1px dashed var(--line); border-radius: 14px; }
.optnote { margin: 0 0 4px; font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.04em; text-transform: uppercase; color: var(--equi); }
.list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 520px), 1fr)); gap: 14px; margin: 0; padding: 0; list-style: none; }
.item { display: grid; grid-template-columns: 1fr; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
.item .pic { display: block; border-bottom: 1px solid var(--line); }
.item .thumb { border-bottom: 0; }
.item .body { padding: 12px 14px 14px; gap: 5px; }
.item h3, .item h4 { margin: 0; font-size: 1.08rem; line-height: 1.25; }
.item h3 a, .item h4 a { text-decoration: none; }
.item h3 a:hover, .item h4 a:hover { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
.item p { margin: 0; color: var(--muted); font-size: 0.9rem; text-wrap: pretty; }
.kind { display: flex; flex-wrap: wrap; gap: 6px; }
.role, .flag { font-family: var(--font-mono); font-size: 0.68rem; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; border-radius: 5px; padding: 1px 6px; }
.role-lab { background: var(--accent); color: var(--canvas); }
.role-demo { border: 1px solid var(--line); color: var(--muted); }
.flag { border: 1px dashed var(--equi); color: var(--equi); text-transform: none; letter-spacing: 0; }
.flag-beta { border-color: var(--accent); color: var(--accent); cursor: help; }
.secs { display: flex; flex-direction: column; gap: 2px; margin: 4px 0 0; padding: 0; list-style: none; font-size: 0.82rem; }
.sec { font-family: var(--font-mono); font-size: 0.74rem; color: var(--accent); margin-right: 4px; }
.links { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: auto !important; padding-top: 8px; font-size: 0.88rem; }
.links a { color: var(--accent); font-weight: 700; text-underline-offset: 3px; min-height: 28px; display: inline-flex; align-items: center; }
.links a.go { color: var(--canvas); background: var(--accent); border-radius: 7px; padding: 4px 12px; text-decoration: none; min-height: 36px; }
/* a course week (Astro 2203, Steve 2026-11-20): the Required part first and alone, then a closed Supplementary part */
.links a.go2 { border: 1.5px solid var(--accent); border-radius: 7px; padding: 4px 12px; text-decoration: none; min-height: 36px; }
.links a.go2 .wsm { color: var(--muted); }
.req-part { margin: 6px 0 0; padding: 12px 14px 14px; border: 1px solid var(--line); border-left: 4px solid var(--accent); border-radius: 12px; background: color-mix(in srgb, var(--accent) 5%, transparent); }
.req-part > h3, .supp > summary h3 { margin: 0; font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
.req-part > h3 { margin-bottom: 10px; color: var(--accent); }
.req-list { grid-template-columns: minmax(0, 680px); }
.req-list .item { grid-template-columns: minmax(0, 240px) minmax(0, 1fr); }
.req-list .item .pic { border-bottom: 0; border-right: 1px solid var(--line); }
.req-list .item .pic img { height: 100%; object-fit: cover; }
.noreq { margin: 0; color: var(--muted); }
.noreq a { color: var(--accent); font-weight: 700; }
.supp { margin: 16px 0 0; border: 1px dashed var(--line); border-radius: 12px; }
.supp > summary { cursor: pointer; list-style: none; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; min-height: 48px; padding: 8px 14px; color: var(--muted); }
.supp > summary::-webkit-details-marker { display: none; }
.supp > summary::before { content: "+"; display: inline-grid; place-items: center; width: 22px; height: 22px; border: 1px solid currentColor; border-radius: 50%; font: 700 0.95rem/1 var(--font-mono); }
.supp[open] > summary::before { content: "\\2212"; }
.supp > summary:hover, .supp > summary:focus-visible { color: var(--ink); }
.supp-sub { font-size: 0.88rem; }
.supp[open] { padding-bottom: 14px; }
.supp > .unote, .supp > .list { margin-left: 14px; margin-right: 14px; }
.supp > .unote { margin-top: 2px; font-size: 0.92rem; }
.supp > .unote-h { margin: 4px 14px 0; font-weight: 700; font-size: 0.92rem; }
@media (max-width: 560px) {
  .req-list .item { grid-template-columns: 1fr; }
  .req-list .item .pic { border-right: 0; border-bottom: 1px solid var(--line); }
  .supp > .unote, .supp > .unote-h, .supp > .list { margin-left: 10px; margin-right: 10px; }
}
@media print { .supp > .list, .supp > .unote, .supp > .unote-h { display: grid; } }
.links a .req { margin-right: 6px; padding: 1px 7px; border: 1px solid currentColor; border-radius: 999px; font-size: 0.72rem; letter-spacing: 0.04em; text-transform: uppercase; }
.also { grid-column: 1 / -1; color: var(--muted); font-size: 0.92rem; padding: 4px 2px; }
.also a { font-weight: 700; }
.also .where, .also .where a { font-weight: 400; }
.item.coming { border-style: dashed; background: transparent; }
.item.coming h3 { color: var(--muted); }
.none { color: var(--muted); padding: 18px; border: 1px dashed var(--line); border-radius: 12px; }
.gaps { margin-top: 12px; font-size: 0.9rem; }
.gaps summary { cursor: pointer; color: var(--muted); font-weight: 700; min-height: 32px; display: flex; align-items: center; gap: 8px; }
.gaps ul { margin: 6px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 3px 22px; }
.gaps li { display: flex; align-items: baseline; gap: 4px; }
.st { margin-left: auto; padding-left: 10px; white-space: nowrap; font-family: var(--font-mono); font-size: 0.7rem; color: var(--muted); }
.st-needs-feature { color: var(--equi); }
.topics { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
.topic { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; }
.topic h3 { margin: 0 0 2px; font-size: 1.02rem; }
.topic .unote { margin: 0 0 6px; font-size: 0.9rem; }
.topic ul { margin: 0; padding-left: 18px; display: grid; gap: 3px; font-size: 0.92rem; }
.topic a { color: var(--accent); font-weight: 700; text-underline-offset: 3px; }
.topic a.ws { margin-left: 8px; font-weight: 400; }
.topic .where, .topic .where a { color: var(--muted); font-weight: 400; font-size: 0.85rem; }
.more { margin: 40px 0 0; color: var(--muted); }
.more a { color: var(--accent); font-weight: 700; }
@media (max-width: 700px) {
  html { scroll-padding-top: 210px;   /* the sticky header wraps to about 200 px on a 360 px phone (2026-11-22) */ }
  .jump { flex-basis: 100%; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin: 0 -16px; padding: 0 16px; }
  .gaps li { flex-wrap: wrap; }
  .st { margin-left: 0; }
}
'''

TILE_CSS = '''
/* course tiles (tools/courses.py) */
.courses { padding-top: 30px; }
.courses h2 { margin: 0 0 14px; font-size: 1.35rem; letter-spacing: -0.01em; }
.ctiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 18px; margin: 0; padding: 0; list-style: none; }
.ctile { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; height: 100%; text-decoration: none; color: inherit;
  background: var(--surface); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; transition: border-color 0.15s, box-shadow 0.2s, translate 0.2s; }
.ctile .mosaic { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-bottom: 1px solid var(--line); background: var(--canvas); }
.ctile .mosaic { height: 92px; overflow: hidden; }
.ctile .mosaic .thumb { border-bottom: 0; height: 92px; aspect-ratio: auto; }
.ctile .mosaic .thumb img { height: 92px; }
.ctile .cbody { grid-column: 1 / -1; padding: 14px 18px 18px; }
.ctile h3 { margin: 0; font-size: 1.45rem; }
.ctile .sub { margin: 2px 0 6px; font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); }
.ctile p { margin: 0; color: var(--muted); font-size: 0.93rem; }
.ctile:hover { border-color: var(--accent); box-shadow: var(--shadow); translate: 0 -2px; }
.ctile:hover h3 { color: var(--accent); }
.ctile:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.allnote { margin: -6px 0 14px; color: var(--muted); font-size: 0.92rem; }
.fams { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr)); gap: 18px; margin: 0; padding: 0; list-style: none; }
.fam { background: var(--surface); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; scroll-margin-top: 20px; }
.fam .mosaic { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); height: 72px; overflow: hidden; border-bottom: 1px solid var(--line); background: var(--canvas); }
.fam .mosaic .thumb { border-bottom: 0; height: 72px; aspect-ratio: auto; }
.fam .mosaic .thumb img { height: 72px; }
.fam .fbody { padding: 12px 16px 16px; }
.fam h3 { margin: 0; font-size: 1.25rem; }
.fam .sub { margin: 2px 0 10px; font-family: var(--font-mono); font-size: 0.78rem; color: var(--accent); }
.flinks { margin: 0 0 10px; font-size: 0.92rem; }
.tlinks { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
.tlinks a { display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 4px 11px; border: 1px solid var(--line); border-radius: 999px;
  background: var(--canvas); color: var(--ink); font-size: 0.88rem; font-weight: 700; text-decoration: none; }
.tlinks a .n { font-family: var(--font-mono); font-size: 0.7rem; font-weight: 400; color: var(--muted); }
.tlinks a:hover { border-color: var(--accent); color: var(--accent); }
.tlinks a:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .ctile { transition: none; } .ctile:hover { translate: none; } }
'''


def fam_links(f):
    """A subject's own links above its topics (topics.json "links", e.g. Mathematics to the OpenStax Calculus and Statistics pages)."""
    if not f.get('links'):
        return ''
    return ('  <p class="flinks">' + ' · '.join(f'<a href="{esc(x["href"])}">{esc(x["title"])}</a>' for x in f['links']) + '</p>\n')


def tiles(m, cards, t):
    """The home page below the hero (demo first, Steve 2026-11-08): the sticky subject bar, every subject with its topic links and
    its demo cards (each demo once per subject), OpenStax University Physics by section, and the courses as the second layer."""
    out, m_demos = {}, {d['demo']: d for d in m['demos']}
    for c in m['courses']:
        names = []
        for u in c['units']:
            for x in u['sections']:
                s = next(s for s in m['sections'] if s['vol'] == x['vol'] and s['sec'] == x['sec'])
                for d in s['demos']:
                    if d not in names and d in cards and c['id'] in m_demos[d]['course']: names.append(d)
            for d in u.get('demos', []):
                if d not in names and d in cards: names.append(d)
        weeks = [u for u in c['units'] if u.get('dates') and not u.get('review')]   # a course laid out by weeks
        count = (f"{len(weeks)} weeks · {sum(1 for u in c['units'] if u.get('review'))} tests" if weeks
                 else f"{sum(1 for u in c['units'] if not u.get('schedule'))} units")
        out[c['id']] = tile(c['id'], c['title'], BLURB[c['id']][0], f"{count} · {len(names)} demos", BLURB[c['id']][1], names)
    listed = [out[c] for c in LISTED if c in out]
    fams, jump = [], []
    for f in t['families']:
        names = list(dict.fromkeys(d for x in f['topics'] for d in x['demos'] if d in cards))
        opens = {d: q for x in f['topics'] for d, q in x.get('open', {}).items()}   # a subject that opens a demo on one of its views
        jump.append(f'<li><a href="#{f["id"]}">{esc(f["title"])} <span class="n">{len(names)}</span></a></li>')
        links = ''.join(f'<li><a href="topics/{x["id"]}.html">{esc(x["title"])} <span class="n">{len(x["demos"])}</span></a></li>' for x in f['topics'])
        # each subject folds shut (Steve, 2026-11-08: the open list "scrolls through all the demos laboriously"), closed at first
        fams.append(f'''<section class="wrap fam" id="{f['id']}" aria-labelledby="{f['id']}-h">
  <details class="famd">
  <summary><h2 id="{f['id']}-h">{esc(f['title'])} <span class="n">{len(names)} demos · {len(f['topics'])} topic{"s" if len(f['topics']) != 1 else ""}</span></h2></summary>
{fam_links(f)}  <ul class="tlinks" aria-label="Topics in {esc(f['title'])}">{links}</ul>
  <ul class="grid">
{chr(10).join(demo_card(d, cards[d], m_demos.get(d), opens.get(d, '')) for d in names)}
  </ul>
  </details>
</section>''')
    vols = []
    for v in (1, 2, 3):
        ss = [s for s in m['sections'] if s['vol'] == v]
        chs = sorted({s['chapter'] for s in ss})
        # four pictures spread through the volume: its demos in section order, each first met in this volume, evenly sampled
        seen = list(dict.fromkeys(d for s in sorted(ss, key=sec_key) for d in s['demos'] if d in cards))
        pick = [seen[round(i * (len(seen) - 1) / 3)] for i in range(4)] if len(seen) >= 4 else seen
        vols.append(tile(f'vol-{v}', f'Volume {v}', VOL_ABOUT[v], f'{len(chs)} chapters · {len(ss)} sections',
                         f'{BOOK[v]}, chapter by chapter, with the demos for each section.', pick, href=f'openstax.html#vol-{v}'))
    btiles = {}
    for b in BOOKS:
        bt = btiles[b['key']] = []
        for p, cs in astro_parts(load_book(b['map'], cards)):
            seen = list(dict.fromkeys(d for c in cs for s in c['sections'] for d in s['demos']))
            pick = [seen[round(i * (len(seen) - 1) / 3)] for i in range(4)] if len(seen) >= 4 else seen
            n = sum(len(c['sections']) for c in cs)
            bt.append(tile(p['id'], p['title'], f"Chapters {cs[0]['chapter']}–{cs[-1]['chapter']}", f'{n} sections',
                           f'{b["title"]}, chapter by chapter, with the demos and worksheets for each section.', pick,
                           href=f'{b["page"]}#{p["id"]}'))
    bsecs = '\n'.join(f'''<section class="wrap courses" id="openstax-{b['key']}" aria-labelledby="openstax-{b['key']}-h">
  <h2 id="openstax-{b['key']}-h">{esc(b['home'])}</h2>
  <p class="allnote">{esc(b['note'])}</p>
  <ul class="ctiles">
{chr(10).join(btiles[b['key']])}
  </ul>
</section>''' for b in BOOKS)
    ctiles = []
    for V in load_calc(cards)['volumes']:
        seen = list(dict.fromkeys(d for c in V['chapters'] for s in c['sections'] for d in s['demos']))
        pick = [seen[round(i * (len(seen) - 1) / 3)] for i in range(4)] if len(seen) >= 4 else seen
        n = sum(len(c['sections']) for c in V['chapters'])
        ctiles.append(tile(f'cvol-{V["vol"]}', f'Calculus Volume {V["vol"]}', CALC_ABOUT[V['vol']], f'{len(V["chapters"])} chapters · {n} sections',
                           'OpenStax Calculus, chapter by chapter, with the demos and worksheets for each section.', pick,
                           href=f'openstax-calculus.html#cvol-{V["vol"]}'))
    clinks = ''.join(f'<a class="pbtn" href="{c["id"]}.html">{esc(c["title"])}</a>' for c in m['courses'] if c['id'] in LISTED)
    return f'''{TILE_START}
<nav class="tools" aria-label="Subjects">
  <div class="wrap"><ul class="jump">{''.join(jump)}<li><a href="#openstax">OpenStax</a></li><li><a href="#courses">Courses</a></li></ul></div>
</nav>
<section class="wrap find" id="topics" aria-labelledby="find-h">
  <h2 id="find-h">Find a demo</h2>
  {SEARCH_BOX}
  {ACT.FILTER_BAR}
  <p class="allnote">Every demo on the site, by subject. Open a subject to see its demos. A demo can be under more than one topic; each is listed once per subject.</p>
{ALL_SUBJ}</section>
{chr(10).join(fams)}
<section class="wrap courses" id="openstax" aria-labelledby="openstax-h">
  <h2 id="openstax-h">OpenStax University Physics by section</h2>
  <p class="allnote">Every section of the free textbook with the demos that serve it.</p>
  <ul class="ctiles">
{chr(10).join(vols)}
  </ul>
</section>
{bsecs}
<section class="wrap courses" id="openstax-calc" aria-labelledby="openstax-calc-h">
  <h2 id="openstax-calc-h">OpenStax Calculus by section</h2>
  <p class="allnote">Every section of the free calculus textbooks with the math demos, and the physics demos that use the same idea.</p>
  <ul class="ctiles">
{chr(10).join(ctiles)}
  </ul>
</section>
<section class="wrap courses" id="courses" aria-labelledby="courses-h">
  <div class="course-strip sheet">
    <div><span class="hand tilt">the second layer</span><h2 id="courses-h">Courses built from the library</h2>
    <p>A course is a week by week path through these demos, with one required worksheet most weeks, reviews before each test, progress that stays in the student’s browser, and a Canvas cartridge. The demos are the same; the course only arranges them.</p></div>
    <div class="cta"><a class="pbtn primary" href="courses.html">See the courses</a>{clinks}</div>
  </div>
</section>
<script src="search.js" defer></script> {FAM_OPEN} {ACT.FILTER_JS}
{TILE_END}{SPY}'''


def demo_card(name, c, d, query=''):
    """A demo on the home page: a pasted photograph, the title, two lines of description and its worksheets in handwriting.
    query opens it on one of its views (topics.json "open")."""
    hs = (d or {}).get('handouts') or []
    ws = f'<span class="ws hand">{len(hs)} worksheet{"s" if len(hs) != 1 else ""}</span>' if hs else ''
    lab, sh = ACT.labels(), ACT.start_here()
    tag = '<span class="sh-tag">Start here</span>' if name in sh else ''
    act = ACT.demo_kinds(name, all_handouts(d) if d else [], lab, sh)
    return (f'    <li data-act="{act}"><a class="card" href="demos/{name}.html{"?" + query if query else ""}">{thumb(name, "")}'
            f'<span class="body"><h3>{esc(c["title"])}</h3><p>{c["desc"]}</p>{tag}{ws}</span></a></li>')


def courses_page(m, cards, t):
    """courses.html, the second layer (Steve 2026-11-08): the listed courses and what a course adds to the library."""
    out = tiles_courses(m, cards)
    facts = (f'<li><span><strong>{len(LISTED)}</strong> course{"s" if len(LISTED) != 1 else ""}</span></li>'
             '<li><span>Week by week</span></li><li><span>Canvas cartridge for each</span></li>')
    adds = [('1', 'A path', 'Week by week through the demos, in the order of the lectures, with the review before each test.'),
            ('2', 'Required worksheets', 'One most weeks, marked on the week and on the demo card; the rest stay supplementary.'),
            ('3', 'Progress', 'Each worksheet remembers what the student has answered, in their own browser; nothing is sent anywhere.'),
            ('4', 'Canvas', 'A Common Cartridge file for the course, so every demo and worksheet sits in the LMS week by week.'),
            ('5', 'The same demos', 'A demo opened from a course shows that course’s worksheets and steps to the next demo in the course. Opened from the library, it is the plain demo.')]
    adds_html = ''.join(f'<li><b>{n}</b><span><strong>{esc(h)}</strong> {esc(x)}</span></li>' for n, h, x in adds)
    body = f'''  <section class="unit" id="listed" aria-labelledby="listed-h">
    <h2 id="listed-h">Courses</h2>
    <p class="unote">Astro 2203 is the first course built this way, a trial run through the Winter Quarter. More follow as they are taught.</p>
    <ul class="ctiles">
{chr(10).join(out)}
    </ul>
  </section>
  <section class="unit" id="adds" aria-labelledby="adds-h">
    <h2 id="adds-h">What a course adds</h2>
    <ul class="adds">{adds_html}</ul>
  </section>'''
    how = 'The library comes first: every demo and worksheet is free to open from the home page. A course is a second layer that arranges them for one class.'
    return page_shell('Courses', 'For a class', 'A week by week path through the demos, built for one class at a time.', facts,
                      '<li><a href="#listed">Courses</a></li><li><a href="#adds">What a course adds</a></li>', body, how, back=('index.html', 'Back to the library'), tab='courses')


SHOWCASE = ROOT / 'curriculum' / 'showcase.json'
SHOWCASE_CSS = """
/* the showcase (tools/courses.py from curriculum/showcase.json; pictures by tools/showcase.cjs) */
.shows { list-style: none; margin: 14px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
.show { display: flex; flex-direction: column; overflow: hidden; }
.show .spic { display: block; border-bottom: 1px solid var(--line); background: var(--paper3); }
.show .spic img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; }
.show .sbody { display: flex; flex-direction: column; gap: 8px; padding: 14px 18px 18px; flex: 1; }
.show h3 { margin: 0; font-size: 1.25rem; line-height: 1.25; }
.show h3 a { color: inherit; text-decoration: none; }
.show h3 a:hover, .show h3 a:focus-visible { text-decoration: underline; text-underline-offset: 3px; }
.show p { margin: 0; color: var(--ink2); }
.show .opens { font: 600 0.74rem/1.5 var(--mono); letter-spacing: 0.04em; color: var(--accent); }
.show .opens b { font-weight: 600; color: var(--ink); }
.show .model { font-size: 0.9rem; border-left: 3px solid var(--line2); padding-left: 10px; }
.show .model b { color: var(--ink); }
.show .go { margin-top: auto; padding-top: 6px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
.show .go a:not(.pbtn) { color: var(--link); font-size: 0.92rem; }
@media (max-width: 760px) { .shows { grid-template-columns: 1fr; gap: 16px; } .show .sbody { padding: 12px 14px 16px; } }
"""
SHOWCASE_EVERY = [
    ('1', 'On the projector', 'Projector mode makes the picture and its labels large, and a QR code lets students open the same demo on their phones.'),
    ('2', 'Worksheets', 'Most demos have a worksheet. Students record readings, graph and fit them, and export their own data.'),
    ('3', 'Teaching notes', 'Each demo has short notes on the physics, the model it runs and what it leaves out.'),
    ('4', 'English and Spanish', 'Every demo and worksheet switches to Spanish; the Spanish is a machine draft awaiting review.'),
    ('5', 'Offline', 'Every demo downloads as a zip that runs from a laptop with no network.'),
    ('6', 'Filed by textbook', 'Every demo is filed by OpenStax section and by topic, and a course can arrange them week by week.')]


def showcase_card(it, cards, notes):
    name = it['demo']
    title = esc(html.unescape(re.sub(r'<[^>]+>', '', cards[name]['title'])))
    href = esc(f"demos/{name}.html" + (f"?{it['query']}" if it['query'] else ''))
    pic = (f'<picture><source srcset="thumbs/showcase/{name}-dark.webp" media="(prefers-color-scheme: dark)">'
           f'<img src="thumbs/showcase/{name}-light.webp" alt="{title}" width="960" height="600" loading="lazy" decoding="async"></picture>')
    opens = f'<p class="opens">Opens on <b>{esc(it["setup"])}</b></p>' if it['setup'] else ''
    note = f' <a href="notes/{name}.html">Teaching notes</a>' if name in notes else ''
    button = 'Open this setup' if it['setup'] else 'Open the demo'
    return (f'      <li class="show sheet">\n'
            f'        <a class="spic" href="{href}" tabindex="-1" aria-hidden="true">{pic}</a>\n'
            f'        <div class="sbody">\n'
            f'          <h3><a href="{href}">{title}</a></h3>\n'
            f'          {opens}<p>{esc(it["pitch"])}</p>\n'
            f'          <p class="model"><b>Model:</b> {esc(it["real"])}</p>\n'
            f'          <p class="go"><a class="pbtn primary" href="{href}">{button}</a>{note}</p>\n'
            f'        </div>\n'
            f'      </li>')


def showcase_page(cards, notes):
    """showcase.html (Steve 2026-12-15): the site's strongest demos for colleagues, each opening on a setup that shows it off."""
    d = json.loads(SHOWCASE.read_text())
    n = sum(len(g['items']) for g in d['groups'])
    secs = []
    for g in d['groups']:
        items = '\n'.join(showcase_card(it, cards, notes) for it in g['items'])
        secs.append(f'  <section class="unit" id="{g["id"]}" aria-labelledby="{g["id"]}-h">\n'
                    f'    <h2 id="{g["id"]}-h">{esc(g["title"])}</h2>\n'
                    f'    <ul class="shows">\n{items}\n    </ul>\n  </section>')
    every = ''.join(f'<li><b>{k}</b><span><strong>{esc(h)}</strong> {esc(x)}</span></li>' for k, h, x in SHOWCASE_EVERY)
    body = '\n'.join(secs) + ('\n  <section class="unit" id="every" aria-labelledby="every-h">\n'
                              '    <h2 id="every-h">On every demo</h2>\n'
                              f'    <ul class="adds">{every}</ul>\n  </section>')
    facts = (f'<li><span><strong>{n}</strong> demos to try first</span></li><li><span>Each opens on a setup</span></li>'
             '<li><span>Free, nothing to install</span></li>')
    jump = ''.join(f'<li><a href="#{g["id"]}">{esc(g["title"])}</a></li>' for g in d['groups']) + '<li><a href="#every">On every demo</a></li>'
    how = ('A short tour for colleagues seeing the site for the first time. Each demo below opens straight into a setup that shows '
           'what it does; from there every control, setup and worksheet of the demo is one click away.')
    return page_shell('Showcase', 'Best of the site', f'{n} demos to try first, each opening on a setup that shows what it can do.', facts,
                      jump, body, how, back=('index.html', 'Back to the library'), css=SHOWCASE_CSS)


def tiles_courses(m, cards):
    """The listed courses' tiles (the same tiles the home page showed first until 2026-11-08)."""
    out, m_demos = [], {d['demo']: d for d in m['demos']}
    for c in m['courses']:
        if c['id'] not in LISTED:
            continue
        names = []
        for u in c['units']:
            for x in u['sections']:
                s = next(s for s in m['sections'] if s['vol'] == x['vol'] and s['sec'] == x['sec'])
                for d in s['demos']:
                    if d not in names and d in cards and c['id'] in m_demos[d]['course']: names.append(d)
            for d in u.get('demos', []):
                if d not in names and d in cards: names.append(d)
        weeks = [u for u in c['units'] if u.get('dates') and not u.get('review')]
        count = (f"{len(weeks)} weeks · {sum(1 for u in c['units'] if u.get('review'))} tests" if weeks
                 else f"{sum(1 for u in c['units'] if not u.get('schedule'))} units")
        out.append(tile(c['id'], c['title'], BLURB[c['id']][0], f"{count} · {len(names)} demos", BLURB[c['id']][1], names))
    return out


def tile(cid, title, sub, count, lede, names, href=None):
    pics = ''.join(thumb(n, '') for n in names[:4])
    return (f'''      <li><a class="ctile" href="{href or cid + '.html'}">
        <div class="mosaic" aria-hidden="true">{pics}</div>
        <div class="cbody"><h3>{esc(title)}</h3><p class="sub">{esc(sub)} · {count}</p><p>{esc(lede)}</p></div>
      </a></li>''')


# Site search (Steve, 2026-10-25): one box on the home page and every course page that finds any demo or standalone
# worksheet by title, description, tags, worksheet label, course or OpenStax section ("3.2", "1:3.2" or a whole chapter, "13").
# The index is search.js, written from the catalog and the map; the box and its styles are here.
SEARCH_BOX = ('<div class="filter" role="search">'
              '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/>'
              '<path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
              '<input type="search" id="q" placeholder="Search all demos" aria-label="Search all demos by name, topic or textbook section" '
              'autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-controls="hits" aria-expanded="false"><kbd>/</kbd>'
              '<button type="button" class="clear" hidden aria-label="Clear search">✕</button>'
              '<div class="hits" id="hits" hidden><p class="hn" aria-live="polite"></p><ul></ul></div></div>')

SEARCH_CSS = '''
/* site search (tools/courses.py) */
.find { padding-top: 30px; }
.find h2 { margin: 0 0 10px; font-size: 1.35rem; letter-spacing: -0.01em; }
.find .filter { max-width: 620px; }
.find .filter input { padding-top: 11px; padding-bottom: 11px; font-size: 1rem; }
.find .filter + .allnote { margin: 14px 0 22px; line-height: 1.5; }
.hits { position: absolute; top: calc(100% + 6px); left: 0; z-index: 20; width: min(620px, calc(100vw - 32px)); max-height: min(70vh, 560px); overflow: auto;
  overscroll-behavior: contain; background: var(--surface); border: 1px solid var(--line); border-radius: 10px; box-shadow: var(--shadow); padding: 4px 6px 6px; }
.find .hits { width: 100%; }
.hits .hn { margin: 4px 8px 2px; font-family: var(--font-mono); font-size: 0.74rem; color: var(--muted); }
.hits ul { margin: 0; padding: 0; list-style: none; }
.hit { padding: 8px 8px 9px; border-radius: 7px; }
.hit + .hit { border-top: 1px solid var(--line); }
.hit:hover, .hit.on { background: var(--canvas); }
.hit .ht { font-weight: 700; color: var(--ink); text-decoration: none; }
.hit .ht:hover, .hit.on .ht { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
.hit .hk { margin-left: 6px; font-family: var(--font-mono); font-size: 0.66rem; text-transform: uppercase; letter-spacing: 0.03em; color: var(--muted); }
.hit p { margin: 2px 0 0; font-size: 0.85rem; color: var(--muted); }
.hit .hd { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.hit .hm { display: flex; flex-wrap: wrap; gap: 2px 12px; font-size: 0.8rem; }
.hit .hm a { color: var(--accent); font-weight: 700; text-underline-offset: 3px; }
.hit .hm a.tp { color: var(--ink); font-weight: 400; }
.hit .hm .sec { margin: 0; }
@media (hover: none) { .filter kbd { display: none; } .filter input { font-size: 16px; } }
@media (max-width: 700px) {
  .tools .wrap { flex-wrap: wrap; }
  .tools .filter { flex: 1 1 100%; }
  html:has(.tools .filter) { scroll-padding-top: 108px; }
}
'''

SEARCH_JS = r'''/* Site search. Generated by tools/courses.py from curriculum/catalog.json and curriculum/textbook-map.json: edit the script, not this file. */
(() => {
  const ITEMS = __ITEMS__;
  const COURSE = __COURSES__;
  const TOPIC = __TOPICS__;
  const box = document.querySelector('.filter[role=search]');
  if (!box) return;
  const q = box.querySelector('input'), panel = box.querySelector('.hits'), list = panel.querySelector('ul'), count = panel.querySelector('.hn'), clear = box.querySelector('.clear');
  const norm = (s) => ' ' + s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’'`]/g, '')
    .replace(/[^a-z0-9.:]+/g, ' ').split(' ').map((w) => w.replace(/^[.:]+|[.:]+$/g, '')).filter(Boolean).join(' ') + ' ';
  for (const it of ITEMS) {
    it.T = norm(it.t);
    it.O = norm([it.n.replace(/-/g, ' '), it.g.join(' '), it.d, it.c.map((c) => COURSE[c]).join(' '), it.p.map((p) => TOPIC[p]).join(' '), it.s.map((x) => x[1]).join(' '), it.w.map((x) => x[1]).join(' ')].join(' '));
  }
  /* a number is a textbook section ("3.2", "1:3.2") or a whole chapter ("13", "3:6"); a word scores most in the title, most of all at a word start */
  const score = (it, w) => {
    const m = /^(?:([123]):)?(\d+)(?:\.(\d+))?$/.exec(w);
    if (m) return it.s.some(([id]) => { const [v, sec] = id.split(':'); return (!m[1] || m[1] === v) && (m[3] ? sec === m[2] + '.' + m[3] : sec.split('.')[0] === m[2]); }) ? 6 : 0;
    if (w.length < 3) return it.T.includes(` ${w} `) ? 10 : it.O.includes(` ${w} `) ? 3 : 0;   /* "g", "k", "pn": whole words only */
    return it.T.includes(' ' + w) ? 10 : it.T.includes(w) ? 5 : it.O.includes(' ' + w) ? 3 : it.O.includes(w) ? 1 : 0;
  };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let hits = [], on = -1;
  const show = (open) => { panel.hidden = !open; q.setAttribute('aria-expanded', open); };
  const render = () => {
    const words = norm(q.value.replace(/§/g, ' ')).trim().split(' ').filter(Boolean);
    clear.hidden = !q.value;
    if (!words.length) { hits = []; show(false); openFams(); return; }
    hits = ITEMS.map((it) => { let t = 0; for (const w of words) { const s = score(it, w); if (!s) return null; t += s; } return [t, it]; })
      .filter(Boolean).sort((a, b) => b[0] - a[0] || a[1].t.localeCompare(b[1].t)).map((x) => x[1]);
    on = -1;
    count.textContent = hits.length ? `${hits.length} match${hits.length === 1 ? '' : 'es'}` : 'Nothing matches. Try a topic, a word from the title or a section number such as 3.2.';
    list.innerHTML = hits.slice(0, 60).map((it) => `<li class="hit"><a class="ht" href="${it.h}">${esc(it.t)}</a><span class="hk">${it.k}</span>`
      + `<p class="hd">${esc(it.d)}</p><p class="hm">${it.c.map((c) => `<a href="${c}.html">${esc(COURSE[c])}</a>`).join('')}`
      + it.p.map((p) => `<a class="tp" href="topics/${p}.html">${esc(TOPIC[p])}</a>`).join('')
      + it.w.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('')
      + (it.s.length ? `<span>${it.s.slice(0, 4).map(([id]) => `<span class="sec">${id}</span>`).join(' ')}${it.s.length > 4 ? ' …' : ''}</span>` : '') + '</p></li>').join('');
    show(true);
    openFams();
  };
  /* home page: the closed subjects that hold a match open while the search is on (marked data-q), and close again when it is cleared */
  const fams = [...document.querySelectorAll('details.famd')];
  fams.forEach((d) => d.addEventListener('toggle', () => { if (d.dataset.qset !== String(d.open)) delete d.dataset.q; }));   /* a visitor's own click keeps it */
  const flip = (d, open) => { if (d.open !== open) { d.dataset.qset = String(open); d.open = open; } };
  const openFams = () => {
    const want = new Set(hits.map((it) => it.h));
    for (const d of fams) {
      const has = [...d.querySelectorAll('a.card')].some((a) => want.has(a.getAttribute('href')));
      if (has && !d.open) { d.dataset.q = '1'; flip(d, true); }
      else if (!has && d.dataset.q) { delete d.dataset.q; flip(d, false); }
    }
  };
  const mark = (i) => {
    const li = list.children; if (!li.length) return;
    if (li[on]) li[on].classList.remove('on');
    on = (i + li.length) % li.length; li[on].classList.add('on'); li[on].scrollIntoView({ block: 'nearest' });
  };
  q.addEventListener('input', render);
  q.addEventListener('focus', () => { if (q.value) render(); });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!panel.hidden) { e.preventDefault(); mark(on + (e.key === 'ArrowDown' ? 1 : -1)); } }
    else if (e.key === 'Enter' && hits.length) location.href = hits[Math.max(on, 0)].h;
    else if (e.key === 'Escape') { if (q.value) { q.value = ''; render(); } else q.blur(); }
  });
  clear.addEventListener('click', () => { q.value = ''; render(); q.focus(); });
  document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target)) show(false); });
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) show(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(input|textarea|select)$/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
  });
})();
'''


def search_js(m, cards, t):
    """Every catalog demo (with its sections, courses and worksheets from the map) and every standalone activity whose handout no demo carries."""
    plain = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s))
    demos = {d['demo']: d for d in m['demos']}
    secs = {(s['vol'], s['sec']): s['title'] for s in m['sections']}
    exists = lambda h: (ROOT / 'curriculum' / 'labs' / 'students' / f'{h}.md').exists()
    on_demos, items = set(), []
    where = topics_of(t)
    for _, names in index_subjects():
        for n in names:
            d, c = demos.get(n, {}), cards[n]
            hs = [h for h in d.get('handouts') or [] if exists(h)]
            on_demos.update(hs)
            items.append({'n': n, 't': plain(c['title']), 'd': plain(c['desc']), 'g': c.get('tags', []), 'k': 'Lab' if d.get('role') == 'lab' else 'Demo',
                          'h': f'demos/{n}.html', 'c': [x for x in d.get('course', []) if x != 'later' and x not in SAME_AS], 'p': [x['id'] for _, x in where.get(n, [])],
                          's': [[f'{s["vol"]}:{s["sec"]}', secs.get((s['vol'], s['sec']), s.get('title', ''))] for s in sorted(d.get('sections', []), key=sec_key)],
                          'w': [[f'curriculum/labs/students/{h}.html', handout_label(h, i if len(hs) > 1 else None)] for i, h in enumerate(hs, 1)]})
    for a in m.get('activities', []):
        if set(a.get('handouts', [])) <= on_demos:
            continue
        reading = a['kind'] != 'worksheet'
        items.append({'n': a['id'], 't': a['title'], 'd': a['description'], 'g': [], 'k': 'Reading' if reading else 'Worksheet',
                      'h': a['url'].removesuffix('.md') + '.html', 'c': [x for x in a['course'] if x != 'later' and x not in SAME_AS], 'p': [],
                      's': [[f'{s["vol"]}:{s["sec"]}', secs.get((s['vol'], s['sec']), s.get('title', ''))] for s in sorted(a['sections'], key=sec_key)],
                      'w': [] if reading else [[a['url'].removesuffix('.md') + '.html', handout_label(a['id'])]]})
    courses = {c['id']: c['title'] for c in m['courses']}
    topics = {x['id']: x['title'] for f in t['families'] for x in f['topics']}
    dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    return SEARCH_JS.replace('__ITEMS__', dump(items)).replace('__COURSES__', dump(courses)).replace('__TOPICS__', dump(topics))


# Course navigation (Steve, 2026-10-25): every demo gets a breadcrumb (Home, course, unit, demo) and previous and next links
# that step through its course in the order of the course page. demos/lib/vd.js loads demos/lib/nav.js, written here.
def unit_demos(course, u, m, cards):
    """The demos unit u of course uses, in order: its sections' demos, then unit.demos (demos with no textbook section)."""
    secs = {(s['vol'], s['sec']): s for s in m['sections']}
    demos = {d['demo']: d for d in m['demos']}
    us = sorted((secs[(x['vol'], x['sec'])] for x in u['sections']), key=sec_key)
    return list(dict.fromkeys(d for d in [d for s in us for d in s['demos']] + u.get('demos', [])
                              if d in demos and course['id'] in demos[d]['course'] + demos[d].get('_course', []) and d in cards))


def card_homes(course, m, cards):
    """{demo: unit} where each demo has its one full card: the unit whose `cards` names it (a unit can claim the card of a demo an
    earlier unit also uses, as Medical Physics shielding does for Nuclear Reactions, 2026-10-26), else the first unit that uses it."""
    units = [u for u in course['units'] if not u.get('schedule')]
    home = {}
    for u in units:
        for d in u.get('cards', []):
            home.setdefault(d, u)
    for u in units:
        for d in unit_demos(course, u, m, cards):
            home.setdefault(d, u)
    return home


def course_order(course, m, cards):
    """[(demo, unit)] in the order of the demo cards on the course page: each demo once, in the unit that holds its card."""
    home, out = card_homes(course, m, cards), []
    for u in course['units']:
        for d in unit_demos(course, u, m, cards):
            if home.get(d, u) is u and d not in {x for x, _ in out}:
                out.append((d, u))
    return out


def nav_js(m, cards, t):
    plain = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s))
    courses = {}
    for c in m['courses']:
        order = course_order(c, m, cards)
        courses[c['id']] = {'t': c['title'], 'u': {u['id']: u['title'] for _, u in order},
                            'o': [[d, u['id']] for d, u in order]}
    for c in m.get('_merged_from', []):   # a folded course (MERGED): its schedule, on the page it was folded into
        p, order = MERGED[c['id']], course_order(c, m, cards)
        courses[c['id']] = {'t': TITLE[c['id']], 'p': p, 'u': {SCHEDULE_PREFIX + u['id']: u['title'] for _, u in order},
                            'o': [[d, SCHEDULE_PREFIX + u['id']] for d, u in order]}
    topics = {x['id']: {'t': x['title'], 'o': [d for d in x['demos'] if d in cards]} for f in t['families'] for x in f['topics']}
    titles = {n: plain(c['title']) for n, c in cards.items()}
    # each course's own worksheets on a demo whose Handout and worksheet menu (tools/handout_button.py, every handout) lists more
    sheets = {}
    for d in m['demos']:
        every = [h for h in d.get('handouts') or [] if (ROOT / 'curriculum' / 'labs' / 'students' / f'{h}.md').exists()]
        for c in dict.fromkeys(d['course'] + d.get('_course', [])):
            hs = course_handouts(c, d)
            mine = [[h, course_label(c, h, i if len(hs) > 1 else None)] for i, h in enumerate(hs, 1)]
            if c in courses and d['demo'] in titles and mine != [[h, handout_label(h, i if len(every) > 1 else None)] for i, h in enumerate(every, 1)]:
                sheets.setdefault(c, {})[d['demo']] = mine
    dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    beta = sorted(d['demo'] for d in m['demos'] if d['status'] == 'beta' and d['demo'] in titles)
    return (NAV_JS.replace('__BETA__', dump(beta)).replace('__BETA_TIP__', BETA_TIP).replace('__COURSES__', dump(courses)).replace('__TOPICS__', dump(topics)).replace('__TITLES__', dump(titles))
            .replace('__SHEETS__', dump(sheets)))


def course_ws_js(m, cards):
    """demos/lib/vd.js with its COURSE_WS table: for each course in COURSE_HANDOUTS, the demos whose list for that course is one
    worksheet of the course's own, so ?course=<id> sends Export to worksheet (and How this works) there as ?ws=<slug> would."""
    t = {}
    for d in m['demos']:
        for c in dict.fromkeys(d['course'] + d.get('_course', [])):
            hs = course_handouts(c, d)
            folded = {s for s, x in {**MERGED, **INCLUDED}.items() if x == c}   # a course with others folded in (or included) answers their single worksheet too
            if (c in COURSE_HANDOUTS or folded) and d['demo'] in cards and len(hs) == 1 and ({c} | folded) & handout_courses(hs[0]) \
                    and (c in COURSE_HANDOUTS or hs[0] in set().union(*(COURSE_HANDOUTS.get(x, set()) for x in folded))):
                t.setdefault(c, {})[d['demo']] = hs[0]
    p = ROOT / 'demos' / 'lib' / 'vd.js'
    table = json.dumps(t, separators=(',', ':'), sort_keys=True)
    return re.sub(r'/\* COURSE_WS START \*/.*?/\* COURSE_WS END \*/', lambda _: f'/* COURSE_WS START */ var COURSE_WS = {table}; /* COURSE_WS END */',
                  p.read_text(), count=1)


NAV_JS = r'''/* Course navigation for the demos. Generated by tools/courses.py from curriculum/textbook-map.json and curriculum/catalog.json:
   edit the script, not this file. demos/lib/vd.js loads it on every demo that uses the shared library.
   Above the demo's title: Home › course › unit › demo, and the previous and next demo in that course, in course page order.
   A demo in several courses follows the course the student came from (the course page, or the course of the demo they stepped
   from, kept for the tab in sessionStorage vd-course); opened any other way it uses the first course in its list.
   ?course=<id> in the address (course page and Canvas links, previous and next) names the course outright.
   Topics (Steve, 2026-10-28): opened from a topic page (topics/<id>.html, or ?topic=<id>), the breadcrumb is Home › topic › demo
   and previous and next step through that topic; the Handout and worksheet menu keeps every worksheet. sessionStorage keeps
   a topic as t:<id>. A demo in no course (BZ, DNA) follows its first topic.
   A course folded into another (tools/courses.py MERGED; none since 2026-10-26) keeps its schedule order here, with p the
   page it now lives on. 
   Worksheets (Steve, 2026-10-25): opened from a course, the Handout and worksheet menu lists only that course's worksheets
   (SHEETS, the same list as the demo's card on the course page, so none for a demo that course uses without a worksheet);
   opened directly, it keeps every worksheet. The demo is the same. */
(() => {
  const COURSES = __COURSES__;
  const TOPICS = __TOPICS__;
  const TITLES = __TITLES__;
  const SHEETS = __SHEETS__;
  const BETA = __BETA__;   /* Beta demos (Steve 2026-12-28): a tag after the title that opens a one line note */
  const run = () => {
  const bar = document.querySelector('header.bar > div:first-child'), h1 = bar && bar.querySelector('h1');
  const here = location.pathname.split('/').pop().replace(/\.html$/, '');
  if (!h1 || !TITLES[here] || bar.querySelector('.vd-crumbs')) return;
  /* where the student came from, as c:<course> or t:<topic>, first match wins */
  const mine = Object.keys(COURSES).filter((c) => COURSES[c].o.some((x) => x[0] === here)).map((c) => 'c:' + c)
    .concat(Object.keys(TOPICS).filter((t) => TOPICS[t].o.includes(here)).map((t) => 't:' + t));
  let from = null, kept = null;
  const P = new URLSearchParams(location.search), asked = P.get('course') && 'c:' + P.get('course'), askedT = P.get('topic') && 't:' + P.get('topic');
  try {
    const r = new URL(document.referrer), f = r.pathname.split('/').pop().replace(/\.html$/, '');
    if (r.origin === location.origin && f) from = (/\/topics\/[^/]*$/.test(r.pathname) ? 't:' : 'c:') + f;
  } catch (_) {}
  try { kept = sessionStorage.getItem('vd-course'); if (kept && !/^t:/.test(kept)) kept = 'c:' + kept; } catch (_) {}
  const pick = [asked, askedT, from, kept].find((c) => c && mine.includes(c)) || mine[0] || null;
  const chosen = pick && pick[0] === 'c' && [asked, from, kept].includes(pick) ? pick.slice(2) : null;
  const cid = pick && pick[0] === 'c' ? pick.slice(2) : null, tid = pick && pick[0] === 't' ? pick.slice(2) : null;
  if (pick) try { sessionStorage.setItem('vd-course', cid || pick); } catch (_) {}
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const crumbs = ['<li><a href="../index.html">Home</a></li>'];
  let step = '';
  if (tid) {
    const t = TOPICS[tid], i = t.o.indexOf(here);
    crumbs.push(`<li><a href="../topics/${tid}.html">${esc(t.t)}</a></li>`);
    const link = (j, rel, arrow) => {
      const d = t.o[j]; if (!d) return '';
      const n = esc(TITLES[d]), say = rel === 'prev' ? 'Previous' : 'Next';
      return `<a class="vd-${rel}" rel="${rel}" href="${d}.html?topic=${tid}" title="${say} in ${esc(t.t)}: ${n}" aria-label="${say} in ${esc(t.t)}: ${n}">`
        + (rel === 'prev' ? `<span aria-hidden="true">${arrow}</span> <span class="vd-t">${n}</span>` : `<span class="vd-t">${n}</span> <span aria-hidden="true">${arrow}</span>`) + '</a>';
    };
    step = link(i - 1, 'prev', '←') + link(i + 1, 'next', '→');
  }
  if (cid) {
    const c = COURSES[cid], i = c.o.findIndex((x) => x[0] === here), unit = c.o[i][1];
    crumbs.push(`<li><a href="../${c.p || cid}.html${c.p ? '#' + cid : ''}">${esc(c.t)}</a></li>`);
    if (unit) crumbs.push(`<li class="vd-unit"><a href="../${c.p || cid}.html#${unit}">${esc(c.u[unit])}</a></li>`);
    const link = (j, rel, arrow) => {
      const d = c.o[j] && c.o[j][0]; if (!d) return '';
      const t = esc(TITLES[d]), say = rel === 'prev' ? 'Previous' : 'Next';
      return `<a class="vd-${rel}" rel="${rel}" href="${d}.html?course=${cid}" title="${say} in ${esc(c.t)}: ${t}" aria-label="${say} in ${esc(c.t)}: ${t}">`
        + (rel === 'prev' ? `<span aria-hidden="true">${arrow}</span> <span class="vd-t">${t}</span>` : `<span class="vd-t">${t}</span> <span aria-hidden="true">${arrow}</span>`) + '</a>';
    };
    step = link(i - 1, 'prev', '←') + link(i + 1, 'next', '→');
  }
  crumbs.push(`<li class="vd-here" aria-current="page">${esc(TITLES[here])}</li>`);
  const nav = document.createElement('nav');
  nav.className = 'vd-crumbs'; nav.setAttribute('aria-label', 'Course navigation');
  nav.innerHTML = `<ol>${crumbs.join('')}</ol>` + (step ? `<span class="vd-step">${step}</span>` : '');
  bar.insertBefore(nav, bar.firstChild);
  if (BETA.includes(here) && !bar.querySelector('.vd-beta')) {
    const b = document.createElement('details');
    b.className = 'vd-beta';
    b.innerHTML = '<summary>Beta</summary><p>__BETA_TIP__</p>';
    h1.insertAdjacentElement('afterend', b);
  }
  const ws = chosen && SHEETS[chosen] && SHEETS[chosen][here], old = ws && document.querySelector('.rail .handout-menu, .rail a.handout');
  if (old && !ws.length) old.remove();   /* a course with no worksheet on this demo (its course page card has none either) */
  else if (old) {
    const icon = old.querySelector('svg'), svg = icon ? icon.outerHTML : '', url = (h) => `../curriculum/labs/students/${h}.html`;
    const box = document.createElement('div');
    box.innerHTML = ws.length === 1
      ? `<a class="handout" href="${url(ws[0][0])}" target="${ws[0][0]}-worksheet">${svg}Handout and worksheet</a>`
      : `<details class="handout-menu"><summary>${svg}Handouts and worksheets</summary><ul>${ws.map(([h, t]) => `<li><a href="${url(h)}" target="${h}-worksheet">${esc(t)}</a></li>`).join('')}</ul></details>`;
    old.replaceWith(box.firstChild);
  }
  window.dispatchEvent(new Event('resize'));   /* the header grew by a line: let the demo fit its picture again */
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
'''


# Friendly 404 (Steve, 2026-10-25): GitHub Pages serves 404.html at whatever address was missing, so its links resolve from
# a <base> set to the site root first. The search box is the site search, started with the words of the missing address.
NOTFOUND_CSS = '''
/* 404 page */
.lost { padding-top: 30px; padding-bottom: 10px; }
.lost h2 { margin: 0 0 10px; font-size: 1.35rem; letter-spacing: -0.01em; }
.lost .filter { max-width: 620px; }
.lost .filter input { padding-top: 11px; padding-bottom: 11px; font-size: 1rem; }
.lost .hits { width: 100%; }
.lost .clinks { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
.lost .clinks a { display: inline-flex; align-items: center; min-height: 40px; padding: 6px 14px; border: 1px solid var(--line); border-radius: 8px;
  background: var(--surface); color: var(--accent); font-weight: 700; text-decoration: none; }
.lost .clinks a:hover { border-color: var(--accent); }
#where { margin: 12px 0 0; font-family: var(--font-mono); font-size: 0.85rem; color: var(--muted); overflow-wrap: anywhere; }
'''


def notfound_page(m):
    links = ''.join(f'<li><a href="{c["id"]}.html">{esc(c["title"])}</a></li>' for c in m['courses'] if c['id'] in LISTED)
    links += '<li><a href="index.html#topics">All demos by topic</a></li><li><a href="openstax.html">OpenStax by section</a></li>'
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<script>(function () {{ var m = location.pathname.match(/^(.*?\\/VirtualDemos\\/)/i); document.write('<base href="' + (m ? m[1] : '/') + '">'); }})();</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script src="demos/lib/theme.js"></script>
<meta name="robots" content="noindex">
<title>Page not found · Virtual Physics Demos</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap">
<style>
{shared_css()}
{COURSE_CSS}
{SEARCH_CSS}
{NOTFOUND_CSS}
</style>
{PAPER_LINK}
</head>
<body class="site">
<!-- Generated by tools/courses.py. Edit the script, not this file. -->
{top_bar(search=False)}
<header class="hero phead">
  <div class="wrap">
    <p class="eyebrow"><b>Page not found</b></p>
    <h1>That page isn’t here</h1>
    <p class="lede">The link may be old, or a demo may have a new name. Search for it below, or start from a course or topic.</p>
    <p class="where" id="where"></p>
  </div>
</header>
<main class="wrap">
  <section class="lost" aria-labelledby="find-h">
    <h2 id="find-h">Find a demo</h2>
    {SEARCH_BOX}
  </section>
  <section class="lost" aria-labelledby="courses-h">
    <h2 id="courses-h">Courses</h2>
    <ul class="clinks">{links}</ul>
  </section>
  <p class="more"><a href="index.html">Go to the home page</a></p>
</main>
{FOOTER}
<script src="search.js"></script>
<script>
(function () {{
  /* the missing address, and its last part as words in the search box ("demos/projectile-drag.html" searches "projectile drag") */
  var path = decodeURIComponent(location.pathname), where = document.getElementById('where');
  where.textContent = 'Not found: ' + path;
  var words = path.split('/').filter(Boolean).pop() || '';
  words = words.replace(/\\.(html?|md|pdf)$/i, '').replace(/[-_.+]+/g, ' ').split(' ').filter(function (w) {{ return w.length > 3 || /\\d/.test(w); }}).join(' ');
  var q = document.getElementById('q');
  if (q && words && !/^virtualdemos$/i.test(words)) {{ q.value = words; q.dispatchEvent(new Event('input')); }}
}})();
</script>
</body>
</html>
'''


REDIRECT = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<!-- Generated by tools/courses.py: __SRC__ is now part of __DST__.html (MERGED). Old links land on its schedule. -->
<title>__TITLE__ · Virtual Physics Demos</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="__DST__.html#__SRC__">
<script>location.replace('__DST__.html' + (location.hash.length > 1 ? '#__PREFIX__' + location.hash.slice(1) : '#__SRC__'));</script>
<meta http-equiv="refresh" content="0; url=__DST__.html#__SRC__">
</head>
<body>
<p>__TITLE__ is now part of <a href="__DST__.html#__SRC__">__DTITLE__</a>.</p>
</body>
</html>
'''


MISC_REDIRECT = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<!-- Generated by tools/courses.py: Misc became the Chemistry and biology topic (2026-10-28), now Chemistry and patterns (2026-11-20). -->
<title>Misc · Virtual Physics Demos</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="topics/chemistry-patterns.html">
<script>location.replace('topics/chemistry-patterns.html');</script>
<meta http-equiv="refresh" content="0; url=topics/chemistry-patterns.html">
</head>
<body>
<p>These demos are now under <a href="topics/chemistry-patterns.html">Chemistry and patterns</a>, with every other demo in <a href="index.html#topics">All demos by topic</a>.</p>
</body>
</html>
'''


# topics renamed or split (Steve 2026-11-20: Mathematics and Life and medicine replaced Medical physics and beyond); old
# topic pages land on their new place. Paths are from topics/.
OLD_TOPICS = {'math': ('../index.html#mathematics', 'Mathematics'),
              'chemistry-biology': ('chemistry-patterns.html', 'Chemistry and patterns')}
TOPIC_REDIRECT = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<!-- Generated by tools/courses.py: an old topic page (OLD_TOPICS). -->
<title>__TITLE__ · Virtual Physics Demos</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="__DST__">
<script>location.replace('__DST__');</script>
<meta http-equiv="refresh" content="0; url=__DST__">
</head>
<body>
<p>These demos are now under <a href="__DST__">__TITLE__</a>, with every other demo in <a href="../index.html#topics">All demos by topic</a>.</p>
</body>
</html>
'''


ALIASES = ("<script>/* old unit addresses (tools/courses.py, unit aliases) */ (function () { var a = __MAP__, h = location.hash.slice(1); "
           "if (a[h]) document.addEventListener('DOMContentLoaded', function () { location.replace('#' + a[h]); }); })();</script>")
OLD_ANCHORS = ("<script>/* __SRC__ was folded into this page 2026-10-25: its old schedule links (#__SRC__, #__PREFIX__<topic>) open "
               "__SRC__.html (tools/courses.py INCLUDED) */ (function () { var h = location.hash.slice(1), p = '__PREFIX__'; "
               "if (h === '__SRC__' || h.indexOf(p) === 0) location.replace('__SRC__.html' + (h.indexOf(p) === 0 ? '#' + h.slice(p.length) : '')); })();</script>")


def build():
    m = load_map()
    cards = index_cards()
    notes = {p.stem for p in (ROOT / 'notes').glob('*.html')}
    out = {}
    for c in m['courses']:
        out[ROOT / f'{c["id"]}.html'] = course_page(c, m, cards, notes)
    for c in m['courses']:   # unit 'aliases': old unit ids (Astro 2203's topics before the weeks, 2026-10-26) still land on their unit
        al = {a: u['id'] for u in c['units'] for a in u.get('aliases', [])}
        if al:
            f = ROOT / f'{c["id"]}.html'
            out[f] = out[f].replace('<script src="demos/lib/theme.js"></script>\n', '<script src="demos/lib/theme.js"></script>\n'
                                    + ALIASES.replace('__MAP__', json.dumps(al, separators=(',', ':'))) + '\n', 1)
    for src, dst in INCLUDED.items():   # old links to the schedule on the folded page (2026-10-25 to 26) go to the course's own page
        f = ROOT / f'{dst}.html'
        out[f] = out[f].replace('<script src="demos/lib/theme.js"></script>\n', '<script src="demos/lib/theme.js"></script>\n'
                                + OLD_ANCHORS.replace('__SRC__', src).replace('__PREFIX__', SCHEDULE_PREFIX) + '\n', 1)
    for c in m.get('_merged_from', []):
        dst = MERGED[c['id']]
        out[ROOT / f'{c["id"]}.html'] = (REDIRECT.replace('__SRC__', c['id']).replace('__DST__', dst).replace('__PREFIX__', SCHEDULE_PREFIX)
                                          .replace('__TITLE__', esc(c['title'])).replace('__DTITLE__', esc(next(x['title'] for x in m['courses'] if x['id'] == dst))))
    t = load_topics(cards)
    for f in t['families']:
        for x in f['topics']:
            out[ROOT / 'topics' / f'{x["id"]}.html'] = topic_page(f, x, t, m, cards, notes)
    out[ROOT / 'openstax.html'] = openstax_page(m, cards, notes)
    for b in BOOKS:
        out[ROOT / b['page']] = openstax_book_page(b, load_book(b['map'], cards), cards)
    out[ROOT / 'openstax-calculus.html'] = openstax_calc_page(load_calc(cards), cards)
    out[ROOT / 'courses.html'] = courses_page(m, cards, t)
    out[ROOT / 'showcase.html'] = showcase_page(cards, notes)
    # Misc became the Chemistry and biology topic (2026-10-28); old links land there
    out[ROOT / 'misc.html'] = MISC_REDIRECT
    for old, (dst, title) in OLD_TOPICS.items():
        out[ROOT / 'topics' / f'{old}.html'] = TOPIC_REDIRECT.replace('__DST__', dst).replace('__TITLE__', esc(title))
    idx = INDEX.read_text()
    block = tiles(m, cards, t)
    # the homepage is the header band and the hero, the library (tiles) and the footer
    idx = re.sub(re.escape(TILE_START) + '.*?<footer>', lambda _: block + '\n\n<footer>', idx, count=1, flags=re.S)
    idx = re.sub(r'\n<script>.*?</script>', '', idx, count=1, flags=re.S)
    n_all = sum(len(sub['demos']) for sub in CATALOG_DATA()['subjects'])
    n_topics = sum(len(f['topics']) for f in t['families'])
    # setups: the ready made setup buttons (data-p) in the demo pages, counted down to the 50 below, since a few demos build
    # their setup lists in code and are not counted; worksheets: every student handout (Steve 2026-10-31)
    n_setups = sum(len(set(re.findall(r'<button[^>]*\sdata-p="([^"]+)"', f.read_text()))) for f in (ROOT / 'demos').glob('*.html'))
    n_ws = len(list((ROOT / 'curriculum' / 'labs' / 'students').glob('*.md')))
    idx = re.sub(r'<li><span><strong>\d+</strong> demos</span></li>(\s*<li><span><strong>[\d,+]+</strong> (setups|worksheets)</span></li>)*\s*<li><span><strong>\d+</strong> (subjects|courses?)</span></li>(\s*<li><span><strong>\d+</strong> topics</span></li>)?',
                 f'<li><span><strong>{n_all}</strong> demos</span></li>\n      <li><span><strong>{n_setups // 50 * 50:,}+</strong> setups</span></li>'
                 f'\n      <li><span><strong>{n_ws}</strong> worksheets</span></li>'
                 f'\n      <li><span><strong>{len(LISTED)}</strong> course{"s" if len(LISTED) != 1 else ""}</span></li>'
                 f'\n      <li><span><strong>{n_topics}</strong> topics</span></li>', idx, count=1)
    idx = re.sub(r'\n/\* course tiles \(tools/courses.py\) \*/.*?\n</style>', '\n</style>', idx, count=1, flags=re.S)
    idx = idx.replace('\n</style>', TILE_CSS.rstrip() + '\n' + SEARCH_CSS.strip('\n') + '\n' + ACT.FILTER_CSS.strip('\n') + '\n</style>', 1)
    # the hero picture's list: every catalog demo with both thumbnails (the script picks one at random)
    hero = [[d['demo'], d['title']] for sub in CATALOG_DATA()['subjects'] for d in sub['demos']
            if (ROOT / 'thumbs' / f"{d['demo']}-dark.webp").exists() and (ROOT / 'thumbs' / f"{d['demo']}-light.webp").exists()]
    hero = list({x[0]: x for x in hero}.values())
    idx = re.sub(r'const HERO_DEMOS = \[.*?\];', lambda _: 'const HERO_DEMOS = ' + json.dumps(hero, ensure_ascii=False, separators=(',', ':')) + ';', idx, count=1, flags=re.S)
    out[INDEX] = idx
    out[ROOT / 'search.js'] = search_js(m, cards, t)
    out[ROOT / 'demos' / 'lib' / 'nav.js'] = nav_js(m, cards, t)
    out[ROOT / 'docs' / 'finish-later.md'] = finish_later_md(m)
    out[ROOT / 'demos' / 'lib' / 'starthere.js'] = ACT.starthere_js()
    for n, t in ACT.starthere_files().items(): out[ROOT / 'demos' / 'lib' / 'starthere' / f'{n}.js'] = t
    out[ROOT / 'demos' / 'lib' / 'vd.js'] = course_ws_js(m, cards)
    out[ROOT / '404.html'] = notfound_page(m)
    return out


def main():
    out = build()
    stale = [p for p, t in out.items() if not p.exists() or p.read_text() != t]
    gone = [p for p in (ROOT / 'demos' / 'lib' / 'starthere').glob('*.js') if p not in out]   # Start here entries taken out of the data
    if '--check' in sys.argv:
        for p in stale: print('out of date:', p.relative_to(ROOT))
        for p in gone: print('no longer generated:', p.relative_to(ROOT))
        sys.exit(1 if stale or gone else 0)
    for p in gone: p.unlink(); print('removed', p.relative_to(ROOT))
    for p in stale:
        p.parent.mkdir(parents=True, exist_ok=True); p.write_text(out[p]); print('wrote', p.relative_to(ROOT))


if __name__ == '__main__':
    main()
