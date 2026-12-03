const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  // Listen for console logs
  page.on('console', msg => console.log('BROWSER:', msg.text()));
  page.on('pageerror', err => console.log('ERROR:', err.message));
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  // Wait for card to load
  await page.waitForSelector('.flashcard', { timeout: 5000 });
  
  // Check initial state
  const initialFlipped = await page.evaluate(() => document.querySelector('.flashcard').classList.contains('flipped'));
  console.log('Initial flipped:', initialFlipped);
  
  // Click card to flip
  await page.click('.flashcard');
  await page.waitForTimeout(500);
  
  const afterClickFlipped = await page.evaluate(() => document.querySelector('.flashcard').classList.contains('flipped'));
  console.log('After click flipped:', afterClickFlipped);
  
  // Check front/back content
  const frontText = await page.textContent('#card-front');
  const backText = await page.textContent('#card-back');
  console.log('Front text:', frontText);
  console.log('Back text:', backText);
  
  // Test add word
  await page.fill('#new-word', 'test | kiểm tra | Động từ');
  await page.click('#vocab-input-section button:not(.secondary)');
  await page.waitForTimeout(500);
  
  const wordCount = await page.textContent('#stat-text');
  console.log('Word count:', wordCount);
  
  // Test navigation
  await page.click('#next-btn');
  await page.waitForTimeout(300);
  
  // Test tab switch
  await page.click('.tab-btn:has-text("Danh sách")');
  await page.waitForTimeout(300);
  
  const listVisible = await page.isVisible('#list-view:not(.hidden)');
  console.log('List view visible:', listVisible);
  
  await browser.close();
})();
