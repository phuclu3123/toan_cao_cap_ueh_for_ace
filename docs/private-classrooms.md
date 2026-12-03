# Lớp học riêng và thi thử có chấm chữa

## Phạm vi

- Trang `/classroom`, mở từ menu tài khoản **Lớp học riêng**.
- Dùng chung tài khoản đăng nhập của website. Dữ liệu lớp, lời mời, đề, lượt làm, bài nộp và điểm thuộc module `classrooms`.
- Quyền lớp **độc lập** với khóa eLearning và phần trắc nghiệm công khai hiện có. `linkedCourseId` chỉ là liên kết học liệu, không tạo enrollment hoặc cấp quyền xem khóa.
- Chỉ tài khoản quản trị chính được `identity.hasOwnerRole` xác nhận mới tạo lớp. Mỗi lớp kiểm tra thêm `ownerId`; học viên chỉ xem bài của chính mình.

## Luồng sử dụng

1. Giáo viên tạo lớp, thêm email hoặc tạo link chung.
2. Email có tài khoản được thêm trực tiếp; email chưa đăng ký có lời mời chờ nhận sau khi tạo tài khoản. Link chung đưa người ngoài danh sách vào trạng thái **chờ duyệt**.
3. Link mời mặc định có hiệu lực 7 ngày, chọn được 1/7/30 ngày. Đóng rồi mở hộp mời vẫn lấy lại cùng link; thời gian còn lại hiển thị bên phải. Tạo thông thường dùng lại link chung còn hạn; **Tạo link mới** thay thế link cũ sau xác nhận, **Thu hồi link** ngừng nhận yêu cầu tham gia. Học viên đã được duyệt giữ nguyên quyền. **Chưa có thư mời gửi tự động**.
4. Giáo viên duyệt, thu hồi hoặc khôi phục quyền lớp. Thu hồi không xóa tài khoản website, bài nộp hoặc lịch sử điểm. Link mới không tự khôi phục tài khoản đã bị thu hồi.
5. Tạo nháp đề: 10 trắc nghiệm và 3 hoặc 4 tự luận, thời lượng mặc định **90 phút**, chỉnh trong khoảng **75–120 phút**. Đề soạn mới để trống. Riêng đề K51 đã được nhập theo yêu cầu người dùng: tiếng Việt, **120 phút**, 10 trắc nghiệm **5 điểm** và 4 tự luận **5 điểm**.
6. Nhập đề, đáp án, điểm và tiêu chí từng ý. Tổng toàn đề phải là 10; tiêu chí phải cộng đúng điểm câu. Phát hành mới cho học viên bắt đầu. Mỗi lượt giữ bản đề tại lúc bắt đầu; giáo viên có thể tạm đóng để sửa cho lượt bắt đầu sau.
7. Học viên chọn đáp án trực tiếp, nộp ảnh/PDF theo từng câu tự luận và kiểm tra bản xem trước. Máy chủ quyết định thời điểm bắt đầu, hạn nộp và trạng thái bài.
8. Giáo viên mở bàn chấm, giữ câu đang chấm khi chuyển học viên, nhập điểm từng ý và chữa trên bài bằng bút/khoanh vùng/ghi chú. **Lưu nháp** và **công bố điểm** là hai thao tác riêng.
9. Học viên xem lại câu trắc nghiệm, lựa chọn đã nộp, đúng/sai và điểm từng câu ngay sau nộp. Giáo viên chọn **Hiện đáp án** trong menu đề: ngay sau nộp (mặc định), khi giáo viên công bố, hoặc không hiện đáp án/lời giải. Điểm tự luận và dấu chữa hiện sau công bố. Sửa bản chấm đã công bố tạo nháp mới; học viên vẫn thấy bản công bố trước cho đến lần công bố tiếp theo.

## Thời gian và chống ghi đè

