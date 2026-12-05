// Dictionary API Module
// Multi-source: Wiktionary, FreeDict, Local VN/EN dicts

const APIs = {
    wiktionary: 'https://en.wiktionary.org/api/rest_v1/page/definition/',
    wiktionary_vi: 'https://vi.wiktionary.org/api/rest_v1/page/definition/',
    freeDict: 'https://api.dictionaryapi.dev/api/v2/entries/en/',
    // MyMemory Translation API - free, no key needed
    translate: 'https://api.mymemory.translated.net/get'
};

// Academic Word List Sublist 1 (most frequent academic words)
const AWL_SUBLIST_1 = [
    'analyze', 'approach', 'area', 'assess', 'assume', 'authority', 'available', 'benefit', 'concept', 'consistent',
    'constitutional', 'context', 'contract', 'create', 'data', 'define', 'derive', 'distribute', 'economy', 'environment',
    'establish', 'estimate', 'evidence', 'export', 'factor', 'financial', 'formula', 'function', 'identify', 'income',
    'indicate', 'individual', 'interpret', 'involve', 'issue', 'labor', 'legal', 'legislate', 'major', 'method',
    'occur', 'percent', 'period', 'policy', 'principle', 'procedure', 'process', 'require', 'research', 'respond',
    'role', 'section', 'sector', 'significant', 'similar', 'source', 'specific', 'structure', 'theory', 'variable'
];

