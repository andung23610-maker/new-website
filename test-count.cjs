const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  page.on('console', msg => {
    if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text());
  });

  await page.goto('https://hoctuvung.pages.dev', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Add 3 cards
  await page.fill('#editor-textarea', '>> test1\n<< kiểm tra 1\n>> test2\n<< kiểm tra 2\n>> test3\n<< kiểm tra 3');
  await page.waitForTimeout(500);
  await page.click('button#save-cards-btn');
  await page.waitForTimeout(2000);

  // Check sidebar stats
  const totalCards = await page.$eval('#stat-total-cards', el => el.textContent).catch(() => 'N/A');
  const dueCards = await page.$eval('#stat-due-cards', el => el.textContent).catch(() => 'N/A');
  const learnedCards = await page.$eval('#stat-learned-cards', el => el.textContent).catch(() => 'N/A');
  console.log('Sidebar: total=', totalCards, 'due=', dueCards, 'learned=', learnedCards);

  // Check Flashcards tab
  await page.click('button[data-view="flashcards"]');
  await page.waitForTimeout(1000);

  const reviewCurrent = await page.$eval('#review-current', el => el.textContent).catch(() => 'N/A');
  const reviewTotal = await page.$eval('#review-total', el => el.textContent).catch(() => 'N/A');
  console.log('Flashcards review: current=', reviewCurrent, 'total=', reviewTotal);

  // Check progress ring
  const ringPercent = await page.$eval('#stat-retention-ring', el => el.textContent).catch(() => 'N/A');
  console.log('Retention ring:', ringPercent);

  await browser.close();
  process.exit(0);
})();