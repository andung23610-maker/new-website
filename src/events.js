// Events Module v2
// Event handlers and application logic

import { state } from './state.js';
import * as ui from './ui.js';
import * as api from './api.js';
import { tts } from './tts.js';

// Global references for keyboard shortcuts
let dictModalHandlers = null;

export async function init() {
  console.log('[events] init start');
  // Initialize UI elements
  console.log('[events] calling ui.initUIElements');
  ui.initUIElements();
  console.log('[events] ui.initUIElements done');

  // Initialize TTS
  console.log('[events] calling tts.initVoices');
  await tts.initVoices();
  console.log('[events] tts.initVoices done');

  // Apply saved theme
  const settings = state.getSettings();
  ui.applyTheme(settings.theme);

  // Set sidebar collapsed state
  ui.setSidebarCollapsed(settings.sidebarCollapsed);

  // Bind all events
  console.log('[events] binding sidebar events');
  bindSidebarEvents();
  console.log('[events] binding header events');
  bindHeaderEvents();
  console.log('[events] binding editor events');
  bindEditorEvents();
  console.log('[events] binding review events');
  bindReviewEvents();
  console.log('[events] binding stats events');
  bindStatsEvents();
  console.log('[events] binding settings events');
  bindSettingsEvents();
  console.log('[events] binding vocabulary events');
  bindVocabularyEvents();
  console.log('[events] binding folder events');
  bindFolderEvents();
  console.log('[events] binding move events');
  bindMoveEvents();
  console.log('[events] binding dict modal events');
  bindDictModalEvents();
  console.log('[events] binding keyboard shortcuts');
  bindKeyboardShortcuts();
  console.log('[events] binding global events');
  bindGlobalEvents();

  // Initial render
  console.log('[events] initial render');
  ui.renderEditor();
  ui.renderPreview();
  ui.updateSidebarStats();
  showViewWrapper('documents');
  console.log('[events] init complete');
}

function bindSidebarEvents() {
  // Navigation items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      showViewWrapper(view);
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle?.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    ui.applyTheme(newTheme);
    state.updateSettings({ theme: newTheme });
  });

  // Menu toggle (mobile)
  const menuToggle = document.getElementById('menu-toggle');
  menuToggle?.addEventListener('click', () => ui.toggleSidebar());

  // Sidebar overlay
  const overlay = document.getElementById('sidebar-overlay');
  overlay?.addEventListener('click', () => ui.toggleSidebar());

  // Sidebar collapse button
  ui.bindSidebarCollapse((collapsed) => {
    state.updateSettings({ sidebarCollapsed: collapsed });
  });
}

function bindHeaderEvents() {
  // New document button
  ui.bindNewDoc(() => {
    state.setEditorContent('');
    state.markEditorSaved();
    ui.renderEditor();
    ui.renderPreview();
    showViewWrapper('documents');
  });

  // Global search (basic implementation)
  ui.bindGlobalSearch((query) => {
    // Could filter cards in preview or navigate to search results
    console.log('Search:', query);
  });

  // Search toggle
  ui.bindSearchToggle();

  // Header scroll hide
  ui.initHeaderScrollHide();
}

function bindEditorEvents() {
  // Editor input
  ui.bindEditorInput(() => {
    ui.renderPreview();
  });

  // Toolbar
  ui.bindToolbar({
    onFormat: (format) => applyFormat(format),
    onInsert: (type) => insertDelimiter(type),
    onAction: (action) => {
      if (action === 'dict') openDictModalForEditor();
      if (action === 'tts') speakEditorSelection();
    }
  });

  // Save cards button
  ui.bindSaveCards(() => {
    const added = ui.saveCardsFromEditor();
    if (added > 0) {
      ui.showToast(`Đã thêm ${added} thẻ mới`, 'success');
      state.buildReviewQueue(); // Refresh review queue
    } else {
      ui.showToast('Không có thẻ hợp lệ để lưu', 'warning');
    }
  });

  // Preview speak
  ui.bindPreviewSpeak(() => {
    const cards = parseCardsFromEditor();
    if (cards.length > 0) {
      tts.speakWord(cards[0].front);
    }
  });
}

