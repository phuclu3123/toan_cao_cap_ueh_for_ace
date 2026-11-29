# Rà soát chiều sâu lý thuyết Flashcard — 28/11/2026

## Phạm vi và tiêu chí

- Rà lại 10 chuyên đề, 91 mục trong đường đọc lý thuyết. Giữ nguyên mã chuyên đề/mục, 287 thẻ và 65 câu tự kiểm tra.
- Mỗi mục có ghi nhận thiếu sót riêng bên dưới. Bổ sung bản chất, lập luận, quy trình tổng quát, điều kiện áp dụng và trường hợp ngoại lệ phù hợp với chính mục đó.
- Không dùng số chữ hoặc số test làm tiêu chuẩn đủ về chất lượng sư phạm. Các con số ký tự trong bản JSON chỉ giúp so sánh bản cũ/mới.
- Phần ví dụ mở thêm vẫn là tài liệu phụ. Lý thuyết chính phải đọc độc lập được, không cần biết một bộ số liệu trong đề thi.

## Nguồn và cách dùng

Đối chiếu theo danh mục PNTA/LXT, bảng viết tay và phần nền tảng lý thuyết K51 trong [bảng nguồn trước](study-source-review-20261128.md). Bản mới giữ nguồn theo từng mục. Các chứng minh và hệ quả bổ sung là phần biên soạn từ định nghĩa/quy tắc đã nêu, không được trình bày như trích dẫn nguyên văn của slide.

Lượt này đã đọc lại các vùng liên quan ma trận, bậc thang, hệ tuyến tính, I-O, hàm ẩn, Taylor, vi phân, Hessian và phương trình tuyến tính/Solow; xem trực tiếp bảng viết tay Buổi 2 tr.2–5, Buổi 5 tr.5–8, Buổi 8 tr.4–7. Đọc lại main.pdf tr.186–187, 198, 222–223 để kiểm tra cách suy lý thuyết từ bài ứng dụng. Số trang là trang PDF vật lý. Không khẳng định đã đọc lại toàn bộ 40 PDF hay mọi trang của tuyển tập.

## Những kết luận cũ đã sửa

1. **Khả nghịch:** với ma trận vuông, có đúng một nghiệm cho một vế phải đã đủ suy ra khả nghịch. Chỉ có một nghiệm được biết đến, hoặc chỉ biết tồn tại nghiệm, là các phát biểu khác.
2. **I-O:** tổng mỗi dòng của ma trận không âm nhỏ hơn 1 cũng là một điều kiện đủ đại số. Tổng cột vẫn mang ý nghĩa định mức đầu vào ngành nhận; không lẫn hai cách đọc kinh tế.
3. **Sai số tuyến tính:** ghi rõ chặn độ lớn đạo hàm cấp hai và giả thiết Taylor, thay cho cách nói chặn đạo hàm còn mơ hồ.
4. **Giới hạn vô cực:** phân biệt tiến tới vô cực với chỉ không bị chặn/dao động.
5. **Mô tả chuyên đề:** bỏ các khẳng định chưa có căn cứ về tỷ trọng điểm, “100% đề thi” và việc bỏ PTVP cấp hai. Thay bằng phạm vi kiến thức; câu nhắc về MR–MC/MC–AC nêu rõ điều kiện dừng nội bộ.
6. **Dựng bài học:** sửa trường hợp bất đẳng thức toán như `-1<b<0` bị nhận nhầm thành thẻ HTML, khiến tiêu đề Markdown của mục logistic hiện thô và nội dung có thể bị đọc sai cấu trúc. Kiểm tra nhận diện HTML bỏ qua vùng công thức/code; HTML từ trình biên tập vẫn được nhận diện và làm sạch theo cơ chế cũ.

## Rà từng mục

