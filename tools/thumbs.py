#!/usr/bin/env python3
"""Render card thumbnails for index.html.

Opens every demos/*.html in headless Chromium at 1440 x 900, lets it draw (and
run for a moment if it animates), crops the demo's main stage, and saves
thumbs/<name>-light.webp and thumbs/<name>-dark.webp at 640 x 400.

Usage:
    python3 tools/thumbs.py                     # every demo
    python3 tools/thumbs.py rutherford tides    # only these
    python3 tools/thumbs.py --three path/to/three.min.js   # serve three.js locally

Needs: pip install playwright pillow, and a Chromium for Playwright.
The --three option is for machines that cannot reach cdnjs; requests for
three.min.js are answered from the local file instead.
"""
import argparse
import io
import os
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DEMOS = ROOT / "demos"
OUT = ROOT / "thumbs"

W, H = 640, 400          # thumbnail size (16:10, matches the card in index.html)
QUALITY = 80
MAX_BYTES = 60_000       # lower the quality step by step until under this
VIEW = {"width": 1440, "height": 900}
# Behind an HTTPS proxy (cloud sessions) Google Fonts only load through it; its certificate is the proxy's own.
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")

# Per demo overrides. Keys:
#   wait     ms to let the demo run after load (default 1500)
#   crop     CSS selector of the element to crop (default: the .stage, else the largest canvas)
#   click    list of CSS selectors to click in order before waiting
#   anchor   "center" (default), "top" or "bottom": where to keep when trimming to 16:10
#   js       script to evaluate after the clicks
#   keep_controls  True to leave buttons inside the stage visible
#   hide     CSS selector of more things to hide (a card over the picture); a .setup-card is always hidden
OVERRIDES = {
    "nerve-signals": {"wait": 900, "crop": "#pane", "anchor": "top", "js": "window.__ns.applyPreset('race'); window.__ns.advance(0.6); window.__ns.draw();"},
    "hearing": {"wait": 900, "crop": "#pane", "anchor": "top", "js": "window.__hear.applyPreset('k1'); window.__hear.S.t = 0.3; window.__hear.draw();"},
    "milky-way": {"wait": 900, "crop": ".stage", "js": "window.__mw.applyPreset('center'); for (let i = 0; i < 200; i++) window.__mw.advance(0.1); window.__mw.redraw();"},
    "galaxy-collisions": {"wait": 900, "crop": ".stage", "js": "window.__gc.applyPreset('tails'); for (let i = 0; i < 300; i++) window.__gc.advance(0.1); window.__gc.redraw();"},
    "active-galaxies": {"wait": 900, "crop": ".stage", "js": "window.__ag.applyPreset('oneSun');"},
    "galaxy-clusters": {"wait": 900, "crop": ".stage", "js": "window.__gcl.applyPreset('ring');"},
    "surface-tension": {"wait": 900, "crop": "#scene", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__st.applyPreset('water3'); window.__st.S.t = 0.8; window.__st.redraw();"},
    "osmosis": {"wait": 900, "crop": "#scene", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__os.applyPreset('sugar'); for (let i = 0; i < 40; i++) window.__os.advance(0.1); window.__os.redraw();"},
    "comets": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__cm.applyPreset('halley'); for (let i = 0; i < 40; i++) window.__cm.stepTails(1); window.__cm.redraw();"},
    "life-in-the-universe": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__life.setMode('drake'); window.__life.applyPreset('ex1m'); window.__life.setRun(true);"},
    "force-lab": {"wait": 800, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__fl.applyPreset('c1');"},
    "granular-flow": {"wait": 600, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__gf.applyPreset('drum3'); window.__gf.runTo(16);"},
    "solar-system-scale": {"wait": 1200, "crop": ".scene"},
    "ellipse": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; const E = window.__el; E.S.lens = true; E.movePencilTo({x: 12, y: 13}); for (let i = 0; i < 228; i++) E.movePencilTo(E.toWorld ? {x: 30 * Math.cos(i / 31.8), y: 30 * Math.sin(i / 31.8)} : {x: 0, y: 0}); E.drawAll();"},
    "galton-board": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__gb.S.fast = true; window.__gb.drop(400); window.__gb.S.fast = false; window.__gb.drawAll();"},
    "millikan": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__mk.applyPreset('rise'); window.__mk.step(6); window.__mk.drawAll();"},
    "rotating-frames": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__rf.applyPreset('rider'); window.__rf.S.force = false; window.__rf.run(1.0);"},
    "bose-einstein": {"wait": 1500, "crop": ".pane", "js": "window.__bec.applyPreset('touch'); window.__bec.setT(1.4e-8);"},
    "ct-reconstruction": {"wait": 1200, "crop": "#scene", "js": "document.getElementById('setupCard').style.display = 'none'; const sc = document.getElementById('scene'); sc.style.flex = 'none'; sc.style.minHeight = '0'; sc.style.height = '400px'; sc.style.width = '640px'; window.vdDemo.S.scans = 1; window.vdDemo.applyPreset('head'); window.vdDemo.S.show = 60;"},
    "rhythm-pitch": {"wait": 1200, "crop": "#scene", "js": "document.getElementById('setupCard').style.display = 'none'; const sc = document.getElementById('scene'); sc.style.flex = 'none'; sc.style.minHeight = '0'; sc.style.height = '480px'; sc.style.width = '768px'; window.vdDemo.applyPreset('major'); window.vdDemo.S.th = 0.37; document.getElementById('chkH').click();"},
    "condensate-waves": {"wait": 1500, "crop": ".pane", "js": "window.__cw.finishPrep(); window.__cw.run(300);"},
    "measurement-uncertainty": {"wait": 900, "crop": ".pane", "js": "const M = window.__mu; M.applyPreset('bottom'); for (const L of [0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6]) { M.S.L = L; M.repeat10(); } M.S.L = 1.0; M.S.y = [8 * Math.PI / 180, 0]; window.dispatchEvent(new Event('resize'));"},
    "curves-and-motion": {"wait": 1200, "crop": ".pane", "js": "window.__cm.applyPreset('orbit'); window.__cm.S.u = 1.2; window.__cm.draw();"},
    "function-families": {"wait": 1200, "crop": ".pane", "js": "const p = document.getElementById('pane'); p.style.flex = 'none'; p.style.minHeight = '0'; p.style.width = '768px'; p.style.height = '480px'; window.__ff.S.t = 2.2; window.__ff.refresh();"},
    "limits": {"wait": 1200, "crop": ".pane", "js": "const p = document.getElementById('pane'); p.style.flex = 'none'; p.style.minHeight = '0'; p.style.width = '768px'; p.style.height = '480px'; window.__lim.applyPreset('sinc'); window.__lim.zoom(0.5); window.__lim.refresh();"},
    "regression": {"wait": 900, "crop": ".pane", "js": "const pn = document.getElementById('pane'); pn.style.flex = 'none'; pn.style.minHeight = '0'; pn.style.width = '640px'; pn.style.height = '400px'; window.__reg.draw();"},
    "data-explorer": {"wait": 1200, "crop": ".pane", "js": "window.__dx.applyPreset('market'); window.__dx.draw();"},
    "distribution-explorer": {"wait": 1200, "crop": ".pane", "js": "window.__de.applyPreset('binApprox'); window.__de.draw();"},
    "integrals": {"wait": 900, "crop": ".pane", "js": "window.__int.setN(6); window.__int.draw();"},
    "solids-of-revolution": {"wait": 2500, "crop": "#scene3", "js": "window.__sol.applyPreset('coneI'); window.__sol.setN(8); document.querySelector('#dimSeg [data-dim=\"3d\"]').click(); const v = document.getElementById('views'); v.style.height = '400px'; const s = document.getElementById('scene3'); s.style.flex = 'none'; s.style.width = '640px'; s.style.height = '400px'; for (const id of ['cap3', 'hint3']) document.getElementById(id).style.display = 'none';"},
    "series": {"wait": 1200, "crop": ".pane", "js": "const pn = document.getElementById('pane'); pn.style.flex = 'none'; pn.style.minHeight = '0'; pn.style.height = '400px'; pn.style.width = '640px'; window.__ser.applyPreset('madelung'); window.__ser.setN(9); window.__ser.draw();"},
    "taylor": {"wait": 1200, "crop": ".pane", "js": "window.__ty.applyPreset('poles'); window.__ty.setN(12); window.__ty.draw();"},
    "sampling-lab": {"wait": 900, "crop": ".pane", "js": "window.__sl.applyPreset('conv'); window.__sl.drawMany(60); window.__sl.draw();"},
    "confidence-intervals": {"wait": 900, "crop": ".pane", "js": "window.__ci.applyPreset('z95'); window.__ci.draw(100); window.__ci.redraw();"},
    "rates-and-optimization": {"wait": 1000, "crop": ".pane", "js": "window.__ro.applyPreset('guard'); window.__ro.setX(40); window.__ro.draw();"},
    "space-3d": {"wait": 2500, "crop": "#pane", "js": "window.__sp.applyPreset('vec'); window.__sp.draw();"},
    "surfaces-and-gradients": {"wait": 2500, "crop": ".panes", "js": "window.__sg.applyPreset('hill'); window.__sg.S.alpha = 0.6; window.__sg.draw();"},
    "chance-lab": {"wait": 1200, "crop": "#vennPane", "js": "const pn = document.getElementById('vennPane'); document.getElementById('evgrid').style.display = 'block'; pn.style.width = '640px'; pn.style.height = '400px'; pn.style.minHeight = '0'; pn.style.maxHeight = '400px'; pn.style.flex = 'none'; window.__cl.applyPreset('dice2'); window.__cl.runMany(120); window.__cl.resize(); window.__cl.draw(); pn.scrollIntoView();"},
    "chi-square-tests": {"wait": 1200, "crop": "#cellPane", "js": "const pn = document.getElementById('cellPane'); pn.style.width = '640px'; pn.style.height = '400px'; window.__cs.applyPreset('loaded'); window.__cs.draw();"},
    "derivatives": {"wait": 900, "crop": ".pane", "js": "window.__fg.S.px = -1.6; window.__fg.draw();"},
    "hypothesis-tests": {"wait": 900, "crop": "#paneA", "js": "window.__ht.applySetup('pair'); window.__ht.draw();"},
    "anova": {"wait": 900, "crop": "#paneM", "js": "window.__an.draw();"},
    "slope-fields": {"wait": 900, "crop": ".pane", "js": "const pn = document.getElementById('pane'); pn.style.flex = 'none'; pn.style.minHeight = '0'; pn.style.height = '400px'; pn.style.width = '640px'; window.__sf.applyPreset('harvest'); window.__sf.S.prog = 99; window.__sf.draw();"},
    "numerical-methods": {"wait": 900, "crop": "#scene", "anchor": "top", "js": "window.__nm.applyPreset('orbit'); window.__nm.plusPeriod(); window.__nm.plusPeriod(); window.__nm.plusPeriod();"},
    "vector-fields": {"wait": 900, "crop": ".pane", "js": "window.__vf.applyPreset('wire'); window.__vf.S.t = 0.3; document.getElementById('showPaddle').checked = true; document.getElementById('showTracers').checked = false; window.__vf.draw();"},
    "multiple-integrals": {"wait": 2500, "crop": ".pane", "js": "window.__mi.applyPreset('ball'); document.getElementById('cut').checked = true; document.getElementById('showElem').checked = false; window.__mi.S.ni = 3; window.__mi.recompute();"},
    "rainbows": {"wait": 1500, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__rb.applyPreset('evening'); window.__rb.S.marks = false; window.__rb.drawAll();"},
    "color-vision": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__cv.applyPreset('yellow');"},
    "quantum-coin": {"wait": 900, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__qc.applyPreset('s60'); window.__qc.measure(300);"},
    "energy-track": {"wait": 1200, "crop": ".stage", "js": "document.getElementById('setupCard').style.visibility = 'hidden'; window.__et.applyPreset('loop'); for (let i = 0; i < 160; i++) window.__et.step(0.016); window.__et.drawAll();"},
    "resonances": {"crop": ".scene", "wait": 2000, "js": "document.getElementById('setupCard').style.display = 'none'; window.__res.applyPreset('r31'); window.__res.run(3000);"},
    "planet-temperatures": {"crop": "#sysPane", "wait": 1500},
    "spectra": {"crop": "main.bench > :first-child", "anchor": "top"},
    "gas-heat-capacity": {"wait": 6000, "js": "document.getElementById('go').click();"},
    "temperature": {"wait": 6000, "js": "document.getElementById('go').click();"},
    "cavendish": {"wait": 2500, "crop": ".stage"},
    "terminal-velocity": {"wait": 3000, "crop": ".stage", "js": "window.__tv.to(12); document.getElementById('setupCard').style.visibility = 'hidden';"},
    "superconductors": {"wait": 1200, "crop": ".scene", "js": "document.getElementById('setupCard').style.visibility = 'hidden';"},
    "photoelectric": {"anchor": "top"},
    "nuclear-reactions": {"wait": 1500, "crop": ".pane", "js": "window.__nr.applyPreset('rxFission');"},
    "particles": {"wait": 1500, "crop": "#can", "js": "window.__pq.applyPreset('mystery'); const pn = document.getElementById('pane'); pn.style.width = Math.round(pn.clientHeight * 1.6) + 'px'; pn.style.margin = '0 auto'; window.dispatchEvent(new Event('resize'));"},
    "molecules": {"wait": 1200, "js": "window.__mo.applyPreset('band');"},
    "relativistic-motion": {"wait": 1200, "anchor": "top", "js": "window.__rm.S.vel.t = 4.0; window.__rm.redraw();"},
    "holography": {"wait": 9000, "crop": "#pane", "js": "window.__ho && window.__ho.applyPreset('real'); setTimeout(() => window.__ho && window.__ho.finishMap(), 300)"},
    "star-slice": {"wait": 9000, "crop": "#gl",
                   "js": "const st = document.querySelector('.stage'); st.style.width = Math.round(558 * 1.6) + 'px'; st.style.margin = '0 auto'; window.dispatchEvent(new Event('resize')); setTimeout(() => { const m = document.getElementById('mass'); m.value = 1000; m.dispatchEvent(new Event('input', { bubbles: true })); "
                         "setTimeout(() => { const b = [...document.querySelectorAll('#presets button')].find((x) => x.textContent === 'Onion shells'); if (b) b.click(); }, 3500); }, 1500)"},
    "hydrogen-orbitals": {"wait": 2500},
    "celestial-sphere": {"crop": ".panes", "wait": 1500},
    "magnetic-moments": {"wait": 1200, "js": "__mm.applyPreset('selector'); for (let i = 0; i < 4000; i++) __mm.S.sg.dots.push(__mm.sampleAtom()); __mm.redraw();"},
    "shells-and-x-rays": {"wait": 1000, "js": "__sx.applyPreset('copper');"},
    "sound-waves": {"wait": 1500, "hide": "#card"},
    "transformers": {"crop": "#pane"},
    "michelson": {"crop": ".views", "js": "window.__mi.applyPreset('cell');"},
    "sound-intensity": {"wait": 1200, "js": "document.querySelector('#presets [data-p=two]').click(); const r = document.getElementById('sR'); r.value = 12; r.dispatchEvent(new Event('input')); document.getElementById('rack').style.display = 'none'; window.dispatchEvent(new Event('resize'));"},
    "room-acoustics": {"wait": 2200, "js": "document.getElementById('rack').style.display = 'none'; setTimeout(() => document.getElementById('go').click(), 600);"},
    "kundts-tube": {"wait": 5000, "hide": "#card, #tubeCard", "js": "const s = document.getElementById('sl'); s.value = 1.02; s.dispatchEvent(new Event('input')); document.getElementById('keep').click();"},
    "wave-power": {"wait": 1500, "js": "const a = document.getElementById('sA'); a.value = 3; a.dispatchEvent(new Event('input')); const f = document.getElementById('sF'); f.value = 50; f.dispatchEvent(new Event('input')); document.getElementById('play').click();"},
    "two-speaker": {"wait": 1200, "hide": "#card", "js": "document.querySelector('#viewSeg [data-v=waves]').click();"},
    "thin-films": {"click": ['button[data-v="soap"]'], "wait": 4000},
    "ultrasound": {"wait": 1200, "js": "document.getElementById('run').click();"},
    "string-density": {"wait": 1200, "js": "document.querySelector('#presets [data-p=third]').click();"},
    "states-of-matter": {"wait": 2500, "crop": ".pane", "js": "window.__sm.fast(16000); window.__sm.setRun(false); const pn = document.querySelector('.pane'); pn.style.width = Math.round(pn.clientHeight * 1.6) + 'px'; pn.style.margin = '0 auto'; window.dispatchEvent(new Event('resize'));"},
    "pendulum": {"wait": 6000, "js": "const s = document.getElementById('sA'); s.value = 35; s.dispatchEvent(new Event('input')); document.getElementById('go').click();"},
    "rotational-dynamics": {"wait": 1800, "js": "document.querySelector('#objSeg [data-o=pair]').click(); document.getElementById('go').click();"},
    "gyroscope": {"wait": 1500, "js": "document.getElementById('go').click();"},
    "viscometer": {"wait": 1500, "js": "document.querySelector('#speedSeg [data-s=\"10\"]').click(); document.getElementById('go').click();"},
    "giant-planets": {"wait": 9000, "crop": ".scene", "js": "document.getElementById('setupCard').style.display = 'none'; window.dispatchEvent(new Event('resize')); window.__gp.applyPreset('tear'); setTimeout(() => window.__gp.setRun(false), 7000);"},
    "retrograde-motion": {"wait": 1500, "crop": ".views", "js": "document.querySelector('.views .side').style.display = 'none'; const v = document.querySelector('.views'); v.style.gridTemplateColumns = '1fr'; v.style.height = '600px'; v.style.width = '960px'; v.style.margin = '0 auto'; const d = document.getElementById('date'); d.value = '2025-03-20'; d.dispatchEvent(new Event('change')); window.dispatchEvent(new Event('resize'));"},
    "cart-launch": {"wait": 1500, "js": "document.getElementById('go').click();"},
    "elevator": {"wait": 6000, "js": "document.querySelector('#trips [data-to=\"10\"]').click();"},
    "gravity-near-earth": {"wait": 600, "js": "const s = document.getElementById('sL'); s.value = 40; s.dispatchEvent(new Event('input'));"},
    "gps-clocks": {"wait": 1500, "js": "document.getElementById('go').click();"},
    "impulse": {"wait": 5000, "js": "document.getElementById('go').click();"},
    "center-of-mass": {"wait": 600, "js": ""},
    "units": {"wait": 600, "js": "const s = document.getElementById('sZoom'); s.value = 20.6; s.dispatchEvent(new Event('input'));"},
    "energy-sources": {"wait": 600, "js": ""},
    "household-wiring": {"wait": 800, "js": "document.querySelector('[data-p=wet]').click()"},
    "magnetism-in-matter": {"wait": 10500, "js": "document.querySelector('[data-p=loop]').click()"},
    "induced-electric-field": {"wait": 700, "js": "document.querySelector('[data-p=outside]').click(); document.getElementById('playBtn').click();"},
    "induction-at-work": {"wait": 2500, "js": "document.querySelector('[data-p=tablet]').click()"},
    "inside-a-planet": {"wait": 2500, "crop": ".scene", "js": "document.getElementById('setupCard').style.display = 'none'; window.dispatchEvent(new Event('resize')); window.__ip.applyPreset('plates'); window.__ip.advance(1100); window.__ip.redraw(); setTimeout(() => { window.__ip.redraw(); const c = document.getElementById('can'); c.getContext('2d').clearRect(0, 0, c.width, 60 * devicePixelRatio); }, 2000);"},
    "charged-particles": {"wait": 1200, "crop": "#stage", "hide": "#strip, #setupCard", "js": "document.getElementById('setupCard').style.display = 'none'; window.dispatchEvent(new Event('resize')); for (let i = 0; i < 160; i++) window.vdDemo.fireOne(); window.vdDemo.full && null; document.getElementById('sZ').dispatchEvent(new Event('input'));"},
    "shielding-rooms": {"wait": 1500, "crop": "#stage", "hide": "#strip, #setupCard", "js": "window.vdDemo.applyPreset('pri6'); document.getElementById('setupCard').style.display = 'none'; window.dispatchEvent(new Event('resize')); window.vdDemo.full();"},
    "proton-qa": {"wait": 1200, "crop": "#stage", "hide": "#strip, #setupCard", "js": "window.vdDemo.applyPreset('gain'); window.vdDemo.S.chk = 'spots'; document.getElementById('setupCard').style.display = 'none'; window.dispatchEvent(new Event('resize')); window.vdDemo.full();"},
    "bragg-peak": {"wait": 1200, "crop": "#stage", "hide": "#strip, #setupCard", "js": "window.vdDemo.applyPreset('sobp'); document.getElementById('setupCard').style.display = 'none'; window.dispatchEvent(new Event('resize'));"},
    "ripple-tank": {"wait": 2500, "crop": ".scene", "hide": "#drawbar, .readout", "js": "document.getElementById('setupCard').style.display = 'none'; window.dispatchEvent(new Event('resize')); window.__rt.applyPreset('double'); window.__rt.run(3); document.querySelector('#dimSeg button').click();"},
    "huygens": {"wait": 2500, "js": "document.querySelector('[data-p=refract]').click()"},
    "the-eye": {"wait": 2000, "js": "document.querySelector('[data-p=myopiaFix]').click()"},
    "instrument-builder": {"wait": 2000, "crop": ".stage", "anchor": "top"},
    "craters": {"wait": 3000, "crop": ".scene", "js": "window.__cr.applyPreset('highlands');"},
    "resolution": {"wait": 800, "js": "document.querySelector('[data-p=eye]').click(); document.getElementById('gainToggle').click();"},
    "electrostatics-at-work": {"wait": 3500, "js": "document.getElementById('wandUp').click(); document.getElementById('motor').click()"},
    "eddy-currents": {"wait": 7000, "js": "const f = document.getElementById('tFollow'); if (f.checked) f.click(); document.getElementById('drop').click();"},
    "wire-force": {"wait": 2500, "js": "document.querySelector('#presets button[data-p=\"motor\"]').click(); document.getElementById('spin').click();"},
    "induction": {"wait": 2500, "js": "document.getElementById('next').click(); window.__ind.finish();"},
    "resistivity": {"wait": 500, "js": "const s = document.getElementById('sL'); s.value = 0.62; s.dispatchEvent(new Event('input'));"},
    "equilibrium": {"wait": 500, "js": "document.querySelector('#presets button[data-p=\"ladder\"]').click();"},
    "stress-strain": {"wait": 1500, "js": "const b = [...document.querySelectorAll('#addMass button')]; for (const i of [b.length - 1, b.length - 1, b.length - 2, 0]) b[i] && b[i].click();"},
    "rocket": {"wait": 6000, "js": "document.querySelector('#presets button[data-p=\"earth\"]').click(); document.getElementById('go').click();"},
    "circular-motion": {"wait": 1200, "js": "document.querySelector('#presets button[data-p=\"bank\"]').click();"},
    "displacement-current": {"wait": 600, "js": "document.querySelector('#presets button[data-p=\"bag\"]').click();"},
    "forces": {"wait": 2500, "js": "document.querySelector('#presets button[data-p=\"rampm\"]').click(); document.getElementById('go').click();"},
    "vectors": {"wait": 500, "js": "document.querySelector('#presets button[data-p=\"add\"]').click();"},
    "motion-graphs": {"wait": 600, "js": "document.querySelector('#presets button[data-p=\"stopgo\"]').click(); const c = document.getElementById('can'); c.focus(); for (let i = 0; i < 45; i++) c.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));"},
    "bz-reaction": {"click": ['[data-p="spiral"]'], "wait": 800,
                    "js": "__bz.setPlaying(false); for (let i = 0; i < 45; i++) __bz.dsAdvance(100); __bz.dirtyAll(); __bz.setPlaying(true)"},
    "coulomb-sandbox": {"wait": 1500},
    "double-slit": {"wait": 4000},
    "radioactive-decay": {"wait": 3000},
    "rutherford": {"click": ['[data-p="gm"]'], "wait": 6000},
    "lasers": {"wait": 3500},
    "white-dwarf-cooling": {"click": ['[data-p="cryst"]'], "wait": 1500},
    "ideal-gas": {"wait": 2500},
    "magnetic-force": {"wait": 5000},
    "quantum-waves": {"click": ['[data-p="barrier"]'], "wait": 3000, "js": "document.getElementById('launch').click(); const st = document.getElementById('stepBtn'); for (let i = 0; i < 70; i++) st.click();"},
    "gauss-law": {"wait": 1500, "js": "document.querySelector('[data-p=outside]').click(); document.getElementById('tPatch').click();"},
    "black-holes": {"click": ['[data-p="ring"]'], "wait": 2500},
    "doppler": {"click": ['[data-p="jet"]'], "wait": 9000, "hide": "#card"},
    "ising": {"crop": "#pLat", "wait": 2500},
    "polarization": {"click": ['[data-p="three"]'], "wait": 1500},
    "collisions": {"click": ['[data-p="glance"]'], "wait": 1300},
    "fluids": {"crop": "#sPane", "click": ['[data-p="weigh"]'], "wait": 3500},
    "franck-hertz": {"click": ['[data-p="ne"]'], "wait": 16000},
    "projectile-drag": {"click": ['[data-p="heavy"]'], "wait": 6500},
    "diffraction-grating": {"click": ['[data-p="hydrogen"]'], "wait": 1500},
    "circuits": {"click": ['#modeSeg button[data-m="ac"]'], "wait": 2000},
    "resonators": {"click": ['[data-p="guitar"]'], "wait": 900},
    "chladni": {"click": ['[data-p="star"]'], "js": "__ch.tick(240)", "wait": 800},
    "capacitors": {"click": ['[data-p="energy"]'], "wait": 1500, "crop": "#dPane",
                   "js": "__cap.setRunning(false); __cap.setGeom({ A: 0.0225 }); __cap.setClean(true)"},
    "solar-system-formation": {"wait": 2500, "js": "window.__ss.applyPreset('heavy'); window.__ss.toEnd(); window.__ss.setRun(false); window.__ss.redraw();"},
}

DEFAULT_CROP = """() => {
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 50 && r.height > 50 ? r : null; };
  const stages = [...document.querySelectorAll('.stage')].map(el => [el, vis(el)]).filter(x => x[1]);
  let list = stages.length ? stages : [...document.querySelectorAll('canvas')].map(el => [el, vis(el)]).filter(x => x[1]);
  list.sort((a, b) => b[1].width * b[1].height - a[1].width * a[1].height);
  if (!list.length) return null;
  const r = list[0][1];
  // Leave out a row of buttons along the top of the stage.
  const ctl = list[0][0].querySelector(':scope > .stage-ctl, :scope > .stage-top');
  const top = ctl ? ctl.getBoundingClientRect().bottom : r.y;
  return { x: r.x, y: top, width: r.width, height: r.bottom - top };
}"""

SELECTOR_CROP = """(sel) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height };
}"""


def fit_box(box, anchor):
    """Trim the box to the thumbnail aspect ratio."""
    x, y, w, h = box["x"], box["y"], box["width"], box["height"]
    # stay inside the viewport
    x0, y0 = max(x, 0), max(y, 0)
    x1, y1 = min(x + w, VIEW["width"]), min(y + h, VIEW["height"])
    x, y, w, h = x0, y0, x1 - x0, y1 - y0
    target = W / H
    if w / h > target:            # too wide: trim the sides
        nw = h * target
        x += (w - nw) / 2
        w = nw
    else:                         # too tall: trim top and bottom
        nh = w / target
        if anchor == "top":
            pass
        elif anchor == "bottom":
            y += h - nh
        else:
            y += (h - nh) / 2
        h = nh
    return {"x": round(x), "y": round(y), "width": round(w), "height": round(h)}


def save_webp(png_bytes, path):
    img = Image.open(io.BytesIO(png_bytes)).convert("RGB").resize((W, H), Image.LANCZOS)
    q = QUALITY
    while True:
        buf = io.BytesIO()
        img.save(buf, "WEBP", quality=q, method=6)
        if buf.tell() <= MAX_BYTES or q <= 40:
            break
        q -= 8
    path.write_bytes(buf.getvalue())
    return buf.tell(), q


def render(browser, demo, scheme, three_js):
    name = demo.stem
    opt = OVERRIDES.get(name, {})
    ctx = browser.new_context(viewport=VIEW, device_scale_factor=1, color_scheme=scheme,
                              reduced_motion="no-preference", ignore_https_errors=bool(PROXY))
    # A stored theme or projector choice would override the scheme; start clean.
    # Since the site opens in Dark when nothing is saved (theme.js), save Browser default so the scheme decides.
    ctx.add_init_script("try { localStorage.clear(); localStorage.setItem('vd-theme', 'auto'); } catch (e) {}")
    # VD3.lowPower() opens Flat on a machine with two cores or fewer; a thumbnail should show the 3D view.
    ctx.add_init_script("try { Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 }); } catch (e) {}")
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    if three_js:
        body = Path(three_js).read_bytes()
        page.route("**/three.min.js", lambda route: route.fulfill(
            status=200, body=body, content_type="application/javascript"))
    page.goto(demo.as_uri(), wait_until="load", timeout=60_000)
    page.evaluate("() => document.fonts ? document.fonts.ready.then(() => true) : true")
    for sel in opt.get("click", []):
        page.click(sel)
    if opt.get("js"):
        page.evaluate(opt["js"])
    page.wait_for_timeout(opt.get("wait", 1500))
    if not opt.get("keep_controls"):
        # Buttons floating over the stage are noise in a small picture.
        page.add_style_tag(content=".stage button, .stage select, .stage input, .stage .seg, .stage .chips"
                                   " { visibility: hidden !important; }")
    # The Set up card is for changing the run, not part of the picture.
    page.add_style_tag(content=".setup-card" + (", " + opt["hide"] if opt.get("hide") else "")
                               + " { visibility: hidden !important; transition: none !important; }")
    page.wait_for_timeout(100)
    box = (page.evaluate(SELECTOR_CROP, opt["crop"]) if opt.get("crop")
           else page.evaluate(DEFAULT_CROP))
    if not box:
        ctx.close()
        raise RuntimeError("no stage or canvas found")
    clip = fit_box(box, opt.get("anchor", "center"))
    png = page.screenshot(clip=clip)
    ctx.close()
    return png, errors


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("names", nargs="*", help="demo names without .html (default: all)")
    ap.add_argument("--three", help="local three.min.js to serve in place of the CDN copy")
    args = ap.parse_args()

    demos = sorted(DEMOS.glob("*.html"))
    if args.names:
        demos = [d for d in demos if d.stem in args.names]
    OUT.mkdir(exist_ok=True)

    flags = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
             "--ignore-gpu-blocklist"]
    total, failed = 0, []
    with sync_playwright() as p:
        # software WebGL only for the three.js demos: it slows 2D animation to a few frames per second
        proxy = {"server": PROXY} if PROXY else None
        browser_gl = p.chromium.launch(args=flags, proxy=proxy)
        browser_2d = p.chromium.launch(proxy=proxy)
        for demo in demos:
            text = demo.read_text(encoding="utf-8", errors="replace")
            if "</html>" not in text[-2000:]:
                print(f"skip {demo.name}: looks unfinished")
                continue
            if len(text) < 4000 and "location.replace" in text:
                print(f"skip {demo.name}: forwards to another demo")
                continue
            # three.js comes from cdnjs directly or through demos/lib/vd3.js
            browser = browser_gl if "cdnjs" in text and "three" in text or "vd3" in text else browser_2d
            for scheme in ("light", "dark"):
                out = OUT / f"{demo.stem}-{scheme}.webp"
                try:
                    png, errors = render(browser, demo, scheme, args.three)
                except Exception as e:  # keep going with the other demos
                    print(f"FAIL {demo.stem} {scheme}: {e}")
                    failed.append(demo.stem)
                    continue
                size, q = save_webp(png, out)
                total += size
                note = f"  page errors: {errors[0][:80]}" if errors else ""
                print(f"{out.name:34s} {size/1000:5.1f} kB  q{q}{note}")
        browser_gl.close()
        browser_2d.close()
    print(f"total {total/1000:.0f} kB")
    if failed:
        print("failed:", " ".join(sorted(set(failed))))
        sys.exit(1)


if __name__ == "__main__":
    main()
