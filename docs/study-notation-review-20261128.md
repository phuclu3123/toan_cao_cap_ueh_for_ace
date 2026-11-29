# Rà soát ký hiệu và công thức ôn tập — 28/11/2026

## Phạm vi và kết quả

Đối chiếu lại các phản hồi về Leontief, đại lượng biên, co giãn, chain rule và hàm ẩn. Sửa **18 mục thuộc chương 4–7**, giữ 91 mã mục, 287 mã thẻ và 65 câu tự kiểm tra. Giữ các bảng có sẵn; các bảng tra mới được bổ sung vào phần đọc chính.

Không coi kiểm tra cú pháp KaTeX hay việc render thành công là bằng chứng mọi công thức đều đúng. Công thức mới được đối chiếu tài liệu hoặc suy từ quy tắc đã nêu, kèm các phép kiểm tra số độc lập trong `frontend/tests/study-notation-review.test.js`.

## Nguồn đã đối chiếu

Tài liệu tại `C:\Users\ADMIN\Downloads\TL`, bản trích xuất và ảnh render ở `tmp/pdfs/tl-review/`:

| Nội dung | Nguồn và trang PDF | Kết luận áp dụng |
|---|---|---|
| Giao dịch liên ngành | Bảng viết tay Buổi 7, trang 1–8; đặc biệt trang 3. PNTA chương 3, trang 1–3 | Dùng `x_ij = a_ij X_j` theo bảng viết tay: giao dịch, hệ số kỹ thuật, tổng sản lượng là ba đại lượng khác nhau. |
| Đại lượng biên | PNTA chương 5, trang 7–14, 33–34 | Dùng `M_y`, tra MC, MR, MU, MP, MPC, MPS, MRP theo đúng biến độc lập. Thu nhập ký hiệu I. |
| Co giãn | PNTA chương 5, trang 14–21 | Phân biệt hệ số có dấu với độ lớn; phân biệt hệ số tại điểm với tỷ số thay đổi hữu hạn và cầu ngược. Ghi rõ cách đọc chỉ số. |
| Chain rule | PNTA chương 5, trang 22–23, 29–33; chương 6, trang 50–54 | Tách một tầng, nhiều tầng và nhiều nhánh. Công thức theo đường ẩn được **suy bằng cách ghép** chain rule và đạo hàm hàm ẩn, không gán là trích nguyên một công thức trên slide. |
| Hàm ẩn và tiết kiệm | PNTA chương 5, trang 29–34 | Chọn điểm/nhánh trước; kiểm tra mẫu; tính biên rồi mới chuẩn hóa thành co giãn. |

## Các sửa đổi chính

### Chương 4

- Bỏ ký hiệu `z_ij` tự đưa vào ở phần tra nhanh; dùng `x_ij`, `a_ij`, `X_j` đồng nhất với bảng viết tay và phần diễn giải.
- Sửa cùng quy ước ở cân đối hàng/cột, tổng giao dịch, công nghệ mới, thay đổi cầu cuối và điều kiện của thẻ sinh từ mục.
- Không đồng nhất `x_ij` với `a_ij`: `a_ij = x_ij / X_j`, mẫu số là sản lượng **ngành nhận j**.

### Chương 5

- Bảng đạo hàm có thêm logarit cơ số bất kỳ và căn, kèm miền áp dụng.
- Chain rule có chuỗi nhiều tầng, cấp hai và bảng tra tầng ngoài/tầng trong.
- Đặt cạnh nhau hai dạng `y=f(x)` và `g(x,y)=0`; có công thức cấp hai và tiếp tuyến chính quy.
- Thêm trường hợp `y=f(x)+h(x,y)`: chuyển về quan hệ ẩn, suy `y'=(f'+h_x)/(1-h_y)` khi mẫu khác 0.
- Đồng nhất ký hiệu g ở bài chính, diễn giải, thẻ và minh họa liên quan.
- Sửa lỗi trong một bước minh họa: đạo hàm `4*y*exp(x)` là `4*y*exp(x)+4*exp(x)*y'`; hạng sau từng bị thừa y. Bước gom hệ số vốn đã đúng, nay các bước nhất quán.

### Chương 6

- Bảng tra tám loại biên, có hữu dụng biên MU ngay trong bài chính; nêu đơn vị và biến độc lập.
- So sánh biên, bình quân và tốc độ trung bình; đưa lại quan hệ giữa biên và chiều biến động của bình quân vào phần đọc chính.
- Bảng co giãn cho dữ kiện tường minh, hàm ẩn và hàm ngược; phân biệt tỷ lệ hữu hạn với hệ số tại điểm.
- Phần doanh thu dùng epsilon cho co giãn có dấu, eta cho độ lớn; phần tra nhanh và diễn giải dùng cùng quy ước.
- Đưa thu nhập về I như slide; liên kết khái niệm biên, bình quân và co giãn của tiêu dùng/tiết kiệm.