- Một lượt mỗi học viên mỗi đề, có chỉ mục unique phía MongoDB.
- Deadline là mốc sớm hơn giữa thời điểm bắt đầu + thời lượng và hạn nộp chung nếu có. Màn chuẩn bị giải thích rõ việc bắt đầu muộn bị rút thời gian bởi hạn chung.
- Đóng đề ngăn lượt mới; lượt đang làm giữ deadline đã cấp. Admission tạo lượt trong transaction, cùng cập nhật đề để tránh tạo lượt muộn khi đề vừa đóng.
- Hết giờ: lần đọc tiếp theo tự khóa bài và chấm phần trắc nghiệm đã lưu. Không phụ thuộc đồng hồ trình duyệt hoặc việc tab còn mở. Không có worker chạy nền để gửi thông báo đúng từng giây.
- Autosave trắc nghiệm được tuần tự hóa, dùng `answerVersion`. Bản chấm và bản nháp đề dùng version riêng. Xung đột tab không tự ghi đè dữ liệu khác; UI yêu cầu tải lại.
- Khi mất phản hồi lưu đáp án, client đối chiếu bản trên máy chủ để phân biệt ghi thành công nhưng mất phản hồi với thay đổi thực sự ở tab khác.
- Trước nộp phải chờ lưu đáp án và tải tệp hoàn tất. Có cảnh báo khi rời trang với thay đổi chưa lưu.

## Tệp bài viết tay

- JPG, PNG, WebP và PDF; 20 MB/tệp, tối đa 8 tệp/câu và 80 MB/bài. HEIC cần chuyển JPG. PDF trên 100 trang bị chặn ở trình xem.
- Lưu **MongoDB GridFS** `classroomFiles`, không dùng ổ đĩa tạm của Render hay đường dẫn public. MongoDB phải có quyền tạo collection/index và hỗ trợ transaction (Atlas/replica set, giống các module quyền học/commerce hiện tại).
- Kiểm tra chữ ký nội dung, giới hạn dung lượng ở backend; metadata gắn với đúng lượt làm và câu tự luận. Hạn/quyền được kiểm tra lại sau upload dài.
- API tệp xác thực mỗi lần đọc, cache `private, no-store`; frontend tải blob có phiên đăng nhập rồi hiển thị. Storage ID không trả cho học viên. Không tạo link xem tệp công khai.
- Xem PDF bằng PDF.js tải riêng khi cần, có chuyển trang, phóng to và xoay. Dấu chữa lưu vector chuẩn hóa theo trang/tệp, không sửa tệp gốc.
- Upload/remove bị khóa sau nộp hoặc hết giờ. Tệp không tải xong trước deadline không được nhận. UI không giả báo thành công khi mạng lỗi.
- Chưa có quét virus, quản lý thời hạn lưu/xóa hàng loạt hoặc thống kê chi phí lưu trữ. Cần bổ sung trước khi vận hành với quy mô lớn hoặc chính sách lưu trữ riêng.

## Chấm và công bố

- Theo yêu cầu giảng viên, bàn chấm chuẩn bị **0 điểm cho tiêu chí chưa chỉnh**. Mở bài không tự ghi DB; Lưu/Công bố mới ghi nhận các điểm mặc định. API vẫn từ chối công bố điểm thiếu/null; AI thiếu bằng chứng vẫn trả null để giảng viên duyệt.
- Bản nháp điểm/nhận xét/dấu chữa chỉ giáo viên xem. `publishedGrading` lưu bản đã công bố, tránh lộ bản đang sửa hoặc làm mất kết quả cũ của học viên.
- Điểm từng tiêu chí không được vượt mức tối đa. Backend tính tổng; client không quyết định điểm cuối cùng.
- **Sửa tiêu chí** trong bàn chấm cho phép đổi nội dung, thêm/bớt tiêu chí và phân phối lại điểm cho bài đang chấm; tổng phải bằng điểm tối đa của câu. Thay đổi này chỉ áp dụng cho bản chấm của học viên hiện tại. Tiêu chí mới hoặc điểm vượt mức mới trở về 0 trong bản soạn để giảng viên kiểm tra trước khi lưu. Bản đề gốc và bản đã công bố được giữ riêng.
- Lịch sử ghi người sửa, thời điểm, phiên bản, điểm/nhận xét và số dấu chữa. Có xuất CSV từ danh sách bài nộp.
- Thao tác **Công bố đáp án** toàn đề chỉ thực hiện khi đề đã đóng và không còn lượt đang làm. Chế độ hiển thị trắc nghiệm được điều khiển riêng bằng `mcReviewMode`; đề ở chế độ ngay sau nộp có thể hiện lời giải trắc nghiệm trong khi vẫn nhận lượt mới. Công bố điểm tự luận là thao tác riêng.

