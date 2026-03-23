# Ứng dụng Tích hợp của Tôi

Một ứng dụng Node.js tích hợp với các dịch vụ khác nhau bao gồm Google Calendar, Gmail và LinkedIn. Ứng dụng này cung cấp giải pháp dựa trên server để quản lý tích hợp và có thể chạy như một dịch vụ Windows.

## Tính năng

- **Tích hợp Google Calendar**: Quản lý sự kiện lịch qua `calendar.js`
- **Tích hợp Gmail**: Xử lý các thao tác email qua `gmail.js`
- **Tích hợp LinkedIn**: Kết nối với các dịch vụ LinkedIn qua `linkedin.js`
- **Máy chủ Express**: Máy chủ API RESTful chạy trên cổng 3000 (có thể cấu hình)
- **Hỗ trợ dịch vụ Windows**: Có thể cài đặt như một dịch vụ Windows bằng `node-windows`

## Yêu cầu tiên quyết

- Node.js (v14 trở lên)
- npm
- Thông tin xác thực Google API (cho các dịch vụ Google)
- Hệ điều hành Windows (để cài đặt dịch vụ)

## Cài đặt

1. Sao chép kho lưu trữ:
   ```bash
   git clone https://github.com/Trantoan-blip/SOA.git
   cd SOA/src
   ```

2. Cài đặt các phụ thuộc:
   ```bash
   npm install
   ```

3. Thiết lập biến môi trường:
   - Sao chép `.env.example` thành `.env` (nếu có) hoặc tạo file `.env`
   - Thêm các khóa API và cấu hình của bạn:
     ```
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     LINKEDIN_API_KEY=your_linkedin_api_key
     PORT=3000
     ```

## Sử dụng

### Phát triển
```bash
npm run dev
```

### Sản xuất
```bash
npm start
```

Máy chủ sẽ khởi động trên cổng đã cấu hình (mặc định: 3000).

## Điểm cuối API

- `GET /` - Kiểm tra sức khỏe
- Các điểm cuối bổ sung được định nghĩa trong `server.js` và các module tích hợp

## Cài đặt dịch vụ Windows

Để cài đặt như một dịch vụ Windows:

1. Chạy script cài đặt:
   ```bash
   node install-service.js
   ```

2. Dịch vụ sẽ được cài đặt và có thể được quản lý qua bảng điều khiển Dịch vụ Windows.

## Cấu trúc dự án

```
src/
├── server.js              # Máy chủ Express chính
├── calendar.js            # Tích hợp Google Calendar
├── gmail.js               # Tích hợp Gmail
├── linkedin.js            # Tích hợp LinkedIn
├── install-service.js     # Trình cài đặt dịch vụ Windows
├── package.json           # Phụ thuộc và script
├── .env                   # Biến môi trường (không commit)
├── .gitignore             # Quy tắc git ignore
└── daemon/                # File dịch vụ Windows
    ├── myintegrationapp.exe
    ├── myintegrationapp.exe.config
    └── myintegrationapp.xml
```

## Cấu hình

Cấu hình ứng dụng bằng biến môi trường trong `.env`:

- `PORT`: Cổng máy chủ (mặc định: 3000)
- `GOOGLE_CLIENT_ID`: ID khách hàng Google API
- `GOOGLE_CLIENT_SECRET`: Bí mật khách hàng Google API
- `LINKEDIN_API_KEY`: Khóa API LinkedIn

## Đóng góp

1. Fork kho lưu trữ
2. Tạo nhánh tính năng
3. Commit các thay đổi của bạn
4. Push lên nhánh
5. Tạo Pull Request

## Giấy phép

Dự án này được cấp phép theo Giấy phép MIT.