function bindReviewEvents() {
  // Flip card
  ui.bindReviewFlip(() => ui.flipReviewCard());

  // Grade buttons
  ui.bindGradeButtons((grade) => {
    const result = state.answerCard(grade);
    if (result) {
      trackReviewedCard(result.card.id);

      // Play completion sound if enabled
      const settings = state.getSettings();
      if (settings.completionSound && grade >= 3) {
        playCompletionSound();
      }

      // Show feedback
      const labels = { 0: 'Lại', 1: 'Khó', 3: 'Tốt', 5: 'Dễ' };
      ui.showToast(`${labels[grade]} — Thẻ tiếp theo`, 'info');

      // Render next card
      ui.renderReview();
      ui.updateSidebarStats();
    }
  });

  // Filter buttons
  ui.bindFilterButtons((filter) => {
    state.buildReviewQueue(filter);
    reviewHistory = [];
    reviewHistoryIndex = -1;
    ui.renderReview();
  });

  // Focus trap for review mode
  setupFocusTrap();
}

function bindVocabularyEvents() {
  // Search
  const vocabSearch = document.getElementById('vocab-search');
  if (vocabSearch) {
    let searchDebounce = null;
    vocabSearch.addEventListener('input', (e) => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        const query = e.target.value.toLowerCase().trim();
        renderFilteredVocabulary(query);
      }, 200);
    });
  }

  // Table events (delegated)
  const vocabTableBody = document.getElementById('vocab-table-body');
  if (vocabTableBody) {
    vocabTableBody.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      if (!row) return;
      const index = parseInt(row.dataset.index, 10);

      // Edit button
      if (e.target.closest('.vocab-edit')) {
        startEditVocab(row, index);
      }
      // Save button
      else if (e.target.closest('.vocab-save')) {
        saveEditVocab(row, index);
      }
      // Cancel button
      else if (e.target.closest('.vocab-cancel')) {
        cancelEditVocab(row, index);
      }
      // Delete button
      else if (e.target.closest('.vocab-delete')) {
        deleteVocab(index);
      }
      // Move button
      else if (e.target.closest('.vocab-move')) {
        const vocab = state.getCardsInFolderTree(currentFolderId);
        const card = vocab[index];
        if (card) {
          const tree = state.getFolderTree();
          ui.openMoveModal([card.id], tree);
        }
      }
      // Speak button
      else if (e.target.closest('.vocab-speak')) {
        const vocab = state.vocabulary;
        const card = vocab[index];
        if (card) tts.speakWord(card.front);
      }
    });

    // Keyboard in edit mode
    vocabTableBody.addEventListener('keydown', (e) => {
      const row = e.target.closest('tr');
      if (!row) return;

      if (e.key === 'Enter' && e.target.classList.contains('vocab-edit-input')) {
        e.preventDefault();
        const index = parseInt(row.dataset.index, 10);
        saveEditVocab(row, index);
      }
      if (e.key === 'Escape' && e.target.classList.contains('vocab-edit-input')) {
        const index = parseInt(row.dataset.index, 10);
        cancelEditVocab(row, index);
      }
    });
  }

  // Sort headers
  const vocabTable = document.getElementById('vocab-table');
  if (vocabTable) {
    vocabTable.querySelectorAll('.sort-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const th = btn.closest('th');
        const sortKey = th.dataset.sort;
        sortVocabulary(sortKey);
      });
    });
  }
}

let vocabSortKey = 'word';
let vocabSortDir = 'asc';

function sortVocabulary(key) {
  // Map UI sort keys to actual card properties
  const keyMap = {
    word: 'front',
    meaning: 'back',
    tags: 'tags',
    interval: 'interval',
    dueDate: 'dueDate',
    repetitions: 'repetitions',
    easeFactor: 'easeFactor'
  };
  const actualKey = keyMap[key] || key;

  if (vocabSortKey === actualKey) {
    vocabSortDir = vocabSortDir === 'asc' ? 'desc' : 'asc';
  } else {
    vocabSortKey = actualKey;
    vocabSortDir = 'asc';
  }

  // Update sort indicators
  document.querySelectorAll('.sort-btn').forEach(btn => {
    const th = btn.closest('th');
    if (th.dataset.sort === key) {
      btn.classList.add('sorted');
      btn.setAttribute('aria-sort', vocabSortDir === 'asc' ? 'ascending' : 'descending');
    } else {
      btn.classList.remove('sorted');
      btn.removeAttribute('aria-sort');
    }
  });

  const vocab = state.getCardsInFolderTree(currentFolderId);
  vocab.sort((a, b) => {
    let aVal = a[actualKey];
    let bVal = b[actualKey];

    if (aVal === undefined) aVal = '';
    if (bVal === undefined) bVal = '';

    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) return vocabSortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return vocabSortDir === 'asc' ? 1 : -1;
    return 0;
  });

  ui.renderVocabularyList(vocab);
}

