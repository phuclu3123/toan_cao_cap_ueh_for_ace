# Đối chiếu học liệu ôn tập — 28/11/2026

## Nguyên tắc

- Đọc lý thuyết trong slide PNTA/LXT; dùng bảng viết tay và lời giải K51 để nhận diện trọng tâm, cách diễn giải và lỗi dễ gặp.
- Giữ mã chuyên đề/mục/thẻ để không làm đứt liên kết với thẻ cá nhân và lịch ôn.
- Đường đọc chính gồm định nghĩa, điều kiện, bản chất, công thức và sai lầm. Ví dụ số nằm trong phần mở tùy chọn; không dùng tên một đề thi làm cấu trúc lý thuyết.
- Số trang dưới đây là trang PDF vật lý, không phải số trang in của tuyển tập.
- Danh mục nguồn, SHA-256, số trang và bản trích xuất được lưu trong `tmp/pdfs/tl-review/inventory.json`. Có 40 PDF sau khi đọc các ZIP; những bảng viết tay không có lớp chữ được render để xem trực tiếp.

## Tiến độ và quyết định nội dung

| Chuyên đề | Nguồn chính đã đối chiếu | Điều chỉnh |
|---|---|---|
| 1. Ma trận–định thức | PNTA Ch.1 tr.1–12, 19–28; LXT lecture01 tr.2–9, lecture02 tr.2–9; Buổi 1 tr.1–10 | Cô đọng phép toán thành quy tắc tổng quát; phân biệt ma trận con với định thức con, định thức với trị tuyệt đối định thức; sửa chuỗi LaTeX bị nhân đôi trong phần kiểm tra tam giác; nêu điều kiện giao hoán khi dùng nhị thức. |
| 2. Nghịch đảo–hạng | PNTA Ch.1 tr.30–39, 44–50, 58–70; LXT lecture03 tr.2–7, lecture04 tr.2–5; Buổi 5 tr.1–12 | Bỏ số công thức (7)/(8) chỉ có nghĩa trong ghi chép; Gauss–Jordan trình bày cấp n; tách điều kiện nghịch đảo khỏi đẳng thức phụ hợp; sửa ký hiệu/chỗ đóng công thức và các lựa chọn trắc nghiệm. |
| 3. Hệ tuyến tính | PNTA Ch.2 tr.2–12, 18–33; LXT lecture05 tr.2–10; main.pdf tr.222–223 | Bỏ chỉ dẫn phím Casio và lặp phân loại đề thi khỏi lý thuyết; Cramer tổng quát n ẩn; phân biệt tương thích với số nghiệm; bổ sung trường hợp B=0 trong tổ hợp nghiệm; sửa câu hỏi thiếu giả thiết. |
| 4. Leontief | PNTA Ch.3 tr.1–4, 5–9, 14–18, 21–22; LXT lecture06 tr.2–6; Buổi 7 tr.1–10; main.pdf tr.198–200 | Dòng cung/cột nhận thống nhất; tách bảng hệ số và giao dịch; lý thuyết không phụ thuộc bộ số liệu ba ngành; phân biệt đầu ra cuối theo dòng với phần còn lại theo cột; công thức biến thiên cho cả A và D thay đổi. |
| 5. Đạo hàm–hàm ẩn | PNTA Ch.4 tr.4, 6, 9–14; Ch.5 tr.1, 4, 21–23, 28–30, 34–35, 38, 44–48, 59–63; LXT lecture07 tr.2–9; Buổi 8 tr.2–8 | Quy tắc tổng quát, điều kiện hàm ngược/hàm ẩn, dạng vô định L’Hôpital, phần dư Taylor, vi phân khác gia số và hệ số 1/2 trong xấp xỉ bậc hai. |
| 6. Biên–co giãn | PNTA Ch.5 tr.7–21, 31–34; LXT lecture07 tr.3–7; bảng Biên hscđ p1 tr.6–7, Biên hscđ tt tr.2–5; Bộ Biên–HSCĐ tr.2–7 | Bỏ bộ số liệu khỏi đường đọc chính; thống nhất co giãn có dấu/độ lớn, phân biệt MR theo sản lượng với đạo hàm doanh thu theo giá, thêm MC/AC và điều kiện nội bộ. |
| 7. Hàm nhiều biến | PNTA Ch.6 tr.1–7, 14–16, 50–55; LXT lecture08 tr.3–13; bảng Biên hscđ tt tr.2–5; main.pdf tr.190–191 | Định nghĩa riêng tổng quát thay cho hồi quy giá nhà; phân biệt tồn tại đạo hàm riêng với khả vi; dây chuyền toàn phần, tương tác bậc hai, lợi suất quy mô khác biên giảm; ví dụ nhà chuyển sang phần mở thêm và được ghi đủ dữ kiện. |
| 8. Cực trị | PNTA Ch.6 tr.17–25, 29–33, 55; LXT lecture07 tr.10–13, lecture08 tr.14–16 | Thêm liên tục tại điểm khi dùng bảng dấu, phạm vi điểm trong/biên, Hessian nửa xác định, trường hợp suy biến và giới hạn của thử vài đường; mô hình thuế viết bằng tham số tổng quát, số liệu chuyển vào ví dụ. |
| 9. Lagrange | PNTA Ch.6 tr.33–41, 48–50; LXT lecture08 tr.17–21; main.pdf tr.186–187 | Bỏ yêu cầu c>0 không cần thiết; giữ một quy ước dấu; chứng minh định thức Hessian biên theo tiếp tuyến; phân biệt tập nghiệm tương đương với tính chính quy; không suy địa phương thành toàn cục chỉ vì là bài kinh tế. |
| 10. Tích phân–PTVP | PNTA Ch.7 tr.1–9, 20–24, 29–30, 35–38; LXT slides-lec9_Vie tr.2–26; công thức tích phân tr.1–2; Buổi 9 tr.2–8, Buổi 10 tr.2–9 | Phân biệt tích phân có dấu/diện tích; bổ sung điều kiện duy nhất và nhánh bị chia; bỏ bài số khỏi phần từng phần; nêu miền nhánh Solow và vị trí số mũ vốn; PPP phân biệt hiệu log, tỷ số mức, hiệu tuyệt đối. |

