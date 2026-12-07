// State Module v2
// Manages vocabulary, scheduling (SM-2), settings, and persistence

const STORAGE_KEY = 'flashcardV2_vocab';
const SETTINGS_KEY = 'flashcardV2_settings';
const STATS_KEY = 'flashcardV2_stats';
const FOLDERS_KEY = 'flashcardV2_folders';

let vocabulary = [];
let folders = [];
let settings = {
  theme: 'system',
  sidebarCollapsed: false,
  lastView: 'documents',
  dailyNewLimit: 20,
  dailyReviewLimit: 100,
  completionSound: true,
  ttsVoice: null,
  ttsRate: 0.85
};
let stats = {
  totalReviews: 0,
  correctReviews: 0,
  streak: 0,
  lastReviewDate: null,
  dailyReviews: {}, // date -> count
  reviewHistory: [] // { date, cardId, grade }
};

let currentView = 'documents';
let reviewQueue = [];
let reviewIndex = 0;
let currentReviewCard = null;
let editorContent = '';
let isEditorDirty = false;

// ----- Persistence -----
function load() {
  try {
    const vocabData = localStorage.getItem(STORAGE_KEY);
    if (vocabData) vocabulary = JSON.parse(vocabData);

    const foldersData = localStorage.getItem(FOLDERS_KEY);
    if (foldersData) folders = JSON.parse(foldersData);
    else initializeDefaultFolders();

    const settingsData = localStorage.getItem(SETTINGS_KEY);
    if (settingsData) settings = { ...settings, ...JSON.parse(settingsData) };

    const statsData = localStorage.getItem(STATS_KEY);
    if (statsData) stats = { ...stats, ...JSON.parse(statsData) };

    // Migrate old format if needed
    migrateVocabulary();
  } catch (e) {
    console.error('Failed to load state:', e);
    vocabulary = [];
    folders = [];
    initializeDefaultFolders();
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vocabulary));
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

function initializeDefaultFolders() {
  folders = [
    { id: 'root', name: 'Tất cả', parentId: null, order: 0, isRoot: true },
    { id: 'uncategorized', name: 'Chưa phân loại', parentId: 'root', order: 1, isRoot: false }
  ];
  save();
}

function migrateVocabulary() {
  vocabulary.forEach(card => {
    if (card.easeFactor === undefined) {
      card.easeFactor = 2.5;
      card.interval = 0;
      card.repetitions = 0;
      card.dueDate = Date.now();
      card.lastReview = null;
      card.history = [];
    }
    if (card.id === undefined) {
      card.id = crypto.randomUUID();
    }
    if (card.tags === undefined) {
      card.tags = [];
    }
  });
}

// ----- Vocabulary CRUD -----
function addCard(front, back, tags = [], folderId = 'uncategorized') {
  const card = {
    id: crypto.randomUUID(),
    front: front.trim(),
    back: back.trim(),
    tags: tags.filter(t => t.trim()),
    folderId: folderId,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    dueDate: Date.now(),
    lastReview: null,
    history: [],
    createdAt: Date.now()
  };
  vocabulary.push(card);
  save();
  buildReviewQueue();
  return card;
}

function updateCard(id, updates) {
  const idx = vocabulary.findIndex(c => c.id === id);
  if (idx >= 0) {
    vocabulary[idx] = { ...vocabulary[idx], ...updates };
    save();
    buildReviewQueue();
    return vocabulary[idx];
  }
  return null;
}

function deleteCard(id) {
  const idx = vocabulary.findIndex(c => c.id === id);
  if (idx >= 0) {
    vocabulary.splice(idx, 1);
    save();
    buildReviewQueue();
    return true;
  }
  return false;
}

function getCard(id) {
  return vocabulary.find(c => c.id === id);
}

function getAllCards() {
  return [...vocabulary];
}

// ----- Folders CRUD -----
function getFolders() {
  return [...folders].sort((a, b) => a.order - b.order);
}

function getFolder(id) {
  return folders.find(f => f.id === id);
}

function getRootFolder() {
  return folders.find(f => f.isRoot);
}

function getUncategorizedFolder() {
  return folders.find(f => f.id === 'uncategorized');
}

function addFolder(name, parentId = 'root') {
  const parent = getFolder(parentId) || getRootFolder();
  const folder = {
    id: crypto.randomUUID(),
    name: name.trim(),
    parentId: parent.id,
    order: Date.now(),
    isRoot: false
  };
  folders.push(folder);
  save();
  return folder;
}

