/* Known values for the break-it test (tools/breakit.cjs), fourier-circles. Hook: window.__fc (S, applyPreset, pickTerms, chosen, miss).
   Added 2026-12-28 (GPT review VD0-T02). An outline uses the K largest circles (n = 0 is the fixed center), largest first; the
   misses are finite with the worst at least the average; the Number of circles readout shows K. */
const pre = `const H = window.__fc; if (!H) return true; const S = H.S, m = H.miss(), ch = H.chosen();`;
const WAVES = ['wsquare', 'wsaw', 'wtri'];
module.exports = {
  checks: [
    { name: 'outline: K circles at most, no n = 0, sorted by radius, largest first', fn: `(() => { ${pre}
      if (${JSON.stringify(WAVES)}.includes(S.preset) || !ch.length) return true;
      if (ch.length > S.K) return ch.length + ' circles for K = ' + S.K;
      const r = (c) => Math.hypot(c.re, c.im);
      if (ch.some((c) => c.n === 0)) return 'the center term is drawn as a circle';
      for (let i = 1; i < ch.length; i++) if (r(ch[i]) > r(ch[i - 1]) * (1 + 1e-9)) return 'circle ' + i + ' larger than the one before';
      return true; })()` },
    { name: 'misses: finite, not negative, worst >= average', fn: `(() => { ${pre}
      if (!m) return true;
      if (!(isFinite(m.rms) && isFinite(m.worst) && m.rms >= 0)) return 'miss ' + JSON.stringify(m);
      if (m.worst < m.rms * (1 - 1e-9)) return 'worst ' + m.worst + ' below rms ' + m.rms;
      return true; })()` },
    { name: 'Number of circles readout shows K', fn: `(() => { ${pre}
      const o = document.getElementById('oK'); if (!o || !o.textContent) return true;
      return parseInt(o.textContent, 10) === S.K || 'shows ' + o.textContent + ', K = ' + S.K; })()` },
  ],
  steps: [
    { name: 'every setup at 1 and 256 circles, circles and original off and on, Play and Reset', fn: `(async () => {
      const pause = (ms) => new Promise((r) => setTimeout(r, ms)), set = (v) => { const el = document.getElementById('sK'); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
      for (const p of ['square', 'star', 'heart', 'pi', 'wsquare', 'wsaw', 'wtri', 'square']) {
        document.querySelector('[data-p=' + p + ']').click(); await pause(150); set(1); await pause(100); set(256); await pause(150); set(16); await pause(80);
      }
      document.getElementById('cCirc').click(); document.getElementById('cSrc').click(); await pause(100);
      document.getElementById('go').click(); await pause(400); document.getElementById('cCirc').click(); document.getElementById('cSrc').click();
      document.getElementById('reset').click();
    })()` },
  ],
};
