# Rà soát giao diện và học liệu — 27–28/11/2026

## Phạm vi đã chốt

- Hạn làm việc: 08:00 ngày 28/11/2026, giờ Việt Nam.
- Hoàn thiện background và trang trí ở rìa các trang ngoài trang chủ. Giữ bố cục và nội dung đang hoạt động tốt.
- Tự nghiệm thu giao diện sáng và tối trên máy tính, máy tính bảng và điện thoại; kiểm tra cả đầu, giữa và cuối trang.
- Tiếp theo: cải tiến giao diện Flashcard, rồi đối chiếu đủ chuyên đề 1–10 với tài liệu ở `C:\Users\ADMIN\Downloads\TL`.
- Lý thuyết trình bày tổng quát: bản chất, công thức, điều kiện áp dụng và sai lầm cần tránh. Đề thi dùng để chọn trọng tâm, không biến bài lý thuyết thành lời giải một đề cụ thể.
- Ưu tiên slide PNTA, slide LXT, bảng viết tay và lời giải K51 có lý thuyết.

## Điểm khôi phục

`.local-backups/before-ui-study-audit-20261127-222031.zip` — 984 tệp, 152.026.293 byte. Bản sao gồm mã nguồn, tài nguyên, dữ liệu và cấu hình phát triển hiện có. Không chia sẻ bản sao công khai. Có `SNAPSHOT-MANIFEST.json` ghi kích thước và SHA-256 của từng tệp.

Không sao chép `.git`, `node_modules`, thư mục build, cache và kết quả kiểm tra có thể tạo lại. Không sửa/xóa các tệp gốc để tạo backup.

## Trình tự nghiệm thu

1. Nền/rìa từng trang: Hỏi đáp → Khóa học → Tài liệu → Luyện đề → Góc đọc → các trang chi tiết/tài khoản.
2. Mỗi trang có chất liệu và hình khối riêng; không lặp hai luồng đèn, cầu vồng hoặc chòm sao.
3. Đảm bảo nội dung đọc không bị che, không đổi màu mực trên giấy sáng, điều khiển vẫn hoạt động.
4. Giao diện Flashcard: phân cấp, điều hướng, vùng đọc, thẻ và trạng thái tương tác.
5. Đối chiếu tài liệu, ghi bằng chứng và sửa từng chuyên đề 1–10.

## Nhật ký

