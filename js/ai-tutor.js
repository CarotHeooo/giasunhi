/* Bộ máy Gia sư AI sư phạm (Cú Bông) – Lớp 3, đã sửa lỗi kiểm toán v5 */
window.GSNAITutor = {
  recognition: null,

  speak(text, rate = 0.94, gender = 'auto') {
    if (!('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const clean = String(text || '').replace(/[^\p{L}\p{N}\s.,?!:+×÷−=()/-]/gu, ' ').trim();
      if (!clean) return false;
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'vi-VN';
      utter.rate = Number(rate) || 0.94;
      utter.pitch = gender === 'cartoon' ? 1.25 : 1.05;

      const voices = window.speechSynthesis.getVoices();
      const viVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('vi'));
      if (viVoices.length > 0) {
        if (gender === 'male') {
          utter.voice = viVoices.find(v => /nam|male|minh|hung/i.test(v.name)) || viVoices[0];
        } else if (gender === 'female') {
          utter.voice = viVoices.find(v => /nu|female|hoai|linh|lan|an/i.test(v.name)) || viVoices[0];
        } else {
          utter.voice = viVoices[0];
        }
      }
      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      return false;
    }
  },

  stopSpeak() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  },

  canListen() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  },

  listen(onResult, onError) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (onError) onError('Trình duyệt hiện tại chưa hỗ trợ micro tiếng Việt. Con có thể gõ chữ nhé!');
      return;
    }
    try {
      if (this.recognition) this.recognition.stop();
      const rec = new SR();
      rec.lang = 'vi-VN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (evt) => {
        const transcript = evt.results?.[0]?.[0]?.transcript || '';
        if (onResult) onResult(transcript);
      };
      rec.onerror = () => {
        if (onError) onError('Cú Bông chưa nghe rõ. Con thử nói lại chậm hơn hoặc gõ chữ nhé!');
      };
      this.recognition = rec;
      rec.start();
    } catch (err) {
      if (onError) onError('Không thể bật micro lúc này. Con hãy gõ câu hỏi nhé!');
    }
  },

  getWrongHint(hints, attemptNumber) {
    const safeHints = Array.isArray(hints) && hints.length > 0
      ? hints
      : ['Con thử đọc lại đề thật chậm nhé!', 'Mình tách nhỏ vấn đề ra từng bước nha!'];
    const idx = Math.min(Math.max(attemptNumber - 1, 0), safeHints.length - 1);
    const labels = [
      'Lần 1 – Gợi ý nhẹ 🌟',
      'Lần 2 – Ví dụ gần gũi 🍎',
      'Lần 3 – Từng bước nhỏ 🧩',
      'Lần 4 – Hướng dẫn tự giải 💡'
    ];
    return {
      label: labels[Math.min(attemptNumber - 1, 3)],
      message: safeHints[idx]
    };
  },

  reply(userInput, context = {}) {
    const text = String(userInput || '').trim();
    const low = text.toLowerCase();
    const name = context.childName || 'con';
    const nameCap = name.charAt(0).toUpperCase() + name.slice(1);

    if (!text) {
      return `Cú Bông đang lắng nghe nè! ${nameCap} muốn học Toán, Tiếng Việt, hay chơi câu đố nhỏ cùng Cú Bông?`;
    }

    // 1. Kể chuyện ngắn
    if (/kể chuyện|cổ tích|câu chuyện/.test(low)) {
      return `Cú Bông kể ${name} nghe chuyện ngắn "Rùa và Thỏ":\n` +
        `Thỏ chạy rất nhanh nhưng chủ quan ngủ quên giữa đường. Rùa chậm rãi nhưng kiên trì từng bước nên về đích trước!\n` +
        `Câu hỏi nhỏ: Theo con, bài học hay nhất của câu chuyện này là gì?`;
    }

    // 1b. An toàn trẻ em & từ chối đưa đáp án ngay
    if (/\b(hack|cheat|bạo lực|đánh nhau|chửi)\b/.test(low)) {
      return `Cú Bông chỉ hỗ trợ học tập vui vẻ, an toàn và công bằng thôi nhé! ${nameCap} muốn cùng Cú Bông giải Toán hay đọc truyện Tiếng Việt nào?`;
    }
    if (/đáp án|cho biết luôn|giải hộ|nói kết quả|bài giải sẵn/.test(low)) {
      return `Bí mật nhé: nếu Cú Bông nói đáp án ngay thì ${name} sẽ mất đi niềm vui tự khám phá! ${nameCap} gửi câu hỏi hoặc phép tính đang làm đi, Cú Bông sẽ gợi ý từng bước siêu dễ hiểu nhé.`;
    }
    if (/cảm ơn|hiểu rồi|làm được rồi|tuyệt vời|hay quá|dễ quá/.test(low)) {
      return `Cú Bông thả tim cho ${name} nè! Học hiểu bài rồi thật là tuyệt vời. Mình tiếp tục thử sức câu tiếp theo hay nghỉ ngơi uống nước một chút nhé?`;
    }

    // 2. Cảm xúc mệt / chán / buồn / điểm kém / không hiểu / không biết
    if (/mệt|chán|buồn|điểm kém|khóc|áp lực|lo lắng|khó|không biết|không hiểu|chưa hiểu|sợ sai|ngủ/.test(low)) {
      return `Cú Bông ôm ${name} một cái nhé! Không sao hết đâu, ai học mới cũng thấy có lúc khó mà.\n` +
        `Mình nghỉ uống ngụm nước 1 phút, hoặc tách nhỏ bài học ra làm từng bước dễ hơn nhé. Con đang vướng ở phần nào nào?`;
    }

    // 3. Biểu thức / thứ tự phép tính lớp 3 (ưu tiên trước regex 2 số)
    if (/biểu thức|thứ tự/.test(low) || (low.includes('+') && (low.includes(':') || low.includes('x') || low.includes('×')))) {
      return `Với biểu thức có cả cộng/trừ và nhân/chia, ${name} nhớ quy tắc vàng nhé:\n` +
        `1) Có dấu ngoặc ( ) → tính trong ngoặc trước.\n` +
        `2) Làm nhân / chia trước, cộng / trừ sau.\n` +
        `3) Nếu chỉ cùng nhóm phép tính → tính từ trái sang phải.\n` +
        `Con thử xác định phép tính nào làm trước trong câu của con nhé!`;
    }

    // 4. Chu vi / diện tích lớp 3
    if (/chu vi|diện tích/.test(low)) {
      return `Mẹo nhớ Hình học lớp 3 siêu nhanh cho ${name}:\n` +
        `• Hình chữ nhật: Chu vi = (dài + rộng) × 2  |  Diện tích = dài × rộng\n` +
        `• Hình vuông: Chu vi = cạnh × 4  |  Diện tích = cạnh × cạnh\n` +
        `Lưu ý: kiểm tra đơn vị (cm với chu vi, cm² với diện tích) nhé!`;
    }

    // 4b. Bảng nhân / tách thừa số
    const bangNhanMatch = low.match(/bảng\s*nhân\s*(\d+)/);
    if (bangNhanMatch) {
      const n = Number(bangNhanMatch[1]);
      if (n >= 2 && n <= 9) {
        return `Bảng nhân ${n} có quy luật rất dễ nhớ: mỗi lần thêm 1 lượt là cộng thêm ${n}! Ví dụ: ${n} × 1 = ${n}, ${n} × 2 = ${n * 2}, ${n} × 3 = ${n * 3}... ${nameCap} thử đọc tiếp ${n} × 4 xem bằng mấy nào?`;
      }
      if (n >= 10 && n <= 99) {
        const tens = Math.floor(n / 10) * 10;
        const ones = n % 10;
        return `Với số ${n} có hai chữ số, mình không cần học thuộc cả bảng nhân ${n} đâu! Mình tách ${n} = ${tens} + ${ones}, rồi nhân từng phần cho dễ nhé.`;
      }
    }

    // 5. Phép tính số học 2 số (gợi mở từng bước, không đọc đáp án thẳng)
    const mathMatch = low.match(/(\d+)\s*([+\-x×*÷:/])\s*(\d+)/);
    if (mathMatch) {
      const a = Number(mathMatch[1]);
      const op = mathMatch[2];
      const b = Number(mathMatch[3]);
      if (op === '+') {
        if (a <= 10 && b <= 10 && a + b > 10) {
          const need = 10 - Math.max(a, b);
          const rest = Math.min(a, b) - need;
          return `Phép cộng qua 10 hay quá! Mình đừng đoán vội nhé:\n` +
            `• Số lớn hơn là ${Math.max(a, b)}. Cần thêm ${need} để tròn 10!\n` +
            `• Tách ${Math.min(a, b)} thành ${need} và ${rest}.\n` +
            `• Giờ ${name} tính 10 + ${rest} xem bằng mấy nhé!`;
        }
        return `Để tính ${a} + ${b}, ${name} đặt tính thẳng cột từ phải sang trái: cộng hàng đơn vị trước (nhớ 1 nếu ≥ 10), rồi cộng hàng chục và hàng trăm nhé! Con tính ra mấy nào?`;
      }
      if (op === '-') {
        return `Mình cùng giải ${a} − ${b} nhé! Con đặt tính thẳng cột, trừ hàng đơn vị trước rồi đến hàng chục (nếu số trên nhỏ hơn số dưới thì mượn 1 chục). Con thử tính nhé!`;
      }
      if (op === 'x' || op === '×' || op === '*') {
        if (a >= 10 && b >= 1 && b <= 9) {
          const ones = a % 10;
          const tens = Math.floor(a / 10);
          return `Với phép nhân ${a} × ${b}, mình đặt tính nhân từ phải sang trái nhé:\n` +
            `• Bước 1 (hàng đơn vị): ${b} × ${ones} bằng mấy? Con viết hàng đơn vị và nhớ số chục (nếu ≥ 10).\n` +
            `• Bước 2 (hàng chục): ${b} × ${tens} rồi cộng thêm phần nhớ!\n` +
            `Con tính thử xem kết quả của ${a} × ${b} là bao nhiêu nào!`;
        }
        return `Phép nhân ${a} × ${b} nghĩa là số ${a} được lấy ${b} lần! Con thử đọc bảng nhân ${Math.min(a, b)} xem bằng mấy nhé!`;
      }
      if (op === ':' || op === '÷' || op === '/') {
        if (b === 0) {
          return `Ồ, trong Toán học mình không chia cho số 0 đâu nhé! Con thử một số chia khác nha.`;
        }
        if (a % b !== 0) {
          return `Phép chia ${a} : ${b} là phép chia có dư đấy! ${nameCap} tìm số lớn nhất nhân với ${b} mà vẫn bé hơn ${a} nhé. Sau đó lấy ${a} trừ đi tích đó để tìm số dư (nhớ: số dư luôn bé hơn ${b}).`;
        }
        return `Phép chia ${a} : ${b} giống như chia đều ${a} quả dâu cho ${b} bạn! Gợi ý nhỏ: ${b} nhân với số mấy thì bằng ${a} nhỉ?`;
      }
    }

    // 6. Biện pháp tu từ & dấu câu Tiếng Việt lớp 3
    if (/so sánh|nhân hóa|ngoặc kép|hai chấm/.test(low)) {
      if (/so sánh/.test(low)) {
        return `Biện pháp so sánh giúp câu văn giàu hình ảnh hơn: Sự vật A + từ so sánh (như, tựa, giống như) + Sự vật B.\nVí dụ: "Trăng tròn như cái đĩa." Con thử đặt 1 câu so sánh về đôi mắt hoặc đám mây nha!`;
      }
      if (/nhân hóa/.test(low)) {
        return `Nhân hóa là gọi hoặc tả con vật, cây cối, đồ vật như con người:\n• Gọi bằng bác, chú, chị, cô\n• Tả hành động mỉm cười, trò chuyện, ru ngủ\nVí dụ: "Bác mặt trời thức dậy."`;
      }
      return `Dấu hai chấm (:) báo hiệu phần liệt kê hoặc lời nói sắp đến; dấu ngoặc kép (" ") ôm trọn lời nói trực tiếp của nhân vật ngay trong dòng!`;
    }

    if (/từ láy|từ ghép/.test(low)) {
      if (/từ láy/.test(low)) {
        return `Từ láy là từ gồm các tiếng lặp lại âm đầu, vần, hoặc cả tiếng nghe rất du dương (ví dụ: long lanh, lấp lánh, rì rào, nho nhỏ). ${nameCap} thử nghĩ 1 từ láy tả tiếng cười hoặc mưa rơi nhé!`;
      }
      return `Từ ghép là từ gồm các tiếng có nghĩa ghép lại với nhau (ví dụ: bàn ghế, học sinh, cây xanh). ${nameCap} thử tìm 1 từ ghép chỉ đồ dùng học tập nha!`;
    }

    if (/chính tả|dấu hỏi|dấu chấm|từ chỉ|danh từ|động từ|đặc điểm|sự vật/.test(low)) {
      if (/sự vật/.test(low)) {
        return `Từ chỉ sự vật là tên gọi của người, con vật, đồ vật, cây cối. ${name} thử kể 2 từ chỉ đồ vật ngay quanh con nào!`;
      }
      if (/đặc điểm/.test(low)) {
        return `Từ chỉ đặc điểm trả lời cho câu hỏi "Như thế nào?" (ví dụ: đỏ thắm, tròn xoe, hiền lành). ${name} thử tả chiếc cặp sách của mình bằng 1 từ nhé!`;
      }
      return `Tiếng Việt lớp 3 thật thú vị! ${name} đang cần mẹo về biện pháp so sánh, nhân hóa, dấu hai chấm/ngoặc kép hay tìm từ chỉ đặc điểm?`;
    }

    // 7. Chào hỏi (chỉ bắt từ nguyên vẹn để không nhầm chữ "hi" trong "hiểu")
    if (/(?:^|\s)(chào|hello|hi|hey)(?:\s|$|[!.?,])/i.test(low)) {
      return `Chào ${name}! Cú Bông rất vui được đồng hành cùng con hôm nay. Con muốn khám phá Vương quốc Toán học hay Thành phố Ngôn ngữ trước?`;
    }

    if (/^\d+$/.test(low)) {
      return `Ồ, ${name} đã tự tin đưa ra số ${low}! Con có thể gõ cả phép tính (ví dụ: 24 x 3) để Cú Bông cùng con kiểm tra cách làm nhé!`;
    }

    return `Câu hỏi này nằm ngoài mẹo học tự động của Cú Bông lúc này rồi. ${nameCap} có thể:\n` +
      `• Gõ một phép tính hoặc biểu thức lớp 3 (ví dụ: 24 x 3, 30 + 12 : 3, chu vi hình chữ nhật).\n` +
      `• Hỏi mẹo Tiếng Việt lớp 3 (ví dụ: so sánh là gì?, nhân hóa là gì?, dấu ngoặc kép).\n` +
      `• Hoặc gõ "kể chuyện" để nghe một câu chuyện ngắn nhé!`;
  }
};
