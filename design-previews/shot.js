const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  for (const n of ['a-magazine','b-minimal','c-race']) {
    const pg = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
    await pg.goto(`file:///home/claude/bisikletsporu-arsiv/design-previews/draft-${n}.html`);
    await pg.waitForTimeout(400);
    await pg.screenshot({ path: `draft-${n}.png` });
    await pg.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