## Chuẩn bị OCR / LLM / RAG

Hiện `classrooms/ai/gradingContext.js` trả trạng thái **MANUAL**. Không gọi API AI, không phiên âm và không sinh điểm tự luận.

Endpoint giáo viên `GET /api/classrooms/attempts/:id/ai-context/:questionId` đã tập hợp:

- Nội dung câu hỏi và hướng dẫn chấm của giáo viên.
- Thang điểm có ID ổn định cho từng tiêu chí.
- ID và MIME của tệp liên quan (không đẩy email/tên học viên vào ngữ cảnh).
- Chỗ cho bản phiên âm, tài liệu truy xuất và điểm gợi ý; hiện là null/rỗng.

`ai/contracts.js` chuẩn bị request có giới hạn phạm vi lớp/đề/câu và kiểm tra đề xuất của nhà cung cấp trong tương lai. Điểm gợi ý phải khớp tiêu chí, không vượt mức tối đa và kèm trích dẫn trang/tệp từ bản phiên âm **đã xác nhận**. Không đủ bằng chứng phải trả `null` cùng lý do cần xem lại, không suy thành 0. Không nhận ID tiêu chí lạ, trích dẫn bịa, tệp khác câu hoặc yêu cầu tự công bố. Kết quả luôn `REVIEW_REQUIRED` và `requiresTeacherApproval: true`, không gọi hàm lưu/công bố điểm. Chưa có adapter OCR, retriever hoặc LLM thực thi.

Giai đoạn tiếp theo nên dùng job bất đồng bộ: ảnh/PDF gốc → OCR theo trang → bản phiên âm giáo viên sửa được → truy xuất học liệu đã duyệt trong phạm vi đề/lớp → mô hình đề xuất điểm theo từng tiêu chí kèm bằng chứng → giáo viên duyệt → công bố. Ghi lại phiên bản prompt/model/tài liệu và chỉ rõ ký hiệu khó đọc; không chấm 0 vì OCR thiếu bằng chứng. Không cần cấu hình API key cho phiên bản thủ công này.

## Triển khai và bằng chứng

- Build/deploy cả frontend và backend. Backend chuẩn bị các collection/index của module ở lần gọi đầu sau kết nối MongoDB; không seed đề hoặc sửa dữ liệu học cũ.
- Link mới lưu hash để xác thực và token mã hóa AES-256-GCM để chủ lớp sao chép lại. Khóa ổn định lấy từ `CLASSROOM_INVITE_SECRET`, hoặc cấu hình `OTP_SECRET`/`SESSION_SECRET`/`JWT_SECRET` hiện có; giữ khóa qua các lần triển khai. Không có khóa ổn định thì API từ chối tạo link. Chỉ chủ lớp được lấy token qua API riêng, không trả hash/ciphertext hay cache công khai. Link cũ chỉ lưu hash không thể khôi phục nguyên văn; vẫn dùng được đến hết hạn hoặc thu hồi, giáo viên chủ động tạo link thay thế một lần nếu cần sao chép lại.
- Không push/deploy tự động trong lần xây chức năng này. Đề K51 được nhập ban đầu vào MongoDB thật của lớp `TCC_K52_1` ở trạng thái nháp. Các thay đổi lịch/trạng thái sau đó do giáo viên thực hiện, không bị script nhập mẫu ghi đè.
- Build, lint và kiểm tra kiến trúc không thay thế chạy quy trình thật với hai tài khoản và MongoDB.
- Ảnh trong `artifacts/classroom-visual-20261203/` dùng dữ liệu chặn phản hồi **chỉ trong trình duyệt** và PDF sẵn có để duyệt bố cục; không phải bằng chứng đã lưu/nộp/chấm thật trên backend. Nội dung minh họa không được đưa vào lớp thật.

