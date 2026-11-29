# Bàn giao rà soát giao diện và Flashcard — 28/11/2026

## Mở kết quả

- [Đối chiếu trước / sau](../artifacts/ui-study-audit-20261127/comparison/index.html): 20 cặp của năm trang, sáng/tối, đầu/giữa trang. Bản trước được dựng riêng từ backup đầu lượt; hai bản dùng cùng dữ liệu GET mô phỏng và cùng bộ font để đối chiếu nền/rìa.
- [Hồ sơ ảnh nghiệm thu](../artifacts/ui-study-audit-20261127/index.html): chọn trang, trạng thái, giao diện và kích thước; có ảnh Flashcard, minh họa, thẻ, câu hỏi, quyền truy cập và cửa sổ thao tác.
- [Nhật ký giao diện](ui-study-audit-20261127.md), [đối chiếu lý thuyết](study-source-review-20261128.md), [trọng tâm K51 và đính chính nguồn](study-k51-coverage-20261128.md).

## Giao diện

Giữ nội dung và bố cục đã ổn; phần thiết kế mới tập trung nền, chất liệu, ánh sáng và các vùng rìa ngoài trang chủ.

| Trang | Phần rìa và chất liệu riêng |
| --- | --- |
| Hỏi đáp | Mảng kính có cạnh sáng và bề mặt chấm nhỏ; giữ các hình neon tương tác; thay hai luồng đèn dọc cũ. |
| Khóa học | Góc bàn học, giấy can, đèn bàn và bảng ghi chú; thẻ màu sáng giữ mực tối. |
| Tài liệu | Vân giấy xếp, ánh sáng ấm và hình sách; các ô tài liệu có đường sáng nhỏ ở cạnh dưới trong giao diện tối. |
| Luyện đề | Giấy carbon, đồng hồ cơ, kẹp giấy và cạnh vé; nhãn khóa, điều khiển làm bài và công thức đáp án được rà lại. |
| Góc đọc | Chất liệu mực in, hạt giấy và ngòi bút; vùng ảnh, chữ và bộ lọc giữ phân cấp rõ. |

- Nền/rìa kế thừa sang các trang chi tiết tương ứng. Đã rà thêm hồ sơ, tài khoản, cài đặt, quản trị và các trạng thái phụ.
- Hiệu ứng hiện tái kích hoạt khi rời rồi quay lại vùng nhìn. Nội dung vẫn hiện khi bật giảm chuyển động.
- Các hình neon dừng ngoài vùng nhìn/ở nhánh xử lý tab ẩn; phép chiếu và xoay thích ứng với thời gian khung hình. Kéo hình và điều khiển bàn phím vẫn hoạt động.
- Sửa font tiếng Việt bằng tài nguyên cục bộ có giấy phép; sửa màu trên giấy sáng, placeholder, autofill, form tư vấn, chân trang bị nút nổi che và trang 404.
- Tìm kiếm chung có tên truy cập, giữ focus, Escape, trả focus và khóa cuộn nền; menu điện thoại đóng trước khi mở tìm kiếm.

## Flashcard

- Làm lại phân cấp vùng học, thanh chuyên đề, mục lục, chế độ thẻ và các trạng thái cá nhân/tiến độ; giữ vùng đọc rõ ở sáng/tối.
- Tab đang chọn tự nằm trong thanh cuộn ngang trên điện thoại. Đổi chế độ/mục đưa người học đến nội dung mới và chuyển focus phù hợp.
- Thẻ dài cuộn bên trong, giữ đầu/cuối thẻ; bộ lọc, đánh dấu, đánh giá/hoàn tác, thẻ cá nhân và URL quay lại được kiểm tra.
- Minh họa có điều khiển từng bước; sửa các lỗi số liệu/dấu/chú thích và kết luận ở Hessian biên, Leontief, ma trận, đồ thị tối ưu và mô hình động.

## Nội dung chuyên đề 1–10

Đối chiếu với thư mục `C:\Users\ADMIN\Downloads\TL`, ưu tiên PNTA/LXT, bảng viết tay và phần lý thuyết trong lời giải K51. Trình bày theo khái niệm, công thức, điều kiện và sai lầm; các ví dụ số nằm ở phần minh họa/mở thêm.

