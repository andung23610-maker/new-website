// UI Module v2
// All DOM rendering and UI state management

import { state } from './state.js';
import { tts } from './tts.js';
import { calculateNextInterval } from './scheduler.js';
import * as Illustrations from './illustrations.js';

// DOM element references
let elements = {};

// Initialize DOM references
export function initUIElements() {
  elements = {
    // Sidebar
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebar-overlay'),
    sidebarCollapseBtn: document.getElementById('sidebar-collapse-btn'),
    menuToggle: document.getElementById('menu-toggle'),
    navItems: document.querySelectorAll('.nav-item'),
    themeToggle: document.getElementById('theme-toggle'),
    statDue: document.getElementById('stat-due'),
    statLearned: document.getElementById('stat-learned'),

    // Header
    header: document.getElementById('app-header'),
    viewTitle: document.getElementById('view-title'),
    globalSearch: document.getElementById('global-search'),
    searchBox: document.getElementById('search-box'),
    searchToggle: document.getElementById('search-toggle'),
    newDocBtn: document.getElementById('new-doc-btn'),
    // Mobile header
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    mobileViewTitle: document.getElementById('mobile-view-title'),
    mobileGlobalSearch: document.getElementById('mobile-global-search'),
    mobileSearchBox: document.getElementById('mobile-search-box'),
    mobileSearchToggle: document.getElementById('mobile-search-toggle'),
    mobileNewDocBtn: document.getElementById('mobile-new-doc-btn'),

    // View: Documents
    viewDocuments: document.getElementById('view-documents'),
    editorTextarea: document.getElementById('editor-textarea'),
    editorWordCount: document.getElementById('editor-word-count'),
    editorSaved: document.getElementById('editor-saved'),
    previewCards: document.getElementById('preview-cards'),
    saveCardsBtn: document.getElementById('save-cards-btn'),
    previewSpeak: document.getElementById('preview-speak'),
    documentsEmptyState: document.getElementById('documents-empty-state'),
    documentsEmptyCta: document.getElementById('documents-empty-cta'),

    // View: Flashcards
    viewFlashcards: document.getElementById('view-flashcards'),
    reviewCurrent: document.getElementById('review-current'),
    reviewTotal: document.getElementById('review-total'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    reviewCardContainer: document.getElementById('review-card-container'),
    reviewFlashcard: document.getElementById('review-flashcard'),
    reviewCardFront: document.getElementById('review-card-front'),
    reviewCardBack: document.getElementById('review-card-back'),
    reviewWord: document.getElementById('review-word'),
    reviewPronunciation: document.getElementById('review-pronunciation'),
    reviewMeaningVn: document.getElementById('review-meaning-vn'),
    reviewMeaningEn: document.getElementById('review-meaning-en'),
    reviewExample: document.getElementById('review-example'),
    reviewTags: document.getElementById('review-tags'),
    reviewFrontHint: document.getElementById('review-front-hint'),
    reviewBackHint: document.getElementById('review-back-hint'),
    reviewGradeBar: document.getElementById('review-grade-bar'),
    gradePills: document.querySelectorAll('.grade-pill'),
    intervalAgain: document.getElementById('interval-again'),
    intervalHard: document.getElementById('interval-hard'),
    intervalGood: document.getElementById('interval-good'),
    intervalEasy: document.getElementById('interval-easy'),
    progressRingFg: document.querySelector('.progress-ring__fg'),
    flashcardsEmptyState: document.getElementById('flashcards-empty-state'),
    flashcardsEmptyCta: document.getElementById('flashcards-empty-cta'),

    // View: Stats
    viewStats: document.getElementById('view-stats'),
    statTotalCards: document.getElementById('stat-total-cards'),
    statLearnedCards: document.getElementById('stat-learned-cards'),
    statRetention: document.getElementById('stat-retention'),
    statStreak: document.getElementById('stat-streak'),
    statRetentionRing: document.getElementById('stat-retention-ring'),
    statStreakFire: document.getElementById('stat-streak-fire'),
    statDueCards: document.getElementById('stat-due-cards'),
    retentionDesc: document.getElementById('retention-desc'),
    streakDesc: document.getElementById('streak-desc'),
    progressRingFgLarge: document.querySelector('.progress-ring__fg-large'),
    weeklyChart: document.getElementById('weekly-chart'),
    heatmap: document.getElementById('heatmap'),
    statsEmptyState: document.getElementById('stats-empty-state'),
    statsEmptyCta: document.getElementById('stats-empty-cta'),

    // View: Vocabulary
    viewVocabulary: document.getElementById('view-vocabulary'),
    vocabSearch: document.getElementById('vocab-search'),
    vocabGrid: document.getElementById('vocab-grid'),
    vocabEmptyState: document.getElementById('vocab-empty-state'),
    vocabSidebar: document.getElementById('vocab-sidebar'),
    vocabFolderTree: document.getElementById('vocab-folder-tree'),
    vocabCurrentFolderTitle: document.getElementById('vocab-current-folder-title'),
    vocabAddFolderBtn: document.getElementById('vocab-add-folder-btn'),
    vocabEmptyCta: document.getElementById('vocab-empty-cta'),

    // View: Settings
    viewSettings: document.getElementById('view-settings'),
    themeOptions: document.querySelectorAll('input[name="theme"]'),
    sidebarCollapsed: document.getElementById('sidebar-collapsed'),
    dailyNewLimit: document.getElementById('daily-new-limit'),
    dailyNewLimitValue: document.getElementById('daily-new-limit-value'),
    dailyReviewLimit: document.getElementById('daily-review-limit'),
    dailyReviewLimitValue: document.getElementById('daily-review-limit-value'),
    completionSound: document.getElementById('completion-sound'),
    ttsVoiceSelect: document.getElementById('tts-voice-select'),
    ttsRate: document.getElementById('tts-rate'),
    ttsRateValue: document.getElementById('tts-rate-value'),
    testVoiceBtn: document.getElementById('test-voice-btn'),
    exportJsonBtn: document.getElementById('export-json-btn'),
    exportCsvBtn: document.getElementById('export-csv-btn'),
    exportAnkiBtn: document.getElementById('export-anki-btn'),
    importFile: document.getElementById('import-file'),
    clearDataBtn: document.getElementById('clear-data-btn'),
    // Danger modal
    dangerModal: document.getElementById('danger-modal'),
    dangerConfirmInput: document.getElementById('danger-confirm-input'),
    dangerConfirmBtn: document.getElementById('danger-confirm-btn'),
    dangerCancelBtn: document.getElementById('danger-cancel-btn'),
    dangerModalClose: document.querySelector('.danger-modal__close'),

    // Toast
    toastContainer: document.getElementById('toast-container'),

    // Dictionary Modal
    dictModal: document.getElementById('dict-modal'),
    dictModalClose: document.querySelector('#dict-modal .modal__close'),
    dictSearchInput: document.getElementById('dict-search-input'),
    dictResults: document.getElementById('dict-results'),
    dictSearchLoading: document.querySelector('.dict-search-loading'),

    // Folder Modal
    folderModal: document.getElementById('folder-modal'),
    folderModalClose: document.querySelector('#folder-modal .modal__close'),
    folderForm: document.getElementById('folder-form'),
    folderNameInput: document.getElementById('folder-name-input'),
    folderParentSelect: document.getElementById('folder-parent-select'),
    folderCancelBtn: document.getElementById('folder-cancel-btn'),
    folderSaveBtn: document.getElementById('folder-save-btn'),

    // Move Vocabulary Modal
    moveModal: document.getElementById('move-modal'),
    moveModalClose: document.querySelector('#move-modal .modal__close'),
    moveFolderList: document.getElementById('move-folder-list'),
    moveModalInfo: document.getElementById('move-modal-info'),
    moveCancelBtn: document.getElementById('move-cancel-btn'),
    moveConfirmBtn: document.getElementById('move-confirm-btn'),

    // Move Folder (as parent) Modal
    moveFolderModal: document.getElementById('move-folder-modal'),
    moveFolderModalClose: document.querySelector('#move-folder-modal .modal__close'),
    moveFolderList2: document.getElementById('move-folder-list-2'),
    moveFolderCancelBtn: document.getElementById('move-folder-cancel-btn'),
    moveFolderConfirmBtn: document.getElementById('move-folder-confirm-btn'),

    // Danger Modal
    dangerModal: document.getElementById('danger-modal'),
    dangerModalClose: document.querySelector('#danger-modal .modal__close'),
    dangerConfirmInput: document.getElementById('danger-confirm-input'),
    dangerConfirmBtn: document.getElementById('danger-confirm-btn'),
    dangerCancelBtn: document.getElementById('danger-cancel-btn')
  };

  // Initialize empty state illustrations
  initEmptyStateIllustrations();
}

function initEmptyStateIllustrations() {
  // Documents empty state
  if (elements.documentsEmptyState) {
    const wrapper = elements.documentsEmptyState.querySelector('.empty-state__illustration-wrapper');
    if (wrapper) wrapper.innerHTML = Illustrations.getIllustration('documents');
  }
  // Flashcards empty state
  if (elements.flashcardsEmptyState) {
    const wrapper = elements.flashcardsEmptyState.querySelector('.empty-state__illustration-wrapper');
    if (wrapper) wrapper.innerHTML = Illustrations.getIllustration('flashcards');
  }
  // Vocabulary empty state
  if (elements.vocabEmptyState) {
    const wrapper = elements.vocabEmptyState.querySelector('.empty-state__illustration-wrapper');
    if (wrapper) wrapper.innerHTML = Illustrations.getIllustration('vocabulary');
  }
  // Stats empty state
  if (elements.statsEmptyState) {
    const wrapper = elements.statsEmptyState.querySelector('.empty-state__illustration-wrapper');
    if (wrapper) wrapper.innerHTML = Illustrations.getIllustration('stats');
  }
}

// ----- Toast System -----
export function showToast(message, type = 'info', options = {}) {
  const container = elements.toastContainer;
  if (!container) return;

  const toast = document.createElement('div');
  // Map old type names to new ones
  const typeMap = { success: 'success', error: 'error', warning: 'warning', info: 'info' };
  const toastType = typeMap[type] || 'info';
  toast.className = `toast toast--${toastType}`;

  const icons = {
    success: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
    error: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  let actionHtml = '';
  if (options.action) {
    actionHtml = `<button class="toast__action" type="button">${escapeHtml(options.action.label)}</button>`;
  }

  toast.innerHTML = `
    ${icons[toastType] || icons.info}
    <div class="toast__content">
      <div class="toast__message">${escapeHtml(message)}</div>
      ${actionHtml}
    </div>
    <button class="toast__close" aria-label="Đóng">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  `;

  const closeBtn = toast.querySelector('.toast__close');
  const removeToast = () => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 200);
  };

  closeBtn.addEventListener('click', removeToast);

  if (options.action) {
    const actionBtn = toast.querySelector('.toast__action');
    actionBtn.addEventListener('click', () => {
      options.action.handler();
      removeToast();
    });
  }

  container.appendChild(toast);

  // Auto remove
  const duration = type === 'error' ? 5000 : 3000;
  setTimeout(() => {
    if (toast.parentNode) {
      removeToast();
    }
  }, duration);
}