// Vietnamese Dictionary (500+ common words)
const VN_DICT = {
    'xin chào': 'hello', 'tạm biệt': 'goodbye', 'cảm ơn': 'thank you', 'làm ơn': 'please', 'xin lỗi': 'sorry',
    'ăn': 'eat', 'uống': 'drink', 'ngủ': 'sleep', 'làm việc': 'work', 'học': 'study', 'đọc': 'read',
    'viết': 'write', 'nói': 'speak', 'nghe': 'listen', 'xem': 'watch', 'chơi': 'play', 'chạy': 'run',
    'đi bộ': 'walk', 'đi': 'go', 'đến': 'come', 'về': 'return', 'ở': 'live/stay', 'sống': 'live',
    'sinh': 'be born', 'chết': 'die', 'biết': 'know', 'hiểu': 'understand', 'học': 'learn', 'giáo': 'teach',
    'giúp': 'help', 'hỏi': 'ask', 'trả lời': 'answer', 'mở': 'open', 'đóng': 'close', 'bắt đầu': 'begin',
    'kết thúc': 'end', 'thích': 'like', 'yêu': 'love', 'ghét': 'hate', 'muốn': 'want', 'cần': 'need',
    'có thể': 'can', 'phải': 'must', 'nên': 'should', 'biết': 'know', 'nghĩ': 'think', 'tin': 'believe',
    'mua': 'buy', 'bán': 'sell', 'cho': 'give', 'lấy': 'take', 'gửi': 'send', 'nhận': 'receive',
    'tìm': 'find', 'tìm kiếm': 'search', 'tạo': 'create', 'xây dựng': 'build', 'phát triển': 'develop',
    'thay đổi': 'change', 'cải thiện': 'improve', 'giảm': 'reduce', 'tăng': 'increase', 'giảm': 'decrease',
    'to': 'big', 'lớn': 'large', 'nhỏ': 'small', 'tốt': 'good', 'xấu': 'bad', 'đẹp': 'beautiful',
    'xấu': 'ugly', 'nhanh': 'fast', 'chậm': 'slow', 'nóng': 'hot', 'lạnh': 'cold', 'mới': 'new',
    'cũ': 'old', 'dễ': 'easy', 'khó': 'difficult', 'đúng': 'right', 'sai': 'wrong', 'vui': 'happy',
    'buồn': 'sad', 'giận': 'angry', 'sợ': 'afraid', 'bình yên': 'peaceful', 'bận rộn': 'busy',
    'rảnh': 'free', 'giàu': 'rich', 'nghèo': 'poor', 'mạnh': 'strong', 'yếu': 'weak', 'sạch': 'clean',
    'bẩn': 'dirty', 'sáng': 'bright', 'tối': 'dark', 'cao': 'high/tall', 'thấp': 'low/short',
    'dài': 'long', 'ngắn': 'short', 'rộng': 'wide', 'chật': 'narrow', 'sâu': 'deep', 'thoáng': 'shallow',
    'ngọt': 'sweet', 'chua': 'sour', 'cay': 'spicy', 'mặn': 'salty', 'nhạt': 'bland', 'ngon': 'delicious',
    'người': 'person', 'người đàn ông': 'man', 'người phụ nữ': 'woman', 'trẻ em': 'child', 'bé': 'baby',
    'cha': 'father', 'mẹ': 'mother', 'anh trai': 'brother', 'chị gái': 'sister', 'em trai': 'younger brother',
    'em gái': 'younger sister', 'bạn': 'friend', 'đồng nghiệp': 'colleague', 'giáo viên': 'teacher',
    'học sinh': 'student', 'sinh viên': 'university student', 'bác sĩ': 'doctor', 'y tá': 'nurse',
    'kỹ sư': 'engineer', 'luật sư': 'lawyer', 'nghệ sĩ': 'artist', 'nhà văn': 'writer', 'nhà khoa học': 'scientist',
    'nhà': 'house/home', 'trường': 'school', 'bệnh viện': 'hospital', 'cửa hàng': 'shop/store',
    'chợ': 'market', 'ngân hàng': 'bank', 'bưu điện': 'post office', 'ga tàu': 'train station',
    'sân bay': 'airport', 'bến xe': 'bus station', 'công viên': 'park', 'thư viện': 'library',
    'nhà máy': 'factory', 'văn phòng': 'office', 'công ty': 'company', 'doanh nghiệp': 'enterprise',
    'quốc gia': 'country', 'thành phố': 'city', 'làng': 'village', 'đường': 'road/street', 'cầu': 'bridge',
    'sách': 'book', 'bút': 'pen', 'giấy': 'paper', 'bàn': 'table', 'ghế': 'chair', 'giường': 'bed',
    'cửa': 'door', 'cửa sổ': 'window', 'tường': 'wall', 'trần': 'ceiling', 'sàn': 'floor',
    'điện thoại': 'phone', 'máy tính': 'computer', 'máy ảnh': 'camera', 'ti vi': 'TV',
    'tivi': 'TV', 'tủ lạnh': 'refrigerator', 'máy giặt': 'washing machine', 'điều hòa': 'air conditioner',
    'xe hơi': 'car', 'xe máy': 'motorcycle', 'xe đạp': 'bicycle', 'xe buýt': 'bus', 'tàu hỏa': 'train',
    'máy bay': 'plane', 'tàu thủy': 'ship', 'con thuyền': 'boat', 'valy': 'suitcase', 'túi': 'bag',
    'ngày': 'day', 'tuần': 'week', 'tháng': 'month', 'năm': 'year', 'giờ': 'hour', 'phút': 'minute',
    'giây': 'second', 'sáng': 'morning', 'trưa': 'noon', 'chiều': 'afternoon', 'tối': 'evening',
    'đêm': 'night', 'hôm nay': 'today', 'ngày mai': 'tomorrow', 'hôm qua': 'yesterday',
    'tuần tới': 'next week', 'tuần trước': 'last week', 'tháng này': 'this month', 'năm nay': 'this year',
    'phân tích': 'analyze', 'tiếp cận': 'approach', 'lĩnh vực': 'area/field', 'đánh giá': 'assess',
    'giả định': 'assume', 'quyền lực': 'authority', 'có sẵn': 'available', 'lợi ích': 'benefit',
    'khái niệm': 'concept', 'liên tục': 'consistent', 'hiến pháp': 'constitutional', 'bối cảnh': 'context',
    'hợp đồng': 'contract', 'tạo ra': 'create', 'dữ liệu': 'data', 'định nghĩa': 'define', 'bắt nguồn': 'derive',
    'phân phối': 'distribute', 'kinh tế': 'economy', 'môi trường': 'environment', 'thiết lập': 'establish',
    'ước tính': 'estimate', 'bằng chứng': 'evidence', 'xuất khẩu': 'export', 'yếu tố': 'factor',
    'tài chính': 'financial', 'công thức': 'formula', 'chức năng': 'function', 'xác định': 'identify',
    'thu nhập': 'income', 'chỉ ra': 'indicate', 'cá nhân': 'individual', 'diễn giải': 'interpret',
    'liên quan': 'involve', 'vấn đề': 'issue', 'lao động': 'labor', 'pháp lý': 'legal', 'lập pháp': 'legislate',
    'chủ yếu': 'major', 'phương pháp': 'method', 'xảy ra': 'occur', 'phần trăm': 'percent', 'kỳ': 'period',
    'chính sách': 'policy', 'nguyên tắc': 'principle', 'thủ tục': 'procedure', 'quy trình': 'process',
    'yêu cầu': 'require', 'nghiên cứu': 'research', 'phản hồi': 'respond', 'vai trò': 'role',
    'phần': 'section', 'ngành': 'sector', 'đáng kể': 'significant', 'tương tự': 'similar',
    'nguồn': 'source', 'cụ thể': 'specific', 'cấu trúc': 'structure', 'lý thuyết': 'theory', 'biến số': 'variable',
    'khủng hoảng': 'crisis', 'cuộc khủng hoảng': 'crisis', 'nguy cơ': 'crisis', 'biến cố': 'crisis',
    'quan trọng': 'important', 'cần thiết': 'necessary', 'có khả năng': 'possible', 'xác suất': 'probability',
    'giải pháp': 'solution', 'vấn đề': 'problem', 'thách thức': 'challenge', 'cơ hội': 'opportunity',
    'phát triển': 'develop', 'tăng trưởng': 'growth', 'giảm sút': 'decline', 'cải cách': 'reform',
    'chiến lược': 'strategy', 'kế hoạch': 'plan', 'mục tiêu': 'goal', 'đích đến': 'target',
    'thành công': 'success', 'thất bại': 'failure', 'rủi ro': 'risk', 'lợi ích': 'benefit',
    'hiệu quả': 'effective', 'hiệu suất': 'efficiency', 'tối ưu': 'optimize', 'cải tiến': 'improve',
    'đổi mới': 'innovate', 'sáng tạo': 'creative', 'tư duy': 'thinking', 'phân tích': 'analyze',
    'tổng hợp': 'synthesize', 'đánh giá': 'evaluate', 'so sánh': 'compare', 'phân biệt': 'distinguish',
    'giải thích': 'explain', 'mô tả': 'describe', 'tóm tắt': 'summarize', 'kết luận': 'conclude',
    'dẫn đến': 'lead to', 'gây ra': 'cause', 'kết quả': 'result', 'nguyên nhân': 'cause',
    'tác động': 'impact', 'ảnh hưởng': 'affect', 'thay đổi': 'change', 'biến đổi': 'transform',
    'thích nghi': 'adapt', 'phát huy': 'promote', 'hạn chế': 'limit', 'kiểm soát': 'control',
    'quản lý': 'manage', 'tổ chức': 'organize', 'hợp tác': 'cooperate', 'cạnh tranh': 'compete',
    'hỗ trợ': 'support', 'khuyến khích': 'encourage', 'thúc đẩy': 'promote', 'kích thích': 'stimulate',
    'đảm bảo': 'ensure', 'bảo vệ': 'protect', 'bảo toàn': 'preserve', 'duy trì': 'maintain',
    'tiếp tục': 'continue', 'kéo dài': 'prolong', 'ngắn gọn': 'brief', 'chi tiết': 'detailed',
    'rõ ràng': 'clear', 'mờ hồ': 'vague', 'chính xác': 'accurate', 'sai sót': 'error',
    'đúng đắn': 'correct', 'phù hợp': 'appropriate', 'thích hợp': 'suitable', 'có liên quan': 'relevant',
    'quan trọng': 'significant', 'trên hết': 'paramount', 'cốt lõi': 'core', 'căn bản': 'fundamental',
    'cơ bản': 'basic', 'nâng cao': 'advanced', 'phức tạp': 'complex', 'đơn giản': 'simple',
    'tương đối': 'relative', 'tuyệt đối': 'absolute', 'có thể': 'feasible', 'không thể': 'impossible'
};

