# 🎄 Merry Christmas - Christmas Greeting Website

## Giới thiệu

Đây là một **website chúc mừng Giáng Sinh** được viết bằng **HTML5, CSS3 và JavaScript thuần** (không sử dụng framework hay thư viện ngoài).

Website có giao diện sinh động, đẹp mắt với hiệu ứng animation, âm thanh Giáng Sinh, và tuyết rơi tương tác.

---

## 📁 Cấu trúc Thư mục

```
christmas-greeting/
│
├── index.html              # File HTML chính
├── css/
│   └── style.css          # File CSS với toàn bộ styling & animation
├── js/
│   └── script.js          # File JavaScript cho tương tác & hiệu ứng
├── assets/
│   ├── images/            # Thư mục ảnh (dành cho mở rộng)
│   └── audio/             # Thư mục âm thanh (dành cho mở rộng)
└── README.md              # File này

```

---

## 🚀 Cách Sử Dụng

### Chạy Trực Tiếp
1. **Mở file `index.html` bằng trình duyệt**
   - Double-click vào file `index.html`
   - Hoặc chuột phải → "Open with Browser"
   - Hoặc drag file vào cửa sổ trình duyệt

### Chạy Qua Live Server (VS Code)
1. Cài đặt extension **Live Server** trong VS Code
2. Chuột phải vào `index.html` → "Open with Live Server"
3. Trình duyệt sẽ tự động mở tại `http://localhost:5500`

---

## ✨ Tính Năng

### 1. **Giao Diện Đẹp**
- Nền gradient xanh Noel sang trọng
- Tiêu đề phát sáng (glowing effect)
- Chữ có shadow hiệu ứng

### 2. **Cây Thông Noel Tương Tác**
- Cây thông được vẽ bằng CSS (không cần ảnh)
- Ngôi sao phía trên có hiệu ứng nhấp nháy
- Cây rung nhẹ khi trang tải

### 3. **Hiệu Ứng Tuyết Rơi**
- Bấm nút "Tạo tuyết rơi" để bật/tắt
- Tuyết rơi xuống từ từ với animation mượt mà
- Tuyết có kích thước ngẫu nhiên

### 4. **Nhạc Giáng Sinh**
- Bấm nút "Bật nhạc" để phát Jingle Bells
- Nhạc sẽ lặp liên tục cho đến khi tắt
- Âm thanh từ CDN nên không cần tải file

### 5. **Phím Tắt**
- **Space**: Bật/tắt tuyết rơi
- **M**: Bật/tắt nhạc

### 6. **Responsive Design**
- Hiển thị đẹp trên desktop, tablet và mobile
- Tự động thay đổi kích thước phần tử

---

## 📝 Chi Tiết Code

### HTML (index.html)
- Cấu trúc semantic với các `div` có class rõ ràng
- Audio element ẩn cho nhạc
- Link đến CSS và JavaScript

### CSS (css/style.css)
Gồm các phần:
1. **Reset & Global** - Xóa margin/padding mặc định
2. **Tuyết Rơi** - Animation cho các bông tuyết
3. **Container & Layout** - Bố cục chính
4. **Header & Title** - Tiêu đề phát sáng
5. **Cây Thông** - Vẽ cây bằng CSS (clip-path)
6. **Nút Bấm** - Styling nút với hover effect
7. **Responsive** - Media queries cho mobile

### JavaScript (js/script.js)
Gồm các hàm chính:
- `setupAudio()` - Thiết lập file âm thanh
- `toggleMusic()` - Bật/tắt nhạc
- `createSnowflake()` - Tạo bông tuyết ngẫu nhiên
- `toggleSnow()` - Bật/tắt hiệu ứng tuyết
- `initialize()` - Khởi tạo trang khi tải xong

---

## 🎨 Tùy Chỉnh

### Thay Đổi Âm Thanh
Mở file `js/script.js`, tìm dòng:
```javascript
christmasMusic.src = 'https://assets.mixkit.co/active_storage/sfx/2724/2724-preview.mp3';
```
Thay bằng URL nhạc khác hoặc file cục bộ.

### Thay Đổi Màu Sắc
Mở file `css/style.css` và thay đổi:
```css
background: linear-gradient(135deg, #0a1f2e 0%, #1a4d6d 50%, #0f3d5c 100%);
```

### Thay Đổi Lời Chúc
Mở file `index.html`, tìm dòng:
```html
<p class="message-text">
    Chúc bạn một mùa Giáng Sinh an lành,<br>
    ấm áp và hạnh phúc bên gia đình ❤️
</p>
```

### Thêm Hiệu Ứng Thêm
Bạn có thể thêm CSS animation trong `style.css` hoặc JavaScript event listener trong `script.js`.

---

## 🌐 Deploy lên GitHub Pages

1. Tạo repository trên GitHub tên `christmas-greeting`
2. Upload tất cả file lên repository
3. Vào Settings → Pages
4. Chọn branch `main` → Save
5. Truy cập `https://username.github.io/christmas-greeting`

---

## 📱 Tương Thích

✅ **Chrome, Firefox, Safari, Edge** - Tất cả trình duyệt hiện đại
✅ **Desktop** - Hiển thị tối ưu
✅ **Tablet** - Responsive tốt
✅ **Mobile** - Các nút và text tự động điều chỉnh

---

## 🔧 Trường Hợp Gặp Sự Cố

### Nhạc không phát
- **Nguyên nhân**: Trình duyệt không cho phép tự động phát âm thanh
- **Giải pháp**: 
  - Bấm nút "Bật nhạc" thủ công
  - Hoặc cho phép trình duyệt phát âm thanh
  - Kiểm tra console (F12) để xem lỗi

### Tuyết không rơi
- **Giải pháp**: Kiểm tra trong console, bấm F12 → Tab Console

### Hiệu ứng chậm trên mobile
- **Giải pháp**: Đây là bình thường, các animation sẽ chạy mượt hơn trên thiết bị mạnh hơn

---

## 💡 Ý Tưởng Mở Rộng

1. **Thêm Form Tên** - Cho phép nhập tên và nhận lời chúc riêng
2. **Lưu Ưa Thích** - Dùng LocalStorage để nhớ cài đặt
3. **Chia Sẻ Lên Mạng Xã Hội** - Thêm nút share
4. **Theme Tối/Sáng** - Toggle giữa giao diện tối và sáng
5. **Thêm Hiệu Ứng Pháo Hoa** - Khi click vào cây

---

## 📄 License

Tự do sử dụng, sửa đổi và chia sẻ. ✨

---

## 🎉 Chúc Mừng Giáng Sinh!

**Merry Christmas! 🎄🎅**

Hy vọng bạn thích website này. Nếu có câu hỏi, hãy tạo issue hoặc pull request! 

---

## 👤 Tác Giả

Được viết bằng ❤️ cho Giáng Sinh 2025

**Created with: HTML5 | CSS3 | Vanilla JavaScript**
