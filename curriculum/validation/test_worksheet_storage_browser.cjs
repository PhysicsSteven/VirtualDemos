'use strict';
/* Student work in worksheets is never lost or mixed (GPT VE7-VE9 worksheet audit, 2026-12-29): one browser case for each loss path
   it found, and a control that work saved by the version before these fixes still opens.
   Needs the built site (bash tools/cloud/setup.sh --site; source ~/.vd-env), then: node curriculum/validation/test_worksheet_storage_browser.cjs
   VD_SITE_URL overrides the address (default http://127.0.0.1:8765/VirtualDemos). Uses playwright with chromium; synthetic data only.
   E01 a reading taken while the worksheet cannot save stays waiting, E02 opening a file replaces the page exactly,
   E03 two tabs keep each other's changes, E04 Clear my answers also clears waiting readings, E05 the demo keeps 20 waiting
   series and refuses (CSV fallback) rather than drop one, E06 a series that moves to another table leaves no stale copy,
   E08 extension items and one number a row do not make a sheet ready, E09 an interval needs both ends, E13 a demo opened from a
   hand filled worksheet does not claim to send to it, E14 readings from the wrong setup are not offered for the table. */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const playwright = require('playwright');
const routes = require('../../tools/cloud/vendor-routes.cjs');
const BASE = (process.env.VD_SITE_URL || 'http://127.0.0.1:8765/VirtualDemos').replace(/\/$/, '');
const WS = (slug) => `${BASE}/curriculum/labs/students/${slug}.html`;
const FIX = path.join(__dirname, 'fixtures');
let pass = 0, fail = 0;
const results = [];

/* a handoff as a demo writes it (VD.handoff in demos/lib/vd.js) */
const hand = (demo, series, sent, columns, rows, meta) => ({ demo, series, sent, columns, rows, meta: meta || {}, csv: columns.join(',') + '\n', csvName: 'x.csv' });
const gas = (series, sent, gasName, T) => hand('heat-capacity', series, sent, ['row', 'gas', 'n_mol', 'piston', 'Q_J', 'T_C', 'V_L', 'P_kPa'], [['1', gasName, '1', 'locked', '100', String(T), '22.4', '101.3']]);

async function newCtx(browser, init) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await routes(ctx);
  /* the fault switch for E01: while window.__fault is set, writing the worksheet's own record throws as a full disk does */
  await ctx.addInitScript(() => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { if (window.__fault && /^vd-worksheet:/.test(k)) { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; } return set.call(this, k, v); };
  });
  if (init) await ctx.addInitScript(init);
  return ctx;
}
async function open(ctx, slug) {
  const p = await ctx.newPage(), errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('dialog', (d) => d.accept());
  await p.goto(WS(slug));
  await p.waitForSelector('.ws-panel .ws-status');
  await p.waitForTimeout(300);
  p.errors = errors;
  return p;
}
const store = (p, k) => p.evaluate((k) => localStorage.getItem(k), k);
const setStore = (p, k, v) => p.evaluate(([k, v]) => (v == null ? localStorage.removeItem(k) : localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v))), [k, v]);
const cells = (p) => p.evaluate(() => [...document.querySelectorAll('table.ws-table input.ws-f')].map((f) => f.value));
const answers = (p) => p.evaluate(() => [...document.querySelectorAll('.ws-answer .ws-f')].map((f) => f.value));
const type = async (p, sel, i, v) => { await p.evaluate(([sel, i, v]) => { const f = document.querySelectorAll(sel)[i]; f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }, [sel, i, v]); };
const CELL = 'table.ws-table input.ws-f', ANS = '.ws-answer .ws-f';
const settle = (p) => p.waitForTimeout(450);
const click = (p, text) => p.evaluate((t) => { const b = [...document.querySelectorAll('.ws-hand button')].find((x) => x.textContent === t); if (!b) throw new Error('no button ' + t); b.click(); }, text);
const handButtons = (p) => p.evaluate(() => [...document.querySelectorAll('.ws-hand button')].map((b) => b.textContent));
const status = (p) => p.evaluate(() => document.querySelector('.ws-panel .ws-status').textContent);
async function openFile(p, json) {
  const f = path.join('/tmp', 'ws-open-' + Date.now() + '.json');
  fs.writeFileSync(f, typeof json === 'string' ? json : JSON.stringify(json));
  await p.setInputFiles('.ws-panel input[type=file]', f);
  await p.waitForTimeout(400);
}
async function saveFile(p) {
  const [dl] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => [...document.querySelectorAll('.ws-panel .ws-btn')].find((b) => b.textContent === 'Save to a file').click())]);
  return JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
}

