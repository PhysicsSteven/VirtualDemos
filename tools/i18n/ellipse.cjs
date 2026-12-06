/* harvest steps: every setup, checkbox and slider end, then a slack string, a finished Play, and Label it yourself with a right
   drop, a wrong one, a picked name and every name placed, with and without the Sun */
module.exports = async (page, grab0) => {
  const grab = async (pg) => { await pg.evaluate(() => { for (const e of document.querySelectorAll('canvas,svg')) if (e.vdDescribe) e.vdDescribe.refresh(); }).catch(() => {}); await pg.waitForTimeout(120); await grab0(pg); };
  await require('./explore.cjs')(page, grab, { press: ['#go', '#reset'] });
  const ev = (f, a) => page.evaluate(f, a).catch(() => {});
  await ev(() => window.__el.applyPreset('start'));
  await ev(() => window.__el.movePencilTo({ x: 1, y: 1 })); await grab(page);
  await ev(() => { const E = window.__el; E.S.left = 1e-6; E.setRun(true); }); await page.waitForTimeout(300); await grab(page);
  for (const sun of [false, true]) {
    await ev((sun) => { if (document.getElementById('cSun').checked !== sun) document.getElementById('cSun').click(); if (!document.getElementById('cQuiz').checked) document.getElementById('cQuiz').click(); }, sun); await grab(page);
    await ev(() => { const c = document.getElementById('can'); c.focus(); c.dispatchEvent(new KeyboardEvent('keydown', { key: 'n', bubbles: true })); }); await grab(page);
    await ev(() => { const E = window.__el, t = E.targets(); E.dropChip(E.S.chips[0], t.find((x) => x.id === 'ctr')); E.drawAll(); }); await grab(page);
    await ev(() => { const E = window.__el, t = E.targets(); for (const c of E.S.chips) { const g = t.find((x) => x.kind === E.chipKind(c) && !E.S.chips.some((o) => o.at === x.id)); if (g) E.dropChip(c, g); } E.drawAll(); }); await grab(page);
    await ev(() => document.getElementById('cQuiz').click());
  }
};
