# Flashcard Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign My Flashcard app with hybrid A→C approach: refine green/teal token system, add semantic accent colors, elevate flashcard review to full-screen focus mode, redesign vocabulary cards with clear hierarchy, add progress rings/streak fire, illustrated empty states, staggered entrance animations.

**Architecture:** Vanilla ES Modules (static server). Single-page app with hash routing. CSS custom properties for theming. Modules: state.js, api.js, tts.js, ui.js, events.js, scheduler.js, main.js. No build step, no framework.

**Tech Stack:** ES Modules, CSS Custom Properties, localStorage/IndexedDB, Web Speech API, Wiktionary/FreeDict APIs, Service Worker (offline).

**Spec:** `/home/adungx/flashcards/DESIGN.md` (updated), `/home/adungx/flashcards/PRODUCT.md`

## Global Constraints

- Must run on static server (`npx serve`, `python -m http.server`)
- ES Modules: `type="module"`, namespace imports (`import * as ui from './ui.js'`)
- No backend, no auth, no database
- Web Speech API: voice availability varies by OS/browser
- Dictionary APIs: CORS issues (non-blocking fallback to local dict)
- Single-page app with hash routing (#documents, #flashcards, #stats, #settings, #vocabulary)
- WCAG AA contrast (4.5:1 text, 3:1 large/UI)
- Focus visible: 2px brand ring + 4px bg offset
- Reduced motion respected
- Keyboard navigable everywhere

## Review Focus

1. **Dark mode contrast** — New semantic accent colors must pass WCAG AA on charcoal backgrounds
2. **Flashcard flip performance** — 3D transform must stay 60fps on mobile; no layout thrash
3. **Reduced motion** — All new animations (stagger, rings, progress) must respect `prefers-reduced-motion`
4. **Keyboard navigation** — Full-screen review mode must not trap focus; Escape returns to app
5. **localStorage migration** — Existing user data must survive redesign (vocab, settings, stats, folders)

---

### Task 1: Update Design Tokens (DESIGN.md + style.css)

**Files:**
- Modify: `DESIGN.md:10-199` (design tokens section)
- Modify: `style.css:8-199` (CSS custom properties)

**Interfaces:**
- Produces: Updated `--brand-*`, `--accent-*`, `--semantic-*` tokens consumed by all components

- [ ] **Step 1: Add semantic accent colors to DESIGN.md tokens**

```css
/* Semantic accents for different learning states */
--accent-learn:   #3b82f6;  /* Blue - new cards / learning */
--accent-review:  #f59e0b;  /* Amber - review queue */
--accent-master:  #8b5cf6;  /* Purple - mastered / easy */
--accent-streak:  #ef4444;  /* Red - streak fire */
```

- [ ] **Step 2: Add accent variants (50-900) for each semantic color in DESIGN.md**
- [ ] **Step 3: Update style.css :root and [data-theme="dark"] with new tokens**
- [ ] **Step 4: Add new radius tokens: `--radius-card: 16px`, `--radius-pill: 9999px`**
- [ ] **Step 5: Add animation tokens: `--duration-stagger: 80ms`, `--ease-stagger: cubic-bezier(0.16, 1, 0.3, 1)`**
- [ ] **Step 6: Verify tokens render by checking devtools computed styles**

**Verification:** Open `http://localhost:8080`, inspect `:root` in devtools, confirm new tokens present.

---

### Task 2: Sidebar & Header Redesign

**Files:**
- Modify: `index.html:17-82` (sidebar + header structure)
- Modify: `style.css` (sidebar, header, nav-item, theme-toggle styles)

**Interfaces:**
- Consumes: Updated design tokens from Task 1
- Produces: Refined sidebar/header markup for ui.js bindings

- [ ] **Step 1: Update sidebar HTML — add mascot illustration, collapsible brand text**
- [ ] **Step 2: Update header HTML — auto-hide on scroll, search expands inline**
- [ ] **Step 3: Write CSS for collapsed sidebar (56px rail, icon-only nav)**
- [ ] **Step 4: Write CSS for nav-item active pill: `var(--brand-100)` bg + `var(--brand-600)` text**
- [ ] **Step 5: Add sidebar transition: `width var(--duration-base) var(--ease-out)`**
- [ ] **Step 6: Add header scroll-hide: `transform: translateY(-100%)` transition**
- [ ] **Step 7: Update ui.js initUIElements() for new DOM structure**

**Verification:** Sidebar collapses/expands smoothly. Header hides on scroll down, shows on scroll up. Active nav item has pill highlight.

---

### Task 3: Flashcard Review — Full-Screen Focus Mode

**Files:**
- Modify: `index.html:127-180` (review view structure)
- Modify: `style.css` (review-card, review-actions, full-screen styles)
- Modify: `src/ui.js` (flipReviewCard, bindReviewFlip, bindGradeButtons)
- Modify: `src/events.js` (review event handlers)

**Interfaces:**
- Consumes: `state.buildReviewQueue()`, `state.getCardState()`
- Produces: Full-screen review experience with grade buttons

- [ ] **Step 1: Redesign review HTML — full viewport card, minimal chrome**
- [ ] **Step 2: Add progress ring SVG (circular, animated) for current/total**
- [ ] **Step 3: Card front: word (4xl), pronunciation (sm, muted), hint**
- [ ] **Step 4: Card back: VN meaning (2xl), EN meaning (base), example (sm), tags as pills**
- [ ] **Step 5: Grade buttons as bottom bar: 4 pills with interval labels, color-coded by accent**
- [ ] **Step 6: Add keyboard handlers: Space=flip, 1-4=grade, ←/→=nav history, Esc=exit focus**
- [ ] **Step 7: Add 3D flip spring animation with `perspective: 1000px`**
- [ ] **Step 8: Add focus trap: Tab cycles within review, Esc releases**

**Verification:** Enter review → full-screen card. Space flips. 1-4 grades and advances. ←/→ navigates history. Esc returns to flashcards view.

---

### Task 4: Vocabulary List — Card-Style Rows

**Files:**
- Modify: `index.html:228-274` (vocabulary view structure)
- Modify: `style.css` (vocab-table → card grid, row cards, empty state)
- Modify: `src/ui.js` (renderVocabularyList, renderFolderTree)

**Interfaces:**
- Consumes: `state.getCardsInFolderTree()`, `state.getFolderTree()`
- Produces: Card-based vocabulary list with inline actions

- [ ] **Step 1: Replace `<table>` with `<div class="vocab-grid">` of cards**
- [ ] **Step 2: Card layout: word (xl, semibold) → pronunciation → VN meaning (prominent) → EN meaning (muted) → tags → interval/due → action menu**
- [ ] **Step 3: Add hover/focus reveal for actions (edit, speak, move, delete)**
- [ ] **Step 4: Add staggered entrance: `--delay: calc(var(--index) * var(--duration-stagger))`**
- [ ] **Step 5: Redesign empty state — illustration + "Thêm từ đầu tiên" CTA + Ctrl+N hint**
- [ ] **Step 6: Keep folder tree sidebar; add folder card count badges**

**Verification:** Vocabulary view shows cards not table. Hover row reveals actions. Staggered entry on load. Empty state has illustration + CTA.

---

### Task 5: Stats Dashboard — Progress Rings & Streak Fire

**Files:**
- Modify: `index.html:183-225` (stats view structure)
- Modify: `style.css` (stat-card, progress-ring, streak-fire, chart styles)
- Modify: `src/ui.js` (renderStats)

**Interfaces:**
- Consumes: `state.getStats()`, `state.getReviewHistory()`
- Produces: Gamified stats with animated rings

- [ ] **Step 1: Hero stat — circular progress ring (stroke-dashoffset animation) for retention**
- [ ] **Step 2: Streak card — fire icon + animated number + "ngày liên tiếp"**
- [ ] **Step 3: 3 metric cards: total, learned, due (with brand/teal/amber accents)**
- [ ] **Step 4: Weekly bar chart — brand-500 bars, spring stagger on mount**
- [ ] **Step 5: Heatmap — 4 intensity levels (brand-100→brand-800), tooltip on hover**
- [ ] **Step 6: Add entrance animations: stats count up, rings draw, bars grow**

**Verification:** Stats view shows animated retention ring. Streak displays with fire. Bars animate on entry. Heatmap renders with tooltips.

---

### Task 6: Document Editor — Refined Preview Cards

**Files:**
- Modify: `index.html:85-124` (document editor structure)
- Modify: `style.css` (preview-cards, card gradient, lip shadow)
- Modify: `src/ui.js` (preview rendering)

**Interfaces:**
- Consumes: Editor textarea content parsed to cards
- Produces: Live preview with polished card design

- [ ] **Step 1: Preview card: `--card-gradient` bg, `--shadow-lip` border, accent top border (3px brand)**
- [ ] **Step 2: Front: word (1.5rem semibold), pronunciation badge**
- [ ] **Step 3: Back: VN meaning (1.125rem), EN meaning (0.875rem muted), separator line**
- [ ] **Step 4: Tags as inline pills (brand-100 bg, brand-700 text)**
- [ ] **Step 5: Add save button loading state (spinner + "Đang lưu...")**

**Verification:** Type in editor → preview updates live. Cards look polished with gradient + lip shadow. Save shows loading state.

---

### Task 7: Settings — Polish & Illustrations

**Files:**
- Modify: `index.html:277-397` (settings structure)
- Modify: `style.css` (theme-option cards, toggle styles, section spacing)
- Modify: `src/ui.js` (renderSettings, bindSettings)

**Interfaces:**
- Consumes: `state.getSettings()`, theme/voice handlers
- Produces: Polished settings with visual theme previews

- [ ] **Step 1: Theme options as cards with live preview (light/dark/system mini-cards)**
- [ ] **Step 2: Toggle switches: animated thumb, brand-500 track when on**
- [ ] **Step 3: Range sliders: brand-500 track, value in mono tooltip**
- [ ] **Step 4: Voice selector: show language flag + name, test button with waveform**
- [ ] **Step 5: Export/Import as icon buttons with tooltips**
- [ ] **Step 6: Danger zone: red accent, confirmation modal with typed "XÓA"**

**Verification:** Theme cards show preview. Toggles animate. Voice test plays audio. Danger zone requires typed confirmation.

---

### Task 8: Modals & Toasts — Consistent System

**Files:**
- Modify: `index.html` (folder modal, move modal, move-folder modal, dict modal)
- Modify: `style.css` (modal backdrop, content, animation, toast system)
- Modify: `src/ui.js` (openFolderModal, openMoveModal, openMoveFolderModal, showToast)

**Interfaces:**
- Consumes: Handlers from events.js
- Produces: Unified modal/toast experience

- [ ] **Step 1: Modal backdrop: `backdrop-filter: blur(4px)`, fade-in**
- [ ] **Step 2: Modal content: slide-up + fade, `--duration-base` spring**
- [ ] **Step 3: Consistent header: icon + title + subtitle, close button**
- [ ] **Step 4: Toast: slide-in from top-right, auto-dismiss 3s, action button support**
- [ ] **Step 5: Toast types: success (brand), warning (amber), error (red), info (teal)**

**Verification:** All modals animate in/out smoothly. Toasts appear top-right, stack, dismiss correctly.

---

### Task 9: Empty States — Illustrated & Actionable

**Files:**
- Modify: `index.html` (empty-state components in each view)
- Modify: `style.css` (empty-state illustration, typography, CTA button)
- Create: `src/illustrations.js` (inline SVG illustrations)

**Interfaces:**
- Produces: Reusable empty state component

- [ ] **Step 1: Create 4 inline SVG illustrations: documents, flashcards, vocabulary, stats**
- [ ] **Step 2: Empty state layout: illustration (120px) → title → description → primary CTA + shortcut hint**
- [ ] **Step 3: Apply to: documents (no cards), flashcards (no due), vocabulary (empty folder), stats (no data)**
- [ ] **Step 4: Add subtle float animation to illustrations (respects reduced-motion)**

**Verification:** Each empty view shows unique illustration + relevant CTA. Animations respect reduced-motion.

---

### Task 10: Micro-Interactions & Polish

**Files:**
- Modify: `style.css` (global transitions, hover/focus/active states)
- Modify: `src/ui.js` (stagger utilities, focus management)

**Interfaces:**
- Consumes: All components
- Produces: Cohesive interaction feel

- [ ] **Step 1: Global focus-visible: `outline: 2px solid var(--brand-500); outline-offset: 2px`**
- [ ] **Step 2: Button press: `transform: scale(0.98)` (100ms)**
- [ ] **Step 3: Card hover: `transform: translateY(-2px); box-shadow: var(--shadow-lip-lg)`**
- [ ] **Step 4: Stagger utility: `.stagger-in { animation: staggerIn var(--duration-slow) var(--ease-stagger) both; }`**
- [ ] **Step 5: Page transition: fade + slide (150ms) on view switch**
- [ ] **Step 6: Load state: skeleton screens for vocab list, stats charts**

**Verification:** Tab through app — focus rings visible. Buttons press down. Cards lift on hover. Lists stagger in. View switch animates.

---

### Task 11: Accessibility & Migration Audit

**Files:**
- Modify: All (audit pass)
- Test: Manual + axe-core

**Interfaces:**
- Verifies: WCAG AA, keyboard nav, reduced motion, data migration

- [ ] **Step 1: Run axe-core on all 5 views — fix violations**
- [ ] **Step 2: Test keyboard-only navigation end-to-end**
- [ ] **Step 3: Verify `prefers-reduced-motion` disables all animations**
- [ ] **Step 4: Test dark/light theme switch — no flash, all tokens update**
- [ ] **Step 5: Load existing localStorage data — verify vocab, folders, settings, stats intact**
- [ ] **Step 6: Test on mobile (Chrome DevTools device toolbar) — touch targets 44×44px min**

**Verification:** axe-core 0 violations. Full keyboard nav works. Reduced motion respected. Data migrates. Mobile usable.

---

## Execution Recommendation

**Subagent-driven** — Tasks 1-3 are tightly coupled (tokens → sidebar/header → review). Tasks 4-10 can parallelize after Task 1. Task 11 must run last. A fresh subagent per task with reviewer gate ensures each visual change is verified before the next builds on it.

**Plan complete and saved to `docs/superpowers/plans/2026-12-05-flashcard-redesign.md`. Please review the plan. Which execution approach would you prefer?**

- **Subagent-driven** - A fresh subagent implements each task and a fresh reviewer checks it before the next one starts, then a whole-branch review at the end. Most thorough; costs a fresh context per task and per review.
- **Native** - I implement every task myself in this session, the way this harness runs work, then one fresh reviewer on the most capable model checks the whole branch. Cheapest and fastest; no independent review until the end. Runs well with a mid-tier session model, since the plan carries the design.

**For this plan I recommend Subagent-driven**, because visual redesign tasks have high subjective risk — a reviewer catching contrast/animation issues early prevents rework cascading through 11 tasks.

Does the plan capture what you want, and which approach should we use?