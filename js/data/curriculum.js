/* Khung chương trình lớp 3 đối chiếu ngày 20/12/2026 */
window.GSNCurriculum = {
  grade: 3,
  ageRange: '8–9 tuổi',
  referenceDate: '20/12/2026',
  legalBasis: [
    'Thông tư 32/2018/TT-BGDĐT (Chương trình GDPT 2018), sửa đổi bởi Thông tư 17/2025/TT-BGDĐT (12/09/2025) và Thông tư 101/2026/TT-BGDĐT (ban hành 30/11/2026).',
    'Khung thời lượng Lớp 3 bắt buộc: 980 tiết/năm học (35 tuần, trung bình 28 tiết/tuần, 35 phút/tiết). Tăng 2 môn bắt buộc so với lớp 2: Ngoại ngữ 1 (Tiếng Anh – 140 tiết) và Tin học & Công nghệ (70 tiết).',
    'Bộ sách giáo khoa lớp 3 áp dụng thống nhất toàn quốc năm học 2026–2027: Kết nối tri thức với cuộc sống (14 cuốn). Hai bộ sách đối chiếu/tham khảo tách biệt: Chân trời sáng tạo và Cánh Diều.',
    'Lưu ý đối chiếu: Nguồn thuvienphapluat.vn ghi Thông tư 101/2026/TT-BGDĐT có hiệu lực từ 15/01/2027; bản đăng trên Cổng TTĐT Chính phủ có lỗi đánh máy ghi 15/01/2026.'
  ],
  yearPlan: {
    weeks: 35,
    semester1Weeks: 18,
    semester2Weeks: 17,
    minutesPerPeriod: 35,
    totalMandatoryPeriods: 980,
    avgMandatoryPerWeek: 28
  },
  textbooks: {
    kntt: {
      id: 'kntt',
      name: 'Kết nối tri thức với cuộc sống (Lớp 3)',
      short: 'Kết nối tri thức',
      status: 'Bộ sách chính thức toàn quốc (2026–2027)',
      badge: 'Chính thức',
      desc: 'Gắn kiến thức với đời sống hằng ngày, mạch bài học trực quan và dễ hiểu.'
    },
    ctst: {
      id: 'ctst',
      name: 'Chân trời sáng tạo (Lớp 3)',
      short: 'Chân trời sáng tạo',
      status: 'Bộ sách đối chiếu / tham khảo',
      badge: 'Đối chiếu',
      desc: 'Tăng cường quan sát, khám phá và thực hành sáng tạo theo chủ điểm.'
    },
    cd: {
      id: 'cd',
      name: 'Cánh Diều (Lớp 3)',
      short: 'Cánh Diều',
      status: 'Bộ sách đối chiếu / tham khảo',
      badge: 'Đối chiếu',
      desc: 'Cấu trúc rõ ràng, bài tập thực tế giúp rèn luyện tư duy vững chắc.'
    }
  },
  mandatorySubjects: [
    { id: 'tieng-viet', name: 'Tiếng Việt', periodsYear: 245, periodsWeek: 7, phase: 1, icon: '📚', zone: 'Thành phố Ngôn ngữ' },
    { id: 'toan', name: 'Toán', periodsYear: 175, periodsWeek: 5, phase: 1, icon: '🧮', zone: 'Vương quốc Toán học' },
    { id: 'tieng-anh', name: 'Ngoại ngữ 1 (Tiếng Anh)', periodsYear: 140, periodsWeek: 4, phase: 2, icon: '🔤', zone: 'English Adventure' },
    { id: 'tin-cong-nghe', name: 'Tin học và Công nghệ', periodsYear: 70, periodsWeek: 2, phase: 2, icon: '💻', zone: 'Xưởng Công nghệ' },
    { id: 'dao-duc', name: 'Đạo đức', periodsYear: 35, periodsWeek: 1, phase: 2, icon: '💛', zone: 'Làng Nhân ái' },
    { id: 'tnxh', name: 'Tự nhiên và Xã hội', periodsYear: 70, periodsWeek: 2, phase: 2, icon: '🌿', zone: 'Khu vườn Khám phá' },
    { id: 'gdtc', name: 'Giáo dục thể chất', periodsYear: 70, periodsWeek: 2, phase: 2, icon: '🏃', zone: 'Sân vận động Tài năng' },
    { id: 'nghe-thuat', name: 'Nghệ thuật (Âm nhạc, Mĩ thuật)', periodsYear: 70, periodsWeek: 2, phase: 2, icon: '🎨', zone: 'Nhà hát & Xưởng vẽ' },
    { id: 'hdtn', name: 'Hoạt động trải nghiệm', periodsYear: 105, periodsWeek: 3, phase: 2, icon: '⛺', zone: 'Hòn đảo Trải nghiệm' }
  ],
  supplementarySubjects: [
    { id: 'dan-toc', name: 'Tiếng dân tộc thiểu số', periodsYear: 70, type: 'Tự chọn theo nhu cầu', phase: 2, icon: '🗣️' },
    { id: 'steam', name: 'STEAM & Thí nghiệm vui', periodsYear: null, type: 'Tích hợp bổ trợ', phase: 3, icon: '🔬' },
    { id: 'logic', name: 'Tư duy logic & Thám tử nhí', periodsYear: null, type: 'Bổ trợ', phase: 3, icon: '🕵️' },
    { id: 'ky-nang-song', name: 'Kỹ năng sống & An toàn mạng', periodsYear: null, type: 'Bổ trợ', phase: 2, icon: '🛡️' }
  ],
  worldZones: [
    { id: 'toan', name: 'Vương quốc Toán học', icon: '🏰', desc: 'Số đến 100.000, biểu thức, nhân chia & chu vi/diện tích', status: 'active', phase: 1, action: 'subject:toan' },
    { id: 'tieng-viet', name: 'Thành phố Ngôn ngữ', icon: '🏛️', desc: 'So sánh, nhân hóa, dấu câu & đọc hiểu lớp 3', status: 'active', phase: 1, action: 'subject:tieng-viet' },
    { id: 'tieng-anh', name: 'English Adventure', icon: '🌈', desc: 'Môn bắt buộc 140 tiết/năm • Từ vựng & giao tiếp', status: 'active', phase: 2 },
    { id: 'tin-cong-nghe', name: 'Xưởng Tin học & Công nghệ', icon: '💻', desc: 'Môn bắt buộc 70 tiết/năm • Tư duy số an toàn', status: 'active', phase: 2 },
    { id: 'tnxh', name: 'Khu vườn Khám phá', icon: '🌳', desc: 'Gia đình, cộng đồng, thực vật, động vật & sức khỏe', status: 'active', phase: 2 },
    { id: 'dao-duc', name: 'Làng Nhân ái', icon: '🏡', desc: 'Tôn trọng, giữ lời hứa, ham học hỏi & an toàn', status: 'active', phase: 2 },
    { id: 'gdtc', name: 'Sân vận động Tài năng', icon: '⚽', desc: 'Khởi động, phối hợp vận động & thể dục buổi sáng', status: 'active', phase: 2 },
    { id: 'am-nhac', name: 'Nhà hát Âm nhạc', icon: '🎼', desc: 'Nhịp điệu, cao độ, nhạc cụ & hát gõ đệm', status: 'active', phase: 2 },
    { id: 'mi-thuat', name: 'Xưởng vẽ Sáng tạo', icon: '🖌️', desc: 'Vẽ tranh trực tiếp, phối màu & triển lãm', status: 'active', phase: 2 },
    { id: 'hdtn', name: 'Hòn đảo Trải nghiệm', icon: '🏝️', desc: 'Quản lý thời gian, tự phục vụ & việc nhà', status: 'active', phase: 2 },
    { id: 'steam', name: 'Phòng thí nghiệm STEAM', icon: '🧪', desc: 'Thí nghiệm nước, không khí, ánh sáng & âm thanh', status: 'active', phase: 3 },
    { id: 'arena', name: 'Đấu trường Trí tuệ', icon: '🏆', desc: 'Thám tử nhí & Thử thách cùng bố mẹ', status: 'active', phase: 3 }
  ]
};