### 1. Ma trận & Định thức

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| matrix-shape | Thiếu cách đọc ma trận như một mô hình và phân biệt điều kiện bắt buộc với phần tử được phép bằng 0. | Đọc ma trận như một đối tượng có cấu trúc; Tìm tham số bằng đẳng thức ma trận |
| matrix-addition | Thiếu phương pháp giải đẳng thức tuyến tính giữa ma trận và kiểm soát dấu ngoặc. | Giải một đẳng thức bằng các phép toán cùng kích thước |
| matrix-scalar | Thiếu vai trò hệ số bằng 0 và cách phân biệt nhân toàn ma trận với nhân một dòng. | Khi nào có thể khử một hệ số?; Vì sao định thức nhận lũy thừa của hệ số? |
| matrix-product | Thiếu ý nghĩa theo cột và nguyên nhân không được khử thừa số ma trận tùy ý. | Nhìn tích theo các cột; Điều kiện để khử thừa số |
| matrix-transpose | Thiếu lập luận cho thứ tự chuyển vị tích và cách nhận diện đối xứng bằng phần tử. | Vì sao chuyển vị tích phải đảo thứ tự? |
| matrix-triangle | Thiếu liên hệ dạng tam giác với giải hệ và khác biệt giữa trụ và ô chéo. | Vì sao dạng tam giác giúp giải hệ? |
| determinant | Thiếu suy luận liên hệ định thức cấp hai với phụ thuộc giữa hai cột. | Định thức bằng 0 cho biết điều gì?; Dùng định thức có tham số |
| det-sarrus | Thiếu cấu trúc các tích và quy trình kiểm tra tránh sai dấu. | Mỗi số hạng chọn đúng một ô ở mỗi dòng và mỗi cột |
| det-laplace | Thiếu quy trình khai triển đệ quy và mối liên hệ phần bù với phụ hợp. | Trình tự khai triển không bỏ bước |
| row-operations | Thiếu công thức ghi sổ hệ số và giải thích tính tuyến tính theo từng dòng. | Quy đổi từ bảng sau khử về bảng ban đầu; Tuyến tính theo một dòng, không theo cả ma trận |

### 2. Nghịch đảo & Hạng

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| section-1 | Thiếu lý do định thức khác 0 bảo đảm giải được mọi vế phải và ý nghĩa trường hợp suy biến. | Liên hệ giữa phép đảo và giải hệ; Kiểm tra một ma trận được đề xuất là nghịch đảo |
| section-2 | Thiếu quy trình phụ hợp từng bước và cách ghi chỉ số tránh nhầm chuyển vị. | Quy trình lập phụ hợp |
| adjugate-identities | Thiếu chứng minh ô chéo/ngoài chéo và các nhánh phụ hợp khi ma trận suy biến. | Vì sao tích với phụ hợp ra ma trận đơn vị nhân định thức?; Suy biến không có nghĩa phụ hợp luôn bằng 0 |
| gauss-jordan | Thiếu thuật toán chọn trụ, cách biến đổi hai khối và bằng chứng vì sao khối phải là nghịch đảo. | Thuật toán trên ma trận ghép; Tại sao khối phải là nghịch đảo? |
| matrix-equations | Thiếu cách cô lập ẩn từ biểu thức nhiều hạng và giải nhiều cột vế phải. | Cô lập ẩn trước khi lấy nghịch đảo; Một ma trận ẩn có thể là nhiều hệ chung hệ số |
| rank-minors | Thiếu ý nghĩa số hướng độc lập và cách chứng minh cận trên/cận dưới hiệu quả. | Hạng đo lượng thông tin độc lập; Cách chọn định thức con |
| section-3 | Thiếu thuật toán tạo bậc thang và lập luận các phép sơ cấp không đổi hạng. | Khử có thứ tự để xác định trụ; Vì sao hạng được giữ nguyên? |
| rank-parameter | Thiếu cách quản lý cây trường hợp và minh chứng hạng tại các điểm ngoại lệ. | Một quy trình biện luận có thể kiểm tra lại |

