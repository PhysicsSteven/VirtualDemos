'use strict';
/* Timbre and Harmonics: the vowel source–filter setup (plan #19). */
const assert = require('node:assert');
const { core } = require('./demo_source.cjs');
const T = core('timbre', 'TAU,NH,FORMANT_BW,VOWELS,tractH,vowelSeries,seriesAt');
let pass = 0; const ok = (name, fn) => { fn(); pass++; console.log('ok', name); };
const { TAU, NH } = T;

ok('tract response: 1 at f = 0, |Hᵢ| = Fᵢ/Bᵢ at f = Fᵢ, phase −90° there', () => {
  const h0 = T.tractH(0, [500], [80]); assert(Math.abs(h0.mag - 1) < 1e-12 && Math.abs(h0.ph) < 1e-12);
  const h = T.tractH(500, [500], [80]); assert(Math.abs(h.mag - 500 / 80) < 1e-12 && Math.abs(h.ph + Math.PI / 2) < 1e-12);
  const c = T.tractH(1234, [500, 1500, 2500], [80, 100, 120]), p = [500, 1500, 2500].map((F, i) => T.tractH(1234, [F], [[80, 100, 120][i]]));
  assert(Math.abs(c.mag - p[0].mag * p[1].mag * p[2].mag) < 1e-9 * c.mag, 'cascade multiplies');
});
ok('vowel series: strongest harmonic 1, peaks of the spectrum near the formants', () => {
  for (const v of T.VOWELS) {
    const s = T.vowelSeries(v.F, 220, NH);
    assert(Math.abs(Math.max(...s.a) - 1) < 1e-12, v.word);
  }
  /* ah at 220 Hz: F1 850 between harmonics 3 (660) and 4 (880), F2 1220 near harmonic 5 or 6 */
  const ah = T.vowelSeries([850, 1220, 2810], 220, NH).a;
  assert(ah[4] > ah[2] && ah[4] > ah[8], 'F1 region');
  const ee = T.vowelSeries([310, 2790, 3310], 220, NH).a;
  assert(ee[1] > ee[4] && ee[13] > ee[8], 'ee: low F1, high F2 (2790 Hz near harmonic 13)');
});
ok('waveform from the series is a filtered sawtooth: harmonic sum equals Σ |H|/n sin(nθ + arg H)', () => {
  const F = [730, 1090, 2440], s = T.vowelSeries(F, 110, NH);
  for (const th of [0.3, 2.1, 4.4]) {
    let want = 0; for (let n = 1; n <= NH; n++) { const h = T.tractH(n * 110, F, T.FORMANT_BW); want += h.mag / n * Math.sin(n * th + h.ph); }
    assert(Math.abs(T.seriesAt(th, s.a, s.ph) * s.scale - want) < 1e-9);
  }
});
console.log(`${pass} passed`);
