/* Pictures for the showcase page (showcase.html, Steve 2026-12-15), one per demo in curriculum/showcase.json, in Night and Day:
   thumbs/showcase/<demo>-dark.webp and -light.webp, 960 by 600.

     node tools/showcase.cjs                 every demo on the page
     node tools/showcase.cjs gyroscope bz-reaction

   Each picture opens the demo with the item's query (the demo's own Copy link for the setup), lets the link settle, presses the
   button named in shot.press (Play, Release, Fire) if any, waits shot.wait ms, then crops shot.crop (default: the demo's .stage)
   and fills 960 by 600 from its middle (shot.anchor top or bottom keeps that edge). Reads the files directly (file://). In a cloud session, source ~/.vd-env first: three.js
   comes from $VD_THREE and Google Fonts load through the proxy. Needs Playwright and Python with Pillow. */
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'thumbs', 'showcase');
const W = 960, H = 600;
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'curriculum', 'showcase.json'), 'utf8'));
const items = data.groups.flatMap((g) => g.items);
const only = process.argv.slice(2);
const todo = only.length ? items.filter((it) => only.includes(it.demo)) : items;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const px = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(px ? { proxy: { server: px } } : {});
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vdshow-'));
  let bad = 0;
  for (const it of todo) {
    for (const theme of ['dark', 'light']) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ignoreHTTPSErrors: true, colorScheme: theme });
      if (process.env.VD_THREE) await ctx.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\//, (r) => r.fulfill({ path: process.env.VD_THREE }));
      await ctx.addInitScript((t) => { try { localStorage.setItem('vd-theme', t); localStorage.setItem('vd-lang', 'en'); } catch (_) {} }, theme);
      const p = await ctx.newPage(), errs = [];
      p.on('pageerror', (e) => errs.push(e.message));
      const shot = it.shot || {};
      await p.goto('file://' + path.join(ROOT, 'demos', it.demo + '.html') + (it.query ? '?' + it.query : ''));
      await p.waitForTimeout(2200);
      if (shot.press) await p.getByRole('button', { name: shot.press, exact: true }).first().click().catch(() => errs.push('no ' + shot.press + ' button'));
      await p.waitForTimeout(shot.wait || 1500);
      const el = await p.$(shot.crop || '.stage');
      const png = path.join(tmp, `${it.demo}-${theme}.png`);
      if (!el) { errs.push('nothing to crop'); await p.screenshot({ path: png }); } else await el.screenshot({ path: png });
      execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image, ImageOps
im = Image.open(sys.argv[1]).convert('RGB')
ImageOps.fit(im, (${W}, ${H}), Image.LANCZOS, centering=(0.5, float(sys.argv[3]))).save(sys.argv[2], 'WEBP', quality=78, method=6)
`, png, path.join(OUT, `${it.demo}-${theme}.webp`), String({ top: 0, bottom: 1 }[shot.anchor] ?? 0.5)]);
      console.log(`${it.demo} ${theme}${errs.length ? '  PROBLEM: ' + errs.join(' | ') : ''}`);
      if (errs.length) bad++;
      await ctx.close();
    }
  }
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  process.exit(bad ? 1 : 0);
})();
