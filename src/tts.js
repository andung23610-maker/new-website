// TTS Module v2
// Web Speech API with voice selection

let voices = [];
let selectedVoice = null;
let selectedVoiceName = null;
let ttsRate = 0.85;
let ttsPitch = 1.05;
let ttsVolume = 1.0;
let isInitialized = false;

function initVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Web Speech API not supported');
    return Promise.resolve();
  }

  return new Promise(resolve => {
    const loadVoices = () => {
      voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        isInitialized = true;
        // Try to restore saved voice
        const savedVoiceName = localStorage.getItem('flashcardV2_ttsVoice');
        if (savedVoiceName) {
          const voice = voices.find(v => v.name === savedVoiceName);
          if (voice) {
            selectedVoice = voice;
            selectedVoiceName = voice.name;
          }
        }
        // Default to best available voice
        if (!selectedVoice) {
          selectBestVoice();
        }
        resolve();
      }
    };

    // Check if voices are already loaded
    voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      loadVoices();
      return;
    }

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    // Fallback timeout in case onvoiceschanged never fires
    setTimeout(() => {
      voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        loadVoices();
      } else {
        console.warn('No voices available, resolving anyway');
        resolve();
      }
    }, 1000);
  });
}

function selectBestVoice() {
  // Priority: Neural/Natural > Google > Microsoft > Apple > Others
  const priorityPatterns = [
    /neural/i, /natural/i, /premium/i, /enhanced/i,
    /google/i, /microsoft/i, /apple/i
  ];

  for (const pattern of priorityPatterns) {
    const voice = voices.find(v => pattern.test(v.name) && v.lang.startsWith('en'));
    if (voice) {
      selectedVoice = voice;
      selectedVoiceName = voice.name;
      localStorage.setItem('flashcardV2_ttsVoice', voice.name);
      return;
    }
  }

  // Fallback: first English voice
  const enVoice = voices.find(v => v.lang.startsWith('en'));
  if (enVoice) {
    selectedVoice = enVoice;
    selectedVoiceName = enVoice.name;
    localStorage.setItem('flashcardV2_ttsVoice', enVoice.name);
  } else if (voices.length > 0) {
    selectedVoice = voices[0];
    selectedVoiceName = voices[0].name;
    localStorage.setItem('flashcardV2_ttsVoice', voices[0].name);
  }
}

function populateVoiceSelect(selectElement) {
  if (!selectElement) return;
  selectElement.innerHTML = '';
  voices.forEach((voice, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})${voice.default ? ' — Default' : ''}`;
    if (voice === selectedVoice) option.selected = true;
    selectElement.appendChild(option);
  });
}

function setSelectedVoice(voiceOrIndex) {
  let voice;
  if (typeof voiceOrIndex === 'number') {
    voice = voices[voiceOrIndex];
  } else {
    voice = voiceOrIndex;
  }
  if (voice) {
    selectedVoice = voice;
    selectedVoiceName = voice.name;
    localStorage.setItem('flashcardV2_ttsVoice', voice.name);
    return true;
  }
  return false;
}

function getSelectedVoice() {
  return selectedVoice;
}

function getVoices() {
  return [...voices];
}

function setRate(rate) {
  ttsRate = Math.max(0.5, Math.min(2, rate));
  localStorage.setItem('flashcardV2_ttsRate', String(ttsRate));
}

function getRate() {
  return ttsRate;
}

function setPitch(pitch) {
  ttsPitch = Math.max(0.5, Math.min(2, pitch));
}

function getPitch() {
  return ttsPitch;
}

function speak(text, options = {}) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Web Speech API not supported');
    return Promise.reject(new Error('TTS not supported'));
  }

  return new Promise((resolve, reject) => {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = options.voice || selectedVoice;
    utterance.rate = options.rate ?? ttsRate;
    utterance.pitch = options.pitch ?? ttsPitch;
    utterance.volume = options.volume ?? ttsVolume;
    utterance.lang = options.lang || (selectedVoice?.lang || 'en-US');

    utterance.onend = () => resolve();
    utterance.onerror = (e) => reject(e);

    window.speechSynthesis.speak(utterance);
  });
}

function speakWord(word, options = {}) {
  // Clean word for pronunciation (remove parentheses, extra info)
  const cleanWord = word
    .replace(/\([^)]*\)/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/[|/].*$/, '')
    .trim();
  return speak(cleanWord, options);
}

function stop() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function testVoice() {
  return speak('My Flashcard, sẵn sàng giúp bạn học từ vựng.');
}

// Load saved rate on init
const savedRate = localStorage.getItem('flashcardV2_ttsRate');
if (savedRate) ttsRate = parseFloat(savedRate);

export const tts = {
  initVoices,
  populateVoiceSelect,
  setSelectedVoice,
  getSelectedVoice,
  getVoices,
  setRate,
  getRate,
  setPitch,
  getPitch,
  speak,
  speakWord,
  stop,
  testVoice,
  get isInitialized() { return isInitialized; }
};