function updateFolder(id, updates) {
  const idx = folders.findIndex(f => f.id === id);
  if (idx >= 0 && !folders[idx].isRoot) {
    folders[idx] = { ...folders[idx], ...updates };
    save();
    return folders[idx];
  }
  return null;
}

function deleteFolder(id) {
  const idx = folders.findIndex(f => f.id === id);
  if (idx >= 0 && !folders[idx].isRoot && folders[idx].id !== 'uncategorized') {
    // Move cards to uncategorized
    const folderId = folders[idx].id;
    vocabulary.forEach(card => {
      if (card.folderId === folderId) {
        card.folderId = 'uncategorized';
      }
    });
    // Delete subfolders recursively
    const subfolders = folders.filter(f => f.parentId === folderId);
    subfolders.forEach(sf => deleteFolder(sf.id));
    folders.splice(idx, 1);
    save();
    return true;
  }
  return false;
}

function getFolderTree() {
  // Return top-level folders (children of root, excluding root itself)
  function buildTree(parentId) {
    return folders
      .filter(f => f.parentId === parentId)
      .sort((a, b) => a.order - b.order)
      .map(f => ({ ...f, children: buildTree(f.id) }));
  }

  const root = getRootFolder();
  return root ? buildTree(root.id) : [];
}

function moveFolder(folderId, newParentId) {
  const folder = getFolder(folderId);
  if (!folder || folder.isRoot || folder.id === 'uncategorized') return false;

  // Prevent moving folder into its own descendant
  function isDescendant(childId, ancestorId) {
    let current = getFolder(childId);
    while (current && current.parentId) {
      if (current.parentId === ancestorId) return true;
      current = getFolder(current.parentId);
    }
    return false;
  }
  if (isDescendant(newParentId, folderId)) return false;

  folder.parentId = newParentId;
  folder.order = Date.now();
  save();
  return true;
}

function getCardsByFolder(folderId) {
  if (folderId === 'root' || folderId === 'all') {
    return [...vocabulary];
  }
  return vocabulary.filter(c => c.folderId === folderId);
}

function getSubfolderIds(folderId) {
  const ids = [folderId];
  function collectChildren(parentId) {
    folders.filter(f => f.parentId === parentId).forEach(f => {
      ids.push(f.id);
      collectChildren(f.id);
    });
  }
  collectChildren(folderId);
  return ids;
}

function getCardsInFolderTree(folderId) {
  const ids = getSubfolderIds(folderId);
  return vocabulary.filter(c => ids.includes(c.folderId));
}

function moveCardsToFolder(cardIds, targetFolderId) {
  let moved = 0;
  cardIds.forEach(id => {
    const idx = vocabulary.findIndex(c => c.id === id);
    if (idx >= 0) {
      vocabulary[idx].folderId = targetFolderId;
      moved++;
    }
  });
  if (moved > 0) save();
  return moved;
}

// ----- SM-2 Scheduling -----
function getDueCards() {
  const now = Date.now();
  return vocabulary.filter(c => c.dueDate <= now);
}

function getNewCards(limit) {
  const now = Date.now();
  return vocabulary
    .filter(c => c.repetitions === 0 && c.dueDate <= now)
    .slice(0, limit);
}

function getReviewQueue() {
  const dueCards = getDueCards();
  // Exclude new cards from dueCards to avoid duplicates
  const dueNonNew = dueCards.filter(c => c.repetitions > 0);
  const newCards = getNewCards(settings.dailyNewLimit - dueNonNew.length);
  return [...dueNonNew, ...newCards].sort((a, b) => a.dueDate - b.dueDate);
}

function buildReviewQueue(filter = 'all') {
  const now = Date.now();
  let cards = [];

  switch (filter) {
    case 'new':
      cards = vocabulary.filter(c => c.repetitions === 0 && c.dueDate <= now);
      break;
    case 'due':
      cards = vocabulary.filter(c => c.dueDate <= now);
      break;
    case 'all':
    default:
      cards = getReviewQueue();
      break;
  }

  reviewQueue = cards.sort((a, b) => a.dueDate - b.dueDate);
  reviewIndex = 0;
  currentReviewCard = reviewQueue[0] || null;
}

function getCurrentReviewCard() {
  return currentReviewCard;
}

function setCurrentReviewCard(card) {
  currentReviewCard = card;
  if (card) {
    reviewIndex = reviewQueue.findIndex(c => c.id === card.id);
    if (reviewIndex === -1) reviewIndex = 0;
  }
}

