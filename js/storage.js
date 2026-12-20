/* Lưu trữ Local-first an toàn cho học sinh lớp 3 (không cần backend, không lộ dữ liệu) */
const GSN_STORAGE_KEY = 'giasunhi_l3_state_v1';

const GSN_DEFAULT_STATE = {
  version: 2,
  grade: 3,
  childName: 'Bé Yêu',
  selectedBook: 'kntt', // 'kntt' | 'ctst' | 'cd'
  sessionMinutes: 15,
  speechRate: 0.94,
  voiceGender: 'auto',
  parentPin: '1234',
  showSupplementary: true,
  sfxEnabled: true,
  stars: 0,
  streakDays: 0,
  totalMinutesLearned: 0,
  lastStudyDate: null,
  completedLessons: {}, // { lessonId: { score, total, attempts, lastAt } }
  skillMastery: {}, // { skillKey: { correct, wrong, level, nextReviewAt } }
  history: [], // [{ at, type, title, detail }]
  chatLog: [], // [{ role, text, at }]
  gardenItems: 0,
  expChecks: {},
  gdtcDone: {},
  artGallery: [],
  petId: "dog",
  petHearts: 0,
  solvedCases: {},
  readStories: {}
};

function gsnCloneDefault() {
  return JSON.parse(JSON.stringify(GSN_DEFAULT_STATE));
}

window.GSNStorage = {
  load() {
    try {
      const raw = localStorage.getItem(GSN_STORAGE_KEY);
      if (!raw) return gsnCloneDefault();
      const parsed = JSON.parse(raw);
      return { ...gsnCloneDefault(), ...parsed };
    } catch (err) {
      return gsnCloneDefault();
    }
  },

  save(state) {
    try {
      localStorage.setItem(GSN_STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      return false;
    }
  },

  exportJson(state) {
    const payload = {
      app: 'Gia Su Nhi - The Gioi Tri Thuc (Lop 3)',
      grade: 3,
      exportedAt: new Date().toISOString(),
      data: state
    };
    return JSON.stringify(payload, null, 2);
  },

  importJson(jsonText) {
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (e) {
      throw new Error('File sao lưu bị lỗi hoặc không đúng định dạng JSON.');
    }
    const data = parsed && parsed.data ? parsed.data : parsed;
    const validBooks = ['kntt', 'ctst', 'cd'];
    if (!data || typeof data !== 'object' || !validBooks.includes(data.selectedBook)) {
      throw new Error('File sao lưu không đúng định dạng hoặc mã bộ sách không hợp lệ.');
    }
    const safeMinutes = Math.min(30, Math.max(5, Number(data.sessionMinutes) || 15));
    const safeRate = Math.min(1.3, Math.max(0.7, Number(data.speechRate) || 0.94));
    const cleanName = String(data.childName || 'Bé Yêu').replace(/[<>]/g, '').trim().slice(0, 40) || 'Bé Yêu';
    const merged = {
      ...gsnCloneDefault(),
      ...data,
      childName: cleanName,
      grade: 3,
      sessionMinutes: safeMinutes,
      speechRate: safeRate,
      stars: Math.max(0, Number(data.stars) || 0),
      parentPin: /^\d{4,6}$/.test(String(data.parentPin || '')) ? String(data.parentPin) : '1234',
      sfxEnabled: typeof data.sfxEnabled === 'boolean' ? data.sfxEnabled : true
    };
    this.save(merged);
    return merged;
  },

  reset() {
    const fresh = gsnCloneDefault();
    this.save(fresh);
    return fresh;
  }
};