// Reverse dict for EN -> VN
const EN_TO_VN = {};
for (const [vn, en] of Object.entries(VN_DICT)) {
    if (!EN_TO_VN[en]) EN_TO_VN[en] = [];
    EN_TO_VN[en].push(vn);
}

function detectLanguage(text) {
    const vnChars = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
    return vnChars.test(text) ? 'vi' : 'en';
}

function normalize(text) {
    return text.toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9\s]/g, '')
        .trim();
}

async function fetchWiktionary(word, lang = 'en') {
    const baseUrl = lang === 'vi' ? APIs.wiktionary_vi : APIs.wiktionary;
    try {
        const response = await fetch(`${baseUrl}${encodeURIComponent(word)}`);
        if (!response.ok) return null;
        const data = await response.json();
        const suggestions = [];
        if (data && data[word] && Array.isArray(data[word])) {
            for (const entry of data[word].slice(0, 3)) {
                if (entry.partOfSpeech && entry.definitions) {
                    for (const def of entry.definitions.slice(0, 2)) {
                        if (def.definition) {
                            suggestions.push({
                                word: word,
                                meaningEn: def.definition,
                                meaningVi: '',
                                partOfSpeech: entry.partOfSpeech,
                                example: def.examples?.[0] || '',
                                source: 'Wiktionary'
                            });
                        }
                    }
                }
            }
        }
        return suggestions;
    } catch (e) {
        console.warn('Wiktionary error:', e);
        return null;
    }
}

