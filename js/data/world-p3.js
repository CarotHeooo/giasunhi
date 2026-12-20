/* Dữ liệu Giai đoạn 3: Thú cưng, Vườn tri thức, Phòng thí nghiệm STEAM, Thám tử nhí & Thử thách cùng bố mẹ */
window.GSNWorldP3 = {
  pets: [
    { id: 'dog', name: 'Cún Bông', icon: '🐶', mood: 'Vui vẻ vẫy đuôi!', fav: 'thích giải toán cùng bé' },
    { id: 'cat', name: 'Mèo Mướp', icon: '🐱', mood: 'Gừ gừ thật dễ thương!', fav: 'thích nghe kể chuyện' },
    { id: 'rabbit', name: 'Thỏ Ngọc', icon: '🐰', mood: 'Vẫy tai chào bé!', fav: 'thích vẽ tranh & trồng cây' }
  ],

  gardenStages: [
    { min: 0, icon: '🌱', label: 'Hạt giống đang nảy mầm' },
    { min: 3, icon: '🌿', label: 'Cây non vươn lá xanh' },
    { min: 8, icon: '🪴', label: 'Cây cứng cáp nhiều nhánh' },
    { min: 15, icon: '🌸', label: 'Vườn tri thức nở hoa rực rỡ' },
    { min: 25, icon: '🌳🍎', label: 'Cây tri thức sai quả ngọt' }
  ],

  detectiveCases: [
    {
      id: 'case-1',
      title: 'Vụ án #1: Chiếc bút chì vàng biến mất',
      story: 'Trong tủ đồ của lớp 3A có 18 chiếc bút chì. Cô giáo chia đều vào 3 hộp. Sáng nay hộp A còn 6 chiếc, hộp B còn 6 chiếc, nhưng hộp C chỉ còn 4 chiếc! Bạn Sóc tìm thấy 1 mảnh giấy ghi: "Người mượn viết tên bằng 2 tiếng, bắt đầu bằng chữ M và có biện pháp nhân hóa".',
      q: 'Hộp C đang bị thiếu bao nhiêu chiếc bút chì?',
      options: ['1 chiếc', '2 chiếc', '3 chiếc', '4 chiếc'],
      answer: '2 chiếc',
      explain: '18 : 3 = 6 chiếc mỗi hộp. Hộp C chỉ còn 4 chiếc nên thiếu 6 − 4 = 2 chiếc!'
    },
    {
      id: 'case-2',
      title: 'Vụ án #2: Mật mã khu vườn bí mật',
      story: 'Để mở cổng khu vườn cổ tích, thám tử cần giải phép tính theo quy tắc biểu thức: 10 + 5 × 2.',
      q: 'Mật mã mở cổng khu vườn là số nào?',
      options: ['30', '20', '17', '25'],
      answer: '20',
      explain: 'Nhân chia trước, cộng trừ sau: 5 × 2 = 10; sau đó 10 + 10 = 20!'
    }
  ],

  familyQuiz: [
    { q: 'Hình vuông cạnh 7 cm có CHU VI là bao nhiêu?', options: ['14 cm', '28 cm', '49 cm²'], answer: '28 cm' },
    { q: 'Câu "Chú chim sẻ ca hát đón bình minh." dùng biện pháp gì?', options: ['So sánh', 'Nhân hóa', 'Liệt kê'], answer: 'Nhân hóa' },
    { q: 'Trong câu "Trời trong xanh như ngọc.", từ so sánh là:', options: ['trời', 'xanh', 'như'], answer: 'như' },
    { q: 'Tính nhanh: 4 × 8 − 12 = ?', options: ['20', '18', '24'], answer: '20' },
    { q: 'Từ tiếng Anh của "Quyển sách" là gì?', options: ['Ruler', 'Book', 'Pen'], answer: 'Book' },
    { q: 'Khi gặp người lạ hỏi mật khẩu trên mạng, ta phải:', options: ['Gửi ngay', 'Báo bố mẹ/thầy cô', 'Chụp ảnh màn hình gửi bạn'], answer: 'Báo bố mẹ/thầy cô' }
  ]
};
