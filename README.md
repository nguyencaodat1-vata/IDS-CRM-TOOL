# IDS CRM Tool

Website theo dõi hoạt động chăm sóc khách hàng, lịch sử mua hàng, công nợ và đề xuất mở điểm của IDS. Bản mã nguồn công khai khởi tạo với danh mục khách hàng trống.

[**Trang truy cập công khai trên GitHub Pages**](https://nguyencaodat1-vata.github.io/IDS-CRM-TOOL/) · [**Mở website IDS CRM**](https://ids-dashboard-bod.nguyencaodat1.chatgpt.site/login) · [**Quản lý họ và tên**](https://ids-dashboard-bod.nguyencaodat1.chatgpt.site/accounts)

Đăng nhập bằng tài khoản ChatGPT đã được cấp quyền truy cập website IDS. Trong **Tài khoản nhân sự**, chọn **Sửa họ và tên** ở dòng `adminroot`, nhập họ tên rồi chọn **Lưu thay đổi**. Để cập nhật tên nhân viên, chọn **Chỉnh sửa** ở dòng tài khoản tương ứng.

## Tài khoản và quyền

| Vai trò | Tên tài khoản | Công việc |
| --- | --- | --- |
| Sale | `salerep01`, `salerep02`, … | Xem khách được giao, ghi kết quả chăm sóc, xem sản lượng, công nợ và gửi đề xuất mở điểm. |
| Sale Admin | `saleadmin01` | Quản lý dữ liệu CRM, danh mục lý do chưa mua, nhập Excel mua hàng và công nợ, cập nhật số dư theo hóa đơn và bổ sung ảnh hồ sơ mở điểm. |
| Giám sát | `giamsat01` | Xem báo cáo toàn đội, xem ảnh và duyệt hoặc từ chối đề xuất mở điểm. |
| Giám đốc | `giamdoc01` | Xem báo cáo toàn đội, xem ảnh và duyệt hoặc từ chối đề xuất mở điểm. |
| Admin Root | `adminroot` | Vào mọi khu vực, làm việc theo mã Sale, quản lý dữ liệu, duyệt mở điểm và quản lý tài khoản nhân sự. |

Mở `/login` và chọn khu vực làm việc. Mỗi người xác thực bằng tài khoản ChatGPT cá nhân. Lần đầu, nhân viên nhập tên tài khoản IDS và mã kích hoạt một lần do Admin Root cấp trong **Tài khoản nhân sự** (`/accounts`). Mã có hiệu lực 24 giờ. Tài khoản chủ được nhận diện là `adminroot` khi đăng nhập bằng danh tính chủ hệ thống đã cấu hình. Nếu website đặt ở chế độ riêng tư, chủ website cần mời nhân viên truy cập trước.

## Hoạt động chăm sóc, mua hàng và công nợ

Khi cài mới, Sale Admin nhập danh mục khách hàng, gán mã Sale rồi mở **Lý do chưa mua** để tạo danh sách cho đội Sale. Admin Root cũng có quyền quản lý danh sách này.

Trong **Không gian Sale**, chọn khách hàng rồi ghi kết quả của lần liên hệ. Khi chọn **Chưa mua**, Sale chọn lý do từ danh mục đang áp dụng. Sale Admin quản lý tên và trạng thái sử dụng của từng lý do. Nhật ký giữ nội dung lý do tại thời điểm ghi nhận.

Sale Admin tạo hoặc nhập danh mục khách hàng trước, sau đó dùng mẫu Excel trong mục mua hàng. Mỗi dòng thể hiện một sản phẩm trên một chứng từ và cần có mã khách, số hóa đơn, số dòng, ngày mua, mã sản phẩm, tên sản phẩm và số lít. Định dạng mã khách và số hóa đơn dưới dạng văn bản để giữ số 0 ở đầu. Kiểm tra kết quả xem trước rồi xác nhận nhập.

Hệ thống nhận diện từng dòng qua mã khách, số hóa đơn và số dòng. Dòng đã nhập với nội dung giống nhau được bỏ qua khi gửi lại. Nếu cùng khóa nhưng nội dung khác, hệ thống báo lỗi để người nhập đối chiếu. Các dòng trong tệp chỉ được ghi khi dữ liệu hợp lệ. Hồ sơ khách hàng hiển thị ngày mua gần nhất và tổng lít theo tháng, chi tiết từng sản phẩm.

Trong **Công nợ**, Sale Admin có thể cập nhật từng chứng từ hoặc nhập file Excel. Mỗi dòng ứng với một mã khách và một số hóa đơn, gồm số tiền còn phải thu (đồng), ngày đến hạn và ghi chú. Điền số dư hiện tại của hóa đơn. Dùng số 0 để ghi nhận đã tất toán. Với hóa đơn còn dư, hệ thống tính số ngày quá hạn từ ngày kế tiếp ngày đến hạn theo giờ Việt Nam.

Trước khi nhập, kiểm tra số hóa đơn mới, số hóa đơn cần cập nhật và các dòng có số liệu trùng với dữ liệu đang lưu. Các hóa đơn ngoài tệp giữ số dư hiện tại. Để trống ghi chú khi nhập nếu muốn giữ ghi chú thu nợ đang lưu. Có thể xóa ghi chú khi chỉnh từng hóa đơn. Nếu người khác đã cập nhật một số dư khác trong lúc xem trước, hãy đối chiếu dữ liệu rồi xem trước lại.

Hai mẫu trống được tải từ đường dẫn trên cùng website.

- Mẫu mua hàng ở `/templates/mua-hang.xlsx`
- Mẫu công nợ ở `/templates/cong-no.xlsx`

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
