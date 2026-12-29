'use strict';
// Build a Microscope or Telescope: ideal thin lens ray tracing, the image chain, angular magnification, pupils and field
// (OpenStax University Physics Vol 3, §§2.4, 2.5, 2.7, 2.8).
const assert = require('node:assert');
const { core } = require('./demo_source.cjs');
const c = core('instrument-builder', 'NEAR_POINT,EYE_RET,EYE_AMP,CAM,thinLens,sysMatrix,imageChain,angularM,textbookM,traceRay,traceBack,pupils,eyeFocus,vergence,cameraFocus,passFraction,halfField');
let n = 0;
const near = (a, b, tol, w) => assert(Math.abs(a - b) <= tol * Math.max(1e-12, Math.abs(b)), `${w || ''}: expected ${b}, got ${a}`);
function group(name, f) { f(); n++; console.log('PASS', name); }
const lens = (z, f, D) => ({ kind: 'lens', z, f, D });
const stop = (z, D) => ({ kind: 'stop', z, D });
const MOON = { kind: 'far', a: 1737.4 / 384400 };
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };

group('thin lens: 1/do + 1/di = 1/f, m = −di/do, a distant object images at F, a virtual object focuses inside f', () => {
  const t = c.thinLens(10, 30); near(t.dI, 15, 1e-12); near(t.m, -0.5, 1e-12);
  assert(c.thinLens(10, 10).dI === Infinity, 'object at F: image at infinity');
  near(c.thinLens(50, Infinity).dI, 50, 1e-12);
  near(c.thinLens(-10, 30).dI, -7.5, 1e-12);
  near(c.thinLens(5, -10).dI, 1 / (1 / 5 + 1 / 10), 1e-12, 'virtual object');
});
group('an ideal thin lens is a perfect imager: every traced skew ray from a point meets at the lens equation image', () => {
  const els = [lens(0, 8, 6)], dO = 20, dI = c.thinLens(8, dO).dI, h = 0.7, hx = -0.3;
  for (let k = 0; k < 200; k++) {
    const px = 2.9 * rnd(), py = 2.9 * rnd(), r = { x: hx, y: h, ux: (px - hx) / dO, uy: (py - h) / dO };
    const t = c.traceRay(els, -dO, r, dI); assert(t.stop === -1);
    near(t.x, -hx * dI / dO, 1e-9, 'x'); near(t.y, -h * dI / dO, 1e-9, 'y');
  }
});
group('tracing backward undoes tracing forward, through lenses and stops', () => {
  const els = [lens(0, 1.6, 0.8), stop(17.6, 1.8), lens(20.1, 2.5, 2.4)];
  for (let k = 0; k < 100; k++) {
    const r = { x: 0.02 * rnd(), y: 0.02 * rnd(), ux: 0.3 * rnd(), uy: 0.3 * rnd() }, f = c.traceRay(els, -1.76, r, 23);
    if (f.stop >= 0) continue;
    const b = c.traceBack(els, 23, { x: f.x, y: f.y, ux: f.ux, uy: f.uy }, -1.76);
    near(b.x, r.x, 1e-9); near(b.y, r.y, 1e-9); near(b.ux, r.ux, 1e-9); near(b.uy, r.uy, 1e-9);
  }
});