async function test(name, fn, browser) {
  try { await fn(browser); pass++; results.push('PASS ' + name); console.log('PASS', name); }
  catch (e) { fail++; results.push('FAIL ' + name + ': ' + e.message); console.log('FAIL', name, '\n  ', e.message.split('\n')[0]); }
}

const SLUG_GAS = 'heat-capacities-of-gases';
const cases = {
  async E01_takenWhileSaveFails(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, SLUG_GAS);
    const older = gas('1', '2026-12-29T10:00:00.000Z', 'Argon', 21), newer = gas('2', '2026-12-29T10:05:00.000Z', 'Nitrogen', 22);
    await setStore(p, 'vd-handoff-waiting:' + SLUG_GAS, [older]); await setStore(p, 'vd-handoff:' + SLUG_GAS, newer);
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    await p.evaluate(() => { window.__fault = true; });
    const btns = await handButtons(p);
    /* the earlier run: the first Put button (oldest first, GPT VL-08) */
    await p.evaluate(() => [...document.querySelectorAll('.ws-hand button')].filter((b) => /Put these readings|Update my table/.test(b.textContent))[0].click());
    await settle(p);
    const st = await status(p);
    assert.ok((await cells(p)).some((v) => /Argon/.test(v)), 'the earlier readings show in the table');
    assert.match(st, /not saved|could not/i, 'the status says the table was not saved: ' + st);
    assert.ok(await store(p, 'vd-handoff-waiting:' + SLUG_GAS), 'the earlier run is still waiting after the failed save');
    assert.ok(/Argon/.test(await store(p, 'vd-handoff-waiting:' + SLUG_GAS)), 'the waiting list still holds the Argon run');
    /* storage comes back: take it again, one copy, and both runs survive a reload */
    await p.evaluate(() => { window.__fault = false; });
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    const b2 = await handButtons(p);
    assert.equal(b2.filter((t) => /Put these readings|Update my table/.test(t)).length, 2, 'both runs are offered again: ' + b2.join(' / '));
    await p.evaluate(() => [...document.querySelectorAll('.ws-hand button')].filter((b) => /Put these readings|Update my table/.test(b.textContent))[0].click());
    await settle(p);
    await p.evaluate(() => [...document.querySelectorAll('.ws-hand button')].filter((b) => /Put these readings|Update my table/.test(b.textContent))[0].click());
    await settle(p); await p.reload(); await settle(p);
    const all = (await cells(p)).join('|');
    assert.equal((all.match(/Argon/g) || []).length, 1, 'one Argon copy'); assert.equal((all.match(/Nitrogen/g) || []).length, 1, 'one Nitrogen copy');
    assert.equal(await store(p, 'vd-handoff-waiting:' + SLUG_GAS), null, 'nothing left waiting');
    assert.deepEqual(p.errors, []); await ctx.close();
    return btns;
  },
  async E01_freshWhileSaveFails(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, SLUG_GAS);
    await setStore(p, 'vd-handoff:' + SLUG_GAS, gas('3', '2026-12-29T11:00:00.000Z', 'Helium', 23));
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    await p.evaluate(() => { window.__fault = true; });
    await click(p, 'Put these readings in my table'); await settle(p);
    assert.match(await status(p), /not saved|could not/i, 'warning stays on screen');
    await p.evaluate(() => { window.__fault = false; }); await p.reload(); await settle(p);
    assert.ok((await handButtons(p)).includes('Put these readings in my table'), 'the run is offered again after the reload');
    assert.deepEqual(p.errors, []); await ctx.close();
  },
  async E01_openFileWhileSaveFails(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, 'pendulum');
    await type(p, ANS, 0, 'kept'); await settle(p);
    const S = await saveFile(p);
    await p.evaluate(() => { window.__fault = true; });
    await openFile(p, S);
    assert.match(await status(p), /not saved|could not/i, 'opening a file says when it could not be saved: ' + await status(p));
    await ctx.close();
  },
  async E02_openReplacesExactly(browser) {
    for (const slug of ['pendulum', SLUG_GAS]) {
      const ctx = await newCtx(browser), p = await open(ctx, slug);
      /* the first three editable cells that are empty on a fresh page */
      const idx = await p.evaluate((sel) => [...document.querySelectorAll(sel)].map((f, i) => (f.value ? -1 : i)).filter((i) => i >= 0).slice(0, 3), CELL);
      await type(p, CELL, idx[0], '3.14'); await type(p, ANS, 0, 'Response from the file'); await type(p, '.ws-who .ws-f', 0, 'Earlier Name'); await settle(p);
      const S = await saveFile(p);
      await type(p, CELL, idx[0], '77'); await type(p, CELL, idx[1], '829.7'); await type(p, CELL, idx[2], '=3+7');
      await type(p, ANS, 1, 'Typed after the save'); await type(p, '.ws-who .ws-f', 0, 'Later Name'); await settle(p);
      await openFile(p, S); await p.reload(); await settle(p);
      const c = await cells(p), a = await answers(p);
      assert.deepEqual([c[idx[0]], c[idx[1]], c[idx[2]]], ['3.14', '', ''], slug + ': cells match the file, blanks included');
      assert.equal(a[0], 'Response from the file'); assert.equal(a[1], '', slug + ': an answer typed after the save is gone');
      assert.equal(await p.evaluate(() => document.querySelector('.ws-who .ws-f').value), 'Earlier Name');
      assert.deepEqual(p.errors, []); await ctx.close();
    }
  },
  async E02_badFileLeavesWork(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, 'pendulum');
    await type(p, ANS, 0, 'mine'); await settle(p);
    await openFile(p, '{ not json'); await openFile(p, { hello: 1 });
    assert.equal((await answers(p))[0], 'mine'); await ctx.close();
  },
  async E03_twoTabs(browser) {
    const ctx = await newCtx(browser), a = await open(ctx, 'pendulum'), b = await open(ctx, 'pendulum');
    await type(a, ANS, 0, 'Response A'); await settle(a);
    await type(b, CELL, 1, '111'); await settle(b); await settle(a);
    let S = JSON.parse(await store(a, 'vd-worksheet:pendulum'));
    assert.equal(Object.values(S.answers).map((x) => x.text).join('|'), 'Response A', 'answer from tab A survives the save in tab B');
    assert.equal(S.tables[0].runs[0].rows[0][1], '111', 'cell from tab B saved');
    /* both tabs now show both changes */
    assert.equal((await answers(b))[0], 'Response A', 'tab B shows tab A\'s answer');
    assert.equal((await cells(a))[1], '111', 'tab A shows tab B\'s cell');
    /* typing in both at once, in different fields */
    await type(a, ANS, 2, 'A2'); await type(b, ANS, 3, 'B3'); await settle(a); await settle(b); await settle(a);
    S = JSON.parse(await store(a, 'vd-worksheet:pendulum'));
    const t = Object.values(S.answers).map((x) => x.text);
    assert.ok(t.includes('A2') && t.includes('B3') && t.includes('Response A'), 'both edits kept: ' + t.join('|'));
    /* the same field in both: the later save wins and the other tab is told */
    await type(a, ANS, 4, 'from A'); await type(b, ANS, 4, 'from B'); await settle(a); await settle(b); await settle(a);
    const last = Object.values(JSON.parse(await store(a, 'vd-worksheet:pendulum')).answers).map((x) => x.text);
    assert.ok(last.includes('from A') || last.includes('from B'), 'one version of the same answer is kept');
    assert.ok(t.includes('Response A'));
    await b.reload(); await settle(b);
    assert.equal((await answers(b))[0], 'Response A');
    assert.deepEqual(a.errors.concat(b.errors), []); await ctx.close();
  },
  async E03_sameInstantSaves(browser) {
    /* two windows save at the same moment, each before it can see the other's write (storage reaches other windows a little
       later): B's record is made from the same parent as A's and lacks A's answer; A must keep its answer and take B's */
    const ctx = await newCtx(browser), a = await open(ctx, 'pendulum'), b = await open(ctx, 'pendulum');
    await type(a, ANS, 0, 'first'); await settle(a); await settle(b);
    const r0 = await store(a, 'vd-worksheet:pendulum');
    await type(a, ANS, 1, 'A only'); await settle(a);
    await b.evaluate((r0) => { const S = JSON.parse(r0), p = S.rev; const k = Object.keys(S.answers)[0].replace(/\d+$/, '3'); S.answers[k] = { q: '', text: 'B only' };
      S.rev = 'Bconcurrent'; S.parent = p; S.saved = new Date().toISOString(); localStorage.setItem('vd-worksheet:pendulum', JSON.stringify(S)); }, r0);
    await settle(a); await settle(a);
    const t = Object.values(JSON.parse(await store(a, 'vd-worksheet:pendulum')).answers).map((x) => x.text);
    assert.ok(t.includes('A only') && t.includes('B only') && t.includes('first'), 'both windows\' answers kept: ' + t.join('|'));
    await ctx.close();
  },
  async E04_clearAlsoClearsWaiting(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, SLUG_GAS);
    await setStore(p, 'vd-handoff-waiting:' + SLUG_GAS, [gas('1', '2026-12-29T10:00:00.000Z', 'Argon', 21)]);
    await setStore(p, 'vd-handoff:' + SLUG_GAS, gas('2', '2026-12-29T10:05:00.000Z', 'Nitrogen', 22));
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    await click(p, 'Put these readings in my table'); await settle(p);
    let msg = '';
    p.removeAllListeners('dialog'); p.on('dialog', (d) => { msg += d.message(); d.accept(); });
    await p.evaluate(() => [...document.querySelectorAll('.ws-panel .ws-btn')].find((b) => b.textContent === 'Clear my answers').click());
    await settle(p); await p.reload(); await settle(p);
    assert.match(msg, /waiting|demo/i, 'the confirmation says readings from the demo go too: ' + msg);
    assert.equal(await store(p, 'vd-handoff:' + SLUG_GAS), null, 'latest handoff gone');
    assert.equal(await store(p, 'vd-handoff-waiting:' + SLUG_GAS), null, 'waiting list gone');
    assert.equal(await p.evaluate(() => document.querySelector('.ws-hand').hidden), true, 'nothing offered to the next person');
    await ctx.close();
  },
  async E05_demoQueueKeepsTwenty(browser) {
    /* VD.handoff itself, on a demo page: 22 distinct series in a row, none taken; then a same-series resend */
    const ctx = await newCtx(browser), p = await ctx.newPage();
    await p.goto(`${BASE}/demos/gas-heat-capacity.html`); await p.waitForFunction(() => window.VD && VD.handoff);
    const r = await p.evaluate((slug) => {
      localStorage.clear();
      const out = [];
      for (let i = 1; i <= 22; i++) {
        try { VD.handoff('vd-handoff:' + slug, JSON.stringify({ demo: 'heat-capacity', series: i, sent: 't' + i, columns: ['row'], rows: [['1']] })); out.push('ok'); }
        catch (e) { out.push('threw'); }
      }
      const w = JSON.parse(localStorage.getItem('vd-handoff-waiting:' + slug) || '[]'), cur = JSON.parse(localStorage.getItem('vd-handoff:' + slug));
      return { out, waiting: w.map((x) => x.series), current: cur.series };
    }, SLUG_GAS);
    assert.deepEqual(r.out.slice(0, 21), Array(21).fill('ok'), 'the first 21 sends are kept (20 waiting + current)');
    assert.equal(r.out[21], 'threw', 'the 22nd send throws, so the demo saves it as a CSV file instead of dropping series 1');
    assert.equal(r.waiting.length, 20); assert.equal(r.waiting[0], 1, 'series 1 is still waiting'); assert.equal(r.current, 21);
    await ctx.close();
  },
  async E06_seriesMovesTable(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, 'atwood');
    const cols = ['row', 'm_kg', 'm2_kg', 't_gate_s', 'a_m_per_s2'];
    await setStore(p, 'vd-handoff:atwood', hand('forces', '42', '2026-12-29T12:00:00.000Z', cols, [['1', '1', '2', '1.1', '3.27']]));
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])'); await click(p, 'Put these readings in my table'); await settle(p);
    const five = [[1, 2], [2, 3], [4, 5], [6, 7], [9, 10]].map(([a, b], i) => [String(i + 1), String(a), String(b), '1.2', String(9.81 / (a + b))]);
    await setStore(p, 'vd-handoff:atwood', hand('forces', '42', '2026-12-29T12:05:00.000Z', cols, five));
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    const b = await handButtons(p);
    await p.evaluate(() => document.querySelector('.ws-hand .ws-main').click()); await settle(p); await p.reload(); await settle(p);
    const S = JSON.parse(await store(p, 'vd-worksheet:atwood'));
    const where = S.tables.map((T, ti) => T.runs.filter((R) => R.source === 'forces:42').length);
    assert.equal(where[1], 1, 'a copy in the second table: ' + JSON.stringify(where) + ' buttons ' + b.join('/'));
    assert.equal(where.reduce((x, y) => x + y, 0), 1, 'and only that one: ' + JSON.stringify(where));
    assert.ok(!S.tables[0].runs[0].rows.some((r) => r[1] === '1' && r[2] === '2'), 'the stale row left Table 1');
    await ctx.close();
  },
  async E13_noReceiverNoPromise(browser) {
    const ctx = await newCtx(browser), p = await ctx.newPage();
    await p.goto(`${BASE}/demos/springs.html?ws=springs-series-parallel`); await p.waitForFunction(() => window.VD && VD.ws);
    assert.equal(await p.evaluate(() => VD.ws('springs')), 'springs', 'a hand filled worksheet is not the export target');
    await p.goto(`${BASE}/demos/springs.html?ws=springs-driven`); await p.waitForFunction(() => window.VD && VD.ws);
    assert.equal(await p.evaluate(() => VD.ws('springs')), 'springs-driven', 'a worksheet with a receiver still is');
    await ctx.close();
  },
  async E14_wrongSetup(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, 'mp-charged-particles');
    /* a Beam in water export: no material column */
    await setStore(p, 'vd-handoff:mp-charged-particles', hand('charged-particles', '1', '2026-12-29T13:00:00.000Z', ['row', 'particle', 'E_MeV', 'range_cm'], [['1', 'Proton', '150', '15.8']]));
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    const b = await handButtons(p), txt = await p.evaluate(() => document.querySelector('.ws-hand').textContent);
    assert.ok(!b.includes('Put these readings in my table'), 'not offered for the table: ' + b.join(' / '));
    assert.ok(b.includes('Download them as CSV'), 'still downloadable');
    assert.match(txt, /setup|material/i, 'says what is missing: ' + txt);
    await ctx.close();
  },
  async VL02_validSetupsAccepted(browser) {
    /* real exports from three setups whose rows rightly lack a column of another setup the same map serves (GPT VL-02,
       2026-12-29): Hall rows (no orbit timer), the plank (no sign cable), Gauss's Law flux with the prediction hidden */
    const runs = [
      ['magnetic-force-hall', 'magnetic-force.html', async (d) => { await d.click('[data-p="hall"]'); await d.waitForTimeout(600); await d.click('#play'); await d.waitForTimeout(1500); await d.click('#capture'); await d.waitForTimeout(150); await d.click('#expCsv'); }],
      ['static-equilibrium', 'equilibrium.html', async (d) => { await d.click('#presets button[data-p="plank"]'); await d.waitForTimeout(300); await d.click('.vd-readings .vd-rec'); await d.waitForTimeout(150); await d.click('.vd-readings .vd-export'); }],
      ['gauss-law', 'gauss-law.html', async (d) => { await d.click('[data-m="flux"]'); await d.click('[data-p="inside"]'); await d.waitForTimeout(400);
        if (await d.evaluate(() => document.getElementById('tPred').checked)) await d.click('#tPred');
        await d.evaluate(() => __gl.computeNum()); await d.waitForTimeout(150); await d.click('#capture'); await d.waitForTimeout(150); await d.click('#expTab'); }],
    ];
    for (const [slug, demo, act] of runs) {
      const ctx = await newCtx(browser), d = await ctx.newPage();
      await d.goto(`${BASE}/demos/${demo}?ws=${slug}`); await d.waitForTimeout(800);
      await d.evaluate(() => document.querySelectorAll('details').forEach((x) => { x.open = true; }));
      await act(d); await d.waitForTimeout(300);
      assert.ok(await store(d, 'vd-handoff:' + slug), slug + ': the demo exported');
      const p = await open(ctx, slug); await p.waitForSelector('.ws-hand:not([hidden])');
      const b = await handButtons(p);
      assert.ok(b.includes('Put these readings in my table'), slug + ': offered normally, got ' + b.join(' / '));
      await click(p, 'Put these readings in my table'); await settle(p);
      assert.ok((await cells(p)).filter(Boolean).length > 1, slug + ': rows went in');
      assert.ok(!(await cells(p)).some((v) => /undefined|NaN/.test(v)), slug + ': no undefined cells');
      await ctx.close();
    }
  },
  async VL08_oldestFirst(browser) {
    /* three series waiting, sent in the same minute: taking the top offer each time fills the copies in the order taken */
    const ctx = await newCtx(browser), p = await open(ctx, SLUG_GAS);
    const g = ['Argon', 'Nitrogen', 'Helium'].map((n, k) => gas(String(k + 1), '2026-12-29T10:00:0' + (2 * k) + '.000Z', n, 20 + k));
    await setStore(p, 'vd-handoff-waiting:' + SLUG_GAS, g.slice(0, 2)); await setStore(p, 'vd-handoff:' + SLUG_GAS, g[2]);
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    const shown = await p.evaluate(() => document.querySelector('.ws-hand').textContent);
    assert.ok(/:00:00/.test(shown) && /:00:02/.test(shown), 'times show seconds: ' + shown);
    for (let k = 0; k < 3; k++) {
      await p.evaluate(() => [...document.querySelectorAll('.ws-hand button')].find((b) => /Put these readings|Update my table/.test(b.textContent)).click());
      await settle(p);
    }
    await p.reload(); await settle(p);
    const order = (await cells(p)).map((v) => (v.match(/^(Argon|Nitrogen|Helium)\b/) || [])[1]).filter(Boolean);
    assert.deepEqual(order, ['Argon', 'Nitrogen', 'Helium'], 'copies in the order the series were taken');
    assert.deepEqual(p.errors, []); await ctx.close();
  },
  async VS02_referenceTableNotWork(browser) {
    /* Room Acoustics: every box and editable cell filled; the published coefficient table has nothing to fill in */
    const ctx = await newCtx(browser), p = await open(ctx, 'room-acoustics');
    await p.evaluate(([CELL, ANS]) => { document.querySelectorAll(CELL + ', ' + ANS).forEach((f) => { f.value = f.closest('table') ? '1' : 'x'; f.dispatchEvent(new Event('input', { bubbles: true })); }); }, [CELL, ANS]);
    await settle(p);
    const t = await p.evaluate(() => document.querySelector('.ws-progress').textContent);
    assert.match(t, /Every box filled in/, 'reaches the end: ' + t.slice(0, 300));
    await ctx.close();
  },
  async VS03_saveWarnsWaiting(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, SLUG_GAS);
    await setStore(p, 'vd-handoff:' + SLUG_GAS, gas('1', '2026-12-29T10:00:00.000Z', 'Argon', 21));
    await p.reload(); await p.waitForSelector('.ws-hand:not([hidden])');
    let msg = ''; p.removeAllListeners('dialog'); p.on('dialog', (d) => { msg = d.message(); d.dismiss(); });
    let got = false; p.on('download', () => { got = true; });
    await p.evaluate(() => [...document.querySelectorAll('.ws-panel .ws-btn')].find((b) => b.textContent === 'Save to a file').click());
    await settle(p);
    assert.match(msg, /waiting/, 'asks first: ' + msg); assert.equal(got, false, 'Cancel makes no file');
    p.removeAllListeners('dialog'); p.on('dialog', (d) => d.accept());
    await click(p, 'Put these readings in my table'); await settle(p);
    msg = ''; p.on('dialog', (d) => { msg = d.message(); });
    const S = await saveFile(p);
    assert.equal(msg, '', 'no question once nothing waits');
    assert.ok(JSON.stringify(S.tables).includes('Argon'), 'the file holds the readings');
    await ctx.close();
  },
  async VS05_hollowFileRefused(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, SLUG_GAS);
    await type(p, ANS, 0, 'mine'); await settle(p);
    await openFile(p, { worksheet: SLUG_GAS, title: 'Heat' });
    assert.equal((await answers(p))[0], 'mine', 'a file with only the name leaves the page as it was');
    await openFile(p, { worksheet: SLUG_GAS, title: 'Heat', version: 1, student: { name: 'B' }, tables: [], answers: {} });
    assert.equal((await answers(p))[0], '', 'a real blank save still opens');
    await ctx.close();
  },
  async VS04_eyeCameraOneMode(browser) {
    const ctx = await newCtx(browser), p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(BASE + '/demos/the-eye.html?ws=camera'); await p.waitForTimeout(1200);
    await p.evaluate(() => document.querySelector('.vd-readings .vd-rec').click()); await p.waitForTimeout(150);
    await p.evaluate(() => document.querySelector('#modeSeg [data-m="camera"]').click()); await p.waitForTimeout(150);
    await p.evaluate(() => document.querySelector('.vd-readings .vd-rec').click()); await p.waitForTimeout(150);
    const r = await p.evaluate(() => [document.querySelectorAll('.vd-readings tbody .vd-del').length, document.querySelector('.vd-readings .status').textContent]);
    assert.equal(r[0], 1, 'the Camera reading is not added to the Eye set'); assert.match(r[1], /Export to worksheet, then Clear/);
    await p.evaluate(() => { window.confirm = () => true; document.querySelector('.vd-readings .vd-clear').click(); }); await p.waitForTimeout(150);
    await p.evaluate(() => document.querySelector('.vd-readings .vd-rec').click()); await p.waitForTimeout(150);
    assert.equal(await p.evaluate(() => document.querySelectorAll('.vd-readings tbody .vd-del').length), 1, 'after Clear the Camera records');
    assert.deepEqual(errs, []); await ctx.close();
  },
  async E08_progress(browser) {
    /* extension items left blank do not hold back the count; one number a printed row is not "ready" */
    const ctx = await newCtx(browser), p = await open(ctx, 'nerve-signals');
    const r = await p.evaluate(() => {
      const set = (f, v) => { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); };
      document.querySelectorAll('.ws-answer .ws-f').forEach((f) => { const li = f.closest('li'); if (!(li && /^\s*Extension\b/.test(li.textContent))) set(f, 'x'); });
      document.querySelectorAll('table.ws-table tbody tr').forEach((tr) => tr.querySelectorAll('input.ws-f').forEach((f) => set(f, '1')));
      return document.querySelector('.ws-progress-n').textContent;
    });
    const [d, m] = r.match(/(\d+) of (\d+)/).slice(1).map(Number);
    assert.equal(d, m, 'core answered and all rows filled counts as complete: ' + r);
    await ctx.close();
    const c2 = await newCtx(browser), q = await open(c2, SLUG_GAS);
    const r2 = await q.evaluate(() => {
      const set = (f, v) => { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); };
      document.querySelectorAll('.ws-answer .ws-f').forEach((f) => set(f, 'x'));
      document.querySelectorAll('table.ws-table tbody tr').forEach((tr) => { const f = tr.querySelector('input.ws-f'); if (f) set(f, '1'); });
      return document.querySelector('.ws-handin').textContent;
    });
    assert.doesNotMatch(r2, /✓/, 'one mark a row is not ready to hand in: ' + r2);
    await c2.close();
  },
  async E09_intervalNeedsBothEnds(browser) {
    const ctx = await newCtx(browser), p = await open(ctx, 'g-statistics');
    const ok = await p.evaluate(() => {
      const set = (f, v) => { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); };
      const T = document.querySelectorAll('table.ws-table')[1];
      const tr = [...T.querySelectorAll('tbody tr')].find((x) => /^\s*A\s*$/.test(x.cells[0].textContent) || (x.cells[0].querySelector('input') || {}).value === 'A');
      if (!tr) return 'no row A';
      const cell = (i) => tr.cells[i].querySelector('input.ws-f');
      if (cell(0)) set(cell(0), 'A');
      set(cell(2), '100'); set(cell(3), '2.0082'); set(cell(4), '0.067889');
      return 'ok';
    });
    assert.equal(ok, 'ok');
    const box = await p.evaluate(() => [...document.querySelectorAll('.ws-answer .ws-f')].findIndex((f) => /Analysis 2$/.test(f.getAttribute('aria-label'))));
    const say = async (v) => { await type(p, ANS, box, v); await p.waitForTimeout(150); return p.evaluate((i) => { const b = document.querySelectorAll('.ws-answer')[i]; let n = b.nextElementSibling; while (n && !n.classList.contains('ws-check')) n = n.nextElementSibling; return n ? n.textContent : ''; }, box); };
    assert.match(await say('1.9947 and 2.0217'), /Agrees/);
    assert.doesNotMatch(await say('2'), /Agrees/, 'a single 2 is not both ends');
    assert.doesNotMatch(await say('2.0 to 2.0'), /Agrees/, 'too coarse to tell the ends apart');
    assert.match(await say('1.9947 and 7.0000'), /1 of the 2/, 'partial feedback');
    assert.match(await say('5.0000 and 7.0000'), /no number/);
    await ctx.close();
  },
  async compat_oldSavesOpen(browser) {
    /* records written by worksheet.js before the 2026-12-29 fixes (fixtures/ws-saved-2026-12-28-*.json): from storage and from a file */
    const files = fs.readdirSync(FIX).filter((f) => /^ws-saved-2026-12-28-.*\.json$/.test(f));
    assert.ok(files.length >= 3, 'fixtures present');
    for (const f of files) {
      const S = JSON.parse(fs.readFileSync(path.join(FIX, f), 'utf8')), slug = S.worksheet;
      const want = JSON.parse(fs.readFileSync(path.join(FIX, f.replace('.json', '.screen.txt')), 'utf8'));
      const ctx = await newCtx(browser), p = await open(ctx, slug);
      await setStore(p, 'vd-worksheet:' + slug, S); await p.reload(); await settle(p);
      assert.deepEqual({ c: await cells(p), a: await answers(p) }, want, f + ' from browser storage');
      await p.evaluate((k) => localStorage.removeItem(k), 'vd-worksheet:' + slug); await p.reload(); await settle(p);
      await openFile(p, S);
      assert.deepEqual({ c: await cells(p), a: await answers(p) }, want, f + ' from a save file');
      assert.deepEqual(p.errors, []); await ctx.close();
    }
  },
};

(async () => {
  const browser = await playwright.chromium.launch({ headless: true });
  const only = process.argv.slice(2);
  for (const [name, fn] of Object.entries(cases)) if (!only.length || only.some((o) => name.startsWith(o))) await test(name, fn, browser);
  await browser.close();
  console.log(`${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
