// ============================================================================
// Di huong de chup modal xem thu + modal thanh toan (kiem tra icon tren nen toi).
// Dung: node tools/shot-modal.cjs [demo|pay]
// ============================================================================

const fs = require('fs');
const path = require('path');
const NODE_PATH = 'C:/Users/hung1/AppData/Local/npm-cache/_npx/6301df25ace19226/node_modules';

(async () => {
  const mode = process.argv[2] || 'demo';
  const width = Number(process.argv[3] || 390);
  const BASE = process.env.APP_URL || 'http://localhost:3100';
  const { chromium } = require(path.join(NODE_PATH, 'playwright'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));

  await page.goto(BASE + '/', { waitUntil: 'networkidle' }).catch(() => {});
  await page.waitForTimeout(1500);

  if (mode === 'demo') {
    // Bam "Xem thu" tren the kieu trinh dien dau tien trong Hero
    await page.getByRole('button', { name: /Xem thử$/ }).first().click();
  } else {
    // Chay het 4 buoc Studio voi du lieu mau roi mo modal thanh toan
    await page.getByRole('link', { name: 'Tạo quà ngay' }).click().catch(() => {});
    for (let i = 1; i <= 3; i++) {
      await page.getByRole('button', { name: 'Tiếp tục' }).click({ timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(700);
    }
    // Buoc 4: nut chinh mo ban xem thu toan bo, ben trong moi co nut thanh toan
    await page.getByRole('button', { name: 'Xem Thử Toàn Bộ' }).click({ timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(1500);
    // Neu so ma 2010 thi nhap roi moi an mo khoa
    for (const digit of ['2', '0', '1', '0']) {
      await page.getByRole('button', { name: digit, exact: true }).click({ timeout: 4000 }).catch(() => {});
    }
    await page.waitForTimeout(600);
    const unlock = page.getByRole('button', { name: /Mở khoá ngay/ }).first();
    await unlock.click({ timeout: 10000 }).catch((error) => console.log('khong bam duoc mo khoa:', error.message));
    await page.waitForTimeout(600);
  }
  await page.waitForTimeout(2600);

  const outDir = path.join(__dirname, '..', 'shots');
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, `${mode}${width === 390 ? '-m' : '-d'}.png`);
  await page.screenshot({ path: target });
  await browser.close();
  console.log('shot ->', path.relative(process.cwd(), target));
  if (errors.length) console.log('pageerrors:', errors.slice(0, 5));
})();