- 22:20: lưu backup trước đợt rà soát mới.
- Đã ghi nhận sửa đúng phạm vi: dừng đề xuất đổi bố cục Luyện đề; tập trung nền và phần rìa trước.
- Lượt đầu: lưu 90 ảnh nghiệm thu cho 5 trang chính, hai giao diện, ba kích thước 1440/768/390 và ba vị trí cuộn. Ảnh và số liệu trong `artifacts/ui-study-audit-20261127/public/`.
- Phát hiện qua ảnh: phân trang Tài liệu còn thanh trắng trên nền tối; nhãn khóa Luyện đề và các ghi chú cuối form Khóa học bị sai màu mực. Đã sửa các token/selector gây lỗi và đang chụp lại để xác nhận.
- Font Be Vietnam Pro/Inter đã chuyển sang tài nguyên cục bộ có giấy phép, giữ nguyên font thiết kế. Các phiên duyệt đã tải được glyph tiếng Việt, không cần gọi Google Fonts.
- Hỏi đáp: bỏ hai luồng đèn dọc, thay bằng các mảng kính có cạnh sáng; giữ tương tác của các hình neon. Khóa học có giấy can và góc bàn học; Luyện đề có đồng hồ cơ và giấy carbon; Góc đọc có chất liệu giấy/mực in. Các lớp trang trí được che khỏi vùng đọc và lặp theo chiều dài trang.
- Đo chuyển động Hỏi đáp trong cửa sổ 4 giây, 8 hình trong vùng nhìn: mẫu trước có 222 lượt layout và 596 lượt tính lại style; mẫu sau tối ưu có 95 và 95. Thời gian tính lại style trong hai mẫu là 0,374 s và 0,156 s. Đây là mẫu đo cục bộ, không phải cam kết tốc độ trên mọi thiết bị.
- Các phiên duyệt dùng dữ liệu GET mô phỏng cùng dữ liệu nguồn của dự án; chặn thao tác ghi. Chưa dùng những phiên này để khẳng định gửi email, thanh toán hoặc dữ liệu máy chủ thực đã hoạt động.
- Lượt rà sâu: bổ sung 12 trang chi tiết/tài khoản/quản trị. Tìm và sửa nền sáng còn sót ở Chi tiết khóa học/Tài khoản, màu xanh rêu cũ ở bài viết, các nhãn và giá không đọc được trên nền tối.
- Sửa chồng lớp thực tế: thanh Phiên học từng che nút chọn cookie. Banner cookie nay dùng portal ngoài stacking context của trang; thao tác bấm bình thường đã qua kiểm tra.
- Kiểm tra giao diện quản trị: lựa chọn Miễn phí hiển thị và chuyển được ở cả sáng/tối, máy tính/điện thoại. Chỉ thay bản nháp trong trình duyệt; không lưu giá hay gọi PayOS. Thêm nhãn “Chưa lưu thay đổi”.
- Kiểm tra Hỏi đáp: kéo thả, bàn phím, dọn vệt chuyển động, reduced motion và hai lần phát lại hiệu ứng hiện ở cả sáng/tối đều qua. Bằng chứng: `community-motion.json`.
- Bộ unit test frontend: 84/84 đạt. Build frontend và ESLint các tệp thay đổi đạt ở lần kiểm tra hiện tại.
- Bắt đầu giai đoạn giao diện Flashcard sau khi chốt bộ ảnh các trang còn lại. Chưa thay nội dung học liệu trong giai đoạn nền/rìa.
- 01:05: hoàn thành lượt UI Flashcard đầu tiên. Thu gọn header, đổi tiêu đề sang Be Vietnam Pro; tab có gạch chọn rõ, mục lục trên điện thoại dùng dialog có tìm kiếm/Escape/trả focus. Thẻ giữ màu giấy sáng và mực riêng trong chế độ tối. Nút hỗ trợ chuyển xuống cuối vùng học để không đè công thức.
- Chụp 60 trạng thái Flashcard (Student/Admin × sáng/tối × 1440/768/390 × 5 chế độ). Không thấy tràn ngang hoặc lỗi JavaScript; bộ dò màu chữ trên nền phẳng không còn báo trường hợp nghi vấn ở các trạng thái đã chụp. Ảnh: `study-before/`, `study-after/`.
- E2E Flashcard: 7 thao tác qua ở lượt đầu; bài kiểm tra minh họa cũ giả định mục đầu mọi chương đều có hình nên thất bại ở chương 2. Sửa fixture kiểm tra để chọn mục thực sự có khai báo minh họa; lượt chạy lại đi qua đủ 10 chuyên đề, đạt. Không thêm hình vào một mục chỉ để làm test qua.
- Bắt đầu đối chiếu PDF sau nghiệm thu vùng học. Chưa dùng kết quả UI để khẳng định nội dung toán đúng; việc này có nhật ký nguồn riêng.
- Sau 02:30: đã duyệt cả hai mặt của 287 thẻ ở bốn tổ hợp sáng/tối × 1440/390. Lượt chạy lại không còn cắt mất đầu thẻ dài, không có công thức thô, lỗi JavaScript hoặc tràn ngang. Thẻ dài vẫn cuộn bên trong; đã kiểm tra cả đầu và cuối những thẻ dài nhất.
- Điều hướng mục lý thuyết và câu tự kiểm tra đưa focus về đầu nội dung mới. Bộ chọn mục/thẻ vẫn giữ URL và hỗ trợ quay lại bằng trình duyệt.
- Bộ đếm một giây thường trực của cổng Flashcard được thay bằng hẹn giờ tại thời điểm hết quyền; quyền vẫn được máy chủ kiểm tra độc lập và làm mới định kỳ. Các lượt kiểm tra tiếp theo bao gồm màn khóa quyền, lỗi kết nối, quản trị và biên tập.
- Tạo `artifacts/ui-study-audit-20261127/index.html` để xem ảnh theo trang, trạng thái, giao diện và kích thước. Đây là hồ sơ đang được cập nhật; các log và ảnh minh họa được ghi rõ nguồn dữ liệu mô phỏng.
- Rà sâu từ 03:30: sửa công thức đáp án Luyện đề bị thêm 14 px padding trong chế độ tối. Kiểm tra lại trình đọc PDF, căn công thức và bình luận đạt 6/6; bổ sung màn hẹp/điện thoại xoay ngang và cửa sổ xác thực, lượt tiếp theo đạt 10/10.
- Thanh làm bài tối từng đẩy nút Nộp bài ra khỏi màn hình 320 px; đã chuyển sang hai hàng, giữ đồng hồ và nút thao tác trong khung. Thông tin đề chuyển thành cột trên điện thoại. Cửa sổ xác thực có vùng cuộn riêng, giữ nhãn thương hiệu và nút đóng ở ngoài vùng cuộn.
- 112 trạng thái bổ sung tại 320×740, 844×390 và 1920×1080: không có lỗi JavaScript/tràn ngang trang; nút thao tác làm bài nằm trong khung sau sửa. Các thanh chủ đề cuộn ngang là vùng cuộn có chủ đích.
- Kiểm tra hiệu ứng hiện trên năm trang ngoài Home: 20 tổ hợp trang/giao diện/kích thước, mỗi tổ hợp ba lần rời và vào màn hình. Tổng 60 chu kỳ có mức opacity trung gian, kết thúc ở 1 và tái kích hoạt; reduced motion giữ nội dung hiện. Bằng chứng `reveal-all/report.json`.
- Kiểm tra quyền và biên tập Flashcard: 48 trạng thái sáng/tối × máy tính/điện thoại, gồm khách, chưa cấp quyền, thu hồi, lỗi dịch vụ, quản trị và xem trước công thức. Không có lỗi JavaScript/tràn ngang ở lượt này. Menu quản trị trên điện thoại đã đổi về neo bên phải để nằm trong màn hình.
- Minh họa được rà tiếp ngoài dữ liệu bài: sửa dấu ma trận Hessian biên cho khớp g=x+y, L=xy+λ(10−x−y); sửa dấu đóng định thức con; giữ kết quả ở bước cuối nhân một số với ma trận. Bộ đếm bước được giới hạn lại khi đổi kích thước ma trận trong chế độ tạm dừng. Đã bổ sung kiểm tra đọc trực tiếp các ô ma trận trong DOM.
- Xác nhận các tệp trang chủ `CampusHome.jsx`, `Home.jsx`, `HomeMilestones.jsx` và CSS tương ứng không đổi so với backup đầu đợt này. Một số hạ tầng chung (font, cuộn, trường nhập) vẫn được kiểm tra toàn app.
- Đã đối chiếu SHA-256 của 17 slide PNTA/LXT trong app với các PDF ở TL: tất cả trùng. Bổ sung liên kết nguồn từ bài ôn đến trang PDF vật lý; nguồn chưa xác định bản tương ứng giữ nguyên trích dẫn văn bản. Bằng chứng `study-source-file-verification.json`.