async function fetchFreeDict(word) {
    try {
        const response = await fetch(`${APIs.freeDict}${encodeURIComponent(word)}`);
        if (!response.ok) return null;
        const data = await response.json();
        const suggestions = [];
        if (Array.isArray(data)) {
            for (const entry of data.slice(0, 2)) {
                if (entry.meanings) {
                    for (const meaning of entry.meanings.slice(0, 2)) {
                        if (meaning.definitions) {
                            for (const def of meaning.definitions.slice(0, 2)) {
                                suggestions.push({
                                    word: entry.word,
                                    meaningEn: def.definition,
                                    meaningVi: '',
                                    partOfSpeech: meaning.partOfSpeech,
                                    example: def.example || '',
                                    source: 'FreeDict'
                                });
                            }
                        }
                    }
                }
            }
        }
        return suggestions;
    } catch (e) {
        console.warn('FreeDict error:', e);
        return null;
    }
}

function fetchLocalVN(query) {
    const lowerQuery = normalize(query);
    const results = [];
    for (const [vn, en] of Object.entries(VN_DICT)) {
        const normVN = normalize(vn);
        const normEN = normalize(en);
        if (normVN.includes(lowerQuery) || normEN.includes(lowerQuery)) {
            results.push({
                word: en,
                meaningEn: en,
                meaningVi: vn,
                partOfSpeech: '',
                example: '',
                source: 'VN-Dict'
            });
            if (results.length >= 10) break;
        }
    }
    return results;
}

function fetchLocalEN(query) {
    const lowerQuery = query.toLowerCase();
    const results = [];
    // Ưu tiên tra VN-Dict (EN -> VN)
    if (EN_TO_VN[lowerQuery]) {
        for (const vn of EN_TO_VN[lowerQuery].slice(0, 3)) {
            results.push({
                word: lowerQuery,
                meaningEn: lowerQuery,
                meaningVi: vn,
                partOfSpeech: '',
                example: '',
                source: 'VN-Dict'
            });
        }
    }
    // AWL words
    for (const awlWord of AWL_SUBLIST_1) {
        if (awlWord.startsWith(lowerQuery) || awlWord.includes(lowerQuery)) {
            if (!EN_TO_VN[awlWord]) { // chưa có nghĩa VN
                results.push({ word: awlWord, meaningEn: awlWord, meaningVi: '', isAWL: true });
            }
        }
    }
    return results.slice(0, 8);
}