### Chương 7

- Mục “Đạo hàm riêng và chain rule” có bảng bốn trường hợp: giữ y cố định; x,y cùng phụ thuộc t; y cho tường minh theo x; y xác định ẩn bởi g=0.
- Có công thức nhiều biến trung gian: `z_x=f_u*u_x+f_v*v_x`, tương tự theo y.
- Với `z=f(x,y)` dọc `g(x,y)=0`: `dz/dx=f_x-f_y*g_x/g_y`. Phần diễn giải chỉ rõ hai đường tác động và phân biệt f (đầu ra) với g (quan hệ).
- Phân biệt biên/co giãn riêng khi giữ biến khác cố định với biên/co giãn toàn phần dọc một quan hệ.

## Nghiệm thu và giới hạn

- Kiểm tra số: định hướng I/O với sản lượng hai ngành khác nhau; chain rule theo đường ẩn; phương trình có y ở vế phải; hai biến trung gian; dấu doanh thu/co giãn cầu; nhánh tiết kiệm PNTA; đạo hàm tích trong minh họa.
- Kiểm tra 91 mục × 4 cấu hình = **364 lượt hiển thị**, không phát hiện lỗi render công thức, thiếu các khối chính hay tràn ngang toàn trang. Kiểm tra phần diễn giải và mount/unmount minh họa ở desktop sáng. Xem trực tiếp ảnh đại diện của bảng chain rule và bảng biên.
- Trên điện thoại, bảng/công thức rộng có vùng cuộn ngang riêng; không thu nhỏ chữ để ép mọi cột vào chiều rộng điện thoại.
- Lượt hồi quy E2E đầu: 38/44 đạt. Bốn ca mới đếm cả hàng tiêu đề trong tbody, một ca Cramer bị autoplay tiến trước thao tác, một ca duyệt 14 mục hết ngân sách 60 giây. Sửa bộ kiểm tra: đếm hàng có td, đặt lại bước đầu Cramer, cho ca duyệt 14 mục cùng ngân sách 180 giây như các ca duyệt chương. Chạy lại cả sáu ca chưa đạt và thêm một ca liên quan: **7/7 đạt**, không hạ yêu cầu nội dung.
- Các số kiểm tra unit/KaTeX/lint/build cuối nằm trong `artifacts/study-notation-review-20261128/code-verification.json`; kết quả hiển thị và ảnh ở cùng thư mục. Đây là kiểm tra trình duyệt với API giả lập chỉ đọc, không phải xác nhận triển khai frontend production.

## Đồng bộ và bảo toàn dữ liệu

- Sao lưu nội dung nguồn và MongoDB trong `.local-backups/` trước sửa.
- Đồng bộ bằng merge ba phía, kiểm tra phiên bản, transaction và đọc lại nội dung/hàm băm. Biên nhận ban đầu và biên nhận hoàn tất được giữ riêng trong thư mục nghiệm thu.
- Bản đối chiếu cuối giữ chỉnh sửa riêng ở `special-limits` của chương 5. Không ghi đè nội dung này bằng seed.
- Chỉ chương 4–7 thay đổi. Phần đồng bộ hoàn tất có chương 4 phiên bản 6, chương 5 phiên bản 7, chương 6 phiên bản 8, chương 7 phiên bản 7.
- Bản xuất JSON backend có kiểm tra bằng toàn bộ nội dung nguồn đã JSON hóa, tránh bỏ sót các bổ sung sau lần xuất trước.
- Không sửa dữ liệu tài khoản, không thay mã lịch sử học. Bản frontend chưa được push/deploy trong đợt này.

## Bằng chứng

- `artifacts/study-notation-review-20261128/scope.json`
- `artifacts/study-notation-review-20261128/code-verification.json`
- `artifacts/study-notation-review-20261128/source-browser-audit.json`
- `artifacts/study-notation-review-20261128/source-screenshots/index.html`
- `artifacts/study-notation-review-20261128/e2e/report.json`
- `artifacts/study-notation-review-20261128/e2e-retry/report.json`
- `artifacts/study-notation-review-20261128/study-publication-initial-receipt.json`
- `artifacts/study-notation-review-20261128/study-publication-receipt.json`
