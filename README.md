# IDS CRM Tool

Website theo dõi hoạt động kinh doanh, chăm sóc khách hàng và xét duyệt đề xuất mở điểm của IDS. Bản mã nguồn công khai khởi tạo với danh mục khách hàng trống.

## Tài khoản và quyền

| Vai trò | Tên tài khoản | Công việc |
| --- | --- | --- |
| Sale | `salerep01`, `salerep02`, … | Xem khách hàng được giao, ghi hoạt động chăm sóc và gửi đề xuất mở điểm. |
| Sale Admin | `saleadmin01` | Quản lý dữ liệu CRM, nhập danh mục, xem hồ sơ mở điểm và bổ sung ảnh khi hồ sơ chờ duyệt. |
| Giám sát | `giamsat01` | Xem báo cáo toàn đội, xem ảnh và duyệt hoặc từ chối đề xuất mở điểm. |
| Giám đốc | `giamdoc01` | Xem báo cáo toàn đội, xem ảnh và duyệt hoặc từ chối đề xuất mở điểm. |
| Admin Root | `adminroot` | Vào mọi khu vực, làm việc theo mã Sale, quản lý dữ liệu, duyệt mở điểm và quản lý tài khoản nhân sự. |

Mở `/login` và chọn khu vực làm việc. Mỗi người xác thực bằng tài khoản ChatGPT cá nhân. Lần đầu, nhân viên nhập tên tài khoản IDS và mã kích hoạt một lần do Admin Root cấp trong **Tài khoản nhân sự** (`/accounts`). Mã có hiệu lực 24 giờ. Tài khoản chủ được nhận diện là `adminroot` khi đăng nhập bằng danh tính chủ hệ thống đã cấu hình. Nếu website đặt ở chế độ riêng tư, chủ website cần mời nhân viên truy cập trước.

## Đề xuất mở điểm

1. Sale lập đề xuất cho địa bàn phụ trách, nhập thông tin điểm bán và có thể gửi ảnh.
2. Sale Admin mở hồ sơ đang chờ duyệt để kiểm tra nội dung, xem ảnh và bổ sung ảnh thực tế.
3. Giám sát hoặc Giám đốc xem hồ sơ và ảnh trước khi chọn duyệt hay từ chối. Khi từ chối, người duyệt nhập lý do. Quyết định đầu tiên có hiệu lực chung cho toàn đội và xuất hiện trong lịch sử hồ sơ.

## Chạy dự án

Dùng Node.js 22.13 trở lên và npm. Trong thư mục gốc, chạy các lệnh sau.

```sh
npm run install:ci
npm run dev
```

Kiểm tra bản dựng bằng `npm run build`. Bản triển khai dùng các binding `DB` cho dữ liệu, `BUCKET` cho ảnh, `IDS_ADMIN_EMAIL` cho email chủ hệ thống và `IDS_TRUSTED_ORIGIN` cho địa chỉ HTTPS chính xác của website. Cổng xác thực Sites cung cấp danh tính khi người dùng đăng nhập.
