# Thiệp Mời Cưới Trực Tuyến — Hoàng Nghiêm Tuấn & Cẩm Ngọc Ánh (01.01.2027)

Dự án web thiệp cưới hoàn chỉnh tái hiện trọn vẹn bố cục, họa tiết Song Hỷ (囍), màn rèm đỏ tách đôi, phong bì mở trồi ảnh cô dâu chú rể, tab Nhà Trai / Nhà Gái, lịch & đếm ngược, Sweet Wedding, About Us, Album Slider, RSVP & Gửi quà mừng QR.

## Cấu trúc thư mục
- `index.html`: Toàn bộ giao diện & nội dung của chú rể **Hoàng Nghiêm Tuấn** và cô dâu **Cẩm Ngọc Ánh** (ngày **01/01/2027**).
- `css/style.css`: Bảng màu đỏ son truyền thống (`#8E1C24`) kết hợp kem giấy mỹ thuật (`#FCFBF9`) và vàng champagne (`#C69B53`), hoa văn góc Á Đông, hiệu ứng rèm và phong bì 3D.
- `js/main.js`: Xử lý mở rèm, nhấp mở phong bì, chữ Hỷ (`囍`) rơi lơ lửng, tự động phát nhạc nền `Lễ Đường`, chuyển tab Nhà Trai / Nhà Gái, đếm ngược, Album Slider, Lightbox và Form RSVP.
- `assets/images/`: Toàn bộ 12 ảnh cưới chất lượng cao của cặp đôi.
- `assets/music/`: Đặt tệp nhạc MP3 (ví dụ: `LỄ ĐƯỜNG của Hải Long & Salim KAI ĐINH Official MV - Kai Dinh Official.mp3` hoặc `wedding-music.mp3`).
- `assets/qr/`: Thay thế `qr-groom.svg` và `qr-bride.svg` bằng ảnh mã QR ngân hàng thật của chú rể và cô dâu.

## Các thông tin cần điền nốt trước khi chia sẻ khách mời
Mở `index.html` và điền thông tin thực tế vào các mục đánh dấu `[...]`:
1. Họ tên Bố Mẹ hai bên và địa chỉ Nhà Trai / Nhà Gái.
2. Đường dẫn Google Maps vào thuộc tính `href` của hai nút **Xem bản đồ**.
3. Tên ngân hàng, số tài khoản và ảnh mã QR thật trong mục **Gửi quà mừng**.
4. Cá nhân hóa tên khách mời khi gửi link bằng tham số `?invite=Ten_Khach_Moi` (ví dụ: `index.html?invite=TaQ`).
