# Tổ chức lại học liệu thành bảng ôn thi — 28/11/2026

## Mục tiêu và phạm vi

Rà ngược 10 → 1, thay cách ghép nối bài giải thích dài bằng một lối tra cứu thống nhất cho **91 mục hiện có**. Không suy rằng các mục này bao phủ toàn bộ slide PNTA hay mọi đề thi. Không thêm số liệu của một đề vào công thức tổng quát.

Màn hình đọc chính: **Nhận dạng yêu cầu → Điều kiện → Công thức → Cách xử lý → Kiểm tra trước khi kết luận**. Phần hiểu sâu, minh họa tương tác và ví dụ được mở riêng. Đóng minh họa sẽ tháo component để dừng animation bên trong.

## Những thay đổi về tổ chức

- Viết riêng bốn thành phần cho từng mục; không trích tùy tiện vài câu đầu của bài cũ.
- Giữ diễn giải đã rà ở lần trước trong phần mở rộng; không xóa phần chứng minh để rút ngắn màn hình.
- Rút ngắn tiêu đề tra cứu, thống nhất ký hiệu giữa điều kiện và công thức, bỏ chỉ dẫn không liên quan trong điều kiện cũ.
- Xếp chương 10 bắt đầu từ bảng chọn mô hình, phương pháp giải, rồi các mô hình; các kỹ thuật tích phân nằm cuối để tra bổ trợ. PPP và PPP có can thiệp ở cạnh nhau, Solow và nghiệm điều kiện đầu ở cạnh nhau.
- Chương 6 đặt thay đổi bình quân cạnh đại lượng biên; chương 7 đi từ miền, đạo hàm đến vi phân/co giãn; chương 8 đặt tiêu chuẩn một biến cạnh nhau trước cực trị hai biến.
- Giữ mã mục, mã thẻ, cảnh minh họa, câu tự kiểm tra và nguồn dẫn. Tiến độ cá nhân vẫn gắn với các mã cũ.

## Đối chiếu nguồn

Nguồn gốc của từng mục giữ nguyên từ hai đợt rà nguồn và độ sâu trước đó, được liệt kê ở bảng bên dưới. Trong đợt tổ chức này đọc lại trực tiếp các trang PNTA c7 về PPP, tăng trưởng, logistic và Solow, c6 về Hessian tự do, Lagrange và Hessian biên; kiểm tra ảnh trang 22–23 và 36–37 của c7 để xác nhận các dấu, số mũ. Các công thức mới được kiểm tra thêm bằng đạo hàm số/đẳng thức trong bộ kiểm thử, không thay việc đọc nguồn bằng việc chỉ đếm chữ.

Điểm nhấn khi biên tập:

- Phân biệt tăng mũ, tăng theo khoảng cách đến mục tiêu và logistic; không dùng cùng một hệ số cho hai dạng logistic nếu thiếu phép đổi r = KM.
- PPP dùng log tỷ giá; sai lệch đối với đường log có xu hướng phải trừ đạo hàm của đường mục tiêu. Can thiệp U = pi cho sai lệch log về 0, không tự bảo đảm hiệu hai mức tỷ giá về 0.
- Solow dùng đúng số mũ **vốn**, đổi v = k^(1-alpha), điều kiện nhánh dương và k0 > 0; phân biệt vốn tổng với vốn trên lao động.
- Chương 8–9 phân biệt ứng viên dừng, cực trị địa phương và tối ưu toàn cục; không dùng dấu Hessian tự do cho Hessian biên.
- Gauss giữ cả cột vế phải; mọi phép chia theo tham số cần xét ngoại lệ trước.

## Số liệu nội dung

- 10 chương, 91 mục, 287 thẻ, 65 câu tự kiểm tra.
- Phần đọc chính: 194,528 → 77,024 ký tự, gồm cả nhận dạng/điều kiện/công thức/quy trình; phần diễn giải dài được giữ riêng (184,775 ký tự). Đây là mô tả thay đổi, không phải chỉ tiêu cắt chữ.
- Kiểm tra tự động mã mục/thẻ, câu hỏi, cảnh và dẫn nguồn: không thay đổi ngoài thứ tự đọc và nội dung biên tập đã nêu.