Kiểm tra tích hợp thật dùng một database Atlas tạm tên `m4a_cr_review_...`, có kiểm tra tên trước khi ghi và trước khi dọn. Không dùng dữ liệu phản hồi mock, không ghi bài nộp hoặc tài khoản kiểm tra vào lớp thật. Kết quả và ảnh trình duyệt thật lưu ở `artifacts/classroom-k51-review/`.

```powershell
# Trong backend; dùng cấu hình Atlas hiện tại nhưng DB kiểm tra tách biệt.
$env:CLASSROOM_INTEGRATION='1'
$env:CLASSROOM_UI_REVIEW='1'
node --test tests/classroom-integration.test.js
```

## Đề K51 đã chuẩn bị

- Dữ liệu đề/đáp án chỉ nằm ở backend `seeds/k51-vi-120.js`; không đưa file lời giải vào `frontend/public`.
- Thang điểm trắc nghiệm: 10 × 0,5 = 5. Bốn tự luận: **1,2; 1,6; 1,2; 1** = 5. Tiêu chí được chia cho đủ từng câu; chấp nhận cách giải đúng tương đương.
- Nguồn: ảnh đề người dùng cung cấp và mục lời giải đề English trong `DE_K51_UPDATE/main.pdf`. Hệ phương trình thứ tư lấy từ ảnh bổ sung.
- Hiệu đính câu MC6: bản ảnh dùng A³ cho kết quả 108, không có lựa chọn phù hợp. Theo chính ghi chú lỗi in trong lời giải PDF, bản online dùng **A²**, đáp án **36 (C)**.
- Hiệu đính tự luận 4: sau khử phải là **(m − 1)z = m − 2**, điều kiện có nghiệm **m ≠ 1**; ảnh lời giải ghi nhầm m − 10 ở một dòng.
- Bộ đáp án: **A B D C D C C C D A**. Lời giải và kết quả đại số được đối chiếu độc lập bằng số hữu tỷ/SymPy, không dùng AI để xác nhận đáp án.
- Nút **Mở đề K51** nhập idempotent vào lớp do giáo viên sở hữu. Lặp lại không ghi đè bản đã sửa hay đề đã phát hành.
- CLI `node scripts/prepare-private-k51.mjs --apply --class-title TCC_K52_1` chỉ thêm vào lớp thật đã tồn tại, không tạo tài khoản hoặc lớp minh họa. `--list` chỉ đọc danh sách lớp.

## Sửa, mở lại và khôi phục thao tác nhầm

