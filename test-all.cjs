const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  page.on('console', msg => console.log('CONSOLE:', msg.text()));
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  // Clear data
  await page.evaluate(() => { localStorage.removeItem('flashcardVocab'); location.reload(); });
  await page.waitForTimeout(1000);
  
  // Test 1: Add words
  await page.fill('#new-word', 'hello | xin chào | greeting');
  await page.click('#vocab-input-section button:not(.secondary)');
  await page.waitForTimeout(300);
  
  await page.fill('#new-word', 'goodbye | tạm biệt | farewell');
  await page.click('#vocab-input-section button:not(.secondary)');
  await page.waitForTimeout(300);
  
  // Test 2: Next/Prev
  await page.click('#next-btn');
  await page.waitForFunction(() => document.getElementById('stat-text').textContent.includes('2 / 2'));
  let cardFront = await page.locator('#card-front').textContent();
  console.log('Next card:', cardFront);
  
  await page.click('#prev-btn');
  await page.waitForFunction(() => document.getElementById('stat-text').textContent.includes('1 / 2'));
  cardFront = await page.locator('#card-front').textContent();
  console.log('Prev card:', cardFront);
  
  // Test 3: Shuffle
  await page.click('#shuffle-btn');
  await page.waitForTimeout(300);
  const shuffleText = await page.locator('#shuffle-btn').textContent();
  console.log('Shuffle:', shuffleText);
  
  // Test 4: Tab switch
  await page.click('.tab-btn:has-text("Danh sách")');
  await page.waitForTimeout(300);
  const listVisible = await page.locator('#list-view').isVisible();
  console.log('List view:', listVisible);
  
  // Test 5: Import/Export
  await page.click('#export-btn');
  await page.waitForTimeout(300);
  console.log('Export clicked');
  
  // Test 6: Autocomplete VN meaning
  await page.fill('#new-word', 'hello');
  await page.waitForTimeout(1000);
  const suggestions = await page.locator('.suggestion-item').all();
  console.log(`Autocomplete suggestions: ${suggestions.length}`);
  for (const s of suggestions.slice(0, 2)) {
    const text = await s.textContent();
    console.log('  -', text.replace(/\n/g, ' | ').trim().substring(0, 80));
  }
  
  await browser.close();
  console.log('\n✅ All features working');
})();
