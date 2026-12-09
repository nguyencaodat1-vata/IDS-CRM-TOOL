# IDS CRM Tool

Hệ thống theo dõi hoạt động chăm sóc khách hàng, lịch sử mua hàng (dầu nhờn & phụ tùng), tuổi nợ phải thu, báo cáo điều hành PCO và xét duyệt đề xuất mở điểm của **IDS**.

- [**Trang truy cập công khai & Demo 5 vai trò trên GitHub Pages**](https://nguyencaodat1-vata.github.io/IDS-CRM-TOOL/)
- **Bản Demo 5 vai trò trực tiếp trên trình duyệt (SQLite WASM)**: mở mục `Đăng nhập demo (5 vai trò)` ngay trên trang GitHub Pages.

## 5 Vai trò và phân quyền nghiệp vụ

| Vai trò | Tài khoản mặc định | Tài khoản Demo | Nghiệp vụ chính |
| --- | --- | --- | --- |
| **Sale** | `salerep01`, `salerep02`, … | `salerep.demo` / `SaleRep!Demo26` | Xem khách phụ trách, ghi nhật ký chăm sóc (kèm chụp ảnh ghé thăm), tra cứu sản lượng – phụ tùng – công nợ và gửi đề xuất mở điểm. |
| **Sale Admin** | `saleadmin01` | `saleadmin.demo` / `SaleAdmin!Demo26` | Quản lý danh mục khách hàng (nhập CSV / nạp dữ liệu mẫu), quản lý *Lý do chưa mua*, nhập Excel mua hàng & công nợ, **tổng hợp PCO tự động** và bổ sung ảnh mở điểm. |
| **Giám sát** | `giamsat01` | `giamsat.demo` / `GiamSat!Demo26` | Xem báo cáo giám sát PCO & tuổi nợ toàn đội, theo dõi nhật ký chăm sóc và duyệt hoặc từ chối đề xuất mở điểm. |
| **Giám đốc** | `giamdoc01` | `giamdoc.demo` / `GiamDoc!Demo26` | Xem báo cáo điều hành PCO, xuất CSV báo cáo, kiểm soát tuổi nợ phải thu, hợp đồng đầu tư, hồ sơ khách hàng và duyệt mở điểm. |
| **Admin Root** | `adminroot` | `adminroot.demo` / `AdminRoot!Demo26` | Quản lý toàn bộ tài khoản nhân sự (`/accounts`), cấp thông tin truy cập trực tiếp hoặc mã kích hoạt 24 giờ, làm việc theo từng mã Sale và truy cập mọi phân hệ. |

## Chế độ vận hành độc lập & Tương thích ngược

Hệ thống hỗ trợ **chạy độc lập hoàn toàn** trên Cloudflare Workers + D1 + R2 mà không phụ thuộc vào ChatGPT Sites (đồng thời vẫn tương thích ngược nếu triển khai sau cổng ChatGPT Sites):

1. **Khởi tạo Admin Root lần đầu**: Khi triển khai mới chưa cấu hình `IDS_ADMIN_PASSWORD`, mở `/login` để khởi tạo tài khoản `adminroot` (băm chuẩn WebCrypto `PBKDF2-SHA256` 100.000 vòng, phiên ký `HMAC-SHA256`).
2. **Cấp quyền cho nhân sự (`/accounts`)**:
   - **Cách 1 (Cấp trực tiếp)**: Admin Root tạo/chỉnh sửa tài khoản và thiết lập thông tin xác thực ngay trên trang `/accounts`.
   - **Cách 2 (Mã kích hoạt 24 giờ)**: Admin Root bấm **Cấp mã** để tạo mã dùng một lần (hiệu lực 24 giờ); nhân sự mở tab **Kích hoạt mã 24h** tại `/login` để kích hoạt tài khoản.
3. **Kết nối từ GitHub Pages tới máy chủ riêng**: Trên trang chủ GitHub Pages, bấm nút **Máy chủ CRM** ở góc phải trên cùng để trỏ tới địa chỉ Cloudflare Worker hoặc tên miền riêng của IDS (`IDS_CORS_ORIGIN`).

## Nghiệp vụ Mua hàng, Phụ tùng, Công nợ & Tự động tổng hợp PCO

- **Danh mục Lý do chưa mua**: Tự động khởi tạo sẵn 5 lý do tiêu chuẩn của IDS ngay khi cài mới; Sale Admin có thể thêm, đổi tên hoặc bật/tắt trạng thái sử dụng.
- **Nhập Excel Mua hàng (`/templates/mua-hang.xlsx`)**:
  - Hỗ trợ cả sản lượng dầu nhờn (**Số lít**) và cột tùy chọn **Phụ tùng (chiếc)** trên cùng biểu mẫu (kèm sheet *Hướng dẫn* và định dạng Văn bản giữ số `0` đầu cho mã khách 10 chữ số).
  - Kiểm tra trùng lặp theo khóa `(Mã khách hàng, Số hóa đơn, Dòng hóa đơn)`: bỏ qua dòng trùng khớp hoàn toàn và cảnh báo nếu lệch số liệu.
- **Nhập Excel Công nợ (`/templates/cong-no.xlsx`) & Báo cáo Tuổi nợ BOD**:
  - Cập nhật số dư hiện tại theo từng hóa đơn (`0` đồng = Đã tất toán; để trống ô ghi chú khi nhập hàng loạt sẽ giữ nguyên ghi chú thu nợ đang lưu).
  - Tự động phân nhóm tuổi nợ trên Dashboard điều hành (`Còn hạn`, `Quá hạn 1–30 ngày`, `Quá hạn > 30 ngày`) và liệt kê danh sách khách hàng quá hạn cao nhất, hỗ trợ **Xuất CSV** công nợ và PCO.
- **Tổng hợp PCO tự động (`Quản trị dữ liệu -> Kết quả PCO -> Tổng hợp PCO từ giao dịch`)**:
  - Tự động cộng `Chỉ tiêu (L)` và `Chỉ tiêu gara` từ hồ sơ khách hàng, tính `Sản lượng đạt (L)`, số `Điểm bán đạt ≥ 18 L` và tổng `Phụ tùng (chiếc)` từ hóa đơn trong tháng cho từng mã Sale và dòng `Tổng nhóm`.

## Chạy, Kiểm thử & Triển khai dự án

Yêu cầu **Node.js 22.13+** và `npm`:

```sh
# Cài đặt thư viện
npm ci

# Chạy máy chủ phát triển cục bộ
npm run dev

# Chạy kiểm thử tự động (xác thực độc lập, Demo 5 vai trò, Excel, PCO, công nợ, duyệt mở điểm)
npm test

# Kiểm tra bản dựng Cloudflare Worker & bản tĩnh GitHub Pages
npm run build
npm run build:pages
```

### Triển khai độc lập lên Cloudflare Workers

1. Tạo cơ sở dữ liệu D1 và bucket R2 trên Cloudflare, cập nhật `database_id` trong `wrangler.jsonc`.
2. Chạy migration và triển khai:
   ```sh
   npm run db:migrate
   npm run deploy:worker
   ```
3. Các biến môi trường tùy chọn trên Worker:
   - `IDS_ADMIN_PASSWORD`: Khóa khởi tạo mặc định ban đầu cho `adminroot`.
   - `IDS_AUTH_SECRET`: Khóa bí mật ký phiên làm việc (nếu bỏ trống, hệ thống tự sinh khóa 256-bit lưu trong D1).
   - `IDS_CORS_ORIGIN`: Danh sách tên miền frontend được phép gọi API (mặc định đã bật sẵn `nguyencaodat1-vata.github.io`).
   - `IDS_TRUSTED_ORIGIN` & `IDS_ADMIN_EMAIL`: Chỉ cần thiết nếu vẫn chạy qua cổng ChatGPT Sites.

### Đồng bộ tự động GitHub Pages

Kho mã nguồn đã tích hợp sẵn workflow `.github/workflows/deploy-pages.yml`: mỗi khi đẩy commit mới lên nhánh `main`, GitHub Actions tự động chạy `npm test`, đóng gói `npm run build:pages` và xuất bản lên nhánh `gh-pages`.. Bản mã nguồn công khai khởi tạo với danh mục khách hàng trống.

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
