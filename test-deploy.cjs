const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  page.on('console', msg => {
    if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text());
  });

  await page.goto('https://hoctuvung.pages.dev', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Check CSS has .hidden rule
  const hiddenRule = await page.evaluate(() => {
    const sheets = document.styleSheets;
    for (const sheet of sheets) {
      try {
        const rules = sheet.cssRules || sheet.rules;
        for (const rule of rules) {
          if (rule.selectorText && rule.selectorText.includes('.hidden') && rule.style.display === 'none') {
            return rule.selectorText;
          }
        }
      } catch (e) {}
    }
    return 'NOT FOUND';
  });
  console.log('CSS .hidden rule:', hiddenRule);

  // Add cards
  await page.fill('#editor-textarea', '>> test\n<< kiểm tra\n>> example\n<< ví dụ');
  await page.waitForTimeout(500);
  await page.click('button#save-cards-btn');
  await page.waitForTimeout(2000);

  // Check Flashcards
  await page.click('button[data-view="flashcards"]');
  await page.waitForTimeout(1000);
  const fe = await page.$('#flashcards-empty-state');
  const rf = await page.$('.review-flashcard');
  const feDisplay = fe ? await fe.evaluate(el => window.getComputedStyle(el).display) : 'NOT FOUND';
  const rfDisplay = rf ? await rf.evaluate(el => window.getComputedStyle(el).display) : 'NOT FOUND';
  console.log('Flashcards empty:', feDisplay, feDisplay === 'none' ? '✓' : '✗');
  console.log('Flashcards card:', rfDisplay, rfDisplay === 'block' ? '✓' : '✗');

  // Check Stats
  await page.click('button[data-view="stats"]');
  await page.waitForTimeout(1000);
  const se = await page.$('#stats-empty-state');
  const sd = await page.$('.stats-dashboard');
  const seDisplay = se ? await se.evaluate(el => window.getComputedStyle(el).display) : 'NOT FOUND';
  const sdDisplay = sd ? await sd.evaluate(el => window.getComputedStyle(el).display) : 'NOT FOUND';
  console.log('Stats empty:', seDisplay, seDisplay === 'none' ? '✓' : '✗');
  console.log('Stats dash:', sdDisplay, sdDisplay !== 'none' ? '✓' : '✗');

  // Check Vocab
  await page.click('button[data-view="vocabulary"]');
  await page.waitForTimeout(1000);
  const ve = await page.$('#vocab-empty-state');
  const vg = await page.$('#vocab-grid');
  const veDisplay = ve ? await ve.evaluate(el => window.getComputedStyle(el).display) : 'NOT FOUND';
  const vgDisplay = vg ? await vg.evaluate(el => window.getComputedStyle(el).display) : 'NOT FOUND';
  console.log('Vocab empty:', veDisplay, veDisplay === 'none' ? '✓' : '✗');
  console.log('Vocab grid:', vgDisplay, vgDisplay !== 'none' ? '✓' : '✗');

  // Console check as requested
  const consoleCheck = await page.evaluate(() => getComputedStyle(document.querySelector('.empty-state.hidden')).display);
  console.log('\nConsole check:', consoleCheck, consoleCheck === 'none' ? '✓ PASS' : '✗ FAIL');

  await browser.close();
  process.exit(0);
})();