function getCardState(cardId) {
  const card = vocabulary.find(c => c.id === cardId);
  if (!card) return null;
  return {
    easeFactor: card.easeFactor || 2.5,
    interval: card.interval || 0,
    repetitions: card.repetitions || 0,
    dueDate: card.dueDate
  };
}

function getReviewProgress() {
  return {
    current: reviewIndex + 1,
    total: reviewQueue.length,
    card: currentReviewCard
  };
}

function answerCard(grade) {
  if (!currentReviewCard) return null;

  const card = currentReviewCard;
  const now = Date.now();

  // SM-2 Algorithm
  let { easeFactor, interval, repetitions } = card;

  if (grade >= 3) { // Good or Easy
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);

    repetitions++;
  } else { // Again or Hard
    repetitions = 0;
    interval = grade === 0 ? 1/1440 : 10/1440; // 1 min or 10 min in days
  }

  // Update ease factor
  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));

  const dueDate = now + interval * 24 * 60 * 60 * 1000;

  updateCard(card.id, {
    easeFactor,
    interval,
    repetitions,
    dueDate,
    lastReview: now,
    history: [...card.history, { date: now, grade }]
  });

  // Update stats
  stats.totalReviews++;
  if (grade >= 3) stats.correctReviews++;
  stats.reviewHistory.push({ date: now, cardId: card.id, grade });
  updateStreak(now);
  save();

  // Move to next
  reviewIndex++;
  currentReviewCard = reviewQueue[reviewIndex] || null;

  return { card, nextCard: currentReviewCard };
}

function updateStreak(now) {
  const today = new Date(now).toDateString();
  const lastDate = stats.lastReviewDate ? new Date(stats.lastReviewDate).toDateString() : null;

  if (lastDate !== today) {
    const yesterday = new Date(now - 24 * 60 * 60 * 1000).toDateString();
    if (lastDate === yesterday) {
      stats.streak++;
    } else if (lastDate !== today) {
      stats.streak = 1;
    }
    stats.lastReviewDate = now;
  }

  const dateKey = today;
  stats.dailyReviews[dateKey] = (stats.dailyReviews[dateKey] || 0) + 1;
}

// ----- Editor State -----
function setEditorContent(content) {
  editorContent = content;
  isEditorDirty = true;
}

function getEditorContent() {
  return editorContent;
}

function markEditorSaved() {
  isEditorDirty = false;
}

function isDirty() {
  return isEditorDirty;
}

// ----- Settings -----
function getSettings() {
  return { ...settings };
}

function updateSettings(newSettings) {
  settings = { ...settings, ...newSettings };
  save();
  return settings;
}

// ----- Stats -----
function getStats() {
  const learned = vocabulary.filter(c => c.repetitions > 0).length;
  const retention = stats.totalReviews > 0
    ? Math.round((stats.correctReviews / stats.totalReviews) * 100)
    : 0;

  // Weekly data for chart
  const weeklyData = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toDateString();
    weeklyData.push({
      date,
      count: stats.dailyReviews[date] || 0
    });
  }

  // Heatmap data
  const heatmapData = [];
  const yearStart = new Date(new Date().getFullYear(), 0, 1);
  for (let d = new Date(yearStart); d <= new Date(); d.setDate(d.getDate() + 1)) {
    const dateStr = d.toDateString();
    const count = stats.dailyReviews[dateStr] || 0;
    let level = 0;
    if (count > 0) level = 1;
    if (count >= 5) level = 2;
    if (count >= 15) level = 3;
    if (count >= 30) level = 4;
    heatmapData.push({ date: dateStr, level, count });
  }

  return {
    totalCards: vocabulary.length,
    learnedCards: learned,
    retention,
    streak: stats.streak,
    weeklyData,
    heatmapData
  };
}

// ----- Import/Export -----
function exportJSON() {
  return JSON.stringify({
    version: 2,
    vocabulary,
    settings,
    stats,
    exportedAt: Date.now()
  }, null, 2);
}