### 3. Hệ phương trình tuyến tính

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| section-1 | Thiếu cách nhận diện tuyến tính, ý nghĩa cột và vai trò hệ số phụ thuộc tham số. | Tuyến tính theo ẩn, không phải theo mọi ký hiệu; Cách nhìn theo cột |
| gauss-system | Thiếu công thức khử tổng quát, cách chọn ẩn tự do và thế ngược có hệ thống. | Biến đổi tương đương giữ toàn bộ tập nghiệm; Quy trình khử Gauss đầy đủ; Đọc các dòng sau khử; Từ bảng bậc thang đến toàn bộ nghiệm; Đọc kết quả thay vì dừng ở bảng |
| section-2 | Thiếu lý do định lý hạng và dạng vectơ của nghiệm tổng quát. | Tại sao so sánh hai hạng?; Dạng vectơ của họ nghiệm |
| homogeneous | Thiếu cấu trúc không gian nghiệm và cách dựng hệ nghiệm cơ bản từ ẩn tự do. | Vì sao tổ hợp tuyến tính các nghiệm vẫn là nghiệm?; Dựng hệ nghiệm cơ bản |
| section-3 | Thiếu thuật toán Cramer hoàn chỉnh, kiểm tra nghiệm và giới hạn thực hành. | Trình tự sử dụng Cramer |
| exam-methods | Thiếu phân biệt nhánh có nghiệm duy nhất nhưng không cần giải với nhánh phải tìm họ nghiệm. | Xác định đúng yêu cầu trước khi tính; Vì sao không được giữ nguyên phép khử đã chia cho 0? |
| exam-logic | Thiếu phân biệt họ nối hai nghiệm với toàn bộ tập nghiệm và nghiệm của các vế phải khác nhau. | Một đường nghiệm chưa chắc là toàn bộ nghiệm; Tính tuyến tính khi vế phải thay đổi |

### 4. Mô hình Leontief (I-O)

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| section-1 | Thiếu giả thiết mô hình, mối liên hệ định mức và quy mô, cách khôi phục hệ số từ bảng. | Những giả thiết đứng sau hệ số kỹ thuật; Khôi phục ma trận hệ số |
| io-table | Thiếu sơ đồ đọc bảng đầy đủ và quan hệ tổng nhu cầu cuối với tổng giá trị tăng thêm. | Đọc một bảng cân đối đầy đủ |
| io-flows | Thiếu quy trình lập hệ từ các giao dịch tổng hợp và trường hợp hệ số bằng 0. | Từ một mô tả giao dịch đến phương trình; Trường hợp hệ số bằng 0 |
| section-2 | Thiếu giải thích tác động gián tiếp và cơ sở điều kiện đủ cho nghịch đảo Leontief không âm. | Vì sao chỉ đáp ứng nhu cầu cuối là chưa đủ?; Điều kiện đủ không phải điều kiện cần |
| section-3 | Thiếu phân biệt biến thiên tuyệt đối/tương đối và cách diễn giải tổng cột của nghịch đảo. | Tổng sản lượng gộp tăng bao nhiêu?; Tăng một lượng khác với tăng một tỷ lệ |
| io-technology | Thiếu phân biệt tiết kiệm định mức với giảm giao dịch thực và thứ tự kiểm tra mô hình mới. | Tiết kiệm trên một đơn vị không phải giảm đúng từng ấy tổng giao dịch; Thứ tự xử lý một thay đổi công nghệ |