## Lượt rà sâu 04:30–05:40

- Hỏi đáp và Khóa học: 78/78 E2E qua ở lượt chạy trọn bộ sau cùng (`public-deep-e2e-run4.log`). Các thao tác ghi của những bài này dùng fixture trong bộ nhớ, không gọi nhà cung cấp thanh toán/email hoặc lưu tài khoản thật.
- Flashcard: 18/18 E2E giao diện qua (`study-e2e-run13.log`), gồm mục lục bàn phím, focus khi đổi mục, bản nháp bị từ chối lưu, quyền hết hạn, thẻ cá nhân, kích thước ma trận thay đổi và mở trích dẫn PDF trong tab riêng.
- Trình đọc/đáp án/bình luận/xác thực: 12/12 E2E qua ở hai giao diện (`reader-e2e-run5.log`). Đã sửa autofill tối chuyển màu dở dang; các ô xác thực hiện dùng nền và màu chữ rõ ngay khi autofill.
- 404, liên kết chân trang và quà tặng: 8/8 E2E qua (`secondary-navigation-run1.log`). Tiêu đề 404 dùng token màu hiện hành; chân trang ngoài Home có vùng nghỉ cho nút nổi; thư quà tặng hỗ trợ bàn phím/Escape/trả focus, giữ nút đóng khi cuộn và hiển thị đầy đủ ngay khi bật giảm chuyển động. Không đổi lời chúc.
- Rà thêm 40 ảnh của trang đã lưu, quản trị Flashcard, thanh toán thiếu mã, quà tặng và 404. Bộ dò tìm ra màu tiêu đề 404 và độ tương phản nút về trang chủ ở quà tặng; đã có bản sửa và E2E tương ứng. Đang cập nhật lại ảnh của các sửa này.
- Bộ backend đầy đủ đạt 170/170; build TypeScript và kiểm tra kiến trúc đạt. Hai fixture cũ chưa mô phỏng `.select()` và bước ghi nhận thanh toán đã xác minh đã được sửa; kiểm tra mới giữ bảo toàn hồ sơ, kiểm tra sự kiện email nội bộ và ghi nhận thanh toán không bị mất khi giao dịch cấp quyền thất bại. Không thay logic đăng nhập/thanh toán để chiều theo test.
- Bộ frontend đầy đủ đạt 105/105; 9.004 biểu thức dữ liệu qua KaTeX strict; ESLint toàn frontend qua ở lượt kiểm tra hiện tại.
- Bản học liệu đọc lại lúc 05:07 có 91 mục/287 thẻ/65 câu. Rà trình duyệt đủ 364 trạng thái mục học (hai giao diện × 1440/390), 1.720 khung hình minh họa, không có lỗi JavaScript/công thức thô/tràn ngang trong lượt này. Thư mục `study-sections-final-source/` ghi phiên bản MongoDB cụ thể.
- Rà 1.148 trạng thái thẻ, mỗi trạng thái kiểm tra cả hai mặt. Không có đầu thẻ bị cắt, tràn ngang, lỗi công thức thô hoặc sai bộ đếm thẻ. Thư mục `study-cards-final-source/`.
- Các trích dẫn slide: 163 liên kết trong 17 PDF đều có số trang hợp lệ; mã SHA-256 của file phục vụ trong app trùng file ở TL. Điều này kiểm tra đúng bản và phạm vi trang, không tự thay thế việc đọc nội dung nguồn.
- Hai kiểm tra mới đọc trực tiếp giá trị minh họa Leontief và các đồ thị kinh tế: bước trước/sau thay đổi nhu cầu khớp chú thích; kết quả cải tiến kỹ thuật vẫn hiện ở bước kiểm tra; đồ thị tối ưu đến đúng (8,4), giá trị 112; phân biệt logarit tỷ giá với tỷ giá mức; nêu k(0)=1 trong hình Solow.
- SHA-256 của `backend/data/users.json` trước/sau bộ kiểm tra backend không đổi. Server backend và preview hiện có được giữ nguyên tiến trình.