Các dải trang ở bảng là vùng đã đối chiếu bằng lớp chữ và/hoặc bản render. Không có nghĩa toàn bộ 40 PDF đã được kiểm tra từng trang. Những minh họa trong app còn được nghiệm thu riêng sau lượt sửa lý thuyết.

## Lưu ý khi dùng nguồn

- Buổi 1 tr.10 và Buổi 5 tr.7 ghi trường hợp `AB=kI` nhưng không nhấn mạnh `k≠0`. Bài ôn nêu điều kiện này; với `k=0`, `AB=0` không suy ra `BA=0`.
- PNTA Ch.3 tr.4 diễn đạt các phần tử nghịch đảo “đều dương”. Dạng tổng quát dùng **không âm**: ma trận A=0 có nghịch đảo I, chứa số 0 ngoài đường chéo. Không suy ra sản lượng dương nghiêm ngặt nếu chưa có giả thiết phù hợp về D/liên kết ngành.
- LXT lecture06 tr.4 có dòng in `X1` trong biểu thức ngành i. Bài ôn dùng đúng `Xi` theo phương trình vectơ và cân đối từng ngành.
- Bài kiểm tra KaTeX cũ vẫn qua dù một số câu có đoạn công thức đóng/mở sai chỗ. Vì vậy kiểm tra cú pháp không được coi là bằng chứng đủ về nội dung hoặc cách hiển thị.
- PNTA Ch.5 tr.14 có ví dụ dùng I=2 nhưng một số dòng ghi I=7; Ch.7 tr.20 đạo hàm của α+βx phải là β, không phải α. Bài ôn dùng lập luận tổng quát và kiểm tra bằng đạo hàm.
- PNTA Ch.6 tr.39–40 xét x+4y+1 với xy=16, x,y>0 nhưng một dòng kết luận cực đại tại (8,2). Đây là cực tiểu (giá trị 17; Hessian biên mang dấu âm khi lấy đúng L). Câu ghi “bài kinh tế thì địa phương cũng toàn cục” cũng không phải định lý tổng quát.
- LXT slides-lec9_Vie tr.6 ghi cos x không là nghiệm của y″+y=0. Thực tế đạo hàm cấp hai của cos x bằng −cos x, nên nó là nghiệm. Bài ôn yêu cầu thế kiểm tra, không sao chép dòng sai.
- Bảng Buổi 10 tr.8 tìm tốc độ tăng liên tục từ việc gấp đôi nhưng ghi k=1/10; đúng là ln(2)/10. Phần ôn đã giữ logarit, không thay ln(2) bằng 1.
- PNTA và LXT viết đạo hàm hỗn hợp theo hai thứ tự chỉ số khác nhau. Bài ôn định nghĩa phép toán rõ ràng và nêu giả thiết C² trước khi đổi thứ tự.
- `main.pdf` tr.PDF 58 giả sử phần tử biên T≠0 trước khi suy ra H1=−T²<0. Không hiểu dòng “luôn âm” ở trang kế tiếp thành quy tắc không cần điều kiện: một đạo hàm ràng buộc có thể bằng 0 dù gradient vẫn khác 0. Bài ôn dùng định thức H2 và độ cong tiếp tuyến tại điểm chính quy; kết luận là cực trị của f trên ràng buộc, không phải cực trị tự do của L theo cả ba biến.

