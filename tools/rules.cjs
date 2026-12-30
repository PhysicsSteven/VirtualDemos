#!/usr/bin/env node
/* House rules as checks (Steve, 2026-11-01): the written rules in CLAUDE.md that a script can test, so they hold without anyone
   having to remember them. Fast (a few seconds), no browser, no packages. Run before every commit:

     node tools/rules.cjs                      every rule on the working tree
     node tools/rules.cjs --keys ../teachinglibrary  also look for key answers copied into this repo (needs a TeachingLibrary clone)
     node tools/rules.cjs --only hyphens,optional
     node tools/rules.cjs --list               the rules and what each one reads

   Exit 1 when anything fails. Every failure prints file:line and the text. The .githooks/pre-commit hook and the House rules
   workflow run it. To allow a real exception, add it to the ALLOW list of that rule below with the reason, never a blanket skip.

   Student facing text means what a student or TA reads on the site: the English strings harvested from every page
   (demos/lib/i18n/en/, see demos/lib/i18n.md), the worksheets (curriculum/labs/students/*.md), the teaching notes
   (notes/src/*.md) and the What's new entries (whats-new.js). Code, file names, links and math are left out. */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i < 0 ? null : args[i + 1]; };
const ONLY = opt('--only') ? new Set(opt('--only').split(',')) : null;
// --keys takes the keys folder (TeachingLibrary library/virtualdemos/, 2026-11-24) or the TeachingLibrary clone itself
const KEYS = ((k) => k && !fs.existsSync(path.join(k, 'demo-keys')) && fs.existsSync(path.join(k, 'library/virtualdemos/demo-keys')) ? path.join(k, 'library/virtualdemos') : k)(opt('--keys'));
const rel = (p) => path.relative(ROOT, p);
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' }).split('\0').filter(Boolean)
  .filter((f) => fs.existsSync(path.join(ROOT, f)));