function renderFilteredVocabulary(query) {
  let vocab = state.getCardsInFolderTree(currentFolderId);
  let filtered = vocab;

  if (query) {
    filtered = vocab.filter(card =>
      card.front.toLowerCase().includes(query) ||
      card.back.toLowerCase().includes(query) ||
      (card.tags && card.tags.some(t => t.toLowerCase().includes(query)))
    );
  }

  // Apply current sort
  filtered.sort((a, b) => {
    let aVal = a[vocabSortKey];
    let bVal = b[vocabSortKey];

    if (aVal === undefined) aVal = '';
    if (bVal === undefined) bVal = '';

    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) return vocabSortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return vocabSortDir === 'asc' ? 1 : -1;
    return 0;
  });

  ui.renderVocabularyList(filtered);
}

function startEditVocab(row, index) {
  const vocab = state.vocabulary;
  const card = vocab[index];
  if (!card) return;

  row.classList.add('editing');
  row.querySelectorAll('.vocab-edit-input').forEach(input => {
    input.hidden = false;
    input.value = card[input.dataset.field] || '';
  });
  row.querySelectorAll('[data-field]').forEach(span => {
    if (!span.classList.contains('vocab-edit-input')) span.hidden = true;
  });
  row.querySelector('.vocab-edit').hidden = true;
  row.querySelector('.vocab-save').hidden = false;
  row.querySelector('.vocab-cancel').hidden = false;
  row.querySelector('.vocab-delete').hidden = true;
  row.querySelector('.vocab-speak').hidden = true;

  // Focus first input
  const firstInput = row.querySelector('.vocab-edit-input');
  if (firstInput) {
    setTimeout(() => firstInput.focus(), 0);
  }
}

function saveEditVocab(row, index) {
  const vocab = state.getCardsInFolderTree(currentFolderId);
  const card = vocab[index];
  if (!card) return;

  const newFront = row.querySelector('.vocab-edit-input[data-field="front"]').value.trim();
  const newBack = row.querySelector('.vocab-edit-input[data-field="back"]').value.trim();

  if (!newFront || !newBack) {
    ui.showToast('Mặt trước và mặt sau không được để trống', 'warning');
    return;
  }

  // Update card
  state.updateCard(card.id, { front: newFront, back: newBack });

  ui.showToast('Đã cập nhật từ vựng', 'success');
  cancelEditVocab(row, index);
  ui.updateVocabTableForFolder(currentFolderId);
  ui.updateSidebarStats();
  state.buildReviewQueue();
}

function cancelEditVocab(row, index) {
  row.classList.remove('editing');
  row.querySelectorAll('.vocab-edit-input').forEach(input => {
    input.hidden = true;
  });
  row.querySelectorAll('[data-field]:not(.vocab-edit-input)').forEach(span => {
    span.hidden = false;
  });
  row.querySelector('.vocab-edit').hidden = false;
  row.querySelector('.vocab-save').hidden = true;
  row.querySelector('.vocab-cancel').hidden = true;
  row.querySelector('.vocab-delete').hidden = false;
  row.querySelector('.vocab-speak').hidden = false;

  // Re-render to restore original values
  ui.updateVocabTableForFolder(currentFolderId);
}

function deleteVocab(index) {
  const vocab = state.getCardsInFolderTree(currentFolderId);
  const card = vocab[index];
  if (!card) return;

  if (!confirm('Xóa từ vựng này?')) return;

  state.deleteCard(card.id);
  ui.showToast('Đã xóa từ vựng', 'success');
  ui.updateVocabTableForFolder(currentFolderId);
  ui.updateSidebarStats();
  state.buildReviewQueue();
}

// ----- Folder Events -----
let currentFolderId = 'uncategorized';

