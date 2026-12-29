#!/usr/bin/env node
/* Motion check (Steve 2026-12-29: "something that can watch the demos play out and catch where things break down or become
   jarring"). Plays each setup frame by frame and measures every frame, then flags motion a student would find jarring:

     cut      one frame where most of the picture changes at once (a hard cut between views, a blank or a flash)
     flash    the picture's brightness or color jumps in one frame, or a color pulses (red, then back, then red again)
     lurch    the zoom starts or stops with a jolt, or moves in steps (held, then a jump, then held)
     pulse    the zoom goes out and back in (or in and back out) again and again
     shake    the picture's center of mass jumps back and forth
     stall    the picture freezes for a while in the middle of a run and then moves again
     layout   the picture moves down or changes size and back while playing (a control bar or label that wraps)
     blank    the stage is almost one flat color while playing

   Time is the page's own clock, stepped by Playwright (page.clock): every frame is 1/FPS s of demo time however slow the
   machine draws, so a software renderer in the cloud sees the same frames a laptop would. Each flag is a place to look, not a
   bug: real physics can jump or swing (a pendulum, a pulsating star, a supernova's flash). Look at the film strip around it.

   NODE_PATH=/opt/node-tools/node_modules VD_THREE=<three.min.js r128> node tools/motioncheck.cjs demo... | --all
       [--jobs 2] [--out DIR] [--seconds 12] [--fps 20] [--setups 8] [--cap 20] [--file path/to/old-copy.html] [--work-ms 2] [--strict]
   node tools/motioncheck.cjs --reanalyse DIR   (the current flag rules on the frames an earlier run saved, no browser)

   For each demo, at 1280x800 in Night: the opening (pressing Play if nothing moves), then each setup or preset button in turn
   (pressing Play if it is still), each played for up to --seconds of demo time or until it has been still for 3 s.
   Writes DIR/<demo>/motion.json (every frame's measures and the flags) and DIR/<demo>/<n>-<flag>.png strips of 6 frames
   around each flag. Default DIR is /tmp/vdcheck/motion. Exit 1 if any demo has a flag (with --strict only).
   --file checks another copy of one demo (an older version from git show, say), served beside the real one. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const VALUED = ['--jobs', '--out', '--seconds', '--fps', '--setups', '--file', '--cap', '--reanalyse', '--work-ms'];
const OUT = opt('--out', path.join(process.env.VDCHECK_DIR || '/tmp/vdcheck', 'motion'));
const JOBS = Math.max(1, +opt('--jobs', 1)), SECONDS = +opt('--seconds', 12), FPS = +opt('--fps', 20), MAXSET = +opt('--setups', 8);
const FILE = opt('--file', null), CAP = +opt('--cap', 20);   /* minutes a demo at most */
const STRICT = argv.includes('--strict');
/* --work-ms W: under the page clock, performance.now stands still inside a frame, so a demo that does "as much as fits in N ms"
   each frame hits its step cap and runs far faster than on a real computer (Condensates did). With W, every performance.now call
   inside a frame moves the clock on by W ms (up to most of a frame), as if each piece of work took W ms. */
const WORKMS = +opt('--work-ms', 0);
const isRedirect = (d) => /http-equiv="refresh"/i.test(fs.readFileSync(path.join(ROOT, 'demos', d + '.html'), 'utf8'));
let demos = argv.includes('--all') ? fs.readdirSync(path.join(ROOT, 'demos')).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5))
  : argv.filter((a, i) => !a.startsWith('--') && !VALUED.includes(argv[i - 1]));
for (const d of demos) if (!fs.existsSync(path.join(ROOT, 'demos', d + '.html'))) { console.error('no demo named ' + d + ' (demos/' + d + '.html)'); process.exit(2); }
demos = demos.filter((d) => !isRedirect(d));
if (FILE) demos = ['@' + path.basename(FILE, '.html')];
/* --reanalyse DIR: apply the current flag rules to the frames an earlier run saved (no browser), and print the flags */
const REAN = opt('--reanalyse', null);
if (!demos.length && !argv.includes('--reanalyse')) { console.error('usage: node tools/motioncheck.cjs demo... | --all [--jobs N] [--out DIR] [--seconds S] [--fps F] [--file old.html]'); process.exit(2); }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.bin': 'application/octet-stream' };
const SKIP = /^(export|worksheet|handout|download|print|copy|share|record|full ?screen|preferences|language|tools|help|about|how this works|reset|clear|undo|delete|remove|fire|add|drop|step|pause|play|release|start|run\b|go\b|stop|zoom|fit|feedback)\b|^[+−-]$/i;