### 5. Đạo hàm & Hàm ẩn

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| limits-core | Thiếu diễn giải kiểm soát sai số và quy trình chọn phương pháp tính giới hạn. | “Tiến gần” phải kiểm soát được sai số; Một trình tự tính có căn cứ |
| special-limits | Thiếu cách thao tác tương đương và phát hiện triệt tiêu bằng khai triển. | Tương đương là tỷ số tiến tới 1; Chọn biến đổi theo cấu trúc |
| continuity-piecewise | Thiếu công thức kiểm tra đạo hàm một phía và phân biệt đạo hàm nhánh với đạo hàm tại điểm nối. | Kiểm tra tại điểm nối bằng đúng định nghĩa; Hai cấp độ khớp tham số |
| section-1 | Thiếu bản chất tuyến tính hóa và giới hạn của việc suy chiều biến thiên từ đạo hàm tại một điểm. | Đạo hàm là hệ số của phần tuyến tính; Dấu tại một điểm và dấu trên một khoảng |
| derivative-formulas | Thiếu phương pháp chọn quy tắc và đạo hàm logarit cho số mũ biến thiên. | Chọn quy tắc từ cấu trúc ngoài cùng; Khi cả cơ số và số mũ cùng thay đổi; Kiểm tra kết quả |
| section-2 | Thiếu cách phân rã chuỗi phụ thuộc và suy ra đạo hàm bậc hai của hàm hợp. | Ghi biến trung gian để tránh bỏ tầng; Đạo hàm cấp hai cần thêm quy tắc tích |
| section-3 | Thiếu cách tính đạo hàm cấp hai hàm ẩn và tiếp tuyến không phụ thuộc chọn nhánh y(x). | Đạo hàm cấp hai trên một nhánh; Tiếp tuyến của quan hệ ẩn |
| section-4 | Thiếu quy trình chọn điểm chuẩn và phân biệt sai số tuyệt đối/tương đối. | Cách thực hiện một xấp xỉ tuyến tính |
| lhopital | Thiếu thuật toán chuyển lũy thừa vô định và lý do không được suy ngược tiêu chuẩn. | Xử lý lũy thừa vô định từng bước; Kết luận khi phương pháp chưa cho kết quả |
| higher-derivatives | Thiếu công thức lũy thừa tổng quát và lý do xuất hiện hệ số nhị thức Leibniz. | Đạo hàm cấp cao của lũy thừa; Hệ số trong Leibniz đến từ đâu? |
| taylor-maclaurin | Thiếu cách chọn bậc, ghép phần dư và phân biệt khai triển địa phương với chuỗi vô hạn. | Dùng Taylor để tính giới hạn; Dùng Taylor để xấp xỉ |
| second-differential | Thiếu bản chất độ cong và công thức khi biến bên trong cũng phụ thuộc tham số. | Vi phân cấp hai ghi sự thay đổi của độ dốc; Khi $x$ cũng là hàm của biến khác |

### 6. Đại lượng biên & Co giãn

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| section-1 | Thiếu phân biệt biên âm với biên giảm và cách quy đổi đơn vị khi diễn giải. | Biên giảm chưa chắc làm tổng giảm; Viết một nhận xét biên đầy đủ |
| section-3 | Thiếu bản chất đạo hàm logarit, tính bất biến đơn vị và co giãn không đổi. | Co giãn là độ dốc trên thang logarit; Khi co giãn là hằng số trên cả một khoảng |
| section-2 | Thiếu điều kiện định lý giá trị trung bình và trường hợp tuyến tính có phần cố định. | Định lý giá trị trung bình nối khoảng với điểm; Hàm affine làm rõ ba khái niệm |
| implicit-elasticity | Thiếu quan hệ co giãn đảo và quy trình tính có kiểm tra nhánh. | Quy trình tính từ một quan hệ ẩn; Đảo chiều phụ thuộc |
| economic-marginals | Thiếu lý do MR=MC và các ứng viên biên, chi phí cố định, miền giá khả thi. | Vì sao so sánh MR và MC?; Kiểm tra mô hình trước khi tối ưu |
| economic-average | Thiếu suy luận đạo hàm bình quân và cách phân loại giao điểm MC–AC. | Tự suy công thức thay vì nhớ giao điểm; Tác động của chi phí cố định |
| demand-revenue | Thiếu diễn giải cạnh tranh giữa giá và lượng cùng quy trình từ cầu ngược đến MR. | Doanh thu chịu hai tác động ngược chiều; Tính từ cầu ngược mà không nhầm biến |
| consumption-saving | Thiếu phân biệt khuynh hướng biên/bình quân và phụ thuộc biến thu nhập. | Từ thay đổi thu nhập đến phân bổ thêm; Thu nhập nào là biến độc lập? |
| marginal-product-revenue | Thiếu cách thế đúng trạng thái và liên hệ điều kiện thuê đầu vào. | Tính theo chuỗi trạng thái; Vì sao MRP có thể khác giá bán nhân năng suất biên? |