// ----- Theme -----
export function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  } else {
    root.setAttribute('data-theme', theme);
  }
  updateThemeToggleIcon();
}

function updateThemeToggleIcon() {
  const toggle = elements.themeToggle;
  if (!toggle) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  toggle.querySelector('.icon-sun').style.display = isDark ? 'block' : 'none';
  toggle.querySelector('.icon-moon').style.display = isDark ? 'none' : 'block';
}

// ----- Sidebar -----
export function toggleSidebar() {
  const sidebar = elements.sidebar;
  const overlay = elements.sidebarOverlay;
  const menuToggle = elements.menuToggle;
  const mobileMenuToggle = elements.mobileMenuToggle;

  const isOpen = sidebar.classList.toggle('open');
  overlay.classList.toggle('visible', isOpen);
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
  mobileMenuToggle?.setAttribute('aria-expanded', String(isOpen));
}

export function updateSidebarStats() {
  const stats = state.getStats();
  if (elements.statDue) elements.statDue.textContent = state.getDueCards().length;
  if (elements.statLearned) elements.statLearned.textContent = stats.learnedCards;
  if (elements.statTotalCards) elements.statTotalCards.textContent = stats.totalCards;
}

// ----- View Management -----
const viewTitles = {
  documents: 'Tài liệu',
  flashcards: 'Học thẻ',
  stats: 'Thống kê',
  vocabulary: 'Từ vựng',
  settings: 'Cài đặt'
};

function updateViewUI(viewName) {
  // Hide all views
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.remove('active');
    n.setAttribute('aria-selected', 'false');
  });

  // Show target view
  const viewEl = document.getElementById(`view-${viewName}`);
  const navItem = document.querySelector(`.nav-item[data-view="${viewName}"]`);
  if (viewEl) viewEl.classList.remove('hidden');
  if (navItem) {
    navItem.classList.add('active');
    navItem.setAttribute('aria-selected', 'true');
  }

  // Update titles (desktop + mobile)
  const title = viewTitles[viewName] || viewName;
  if (elements.viewTitle) elements.viewTitle.textContent = title;
  if (elements.mobileViewTitle) elements.mobileViewTitle.textContent = title;

  state.setView(viewName);

  // Close mobile sidebar
  elements.sidebar?.classList.remove('open');
  elements.sidebarOverlay?.classList.remove('visible');
  elements.menuToggle?.setAttribute('aria-expanded', 'false');
  elements.mobileMenuToggle?.setAttribute('aria-expanded', 'false');
}

export function switchView(viewName) {
  updateViewUI(viewName);

  // Trigger view-specific renders
  if (viewName === 'documents') {
    renderEditor();
    renderPreview();
  } else if (viewName === 'stats') {
    showStatsSkeleton();
    requestAnimationFrame(() => renderStats());
  } else if (viewName === 'settings') {
    renderSettings();
  } else if (viewName === 'flashcards') {
    renderReview();
  } else if (viewName === 'vocabulary') {
    showVocabSkeleton();
    requestAnimationFrame(() => {
      renderVocabularyList();
      const tree = state.getFolderTree();
      renderFolderTree(tree, onFolderSelect);
      setCurrentFolderTitle(currentFolderId);
    });
  }
  updateScrollContainer();
}

// Backward compatibility
export function showView(viewName) {
  switchView(viewName);
}

// ----- Editor -----
export function renderEditor() {
  if (!elements.editorTextarea) return;
  elements.editorTextarea.value = state.getEditorContent();
  updateEditorStats();
}

function updateEditorStats() {
  const content = state.getEditorContent();
  const cards = parseCardsFromText(content);
  if (elements.editorWordCount) {
    elements.editorWordCount.textContent = `${cards.length} thẻ`;
  }
  if (elements.editorSaved) {
    elements.editorSaved.textContent = state.isDirty() ? 'Chưa lưu' : 'Đã lưu';
    elements.editorSaved.classList.toggle('dirty', state.isDirty());
  }
}

export function bindEditorInput(handler) {
  if (elements.editorTextarea) {
    elements.editorTextarea.addEventListener('input', () => {
      state.setEditorContent(elements.editorTextarea.value);
      updateEditorStats();
      if (handler) handler();
    });
  }
}

function parseCardsFromText(text) {
  const cards = [];
  const lines = text.split('\n');
  let currentFront = '';
  let currentBack = '';
  let inFront = false;

  for (const line of lines) {
    if (line.startsWith('>>')) {
      if (currentFront || currentBack) {
        cards.push({ front: currentFront.trim(), back: currentBack.trim() });
      }
      currentFront = line.slice(2).trim();
      currentBack = '';
      inFront = true;
    } else if (line.startsWith('<<')) {
      currentBack = line.slice(2).trim();
      inFront = false;
    } else if (inFront) {
      currentFront += '\n' + line;
    } else {
      currentBack += '\n' + line;
    }
  }
  if (currentFront || currentBack) {
    cards.push({ front: currentFront.trim(), back: currentBack.trim() });
  }
  return cards.filter(c => c.front || c.back);
}

