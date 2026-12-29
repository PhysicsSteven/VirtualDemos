'use strict';
// Energy and Power of a Wave: a driven string ending in a dashpot absorber, P = ½ μ A² ω² v when matched (OpenStax Vol 1 §16.4).
const assert = require('node:assert');
const { core } = require('./demo_source.cjs');
const c = core('string-density', 'G_LAB,STRINGS,ABSORBERS,tension,waveSpeed,impedance,travelingPower,energyPerMetre,reflection,pulseG,pulseGd,pulseAt,pulseEnergy,pulsePassed,pulseTaken,pulsePowerIn,field,Yat,dYat,powerAt,absorberPower,energyAt,maxSlope,readingsCSV: powerCSV');   /* the absorber view of Linear Density and Wave Power (merged 2026-12-29) */
let n = 0;
const near = (a, b, tol, w) => assert(Math.abs(a - b) <= tol * Math.abs(b), `${w || ''}: expected ${b}, got ${a}`);
function group(name, f) { f(); n++; console.log('PASS', name); }
const mu = c.STRINGS.B.mu, T = c.tension(0.200), L = 1.2;

group('textbook power: String B, 200 g, 20 Hz, 1 mm gives ½ μ A² ω² v = 0.3831 mW', () => {
  const v = Math.sqrt(1.962 / 1.2e-3), w = 2 * Math.PI * 20;
  near(c.travelingPower(20, 1e-3, T, mu), 0.5 * 1.2e-3 * 1e-6 * w * w * v, 1e-12);
  near(c.travelingPower(20, 1e-3, T, mu) * 1000, 0.38312, 1e-4);
  near(c.travelingPower(20, 1e-3, T, mu), c.energyPerMetre(20, 1e-3, mu) * v, 1e-12, 'P = (E/L) v');
});
group('matched absorber: no reflection, meter = textbook power at every L, and P scales as A²f²', () => {
  assert.equal(c.reflection(1), 0);
  for (const Lx of [0.5, 0.87, 1.2, 2]) for (const f of [5, 13.3, 40, 100]) for (const A of [1e-4, 1e-3, 5e-3]) {
    const F = c.field(f, A, Lx, T, mu, 1);
    near(c.absorberPower(F, Lx), c.travelingPower(f, A, T, mu), 1e-10, `L ${Lx} f ${f} A ${A}`);
  }
  const P0 = c.absorberPower(c.field(20, 1e-3, L, T, mu, 1), L);
  near(c.absorberPower(c.field(20, 2e-3, L, T, mu, 1), L) / P0, 4, 1e-12, 'double A');
  near(c.absorberPower(c.field(40, 1e-3, L, T, mu, 1), L) / P0, 4, 1e-12, 'double f');
  near(c.absorberPower(c.field(20, 1e-3, L, 4 * T, mu, 1), L) / P0, 2, 1e-12, 'four times T: v doubles');
});
group('energy is conserved: the power is the same at every point and equals what the absorber takes', () => {
  for (const rel of [1, 1 / 3, 3]) for (const f of [7.7, 20, 61]) {
    const F = c.field(f, 1e-3, L, T, mu, rel), Pa = c.absorberPower(F, L);
    for (const x of [0, 0.3, 0.71, L]) near(c.powerAt(F, x), Pa, 1e-9, `rel ${rel} f ${f} x ${x}`);
  }
});
group('boundary conditions: Y(0) = A, T Y′(L) + iωb Y(L) = 0, and Y″ + k²Y = 0', () => {
  for (const rel of [1, 1 / 3, 3]) {
    const F = c.field(23.4, 2e-3, L, T, mu, rel), y0 = c.Yat(F, 0), YL = c.Yat(F, L), DL = c.dYat(F, L);
    near(y0[0], 2e-3, 1e-12); assert(Math.abs(y0[1]) < 1e-15);
    const bc = [T * DL[0] - F.w * F.b * YL[1], T * DL[1] + F.w * F.b * YL[0]];
    assert(Math.hypot(...bc) < 1e-12 * T * F.k * 2e-3, `end condition at b = ${rel} Z`);
    const x = 0.53, h = 1e-4, yp = c.Yat(F, x + h), ym = c.Yat(F, x - h), y = c.Yat(F, x);
    for (const j of [0, 1]) { const d2 = (yp[j] - 2 * y[j] + ym[j]) / h / h; assert(Math.abs(d2 + F.k * F.k * y[j]) < 1e-4 * F.k * F.k * 2e-3); }
    const dn = (c.Yat(F, x + h)[0] - c.Yat(F, x - h)[0]) / (2 * h); near(c.dYat(F, x)[0], dn, 1e-6, 'derivative');
  }
});
group('mismatched ends send back a quarter of the power; the absorbed power swings with L', () => {
  near(c.reflection(1 / 3), 0.5, 1e-12); near(c.reflection(3), -0.5, 1e-12);
  const ps = []; for (let Lx = 0.5; Lx <= 2.0; Lx += 0.001) ps.push(c.absorberPower(c.field(20, 1e-3, Lx, T, mu, 1 / 3), Lx));
  const P = c.travelingPower(20, 1e-3, T, mu), hi = Math.max(...ps), lo = Math.min(...ps);
  /* the vibrator is a displacement source: the incident amplitude A/|1 + r e^{−2ikL}| lies between A/1.5 and A/0.5, and the absorber takes (1 − r²) of it */
  near(hi, 0.75 * 4 * P, 1e-4, 'largest, 3 P'); near(lo, 0.75 / 2.25 * P, 1e-4, 'smallest, P/3');
});
group('energy density averages to ½ μ A² ω², the slope check is small at the presets', () => {
  const F = c.field(20, 1e-3, L, T, mu, 1); let s = 0; const K = 360; for (let i = 0; i < K; i++) s += c.energyAt(F, 0.4, 2 * Math.PI * i / K, mu);
  near(s / K, c.energyPerMetre(20, 1e-3, mu), 1e-9);
  near(c.maxSlope(F, L), F.k * 1e-3, 1e-9, 'kA for a travelling wave');
  assert(c.maxSlope(c.field(20, 5e-3, L, T, mu, 1), L) < 0.2, 'largest preset amplitude stays linear');
});
group('CSV: header, comment lines and squared columns', () => {
  const csv = c.readingsCSV([{ string: 'String B', absorber: 'matched', L: '1.20', m: '0.200', T: '1.9600', f: '20.0', A: '1.50', P: '0.8616' }], { version: 'x', string: 'String B' });
  const lines = csv.trim().split('\n'), head = lines.find((l) => l[0] !== '#');
  assert.equal(head, 'row,string,absorber,L_m,m_kg,T_N,f_Hz,A_mm,P_mW,A2_mm2,f2_Hz2');
  assert.equal(lines[lines.length - 1], '1,String B,matched,1.20,0.200,1.9600,20.0,1.50,0.8616,2.25,400');
});
group('one pulse: free end comes back upright, fixed end inverted, dashpot ends scaled by r', () => {
  assert.equal(c.reflection(0), 1); assert.equal(c.reflection(Infinity), -1); assert.equal(c.reflection(c.ABSORBERS.fixed.rel), -1);
  const f = 100, A = 3e-3, Lx = 1.6, v = c.waveSpeed(T, mu);
  /* time when the reflected pulse's peak (launched at t = 1/(2f)) is back at the middle */
  const t = 1 / (2 * f) + 1.5 * Lx / v;
  for (const [rel, want] of [[0, A], [Infinity, -A], [1 / 3, 0.5 * A], [3, -0.5 * A], [1, 0]]) {
    const r = c.reflection(rel); near(c.pulseAt(Lx / 2, t, f, A, Lx, v, r).y + 1e-30, want + 1e-30, 1e-9, `rel ${rel}`);
  }
  /* before the pulse reaches the end, every end gives the same string */
  near(c.pulseAt(0.3, 0.3 / v + 1 / (2 * f), f, A, Lx, v, 1).y, A, 1e-12, 'outgoing peak');
});
group('one pulse: boundary conditions, the wave equation and energy conservation', () => {
  const f = 60, A = 2e-3, Lx = 1.3, v = c.waveSpeed(T, mu), Z = c.impedance(T, mu);
  for (const rel of [0, Infinity, 1 / 3, 3, 1]) {
    const r = c.reflection(rel), b = rel * Z;
    for (const t of [0.004, 0.03, 0.071, 0.13, 0.2]) {
      near(c.pulseAt(0, t, f, A, Lx, v, r).y + 1, c.pulseG(t, f, A) + 1, 1e-12, 'blade end y(0, t) = g(t)');
      const e = c.pulseAt(Lx, t, f, A, Lx, v, r);
      if (rel === Infinity) assert(Math.abs(e.y) < 1e-15 && Math.abs(e.yt) < 1e-12, 'fixed end stays put');
      else assert(Math.abs(T * e.yx + b * e.yt) < 1e-9 * T * A * f / v, `end force T y_x + b y_t = 0 at rel ${rel}`);
      /* y_tt = v² y_xx at an inside point, by finite differences */
      const x = 0.47, h = 2e-4, k = h / v, Y = (xx, tt) => c.pulseAt(xx, tt, f, A, Lx, v, r).y;
      const ytt = (Y(x, t + k) - 2 * Y(x, t) + Y(x, t - k)) / k / k, yxx = (Y(x + h, t) - 2 * Y(x, t) + Y(x - h, t)) / h / h;
      assert(Math.abs(ytt - v * v * yxx) < 2e-3 * (2 * Math.PI * f) ** 2 * A, `wave equation, rel ${rel}, t ${t}`);
    }
    /* energy on the string plus what the far end took equals what the blade put in, ½π²ZA²f */
    const E = c.pulseEnergy(f, A, T, mu); near(E, Z * A * A * Math.PI ** 2 * f / 2, 1e-12);
    for (const t of [1 / f + 0.01, 0.09, 0.17, 0.33]) {
      let s = 0; const K = 6000; for (let i = 0; i <= K; i++) { const o = c.pulseAt(Lx * i / K, t, f, A, Lx, v, r), w = i % K ? 1 : 0.5; s += w * (0.5 * mu * o.yt * o.yt + 0.5 * T * o.yx * o.yx); }
      near(s * Lx / K + c.pulseTaken(t, f, A, Lx, T, mu, r), E, 2e-4, `energy, rel ${rel}, t ${t}`);
    }
    /* the far end's power integrates to what it took */
    let w = 0; const tt = 0.2, K = 40000; for (let i = 0; i < K; i++) w += c.pulsePowerIn((i + 0.5) * tt / K, f, A, Lx, T, mu, r) * tt / K;
    near(w + 1e-30, c.pulseTaken(tt, f, A, Lx, T, mu, r) + 1e-30, 1e-6, `power into the end, rel ${rel}`);
  }
});
console.log(`${n} groups passed`);
