'use strict';
// The Solar System to Scale: planet positions from Standish's elements, Kepler's third law for the belts, and the resonant
// groups placed so their resonant angles hold (Hildas σ = 3λJ − 2λ − ϖ, plutinos φ = 3λ − 2λN − ϖ) as time runs.
const assert = require('node:assert/strict');
const { core } = require('./demo_source.cjs');
const C = core('solar-system-scale', 'PL,elements,planetPos,orbitPos,meanLong,makeBelts,bodyPos,nOf,kepler');
let n = 0;
const test = (name, fn) => { fn(); n++; console.log('PASS', name); };
const near = (a, b, tol, msg) => assert(Math.abs(a - b) <= tol, `${msg || ''} expected ${b}, got ${a}`);
const w360 = (x) => ((x % 360) + 360) % 360;
const J2000 = 2451545.0;

test('Kepler equation solved to 1e-12 for e up to 0.33', () => {
  for (const e of [0, 0.05, 0.2, 0.33]) for (let M = -3; M <= 3; M += 0.37) { const E = C.kepler(M, e); near(E - e * Math.sin(E), M, 1e-12); }
});
test('distances stay between perihelion and aphelion; Earth 0.983 to 1.017 AU; Pluto 29.7 to 49.3 AU', () => {
  for (const k of Object.keys(C.PL)) {
    const o = C.elements(k, J2000); let lo = 1e9, hi = 0;
    for (let d = 0; d < 365.25 * 250; d += 37) { const r = Math.hypot(...C.planetPos(k, J2000 + d)); lo = Math.min(lo, r); hi = Math.max(hi, r); }
    assert(lo >= o.a * (1 - o.e) - 0.01 && hi <= o.a * (1 + o.e) + 0.01, k);
  }
  const o = C.elements('earth', J2000); near(o.a * (1 - o.e), 0.983, 0.001); near(o.a * (1 + o.e), 1.017, 0.001);
});
test("Earth's heliocentric longitude at the 2000 March equinox is near 180° (the Sun at 0°)", () => {
  const p = C.planetPos('earth', 2451623.81); near(w360(Math.atan2(p[1], p[0]) * 180 / Math.PI), 180, 0.5);
});
test('belt mean motions follow Kepler\'s third law: n a^1.5 = 0.98561 deg/day, except the resonant groups tied to Jupiter and Neptune', () => {
  const B = C.makeBelts();
  for (const b of B) { if (['trojan', 'hilda', 'plutino'].includes(b.g)) continue; near(b.n * Math.pow(b.a, 1.5), 0.9856076686, 1e-9); }
  near(C.nOf(1) * 365.25, 360, 0.01);
});
test('no main belt body sits in a Kirkwood gap; all lie from 2.1 to 3.25 AU', () => {
  for (const b of C.makeBelts().filter((x) => x.g === 'belt')) {
    assert(b.a >= 2.1 && b.a <= 3.25);
    for (const [g, h] of [[2.502, 0.03], [2.825, 0.015], [2.958, 0.012], [3.279, 0.05]]) assert(Math.abs(b.a - g) >= h, `a = ${b.a}`);
  }
});
test('Hildas keep σ = 3λJ − 2λ − ϖ within 35° of 0 and plutinos keep φ = 3λ − 2λN − ϖ within 70° of 180°, over 500 years', () => {
  const B = C.makeBelts(), wrap = (x) => ((x % 360) + 540) % 360 - 180;
  for (const t of [0, 36525 * 2.5, 36525 * 5]) {
    for (const b of B.filter((x) => x.g === 'hilda')) { const lam = b.L0 + b.n * t; assert(Math.abs(wrap(3 * C.meanLong('jupiter', J2000 + t) - 2 * lam - b.w)) <= 35.0001); }
    for (const b of B.filter((x) => x.g === 'plutino')) { const lam = b.L0 + b.n * t; assert(Math.abs(wrap(3 * lam - 2 * C.meanLong('neptune', J2000 + t) - b.w - 180)) <= 70.0001); }
  }
});
test('Trojans keep within 60 ± 50° of Jupiter in mean longitude', () => {
  for (const b of C.makeBelts().filter((x) => x.g === 'trojan')) { const d = Math.abs(((b.L0 - C.PL.jupiter.L[0]) % 360 + 540) % 360 - 180); assert(d > 10 && d < 110); }
});
console.log(`${n} tests passed`);
