// ============================================================================
// Di huong trong trang qua da mo khoa de chup cac man hinh ben trong.
// Dung: node tools/shot-gift.cjs [slug] [moc]
//   moc: ma (nhap mat khau) | mo (nhan bam trai tim) | ve (nhan ve) | cao (the cao)
//        anh (xem anh toan man hinh)
// ============================================================================

const fs = require('fs');
const path = require('path');
const NODE_PATH = 'C:/Users/hung1/AppData/Local/npm-cache/_npx/6301df25ace19226/node_modules';

(async () => {
  const slug = process.argv[2] || 'fjkss5';
  const stop = process.argv[3] || 'mo';
  const width = Number(process.argv[4] || 390);
  const BASE = process.env.APP_URL || 'http://localhost:3100';
  const { chromium } = require(path.join(NODE_PATH, 'playwright'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  page.on('pageerror', (error) => console.log('pageerror:', String(error).slice(0, 200)));

  await page.goto(`${BASE}/g/${slug}`, { waitUntil: 'networkidle' }).catch(() => {});
  await page.waitForTimeout(1500);

  if (stop === 'ma') {
    // chi chup man hinh nhap mat khau
  } else {
    for (const digit of ['2', '0', '1', '0']) {
      await page.getByRole('button', { name: digit, exact: true }).click({ timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(700);
    if (stop === 'mo') {
      // giu nguyen phong bi de chup nut trai tim
    }
  }

  const clickText = async (regex) => {
    const target = page.getByRole('button', { name: regex }).first();
    if (await target.count()) {
      await target.click({ timeout: 6000 }).catch((error) => console.log('khong bam duoc:', error.message));
      await page.waitForTimeout(1600);
    } else {
      console.log('khong thay nut cho', regex);
    }
  };

  if (stop === 've' || stop === 'anh') {
    await clickText(/Chạm để mở|Mở quà|Chạm để/);
    await clickText(/Nhận vé/);
  }
  if (stop === 'anh') {
    await page.locator('img').nth(1).click({ timeout: 6000 }).catch(() => {});
    await page.waitForTimeout(1500);
  }

  const outDir = path.join(__dirname, '..', 'shots');
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, `gift-${stop}${width === 390 ? '-m' : '-d'}.png`);
  await page.screenshot({ path: target });
  await browser.close();
  console.log('shot ->', path.relative(process.cwd(), target));
})();