/* ---------- student facing text, as [file, line, text] ---------- */
const DEMOS = fs.readdirSync(path.join(ROOT, 'demos')).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
const SHEETS = fs.readdirSync(path.join(ROOT, 'curriculum/labs/students')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
const SLUGS = new Set([...DEMOS, ...SHEETS]);
let CATALOGS = null;
function catalogs() {
  if (CATALOGS) return CATALOGS;
  const out = [], walk = (d) => { for (const f of fs.readdirSync(path.join(ROOT, d))) {
    const p = d + '/' + f; if (fs.statSync(path.join(ROOT, p)).isDirectory()) walk(p); else if (f.endsWith('.js')) {
      const src = read(p), lines = src.split('\n');
      let arr = null; const VDI18N = { add: (_l, _p, a) => { arr = a; } };
      try { new Function('VDI18N', src)(VDI18N); } catch (e) { out.push([p, 1, null, 'cannot read: ' + e.message]); continue; }
      for (const s of arr || []) { const i = lines.findIndex((l) => l.includes(JSON.stringify(s).slice(1, 40))); out.push([p, i + 1, String(s)]); }
    } } };
  walk('demos/lib/i18n/en');
  return (CATALOGS = out);
}
function markdown(dir) {
  const out = [];
  for (const f of fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.md'))) {
    let t = read(dir + '/' + f);
    t = t.replace(/^---\n[\s\S]*?\n---\n/, (m) => m.replace(/[^\n]/g, ''))         /* front matter */
      .replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, ' '))
      .replace(/\$\$[\s\S]*?\$\$/g, (m) => m.replace(/[^\n]/g, ' '));               /* display math, kept line count */
    t.split('\n').forEach((l, i) => out.push([dir + '/' + f, i + 1, l]));
  }
  return out;
}
function whatsNew() {
  const src = read('whats-new.js'), lines = src.split('\n'), window = {};
  const document = { readyState: 'loading', addEventListener() {} };
  new Function('window', 'document', src)(window, document);
  return window.VD_WHATS_NEW.flatMap((e) => [e.title, e.text, e.link && e.link.text].filter(Boolean)
    .map((s) => [ 'whats-new.js', lines.findIndex((l) => l.includes("'" + e.id + "'")) + 1, s ]));
}
let PROSE = null;
function prose() {
  if (PROSE) return PROSE;
  PROSE = [...catalogs(), ...markdown('curriculum/labs/students'), ...markdown('notes/src'), ...whatsNew()];
  return PROSE;
}
/* the words of a line: no tags, links, URLs, code, inline math or placeholders */
const words = (s) => s.replace(/<[^>]*>/g, ' ').replace(/\]\([^)]*\)/g, '] ').replace(/`[^`]*`/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ').replace(/\\\(.*?\\\)/g, ' ').replace(/\{#\d*\}|\{\w+\}/g, ' ')
  .replace(/\b(?:https?:\/\/)?[\w-]+(?:\.[\w-]+)*\.(?:org|com|edu|gov|io|net)\b\S*/g, ' ');

/* ---------- the rules ---------- */
const RULES = [];
const rule = (id, what, reads, run) => RULES.push({ id, what, reads, run });
/* Paused rules are listed and skipped; --only <id> still runs one. Spanish is paused (Steve 2026-12-28: new and changed demos
   need no harvest or translation for now; what is translated stays). Take an id out of PAUSED to turn its rule back on. */
const PAUSED = { harvest: 'Spanish paused (Steve 2026-12-28)', 'harvest-ws': 'Spanish paused (Steve 2026-12-28)' };

rule('liquid', 'No brace next to a percent sign, and no double brace, in any Markdown file: GitHub Pages runs Liquid on every .md, '
  + 'so {% breaks the site build and {{ }} silently disappears.', 'every tracked .md', () => {
  const bad = [];
  for (const f of tracked.filter((f) => /\.(md|markdown)$/.test(f))) read(f).split('\n').forEach((l, i) => {
    const m = l.match(/\{%|%\}|\{\{/); if (m) bad.push([f, i + 1, l.trim().slice(0, 160), 'contains ' + m[0]]);
  });
  return bad;
});

const KEY_DIRS = /(^|\/)(answers|keys?|demo-keys|lab-guides|practice-exams|ta-guides|worksheet-keys|instructors?|key-audit[\w-]*)(\/|$)/i;
rule('no-keys', 'No answer keys, TA guides or instructor guides in this public repo (they live in the private TeacherKeys). Checks '
  + 'paths and page titles; with --keys <TeacherKeys clone> also looks for any key answer copied into a public file.',
'every tracked path; titles and headings of site pages', () => {
  const bad = [];
  for (const f of tracked) {
    if (KEY_DIRS.test(f) || /instructor|answer.?key|(^|[_-])key\.(md|html|pdf)$|\.tex$/i.test(path.basename(f))) bad.push([f, 0, f, 'key or guide path']);
  }
  const site = tracked.filter((f) => /\.(md|html)$/.test(f) && /^(demos|notes|curriculum\/labs|topics)\/|^[^/]+\.html$/.test(f));
  for (const f of site) read(f).split('\n').forEach((l, i) => {
    if (/^#+ .*(instructor (key|guide)|answer key|TA guide)|<title>[^<]*(answer key|instructor|TA guide)/i.test(l)) bad.push([f, i + 1, l.trim().slice(0, 160), 'key or guide title']);
  });
  if (KEYS) {
    const answers = new Map(), dir = path.join(KEYS, 'demo-keys/answers');
    if (!fs.existsSync(dir)) bad.push([KEYS, 0, '', 'no demo-keys/answers here: is this a TeacherKeys clone?']);
    else for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
      const t = l.replace(/^\*\*Q\d+\w*\.\*\*\s*/, '').replace(/\s+/g, ' ').trim();
      if (t.length >= 120) answers.set(t.slice(0, 120), f);
    }
    for (const f of tracked.filter((f) => /\.(md|html|js|json|txt)$/.test(f))) {
      const t = read(f).replace(/\s+/g, ' ');
      for (const [a, k] of answers) if (t.includes(a)) bad.push([f, 0, a.slice(0, 100) + '…', 'copied from TeacherKeys demo-keys/answers/' + k]);
    }
  }
  return bad;
});

/* Allowed hyphenated words in student text. Not flagged at all: a part of one letter (X-ray, f-number, n-type, e-folding,
   H-alpha, U-235), every part capitalized (names and titles: Rayleigh-Jeans, Gell-Mann, OpenStax "Free-Body Diagrams"),
   file and demo names. */
const HYPHEN_ALLOW = new Set([      /* lower case; matched ignoring case */
  'yo-yo', 'yo-yos',                    /* the toy's name */
  'blu-ray',                            /* product name */
  'astronomy-engine', 'stellarium-web', 'hyg-nearby',  /* names of software and data sets, credited as published */
  'non-inertial', 'high-temperature',   /* OpenStax College Physics 2e section titles (6.4, 34.6), quoted as published */
  'goodness-of-fit',                     /* OpenStax Introductory Statistics section titles 11.2 "Goodness-of-Fit Test" and 11.7 "Lab 1: Chi-Square Goodness-of-Fit", quoted as published on openstax-statistics.html */
  'stem-and-leaf',                      /* OpenStax Introductory Statistics section title "Stem-and-Leaf Graphs (Stemplots), Line Graphs, and Bar Graphs", quoted as published */
]);
rule('hyphens', 'No hyphens in compound modifiers in student facing text ("time constant", "white dwarf", "nonrotating"). '
  + 'Exceptions: a one letter part (X-ray, f-number), capitalized names and titles, and the ALLOW list.', 'student facing text', () => {
  const bad = [];
  for (const [f, n, s, err] of prose()) {
    if (err) { bad.push([f, n, '', err]); continue; }
    for (const m of words(s).matchAll(/(?<![\w/.@#'’-])([A-Za-z]+(?:-[A-Za-z]+)+)(?![\w/@-])/g)) {
      const w = m[1], parts = w.split('-');
      if (parts.some((p) => p.length === 1) || parts.every((p) => /^[A-Z]/.test(p)) || HYPHEN_ALLOW.has(w.toLowerCase()) || SLUGS.has(w)
        || [...SLUGS].some((g) => g.includes(w))) continue;
      bad.push([f, n, s.trim().slice(0, 160), w]);
    }
  }
  return bad;
});

rule('optional', 'Nothing is "optional" (Steve, 2026-10-24): the site supplements whatever the course does, so no part, unit or '
  + 'step is labeled optional. Say what it is instead ("can be switched on", "supplementary").', 'student facing text', () =>
  prose().filter(([, , s]) => s && /\boptional/i.test(words(s))).map(([f, n, s]) => [f, n, s.trim().slice(0, 160), 'optional']));

const BRITISH = ['colour', 'colours', 'coloured', 'behaviour', 'behaviours', 'centre', 'centres', 'centred', 'metre', 'metres',
  'centimetre', 'centimetres', 'millimetre', 'millimetres', 'micrometre', 'micrometres', 'nanometre', 'nanometres', 'kilometre',
  'kilometres', 'litre', 'litres', 'favour', 'labour', 'neighbour', 'vapour', 'analyse', 'analysed', 'analysing', 'organise',
  'organised', 'realise', 'recognise', 'optimise', 'normalise', 'normalised', 'minimise', 'maximise', 'ionise', 'ionised',
  'ionising', 'polarise', 'polarised', 'magnetise', 'magnetised', 'catalogue', 'catalogues', 'grey', 'aluminium', 'sulphur', 'fibre',
  'fibres', 'modelling', 'modelled', 'labelled', 'labelling', 'travelled', 'travelling', 'cancelled', 'signalled', 'programme',
  'defence', 'licence', 'whilst', 'judgement', 'ageing', 'calibre', 'focussed', 'tonne'];
const BRITISH_RE = new RegExp('\\b(' + BRITISH.join('|') + ')\\b', 'i');
/* published titles keep their own spelling */
const TITLES = /Bright Star Catalogue|Spectrum Catalogue|ATNF Pulsar Catalogue/g;
rule('spelling', 'American spelling in student facing text (color, center, meter, labeled, catalog, analyze, ionized).',
  'student facing text', () => prose().filter(([, , s]) => s && BRITISH_RE.test(words(s).replace(TITLES, '')))
    .map(([f, n, s]) => [f, n, s.trim().slice(0, 160), words(s).replace(TITLES, '').match(BRITISH_RE)[1]]));

rule('harvest', 'Every demo has its English strings harvested (demos/lib/i18n/en/demo/<demo>.js), so it can be translated. '
  + 'A redirect page needs none.', 'demos/*.html', () => DEMOS.filter((d) => !fs.existsSync(path.join(ROOT, 'demos/lib/i18n/en/demo', d + '.js'))
    && !/http-equiv="refresh"/.test(read('demos/' + d + '.html'))).map((d) => ['demos/' + d + '.html', 0, '', 'no harvest: tools/i18n.cjs harvest ' + d]));

/* two calculus worksheets shipped 2026-11-19 with no catalog and so no Spanish; the demo rule above never saw them */
rule('harvest-ws', 'Every worksheet has its English strings harvested (demos/lib/i18n/en/ws/<slug>.js) and a Spanish catalog '
  + '(demos/lib/i18n/es/ws/<slug>.js).', 'curriculum/labs/students/*.md', () => fs.readdirSync(path.join(ROOT, 'curriculum/labs/students'))
    .filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))
    .flatMap((s) => ['en', 'es'].filter((l) => !fs.existsSync(path.join(ROOT, 'demos/lib/i18n', l, 'ws', s + '.js')))
      .map((l) => ['curriculum/labs/students/' + s + '.md', 0, '', l === 'en' ? 'no harvest: tools/i18n.cjs harvest --site $VD_SITE ws/' + s
        : 'no Spanish: tools/i18n.cjs todo es ws/' + s])));

rule('shortcuts-list', 'Every demo that handles keys in its own code has a list in demos/lib/shortcuts.js (the ? dialog, vd.js VD.help; '
  + 'an empty list when it has no keys beyond the shared ones), and every list names a demo that exists.', 'demos/*.html, demos/lib/shortcuts.js', () => {
  const src = read('demos/lib/shortcuts.js'), box = {}; new Function('window', src)(box);
  const map = box.VD_SHORTCUTS || {}, have = new Set(DEMOS), bad = [];
  for (const d of DEMOS) if (/addEventListener\(\s*['"]key(down|up)['"]|onkeydown/.test(read('demos/' + d + '.html')) && !(d in map))
    bad.push(['demos/' + d + '.html', 0, '', 'handles keys but has no list in demos/lib/shortcuts.js']);
  for (const d of Object.keys(map)) if (!have.has(d)) bad.push(['demos/lib/shortcuts.js', 0, d, 'no demo named ' + d]);
  return bad;
});

/* Beta (Steve 2026-12-28): a fast track demo is listed with a Beta tag and its "todo" list in textbook-map.json, and gets its
   What's new entry only when the tag comes off. */
rule('beta', 'A Beta demo ("status": "beta" in curriculum/textbook-map.json) has a "todo" list of what is left, and no What\'s new '
  + 'entry until the tag comes off (Steve 2026-12-28).', 'curriculum/textbook-map.json, whats-new.js', () => {
  const m = JSON.parse(read('curriculum/textbook-map.json')), bad = [];
  const box = {}; new Function('window', 'document', read('whats-new.js'))(box, { readyState: 'complete', addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; } });
  const news = box.VD_WHATS_NEW || [];
  for (const d of m.demos) {
    if (d.todo && !(Array.isArray(d.todo) && d.todo.length && d.todo.every((x) => typeof x === 'string' && x.trim())))
      bad.push(['curriculum/textbook-map.json', 0, d.demo, '"todo" must be a list of what is left; remove it when done']);
    if (d.status !== 'beta') continue;
    if (!d.todo) bad.push(['curriculum/textbook-map.json', 0, d.demo, 'Beta with no "todo" list']);
    const t = (d.title || '').toLowerCase();
    for (const e of news) if ((e.link && new RegExp('demos/' + d.demo + '\\.html').test(e.link.href || '')) || (t && (e.title || '').toLowerCase().includes(t)))
      bad.push(['whats-new.js', 0, e.id, d.demo + ' is Beta: its What\'s new entry waits until the tag comes off (docs/finish-later.md)']);
  }
  return bad;
});

const NO_VIDEO = { 'intro-stellarium-sky': 'uses Stellarium, no demo of ours to film (2026-10-30)' };
rule('howto-video', 'Every worksheet has its How this works video: demos/media/how-this-works/<slug>.mp4, or a HOWTO_VIDEO entry in '
  + 'curriculum/labs/worksheet.js naming the demo\'s video.', 'curriculum/labs/students, worksheet.js', () => {
  const m = read('curriculum/labs/worksheet.js').match(/const HOWTO_VIDEO = (\{[\s\S]*?\});/);
  const map = m ? new Function('return ' + m[1])() : {};
  const have = new Set(fs.readdirSync(path.join(ROOT, 'demos/media/how-this-works')).filter((f) => f.endsWith('.mp4')).map((f) => f.slice(0, -4)));
  return SHEETS.filter((s) => !NO_VIDEO[s] && !have.has(map[s] || s)).map((s) => ['curriculum/labs/students/' + s + '.md', 0, '', 'no video ' + (map[s] || s) + '.mp4']);
});

rule('howto-hidden', 'The hidden How this works videos (HOWTO_HIDDEN) are the same list in demos/lib/vd.js and curriculum/labs/worksheet.js, '
  + 'and each still has its recording, so it can come back.', 'demos/lib/vd.js, worksheet.js', () => {
  const get = (f) => { const m = read(f).match(/HOWTO_HIDDEN = (?:new Set\()?\(([\s\S]*?)\)\.split/); return m ? new Function('return (' + m[1] + ')')().split(' ').filter(Boolean) : null; };
  const a = get('demos/lib/vd.js'), b = get('curriculum/labs/worksheet.js'), bad = [];
  if (!a || !b) return [['demos/lib/vd.js', 0, '', 'HOWTO_HIDDEN not found']];
  if (a.slice().sort().join(' ') !== b.slice().sort().join(' ')) bad.push(['curriculum/labs/worksheet.js', 0, '', 'HOWTO_HIDDEN differs from vd.js']);
  a.forEach((n) => { if (!fs.existsSync(path.join(ROOT, 'demos/media/how-this-works', n + '.mp4'))) bad.push(['demos/lib/vd.js', 0, '', 'hidden video ' + n + '.mp4 is missing']); });
  return bad;
});

/* Constants: demos/lib/constants.js holds every physical constant the demos use. A number in demo code that is close to one of
   them but is neither that value nor that value rounded (6.674e-11 is fine for G, 1.989e30 is not for the solar mass) is a stale or
   mistyped copy. Only numbers with 4 or more significant figures are compared, on code lines (strings and comments left out);
   data tables (the files below, and lines over 1500 characters) are not constants. */
const CONST_DATA = new Set(['lib/sky-bsc.js', 'lib/sky-dist.js', 'lib/nubase.js', 'lib/photondata.js', 'lib/earth.js', 'lib/i18n.js', 'star-slice.html']);
const CONST_ALLOW = {      /* 'file literal': reason */
  'giant-planets.html 1.742e6': 'Fray and Schmitt (2009) ammonia vapor pressure fit coefficient, not the Moon radius',
  'solar-system-formation.html 1.742e6': 'Fray and Schmitt (2009) ammonia vapor pressure fit coefficient, not the Moon radius',
  'dosimetry.html 273.2': 'AAPM TG-51 writes the temperature correction with 273.2',
  'giant-planets.html 1898.13e24': 'NASA Planetary Fact Sheet value, cited on the page',
  'exoplanets.html 86.71': 'HD 209458 b inclination in degrees (Torres et al. 2008), not a rubidium mass',
  'giant-planets.html 1880': 'Titan mean density in kg/m³ (JPL), not the deuteron rest energy',
  'sun-surface.html 1874': 'the first year of the Greenwich sunspot record, not the deuteron rest energy',
  'sun-surface.html 1880': 'a year on the butterfly diagram axis, not the deuteron rest energy',
};
/* Too close to everyday numbers to compare (they stay in the file to be used): */
const CONST_SKIP = new Set(['g', 'g0', 'T0', 'Tsun', 'Ssun', 'MbolSun', 'MVsun', 'yrSid', 'yrDays', 'day', 'daySid', 'dayStel', 'sound20',
  /* 2.33 and 28.014 sit near ordinary numbers (2.3548 FWHM factor, 28.03 ns); test_exoplanets.cjs checks the demo's copies equal them */
  'muSolarH2', 'MN2u',
  /* Galaxy values with one to four significant figures (0.6, 0.315, 67.4, 229.0, 0.0134) sit near unrelated data table numbers (orbital
     angles, isotope masses, fit coefficients); test_galaxy-clusters.cjs and test_milky-way.cjs check the demos' copies equal them */
  'muICM', 'Om0', 'H0', 'vcSun', 'Zsun',
  /* Gravity values (2026-11-17) near unrelated numbers: the LIGO arm 3994.5 m near round counts (4000 steps), Ω_* = 0.0027 with two figures
     near the sRGB 0.0031308, Mercury's elements near data table values (μ of water 0.2059, 87.73 K); test_gravitational-waves.cjs,
     test_equivalence-gravity.cjs and test_early-universe.cjs check the demos' copies equal them */
  'Larm', 'OmStar', 'aMerc', 'eMerc', 'PMerc',
  /* Surface tensions, contact angles and diffusion constants from College Physics 2e Tables 11.3, 11.4 and 12.2 (2026-11-19) have one to
     three figures (0.050, 90°, 6.7e-10), so they sit near countless unrelated numbers; test_surface-tension.cjs and test_osmosis.cjs check
     the demos' copies equal them */
  'gamWater0', 'gamWater20', 'gamWater100', 'gamSoap', 'gamEthanol', 'gamGlycerin', 'gamHg', 'gamOlive', 'gamTissue', 'gamBlood',
  'gamPlasma', 'thHgGlass', 'thWaterParaffin', 'thWaterSilver', 'DH2air', 'DO2air', 'DO2water', 'DGlucose', 'DHemoglobin', 'DDNA',
  /* Iref = 1e-12 W/m² is a defined reference with one figure, so every 1e-13 to 1e-11 value matched it; rhoBlood = 1050 kg/m³ is a
     typical value with three figures, near Jupiter's mass ratio 1047.35 and a page number (1051). test_hearing.cjs and test_fluids.cjs
     check the demos' copies (2026-11-19) */
  'Iref', 'rhoBlood']);
rule('constants', 'Physical constants in demo code match demos/lib/constants.js (CODATA 2022, IAU, cited values), exactly or rounded.',
  'demos/*.html and demos/lib/*.js code', () => {
  const VDC = require(path.join(ROOT, 'demos/lib/constants.js')), T = Object.entries(VDC.table).filter(([k]) => !CONST_SKIP.has(k));
  const trunc = (v, n) => { const p = Math.pow(10, n - 1 - Math.floor(Math.log10(Math.abs(v)))); return Number((Math.trunc(v * p) / p).toPrecision(n)); };
  const sig = (s) => s.toLowerCase().replace(/e.*/, '').replace('.', '').replace(/^0+/, '').length;
  const rnd = (v, n) => Number(v.toPrecision(n));
  const bad = [], files = [...DEMOS.map((d) => 'demos/' + d + '.html'),
    ...fs.readdirSync(path.join(ROOT, 'demos/lib')).filter((f) => f.endsWith('.js') && f !== 'constants.js').map((f) => 'demos/lib/' + f)];
  for (const f of files) {
    const short = f.replace(/^demos\//, '');
    if (CONST_DATA.has(short)) continue;
    let src = read(f);
    if (f.endsWith('.html')) src = src.replace(/<script\b[^>]*\bsrc=[^>]*>\s*<\/script>/g, '').replace(/^[\s\S]*?(?=<script)|<\/script>[\s\S]*?(?=<script|$)/g, (m) => m.replace(/[^\n]/g, ' '));
    src = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:\\])\/\/.*$/gm, '$1')
      .replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g, (m) => m.replace(/[^\n]/g, ' '));
    src.split('\n').forEach((line, i) => {
      if (line.length > 1500) return;
      for (const m of line.matchAll(/(?<![\w.$])(\d+(?:\.\d+)?(?:e[-+]?\d+)?)(?![\w.])/gi)) {
        const s = m[1], x = +s, n = sig(s);
        if (!x || n < 4 || CONST_ALLOW[short + ' ' + s]) continue;
        let ok = false, near = null;
        for (const [k, [v]] of T) {
          const nv = Math.min(15, sig(String(v)));
          if (x === v || rnd(v, n) === x || trunc(v, n) === x || rnd(x, nv) === v) { ok = true; break; }
          if (Math.abs(x - v) / Math.abs(v) < 3 * Math.pow(10, 1 - Math.min(n, nv))) near = near || k;
        }
        if (!ok && near) bad.push([f, i + 1, line.trim().slice(0, 140), s + ' is near VDC.' + near + ' = ' + VDC[near]]);
      }
    });
  }
  return bad;
});

rule('key-pdfs', 'Every worksheet edited after its key PDF was printed gets its key rebuilt (TeacherKeys worksheet-keys/tools/fill_key.cjs). '
  + 'Needs --keys <TeacherKeys clone>; without it this rule is skipped.', 'curriculum/labs/students, TeacherKeys worksheet-keys/handout-hashes.json', () => {
  if (!KEYS) return [];
  const mf = path.join(KEYS, 'worksheet-keys/handout-hashes.json');
  if (!fs.existsSync(mf)) return [[mf, 0, '', 'missing: pull TeacherKeys']];
  const H = JSON.parse(fs.readFileSync(mf, 'utf8')), crypto = require('crypto'), bad = [];
  for (const s of SHEETS) {
    const h = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'curriculum/labs/students', s + '.md'))).digest('hex').slice(0, 16);
    if (!H[s]) bad.push(['curriculum/labs/students/' + s + '.md', 0, '', 'no key recorded: build it with fill_key.cjs']);
    else if (H[s] !== h) bad.push(['curriculum/labs/students/' + s + '.md', 0, '', 'edited since its key PDF was printed: rebuild the key']);
  }
  return bad;
});

/* Written text uses the same constants. The rule above reads only code; the same stale copies turned up in the worksheets and
   notes (M_V,☉ 4.83 against 4.81 on 2026-10-31; the solar mass 1.989e30 in three worksheets while the demos use 1.98841e30). Here
   every number of 4 or more figures in a worksheet, a notes source or a demo's harvested strings, including 1.989 × 10³⁰ and
   1.989\times10^{30}, must equal the value it sits near, rounded or cut to the figures it shows. */
const CONST_TEXT_ALLOW = {  /* 'file number': reason */
  'notes/src/early-universe.md 87.16': 'a galaxy distance in Mpc, not the rubidium 87 mass VDC.mRb87u',
  'notes/src/sound-waves.md 4.002602': 'the standard atomic weight of helium as a molar mass in g/mol (CIAAW), not the helium 4 atomic mass VDC.mHe4u from AME2020',
  'curriculum/labs/students/intro-scale.md 8.317': 'minutes of light travel time, not the gas constant',
  'notes/src/sun-surface.md 1874': 'the first year of the Greenwich sunspot record, not the deuteron rest energy',
  'curriculum/labs/students/sunspot-cycle.md 1874': 'the first year of the Greenwich sunspot record, not the deuteron rest energy',
  'notes/src/sampling-lab.md 22.97': 'the simulated mean pocket change in cents (Sampling Lab, draw set 1), not the sodium 23 mass VDC.mNa23u',
};
const SUPER = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '−': '-' };
rule('constants-text', 'Constants written in worksheets, notes and demo text match demos/lib/constants.js, rounded or cut to the figures shown '
  + '(the rule above does demo code).', 'curriculum/labs/students, notes/src, harvested demo strings', () => {
  const VDC = require(path.join(ROOT, 'demos/lib/constants.js')), T = Object.entries(VDC.table).filter(([k]) => !CONST_SKIP.has(k));
  const sig = (s) => s.replace('.', '').replace(/^0+/, '').length, bad = [];
  const lines = [...catalogs().filter(([, , s]) => s != null), ...[ 'curriculum/labs/students', 'notes/src' ].flatMap((d) =>
    fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith('.md')).flatMap((f) => read(d + '/' + f).split('\n').map((l, i) => [d + '/' + f, i + 1, l])))];
  for (const [f, n, line] of lines) {
    const l = line.replace(/(\d)[\s\u2009\u202f](?=\d{3}(?!\d))/g, '$1');               /* 12 391 K */
    for (const m of l.matchAll(/(?<![\w.,])(\d+\.\d+|\d{4,})(?:\s*(?:×|\\times|\\cdot|·)\s*10\s*(?:\^\{?\s*([−-]?\d+)\s*\}?|([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)))?(?![\w.,])/g)) {
      const s = m[1], e = m[2] || m[3] ? [...(m[2] || m[3])].map((c) => SUPER[c] || c).join('') : '0', k = sig(s);
      if (k < 4 || CONST_TEXT_ALLOW[f + ' ' + s]) continue;
      const x = +s * Math.pow(10, +e), unit = Math.pow(10, Math.floor(Math.log10(Math.abs(x))) - k + 1);
      if (!x) continue;
      let ok = false, near = null;
      for (const [key, [v]] of T) {
        const d = (v - x) * Math.sign(v);
        if (Math.abs(d) <= unit * 0.5000001 || (d >= 0 && d < unit * 1.0000001)) { ok = true; break; }   /* v rounded or cut to the figures shown */
        if (Math.abs(x - v) / Math.abs(v) < 3 * Math.pow(10, 1 - k)) near = near || key;
      }
      if (!ok && near) bad.push([f, n, line.trim().slice(0, 140), m[0] + ' is near VDC.' + near + ' = ' + VDC[near]]);
    }
  }
  return bad;
});

/* A demo that does not parse does not load at all. Nuclear Reactions was blank for half an hour on 2026-10-25 because of an
   apostrophe ("Chadwick's") inside a single quoted string; every text edit inside demo code can do this. */
rule('scripts', 'Every inline script of every page, and every .js file, parses (a syntax error leaves a demo blank).',
  'every tracked .html (inline scripts) and .js/.cjs', () => {
  const vm = require('vm'), bad = [];
  for (const f of tracked.filter((f) => /\.html$/.test(f))) {
    const src = read(f);
    for (const m of src.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const type = ((m[1].match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || '').toLowerCase();
      if (/\bsrc\s*=/.test(m[1]) || !m[2].trim() || type === 'module') continue;
      const line = src.slice(0, m.index).split('\n').length;
      try { if (/json/.test(type)) JSON.parse(m[2]); else if (!type || /javascript/.test(type)) new vm.Script(m[2], { filename: f }); }
      catch (e) { bad.push([f, line, '', 'script does not parse: ' + e.message]); }
    }
  }
  for (const f of tracked.filter((f) => /\.c?js$/.test(f))) {
    const src = read(f).replace(/^#!.*/, '');
    if (/^\s*(import|export)\s/m.test(src)) continue;                                  /* ES modules */
    try { new vm.Script(src, { filename: f }); } catch (e) { bad.push([f, 0, '', 'does not parse: ' + e.message]); }
  }
  return bad;
});

/* GPT audit VD9-01 (2026-12-28): Magnetic Force had a time readout and the Hall thickness slider both id="hT", so $('hT') found
   the readout and the slider did nothing. Ids written in a page's markup (not in its scripts) are unique. */
rule('unique-ids', 'No two elements in a page\'s markup share an id (getElementById finds only the first, so a control can go dead).',
  'every tracked .html (markup outside scripts and styles)', () => {
  const bad = [];
  for (const f of tracked.filter((f) => /\.html$/.test(f))) {
    const src = read(f).replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, (m) => m.replace(/[^\n]/g, ' ')).replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
    const seen = new Map();
    for (const m of src.matchAll(/<[a-zA-Z][^>]*?\sid\s*=\s*["']([^"'${}]+)["']/g)) {
      const line = src.slice(0, m.index).split('\n').length;
      if (seen.has(m[1])) bad.push([f, line, m[1], 'id also on line ' + seen.get(m[1])]); else seen.set(m[1], line);
    }
  }
  return bad;
});

/* Seven handouts once linked their demo one folder too high (2026-10-24), and deleting or renaming a page leaves links to it.
   GitHub Pages serves a.md as a.html, a folder as its index, and honors <base href>. Links built in code are not read. */
rule('links', 'Every relative link and image in the site pages and worksheets points at a file in the repo.',
  'tracked .html (outside script and style) and .md outside docs/, tools/, .github/', () => {
  const T = new Set(tracked), bad = [];
  const has = (p) => [p, p + '.html', p + '.md', p.replace(/\.html$/, '.md'), p + '/index.html', p + '/index.md', p + '/README.md']
    .some((q) => T.has(q.replace(/\/+$/, '') || q));
  for (const f of tracked.filter((f) => /\.(html|md)$/.test(f) && !/^(docs|tools|\.github)\/|(^|\/)(CLAUDE|README)\.md$/.test(f))) {
    const md = f.endsWith('.md');
    let src = read(f).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) => m.replace(/[^\n]/g, ' '));
    if (md) src = src.replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, ' '));
    const base = src.match(/<base\s+href="([^"]*)"/i), dir = path.posix.normalize(path.posix.join(path.posix.dirname(f), base ? base[1] : '.'));
    src.split('\n').forEach((l, i) => {
      if (/<base\s/i.test(l)) return;
      const re = md ? /\]\(<?([^)\s>#?]*)|\s(?:href|src)="([^"#?]*)/g : /\s(?:href|src)\s*=\s*["']([^"'#?]*)/g;
      for (const m of l.matchAll(re)) {
        const u = m[1] || m[2] || '';
        if (!u || /^([a-z]+:|\/\/)/i.test(u) || /[${}+'"<>`\\]/.test(u)) continue;
        if (u.startsWith('/') && !u.startsWith('/VirtualDemos/')) { bad.push([f, i + 1, u, 'absolute link outside the site']); continue; }
        let p; try { p = u.startsWith('/') ? u.slice('/VirtualDemos/'.length) : path.posix.normalize(path.posix.join(dir, decodeURI(u))); } catch (e) { p = u; }
        if (p.startsWith('..') || !has(p.replace(/\/$/, ''))) bad.push([f, i + 1, u, 'no such file: ' + p]);
      }
    });
  }
  return bad;
});

