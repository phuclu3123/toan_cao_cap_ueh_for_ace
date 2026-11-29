const R = String.raw;
export const inputOutputDepth = {
  4: {
    'section-1': {
      gap: 'Thiếu giả thiết mô hình, mối liên hệ định mức và quy mô, cách khôi phục hệ số từ bảng.',
      content: R`### Những giả thiết đứng sau hệ số kỹ thuật
Mô hình cơ bản xem mỗi ngành tạo một nhóm sản phẩm đồng nhất, dùng đầu vào theo tỷ lệ cố định và tăng sản lượng theo cùng tỷ lệ với đầu vào. Vì vậy khi ngành nhận $j$ tăng quy mô, mọi giao dịch trong cột $j$ tăng theo $X_j$ nếu công nghệ không đổi. Mô hình không tự mô tả việc thay thế một loại đầu vào bằng loại khác khi giá thay đổi.

Hệ số $a_{ij}=0$ nói ngành $j$ không cần **trực tiếp** sản phẩm ngành $i$ theo công nghệ đang xét. Vẫn có thể có ảnh hưởng gián tiếp qua ngành thứ ba. Hệ số kỹ thuật không phải tỷ lệ sản phẩm ngành $i$ bán cho $j$ trên tổng đầu ra $X_i$; tỷ lệ đó dùng mẫu khác và trả lời câu hỏi khác.

### Khôi phục ma trận hệ số
Khi biết bảng giao dịch và tổng sản lượng, chia **từng cột** $j$ cho $X_j$. Nếu $X_j=0$, không thể tính tỷ số để suy công nghệ của ngành ấy; giao dịch bằng $0$ chỉ phản ánh không hoạt động trong kỳ. Khi đơn vị đo thay đổi đồng loạt ở cả giao dịch lẫn sản lượng, hệ số giữ nguyên; đổi đơn vị một phía sẽ làm tỷ số sai.`,
    },
    'io-table': {
      gap: 'Thiếu sơ đồ đọc bảng đầy đủ và quan hệ tổng nhu cầu cuối với tổng giá trị tăng thêm.',
      content: R`### Đọc một bảng cân đối đầy đủ
Mỗi dòng có các ô giao dịch trung gian, sau đó là nhu cầu cuối và tổng đầu ra. Mỗi cột có các khoản mua đầu vào trung gian, sau đó là phần đầu vào ngoài hệ/giá trị tăng thêm để khớp tổng giá trị sản lượng ngành nhận. Cần đọc tiêu đề thực tế vì nguồn có thể thêm cột nhập khẩu hoặc gộp các khoản khác nhau.

Trong mô hình giá trị đơn giản cùng một phạm vi ngành, đặt
$$V_j=X_j-\sum_i x_{ij}.$$
Khi đó
$$\sum_i D_i=\sum_i X_i-\sum_{i,j}x_{ij}=\sum_j V_j.$$
Đẳng thức này đúng cho **tổng nền kinh tế** trong bảng cân đối đang xét, không có nghĩa $D_i=V_i$ theo từng ngành. Đây là cách kiểm tra chéo tổng dòng và tổng cột mà không nhầm hai ý nghĩa của chúng.

Khi dữ liệu có làm tròn, ghi sai số hợp lý của phép đối chiếu. Nếu chênh lệch lớn, kiểm tra quy ước cung–nhận, tổng sản lượng gộp và đơn vị trước khi tự sửa một ô để ép tổng bằng nhau.`,
    },
    'io-flows': {
      gap: 'Thiếu quy trình lập hệ từ các giao dịch tổng hợp và trường hợp hệ số bằng 0.',
      content: R`### Từ một mô tả giao dịch đến phương trình
Trước hết xác định tập ngành cung và tập ngành nhận. Viết giao dịch đơn lẻ $x_{ij}=a_{ij}X_j$, rồi mới cộng theo tập được hỏi. Nếu nhiều $X_j$ chưa biết, mỗi thông tin về tổng cung cho một phương trình tuyến tính; ghép đủ dữ kiện rồi giải bằng các phương pháp hệ tuyến tính.

Không phải cứ có một tổng giao dịch là tìm riêng được từng sản lượng. Chẳng hạn $\sum_{j\in J}a_{ij}X_j=C$ là một phương trình chứa nhiều ẩn nếu có nhiều ngành nhận. Tính duy nhất phụ thuộc số ràng buộc độc lập, không chỉ số câu dữ kiện.

### Trường hợp hệ số bằng 0
Nếu $a_{ij}=0$ mà $x_{ij}>0$, dữ liệu mâu thuẫn với mô hình công nghệ cố định. Nếu cả hai cùng bằng $0$, ô ấy không cho thông tin để tính $X_j$: không được thực hiện phép chia $0/0$. Nếu biết hai ô cùng cột, kiểm tra chúng có suy ra cùng $X_j$ hay không trước khi dùng sản lượng ấy ở các giao dịch khác. Cuối cùng đối chiếu mọi phương trình đã dùng để phát hiện dữ liệu thừa nhưng không nhất quán.`,
    },
    'section-2': {
      gap: 'Thiếu giải thích tác động gián tiếp và cơ sở điều kiện đủ cho nghịch đảo Leontief không âm.',
      content: R`### Vì sao chỉ đáp ứng nhu cầu cuối là chưa đủ?
Nếu sản xuất riêng $D$, các ngành lại cần đầu vào trung gian $AD$. Sản xuất thêm $AD$ đòi hỏi $A^2D$, rồi $A^3D$, v.v. Khi tổng mỗi cột của $A\ge0$ nhỏ hơn $1$, đặt $c=\max_j\sum_i a_{ij}<1$. Tổng mỗi cột của $A^k$ không vượt $c^k$, nên từng phần tử của chuỗi sau hội tụ:
$$L=(I-A)^{-1}=I+A+A^2+\cdots.$$
Nhân tổng hữu hạn $I+A+\cdots+A^m$ với $I-A$ cho $I-A^{m+1}$; phần cuối tiến về $0$, nên tổng vô hạn thật sự là nghịch đảo. Mỗi ma trận trong tổng đều không âm, nên $L\ge0$. Hạng $I$ đáp ứng nhu cầu cuối trực tiếp; $A,A^2,\ldots$ ghi các vòng nhu cầu đầu vào. Nếu tổng mỗi dòng nhỏ hơn $1$, lập luận tương tự dùng tổng dòng của $A^k$ cũng cho hội tụ. Đây là lý do nghịch đảo Leontief chứa tác động tổng cộng, còn $A$ chỉ chứa định mức trực tiếp.

### Điều kiện đủ không phải điều kiện cần
Tổng mỗi cột nhỏ hơn $1$ là tiêu chuẩn thuận tiện trong mô hình giá trị cơ bản, không phải cách duy nhất bảo đảm mô hình hoạt động. Nếu không thỏa tiêu chuẩn này, không kết luận ngay $I-A$ suy biến; vẫn cần kiểm tra điều kiện của bài và nghiệm cụ thể.

Khi giải một vế phải, có thể khử trực tiếp $(I-A)X=D$ thay vì lập cả nghịch đảo. Sau khi giải, kiểm tra $X-AX=D$ và tính không âm; một nghiệm đại số âm báo rằng không thể diễn giải nó là sản lượng của mô hình đang giả định.`,
    },
    'section-3': {
      gap: 'Thiếu phân biệt biến thiên tuyệt đối/tương đối và cách diễn giải tổng cột của nghịch đảo.',
      content: R`### Tổng sản lượng gộp tăng bao nhiêu?
Khi chỉ nhu cầu cuối ngành $j$ tăng $d$, tổng thay đổi sản lượng gộp là
$$\sum_i\Delta X_i=d\sum_i l_{ij}.$$
Tổng cột $j$ của $L$ đo tổng đáp ứng sản lượng trên toàn bộ các ngành cho một đơn vị nhu cầu cuối ở ngành ấy. Đây là sản lượng **gộp**, chứa các vòng giao dịch trung gian; không đồng nhất nó với giá trị tăng thêm hoặc thu nhập ròng.

### Tăng một lượng khác với tăng một tỷ lệ
Nếu $D_j$ tăng $s\%$, phải đổi sang lượng $\Delta D_j=(s/100)D_j$ tại trạng thái gốc rồi mới nhân $L$. Muốn tính phần trăm thay đổi của sản lượng ngành $i$, dùng $100\Delta X_i/X_i$ khi $X_i>0$. Không lấy trực tiếp phần trăm của nhu cầu làm vectơ có đơn vị tiền.

Với $L\ge0$ và $\Delta D\ge0$, suy ra $\Delta X\ge0$. Nếu biến động nhu cầu có cả dấu dương lẫn âm, dấu của mỗi thành phần sản lượng phải tính từ tổng tác động. Trạng thái mới còn cần $D'\ge0$ và $X'\ge0$ trong phạm vi mô hình kinh tế, dù phép trừ hai hệ vẫn đúng về đại số.`,
    },
    'io-technology': {
      gap: 'Thiếu phân biệt tiết kiệm định mức với giảm giao dịch thực và thứ tự kiểm tra mô hình mới.',
      content: R`### Tiết kiệm trên một đơn vị không phải giảm đúng từng ấy tổng giao dịch
Giao dịch mới là $x'_{ij}=a'_{ij}X'_j$. Vì $X'_j$ cũng điều chỉnh, nói hệ số giảm tỷ lệ $s$ không có nghĩa giao dịch thực chắc chắn bằng $(1-s)x_{ij}$. Đẳng thức đó chỉ đúng nếu sản lượng ngành nhận được giữ nguyên. Mô hình cân đối thường cho sản lượng thay đổi đồng thời.

### Thứ tự xử lý một thay đổi công nghệ
1. Viết lại câu thay đổi bằng chỉ số cung $i$ và nhận $j$.
2. Phân biệt giảm **tỷ lệ so với mức cũ** với giảm một số điểm tuyệt đối của hệ số; lập $A'$ và kiểm tra các hệ số không âm.
3. Ghi rõ những thành phần $D'$ nào giữ nguyên, thành phần nào thay đổi.
4. Kiểm tra $I-A'$ rồi giải $(I-A')X'=D'$.
5. Tính lại giao dịch bằng $a'_{ij}X'_j$, kiểm tra cân đối mới và sau đó mới so với trạng thái cũ.

Đẳng thức biến thiên dùng nghịch đảo mới là chính xác. Nếu dùng nghịch đảo cũ để ước lượng khi $A$ thay đổi, phải ghi đó là xấp xỉ bậc nhất, không thay nó cho lời giải chính xác của hệ mới.`,
    },
  },
};
