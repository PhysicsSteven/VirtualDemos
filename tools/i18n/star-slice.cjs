/* harvest steps for star-slice: every select, checkbox and slider end (explore.cjs), its buttons, then a longer run;
   then every run at its first, middle and last moment with its life card and gas table, the nebula at three ages,
   and the neutron star view */
const explore = require('./explore.cjs');
module.exports = async (page, grab) => {
  await explore(page, grab, { press: ['#restart', '#toGas'] });
  await page.evaluate(() => { const p = document.querySelector('#play, #go, #run, #sdPlay'); if (p) p.click(); }).catch(() => {});
  await page.waitForTimeout(3000); await grab(page);
  const n = await page.evaluate(() => window.__ss ? window.__ss.S.datasets.length : 0);
  for (let i = 0; i < n; i++) {
    await page.evaluate(async (i) => { const s = window.__ss; s.nebOpen(false); await s.selectDataset(i, false); }, i).catch(() => {});
    await page.waitForTimeout(2500);
    for (const f of [0, 0.5, 1]) {
      await page.evaluate((f) => { const s = window.__ss; s.setMoment(Math.round(f * (s.S.D.N - 1))); }, f).catch(() => {});
      await page.waitForTimeout(400); await grab(page);
    }
    for (const want of ['', 'ns']) {
      const open = await page.evaluate((w) => { const s = window.__ss; s.nebOpen(true, w || undefined); return !document.getElementById('nebWrap').hidden; }, want).catch(() => false);
      if (!open) continue;
      for (const v of ['0', '500', '1000']) {
        await page.evaluate((v) => { const t = document.getElementById('nebT'); if (t.hidden) return; t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); }, v);
        await page.waitForTimeout(500); await grab(page);
      }
      await page.evaluate(() => window.__ss.nebOpen(false));
    }
  }
  /* the neutron star view, before an explosion run is on the page: mark the current run as one for a moment */
  await page.evaluate(() => { const s = window.__ss; s.S.D.explode = true; s.nebOpen(true, 'ns'); });
  await page.waitForTimeout(500); await grab(page);
  await page.evaluate(() => { const s = window.__ss; s.nebOpen(false); delete s.S.D.explode; });
};
