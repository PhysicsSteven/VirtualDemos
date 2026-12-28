'use strict';
// The shared math library demos/lib/vdmath.js. First the Functions and Their Derivatives tests, unchanged, then
// several variables: partial derivatives, compile order, substitution, pasted left sides, Greek names.
// Functions and Their Derivatives: the parser reads what students type (implied multiplication, function powers, pasted
// "y =", Unicode signs), the symbolic derivatives agree with finite differences for a spread of functions, the printed formulas
// are the tidy ones, unfinished input still graphs, nothing typed is ever run as code, and the integral matches known areas
// and stops at a pole.
const assert = require('node:assert');
const vm = require('node:vm');
const { readLib } = require('./demo_source.cjs');
const c = (() => { const d = {}; vm.runInNewContext(readLib('vdmath.js') + ';globalThis.M = VDMATH;', d, { timeout: 5000 }); return d.M; })();
let n = 0;
function group(name, f) { f(); n++; console.log('PASS', name); }
const T = (s, k = 0) => { const r = c.parse(s); let e = r.node; for (let i = 0; i < k; i++) e = c.derivative(e); return c.text(e, r.v); };

group('reading: precedence, implied multiplication, function forms, pasted prefixes', () => {
  const same = [['-x^2', '−x²'], ['2x^2+3x+1', '2x² + 3x + 1'], ['x^-2', '1/x²'], ['sin x', 'sin(x)'], ['sin 2x', 'sin(2x)'],
    ['sin^2(x)', 'sin(x)²'], ['sin^-1(x)', 'arcsin(x)'], ['y = 3x^2', '3x²'], ['f(x)=x²+1', 'x² + 1'], ['3·x − 2', '3x − 2'],
    ['|x|', '|x|'], ['sqrt(x)', '√x'], ['x**3', 'x³'], ['πx', 'π·x'], ['e^x', 'e^x'], ['2^3^2', '512'], ['1/2x', 'x/2'], ['20 - 4.905t^2', '−4.905t² + 20']];
  for (const [s, w] of same) assert.strictEqual(T(s), w, s);
  assert.strictEqual(c.parse('5 - 9.81t').v, 't');
  for (const bad of ['x t', 'y + 1', 'sin(x))', 'x $ 2', 'alert(1)', 'constructor', '__proto__']) assert.throws(() => c.parse(bad), bad);
});

group('derivatives: exact formulas', () => {
  const want = [['x^3 - 3x', 1, '3x² − 3'], ['x^3 - 3x', 2, '6x'], ['sin(x)', 2, '−sin(x)'], ['e^(-x^2/2)', 1, '−x·e^(−x²/2)'],
    ['20 - 4.905t^2', 1, '−9.81t'], ['20 - 4.905t^2', 2, '−9.81'], ['20 - 4.905t^2', 3, '0'], ['ln(x)', 1, '1/x'], ['log(x)', 1, '1/(x·ln(10))'],
    ['sqrt(x)', 1, '1/(2√x)'], ['tan(x)', 1, 'sec(x)²'], ['atan(x)', 1, '1/(x² + 1)'], ['x^x', 1, 'x^x·(ln(x) + 1)'], ['2^x', 1, '2^x·ln(2)'],
    ['|x|', 1, 'sign(x)'], ['x/3', 1, '1/3'], ['0.1x^3', 1, '0.3x²'], ['x e^x', 2, '2e^x + x·e^x']];
  for (const [s, k, w] of want) assert.strictEqual(T(s, k), w, `${s} (${k})`);
});

group('derivatives: agree with central differences at many points', () => {
  const fs = ['x^3 - 3x', 'sin(x)', 'e^(-x^2/2)', 'e^(-0.3x) cos(4x)', 'x^2 sin(x)', 'ln(x)', 'log(x)', 'sqrt(x)', 'cbrt(x)', 'x^(2/3)',
    'tan(x)', 'sec(x)', 'csc(x)', 'cot(x)', 'asin(x/2)', 'acos(x/2)', 'atan(x)', 'sinh(x)', 'cosh(x)', 'tanh(x)', 'x^x', '2^x', '1/(1+x^2)',
    'sin(x)/x', 'e^(sin(x))', 'ln(1+x^2)', '(x+1)^5', 'sqrt(1+x^2)', '|x - 0.3|'];
  for (const s of fs) {
    const r = c.parse(s), f = [r.node]; for (let k = 0; k < 3; k++) f.push(c.derivative(f[k]));
    const g = f.map(c.compile);
    for (const x of [-1.3, -0.4, 0.55, 0.9, 1.7]) for (let k = 0; k < 3; k++) {
      const h = 1e-4, num = (g[k](x + h) - g[k](x - h)) / (2 * h), ex = g[k + 1](x);
      if (!isFinite(num) || !isFinite(ex)) continue;
      assert(Math.abs(num - ex) <= 1e-5 * (1 + Math.abs(ex)), `${s}, derivative ${k + 1} at ${x}: ${ex} vs ${num}`);
    }
  }
  /* an odd root of a negative number is real, an even root is not */
  assert(Math.abs(c.compile(c.parse('cbrt(x)').node)(-8) + 2) < 1e-12);
  assert(Number.isNaN(c.compile(c.parse('sqrt(x)').node)(-4)));
});

