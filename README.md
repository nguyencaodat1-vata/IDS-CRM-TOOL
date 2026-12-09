# IDS CRM Tool

Website theo dõi hoạt động chăm sóc khách hàng, lịch sử mua hàng, công nợ và đề xuất mở điểm của IDS. Bản mã nguồn công khai khởi tạo với danh mục khách hàng trống.

## Tài khoản và quyền

| Vai trò | Tên tài khoản | Công việc |
| --- | --- | --- |
| Sale | `salerep01`, `salerep02`, … | Xem khách được giao, ghi kết quả chăm sóc, xem sản lượng, công nợ và gửi đề xuất mở điểm. |
| Sale Admin | `saleadmin01` | Quản lý dữ liệu CRM, danh mục lý do chưa mua, nhập lịch sử mua hàng, cập nhật công nợ và bổ sung ảnh hồ sơ mở điểm. |
| Giám sát | `giamsat01` | Xem báo cáo toàn đội, xem ảnh và duyệt hoặc từ chối đề xuất mở điểm. |
| Giám đốc | `giamdoc01` | Xem báo cáo toàn đội, xem ảnh và duyệt hoặc từ chối đề xuất mở điểm. |
| Admin Root | `adminroot` | Vào mọi khu vực, làm việc theo mã Sale, quản lý dữ liệu, duyệt mở điểm và quản lý tài khoản nhân sự. |

Mở `/login` và chọn khu vực làm việc. Mỗi người xác thực bằng tài khoản ChatGPT cá nhân. Lần đầu, nhân viên nhập tên tài khoản IDS và mã kích hoạt một lần do Admin Root cấp trong **Tài khoản nhân sự** (`/accounts`). Mã có hiệu lực 24 giờ. Tài khoản chủ được nhận diện là `adminroot` khi đăng nhập bằng danh tính chủ hệ thống đã cấu hình. Nếu website đặt ở chế độ riêng tư, chủ website cần mời nhân viên truy cập trước.

## Hoạt động chăm sóc, mua hàng và công nợ

Khi cài mới với danh mục trống, Sale Admin nhập danh mục khách hàng, gán mã Sale và tạo các lý do chưa mua phù hợp với đơn vị.

Trong **Không gian Sale**, chọn khách hàng rồi ghi kết quả của lần liên hệ. Khi chọn **Chưa mua**, Sale chọn lý do từ danh mục đang áp dụng. Sale Admin quản lý tên và trạng thái sử dụng của từng lý do. Nhật ký giữ nội dung lý do tại thời điểm ghi nhận.

Sale Admin tạo hoặc nhập danh mục khách hàng trước, sau đó dùng mẫu Excel trong mục mua hàng. Mỗi dòng thể hiện một sản phẩm trên một chứng từ và cần có mã khách, số hóa đơn, số dòng, ngày mua, mã sản phẩm, tên sản phẩm và số lít. Định dạng mã khách và số hóa đơn dưới dạng văn bản để giữ số 0 ở đầu. Kiểm tra kết quả xem trước rồi xác nhận nhập.

Hệ thống nhận diện từng dòng qua mã khách, số hóa đơn và số dòng. Dòng đã nhập với nội dung giống nhau được bỏ qua khi gửi lại. Nếu cùng khóa nhưng nội dung khác, hệ thống báo lỗi để người nhập đối chiếu. Các dòng trong tệp chỉ được ghi khi dữ liệu hợp lệ. Hồ sơ khách hàng hiển thị ngày mua gần nhất và tổng lít theo tháng, chi tiết từng sản phẩm.

Trong mục **Công nợ**, Sale Admin cập nhật số tiền còn phải thu bằng đồng Việt Nam, ngày đến hạn và ghi chú cho từng khách hàng, từng hóa đơn. Hóa đơn còn dư được coi là quá hạn từ ngày kế tiếp ngày đến hạn theo giờ Việt Nam. Số dư bằng 0 được ghi nhận là đã tất toán.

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