function exportCSV() {
  const headers = ['Front', 'Back', 'Tags', 'Ease Factor', 'Interval', 'Repetitions', 'Due Date'];
  const rows = vocabulary.map(c => [
    `"${c.front.replace(/"/g, '""')}"`,
    `"${c.back.replace(/"/g, '""')}"`,
    `"${c.tags.join(', ')}"`,
    c.easeFactor,
    c.interval,
    c.repetitions,
    new Date(c.dueDate).toISOString()
  ]);
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

async function exportAnki() {
  if (typeof window === 'undefined' || !window.JSZip || !window.initSqlJs) {
    throw new Error('Required libraries not loaded');
  }

  const SQL = await window.initSqlJs({ locateFile: () => 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.wasm' });
  const db = new SQL.Database();

  // Create Anki 2.1 schema
  db.run(`
    CREATE TABLE col (
      id INTEGER PRIMARY KEY,
      crt INTEGER NOT NULL,
      mod INTEGER NOT NULL,
      scm INTEGER NOT NULL,
      ver INTEGER NOT NULL,
      dty INTEGER NOT NULL,
      usn INTEGER NOT NULL,
      ls INTEGER NOT NULL,
      conf TEXT NOT NULL,
      models TEXT NOT NULL,
      decks TEXT NOT NULL,
      dconf TEXT NOT NULL,
      tags TEXT NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE notes (
      id INTEGER PRIMARY KEY,
      guid TEXT NOT NULL,
      mid INTEGER NOT NULL,
      mod INTEGER NOT NULL,
      usn INTEGER NOT NULL,
      tags TEXT NOT NULL,
      flds TEXT NOT NULL,
      sfld INTEGER NOT NULL,
      csum INTEGER NOT NULL,
      flags INTEGER NOT NULL,
      data TEXT NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE cards (
      id INTEGER PRIMARY KEY,
      nid INTEGER NOT NULL,
      did INTEGER NOT NULL,
      ord INTEGER NOT NULL,
      mod INTEGER NOT NULL,
      usn INTEGER NOT NULL,
      type INTEGER NOT NULL,
      queue INTEGER NOT NULL,
      due INTEGER NOT NULL,
      ivl INTEGER NOT NULL,
      factor INTEGER NOT NULL,
      reps INTEGER NOT NULL,
      lapses INTEGER NOT NULL,
      left INTEGER NOT NULL,
      odue INTEGER NOT NULL,
      odid INTEGER NOT NULL,
      flags INTEGER NOT NULL,
      data TEXT NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE revlog (
      id INTEGER PRIMARY KEY,
      cid INTEGER NOT NULL,
      usn INTEGER NOT NULL,
      ease INTEGER NOT NULL,
      ivl INTEGER NOT NULL,
      lastIvl INTEGER NOT NULL,
      factor INTEGER NOT NULL,
      time INTEGER NOT NULL,
      type INTEGER NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE decks (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      lrnToday INTEGER NOT NULL,
      revToday INTEGER NOT NULL,
      newToday INTEGER NOT NULL,
      timeToday INTEGER NOT NULL,
      collapsed INTEGER NOT NULL,
      browserCollapsed INTEGER NOT NULL,
      dyn INTEGER NOT NULL,
      extendNew INTEGER NOT NULL,
      extendRev INTEGER NOT NULL,
      conf INTEGER NOT NULL,
      desc TEXT NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE models (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      type INTEGER NOT NULL,
      usn INTEGER NOT NULL,
      css TEXT NOT NULL,
      fields TEXT NOT NULL,
      templates TEXT NOT NULL,
      latexPre TEXT NOT NULL,
      latexPost TEXT NOT NULL,
      req INTEGER NOT NULL,
      sortf INTEGER NOT NULL,
      did INTEGER NOT NULL
    );
  `);

  // Insert collection
  const now = Math.floor(Date.now() / 1000);
  const deckId = 1598372941000; // Fixed deck ID
  const modelId = 1598372941001; // Fixed model ID

  // Model (Basic note type)
  const model = {
    id: modelId,
    name: 'Basic',
    type: 0,
    usn: -1,
    css: '.card { font-family: arial; font-size: 20px; text-align: center; color: black; background-color: white; }',
    fields: JSON.stringify([
      { name: 'Front', ord: 0, sticky: false, rtl: false, font: 'Arial', size: 20, description: '', plainText: false, collapsed: false, excludeFromSearch: false, tag: '' },
      { name: 'Back', ord: 1, sticky: false, rtl: false, font: 'Arial', size: 20, description: '', plainText: false, collapsed: false, excludeFromSearch: false, tag: '' }
    ]),
    templates: JSON.stringify([
      { name: 'Card 1', ord: 0, qfmt: '{{Front}}', afmt: '{{FrontSide}}<hr id=answer>{{Back}}', bqfmt: '', bafmt: '', did: null }
    ]),
    latexPre: '\\documentclass[12pt]{article}\\special{papersize=3in,5in}\\usepackage[utf8]{inputenc}\\usepackage{amssymb,amsmath}\\pagestyle{empty}\\setlength{\\parindent}{0in}\\begin{document}',
    latexPost: '\\end{document}',
    req: [[0, 'all', [0]]],
    sortf: 0,
    did: deckId
  };

  // Deck
  const deck = {
    id: deckId,
    name: 'My Flashcard',
    lrnToday: [0, 0],
    revToday: [0, 0],
    newToday: [0, 0],
    timeToday: [0, 0],
    collapsed: false,
    browserCollapsed: false,
    dyn: 0,
    extendNew: 0,
    extendRev: 0,
    conf: 1,
    desc: ''
  };

  // Collection config
  const colConf = {
    activeDecks: [deckId],
    curDeck: deckId,
    newSpread: 0,
    revSpread: 0,
    timeLim: 0,
    sortType: 'dueDate'
  };

  const dconf = {
    1: {
      name: 'Default',
      new: { delays: [1, 10], initialFactor: 2500, lapses: { delays: [10], mult: 0, minInt: 1 }, perDay: 20, separate: true },
      lapse: { delays: [10], mult: 0, minInt: 1 },
      rev: { perDay: 100, ease4: 1.3, fuzz: 0.05, ivlFct: 1, maxIvl: 36500, minSpace: 1 },
      timer: 0,
      maxTaken: 60,
      usn: -1
    }
  };

  db.run('INSERT INTO col VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
    1, now, now, now, 11, 0, -1, now,
    JSON.stringify(colConf),
    JSON.stringify({ [modelId]: model }),
    JSON.stringify({ [deckId]: deck }),
    JSON.stringify(dconf),
    '{}'
  ]);

  // Insert deck
  db.run('INSERT INTO decks VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
    deckId, deck.name, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, ''
  ]);

  // Insert model
  db.run('INSERT INTO models VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
    modelId, model.name, model.type, model.usn, model.css,
    model.fields, model.templates, model.latexPre, model.latexPost,
    JSON.stringify(model.req), model.sortf, model.did
  ]);

  // Insert notes and cards
  let cardIdCounter = 1;
  for (const card of vocabulary) {
    const noteId = cardIdCounter;
    const cardId = cardIdCounter++;
    const guid = card.id;

    // Note fields: Front\x1fBack
    const flds = `${card.front}\x1f${card.back}`;
    const tags = card.tags.length > 0 ? ' ' + card.tags.join(' ') + ' ' : '';

    // Calculate due relative to today (Anki uses days since collection creation)
    const dueDays = card.dueDate <= Date.now() ? 0 : Math.ceil((card.dueDate - Date.now()) / (24 * 60 * 60 * 1000));
    const interval = card.interval || 0;
    const factor = Math.round((card.easeFactor || 2.5) * 1000);
    const reps = card.repetitions || 0;

    // Insert note
    db.run('INSERT INTO notes VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
      noteId, guid, modelId, now, -1, tags, flds, 0, 0, 0, '{}'
    ]);

    // Insert card
    db.run('INSERT INTO cards VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
      cardId, noteId, deckId, 0, now, -1, 0, 0, dueDays, interval, factor, reps, 0, 0, 0, 0, 0, '{}'
    ]);

    // Insert revlog entries from history
    if (card.history && card.history.length > 0) {
      for (const h of card.history) {
        const revlogId = Date.now() + Math.random();
        const easeMap = { 0: 1, 1: 2, 3: 3, 5: 4 };
        db.run('INSERT INTO revlog VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', [
          revlogId, cardId, -1, easeMap[h.grade] || 3,
          interval, interval, factor, Math.floor(h.date / 1000), 0
        ]);
      }
    }
  }

  // Export to binary
  const binary = db.export();

  // Create zip
  const zip = new JSZip();
  zip.file('collection.anki2', binary);
  zip.file('media', JSON.stringify({})); // Empty media index

  return await zip.generateAsync({ type: 'blob' });
}