const MIC_DO = 1 / (1 / 1.6 - 1 / 17.6), mic = [lens(0, 1.6, 0.8), stop(17.6, 1.8), lens(20.1, 2.5, 2.4)], slide = { kind: 'near', z: -MIC_DO, h: 0.05 };
group('compound microscope (§2.8): m_obj = −10, M_net = m_obj × 25 cm/f_eye = −100, and the traced rays agree', () => {
  const ch = c.imageChain(mic, slide);
  near(ch[0].dI, 17.6, 1e-12); near(ch[0].m, -10, 1e-12); near(ch[0].h, -0.5, 1e-12, 'image height from the ray matrix = m h');
  assert(ch[1].dI === Infinity, 'intermediate image at the eyepiece focal point: final image at infinity');
  near(c.textbookM(ch, slide), -100, 1e-12);
  for (const zE of [21, 22.96, 25]) near(c.angularM(mic, slide, zE), -100, 1e-9, `eye at ${zE}`);
  near(-16 * 25 / (1.6 * 2.5), -100, 1e-12, 'the textbook −(16 cm)(25 cm)/(f_obj f_eye) is exact here, with L = 16 cm');
});
group('microscope pupils and field: the objective is the stop; exit pupil 2.855 cm behind the eyepiece, 1.14 mm; field 1.8 mm', () => {
  const pu = c.pupils(mic, slide); near(pu.stop.f, 1.6, 0); near(pu.ex.z - 20.1, 1 / (1 / 2.5 - 1 / 20.1), 1e-9);
  near(pu.ex.D, 0.8 * (1 / (1 / 2.5 - 1 / 20.1)) / 20.1, 1e-9); near(pu.ratio, 0.4 / MIC_DO, 1e-9, 'marginal ray slope');
  const hf = c.halfField(mic, slide, pu.ex.z, 0.4); near(hf.field, 0.9 / 10, 1e-6, 'field stop radius / |m_obj|');
});
const kep = [lens(0, 50, 5), lens(55, 5, 2.5)];
group('Keplerian telescope (§2.8): lenses f₁ + f₂ apart, M = −f₁/f₂ = −10 wherever the eye is, light leaves parallel', () => {
  near(c.textbookM(c.imageChain(kep, MOON), MOON), -10, 1e-12);
  for (const zE of [56, 60.5, 70]) near(c.angularM(kep, MOON, zE), -10, 1e-9);
  const M = c.sysMatrix(kep, -1, 55); assert(Math.abs(M[2]) < 1e-15, 'afocal: C = 0');
  const t1 = c.traceRay(kep, -1, { x: 0, y: 1, ux: 0, uy: -0.004 }, 60), t2 = c.traceRay(kep, -1, { x: 0, y: -1.5, ux: 0, uy: -0.004 }, 60);
  near(t1.uy, t2.uy, 1e-12, 'one direction out'); near(t1.uy / -0.004, -10, 1e-9);
});
group('Keplerian pupils: exit pupil 5.0 mm = D/|M|, 5.5 cm behind the eyepiece; field half angle where the eyepiece rim cuts the beam', () => {
  const pu = c.pupils(kep, MOON); near(pu.stop.z, 0, 0); near(pu.ex.D, 0.5, 1e-9); near(pu.ex.z, 60.5, 1e-9); near(pu.en.D, 5, 1e-9);
  const hf = c.halfField(kep, MOON, 60.5, 0.4); near(hf.field, 1.25 / 55, 0.01, 'chief ray reaches the eyepiece rim');
  near(c.passFraction(kep, MOON, 0, 60.5, 0.4, 60), 0.4 * 0.4 / 0.25, 0.02, 'a 4 mm eye pupil takes (4/5)² of the 5 mm exit pupil');
});
group('Galilean telescope: M = −f₁/f₂ = +5, upright; its exit pupil is virtual, inside the tube', () => {
  const gal = [lens(0, 50, 5), lens(40, -10, 2)];
  near(c.angularM(gal, MOON, 41), 5, 1e-9); near(c.textbookM(c.imageChain(gal, MOON), MOON), 5, 1e-12);
  const pu = c.pupils(gal, MOON); assert(pu.ex.z < 40, 'virtual exit pupil'); near(pu.ex.z, 40 - 8, 1e-9); near(pu.ex.D, 1.0, 1e-9);
});
group('terrestrial telescope: an erecting lens at 2f (m₂ = −1) makes M = +10, upright', () => {
  const ter = [lens(0, 50, 5), lens(60, 5, 3), lens(75, 5, 2.5)], ch = c.imageChain(ter, MOON);
  near(ch[1].m, -1, 1e-12); near(ch[1].z, 70, 1e-12); near(c.textbookM(ch, MOON), 10, 1e-12); near(c.angularM(ter, MOON, 85.5), 10, 1e-9);
  near(ch[0].h, -50 * MOON.a, 1e-12, 'first image: −f θ'); near(ch[1].h, 50 * MOON.a, 1e-12);
});
group('simple magnifier (§2.7): object at F gives M = 25/f for any eye position; image at 25 cm, eye at the lens, gives 1 + 25/f', () => {
  const mag = [lens(0, 5, 4)];
  for (const zE of [0.5, 2, 5]) near(c.angularM(mag, { kind: 'near', z: -5, h: 0.5 }, zE), 5, 1e-9);
  const dO = 1 / (1 / 5 + 1 / 25); near(c.angularM(mag, { kind: 'near', z: -dO, h: 0.5 }, 1e-9), 6, 1e-6);
});
group('reduced eye: relaxed for parallel light, accommodates down to 25 cm, blurred nearer or for converging light', () => {
  near(c.EYE_RET, 1.80, 0); near(c.eyeFocus(0).P, 1 / 1.8, 1e-12); assert(c.eyeFocus(0).sharp);
  const e25 = c.eyeFocus(c.vergence(0, 25)); assert(e25.sharp); near(e25.P, 1 / 1.8 + 0.04, 1e-12);
  assert(!c.eyeFocus(c.vergence(0, 15)).sharp, 'closer than the near point'); assert(!c.eyeFocus(c.vergence(30, 25)).sharp, 'converging');
  assert(c.vergence(-Infinity, 10) === 0 && c.vergence(Infinity, 10) === 0);
});
group('camera: 50 mm lens focuses from infinity (d_s = f) to 45 cm', () => {
  near(c.cameraFocus(0).ds, 5, 1e-12); near(c.cameraFocus(-1 / 45).ds, 1 / (1 / 5 - 1 / 45), 1e-12); assert(c.cameraFocus(-1 / 45).sharp);
  assert(!c.cameraFocus(-1 / 20).sharp); assert(!c.cameraFocus(0.1).sharp);
});
group('light from a star (Astro 2203): (D_en/d)² with the eye pupil as a stop; equals the traced share of the objective times (D/d)²', () => {
  const kep = [lens(0, 50, 5), lens(55, 5, 2.5)], zE = c.pupils(kep, MOON).ex.z;
  const gather = (els, d) => Math.pow(c.pupils(els.concat([stop(zE, d)]), MOON).en.D / d, 2);
  near(gather(kep, 0.7), Math.pow(5 / 0.7, 2), 1e-9, '7 mm pupil, exit pupil 5 mm: the whole objective');
  near(gather(kep, 0.4), 100, 1e-9, '4 mm pupil, exit pupil 5 mm: the eye pupil limits it to M² = 100');
  /* the traced rays agree: the share of rays through the objective that reach the 4 mm pupil is (4/5)² */
  near(c.passFraction(kep, MOON, 0, zE, 0.4, 120) * Math.pow(5 / 0.4, 2), 100, 0.01, 'traced');
  for (const D of [2, 3, 4, 6, 7]) near(gather([lens(0, 50, D), lens(55, 5, 2.5)], 0.7), Math.pow(D / 0.7, 2), 1e-9, 'D ' + D);
});
group('a virtual entrance pupil behind the stop: lens f = 5 cm, then a 1 cm stop 2 cm behind it images to 3.33 cm, 1.667 cm across', () => {
  const els = [{ kind: 'lens', z: 0, f: 5, D: 5 }, { kind: 'stop', z: 2, D: 1 }], pu = c.pupils(els, { kind: 'far' });
  near(pu.stop.z, 2, 0); near(pu.en.z, 10 / 3, 1e-9); near(pu.en.D, 1 / 0.6, 1e-9);
});

