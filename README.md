# IDS CRM Tool

Mã nguồn website quản lý bán hàng và chăm sóc khách hàng IDS.

- Sale ghi hoạt động chăm sóc, lưu ảnh ghé thăm và đề xuất mở điểm mới.
- Giám đốc tra mã khách, xem kết quả bán hàng và theo dõi cam kết đầu tư.
- Admin quản lý danh mục khách, nhập CSV và cập nhật số liệu báo cáo.

Bản công khai bắt đầu với danh mục trống.

## Đăng nhập theo tài khoản

Mở đường dẫn website do IDS cung cấp. Trang chủ và `/login` hiển thị ba lối vào. Mỗi người đăng nhập bằng tài khoản ChatGPT của chính mình. Hệ thống mở khu vực tương ứng với quyền Admin đã cấp.

| Vai trò | Đường dẫn trên website | Phạm vi |
| --- | --- | --- |
| Sale | `/sale` | Khách hàng của mã Sale được giao, nhật ký và đề xuất mở điểm của cá nhân. |
| Giám đốc | `/director` | Xem báo cáo và tra cứu khách hàng của đội kinh doanh. |
| Admin | `/admin` | Cập nhật dữ liệu. Mở **Tài khoản nhân sự** (`/accounts`) để cấp, đổi hoặc ngừng quyền của từng email. |

Trong **Tài khoản nhân sự**, Admin tạo mã kích hoạt một lần cho tên đăng nhập của từng người. Sau khi xác thực bằng tài khoản ChatGPT cá nhân, nhân viên nhập tên IDS và mã để liên kết lần đầu. Những lần sau hệ thống nhận diện đúng tài khoản đã liên kết. Khi website đặt ở chế độ riêng tư, cần mời nhân viên truy cập website bằng email của họ.

## Chạy trên máy cá nhân

Cần Node.js 22.13 trở lên và npm. Tại thư mục gốc, chạy:

```sh
npm run install:ci
npm run dev
```

Để kiểm tra bản dựng:

```sh
npm run build
```