function bindFolderEvents() {
  // Add folder button
  const addFolderBtn = document.getElementById('vocab-add-folder-btn');
  if (addFolderBtn) {
    addFolderBtn.addEventListener('click', () => {
      const tree = state.getFolderTree();
      ui.openFolderModal(null, tree);
    });
  }

  // Folder modal handlers
  ui.bindFolderModal({
    onFolderSave: (name, parentId) => {
      state.addFolder(name, parentId);
      const tree = state.getFolderTree();
      ui.renderFolderTree(tree, onFolderSelect);
      ui.showToast(`Đã tạo thư mục "${name}"`, 'success');
    }
  });

  // Move folder modal handlers
  ui.bindMoveFolderModal({
    onMoveFolderConfirm: (folderId, newParentId) => {
      const success = state.moveFolder(folderId, newParentId);
      if (success) {
        const folder = state.getFolder(folderId);
        const parent = state.getFolder(newParentId);
        ui.showToast(`Đã di chuyển "${folder.name}" vào "${parent.name}"`, 'success');
        const tree = state.getFolderTree();
        ui.renderFolderTree(tree, onFolderSelect);
        // If moving current folder, update view
        if (currentFolderId === folderId) {
          ui.updateVocabTableForFolder(currentFolderId);
        }
      } else {
        ui.showToast('Không thể di chuyển thư mục (không thể di chuyển vào chính nó hoặc con cháu)', 'warning');
      }
    }
  });

  // Initial folder tree render
  const tree = state.getFolderTree();
  ui.renderFolderTree(tree, onFolderSelect);
  ui.setCurrentFolderTitle('uncategorized');
}

function onFolderSelect(folderId) {
  currentFolderId = folderId;
  ui.setCurrentFolderTitle(folderId);
  ui.updateVocabTableForFolder(folderId);

  // Update active state in tree
  document.querySelectorAll('.vocab-folder-node').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.folderId === folderId);
  });

  // Close sidebar on mobile
  const sidebar = document.getElementById('vocab-sidebar');
  if (sidebar && window.innerWidth <= 900) {
    sidebar.classList.remove('open');
  }
}

function bindStatsEvents() {
  // Stats view renders automatically when shown
  // We'll hook into view change
}

function bindSettingsEvents() {
  ui.bindSettings({
    onThemeChange: (theme) => {
      ui.applyTheme(theme);
      state.updateSettings({ theme });
      ui.showToast(`Đã chuyển sang giao diện ${theme === 'dark' ? 'tối' : theme === 'light' ? 'sáng' : 'theo hệ thống'}`, 'success');
    },
    onSidebarCollapsed: (collapsed) => {
      ui.setSidebarCollapsed(collapsed);
      state.updateSettings({ sidebarCollapsed: collapsed });
    },
    onLimitChange: (key, value) => {
      state.updateSettings({ [key]: value });
      ui.showToast('Đã cập nhật giới hạn', 'success');
      state.buildReviewQueue();
    },
    onSoundChange: (enabled) => {
      state.updateSettings({ completionSound: enabled });
    },
    onVoiceChange: (index) => {
      tts.setSelectedVoice(index);
      state.updateSettings({ ttsVoice: tts.getVoices()[index]?.name });
      ui.showToast('Đã đổi giọng đọc', 'success');
    },
    onRateChange: (rate) => {
      tts.setRate(rate);
      state.updateSettings({ ttsRate: rate });
    },
    onTestVoice: () => tts.testVoice(),
    onExport: (format) => handleExport(format),
    onImport: (event) => handleImport(event),
    onClearData: () => handleClearData()
  });
}

function bindDictModalEvents() {
  dictModalHandlers = {
    onDictSearch: async (query) => {
      if (!query.trim()) {
        ui.renderDictResults([]);
        return;
      }
      ui.setDictLoading(true);
      try {
        const results = await api.fetchAllSuggestions(query);
        ui.renderDictResults(results);
      } catch (e) {
        console.error('Dict search error:', e);
        ui.renderDictResults([]);
      } finally {
        ui.setDictLoading(false);
      }
    },
    onDictSelect: (item) => {
      const meaning = item.meaningVi && item.meaningEn
        ? `${item.meaningVi} | ${item.meaningEn}`
        : (item.meaningVi || item.meaningEn || '');
      insertIntoEditor(item.word, meaning);
      ui.closeDictModal();
    }
  };

  ui.bindDictModal(dictModalHandlers);
}

function bindKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Don't trigger shortcuts when typing in inputs
    const active = document.activeElement;
    const isInput = active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable;
    if (isInput && !(e.metaKey || e.ctrlKey)) return;

    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const mod = isMac ? e.metaKey : e.ctrlKey;

    // View switching: Ctrl/Cmd + 1-5
    if (mod && !e.shiftKey && !e.altKey) {
      if (e.key === '1') { e.preventDefault(); showViewWrapper('documents'); }
      if (e.key === '2') { e.preventDefault(); showViewWrapper('flashcards'); }
      if (e.key === '3') { e.preventDefault(); showViewWrapper('stats'); }
      if (e.key === '4') { e.preventDefault(); showViewWrapper('settings'); }
      if (e.key === '5') { e.preventDefault(); showViewWrapper('vocabulary'); }
    }

    // New document: Ctrl/Cmd + N
    if (mod && e.key === 'n') {
      e.preventDefault();
      state.setEditorContent('');
      state.markEditorSaved();
      ui.renderEditor();
      ui.renderPreview();
      showViewWrapper('documents');
    }

    // Search: Ctrl/Cmd + K
    if (mod && e.key === 'k') {
      e.preventDefault();
      const searchBox = document.getElementById('search-box');
      const searchToggle = document.getElementById('search-toggle');
      if (searchBox?.classList.contains('search-box--collapsed')) {
        searchBox.classList.remove('search-box--collapsed');
        searchToggle?.setAttribute('aria-expanded', 'true');
      }
      document.getElementById('global-search')?.focus();
    }

    // Save: Ctrl/Cmd + S
    if (mod && e.key === 's') {
      e.preventDefault();
      if (state.getView() === 'documents') {
        const added = ui.saveCardsFromEditor();
        if (added > 0) ui.showToast(`Đã thêm ${added} thẻ mới`, 'success');
      }
    }

    // Dictionary: Ctrl/Cmd + D
    if (mod && e.key === 'd') {
      e.preventDefault();
      openDictModalForEditor();
    }

    // TTS: Ctrl/Cmd + T
    if (mod && e.key === 't') {
      e.preventDefault();
      speakCurrentWord();
    }

    // Theme toggle: Ctrl/Cmd + Shift + T
    if (mod && e.shiftKey && e.key === 'T') {
      e.preventDefault();
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      ui.applyTheme(newTheme);
      state.updateSettings({ theme: newTheme });
    }

    // Sidebar collapse: Ctrl/Cmd + B
    if (mod && e.key === 'b') {
      e.preventDefault();
      const shell = document.querySelector('.app-shell');
      const collapsed = shell?.classList.toggle('sidebar-collapsed');
      if (collapsed !== undefined) {
        state.updateSettings({ sidebarCollapsed: collapsed });
        ui.setSidebarCollapsed(collapsed); // sync button aria-expanded
        ui.showToast(collapsed ? 'Đã thu gọn thanh bên' : 'Đã mở rộng thanh bên', 'info');
      }
    }

    // Review mode shortcuts (only in flashcards view)
    if (state.getView() === 'flashcards') {
      const isInReviewFocus = document.getElementById('view-flashcards')?.classList.contains('active');

      // Space to flip
      if (e.key === ' ' && !isInput) {
        e.preventDefault();
        ui.flipReviewCard();
      }

      // Arrow keys for next/prev
      if (!isInput) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); goToPrevCard(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); goToNextCard(); }
      }

      // Grade keys 1-4 (when not in input)
      if (['1', '2', '3', '4'].includes(e.key) && !isInput) {
        const gradeMap = { '1': 0, '2': 1, '3': 3, '4': 5 };
        const grade = gradeMap[e.key];
        const result = state.answerCard(grade);
        if (result) {
          trackReviewedCard(result.card.id);
          const settings = state.getSettings();
          if (settings.completionSound && grade >= 3) playCompletionSound();
          ui.renderReview();
          ui.updateSidebarStats();
        }
      }

      // Escape to exit focus / close modals
      if (e.key === 'Escape') {
        if (isInReviewFocus) {
          e.preventDefault();
          showViewWrapper('documents'); // or previous view
        }
        ui.closeDictModal();
        ui.closeFolderModal();
        ui.closeMoveModal();
        ui.closeMoveFolderModal();
      }
    }

    // Global Escape to close modals
    if (e.key === 'Escape') {
      ui.closeDictModal();
      ui.closeFolderModal();
      ui.closeMoveModal();
      ui.closeMoveFolderModal();
    }
  });
}