export function renderPreview() {
  if (!elements.previewCards) return;
  const cards = parseCardsFromText(state.getEditorContent());
  const emptyState = elements.documentsEmptyState;

  if (cards.length === 0) {
    elements.previewCards.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  elements.previewCards.innerHTML = cards.map((card, i) => {
    const pronunciation = extractPronunciation(card.back);
    const { meaningVn, meaningEn } = parseBackContent(card.back);
    const tags = card.tags || [];
    const staggerDelay = i * 80; // var(--duration-stagger) = 80ms

    return `
      <div class="preview-card stagger-in" role="listitem" data-index="${i}" style="animation-delay: ${staggerDelay}ms;">
        <div class="preview-card__front">
          <span class="preview-card__word">${escapeHtml(card.front)}</span>
          ${pronunciation ? `<span class="preview-card__pronunciation">${escapeHtml(pronunciation)}</span>` : ''}
        </div>
        <div class="preview-card__separator"></div>
        <div class="preview-card__back">
          <p class="preview-card__meaning-vn">${escapeHtml(meaningVn || card.back)}</p>
          ${meaningEn ? `<p class="preview-card__meaning-en">${escapeHtml(meaningEn)}</p>` : ''}
          ${tags.length > 0 ? `
            <div class="preview-card__tags">
              ${tags.map(tag => `<span class="preview-card__tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

export function bindSaveCards(handler) {
  if (elements.saveCardsBtn) {
    elements.saveCardsBtn.addEventListener('click', () => {
      setSaveLoading(true);
      try {
        handler();
      } finally {
        setSaveLoading(false);
      }
    });
  }
}

export function setSaveLoading(loading) {
  if (!elements.saveCardsBtn) return;
  if (loading) {
    // Store original content for restoration
    if (!elements.saveCardsBtn.dataset.originalHtml) {
      elements.saveCardsBtn.dataset.originalHtml = elements.saveCardsBtn.innerHTML;
    }
    elements.saveCardsBtn.classList.add('btn--loading');
    elements.saveCardsBtn.innerHTML = `
      <span class="btn__text">Lưu thẻ</span>
      <span class="btn__loading-text">Đang lưu...</span>
    `;
    elements.saveCardsBtn.disabled = true;
  } else {
    elements.saveCardsBtn.classList.remove('btn--loading');
    // Restore original content
    elements.saveCardsBtn.innerHTML = elements.saveCardsBtn.dataset.originalHtml || 'Lưu thẻ';
    elements.saveCardsBtn.disabled = false;
  }
}

export function bindPreviewSpeak(handler) {
  if (elements.previewSpeak) {
    elements.previewSpeak.addEventListener('click', handler);
  }
}

// Save cards from editor to vocabulary
export function saveCardsFromEditor() {
  const cards = parseCardsFromText(state.getEditorContent());
  let added = 0;
  for (const card of cards) {
    if (card.front && card.back) {
      state.addCard(card.front, card.back);
      added++;
    }
  }
  state.markEditorSaved();
  renderEditor();
  renderPreview();
  updateSidebarStats();
  return added;
}

// ----- Review (Flashcards) -----
export function renderReview() {
  const progress = state.getReviewProgress();
  const card = progress.card;

  // Update progress numbers
  if (elements.reviewCurrent) elements.reviewCurrent.textContent = progress.current || 0;
  if (elements.reviewTotal) elements.reviewTotal.textContent = progress.total || 0;

  // Update progress ring
  updateProgressRing(progress.current || 0, progress.total || 0);

  const flashcardsEmptyState = elements.flashcardsEmptyState;
  const reviewFlashcard = elements.reviewFlashcard;

  if (!card) {
    // Show empty state, hide flashcard
    if (flashcardsEmptyState) flashcardsEmptyState.classList.remove('hidden');
    if (reviewFlashcard) reviewFlashcard.style.display = 'none';
    if (elements.reviewGradeBar) elements.reviewGradeBar.style.display = 'none';
    if (elements.reviewShortcuts) elements.reviewShortcuts.style.display = 'none';
    setReviewActionsDisabled(true);
    return;
  }

  // Hide empty state, show flashcard
  if (flashcardsEmptyState) flashcardsEmptyState.classList.add('hidden');
  if (reviewFlashcard) reviewFlashcard.style.display = '';
  if (elements.reviewGradeBar) elements.reviewGradeBar.style.display = '';
  if (elements.reviewShortcuts) elements.reviewShortcuts.style.display = '';
  setReviewActionsDisabled(false);

  // Front face
  if (elements.reviewWord) elements.reviewWord.textContent = card.front;

  // Pronunciation (try to extract from back or generate)
  const pronunciation = extractPronunciation(card.back);
  if (elements.reviewPronunciation) {
    elements.reviewPronunciation.textContent = pronunciation || '';
    elements.reviewPronunciation.style.display = pronunciation ? 'inline-block' : 'none';
  }

  // Back face
  const { meaningVn, meaningEn, example } = parseBackContent(card.back);
  if (elements.reviewMeaningVn) elements.reviewMeaningVn.textContent = meaningVn || card.back;
  if (elements.reviewMeaningEn) elements.reviewMeaningEn.textContent = meaningEn || '';
  if (elements.reviewMeaningEn) elements.reviewMeaningEn.style.display = meaningEn ? 'block' : 'none';
  if (elements.reviewExample) {
    elements.reviewExample.textContent = example || '';
    elements.reviewExample.style.display = example ? 'block' : 'none';
  }

  // Tags
  if (elements.reviewTags) {
    if (card.tags && card.tags.length > 0) {
      elements.reviewTags.innerHTML = card.tags.map(tag =>
        `<span class="review-card-tag">${escapeHtml(tag)}</span>`
      ).join('');
    } else {
      elements.reviewTags.innerHTML = '';
    }
  }

  // Update interval labels on grade pills
  updateGradeIntervals(card);

  // Reset flip
  if (elements.reviewFlashcard) elements.reviewFlashcard.classList.remove('flipped');
  if (elements.reviewCardBack) elements.reviewCardBack.setAttribute('aria-hidden', 'true');
  if (elements.reviewCardFront) elements.reviewCardFront.setAttribute('aria-hidden', 'false');
  if (elements.reviewFlashcard) elements.reviewFlashcard.setAttribute('aria-pressed', 'false');
}

function updateProgressRing(current, total) {
  if (!elements.progressRingFg) return;
  const circumference = 2 * Math.PI * 44; // 276.46
  const progress = total > 0 ? current / total : 0;
  const offset = circumference * (1 - progress);
  elements.progressRingFg.style.strokeDashoffset = offset;
  // Update ARIA progressbar value
  const progressRing = document.querySelector('.review-progress-ring');
  if (progressRing) {
    const percentage = Math.round(progress * 100);
    progressRing.setAttribute('aria-valuenow', percentage);
  }
}

function extractPronunciation(backContent) {
  // Try to find pronunciation in brackets like [/word/] or (word)
  const bracketMatch = backContent.match(/[\[\(]([\/\\][^\]]+[\/\\])[\]\)]/);
  if (bracketMatch) return bracketMatch[1];
  const parenMatch = backContent.match(/[\[\(]([^\]\)]+)[\]\)]/);
  if (parenMatch && parenMatch[1].length < 30) return parenMatch[1];
  return '';
}

function parseBackContent(backContent) {
  // Parse back content for VN meaning, EN meaning, example
  // Format could be: "VN meaning | EN meaning" or "VN meaning\nEN meaning\nExample: ..."
  let meaningVn = backContent;
  let meaningEn = '';
  let example = '';

  // Try to split by common separators
  const pipeSplit = backContent.split('|').map(s => s.trim());
  if (pipeSplit.length >= 2) {
    meaningVn = pipeSplit[0];
    meaningEn = pipeSplit.slice(1).join(' | ');
  }

  // Try to find example (lines starting with "Ví dụ:", "Example:", "➤", "→")
  const lines = backContent.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^(ví dụ|example|➤|→|>>)\s*/i.test(trimmed)) {
      example = trimmed.replace(/^(ví dụ|example|➤|→|>>)\s*/i, '');
      break;
    }
  }

  return { meaningVn, meaningEn, example };
}

function updateGradeIntervals(card) {
  const cardState = state.getCardState(card.id);
  if (!cardState) return;

  // Use scheduler's canonical calculateNextInterval for accurate labels
  const grades = [0, 1, 3, 5];
  const intervals = grades.map(g => calculateNextInterval(cardState, g).interval);

  if (elements.intervalAgain) elements.intervalAgain.textContent = formatInterval(intervals[0]);
  if (elements.intervalHard) elements.intervalHard.textContent = formatInterval(intervals[1]);
  if (elements.intervalGood) elements.intervalGood.textContent = formatInterval(intervals[2]);
  if (elements.intervalEasy) elements.intervalEasy.textContent = formatInterval(intervals[3]);
}

function formatInterval(days) {
  // Match scheduler's formatInterval: minutes(p), hours(g), days(ng), weeks(tuần), months(tháng), years(năm)
  if (days < 1/1440) return '<1p';
  if (days < 1/60) return `${Math.round(days * 1440)}p`;
  if (days < 1) return `${Math.round(days * 24)}g`;
  if (days < 7) return `${Math.round(days)}ng`;
  if (days < 30) return `${Math.round(days / 7)}tuần`;
  if (days < 365) return `${Math.round(days / 30)}tháng`;
  return `${Math.round(days / 365)}năm`;
}

function setReviewActionsDisabled(disabled) {
  elements.gradePills?.forEach(btn => btn.disabled = disabled);
}

export function flipReviewCard() {
  const card = elements.reviewFlashcard;
  if (!card) return;
  const isFlipped = card.classList.toggle('flipped');
  card.setAttribute('aria-pressed', String(isFlipped));
  if (elements.reviewCardBack) elements.reviewCardBack.setAttribute('aria-hidden', String(!isFlipped));
  if (elements.reviewCardFront) elements.reviewCardFront.setAttribute('aria-hidden', String(isFlipped));
}

export function bindReviewFlip(handler) {
  if (elements.reviewFlashcard) {
    elements.reviewFlashcard.addEventListener('click', handler);
    elements.reviewFlashcard.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handler();
      }
    });
  }
}

export function bindGradeButtons(handler) {
  elements.gradePills?.forEach(btn => {
    btn.addEventListener('click', () => {
      const grade = parseInt(btn.dataset.grade, 10);
      handler(grade);
    });
  });
}

export function bindFilterButtons(handler) {
  elements.filterBtns?.forEach(btn => {
    btn.addEventListener('click', () => {
      elements.filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      handler(btn.dataset.filter);
    });
  });
}

// ----- Stats -----
export function renderStats() {
  const stats = state.getStats();
  const dueCount = state.getDueCards().length;
  const statsEmptyState = elements.statsEmptyState;
  const statsDashboard = document.querySelector('.stats-dashboard');

  // Show empty state if no cards at all
  if (stats.totalCards === 0) {
    if (statsEmptyState) statsEmptyState.classList.remove('hidden');
    if (statsDashboard) statsDashboard.style.display = 'none';
    hideStatsSkeleton();
    return;
  }

  // Hide empty state, show dashboard
  if (statsEmptyState) statsEmptyState.classList.add('hidden');
  if (statsDashboard) statsDashboard.style.display = '';

  // Animate metric cards with count-up
  animateCountUp(elements.statTotalCards, stats.totalCards);
  animateCountUp(elements.statLearnedCards, stats.learnedCards);
  animateCountUp(elements.statDueCards, dueCount);
  animateCountUp(elements.statStreakFire, stats.streak);

  // Legacy elements (keep for compatibility)
  if (elements.statRetention) elements.statRetention.textContent = stats.retention + '%';
  if (elements.statStreak) elements.statStreak.textContent = stats.streak;

  // Hero retention ring
  animateRetentionRing(stats.retention);

  // Streak description
  updateStreakDesc(stats.streak);

  // Retention description
  updateRetentionDesc(stats.retention, stats.totalReviews);

  // Charts
  renderWeeklyChart(stats.weeklyData);
  renderHeatmap(stats.heatmapData);

  hideStatsSkeleton();
}

export function showStatsSkeleton() {
  const statsDashboard = document.querySelector('.stats-dashboard');
  const statsEmptyState = elements.statsEmptyState;

  if (statsEmptyState) statsEmptyState.classList.add('hidden');
  if (statsDashboard) statsDashboard.style.display = '';

  // Add skeleton classes to stat cards
  document.querySelectorAll('.stat-card').forEach(card => card.classList.add('skeleton'));
  document.querySelectorAll('.chart-card').forEach(card => card.classList.add('skeleton'));
  const progressRingLarge = document.querySelector('.progress-ring-large');
  if (progressRingLarge) progressRingLarge.classList.add('skeleton');
  const statHero = document.querySelector('.stat-hero');
  if (statHero) statHero.classList.add('skeleton');
  const statStreak = document.querySelector('.stat-streak');
  if (statStreak) statStreak.classList.add('skeleton');

  // Add skeleton to chart contents - populate with placeholder bars
  const weeklyChart = document.getElementById('weekly-chart');
  if (weeklyChart) {
    weeklyChart.classList.add('skeleton');
    weeklyChart.innerHTML = Array.from({ length: 7 }, (_, i) => `
      <div class="weekly-bar" style="--bar-height: 40%">
        <div class="weekly-bar__value" style="height: 40%"></div>
        <span class="weekly-bar__label"></span>
        <span class="weekly-bar__count"></span>
      </div>
    `).join('');
  }
  const heatmap = document.getElementById('heatmap');
  if (heatmap) {
    heatmap.classList.add('skeleton');
    heatmap.innerHTML = Array.from({ length: 4 }, (_, m) => `
      <div class="heatmap-month">
        <span class="heatmap-month__label"></span>
        <div class="heatmap-week">
          ${Array.from({ length: 4 }, () => `
            <div class="heatmap-week-row" style="display:flex;gap:2px;">
              ${Array.from({ length: 7 }, () => '<div class="heatmap-day"></div>').join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }
}

export function hideStatsSkeleton() {
  document.querySelectorAll('.stat-card').forEach(card => card.classList.remove('skeleton'));
  document.querySelectorAll('.chart-card').forEach(card => card.classList.remove('skeleton'));
  const progressRingLarge = document.querySelector('.progress-ring-large');
  if (progressRingLarge) progressRingLarge.classList.remove('skeleton');
  const statHero = document.querySelector('.stat-hero');
  if (statHero) statHero.classList.remove('skeleton');
  const statStreak = document.querySelector('.stat-streak');
  if (statStreak) statStreak.classList.remove('skeleton');
  const weeklyChart = document.getElementById('weekly-chart');
  if (weeklyChart) weeklyChart.classList.remove('skeleton');
  const heatmap = document.getElementById('heatmap');
  if (heatmap) heatmap.classList.remove('skeleton');
}

export function showVocabSkeleton() {
  const grid = elements.vocabGrid;
  const emptyState = elements.vocabEmptyState;

  if (emptyState) emptyState.classList.add('hidden');
  if (grid) {
    grid.innerHTML = Array.from({ length: 6 }, (_, i) => `
      <article class="vocab-card skeleton stagger-in" style="animation-delay: ${i * 80}ms;">
        <div class="vocab-card__header"></div>
        <div class="vocab-card__meanings"></div>
        <div class="vocab-card__tags"></div>
        <div class="vocab-card__meta"></div>
      </article>
    `).join('');
  }
}

export function hideVocabSkeleton() {
  // Will be replaced by actual render
}

function animateCountUp(el, target, duration = 800) {
  if (!el || target === 0) {
    if (el) el.textContent = target;
    return;
  }
  const start = 0;
  const startTime = performance.now();
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function update(currentTime) {
    if (prefersReduced) {
      el.textContent = target;
      return;
    }
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = current;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(update);
}

function animateRetentionRing(retention) {
  if (!elements.progressRingFgLarge) return;
  const circumference = 2 * Math.PI * 54; // 339.29
  const targetOffset = circumference * (1 - retention / 100);
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (elements.statRetentionRing) {
    animateCountUp(elements.statRetentionRing, retention, 1000);
  }

  if (prefersReduced) {
    elements.progressRingFgLarge.style.strokeDashoffset = targetOffset;
    return;
  }

  // Animate with spring-like easing
  const startOffset = circumference;
  const startTime = performance.now();
  const duration = 1200;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Spring-like easing (cubic-bezier(0.16, 1, 0.3, 1) approximation)
    const eased = progress * (2 - progress) * (1 + 0.3 * (1 - progress));
    const currentOffset = startOffset + (targetOffset - startOffset) * eased;
    elements.progressRingFgLarge.style.strokeDashoffset = currentOffset;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      elements.progressRingFgLarge.style.strokeDashoffset = targetOffset;
    }
  }
  requestAnimationFrame(update);
}

function updateStreakDesc(streak) {
  if (!elements.streakDesc) return;
  if (streak === 0) {
    elements.streakDesc.textContent = 'Hãy ôn tập hôm nay để bắt đầu chuỗi!';
  } else if (streak === 1) {
    elements.streakDesc.textContent = 'Khởi đầu tốt! Hãy duy trì nhé.';
  } else if (streak < 7) {
    elements.streakDesc.textContent = `${streak} ngày liên tiếp — đang xây dựng thói quen!`;
  } else if (streak < 30) {
    elements.streakDesc.textContent = `${streak} ngày — thói quen đã hình thành!`;
  } else if (streak < 100) {
    elements.streakDesc.textContent = `${streak} ngày — kỷ lục ấn tượng! 🔥`;
  } else {
    elements.streakDesc.textContent = `${streak} ngày — huyền thoại! 🏆`;
  }
}

function updateRetentionDesc(retention, totalReviews) {
  if (!elements.retentionDesc) return;
  if (totalReviews === 0) {
    elements.retentionDesc.textContent = 'Chưa có dữ liệu ôn tập. Hãy bắt đầu ngay!';
  } else if (retention >= 95) {
    elements.retentionDesc.textContent = 'Xuất sắc! Kiến thức đã định착 tốt.';
  } else if (retention >= 85) {
    elements.retentionDesc.textContent = 'Tốt! Tiếp tục ôn tập đều đặn nhé.';
  } else if (retention >= 70) {
    elements.retentionDesc.textContent = 'Cần cải thiện. Tăng cường ôn tập các thẻ khó.';
  } else {
    elements.retentionDesc.textContent = 'Tỷ lệ nhớ thấp. Tập trung ôn tập lại từ đầu.';
  }
}

function renderWeeklyChart(weeklyData) {
  if (!elements.weeklyChart) return;
  const maxCount = Math.max(...weeklyData.map(d => d.count), 1);

  elements.weeklyChart.innerHTML = weeklyData.map(day => {
    const height = (day.count / maxCount) * 100;
    const dayName = new Date(day.date).toLocaleDateString('vi-VN', { weekday: 'short' });
    return `
      <div class="weekly-bar" style="--bar-height: ${height}%">
        <div class="weekly-bar__value" style="height: ${height}%"></div>
        <span class="weekly-bar__label">${dayName}</span>
        <span class="weekly-bar__count">${day.count}</span>
      </div>
    `;
  }).join('');
}

function renderHeatmap(heatmapData) {
  if (!elements.heatmap) return;

  // Group by month
  const months = {};
  for (const day of heatmapData) {
    const date = new Date(day.date);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    if (!months[monthKey]) months[monthKey] = [];
    months[monthKey].push(day);
  }

  // Get last 12 months
  const sortedMonths = Object.keys(months).sort().slice(-12);

  elements.heatmap.innerHTML = sortedMonths.map(monthKey => {
    const days = months[monthKey];
    const date = new Date(monthKey.split('-')[0], monthKey.split('-')[1], 1);
    const monthLabel = date.toLocaleDateString('vi-VN', { month: 'short' });

    // Build weeks
    const weeks = [];
    let currentWeek = [];
    let firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay(); // 0 = Sunday
    // Adjust: 0=Sun, 1=Mon... we want Mon=0
    firstDay = (firstDay + 6) % 7;

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) currentWeek.push(null);

    for (const day of days) {
      const d = new Date(day.date);
      const dayOfWeek = (d.getDay() + 6) % 7;
      if (dayOfWeek === 0 && currentWeek.length > 0) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      currentWeek.push(day);
    }
    if (currentWeek.length > 0) weeks.push(currentWeek);

    return `
      <div class="heatmap-month">
        <span class="heatmap-month__label">${monthLabel}</span>
        <div class="heatmap-week">
          ${weeks.map(week => `
            <div class="heatmap-week-row" style="display:flex;gap:2px;">
              ${week.map(d => d ? `
                <div class="heatmap-day" data-level="${d.level}" title="${d.date}: ${d.count} thẻ"></div>
              ` : '<div class="heatmap-day" style="visibility:hidden"></div>').join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  // Add legend
  elements.heatmap.innerHTML += `
    <div class="heatmap-legend">
      <span>Ít hơn</span>
      <span class="heatmap-legend__item"><span class="heatmap-legend__color" style="background:var(--bg-tertiary);border-color:var(--border-light)"></span></span>
      <span class="heatmap-legend__item"><span class="heatmap-legend__color" data-level="1"></span></span>
      <span class="heatmap-legend__item"><span class="heatmap-legend__color" data-level="2"></span></span>
      <span class="heatmap-legend__item"><span class="heatmap-legend__color" data-level="3"></span></span>
      <span class="heatmap-legend__item"><span class="heatmap-legend__color" data-level="4"></span></span>
      <span>Nhiều hơn</span>
    </div>
  `;
}

// ----- Vocabulary List -----
export function renderVocabularyList(vocab = null) {
  const list = vocab || state.vocabulary;
  const grid = elements.vocabGrid;
  const emptyState = elements.vocabEmptyState;

  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  grid.innerHTML = list.map((card, index) => {
    const dueDate = card.dueDate ? new Date(card.dueDate).toLocaleDateString('vi-VN') : '—';
    const interval = card.interval ? formatIntervalVocab(card.interval) : '—';
    const tags = card.tags && card.tags.length > 0
      ? card.tags.map(t => `<span class="vocab-card__tag">${escapeHtml(t)}</span>`).join('')
      : '';
    const easeFactor = card.easeFactor ? card.easeFactor.toFixed(2) : '2.50';
    const repetitions = card.repetitions || 0;
    const pronunciation = extractPronunciation(card.back);
    const staggerDelay = index * 80; // var(--duration-stagger) = 80ms

    return `
      <article class="vocab-card stagger-in" role="listitem" data-id="${card.id}" style="--index: ${index}; animation-delay: ${staggerDelay}ms;">
        <div class="vocab-card__header">
          <h3 class="vocab-card__word">${escapeHtml(card.front)}</h3>
          ${pronunciation ? `<span class="vocab-card__pronunciation">${escapeHtml(pronunciation)}</span>` : ''}
        </div>
        <div class="vocab-card__meanings">
          <p class="vocab-card__meaning-vn">${escapeHtml(parseBackContent(card.back).meaningVn || card.back)}</p>
          <p class="vocab-card__meaning-en">${escapeHtml(parseBackContent(card.back).meaningEn || '')}</p>
        </div>
        ${tags ? `<div class="vocab-card__tags">${tags}</div>` : ''}
        <div class="vocab-card__meta">
          <span class="vocab-card__meta-item"><span class="vocab-card__meta-label">Khoảng cách:</span><span class="vocab-card__meta-value">${interval}</span></span>
          <span class="vocab-card__meta-item"><span class="vocab-card__meta-label">Đến hạn:</span><span class="vocab-card__meta-value">${dueDate}</span></span>
          <span class="vocab-card__meta-item"><span class="vocab-card__meta-label">Số lần:</span><span class="vocab-card__meta-value">${repetitions}</span></span>
          <span class="vocab-card__meta-item"><span class="vocab-card__meta-label">Độ dễ:</span><span class="vocab-card__meta-value">${easeFactor}</span></span>
        </div>
        <div class="vocab-card__actions">
          <button class="vocab-card__action-btn vocab-speak" aria-label="Phát âm" title="Phát âm" data-id="${card.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
          <button class="vocab-card__action-btn vocab-edit" aria-label="Chỉnh sửa" title="Chỉnh sửa" data-id="${card.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="vocab-card__action-btn vocab-move" aria-label="Di chuyển thư mục" title="Di chuyển thư mục" data-id="${card.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12"/></svg>
          </button>
          <button class="vocab-card__action-btn vocab-card__action-btn--delete vocab-delete" aria-label="Xóa" title="Xóa" data-id="${card.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function formatIntervalVocab(minutes) {
  if (minutes < 60) return `${minutes}p`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}g`;
  const days = Math.floor(hours / 24);
  return `${days}ng`;
}

// ----- Vocabulary Folder Tree -----
let currentFolderId = 'uncategorized';
let expandedFolders = new Set();
let lastOnSelect = null;

export function renderFolderTree(folders, onSelect) {
  if (!elements.vocabFolderTree) return;
  lastOnSelect = onSelect;

  function buildTree(folderList) {
    return folderList.map(folder => {
      const hasChildren = folder.children && folder.children.length > 0;
      const isExpanded = expandedFolders.has(folder.id);
      const cardCount = state.getCardsInFolderTree ? state.getCardsInFolderTree(folder.id).length : 0;

      let html = `
        <li class="vocab-folder-item" data-folder-id="${folder.id}" role="treeitem" aria-expanded="${hasChildren ? 'true' : 'false'}">
          <div class="vocab-folder-node-wrapper">
            <button class="vocab-folder-node ${folder.id === currentFolderId ? 'active' : ''}"
                    data-folder-id="${folder.id}"
                    aria-label="${escapeHtml(folder.name)}">
              <span class="folder-toggle ${hasChildren ? (isExpanded ? 'expanded' : '') : ''}"
                    data-folder-id="${folder.id}"
                    aria-label="Mở/đóng thư mục"
                    style="${!hasChildren ? 'visibility:hidden' : ''}"
                    aria-hidden="${!hasChildren ? 'true' : 'false'}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
              </span>
              <svg class="folder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>
              <span class="folder-name">${escapeHtml(folder.name)}</span>
              <span class="folder-count">${cardCount}</span>
            </button>
          </div>
          ${hasChildren ? `<ul class="vocab-folder-children ${isExpanded ? 'expanded' : ''}" role="group">${buildTree(folder.children)}</ul>` : ''}
        </li>
      `;
      return html;
    }).join('');
  }

  elements.vocabFolderTree.innerHTML = buildTree(folders);

  // Click node -> select folder
  elements.vocabFolderTree.querySelectorAll('.vocab-folder-node').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (e.target.closest('.folder-toggle')) return;
      const folderId = btn.dataset.folderId;
      currentFolderId = folderId;
      onSelect(folderId);
      renderFolderTree(folders, onSelect);
    });
  });

  // Toggle expand/collapse
  elements.vocabFolderTree.querySelectorAll('.folder-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const folderId = toggle.dataset.folderId;
      if (expandedFolders.has(folderId)) expandedFolders.delete(folderId);
      else expandedFolders.add(folderId);
      renderFolderTree(folders, onSelect);
    });
  });

  // Context menu for folder actions (move, rename, delete)
  elements.vocabFolderTree.querySelectorAll('.vocab-folder-node').forEach(btn => {
    btn.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      const folderId = btn.dataset.folderId;
      showFolderContextMenu(e.clientX, e.clientY, folderId);
    });
  });
}

export function setCurrentFolderId(folderId) {
  currentFolderId = folderId;
}

export function getCurrentFolderId() {
  return currentFolderId;
}

function showFolderContextMenu(x, y, folderId) {
  // Remove existing
  document.querySelectorAll('.folder-context-menu').forEach(m => m.remove());

  const folder = state.getFolder(folderId);
  const isUncategorized = folderId === 'uncategorized';
  const isRoot = folder?.isRoot;

  const menu = document.createElement('div');
  menu.className = 'folder-context-menu';
  menu.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    z-index: 1000;
    background: var(--bg-secondary);
    border: 1px solid var(--border-light);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    padding: var(--space-1);
    min-width: 180px;
  `;

  const items = [];
  if (!isRoot) {
    items.push({ label: 'Đổi tên', action: 'rename', disabled: isUncategorized });
    items.push({ label: 'Di chuyển vào thư mục...', action: 'move', disabled: isUncategorized });
    items.push({ label: 'Tạo thư mục con', action: 'addChild' });
    items.push({ type: 'separator' });
    items.push({ label: 'Xóa thư mục', action: 'delete', disabled: isUncategorized, danger: true });
  }

  menu.innerHTML = items.map(item => {
    if (item.type === 'separator') return '<hr style="margin:var(--space-1) 0;border:none;border-top:1px solid var(--border-light)">';
    return `<button class="folder-context-item${item.disabled ? ' disabled' : ''}${item.danger ? ' danger' : ''}" data-action="${item.action}" style="${item.disabled ? 'opacity:0.5;cursor:not-allowed' : ''}">${item.label}</button>`;
  }).join('');

  menu.querySelectorAll('.folder-context-item').forEach(item => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      menu.remove();
      if (action === 'rename') openFolderModal(folder, state.getFolderTree());
      else if (action === 'move') openMoveFolderModal(folderId, state.getFolderTree());
      else if (action === 'addChild') openFolderModal(null, state.getFolderTree(), folderId);
      else if (action === 'delete') deleteFolderWithConfirm(folderId);
    });
  });

  document.body.appendChild(menu);

  // Close on click outside
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!menu.contains(e.target)) {
        menu.remove();
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 0);
}

async function deleteFolderWithConfirm(folderId) {
  const folder = state.getFolder(folderId);
  if (!folder || folder.isRoot || folderId === 'uncategorized') return;

  if (confirm(`Xóa thư mục "${folder.name}"? Các từ vựng sẽ chuyển về "Chưa phân loại".`)) {
    state.deleteFolder(folderId);
    showToast(`Đã xóa thư mục "${folder.name}"`, 'success');
    const tree = state.getFolderTree();
    renderFolderTree(tree, lastOnSelect);
    updateVocabGridForFolder('uncategorized');
  }
}

export function setCurrentFolderTitle(folderId) {
  if (!elements.vocabCurrentFolderTitle) return;
  const folder = state.getFolder(folderId);
  if (folder) {
    elements.vocabCurrentFolderTitle.textContent = folder.name;
  }
}

export function openFolderModal(folder = null, folders = [], presetParentId = null) {
  if (!elements.folderModal) return;

  // Populate parent select
  if (elements.folderParentSelect) {
    function buildOptions(folderList, level = 0) {
      return folderList.map(f => {
        const prefix = '  '.repeat(level);
        const label = f.isRoot ? 'Thư mục cấp cao nhất' : f.name;
        const selected = presetParentId ? presetParentId === f.id : (folder && folder.parentId === f.id);
        let html = `<option value="${f.id}" ${selected ? 'selected' : ''}>${prefix}${escapeHtml(label)}</option>`;
        if (f.children && f.children.length > 0) {
          html += buildOptions(f.children, level + 1);
        }
        return html;
      }).join('');
    }
    const root = state.getRootFolder();
    elements.folderParentSelect.innerHTML = buildOptions(root ? [root] : []);
  }

  // Fill form if editing
  if (folder) {
    if (elements.folderNameInput) elements.folderNameInput.value = folder.name;
    document.getElementById('folder-modal-title').textContent = 'Sửa thư mục';
    if (elements.folderSaveBtn) elements.folderSaveBtn.textContent = 'Lưu';
  } else {
    if (elements.folderNameInput) elements.folderNameInput.value = '';
    document.getElementById('folder-modal-title').textContent = 'Tạo thư mục mới';
    if (elements.folderSaveBtn) elements.folderSaveBtn.textContent = 'Tạo';
  }

  elements.folderModal.classList.remove('hidden');
  setTimeout(() => elements.folderNameInput?.focus(), 100);
}

export function closeFolderModal() {
  if (elements.folderModal) {
    elements.folderModal.classList.add('hidden');
    if (elements.folderForm) elements.folderForm.reset();
  }
}

export function bindFolderModal(handlers) {
  if (elements.folderModalClose) {
    elements.folderModalClose.addEventListener('click', closeFolderModal);
  }
  if (elements.folderModal) {
    elements.folderModal.addEventListener('click', e => {
      if (e.target === elements.folderModal) closeFolderModal();
    });
  }
  if (elements.folderCancelBtn) {
    elements.folderCancelBtn.addEventListener('click', closeFolderModal);
  }
  if (elements.folderForm) {
    elements.folderForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = elements.folderNameInput?.value?.trim();
      const root = state.getRootFolder();
      const parentId = elements.folderParentSelect?.value || (root ? root.id : 'uncategorized');
      if (name) {
        handlers.onFolderSave(name, parentId);
        closeFolderModal();
      }
    });
  }
  if (elements.folderNameInput) {
    elements.folderNameInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeFolderModal();
    });
  }
}

// ----- Move Folder Modal -----
let moveCardIds = [];
let moveSelectedFolderId = null;

export function openMoveModal(cardIds, folders) {
  if (!elements.moveModal) return;
  moveCardIds = cardIds;
  moveSelectedFolderId = null;

  // Populate folder list with radio cards
  if (elements.moveFolderList) {
    function buildList(folderList, level = 0) {
      return folderList.map(f => {
        const cardCount = state.getCardsInFolderTree ? state.getCardsInFolderTree(f.id).length : 0;
        const indent = level > 0 ? ` style="--indent:${level * 1.5}rem"` : '';

        let html = `
          <label class="move-folder-option" data-folder-id="${f.id}"${indent}>
            <input type="radio" name="move-folder" value="${f.id}" ${moveSelectedFolderId === f.id ? 'checked' : ''} hidden>
            <span class="move-folder-option__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12"/>
              </svg>
            </span>
            <span class="move-folder-option__name">${escapeHtml(f.name)}</span>
            <span class="move-folder-option__count">${cardCount} từ</span>
            <svg class="move-folder-option__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
          </label>
        `;
        if (f.children && f.children.length > 0) {
          html += buildList(f.children, level + 1);
        }
        return html;
      }).join('');
    }
    elements.moveFolderList.innerHTML = buildList(folders);
  }

  // Update info
  if (elements.moveModalInfo) {
    elements.moveModalInfo.textContent = `Di chuyển ${cardIds.length} từ vựng đến thư mục:`;
  }

  elements.moveModal.classList.remove('hidden');
  setTimeout(() => elements.moveFolderList?.querySelector('input')?.focus(), 100);
}

export function closeMoveModal() {
  if (elements.moveModal) {
    elements.moveModal.classList.add('hidden');
    moveCardIds = [];
    moveSelectedFolderId = null;
  }
}

export function bindMoveModal(handlers) {
  if (elements.moveModalClose) {
    elements.moveModalClose.addEventListener('click', closeMoveModal);
  }
  if (elements.moveModal) {
    elements.moveModal.addEventListener('click', e => {
      if (e.target === elements.moveModal) closeMoveModal();
    });
  }
  if (elements.moveCancelBtn) {
    elements.moveCancelBtn.addEventListener('click', closeMoveModal);
  }

  // Delegated click on folder options
  if (elements.moveFolderList) {
    elements.moveFolderList.addEventListener('click', (e) => {
      const option = e.target.closest('.move-folder-option');
      if (!option) return;
      const folderId = option.dataset.folderId;
      moveSelectedFolderId = folderId;
      // Update radio
      elements.moveFolderList.querySelectorAll('.move-folder-option').forEach(opt => {
        opt.classList.toggle('selected', opt.dataset.folderId === folderId);
        opt.querySelector('input').checked = opt.dataset.folderId === folderId;
      });
    });
  }

  if (elements.moveConfirmBtn) {
    elements.moveConfirmBtn.addEventListener('click', () => {
      if (moveSelectedFolderId && moveCardIds.length > 0) {
        handlers.onMoveConfirm(moveCardIds, moveSelectedFolderId);
        closeMoveModal();
      }
    });
  }
}

// ----- Move Folder (as parent) Modal -----
let moveFolderId = null;
let moveFolderTargetId = null;

export function openMoveFolderModal(folderId, folders) {
  if (!elements.moveFolderModal) return;
  moveFolderId = folderId;
  moveFolderTargetId = null;

  const folder = state.getFolder(folderId);
  if (!folder) return;

  // Populate folder list with radio cards (exclude self and descendants)
  if (elements.moveFolderList2) {
    function buildList(folderList, level = 0) {
      return folderList.map(f => {
        if (f.id === folderId) return ''; // Exclude self
        // Check if f is descendant of folderId
        function isDescendant(childId, ancestorId) {
          let current = state.getFolder(childId);
          while (current && current.parentId) {
            if (current.parentId === ancestorId) return true;
            current = state.getFolder(current.parentId);
          }
          return false;
        }
        if (isDescendant(f.id, folderId)) return ''; // Exclude descendants

        const cardCount = state.getCardsInFolderTree ? state.getCardsInFolderTree(f.id).length : 0;
        const indent = level > 0 ? ` style="--indent:${level * 1.5}rem"` : '';

        let html = `
          <label class="move-folder-option" data-folder-id="${f.id}"${indent}>
            <input type="radio" name="move-folder2" value="${f.id}" ${moveFolderTargetId === f.id ? 'checked' : ''} hidden>
            <span class="move-folder-option__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12"/>
              </svg>
            </span>
            <span class="move-folder-option__name">${escapeHtml(f.name)}</span>
            <span class="move-folder-option__count">${cardCount} từ</span>
            <svg class="move-folder-option__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
          </label>
        `;
        if (f.children && f.children.length > 0) {
          html += buildList(f.children, level + 1);
        }
        return html;
      }).join('');
    }
    // Add root (top level) option at the beginning
    const root = state.getRootFolder();
    let rootHtml = '';
    if (root) {
      const cardCount = state.getCardsInFolderTree ? state.getCardsInFolderTree(root.id).length : 0;
      rootHtml = `
        <label class="move-folder-option is-root" data-folder-id="${root.id}">
          <input type="radio" name="move-folder2" value="${root.id}" ${moveFolderTargetId === root.id ? 'checked' : ''} hidden>
          <span class="move-folder-option__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/>
            </svg>
          </span>
          <span class="move-folder-option__name">Thư mục cấp cao nhất</span>
          <span class="move-folder-option__count">${cardCount} từ</span>
          <svg class="move-folder-option__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
        </label>
      `;
    }
    elements.moveFolderList2.innerHTML = rootHtml + buildList(folders);
  }

  // Update title
  const titleEl = document.getElementById('move-folder-modal-title');
  if (titleEl) titleEl.textContent = `Di chuyển "${escapeHtml(folder.name)}" vào:`;

  elements.moveFolderModal.classList.remove('hidden');
  setTimeout(() => elements.moveFolderList2?.querySelector('input')?.focus(), 100);
}

export function closeMoveFolderModal() {
  if (elements.moveFolderModal) {
    elements.moveFolderModal.classList.add('hidden');
    moveFolderId = null;
    moveFolderTargetId = null;
  }
}

export function bindMoveFolderModal(handlers) {
  if (elements.moveFolderModalClose) {
    elements.moveFolderModalClose.addEventListener('click', closeMoveFolderModal);
  }
  if (elements.moveFolderModal) {
    elements.moveFolderModal.addEventListener('click', e => {
      if (e.target === elements.moveFolderModal) closeMoveFolderModal();
    });
  }
  if (elements.moveFolderCancelBtn) {
    elements.moveFolderCancelBtn.addEventListener('click', closeMoveFolderModal);
  }

  // Delegated click on folder options
  if (elements.moveFolderList2) {
    elements.moveFolderList2.addEventListener('click', (e) => {
      const option = e.target.closest('.move-folder-option');
      if (!option) return;
      const folderId = option.dataset.folderId;
      moveFolderTargetId = folderId;
      elements.moveFolderList2.querySelectorAll('.move-folder-option').forEach(opt => {
        opt.classList.toggle('selected', opt.dataset.folderId === folderId);
        opt.querySelector('input').checked = opt.dataset.folderId === folderId;
      });
    });
  }

  if (elements.moveFolderConfirmBtn) {
    elements.moveFolderConfirmBtn.addEventListener('click', () => {
      if (moveFolderTargetId && moveFolderId) {
        handlers.onMoveFolderConfirm(moveFolderId, moveFolderTargetId);
        closeMoveFolderModal();
      }
    });
  }
}

export function updateVocabGridForFolder(folderId) {
  let cards;
  if (folderId === 'uncategorized') {
    cards = state.getAllCards();
  } else {
    cards = state.getCardsInFolderTree(folderId);
  }
  renderVocabularyList(cards);
}

// ----- Settings -----
export function renderSettings() {
  const s = state.getSettings();

  // Theme
  elements.themeOptions?.forEach(input => {
    input.checked = input.value === s.theme;
  });

  // Sidebar
  if (elements.sidebarCollapsed) {
    elements.sidebarCollapsed.checked = s.sidebarCollapsed;
  }

  // Limits (sliders with value outputs)
  if (elements.dailyNewLimit) {
    elements.dailyNewLimit.value = s.dailyNewLimit;
    elements.dailyNewLimit.style.setProperty('--progress', `${((s.dailyNewLimit - 1) / 99) * 100}%`);
  }
  if (elements.dailyNewLimitValue) elements.dailyNewLimitValue.value = s.dailyNewLimit;
  if (elements.dailyReviewLimit) {
    elements.dailyReviewLimit.value = s.dailyReviewLimit;
    elements.dailyReviewLimit.style.setProperty('--progress', `${((s.dailyReviewLimit - 1) / 499) * 100}%`);
  }
  if (elements.dailyReviewLimitValue) elements.dailyReviewLimitValue.value = s.dailyReviewLimit;

  // Sound
  if (elements.completionSound) elements.completionSound.checked = s.completionSound;

  // TTS
  if (elements.ttsVoiceSelect) tts.populateVoiceSelect(elements.ttsVoiceSelect);
  if (elements.ttsRate) {
    elements.ttsRate.value = tts.getRate();
    const pct = ((tts.getRate() - 0.5) / 1.0) * 100;
    elements.ttsRate.style.setProperty('--progress', `${pct}%`);
  }
  if (elements.ttsRateValue) elements.ttsRateValue.value = tts.getRate().toFixed(2) + 'x';
}

export function bindSettings(handlers) {
  // Theme
  elements.themeOptions?.forEach(input => {
    input.addEventListener('change', () => {
      if (input.checked) handlers.onThemeChange(input.value);
    });
  });

  // Sidebar collapsed
  if (elements.sidebarCollapsed) {
    elements.sidebarCollapsed.addEventListener('change', () => {
      handlers.onSidebarCollapsed(elements.sidebarCollapsed.checked);
    });
  }

  // Limits — sliders with live value update
  if (elements.dailyNewLimit) {
    elements.dailyNewLimit.addEventListener('input', () => {
      const val = parseInt(elements.dailyNewLimit.value, 10);
      elements.dailyNewLimit.style.setProperty('--progress', `${((val - 1) / 99) * 100}%`);
      if (elements.dailyNewLimitValue) elements.dailyNewLimitValue.value = val;
    });
    elements.dailyNewLimit.addEventListener('change', () => {
      handlers.onLimitChange('dailyNewLimit', parseInt(elements.dailyNewLimit.value, 10));
    });
  }
  if (elements.dailyReviewLimit) {
    elements.dailyReviewLimit.addEventListener('input', () => {
      const val = parseInt(elements.dailyReviewLimit.value, 10);
      elements.dailyReviewLimit.style.setProperty('--progress', `${((val - 1) / 499) * 100}%`);
      if (elements.dailyReviewLimitValue) elements.dailyReviewLimitValue.value = val;
    });
    elements.dailyReviewLimit.addEventListener('change', () => {
      handlers.onLimitChange('dailyReviewLimit', parseInt(elements.dailyReviewLimit.value, 10));
    });
  }

  // Sound
  if (elements.completionSound) {
    elements.completionSound.addEventListener('change', () => {
      handlers.onSoundChange(elements.completionSound.checked);
    });
  }

  // TTS Voice
  if (elements.ttsVoiceSelect) {
    elements.ttsVoiceSelect.addEventListener('change', () => {
      const idx = parseInt(elements.ttsVoiceSelect.value, 10);
      handlers.onVoiceChange(idx);
    });
  }

  // TTS Rate
  if (elements.ttsRate) {
    elements.ttsRate.addEventListener('input', () => {
      const rate = parseFloat(elements.ttsRate.value);
      const pct = ((rate - 0.5) / 1.0) * 100;
      elements.ttsRate.style.setProperty('--progress', `${pct}%`);
      handlers.onRateChange(rate);
      if (elements.ttsRateValue) elements.ttsRateValue.value = rate.toFixed(2) + 'x';
    });
  }

  // Test voice
  if (elements.testVoiceBtn) {
    elements.testVoiceBtn.addEventListener('click', () => handlers.onTestVoice());
  }

  // Export/Import
  if (elements.exportJsonBtn) elements.exportJsonBtn.addEventListener('click', () => handlers.onExport('json'));
  if (elements.exportCsvBtn) elements.exportCsvBtn.addEventListener('click', () => handlers.onExport('csv'));
  if (elements.exportAnkiBtn) elements.exportAnkiBtn.addEventListener('click', () => handlers.onExport('anki'));
  if (elements.importFile) elements.importFile.addEventListener('change', e => handlers.onImport(e));
  if (elements.clearDataBtn) elements.clearDataBtn.addEventListener('click', () => handlers.onClearData());

  // Danger Zone Modal
  bindDangerModal(handlers);
}

function bindDangerModal(handlers) {
  const openDangerModal = () => {
    if (elements.dangerModal && elements.dangerConfirmInput && elements.dangerConfirmBtn) {
      elements.dangerConfirmInput.value = '';
      elements.dangerConfirmBtn.disabled = true;
      elements.dangerModal.classList.remove('hidden');
      setTimeout(() => elements.dangerConfirmInput?.focus(), 100);
    }
  };

  const closeDangerModal = () => {
    if (elements.dangerModal) {
      elements.dangerModal.classList.add('hidden');
      if (elements.dangerConfirmInput) elements.dangerConfirmInput.value = '';
      if (elements.dangerConfirmBtn) elements.dangerConfirmBtn.disabled = true;
    }
  };

  const checkConfirmInput = () => {
    if (elements.dangerConfirmInput && elements.dangerConfirmBtn) {
      const value = elements.dangerConfirmInput.value.trim().toUpperCase();
      elements.dangerConfirmBtn.disabled = value !== 'XÓA';
    }
  };

  // Open from clear data button
  if (elements.clearDataBtn) {
    elements.clearDataBtn.addEventListener('click', openDangerModal);
  }

  // Close handlers
  if (elements.dangerCancelBtn) elements.dangerCancelBtn.addEventListener('click', closeDangerModal);
  if (elements.dangerModalClose) elements.dangerModalClose.addEventListener('click', closeDangerModal);
  if (elements.dangerModal) {
    elements.dangerModal.addEventListener('click', e => {
      if (e.target === elements.dangerModal) closeDangerModal();
    });
  }

  // Confirm input validation
  if (elements.dangerConfirmInput) {
    elements.dangerConfirmInput.addEventListener('input', checkConfirmInput);
    elements.dangerConfirmInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeDangerModal();
    });
  }

  // Confirm delete
  if (elements.dangerConfirmBtn) {
    elements.dangerConfirmBtn.addEventListener('click', () => {
      handlers.onClearData();
      closeDangerModal();
    });
  }
}