## Kiểm tra trung gian lúc 01:50

- 91 mục giữ nguyên ID; 287 thẻ (bao gồm thẻ bổ sung), 65 câu tự kiểm tra giữ liên kết ổn định.
- Toàn bộ 84 unit test hiện có qua sau lượt sửa lý thuyết; 8.688 biểu thức qua KaTeX strict. Đây chưa phải kết luận mọi minh họa đúng hoặc mọi trạng thái hiển thị đẹp.
- Nội dung hiện còn ở nguồn trong repository; chưa xuất lại seed hoặc ghi vào MongoDB ở thời điểm ghi mục này.

## Các bước dự kiến lúc 01:50 — đã thực hiện trong các lượt bên dưới

- Rà từng minh họa, từng thẻ và câu tự kiểm tra; chạy kiểm tra công thức và kiểm tra số học độc lập.
- Xuất lại seed, xử lý dữ liệu đang xuất bản có bảo toàn sửa tay/phiên bản, rồi nghiệm thu sáng/tối trên bản nội dung mới.

## Lượt rà bổ sung sau 02:30

- Đã xuất lại seed đủ 10 chuyên đề: 91 mục, 287 thẻ, 65 câu tự kiểm tra. Các mã liên kết được giữ nguyên.
- Bộ frontend hiện đạt 99/99 unit test; 8.949 biểu thức qua KaTeX strict. Có thêm kiểm tra số học độc lập cho co giãn, Taylor, thuế, logistic, Solow, PPP và phương trình tuyến tính.
- Rà trình duyệt đã phát hiện các lỗi mà kiểm tra cú pháp dữ liệu không bắt được: chuỗi TeX trong thuộc tính JSX bị escape hai lần; một khối công thức bọc bộ hiển thị lồng nhau nên trống; dấu trị tuyệt đối bị tách thành cột bảng; bốn thẻ gợi nhớ có sai cấu trúc; một danh sách `recalls` cũ ghi đè lại thẻ đã sửa khi lưu. Đã có bản sửa và kiểm tra hồi quy.
- Bỏ ghi chú số liệu của một ví dụ khác khỏi thẻ hỏi lý thuyết tổng quát. Phần ví dụ vận dụng vẫn mở tùy chọn, không tự đưa đề bài số vào đường đọc chính.
- Đã đọc lại toàn bộ 65 câu tự kiểm tra; bổ sung giả thiết liên tục, C², hệ số điều chỉnh dương, mô hình logistic và miền nhánh khi câu hỏi cũ thiếu. Lượt duyệt 4 tổ hợp giao diện/kích thước đi qua 260 trạng thái câu hỏi, 40 màn kết quả; chưa ghi nhận lỗi công thức thô, tràn ngang hay JavaScript trong lượt này.
- Đã lưu backup riêng của các document học liệu MongoDB trước cập nhật. Dry run so sánh ba bản không có xung đột; giữ một chỉnh sửa diễn đạt ở ví dụ giới hạn đang có. Chưa chạy ghi MongoDB tại thời điểm ghi mục này.
- Mã xuất bản dùng bộ kiểm tra dữ liệu hiện có, bảo toàn lịch sử và kiểm tra phiên bản; cập nhật các chương trong cùng giao dịch. Nếu có sửa trùng một trường trong lúc làm, giao dịch dừng thay vì ghi đè.