function serve() {
  const s = http.createServer((req, res) => {
    let rel = decodeURIComponent(req.url.split(/[?#]/)[0]).replace(/^\/+/, '');
    if (rel.split('/').includes('..')) { res.writeHead(403).end(); return; }
    let b;
    try { b = FILE && rel.startsWith('demos/@') ? fs.readFileSync(FILE) : fs.readFileSync(path.join(ROOT, rel)); } catch (_) { res.writeHead(404).end(); return; }
    res.setHeader('Content-Type', TYPES[path.extname(rel)] || 'application/octet-stream'); res.end(b);
  });
  return new Promise((r) => s.listen(0, '127.0.0.1', () => r({ s, base: `http://127.0.0.1:${s.address().port}/` })));
}

/* ---- the measuring page: keeps the last frame, returns this frame's measures against it ---- */
const MEASURE_PAGE = `<!doctype html><canvas id=c></canvas><script>
const W = 128, H = 80, c = document.getElementById('c'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true });
let prev = null;
/* decode through a Blob and an ImageBitmap that is closed after use: Image elements with data URLs stay in the memory cache and
   slow the whole browser down over a long run */
const load = async (b64) => { const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return createImageBitmap(new Blob([a], { type: 'image/jpeg' })); };
/* mean absolute difference between B and A zoomed by s about the center, A sampled bilinearly, edges left out */
function zoomErr(A, B, s) {
  let e = 0, n = 0;
  for (let y = 8; y < H - 8; y++) for (let x = 12; x < W - 12; x++) {
    const fx = (x - W / 2) / s + W / 2, fy = (y - H / 2) / s + H / 2, x0 = Math.floor(fx), y0 = Math.floor(fy), u = fx - x0, v = fy - y0;
    if (x0 < 0 || y0 < 0 || x0 + 1 >= W || y0 + 1 >= H) continue;
    const i = (y * W + x) * 4, j = (y0 * W + x0) * 4, jr = j + 4, jd = j + W * 4, jdr = jd + 4;
    for (let c = 0; c < 3; c++) {
      const a = (1 - v) * ((1 - u) * A[j + c] + u * A[jr + c]) + v * ((1 - u) * A[jd + c] + u * A[jdr + c]);
      e += Math.abs(B[i + c] - a);
    }
    n++;
  }
  return n ? e / n : 1e9;
}
window.measure = async (url) => {
  const im = await load(url); g.drawImage(im, 0, 0, W, H); im.close(); const d = g.getImageData(0, 0, W, H).data;
  let L = 0, R = 0, G = 0, B = 0, sx = 0, sy = 0, sw = 0, chg = 0, lo = 1e9, hi = -1e9, red = 0;
  for (let k = 0, p = 0; k < d.length; k += 4, p++) {
    const r = d[k], gg = d[k + 1], b = d[k + 2], l = 0.2126 * r + 0.7152 * gg + 0.0722 * b;
    L += l; R += r; G += gg; B += b; lo = Math.min(lo, l); hi = Math.max(hi, l);
    const x = p % W, y = (p / W) | 0; sx += x * l; sy += y * l; sw += l;
    if (r > 120 && r > 1.8 * gg && r > 1.8 * b) red++;
    if (prev) { const q = Math.abs(r - prev[k]) + Math.abs(gg - prev[k + 1]) + Math.abs(b - prev[k + 2]); if (q > 60) chg++; }
  }
  const N = W * H; let zoom = 0, zq = 1;
  if (prev) {
    /* the zoom between frames: the scale from 0.9 to 1.1 that best maps the last frame onto this one, to a fraction of a
       percent (parabola through the best three); none when the picture barely changed or the change is not a zoom */
    const e0 = zoomErr(prev, d, 1), S = [], E = [];
    if (e0 > 0.5) {
      for (let k = -20; k <= 20; k++) { S.push(1 + k * 0.005); E.push(zoomErr(prev, d, 1 + k * 0.005)); }
      let m = 0; for (let k = 1; k < E.length; k++) if (E[k] < E[m]) m = k;
      let best = S[m];
      if (m > 0 && m < E.length - 1) { const den = E[m - 1] - 2 * E[m] + E[m + 1]; if (den > 0) best += 0.005 * 0.5 * (E[m - 1] - E[m + 1]) / den; }
      if (E[m] < 0.93 * e0 && m > 0 && m < E.length - 1) { zoom = Math.log(best); zq = E[m] / e0; }   /* at the end of the range it is a cut, not a zoom */
    }
  }
  let flat = 0; { const m = L / N; for (let k = 0; k < d.length; k += 4 * 7) { const l = 0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]; if (Math.abs(l - m) < 6) flat++; } flat /= Math.ceil(d.length / 28); }
  prev = d;
  return { L: L / N / 255, R: R / N / 255, G: G / N / 255, B: B / N / 255, cx: sw ? sx / sw / W : 0.5, cy: sw ? sy / sw / H : 0.5,
    chg: chg / N, zoom, zq, red: red / N, span: (hi - lo) / 255, flat };
};
window.reset = () => { prev = null; };
</script>`;

/* ---- flags from the measured frames of one run ---- */
const med = (a) => { const b = a.filter(Number.isFinite).slice().sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };
function analyse(F, fps) {
  const flags = [], n = F.length, at = (i) => +(i / fps).toFixed(2);
  const add = (kind, i, why, size) => {
    const last = flags[flags.length - 1];
    if (last && last.kind === kind && i - last.frame < fps * 1.0) { last.count = (last.count || 1) + 1; last.size = Math.max(last.size, size); return; }
    flags.push({ kind, frame: i, t: at(i), why, size: +size.toFixed(4) });
  };
  if (n < 8) return flags;
  const moving = F.map((f) => f.chg > 0.002), frozen = F.map((f) => f.chg < 0.0005), busy = F.map((f) => f.chg > 0.005);
  const typChg = med(F.slice(1).map((f) => f.chg));
  /* cut: most of the picture changes in one frame, much more than the frames around it */
  for (let i = 2; i < n; i++) {
    const around = med([F[i - 2], F[i - 1], F[i + 1], F[i + 2]].filter(Boolean).map((f) => f.chg));
    if (F[i].chg > 0.35 && F[i].chg > 4 * Math.max(around, 0.02)) add('cut', i, `${Math.round(F[i].chg * 100)} % of the picture changed in one frame (around it ${Math.round(around * 100)} %)`, F[i].chg);
  }
  /* flash: brightness or mean color jumps in one frame; red pulse: the share of strong red goes up and down repeatedly */
  for (let i = 2; i < n; i++) {
    const dL = Math.abs(F[i].L - F[i - 1].L), dC = Math.max(Math.abs(F[i].R - F[i - 1].R), Math.abs(F[i].G - F[i - 1].G), Math.abs(F[i].B - F[i - 1].B));
    const typL = med(F.slice(Math.max(1, i - 15), i).map((f, k, a) => (k ? Math.abs(f.L - a[k - 1].L) : NaN)));
    if ((dL > 0.05 || dC > 0.07) && Math.max(dL, dC) > 6 * Math.max(typL, 0.004)) add('flash', i, `brightness ${dL >= 0 ? 'changed' : ''} ${(dL * 100).toFixed(1)} %, color ${(dC * 100).toFixed(1)} % in one frame`, Math.max(dL, dC));
  }
  const swings = (key, thr, win, fast) => {
    /* direction reversals of a series, each swing at least thr, counted over a sliding window of win seconds */
    const s = F.map((f) => f[key]), ext = [];
    let dir = 0, piv = s[0], pivI = 0;
    for (let i = 1; i < n; i++) {
      const d = s[i] - piv;
      if (dir >= 0 && s[i] > piv) { piv = s[i]; pivI = i; if (dir === 0 && d > thr) dir = 1; continue; }
      if (dir <= 0 && s[i] < piv) { piv = s[i]; pivI = i; if (dir === 0 && -d > thr) dir = -1; continue; }
      if (dir >= 0 && piv - s[i] > thr) { ext.push(pivI); dir = -1; piv = s[i]; pivI = i; }
      else if (dir <= 0 && s[i] - piv > thr) { ext.push(pivI); dir = 1; piv = s[i]; pivI = i; }
    }
    /* three or more turns within win seconds; with fast, each swing must also take at most fast seconds (a hue turning
       smoothly through red, or a slow loop, is not a flash) */
    const hits = [];
    for (let a = 0; a < ext.length; a++) {
      let b = a;
      while (b + 1 < ext.length && ext[b + 1] - ext[a] <= win * fps && (!fast || ext[b + 1] - ext[b] <= fast * fps)) b++;
      if (b - a + 1 >= 3) { hits.push([ext[a], ext[b], b - a + 1]); a = b; }
    }
    return hits;
  };
  for (const [i, j, k] of swings('red', 0.02, 3, 0.3)) add('flash', i, `the red part of the picture grew and shrank ${k} times in ${((j - i) / fps).toFixed(1)} s (red flashing)`, k);
  for (const [i, j, k] of swings('L', 0.03, 3, 0.3)) add('flash', i, `brightness went up and down ${k} times in ${((j - i) / fps).toFixed(1)} s (flicker or pulsing)`, k);
  /* zoom: smooth the per frame zoom rate a little (the estimate is coarse), then look for jolts, steps and back and forth */
  /* a zoom counts only where it explains most of the change: a turning striped drum or a moving pattern can fit a zoom loosely */
  const z = F.map((f) => (f.chg > 0.3 || !((f.zq ?? 0) < 0.8) ? 0 : f.zoom || 0)), zs = z.map((_, i) => { let s = 0, c = 0; for (let k = i - 2; k <= i + 2; k++) if (k >= 1 && k < n) { s += z[k]; c++; } return c ? s / c : 0; });
  const zabs = med(zs.filter((v) => Math.abs(v) > 0.001).map(Math.abs));
  for (let i = 3; i < n - 1; i++) {
    const dz = Math.abs(zs[i] - zs[i - 2]);
    if (dz > 0.012 && dz > 3 * Math.max(zabs, 0.003)) add('lurch', i, `zoom speed jumped from ${(zs[i - 2] * fps * 100).toFixed(0)} to ${(zs[i] * fps * 100).toFixed(0)} % a second in ${(2 / fps).toFixed(2)} s`, dz);
  }
  { /* back and forth: the accumulated zoom reverses direction three or more times within 4 s, each by at least 6 % */
    let cum = 0; const Z = z.map((v) => (cum += v));
    const s = Z; let dir = 0, piv = s[0], pivI = 0; const ext = [];
    for (let i = 1; i < n; i++) {
      if (dir >= 0 && s[i] > piv) { piv = s[i]; pivI = i; if (dir === 0 && s[i] - s[0] > 0.06) dir = 1; continue; }
      if (dir <= 0 && s[i] < piv) { piv = s[i]; pivI = i; if (dir === 0 && s[0] - s[i] > 0.06) dir = -1; continue; }
      if (dir >= 0 && piv - s[i] > 0.06) { ext.push(pivI); dir = -1; piv = s[i]; pivI = i; } else if (dir <= 0 && s[i] - piv > 0.06) { ext.push(pivI); dir = 1; piv = s[i]; pivI = i; }
    }
    for (let a = 0; a + 2 < ext.length; a++) if (ext[a + 2] - ext[a] <= 4 * fps) { add('pulse', ext[a], `the view zoomed out and in (or in and out) ${3} or more times in ${((ext[a + 2] - ext[a]) / fps).toFixed(1)} s`, 3); a += 2; }
  }
  /* shake: the brightness weighted center jumps back and forth */
  for (const k of ['cx', 'cy']) for (const [i, j, c] of swings(k, 0.04, 1.5)) add('shake', i, `the picture's center jumped back and forth ${c} times in ${((j - i) / fps).toFixed(1)} s`, c);
  { /* stall: frozen (almost no pixel changes) for 1 s or more between busy stretches (a hitch in a running animation) */
    let i = 0;
    while (i < n) {
      if (!frozen[i]) { i++; continue; }
      let j = i; while (j < n && frozen[j]) j++;
      const before = busy.slice(Math.max(0, i - fps), i).filter(Boolean).length, after = busy.slice(j, j + fps).filter(Boolean).length;
      if (j - i >= fps && j < n && before > fps * 0.6 && after > fps * 0.6) add('stall', i, `the picture froze for ${((j - i) / fps).toFixed(1)} s in the middle of the motion, then moved again`, (j - i) / fps);
      i = j;
    }
  }
  { /* layout: the picture moves down or resizes and back again while playing (a control bar that wraps, a label that grows) */
    const ch = []; for (let i = 1; i < n; i++) if (F[i].top != null && F[i - 1].top != null && (Math.abs(F[i].top - F[i - 1].top) > 3 || Math.abs(F[i].h - F[i - 1].h) > 3)) ch.push(i);
    for (let a = 0; a + 1 < ch.length; a++) if (ch[a + 1] - ch[a] <= 5 * fps) { add('layout', ch[a], `the picture moved or changed size by ${Math.abs(F[ch[a]].top - F[ch[a] - 1].top) || Math.abs(F[ch[a]].h - F[ch[a] - 1].h)} px and back while playing (a bar or label that wraps?)`, ch.length); break; }
  }
  /* blank: the stage is nearly one flat color */
  for (let i = 0; i < n; i++) if (F[i].flat > 0.985 && F[i].span < 0.06) { add('blank', i, 'the stage is almost one flat color', F[i].flat); }
  return flags;
}

async function runDemo(browser, mp, base, d) {
  const name = d.replace(/^@/, '');
  const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark', reducedMotion: 'no-preference' });
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  if (process.env.VD_THREE) await ctx.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\//, (r) => r.fulfill({ path: process.env.VD_THREE }));
  const page = await ctx.newPage(), errs = [], runs = [];
  page.on('pageerror', (e) => errs.push(e.message.split('\n')[0]));
  page.on('dialog', (dl) => dl.dismiss().catch(() => {}));
  page.on('popup', (p) => p.close().catch(() => {}));
  const t0 = Date.now();
  await page.clock.install();
  if (WORKMS > 0) await page.addInitScript(([w, cap]) => {
    let extra = 0; const pn = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window);
    performance.now = () => { extra = Math.min(cap, extra + w); return pn() + extra; };
    window.requestAnimationFrame = (cb) => raf((t) => { extra = 0; cb(t); });
  }, [WORKMS, 0.8 * 1000 / FPS]);
  await page.goto(base + 'demos/' + d + '.html', { waitUntil: 'load' });
  /* CSS transitions and animations run on the real clock, which the page clock does not stop: hold each one and move it on by
     the same step, so a 0.9 s fade still takes 0.9 s of demo time however slow the frames are drawn */
  const step = async (ms) => {
    await page.clock.runFor(ms);
    await page.evaluate((ms) => {
      const seen = window.__mcSeen || (window.__mcSeen = new WeakSet());
      for (const a of document.getAnimations()) {
        if (!seen.has(a)) { seen.add(a); try { a.pause(); a.currentTime = 0; } catch (_) {} continue; }
        try {
          const end = a.effect ? a.effect.getComputedTiming().endTime : 0, t = (a.currentTime || 0) + ms;
          if (t >= end) a.finish(); else a.currentTime = t;   /* finished ones end, so they do not pile up */
        } catch (_) {}
      }
    }, ms).catch(() => {});
  };
  await step(1500);
  const stageBox = async () => page.evaluate(() => {
    const big = (sel) => [...document.querySelectorAll(sel)].filter((e) => e.offsetParent !== null && e.clientWidth > 40)
      .sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
    const e = big('.stage') || big('canvas') || document.querySelector('main') || document.body, r = e.getBoundingClientRect();
    return { x: Math.max(0, r.x), y: Math.max(0, r.y), width: Math.min(r.width, 1280 - Math.max(0, r.x)), height: Math.min(r.height, 800 - Math.max(0, r.y)) };
  });
  const playBtn = () => page.evaluate(() => {
    const vis = (e) => e.offsetParent !== null && !e.disabled;
    /* the demo's own Play button first; else a short label that starts with Play, Release, Start... (not "Run it backward: ...") */
    const lab = (e) => (e.textContent || e.getAttribute('aria-label') || '').trim();
    const b = [...document.querySelectorAll('#play, #go, #run, #start, #playBtn, #release')].filter(vis).find((e) => /^(▶\s*)?(play|release|start|go|run|launch|drop)\b/i.test(lab(e)))
      || [...document.querySelectorAll('main button, .stage button')].filter(vis)
        .find((e) => lab(e).length <= 24 && !/[:(]|backward|reverse/i.test(lab(e)) && /^(▶\s*)?(play|release|start|go|run|launch|drop)\b/i.test(lab(e)));
    if (!b) return null; const t = (b.textContent || '').trim().slice(0, 20); b.click(); return t;
  });
  /* play one stretch, measuring every frame; stop after `seconds` or once still for 3 s (after something moved) */
  const play = async (label) => {
    const clip = await stageBox(); if (!(clip.width > 40 && clip.height > 40)) return;
    await mp.evaluate(() => window.reset());
    const F = [], jpgs = [], dt = 1000 / FPS; let still = 0, moved = false;
    for (let i = 0; i < SECONDS * FPS; i++) {
      if (Date.now() - t0 > CAP * 60e3) { errs.push('stopped after ' + CAP + ' minutes in ' + label); break; }
      await step(dt);
      let b; try { b = await page.screenshot({ clip, type: 'jpeg', quality: 70, scale: 'css', animations: 'allow', timeout: 20000 }); } catch (_) { errs.push('picture failed in ' + label); break; }
      const m = await mp.evaluate((u) => window.measure(u), b.toString('base64'));
      /* where the biggest canvas sits: a stage that moves or resizes while playing is a layout jump */
      const box = await page.evaluate(() => { const c = [...document.querySelectorAll('canvas')].filter((e) => e.offsetParent !== null)
        .sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0]; if (!c) return null; const r = c.getBoundingClientRect(); return [Math.round(r.top + scrollY), Math.round(r.height)]; }).catch(() => null);
      if (box) { m.top = box[0]; m.h = box[1]; }
      F.push(m); jpgs.push(b);
      if (m.chg > 0.002) { moved = true; still = 0; } else if (++still >= 3 * FPS && (moved || i > 3 * FPS)) break;
    }
    const flags = analyse(F, FPS);
    runs.push({ label, frames: F.length, seconds: +(F.length / FPS).toFixed(1), flags, frames_data: F.map((f) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, +(+v).toFixed(4)]))) });
    return { flags, jpgs };
  };
  /* film strips: the frames around each flag, in one picture made in the measuring page */
  const strip = async (label, flags, jpgs) => {
    for (const fl of flags) {
      const idx = [-6, -3, -1, 0, 1, 3].map((k) => fl.frame + k).filter((k) => k >= 0 && k < jpgs.length && jpgs[k]);
      if (!idx.length) continue;
      const png = await mp.evaluate(async (urls) => {
        const ims = await Promise.all(urls.map((u) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = u; })));
        const w = 320, h = Math.round(320 * ims[0].height / ims[0].width), c = document.createElement('canvas'); c.width = w * ims.length; c.height = h;
        const g = c.getContext('2d'); ims.forEach((im, k) => g.drawImage(im, k * w, 0, w, h)); return c.toDataURL('image/png');
      }, idx.map((k) => 'data:image/jpeg;base64,' + jpgs[k].toString('base64')));
      const f = `${String(runs.length).padStart(2, '0')}-${label.replace(/[^a-z0-9]+/gi, '-').toLowerCase().slice(0, 30)}-${fl.kind}-${fl.t}s.png`;
      fs.writeFileSync(path.join(dir, f), Buffer.from(png.split(',')[1], 'base64')); fl.strip = f;
    }
  };
  try {
    /* like a student: press Play (Release, Start...) if the page shows one, and watch */
    let p = await playBtn(); await step(100);
    let r = await play('opening' + (p ? ', ' + p : ''));
    if (r) await strip(runs[runs.length - 1].label, r.flags, r.jpgs);
    const presets = await page.evaluate((skip) => {
      const vis = (e) => e.offsetParent !== null && !e.disabled;
      return [...document.querySelectorAll('.chips button, button.chip, [role=tab], .presets button, .setups button, [data-preset], [data-setup]')].filter(vis)
        .filter((b) => !b.closest('header, nav, dialog, .vd-prefs, .vd-tools') && !new RegExp(skip, 'i').test((b.textContent || '').trim()))
        .map((b) => (b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30));
    }, SKIP.source);
    for (const label of [...new Set(presets)].slice(0, MAXSET)) {
      if (Date.now() - t0 > CAP * 60e3) break;
      await page.evaluate((label) => {
        const b = [...document.querySelectorAll('.chips button, button.chip, [role=tab], .presets button, .setups button, [data-preset], [data-setup]')]
          .find((e) => e.offsetParent !== null && !e.disabled && !e.closest('header, nav, dialog, .vd-prefs, .vd-tools') && (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) === label);
        if (b) b.click();
      }, label).catch(() => {});
      await step(300);
      /* then Play, if the setup left the demo paused */
      p = await playBtn(); await step(100);
      const rr = await play('setup ' + label + (p ? ', ' + p : ''));
      if (rr) await strip(runs[runs.length - 1].label, rr.flags, rr.jpgs);
    }
  } catch (e) { errs.push('run stopped: ' + e.message.split('\n')[0]); }
  const nflags = runs.reduce((s, r) => s + r.flags.length, 0);
  fs.writeFileSync(path.join(dir, 'motion.json'), JSON.stringify({ demo: name, fps: FPS, seconds: Math.round((Date.now() - t0) / 1000), errors: errs,
    flags: runs.flatMap((r) => r.flags.map((f) => ({ run: r.label, ...f }))), runs }, null, 0));
  await ctx.close().catch(() => {});
  return { d: name, runs, nflags, s: Math.round((Date.now() - t0) / 1000), errs };
}