// ----- Dictionary Modal -----
let dictSearchDebounce = null;

export function openDictModal() {
  if (elements.dictModal) {
    elements.dictModal.classList.remove('hidden');
    setTimeout(() => elements.dictSearchInput?.focus(), 100);
  }
}

export function closeDictModal() {
  if (elements.dictModal) {
    elements.dictModal.classList.add('hidden');
    elements.dictSearchInput.value = '';
    elements.dictResults.innerHTML = '';
  }
}

export function bindDictModal(handlers) {
  if (elements.dictModalClose) {
    elements.dictModalClose.addEventListener('click', closeDictModal);
  }
  if (elements.dictModal) {
    elements.dictModal.addEventListener('click', e => {
      if (e.target === elements.dictModal) closeDictModal();
    });
  }
  if (elements.dictSearchInput) {
    elements.dictSearchInput.addEventListener('input', e => {
      clearTimeout(dictSearchDebounce);
      dictSearchDebounce = setTimeout(() => handlers.onDictSearch(e.target.value), 300);
    });
    elements.dictSearchInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeDictModal();
    });
  }
}

export function renderDictResults(results) {
  if (!elements.dictResults) return;

  if (!results || results.length === 0) {
    elements.dictResults.innerHTML = '<p style="text-align:center;color:var(--fg-muted);padding:var(--space-4)">Không tìm thấy kết quả</p>';
    return;
  }

  elements.dictResults.innerHTML = results.map(r => `
    <div class="dict-result" data-word="${escapeHtml(r.word)}" data-meaning-en="${escapeHtml(r.meaningEn || '')}" data-meaning-vi="${escapeHtml(r.meaningVi || '')}">
      <div class="dict-result__header">
        <span class="dict-result__word">${escapeHtml(r.word)}</span>
        ${r.partOfSpeech ? `<span class="dict-result__pos">${escapeHtml(r.partOfSpeech)}</span>` : ''}
      </div>
      ${r.meaningVi ? `<p class="dict-result__meaning dict-result__meaning--vi">${escapeHtml(r.meaningVi)}</p>` : ''}
      ${r.meaningEn ? `<p class="dict-result__meaning dict-result__meaning--en">${escapeHtml(r.meaningEn)}</p>` : ''}
      ${r.example ? `<p class="dict-result__examples">"${escapeHtml(r.example)}"</p>` : ''}
    </div>
  `).join('');

  // Bind click to insert
  elements.dictResults.querySelectorAll('.dict-result').forEach(el => {
    el.addEventListener('click', () => {
      handlers.onDictSelect({
        word: el.dataset.word,
        meaningEn: el.dataset.meaningEn,
        meaningVi: el.dataset.meaningVi
      });
    });
  });
}