### 7. Hàm nhiều biến & Vi phân

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| section-1 | Thiếu quy trình đạo hàm theo từng lát cắt và phân biệt gradient với tác động theo đường. | Một quy trình tính không bỏ phụ thuộc |
| section-2 | Thiếu ý nghĩa mặt phẳng tiếp xúc, quy trình gia số và kiểm soát tương tác bị bỏ qua. | Mặt phẳng tiếp xúc là mô hình tuyến tính địa phương; Thực hiện một ước lượng |
| partial-elasticity | Thiếu bản chất co giãn logarit riêng và quy trình chuyển phần trăm nhiều biến. | Giải thích trên thang tỷ lệ; Dùng nhất quán phần trăm và tỷ lệ |
| section-3 | Thiếu suy luận logarit, tính thuần nhất và ảnh hưởng chéo giữa hai đầu vào. | Suy công thức từ logarit; Thuần nhất và chia đóng góp biên |
| multivariable-domain | Thiếu phương pháp mô tả miền hình học và sự khác biệt miền hàm với miền đạo hàm. | Từ điều kiện đại số đến hình học miền; Miền hàm khác miền dùng công thức đạo hàm |
| second-partials | Thiếu cách kiểm tra đạo hàm hỗn hợp và diễn giải tương tác. | Thực hiện hai phép đạo hàm có ghi thứ tự; Dấu hỗn hợp mô tả tương tác cục bộ |
| second-total-differential | Thiếu cách triển khai hạng chéo và ý nghĩa dạng toàn phương theo từng hướng. | Vì sao hạng chéo có hệ số 2?; Kiểm tra độ cong theo một hướng |
| cross-demand | Thiếu phân biệt quan hệ cầu chéo với đạo hàm hỗn hợp và quá trình tính nhiều tác động. | Không nhầm hai loại “chéo”; Tính phản ứng khi cả giá và thu nhập thay đổi |
| input-compensation | Thiếu quan hệ chính xác trên đồng lượng, quy ước tỷ lệ thay thế và giới hạn xấp xỉ. | Độ dốc có dấu và tỷ lệ thay thế dương; Giữ sản lượng chính xác với Cobb–Douglas |

### 8. Cực trị một và hai biến

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| one-variable-extrema | Thiếu phân biệt vị trí và giá trị cực trị, quy trình lập bảng dấu đầy đủ. | Vị trí cực trị khác giá trị cực trị; Lập bảng dấu có đủ mốc |
| section-1 | Thiếu quy trình giải đồng thời hệ điểm dừng và phân biệt phương trình với tập ứng viên. | Giải hệ điểm dừng không bỏ nhánh; Điểm dừng và điểm yên ngựa |
| section-2 | Thiếu chứng minh dấu Hessian qua hoàn thành bình phương và thứ tự thực hiện phép thử. | Vì sao hai dấu đủ trong trường hợp không suy biến?; Thứ tự kiểm tra |
| degenerate-extrema | Thiếu phương pháp xử lý thực tế khi định thức bằng 0 và các ví dụ phân biệt kết luận. | Cùng Hessian bằng 0 có thể cho ba kết quả khác nhau; Cách tiếp tục khảo sát |
| section-3 | Thiếu cách chia biên thành bài một biến và phân biệt cực trị đạt được với cận không đạt. | Thu nhỏ bài toán trên từng phần biên; Lập bảng so sánh giá trị |
| higher-order-extrema | Thiếu lý do phần dư không đổi kết luận và phương pháp thay thế khi mọi đạo hàm kiểm tra đều bằng 0. | Vì sao phần dư không đảo dấu hạng đầu?; Khi phép thử không dừng ở cấp hữu hạn |
| convex-global | Thiếu định nghĩa lồi bằng dây cung và lập luận điểm dừng là tối ưu toàn cục. | Định nghĩa lồi nói về cả đoạn nối hai điểm; Vì sao điểm dừng cho toàn cục? |
| monopoly-tax | Thiếu lý do tối ưu lồng nhau, đạo hàm thu thuế và nhánh ngừng sản xuất. | Không đổi mục tiêu giữa hai bước |
| two-market-profit | Thiếu cấu trúc Hessian với chi phí chung và quy trình xét biên từng thị trường. | Chi phí chung tạo liên hệ giữa hai quyết định; Khi ứng viên nội bộ không hợp lệ |

