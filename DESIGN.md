# DESIGN.md — My Flashcard v2 (Luyện Nói-Inspired)

## Visual World: **Green Scholar**

A clean, Vietnamese-first vocabulary workspace inspired by luyennoi.com. Green/teal primary palette, charcoal dark theme, card-based UI with subtle shadows, distinctive mascot, checkmark feature patterns. Type leads; UI recedes.

---

## Design Tokens

### Color Palette (Light / Dark)

```css
:root {
  /* Brand - Green/Teal (Luyện Nói inspired) */
  --brand-50:  #ecfdf5;
  --brand-100: #d1fae5;
  --brand-200: #a7f3d0;
  --brand-300: #6ee7b7;
  --brand-400: #34d399;
  --brand-500: #10b981;  /* Primary accent - emerald */
  --brand-600: #059669;  /* Primary action */
  --brand-700: #047857;
  --brand-800: #065f46;
  --brand-900: #064e3b;

  /* Teal accent (secondary) */
  --teal-50:   #f0fdfa;
  --teal-100:  #ccfbf1;
  --teal-200:  #99f6e4;
  --teal-300:  #5eead4;
  --teal-400:  #2dd4bf;
  --teal-500:  #14b8a6;
  --teal-600:  #0d9488;
  --teal-700:  #0f766e;
  --teal-800:  #115e59;
  --teal-900:  #134e4a;

  /* Semantic */
  --success-500: #10b981;
  --success-600: #059669;
  --success-700: #047857;
  --warning-500: #f59e0b;
  --warning-600: #d97706;
  --warning-700: #b45309;
  --error-500:   #ef4444;
  --error-600:   #dc2626;
  --error-700:   #b91c1c;

  /* Semantic Accents — Learning States */
  /* Learn (Blue) — new cards / learning */
  --accent-learn-50:  #eff6ff;
  --accent-learn-100: #dbeafe;
  --accent-learn-200: #bfdbfe;
  --accent-learn-300: #93c5fd;
  --accent-learn-400: #60a5fa;
  --accent-learn-500: #3b82f6;
  --accent-learn-600: #2563eb;
  --accent-learn-700: #1d4ed8;
  --accent-learn-800: #1e40af;
  --accent-learn-900: #1e3a8a;

  /* Review (Amber) — review queue */
  --accent-review-50:  #fffbeb;
  --accent-review-100: #fef3c7;
  --accent-review-200: #fde68a;
  --accent-review-300: #fcd34d;
  --accent-review-400: #fbbf24;
  --accent-review-500: #f59e0b;
  --accent-review-600: #d97706;
  --accent-review-700: #b45309;
  --accent-review-800: #92400e;
  --accent-review-900: #78350f;

  /* Master (Violet) — mastered / easy */
  --accent-master-50:  #f5f3ff;
  --accent-master-100: #ede9fe;
  --accent-master-200: #ddd6fe;
  --accent-master-300: #c4b5fd;
  --accent-master-400: #a78bfa;
  --accent-master-500: #8b5cf6;
  --accent-master-600: #7c3aed;
  --accent-master-700: #6d28d9;
  --accent-master-800: #5b21b6;
  --accent-master-900: #4c1d95;

  /* Streak (Red) — streak fire */
  --accent-streak-50:  #fef2f2;
  --accent-streak-100: #fee2e2;
  --accent-streak-200: #fecaca;
  --accent-streak-300: #fca5a5;
  --accent-streak-400: #f87171;
  --accent-streak-500: #ef4444;
  --accent-streak-600: #dc2626;
  --accent-streak-700: #b91c1c;
  --accent-streak-800: #991b1b;
  --accent-streak-900: #7f1d1d;

  /* Base semantic aliases (for backward compat) */
  --accent-learn:   var(--accent-learn-500);
  --accent-review:  var(--accent-review-500);
  --accent-master:  var(--accent-master-500);
  --accent-streak:  var(--accent-streak-500);

  /* Light Theme (default) */
  --bg-primary:   #ffffff;
  --bg-secondary: #f0fdf4;  /* Subtle green tint */
  --bg-tertiary:  #dcfce7;
  --bg-hover:     #bbf7d0;
  --bg-active:    #86efac;

  --fg-primary:   #052e16;
  --fg-secondary: #14532d;
  --fg-tertiary:  #166534;
  --fg-muted:     #4ade80;
  --fg-inverse:   #ffffff;

  --border-light:  #bbf7d0;
  --border-medium: #86efac;
  --border-strong: #4ade80;

  --shadow-1: 0 1px 2px rgba(5, 46, 22, 0.04);
  --shadow-2: 0 4px 8px rgba(5, 46, 22, 0.06), 0 1px 3px rgba(5, 46, 22, 0.04);
  --shadow-3: 0 12px 24px rgba(5, 46, 22, 0.08), 0 4px 8px rgba(5, 46, 22, 0.06);
  --shadow-4: 0 24px 48px rgba(5, 46, 22, 0.1), 0 8px 16px rgba(5, 46, 22, 0.08);

  --card-gradient: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
  --card-border: #bbf7d0;

  /* Lopnoi-style card shadow (subtle, lipped) */
  --shadow-lip: 0 1px 0 rgba(5, 46, 22, 0.02), 0 2px 4px rgba(5, 46, 22, 0.03);
  --shadow-lip-sm: 0 1px 0 rgba(5, 46, 22, 0.015), 0 1px 2px rgba(5, 46, 22, 0.025);
  --shadow-lip-lg: 0 2px 0 rgba(5, 46, 22, 0.02), 0 4px 8px rgba(5, 46, 22, 0.04);

  /* Typography */
  --font-sans: 'Inter Variable', 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', monospace;

  --text-xs:    0.7rem;
  --text-sm:    0.8125rem;
  --text-base:  0.9375rem;
  --text-lg:    1.0625rem;
  --text-xl:    1.25rem;
  --text-2xl:   1.5rem;
  --text-3xl:   1.875rem;
  --text-4xl:   2.25rem;
  --text-5xl:   3rem;

  --weight-normal: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  --leading-tight: 1.25;
  --leading-snug: 1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;

  /* Spacing & Layout */
  --space-1:  0.25rem;
  --space-2:  0.5rem;
  --space-3:  0.75rem;
  --space-4:  1rem;
  --space-5:  1.25rem;
  --space-6:  1.5rem;
  --space-8:  2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;

  --sidebar-width: 280px;
  --sidebar-collapsed: 72px;
  --header-height: 60px;
  --content-max: 960px;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;
  --radius-2xl: 28px;
  --radius-full: 9999px;
  --radius-card: 16px;
  --radius-pill: 9999px;

  --elev-1: var(--shadow-1);
  --elev-2: var(--shadow-2);
  --elev-3: var(--shadow-3);
  --elev-4: var(--shadow-4);

  /* Motion */
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 350ms;
  --duration-flip: 500ms;
  --duration-stagger: 80ms;

  --ease-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-flip: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-stagger: cubic-bezier(0.16, 1, 0.3, 1);
}

/* Dark Theme - Charcoal (Luyện Nói style) */
[data-theme="dark"] {
  --bg-primary:   #0f172a;  /* slate-950 */
  --bg-secondary: #111827;  /* gray-950 */
  --bg-tertiary:  #1f2937;  /* gray-900 */
  --bg-hover:     #374151;  /* gray-800 */
  --bg-active:    #4b5563;  /* gray-700 */

  --fg-primary:   #f0fdf4;
  --fg-secondary: #dcfce7;
  --fg-tertiary:  #86efac;
  --fg-muted:     #4ade80;
  --fg-inverse:   #052e16;

  --border-light:  #1f2937;
  --border-medium: #374151;
  --border-strong: #4b5563;

  --shadow-1: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-2: 0 4px 8px rgba(0, 0, 0, 0.4), 0 1px 3px rgba(0, 0, 0, 0.3);
  --shadow-3: 0 12px 24px rgba(0, 0, 0, 0.5), 0 4px 8px rgba(0, 0, 0, 0.4);
  --shadow-4: 0 24px 48px rgba(0, 0, 0, 0.6), 0 8px 16px rgba(0, 0, 0, 0.5);

  --card-gradient: linear-gradient(135deg, #111827 0%, #0f172a 100%);
  --card-border: #1f2937;

  --shadow-lip: 0 1px 0 rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.4);
  --shadow-lip-sm: 0 1px 0 rgba(0, 0, 0, 0.25), 0 1px 2px rgba(0, 0, 0, 0.35);
  --shadow-lip-lg: 0 2px 0 rgba(0, 0, 0, 0.35), 0 4px 8px rgba(0, 0, 0, 0.45);
}

/* Low Power Mode (Luyện Nói inspired) */
[data-low-power] {
  --duration-fast: 1ms;
  --duration-base: 1ms;
  --duration-slow: 1ms;
  --duration-flip: 1ms;
  --duration-stagger: 1ms;
}

[data-low-power-held] {
  --shadow-1: 0 1px 2px rgba(0, 0, 0, 0.15);
  --shadow-2: 0 2px 4px rgba(0, 0, 0, 0.2);
  --shadow-3: 0 4px 8px rgba(0, 0, 0, 0.25);
  --shadow-4: 0 8px 16px rgba(0, 0, 0, 0.3);
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 1ms;
    --duration-base: 1ms;
    --duration-slow: 1ms;
    --duration-flip: 1ms;
    --duration-stagger: 1ms;
  }
}
```

