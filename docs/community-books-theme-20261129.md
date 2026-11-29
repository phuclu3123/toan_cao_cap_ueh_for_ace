# Hỏi đáp: sách vẽ tay và giao diện theo thiết bị

## Giao diện

- Thêm sách mở và chồng sách vẽ tay phía trên tiêu đề “Hỏi đáp toán học”. SVG được vẽ trong component, không tải ảnh ngoài, không có animation chạy liên tục.
- Nền giấy kẻ ngang nhẹ ở chế độ sáng; nền than trung tính và nét giấy mờ ở chế độ tối.
- Tắt riêng lớp `community-workshop.svg` toàn trang, loại hai vệt sáng sân khấu cũ. Giữ bố cục câu hỏi, nội dung và các thao tác hiện có.
- Minh họa thu gọn trên điện thoại; không phủ nút đăng bài, bộ lọc hay nội dung câu hỏi.

Hướng thiết kế tham khảo skill `design-taste-frontend`: True-black flat, seed **1010966199**, giữ palette/type của dự án. Điểm riêng là sách và trang vở học Toán. Các màu pastel và hình tương tác ở rìa được giữ theo yêu cầu thiết kế đã có; không áp giới hạn màu của mẫu để thay toàn bộ nội dung đã ổn. Không dựng lại feed theo layout mẫu của skill.

## Theo thiết bị

- Mặc định **Theo thiết bị**: dùng `prefers-color-scheme`, nhận sự thay đổi ngay khi trang đang mở.
- Không cần phân biệt Windows, macOS hay tên trình duyệt; đọc giá trị mà trình duyệt công bố.
- Không phát hiện được chế độ tối hoặc không đọc được API thì mặc định **sáng**.
- Bộ chọn trên navbar và menu điện thoại có ba mục: Theo thiết bị / Sáng / Tối. Lựa chọn thủ công được lưu và có thể quay lại tự động.
- Menu được vẽ bằng component riêng với icon, dấu chọn và màu sáng/tối; hỗ trợ phím mũi tên, Home/End, Escape và đóng khi nhấn ra ngoài. Bản desktop đặt ngoài vùng cắt của navbar; bản điện thoại nằm trong menu điều hướng.
- Cập nhật cả `data-theme`, lớp `light-theme`, CSS `color-scheme` cho control native và `theme-color` cho trình duyệt.
- Có áp dụng trước khi CSS/React hiện nội dung để tránh chớp sai nền.
- Lắng nghe thay đổi tùy chọn từ tab khác; có nhánh `addListener` cho MediaQueryList cũ.

Khóa mới: `ueh_tcc_theme_preference`. Khóa cũ `ueh_tcc_theme` từng được ghi lại ở **mọi lượt truy cập**, nên không cho biết đó là lựa chọn chủ động hay mặc định cũ. Khóa cũ không được dùng để chặn chế độ theo thiết bị. Lựa chọn mới được lưu riêng; không xóa dữ liệu người dùng khác.

## Gỡ hình ảnh và tên theo yêu cầu

- Gỡ ảnh khỏi `CampusHome.jsx`.
- Chuyển `frontend/public/images/home/community-voice.jpg` ra bản lưu riêng trong `.local-backups/community-ui-20261129/`, để ảnh không còn nằm trong tài nguyên công khai của bản build mới.
- Sau yêu cầu bổ sung, gỡ cả tên và nhãn học viên của đoạn này; căn giữa phần chữ, bỏ cột chữ ký cũ.

## Xem trước và build

- Đã mở trình duyệt ở 1440, 768 và 390px, cả sáng lẫn tối. Ảnh nằm ở `artifacts/community-books-20261129/`.
- Đã quan sát chuyển giao diện theo thiết bị trong lúc mở trang, lựa chọn sáng thủ công trên thiết bị tối và quay lại Theo thiết bị.
- Không thấy lỗi JavaScript hoặc tràn ngang toàn trang trong sáu ảnh xem trước.
- Backend cục bộ không chạy ở cổng 5000 trong lượt xem trước. Loạt ảnh có câu hỏi dùng **dữ liệu minh họa chỉ đọc ở trình duyệt**; không ghi bài, tài khoản hay dữ liệu vào máy chủ.
- Không thêm/chạy test suite trong lượt này. Build bằng Vite trực tiếp để không chạy lại các bước sinh nội dung/artwork ngoài phạm vi.
- Đã xem thêm menu mới trên desktop và điện thoại ở cả sáng/tối; ảnh cục bộ trong `artifacts/theme-menu-20261129/`. Vite build mới đã hoàn tất. Các bằng chứng cục bộ không được coi là xác nhận deployment.

Các file nguồn chính:

- `frontend/src/components/community/CommunityBooks.jsx`
- `frontend/src/assets/styles/CommunityBooks.css`
- `frontend/src/components/community/PostFilterBar.jsx`
- `frontend/src/hooks/useThemePreference.js`
- `frontend/src/components/ThemeControl.jsx`
- `frontend/src/assets/styles/ThemeControl.css`
- `frontend/src/App.jsx`, `frontend/src/components/Navbar.jsx`, `frontend/index.html`
- `frontend/src/pages/CampusHome.jsx`