### 9. Nhân tử Lagrange & Hessian biên

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| section-1 | Thiếu quy trình tìm mọi ứng viên và lý do gradient song song không tự chứng minh cực trị. | Trình tự Lagrange đầy đủ |
| section-2 | Thiếu lý do dùng Hessian của Lagrange và kiểm tra bằng tham số hóa ràng buộc. | Độ cong của đường ràng buộc cũng ảnh hưởng mục tiêu; Cách kiểm tra chéo quy tắc dấu |
| section-3 | Thiếu giải thích tỷ lệ biên bằng điều chuyển khả thi và đơn vị của nhân tử. | Vì sao các tỷ lệ biên cần cân bằng?; Đơn vị và ý nghĩa nhạy cảm |
| budget-constraint | Thiếu hình học tập ngân sách và kiểm tra các ứng viên còn dư ngân sách. | Ngân sách tạo một đoạn hay một miền?; Chứng minh ràng buộc hoạt động |
| constraint-substitution | Thiếu kiểm tra miền sau thế biến và điều kiện biến đổi ràng buộc bảo toàn chính quy. | So sánh thế biến với Lagrange; Đổi biểu thức mà giữ tính chính quy |
| utility-budget | Thiếu quy trình kiểm tra nghiệm góc và công thức tổng quát Cobb–Douglas có chứng minh toàn cục. | Hữu dụng Cobb–Douglas và tỷ phần chi tiêu |
| production-budget | Thiếu tỷ lệ đầu vào tổng quát, cách xác định quy mô và chứng minh tối thiểu toàn cục. | Hai bài Cobb–Douglas có cùng tỷ lệ nhưng khác quy mô; Kiểm tra tối thiểu trên toàn đường sản lượng |

### 10. Tích phân & PTVP cấp 1

