/* Ứng dụng chính GIA SƯ NHÍ – THẾ GIỚI TRI THỨC (Giai đoạn 1) */
(function () {
  const esc = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const app = {
    state: window.GSNStorage.load(),
    currentView: 'home',
    selectedSubject: 'toan',
    activeLesson: null,
    lessonStep: 0, // 0: Giới thiệu, 1: Kiến thức & Ví dụ, 2: Tương tác, 3: Kiểm tra hiểu, 4: Kết quả
    quizIdx: 0,
    quizAttempts: 0,
    quizQuestionLocked: false,
    inRetest: false,
    lessonCorrect: 0,
    lessonTotal: 0,
    interactiveDone: false,
    parentUnlocked: false,
    timerId: null,
    timerSecondsLeft: 0,
    timerRunning: false,
    artColor: "#2589ff",
    artSize: 6,
    artErasing: false,
    audioCtx: null,
    gdtcTimerId: null,
    waterTemp: 25,
    colorMixA: "red",
    colorMixB: "yellow",
    familyIdx: 0,
    familyTurn: "kid",
    familyKidScore: 0,
    familyParentScore: 0,
    randQuiz: [],
    randIdx: 0,
    randScore: 0,
    randLocked: false,

    init() {
      this.timerSecondsLeft = (this.state.sessionMinutes || 15) * 60;
      this.bindEvents();
      this.renderAll();
    },

    save() {
      window.GSNStorage.save(this.state);
    },

    toast(msg) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(this._toastT);
      this._toastT = setTimeout(() => el.classList.remove('show'), 2800);
    },

    addHistory(type, title, detail) {
      this.state.history.unshift({
        at: new Date().toLocaleString('vi-VN'),
        type,
        title,
        detail
      });
      this.state.history = this.state.history.slice(0, 60);
    },

    getMasteryLabel(level) {
      if (level === 'mastered') return { text: 'Đã thành thạo', cls: 'pill-mint' };
      if (level === 'progress') return { text: 'Đang tiến bộ', cls: 'pill-blue' };
      if (level === 'learning') return { text: 'Đang học', cls: 'pill-sun' };
      return { text: 'Chưa biết', cls: 'pill-coral' };
    },

    updateSkill(skillKey, isCorrect) {
      const cur = this.state.skillMastery[skillKey] || { correct: 0, wrong: 0, level: 'learning', nextReviewAt: null };
      if (isCorrect) cur.correct += 1;
      else cur.wrong += 1;
      const ratio = cur.correct / Math.max(1, cur.correct + cur.wrong);
      if (cur.correct >= 2 && ratio >= 0.8) cur.level = 'mastered';
      else if (cur.correct >= 1 && ratio >= 0.5) cur.level = 'progress';
      else cur.level = 'learning';
      const daysAhead = cur.level === 'mastered' ? 5 : cur.level === 'progress' ? 2 : 1;
      cur.nextReviewAt = new Date(Date.now() + daysAhead * 86400000).toLocaleDateString('vi-VN');
      this.state.skillMastery[skillKey] = cur;
    },

    setView(view) {
      this.playSfx('boop');
      this.currentView = view;
      document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.renderAll();
    },

    bindEvents() {
      // Bottom/Top nav
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => this.setView(btn.dataset.view));
      });

      // Delegated clicks for dynamic UI
      document.body.addEventListener('click', (e) => {
        const t = e.target.closest('[data-action]');
        if (!t) return;
        const action = t.dataset.action;

        if (action === 'go-view') {
          this.setView(t.dataset.target);
        } else if (action === 'open-subject') {
          this.selectedSubject = t.dataset.subject;
          this.activeLesson = null;
          this.setView('learn');
        } else if (action === 'select-book') {
          this.state.selectedBook = t.dataset.book;
          this.activeLesson = null;
          this.save();
          this.toast(`Đã chọn bộ sách: ${window.GSNCurriculum.textbooks[t.dataset.book].short}`);
          this.renderAll();
        } else if (action === 'open-lesson') {
          this.openLesson(t.dataset.id);
        } else if (action === 'back-lessons') {
          this.activeLesson = null;
          window.GSNAITutor.stopSpeak();
          this.renderLearn();
        } else if (action === 'lesson-step') {
          this.lessonStep = Number(t.dataset.step);
          this.renderLearn();
        } else if (action === 'interactive-opt') {
          this.handleInteractive(t.dataset.val, t);
        } else if (action === 'quiz-opt') {
          this.handleQuizOption(t.dataset.val);
        } else if (action === 'next-quiz') {
          this.nextQuiz();
        } else if (action === 'speak-text') {
          const lang = t.dataset.lang || 'vi-VN';
          let ok = false;
          if (lang === 'en-US' && 'speechSynthesis' in window) {
            try {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(t.dataset.text);
              u.lang = 'en-US';
              u.rate = 0.88;
              window.speechSynthesis.speak(u);
              ok = true;
            } catch (err) { ok = false; }
          } else {
            ok = window.GSNAITutor.speak(t.dataset.text, this.state.speechRate, this.state.voiceGender);
          }
          if (!ok) this.toast('Thiết bị này chưa hỗ trợ đọc giọng nói tự động.');
        } else if (action === 'stop-speak') {
          window.GSNAITutor.stopSpeak();
        } else if (action === 'toggle-timer') {
          this.toggleTimer();
        } else if (action === 'reset-timer') {
          this.resetTimer();
        } else if (action === 'chat-quick') {
          const input = document.getElementById('chat-input');
          if (input) {
            input.value = t.dataset.prompt;
            this.sendChat();
          }
        } else if (action === 'mic-listen') {
          this.startVoiceInput();
        } else if (action === 'send-chat') {
          this.sendChat();
        } else if (action === 'unlock-parent') {
          this.unlockParent();
        } else if (action === 'lock-parent') {
          this.parentUnlocked = false;
          this.renderParent();
        } else if (action === 'export-backup') {
          this.exportBackup();
        } else if (action === 'trigger-import') {
          document.getElementById('import-file-input')?.click();
        } else if (action === 'open-reset-modal') {
          document.getElementById('reset-modal')?.classList.add('show');
        } else if (action === 'close-reset-modal') {
          document.getElementById('reset-modal')?.classList.remove('show');
        } else if (action === 'confirm-reset') {
          this.state = window.GSNStorage.reset();
          this.activeLesson = null;
          this.parentUnlocked = false;
          document.getElementById('reset-modal')?.classList.remove('show');
          this.toast('Đã đặt lại dữ liệu về trạng thái ban đầu.');
          this.renderAll();
        } else if (action === 'save-parent-settings') {
          this.saveParentSettings();
        } else if (action === 'play-note') {
          this.playTone(Number(t.dataset.freq));
          t.classList.add('pressed');
          setTimeout(() => t.classList.remove('pressed'), 160);
        } else if (action === 'play-melody') {
          this.playMiniMelody();
        } else if (action === 'art-color') {
          this.artColor = t.dataset.color;
          this.artErasing = false;
          document.querySelectorAll('.color-swatch').forEach(sw => sw.classList.toggle('active', sw.dataset.color === this.artColor));
        } else if (action === 'art-eraser') {
          this.artErasing = !this.artErasing;
          this.toast(this.artErasing ? 'Đang bật cục tẩy!' : 'Đang dùng bút vẽ!');
        } else if (action === 'art-clear') {
          this.clearArtCanvas();
        } else if (action === 'art-save') {
          this.saveArtDrawing();
        } else if (action === 'art-delete') {
          const idx = Number(t.dataset.idx);
          this.state.artGallery.splice(idx, 1);
          this.save();
          this.renderLearn();
        } else if (action === 'toggle-exp') {
          const id = t.dataset.id;
          if (this.state.expChecks[id]) {
            delete this.state.expChecks[id];
          } else {
            this.state.expChecks[id] = new Date().toLocaleDateString('vi-VN');
            this.state.stars += 2;
            this.state.gardenItems += 1;
            this.toast('Tuyệt vời! Bé tự giác hoàn thành nhiệm vụ +2 ⭐');
          }
          this.save();
          this.renderTopbar();
          this.renderLearn();
        } else if (action === 'start-gdtc') {
          this.runGdtcTimer(t.dataset.id, Number(t.dataset.sec));
        } else if (action === 'select-pet') {
          this.state.petId = t.dataset.pet;
          this.save();
          this.renderProgress();
        } else if (action === 'pet-pat') {
          this.state.petHearts += 1;
          this.save();
          this.toast('Thú cưng vui lắm! ❤️');
          this.renderProgress();
        } else if (action === 'solve-case') {
          const cid = t.dataset.cid;
          const val = t.dataset.val;
          const found = (window.GSNWorldP3?.detectiveCases || []).find(c => c.id === cid);
          const box = document.getElementById(`case-fb-${cid}`);
          if (found && box) {
            if (val === found.answer) {
              const isFirstDet = !this.state.solvedCases[cid];
              if (isFirstDet) {
                this.state.solvedCases[cid] = true;
                this.state.stars += 3;
                this.state.gardenItems += 1;
                this.save();
                this.renderTopbar();
              }
              box.className = 'feedback-box ok';
              this.playSfx('win'); this.spawnConfetti(26);
              box.innerHTML = `<strong>🕵️ Phá án thành công!${isFirstDet ? ' (+3 ⭐)' : ' (đã nhận sao)'}</strong><br>${esc(found.explain)}`;
            } else {
              box.className = 'feedback-box warn';
              this.playSfx('soft');
              box.innerHTML = 'Manh mối này chưa khớp lắm, thám tử thử tính lại nhé!';
            }
          }
        } else if (action === 'family-answer') {
          const q = window.GSNWorldP3.familyQuiz[this.familyIdx];
          if (t.dataset.val === q.answer) {
            if (this.familyTurn === 'kid') this.familyKidScore += 1;
            else this.familyParentScore += 1;
            this.playSfx('ting'); this.spawnConfetti(14);
            this.toast('🎉 Chính xác! Cả nhà vỗ tay nào!');
          } else {
            this.playSfx('soft');
            this.toast(`Đáp án đúng là: ${q.answer}`);
          }
          this.familyTurn = this.familyTurn === 'kid' ? 'parent' : 'kid';
          this.familyIdx = (this.familyIdx + 1) % window.GSNWorldP3.familyQuiz.length;
          this.renderLearn();
        } else if (action === 'family-reset') {
          this.familyIdx = 0;
          this.familyTurn = 'kid';
          this.familyKidScore = 0;
          this.familyParentScore = 0;
          this.renderLearn();
        } else if (action === 'mix-color') {
          const slot = t.dataset.slot;
          if (slot === 'a') this.colorMixA = t.dataset.val;
          else this.colorMixB = t.dataset.val;
          this.renderLearn();
        } else if (action === 'story-answer') {
          const sid = t.dataset.sid;
          const stObj = (window.GSNLibrary || []).find(x => x.id === sid);
          const box = document.getElementById(`story-fb-${sid}`);
          if (stObj && box) {
            if (t.dataset.val === stObj.answer) {
              const isFirstStory = !this.state.readStories[sid];
              if (isFirstStory) {
                this.state.readStories[sid] = true;
                this.state.stars += 2;
                this.state.gardenItems += 1;
                this.save();
                this.renderTopbar();
              }
              box.className = 'feedback-box ok';
              this.playSfx('ting'); this.spawnConfetti(18);
              box.innerHTML = `<strong>🌟 Đọc hiểu rất tốt!${isFirstStory ? ' (+2 ⭐)' : ' (đã nhận sao)'}</strong>`;
            } else {
              box.className = 'feedback-box warn';
              this.playSfx('soft');
              box.innerHTML = 'Con đọc lại câu chuyện thật chậm rồi chọn lại nhé!';
            }
          }
        } else if (action === 'gen-rand-quiz') {
          this.generateRandomQuiz(t.dataset.mode || this.randMode || 'lessons');
          this.renderLearn();
        } else if (action === 'rand-answer') {
          if (this.randLocked) return;
          const curQ = this.randQuiz[this.randIdx];
          if (!curQ) return;
          this.randLocked = true;
          const box = document.getElementById('rand-fb');
          if (t.dataset.val === curQ.answer) {
            this.randScore += 1;
            this.state.stars += 1;
            this.playSfx('ting'); this.spawnConfetti(18);
            this.save();
            this.renderTopbar();
            if (box) {
              box.className = 'feedback-box ok';
              box.innerHTML = `<strong>✅ Chính xác! (+1 ⭐)</strong><br>${curQ.nguon ? '<em>Giải thích biên soạn:</em> ' : ''}${esc(curQ.explain || '')}<div class="mt-2"><button class="btn btn-mint btn-sm" data-action="rand-next">${this.randIdx + 1 < this.randQuiz.length ? 'Câu tiếp theo →' : 'Hoàn thành đề'}</button></div>`;
            }
          } else {
            this.playSfx('soft');
            if (box) {
              box.className = 'feedback-box warn';
              box.innerHTML = `<strong>Chưa đúng rồi! Đáp án đúng: ${esc(curQ.answer)}</strong><br>${esc(curQ.explain || '')}<div class="mt-2"><button class="btn btn-primary btn-sm" data-action="rand-next">${this.randIdx + 1 < this.randQuiz.length ? 'Câu tiếp theo →' : 'Xem điểm'}</button></div>`;
            }
          }
        } else if (action === 'rand-next') {
          this.randIdx += 1;
          this.randLocked = false;
          this.renderLearn();
        } else if (action === 'rand-reveal') {
          const curQ = this.randQuiz[this.randIdx];
          const box = document.getElementById('rand-fb');
          if (curQ && box) {
            this.playSfx('boop');
            box.className = 'feedback-box ok';
            box.innerHTML = `
              <div><strong>📘 Đáp án gốc:</strong> ${esc(curQ.answerDisplay || curQ.answer)}</div>
              <p class="mt-1 mb-2"><strong>Giải thích biên soạn:</strong> ${esc(curQ.explain || '')}</p>
              <div class="actions-row" style="flex-wrap:wrap;gap:8px;">
                <button class="btn btn-mint btn-sm" data-action="rand-self-mark" data-ok="1">✅ Con làm đúng rồi (+1 ⭐)</button>
                <button class="btn btn-outline btn-sm" data-action="rand-self-mark" data-ok="0">💡 Con cần xem lại</button>
              </div>`;
          }
        } else if (action === 'rand-self-mark') {
          if (this.randLocked) return;
          this.randLocked = true;
          const ok = t.dataset.ok === '1';
          if (ok) {
            this.randScore += 1;
            this.state.stars += 1;
            this.playSfx('ting'); this.spawnConfetti(16);
            this.save();
            this.renderTopbar();
          } else {
            this.playSfx('soft');
          }
          this.randIdx += 1;
          this.randLocked = false;
          this.renderLearn();
        } else if (action === 'toggle-sfx') {
          this.state.sfxEnabled = !(this.state.sfxEnabled !== false);
          this.save();
          this.renderTopbar();
          if (this.state.sfxEnabled) this.playSfx('ting');
          this.toast(this.state.sfxEnabled ? '🔔 Đã bật âm thanh hiệu ứng vui!' : '🔕 Đã tắt âm thanh hiệu ứng.');
        } else if (action === 'roadmap-zone') {
          this.toast(`Khu vực "${t.dataset.name}" sẽ mở ở Giai đoạn ${t.dataset.phase}!`);
        }
      });

      document.body.addEventListener('keydown', (e) => {
        if (e.target && e.target.id === 'chat-input' && e.key === 'Enter') {
          this.sendChat();
        }
        if (e.target && e.target.id === 'parent-pin-input' && e.key === 'Enter') {
          this.unlockParent();
        }
      });

      document.body.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'steam-temp-slider') {
          this.waterTemp = Number(e.target.value);
          this.updateSteamWaterReadout();
        }
      });

      document.body.addEventListener('change', (e) => {
        if (!e.target || e.target.id !== 'import-file-input') return;
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            this.state = window.GSNStorage.importJson(String(reader.result));
            this.toast('Khôi phục dữ liệu thành công!');
            this.renderAll();
          } catch (err) {
            this.toast(err.message || 'Không đọc được file sao lưu.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });
    },

    toggleTimer() {
      if (this.timerRunning) {
        clearInterval(this.timerId);
        this.timerRunning = false;
        this.renderTopbar();
        this.renderHome();
        return;
      }
      this.timerRunning = true;
      this.timerId = setInterval(() => {
        if (this.timerSecondsLeft > 0) {
          this.timerSecondsLeft -= 1;
          if (this.timerSecondsLeft % 60 === 0) {
            this.state.totalMinutesLearned += 1;
            this.save();
          }
          const tEl = document.getElementById('session-timer-display');
          if (tEl) tEl.textContent = this.formatTime(this.timerSecondsLeft);
        } else {
          clearInterval(this.timerId);
          this.timerRunning = false;
          this.toast('Đã hết phiên học! Bé nghỉ uống nước và thư giãn mắt nhé 🌿');
          window.GSNAITutor.speak('Hết giờ học rồi! Con nghỉ uống nước và thư giãn mắt nhé!', this.state.speechRate);
          this.renderHome();
        }
      }, 1000);
      this.renderHome();
    },

    resetTimer() {
      clearInterval(this.timerId);
      this.timerRunning = false;
      this.timerSecondsLeft = (this.state.sessionMinutes || 15) * 60;
      this.renderHome();
    },

    formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    },

    getLessonsFor(bookId, subjectId) {
      if (subjectId === 'toan' || subjectId === 'tieng-viet') {
        return window.GSNTextbooks?.[bookId]?.[subjectId] || [];
      }
      return window.GSNSubjectsP2?.lessons?.[subjectId] || [];
    },
    getAllAvailableLessons() {
      const b = this.state.selectedBook;
      const p2 = window.GSNSubjectsP2?.lessons || {};
      return [
        ...this.getLessonsFor(b, 'toan'),
        ...this.getLessonsFor(b, 'tieng-viet'),
        ...(p2['tieng-anh'] || []),
        ...(p2['tin-cong-nghe'] || []),
        ...(p2['dao-duc'] || []),
        ...(p2['tnxh'] || [])
      ];
    },

    openLesson(lessonId) {
      const list = this.getAllAvailableLessons();
      const found = list.find(l => l.id === lessonId);
      if (!found) return;
      this.activeLesson = found;
      this.selectedSubject = found.subject;
      this.lessonStep = 0;
      this.quizIdx = 0;
      this.quizAttempts = 0;
      this.quizQuestionLocked = false;
      this.inRetest = false;
      this.lessonCorrect = 0;
      this.lessonTotal = found.quiz.length;
      this.interactiveDone = false;
      this.currentView = 'learn';
      document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-learn'));
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === 'learn'));
      this.renderLearn();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    handleInteractive(val, btnEl) {
      const inter = this.activeLesson?.interactive;
      const box = document.getElementById('interactive-feedback');
      if (!inter || !box) return;
      document.querySelectorAll('[data-action="interactive-opt"]').forEach(b => b.classList.remove('correct', 'wrong'));
      if (val === inter.answer) {
        btnEl.classList.add('correct');
        this.interactiveDone = true;
        box.className = 'feedback-box ok';
        this.playSfx('ting'); this.spawnConfetti(14);
        box.innerHTML = `<strong>Giỏi lắm!</strong> Đúng là <strong>${esc(inter.answer)}</strong>. Con đã sẵn sàng sang bước Kiểm tra hiểu bài rồi!`;
        window.GSNAITutor.speak(`Giỏi lắm! Đúng là ${inter.answer}`, this.state.speechRate);
      } else {
        btnEl.classList.add('wrong');
        box.className = 'feedback-box warn';
        this.playSfx('soft');
        box.innerHTML = `<strong>Chưa đúng lắm nè, mình thử lại nhé!</strong> Gợi ý: ${esc(inter.hint)}`;
      }
    },

    handleQuizOption(val) {
      const qObj = this.activeLesson?.quiz?.[this.quizIdx];
      const box = document.getElementById('quiz-feedback');
      if (!qObj || !box) return;
      const target = this.inRetest ? qObj.retest : qObj;

      if (this.quizQuestionLocked) return;
      if (val === target.answer) {
        this.quizQuestionLocked = true;
        const gainedStars = this.quizAttempts === 0 ? 3 : this.quizAttempts === 1 ? 2 : 1;
        this.state.stars += gainedStars;
        this.state.gardenItems += 1;
        if (!this.inRetest) this.lessonCorrect += 1;
        this.updateSkill(this.activeLesson.skillKey, this.quizAttempts <= 1);
        this.save();
        this.renderTopbar();

        this.playSfx('ting'); this.spawnConfetti(22);
        const nextBtnText = this.quizIdx + 1 < this.activeLesson.quiz.length ? 'Câu tiếp theo →' : 'Xem kết quả bài học 🏆';
        box.className = 'feedback-box ok';
        box.innerHTML = `
          <div><strong>🎉 Chính xác rồi! Con nhận được +${gainedStars} ⭐</strong></div>
          <p class="mt-1 mb-0"><strong>Vì sao đúng:</strong> ${esc(target.explain)}</p>
          <div class="mt-2">
            <button class="btn btn-mint btn-sm" data-action="next-quiz">${nextBtnText}</button>
          </div>`;
        window.GSNAITutor.speak(`Chính xác! ${target.explain}`, this.state.speechRate);
      } else {
        this.quizAttempts += 1;
        this.updateSkill(this.activeLesson.skillKey, false);
        this.save();

        if (!this.inRetest && this.quizAttempts >= 4 && qObj.retest) {
          this.inRetest = true;
          this.quizAttempts = 0;
          this.renderLearn();
          this.toast('Cú Bông đã giải thích kỹ rồi, con thử câu tương tự nhé!');
          return;
        }
        const hint = window.GSNAITutor.getWrongHint(qObj.hints, this.quizAttempts);
        this.playSfx('soft');
        box.className = 'feedback-box warn';
        box.innerHTML = `
          <div><strong>${esc(hint.label)}</strong></div>
          <p class="mt-1 mb-0">${esc(hint.message)}</p>
          <p class="small muted mt-1 mb-0">Cú Bông chưa đọc đáp án vội đâu — con suy nghĩ và chọn lại nhé!</p>`;
        window.GSNAITutor.speak(hint.message, this.state.speechRate);
      }
    },

    nextQuiz() {
      if (!this.activeLesson) return;
      if (this.quizIdx + 1 < this.activeLesson.quiz.length) {
        this.quizIdx += 1;
        this.quizAttempts = 0;
        this.quizQuestionLocked = false;
        this.inRetest = false;
        this.renderLearn();
      } else {
        this.state.completedLessons[this.activeLesson.id] = {
          score: this.lessonCorrect,
          total: this.lessonTotal,
          attempts: (this.state.completedLessons[this.activeLesson.id]?.attempts || 0) + 1,
          lastAt: new Date().toLocaleDateString('vi-VN')
        };
        this.addHistory('lesson', this.activeLesson.title, `Đạt ${this.lessonCorrect}/${this.lessonTotal} câu đúng`);
        this.state.lastStudyDate = new Date().toLocaleDateString('vi-VN');
        this.save();
        this.lessonStep = 4;
        this.playSfx('win'); this.spawnConfetti(32);
        this.renderLearn();
        this.renderTopbar();
      }
    },

    sendChat() {
      const input = document.getElementById('chat-input');
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      this.state.chatLog.push({ role: 'user', text, at: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) });
      const reply = window.GSNAITutor.reply(text, { childName: this.state.childName });
      this.state.chatLog.push({ role: 'ai', text: reply, at: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) });
      this.state.chatLog = this.state.chatLog.slice(-40);
      this.save();
      this.renderTutor();
      window.GSNAITutor.speak(reply, this.state.speechRate, this.state.voiceGender);
    },

    startVoiceInput() {
      if (!window.GSNAITutor.canListen()) {
        this.toast('Trình duyệt chưa hỗ trợ micro tiếng Việt. Con gõ chữ nhé!');
        return;
      }
      this.toast('🎤 Đang nghe con nói…');
      window.GSNAITutor.listen(
        (transcript) => {
          const input = document.getElementById('chat-input');
          if (input) {
            input.value = transcript;
            this.sendChat();
          }
        },
        (errMsg) => this.toast(errMsg)
      );
    },

    unlockParent() {
      const val = document.getElementById('parent-pin-input')?.value || '';
      if (val === this.state.parentPin) {
        this.parentUnlocked = true;
        this.renderParent();
      } else {
        this.toast(this.state.parentPin === '1234' ? 'Mã PIN chưa đúng (mặc định: 1234).' : 'Mã PIN chưa đúng. Phụ huynh vui lòng nhập lại nhé.');
      }
    },

    saveParentSettings() {
      const name = document.getElementById('setting-child-name')?.value.trim();
      const book = document.getElementById('setting-book')?.value;
      const mins = Number(document.getElementById('setting-minutes')?.value);
      const rate = Number(document.getElementById('setting-rate')?.value);
      const newPin = document.getElementById('setting-pin')?.value.trim();
      const supp = Boolean(document.getElementById('setting-supp')?.checked);

      if (name) this.state.childName = name;
      if (book && window.GSNCurriculum.textbooks[book]) this.state.selectedBook = book;
      if (mins >= 5 && mins <= 30) {
        this.state.sessionMinutes = mins;
        this.timerSecondsLeft = mins * 60;
      }
      if (rate >= 0.7 && rate <= 1.3) this.state.speechRate = rate;
      if (newPin && /^\d{4,6}$/.test(newPin)) this.state.parentPin = newPin;
      this.state.showSupplementary = supp;
      this.save();
      this.toast('Đã lưu cài đặt của phụ huynh!');
      this.renderAll();
    },




    generateRandomQuiz(mode) {
      if (mode) this.randMode = mode;
      const activeMode = this.randMode || 'lessons';
      const pool = [];
      if (activeMode === 'dot2') {
        (window.GSNQuizBankDot2 || []).forEach(q => {
          const isMcq = q.dang_goc === 'trac_nghiem_goc' && q.lua_chon_goc;
          const opts = isMcq
            ? Object.entries(q.lua_chon_goc).map(([k, v]) => `${k}. ${v}`)
            : [];
          const ansText = isMcq
            ? `${q.dap_an}. ${q.lua_chon_goc[q.dap_an]}`
            : q.dap_an;
          pool.push({
            id: q.id,
            kind: isMcq ? 'mcq' : 'open',
            source: `${q.id} • Lớp gốc ${q.lop_goc}`,
            q: q.cau_hoi,
            options: opts,
            answer: ansText,
            answerDisplay: q.dap_an_noi_dung || q.dap_an,
            explain: q.giai_thich_bien_soan,
            nguon: q.nguon,
            urlNguon: q.url_nguon,
            ghiChuNguon: q.ghi_chu_nguon || ''
          });
        });
        // Keep curated order or shuffle lightly for 5-question practice? Use all 20 shuffled.
      } else {
        this.getAllAvailableLessons().forEach(l => {
          (l.quiz || []).forEach(q => {
            pool.push({ kind: 'mcq', source: l.theme || l.subject, q: q.q, options: q.options, answer: q.answer, explain: q.explain });
          });
        });
      }
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      this.randQuiz = activeMode === 'dot2' ? pool.slice(0, 5) : pool.slice(0, 5);
      this.randIdx = 0;
      this.randScore = 0;
      this.randLocked = false;
    },

    updateSteamWaterReadout() {
      const box = document.getElementById('steam-water-box');
      if (!box) return;
      const t = this.waterTemp;
      let icon = '💧', label = 'Thể lỏng (Nước mát)', note = 'Ở nhiệt độ phòng, nước chảy tự do và không có hình dạng cố định.';
      if (t <= 0) {
        icon = '🧊'; label = 'Thể rắn (Đóng băng)'; note = 'Tại 0°C, nước đông thành đá cứng!';
      } else if (t >= 100) {
        icon = '💨'; label = 'Thể khí (Nước sôi bay hơi)'; note = 'Tại 100°C, nước sôi mạnh và hóa thành hơi nước!';
      }
      box.innerHTML = `<div style="font-size:2.4rem;">${icon}</div><strong>${t}°C — ${label}</strong><div class="small muted mt-1">${note}</div>`;
    },


    playSfx(kind) {
      if (this.state.sfxEnabled === false) return;
      try {
        if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const ctx = this.audioCtx;
        const now = ctx.currentTime;
        const tone = (freq, start, dur, type = 'sine', vol = 0.14) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(vol, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + dur);
        };
        if (kind === 'boop') tone(440, now, 0.08, 'triangle', 0.08);
        else if (kind === 'soft') tone(280, now, 0.14, 'sine', 0.09);
        else if (kind === 'ting') {
          tone(587.33, now, 0.16, 'triangle', 0.14);
          tone(880, now + 0.09, 0.24, 'triangle', 0.14);
        } else if (kind === 'win') {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, now + i * 0.09, 0.28, 'triangle', 0.14));
        }
      } catch (err) {}
    },

    spawnConfetti(count = 18) {
      const layer = document.getElementById('confetti-layer');
      if (!layer) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const icons = ['⭐', '✨', '🎉', '💜', '💖', '🌟', '🍬'];
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'confetti-bit';
        el.textContent = icons[i % icons.length];
        el.style.left = `${Math.random() * 96 + 2}%`;
        el.style.animationDelay = `${Math.random() * 0.22}s`;
        el.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);
        layer.appendChild(el);
        setTimeout(() => el.remove(), 1700);
      }
    },

    playTone(freq) {
      try {
        if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const ctx = this.audioCtx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.24, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      } catch (err) {
        this.toast('Không phát được âm thanh trên thiết bị này.');
      }
    },

    playMiniMelody() {
      const seq = [261.63, 329.63, 392.00, 329.63, 261.63];
      seq.forEach((f, i) => setTimeout(() => this.playTone(f), i * 320));
    },

    initArtCanvas() {
      const canvas = document.getElementById('art-canvas');
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(300, Math.floor(rect.width));
      canvas.height = 290;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      this._artDrawing = false;
      const getPos = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      canvas.addEventListener('pointerdown', (e) => {
        this._artDrawing = true;
        const p = getPos(e);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!this._artDrawing) return;
        const p = getPos(e);
        ctx.strokeStyle = this.artErasing ? '#ffffff' : this.artColor;
        ctx.lineWidth = this.artErasing ? 22 : this.artSize;
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      });
      canvas.addEventListener('pointercancel', () => { this._artDrawing = false; });
      if (!this._artUpBound) {
        this._artUpBound = true;
        window.addEventListener('pointerup', () => { this._artDrawing = false; });
      }
    },

    clearArtCanvas() {
      const canvas = document.getElementById('art-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    },

    saveArtDrawing() {
      const canvas = document.getElementById('art-canvas');
      if (!canvas) return;
      const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
      this.state.artGallery.unshift({ dataUrl, at: new Date().toLocaleDateString('vi-VN') });
      this.state.artGallery = this.state.artGallery.slice(0, 8);
      this.state.stars += 3;
      this.state.gardenItems += 1;
      this.save();
      this.renderTopbar();
      this.toast('Đã lưu tranh vào phòng triển lãm của bé! +3 ⭐');
      this.renderLearn();
    },

    runGdtcTimer(id, seconds) {
      clearInterval(this.gdtcTimerId);
      let left = seconds;
      const el = document.getElementById(`gdtc-timer-${id}`);
      if (el) el.textContent = `${left}s`;
      this.toast('Bắt đầu tập nhẹ nhàng nhé! 🏃');
      this.gdtcTimerId = setInterval(() => {
        left -= 1;
        const curEl = document.getElementById(`gdtc-timer-${id}`);
        if (curEl) curEl.textContent = `${Math.max(0, left)}s`;
        if (left <= 0) {
          clearInterval(this.gdtcTimerId);
          this.state.gdtcDone[id] = new Date().toLocaleDateString('vi-VN');
          this.state.stars += 2;
          this.save();
          this.renderTopbar();
          this.toast('Hoàn thành bài tập thể dục! +2 ⭐');
          this.renderLearn();
        }
      }, 1000);
    },

    exportBackup() {
      const json = window.GSNStorage.exportJson(this.state);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gia-su-nhi-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.toast('Đã tải xuống file sao lưu JSON.');
    },

    renderAll() {
      this.renderTopbar();
      this.renderHome();
      this.renderLearn();
      this.renderTutor();
      this.renderProgress();
      this.renderParent();
    },

    renderTopbar() {
      const starEl = document.getElementById('stat-stars');
      const bookEl = document.getElementById('stat-book');
      if (starEl) starEl.textContent = `${this.state.stars} ⭐`;
      if (bookEl) bookEl.textContent = window.GSNCurriculum.textbooks[this.state.selectedBook]?.short || 'KNTT';
      const sfxBtn = document.getElementById('sfx-toggle');
      if (sfxBtn) {
        const on = this.state.sfxEnabled !== false;
        sfxBtn.textContent = on ? '🔔' : '🔕';
        sfxBtn.classList.toggle('muted', !on);
      }
    },

    renderHome() {
      const el = document.getElementById('view-home');
      if (!el) return;
      const cur = window.GSNCurriculum;
      const book = cur.textbooks[this.state.selectedBook];
      const completedCount = Object.keys(this.state.completedLessons).length;
      const totalP1 = this.getAllAvailableLessons().length;

      el.innerHTML = `
        <div class="hero">
          <img class="hero-img" src="assets/world-banner.png" alt="Thế giới Tri thức của Gia Sư Nhí">
          <div class="hero-overlay">
            <div class="hero-content">
              <div class="hero-badge">✨ Lớp 3 • ${esc(book.short)} • Mốc ${cur.referenceDate}</div>
              <h1 class="hero-title">Chào ${esc(this.state.childName)} đến với Thế Giới Tri Thức!</h1>
              <p class="hero-desc">Mỗi bài học là một cuộc phiêu lưu nhỏ cùng Cú Bông — không áp lực, có gợi ý từng bước và giọng đọc tiếng Việt dễ thương.</p>
              <div class="actions-row">
                <button class="btn btn-sun" data-action="go-view" data-target="learn">🚀 Bắt đầu học ngay</button>
                <button class="btn btn-soft" data-action="go-view" data-target="tutor">🦉 Hỏi Gia sư AI</button>
              </div>
            </div>
          </div>
        </div>

        <div class="card mascot-card">
          <img class="mascot-img" src="assets/mascot-owl.png" alt="Gia sư Cú Bông">
          <div class="mascot-bubble">
            <p><strong>Cú Bông chào ${esc(this.state.childName)}!</strong> Hôm nay con đã hoàn thành <strong>${completedCount}/${totalP1}</strong> bài học Lớp 3. Mình học nhẹ nhàng <strong>${this.state.sessionMinutes} phút</strong> nhé!</p>
            <div class="actions-row">
              <span class="pill pill-blue">⏱️ <span id="session-timer-display">${this.formatTime(this.timerSecondsLeft)}</span></span>
              <button class="btn btn-primary btn-sm" data-action="toggle-timer">${this.timerRunning ? '⏸️ Tạm nghỉ' : '▶️ Bắt đầu phiên'}</button>
              <button class="btn btn-outline btn-sm" data-action="reset-timer">↺ Đặt lại</button>
              <button class="btn btn-outline btn-sm" data-action="speak-text" data-text="Chào ${esc(this.state.childName)}! Hôm nay mình cùng khám phá Vương quốc Toán học và Thành phố Ngôn ngữ nhé!">🔊 Nghe Cú Bông</button>
            </div>
          </div>
        </div>

        <div class="card">
          <h2 class="card-title">📖 Chọn bộ sách của bé (tách biệt, không trộn lẫn)</h2>
          <div class="book-pills">
            ${Object.values(cur.textbooks).map(b => `
              <button class="book-btn ${b.id === this.state.selectedBook ? 'active' : ''}" data-action="select-book" data-book="${b.id}">
                <strong>${esc(b.short)} <span class="pill ${b.id === 'kntt' ? 'pill-mint' : 'pill-blue'}" style="font-size:0.7rem;padding:2px 8px;margin-left:4px;">${esc(b.badge)}</span></strong>
                <span>${esc(b.status)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-0">
            <h2 class="card-title mb-0">🗺️ Bản đồ 12 Khu vực Thế giới Học tập</h2>
            <span class="small muted">Đã mở khóa toàn bộ 12/12 khu vực!</span>
          </div>
          <div class="grid grid-3 mt-2">
            ${cur.worldZones.map(z => z.status === 'active'
              ? `<button class="zone-card unlocked" data-action="open-subject" data-subject="${z.id}">
                   <div class="zone-top"><span class="zone-icon">${z.icon}</span><span class="pill pill-mint" style="font-size:0.7rem;padding:2px 8px;">Mở sẵn</span></div>
                   <div class="zone-name">${esc(z.name)}</div>
                   <div class="zone-desc">${esc(z.desc)}</div>
                 </button>`
              : `<button class="zone-card locked" data-action="roadmap-zone" data-name="${esc(z.name)}" data-phase="${z.phase}">
                   <div class="zone-top"><span class="zone-icon">${z.icon}</span><span class="pill pill-purple" style="font-size:0.7rem;padding:2px 8px;">GĐ ${z.phase}</span></div>
                   <div class="zone-name">${esc(z.name)}</div>
                   <div class="zone-desc">${esc(z.desc)}</div>
                 </button>`
            ).join('')}
          </div>
        </div>
      `;
    },

    renderLearn() {
      const el = document.getElementById('view-learn');
      if (!el) return;
      const book = window.GSNCurriculum.textbooks[this.state.selectedBook];

      if (this.activeLesson) {
        this.renderLessonRunner(el, book);
        return;
      }

      const tabs = [
        { id: 'toan', label: '🧮 Toán' },
        { id: 'tieng-viet', label: '📖 Tiếng Việt' },
        { id: 'tieng-anh', label: '🔤 Tiếng Anh' },
        { id: 'tin-cong-nghe', label: '💻 Tin & Công nghệ' },
        { id: 'dao-duc', label: '💛 Đạo đức' },
        { id: 'tnxh', label: '🌿 TN&XH' },
        { id: 'gdtc', label: '⚽ GDTC' },
        { id: 'am-nhac', label: '🎼 Âm nhạc' },
        { id: 'mi-thuat', label: '🎨 Mĩ thuật' },
        { id: 'hdtn', label: '⛺ HĐTN' },
        { id: 'steam', label: '🧪 STEAM' },
        { id: 'arena', label: '🏆 Đấu trường' },
        { id: 'library', label: '📚 Thư viện' },
        { id: 'random-quiz', label: '🎲 Đề ngẫu nhiên' }
      ];

      let contentHtml = '';
      if (this.selectedSubject === 'am-nhac') {
        contentHtml = `
          <div class="card">
            <h3 class="card-title">🎹 Đàn Phím Nhạc Vui (Âm nhạc Lớp 3)</h3>
            <p class="small muted">Bấm từng phím để nghe nốt nhạc (tạo bằng Web Audio ngay trên trình duyệt, không cần tải file âm thanh)!</p>
            <div class="piano-row">
              ${window.GSNSubjectsP2.pianoNotes.map(n => `
                <button class="piano-key" style="background:${n.color};" data-action="play-note" data-freq="${n.freq}">${n.note}</button>
              `).join('')}
            </div>
            <div class="actions-row">
              <button class="btn btn-primary btn-sm" data-action="play-melody">🎵 Nghe giai điệu mẫu (Đô–Mi–Sol)</button>
            </div>
          </div>`;
      } else if (this.selectedSubject === 'mi-thuat') {
        const colors = ['#2589ff', '#ff6b6b', '#22b573', '#ffb703', '#7c5cff', '#1e2d3d', '#ff9f1c'];
        contentHtml = `
          <div class="card">
            <div class="flex-between">
              <h3 class="card-title mb-0">🖌️ Xưởng Vẽ Sáng Tạo (Mĩ thuật Lớp 3)</h3>
              <span class="small muted">Chạm hoặc kéo chuột để vẽ!</span>
            </div>
            <div class="actions-row mt-2" style="align-items:center;">
              ${colors.map(c => `<button class="color-swatch ${this.artColor === c && !this.artErasing ? 'active' : ''}" style="background:${c};" data-action="art-color" data-color="${c}" aria-label="Chọn màu"></button>`).join('')}
              <button class="btn btn-outline btn-sm" data-action="art-eraser">🧽 Tẩy</button>
              <button class="btn btn-outline btn-sm" data-action="art-clear">🗑️ Xóa bảng</button>
              <button class="btn btn-mint btn-sm" data-action="art-save">💾 Lưu vào triển lãm</button>
            </div>
            <div class="mt-2"><canvas class="art-canvas" id="art-canvas"></canvas></div>
          </div>
          <div class="card">
            <h3 class="card-title">🖼️ Phòng triển lãm riêng của ${esc(this.state.childName)} (${this.state.artGallery.length})</h3>
            ${this.state.artGallery.length === 0 ? `<p class="small muted mb-0">Chưa có tranh nào được lưu. Bé vẽ xong bấm "Lưu vào triển lãm" nhé!</p>` : `
              <div class="grid grid-3">
                ${this.state.artGallery.map((art, i) => `
                  <div>
                    <img class="art-thumb" src="${art.dataUrl}" alt="Tranh của bé">
                    <div class="flex-between mt-1">
                      <span class="small muted">${esc(art.at)}</span>
                      <button class="btn btn-danger btn-sm" style="min-height:30px;padding:2px 8px;" data-action="art-delete" data-idx="${i}">Xóa</button>
                    </div>
                  </div>
                `).join('')}
              </div>`}
          </div>`;
      } else if (this.selectedSubject === 'gdtc') {
        contentHtml = `
          <div class="grid grid-3">
            ${window.GSNSubjectsP2.gdtcDrills.map(d => {
              const done = this.state.gdtcDone[d.id];
              return `
                <div class="card mb-0">
                  <div style="font-size:2rem;">${d.icon}</div>
                  <h3 class="card-title mt-1 mb-0">${esc(d.title)}</h3>
                  <p class="small muted mt-1">${esc(d.desc)}</p>
                  <div class="flex-between">
                    <span class="pill pill-blue" id="gdtc-timer-${d.id}">${d.seconds}s</span>
                    <button class="btn ${done ? 'btn-mint' : 'btn-primary'} btn-sm" data-action="start-gdtc" data-id="${d.id}" data-sec="${d.seconds}">${done ? '✅ Tập lại' : '▶️ Bắt đầu'}</button>
                  </div>
                </div>`;
            }).join('')}
          </div>`;
      } else if (this.selectedSubject === 'hdtn') {
        contentHtml = `
          <div class="card">
            <h3 class="card-title">⛺ Nhiệm vụ Hoạt động trải nghiệm (Ngoài màn hình)</h3>
            <p class="small muted">Bé tự làm việc thật ngoài đời rồi tick vào đây để nhận +2 ⭐ nhé!</p>
            <div class="grid grid-2">
              ${window.GSNSubjectsP2.expTasks.map(task => {
                const done = this.state.expChecks[task.id];
                return `
                  <button class="check-item ${done ? 'done' : ''}" data-action="toggle-exp" data-id="${task.id}" style="text-align:left;">
                    <span style="font-size:1.5rem;">${done ? '✅' : '⬜'}</span>
                    <span><strong>${task.icon} ${esc(task.title)}</strong>${done ? `<br><span class="small muted">Hoàn thành: ${esc(done)}</span>` : ''}</span>
                  </button>`;
              }).join('')}
            </div>
          </div>`;
      } else if (this.selectedSubject === 'steam') {
        const pair = [this.colorMixA, this.colorMixB].sort().join('+');
        const mixMap = {
          'red+yellow': { name: 'Màu Cam 🧡', hex: '#ff8811' },
          'blue+yellow': { name: 'Màu Xanh lá 💚', hex: '#22b573' },
          'blue+red': { name: 'Màu Tím 💜', hex: '#7c5cff' },
          'red+red': { name: 'Màu Đỏ ❤️', hex: '#ff4d4d' },
          'yellow+yellow': { name: 'Màu Vàng 💛', hex: '#ffc300' },
          'blue+blue': { name: 'Màu Xanh dương 💙', hex: '#2589ff' }
        };
        const res = mixMap[pair] || { name: 'Màu mới', hex: '#999' };
        contentHtml = `
          <div class="grid grid-2">
            <div class="card mb-0">
              <h3 class="card-title">💧 Thí nghiệm 1: Nước ở các nhiệt độ</h3>
              <p class="small muted">Kéo thanh nhiệt độ từ 0°C đến 100°C để quan sát nước đổi trạng thái:</p>
              <input type="range" id="steam-temp-slider" min="0" max="100" value="${this.waterTemp}" style="width:100%;">
              <div class="visual-stage mt-2" id="steam-water-box"></div>
            </div>
            <div class="card mb-0">
              <h3 class="card-title">🎨 Thí nghiệm 2: Pha màu cơ bản</h3>
              <p class="small muted">Chọn 2 màu để xem màu mới tạo ra:</p>
              <div class="actions-row">
                <span class="small muted">Màu 1:</span>
                <button class="btn ${this.colorMixA === 'red' ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="mix-color" data-slot="a" data-val="red">Đỏ</button>
                <button class="btn ${this.colorMixA === 'yellow' ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="mix-color" data-slot="a" data-val="yellow">Vàng</button>
                <button class="btn ${this.colorMixA === 'blue' ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="mix-color" data-slot="a" data-val="blue">Xanh dương</button>
              </div>
              <div class="actions-row mt-2">
                <span class="small muted">Màu 2:</span>
                <button class="btn ${this.colorMixB === 'red' ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="mix-color" data-slot="b" data-val="red">Đỏ</button>
                <button class="btn ${this.colorMixB === 'yellow' ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="mix-color" data-slot="b" data-val="yellow">Vàng</button>
                <button class="btn ${this.colorMixB === 'blue' ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="mix-color" data-slot="b" data-val="blue">Xanh dương</button>
              </div>
              <div class="visual-stage mt-2" style="background:${res.hex};color:#fff;border-color:transparent;">
                <strong style="font-size:1.15rem;">Kết quả: ${res.name}</strong>
              </div>
            </div>
          </div>`;
      } else if (this.selectedSubject === 'arena') {
        const fq = window.GSNWorldP3.familyQuiz[this.familyIdx];
        contentHtml = `
          <div class="card">
            <h3 class="card-title">🕵️ Thám tử nhí (Giải mã Toán & Tiếng Việt)</h3>
            <div class="grid grid-2">
              ${window.GSNWorldP3.detectiveCases.map(c => `
                <div style="border:1.5px solid var(--border);border-radius:16px;padding:12px;">
                  <strong>${esc(c.title)} ${this.state.solvedCases[c.id] ? '✅' : ''}</strong>
                  <p class="small muted mt-1">${esc(c.story)}</p>
                  <p class="mt-1"><strong>${esc(c.q)}</strong></p>
                  <div class="actions-row">
                    ${c.options.map(o => `<button class="btn btn-soft btn-sm" data-action="solve-case" data-cid="${c.id}" data-val="${esc(o)}">${esc(o)}</button>`).join('')}
                  </div>
                  <div id="case-fb-${c.id}"></div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="card">
            <div class="flex-between">
              <h3 class="card-title mb-0">👨‍👩‍👧 Thử thách cùng Bố Mẹ (2 người chơi vui vẻ)</h3>
              <button class="btn btn-outline btn-sm" data-action="family-reset">↺ Chơi lại</button>
            </div>
            <div class="actions-row mt-2">
              <span class="pill pill-blue">👦 Bé: ${this.familyKidScore}</span>
              <span class="pill pill-sun">👨‍👩‍👧 Bố/Mẹ: ${this.familyParentScore}</span>
              <span class="pill pill-mint">Lượt hiện tại: ${this.familyTurn === 'kid' ? 'Bé trả lời!' : 'Bố/Mẹ trả lời!'}</span>
            </div>
            <p class="mt-2"><strong>Câu hỏi:</strong> ${esc(fq.q)}</p>
            <div class="option-grid">
              ${fq.options.map(o => `<button class="opt-btn" data-action="family-answer" data-val="${esc(o)}">${esc(o)}</button>`).join('')}
            </div>
          </div>`;
      } else if (this.selectedSubject === 'library') {
        contentHtml = `
          <div class="grid grid-2">
            ${(window.GSNLibrary || []).map(stObj => `
              <div class="card mb-0">
                <div class="flex-between">
                  <h3 class="card-title mb-0">📖 ${esc(stObj.title)} ${this.state.readStories[stObj.id] ? '✅' : ''}</h3>
                  <button class="btn btn-soft btn-sm" data-action="speak-text" data-text="${esc(stObj.text)}">🔊 Nghe</button>
                </div>
                <p class="mt-2 small" style="line-height:1.65;">${esc(stObj.text)}</p>
                <p class="mt-2"><strong>${esc(stObj.q)}</strong></p>
                <div class="actions-row">
                  ${stObj.options.map(o => `<button class="btn btn-outline btn-sm" data-action="story-answer" data-sid="${stObj.id}" data-val="${esc(o)}">${esc(o)}</button>`).join('')}
                </div>
                <div id="story-fb-${stObj.id}"></div>
              </div>
            `).join('')}
          </div>`;
      } else if (this.selectedSubject === 'random-quiz') {
        if (!this.randQuiz.length) this.generateRandomQuiz();
        const isDot2 = this.randMode === 'dot2';
        const modeBar = `
          <div class="actions-row mb-2" style="flex-wrap:wrap;gap:8px;">
            <button class="btn ${!isDot2 ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="gen-rand-quiz" data-mode="lessons">🎲 Đề bài học (5 câu)</button>
            <button class="btn ${isDot2 ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="gen-rand-quiz" data-mode="dot2">🏆 Tư duy đợt 2 – bản sạch (20 câu)</button>
          </div>`;
        if (this.randIdx >= this.randQuiz.length) {
          contentHtml = `
            <div class="card" style="text-align:center;">
              ${modeBar}
              <div style="font-size:3rem;">🎉</div>
              <h3>Hoàn thành lượt luyện tập!</h3>
              <p class="muted">Con đạt <strong>${this.randScore}/${this.randQuiz.length}</strong> câu.</p>
              <button class="btn btn-primary" data-action="gen-rand-quiz">🎲 Tạo lượt 5 câu mới</button>
            </div>`;
        } else {
          const rq = this.randQuiz[this.randIdx];
          const isOpen = rq.kind === 'open';
          const srcHtml = rq.nguon
            ? `<p class="small muted mt-1 mb-2">📚 Nguồn: ${esc(rq.nguon)}${rq.urlNguon ? ` — <a href="${esc(rq.urlNguon)}" target="_blank" rel="noopener noreferrer">xem nguồn gốc</a>` : ''}${rq.ghiChuNguon ? `<br><em>Lưu ý: ${esc(rq.ghiChuNguon)}</em>` : ''}</p>`
            : '';
          const bodyHtml = isOpen
            ? `<div class="note-box mt-2">✏️ <strong>Dạng điền đáp án / tự luận gốc</strong> — Con làm ra giấy nháp trước, không tự thêm phương án trắc nghiệm giả nhé!</div>
               <div class="actions-row mt-2">
                 <button class="btn btn-primary btn-sm" data-action="rand-reveal">👁️ Xem đáp án & giải thích biên soạn</button>
               </div>`
            : `<div class="option-grid">
                 ${rq.options.map(o => `<button class="opt-btn" data-action="rand-answer" data-val="${esc(o)}">${esc(o)}</button>`).join('')}
               </div>`;
          contentHtml = `
            <div class="card">
              ${modeBar}
              <div class="flex-between">
                <span class="pill pill-blue">Câu ${this.randIdx + 1}/${this.randQuiz.length} • ${esc(rq.source)}</span>
                <button class="btn btn-outline btn-sm" data-action="gen-rand-quiz">🔄 Đổi 5 câu</button>
              </div>
              <h3 class="mt-2">${esc(rq.q)}</h3>
              ${srcHtml}
              ${bodyHtml}
              <div id="rand-fb"></div>
            </div>`;
        }
      } else {
        const list = this.getLessonsFor(this.state.selectedBook, this.selectedSubject);
        contentHtml = `
          <div class="grid grid-2">
            ${list.map(l => {
              const done = this.state.completedLessons[l.id];
              return `
                <div class="lesson-item">
                  <div class="lesson-info">
                    <div class="lesson-meta">
                      <span class="pill pill-blue" style="font-size:0.72rem;padding:2px 8px;">Tuần ${l.week}</span>
                      <span>${esc(l.theme)}</span>
                    </div>
                    <div class="lesson-title">${esc(l.title)}</div>
                    <div class="small muted">${done ? `✅ Đã học (${done.score}/${done.total} đúng • ${done.lastAt})` : 'Chưa học • Bấm để bắt đầu'}</div>
                  </div>
                  <button class="btn ${done ? 'btn-soft' : 'btn-primary'} btn-sm" data-action="open-lesson" data-id="${l.id}">${done ? 'Ôn lại' : 'Học bài'}</button>
                </div>
              `;
            }).join('')}
          </div>`;
      }

      el.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <div>
              <h2 class="card-title mb-0">📚 Đầy đủ 9 môn học Lớp 3 • Bộ sách ${esc(book.short)}</h2>
              <p class="small muted mt-1 mb-0">Tách bạch rõ môn bắt buộc (980 tiết/năm) với nội dung tự chọn/bổ trợ.</p>
            </div>
          </div>
          <div class="subject-chips">
            ${tabs.map(tb => `<button class="btn ${this.selectedSubject === tb.id ? 'btn-primary' : 'btn-soft'} btn-sm" data-action="open-subject" data-subject="${tb.id}">${tb.label}</button>`).join('')}
          </div>
        </div>
        ${contentHtml}

        <div class="card mt-3">
          <h3 class="card-title">📋 Khung phân bổ chương trình Lớp 3 (980 tiết bắt buộc / 35 tuần)</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Môn / Hoạt động</th><th>Loại</th><th>Tiết/năm</th><th>Giai đoạn</th></tr></thead>
              <tbody>
                ${window.GSNCurriculum.mandatorySubjects.map(m => `
                  <tr>
                    <td>${m.icon} <strong>${esc(m.name)}</strong></td>
                    <td><span class="pill pill-mint" style="font-size:0.72rem;padding:2px 8px;">Bắt buộc</span></td>
                    <td>${m.periodsYear} (${m.periodsWeek}/tuần)</td>
                    <td>${m.phase <= 2 ? '✅ Đã mở' : `GĐ ${m.phase}`}</td>
                  </tr>
                `).join('')}
                ${this.state.showSupplementary ? window.GSNCurriculum.supplementarySubjects.map(s => `
                  <tr>
                    <td>${s.icon} ${esc(s.name)}</td>
                    <td><span class="pill pill-purple" style="font-size:0.72rem;padding:2px 8px;">${esc(s.type)}</span></td>
                    <td>${s.periodsYear || 'Linh hoạt'}</td>
                    <td>${s.phase <= 2 ? 'Mở bổ trợ' : `GĐ ${s.phase}`}</td>
                  </tr>
                `).join('') : ''}
              </tbody>
            </table>
          </div>
        </div>
      `;
      if (this.selectedSubject === 'mi-thuat') this.initArtCanvas();
      if (this.selectedSubject === 'steam') this.updateSteamWaterReadout();
    },

    renderLessonRunner(el, book) {
      const l = this.activeLesson;
      const steps = ['1. Mục tiêu', '2. Giải thích & Ví dụ', '3. Tương tác', '4. Kiểm tra hiểu', '5. Đánh giá'];
      let body = '';

      if (this.lessonStep === 0) {
        body = `
          <div class="feedback-box info">
            <strong>🎯 Mục tiêu bài học:</strong> ${esc(l.objective)}
          </div>
          <p class="mt-2"><strong>🧱 Kiến thức nền tảng:</strong> ${esc(l.foundation)}</p>
          <div class="actions-row mt-2">
            <button class="btn btn-soft btn-sm" data-action="speak-text" data-text="Mục tiêu bài học: ${esc(l.objective)}. Kiến thức nền: ${esc(l.foundation)}">🔊 Nghe đọc bài</button>${l.speakSample ? `<button class="btn btn-sun btn-sm" data-action="speak-text" data-lang="en-US" data-text="${esc(l.speakSample)}">🇺🇸 Nghe tiếng Anh</button>` : ""}
            <button class="btn btn-primary" data-action="lesson-step" data-step="1">Tiếp theo: Giải thích dễ hiểu →</button>
          </div>
        `;
      } else if (this.lessonStep === 1) {
        body = `
          <p><strong>💡 Giải thích dễ hiểu:</strong> ${esc(l.explanation)}</p>
          <div class="visual-stage">
            <div class="visual-emoji" style="white-space:pre-wrap;">${esc(l.visual.emoji)}</div>
            <div class="small muted mt-1">${esc(l.visual.caption)}</div>
          </div>
          <div class="feedback-box info">
            <strong>🏡 Ví dụ thực tế:</strong> ${esc(l.example)}
          </div>
          <div class="actions-row mt-2">
            <button class="btn btn-soft btn-sm" data-action="speak-text" data-text="${esc(l.explanation)}. Ví dụ: ${esc(l.example)}">🔊 Nghe Cú Bông giảng</button>
            <button class="btn btn-primary" data-action="lesson-step" data-step="2">Thử hoạt động tương tác →</button>
          </div>
        `;
      } else if (this.lessonStep === 2) {
        const inter = l.interactive;
        body = `
          <p><strong>🎮 Hoạt động nhỏ:</strong> ${esc(inter.prompt)}</p>
          <div class="option-grid">
            ${inter.options.map(opt => `<button class="opt-btn" data-action="interactive-opt" data-val="${esc(opt)}">${esc(opt)}</button>`).join('')}
          </div>
          <div id="interactive-feedback"></div>
          <div class="actions-row mt-3">
            <button class="btn btn-outline btn-sm" data-action="lesson-step" data-step="1">← Quay lại</button>
            <button class="btn btn-primary" data-action="lesson-step" data-step="3">Vào phần Kiểm tra hiểu →</button>
          </div>
        `;
      } else if (this.lessonStep === 3) {
        const qObj = l.quiz[this.quizIdx];
        const target = this.inRetest ? qObj.retest : qObj;
        body = `
          <div class="flex-between">
            <span class="pill ${this.inRetest ? 'pill-purple' : 'pill-blue'}">${this.inRetest ? '🔄 Câu tương tự kiểm tra lại' : `Câu ${this.quizIdx + 1}/${l.quiz.length}`}</span>
            <button class="btn btn-soft btn-sm" data-action="speak-text" data-text="${esc(target.q)}">🔊 Đọc câu hỏi</button>
          </div>
          <h3 class="mt-2" style="margin-bottom:8px;">${esc(target.q)}</h3>
          ${!this.inRetest && qObj.visual ? `<div class="visual-stage"><div class="visual-emoji" style="white-space:pre-wrap;">${esc(qObj.visual)}</div></div>` : ''}
          <div class="option-grid">
            ${target.options.map(opt => `<button class="opt-btn" data-action="quiz-opt" data-val="${esc(opt)}">${esc(opt)}</button>`).join('')}
          </div>
          <div id="quiz-feedback"></div>
        `;
      } else {
        const mastery = this.getMasteryLabel(this.state.skillMastery[l.skillKey]?.level);
        body = `
          <div style="text-align:center;padding:10px 0;">
            <div style="font-size:3rem;">🏆</div>
            <h2 style="margin:6px 0;">Chúc mừng ${esc(this.state.childName)} đã hoàn thành bài!</h2>
            <p class="muted">Con trả lời đúng <strong>${this.lessonCorrect}/${this.lessonTotal}</strong> câu ngay trong lượt học.</p>
            <div class="actions-row" style="justify-content:center;margin:12px 0;">
              <span class="pill pill-sun">Tổng sao: ${this.state.stars} ⭐</span>
              <span class="pill ${mastery.cls}">Mức độ: ${mastery.text}</span>
            </div>
            <div class="actions-row" style="justify-content:center;">
              <button class="btn btn-outline" data-action="back-lessons">← Về danh sách bài</button>
              <button class="btn btn-primary" data-action="open-lesson" data-id="${l.id}">🔁 Học lại để nhớ sâu</button>
            </div>
          </div>
        `;
      }

      el.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <button class="btn btn-outline btn-sm" data-action="back-lessons">← Danh sách bài</button>
            <span class="pill pill-blue">${esc(book.short)} • Tuần ${l.week}</span>
          </div>
          <h2 class="card-title mt-2">${esc(l.title)}</h2>
          <div class="step-dots">
            ${steps.map((s, i) => `<button class="step-dot ${i === this.lessonStep ? 'active' : i < this.lessonStep ? 'done' : ''}" data-action="lesson-step" data-step="${i}">${s}</button>`).join('')}
          </div>
          ${body}
        </div>
      `;
    },

    renderTutor() {
      const el = document.getElementById('view-tutor');
      if (!el) return;
      const logs = this.state.chatLog;
      el.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:10px;">
              <img src="assets/mascot-owl.png" alt="Cú Bông" style="width:46px;height:46px;border-radius:14px;object-fit:cover;border:2px solid var(--primary);">
              <div>
                <h2 class="card-title mb-0">🦉 Gia sư AI Cú Bông</h2>
                <div class="small muted">Gợi mở từng bước • Không đọc đáp án sẵn • An toàn 100% offline</div>
              </div>
            </div>
            <button class="btn btn-outline btn-sm" data-action="stop-speak">🔇 Tắt giọng</button>
          </div>

          <div class="chat-box mt-2" id="chat-box">
            ${logs.length === 0 ? `
              <div class="msg msg-ai">Chào ${esc(this.state.childName)}! Cú Bông là gia sư của con đây. Con có thể hỏi phép tính (như <strong>24 × 3</strong>, <strong>chu vi hình chữ nhật</strong>) hoặc Tiếng Việt (như <strong>so sánh, nhân hóa</strong>) để Cú Bông gợi ý từng bước nhé!</div>
            ` : logs.map(m => `
              <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-ai'}">${esc(m.text)}<div class="small" style="opacity:0.65;margin-top:4px;font-size:0.7rem;">${esc(m.at)}</div></div>
            `).join('')}
          </div>

          <div class="actions-row mb-0" style="margin-bottom:10px;">
            <button class="btn btn-soft btn-sm" data-action="chat-quick" data-prompt="24 x 3">Gợi ý 24 × 3</button>
            <button class="btn btn-soft btn-sm" data-action="chat-quick" data-prompt="30 + 12 : 3">Thứ tự phép tính</button>
            <button class="btn btn-soft btn-sm" data-action="chat-quick" data-prompt="chu vi hình chữ nhật">Chu vi HCN</button>
            <button class="btn btn-soft btn-sm" data-action="chat-quick" data-prompt="biện pháp so sánh là gì?">So sánh</button>
            <button class="btn btn-soft btn-sm" data-action="chat-quick" data-prompt="con thấy hơi mệt">Con hơi mệt</button>
          </div>

          <div class="chat-input-row">
            <button class="btn btn-outline btn-sm" title="Nói bằng giọng nói" data-action="mic-listen">🎤</button>
            <input class="input" id="chat-input" type="text" placeholder="Con nhập câu hỏi hoặc phép tính nhé…">
            <button class="btn btn-primary" data-action="send-chat">Gửi</button>
          </div>
        </div>
      `;
      const cb = document.getElementById('chat-box');
      if (cb) cb.scrollTop = cb.scrollHeight;
    },

    renderProgress() {
      const el = document.getElementById('view-progress');
      if (!el) return;
      const entries = Object.entries(this.state.skillMastery);
      const totalDone = Object.keys(this.state.completedLessons).length;
      const allLessons = this.getAllAvailableLessons().length;
      const pct = Math.round((totalDone / Math.max(1, allLessons)) * 100);

      el.innerHTML = `
        <div class="grid grid-3">
          <div class="card">
            <div class="small muted">⭐ Sao tích lũy</div>
            <div style="font-size:1.8rem;font-weight:800;">${this.state.stars}</div>
          </div>
          <div class="card">
            <div class="small muted">✅ Bài đã hoàn thành</div>
            <div style="font-size:1.8rem;font-weight:800;">${totalDone}/${allLessons}</div>
          </div>
          <div class="card">
            <div class="small muted">🌱 Mầm hoa Tri thức</div>
            <div style="font-size:1.8rem;font-weight:800;">${this.state.gardenItems} cây</div>
          </div>
        </div>

        <div class="card">
          <div class="flex-between">
            <strong>Tiến độ Giai đoạn 1 (${esc(window.GSNCurriculum.textbooks[this.state.selectedBook].short)})</strong>
            <strong>${pct}%</strong>
          </div>
          <div class="progress-track mt-1"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>

        <div class="grid grid-2">
          <div class="card">
            <h3 class="card-title">🌸 Vườn Tri thức lớn theo số sao</h3>
            ${(() => {
              const stages = window.GSNWorldP3?.gardenStages || [];
              let curStage = stages[0] || { icon: '🌱', label: 'Hạt giống' };
              stages.forEach(st => { if (this.state.stars >= st.min) curStage = st; });
              return `<div style="text-align:center;padding:8px 0;">
                <div style="font-size:3.2rem;">${curStage.icon}</div>
                <strong>${esc(curStage.label)}</strong>
                <div class="small muted mt-1">Hiện có ${this.state.stars} ⭐ • Càng học đều cây càng nở hoa kết trái!</div>
              </div>`;
            })()}
          </div>
          <div class="card">
            <h3 class="card-title">🐾 Thú cưng thông minh đồng hành</h3>
            ${(() => {
              const pets = window.GSNWorldP3?.pets || [];
              const activePet = pets.find(p => p.id === this.state.petId) || pets[0];
              return `<div style="text-align:center;">
                <div style="font-size:3rem;">${activePet.icon}</div>
                <strong>${esc(activePet.name)}</strong> — <span class="small muted">${esc(activePet.mood)}</span>
                <div class="actions-row mt-2" style="justify-content:center;">
                  <button class="btn btn-sun btn-sm" data-action="pet-pat">❤️ Vuốt ve (${this.state.petHearts})</button>
                  ${pets.map(p => `<button class="btn ${p.id === activePet.id ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="select-pet" data-pet="${p.id}">${p.icon}</button>`).join('')}
                </div>
              </div>`;
            })()}
          </div>
        </div>

        <div class="card">
          <h2 class="card-title">📊 Hồ sơ năng lực theo kỹ năng (4 mức)</h2>
          ${entries.length === 0 ? `<p class="muted mb-0">Chưa có dữ liệu luyện tập. Bé hãy hoàn thành một câu hỏi trong tab <strong>Học tập</strong> để hồ sơ tự động cập nhật nhé!</p>` : `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Kỹ năng</th><th>Đúng</th><th>Sai</th><th>Mức độ</th><th>Ngày ôn lại</th></tr></thead>
                <tbody>
                  ${entries.map(([k, v]) => {
                    const m = this.getMasteryLabel(v.level);
                    return `<tr>
                      <td><strong>${esc(k)}</strong></td>
                      <td>${v.correct}</td>
                      <td>${v.wrong}</td>
                      <td><span class="pill ${m.cls}" style="font-size:0.75rem;padding:2px 8px;">${m.text}</span></td>
                      <td>${esc(v.nextReviewAt || '—')}</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      `;
    },

    renderParent() {
      const el = document.getElementById('view-parent');
      if (!el) return;

      if (!this.parentUnlocked) {
        el.innerHTML = `
          <div class="card" style="max-width:440px;margin:20px auto;text-align:center;">
            <div style="font-size:2.5rem;">🔒</div>
            <h2 class="card-title" style="justify-content:center;">Khu vực Phụ huynh</h2>
            <p class="small muted">Nhập mã PIN để quản lý bộ sách, thời lượng học, xem báo cáo và sao lưu dữ liệu. ${this.state.parentPin === "1234" ? "(Mã mặc định lần đầu: <strong>1234</strong> — phụ huynh nên đổi mã mới)" : "(Đã bảo vệ bằng mã PIN riêng của phụ huynh)"}</p>
            <input class="input" id="parent-pin-input" type="password" inputmode="numeric" placeholder="Nhập mã PIN" style="text-align:center;font-size:1.2rem;letter-spacing:4px;">
            <button class="btn btn-primary btn-block mt-2" data-action="unlock-parent">Mở khóa</button>
          </div>
        `;
        return;
      }

      const cur = window.GSNCurriculum;
      el.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <h2 class="card-title mb-0">👨‍👩‍👧 Bảng điều khiển Phụ huynh</h2>
            <button class="btn btn-outline btn-sm" data-action="lock-parent">🔒 Khóa lại</button>
          </div>
          <div class="grid grid-2 mt-2">
            <div>
              <label class="small muted">Tên gọi ở nhà của bé</label>
              <input class="input mt-1" id="setting-child-name" value="${esc(this.state.childName)}">
            </div>
            <div>
              <label class="small muted">Bộ sách giáo khoa đang học</label>
              <select class="input mt-1" id="setting-book">
                ${Object.values(cur.textbooks).map(b => `<option value="${b.id}" ${b.id === this.state.selectedBook ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="small muted">Thời lượng mỗi phiên học (phút)</label>
              <input class="input mt-1" id="setting-minutes" type="number" min="5" max="30" value="${this.state.sessionMinutes}">
            </div>
            <div>
              <label class="small muted">Tốc độ giọng đọc (${this.state.speechRate}x)</label>
              <input class="input mt-1" id="setting-rate" type="number" step="0.05" min="0.7" max="1.3" value="${this.state.speechRate}">
            </div>
            <div>
              <label class="small muted">Đổi mã PIN (4–6 số, để trống nếu giữ nguyên)</label>
              <input class="input mt-1" id="setting-pin" type="password" inputmode="numeric" placeholder="PIN mới">
            </div>
            <div style="display:flex;align-items:center;gap:10px;padding-top:22px;">
              <input type="checkbox" id="setting-supp" ${this.state.showSupplementary ? 'checked' : ''} style="width:20px;height:20px;">
              <label for="setting-supp">Hiển thị nội dung tự chọn & bổ trợ</label>
            </div>
          </div>
          <div class="actions-row mt-3">
            <button class="btn btn-primary" data-action="save-parent-settings">💾 Lưu cài đặt</button>
            <button class="btn btn-soft" data-action="export-backup">⬇️ Sao lưu JSON</button>
            <button class="btn btn-outline" data-action="trigger-import">⬆️ Khôi phục JSON</button>
            <button class="btn btn-danger" data-action="open-reset-modal">🗑️ Đặt lại dữ liệu</button>
            <input type="file" id="import-file-input" accept="application/json" style="display:none;">
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">⚖️ Căn cứ đối chiếu chương trình (ngày ${cur.referenceDate})</h3>
          <ul class="small" style="margin:0;padding-left:18px;line-height:1.6;">
            ${cur.legalBasis.map(item => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </div>

        <div class="card">
          <h3 class="card-title">🕒 Lịch sử học tập gần đây</h3>
          ${this.state.history.length === 0 ? `<p class="muted mb-0">Chưa có lịch sử học tập.</p>` : `
            <ul style="margin:0;padding-left:18px;line-height:1.7;">
              ${this.state.history.slice(0, 12).map(h => `<li class="small"><strong>${esc(h.title)}</strong> — ${esc(h.detail)} <span class="muted">(${esc(h.at)})</span></li>`).join('')}
            </ul>
          `}
        </div>
      `;
    }
  };

  window.GSNApp = app;
  window.addEventListener('DOMContentLoaded', () => app.init());
})();