group('typing: unfinished input graphs what is done; real mistakes are reported', () => {
  const live = (s) => { const r = c.parseLive(s); return r.node ? c.text(r.node, r.v) + (r.partial ? ' …' : '') : 'error ' + r.error.code; };
  assert.strictEqual(live('x^2 +'), 'x² …');
  assert.strictEqual(live('sin(x'), 'sin(x) …');
  assert.strictEqual(live('(x+1)(x-1'), '(x + 1)·(x − 1) …');
  assert.strictEqual(live('|x'), '|x| …');
  assert.strictEqual(live('x^2 + y'), 'error name');
  assert.strictEqual(live('sin(x))'), 'error close');
  assert(c.parseLive('   ').empty);
});

group('integral: known areas, and it stops at a pole', () => {
  const f = (s) => c.compile(c.parse(s).node), near = (a, b, t) => assert(Math.abs(a - b) <= t, `${a} vs ${b}`);
  near(c.integral(f('sin(x)'), 0, Math.PI), 2, 1e-9);
  near(c.integral(f('1/x'), 1, Math.E), 1, 1e-9);
  near(c.integral(f('e^(-x^2/2)'), 0, 40), Math.sqrt(Math.PI / 2), 1e-8);
  near(c.integral(f('|x|'), -1, 2), 2.5, 1e-9);
  near(c.integral(f('sign(x)'), -1, 2), 1, 1e-9);
  near(c.integral(f('x^2'), 3, 0), -9, 1e-9);
  assert(Number.isNaN(c.integral(f('1/x'), 1, -1)), 'the area under 1/x across 0 diverges');
  const xs = Float64Array.from({ length: 9 }, (_, i) => -2 + 0.5 * i), F = c.cumulative(f('1/x'), xs, 1, 1);
  for (let i = 0; i < xs.length; i++) if (xs[i] > 0) near(F[i], Math.log(xs[i]), 1e-9); else assert(Number.isNaN(F[i]));
});

group('several variables: partials, compile order, substitution, names', () => {
  const XY = { vars: ['x', 'y'] };
  const r = c.parse('x^2 y + sin(xy)', XY);
  assert.strictEqual(c.text(r.node), 'x²·y + sin(x·y)');
  assert.strictEqual(c.text(c.derivative(r.node, 'x')), '2x·y + y·cos(x·y)');
  assert.strictEqual(c.text(c.derivative(r.node, 'y')), 'x² + x·cos(x·y)');
  assert.strictEqual(c.compile(r.node, ['x', 'y'])(2, 3), 12 + Math.sin(6));
  assert.strictEqual(c.compile(r.node, ['y', 'x'])(3, 2), 12 + Math.sin(6));
  const f = c.compile(r.node, ['x', 'y']), fx = c.compile(c.derivative(r.node, 'x'), ['x', 'y']), h = 1e-5;
  for (const [x, y] of [[0.3, -1.2], [1.7, 0.4], [-2, 2.5]]) assert(Math.abs((f(x + h, y) - f(x - h, y)) / (2 * h) - fx(x, y)) < 1e-6);
  assert.strictEqual(c.text(c.parse('dy/dt = -0.5(y - 20)', { vars: ['t', 'y'] }).node), '−0.5(y − 20)');
  assert.strictEqual(c.text(c.parse('F(x, y) = -y', XY).node), '−y');
  assert.strictEqual(c.text(c.parse("y' = t - y", { vars: ['t', 'y'] }).node), 't − y');
  assert.strictEqual(c.text(c.subst(c.parse('x^2 + y', XY).node, 'x', 3)), 'y + 9');
  const p = c.parse('r = 2cos(3θ)', { vars: ['theta'] });
  assert.strictEqual(c.text(p.node), '2 cos(3θ)');
  assert.strictEqual(c.compile(p.node, ['theta'])(Math.PI / 3), -2);
  assert.strictEqual(c.compile(c.parse('2cos(3 theta)', { vars: ['theta'] }).node, ['theta'])(0), 2);
  /* spherical coordinates (2026-11-19, Multiple Integrals): ρ typed as a letter or as rho, printed as ρ */
  const SPH = { vars: ['rho', 'phi', 'theta', 'r'] }, sph = c.parse('ρ^2 sin φ', SPH).node;
  assert.strictEqual(c.text(sph), 'ρ²·sin(φ)');
  assert.strictEqual(c.compile(sph, ['rho', 'phi'])(2, Math.PI / 2), 4);
  assert.strictEqual(c.text(c.parse('rho^2 sin(phi)', SPH).node), 'ρ²·sin(φ)');
  assert.strictEqual(c.compile(c.parse('r rho', SPH).node, ['r', 'rho'])(2, 3), 6);
  const xyz = c.parse('x y^2 z', { vars: ['x', 'y', 'z'] }).node;
  assert.strictEqual(c.compile(xyz, ['x', 'y', 'z'])(2, 3, 0.5), 9);
  assert.strictEqual(c.compile(xyz, ['x', 'y', 'z', 'w'])(2, 3, 0.5, 7), 9);
  assert(Number.isNaN(c.compile(xyz, ['x', 'y'])(2, 3)));
  for (const bad of ['x + q', 'x z', 'alert(1)', 'constructor']) assert.throws(() => c.parse(bad, XY), bad);
  assert.strictEqual(c.parseLive('sin(x y', XY).partial, true);
  assert.strictEqual(c.varsOf(c.parse('y + x', XY).node).sort().join(), 'x,y');
});

