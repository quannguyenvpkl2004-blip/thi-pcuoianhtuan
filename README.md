# Hướng Dẫn Sử Dụng & Chỉnh Sửa Website Thiệp Cưới Cao Cấp
**Chú rể:** Hoàng Nghiêm Tuấn  
**Cô dâu:** Cẩm Ngọc Ánh  
**Ngày cưới:** 01/01/2027  

---

## 1. Cấu trúc thư mục dự án
```text
thiep-cuoi-tuan-anh/
├── index.html                  # File giao diện chính của thiệp cưới
├── README.md                   # Tài liệu hướng dẫn chỉnh sửa
├── css/
│   └── style.css               # Toàn bộ định dạng, bảng màu, hiệu ứng & responsive
├── js/
│   └── main.js                 # Xử lý mở phong bì, nhạc, countdown, lightbox, form RSVP
└── assets/
    ├── images/                 # Chứa toàn bộ ảnh cưới placeholder
    ├── music/                  # Đặt file nhạc nền MP3 tại đây
    ├── qr/                     # Đặt mã QR mừng cưới Nhà Trai & Nhà Gái
    └── icons/                  # Biểu tượng trang trí (song hỷ)
```

---

## 2. Hướng dẫn thay thế hình ảnh (`assets/images/`)
Hiện tại toàn bộ ảnh đang dùng file SVG placeholder đúng tỷ lệ chuẩn để tránh méo khung hình. Khi có ảnh thật (`.jpg`, `.png`, `.webp`), bạn chép ảnh vào thư mục `assets/images/` và cập nhật đường dẫn trong `index.html`:

| Vị trí trên thiệp | File placeholder hiện tại | Tỷ lệ khuyên dùng |
| :--- | :--- | :--- |
| Ảnh đôi bên trong phong bì mở thiệp | `assets/images/envelope-couple.jpg` | Dọc `4:5` (600×750px) |
| Ảnh cưới chính ở đầu trang (Hero) | `assets/images/hero-couple.jpg` | Dọc `3:4` (900×1200px) |
| Ảnh tạp chí Sweet Wedding (ảnh lớn) | `assets/images/sweet-wedding-1.jpg` | Dọc `4:5` (800×1000px) |
| Ảnh tạp chí Sweet Wedding (ảnh nhỏ) | `assets/images/sweet-wedding-2.jpg` | Dọc `4:5` (600×750px) |
| Chân dung Chú rể Hoàng Nghiêm Tuấn | `assets/images/groom.jpg` | Dọc `7:9` (700×900px) |
| Chân dung Cô dâu Cẩm Ngọc Ánh | `assets/images/bride.jpg` | Dọc `7:9` (700×900px) |
| Album ảnh cưới (6 ảnh bất đối xứng) | `assets/images/album-1.jpg` → `album-6.svg` | Dọc (`album-1, 4`), Ngang (`album-2, 5`), Vuông (`album-3, 6`) |

---

## 3. Hướng dẫn chèn nhạc nền (`assets/music/`)
1. Chuẩn bị file nhạc cưới định dạng `.mp3`.
2. Đổi tên file thành `wedding-music.mp3` và chép vào thư mục `assets/music/`.
3. Nhạc sẽ tự động phát khi khách mời chạm vào phong bì để mở thiệp, và có nút bật/tắt cố định ở góc dưới bên phải màn hình.

---

## 4. Hướng dẫn thay mã QR & thông tin ngân hàng (`assets/qr/`)
1. Lưu ảnh mã QR ngân hàng của Chú rể và Cô dâu vào thư mục `assets/qr/` (ví dụ `qr-nha-trai.png`, `qr-nha-gai.png`).
2. Mở file `index.html`, tìm đến mục **`L. MỪNG CƯỚI`** (`id="gift-section"`), thay đường dẫn `src` của 2 thẻ `<img>` và điền Tên Ngân Hàng, Số Tài Khoản tương ứng.

---

## 5. Hướng dẫn chỉnh sửa thông tin gia đình, địa điểm & thời gian
Mở file `index.html` và tìm các chú thích tiếng Việt được đánh dấu sẵn:
- **Thông tin gia đình (`id="family-info"`):** Tìm `[Họ và tên Bố Chú Rể]`, `[Họ và tên Mẹ Chú Rể]`, `[Nhập địa chỉ gia đình Nhà Trai tại đây]` và tương tự cho Nhà Gái.
- **Thời gian & Địa điểm tổ chức (`id="wedding-events"`):** Chỉnh giờ và địa điểm cho 3 mục: *Lễ Thành Hôn*, *Tiệc Cưới Nhà Trai*, *Tiệc Cưới Nhà Gái*. Đồng thời thay thuộc tính `href="#map-placeholder-1"` bằng link Google Maps thực tế của từng địa điểm.
- **Cá nhân hóa tên khách mời qua đường dẫn:** Bạn có thể gửi link dạng `https://ten-mien-cua-ban/?invite=Anh+Minh+và+Gia+Đình` — website sẽ tự động điền tên khách mời lên tấm thư mời.

---

## 6. Kết nối Form RSVP với Google Sheets hoặc Firebase
Mở file `js/main.js`, tìm đối tượng `WEDDING_CONFIG` ở đầu file:
- Dán URL Web App của Google Apps Script (hoặc endpoint Firebase) vào thuộc tính `rsvpEndpointUrl`.
- Ngay khi có URL, form xác nhận tham dự sẽ tự động gửi dữ liệu JSON (`fullName`, `phone`, `attendance`, `party`, `message`, `submittedAt`) qua phương thức `POST`.

---

## 7. Triển khai lên GitHub Pages
1. Tạo một repository mới trên GitHub và tải toàn bộ thư mục `thiep-cuoi-tuan-anh` lên (đảm bảo `index.html` nằm ở thư mục gốc của repo).
2. Vào **Settings → Pages → Branch**, chọn nhánh `main` và nhấn **Save**.
3. Sau khoảng 1 phút, website thiệp cưới của bạn sẽ hoạt động trực tuyến trên cả điện thoại và máy tính.
