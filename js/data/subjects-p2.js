/* Dữ liệu các môn học Giai đoạn 2 – Chương trình Lớp 3 (chạy thật 100% offline) */
window.GSNSubjectsP2 = {
  lessons: {
    'tieng-anh': [
      {
        id: 'l3-en-1',
        subject: 'tieng-anh',
        week: 3,
        theme: 'Unit 1: Hello & Classroom',
        title: 'Chào hỏi cơ bản & Đồ dùng học tập',
        skillKey: 'en3-greeting-school',
        objective: 'Nghe, phát âm và nhận biết từ vựng chào hỏi và đồ dùng học tập lớp 3.',
        foundation: 'Bấm nút loa 🔊 cạnh từng từ để nghe phát âm tiếng Anh chuẩn!',
        explanation: '• Hello / Hi: Xin chào\n• Good morning: Chào buổi sáng\n• Book: Quyển sách • Pen: Bút mực • Ruler: Thước kẻ • Bag: Cặp sách',
        example: 'Hello! I am Minh. This is my blue book. (Xin chào! Mình là Minh. Đây là quyển sách màu xanh của mình.)',
        visual: { emoji: '📘 book   🖊️ pen   📏 ruler   🎒 bag', caption: 'Nhớ bấm loa để nghe cách đọc từng từ!' },
        speakLang: 'en-US',
        speakSample: 'Hello! I am Minh. This is my book, my pen, my ruler, and my bag.',
        interactive: {
          prompt: 'Từ tiếng Anh nào có nghĩa là "Thước kẻ"?',
          options: ['Book', 'Ruler', 'Pen', 'Bag'],
          answer: 'Ruler',
          hint: 'Book là sách, Pen là bút, Bag là cặp → còn lại là Ruler!'
        },
        quiz: [
          {
            q: 'Khi gặp cô giáo vào buổi sáng, con chào thế nào cho lịch sự?',
            visual: '🌅 7:00 AM – Gặp cô giáo ở cổng trường',
            options: ['Good night!', 'Good morning, teacher!', 'Goodbye!', 'Thank you!'],
            answer: 'Good morning, teacher!',
            explain: '"Good morning, teacher!" nghĩa là "Chào buổi sáng, cô/thầy ạ!".',
            hints: [
              'Buổi sáng tiếng Anh là "morning" nhé!',
              '"Good night" dùng khi chúc ngủ ngon buổi tối thôi.'
            ],
            retest: {
              q: 'Từ nào chỉ "Quyển sách"?',
              options: ['Ruler', 'Book', 'Pencil', 'Eraser'],
              answer: 'Book',
              explain: 'Book = quyển sách.'
            }
          }
        ]
      }
    ],
    'tin-cong-nghe': [
      {
        id: 'l3-tin-1',
        subject: 'tin-cong-nghe',
        week: 4,
        theme: 'Máy tính và em',
        title: 'Các bộ phận cơ bản của máy tính & An toàn trên mạng',
        skillKey: 'tin3-bo-phan-an-toan',
        objective: 'Phân biệt đúng thiết bị vào/ra cơ bản và biết 3 quy tắc an toàn khi dùng Internet.',
        foundation: '4 bộ phận chính của máy tính để bàn: Màn hình, Thân máy, Bàn phím, Chuột.',
        explanation: '• **Bàn phím & Chuột:** giúp đưa thông tin vào máy tính.\n• **Màn hình & Loa:** giúp hiển thị / phát thông tin ra cho em.\n• **An toàn mạng:** Không tự ý chia sẻ mật khẩu, địa chỉ nhà, số điện thoại cho người lạ trên mạng.',
        example: 'Khi gặp tin nhắn lạ hỏi mật khẩu hoặc rủ gặp mặt, em KHÔNG trả lời và báo ngay cho bố mẹ hoặc thầy cô.',
        visual: { emoji: '🖥️ Màn hình  ⌨️ Bàn phím  🖱️ Chuột  🛡️ An toàn', caption: '4 bộ phận chính • 3 nguyên tắc vàng trên mạng' },
        interactive: {
          prompt: 'Bộ phận nào giúp em gõ chữ vào máy tính?',
          options: ['Loa', 'Bàn phím', 'Màn hình', 'Tai nghe'],
          answer: 'Bàn phím',
          hint: 'Bộ phận có rất nhiều phím chữ cái và phím số!'
        },
        quiz: [
          {
            q: 'Khi có người lạ trên mạng hỏi địa chỉ nhà của em, em nên làm gì?',
            visual: '🛡️ Quy tắc an toàn số',
            options: [
              'Gửi địa chỉ ngay cho lịch sự',
              'Không trả lời và báo ngay cho bố mẹ/thầy cô',
              'Gửi số điện thoại của mẹ',
              'Chụp ảnh trước cửa nhà gửi qua'
            ],
            answer: 'Không trả lời và báo ngay cho bố mẹ/thầy cô',
            explain: 'Tuyệt đối giữ bí mật thông tin cá nhân và báo người lớn tin cậy.',
            hints: [
              'Địa chỉ nhà và số điện thoại là thông tin riêng tư cần bảo vệ nhé!',
              'Khi gặp tình huống lạ trên mạng, ai là người bảo vệ em an toàn nhất?'
            ],
            retest: {
              q: 'Thiết bị nào giúp em nghe âm thanh từ máy tính?',
              options: ['Bàn phím', 'Chuột', 'Loa / Tai nghe', 'Máy in'],
              answer: 'Loa / Tai nghe',
              explain: 'Loa và tai nghe là thiết bị phát âm thanh ra ngoài.'
            }
          }
        ]
      }
    ],
    'dao-duc': [
      {
        id: 'l3-dd-1',
        subject: 'dao-duc',
        week: 5,
        theme: 'Giữ lời hứa & Tôn trọng người khác',
        title: 'Tình huống ứng xử: Khi lỡ làm hỏng đồ của bạn',
        skillKey: 'dd3-trung-thuc-giu-loi',
        objective: 'Biết nhận lỗi trung thực, xin lỗi chân thành và chịu trách nhiệm với việc mình làm.',
        foundation: 'Dũng cảm nhận lỗi giúp bạn bè tin tưởng và quý mến mình hơn.',
        explanation: 'Khi vô tình làm hỏng đồ dùng của bạn, giấu đi hay đổ lỗi cho người khác sẽ khiến bạn buồn và mất lòng tin. Cách xử lý đúng là thành thật nhận lỗi và cùng tìm cách khắc phục.',
        example: 'Lan lỡ làm rơi vỡ hộp bút của Minh. Lan nói: "Mình xin lỗi Minh nhiều, mình lỡ tay làm rơi. Mình sẽ báo mẹ để đổi lại hộp bút mới cho bạn nhé!"',
        visual: { emoji: '🤝 Thành thật • Xin lỗi • Khắc phục', caption: 'Dũng cảm nhận lỗi là biểu hiện của sự trưởng thành!' },
        interactive: {
          prompt: 'Con lỡ làm rách trang sách mượn từ thư viện. Con nên làm gì?',
          options: [
            'Lén trả vào kệ cho không ai biết',
            'Nói thật với cô thủ thư và xin cách dán lại/đền sách',
            'Đổ lỗi cho bạn ngồi cạnh',
            'Xé luôn trang đó đi'
          ],
          answer: 'Nói thật với cô thủ thư và xin cách dán lại/đền sách',
          hint: 'Cách nào vừa trung thực vừa giúp giữ gìn sách cho các bạn khác đọc?'
        },
        quiz: [
          {
            q: 'Bạn Hoa hứa chiều nay trả truyện cho Nam nhưng lại quên mang. Hoa nên làm gì?',
            visual: '📖 Giữ lời hứa với bạn',
            options: [
              'Tránh mặt Nam cả buổi',
              'Nói dối là đã để mất rồi',
              'Chủ động xin lỗi Nam và hẹn ngày mai mang trả đúng giờ',
              'Không nói gì chờ Nam hỏi mới tính'
            ],
            answer: 'Chủ động xin lỗi Nam và hẹn ngày mai mang trả đúng giờ',
            explain: 'Khi lỡ quên lời hứa, chủ động xin lỗi và thực hiện đúng hẹn thể hiện sự tôn trọng bạn.',
            hints: [
              'Đặt mình vào vị trí của Nam: bạn ấy sẽ vui hơn khi được chủ động xin lỗi hay khi bị lờ đi?'
            ],
            retest: {
              q: 'Hành vi nào thể hiện giữ lời hứa?',
              options: [
                'Hứa học bài xong lúc 8 giờ và làm đúng như vậy',
                'Hứa rồi để mai làm',
                'Chỉ hứa khi được thưởng'
              ],
              answer: 'Hứa học bài xong lúc 8 giờ và làm đúng như vậy',
              explain: 'Làm đúng điều mình đã nói là giữ lời hứa.'
            }
          }
        ]
      }
    ],
    tnxh: [
      {
        id: 'l3-tnxh-1',
        subject: 'tnxh',
        week: 8,
        theme: 'Thực vật và Động vật',
        title: 'Các bộ phận của thực vật & Cách bảo vệ cơ quan hô hấp',
        skillKey: 'tnxh3-thuc-vat-ho-hap',
        objective: 'Kể đúng 5 bộ phận chính của cây xanh và biết việc nên làm để giữ phổi khỏe mạnh.',
        foundation: 'Cơ thể thực vật có: rễ, thân, lá, hoa, quả (trong quả có hạt).',
        explanation: '• **Rễ:** hút nước và chất khoáng, giữ cây bám chắc xuống đất.\n• **Thân:** nâng đỡ cây và vận chuyển nước.\n• **Lá:** quang hợp, tạo thức ăn và thải khí ô-xi.\n• **Bảo vệ hô hấp:** Đeo khẩu trang nơi nhiều bụi, trồng cây xanh, tránh khói thuốc lá.',
        example: 'Mỗi buổi sáng mở cửa sổ đón không khí trong lành và tập hít thở sâu giúp phổi khỏe mạnh.',
        visual: { emoji: '🌱 Rễ  →  🌿 Thân  →  🍃 Lá  →  🌸 Hoa  →  🍎 Quả', caption: 'Cây xanh là lá phổi xanh của Trái Đất!' },
        interactive: {
          prompt: 'Bộ phận nào của cây giúp hút nước và chất khoáng từ đất?',
          options: ['Lá cây', 'Hoa', 'Rễ cây', 'Quả'],
          answer: 'Rễ cây',
          hint: 'Bộ phận nằm sâu dưới lòng đất!'
        },
        quiz: [
          {
            q: 'Việc làm nào giúp bảo vệ cơ quan hô hấp của em?',
            visual: '🫁 Giữ lá phổi khỏe mạnh',
            options: [
              'Đứng gần nơi đang đốt rác nhiều khói',
              'Đeo khẩu trang khi đi đường nhiều bụi và giữ phòng thông thoáng',
              'Thường xuyên hít bụi phấn',
              'Ở trong phòng kín cả ngày'
            ],
            answer: 'Đeo khẩu trang khi đi đường nhiều bụi và giữ phòng thông thoáng',
            explain: 'Khẩu trang ngăn bụi bẩn vào mũi và phổi, không khí sạch giúp hô hấp khỏe mạnh.',
            hints: [
              'Cơ quan hô hấp (mũi, khí quản, phổi) rất cần không khí sạch không khói bụi!'
            ],
            retest: {
              q: 'Bộ phận nào của cây tạo ra bóng mát và giúp cây thở, quang hợp?',
              options: ['Rễ', 'Lá', 'Hạt', 'Vỏ cây'],
              answer: 'Lá',
              explain: 'Lá cây thực hiện quang hợp và tạo bóng mát.'
            }
          }
        ]
      }
    ]
  },

  gdtcDrills: [
    { id: 'gd-1', icon: '🙆', title: 'Xoay khớp cổ – vai – tay', seconds: 30, desc: 'Đứng thẳng, hai chân rộng bằng vai. Xoay nhẹ cổ, vai và cổ tay thật chậm theo nhịp.' },
    { id: 'gd-2', icon: '🧘', title: 'Giữ thăng bằng 1 chân', seconds: 20, desc: 'Co nhẹ 1 chân, dang hai tay sang ngang giữ thăng bằng. Đổi bên sau 10 giây (chú ý đứng nơi bằng phẳng).' },
    { id: 'gd-3', icon: '🌬️', title: 'Hít thở sâu thư giãn mắt', seconds: 25, desc: 'Nhìn ra xa 5 giây, chớp mắt nhẹ, hít vào bằng mũi 3 nhịp và thở ra bằng miệng thật chậm.' }
  ],

  pianoNotes: [
    { note: 'Đô', freq: 261.63, color: '#ff6b6b' },
    { note: 'Rê', freq: 293.66, color: '#ff9f1c' },
    { note: 'Mi', freq: 329.63, color: '#ffb703' },
    { note: 'Fa', freq: 349.23, color: '#22b573' },
    { note: 'Sol', freq: 392.00, color: '#2589ff' },
    { note: 'La', freq: 440.00, color: '#7c5cff' },
    { note: 'Si', freq: 493.88, color: '#e056fd' }
  ],

  expTasks: [
    { id: 'exp-1', icon: '📚', title: 'Sắp xếp góc học tập gọn gàng sau giờ học' },
    { id: 'exp-2', icon: '🌱', title: 'Tưới nước cho 1 chậu cây hoặc dọn lá khô' },
    { id: 'exp-3', icon: '🍽️', title: 'Phụ bố mẹ dọn chén đũa hoặc lau bàn ăn' },
    { id: 'exp-4', icon: '⏰', title: 'Lập thời gian biểu học – chơi – ngủ cho ngày mai' },
    { id: 'exp-5', icon: '💧', title: 'Uống đủ nước và nghỉ mắt sau mỗi 15 phút dùng màn hình' },
    { id: 'exp-6', icon: '🎒', title: 'Tự chuẩn bị cặp sách và thời khóa biểu trước khi đi ngủ' }
  ]
};
