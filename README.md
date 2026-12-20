# GIA SƯ NHÍ – THẾ GIỚI TRI THỨC (Lớp 3 • Bản Hoàn Chỉnh Giai đoạn 4)

Ứng dụng web học tập PWA chạy thẳng trên HTML (tối ưu iPhone, iPad và máy tính), hoạt động **100% offline** sau lần mở đầu tiên trên GitHub Pages, không quảng cáo, không thu thập dữ liệu ngoài thiết bị, không cần API key.

## 1. Đối chiếu chương trình giáo dục (ngày 20/12/2026)
- **Khung pháp lý:** Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), sửa đổi bởi Thông tư 17/2025/TT-BGDĐT (12/09/2025) và Thông tư 101/2026/TT-BGDĐT (ban hành 30/11/2026).
  - *Lưu ý đối chiếu:* `thuvienphapluat.vn` ghi ngày hiệu lực Thông tư 101 là `15/01/2027`; Cổng TTĐT Chính phủ ghi `15/01/2026`.
- **Thời lượng bắt buộc Lớp 3:** 980 tiết/năm (35 tuần, 28 tiết/tuần, 35 phút/tiết).
- **Bộ sách giáo khoa Lớp 3 (2026–2027):** Bộ chính thức toàn quốc **Kết nối tri thức với cuộc sống** (14 cuốn); 2 bộ đối chiếu tách biệt: **Chân trời sáng tạo** và **Cánh Diều**.

## 2. Cấu trúc thư mục GitHub Pages
```text
gia-su-nhi/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── assets/
│   ├── mascot-owl.png
│   └── world-banner.png
├── css/
│   └── style.css
└── js/
    ├── storage.js
    ├── ai-tutor.js
    ├── app.js
    └── data/
        ├── curriculum.js
        ├── textbooks.js
        ├── textbooks-extra.js
        ├── subjects-p2.js
        └── world-p3.js
```

## 3. Cài đặt lên GitHub Pages & iPhone/iPad
1. Giải nén `gia-su-nhi-lop3-full-v6.zip` và tải toàn bộ lên gốc repository GitHub.
2. Vào **Settings → Pages → Source: Deploy from a branch**, chọn `main` / `(root)`, bấm **Save**.
3. Mở link trên Safari (iPhone/iPad) → **Chia sẻ → Thêm vào Màn hình chính** để dùng như ứng dụng độc lập và học offline.

## 4. Báo cáo kiểm toán & nghiệm thu (Giai đoạn 4)
- **Đã hoàn thành và kiểm thử tự động ĐẠT:**
  - Đầy đủ 9 môn/hoạt động giáo dục bắt buộc Lớp 3 + nội dung bổ trợ tách bạch + 12/12 khu vực thế giới học tập.
  - 3 bộ sách tách biệt (KNTT, Chân trời sáng tạo, Cánh Diều), không trộn lẫn thứ tự bài.
  - Kiểm toán toàn bộ câu hỏi trắc nghiệm, hoạt động tương tác, Thám tử nhí và Đấu trường gia đình: 100% đáp án nằm đúng trong danh sách lựa chọn.
  - Kiểm toán bảo mật: Không dùng `alert()/confirm()/prompt()`, không dùng `eval()`, không lộ API key, không quảng cáo, thoát ký tự HTML bằng `esc()`.
  - Kiểm thử hiển thị giao diện trang chủ (render screenshot) và kiểm tra cú pháp HTML/JS không có lỗi.
- **Chưa thể kiểm thử tự động trong môi trường máy chủ (phụ thuộc thiết bị thật):**
  - Thao tác cảm ứng thực tế khi vẽ tranh trên Safari iPhone/iPad.
  - Chất lượng giọng đọc tiếng Việt (`speechSynthesis`) và quyền Micro (`SpeechRecognition`) trên từng phiên bản iOS/Android.
  - Cài đặt Home Screen PWA và chế độ máy bay (offline) trực tiếp trên GitHub Pages thật.
- **Kết luận nghiệm thu:** **ĐẠT CÓ ĐIỀU KIỆN** (sẵn sàng triển khai lên GitHub Pages; phụ huynh nên mở thử giọng đọc, micro và bảng vẽ 1 lượt trên điện thoại/iPad của bé).