export function setDictLoading(loading) {
  if (elements.dictSearchLoading) {
    elements.dictSearchLoading.classList.toggle('hidden', !loading);
  }
}

// ----- Toolbar -----
export function bindToolbar(handlers) {
  const toolbar = document.querySelector('.editor-toolbar');
  if (!toolbar) return;

  toolbar.addEventListener('click', e => {
    const btn = e.target.closest('.toolbar-btn');
    if (!btn) return;

    if (btn.dataset.format) {
      handlers.onFormat(btn.dataset.format);
    } else if (btn.dataset.insert) {
      handlers.onInsert(btn.dataset.insert);
    } else if (btn.dataset.action) {
      handlers.onAction(btn.dataset.action);
    }
  });
}

// ----- Global Search -----
export function bindGlobalSearch(handler) {
  if (elements.globalSearch) {
    elements.globalSearch.addEventListener('input', e => handler(e.target.value));
    elements.globalSearch.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.target.blur();
        e.target.value = '';
        handler('');
      }
    });
  }
}

// ----- New Document Button -----
export function bindNewDoc(handler) {
  if (elements.newDocBtn) {
    elements.newDocBtn.addEventListener('click', handler);
  }
}

// ----- Sidebar Collapse -----
export function bindSidebarCollapse(handler) {
  if (elements.sidebarCollapseBtn) {
    elements.sidebarCollapseBtn.addEventListener('click', () => {
      const shell = document.querySelector('.app-shell');
      const collapsed = shell?.classList.toggle('sidebar-collapsed');
      // aria-expanded reflects panel state: true when expanded (not collapsed)
      elements.sidebarCollapseBtn?.setAttribute('aria-expanded', String(!collapsed));
      if (handler) handler(collapsed);
    });
  }
}