| Chuyên đề | Các điểm đã rà |
| --- | --- |
| 1. Ma trận và định thức | Kích thước phép toán, thứ tự nhân, chuyển vị, định thức và các phép biến đổi. |
| 2. Nghịch đảo và hạng | Điều kiện khả nghịch, hạng, trường hợp tham số và phép chia hợp lệ. |
| 3. Hệ phương trình | Điều kiện nghiệm theo hạng; Cramer và từng nhánh chính quy/suy biến. |
| 4. Leontief | Hướng hệ số kỹ thuật, đơn vị, nhu cầu cuối, khả thi và thay đổi nhu cầu/kỹ thuật. |
| 5. Đạo hàm và hàm ẩn | Miền xác định, điều kiện hàm ẩn/L'Hôpital, Taylor và ý nghĩa đạo hàm. |
| 6. Biên và co giãn | Phân biệt lượng biên/trung bình, dấu co giãn, biến lấy đạo hàm và xấp xỉ cục bộ. |
| 7. Hàm nhiều biến | Khả vi, đạo hàm riêng/hỗn hợp, quy tắc dây chuyền, vi phân và số hạng chéo. |
| 8. Cực trị | Cục bộ/toàn cục, điều kiện đủ, trường hợp suy biến, biên và sự tồn tại nghiệm. |
| 9. Lagrange | Ràng buộc chính quy, Hessian của Lagrangian, Hessian biên và ý nghĩa điều kiện tối ưu. |
| 10. Tích phân và phương trình vi phân | Tích phân có dấu/diện tích, nghiệm mất khi chia, điều kiện đầu, nhân tử tích phân và mô hình động. |

Kết quả: **91 mục lý thuyết, 287 thẻ, 65 câu tự kiểm tra**. Đã cập nhật MongoDB qua giao dịch có backup/kiểm tra phiên bản và đọc lại. [Lịch sử cập nhật](../artifacts/ui-study-audit-20261127/study-publication-ledger.json) ghi phiên bản và SHA-256 của từng chuyên đề.

17 PDF PNTA/LXT phục vụ trong app trùng SHA-256 với bản TL; 163 trích dẫn có trang vật lý hợp lệ. Nhật ký K51 ghi rõ 47 trang lý thuyết đã đọc/render và các đính chính; không coi mọi kết luận trong lời giải nguồn là mặc nhiên đúng.

## Bằng chứng nghiệm thu

| Bộ kiểm tra | Kết quả / bằng chứng |
| --- | --- |
| Frontend dữ liệu và tiện ích | 105/105; `frontend-unit-final-pass14.log` |
| Backend | 170/170; `backend-unit-final-run4.log`; TypeScript build và kiến trúc qua |
| Công thức dữ liệu | 9.004 biểu thức qua KaTeX strict; `math-final-pass15.log` |
| Hỏi đáp/Khóa học | 78/78 E2E; `public-deep-e2e-run4.log` |
| Flashcard thao tác | 19/19 E2E; `study-e2e-run16.log` |
| Lý thuyết và minh họa sâu | 18/18 E2E; `study-deep-e2e-run4.log` |
| PDF/đáp án/bình luận/xác thực | 12/12 E2E; `reader-e2e-run7.log` |
| 404/chân trang/quà tặng/form tư vấn | 10/10 E2E; `secondary-navigation-run4.log` |
| Tìm kiếm chung | 8/8 E2E; `global-search-run2.log` |
| Minh họa | 364 trạng thái mục học, 1.720 khung minh họa; `study-sections-final-source/report.json` |
| Thẻ ghi nhớ | 1.148 trạng thái, kiểm tra cả hai mặt; `study-cards-final-source/report.json` |
| Điều khiển/ô nhập | 72 trạng thái trên 18 trang; 151 ô nhập/chọn; không còn ứng viên thiếu tên hoặc tương phản thấp trong phép rà heuristic; `control-names-summary.json` |
| Ảnh đối chiếu | 40 trạng thái chọn ảnh; `comparison/browser-report.json` |

Kiểm tra UI dùng phiên GET mô phỏng; các bài thử thao tác ghi dùng dữ liệu trong bộ nhớ hoặc bị chặn. Payload Flashcard lấy từ bản MongoDB đã đọc lại. Đây không phải kiểm tra gửi email/thanh toán/OAuth thật hoặc chứng nhận khả năng truy cập toàn diện. Phép đo hiệu năng là mẫu Chrome cục bộ; cấu hình CPU chậm vẫn ghi nhận tác vụ dài, không phải cam kết FPS trên thiết bị thật.

## Backup và bảo toàn

- Backup đầu lượt: `.local-backups/before-ui-study-audit-20261127-222031.zip` — 984 tệp, có manifest SHA-256, kiểm tra CRC hợp lệ. Bản này chứa cấu hình riêng, giữ cục bộ.
- Có bản curriculum trước sửa và các snapshot MongoDB trước/sau từng giao dịch trong `.local-backups/`.
- [Đối chiếu phạm vi](../artifacts/ui-study-audit-20261127/workspace-scope.json) xác nhận năm tệp JSX/CSS trang chủ và `backend/data/users.json` trùng backup đầu lượt; không có tệp nguồn cũ bị mất.
- Giữ các server của người dùng; bản preview riêng dùng để đối chiếu đã được dừng sau khi chụp xong.
- Mã giao diện hiện nằm trong workspace/build cục bộ. Chưa push/deploy.
