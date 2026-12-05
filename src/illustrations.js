// Empty State Illustrations
// 4 unique inline SVG illustrations for empty states

export const Illustrations = {
  // Documents view - no cards created yet
  documents: `
    <svg class="empty-state__illustration" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Stack of documents -->
      <rect x="15" y="35" width="90" height="55" rx="4" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <rect x="18" y="38" width="84" height="49" rx="3" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>
      <path d="M25 50h50M25 62h40M25 74h30" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      <!-- Pencil icon on top document -->
      <path d="M75 28 L85 18 L90 23 L80 33 Z" fill="currentColor" opacity="0.4"/>
      <path d="M82 21 L87 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      <!-- Floating plus sign -->
      <circle cx="95" cy="30" r="14" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <path d="M95 22v16M88 29h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    </svg>
  `,

  // Flashcards view - no due cards
  flashcards: `
    <svg class="empty-state__illustration" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Flashcard front face -->
      <rect x="20" y="25" width="80" height="60" rx="8" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <rect x="23" y="28" width="74" height="54" rx="6" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>
      <!-- Word placeholder lines -->
      <path d="M35 50h50M35 62h40M35 74h30" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      <!-- Flip arrow -->
      <path d="M95 55 L105 55 M100 50 L105 55 L100 60" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>
      <path d="M105 55 L95 55" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5" stroke-dasharray="4 4"/>
      <!-- Check mark floating -->
      <circle cx="90" cy="30" r="12" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <path d="M85 30 L89 34 L95 26" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
      <!-- Sparkles -->
      <path d="M15 40 L17 44 L13 44 Z" fill="currentColor" opacity="0.4" transform="rotate(-15 16 42)"/>
      <path d="M105 85 L107 89 L103 89 Z" fill="currentColor" opacity="0.4" transform="rotate(15 106 87)"/>
    </svg>
  `,

  // Vocabulary view - empty folder
  vocabulary: `
    <svg class="empty-state__illustration" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Folder -->
      <path d="M20 65 L20 95 Q20 102 27 102 H93 Q100 102 100 95 V40 Q100 33 93 33 H58 L52 25 Q50 22 46 22 H27 Q20 22 20 29 V65 Z" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <path d="M25 60 L25 90 Q25 95 30 95 H90 Q95 95 95 90 V45" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>
      <path d="M30 35 L55 35 L55 60" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>
      <!-- Empty folder lines -->
      <path d="M35 55h50M35 68h40M35 81h30" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      <!-- Floating book icon -->
      <rect x="85" y="18" width="25" height="30" rx="3" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <path d="M97.5 18v30" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
      <path d="M88 30h19M88 40h14" stroke="currentColor" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
      <!-- Plus badge -->
      <circle cx="102" cy="88" r="14" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <path d="M102 80v16M94 88h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    </svg>
  `,

  // Stats view - no data
  stats: `
    <svg class="empty-state__illustration" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Chart area -->
      <rect x="15" y="25" width="90" height="75" rx="6" stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      <!-- Y axis -->
      <path d="M25 95 L25 35 L100 95" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>
      <!-- Empty bars (dashed) -->
      <line x1="40" y1="95" x2="40" y2="75" stroke="currentColor" stroke-width="8" stroke-linecap="round" opacity="0.3" stroke-dasharray="4 8"/>
      <line x1="58" y1="95" x2="58" y2="65" stroke="currentColor" stroke-width="8" stroke-linecap="round" opacity="0.3" stroke-dasharray="4 8"/>
      <line x1="76" y1="95" x2="76" y2="55" stroke="currentColor" stroke-width="8" stroke-linecap="round" opacity="0.3" stroke-dasharray="4 8"/>
      <line x1="94" y1="95" x2="94" y2="80" stroke="currentColor" stroke-width="8" stroke-linecap="round" opacity="0.3" stroke-dasharray="4 8"/>
      <!-- Floating upward trend line -->
      <path d="M30 80 Q45 60 60 45 Q75 30 90 25" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.5" stroke-dasharray="8 6"/>
      <!-- Dots on trend line -->
      <circle cx="45" cy="60" r="4" fill="currentColor" opacity="0.5"/>
      <circle cx="60" cy="45" r="4" fill="currentColor" opacity="0.5"/>
      <circle cx="75" cy="35" r="4" fill="currentColor" opacity="0.5"/>
      <!-- Sparkle stars -->
      <path d="M15 30 L17 34 L13 34 Z" fill="currentColor" opacity="0.4" transform="rotate(-20 16 32)"/>
      <path d="M105 20 L107 24 L103 24 Z" fill="currentColor" opacity="0.4" transform="rotate(15 106 22)"/>
      <path d="M15 95 L17 99 L13 99 Z" fill="currentColor" opacity="0.3" transform="rotate(10 16 97)"/>
    </svg>
  `
};

// Helper to get illustration by key
export function getIllustration(key) {
  return Illustrations[key] || Illustrations.documents;
}