- **Sửa / xem đề** có ngay trên từng đề trong lớp. Khi đề đang mở, bấm **Tạm đóng lượt mới** trước khi sửa. Đề tạm đóng được lưu nội dung hợp lệ, sau đó **Mở lại đề**.
- **Thu hồi về nháp** dành cho đề đã phát hành nhưng chưa có bất kỳ lượt bắt đầu nào. Backend dùng transaction cùng tài liệu admission để tránh thu hồi nhầm khi học viên vừa bắt đầu.
- Những lượt đã bắt đầu giữ nguyên snapshot nội dung, đáp án, rubric và deadline; sửa đề, mở lại hay thay hạn chung không đặt lại hoặc sửa lượt cũ. Bàn chấm hiển thị số bản đề của từng lượt.
- Menu **Đặt lịch** dùng độc lập với khóa sửa nội dung, kể cả khi đề đang mở: chọn **Mở ngay**, **Sau…** (số giờ), hoặc **Chọn ngày giờ**, có lối tắt 15:00 hôm nay. Hạn nộp chung là tùy chọn. Đề đã đóng có thể lưu lịch và mở lại; lượt đang làm giữ nguyên thời hạn đã cấp.
- Đề đã công bố đáp án không được mở lại hoặc sửa vì học viên đã xem lời giải. **Nhân bản đề** tạo bản nháp mới, không kèm bài nộp/điểm, xóa lịch cũ để đặt lại.
- **Xóa đề** chuyển vào mục **Đã xóa** và ngừng nhận lượt mới. Không xóa tài khoản, tệp, bài nộp hoặc điểm. Lượt đang làm tiếp tục theo hạn cũ, đường dẫn bài làm vẫn dùng được.
- **Khôi phục đề** đưa đề về danh sách. Đề từng phát hành trở lại trạng thái đóng, không tự mở nhận bài. Bản nháp vẫn là bản nháp.
- Các thao tác dùng `version`, kiểm tra chủ lớp và có nhật ký. Thao tác từ tab cũ không ghi đè trạng thái mới.
- Tên lớp, mô tả và tên đề sửa trực tiếp bằng nhấn đúp; có nút bút chì cho cảm ứng/bàn phím, Enter để lưu, Escape để hủy. Nhấn đúp mốc mở đề để đổi lịch. Mỗi dòng đề giữ một nút chính và menu thao tác gọn.
- Bố cục lớp trên desktop đặt đề thi bên trái và thông tin lớp bên phải; mô tả giữ nguyên xuống dòng, không cắt nội dung. Trên màn hình nhỏ, thông tin chuyển xuống dưới. Ô sửa tên có cỡ chữ riêng; sửa mô tả và Lưu/Hủy nằm trong vùng thông tin.
- Trình soạn giữ Nhập/Xuất ở trái và Đặt lịch/Hiện đáp án/Thao tác ở phải trên cùng hàng khi đủ chỗ. Thông tin đề và lịch thi chia hai cột trên desktop. Khi đề đang mở, lịch hiển thị bằng tóm tắt có nút Đổi lịch nhận bài, không làm mờ toàn bộ biểu mẫu.

## Bàn chấm, lời chữa và thông báo

- Bàn chấm desktop dùng hai vùng rộng cho bài làm và tiêu chí/nhận xét. Danh sách học viên mở theo yêu cầu, không chiếm một cột thường trực. Điểm mặc định 0 chỉ được ghi khi giảng viên lưu hoặc công bố.
- Nét bút và khoanh vùng dùng SVG với tọa độ chuẩn hóa. Ghi chú có đường nối, số đánh dấu và danh sách nội dung bên dưới PDF/ảnh; sinh viên chọn được ghi chú tương ứng sau công bố.
- Sinh viên xem kết quả trong hai tab **Trắc nghiệm** và **Tự luận & lời chữa**. Điểm mỗi phần nằm ngay ở tab, tổng điểm chỉ hiện một lần. Bài đã được trả điểm mở tự luận trước; khi đáp án TN đang ẩn, trang cũng ưu tiên tự luận. Thiết lập ẩn đáp án hiện có vẫn cho xem lựa chọn, đúng/sai và điểm từng câu.
- Nhận xét chung và nhận xét từng câu có tiêu đề riêng, nền giấy; không lặp danh sách nút nhảy câu. Điểm từng ý nằm dưới bài làm, không chen trong cột hẹp bên phải.
- Công bố một phiên bản chấm tạo thông báo trong web cho đúng học viên; công bố lại cùng phiên bản không tạo thêm thông báo. Lưu nháp không gửi thông báo. Yêu cầu xem lại tạo thông báo cho chủ lớp, dẫn tới đúng học viên. Việc thay trạng thái và ghi thông báo dùng chung transaction MongoDB. Chưa gửi email cho hai sự kiện này.
- Danh sách đề hiện cả giờ mở và giờ đóng nhận bài; không đặt hạn chung sẽ ghi rõ và nhắc thời lượng riêng của từng lượt. Thay lịch không đổi deadline của lượt đã bắt đầu.

