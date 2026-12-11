/* harvest steps: every select, checkbox and slider end, then the buttons below; then the Telescope on the Moon setup in every
   objective, with and without the diagonal, in and out of focus, at each phase name and eyepiece */
const explore = require('./explore.cjs');
module.exports = async (page, grab) => {
  await explore(page, grab, { press: ['#addLens', '#addStop', '#toPupil'] });
  const run = async (js) => { await page.evaluate(js).catch(() => {}); await page.waitForTimeout(700); await grab(page); };
  await run("document.querySelector('#presets [data-p=scope]').click()");
  await page.waitForTimeout(2500); await grab(page);
  for (const d of ['single', 'achromat', 'mirror', 'cdk']) {
    await run(`document.querySelector('#scDesign [data-d=${d}]').click()`);
    for (const st of ["__sc.SC.diag=true", "__sc.SC.diag=false", "__sc.SC.x=4", "__sc.SC.x=-6", "__sc.SC.x=0", "__sc.SC.ep=6", "__sc.SC.ep=0", "__sc.SC.pupil=0.2", "__sc.SC.pupil=0.4", "__sc.SC.ep=2"]) await run(`${st}; __sc.scopeUpdate()`);
  }
  for (const a of [3, 7.4, 11, 14.8, 19, 22.2, 26]) await run(`__sc.SC.age=${a}; __sc.scopeUpdate()`);
  for (const s of [0.5, 4, 2]) await run(`__sc.SC.seeing=${s}; __sc.SC.ep=6; __sc.SC.design='achromat'; __sc.SC.D=30; __sc.scopeUpdate()`);
  await run("__sc.SC.D=3; __sc.SC.ep=0; __sc.scopeUpdate()");
  await run("__sc.SC.D=30; __sc.SC.ep=0; __sc.SC.seeing=0.5; __sc.SC.x=-1; __sc.scopeUpdate()");
  await run("__sc.setDesign('cdk'); __sc.SC.ep=0; __sc.SC.pupil=0.2; __sc.scopeUpdate()");
  /* phone width: the shorter drawing tag */
  const size = page.viewportSize();
  await run("__sc.setDesign('achromat'); __sc.scopeUpdate()");
  await page.setViewportSize({ width: 400, height: 860 }); await page.waitForTimeout(800); await grab(page);
  if (size) await page.setViewportSize(size);
};
