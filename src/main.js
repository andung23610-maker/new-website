// Main Entry Point v2
// Bootstrap the application

import * as events from './events.js';

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => events.init());
} else {
  events.init();
}

// Handle visibility change to refresh review queue
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    // Rebuild review queue when tab becomes visible
    import('./state.js').then(({ state }) => {
      state.buildReviewQueue();
      import('./ui.js').then((uiModule) => {
        uiModule.renderReview();
        uiModule.updateSidebarStats();
      });
    });
  }
});

// Handle theme change from system preference
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  const settings = localStorage.getItem('flashcardV2_settings');
  if (settings) {
    const parsed = JSON.parse(settings);
    if (parsed.theme === 'system') {
      import('./ui.js').then((uiModule) => uiModule.applyTheme('system'));
    }
  }
});

// Service Worker registration for offline support (optional)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // SW registration failed - not critical
    });
  });
}

console.log('🚀 My Flashcard v2 initialized');