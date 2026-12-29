'use strict';
// Draw the ellipse (the Kepler's Laws view merged from Drawing an Ellipse 2026-12-29): the string construction d1 + d2 = 2a, b^2 + c^2 = a^2, e = c/a, the tack clamp and the numbers the setups quote.
const assert = require('node:assert/strict');
const { core } = require('./demo_source.cjs');
const C = core('kepler-orbits', 'elDist,elFromFoci,elWorld,elRay,elClampTack,elPeri,elAph');
let n = 0;
const test = (name, fn) => { fn(); n++; console.log('PASS', name); };
const near = (a, b, tol, msg) => assert(Math.abs(a - b) <= tol, `${msg || ''} expected ${b}, got ${a}`);

test('the 3, 4, 5 opening: string 40 cm, tacks 24 cm apart give a = 20, c = 12, b = 16, e = 0.6', () => {
  const E = C.elFromFoci({ x: -12, y: 0 }, { x: 12, y: 0 }, 40);
  near(E.a, 20, 1e-12); near(E.c, 12, 1e-12); near(E.b, 16, 1e-12); near(E.e, 0.6, 1e-12);
});
test('every point the pencil reaches along any ray is 2a from the two tacks together (tilted, off center ellipses too)', () => {
  for (const [F1, F2, L] of [[{ x: -12, y: 0 }, { x: 12, y: 0 }, 40], [{ x: 3, y: -4 }, { x: -7, y: 9 }, 30], [{ x: 1, y: 1 }, { x: 1, y: 1 }, 20], [{ x: -19.34, y: 0 }, { x: 19.34, y: 0 }, 40]]) {
    const E = C.elFromFoci(F1, F2, L);
    for (let k = 0; k < 360; k += 7) { const P = C.elRay(E, k * Math.PI / 180); near(C.elDist(P, F1) + C.elDist(P, F2), L, 1e-9, `at ${k} degrees`);
      const ang = Math.atan2(P.y - E.cy, P.x - E.cx), d = Math.abs(((ang - k * Math.PI / 180) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); near(d, 0, 1e-9, 'on the ray'); }
    near(C.elDist(C.elWorld(E, E.a, 0), { x: E.cx, y: E.cy }), E.a, 1e-12); near(E.b * E.b + E.c * E.c, E.a * E.a, 1e-9, 'b² + c² = a²');
    const top = C.elWorld(E, 0, E.b); near(C.elDist(top, F1), E.a, 1e-9, 'co-vertex is a from each focus'); near(C.elDist(top, F2), E.a, 1e-9);
  }
});
test('tacks together: a circle, e = 0, b = a', () => {
  const E = C.elFromFoci({ x: 2, y: 3 }, { x: 2, y: 3 }, 40); near(E.e, 0, 0); near(E.b, 20, 0);
});
test('a tack dragged too far stops at 0.98 of the string from the other', () => {
  const q = C.elClampTack({ x: 100, y: 0 }, { x: 0, y: 0 }, 40, 0.98); near(q.x, 39.2, 1e-12); near(q.y, 0, 0);
  const r = C.elClampTack({ x: 5, y: 5 }, { x: 0, y: 0 }, 40, 0.98); near(r.x, 5, 0); near(r.y, 5, 0);
});
test('setup hints: Earth b/a 99.986%, Mars 99.56%, Mercury 97.9% and 15.9 / 24.1 cm, Pluto 10 cm, Halley 38.7 cm, b 5.1, aphelion/perihelion 60', () => {
  const ba = (e) => Math.sqrt(1 - e * e);
  near(100 * ba(0.0167), 99.986, 5e-4); near(0.0167 * 40, 0.67, 0.005); near(0.0934 * 40, 3.7, 0.05); near(100 * ba(0.0934), 99.56, 0.005);
  near(100 * ba(0.20563593), 97.9, 0.05); near(0.20563593 * 40, 8.2, 0.05); near(C.elPeri(20, 0.20563593), 15.9, 0.05); near(C.elAph(20, 0.20563593), 24.1, 0.05);
  near(0.2488 * 40, 10, 0.05); near(0.967 * 40, 38.7, 0.05); near(20 * ba(0.967), 5.1, 0.05); near(C.elPeri(20, 0.967), 0.66, 0.005);
  near(C.elAph(20, 0.967) / C.elPeri(20, 0.967), 60, 0.5); near(C.elAph(20, 0.20563593) / C.elPeri(20, 0.20563593), 1.52, 0.005);
});
console.log(`${n} tests passed`);
