/* Mở rộng ngân hàng bài học Lớp 3 trọn vẹn HK1 & HK2 (35 tuần) – Tách biệt từng bộ sách */
(function () {
  const tb = window.GSNTextbooks || {};
  const add = (book, subj, arr) => {
    if (!tb[book]) tb[book] = { toan: [], 'tieng-viet': [] };
    if (!tb[book][subj]) tb[book][subj] = [];
    const existingIds = new Set(tb[book][subj].map(x => x.id));
    arr.forEach(item => { if (!existingIds.has(item.id)) tb[book][subj].push(item); });
    tb[book][subj].sort((a, b) => a.week - b.week);
  };

  add('kntt', 'toan', [
    {
      id: 'kntt-l3-toan-t1', subject: 'toan', semester: 1, week: 1,
      theme: 'Ôn tập và bổ sung', title: 'Ôn tập các số đến 1000 & So sánh số',
      skillKey: 'toan3-so-1000',
      objective: 'Đọc, viết, phân tích cấu tạo số có 3 chữ số và so sánh hai số.',
      foundation: 'Số có 3 chữ số gồm hàng trăm, hàng chục, hàng đơn vị.',
      explanation: 'Khi so sánh hai số có 3 chữ số, ta so sánh từ trái sang phải: hàng trăm trước, rồi hàng chục, cuối cùng hàng đơn vị.',
      example: '542 > 539 vì cùng có 5 trăm, nhưng 4 chục lớn hơn 3 chục.',
      visual: { emoji: '542  >  539', caption: 'So sánh: Trăm → Chục → Đơn vị' },
      interactive: { prompt: 'Số nào lớn nhất trong các số: 489, 498, 399, 479?', options: ['489', '498', '399', '479'], answer: '498', hint: 'Cả 3 số bắt đầu bằng 4 trăm, con so sánh chữ số hàng chục nhé!' },
      quiz: [{
        q: 'Số gồm 6 trăm, 0 chục và 8 đơn vị viết là:', visual: '6 trăm • 0 chục • 8 đơn vị',
        options: ['680', '608', '806', '68'], answer: '608',
        explain: 'Hàng trăm là 6, hàng chục là 0, hàng đơn vị là 8 → viết là 608.',
        hints: ['Nhớ giữ chữ số 0 ở hàng chục nhé!', 'Số có 3 chữ số nên không thể là 68.'],
        retest: { q: 'Trong số 745, chữ số 4 có giá trị là:', options: ['4', '40', '400', '45'], answer: '40', explain: 'Chữ số 4 ở hàng chục nên có giá trị 40.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t2', subject: 'toan', semester: 1, week: 2,
      theme: 'Ôn tập và bổ sung', title: 'Cộng, trừ các số có ba chữ số (có nhớ)',
      skillKey: 'toan3-cong-tru-3cs',
      objective: 'Thực hiện đúng phép cộng và phép trừ có nhớ trong phạm vi 1000.',
      foundation: 'Đặt tính thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục, trăm thẳng trăm.',
      explanation: 'Khi cộng: cộng từ phải sang trái, nếu tổng ≥ 10 thì nhớ 1 sang hàng kế bên. Khi trừ: nếu chữ số trên nhỏ hơn dưới thì mượn 1 chục (10 đơn vị).',
      example: '245 + 138 = 383 (5 + 8 = 13 viết 3 nhớ 1; 4 + 3 + 1 = 8; 2 + 1 = 3).',
      visual: { emoji: '  245\n+ 138\n-----\n  383', caption: 'Cộng từ phải sang trái, đừng quên phần nhớ!' },
      interactive: { prompt: 'Tính: 350 + 250 = ?', options: ['500', '600', '550', '650'], answer: '600', hint: '50 + 50 = 100, thêm 300 + 200 = 500 nữa!' },
      quiz: [{
        q: 'Tính: 462 − 135 = ?', visual: '  462\n− 135\n-----',
        options: ['327', '337', '323', '333'], answer: '327',
        explain: '12 − 5 = 7 (viết 7 nhớ 1). 6 − 3 − 1 = 2. 4 − 1 = 3 → 327.',
        hints: ['2 không trừ được 5, mượn 1 chục thành 12 − 5 = 7!', 'Nhớ trả 1 sang hàng chục: 6 − 4 = 2.'],
        retest: { q: 'Tính: 218 + 146 = ?', options: ['354', '364', '374', '362'], answer: '364', explain: '8 + 6 = 14 (viết 4 nhớ 1), 1 + 4 + 1 = 6, 2 + 1 = 3 → 364.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t6', subject: 'toan', semester: 1, week: 6,
      theme: 'Bảng nhân, bảng chia', title: 'Bảng nhân 7 và Bảng chia 7',
      skillKey: 'toan3-bang-7',
      objective: 'Thuộc bảng nhân 7, bảng chia 7 và vận dụng vào toán đố.',
      foundation: 'Mỗi tuần lễ có đúng 7 ngày.',
      explanation: '7 × 1 = 7, 7 × 2 = 14, 7 × 3 = 21, 7 × 4 = 28, 7 × 5 = 35, 7 × 6 = 42, 7 × 7 = 49, 7 × 8 = 56, 7 × 9 = 63, 7 × 10 = 70.',
      example: '4 tuần lễ có tất cả: 7 × 4 = 28 (ngày).',
      visual: { emoji: '📅 1 tuần = 7 ngày  →  4 tuần = 28 ngày', caption: 'Nhớ mối liên hệ ngược: 7 × 6 = 42 ⇒ 42 : 7 = 6' },
      interactive: { prompt: '6 tuần lễ có tất cả bao nhiêu ngày?', options: ['35 ngày', '42 ngày', '49 ngày', '48 ngày'], answer: '42 ngày', hint: 'Lấy 7 × 6 nhé!' },
      quiz: [{
        q: 'Có 56 bông hoa cắm đều vào 7 lọ. Hỏi mỗi lọ có bao nhiêu bông hoa?', visual: '56 : 7 = ?',
        options: ['6 bông', '7 bông', '8 bông', '9 bông'], answer: '8 bông',
        explain: '56 : 7 = 8 (bông hoa), vì 7 × 8 = 56.',
        hints: ['Con nhẩm xem 7 nhân với số mấy thì bằng 56?'],
        retest: { q: '63 : 7 = ?', options: ['7', '8', '9', '6'], answer: '9', explain: 'Vì 7 × 9 = 63 nên 63 : 7 = 9.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t8', subject: 'toan', semester: 1, week: 8,
      theme: 'Bảng nhân, bảng chia', title: 'Bảng nhân 8, 9 & Bảng chia 8, 9',
      skillKey: 'toan3-bang-8-9',
      objective: 'Ghi nhớ nhanh bảng nhân/chia 8 và mẹo nhân 9.',
      foundation: 'Mẹo nhân 9: tổng hai chữ số của tích (từ 9×1 đến 9×10) luôn bằng 9!',
      explanation: 'Ví dụ: 9 × 3 = 27 (2+7=9); 9 × 4 = 36 (3+6=9); 9 × 7 = 63 (6+3=9).',
      example: 'Có 72 quả táo xếp vào các túi, mỗi túi 8 quả → có 72 : 8 = 9 (túi).',
      visual: { emoji: '9 × 4 = 36  (3 + 6 = 9) ✨', caption: 'Mẹo siêu hay giúp con kiểm tra nhanh bảng nhân 9!' },
      interactive: { prompt: 'Tính nhanh: 9 × 8 = ?', options: ['63', '72', '81', '64'], answer: '72', hint: 'Chữ số hàng chục ít hơn 8 là 7, và 7 + ? = 9.' },
      quiz: [{
        q: 'Mỗi hộp có 8 cái bánh. Hỏi 7 hộp có tất cả bao nhiêu cái bánh?', visual: '8 × 7 = ?',
        options: ['48 cái', '54 cái', '56 cái', '64 cái'], answer: '56 cái',
        explain: '8 × 7 = 56 (cái bánh).',
        hints: ['8 × 6 = 48. Thêm 8 nữa là 48 + 8 = ?'],
        retest: { q: '81 : 9 = ?', options: ['8', '9', '7', '10'], answer: '9', explain: '9 × 9 = 81 nên 81 : 9 = 9.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t10', subject: 'toan', semester: 1, week: 10,
      theme: 'Nhân, chia trong phạm vi 1000', title: 'Gấp lên / Giảm đi một số lần',
      skillKey: 'toan3-gap-giam-kntt',
      objective: 'Phân biệt chính xác "hơn/kém đơn vị" và "gấp/giảm số lần".',
      foundation: 'Từ khóa: "gấp lên" → nhân (×); "giảm đi" → chia (:).',
      explanation: 'Gấp 6 lên 5 lần: 6 × 5 = 30. Giảm 30 đi 5 lần: 30 : 5 = 6.',
      example: 'Sợi dây xanh dài 8 m, sợi dây đỏ dài gấp 4 lần dây xanh → dây đỏ dài 8 × 4 = 32 m.',
      visual: { emoji: 'Gấp k lần: × k   |   Giảm k lần: : k', caption: 'Đừng nhầm với "nhiều hơn / ít hơn"!' },
      interactive: { prompt: 'Giảm số 48 đi 6 lần được:', options: ['42', '8', '6', '54'], answer: '8', hint: '48 chia 6 bằng mấy?' },
      quiz: [{
        q: 'Hùng có 12 nhãn vở. Mai có số nhãn vở giảm đi 3 lần so với Hùng. Mai có:', visual: '12 : 3 = ?',
        options: ['9 nhãn vở', '4 nhãn vở', '36 nhãn vở', '15 nhãn vở'], answer: '4 nhãn vở',
        explain: '12 : 3 = 4 (nhãn vở).',
        hints: ['"Giảm đi 3 lần" dùng phép chia 3 nhé!'],
        retest: { q: 'Gấp 9 lên 6 lần được:', options: ['15', '54', '45', '63'], answer: '54', explain: '9 × 6 = 54.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t11', subject: 'toan', semester: 1, week: 11,
      theme: 'Đo lường', title: 'Mi-li-mét (mm), Gam (g) & Đổi đơn vị đo',
      skillKey: 'toan3-do-luong',
      objective: 'Đổi thành thạo cm ↔ mm, m ↔ cm, kg ↔ g.',
      foundation: '1 cm = 10 mm • 1 m = 100 cm • 1 kg = 1000 g.',
      explanation: 'Đơn vị mm dùng đo vật rất nhỏ (bề dày đồng xu, độ dài con kiến). Đơn vị g dùng cân vật nhẹ (gói bánh, quả trứng).',
      example: '3 cm = 30 mm • 2 kg = 2000 g.',
      visual: { emoji: '1 cm = 10 mm   •   1 kg = 1000 g', caption: 'Ghi nhớ bảng đổi để tính nhanh!' },
      interactive: { prompt: '5 cm bằng bao nhiêu mm?', options: ['50 mm', '500 mm', '15 mm', '5 mm'], answer: '50 mm', hint: 'Lấy 5 × 10 mm.' },
      quiz: [{
        q: '1 kg 300 g bằng bao nhiêu gam?', visual: '1000 g + 300 g = ?',
        options: ['130 g', '1030 g', '1300 g', '3100 g'], answer: '1300 g',
        explain: '1 kg = 1000 g, cộng 300 g = 1300 g.',
        hints: ['Đổi 1 kg ra gam trước rồi cộng với 300 g nhé!'],
        retest: { q: '2 m 5 cm bằng bao nhiêu cm?', options: ['25 cm', '205 cm', '250 cm', '70 cm'], answer: '205 cm', explain: '2 m = 200 cm, cộng 5 cm = 205 cm.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t16', subject: 'toan', semester: 1, week: 16,
      theme: 'Hình học phẳng', title: 'Trung điểm đoạn thẳng, Góc vuông & Hình tròn',
      skillKey: 'toan3-hinh-hoc-co-ban',
      objective: 'Nhận biết trung điểm đoạn thẳng, tâm/bán kính/đường kính hình tròn.',
      foundation: 'Trung điểm chia đoạn thẳng thành 2 phần bằng nhau. Đường kính gấp 2 lần bán kính.',
      explanation: 'Nếu O là tâm hình tròn, bán kính OA = 4 cm thì đường kính AB = 4 × 2 = 8 cm.',
      example: 'Dùng ê-ke để kiểm tra một góc có phải góc vuông hay không.',
      visual: { emoji: '⭕ Đường kính = Bán kính × 2', caption: 'Tâm O là trung điểm của đường kính' },
      interactive: { prompt: 'Hình tròn có bán kính 5 cm thì đường kính dài:', options: ['5 cm', '10 cm', '20 cm', '15 cm'], answer: '10 cm', hint: 'Đường kính luôn gấp 2 lần bán kính.' },
      quiz: [{
        q: 'M là trung điểm đoạn thẳng AB dài 16 cm. Độ dài đoạn AM là:', visual: 'A —— M —— B (16 cm)',
        options: ['6 cm', '8 cm', '10 cm', '32 cm'], answer: '8 cm',
        explain: 'AM = MB = 16 : 2 = 8 cm.',
        hints: ['Trung điểm chia đoạn AB thành 2 nửa bằng nhau!'],
        retest: { q: 'Đường kính hình tròn dài 14 cm. Bán kính dài:', options: ['7 cm', '28 cm', '10 cm', '12 cm'], answer: '7 cm', explain: '14 : 2 = 7 cm.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t20', subject: 'toan', semester: 2, week: 20,
      theme: 'Số đến 10.000 & Số La Mã', title: 'Các số trong phạm vi 10.000 & Chữ số La Mã',
      skillKey: 'toan3-la-ma-10000',
      objective: 'Đọc đúng chữ số La Mã cơ bản từ I đến XX và số có 4 chữ số.',
      foundation: 'I = 1, V = 5, X = 10. Viết bên trái thì trừ (IV = 4, IX = 9); viết bên phải thì cộng (VI = 6, XI = 11).',
      explanation: 'Trên mặt đồng hồ cổ thường dùng số La Mã: III (3), VI (6), IX (9), XII (12).',
      example: 'XIV = 10 + 4 = 14 • XIX = 10 + 9 = 19.',
      visual: { emoji: 'I=1  V=5  X=10  |  IV=4  IX=9  XII=12', caption: 'Thường gặp trên mặt đồng hồ và số chương sách!' },
      interactive: { prompt: 'Số La Mã "IX" là số mấy?', options: ['4', '6', '9', '11'], answer: '9', hint: 'I đứng trước X nghĩa là 10 − 1.' },
      quiz: [{
        q: 'Số 14 viết bằng chữ số La Mã là:', visual: '10 + 4 = ?',
        options: ['XVI', 'XIV', 'XIII', 'XIX'], answer: 'XIV',
        explain: '10 là X, 4 là IV → ghép lại là XIV.',
        hints: ['X là 10, còn 4 viết là IV nhé!'],
        retest: { q: 'Số La Mã "XII" là số:', options: ['11', '12', '13', '15'], answer: '12', explain: '10 + 2 = 12.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t23', subject: 'toan', semester: 2, week: 23,
      theme: 'Phép tính trong phạm vi 10.000', title: 'Nhân, chia số có 4 chữ số với số có 1 chữ số',
      skillKey: 'toan3-nhan-chia-4cs',
      objective: 'Đặt tính nhân và chia số có 4 chữ số cho số có 1 chữ số.',
      foundation: 'Nhân từ phải sang trái; chia từ trái sang phải.',
      explanation: 'Ví dụ: 1200 × 3 = 3600. Với phép chia 4800 : 4 = 1200.',
      example: 'Mỗi ngày nhà máy làm 1200 hộp sữa. 2 ngày làm được 2400 hộp sữa.',
      visual: { emoji: '1200 × 3 = 3600   |   4800 : 4 = 1200', caption: 'Nhân phải→trái • Chia trái→phải' },
      interactive: { prompt: 'Tính nhẩm: 2000 × 4 = ?', options: ['6000', '8000', '800', '2004'], answer: '8000', hint: '2 nghìn × 4 = 8 nghìn.' },
      quiz: [{
        q: 'Tính: 1020 × 3 = ?', visual: '1020 × 3 = ?',
        options: ['3060', '3600', '3020', '3050'], answer: '3060',
        explain: '3×0=0, 3×2=6, 3×0=0, 3×1=3 → 3060.',
        hints: ['Nhân lần lượt từng chữ số từ phải sang trái nhé!'],
        retest: { q: 'Tính nhẩm: 6300 : 3 = ?', options: ['2000', '2100', '2010', '2300'], answer: '2100', explain: '6:3=2, 3:3=1 → 2100.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t29', subject: 'toan', semester: 2, week: 29,
      theme: 'Thời gian & Tiền Việt Nam', title: 'Xem đồng hồ chính xác đến phút & Tiền Việt Nam',
      skillKey: 'toan3-thoi-gian-tien',
      objective: 'Đọc giờ đúng trên đồng hồ kim và tính tiền mua hàng, tiền thừa.',
      foundation: '1 giờ = 60 phút. Mỗi khoảng số trên mặt đồng hồ tương ứng 5 phút.',
      explanation: 'Khi kim dài chỉ số 3 là 15 phút, chỉ số 6 là 30 phút (rưỡi), chỉ số 9 là 45 phút (hoặc kém 15).',
      example: 'Mua quyển vở 8.000 đồng, đưa cô bán hàng 10.000 đồng → nhận lại 2.000 đồng tiền thừa.',
      visual: { emoji: '🕒 3 giờ 15 phút  •  💵 10.000đ − 8.000đ = 2.000đ', caption: 'Kỹ năng dùng mỗi ngày!' },
      interactive: { prompt: 'Kim ngắn qua số 4, kim dài chỉ số 6 là mấy giờ?', options: ['4 giờ 6 phút', '4 giờ 30 phút', '6 giờ 20 phút', '4 giờ 15 phút'], answer: '4 giờ 30 phút', hint: '6 × 5 = 30 phút.' },
      quiz: [{
        q: 'An mua 1 cây bút giá 6.000 đồng. An đưa 10.000 đồng. Cô bán hàng trả lại An bao nhiêu?', visual: '10.000 − 6.000 = ?',
        options: ['3.000 đồng', '4.000 đồng', '5.000 đồng', '6.000 đồng'], answer: '4.000 đồng',
        explain: '10.000 − 6.000 = 4.000 (đồng).',
        hints: ['Lấy số tiền đã đưa trừ đi giá tiền cây bút!'],
        retest: { q: '1 giờ 20 phút bằng bao nhiêu phút?', options: ['70 phút', '80 phút', '90 phút', '120 phút'], answer: '80 phút', explain: '60 + 20 = 80 phút.' }
      }]
    },
    {
      id: 'kntt-l3-toan-t33', subject: 'toan', semester: 2, week: 33,
      theme: 'Số đến 100.000 & Ôn tập cuối năm', title: 'Bài toán rút về đơn vị (2 bước tính)',
      skillKey: 'toan3-rut-ve-don-vi',
      objective: 'Giải thành thạo bài toán rút về đơn vị (tìm giá trị 1 phần trước).',
      foundation: 'Bước 1: Tìm giá trị của 1 đơn vị (phép chia). Bước 2: Tìm giá trị của nhiều đơn vị (phép nhân).',
      explanation: 'Ví dụ: 3 hộp có 18 cái bánh. Hỏi 5 hộp có mấy cái? → B1: 1 hộp có 18 : 3 = 6 cái. B2: 5 hộp có 6 × 5 = 30 cái.',
      example: 'Mua 4 quyển vở hết 28.000 đồng. Mua 2 quyển hết 14.000 đồng.',
      visual: { emoji: 'B1: Tìm 1 phần (:)  →  B2: Tìm n phần (×)', caption: 'Bí quyết giải toán lời văn 2 bước lớp 3!' },
      interactive: { prompt: '3 túi có 21 quả cam. Vậy 1 túi có bao nhiêu quả cam?', options: ['6 quả', '7 quả', '8 quả', '18 quả'], answer: '7 quả', hint: 'Lấy 21 chia 3 nhé!' },
      quiz: [{
        q: 'Có 24 cái bút xếp đều vào 4 hộp. Hỏi 7 hộp như thế có bao nhiêu cái bút?', visual: '24 : 4 = ?  →  ? × 7 = ?',
        options: ['36 cái', '42 cái', '48 cái', '28 cái'], answer: '42 cái',
        explain: 'B1: 1 hộp có 24 : 4 = 6 cái. B2: 7 hộp có 6 × 7 = 42 cái.',
        hints: ['Bước 1: Tìm số bút trong 1 hộp (24 : 4 = 6).', 'Bước 2: Nhân với 7 hộp nhé!'],
        retest: { q: '2 bao gạo nặng 20 kg. Hỏi 5 bao gạo như thế nặng bao nhiêu kg?', options: ['40 kg', '50 kg', '60 kg', '45 kg'], answer: '50 kg', explain: '1 bao = 10 kg → 5 bao = 50 kg.' }
      }]
    }
  ]);

  add('kntt', 'tieng-viet', [
    {
      id: 'kntt-l3-tv-t2', subject: 'tieng-viet', semester: 1, week: 2,
      theme: 'Những trải nghiệm thú vị', title: 'Từ chỉ sự vật, hoạt động, đặc điểm',
      skillKey: 'tv3-tu-loai-cb',
      objective: 'Phân biệt chính xác 3 nhóm từ cơ bản trong câu văn lớp 3.',
      foundation: 'Sự vật (tên người/vật/cây/con) • Hoạt động (việc làm) • Đặc điểm (màu sắc/hình dáng/tính nết).',
      explanation: 'Giúp bé mở rộng vốn từ và diễn đạt câu văn rõ nghĩa.',
      example: '"Bạn nhỏ (sự vật) nhanh nhẹn (đặc điểm) quét nhà (hoạt động)."',
      visual: { emoji: '👦 sự vật  •  🧹 hoạt động  •  ⚡ đặc điểm', caption: 'Kiểm tra mỗi từ trả lời cho câu hỏi nào!' },
      interactive: { prompt: 'Từ nào là từ chỉ HOẠT ĐỘNG?', options: ['Xanh biếc', 'Tưới cây', 'Quyển vở', 'Chăm chỉ'], answer: 'Tưới cây', hint: 'Tìm việc bé có thể làm bằng tay!' },
      quiz: [{
        q: 'Nhóm nào chỉ toàn từ chỉ ĐẶC ĐIỂM?', visual: '🎨 Màu sắc • Hình dáng • Tính nết',
        options: ['Đỏ thắm, tròn xoe, hiền lành', 'Chạy bộ, ca hát, viết bài', 'Bàn học, cái cặp, bút chì', 'Con mèo, chim sẻ, bông hoa'],
        answer: 'Đỏ thắm, tròn xoe, hiền lành',
        explain: 'Cả 3 từ đều miêu tả màu sắc, hình dáng và tính nết.',
        hints: ['Tìm nhóm trả lời cho câu hỏi "Như thế nào?" nhé!'],
        retest: { q: 'Từ "chăm chỉ" thuộc nhóm nào?', options: ['Sự vật', 'Hoạt động', 'Đặc điểm', 'Tên riêng'], answer: 'Đặc điểm', explain: '"Chăm chỉ" chỉ tính nết (đặc điểm).' }
      }]
    },
    {
      id: 'kntt-l3-tv-t8', subject: 'tieng-viet', semester: 1, week: 8,
      theme: 'Mái trường mến yêu', title: 'Dấu phẩy liệt kê & Từ ngữ về trường học',
      skillKey: 'tv3-dau-phay',
      objective: 'Dùng dấu phẩy để ngăn cách các từ cùng loại trong câu.',
      foundation: 'Khi kể 3 sự vật hoặc hoạt động liên tiếp, ta dùng dấu phẩy (,) giữa các từ.',
      explanation: 'Ví dụ: "Cặp sách của em có sách, vở, bút chì và thước kẻ."',
      example: 'Dấu phẩy giúp câu văn ngắt nhịp rõ ràng, dễ đọc.',
      visual: { emoji: 'sách ,  vở ,  bút chì  và  thước kẻ .', caption: 'Ngắt nhịp liệt kê thật gọn gàng!' },
      interactive: { prompt: 'Nên đặt dấu phẩy vào đâu: "Em thích học Toán Tiếng Việt và Âm nhạc."?', options: ['Sau "Toán"', 'Sau "Em"', 'Sau "học"', 'Không cần'], answer: 'Sau "Toán"', hint: 'Ngăn cách giữa tên các môn học nhé!' },
      quiz: [{
        q: 'Câu nào dùng dấu phẩy ĐÚNG?', visual: '📝 Kiểm tra dấu ngắt nhịp',
        options: ['Cô giáo em rất dịu dàng, hiền hậu.', 'Cô giáo, em rất dịu dàng hiền hậu.', 'Cô giáo em, rất dịu dàng hiền hậu.'],
        answer: 'Cô giáo em rất dịu dàng, hiền hậu.',
        explain: 'Dấu phẩy ngăn cách hai từ chỉ đặc điểm cùng chức năng: "dịu dàng, hiền hậu".',
        hints: ['Hai từ chỉ đặc điểm của cô giáo đứng cạnh nhau là gì?'],
        retest: { q: 'Dấu phẩy dùng để làm gì trong câu liệt kê?', options: ['Kết thúc câu', 'Ngăn cách các bộ phận cùng chức năng', 'Đặt câu hỏi'], answer: 'Ngăn cách các bộ phận cùng chức năng', explain: 'Đúng rồi!' }
      }]
    },
    {
      id: 'kntt-l3-tv-t15', subject: 'tieng-viet', semester: 1, week: 15,
      theme: 'Những người bạn nhỏ', title: 'Chính tả phân biệt s / x và ch / tr',
      skillKey: 'tv3-chinh-ta-sx',
      objective: 'Viết đúng các từ thông dụng dễ nhầm s/x, ch/tr.',
      foundation: 'Đọc chậm để cảm nhận âm và kiểm tra nghĩa của từ.',
      explanation: 'Ví dụ: "chia sẻ" (s), "xe đạp" (x), "sáng suốt" (s), "trồng cây" (tr), "chăm sóc" (ch).',
      example: 'Bác nông dân trồng cây xanh ở sân trường.',
      visual: { emoji: '🌳 trồng cây (tr)  •  🤝 chia sẻ (s)  •  🚲 xe đạp (x)', caption: 'Ghi nhớ theo cặp từ quen thuộc!' },
      interactive: { prompt: 'Từ nào viết ĐÚNG chính tả?', options: ['chăm só', 'sáng xuốt', 'chia sẻ', 'trăm chỉ'], answer: 'chia sẻ', hint: '"chia sẻ" viết với âm s.' },
      quiz: [{
        q: 'Chọn câu viết đúng chính tả hoàn toàn:', visual: '✨ Soát lỗi chính tả',
        options: ['Buổi sáng, chim sẻ hót líu lo trên cành tre.', 'Buổi xáng, chim xẻ hót líu lo trên cành che.', 'Buổi sáng, chim xẻ hót líu lo trên cành tre.'],
        answer: 'Buổi sáng, chim sẻ hót líu lo trên cành tre.',
        explain: 'Đúng cả 3 từ: buổi sáng (s), chim sẻ (s), cành tre (tr).',
        hints: ['Kiểm tra lần lượt: sáng/xáng, sẻ/xẻ, tre/che nhé!'],
        retest: { q: 'Điền âm đúng: "...ồng cây gây rừng"', options: ['ch', 'tr', 's', 'x'], answer: 'tr', explain: '"trồng cây" viết với tr.' }
      }]
    },
    {
      id: 'kntt-l3-tv-t20', subject: 'tieng-viet', semester: 2, week: 20,
      theme: 'Sắc màu em yêu', title: 'Biện pháp nhân hóa trong thơ và văn',
      skillKey: 'tv3-nhan-hoa-kntt',
      objective: 'Nhận biết sự vật được nhân hóa và nêu tác dụng làm câu văn sinh động.',
      foundation: 'Nhân hóa = gọi/tả đồ vật, con vật, cây cối như con người.',
      explanation: '3 cách thường gặp: gọi như người (chị gió, bác gà trống), tả hoạt động của người (thức dậy, mỉm cười), trò chuyện như người.',
      example: '"Ông mặt trời rắc những sợi nắng vàng xuống cánh đồng."',
      visual: { emoji: '🌻 Hoa hướng dương mỉm cười đón nắng', caption: 'Sự vật trở nên gần gũi như người bạn!' },
      interactive: { prompt: 'Từ nào thể hiện nhân hóa trong "Bác trống trường gọi học sinh vào lớp"?', options: ['học sinh', 'Bác, gọi', 'vào lớp', 'trường'], answer: 'Bác, gọi', hint: 'Gọi cái trống là "Bác" và tả hành động "gọi".' },
      quiz: [{
        q: 'Câu nào có biện pháp nhân hóa?', visual: '📚 Đọc kỹ từng câu',
        options: ['Quyển sách này rất dày.', 'Chị mưa tưới mát cho hàng cây.', 'Trời hôm nay nhiều mây.'],
        answer: 'Chị mưa tưới mát cho hàng cây.',
        explain: 'Gọi mưa là "chị" và tả mưa như người đang tưới cây.',
        hints: ['Tìm câu có từ gọi người gắn với thiên nhiên!'],
        retest: { q: 'Mục đích chính của nhân hóa là gì?', options: ['Làm câu dài hơn', 'Làm sự vật gần gũi, sinh động hơn', 'Thay thế dấu chấm'], answer: 'Làm sự vật gần gũi, sinh động hơn', explain: 'Chính xác!' }
      }]
    },
    {
      id: 'kntt-l3-tv-t23', subject: 'tieng-viet', semester: 2, week: 23,
      theme: 'Bài học từ cuộc sống', title: 'Câu kể (.), Câu hỏi (?), Câu cảm (!), Câu khiến (!)',
      skillKey: 'tv3-4-loai-cau',
      objective: 'Phân biệt đúng 4 kiểu câu cơ bản theo mục đích nói.',
      foundation: 'Kể → . | Hỏi → ? | Cảm (bộc lộ cảm xúc) → ! | Khiến (nhờ, bảo, khuyên) → !.',
      explanation: 'Chú ý từ khóa: Câu khiến thường có hãy, đừng, chớ, nhé, nào. Câu cảm thường có ôi, chao, quá, lắm, tuyệt.',
      example: '• Ôi, bông hoa đẹp quá! (câu cảm)\n• Con hãy giữ gìn vệ sinh nhé! (câu khiến)',
      visual: { emoji: '. Kể   |   ? Hỏi   |   ! Cảm & Khiến', caption: 'Nhìn từ khóa và cảm xúc của câu!' },
      interactive: { prompt: 'Câu "Bạn ơi, cho mình mượn cục tẩy nhé!" là kiểu câu gì?', options: ['Câu kể', 'Câu hỏi', 'Câu khiến', 'Câu cảm'], answer: 'Câu khiến', hint: 'Đây là lời nhờ vả bạn cho mượn đồ.' },
      quiz: [{
        q: 'Câu nào là CÂU CẢM?', visual: '😮 Bộc lộ cảm xúc',
        options: ['Chao ôi, bức tranh của bạn đẹp tuyệt!', 'Bạn vẽ bức tranh này khi nào?', 'Bạn hãy cất màu vẽ đi nhé!'],
        answer: 'Chao ôi, bức tranh của bạn đẹp tuyệt!',
        explain: 'Có từ "Chao ôi", "đẹp tuyệt" và dấu chấm than (!).',
        hints: ['Tìm câu thể hiện sự ngạc nhiên, khen ngợi nhé!'],
        retest: { q: 'Cuối câu "Em đừng quên mang áo mưa nhé" đặt dấu gì?', options: ['Dấu hỏi (?)', 'Dấu chấm than (!)', 'Dấu phẩy (,)'], answer: 'Dấu chấm than (!)', explain: 'Đây là câu khiến nên đặt dấu chấm than (!).' }
      }]
    },
    {
      id: 'kntt-l3-tv-t27', subject: 'tieng-viet', semester: 2, week: 27,
      theme: 'Đất nước ngàn năm', title: 'Từ cùng nghĩa & Từ trái nghĩa',
      skillKey: 'tv3-dong-trai-nghia',
      objective: 'Tìm được các cặp từ trái nghĩa và gần nghĩa quen thuộc.',
      foundation: 'Từ trái nghĩa có nghĩa đối lập nhau (cao ↔ thấp). Từ gần nghĩa/cùng nghĩa có nghĩa giống nhau (chăm chỉ ≈ siêng năng).',
      explanation: 'Dùng từ trái nghĩa giúp làm nổi bật sự khác biệt khi kể chuyện hoặc miêu tả.',
      example: 'Sáng ↔ tối • Nhanh ↔ chậm • Vui vẻ ↔ buồn bã.',
      visual: { emoji: '☀️ Sáng ↔ 🌙 Tối   |   🐢 Chậm ↔ 🐇 Nhanh', caption: 'Hai mặt đối lập tạo cặp từ trái nghĩa!' },
      interactive: { prompt: 'Từ trái nghĩa với "chăm chỉ" là:', options: ['Siêng năng', 'Lười biếng', 'Cần cù', 'Cố gắng'], answer: 'Lười biếng', hint: 'Đối lập với việc chịu khó học tập/làm việc.' },
      quiz: [{
        q: 'Cặp từ nào là cặp từ TRÁI NGHĨA?', visual: '↔ Tìm cặp nghĩa đối lập',
        options: ['Chăm chỉ – siêng năng', 'Dũng cảm – nhút nhát', 'Yêu thương – quý mến', 'Rộng lớn – mênh mông'],
        answer: 'Dũng cảm – nhút nhát',
        explain: 'Dũng cảm đối lập nghĩa với nhút nhát.',
        hints: ['3 cặp còn lại đều có nghĩa giống nhau đấy!'],
        retest: { q: 'Từ gần nghĩa với "hiền lành" là:', options: ['Dữ tợn', 'Hiền hậu', 'Nóng tính'], answer: 'Hiền hậu', explain: 'Hiền hậu gần nghĩa với hiền lành.' }
      }]
    },
    {
      id: 'kntt-l3-tv-t30', subject: 'tieng-viet', semester: 2, week: 30,
      theme: 'Trái Đất của chúng mình', title: 'Viết đoạn văn ngắn tả đồ vật hoặc kể việc làm tốt',
      skillKey: 'tv3-doan-van',
      objective: 'Nắm bố cục 3 phần của đoạn văn ngắn lớp 3 (5–7 câu).',
      foundation: 'Mở đầu (giới thiệu) → Thân đoạn (tả đặc điểm / kể chi tiết) → Kết thúc (cảm nghĩ của em).',
      explanation: 'Câu đầu đoạn nhớ viết lùi vào 1 ô và viết hoa. Kết thúc mỗi câu có dấu chấm rõ ràng.',
      example: 'Mở: "Chiếc cặp sách màu xanh là người bạn thân của em." → Thân: tả dáng, ngăn, công dụng → Kết: "Em rất giữ gìn chiếc cặp."',
      visual: { emoji: '1️⃣ Mở đầu → 2️⃣ Chi tiết → 3️⃣ Cảm nghĩ', caption: 'Viết ngắn gọn, rõ ý, đủ dấu câu!' },
      interactive: { prompt: 'Câu mở đầu một đoạn văn cần trình bày thế nào?', options: ['Viết lùi vào 1 ô và viết hoa chữ đầu', 'Viết sát lề và không viết hoa', 'Không cần dấu chấm'], answer: 'Viết lùi vào 1 ô và viết hoa chữ đầu', hint: 'Quy tắc trình bày đoạn văn đẹp trong vở Tiếng Việt.' },
      quiz: [{
        q: 'Câu "Em rất yêu quý chiếc hộp bút mẹ tặng và sẽ giữ gìn nó cẩn thận." phù hợp đặt ở phần nào của đoạn văn?', visual: '📄 Bố cục đoạn văn',
        options: ['Câu mở đầu', 'Câu nêu cảm nghĩ kết thúc đoạn', 'Phần tiêu đề'],
        answer: 'Câu nêu cảm nghĩ kết thúc đoạn',
        explain: 'Câu nêu tình cảm, lời hứa giữ gìn thường đứng cuối đoạn.',
        hints: ['Câu này có từ "rất yêu quý" và "sẽ giữ gìn".'],
        retest: { q: 'Để đoạn văn sinh động hơn, em nên thêm gì?', options: ['Câu văn lặp lại giống hệt', 'Từ chỉ đặc điểm hoặc phép so sánh', 'Bỏ hết dấu chấm'], answer: 'Từ chỉ đặc điểm hoặc phép so sánh', explain: 'Chính xác!' }
      }]
    },
    {
      id: 'kntt-l3-tv-t34', subject: 'tieng-viet', semester: 2, week: 34,
      theme: 'Ôn tập cuối năm', title: 'Đọc hiểu & Rút ra ý chính của đoạn văn',
      skillKey: 'tv3-doc-hieu',
      objective: 'Biết tìm ý chính và bài học từ một đoạn văn ngắn.',
      foundation: 'Khi đọc, hãy gạch chân: Nhân vật là ai? Chuyện gì xảy ra? Thông điệp là gì?',
      explanation: 'Đọc chậm 2 lần giúp con hiểu sâu và trả lời đúng cả câu hỏi suy luận.',
      example: 'Đoạn văn kể việc bạn Nam nhặt rác ở sân trường → Ý chính: ý thức bảo vệ môi trường xanh – sạch – đẹp.',
      visual: { emoji: '👀 Đọc kỹ → 🔍 Tìm ý chính → 💡 Rút bài học', caption: 'Kỹ năng học tốt mọi môn!' },
      interactive: { prompt: 'Đọc nhanh đoạn: "Cây xanh cho bóng mát, lọc không khí và giữ đất." Ý chính là:', options: ['Lợi ích của cây xanh', 'Cách trồng hoa hồng', 'Mùa thu đẹp lắm'], answer: 'Lợi ích của cây xanh', hint: 'Cả câu đều liệt kê những điều tốt cây xanh mang lại.' },
      quiz: [{
        q: 'Nếu đoạn văn kể về một bạn nhỏ biết nhường chỗ cho cụ già trên xe buýt, bài học là:', visual: '🚌 Việc làm đẹp',
        options: ['Không nên đi xe buýt', 'Kính trọng và giúp đỡ người lớn tuổi', 'Chạy nhanh để giành ghế'],
        answer: 'Kính trọng và giúp đỡ người lớn tuổi',
        explain: 'Hành động nhường chỗ thể hiện sự lễ phép, quan tâm người lớn tuổi.',
        hints: ['Đoạn văn khen ngợi đức tính tốt nào?'],
        retest: { q: 'Khi gặp một từ mới chưa hiểu trong bài đọc, con nên làm gì?', options: ['Bỏ qua luôn', 'Đọc cả câu xung quanh để đoán nghĩa rồi hỏi thêm', 'Gấp sách lại'], answer: 'Đọc cả câu xung quanh để đoán nghĩa rồi hỏi thêm', explain: 'Cách học rất thông minh!' }
      }]
    }
  ]);

  // Mở rộng HK2 cho Chân trời sáng tạo & Cánh Diều (tách biệt, không trộn với KNTT)
  add('ctst', 'toan', [
    {
      id: 'ctst-l3-toan-t22', subject: 'toan', semester: 2, week: 22,
      theme: 'Chu vi, diện tích hình phẳng', title: 'Chu vi và Diện tích hình vuông (CTST)',
      skillKey: 'toan3-ctst-hv',
      objective: 'Áp dụng đúng công thức P = cạnh × 4 và S = cạnh × cạnh.',
      foundation: 'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông.',
      explanation: 'Với cạnh 6 cm: Chu vi = 6 × 4 = 24 cm; Diện tích = 6 × 6 = 36 cm².',
      example: 'Khăn tay hình vuông cạnh 20 cm có chu vi 80 cm.',
      visual: { emoji: '▢ P = c × 4  |  S = c × c', caption: 'Cẩn thận đơn vị cm và cm²!' },
      interactive: { prompt: 'Diện tích hình vuông cạnh 4 cm là:', options: ['16 cm', '16 cm²', '8 cm²', '12 cm²'], answer: '16 cm²', hint: '4 × 4 = 16 và đơn vị diện tích là cm².' },
      quiz: [{
        q: 'Một viên gạch hình vuông cạnh 9 cm. Chu vi viên gạch là:', visual: 'c = 9 cm → P = ?',
        options: ['36 cm', '81 cm²', '18 cm', '27 cm'], answer: '36 cm',
        explain: 'P = 9 × 4 = 36 cm.',
        hints: ['Chu vi lấy cạnh nhân 4 nhé!'],
        retest: { q: 'Diện tích hình vuông cạnh 7 cm là:', options: ['28 cm²', '49 cm²', '14 cm²'], answer: '49 cm²', explain: '7 × 7 = 49 cm².' }
      }]
    }
  ]);

  add('cd', 'toan', [
    {
      id: 'cd-l3-toan-t25', subject: 'toan', semester: 2, week: 25,
      theme: 'Các số trong phạm vi 100.000', title: 'Tính giá trị biểu thức có dấu ngoặc (Cánh Diều)',
      skillKey: 'toan3-cd-ngoac',
      objective: 'Thực hiện đúng biểu thức có chứa dấu ngoặc ( ).',
      foundation: 'Luôn ưu tiên tính phần trong ngoặc trước tiên.',
      explanation: 'Ví dụ: (12 + 8) × 3 = 20 × 3 = 60.',
      example: '40 : (10 − 5) = 40 : 5 = 8.',
      visual: { emoji: '(12 + 8) × 3 = 20 × 3 = 60', caption: 'Trong ngoặc trước, ngoài ngoặc sau!' },
      interactive: { prompt: 'Tính: (15 − 5) × 4 = ?', options: ['40', '20', '35', '50'], answer: '40', hint: '15 − 5 = 10, rồi nhân 4.' },
      quiz: [{
        q: 'Giá trị của biểu thức 60 : (3 + 3) là:', visual: '60 : [3 + 3] = ?',
        options: ['23', '10', '6', '12'], answer: '10',
        explain: 'Trong ngoặc 3 + 3 = 6; sau đó 60 : 6 = 10.',
        hints: ['Tính 3 + 3 trong ngoặc trước nhé!'],
        retest: { q: '(8 + 7) × 2 = ?', options: ['22', '30', '28'], answer: '30', explain: '15 × 2 = 30.' }
      }]
    }
  ]);

  window.GSNTextbooks = tb;

  // Thư viện truyện nhí (có đọc thành tiếng + câu hỏi đọc hiểu)
  window.GSNLibrary = [
    {
      id: 'story-1', title: 'Chiếc ô nhỏ ngày mưa',
      text: 'Chiều tan học, trời bất ngờ đổ mưa rào. Minh có một chiếc ô nhỏ. Thấy bạn Lan đứng nép dưới hiên trường không có ô, Minh liền chạy lại che chung cho bạn dù một bên vai mình hơi ướt. Về nhà, mẹ khen Minh biết quan tâm và chia sẻ với bạn bè.',
      q: 'Vì sao mẹ lại khen Minh?',
      options: ['Vì Minh chạy thật nhanh', 'Vì Minh biết chia sẻ ô che mưa cùng bạn', 'Vì Minh đi học về muộn'],
      answer: 'Vì Minh biết chia sẻ ô che mưa cùng bạn'
    },
    {
      id: 'story-2', title: 'Hạt giống kiên nhẫn',
      text: 'An gieo một hạt đậu nhỏ vào chậu đất. Ngày thứ nhất chưa thấy gì, ngày thứ hai cũng chưa. An suýt bỏ cuộc nhưng bà dặn: "Mỗi ngày tưới vừa đủ nước và kiên nhẫn chờ nhé!" Đến ngày thứ năm, một mầm xanh tươi vươn lên đón ánh nắng buổi sáng.',
      q: 'Câu chuyện khuyên em điều gì?',
      options: ['Làm việc gì cũng cần kiên nhẫn', 'Không nên tưới nước cho cây', 'Gieo hạt sẽ nảy mầm ngay lập tức'],
      answer: 'Làm việc gì cũng cần kiên nhẫn'
    },
    {
      id: 'story-3', title: 'Bác đồng hồ đúng giờ',
      text: 'Mỗi sáng đúng 6 giờ, bác đồng hồ báo thức reo vang: "Tích tắc, dậy đi học nào!". Nhờ có thói quen đi ngủ đúng giờ và chuẩn bị cặp từ tối hôm trước, Bảo không bao giờ đến lớp trễ và luôn có buổi sáng thật vui vẻ.',
      q: 'Nhờ đâu Bảo không bao giờ đi học trễ?',
      options: ['Vì ngủ dậy thật trễ', 'Vì ngủ đúng giờ và chuẩn bị cặp từ tối hôm trước', 'Vì không mang cặp sách'],
      answer: 'Vì ngủ đúng giờ và chuẩn bị cặp từ tối hôm trước'
    },
    {
      id: 'story-4', title: 'Chú sóc tiết kiệm',
      text: 'Vào mùa thu, trong khi nhiều bạn mải chơi, Sóc Nâu chăm chỉ nhặt hạt dẻ cất gọn vào hốc cây. Khi mùa đông lạnh giá kéo đến, Sóc Nâu không những đủ thức ăn mà còn chia sẻ hạt dẻ ấm áp với các bạn xung quanh.',
      q: 'Thói quen tốt của Sóc Nâu là gì?',
      options: ['Mải chơi cả ngày', 'Chăm chỉ tiết kiệm và biết sẻ chia', 'Giấu kín đồ ăn không chia ai'],
      answer: 'Chăm chỉ tiết kiệm và biết sẻ chia'
    }
  ];
})();