// Focus trap for review mode - keeps Tab within review elements
function setupFocusTrap() {
  const reviewFocus = document.getElementById('review-focus');
  if (!reviewFocus) return;

  const focusableSelector = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  let focusableElements = [];
  let firstFocusable = null;
  let lastFocusable = null;

  function updateFocusableElements() {
    focusableElements = Array.from(reviewFocus.querySelectorAll(focusableSelector))
      .filter(el => el.offsetParent !== null); // visible only
    firstFocusable = focusableElements[0];
    lastFocusable = focusableElements[focusableElements.length - 1];
  }

  // Update on render
  updateFocusableElements();

  // Trap Tab key
  reviewFocus.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;

    updateFocusableElements();

    if (focusableElements.length === 0) return;

    if (e.shiftKey) {
      // Shift+Tab - go backwards
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      }
    } else {
      // Tab - go forwards
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    }
  });
}

// Wrapper for showView to add side effects
function showViewWrapper(view) {
  ui.showView(view);
  if (view === 'stats') ui.renderStats();
  if (view === 'settings') ui.renderSettings();
  if (view === 'flashcards') ui.renderReview();
  if (view === 'vocabulary') {
    ui.renderVocabularyList();
    const tree = state.getFolderTree();
    ui.renderFolderTree(tree, onFolderSelect);
    ui.setCurrentFolderTitle(currentFolderId);
  }
  ui.updateScrollContainer();
}

function bindGlobalEvents() {
  // Already handled by showViewWrapper
}

