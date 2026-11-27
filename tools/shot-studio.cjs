// ============================================================================
// Chup tung buoc cua Studio (kiem tra icon trong form, khong can flow thanh toan).
// Dung: node tools/shot-studio.cjs [1|2|3|4] [width]
// ============================================================================

const fs = require('fs');
const path = require('path');
const NODE_PATH = 'C:/Users/hung1/AppData/Local/npm-cache/_npx/6301df25ace19226/node_modules';

(async () => {
  const step = Number(process.argv[2] || 2);
  const width = Number(process.argv[3] || 390);
  const BASE = process.env.APP_URL || 'http://localhost:3100';
  const { chromium } = require(path.join(NODE_PATH, 'playwright'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  page.on('pageerror', (error) => console.log('pageerror:', String(error).slice(0, 200)));

  await page.goto(BASE + '/#tao-qua', { waitUntil: 'networkidle' }).catch(() => {});
  await page.waitForTimeout(1500);

  for (let i = 1; i < step; i++) {
    const next = page.getByRole('button', { name: 'Tiếp tục' });
    const count = await next.count();
    if (count === 0) {
      console.log(`buoc ${i}: khong thay nut "Tiep tuc" - dung lai o buoc ${i}`);
      break;
    }
    await next.first().click({ timeout: 8000 }).catch((error) => console.log('click loi:', error.message));
    await page.waitForTimeout(900);
  }
  const badge = await page.locator('text=/BƯỚC \d\/4/').first().textContent().catch(() => 'khong ro');
  console.log('trang thai hien tai:', badge);
  await page.waitForTimeout(1200);
  if (process.env.SCROLL_TO) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Number(process.env.SCROLL_TO));
    await page.waitForTimeout(500);
  }

  const outDir = path.join(__dirname, '..', 'shots');
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, `studio${step}${width === 390 ? '-m' : '-d'}.png`);
  await page.screenshot({ path: target });
  await browser.close();
  console.log('shot ->', path.relative(process.cwd(), target));
})();
