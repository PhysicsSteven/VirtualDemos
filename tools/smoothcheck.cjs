#!/usr/bin/env node
/* Smooth playback check (Steve, 2026-12-29: "the whole thing pulses" while Star Slice rescaled; "a full sweep across every
   phase at every mass"). Plays Star Slice's Full story setup for every star mass (and both endings of a collapse) and logs
   every animation frame: the view scale, the star radius drawn, the picture's brightness and color, how much the picture
   changed since the frame before, and the frame time. It then flags what the MESA run itself does not do:

     reversal  the view scale turns back (zooms in then out, or out then in) while the star's radius has no turn of its own
               within 1.5 s;
     jump      the picture changes much more in one frame than in the frames around it (a cut, a flash, a texture rebuilt),
               except where the page itself changes views (the birth hands over to the star, the star to the wide view);
     pulse     the brightness goes up and down three or more times within 2 s, each swing over 8 % (at least 4 levels), while
               neither the star's radius nor the view turns;
     slow      frames over 100 ms (reported, not a failure: the cloud machine draws WebGL in software).

   node tools/smoothcheck.cjs [--mass 1M,20M] [--speed 4] [--secs 200] [--shots]
     --again  look again at the frames the last sweep saved, without playing (after changing the flags here)
     --shots  save a picture from before and after each sudden change, next to the logs
   A full sweep at --speed 4 takes about 25 minutes; --mass 1M,20M about 8. Exceptions: ALLOW below, each with its reason.
   Picture statistics come from a 64 by 40 copy of the stage, read in the same animation frame the page drew.
   Output: one line per run and finding, and $VDCHECK_DIR/smooth/<run>.json with every frame (default /tmp/vdcheck).
   Exit 1 when any run has a reversal, jump or pulse. */
'use strict';
/* findings that are the physics, not a drawing bug */
const ALLOW = [
  { tag: /fails/, kind: 'jump', stage: /Iron core collapse/, why: 'the black hole forms in under a millisecond of model time: the neutron star turns into a black hole shadow in one frame (its neutrino glow and the stalled shock fade over 0.5 s)', max: 20 },
];
const allowed = (tag, f) => ALLOW.some((a) => a.tag.test(tag) && a.kind === f.kind && a.stage.test(f.stage) && !(f.diff > a.max));
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const { chromium } = require('playwright');
const ROOT = process.env.VD_ROOT ? path.resolve(process.env.VD_ROOT) : path.resolve(__dirname, '..');   /* VD_ROOT: check another checkout */
const OUT = path.join(process.env.VDCHECK_DIR || '/tmp/vdcheck', 'smooth');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const ONLY = opt('--mass', ''), SPEED = +opt('--speed', 6), SECS = +opt('--secs', 120);
const SHOTS = argv.includes('--shots');   /* save a picture from before and after each sudden change */

function serve() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const srv = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

