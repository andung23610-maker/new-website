# Flashcards Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure the single-file flashcard app into a modular ES Modules project with separate HTML/CSS/JS files while preserving all existing functionality (flip card, tabs, autocomplete, TTS, CRUD, shuffle, import/export, localStorage persistence).

**Architecture:** Modular ES Modules with clear separation of concerns: state management, UI rendering, API integration, TTS, event handling. Entry point loads CSS and boots the main module. No bundler required - runs via `npx serve` or similar static server.

**Tech Stack:** Vanilla JS (ES Modules), CSS, HTML. External APIs: Wiktionary, FreeDict (no keys required). Web Speech API for TTS.

**Spec:** docs/superpowers/specs/2026-12-02-flashcards-restructure-design.md

## Global Constraints

- Must run via static server (`npx serve`) for ES Modules CORS compliance
- localStorage API unchanged: key `flashcardVocab`, array of `{word, meaning, category}`
- Dictionary APIs: Wiktionary (en/vi), FreeDict (en), local VN dict (500+ entries)
- TTS: Web Speech API with voice selection dropdown, rate=0.85, pitch=1.05
- Keyboard shortcuts: ArrowRight/Space/Enter=next, ArrowLeft=prev, ArrowUp/Down=flip, S=speak
- No framework, no bundler, no test runner

## Review Focus

| Input/Condition | Expected Behavior | Task |
|-----------------|-------------------|------|
| File opened via `file://` protocol | Module load fails gracefully; user guided to use `npx serve` | Task 1 |
| localStorage corrupted/invalid JSON | App recovers with empty vocab, no crash | Task 2 |
| Dictionary API timeout/network error | Autocomplete shows local-only results, no spinner hang | Task 4 |
| No English voices available in browser | TTS falls back to first available voice, test button works | Task 5 |
| Rapid keystrokes during autocomplete | Debounce prevents API flood; only last query renders | Task 4 |

---

### Task 1: Scaffold Project Structure & Entry Point

**Files:**
- Create: `index.html`
- Create: `style.css`
- Create: `src/main.js`

**Interfaces:**
- Consumes: (none - bootstrap)
- Produces: DOM ready, CSS loaded, `main.js` imports all modules and calls `init()`

