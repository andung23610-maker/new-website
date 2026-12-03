const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  const consoleMessages = [];

  page.on('console', msg => consoleMessages.push(`${msg.type()}: ${msg.text()}`));
  page.on('pageerror', err => errors.push(err.message));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  console.log('=== PAGE LOADED ===');
  console.log('Console:', consoleMessages.filter(m => m.includes('error') || m.includes('Error')).slice(0, 5));

  // Check app shell structure
  const appShell = await page.$('.app-shell');
  console.log('App shell:', !!appShell);

  // Check sidebar
  const sidebar = await page.$('#sidebar');
  console.log('Sidebar:', !!sidebar);

  // Check navigation items
  const navItems = await page.$$('.nav-item');
  console.log('Nav items:', navItems.length);

  // Check views
  const views = await page.$$('.view');
  console.log('Views:', views.length);

  // Test view switching
  for (const view of ['documents', 'flashcards', 'stats', 'settings']) {
    await page.click(`.nav-item[data-view="${view}"]`);
    await page.waitForTimeout(300);
    const activeView = await page.$(`#view-${view}:not(.hidden)`);
    console.log(`View ${view}:`, !!activeView);
  }

  // Test editor
  await page.click('.nav-item[data-view="documents"]');
  await page.waitForTimeout(300);
  const textarea = await page.$('#editor-textarea');
  if (textarea) {
    await textarea.fill('>> test\n<< test meaning');
    await page.waitForTimeout(200);
    const previewCards = await page.$$('.preview-card');
    console.log('Preview cards after typing:', previewCards.length);
  }

  // Test save cards
  await page.click('#save-cards-btn');
  await page.waitForTimeout(500);
  const toast = await page.$('.toast.success');
  console.log('Save toast:', !!toast);

  // Test flashcards view
  await page.click('.nav-item[data-view="flashcards"]');
  await page.waitForTimeout(300);
  const reviewCard = await page.$('#review-flashcard');
  console.log('Review card:', !!reviewCard);

  // Test flip card
  if (reviewCard) {
    await reviewCard.click();
    await page.waitForTimeout(600);
    const flipped = await page.$('#review-flashcard.flipped');
    console.log('Card flipped:', !!flipped);
  }

  // Test grade buttons
  const gradeBtns = await page.$$('.review-actions .btn[data-grade]');
  console.log('Grade buttons:', gradeBtns.length);

  // Test stats view
  await page.click('.nav-item[data-view="stats"]');
  await page.waitForTimeout(300);
  const statCards = await page.$$('.stat-card');
  console.log('Stat cards:', statCards.length);

  // Test settings view
  await page.click('.nav-item[data-view="settings"]');
  await page.waitForTimeout(300);
  const themeOptions = await page.$$('input[name="theme"]');
  console.log('Theme options:', themeOptions.length);

  // Test theme toggle
  const themeToggle = await page.$('#theme-toggle');
  if (themeToggle) {
    await themeToggle.click();
    await page.waitForTimeout(200);
    const isDark = await page.getAttribute('html', 'data-theme');
    console.log('Theme after toggle:', isDark);
  }

  // Test sidebar collapse (in settings view)
  await page.click('.nav-item[data-view="settings"]');
  await page.waitForTimeout(300);
  const sidebarCollapsed = await page.$('#sidebar-collapsed');
  if (sidebarCollapsed) {
    // Click the label instead of the checkbox directly
    const label = await sidebarCollapsed.evaluateHandle(el => el.closest('label'));
    await label.click();
    await page.waitForTimeout(300);
    const isCollapsed = await page.getAttribute('.app-shell', 'class');
    console.log('Sidebar collapsed class:', isCollapsed);
  }

  // Test dictionary modal (need to be in documents view)
  await page.click('.nav-item[data-view="documents"]');
  await page.waitForTimeout(200);
  // Use evaluate to trigger the keyboard shortcut handler
  await page.evaluate(() => {
    const event = new KeyboardEvent('keydown', { key: 'd', ctrlKey: true, metaKey: true });
    document.dispatchEvent(event);
  });
  await page.waitForTimeout(300);
  const dictModal = await page.$('#dict-modal:not(.hidden)');
  console.log('Dict modal opened:', !!dictModal);
  if (dictModal) {
    await page.fill('#dict-search-input', 'hello');
    await page.waitForTimeout(500);
    const dictResults = await page.$$('.dict-result');
    console.log('Dict results:', dictResults.length);
    await page.keyboard.press('Escape');
  }

  // Check for errors
  console.log('\n=== ERRORS ===');
  if (errors.length > 0) {
    errors.forEach(e => console.log('ERROR:', e));
  } else {
    console.log('No JavaScript errors!');
  }

  await browser.close();
  process.exit(errors.length > 0 ? 1 : 0);
})();