| Mục | Chỗ cần làm rõ trong bản trước | Phần đã bổ sung |
|---|---|---|
| section-1 | Thiếu tiêu chí chọn kỹ thuật, công thức từng phần có cận và miền của bảng nguyên hàm. | Chọn kỹ thuật từ cấu trúc biểu thức; Khoảng xác định là một phần của công thức |
| ode-model | Thiếu tiêu chí nhận dạng loại phương trình, cách kiểm nghiệm và vai trò độc lập của điều kiện đầu. | Nhận dạng trước khi giải; Ba phép kiểm tra độc lập |
| section-2 | Thiếu quy trình tách biến đầy đủ và phân biệt đẳng thức nghiệm ẩn với việc chọn khoảng nghiệm. | Quy trình tách biến có kiểm soát |
| section-3 | Thiếu kiểm tra dạng tuyến tính, dấu nhân tử và cấu trúc nghiệm riêng cộng nghiệm thuần nhất. | Dấu của hệ số được lấy từ dạng chuẩn; Cấu trúc nghiệm tuyến tính |
| ode-parts | Thiếu công thức truy hồi tổng quát và trường hợp hệ số mũ bằng 0. | Một công thức từng phần dùng lại được; Không để hằng số làm sai cấu trúc nghiệm |
| section-4 | Thiếu phân biệt tốc độ liên tục với tỷ lệ tăng rời rạc và cách đổi mốc thời gian. | Mốc thời gian không nhất thiết là 0; Tỷ lệ tăng liên tục khác phần trăm tăng sau một kỳ |
| section-5 | Thiếu diễn giải cân bằng bình quân/tổng và tác động tham số trong đúng mô hình. | Phân biệt trạng thái dừng bình quân và tăng trưởng tổng; Đọc tác động tham số qua công thức cân bằng |
| bounded-growth | Thiếu thời gian đạt một phần khoảng cách và khác biệt động học với logistic. | Tốc độ phụ thuộc phần còn thiếu; Độ cong của nhánh tăng |
| exchange-adjustment | Thiếu kiểm tra quy ước tỷ giá, mốc đầu và cách chuyển nghiệm logarit về mức. | Quy ước tỷ giá quyết định dấu chênh lệch lạm phát; Từ nghiệm logarit về mức tỷ giá; Kiểm tra độ trễ |
| rational-integration | Thiếu phương pháp đồng nhất hệ số tổng quát và quy trình kiểm tra miền khi ghép logarit. | Phân tích phân thức là một đẳng thức đại số; Ghép logarit không được làm mất dấu nhánh |
| logistic | Thiếu suy nghiệm từ phân thức, giải thích ổn định và phạm vi đường chữ S. | Suy công thức nghiệm thay vì chỉ nhớ mẫu; Vì sao có cân bằng bền và giới hạn sức chứa? |
| ppp-intervention | Thiếu ý nghĩa hai thành phần sai lệch và kiểm tra hội tụ tuyệt đối khi xu hướng mức tăng. | Tách thành phần dài hạn và chuyển tiếp; Sai lệch log về 0 chưa đủ cho hiệu mức về 0 |
| solow-initial-value | Thiếu kiểm tra biến đổi ngược lũy thừa và điều kiện đầu bằng 0 không duy nhất. | Giữ đúng nhánh khi trả về vốn; Kiểm nghiệm cả phương trình lẫn trạng thái đầu |
| linear-fund | Thiếu diễn giải tích lũy từng dòng gửi và phân biệt lãi liên tục với gửi cuối kỳ. | Mỗi khoản gửi có thời gian sinh lãi khác nhau; Đọc dữ kiện đúng loại dòng tiền |

## Nghiệm thu

Kết quả kiểm tra công thức, cấu trúc, hiển thị và cập nhật học liệu được ghi tại `artifacts/study-depth-review-20261128/acceptance.json` sau khi hoàn tất. Việc kiểm tra tự động hỗ trợ phát hiện lỗi; không thay cho đọc lập luận và kiểm tra giả thiết.

Bản sao nguồn trước sửa: `.local-backups/study-source-before-depth-review-20261128-130243.json`; bản sao MongoDB trước sửa: `.local-backups/study-mongo-depth-review-before-2026-11-28T06-09-46-445Z.json`. Các bản sao ở máy, không đưa lên nơi công khai.

## Kết quả cuối

- Đã cập nhật và đọc lại đủ 10 chuyên đề từ MongoDB; giữ mã 91 mục, 287 thẻ và 65 câu hỏi.
- Giữ sửa đổi riêng trong ví dụ của mục Giới hạn đặc biệt.
- Frontend: 115/115; backend học liệu/ghép bản: 11/11; 10122 biểu thức qua KaTeX; build thành công.
- Hiển thị dữ liệu đã xuất bản: 218 lượt, không lỗi tiêu đề/công thức/tràn ngang trang. Máy tính kiểm tra đủ 91 mục ở hai giao diện; điện thoại kiểm tra 18 mục chọn lọc ở hai giao diện.
- Đã xem trực tiếp các ảnh Gauss, hàm ẩn, Hessian biên, Solow và logistic; các công thức/bảng dài trên điện thoại có vùng cuộn ngang riêng.
- Dữ liệu users.json giữ nguyên SHA-256; không dừng hoặc khởi động lại máy chủ của người dùng.
- Frontend mới được build tại máy; chưa triển khai frontend và chưa đẩy Git.

[Ảnh phần đọc chính](../artifacts/study-depth-review-20261128/published-screenshots/index.html) · [Biên bản kiểm tra](../artifacts/study-depth-review-20261128/acceptance.json)
