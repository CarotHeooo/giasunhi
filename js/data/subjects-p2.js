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
,
      {
        id: 'l3-tin-2',
        week: 1,
        theme: 'Tin học 3 • Bài 1 (KNTT)',
        title: 'Thông tin và quyết định',
        objective: 'Nhận biết thông tin thu nhận hằng ngày dẫn đến quyết định của con người (Nguồn: VBT/Trắc nghiệm Tin học 3 KNTT – VietJack).',
        skillKey: 'tin_thong_tin_quyet_dinh',
        summary: 'Thông tin là những gì ta nhìn thấy, nghe thấy, đọc được. Dựa vào thông tin nhận được, con người đưa ra quyết định phù hợp. (Nguồn: https://vietjack.com/tin-hoc-3-kn/trac-nghiem-bai-1-thong-tin-va-quyet-dinh.jsp)',
        example: 'An thấy Hoa rủ chơi nhảy dây vào giờ giải lao → An quyết định đi học bằng đôi giày và mang theo sợi dây.',
        interactive: {
          prompt: 'Khoa thấy đồng hồ báo 6 giờ chiều, trời bắt đầu tối dần. Quyết định phù hợp của Khoa là gì?',
          options: ['Bật đèn học để không bị hại mắt', 'Tắt hết đèn trong phòng', 'Ra sân chơi tiếp', 'Ngủ quên không học bài'],
          answer: 'Bật đèn học để không bị hại mắt',
          hint: 'Trời bắt đầu tối dần mà cần học bài thì nên làm gì để bảo vệ mắt?'
        },
        quiz: [
          {
            q: 'Khi nghe bản tin dự báo thời tiết "Ngày mai trời có thể nắng", quyết định nào phù hợp nhất?',
            options: ['Đi học mang theo áo mưa dày', 'Đi học mang theo ô, mũ', 'Ở nhà không đi học', 'Mặc thêm thật nhiều áo len'],
            answer: 'Đi học mang theo ô, mũ',
            hints: [
              'Thông tin nhận được là "trời có thể nắng".',
              'Vật dụng nào giúp che nắng khi đi học?'
            ],
            explain: 'Thông tin là trời nắng → quyết định phù hợp là đi học mang theo ô, mũ.',
            retest: {
              q: 'Tiếng gà gáy vào sáng sớm báo hiệu trời sắp sáng giúp em đưa ra quyết định nào?',
              options: ['Tắt đèn đi ngủ tiếp tới tối', 'Chuẩn bị thức dậy, tập thể dục, vệ sinh cá nhân, ăn sáng và đi học', 'Đóng kín cửa không ra khỏi nhà'],
              answer: 'Chuẩn bị thức dậy, tập thể dục, vệ sinh cá nhân, ăn sáng và đi học',
              explain: 'Tiếng gà gáy sáng là thông tin âm thanh báo hiệu trời sắp sáng.'
            }
          }
        ]
      },
      {
        id: 'l3-tin-3',
        week: 8,
        theme: 'Tin học 3 • Bài 5 (KNTT)',
        title: 'Sử dụng bàn phím đúng cách',
        objective: 'Nhận biết các hàng phím trong khu vực chính và hàng phím cơ sở (Nguồn: VBT/Trắc nghiệm Tin học 3 KNTT – VietJack, Loigiaihay).',
        skillKey: 'tin_ban_phim',
        summary: 'Khu vực chính của bàn phím gồm 5 hàng phím: hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới và hàng phím chứa dấu cách. Hai phím có gờ F, J nằm trên hàng phím cơ sở. (Nguồn: https://vietjack.com/tin-hoc-3-kn/trac-nghiem-bai-5-su-dung-ban-phim.jsp)',
        example: 'Khi gõ xong, luôn đưa các ngón tay về vị trí xuất phát (A, S, D, F và J, K, L, ;) trên hàng phím cơ sở.',
        interactive: {
          prompt: 'Hai phím có gờ (F, J) thuộc hàng phím nào?',
          options: ['Hàng phím số', 'Hàng phím cơ sở', 'Hàng phím trên', 'Hàng phím dưới'],
          answer: 'Hàng phím cơ sở',
          hint: 'Đây là hàng phím nơi các ngón tay đặt ở vị trí xuất phát.'
        },
        quiz: [
          {
            q: 'Khu vực chính của bàn phím gồm mấy hàng phím?',
            options: ['3 hàng phím', '4 hàng phím', '5 hàng phím', '6 hàng phím'],
            answer: '5 hàng phím',
            hints: [
              'Con thử đếm: hàng phím số, trên, cơ sở, dưới và hàng phím chứa dấu cách!'
            ],
            explain: 'Gồm 5 hàng phím: hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới và hàng phím chứa dấu cách.',
            retest: {
              q: 'Các kí tự Q, W, E, R, T, Y, U, I, O, P thuộc hàng phím nào?',
              options: ['Hàng phím trên', 'Hàng phím cơ sở', 'Hàng phím dưới'],
              answer: 'Hàng phím trên',
              explain: 'Q, W, E, R, T, Y, U, I, O, P là các phím của hàng phím trên.'
            }
          }
        ]
      },
      {
        id: 'l3-tin-4',
        week: 18,
        theme: 'Tin học 3 • Bài 10 (KNTT)',
        title: 'Bảo vệ thông tin khi dùng máy tính',
        objective: 'Nhận biết thông tin cá nhân và cách tự bảo vệ an toàn trên Internet (Nguồn: VBT/Trắc nghiệm Tin học 3 KNTT – VietJack, Loigiaihay).',
        skillKey: 'tin_bao_ve_thong_tin',
        summary: 'Họ tên, số điện thoại, địa chỉ nhà, ảnh chụp căn cước công dân là thông tin cá nhân cần bảo vệ. Không tùy tiện chia sẻ thông tin cá nhân và không nháy chuột vào đường liên kết lạ. (Nguồn: https://loigiaihay.com/bai-10-bao-ve-thong-tin-khi-dung-may-tinh-vbt-tin-hoc-3-ket-noi-tri-thuc-a182504.html)',
        example: 'Khi nhận được yêu cầu gửi thông tin cá nhân hoặc đường liên kết lạ từ người lạ, cần báo ngay cho bố mẹ hoặc thầy cô.',
        interactive: {
          prompt: 'Thông tin nào dưới đây KHÔNG phải là thông tin cá nhân?',
          options: ['Quảng cáo', 'Họ và tên', 'Địa chỉ nhà', 'Số điện thoại của bố'],
          answer: 'Quảng cáo',
          hint: 'Thông tin cá nhân là thông tin gắn với riêng em hoặc gia đình em.'
        },
        quiz: [
          {
            q: 'Khi giao tiếp trên Internet, nếu để lộ địa chỉ gia đình hoặc thông tin cá nhân, điều gì có thể xảy ra?',
            options: [
              'Không gặp hậu quả gì cả',
              'Kẻ xấu có thể lợi dụng để lừa gạt, giả mạo hoặc gây hại cho em và gia đình',
              'Máy tính sẽ chạy nhanh hơn',
              'Tự động được thưởng quà'
            ],
            answer: 'Kẻ xấu có thể lợi dụng để lừa gạt, giả mạo hoặc gây hại cho em và gia đình',
            hints: [
              'Người xấu có thể lợi dụng thông tin riêng tư của gia đình mình.'
            ],
            explain: 'Để lộ thông tin cá nhân có thể khiến kẻ xấu lừa gạt, giả mạo hoặc gây hại cho người bị lộ và gia đình.',
            retest: {
              q: 'Khi người lạ gửi đường liên kết có nội dung gây tò mò trên mạng, em có nên nháy chuột vào không?',
              options: ['Không, vì có thể là lừa đảo hoặc không an toàn', 'Có, nháy vào xem ngay cho biết'],
              answer: 'Không, vì có thể là lừa đảo hoặc không an toàn',
              explain: 'Chúng ta chỉ truy cập các trang web tin cậy và cảnh giác với liên kết từ người lạ.'
            }
          }
        ]
      },
      {
        id: 'l3-cn-1',
        week: 6,
        theme: 'Công nghệ 3 • Bài 2 (KNTT)',
        title: 'Sử dụng đèn học đúng cách và an toàn',
        objective: 'Nêu tác dụng và phòng tránh tình huống mất an toàn khi sử dụng đèn học (Nguồn: VBT Công nghệ 3 KNTT – VietJack, Loigiaihay).',
        skillKey: 'cn_den_hoc',
        summary: 'Đèn học cung cấp ánh sáng hỗ trợ học tập, giúp bảo vệ mắt và tạo sự tập trung. Cần đặt đèn đúng vị trí và tránh các hành vi mất an toàn điện hoặc hại mắt. (Nguồn: https://loigiaihay.com/bai-2-su-dung-den-hoc-vbt-cong-nghe-3-ket-noi-tri-thuc-a181687.html)',
        example: 'Không dùng tay ướt bật đèn, không bật tắt liên tục và không ngồi học quá lâu không nghỉ dưới ánh đèn.',
        interactive: {
          prompt: 'Dùng tay ướt để bật đèn học có thể gây ra hậu quả gì?',
          options: ['Gây mất an toàn điện: điện giật', 'Đèn sáng hơn bình thường', 'Giúp tiết kiệm điện', 'Không có ảnh hưởng gì'],
          answer: 'Gây mất an toàn điện: điện giật',
          hint: 'Nước dẫn điện nên rất nguy hiểm khi chạm vào công tắc điện!'
        },
        quiz: [
          {
            q: 'Việc bật và tắt đèn học liên tục sẽ gây ra hậu quả gì?',
            options: ['Làm mát bóng đèn', 'Gây hại cho thiết bị đèn: hỏng đèn', 'Giúp học tập tập trung hơn', 'Tăng tuổi thọ đèn'],
            answer: 'Gây hại cho thiết bị đèn: hỏng đèn',
            hints: [
              'Đồ điện nếu bật tắt liên tục sẽ rất nhanh bị gì nhỉ?'
            ],
            explain: 'Bật và tắt đèn liên tục gây hại cho thiết bị đèn, dễ làm hỏng đèn.',
            retest: {
              q: 'Ngồi học quá lâu liên tục dưới ánh đèn học mà không nghỉ ngơi có thể gây ra điều gì?',
              options: ['Gây hại cho mắt: mờ mắt, cận thị', 'Giúp mắt sáng hơn', 'Giúp đèn tiết kiệm điện'],
              answer: 'Gây hại cho mắt: mờ mắt, cận thị',
              explain: 'Ngồi học quá lâu dưới ánh đèn dễ gây mờ mắt, cận thị.'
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