export function setSidebarCollapsed(collapsed) {
  const shell = document.querySelector('.app-shell');
  if (shell) shell.classList.toggle('sidebar-collapsed', collapsed);
  if (elements.sidebarCollapseBtn) {
    // aria-expanded reflects panel state: true when expanded (not collapsed)
    elements.sidebarCollapseBtn.setAttribute('aria-expanded', String(!collapsed));
  }
}

// ----- Search Toggle -----
export function bindSearchToggle(handler) {
  if (elements.searchToggle && elements.searchBox) {
    elements.searchToggle.addEventListener('click', () => {
      const expanded = elements.searchBox.classList.toggle('search-box--expanded');
      elements.searchToggle.setAttribute('aria-expanded', String(expanded));
      if (expanded) {
        elements.globalSearch?.focus();
      }
      if (handler) handler(expanded);
    });
  }
}

// ----- Header Scroll Hide -----
let lastScrollY = 0;
let scrollHideEnabled = true;
let scrollListener = null;
let currentScrollContainer = null;
const SCROLL_HIDE_THRESHOLD = 60; // px scrolled before header starts hiding

export function initHeaderScrollHide() {
  if (!elements.header) return;

  // Find the currently active view (scroll container)
  const activeView = document.querySelector('.view.active');
  if (activeView) {
    attachScrollListener(activeView);
  }
}

function attachScrollListener(container) {
  if (scrollListener) {
    currentScrollContainer?.removeEventListener('scroll', scrollListener, { passive: true });
  }
  currentScrollContainer = container;
  scrollListener = (e) => onScroll(e, container);
  container.addEventListener('scroll', scrollListener, { passive: true });
}

function onScroll(e, container) {
  if (!scrollHideEnabled) return;

  const currentScrollY = container.scrollTop;
  const header = elements.header;
  if (!header) return;

  if (currentScrollY > lastScrollY && currentScrollY > SCROLL_HIDE_THRESHOLD) {
    // Scrolling down - hide header
    header.classList.add('header--hidden');
  } else if (currentScrollY < lastScrollY) {
    // Scrolling up - show header
    header.classList.remove('header--hidden');
  }
  lastScrollY = currentScrollY;
}

export function setHeaderScrollHide(enabled) {
  scrollHideEnabled = enabled;
  if (!enabled && elements.header) {
    elements.header.classList.remove('header--hidden');
  }
}

export function updateScrollContainer() {
  const activeView = document.querySelector('.view.active');
  if (activeView && activeView !== currentScrollContainer) {
    attachScrollListener(activeView);
  }
}

// ----- Helpers -----
export function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}