## Chốt vòng nghiệm thu

- Bàn giao tổng hợp tại `docs/ui-study-handoff-20261128.md`; ảnh cuối đã cập nhật sau sửa màu trường nhập. Hồ sơ chính có thêm đối chiếu 20 cặp dựng từ backup đầu lượt.
- Tìm kiếm chung: 8/8 trường hợp sáng/tối × 1440/390/844/320; giữ focus, Escape, trả focus, cuộn nền và menu điện thoại. `global-search-run2.log`.
- Flashcard thao tác xác nhận lại đạt 19/19 (`study-e2e-run16.log`); trình đọc/xác thực/bình luận đạt 12/12 (`reader-e2e-run7.log`); trạng thái phụ và form tư vấn đạt 10/10 (`secondary-navigation-run4.log`).
- Rà ô nhập bổ sung phát hiện CSS `.form-input` cũ của Navbar có `!important`, ép nền tối trong khi form tư vấn trên giấy sáng giữ mực tối. Đã sửa ở phạm vi form Khóa học, kiểm tra cả chưa focus/đang nhập/autofill và hai kích thước. Sửa các placeholder nhạt ở tìm kiếm, bình luận và xác thực.
- Lượt rà cuối: 72 trạng thái của 18 trang, 151 ô nhập/chọn; không còn ứng viên thiếu tên hoặc tương phản thấp trong phép dò màu nền đặc. `control-names-summary.json`. Đây là kiểm tra heuristic bổ sung, không phải chứng nhận khả năng truy cập đầy đủ.
- Hình neon đã kiểm tra dừng/tiếp tục ngoài vùng nhìn, giảm chuyển động và nhánh xử lý visibility mô phỏng. Kéo/bàn phím/vệt sáng dọn xong vẫn qua. Phép chiếu và xoay cùng dùng ngân sách thích ứng; màu sáng và glow được giữ nguyên.
- Frontend cuối: 105/105, lint qua và 9.004 biểu thức strict. Backend chạy lại: 170/170, build TypeScript và kiểm tra kiến trúc qua. `frontend-unit-final-pass14.log`, `frontend-full-lint-pass10.log`, `math-final-pass15.log`, `backend-unit-final-run4.log`.
- Các thay đổi giao diện ở workspace/build cục bộ; học liệu MongoDB đã cập nhật và đọc lại như lịch sử công bố. Chưa push/deploy; không gửi email hoặc tạo thanh toán thật để nghiệm thu.
