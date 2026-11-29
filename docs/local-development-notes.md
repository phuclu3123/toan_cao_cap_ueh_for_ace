# Hai lỗi khi chạy local

## Vite: ECONNREFUSED /api/...

Frontend proxy đến `127.0.0.1:5000`. Chạy backend trong terminal riêng:

```powershell
cd backend
npm.cmd run dev
```

Chờ backend báo đang lắng nghe cổng 5000, rồi chạy frontend ở terminal khác:

```powershell
cd frontend
npm.cmd run dev
```

Nếu backend báo lỗi khởi động, xử lý lỗi đó trước. Thay đổi proxy không
thay thế cho việc chạy backend. Sau khi đổi `vite.config.js`, khởi động
lại tiến trình Vite để nhận cấu hình mới.

## PayOS trả HTTP 429

Đây là phản hồi giới hạn yêu cầu từ nhà cung cấp. Client ưu tiên khoảng
nghỉ `Retry-After`; nếu không có thì tăng dần từ 2 phút đến tối đa 1 giờ.
Lịch đối soát lưu thời gian nghỉ cho toàn bộ đơn đang chờ bằng `$max`,
để không chuyển sang hỏi một đơn khác mỗi phút hoặc mất lịch nghỉ khi
khởi động lại. Các đơn đã thanh toán không bị sửa trạng thái.

Trong lúc nghỉ, webhook vẫn có thể ghi nhận thanh toán. Lỗi kết nối hoặc
429 không được xem là bằng chứng thanh toán thất bại. Nếu nhà cung cấp
tiếp tục trả 429 sau thời gian nghỉ, kiểm tra các tiến trình/server khác
cùng dùng tài khoản PayOS và hạn mức tài khoản. Không cần thay khóa API
chỉ vì xuất hiện 429.