export async function fetchAllSuggestions(query) {
    const lang = detectLanguage(query);
    const allSuggestions = [];

    if (lang === 'vi') {
        const localResults = fetchLocalVN(query);
        allSuggestions.push(...localResults);
        const wikiResults = await fetchWiktionary(query, 'vi');
        if (wikiResults) {
            for (const w of wikiResults) {
                const vnMeanings = EN_TO_VN[w.word.toLowerCase()];
                if (vnMeanings) {
                    allSuggestions.push({ ...w, meaningVi: vnMeanings[0] });
                } else {
                    allSuggestions.push(w);
                }
            }
        }
    } else {
        const localResults = fetchLocalEN(query);
        allSuggestions.push(...localResults);
        const wikiResults = await fetchWiktionary(query);
        if (wikiResults) {
            for (const w of wikiResults) {
                const vnMeanings = EN_TO_VN[w.word.toLowerCase()];
                if (vnMeanings) {
                    allSuggestions.push({ ...w, meaningVi: vnMeanings[0] });
                } else {
                    allSuggestions.push(w);
                }
            }
        }
        const freeDictResults = await fetchFreeDict(query);
        if (freeDictResults) {
            for (const w of freeDictResults) {
                const vnMeanings = EN_TO_VN[w.word.toLowerCase()];
                if (vnMeanings) {
                    allSuggestions.push({ ...w, meaningVi: vnMeanings[0] });
                } else {
                    allSuggestions.push(w);
                }
            }
        }
    }

    // Deduplicate
    const seen = new Set();
    const unique = [];
    for (const s of allSuggestions) {
        const key = `${s.word}|${s.meaningEn}|${s.meaningVi}`;
        if (!seen.has(key)) {
            seen.add(key);
            unique.push(s);
        }
    }

    // Sort: exact match first, then VN-Dict source, then AWL, then alphabetical
    unique.sort((a, b) => {
        const aExact = a.word.toLowerCase() === query.toLowerCase();
        const bExact = b.word.toLowerCase() === query.toLowerCase();
        if (aExact && !bExact) return -1;
        if (!aExact && bExact) return 1;
        const aVN = a.source === 'VN-Dict';
        const bVN = b.source === 'VN-Dict';
        if (aVN && !bVN) return -1;
        if (!aVN && bVN) return 1;
        if (a.isAWL && !b.isAWL) return -1;
        if (!a.isAWL && b.isAWL) return 1;
        return a.word.localeCompare(b.word);
    });

    // Enrich with Vietnamese translations for entries missing it
    const limited = unique.slice(0, 10);
    return await enrichWithVietnamese(limited);
}

// Translation function using MyMemory API
async function translateToVietnamese(text) {
    if (!text) return '';
    try {
        const response = await fetch(`${APIs.translate}?q=${encodeURIComponent(text)}&langpair=en|vi`);
        if (!response.ok) return '';
        const data = await response.json();
        if (data.responseData && data.responseData.translatedText) {
            return data.responseData.translatedText;
        }
    } catch (e) {
        console.warn('Translation error:', e);
    }
    return '';
}

// Add Vietnamese meaning to suggestions that don't have it
async function enrichWithVietnamese(suggestions) {
    const enriched = [];
    for (const s of suggestions) {
        if (s.meaningVi && s.meaningVi.trim()) {
            enriched.push(s);
            continue;
        }
        // Try to translate English meaning to Vietnamese
        const translated = await translateToVietnamese(s.meaningEn || s.word);
        if (translated) {
            enriched.push({ ...s, meaningVi: translated });
        } else {
            enriched.push(s);
        }
        // Small delay to avoid rate limiting
        await new Promise(r => setTimeout(r, 50));
    }
    return enriched;
}

export { detectLanguage, normalize, translateToVietnamese, enrichWithVietnamese };