/* page code: play and log every frame until the story stops or the time runs out */
const LOG = async ([secs, shots]) => {
  const st = document.getElementById('stage'), th = document.createElement('canvas'); th.width = 64; th.height = 40;
  const big = document.createElement('canvas'); big.width = 320; big.height = 200; const gb = big.getContext('2d'); let bigPrev = null; const jumps = [];
  const g = th.getContext('2d', { willReadFrequently: true }), out = []; let prev = null; const t0 = performance.now(); let last = t0, last2 = t0;
  const snap = () => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 64, 40); const sr = st.getBoundingClientRect();
    for (const cv of st.querySelectorAll('canvas')) {
      if (cv.hidden || cv.closest('[hidden]') || !cv.width) continue;
      const r = cv.getBoundingClientRect(); if (r.width < 2) continue;
      let op = 1; for (let e = cv; e && e !== st.parentNode; e = e.parentElement) op *= +(getComputedStyle(e).opacity || 1);
      g.globalAlpha = op; try { g.drawImage(cv, ((r.left - sr.left) / sr.width) * 64, ((r.top - sr.top) / sr.height) * 40, (r.width / sr.width) * 64, (r.height / sr.height) * 40); } catch (_) { /* tainted */ }
      if (shots) { gb.globalAlpha = op; try { gb.drawImage(cv, ((r.left - sr.left) / sr.width) * 320, ((r.top - sr.top) / sr.height) * 200, (r.width / sr.width) * 320, (r.height / sr.height) * 200); } catch (_) { /* tainted */ } }
    }
    g.globalAlpha = 1;
    const d = g.getImageData(0, 0, 64, 40).data; let R = 0, G = 0, B = 0, diff = 0;
    for (let i = 0; i < d.length; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; if (prev) diff += Math.abs(d[i] - prev[i]) + Math.abs(d[i + 1] - prev[i + 1]) + Math.abs(d[i + 2] - prev[i + 2]); }
    const n = d.length / 4, res = { R: R / n, G: G / n, B: B / n, diff: prev ? diff / (3 * n) : 0 }; prev = d.slice(); return res;
  };
  for (;;) {
    await new Promise((r) => requestAnimationFrame(r));   /* runs after the page's own frame callback, in the same frame, so WebGL pictures can still be read */
    const now = performance.now(), S = __ss.S, SYS = __ss.SYS, w = document.getElementById('nebWrap'), mo = __ss.disp();
    const wide = !w.hidden, view = wide ? (SYS.view && SYS.view.lv) : (__ss.growV ? __ss.growV.lv : null);
    const birth = wide && document.getElementById('nebTitle').textContent.startsWith('Birth');
    if (shots) { gb.globalAlpha = 1; gb.fillStyle = '#000'; gb.fillRect(0, 0, 320, 200); }
    const p = snap();
    if (shots) { const u = big.toDataURL(); const md = out.slice(-8).map((f) => f.diff).sort((x, y) => x - y)[3] || 0; if (p.diff > 12 && p.diff > 5 * md + 4 && bigPrev && jumps.length < 8) jumps.push({ t: (now - t0) / 1000, before: bigPrev, after: u, note: (document.getElementById('nebNote') || {}).textContent || '' }); bigPrev = u; }
    out.push({ t: (now - t0) / 1000, dt: now - last, idx: S.idx, stage: S.D.moments[S.idx].stage || '', where: birth ? 'birth' : wide ? 'wide' : 'star', lR: mo ? Math.log10(mo.R) : null, view, ...p });
    last = now;
    /* the story is over when Next star shows, or when nothing has played for 2 s */
    if (S.playing) last2 = now;
    if (!document.getElementById('nebNext').hidden || now - last2 > 2000 || now - t0 > secs * 1000) break;
  }
  if (shots) window.__jumps = jumps;
  return out;
};