// ----- Editor Helpers -----
function parseCardsFromEditor() {
  const content = state.getEditorContent();
  const cards = [];
  const lines = content.split('\n');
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

function applyFormat(format) {
  const textarea = document.getElementById('editor-textarea');
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  const selected = text.slice(start, end);

  let prefix = '', suffix = '';
  if (format === 'bold') { prefix = '**'; suffix = '**'; }
  if (format === 'italic') { prefix = '*'; suffix = '*'; }

  const newText = text.slice(0, start) + prefix + selected + suffix + text.slice(end);
  textarea.value = newText;
  state.setEditorContent(newText);
  ui.renderPreview();

  // Restore selection
  setTimeout(() => {
    textarea.selectionStart = start + prefix.length;
    textarea.selectionEnd = end + prefix.length;
    textarea.focus();
  }, 0);
}

function insertDelimiter(type) {
  const textarea = document.getElementById('editor-textarea');
  if (!textarea) return;

  const delimiter = type === 'front' ? '\n>> ' : '\n<< ';
  const start = textarea.selectionStart;
  const text = textarea.value;
  const newText = text.slice(0, start) + delimiter + text.slice(start);
  textarea.value = newText;
  state.setEditorContent(newText);
  ui.renderPreview();

  setTimeout(() => {
    textarea.selectionStart = textarea.selectionEnd = start + delimiter.length;
    textarea.focus();
  }, 0);
}

function insertIntoEditor(word, meaning) {
  const textarea = document.getElementById('editor-textarea');
  if (!textarea) return;

  const text = textarea.value;
  const newText = text + (text && !text.endsWith('\n') ? '\n' : '') + `>> ${word}\n<< ${meaning}`;
  textarea.value = newText;
  state.setEditorContent(newText);
  ui.renderPreview();
  textarea.focus();
}

async function openDictModalForEditor() {
  const textarea = document.getElementById('editor-textarea');
  if (!textarea) return;

  // Get word at cursor or selection
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  let query = textarea.value.slice(start, end).trim();

  if (!query) {
    // Find word at cursor
    const beforeCursor = textarea.value.slice(0, start);
    const afterCursor = textarea.value.slice(start);
    const wordBefore = beforeCursor.match(/[\wàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ'-]+$/i);
    const wordAfter = afterCursor.match(/^[\wàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ'-]+/i);
    query = (wordBefore?.[0] || '') + (wordAfter?.[0] || '');
  }

  ui.openDictModal();
  if (query) {
    document.getElementById('dict-search-input').value = query;
    if (dictModalHandlers) {
      await dictModalHandlers.onDictSearch(query);
    }
  }
}

function speakEditorSelection() {
  const textarea = document.getElementById('editor-textarea');
  if (!textarea) return;
  const text = textarea.value.slice(textarea.selectionStart, textarea.selectionEnd).trim();
  if (text) tts.speakWord(text);
}

function speakCurrentWord() {
  const progress = state.getReviewProgress();
  if (progress.card) {
    tts.speakWord(progress.card.front);
  }
}

// ----- Review Navigation -----
let reviewHistory = []; // Stack of reviewed card IDs
let reviewHistoryIndex = -1;

function goToPrevCard() {
  if (reviewHistoryIndex > 0) {
    reviewHistoryIndex--;
    const cardId = reviewHistory[reviewHistoryIndex];
    const card = state.getCard(cardId);
    if (card) {
      state.setCurrentReviewCard(card);
      ui.renderReview();
      ui.showToast('Thẻ trước', 'info');
    }
  }
}

function goToNextCard() {
  if (reviewHistoryIndex < reviewHistory.length - 1) {
    reviewHistoryIndex++;
    const cardId = reviewHistory[reviewHistoryIndex];
    const card = state.getCard(cardId);
    if (card) {
      state.setCurrentReviewCard(card);
      ui.renderReview();
      ui.showToast('Thẻ sau', 'info');
    }
  } else {
    // Go to next due card
    ui.renderReview();
  }
}

// Track reviewed cards for navigation
function trackReviewedCard(cardId) {
  if (reviewHistoryIndex < reviewHistory.length - 1) {
    reviewHistory = reviewHistory.slice(0, reviewHistoryIndex + 1);
  }
  reviewHistory.push(cardId);
  reviewHistoryIndex = reviewHistory.length - 1;
}

// ----- Export/Import -----
async function handleExport(format) {
  let blob, filename;

  if (format === 'json') {
    const content = state.exportJSON();
    blob = new Blob([content], { type: 'application/json' });
    filename = `flashcards-${new Date().toISOString().split('T')[0]}.json`;
  } else if (format === 'csv') {
    const content = state.exportCSV();
    blob = new Blob([content], { type: 'text/csv' });
    filename = `flashcards-${new Date().toISOString().split('T')[0]}.csv`;
  } else if (format === 'anki') {
    try {
      ui.showToast('Đang tạo file Anki...', 'info');
      blob = await state.exportAnki();
      filename = `flashcards-${new Date().toISOString().split('T')[0]}.apkg`;
    } catch (e) {
      ui.showToast(`Lỗi xuất Anki: ${e.message}`, 'error');
      return;
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  ui.showToast(`Đã xuất ${format.toUpperCase()}`, 'success');
}

function handleImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    let result;
    if (file.name.endsWith('.csv')) {
      result = state.importCSV(e.target.result);
    } else {
      result = state.importData(e.target.result);
    }
    if (result.success) {
      ui.showToast(`Đã nhập ${result.added} thẻ mới`, 'success');
      ui.renderEditor();
      ui.renderPreview();
      ui.updateSidebarStats();
      state.buildReviewQueue();
      ui.renderReview();
    } else {
      ui.showToast(`Lỗi nhập: ${result.error}`, 'error');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

function handleClearData() {
  if (confirm('⚠️ Xóa TẤT CẢ dữ liệu? Hành động này không thể hoàn tác!')) {
    state.clearAllData();
    ui.showToast('Đã xóa tất cả dữ liệu', 'success');
    ui.renderEditor();
    ui.renderPreview();
    ui.updateSidebarStats();
    state.buildReviewQueue();
    ui.renderReview();
    ui.renderStats();
  }
}

function playCompletionSound() {
  // Simple beep using Web Audio API
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 800;
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {
    // Ignore audio errors
  }
}

// ----- Move Folder Events -----
function bindMoveEvents() {
  ui.bindMoveModal({
    onMoveConfirm: (cardIds, targetFolderId) => {
      state.moveCardsToFolder(cardIds, targetFolderId);
      const targetFolder = state.getFolder(targetFolderId);
      const folderName = targetFolder ? targetFolder.name : 'gốc';
      ui.showToast(`Đã di chuyển ${cardIds.length} từ vựng đến "${folderName}"`, 'success');
      ui.updateVocabTableForFolder(currentFolderId);
      ui.updateSidebarStats();
    }
  });
}

// Expose ui for global access (for inline handlers if needed)
window.ui = ui;