/* Generated pages drifted from their sources again and again (course pages regenerated after merges on 10-22, 10-24, 10-25 and
   10-30; symbols.py --check failing on 10-31; notes/ideal-gas.html edited by hand on 10-26). Each builder's own check runs here.
   The notes check needs python's markdown package (pip install markdown) and says so when it is missing. */
rule('generated', 'Generated files match their sources: course pages, nav and search (courses.py --check), the theme switch '
  + '(theme.py --check), the parchment skin link on every demo (paper.py --check), symbol glossaries (symbols.py --check), the site skin paper.css and its text contrast (genpaper.py --check), the warm demo section of the Lab look (lookscope.py --check) and the teaching notes pages (notes/src).',
  'tools/courses.py, theme.py, paper.py, symbols.py, notes.py outputs', () => {
  const bad = [], py = (a) => { try { execFileSync('python3', a, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' }); return null; }
    catch (e) { return ((e.stdout || '') + (e.stderr || '')).trim() || e.message; } };
  for (const [tool, fix] of [['courses.py', 'python3 tools/courses.py'], ['theme.py', 'python3 tools/theme.py'], ['paper.py', 'python3 tools/paper.py'], ['symbols.py', 'python3 tools/symbols.py'], ['genpaper.py', 'python3 tools/genpaper.py'], ['lookscope.py', 'python3 tools/lookscope.py']]) {
    const out = py(['tools/' + tool, '--check']);
    if (out) bad.push(['tools/' + tool, 0, out.split('\n').slice(-3).join(' | ').slice(0, 200), 'out of date: run ' + fix]);
  }
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'vd-notes-'));
  const out = py(['-c', 'import sys, pathlib; sys.path.insert(0, "tools"); sys.argv = ["notes.py"]\n'
    + 'try:\n import notes\nexcept ModuleNotFoundError as e:\n print("SKIP", e); sys.exit(0)\n'
    + 'notes.OUT = pathlib.Path(' + JSON.stringify(tmp) + ')\n'
    + '[notes.build_notes(p.stem) for p in sorted(notes.SRC.glob("*.md"))]\nnotes.build_index()']);
  if (out) bad.push(['tools/notes.py', 0, out.slice(0, 200), 'notes build failed']);
  else if (!fs.readdirSync(tmp).length) console.log('  (generated: notes skipped, pip install markdown to check them)');
  else for (const f of fs.readdirSync(tmp)) {
    const mine = path.join(ROOT, 'notes', f);
    if (!fs.existsSync(mine) || fs.readFileSync(mine, 'utf8') !== fs.readFileSync(path.join(tmp, f), 'utf8'))
      bad.push(['notes/' + f, 0, '', 'differs from notes/src: run python3 tools/notes.py ' + f.replace(/\.html$/, '') + ' (never edit notes/*.html by hand)']);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  return bad;
});

/* ---------- run ---------- */
if (args.includes('--list')) { for (const r of RULES) console.log(r.id.padEnd(12) + (PAUSED[r.id] ? '[PAUSED: ' + PAUSED[r.id] + '] ' : '') + r.what + '\n' + ' '.repeat(12) + 'reads: ' + r.reads + '\n'); process.exit(0); }
let fails = 0;
for (const r of RULES) {
  if (ONLY && !ONLY.has(r.id)) continue;
  if (PAUSED[r.id] && !ONLY) { console.log('– ' + r.id + ' (paused: ' + PAUSED[r.id] + ')'); continue; }
  const bad = r.run();
  fails += bad.length;
  console.log((bad.length ? '✗ ' : '✓ ') + r.id + (bad.length ? ': ' + bad.length : ''));
  for (const [f, n, s, why] of bad.slice(0, 200)) console.log('    ' + f + (n ? ':' + n : '') + '  [' + why + ']' + (s ? '  ' + s : ''));
  if (bad.length > 200) console.log('    … and ' + (bad.length - 200) + ' more');
}
if (fails) { console.log('\n' + fails + ' house rule failure(s). See the rule text with --list; fix the source, or add a reasoned ALLOW entry.'); process.exit(1); }
