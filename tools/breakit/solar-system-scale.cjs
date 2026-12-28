/* Known values for the break-it test (tools/breakit.cjs), solar-system-scale. No hook: read from the page.
   Added 2026-12-28 (GPT review VD0-T02). Following a planet, its distance from the Sun stays inside its orbit's perihelion and
   aphelion (JPL elements, with room for their slow drift), and Sunlight takes is that distance over c, to its shown figures. */
const Q = { mercury: [0.30, 0.47], venus: [0.71, 0.73], earth: [0.98, 1.02], mars: [1.38, 1.67], jupiter: [4.94, 5.46],
  saturn: [9.0, 10.1], uranus: [18.2, 20.2], neptune: [29.7, 30.4], pluto: [29.6, 49.4] };
module.exports = {
  checks: [
    { name: 'followed planet: distance between perihelion and aphelion; light time = distance / c', fn: `(() => {
      const f = document.getElementById('follow'); if (!f || f.value === 'sun') return true;
      const Q = ${JSON.stringify(Q)}, q = Q[f.value]; if (!q) return true;
      let r = null, t = null;
      for (const d of document.querySelectorAll('#out > div')) { const k = d.querySelector('dt').textContent, v = d.querySelector('dd').textContent;
        if (/ from the Sun$/.test(k)) r = parseFloat(v); if (k === 'Sunlight takes') t = parseFloat(v) * (/ h$/.test(v) ? 3600 : 60); }
      if (r === null || t === null) return 'no distance or light time readout';
      if (!(r >= q[0] && r <= q[1])) return f.value + ' at ' + r + ' AU';
      const want = r * 149597870.7 / 299792.458; return Math.abs(t - want) <= Math.max(3.5, want * 0.003) || 'light time ' + t + ' s, distance gives ' + want; })()` },
  ],
  steps: [
    { name: 'every setup, follow each planet at the fastest speed, both size modes, every layer off and on, turn with each planet', fn: `(async () => {
      const pause = (ms) => new Promise((r) => setTimeout(r, ms)), pick = (id, v) => { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); };
      for (const p of ['whole', 'edge', 'inner', 'outer', 'kuiper', 'trojans', 'plutinos', 'empty', 'earth']) { document.querySelector('[data-p=' + p + ']').click(); await pause(150); }
      const sp = document.getElementById('speed'); pick('speed', sp.options[sp.options.length - 1].value); document.getElementById('go').click();
      for (const o of document.getElementById('follow').options) { pick('follow', o.value); await pause(200); }
      for (const b of document.querySelectorAll('#sizeSeg button')) { b.click(); await pause(150); }
      for (const id of ['cOrbits', 'cNames', 'cRings', 'cBelt', 'cTro', 'cKuiper']) { document.getElementById(id).click(); await pause(60); document.getElementById(id).click(); }
      for (const o of document.getElementById('frame').options) { pick('frame', o.value); await pause(200); }
      pick('frame', 'none'); pick('follow', 'sun'); document.getElementById('reset').click();
    })()` },
  ],
};
