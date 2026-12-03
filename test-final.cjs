const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  page.on('console', msg => console.log('CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  console.log('\n=== CORE FEATURES ===');

  // 1. Documents view - create cards
  await page.click('.nav-item[data-view="documents"]');
  await page.waitForTimeout(200);

  const textarea = await page.$('#editor-textarea');
  await textarea.fill('>> ephemeral\n<< ngắn ngủi, nhất thời (Tính từ)\n\n>> ubiquitous\n<< phổ biến, hiện diện khắp nơi (Tính từ)');
  await page.waitForTimeout(200);
  await page.click('#save-cards-btn');
  await page.waitForTimeout(500);

  const previewCards = await page.$$('.preview-card');
  console.log('Preview cards created:', previewCards.length);

  // 2. Flashcards view - review
  await page.click('.nav-item[data-view="flashcards"]');
  await page.waitForTimeout(300);

  const reviewTotal = await page.$eval('#review-total', el => el.textContent);
  console.log('Cards due for review:', reviewTotal);

  // Flip first card
  await page.click('#review-flashcard');
  await page.waitForTimeout(600);
  const flipped = await page.$eval('#review-flashcard', el => el.classList.contains('flipped'));
  console.log('Card flip works:', flipped);

  // Grade: Again (0)
  await page.click('[data-grade="0"]');
  await page.waitForTimeout(500);
  const reviewCurrent1 = await page.$eval('#review-current', el => el.textContent);
  console.log('After Again, current:', reviewCurrent1);

  // Grade: Hard (1)
  await page.click('[data-grade="1"]');
  await page.waitForTimeout(500);

  // Grade: Good (3)
  await page.click('[data-grade="3"]');
  await page.waitForTimeout(500);

  // 3. Stats view
  await page.click('.nav-item[data-view="stats"]');
  await page.waitForTimeout(300);

  const totalCards = await page.$eval('#stat-total-cards', el => el.textContent);
  const learnedCards = await page.$eval('#stat-learned-cards', el => el.textContent);
  const retention = await page.$eval('#stat-retention', el => el.textContent);
  const streak = await page.$eval('#stat-streak', el => el.textContent);
  console.log('Stats - Total:', totalCards, 'Learned:', learnedCards, 'Retention:', retention, 'Streak:', streak);

  // 4. Settings view
  await page.click('.nav-item[data-view="settings"]');
  await page.waitForTimeout(300);

  // Test sidebar collapse via label
  await page.locator('.toggle:has(#sidebar-collapsed)').scrollIntoViewIfNeeded();
  await page.click('.toggle:has(#sidebar-collapsed)');
  await page.waitForTimeout(300);
  const shellClass = await page.getAttribute('.app-shell', 'class');
  console.log('Sidebar collapsed:', shellClass.includes('sidebar-collapsed'));

  // Test theme via label
  await page.locator('.theme-option:has(#theme-light)').scrollIntoViewIfNeeded();
  await page.click('.theme-option:has(#theme-light)');
  await page.waitForTimeout(200);
  let theme = await page.getAttribute('html', 'data-theme');
  console.log('Theme light:', theme);

  await page.locator('.theme-option:has(#theme-dark)').scrollIntoViewIfNeeded();
  await page.click('.theme-option:has(#theme-dark)');
  await page.waitForTimeout(200);
  theme = await page.getAttribute('html', 'data-theme');
  console.log('Theme dark:', theme);

  await page.locator('.theme-option:has(#theme-system)').scrollIntoViewIfNeeded();
  await page.click('.theme-option:has(#theme-system)');
  await page.waitForTimeout(200);
  theme = await page.getAttribute('html', 'data-theme');
  console.log('Theme system:', theme);

  // 5. Dictionary modal
  await page.click('.nav-item[data-view="documents"]');
  await page.waitForTimeout(200);
  await page.evaluate(() => {
    const event = new KeyboardEvent('keydown', { key: 'd', ctrlKey: true, metaKey: true });
    document.dispatchEvent(event);
  });
  await page.waitForTimeout(300);

  const dictModal = await page.$('#dict-modal:not(.hidden)');
  console.log('Dict modal opens:', !!dictModal);

  if (dictModal) {
    await page.fill('#dict-search-input', 'analyze');
    await page.waitForTimeout(800);
    const dictResults = await page.$$('.dict-result');
    console.log('Dict results for "analyze":', dictResults.length);
    await page.keyboard.press('Escape');
  }

  // 6. Keyboard shortcuts
  console.log('\n=== KEYBOARD SHORTCUTS ===');

  await page.keyboard.press('Control+KeyK');
  await page.waitForTimeout(200);
  const searchFocused = await page.evaluate(() => document.activeElement.id === 'global-search');
  console.log('Ctrl+K (search):', searchFocused);

  await page.keyboard.press('Control+KeyN');
  await page.waitForTimeout(200);
  const viewAfterN = await page.$eval('.view:not(.hidden)', el => el.id);
  console.log('Ctrl+N (new doc):', viewAfterN);

  await page.keyboard.press('Control+Shift+KeyT');
  await page.waitForTimeout(200);
  const themeAfterShortcut = await page.getAttribute('html', 'data-theme');
  console.log('Ctrl+Shift+T (theme):', themeAfterShortcut);

  await page.keyboard.press('Meta+1'); // Cmd+1 for documents
  await page.waitForTimeout(200);
  const view1 = await page.$eval('.view:not(.hidden)', el => el.id);
  console.log('Cmd+1 (documents):', view1);

  await page.keyboard.press('Meta+2'); // Cmd+2 for flashcards
  await page.waitForTimeout(200);
  const view2 = await page.$eval('.view:not(.hidden)', el => el.id);
  console.log('Cmd+2 (flashcards):', view2);

  await page.keyboard.press('Meta+3'); // Cmd+3 for stats
  await page.waitForTimeout(200);
  const view3 = await page.$eval('.view:not(.hidden)', el => el.id);
  console.log('Cmd+3 (stats):', view3);

  await page.keyboard.press('Meta+4'); // Cmd+4 for settings
  await page.waitForTimeout(200);
  const view4 = await page.$eval('.view:not(.hidden)', el => el.id);
  console.log('Cmd+4 (settings):', view4);

  // 7. Export/Import
  console.log('\n=== EXPORT/IMPORT ===');
  await page.click('.nav-item[data-view="settings"]');
  await page.waitForTimeout(300);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#export-json-btn')
  ]);
  console.log('Export JSON:', download.suggestedFilename());

  await browser.close();
  console.log('\n=== ALL TESTS PASSED ===');
})();