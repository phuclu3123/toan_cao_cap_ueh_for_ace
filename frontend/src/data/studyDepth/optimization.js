const R = String.raw;
export const optimizationDepth = {
  8: {
    'one-variable-extrema': {
      gap: 'Thiếu phân biệt vị trí và giá trị cực trị, quy trình lập bảng dấu đầy đủ.',
      content: R`### Vị trí cực trị khác giá trị cực trị
$x_0$ là vị trí/điểm đạt cực trị trên trục đầu vào; $f(x_0)$ là giá trị cực trị của đầu ra. Khi bài hỏi giá trị lớn nhất, sau khi tìm $x_0$ vẫn cần tính $f(x_0)$ và chứng minh không có điểm khác cho giá trị lớn hơn trong miền.

### Lập bảng dấu có đủ mốc
Ghi miền xác định, tìm nghiệm $f'=0$, các điểm thuộc miền mà $f'$ không tồn tại, và những điểm bị loại làm miền tách thành các khoảng. Xét dấu $f'$ trên **từng khoảng**, rồi xét chuyển dấu ở các mốc thuộc miền. Điểm bị loại không phải cực trị dù dấu đạo hàm đổi khi đi qua nó.

Đầu mút của một đoạn chỉ có các hướng đi vào miền; nếu tìm tối ưu trên đoạn thì luôn đánh giá đầu mút, không yêu cầu đạo hàm tại đó bằng $0$. Khi hàm hằng trên một khoảng, mọi điểm có thể là cực trị không nghiêm ngặt theo định nghĩa, nên quy tắc dấu nghiêm ngặt cần được đọc đúng phạm vi. Một điểm dừng đơn lẻ với đạo hàm không đổi dấu không phải tự động cực trị.`,
    },
    'section-1': {
      gap: 'Thiếu quy trình giải đồng thời hệ điểm dừng và phân biệt phương trình với tập ứng viên.',
      content: R`### Giải hệ điểm dừng không bỏ nhánh
Tính hai đạo hàm riêng dưới dạng hàm, lập hệ và giữ mọi nhánh khi phân tích nhân tử. Nếu $f_x=u(x,y)v(x,y)=0$, phải xét $u=0$ **hoặc** $v=0$, mỗi nhánh đều kết hợp tiếp với $f_y=0$. Chia cho $u$ trước khi kiểm tra $u=0$ có thể làm mất cả một điểm hoặc một đường điểm dừng.

Sau khi tìm nghiệm, thay vào cả hai phương trình đạo hàm và kiểm tra miền. Nếu tập nghiệm là một đường, không ép chọn một điểm đại diện rồi dùng kết quả ấy cho mọi điểm trên đường; tính chất cực trị có thể cần khảo sát theo từng vị trí.

### Điểm dừng và điểm yên ngựa
Một điểm yên ngựa có gradient bằng $0$ nhưng tồn tại các điểm gần nó làm hàm lớn hơn và các điểm khác làm hàm nhỏ hơn. Nó dừng theo các tác động bậc nhất nhưng không tối ưu. Vì vậy giai đoạn tìm ứng viên và giai đoạn phân loại phải tách rõ, kể cả khi hệ điểm dừng chỉ có một nghiệm duy nhất.`,
    },
    'section-2': {
      gap: 'Thiếu chứng minh dấu Hessian qua hoàn thành bình phương và thứ tự thực hiện phép thử.',
      content: R`### Vì sao hai dấu đủ trong trường hợp không suy biến?
Viết $a=f_{xx}$, $b=f_{xy}$, $c=f_{yy}$ tại điểm dừng. Dạng toàn phương là
$$q(u,v)=au^2+2buv+cv^2.$$
Nếu $a\ne0$, hoàn thành bình phương:
$$q(u,v)=a\left(u+\frac ba v\right)^2+\frac{ac-b^2}{a}v^2.$$
Khi $D=ac-b^2>0$, hai hệ số cùng dấu với $a$, nên $q$ xác định dương hoặc âm. Khi $D<0$, dạng toàn phương có cả hai dấu; với $a=0$ và $D<0$, hạng chéo khác $0$ cũng cho các hướng trái dấu.

### Thứ tự kiểm tra
Kiểm tra điểm dừng và giả thiết $C^2$, tính đủ ba đạo hàm, thế đúng điểm, tính $D$, rồi mới phân loại. Đừng đọc dấu của biểu thức đạo hàm còn chứa biến như thể nó đã là giá trị tại ứng viên. Nếu có nhiều ứng viên, lập một hàng riêng cho mỗi điểm. Phép thử chỉ cho cực trị địa phương nghiêm ngặt khi dấu xác định; muốn toàn cục phải có lập luận thêm.`,
    },
    'degenerate-extrema': {
      gap: 'Thiếu phương pháp xử lý thực tế khi định thức bằng 0 và các ví dụ phân biệt kết luận.',
      content: R`### Cùng Hessian bằng 0 có thể cho ba kết quả khác nhau
Tại gốc, các hàm tổng quát theo cấu trúc $x^4+y^4$, $-x^4-y^4$ và $x^4-y^4$ đều có Hessian bằng $0$. Hàm thứ nhất không âm và chỉ bằng $0$ ở gốc, nên cực tiểu nghiêm ngặt; hàm thứ hai cho cực đại; hàm thứ ba đổi dấu giữa hai trục, nên yên ngựa. Đây là các phản ví dụ lý thuyết cho việc gán một kết luận duy nhất từ $D=0$.

### Cách tiếp tục khảo sát
Viết hiệu so với giá trị tại ứng viên, thử hoàn thành bình phương hoặc tách thành các hạng có dấu xác định. Nếu tìm được hạng đầu khác $0$ là một đa thức thuần nhất xác định dương/âm và kiểm soát được phần dư, có thể dùng nó để kết luận. Nếu hạng đầu cũng suy biến theo một số hướng, phải khảo sát tiếp những hướng ấy.

Hai đường cho dấu trái nhau đủ chứng minh không có cực trị. Nhiều đường đều cho cùng dấu vẫn chưa đủ chứng minh có cực trị, vì các đường khác, kể cả đường cong, chưa được bao quát.`,
    },
    'section-3': {
      gap: 'Thiếu cách chia biên thành bài một biến và phân biệt cực trị đạt được với cận không đạt.',
      content: R`### Thu nhỏ bài toán trên từng phần biên
Với miền đa giác, xét từng cạnh bằng cách thế phương trình cạnh vào $f$, xác định đúng đoạn tham số rồi tìm điểm dừng một biến và hai đầu mút. Với biên cong, dùng tham số hóa hoặc Lagrange trên phần trơn; các góc, điểm nối và điểm suy biến cần xét riêng. Danh sách cuối phải gồm mọi phần trong, biên và điểm đặc biệt có thể chứa tối ưu.

### Lập bảng so sánh giá trị
Sau khi có ứng viên hợp lệ, tính $f$ tại từng ứng viên. Định thức Hessian dùng để phân loại địa phương, không đo điểm nào có giá trị lớn hơn. Khi định lý tồn tại bảo đảm đạt min/max và danh sách ứng viên đã đầy đủ, bảng giá trị cho kết luận toàn cục.

Trên miền mở, một giá trị có thể tiến gần tùy ý nhưng không đạt tại điểm nào. Khi đó nói supremum/infimum hoặc cận trên/cận dưới đúng, không viết “giá trị lớn nhất/nhỏ nhất” nếu chưa có điểm đạt. Trên miền không bị chặn, khảo sát vô cực cần bao quát các hướng thoát, không chỉ cho lần lượt từng biến ra vô hạn khi giữ biến khác cố định.`,
    },
    'higher-order-extrema': {
      gap: 'Thiếu lý do phần dư không đổi kết luận và phương pháp thay thế khi mọi đạo hàm kiểm tra đều bằng 0.',
      content: R`### Vì sao phần dư không đảo dấu hạng đầu?
Với $a=f^{(n)}(x_0)/n!\ne0$, hiệu là $h^n(a+o(1))$. Khi $h$ đủ nhỏ, $a+o(1)$ giữ dấu của $a$. Do đó tính chẵn/lẻ của $n$ quyết định dấu hiệu ở hai phía. Lập luận này cần một khai triển Taylor hợp lệ quanh điểm và thật sự chọn **cấp đầu tiên** khác $0$.

Nếu $n$ lẻ, hiệu đổi dấu qua điểm; nếu $n$ chẵn, hiệu cùng dấu và khác $0$ với $h\ne0$ đủ nhỏ, cho cực trị nghiêm ngặt. Đạo hàm cấp hai bằng $0$ vì thế chỉ là lý do cần đọc tiếp bậc cao, không phải một kết luận phủ nhận cực trị.

### Khi phép thử không dừng ở cấp hữu hạn
Nếu chưa tìm được một đạo hàm khác $0$, quay lại xét $f(x)-f(x_0)$ hoặc dấu $f'$ quanh điểm. Một hàm có thể rất phẳng tại điểm nhưng vẫn đạt cực tiểu nghiêm ngặt. Không nên viết vô hạn phép đạo hàm dựa trên hy vọng luôn sẽ có một cấp khác $0$.`,
    },
    'convex-global': {
      gap: 'Thiếu định nghĩa lồi bằng dây cung và lập luận điểm dừng là tối ưu toàn cục.',
      content: R`### Định nghĩa lồi nói về cả đoạn nối hai điểm
Trên miền lồi, $f$ lồi khi với mọi $x,y$ trong miền và $0\le t\le1$:
$$f((1-t)x+ty)\le(1-t)f(x)+tf(y).$$
Hàm lõm đảo chiều bất đẳng thức. Miền phải chứa đoạn nối hai điểm; nếu miền tách rời, một kết luận độ cong trên từng phần không tự so sánh được giá trị giữa các phần.

### Vì sao điểm dừng cho toàn cục?
Với hàm lồi khả vi trên miền lồi mở, mặt phẳng tiếp xúc đỡ đồ thị từ dưới:
$$f(y)\ge f(x)+\nabla f(x)\cdot(y-x).$$
Nếu $\nabla f(x_*)=0$, suy ra $f(y)\ge f(x_*)$ với mọi $y$ trong miền. Với hàm lõm, dấu đảo lại và cho cực đại. Tính lồi chặt/lõm chặt bảo đảm tính duy nhất **nếu tối ưu tồn tại**, không tự tạo điểm đạt tối ưu trên miền mở.

Hessian xác định tại mọi điểm là một điều kiện đủ thuận tiện cho tính chặt. Hessian nửa xác định tại mọi điểm cho tính lồi/lõm, nhưng có thể có cả một tập điểm tối ưu. Đừng suy tính duy nhất từ riêng một điều kiện nửa xác định.`,
    },
    'monopoly-tax': {
      gap: 'Thiếu lý do tối ưu lồng nhau, đạo hàm thu thuế và nhánh ngừng sản xuất.',
      content: R`### Không đổi mục tiêu giữa hai bước
Với thuế $t$ cho trước, doanh nghiệp chọn $q$ để tối đa hóa lợi nhuận. Sau đó cơ quan thuế coi $q^*(t)$ là phản ứng của doanh nghiệp và tối đa hóa $T(t)=tq^*(t)$. Đạo hàm khi phản ứng trơn là
$$T'(t)=q^*(t)+t\frac{dq^*}{dt}.$$
Hạng thứ hai ghi tác động của thuế lên lượng bán. Giữ $q$ cố định rồi kết luận thu thuế luôn tăng theo $t$ đã bỏ mất phản ứng này.

Trong nhánh $0<t<a-d$, phản ứng tuyến tính cho
$$T(t)=\frac{(a-d)t-t^2}{2(b+c)},\qquad
T''(t)=-\frac1{b+c}<0.$$
Vì vậy điểm dừng là cực đại duy nhất trên nhánh; so sánh với $T(0)=T(a-d)=0$ và nhánh $t\ge a-d$ hoàn tất kết luận trên $t\ge0$.

Nếu thêm điều kiện khả thi, miễn giảm thuế hoặc lựa chọn rút lui khác, hàm phản ứng có thể đổi nhánh. Phải xác định lại hàm ấy trước khi đạo hàm mục tiêu thuế; không giữ công thức nội bộ qua một ngưỡng mà hành vi tối ưu đã thay đổi.`,
    },
    'two-market-profit': {
      gap: 'Thiếu cấu trúc Hessian với chi phí chung và quy trình xét biên từng thị trường.',
      content: R`### Chi phí chung tạo liên hệ giữa hai quyết định
Đặt $q=q_1+q_2$ và $R_i(q_i)=q_ip_i(q_i)$. Khi đó
$$\pi_{11}=R_1''-C''(q),\quad
\pi_{22}=R_2''-C''(q),\quad
\pi_{12}=-C''(q).$$
Dù hai hàm doanh thu tách riêng, sản xuất cho thị trường này vẫn có thể làm đổi chi phí biên của thị trường kia qua tổng sản lượng. Bỏ hạng chéo sẽ phân loại Hessian sai.

Nếu mỗi $R_i$ lõm và $C$ lồi, tổng lợi nhuận lõm trên miền lồi phù hợp; khi ấy một điểm dừng nội bộ khả thi là cực đại toàn cục. Nếu không có giả thiết độ cong toàn miền, phải dùng phép thử địa phương rồi khảo sát thêm.

### Khi ứng viên nội bộ không hợp lệ
Xét biên $q_1=0$ bằng hàm $R_2(q_2)-C(q_2)$ và biên $q_2=0$ tương tự; kiểm tra cả gốc và các biên công suất/giá khác. So sánh các phương án hợp lệ. Việc giải hệ cho một lượng âm thường báo tối ưu có thể nằm ở biên, không cho phép sửa lượng âm thành $0$ mà giữ nguyên lượng còn lại chưa tối ưu lại.`,
    },
  },
  9: {
    'section-1': {
      gap: 'Thiếu quy trình tìm mọi ứng viên và lý do gradient song song không tự chứng minh cực trị.',
      content: R`### Trình tự Lagrange đầy đủ
1. Ghi mục tiêu, ràng buộc và miền của các biến; kiểm tra có điểm khả thi.
2. Xác định những điểm có $\nabla g=0$ để khảo sát riêng.
3. Lập $L=f+\lambda(c-g)$ và giải đồng thời ba phương trình, giữ mọi nhánh trước khi chia.
4. Loại nghiệm không thuộc miền hoặc không thỏa ràng buộc gốc.
5. Phân loại ứng viên bằng thế biến, Hessian biên hoặc một bất đẳng thức; nếu cần toàn cục, xét cả phần tập khả thi còn lại và các biên.

Gradient song song có nghĩa tác động bậc nhất của mục tiêu theo tiếp tuyến bằng $0$. Một hàm vẫn có thể tăng theo một phía của đường khả thi và giảm theo phía kia ở bậc cao hơn. Vì vậy nghiệm của hệ Lagrange là ứng viên dừng, không tự mang nhãn cực đại/cực tiểu.

Nhân tử $\lambda$ có thể bằng $0$. Trường hợp đó chỉ cho $\nabla f=0$ tại điểm khả thi; không được chia cho $\lambda$ rồi bỏ qua nhánh ấy nếu mô hình chưa bảo đảm nó khác $0$.`,
    },
    'section-2': {
      gap: 'Thiếu lý do dùng Hessian của Lagrange và kiểm tra bằng tham số hóa ràng buộc.',
      content: R`### Độ cong của đường ràng buộc cũng ảnh hưởng mục tiêu
Lấy một đường khả thi $r(s)=(x(s),y(s))$ qua ứng viên. Vì $g(r(s))=c$,
$$r'^TH_gr'+\nabla g\cdot r''=0.$$
Mặt khác, đạo hàm cấp hai của mục tiêu dọc đường là $r'^TH_fr'+\nabla f\cdot r''$. Tại ứng viên $\nabla f=\lambda\nabla g$, thay quan hệ trên vào được
$$\frac{d^2}{ds^2}f(r(s))=r'^T(H_f-\lambda H_g)r'=r'^TH_Lr'.$$
Đó là lý do phải dùng $H_L$, không chỉ $H_f$. Khi $g$ tuyến tính thì $H_g=0$, hai khối mới trùng nhau.

### Cách kiểm tra chéo quy tắc dấu
Nếu giải được $y=y(x)$ với $g_y\ne0$, đặt $F(x)=f(x,y(x))$. Ở ứng viên:
$$F''(x_0)=\frac{t^TH_Lt}{g_y^2},\qquad t=(g_y,-g_x)^T.$$
Mẫu dương, nên dấu $F''$ ngược dấu định thức Hessian biên. Dạng một biến cho cùng kết luận min/max. Nếu định thức bằng $0$, cả hai phép thử bậc hai đều chưa đủ; tiếp tục bằng dấu hàm trên đường khả thi.`,
    },
    'section-3': {
      gap: 'Thiếu giải thích tỷ lệ biên bằng điều chuyển khả thi và đơn vị của nhân tử.',
      content: R`### Vì sao các tỷ lệ biên cần cân bằng?
Nếu $g_x,g_y\ne0$, một điều chuyển nhỏ giữ ràng buộc có $dy=-(g_x/g_y)dx$. Khi đó
$$df=\left(f_x-f_y\frac{g_x}{g_y}\right)dx.$$
Nếu hệ số khác $0$ và cả hai chiều điều chuyển còn khả thi, có thể chọn chiều làm mục tiêu tăng hoặc giảm. Tại ứng viên nội bộ, hệ số phải bằng $0$, tương đương $f_x/g_x=f_y/g_y$. Đây là điều kiện dừng theo hướng khả thi, không chỉ một mẹo chia hai phương trình.

### Đơn vị và ý nghĩa nhạy cảm
Theo quy ước $L=f+\lambda(c-g)$, $\lambda$ có đơn vị của mục tiêu chia đơn vị mức ràng buộc. Nếu nghiệm tối ưu thay đổi khả vi theo $c$, lấy đạo hàm $g(x(c),y(c))=c$ và dùng $\nabla f=\lambda\nabla g$ cho
$$\frac{d}{dc}f(x(c),y(c))=\lambda.$$
Diễn giải này cần một nhánh tối ưu trơn; tại điểm đổi nhánh hoặc tối ưu không duy nhất phải thận trọng. Đổi dấu cách viết nhân tử cũng đổi dấu ký hiệu tương ứng, nên không đọc ý nghĩa kinh tế trước khi kiểm tra quy ước.`,
    },
    'budget-constraint': {
      gap: 'Thiếu hình học tập ngân sách và kiểm tra các ứng viên còn dư ngân sách.',
      content: R`### Ngân sách tạo một đoạn hay một miền?
Với $x,y\ge0$, giá dương và ngân sách $B>0$, điều kiện $p_xx+p_yy=B$ tạo đoạn nối hai điểm $(B/p_x,0)$ và $(0,B/p_y)$. Điều kiện $p_xx+p_yy\le B$ tạo cả tam giác phía dưới đoạn ấy. Nghiệm trên một tập nhỏ hơn không tự là nghiệm của tập lớn hơn.

### Chứng minh ràng buộc hoạt động
Nếu mục tiêu tăng nghiêm ngặt theo ít nhất một hàng có thể tăng ở mọi điểm còn dư ngân sách, điểm ấy không tối ưu: dùng một phần dư để tăng hàng đó sẽ cải thiện mục tiêu. Chỉ sau lập luận này mới được thu bài tối đa với ngân sách tối đa về đường dùng hết ngân sách.

Nếu không có tính tăng phù hợp, tìm cả điểm dừng tự do trong miền ngân sách, các ứng viên trên đường ngân sách, hai trục và các giao điểm. Chẳng hạn hàm lợi nhuận có thể đạt đỉnh trước khi dùng hết mức chi cho phép. Một ràng buộc không hoạt động không được ép thêm phương trình bằng chỉ vì nguồn dùng Lagrange cho một bài khác.`,
    },
    'constraint-substitution': {
      gap: 'Thiếu kiểm tra miền sau thế biến và điều kiện biến đổi ràng buộc bảo toàn chính quy.',
      content: R`### So sánh thế biến với Lagrange
Nếu $g_y\ne0$, trên nhánh $y=y(x)$ có $y'=-g_x/g_y$. Đạo hàm mục tiêu sau thế là
$$F'=f_x+f_y y'=\frac{f_xg_y-f_yg_x}{g_y}.$$
Điều kiện $F'=0$ đúng bằng điều kiện gradient song song khi phép chia hợp lệ. Vì vậy hai phương pháp khớp nhau trên nhánh chính quy; thế biến thường giúp thấy ngay miền và tính toàn cục.

### Đổi biểu thức mà giữ tính chính quy
Đặt $h=g-c$. Thay $h=0$ bằng $\phi(h)=0$ chỉ giữ cùng tập nghiệm gần mức $0$ nếu $\phi$ không tạo thêm nghiệm ở vùng xét. Để còn giữ gradient khác $0$, cần thêm $\phi'(0)\ne0$, vì $\nabla(\phi(h))=\phi'(h)\nabla h$. Đảo dấu hoặc nhân với một hằng khác $0$ đáp ứng yêu cầu; bình phương thì không.

Nếu thế bằng $y=\pm\sqrt{r(x)}$, phải xét đủ hai nhánh phù hợp miền và các điểm $r(x)=0$ có thể là chỗ nối nhánh. Một phép chia để giải ràng buộc cũng có thể loại mất điểm khả thi; ghi lại để khảo sát riêng.`,
    },
    'utility-budget': {
      gap: 'Thiếu quy trình kiểm tra nghiệm góc và công thức tổng quát Cobb–Douglas có chứng minh toàn cục.',
      content: R`### Hữu dụng Cobb–Douglas và tỷ phần chi tiêu
Với $U=Ax^\alpha y^\beta$, $A,\alpha,\beta>0$ và $x,y>0$, điều kiện nội bộ cho
$$\frac{\alpha U}{p_xx}=\frac{\beta U}{p_yy},\qquad
p_xx:p_yy=\alpha:\beta.$$
Kết hợp ngân sách dùng hết:
$$x_* =\frac{\alpha}{\alpha+\beta}\frac{B}{p_x},\qquad
y_* =\frac{\beta}{\alpha+\beta}\frac{B}{p_y}.$$
Các tỷ phần thuộc **chi tiêu**, không phải trực tiếp tỷ lệ số lượng hàng nếu hai giá khác nhau.

Để chứng minh toàn cục trong miền dương, tối đa $\ln U=\ln A+\alpha\ln x+\beta\ln y$, một hàm lõm chặt. Logarit tăng nghiêm ngặt nên giữ nghiệm tối ưu của $U$. Nếu mở rộng hàm liên tục lên các trục với số mũ dương, hữu dụng ở hai đầu đoạn ngân sách bằng $0$, thấp hơn nghiệm dương. Không cần khẳng định Hessian của chính $U$ luôn âm xác định với mọi cặp số mũ dương.

Với một hàm hữu dụng khác, phải kiểm tra lại các đầu mút và độ cong; công thức tỷ phần trên thuộc cấu trúc Cobb–Douglas, không phải công thức cho mọi bài ngân sách.`,
    },
    'production-budget': {
      gap: 'Thiếu tỷ lệ đầu vào tổng quát, cách xác định quy mô và chứng minh tối thiểu toàn cục.',
      content: R`### Hai bài Cobb–Douglas có cùng tỷ lệ nhưng khác quy mô
Với $Q=AK^\alpha L^\beta$, các hệ số và đầu vào dương, điều kiện nội bộ cho
$$\frac{Q_L}{Q_K}=\frac{\beta K}{\alpha L}=\frac wr,
\qquad K=\frac{\alpha w}{\beta r}L.$$
Ở bài tối đa sản lượng theo ngân sách $B$, tỷ phần chi phí là
$$rK=\frac{\alpha}{\alpha+\beta}B,\qquad
wL=\frac{\beta}{\alpha+\beta}B.$$
Ở bài tối thiểu chi phí theo $Q_0$, thay tỷ lệ $K/L$ vào $AK^\alpha L^\beta=Q_0$ để tìm quy mô; không dùng $B$ chưa được cho làm dữ kiện.

### Kiểm tra tối thiểu trên toàn đường sản lượng
Từ $Q=Q_0>0$, thế
$$K=\left(\frac{Q_0}{A}\right)^{1/\alpha}L^{-\beta/\alpha},\qquad L>0.$$
Chi phí trở thành $C(L)=wL+r(Q_0/A)^{1/\alpha}L^{-\beta/\alpha}$. Đạo hàm cấp hai dương và chi phí tiến tới vô cực ở cả $L\to0^+$ và $L\to\infty$. Vì thế điểm dừng là cực tiểu toàn cục duy nhất. Lập luận này dùng đúng dạng sản xuất và giá dương; bài có công suất, đầu vào cố định hoặc công nghệ khác phải xét lại miền và biên.`,
    },
  },
};