function importData(jsonStr) {
  try {
    const data = JSON.parse(jsonStr);
    if (data.vocabulary && Array.isArray(data.vocabulary)) {
      // Merge with existing, avoiding duplicates by front+back
      const existingKeys = new Set(vocabulary.map(c => `${c.front}|${c.back}`));
      let added = 0;
      for (const card of data.vocabulary) {
        const key = `${card.front}|${card.back}`;
        if (!existingKeys.has(key)) {
          const newCard = {
            ...card,
            id: crypto.randomUUID(),
            createdAt: card.createdAt || Date.now()
          };
          vocabulary.push(newCard);
          existingKeys.add(key);
          added++;
        }
      }
      if (data.settings) settings = { ...settings, ...data.settings };
      if (data.stats) stats = { ...stats, ...data.stats };
      save();
      buildReviewQueue();
      return { success: true, added };
    }
    return { success: false, error: 'Invalid format' };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

function importCSV(csvStr) {
  try {
    const lines = csvStr.trim().split('\n');
    if (lines.length < 2) return { success: false, error: 'CSV too short' };

    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
    const frontIdx = headers.indexOf('Front');
    const backIdx = headers.indexOf('Back');
    const tagsIdx = headers.indexOf('Tags');
    const easeIdx = headers.indexOf('Ease Factor');
    const intervalIdx = headers.indexOf('Interval');
    const repsIdx = headers.indexOf('Repetitions');
    const dueIdx = headers.indexOf('Due Date');

    if (frontIdx === -1 || backIdx === -1) {
      return { success: false, error: 'Missing Front/Back columns' };
    }

    const existingKeys = new Set(vocabulary.map(c => `${c.front}|${c.back}`));
    let added = 0;

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Parse CSV line handling quoted fields
      const fields = parseCSVLine(line);
      if (fields.length <= Math.max(frontIdx, backIdx, tagsIdx, easeIdx, intervalIdx, repsIdx, dueIdx)) continue;

      const front = fields[frontIdx]?.trim();
      const back = fields[backIdx]?.trim();
      if (!front || !back) continue;

      const key = `${front}|${back}`;
      if (existingKeys.has(key)) continue;

      const card = {
        id: crypto.randomUUID(),
        front,
        back,
        tags: tagsIdx !== -1 ? fields[tagsIdx].split(',').map(t => t.trim()).filter(Boolean) : [],
        easeFactor: easeIdx !== -1 ? parseFloat(fields[easeIdx]) || 2.5 : 2.5,
        interval: intervalIdx !== -1 ? parseInt(fields[intervalIdx]) || 0 : 0,
        repetitions: repsIdx !== -1 ? parseInt(fields[repsIdx]) || 0 : 0,
        dueDate: dueIdx !== -1 ? new Date(fields[dueIdx]).getTime() : Date.now(),
        lastReview: null,
        history: [],
        createdAt: Date.now()
      };
      vocabulary.push(card);
      existingKeys.add(key);
      added++;
    }

    save();
    buildReviewQueue();
    return { success: true, added };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

function parseCSVLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  fields.push(current);
  return fields.map(f => f.replace(/^"|"$/g, ''));
}

function clearAllData() {
  vocabulary = [];
  stats = {
    totalReviews: 0,
    correctReviews: 0,
    streak: 0,
    lastReviewDate: null,
    dailyReviews: {},
    reviewHistory: []
  };
  save();
}

// ----- View State -----
function setView(view) {
  currentView = view;
  settings.lastView = view;
  save();
}

function getView() {
  return currentView;
}

function getLastView() {
  return settings.lastView || 'documents';
}

// ----- Initialize -----
load();
buildReviewQueue();

export const state = {
  // Vocabulary
  get vocabulary() { return vocabulary; },
  addCard,
  updateCard,
  deleteCard,
  getCard,
  getAllCards,
  getDueCards,
  getNewCards,
  // Folders
  getFolders,
  getFolder,
  getRootFolder,
  getUncategorizedFolder,
  addFolder,
  updateFolder,
  deleteFolder,
  getFolderTree,
  getCardsByFolder,
  getCardsInFolderTree,
  moveCardsToFolder,
  moveFolder,
  // Review
  buildReviewQueue,
  getReviewQueue: () => reviewQueue,
  getCurrentReviewCard,
  setCurrentReviewCard,
  getReviewProgress,
  answerCard,
  getCardState,
  // Editor
  setEditorContent,
  getEditorContent,
  markEditorSaved,
  isDirty,
  // Settings
  getSettings,
  updateSettings,
  // Stats
  getStats,
  // Import/Export
  exportJSON,
  exportCSV,
  exportAnki,
  importData,
  importCSV,
  clearAllData,
  // View
  setView,
  getView,
  getLastView,
  // Persistence
  save,
  load
};