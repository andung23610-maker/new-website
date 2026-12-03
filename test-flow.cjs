const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  page.on('console', msg => console.log('CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Test flashcard review flow
  await page.click('.nav-item[data-view="documents"]');
  await page.waitForTimeout(200);

  // Add a card
  const textarea = await page.$('#editor-textarea');
  await textarea.fill('>> hello\n<< xin chào');
  await page.waitForTimeout(200);
  await page.click('#save-cards-btn');
  await page.waitForTimeout(500);

  // Go to flashcards
  await page.click('.nav-item[data-view="flashcards"]');
  await page.waitForTimeout(300);

  // Check review card
  const word = await page.$eval('#review-word', el => el.textContent);
  console.log('Review word:', word);

  // Flip card
  await page.click('#review-flashcard');
  await page.waitForTimeout(600);
  const flipped = await page.$eval('#review-flashcard', el => el.classList.contains('flipped'));
  console.log('Flipped:', flipped);

  const meaning = await page.$eval('#review-meaning', el => el.textContent);
  console.log('Meaning:', meaning);

  // Grade: Good (3)
  await page.click('[data-grade="3"]');
  await page.waitForTimeout(500);

  // Check stats
  await page.click('.nav-item[data-view="stats"]');
  await page.waitForTimeout(300);
  const totalCards = await page.$eval('#stat-total-cards', el => el.textContent);
  console.log('Total cards:', totalCards);
  const learnedCards = await page.$eval('#stat-learned-cards', el => el.textContent);
  console.log('Learned cards:', learnedCards);
  const streak = await page.$eval('#stat-streak', el => el.textContent);
  console.log('Streak:', streak);

  await browser.close();
})();