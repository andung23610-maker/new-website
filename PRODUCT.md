# PRODUCT.md — My Flashcard v2

## Product Identity

**Name:** My Flashcard  
**Tagline:** Học từ vựng như một nhà nghiên cứu  
**Mode:** Operate (app UI — visitor completes learning tasks)

## Core Purpose

A clean, research-grade vocabulary flashcard web app for Vietnamese learners of English. Inspired by RemNote's minimal aesthetic: sidebar navigation, document-style card creation, spaced repetition, dark/light themes, keyboard-first workflow. Built for serious self-study.

## Primary User

- Vietnamese speakers learning English vocabulary seriously
- Students, researchers, professionals who value clean tools
- Desktop-first with mobile support
- Keyboard-power-user friendly

## Key Features (Product Truth)

1. **Sidebar Navigation** — Documents, Flashcards, Stats, Settings
2. **Document-Style Editor** — Create cards in a note-like interface (RemNote style: `>>` for front, `<<` for back)
3. **Flashcard Review** — Clean card flip, spaced repetition scheduling (SM-2 algorithm)
4. **Dictionary Integration** — Wiktionary, local VN/EN dict, autocomplete with VN meanings
5. **Text-to-Speech** — Natural voices, keyboard trigger
6. **Progress Analytics** — Due cards, streak, retention rate, heatmap calendar
7. **Import/Export** — JSON, CSV, Anki deck (.apkg)
8. **Themes** — Light, Dark, System (persisted)
9. **Keyboard Shortcuts** — Full app navigable without mouse
10. **Persistence** — localStorage + IndexedDB for large decks

## Current Tech Stack

- Vanilla ES Modules (static server required)
- No build step, no framework
- CSS custom properties for theming (light/dark)
- Modules: `state.js`, `api.js`, `tts.js`, `ui.js`, `events.js`, `scheduler.js`, `main.js`

## Constraints & Invariants

- Must run on static server (`npx serve`, `python -m http.server`)
- ES Modules: `type="module"`, namespace imports
- No backend, no auth, no database
- Web Speech API: voice availability varies by OS/browser
- Dictionary APIs: CORS issues (non-blocking fallback to local dict)
- Single-page app with hash routing (#documents, #flashcards, #stats, #settings)

## Brand / Visual Direction (RemNote-Inspired)

- **Typography:** Inter (variable), JetBrains Mono for code
- **Colors:** Neutral grays, single accent (indigo `#4f46e5`), semantic colors (success green, warning amber, error red)
- **Elevation:** Subtle shadows (0 1px 3px, 0 4px 12px, 0 12px 24px)
- **Radius:** 8px base, 12px cards, 16px modals
- **Spacing:** 4px base unit, consistent scale
- **Motion:** 150ms fast, 250ms base, 400ms slow; reduced-motion support
- **Feel:** Calm, professional, academic — not playful/cosmic

## What "Better" Means for This Redesign

- RemNote-level polish: clean sidebar, document editor, review queue
- Light/dark themes that feel native
- Spaced repetition algorithm (not just linear next/prev)
- Document-style card creation (more powerful than single input)
- Keyboard-first: every action has a shortcut
- Progress visualization (heatmap, stats)
- Professional typography and spacing