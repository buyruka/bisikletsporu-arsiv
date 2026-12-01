const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const pg = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  await pg.goto('http://localhost:8765/'); await pg.waitForTimeout(500);
  await pg.screenshot({ path: 'site-home.png' });
  await pg.goto('http://localhost:8765/2016/07/03/tour-de-france-sampiyonlari/'); await pg.waitForTimeout(500);
  await pg.screenshot({ path: 'site-post.png' });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