---

## Component Specifications

### App Shell
- Grid layout: sidebar (280px) + main content
- Header: 60px, sticky, backdrop-blur, border-bottom
- Collapsed sidebar: 72px (icon only)
- Mobile: sidebar overlay, hamburger menu

### Sidebar
- Background: `var(--bg-secondary)`, border-right: `var(--border-light)`
- Brand area: mascot SVG + "My Flashcard", collapses to mascot only
- Nav items: icon + label + shortcut, rounded-xl, hover `var(--bg-hover)`
- Active: `var(--brand-100)` bg + `var(--brand-600)` text + left border accent
- Stats pill: due/learned counts, small, muted
- Theme toggle: icon button, 40px, rounded-full

### Header
- Left: menu toggle (mobile), page title (semibold)
- Center: global search (expands on focus, 280→360px)
- Right: new doc button (primary), theme toggle (icon)

### Document Editor
- Two-pane: editor (60%) + preview (40%)
- Editor: monospace, line numbers, `>>`/`<<` syntax highlighting
- Toolbar: format (bold/italic), insert (front/back), dict, TTS
- Preview cards: `var(--card-gradient)`, `var(--card-border)`, `var(--shadow-lip)`
- Card front: 1.5rem semibold, back: 1rem normal, green separator line

### Flashcard Review
- Centered card, max-width 640px, min-height 400px
- 3D flip: perspective 1000px, preserve-3d, 500ms spring
- Front: large word (3xl bold), hint text
- Back: meaning, tags as pills, SM-2 interval hint
- Grade buttons: 4 pills (Again/Hard/Good/Easy) with intervals
- Keyboard: Space=flip, 1-4=grade, ←/→=nav history