## Nhập đề từ AI / JSON chứa LaTeX

Trong trình soạn có **Nhập đề JSON / TXT** và **Xuất đề JSON**. Định dạng `m4a.classroom-exam.v1` dùng JSON làm khung dữ liệu và LaTeX trong chuỗi; không phân tích file `.tex` tổng quát.

1. Tải **mẫu JSON** và **hướng dẫn cho AI** từ hộp nhập. Bản nguồn cũng có ở `docs/classroom-import-template.json` và `docs/classroom-ai-import-prompt.txt`.
2. Gửi hai file cùng ảnh/PDF đề cho AI. Yêu cầu AI trả JSON đúng mẫu. Có 10 `MC`, sau đó 3 hoặc 4 `ESSAY`; đáp án trắc nghiệm dùng `answer: "A"` đến `"D"`, hoặc `null` nếu chưa xác định. Tự luận có `rubric: [{label, points}]`.
3. Nhập file `.json` / `.txt` tối đa 1 MB hoặc dán JSON. Công thức dùng `$...$` / `$$...$$`, dấu `\` cần escape thành `\\` trong mã JSON. Giao diện và dữ liệu mẫu ưu tiên `\dfrac`.
4. **Kiểm tra & xem trước** chỉ đọc/chuẩn hóa, chưa ghi vào đề. Xem từng câu, đáp án, tiêu chí và lời giải. Thiếu dữ liệu, chỗ ảnh mờ hoặc lệch điểm được liệt kê; không tự đoán đáp án.
5. **Áp dụng ... câu vào bản soạn** thay nội dung và thời lượng, giữ lớp/trạng thái/lịch thi. **Hoàn tác lần nhập** dùng được trước khi lưu. Sau khi rà soát, bấm lưu; phát hành là thao tác riêng.

File nhập không thể đặt quyền, trạng thái, ID database, lịch thi hoặc điểm học viên. Endpoint xem trước và tải mẫu chỉ dành cho chủ lớp. Import không gọi OCR/LLM/RAG và không biến nội dung AI thành đáp án đã được kiểm chứng.

## Lý do chưa vào làm được và đồng hồ chờ

API trả trạng thái admission cụ thể: chưa phát hành, tạm đóng, chưa đến giờ, quá hạn, đã công bố đáp án hoặc đang mở. Học viên thấy lý do và mốc giờ; giáo viên thấy cách xử lý ngay trong lớp/trình soạn.

Màn chờ học viên giữ bố cục giấy gọn, không dùng hộp thông báo nền màu lặp lại giờ mở đề. Lý do nằm ngay nhãn nút; đếm ngược và các điểm nhấn dùng cam đất, chữ nhỏ dùng sắc cam tối hơn để dễ đọc.

- Giờ hiển thị theo Việt Nam (GMT+7), có ngày/tháng/năm.
- Học viên chờ giờ mở có đếm ngược ngày/giờ/phút/giây. Đồng hồ dựa vào giờ máy chủ và thời gian đơn điệu của trình duyệt, không chạy theo việc chỉnh đồng hồ máy sau khi tải trang.
- Đến 0, trang đọc lại API để mở nút bắt đầu; không tự tạo lượt làm hay trừ giờ. Trong quá trình làm, countdown deadline hiện có vẫn do server quyết định.
- Trang định kỳ cập nhật và có nút **Cập nhật trạng thái**. Các kiểm tra giờ/quyền ở server vẫn bắt buộc khi tạo lượt.