function analyze(F) {
  const flags = [], lum = F.map((f) => 0.2126 * f.R + 0.7152 * f.G + 0.0722 * f.B);
  /* turning points of a series (each swing over thr), as times */
  const turns = (key, thr) => { const T = []; let dir = 0, ref = null, refT = 0, wh = null;
    for (const f of F) { const v = f[key]; if (v == null) continue; if (f.where !== wh) { wh = f.where; ref = null; dir = 0; }   /* each view measures its own zoom */ if (ref == null) { ref = v; refT = f.t; continue; }
      const d = v - ref; if (Math.abs(d) > thr) { const s = Math.sign(d); if (dir && s !== dir) T.push(refT); dir = s; ref = v; refT = f.t; }
      else if ((dir > 0 && v > ref) || (dir < 0 && v < ref)) { ref = v; refT = f.t; } }
    return T; };
  const rTurns = turns('lR', 0.01), near = (T, t, w) => T.some((x) => Math.abs(x - t) < w);
  // reversal: the view turns back while the star's radius has no turn of its own within 1.5 s
  for (const t of turns('view', 0.03)) { const f = F.find((x) => x.t >= t); if (f && f.where === 'star' && !near(rTurns, t, 1.5)) flags.push({ kind: 'reversal', t, idx: f.idx, stage: f.stage, where: f.where }); }
  // jump: a frame's change much bigger than its neighbors' (median of the 15 frames around), not at a change of view
  for (let i = 2; i < F.length - 2; i++) {
    if (F[i].where !== F[i - 1].where || F[i].where !== F[i - 2].where) continue;
    const nb = F.slice(Math.max(1, i - 7), i + 8).map((f) => f.diff).sort((a, b) => a - b), med = nb[nb.length >> 1];
    if (F[i].diff > 12 && F[i].diff > 5 * med + 4) flags.push({ kind: 'jump', t: F[i].t, idx: F[i].idx, stage: F[i].stage, where: F[i].where, diff: +F[i].diff.toFixed(1), med: +med.toFixed(1) });
  }
  const vTurns = turns('view', 0.03);
  // pulse: three or more up and down swings of the brightness, each over 8 % of it (at least 4 levels), within 2 s
  const ext = []; let dirB = 0, ref = lum[0], refI = 0;
  for (let i = 1; i < lum.length; i++) {
    const d = lum[i] - ref;
    if (Math.abs(d) > Math.max(4, 0.08 * ref)) { const s = Math.sign(d); if (s !== dirB) { ext.push(refI); dirB = s; } ref = lum[i]; refI = i; }
    else if ((dirB > 0 && lum[i] > ref) || (dirB < 0 && lum[i] < ref)) { ref = lum[i]; refI = i; }
  }
  for (let k = 0; k + 3 < ext.length; k++) {
    const a = F[ext[k]], b = F[ext[k + 3]];
    /* not when the star's radius or the view itself turns in that time: the picture then changes for a real reason */
    if (b.t - a.t < 2 && a.where === b.where && !rTurns.some((x) => x > a.t - 0.5 && x < b.t + 0.5) && !vTurns.some((x) => x > a.t - 0.5 && x < b.t + 0.5)) { flags.push({ kind: 'pulse', t: a.t, idx: a.idx, stage: a.stage, where: a.where }); k += 3; }
  }
  const slow = F.filter((f) => f.dt > 100).length, dts = F.map((f) => f.dt).sort((a, b) => a - b);
  return { flags, slow, p95: dts[Math.floor(0.95 * dts.length)] || 0, frames: F.length };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  if (argv.includes('--again')) {   /* look again at the frames the last sweep saved, without playing */
    let bad = 0;
    for (const fn of fs.readdirSync(OUT).filter((f) => f.endsWith('.json')).sort()) {
      const J = JSON.parse(fs.readFileSync(path.join(OUT, fn), 'utf8')), A = analyze(J.F); A.flags = A.flags.filter((f) => !allowed(J.tag, f)); if (A.flags.length) bad++;
      console.log(`${A.flags.length ? 'FLAG' : 'pass'}  ${J.tag.padEnd(16)} ${A.flags.length} flagged`);
      for (const f of A.flags.slice(0, 12)) console.log(`      ${f.kind.padEnd(8)} t ${f.t.toFixed(1)} s, model ${f.idx} (${f.stage}), ${f.where}` + (f.diff ? `, change ${f.diff} vs ${f.med}` : ''));
    }
    process.exit(bad ? 1 : 0);
  }
  const srv = await serve(), port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const vr = path.join(ROOT, 'tools/cloud/vendor-routes.cjs'); if (fs.existsSync(vr)) await require(vr)(ctx);
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${port}/demos/star-slice.html`); await page.waitForTimeout(1500);
  const runs = await page.evaluate(() => __ss.S.datasets.map((d, k) => ({ k, file: d.file || '' })).filter((d) => /life_/.test(d.file)));
  let bad = 0;
  for (const r of runs) {
    const name = r.file.replace(/^.*life_|\.json.*$|\.js$/g, '');
    if (ONLY && !ONLY.split(',').includes(name)) continue;
    const fates = await page.evaluate(async (k) => { await __ss.selectDataset(k); return __ss.S.D.collapse ? ['sn', 'bh'] : ['']; }, r.k);
    for (const fate of fates) {
      await page.evaluate(([k, fate, speed]) => { __ss.S.speed = speed; if (fate) document.getElementById('sysFate').value = fate;
        /* what the Full story setup does (older pages have no such setup): Nebula forms on, first moment, Play */
        const b = document.querySelector('#presets button');
        if (b && /Full story/.test(b.textContent)) b.click(); else { document.getElementById('tNeb').checked = true; __ss.setMoment(0); document.getElementById('play').click(); } }, [r.k, fate, SPEED]);
      const F = await page.evaluate(LOG, [SECS, SHOTS]);
      const tagS = name + (fate ? '_' + fate : '');
      if (SHOTS) for (const [n, j] of (await page.evaluate(() => window.__jumps || [])).entries()) for (const k of ['before', 'after']) fs.writeFileSync(path.join(OUT, `${tagS}_jump${n}_${j.t.toFixed(1)}s_${k}.png`), Buffer.from(j[k].split(',')[1], 'base64'));
      const A = analyze(F), tag = name + (fate ? ' ' + (fate === 'sn' ? 'explodes' : 'fails') : ''); A.flags = A.flags.filter((f) => !allowed(tag, f));
      fs.writeFileSync(path.join(OUT, tag.replace(/ /g, '_') + '.json'), JSON.stringify({ tag, ...A, F }));
      const n = A.flags.length; if (n) bad++;
      console.log(`${n ? 'FLAG' : 'pass'}  ${tag.padEnd(16)} ${A.frames} frames, p95 ${A.p95.toFixed(0)} ms, ${A.slow} over 100 ms` + (n ? `, ${n} flagged` : ''));
      for (const f of A.flags.slice(0, 12)) console.log(`      ${f.kind.padEnd(8)} t ${f.t.toFixed(1)} s, model ${f.idx} (${f.stage}), ${f.where}` + (f.diff ? `, change ${f.diff} vs ${f.med}` : ''));
    }
  }
  if (errs.length) { console.log('page errors:', errs.slice(0, 5).join(' | ')); bad++; }
  await b.close(); srv.close();
  process.exit(bad ? 1 : 0);
})();