## Nghiệm thu

Kết quả kiểm thử và trạng thái cập nhật dữ liệu được ghi trong acceptance.json, source-browser-audit.json, published-browser-audit.json và study-publication-receipt.json tại artifacts/study-cheatsheet-review-20261128. Ảnh chụp dùng API giả lập chỉ đọc; bản published lấy payload chụp từ MongoDB sau cập nhật. Không thay cho kiểm chứng triển khai frontend trên hosting.

### Kết quả cuối

- 130/130 kiểm thử frontend và lưu/ghép học liệu đạt; lint và build đạt.
- 11,179 biểu thức KaTeX hợp lệ.
- 364/364 lượt hiển thị từ dữ liệu MongoDB đọc lại (91 mục × desktop/điện thoại × sáng/tối), không lỗi công thức hay tràn trang.
- 39 kịch bản tương tác được chấp nhận: 38 đạt trong lượt đầy đủ, 1 bài kiểm tra animation hạng được sửa để reset mốc trước khi đếm bước và đạt khi chạy lại. Giữ riêng báo cáo đầy đủ và báo cáo chạy lại.
- Cập nhật 10 chương bằng transaction, đối chiếu hash sau lưu; giữ bản sửa riêng của ví dụ giới hạn ở chương 5. Mã mục/thẻ/câu hỏi giữ nguyên.
- Không đẩy commit hoặc triển khai frontend lên hosting. Các server của người dùng không bị dừng.

## Danh mục từng mục (thứ tự rà 10 → 1)

