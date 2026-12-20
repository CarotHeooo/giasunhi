/* Ngân hàng bài học Toán & Tiếng Việt lớp 3 tách biệt 3 bộ sách (không trộn lẫn thứ tự) */
/* Mỗi bài gồm đủ 12 thành phần sư phạm */

window.GSNTextbooks = {
  kntt: {
    toan: [
      {
        id: 'kntt-l3-toan-t4',
        subject: 'toan',
        semester: 1,
        week: 4,
        theme: 'Bảng nhân, bảng chia',
        title: 'Bảng nhân 6 & Nhân số có hai chữ số với số có một chữ số',
        skillKey: 'toan3-nhan-2-chu-so',
        objective: 'Thuộc bảng nhân 6 và biết đặt tính, nhân số có hai chữ số với số có một chữ số.',
        foundation: 'Trong phép nhân 24 × 3: ta nhân từ phải sang trái — hàng đơn vị trước, hàng chục sau.',
        explanation: 'Để tính 24 × 3: Bước 1 lấy 3 × 4 = 12 (viết 2, nhớ 1). Bước 2 lấy 3 × 2 = 6, thêm 1 bằng 7 (viết 7). Vậy 24 × 3 = 72.',
        example: 'Mỗi hộp có 24 bút màu. Mẹ mua 3 hộp như thế thì có tất cả 24 × 3 = 72 chiếc bút màu.',
        visual: { emoji: '  24\n×  3\n----\n  72', caption: '3 × 4 = 12 (viết 2, nhớ 1) • 3 × 2 = 6, thêm 1 = 7' },
        interactive: {
          prompt: 'Thử tính nhẩm bảng nhân 6: 6 × 7 bằng bao nhiêu?',
          options: ['36', '42', '48', '40'],
          answer: '42',
          hint: 'Con nhớ 6 × 6 = 36 rồi cộng thêm 6 nhé!'
        },
        quiz: [
          {
            q: 'Tính: 16 × 4 = ?',
            visual: '  16\n×  4\n----',
            options: ['54', '64', '46', '68'],
            answer: '64',
            explain: '4 × 6 = 24 (viết 4, nhớ 2). 4 × 1 = 4, thêm 2 = 6. Vậy 16 × 4 = 64.',
            hints: [
              'Con nhân hàng đơn vị trước nhé: 4 × 6 bằng mấy?',
              '4 × 6 = 24 → viết 4 ở hàng đơn vị, nhớ 2 sang hàng chục.',
              'Hàng chục: 4 × 1 = 4, cộng thêm 2 nhớ là 6!',
              'Ghép 6 chục với 4 đơn vị là số nào nào?'
            ],
            retest: {
              q: 'Câu tương tự: 18 × 3 = ?',
              options: ['44', '54', '56', '64'],
              answer: '54',
              explain: '3 × 8 = 24 (viết 4 nhớ 2). 3 × 1 + 2 = 5 → 54.'
            }
          },
          {
            q: 'Mỗi hàng ghế xếp 6 bạn học sinh. Hỏi 8 hàng ghế có tất cả bao nhiêu bạn?',
            visual: '6 × 8 = ?',
            options: ['42 bạn', '46 bạn', '48 bạn', '54 bạn'],
            answer: '48 bạn',
            explain: 'Lấy 6 × 8 = 48 bạn học sinh.',
            hints: [
              'Mỗi hàng có 6 bạn, có 8 hàng thì con dùng phép nhân nhé!',
              'Ví dụ 6 × 7 = 42. Thêm 1 hàng 6 bạn nữa là 42 + 6.',
              '42 + 6 bằng mấy nhỉ?'
            ],
            retest: {
              q: 'Câu tương tự: 6 × 9 = ?',
              options: ['52', '54', '56', '48'],
              answer: '54',
              explain: '6 × 8 = 48, thêm 6 nữa là 54.'
            }
          }
        ]
      },
      {
        id: 'kntt-l3-toan-t13',
        subject: 'toan',
        semester: 1,
        week: 13,
        theme: 'Làm quen với biểu thức số',
        title: 'Tính giá trị biểu thức (Thứ tự thực hiện phép tính)',
        skillKey: 'toan3-bieu-thuc',
        objective: 'Nắm vững quy tắc nhân chia trước – cộng trừ sau, và ưu tiên trong ngoặc trước.',
        foundation: 'Nếu biểu thức chỉ có cộng/trừ hoặc chỉ có nhân/chia, ta tính lần lượt từ trái sang phải.',
        explanation: '1) Có dấu ngoặc ( ): tính trong ngoặc trước.\n2) Có cả cộng/trừ và nhân/chia: làm nhân/chia trước, cộng/trừ sau.\n3) Chỉ cộng/trừ hoặc chỉ nhân/chia: tính từ trái sang phải.',
        example: '15 + 4 × 3 = 15 + 12 = 27 (không cộng 15 + 4 trước!).',
        visual: { emoji: '15 + (4 × 3) = 15 + 12 = 27', caption: 'Nhân chia trước • Cộng trừ sau • Trong ngoặc ưu tiên số 1!' },
        interactive: {
          prompt: 'Trong biểu thức 20 − 6 × 2, ta phải làm phép tính nào trước?',
          options: ['20 − 6', '6 × 2', 'Tính từ phải sang trái', 'Làm sao cũng được'],
          answer: '6 × 2',
          hint: 'Nhân chia luôn được ưu tiên hơn cộng trừ!'
        },
        quiz: [
          {
            q: 'Tính giá trị biểu thức: 30 + 12 : 3 = ?',
            visual: '30 + [12 : 3] = ?',
            options: ['14', '34', '36', '42'],
            answer: '34',
            explain: 'Làm phép chia trước: 12 : 3 = 4. Sau đó cộng: 30 + 4 = 34.',
            hints: [
              'Đừng vội lấy 30 + 12 nha! Trong biểu thức có dấu cộng và dấu chia.',
              'Quy tắc: Nhân chia trước, cộng trừ sau. Con tính 12 : 3 trước nhé.',
              '12 : 3 = 4. Giờ con tính 30 + 4 là ra kết quả!'
            ],
            retest: {
              q: 'Câu tương tự: (30 + 12) : 6 = ?',
              options: ['6', '7', '8', '32'],
              answer: '7',
              explain: 'Có dấu ngoặc nên tính trong ngoặc trước: 30 + 12 = 42. Sau đó 42 : 6 = 7.'
            }
          }
        ]
      },
      {
        id: 'kntt-l3-toan-t26',
        subject: 'toan',
        semester: 2,
        week: 26,
        theme: 'Chu vi và diện tích một số hình phẳng',
        title: 'Chu vi và Diện tích Hình chữ nhật – Hình vuông',
        skillKey: 'toan3-chu-vi-dien-tich',
        objective: 'Phân biệt đúng công thức chu vi (đường viền) và diện tích (phần mặt bên trong).',
        foundation: 'Độ dài các cạnh phải cùng một đơn vị đo (ví dụ cùng là cm hoặc cùng là m) trước khi tính.',
        explanation: '• Hình chữ nhật: Chu vi = (dài + rộng) × 2 • Diện tích = dài × rộng.\n• Hình vuông: Chu vi = cạnh × 4 • Diện tích = cạnh × cạnh.',
        example: 'Hình vuông cạnh 5 cm có Chu vi = 5 × 4 = 20 cm, Diện tích = 5 × 5 = 25 cm².',
        visual: { emoji: '▭ HCN: P = (d+r)×2  |  S = d×r\n▢ HV:  P = c×4      |  S = c×c', caption: 'Chu vi (cm, m) • Diện tích (cm², m²)' },
        interactive: {
          prompt: 'Một hình vuông cạnh 6 cm. CHU VI hình vuông là:',
          options: ['12 cm', '24 cm', '36 cm²', '18 cm'],
          answer: '24 cm',
          hint: 'Chu vi hình vuông = độ dài một cạnh nhân với 4.'
        },
        quiz: [
          {
            q: 'Một tấm bìa hình chữ nhật có chiều dài 8 cm, chiều rộng 5 cm. Diện tích tấm bìa là:',
            visual: 'Dài = 8 cm • Rộng = 5 cm → S = ?',
            options: ['13 cm²', '26 cm²', '40 cm²', '40 cm'],
            answer: '40 cm²',
            explain: 'Diện tích hình chữ nhật = dài × rộng = 8 × 5 = 40 (cm²).',
            hints: [
              'Đề hỏi DIỆN TÍCH (không phải chu vi) nhé!',
              'Công thức diện tích hình chữ nhật là: chiều dài × chiều rộng.',
              'Con tính 8 × 5 và chú ý đơn vị diện tích là cm² nhé!'
            ],
            retest: {
              q: 'Câu tương tự: Chu vi hình chữ nhật dài 8 cm, rộng 5 cm là:',
              options: ['13 cm', '26 cm', '40 cm', '20 cm'],
              answer: '26 cm',
              explain: 'Chu vi = (8 + 5) × 2 = 13 × 2 = 26 cm.'
            }
          }
        ]
      }
    ],
    'tieng-viet': [
      {
        id: 'kntt-l3-tv-t5',
        subject: 'tieng-viet',
        semester: 1,
        week: 5,
        theme: 'Cổng trường rộng mở',
        title: 'Biện pháp so sánh trong câu văn',
        skillKey: 'tv3-so-sanh',
        objective: 'Nhận biết hai sự vật được so sánh với nhau và từ so sánh (như, tựa, giống như).',
        foundation: 'So sánh giúp câu văn sinh động, giàu hình ảnh hơn khi tả sự vật quen thuộc.',
        explanation: 'Câu văn có phép so sánh thường có 3 phần: Sự vật A + từ so sánh (như, tựa, là, giống như) + Sự vật B.',
        example: '"Trăng tròn **như** cái đĩa." → So sánh "trăng" với "cái đĩa" qua từ "như".',
        visual: { emoji: '🌕 trăng tròn   =   🍽️ cái đĩa', caption: 'Từ so sánh thường gặp: như, tựa, giống như, là' },
        interactive: {
          prompt: 'Trong câu "Mặt hồ phẳng lặng như tấm gương.", từ so sánh là:',
          options: ['mặt hồ', 'phẳng lặng', 'như', 'tấm gương'],
          answer: 'như',
          hint: 'Tìm từ nối giữa "mặt hồ phẳng lặng" và "tấm gương" nhé!'
        },
        quiz: [
          {
            q: 'Câu nào dưới đây có sử dụng biện pháp so sánh?',
            visual: '✨ Tìm câu giàu hình ảnh nhất!',
            options: [
              'Hôm nay trời mát mẻ và có gió nhẹ.',
              'Chú mèo con cuộn tròn như một cuộn len trắng.',
              'Em đi học lúc bảy giờ sáng mỗi ngày.',
              'Trên bàn có quyển sách Tiếng Việt 3.'
            ],
            answer: 'Chú mèo con cuộn tròn như một cuộn len trắng.',
            explain: 'Câu so sánh "chú mèo con" với "một cuộn len trắng" bằng từ "như".',
            hints: [
              'Con tìm câu nào có ví sự vật này giống một sự vật khác nhé!',
              'Để ý các từ khóa: "như", "giống như", "tựa".',
              'Câu nào so sánh chú mèo với một đồ vật mềm tròn nhỉ?'
            ],
            retest: {
              q: 'Trong câu "Đôi mắt bé sáng tựa hai ngôi sao.", hai sự vật được so sánh là:',
              options: [
                'bé và sáng',
                'đôi mắt bé và hai ngôi sao',
                'tựa và hai ngôi sao',
                'sáng và tựa'
              ],
              answer: 'đôi mắt bé và hai ngôi sao',
              explain: 'Hai sự vật được so sánh qua từ "tựa" là "đôi mắt bé" và "hai ngôi sao".'
            }
          }
        ]
      },
      {
        id: 'kntt-l3-tv-t12',
        subject: 'tieng-viet',
        semester: 1,
        week: 12,
        theme: 'Cộng đồng gắn bó',
        title: 'Dấu hai chấm (:) và Dấu ngoặc kép (" ")',
        skillKey: 'tv3-dau-cau',
        objective: 'Biết dùng dấu hai chấm để báo hiệu lời nói/liệt kê và dấu ngoặc kép để đánh dấu lời nói trực tiếp.',
        foundation: 'Sau dấu hai chấm khi dẫn lời nói nhân vật thường xuống dòng gạch đầu dòng hoặc đặt trong ngoặc kép.',
        explanation: '• Dấu hai chấm (:): báo hiệu bộ phận đứng sau giải thích, liệt kê hoặc là lời nói của nhân vật.\n• Dấu ngoặc kép (" "): đánh dấu lời nói trực tiếp hoặc tên tác phẩm, bài thơ.',
        example: 'Cô giáo dặn: "Các em nhớ giữ gìn sách vở sạch đẹp nhé!"',
        visual: { emoji: 'Cô dặn :  " Hãy học vui nhé! "', caption: 'Dấu hai chấm dẫn lời • Dấu ngoặc kép ôm trọn lời nói' },
        interactive: {
          prompt: 'Cặp dấu nào thường đi cùng nhau khi trích dẫn trực tiếp lời nói ngay trong dòng?',
          options: ['Dấu phẩy và dấu chấm', 'Dấu hai chấm và dấu ngoặc kép', 'Hai dấu chấm hỏi', 'Chỉ dấu chấm'],
          answer: 'Dấu hai chấm và dấu ngoặc kép',
          hint: 'Dấu : báo hiệu sắp đến lời nói, còn cặp dấu " " đặt bao quanh lời nói.'
        },
        quiz: [
          {
            q: 'Trong câu "Trong vườn nhà em có nhiều loại quả: xoài, ổi, cam, bưởi.", dấu hai chấm dùng để làm gì?',
            visual: 'xoài • ổi • cam • bưởi',
            options: [
              'Đặt câu hỏi',
              'Báo hiệu phần liệt kê các loại quả',
              'Kết thúc câu kể',
              'Thể hiện sự ngạc nhiên'
            ],
            answer: 'Báo hiệu phần liệt kê các loại quả',
            explain: 'Sau dấu hai chấm là danh sách liệt kê các loại quả có trong vườn.',
            hints: [
              'Con nhìn phía sau dấu hai chấm là lời nói hay một danh sách tên các loại quả?',
              'Đó là xoài, ổi, cam, bưởi — đang liệt kê ra đúng không nào?'
            ],
            retest: {
              q: 'Câu nào đặt đúng dấu hai chấm và dấu ngoặc kép?',
              options: [
                'Mẹ bảo "con rửa tay trước khi ăn nhé."',
                'Mẹ bảo: "Con rửa tay trước khi ăn nhé!"',
                'Mẹ bảo. "Con rửa tay trước khi ăn nhé!"',
                'Mẹ: bảo "Con rửa tay trước khi ăn nhé!"'
              ],
              answer: 'Mẹ bảo: "Con rửa tay trước khi ăn nhé!"',
              explain: 'Dấu hai chấm đứng ngay sau "Mẹ bảo", lời nói đặt trong ngoặc kép.'
            }
          }
        ]
      }
    ]
  },

  ctst: {
    toan: [
      {
        id: 'ctst-l3-toan-t5',
        subject: 'toan',
        semester: 1,
        week: 5,
        theme: 'Phép nhân, phép chia trong phạm vi 1000',
        title: 'Gấp một số lên một số lần & Giảm một số đi một số lần',
        skillKey: 'toan3-gap-giam-lan',
        objective: 'Phân biệt đúng phép nhân (gấp lên) và phép chia (giảm đi) theo số lần.',
        foundation: 'Lưu ý: "hơn/kém đơn vị" dùng +/-; còn "gấp/giảm số lần" dùng ×/:.',
        explanation: '• Muốn gấp một số lên nhiều lần: lấy số đó NHÂN với số lần.\n• Muốn giảm một số đi nhiều lần: lấy số đó CHIA cho số lần.',
        example: 'Gấp 7 lên 4 lần: 7 × 4 = 28. Giảm 28 đi 4 lần: 28 : 4 = 7.',
        visual: { emoji: 'Gấp 4 lần: × 4   •   Giảm 4 lần: : 4', caption: 'Đọc kỹ chữ "lần" để chọn nhân hoặc chia!' },
        interactive: {
          prompt: 'Giảm số 35 đi 5 lần ta được:',
          options: ['30', '7', '40', '5'],
          answer: '7',
          hint: '"Giảm đi 5 lần" nghĩa là chia cho 5: 35 : 5 = ?'
        },
        quiz: [
          {
            q: 'An có 9 viên bi. Bình có số bi gấp 3 lần số bi của An. Hỏi Bình có bao nhiêu viên bi?',
            visual: 'An: 9 viên  |  Bình: gấp 3 lần',
            options: ['12 viên', '6 viên', '27 viên', '24 viên'],
            answer: '27 viên',
            explain: 'Gấp 9 lên 3 lần: 9 × 3 = 27 (viên bi).',
            hints: [
              'Đề bài nói "gấp 3 lần" chứ không phải "nhiều hơn 3 viên" nhé!',
              'Gấp một số lên 3 lần thì mình lấy số đó nhân với 3.',
              'Con tính 9 × 3 xem bằng mấy!'
            ],
            retest: {
              q: 'Câu tương tự: Có 24 quả cam, giảm đi 4 lần thì còn bao nhiêu quả?',
              options: ['20 quả', '6 quả', '8 quả', '4 quả'],
              answer: '6 quả',
              explain: '24 : 4 = 6 (quả cam).'
            }
          }
        ]
      }
    ],
    'tieng-viet': [
      {
        id: 'ctst-l3-tv-t3',
        subject: 'tieng-viet',
        semester: 1,
        week: 3,
        theme: 'Vào năm học mới',
        title: 'Từ chỉ đặc điểm & Mẫu câu "Ai thế nào?"',
        skillKey: 'tv3-ai-the-nao',
        objective: 'Xác định bộ phận trả lời câu hỏi "Ai?" và "thế nào?" trong câu miêu tả.',
        foundation: 'Mẫu câu "Ai thế nào?" dùng để miêu tả đặc điểm, tính chất, trạng thái của sự vật.',
        explanation: 'Ví dụ: "Chiếc lá vàng rơi nhẹ." → Ai/cái gì? ("Chiếc lá") • thế nào? ("vàng" / trạng thái). Rõ hơn: "Bầu trời hôm nay xanh trong." → "Bầu trời hôm nay" (cái gì?) / "xanh trong" (thế nào?).',
        example: '"Bông hoa cúc rất rực rỡ." → Bộ phận trả lời "thế nào?" là "rất rực rỡ".',
        visual: { emoji: 'Cái gì?  [Bầu trời]  +  Thế nào?  [xanh trong]', caption: 'Tách câu thành 2 phần rõ ràng' },
        interactive: {
          prompt: 'Trong câu "Chú sóc nâu rất nhanh nhẹn.", từ chỉ đặc điểm là:',
          options: ['Chú sóc', 'nâu, nhanh nhẹn', 'rất', 'chú'],
          answer: 'nâu, nhanh nhẹn',
          hint: 'Màu sắc và tính chất của chú sóc là gì nhỉ?'
        },
        quiz: [
          {
            q: 'Câu nào được viết theo mẫu câu "Ai thế nào?"',
            visual: '🔍 Tìm câu miêu tả đặc điểm',
            options: [
              'Mẹ em là bác sĩ.',
              'Học sinh đang đọc bài trong thư viện.',
              'Khu vườn buổi sáng thật yên bình.',
              'Lan vẽ một bức tranh đẹp.'
            ],
            answer: 'Khu vườn buổi sáng thật yên bình.',
            explain: 'Câu miêu tả đặc điểm "thật yên bình" của "khu vườn buổi sáng".',
            hints: [
              '"Ai là gì?" có chữ "là". "Ai làm gì?" nói về hành động.',
              'Còn "Ai thế nào?" miêu tả trạng thái, màu sắc hoặc đặc điểm!'
            ],
            retest: {
              q: 'Từ nào chỉ đặc điểm âm thanh?',
              options: ['Ríu rít', 'Cây xanh', 'Bay lượn', 'Học bài'],
              answer: 'Ríu rít',
              explain: '"Ríu rít" tả đặc điểm tiếng chim hót.'
            }
          }
        ]
      }
    ]
  },

  cd: {
    toan: [
      {
        id: 'cd-l3-toan-t6',
        subject: 'toan',
        semester: 1,
        week: 6,
        theme: 'Bảng nhân, bảng chia – Giải toán có lời văn',
        title: 'So sánh số lớn gấp mấy lần số bé',
        skillKey: 'toan3-so-sanh-gap-lan',
        objective: 'Biết tìm xem số lớn gấp mấy lần số bé bằng phép chia.',
        foundation: 'Quy tắc: Muốn biết số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé.',
        explanation: 'Ví dụ: Đoạn thẳng dài 12 cm gấp đoạn thẳng dài 3 cm số lần là: 12 : 3 = 4 (lần).',
        example: 'Bút chì dài 18 cm, cục tẩy dài 6 cm. Bút chì dài gấp 18 : 6 = 3 lần cục tẩy.',
        visual: { emoji: 'Số lớn  :  Số bé  =  Số lần', caption: 'Lấy 18 cm : 6 cm = 3 lần' },
        interactive: {
          prompt: 'Số 24 gấp số 6 mấy lần?',
          options: ['3 lần', '4 lần', '18 lần', '5 lần'],
          answer: '4 lần',
          hint: 'Lấy 24 chia cho 6 nhé!'
        },
        quiz: [
          {
            q: 'Tuổi mẹ là 32 tuổi, tuổi con là 8 tuổi. Hỏi tuổi mẹ gấp mấy lần tuổi con?',
            visual: 'Mẹ: 32  |  Con: 8  →  Gấp ? lần',
            options: ['24 lần', '3 lần', '4 lần', '5 lần'],
            answer: '4 lần',
            explain: 'Tuổi mẹ gấp tuổi con số lần là: 32 : 8 = 4 (lần).',
            hints: [
              'Đề hỏi "gấp mấy lần" thì mình lấy số lớn chia cho số bé nhé.',
              'Con tính 32 : 8 xem bằng bao nhiêu!'
            ],
            retest: {
              q: 'Câu tương tự: 45 gấp 9 mấy lần?',
              options: ['4 lần', '5 lần', '6 lần', '36 lần'],
              answer: '5 lần',
              explain: '45 : 9 = 5 (lần).'
            }
          }
        ]
      }
    ],
    'tieng-viet': [
      {
        id: 'cd-l3-tv-t4',
        subject: 'tieng-viet',
        semester: 1,
        week: 4,
        theme: 'Cộng đồng gắn bó',
        title: 'Biện pháp nhân hóa và Câu cảm (dấu !)',
        skillKey: 'tv3-nhan-hoa',
        objective: 'Nhận biết cách gọi, tả đồ vật/con vật/cây cối như con người (nhân hóa).',
        foundation: 'Nhân hóa giúp câu chuyện cổ tích và đoạn văn trở nên gần gũi, vui nhộn hơn.',
        explanation: 'Có 3 cách nhân hóa: (1) Gọi vật bằng từ gọi người (bác, chị, chú, cô); (2) Tả vật bằng từ hoạt động/tính nết của người (cười, hát, nhảy múa); (3) Trò chuyện với vật như người.',
        example: '"Bác mặt trời thức dậy, mỉm cười chào các bạn nhỏ."',
        visual: { emoji: '☀️ Bác mặt trời mỉm cười chào bé', caption: 'Gọi: "bác" • Tả hành động như người: "thức dậy, mỉm cười"' },
        interactive: {
          prompt: 'Từ nào thể hiện sự nhân hóa trong câu "Chị gió khẽ ru hàng cây ngủ"?',
          options: ['hàng cây', 'khẽ', 'Chị gió, ru, ngủ', 'hàng cây ngủ'],
          answer: 'Chị gió, ru, ngủ',
          hint: 'Gọi gió là "chị" và tả gió biết "ru, ngủ" như người!'
        },
        quiz: [
          {
            q: 'Câu nào dưới đây có sử dụng biện pháp nhân hóa?',
            visual: '🌱 Thổi hồn vào thế giới quanh em',
            options: [
              'Cây phượng nở hoa màu đỏ.',
              'Chú dế mèn vác đàn đi dạo quanh vườn.',
              'Con sông này rất dài và sâu.',
              'Bạn Nam có chiếc cặp sách màu xanh.'
            ],
            answer: 'Chú dế mèn vác đàn đi dạo quanh vườn.',
            explain: 'Gọi dế mèn là "chú" và tả hoạt động "vác đàn đi dạo" giống con người.',
            hints: [
              'Tìm câu nào con vật hoặc cây cối làm việc giống như con người nhé!'
            ],
            retest: {
              q: 'Cuối câu cảm "Ôi, bầu trời hôm nay đẹp quá..." thường đặt dấu gì?',
              options: ['Dấu chấm (.)', 'Dấu chấm hỏi (?)', 'Dấu chấm than (!)', 'Dấu phẩy (,)'],
              answer: 'Dấu chấm than (!)',
              explain: 'Câu cảm bộc lộ cảm xúc ngạc nhiên, thích thú nên kết thúc bằng dấu chấm than (!).'
            }
          }
        ]
      }
    ]
  }
};