group('antiderivative: the basic rules give tidy formulas whose derivative is the function; null where it needs more', () => {
  const A = (s) => { const r = c.parse(s), F = c.antiderivative(r.node, r.v); return F ? c.text(F) : null; };
  const want = [['x^2', 'x³/3'], ['3x^2-2x+1', 'x³ − x² + x'], ['e^(x/2)', '2e^(x/2)'], ['1/x', 'ln(|x|)'], ['1/x^2', '−1/x'],
    ['sqrt(x)', '2x^(3/2)/3'], ['sin(2x)', '−cos(2x)/2'], ['200x', '100x²'], ['sec(x)^2', 'tan(x)'], ['ln(x)', 'x·ln(x) − x'],
    ['1/(2x+1)', 'ln(|2x + 1|)/2'], ['2^x', '2^x/ln(2)'], ['7', '7x']];
  for (const [s, w] of want) assert.strictEqual(A(s), w, s);
  for (const s of ['x e^x', '|x|', 'sin(x^2)', 'e^(-x^2)', '1/(1+x^2)', 'x sin(x)']) assert.strictEqual(A(s), null, s);
  for (const s of ['x^3 - 3x', 'e^(-0.3t)', 'cos(4t - 1)', 'tan(x/3)', 'sinh(2x)', 'cosh(x)', 'csc(x)^2', '(3x-1)^-2.5', '1500 sin(pi t/0.008)', 'ln(2x+3)']) {
    const r = c.parse(s), F = c.compile(c.antiderivative(r.node, r.v), [r.v]), f = c.compile(r.node, [r.v]);
    for (const x of [0.37, 0.8, 1.3]) { const h = 1e-6, d = (F(x + h) - F(x - h)) / (2 * h); assert(Math.abs(d - f(x)) <= 1e-6 * (1 + Math.abs(f(x))), `${s} at ${x}: ${d} vs ${f(x)}`); }
  }
});

group('factorial (2026-11-19, for Sequences and Series): n! and fact(n), exact whole products, Γ(u + 1) between, printed back as n!', () => {
  const N = { vars: ['n'] }, F = (s, v) => c.compile(c.parse(s, N).node, ['n'])(v);
  assert.strictEqual(F('n!', 5), 120); assert.strictEqual(F('fact(n)', 0), 1); assert.strictEqual(F('factorial(n)', 10), 3628800);
  assert.strictEqual(F('(2n)!', 3), 720); assert.strictEqual(F('2n!', 3), 12); assert.strictEqual(F('n!^2', 3), 36); assert.strictEqual(F('1/n!', 170) > 0, true);
  assert.strictEqual(F('n!', 171), Infinity); assert(Number.isNaN(F('n!', -2)));
  assert(Math.abs(F('n!', 0.5) - Math.sqrt(Math.PI) / 2) < 1e-14, 'half factorial');
  assert(Math.abs(F('n!', 4.5) / 52.34277778455352 - 1) < 1e-13, 'Γ(5.5)');
  assert.strictEqual(c.text(c.parse('n!/n^n', N).node), 'n!/n^n');
  assert.strictEqual(c.text(c.parse('1/(2n)!', N).node), '1/(2n)!');
  assert.strictEqual(c.text(c.parse('3^n/n!', N).node), '3^n/n!');
  assert.throws(() => c.parse('!n', N));
});

