// ============================================================================
// Chup anh man hinh de kiem tra bang mat (khong thuong so val).
// Dung:  node tools/shot.cjs [duong-dan] [width] [waitMs]
//        node tools/shot.cjs / 390
//        node tools/shot.cjs / 1280
// Anh ra thu muc shots/. Server can dang chay (mac dinh http://localhost:3100).
// ============================================================================

const fs = require('fs');
const path = require('path');

const NODE_PATH = 'C:/Users/hung1/AppData/Local/npm-cache/_npx/6301df25ace19226/node_modules';

(async () => {
  // Nho: shell (MSYS) tu doi "/abc" thanh duong dan Windows, nen goi route
  // KHONG co dau "/" o dau:  node tools/shot.cjs g/LOVE06339 390
  const raw = process.argv[2] || '';
  const route = raw.startsWith('http') ? new URL(raw).pathname : '/' + raw.replace(/^\/+/, '');
  const width = Number(process.argv[3] || 390);
  const waitMs = Number(process.argv[4] || 1800);
  const height = 900;
  const BASE = process.env.APP_URL || 'http://localhost:3100';
  const outDir = path.join(__dirname, '..', 'shots');

  const { chromium } = require(path.join(NODE_PATH, 'playwright'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  const name = (route === '/' ? 'home' : route.replace(/[^a-z0-9]+/gi, '-').replace(/(^-|-$)/g, '')) +
    (width === 390 ? '-m' : width === 1280 ? '-d' : '-' + width) + '.png';
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, name);

  await page.goto(BASE + route, { waitUntil: 'networkidle' }).catch(() => {});
  await page.waitForTimeout(waitMs);
  const full = process.env.FULL === '1';
  await page.screenshot({ path: target, fullPage: full });
  await browser.close();
  console.log('shot ->', path.relative(process.cwd(), target));
  if (errors.length) {
    const unreadable = errors.filter((line) => !/Failed to load resource|favicon|music\/|404|Failed to fetch/i.test(line));
    const lines = unreadable.length ? unreadable : errors;
    console.log('console errors (' + lines.length + '):');
    lines.slice(0, 12).forEach((line) => console.log('  -', line.slice(0, 160)));
  } else {
    console.log('khong co loi console');
  }
})();
