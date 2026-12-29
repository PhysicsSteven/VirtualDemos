/* Known values for the break-it test (tools/breakit.cjs), Kepler's Laws' Draw the ellipse view (from the Drawing an Ellipse demo, ids el-). Hook: window.__el (S, E, applyPreset, movePencilTo, targets, dropChip).
   With the string tight the pencil is always 2a from the two tacks together; b² + c² = a²; e = c/a stays below 1 (the tack clamp);
   the readouts show the ellipse's own a, c, b and e (unless Blind); a name only sits on a circle of its own kind. */
const pre = `const H = window.__el; if (!H) return true; const S = H.S, E = H.E();
  const rd = (k) => { for (const r of document.querySelectorAll('#el-out > div')) if (r.querySelector('dt').textContent.indexOf(k) === 0) return parseFloat(r.querySelector('dd').textContent.replace(/\\u2212/g, '-')); return null; };
`;
module.exports = {
  checks: [
    { name: "string tight: d1 + d2 = 2a at the pencil; b² + c² = a²; 0 <= e < 1", fn: `(() => { ${pre}
      if (!(E.e >= 0 && E.e < 0.9801)) return 'e = ' + E.e;
      if (Math.abs(E.b * E.b + E.c * E.c - E.a * E.a) > 1e-6 * E.a * E.a) return 'b² + c² ≠ a²';
      return true; })()` },
    { name: "readouts: a, c, b and e match the ellipse to their shown figures", fn: `(() => { ${pre}
      const a = rd('Semimajor axis a'), c = rd('Center to focus c');
      if (Math.abs(a - E.a) > 0.006) return 'a shows ' + a + ', ' + E.a;
      if (Math.abs(c - E.c) > 0.006) return 'c shows ' + c + ', ' + E.c;
      if (!S.blind) { const b = rd('Semiminor axis b'), e = rd('Eccentricity'); if (Math.abs(b - E.b) > 0.006) return 'b shows ' + b + ', ' + E.b; if (Math.abs(e - E.e) > 0.0006) return 'e shows ' + e + ', ' + E.e; }
      const d = rd('d₁ + d₂'); if (!S.free && Math.abs(d - S.L) > 0.006) return 'tight string but d1 + d2 shows ' + d + ', 2a = ' + S.L;
      if (S.free && d > S.L + 0.006) return 'slack string longer than the string: ' + d;
      return true; })()` },
    { name: "Label it yourself: every placed name sits on a circle of its own kind", fn: `(() => { ${pre}
      if (!S.quiz) return true; const t = H.targets();
      for (const c of S.chips) if (c.at) { const g = t.find((x) => x.id === c.at); if (!g || g.kind !== H.chipKind(c)) return c.text + ' on ' + c.at; }
      return true; })()` },
  ],
  steps: [
    { name: 'drag tacks past the string, shrink the string under them, slack pencil, Play mid change, quiz with wrong and right drops, Sun on', fn: `(async () => {
      const H = window.__el, pause = (ms) => new Promise((r) => setTimeout(r, ms)), set = (id, v) => { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
      document.getElementById('el-go').click(); await pause(300);
      set('el-sC', '49'); await pause(150); set('el-sL', '10'); await pause(150); set('el-sC', '0'); await pause(150); set('el-sL', '50'); await pause(150);
      H.movePencilTo({ x: 0, y: 0 }); await pause(100); H.movePencilTo({ x: 100, y: 3 }); await pause(100);
      for (const k of ['halley', 'circle', 'earth', 'start']) { document.querySelector('#el-presets [data-p=' + k + ']').click(); await pause(150); }
      document.getElementById('el-cQuiz').click(); await pause(150);
      const t = H.targets(); H.dropChip(H.S.chips[0], t.find((x) => x.id === 'ctr')); H.dropChip(H.S.chips[2], t.find((x) => x.id === 'ctr')); await pause(100);
      document.getElementById('el-cSun').click(); await pause(150); document.getElementById('el-cQuiz').click(); await pause(100);
      document.getElementById('el-labBlind').click(); await pause(100); document.getElementById('el-labBlind').click(); document.getElementById('el-reset').click();
    })()` },
  ],
};