| Chương | Mã mục | Tên tra cứu | Ký tự chính | Ký tự diễn giải | Nguồn |
|---|---|---|---:|---:|---|
| 10 | ode-model | Nhận dạng phương trình và chọn mô hình | 1498 | 2646 | Slide PNTA · Chương 7 · trang PDF 1–2; Slide LXT · slides-lec9_Vie.pdf · trang PDF 2–8 |
| 10 | section-2 | Phương trình tách biến và nghiệm hằng | 849 | 2397 | Slide PNTA · Chương 7 · trang PDF 2–6; Slide LXT · slides-lec9_Vie.pdf · trang PDF 9–11; Bảng viết tay · Buổi 9 · trang PDF 6–8; Bảng viết tay · Buổi 10 · trang PDF 2–3 |
| 10 | section-3 | Phương trình tuyến tính cấp một | 783 | 2217 | Slide PNTA · Chương 7 · trang PDF 7–14; Slide LXT · slides-lec9_Vie.pdf · trang PDF 12–14; Bảng viết tay · Buổi 9 · trang PDF 2–5 |
| 10 | section-4 | Malthus: tăng trưởng và suy giảm mũ | 768 | 1958 | Slide PNTA · Chương 7 · trang PDF 24–29; Slide LXT · slides-lec9_Vie.pdf · trang PDF 15–18; Bảng viết tay · Buổi 10 · trang PDF 7–9 |
| 10 | bounded-growth | Tăng trưởng theo mức giới hạn | 834 | 1959 | Slide PNTA · Chương 7 · trang PDF 15–18; main.pdf · trang PDF 220–221 · mô hình tăng theo phần còn thiếu |
| 10 | logistic | Logistic: sức chứa và tốc độ tăng | 1015 | 2360 | Slide PNTA · Chương 7 · trang PDF 29–35; Slide LXT · slides-lec9_Vie.pdf · trang PDF 15 |
| 10 | exchange-adjustment | PPP: tỷ giá và sai lệch logarit | 937 | 3142 | Slide LXT · slides-lec9_Vie.pdf · trang PDF 19–26; Slide PNTA · Chương 7 · trang PDF 20–24 |
| 10 | ppp-intervention | PPP: can thiệp và sai lệch dài hạn | 925 | 1923 | Slide PNTA · Chương 7 · trang PDF 22–24 |
| 10 | section-5 | Mô hình Solow: vốn bình quân lao động | 1052 | 3106 | Slide PNTA · Chương 7 · trang PDF 35–38 |
| 10 | solow-initial-value | Solow: giải theo điều kiện đầu | 1202 | 2177 | Slide PNTA · Chương 7 · trang PDF 36–38 |
| 10 | linear-fund | Quỹ tích lũy với dòng tiền liên tục | 945 | 1918 | Slide PNTA · Chương 7 · trang PDF 7–9, 15–18; Slide LXT · slides-lec9_Vie.pdf · trang PDF 12–14 |
| 10 | section-1 | Nguyên hàm: bảng và đổi biến | 1010 | 3044 | Slide LXT · cong_thuc_bien_doi_tich_phan_tung_phan.pdf · trang PDF 1–2; Bảng viết tay · Buổi 9 · trang PDF 2–4; Bảng viết tay · Buổi 10 · trang PDF 3–6 |
| 10 | ode-parts | Tích phân từng phần | 897 | 1913 | Slide LXT · cong_thuc_bien_doi_tich_phan_tung_phan.pdf · trang PDF 2; Bảng viết tay · Buổi 10 · trang PDF 5–7 |
| 10 | rational-integration | Tích phân phân thức hữu tỷ | 836 | 1866 | Slide PNTA · Chương 7 · trang PDF 4–5, 29–30; Slide LXT · cong_thuc_bien_doi_tich_phan_tung_phan.pdf · trang PDF 1–2 |
| 9 | section-1 | Lagrange: lập và giải hệ dừng | 973 | 2078 | Slide PNTA · Chương 6 · trang PDF 33–35; Slide LXT · lecture08.pdf · trang PDF 17–19 |
| 9 | section-2 | Hessian biên: phân loại cực trị | 915 | 2623 | Slide PNTA · Chương 6 · trang PDF 35–37; Slide LXT · lecture08.pdf · trang PDF 20; main.pdf · trang PDF 186–187 · nền tảng lý thuyết Lagrange |
| 9 | section-3 | Loại nhân tử và tìm tỷ lệ đầu vào | 828 | 1850 | Slide PNTA · Chương 6 · trang PDF 42–48; Slide LXT · lecture08.pdf · trang PDF 21 |
| 9 | budget-constraint | Ngân sách và miền khả thi | 882 | 1996 | Slide PNTA · Chương 6 · trang PDF 33–34, 41–42, 48–50; Slide LXT · lecture08.pdf · trang PDF 17–19 |
| 9 | constraint-substitution | Thế ràng buộc về một biến | 840 | 2036 | Slide LXT · lecture08.pdf · trang PDF 18; Slide PNTA · Chương 6 · trang PDF 33–39 |
| 9 | utility-budget | Tối đa lợi ích dưới ngân sách | 897 | 2105 | Slide PNTA · Chương 6 · trang PDF 48–49 |
| 9 | production-budget | Sản lượng tối đa, chi phí tối thiểu | 998 | 2170 | Slide PNTA · Chương 6 · trang PDF 41–48; Slide LXT · lecture08.pdf · trang PDF 21; main.pdf · trang PDF 186–187 |
| 8 | one-variable-extrema | Cực trị một biến: điểm tới hạn và bảng dấu | 845 | 2070 | Slide PNTA · Chương 5 · trang PDF 50–53; Slide LXT · lecture07.pdf · trang PDF 10–12 |
| 8 | higher-order-extrema | Cực trị khi đạo hàm cấp hai bằng 0 | 838 | 1663 | Slide LXT · lecture07.pdf · trang PDF 11; Slide PNTA · Chương 5 · trang PDF 44–48 |
| 8 | section-1 | Cực trị tự do hai biến: hệ điểm dừng | 726 | 1845 | Slide PNTA · Chương 6 · trang PDF 17–20; Slide LXT · lecture08.pdf · trang PDF 14–16 |
| 8 | section-2 | Định thức Hessian: phân loại điểm dừng | 769 | 1922 | Slide PNTA · Chương 6 · trang PDF 18–23; Slide LXT · lecture08.pdf · trang PDF 14–16 |
| 8 | degenerate-extrema | Khi Hessian không kết luận | 829 | 1789 | Slide PNTA · Chương 6 · trang PDF 18; Slide LXT · lecture08.pdf · trang PDF 15 |
| 8 | section-3 | Cực trị toàn cục: kiểm tra cả miền | 875 | 2130 | Slide PNTA · Chương 6 · trang PDF 24–25; Slide LXT · lecture07.pdf · trang PDF 12; Slide LXT · lecture08.pdf · trang PDF 15 |
| 8 | convex-global | Lồi, lõm và tối ưu toàn cục | 916 | 2123 | Slide PNTA · Chương 6 · trang PDF 24–26; Slide LXT · lecture07.pdf · trang PDF 12; Slide LXT · lecture08.pdf · trang PDF 15 |
| 8 | monopoly-tax | Độc quyền và thuế đơn vị | 1009 | 1923 | Slide LXT · lecture07.pdf · trang PDF 13 |
| 8 | two-market-profit | Lợi nhuận trên hai thị trường | 925 | 1949 | Slide PNTA · Chương 6 · trang PDF 29–33, 55; Slide LXT · lecture08.pdf · trang PDF 16 |
| 7 | multivariable-domain | Miền xác định của hàm hai biến | 746 | 1911 | Slide PNTA · Chương 6 · trang PDF 1–2 |
| 7 | section-1 | Đạo hàm riêng | 826 | 1888 | Slide PNTA · Chương 6 · trang PDF 1–5; Slide LXT · lecture08.pdf · trang PDF 3–8; Bảng viết tay · Buổi 8 · trang PDF 4 |
| 7 | second-partials | Đạo hàm riêng cấp hai và đạo hàm hỗn hợp | 884 | 1887 | Slide PNTA · Chương 6 · trang PDF 14–16; Slide LXT · lecture08.pdf · trang PDF 5–6 |
| 7 | section-2 | Vi phân toàn phần và ước lượng | 838 | 2016 | Slide PNTA · Chương 6 · trang PDF 50–54; Slide LXT · lecture08.pdf · trang PDF 11–13; Bảng viết tay · Biên hscđ tt · trang PDF 2 |
| 7 | second-total-differential | Vi phân cấp hai và xấp xỉ bậc hai | 772 | 1779 | Slide PNTA · Chương 6 · trang PDF 54–55; Slide LXT · lecture08.pdf · trang PDF 11 |
| 7 | partial-elasticity | Co giãn riêng: tác động theo tỷ lệ phần trăm | 732 | 1949 | Slide PNTA · Chương 6 · trang PDF 5–11; Slide LXT · lecture08.pdf · trang PDF 9–10; Bảng viết tay · Biên hscđ tt · trang PDF 4–5 |
| 7 | section-3 | Cobb–Douglas: biên, co giãn, quy mô | 900 | 2096 | Slide PNTA · Chương 6 · trang PDF 5–8; Slide LXT · lecture08.pdf · trang PDF 8–9 |
| 7 | cross-demand | Cầu nhiều biến: hàng thay thế và bổ sung | 814 | 1938 | Slide PNTA · Chương 6 · trang PDF 11–14, 52–53; Slide LXT · lecture08.pdf · trang PDF 10 |
| 7 | input-compensation | Giữ sản lượng: bù đắp vốn và lao động | 866 | 1851 | Slide PNTA · Chương 6 · trang PDF 51–52; Slide LXT · lecture08.pdf · trang PDF 11–12 |
| 6 | section-1 | Đại lượng biên và ước lượng thay đổi | 736 | 1854 | Slide PNTA · Chương 5 · trang PDF 7–10; Slide LXT · lecture07.pdf · trang PDF 3–7; Bảng viết tay · Buổi 8 · trang PDF 5 |
| 6 | section-2 | Tốc độ thay đổi bình quân | 806 | 1631 | Slide LXT · lecture07.pdf · trang PDF 3–6; Slide PNTA · Chương 5 · trang PDF 4–8 |
| 6 | section-3 | Hệ số co giãn | 793 | 2008 | Slide PNTA · Chương 5 · trang PDF 14–19; Slide LXT · lecture07.pdf · trang PDF 7; Bảng viết tay · Buổi 8 · trang PDF 5; Bảng viết tay · Biên hscđ p1 · trang PDF 6–7 |
| 6 | implicit-elasticity | Co giãn khi quan hệ được cho dưới dạng ẩn | 737 | 1694 | Slide PNTA · Chương 5 · trang PDF 28–33; Bảng viết tay · Biên hscđ p1 · trang PDF 7; Bảng viết tay · Biên hscđ tt · trang PDF 2–4 |
| 6 | economic-marginals | Ứng dụng: chi phí, doanh thu và lợi nhuận biên | 760 | 1827 | Slide PNTA · Chương 5 · trang PDF 9–12; Slide LXT · lecture07.pdf · trang PDF 7, 13 |
| 6 | economic-average | Ứng dụng: chi phí bình quân và MC–AC | 717 | 1770 | Slide PNTA · Chương 5 · trang PDF 35–36; Bộ Biên–HSCĐ · trang PDF 6 · câu 8–9 |
| 6 | demand-revenue | Ứng dụng: co giãn cầu, cầu ngược và doanh thu | 849 | 2195 | Slide PNTA · Chương 5 · trang PDF 17–21, 31 |
| 6 | consumption-saving | Tiêu dùng, tiết kiệm: biên và bình quân | 797 | 1671 | Slide PNTA · Chương 5 · trang PDF 13–14, 32–33 |
| 6 | marginal-product-revenue | Sản phẩm biên và doanh thu đầu vào | 851 | 1731 | Slide PNTA · Chương 5 · trang PDF 12–13, 33–34 |
| 5 | limits-core | Giới hạn: hai phía, một phía và tại vô cực | 851 | 2593 | Slide PNTA · Chương 4 · trang PDF 1–6 |
| 5 | special-limits | Giới hạn đặc biệt, so sánh bậc và định lý kẹp | 950 | 2137 | Slide PNTA · Chương 4 · trang PDF 6–14 |
| 5 | continuity-piecewise | Liên tục và khả vi của hàm từng đoạn | 852 | 2009 | Slide PNTA · Chương 4 · trang PDF 14–17; Slide PNTA · Chương 5 · trang PDF 1–7 |
| 5 | section-1 | Đạo hàm tại điểm và tiếp tuyến | 785 | 2092 | Slide PNTA · Chương 5 · trang PDF 1–7; Slide LXT · lecture07.pdf · trang PDF 3–6 |
| 5 | derivative-formulas | Bảng đạo hàm cơ bản và hàm hợp | 1045 | 3568 | Slide PNTA · Chương 5 · trang PDF 21–26; Slide LXT · lecture07.pdf · trang PDF 4; Bảng viết tay · Buổi 8 · trang PDF 2–3 |
| 5 | section-2 | Hàm hợp và quy tắc dây chuyền | 687 | 1674 | Slide PNTA · Chương 5 · trang PDF 22–28; Slide LXT · lecture07.pdf · trang PDF 4; Bảng viết tay · Buổi 8 · trang PDF 2–3 |
| 5 | section-3 | Đạo hàm hàm ẩn | 821 | 1820 | Slide PNTA · Chương 5 · trang PDF 29–33; Bảng viết tay · Buổi 8 · trang PDF 6–7 |
| 5 | section-4 | Vi phân và xấp xỉ tuyến tính | 792 | 1629 | Slide PNTA · Chương 5 · trang PDF 59–61; Slide LXT · lecture07.pdf · trang PDF 6 |
| 5 | lhopital | L’Hôpital: giả thiết và chuyển dạng vô định | 951 | 2024 | Slide PNTA · Chương 5 · trang PDF 38–44; Slide LXT · lecture07.pdf · trang PDF 9 |
| 5 | higher-derivatives | Đạo hàm cấp cao và công thức Leibniz | 848 | 1780 | Slide PNTA · Chương 5 · trang PDF 34–35 |
| 5 | taylor-maclaurin | Taylor–Maclaurin và kiểm soát sai số | 862 | 2113 | Slide PNTA · Chương 5 · trang PDF 44–48 |
| 5 | second-differential | Vi phân cấp hai của hàm một biến | 710 | 1566 | Slide PNTA · Chương 5 · trang PDF 61–63 |
| 4 | section-1 | Hệ số kỹ thuật và giao dịch | 939 | 2434 | Slide PNTA · Chương 3 · trang PDF 1–3; Slide LXT · lecture06.pdf · trang PDF 2–3; Bảng viết tay · Buổi 7 · trang PDF 1–3 |
| 4 | io-table | Bảng giao dịch: tổng theo dòng và theo cột | 905 | 2192 | Slide PNTA · Chương 3 · trang PDF 1–3, 7–9; Slide LXT · lecture06.pdf · trang PDF 2–4; Bảng viết tay · Buổi 7 · trang PDF 1–4 |
| 4 | io-flows | Các dạng giao dịch và bài toán ngược | 826 | 2184 | Slide PNTA · Chương 3 · trang PDF 5–9, 14–15, 21–22; Bảng viết tay · Buổi 7 · trang PDF 2–3, 8–10 |
| 4 | section-2 | Cân đối sản lượng Leontief | 892 | 2760 | Slide PNTA · Chương 3 · trang PDF 2–4; Slide LXT · lecture06.pdf · trang PDF 3–6; Lời giải K51 · main.pdf · trang PDF 198–200 |
| 4 | section-3 | Thay đổi cầu cuối và sản lượng | 855 | 2065 | Slide PNTA · Chương 3 · trang PDF 4, 18–21; Slide LXT · lecture06.pdf · trang PDF 6 |
| 4 | io-technology | Cải tiến kỹ thuật: đổi hệ số và giải lại cân đối | 762 | 2217 | Slide PNTA · Chương 3 · trang PDF 16–18; Slide LXT · lecture06.pdf · trang PDF 5; Bảng viết tay · Buổi 7 · trang PDF 7–9; Lời giải K51 · main.pdf · trang PDF 198–200 |
| 3 | section-1 | Hệ tuyến tính và ma trận mở rộng | 784 | 1746 | Slide PNTA · Chương 2 · trang PDF 2–3; Slide LXT · lecture05.pdf · trang PDF 2 |
| 3 | gauss-system | Gauss: khử dòng và thế ngược | 871 | 2515 | Slide PNTA · Chương 2 · trang PDF 3–6; Slide LXT · lecture05.pdf · trang PDF 4–8 |
| 3 | section-2 | Hạng và số nghiệm của hệ | 733 | 2060 | Slide PNTA · Chương 2 · trang PDF 25–27; Slide LXT · lecture05.pdf · trang PDF 3–6 |
| 3 | homogeneous | Hệ thuần nhất: nghiệm tầm thường và ẩn tự do | 723 | 2064 | Slide PNTA · Chương 2 · trang PDF 2–3, 27, 31–33; Slide LXT · lecture05.pdf · trang PDF 2–6 |
| 3 | section-3 | Quy tắc Cramer: thay cột để tìm từng ẩn | 735 | 1762 | Slide PNTA · Chương 2 · trang PDF 8–12; Slide LXT · lecture05.pdf · trang PDF 10 |
| 3 | exam-methods | Giải và biện luận hệ theo tham số | 788 | 2317 | Slide PNTA · Chương 2 · trang PDF 12, 18–24, 29–31; Slide LXT · lecture05.pdf · trang PDF 9–10; Lời giải K51 · main.pdf · trang PDF 222–223 |
| 3 | exam-logic | Cấu trúc tập nghiệm và tổ hợp các nghiệm | 857 | 1748 | Slide PNTA · Chương 2 · trang PDF 27, 32–33; Slide LXT · lecture05.pdf · trang PDF 3–6 |
| 2 | section-1 | Điều kiện khả nghịch | 787 | 2128 | Slide PNTA · Chương 1 · trang PDF 30–31, 34, 39; Slide LXT · lecture03.pdf · trang PDF 2–4 |
| 2 | section-2 | Nghịch đảo bằng phụ hợp | 832 | 2120 | Slide PNTA · Chương 1 · trang PDF 44–45; Slide LXT · lecture03.pdf · trang PDF 6; Bảng viết tay · Buổi 1 · trang PDF 6–7 |
| 2 | adjugate-identities | Tích ma trận phụ hợp và điều kiện nghịch đảo | 933 | 1013 | Slide PNTA · Chương 1 · trang PDF 44–45, 48–50; Slide LXT · lecture03.pdf · trang PDF 6; Bảng viết tay · Buổi 1 · trang PDF 9–10 |
| 2 | gauss-jordan | Gauss–Jordan: tìm nghịch đảo bằng ma trận ghép | 780 | 1372 | Slide LXT · lecture03.pdf · trang PDF 5; Slide PNTA · Chương 1 · trang PDF 59–61 |
| 2 | matrix-equations | Quy tắc nghịch đảo và phương trình ma trận | 918 | 2168 | Slide PNTA · Chương 1 · trang PDF 34–37, 39, 46; Slide LXT · lecture03.pdf · trang PDF 3, 7; Bảng viết tay · Buổi 1 · trang PDF 7, 10 |
| 2 | rank-minors | Hạng qua định thức con | 872 | 2080 | Slide PNTA · Chương 1 · trang PDF 70–71; Slide LXT · lecture04.pdf · trang PDF 2–3 |
| 2 | section-3 | Dạng bậc thang, phần tử trụ và tính chất hạng | 735 | 2006 | Slide PNTA · Chương 1 · trang PDF 58–64, 68–70; Slide LXT · lecture04.pdf · trang PDF 3–5; Bảng viết tay · Buổi 5 · trang PDF 1–4 |
| 2 | rank-parameter | Biện luận hạng theo tham số | 838 | 1954 | Slide PNTA · Chương 1 · trang PDF 65–67; Slide LXT · lecture04.pdf · trang PDF 2–5; Bảng viết tay · Buổi 5 · trang PDF 5–12 |
| 1 | matrix-shape | Ma trận, phần tử và các dạng cơ bản | 788 | 2042 | Slide PNTA · Chương 1 · trang PDF 1–2; Slide LXT · lecture01.pdf · trang PDF 2–5; Bảng viết tay · Buổi 1 · trang PDF 1 |
| 1 | matrix-addition | Cộng và trừ các phần tử cùng vị trí | 625 | 1560 | Slide PNTA · Chương 1 · trang PDF 3–4; Slide LXT · lecture01.pdf · trang PDF 6, 9; Bảng viết tay · Buổi 1 · trang PDF 2, 8 |
| 1 | matrix-scalar | Nhân ma trận với một số | 643 | 1581 | Slide PNTA · Chương 1 · trang PDF 3–4; Slide LXT · lecture01.pdf · trang PDF 6, 9; Bảng viết tay · Buổi 1 · trang PDF 8–9 |
| 1 | matrix-product | Nhân ma trận theo dòng–cột | 784 | 2158 | Slide PNTA · Chương 1 · trang PDF 4–12; Slide LXT · lecture01.pdf · trang PDF 7–9; Bảng viết tay · Buổi 1 · trang PDF 2, 7–8 |
| 1 | matrix-transpose | Chuyển vị của tổng và của tích | 682 | 1524 | Slide PNTA · Chương 1 · trang PDF 11–12; Slide LXT · lecture01.pdf · trang PDF 3, 9; Bảng viết tay · Buổi 1 · trang PDF 1, 7 |
| 1 | matrix-triangle | Ma trận tam giác, đường chéo và đơn vị | 794 | 1620 | Slide PNTA · Chương 1 · trang PDF 2, 22; Slide LXT · lecture01.pdf · trang PDF 4–5; Slide LXT · lecture02.pdf · trang PDF 9; Bảng viết tay · Buổi 1 · trang PDF 5–6 |
| 1 | determinant | Định thức và các tính chất cơ bản | 707 | 1806 | Slide PNTA · Chương 1 · trang PDF 19–20; Slide LXT · lecture02.pdf · trang PDF 2–4 |
| 1 | det-sarrus | Định thức cấp ba theo quy tắc Sarrus | 710 | 1623 | Slide LXT · lecture02.pdf · trang PDF 5; Bảng viết tay · Buổi 1 · trang PDF 3 |
| 1 | det-laplace | Khai triển Laplace theo dòng hoặc cột | 792 | 2154 | Slide PNTA · Chương 1 · trang PDF 20–22; Slide LXT · lecture02.pdf · trang PDF 2–3, 6; Bảng viết tay · Buổi 1 · trang PDF 4–5 |
| 1 | row-operations | Tính chất định thức và khử dòng | 940 | 2203 | Slide PNTA · Chương 1 · trang PDF 24–28; Slide LXT · lecture02.pdf · trang PDF 7–9; Bảng viết tay · Buổi 1 · trang PDF 8–10 |