### Stats Dashboard
- 4 stat cards: total, learned, retention, streak
- Icons in colored circles (brand, teal, amber, indigo)
- Weekly bar chart: brand-500 bars, spring animation
- Heatmap: GitHub-style, 4 intensity levels (brand-100→brand-800)

### Settings
- Sections: Appearance, Limits, Audio, Data
- Theme: 3 radio cards (Light/Dark/System) with preview
- Toggles: sidebar collapse, completion sound
- Sliders: daily new/review limits, TTS rate
- Voice selector: dropdown with test button
- Export/Import: JSON, CSV, Anki .apkg
- Danger zone: clear all data (confirmation modal)

### Buttons
- **Primary**: `var(--brand-600)` bg, white text, hover `var(--brand-700)`
- **Secondary**: `var(--bg-tertiary)` bg, `var(--fg-secondary)` text, border `var(--border-medium)`
- **Ghost**: transparent, `var(--fg-tertiary)`, hover `var(--bg-tertiary)`
- **Danger**: transparent, `var(--error-600)` text, border `var(--error-500)`, hover filled
- **Success/Warning**: `var(--success-700)`/`var(--warning-700)` bg, white text
- Sizes: sm (2.5rem h), base (3rem h), lg (3.5rem h)
- Press state: `transform: scale(0.98)` (ln-press feel)

### Inputs
- Base: `var(--bg-primary)` bg, `var(--border-medium)` border, focus `var(--brand-500)` ring
- Search: expands on focus, search icon left
- Range: accent `var(--brand-500)`, value display mono
- Select: native, styled to match inputs

### Toast
- Fixed top-right, slide-in animation
- Types: success (brand), warning (amber), error (red), info (teal)
- Left border accent, icon, message, dismiss button

### Dictionary Modal
- Centered, max-w-2xl, max-h-80vh
- Search input with loading spinner
- Results: word + pronunciation + meaning + examples
- Click to insert into editor

### Keyboard Shortcuts
- Ctrl/Cmd+1-4: view switch
- Ctrl/Cmd+N: new doc
- Ctrl/Cmd+K: search
- Ctrl/Cmd+S: save
- Ctrl/Cmd+D: dictionary
- Ctrl/Cmd+T: TTS
- Ctrl/Cmd+Shift+T: theme toggle
- Space: flip (review)
- 1-4: grade (review)
- ←/→: prev/next (review)
- Escape: close modals

---

## SM-2 Algorithm
- easeFactor: 2.5 initial, min 1.3
- Grades: 0=Again, 1=Hard, 3=Good, 5=Easy
- Intervals: 1min, 10min, 1day, 6days, then ×easeFactor
- Queue: due cards first, then new cards up to daily limit
- Persistence: localStorage + IndexedDB for large decks

---

## Responsive Breakpoints
- Mobile: < 640px (sidebar overlay, stacked layouts)
- Tablet: 640-1024px (sidebar collapsible, 2-col stats)
- Desktop: > 1024px (full sidebar, 4-col stats, 2-col charts)

---

## Accessibility
- WCAG AA contrast (4.5:1 text, 3:1 large/UI)
- Focus visible: 2px brand ring + 4px bg offset
- ARIA labels on all icon buttons
- Live regions for review progress
- Reduced motion respected
- Keyboard navigable everywhere