- [ ] **Step 1: Write failing test** — N/A (visual bootstrap)
- [ ] **Step 2: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flashcard Học Từ Vựng - Vũ Trụ</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <script type="module" src="src/main.js"></script>
</body>
</html>
```

- [ ] **Step 3: Create empty `style.css` and `src/main.js`**
- [ ] **Step 4: Verify** — run `npx serve` and open page; no console errors
- [ ] **Step 5: Commit**

```bash
git add index.html style.css src/main.js
git commit -m "feat: scaffold project structure"
```

---

### Task 2: State Management Module

**Files:**
- Create: `src/state.js`

**Interfaces:**
- Consumes: (none)
- Produces:
  - `vocabulary: VocabItem[]` — reactive array
  - `currentIndex: number`
  - `isShuffled: boolean`
  - `shuffledIndices: number[]`
  - `editingIndex: number`
  - `load(): void` — reads localStorage
  - `save(): void` — writes localStorage
  - `add(item): void`
  - `update(index, item): void`
  - `remove(index): void`
  - `rebuildShuffled(): void`
  - `getEffectiveIndex(idx): number`
  - `getEffectiveLength(): number`

- [ ] **Step 1: Write failing test** — create `tests/state.test.js` with basic load/save/add assertions
- [ ] **Step 2: Run test** — expect FAIL (module not exist)
- [ ] **Step 3: Implement `src/state.js`** with exact signatures above
- [ ] **Step 4: Run test** — expect PASS
- [ ] **Step 5: Commit**

```bash
git add src/state.js tests/state.test.js
git commit -m "feat: state management module"
```

---

### Task 3: UI Rendering Module

**Files:**
- Create: `src/ui.js`

**Interfaces:**
- Consumes: `state` (imported), `api` (for autocomplete suggestions)
- Produces:
  - `renderCard(): void` — updates flashcard DOM
  - `renderList(): void` — updates list tab
  - `showToast(msg): void`
  - `renderAutocomplete(suggestions): void`
  - `bindUIEvents(handlers): void` — attaches click/flip/navigation
  - `populateVoiceSelect(voices): void`
  - `showTab(tabId): void`

- [ ] **Step 1: Write failing test** — DOM rendering assertions
- [ ] **Step 2: Run test** — FAIL
- [ ] **Step 3: Implement `src/ui.js`** — move all DOM manipulation from old single file
- [ ] **Step 4: Run test** — PASS
- [ ] **Step 5: Commit**

```bash
git add src/ui.js tests/ui.test.js
git commit -m "feat: UI rendering module"
```

---

### Task 4: Dictionary API Module

**Files:**
- Create: `src/api.js`

**Interfaces:**
- Consumes: (none)
- Produces:
  - `detectLanguage(text): 'en' | 'vi'`
  - `normalize(text): string`
  - `fetchWiktionary(word, lang): Promise<Suggestion[]>`
  - `fetchFreeDict(word): Promise<Suggestion[]>`
  - `fetchLocalVN(query): Suggestion[]`
  - `fetchLocalEN(query): Suggestion[]`
  - `fetchAllSuggestions(query): Promise<Suggestion[]>`

**Suggestion type:** `{ word, meaning, partOfSpeech?, example?, source?, isAWL? }`

- [ ] **Step 1: Write failing test** — mock fetch, test normalization + merge logic
- [ ] **Step 2: Run test** — FAIL
- [ ] **Step 3: Implement `src/api.js`** — port exact logic from old file (AWL list, VN_DICT, multi-source fetch, dedupe, sort)
- [ ] **Step 4: Run test** — PASS
- [ ] **Step 5: Commit**

```bash
git add src/api.js tests/api.test.js
git commit -m "feat: dictionary API module"
```

---

### Task 5: TTS Module

**Files:**
- Create: `src/tts.js`

**Interfaces:**
- Consumes: (none)
- Produces:
  - `initVoices(): void` — populates global `voices` array
  - `populateVoiceSelect(selectEl): void`
  - `speakWithNaturalVoice(text, lang?): void`
  - `testVoice(): void`

- [ ] **Step 1: Write failing test** — test rate/pitch/voice selection logic
- [ ] **Step 2: Run test** — FAIL
- [ ] **Step 3: Implement `src/tts.js`** — voice priority logic, prosody settings, speechSynthesis integration
- [ ] **Step 4: Run test** — PASS
- [ ] **Step 5: Commit**

```bash
git add src/tts.js tests/tts.test.js
git commit -m "feat: TTS module with voice selection"
```

---

### Task 6: Event Handlers & Wiring

**Files:**
- Create: `src/events.js`
- Modify: `src/main.js` (import and wire all modules)

**Interfaces:**
- Consumes: `state`, `ui`, `api`, `tts`
- Produces:
  - `init(): void` — called by main.js
  - Keyboard handler (ArrowRight/Space/Enter, ArrowLeft, ArrowUp/Down, S)
  - Autocomplete input handler (debounce 350ms)
  - Click handlers (flip, nav, tab switch, add/edit/delete, shuffle, import/export, speak, test voice, record/play if added)

- [ ] **Step 1: Write failing test** — test keyboard routing, debounce behavior
- [ ] **Step 2: Run test** — FAIL
- [ ] **Step 3: Implement `src/events.js` + wire in `src/main.js`**
- [ ] **Step 4: Run test** — PASS
- [ ] **Step 5: Commit**

```bash
git add src/events.js src/main.js tests/events.test.js
git commit -m "feat: event handlers and app wiring"
```

---

### Task 7: Styles Port & Visual Verification

**Files:**
- Modify: `style.css` (port all CSS from old single file)

**Interfaces:**
- Consumes: (none)
- Produces: Complete visual parity with old app

- [ ] **Step 1: Copy all CSS rules** from old flashcards.html into `style.css`
- [ ] **Step 2: Manual verification** — run `npx serve`, check:
  - Flip animation centered, no z-index overlap
  - Tabs switch correctly
  - Autocomplete dropdown positioned under input
  - Toast appears bottom-center
  - Voice select dropdown populated
  - Dark theme colors match
- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: port styles"
```

---

### Task 8: End-to-End Smoke Test & Polish

**Files:**
- (none new)

**Interfaces:**
- Full app integration

- [ ] **Step 1: Manual E2E** — run `npx serve`, verify:
  - Add word via input + autocomplete selection
  - Flip card, navigate prev/next
  - Shuffle toggle
  - Tab switch (card/list)
  - Edit/delete from list
  - Import/export JSON
  - TTS speak + voice select + test voice
  - localStorage persists across reload
  - Keyboard shortcuts all work
- [ ] **Step 2: Fix any regressions**
- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: complete flashcards restructure"
```