# Web CV - Vy Ngọc Định

## Mô tả
Bộ file static site (HTML/CSS/JS) để làm CV cá nhân, có:
- Theme tối (mặc định) và sáng, nút đổi theme (biểu tượng mặt trăng / mặt trời).
- Các thẻ bo góc theo phong cách iOS, viền neon đổi màu chậm.
- Thông tin lấy từ `info.json` để dễ sửa.

## Cấu trúc thư mục
```
cv-site/
  index.html
  styles.css
  script.js
  info.json
  README.md
  assets/
    images/
      skillsmatrix.png
      chungchi.png
    favicon.ico
    fonts/
      README.txt
```

## Cấu hình nhanh
- Sửa `info.json` để thay đổi nội dung CV.
- Thêm ảnh/project vào `assets/images/` và sửa đường dẫn trong `info.json`.
- Để dùng font riêng, đặt file vào `assets/fonts/` và cập nhật `styles.css`.

## Triển khai
Bạn có thể upload nguyên thư mục lên GitHub Pages hoặc Firebase Hosting.