(async () => {
  if (REAN) {
    for (const d of fs.readdirSync(REAN).sort()) {
      const f = path.join(REAN, d, 'motion.json'); if (!fs.existsSync(f)) continue;
      const j = JSON.parse(fs.readFileSync(f, 'utf8')), flags = j.runs.flatMap((r) => analyse(r.frames_data, j.fps).map((x) => ({ run: r.label, ...x })));
      console.log(`${d.padEnd(30)}${flags.length ? flags.length + ' flag(s)' : 'smooth'}${j.errors.length ? ', errors: ' + j.errors.slice(0, 2).join('; ') : ''}`);
      for (const x of flags) console.log(`    ${x.kind.padEnd(6)} ${x.run} at ${x.t} s: ${x.why}${x.count > 1 ? ` (×${x.count})` : ''}`);
    }
    return;
  }
  fs.mkdirSync(OUT, { recursive: true });
  const { s, base } = await serve();
  const queue = demos.slice(); let any = 0;
  await Promise.all(Array.from({ length: Math.min(JOBS, demos.length) }, async () => {
    let browser = await chromium.launch(), mp = await browser.newPage(); await mp.setContent(MEASURE_PAGE);
    while (queue.length) {
      const d = queue.shift();
      if (!browser.isConnected()) { browser = await chromium.launch(); mp = await browser.newPage(); await mp.setContent(MEASURE_PAGE); }
      const r = await runDemo(browser, mp, base, d).catch((e) => ({ d, runs: [], nflags: 0, s: 0, errs: [e.message.split('\n')[0]] }));
      if (r.nflags) any++;
      const lines = r.runs.flatMap((x) => x.flags.map((f) => `    ${f.kind.padEnd(6)} ${x.label} at ${f.t} s: ${f.why}${f.count > 1 ? ` (×${f.count})` : ''}`));
      console.log(`${r.d.padEnd(30)}${r.runs.length} runs, ${r.nflags ? r.nflags + ' flag(s)' : 'smooth'}, ${r.s} s${r.errs.length ? ', errors: ' + r.errs.slice(0, 3).join('; ') : ''}`);
      if (lines.length) console.log(lines.join('\n'));
    }
    await browser.close();
  }));
  s.close();
  console.log('Details and film strips in ' + OUT);
  process.exit(STRICT && any ? 1 : 0);
})();