## Đã cập nhật dữ liệu lúc 02:55

- Giao dịch MongoDB cập nhật đủ 10 chuyên đề và kiểm tra lại nội dung/phiên bản thành công. Chuyên đề 5 lên bản 4, chuyên đề 8 lên bản 2, các chuyên đề còn lại lên bản 3.
- Bản trước cập nhật: `.local-backups/study-mongo-at-publication-2026-11-27T19-55-26-166Z.json`; giữ thêm lịch sử trong từng document.
- Biên nhận không chứa thông tin kết nối: `artifacts/ui-study-audit-20261127/study-publication-receipt.json`.
- Bản chụp đọc lại được dùng trong HTTP fixture chỉ đọc để nghiệm thu UI. Điều này xác nhận payload đang lưu hiển thị được, không thay thế một lần đăng nhập/điều hướng bằng tài khoản thực trên production.

## Rà độc lập lần cuối lúc 04:30–05:40

- Đọc lại 91 cảnh báo sai lầm và đủ 65 câu hỏi, gồm các phương án và lời giải. Năm cảnh báo được chỉnh để không cần mở ví dụ số cũ: chia theo tham số, tốc độ trung bình, co giãn hàm ẩn, kiểm tra cực trị toàn cục, hữu dụng/ngân sách. Hai câu Lagrange bổ sung giả thiết C² và điều kiện chia tỷ lệ của nghiệm nội bộ.
- Các bổ sung được lưu bằng hai giao dịch tiếp theo (4 chuyên đề, rồi 1 chuyên đề), mỗi lượt có backup, kiểm tra phiên bản và đọc lại. Giữ chỉnh sửa diễn đạt đang có ở ví dụ giới hạn chuyên đề 5.
- Bản đọc lại cuối lúc 05:07: chuyên đề 1/3/4/7/8/10 ở bản 3; chuyên đề 2/5/6 ở bản 4; chuyên đề 9 ở bản 5. Tổng vẫn là 91 mục, 287 thẻ, 65 câu; không đổi mã liên kết.
- Lịch sử công khai, không chứa kết nối/tài khoản, nằm ở `artifacts/ui-study-audit-20261127/study-publication-ledger.json`; ba đợt cập nhật lần lượt chạm 10, 4 và 1 chuyên đề. Mã SHA-256 của 10 nội dung đọc lại khớp biên nhận sau giao dịch.
- Đã kiểm tra 163 trích dẫn PNTA/LXT đều nằm trong phạm vi trang của đúng 17 PDF đã đối chiếu SHA-256 với TL. Nguồn bảng viết tay và `main.pdf` chưa có bản phục vụ xác định tương ứng vẫn giữ dạng văn bản, không đoán đường dẫn.
- Minh họa được kiểm tra riêng với dữ liệu bài: sửa dấu Hessian biên, dấu đóng định thức con, kết quả bước cuối nhân ma trận và bộ đếm khi đổi kích thước; sửa chú thích trước/sau nhu cầu Leontief; phân biệt tỷ giá log với tỷ giá mức và nêu điều kiện đầu Solow. Việc qua bộ phân tích TeX không được coi là chứng minh các điều này.
- Rà trên bản đọc lại cuối: 364 trạng thái mục học, 1.720 khung hình minh họa, 1.148 trạng thái thẻ (cả hai mặt). Không có lỗi công thức thô/JavaScript/tràn ngang trong bộ ghi nhận này.
- Bộ kiểm tra dữ liệu hiện có: 105/105 frontend, 170/170 backend, 9.004 biểu thức dữ liệu qua KaTeX strict. Xem các nhật ký trong hồ sơ nghiệm thu để phân biệt kiểm tra dữ liệu, kiểm tra số học và nghiệm thu trình duyệt.
