const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  page.on('console', msg => console.log('CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Test export JSON
  await page.click('.nav-item[data-view="settings"]');
  await page.waitForTimeout(300);

  // Click export JSON
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#export-json-btn')
  ]);
  console.log('Export JSON:', download.suggestedFilename());

  // Test TTS
  await page.click('#test-voice-btn');
  await page.waitForTimeout(1000);
  console.log('TTS test triggered');

  // Test theme options
  await page.click('#theme-light');
  await page.waitForTimeout(200);
  const theme = await page.getAttribute('html', 'data-theme');
  console.log('Theme after light:', theme);

  await page.click('#theme-dark');
  await page.waitForTimeout(200);
  const theme2 = await page.getAttribute('html', 'data-theme');
  console.log('Theme after dark:', theme2);

  await page.click('#theme-system');
  await page.waitForTimeout(200);
  const theme3 = await page.getAttribute('html', 'data-theme');
  console.log('Theme after system:', theme3);

  await browser.close();
})();