group('deep check 2026-11-22: edge values, real odd roots, 0/0, and antiderivatives that differentiate back to f', () => {
  const V = (s, x) => { const r = c.parse(s); return c.compile(r.node, [r.v])(x); }, D = (s, x) => { const r = c.parse(s); return c.compile(c.derivative(r.node, r.v), [r.v])(x); };
  const eq = (a, b, w) => assert(Math.abs(a - b) <= 1e-12 * (1 + Math.abs(b)), `${w}: expected ${b}, got ${a}`);
  eq(V('-2^2', 0), -4, '-2^2'); eq(V('-x^2', 3), -9, '-x^2'); eq(V('e^-x^2', 1), Math.exp(-1), 'e^-x^2'); eq(V('x^2^0.5', 3), Math.pow(3, Math.SQRT2), 'x^2^0.5 is x^(√2)');
  eq(V('x^(1/3)', -8), -2, 'cube root of −8'); eq(V('x^(2/3)', -8), 4, '(−8)^(2/3)'); eq(D('x^(2/3)', -8), -1 / 3, 'slope of x^(2/3) at −8'); eq(D('x^(1/3)', -8), 1 / 12, 'slope of ∛x at −8');
  assert(Number.isNaN(V('sqrt(x)', -1)), 'an even root of a negative number has no real value');
  eq(V('log(x)', 100), 2, 'log is base 10'); eq(V('ln(x)', Math.E), 1, 'ln is base e'); eq(D('log(x)', 100), 1 / (100 * Math.LN10), 'd log x');
  eq(D('x^x', 2), 4 * (Math.log(2) + 1), 'd x^x'); eq(D('sin x cos x', 1), Math.cos(2), 'd sin x cos x'); eq(V('sin 2x', 1), Math.sin(2), 'sin 2x');
  assert(Number.isNaN(V('0/0', 0)), '0/0 has no value'); assert.strictEqual(V('1/0', 0), Infinity); assert.strictEqual(V('0x', 5), 0);
  eq(c.integral(Math.sin, 0, Math.PI), 2, '∫ sin from 0 to π'); assert(Number.isNaN(c.integral((x) => 1 / x, -1, 1)), '∫ 1/x across 0 does not converge');
  for (const s of ['(3x+2)^-1', '2^(3x)', 'sec(2x)^2', 'csc(x)^2', 'x^-0.5', 'e^(-x/2)', 'cosh(2x)', 'ln(3x)', 'tan(2x+1)', '(1-x)^(1/3)', '3/(2x)', '1/x^2', 'sec(x)^2 - 1']) {
    const n = c.parse(s).node, A = c.antiderivative(n); assert(A, s + ' has an antiderivative by the basic rules');
    const F = c.compile(A), f = c.compile(n);
    for (const x of [0.3, 0.7, 1.1, 1.9]) { const h = 1e-5, num = (F(x + h) - F(x - h)) / (2 * h); assert(Math.abs(num - f(x)) <= 1e-6 * (1 + Math.abs(f(x))), `${s}: F′ = f at ${x}`); }
  }
});

group('powerHint flags e^2x and 2^3t (read as (e^2)x), not x^2y, e^(2x) or x^2 sin(x)', () => {
  const h = c.powerHint('e^2x'); assert(h && h.power === 'e^(2x)' && h.read === '(e^2)·x');
  assert(c.powerHint('3e^-2x + 1').power === 'e^(-2x)');
  assert(c.powerHint('2^3t').power === '2^(3t)');
  for (const s of ['x^2y', 'e^(2x)', 'x^2 sin(x)', 'e^2', 'e^2 x', 'e^2sin(x)', '']) assert.strictEqual(c.powerHint(s), null, s);
  assert(Math.abs(c.compile(c.parse('e^2x').node)(2) - 2 * Math.exp(2)) < 1e-12, 'e^2x really is (e^2)x');
});
group('no aliasing: cos Nπx on [0, 1] where every halving point sees the same value', () => {
  for (const N of [63, 64, 65, 127, 128, 129, 255, 256, 257, 511, 512, 513, 1024]) {
    const f = (x) => Math.cos(N * Math.PI * x + 0), g = (x) => Math.cos(N * Math.PI * x + 0.7);
    assert(Math.abs(c.integral(f, 0, 1) - Math.sin(N * Math.PI) / (N * Math.PI)) < 1e-8, `cos ${N}πx: ${c.integral(f, 0, 1)}`);
    assert(Math.abs(c.integral(g, 0, 1) - (Math.sin(N * Math.PI + 0.7) - Math.sin(0.7)) / (N * Math.PI)) < 1e-8, `shifted ${N}`);
  }
});

console.log(`vdmath: ${n} groups passed`);