group('an eyepiece field stop (25° apparent field) makes the true field shrink as the eyepiece gets shorter: true field ≈ 25°/M', () => {
  const D25 = (f) => 2 * f * Math.tan(12.5 * Math.PI / 180), deg = (t) => 2 * Math.atan(t) * 180 / Math.PI;
  for (const fe of [5, 4, 2.5]) {
    const els = [lens(0, 50, 5), stop(50, D25(fe)), lens(50 + fe, fe, 2.5)];
    const zV = c.pupils(els.concat([stop(1e9, 0.7)]), MOON).ex.z, hf = c.halfField(els, MOON, zV, 0.7);
    near(deg(hf.field), 2 * Math.atan(D25(fe) / 2 / 50) * 180 / Math.PI, 0.002, 'true field set by the stop, f₂ = ' + fe);
    near(deg(hf.field) * 50 / fe, 25, 0.02, 'apparent field 25°, f₂ = ' + fe);
  }
});

/* ---------- the Telescope on the Moon setup ---------- */
const sc = core('instrument-builder', 'scopeOptics,psfRadial,powerAt,besselJ0,abbe,GLASS,nGlass,LINE,ARCSEC,obstruction,sunLongitude,lommel,CDK20,MOON_KM,SYNODIC,EYE_ACUITY,RGB_NM,SCOPE_LAMBDA');
const T0 = { design: 'achromat', D: 10, F: 100, fe: 2.5, afov: 52, x: 0, pupil: 0.4, seeing: 2 };
group('telescope: M = F/fe, exit pupil D/M at the eye relief, true field 2 atan(field stop/2F), brightness (exit pupil/eye pupil)²', () => {
  const o = sc.scopeOptics(T0);
  near(o.M, 40, 1e-12); near(o.dEx, 0.25, 1e-12, 'exit pupil'); near(o.er, 2.5 * 102.5 / 100, 1e-12, 'eye relief');
  near(o.trueField, 2 * Math.atan(2 * 2.5 * Math.tan(26 * Math.PI / 180) / 200), 1e-12);
  near(o.bright, (0.25 / 0.4) ** 2, 1e-12); near(o.gather, (10 / 0.4) ** 2, 1e-12, 'light from a star (D/d)²');
  near(o.rayleigh, 1.22 * 550e-7 / 10, 1e-12); near(o.eyeLim, sc.EYE_ACUITY / 40, 1e-12);
  /* exit pupil wider than the eye: the eye's pupil is the stop, the image no brighter than by eye */
  const w = sc.scopeOptics(Object.assign({}, T0, { fe: 4 }));
  near(w.bright, 1, 1e-12); near(w.Deff, 25 * 0.4, 1e-12, 'the eye uses M × pupil of the objective');
});
group('focus: at x = 0 green leaves parallel (relaxed eye); racked in, the eye accommodates down to 25 cm; out, the light converges', () => {
  const o = sc.scopeOptics(T0); near(o.Vc[1], 0, 1e-12); assert(o.sharp);
  const fin = sc.scopeOptics(Object.assign({}, T0, { x: -0.02 })); assert(fin.Vc[1] < 0 && fin.sharp && fin.acc === fin.Vc[1], 'accommodates');
  const out = sc.scopeOptics(Object.assign({}, T0, { x: 0.05 })); assert(out.Vc[1] > 0 && !out.sharp, 'converging light cannot be focused');
  near(out.blurApp[1], out.Vc[1] * out.beam, 1e-12, 'blur = vergence error × beam width');
  /* sharp means the focus blur on the sky is within the finest detail the view shows (here the air, 2″): a 4 mm eyepiece 0.05 mm out
     blurs 1″ on the sky and reads sharp; 0.2 mm out blurs 4″ and does not */
  const e4 = (x) => sc.scopeOptics(Object.assign({}, T0, { fe: 0.4, afov: 68, x }));
  assert(e4(0.005).sharp && e4(0.005).Vc[1] > 0 && !e4(0.02).sharp, 'short eyepiece: within the seeing is sharp');
  /* Newton: an image δ inside the eyepiece's focal point leaves with vergence ≈ −δ/fe² */
  near(sc.scopeOptics(Object.assign({}, T0, { x: -0.001 })).Vc[1], -0.001 / 6.25, 0.01);
});
group('glass: N-BK7 and F2 Abbe numbers 64.17 and 36.37; a single lens splits F and C by f/V; the achromat brings F and C together', () => {
  near(sc.abbe(sc.GLASS.bk7), 64.17, 1e-3); near(sc.abbe(sc.GLASS.f2), 36.37, 1e-3);
  const f = (d, nm) => 1 / sc.powerAt(d, nm);
  near((f('single', sc.LINE.C) - f('single', sc.LINE.F)) * (sc.nGlass(sc.GLASS.bk7, 550) - 1) / (sc.nGlass(sc.GLASS.bk7, sc.LINE.d) - 1), 1 / sc.abbe(sc.GLASS.bk7), 0.002, 'single: ΔF = F/V');
  near(f('achromat', sc.LINE.C), f('achromat', sc.LINE.F), 1e-12, 'achromat F = C');
  const sec = Math.abs(f('achromat', 550) - f('achromat', sc.LINE.C)); assert(sec > 1 / 3000 && sec < 1 / 1000, 'secondary spectrum about F/2000: ' + sec);
  for (const nm of [465, 610]) { near(sc.powerAt('mirror', nm), 1, 0); near(sc.powerAt('cdk', nm), 1, 0); }
});
group('CDK20 f/6.8 from PlaneWave\'s figures: 508 mm, 3454 mm, 39 % obstruction; the shadow costs 1 − 0.39² of the light', () => {
  near(sc.CDK20.F / sc.CDK20.D, 6.8, 0.001, 'f/6.8');
  const o = sc.scopeOptics({ design: 'cdk', D: 50.8, F: 345.4, fe: 1, afov: 52, x: 0, pupil: 0.6, seeing: 1 });
  near(o.M, 345.4, 1e-12); near(o.bright, (o.dEx / 0.6) ** 2 * (1 - 0.39 ** 2), 1e-12);
  near(o.gather, (50.8 / 0.6) ** 2 * (1 - 0.39 ** 2), 1e-12);
  /* a big exit pupil and a small eye pupil: the secondary's shadow covers the eye */
  near(sc.scopeOptics({ design: 'cdk', D: 50.8, F: 345.4, fe: 4, afov: 43, x: 0, pupil: 0.2, seeing: 1 }).bright, 0, 0);
});
group('diffraction: J0 zero at 2.4048; the Airy pattern\'s first dark ring at 1.220 λ/d; an obstruction moves it in; energy is conserved with focus error', () => {
  near(1 + sc.besselJ0(2.404825557695773), 1, 1e-7); near(sc.besselJ0(0), 1, 1e-8); near(sc.besselJ0(10), -0.245935764451348, 1e-6);
  const lam = 550e-7, d = 0.5, th = []; for (let i = 0; i <= 2000; i++) th.push(i / 2000 * 4 * lam / d);
  const zero = (I) => { for (let i = 1; i < I.length - 1; i++) if (I[i] < I[i - 1] && I[i] <= I[i + 1]) return th[i] / (lam / d); };
  near(zero(sc.psfRadial(d, 0, 0, lam, th)), 1.2197, 0.002); assert(zero(sc.psfRadial(d, 0.39, 0, lam, th)) < 1.15, 'obstructed ring moves in');
  /* ∫ I 2πθ dθ is the light through the pupil, whatever the focus (Parseval): the same for W = 0 and W = 3 waves */
  const big = []; for (let i = 0; i <= 6000; i++) big.push(i / 6000 * 60 * lam / d);
  const tot = (I) => { let s = 0; for (let i = 1; i < big.length; i++) s += 0.5 * (I[i] * big[i] + I[i - 1] * big[i - 1]) * (big[i] - big[i - 1]); return s; };
  near(tot(sc.psfRadial(d, 0, 3, lam, big)), tot(sc.psfRadial(d, 0, 0, lam, big)), 0.03);
});
group('the Moon: Sun over longitude 90° at first quarter and 0° at full; Lommel–Seeliger shows albedo seen and lit straight on', () => {
  near(sc.sunLongitude(sc.SYNODIC / 4), 90, 1e-12); near(sc.sunLongitude(sc.SYNODIC / 2), 0, 1e-12);
  near(sc.lommel(1, 1), 1, 0); near(sc.lommel(0.5, 0.5), 1, 0, 'no limb darkening at full Moon'); near(sc.lommel(0, 1), 0, 0);
  near(sc.MOON_KM.R, 1737.4, 0); near(sc.MOON_KM.d, 384400, 0);
});

console.log(`${n} groups passed`);
