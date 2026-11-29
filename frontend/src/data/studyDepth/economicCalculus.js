const R = String.raw;
export const economicCalculusDepth = {
  6: {
    'section-1': {
      gap: 'Thiếu phân biệt biên âm với biên giảm và cách quy đổi đơn vị khi diễn giải.',
      content: R`### Biên giảm chưa chắc làm tổng giảm
$f'(x)>0$ cho biết đầu ra tăng theo đầu vào; $f''(x)<0$ cho biết tốc độ tăng ấy đang giảm. Hai dấu này có thể đồng thời đúng: tổng vẫn tăng nhưng tăng chậm dần. Muốn nói tổng giảm, phải xét $f'<0$, không chỉ $f''<0$.

### Viết một nhận xét biên đầy đủ
Nêu trạng thái đang xét, biến thay đổi, các yếu tố được giữ nguyên, đơn vị và mức thay đổi xấp xỉ. Nếu đầu vào đo bằng trăm đơn vị, tăng một đơn vị trên trục là tăng một trăm đơn vị thực. Nếu đầu ra đo bằng triệu đồng, kết quả $dy$ cũng là triệu đồng. Không thay đơn vị trong lời giải thích mà giữ nguyên con số đạo hàm.

Khi biết cả hàm, mức thay đổi hữu hạn chính xác là $f(x+h)-f(x)$. Giá trị biên chỉ dùng trạng thái gốc để ước lượng mức ấy. Nếu bước lớn hoặc độ cong lớn, nên tính trực tiếp hoặc dùng thêm thông tin về phần dư trước khi diễn giải con số như một dự báo.`,
    },
    'section-3': {
      gap: 'Thiếu bản chất đạo hàm logarit, tính bất biến đơn vị và co giãn không đổi.',
      content: R`### Co giãn là độ dốc trên thang logarit
Với $x,y>0$:
$$\varepsilon_{y,x}=\frac{d\ln y}{d\ln x}.$$
Do $d\ln y=dy/y$ và $d\ln x=dx/x$, co giãn so sánh hai thay đổi tương đối thay vì hai đơn vị tuyệt đối. Nếu đổi đơn vị $\widetilde x=ax$, $\widetilde y=by$ với $a,b>0$, đạo hàm mới nhận hệ số $b/a$, còn tỷ số mức nhận hệ số $a/b$, nên co giãn giữ nguyên.

### Khi co giãn là hằng số trên cả một khoảng
Nếu $\varepsilon_{y,x}=k$ với mọi $x$ trên khoảng dương, giải $dy/y=k\,dx/x$ cho $y=Cx^k$ với $C>0$. Khi đó quan hệ hữu hạn chính xác là $y_2/y_1=(x_2/x_1)^k$. Đẳng thức co giãn bằng $k$ tại **một điểm** không đủ suy ra dạng hàm này trên cả khoảng.

Nếu thay đổi đầu vào $s\%$ nhỏ, thay vào bằng $\Delta x/x=s/100$; đầu ra có tỷ lệ xấp xỉ $k s/100$, tức khoảng $ks\%$. Không nhân thêm $100$ hai lần.`,
    },
    'section-2': {
      gap: 'Thiếu điều kiện định lý giá trị trung bình và trường hợp tuyến tính có phần cố định.',
      content: R`### Định lý giá trị trung bình nối khoảng với điểm
Nếu $f$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $a<b$, tồn tại $c\in(a,b)$ sao cho
$$f(b)-f(a)=f'(c)(b-a).$$
Định lý bảo đảm **có** một tốc độ tức thời bằng tốc độ trung bình, không chỉ ra sẵn $c$ và không nói tốc độ ở mọi điểm đều bằng tốc độ ấy. Nếu hàm có bước nhảy hoặc điểm không khả vi ở trong đoạn, không áp định lý mà bỏ qua giả thiết.

### Hàm affine làm rõ ba khái niệm
Với $f(x)=ax+b$, tốc độ trung bình trên mọi khoảng và tốc độ biên ở mọi điểm đều bằng $a$. Nhưng bình quân là $f(x)/x=a+b/x$ khi $x\ne0$, chỉ bằng $a$ nếu $b=0$. Phần cố định $b$ không làm đổi tốc độ, nhưng làm đổi tổng trên mỗi đơn vị. Đây cũng là nguyên nhân chi phí cố định ảnh hưởng chi phí bình quân mà không ảnh hưởng trực tiếp chi phí biên.`,
    },
    'implicit-elasticity': {
      gap: 'Thiếu quan hệ co giãn đảo và quy trình tính có kiểm tra nhánh.',
      content: R`### Quy trình tính từ một quan hệ ẩn
1. Kiểm tra điểm thuộc $g(x,y)=0$ và thuộc miền kinh tế.
2. Tính $g_x,g_y$ bằng cách giữ biến còn lại cố định.
3. Kiểm tra $g_y\ne0$ rồi tính độ dốc $y'=-g_x/g_y$.
4. Nhân với $x/y$ tại cùng điểm, ghi rõ quy ước co giãn có dấu.
5. Nếu diễn giải một bước thay đổi, nhân thêm tỷ lệ thay đổi của đầu vào.

### Đảo chiều phụ thuộc
Nếu còn có $g_x\ne0$, hai nhánh đảo cục bộ đều khả vi và
$$\varepsilon_{x,y}=\frac{y}{x}\frac{dx}{dy},\qquad
\varepsilon_{y,x}\varepsilon_{x,y}=1.$$
Phép đảo cần các độ dốc khác $0$ và các mức khác $0$. Không suy rằng một co giãn bằng $0$ thì co giãn đảo là một số hữu hạn. Đối với cầu ngược, đây chính là lý do phải đảo **đạo hàm** trước rồi mới chuẩn hóa bằng tỷ số giá và lượng.`,
    },
    'economic-marginals': {
      gap: 'Thiếu lý do MR=MC và các ứng viên biên, chi phí cố định, miền giá khả thi.',
      content: R`### Vì sao so sánh MR và MC?
Khi $MR>MC$, tăng sản lượng một bước nhỏ làm doanh thu tăng nhiều hơn chi phí, nên lợi nhuận tăng ở bậc nhất. Khi $MR<MC$, chiều tác động đảo lại. Một cực đại nội bộ được xác nhận nếu $MR-MC$ đổi dấu từ dương sang âm, hoặc nếu lợi nhuận lõm trên toàn miền và điểm dừng khả thi.

### Kiểm tra mô hình trước khi tối ưu
Miền sản lượng có thể phải thỏa $q\ge0$, giới hạn công suất và $p(q)\ge0$. Tìm điểm dừng trên một miền rộng hơn rồi giữ một nghiệm làm giá âm không cho một phương án kinh tế hợp lệ. Nếu miền là đoạn kín, so sánh lợi nhuận tại các ứng viên nội bộ và hai đầu mút.

Chi phí cố định đã phát sinh không đổi điều kiện biên, nhưng vẫn ảnh hưởng **mức** lợi nhuận. Quyết định có sản xuất hay đóng cửa còn phụ thuộc chi phí nào tránh được khi ngừng hoạt động; không suy ra quyết định ấy chỉ từ $MR=MC$ hoặc từ việc lợi nhuận tại điểm dừng âm. Cần dùng đúng giả thiết chi phí của mô hình.`,
    },
    'economic-average': {
      gap: 'Thiếu suy luận đạo hàm bình quân và cách phân loại giao điểm MC–AC.',
      content: R`### Tự suy công thức thay vì nhớ giao điểm
Đạo hàm thương $AC=C/q$ cho
$$AC'=\frac{qC'-C}{q^2}=\frac{MC-AC}{q}.$$
Vì mẫu $q>0$, nếu $MC$ cắt $AC$ từ dưới lên thì $AC'$ đổi từ âm sang dương, cho cực tiểu địa phương. Nếu cắt từ trên xuống thì cho cực đại. Nếu chỉ chạm nhau mà không đổi dấu, có thể không có cực trị. Bởi vậy câu “MC bằng AC tại điểm thấp nhất” không được đảo thành “cứ bằng nhau là thấp nhất”.

### Tác động của chi phí cố định
Viết $C(q)=F+V(q)$ với $F$ hằng số. Khi đó $MC=V'(q)$ nhưng $AC=F/q+V(q)/q$. Phần $F/q$ giảm theo quy mô nếu $F>0$; phần chi phí biến đổi bình quân có thể tăng hoặc giảm. Tổng hợp hai phần mới quyết định dạng của $AC$.

Để tìm giá trị nhỏ nhất trên toàn miền $q>0$, còn cần xét các điểm dừng và hành vi khi $q\to0^+$, $q\to\infty$ hoặc các giới hạn công suất. Một cực tiểu địa phương không tự bảo đảm nhỏ nhất toàn miền.`,
    },
    'demand-revenue': {
      gap: 'Thiếu diễn giải cạnh tranh giữa giá và lượng cùng quy trình từ cầu ngược đến MR.',
      content: R`### Doanh thu chịu hai tác động ngược chiều
Khi tăng giá, mỗi sản phẩm bán được đem lại nhiều tiền hơn, nhưng với cầu dốc xuống thì lượng bán giảm. Trong $dR/dp=q+pq'$, hạng $q$ là tác động giá, hạng $pq'$ là tác động lượng. Co giãn so sánh độ mạnh tương đối của hai tác động ấy, nên phân loại theo độ lớn $\eta=|\varepsilon|$; ngưỡng đơn vị xuất hiện ở $\eta=1$.

Khi $\eta>1$, cầu giảm theo tỷ lệ mạnh hơn giá tăng, nên tăng giá làm doanh thu giảm cục bộ. Khi $\eta<1$, tác động giá mạnh hơn. Nếu muốn chứng minh doanh thu đạt cực đại tại $\eta=1$, còn phải kiểm tra sự đổi dấu hoặc một điều kiện đủ thích hợp trên miền giá.

### Tính từ cầu ngược mà không nhầm biến
Với $p=p(q)$: tính $p'(q)$, xác định cặp $(q,p)$ trên đường cầu, rồi dùng $\varepsilon=p/(qp')$. Còn $MR$ lấy trực tiếp từ $R(q)=qp(q)$. Nếu $p'<0$, tăng $q$ đi kèm giảm $p$, nên dấu đạo hàm doanh thu theo giá và theo lượng có thể trái nhau mà không mâu thuẫn. Phải ghi biến đạo hàm ở mỗi bước.`,
    },
    'consumption-saving': {
      gap: 'Thiếu phân biệt khuynh hướng biên/bình quân và phụ thuộc biến thu nhập.',
      content: R`### Từ thay đổi thu nhập đến phân bổ thêm
Với một bước nhỏ $\Delta I$, $\Delta C\approx MPC\,\Delta I$ và $\Delta S\approx MPS\,\Delta I$. Tổng hai bước xấp xỉ bằng $\Delta I$ vì $MPC+MPS=1$. Nếu $C=a+bI$, thì $MPC=b$, $MPS=1-b$, nhưng $APC=a/I+b$ và $APS=1-b-a/I$. Một mức tiết kiệm âm vẫn có thể đi cùng tiết kiệm biên dương.

Các bất đẳng thức $0\le MPC\le1$ thường là giả thiết hoặc đặc điểm của một mô hình tiêu dùng, không được suy chỉ từ đồng nhất thức $MPC+MPS=1$.

### Thu nhập nào là biến độc lập?
Nếu tiêu dùng phụ thuộc thu nhập khả dụng $I_d=I-T(I)$, thì
$$\frac{dC}{dI}=\frac{dC}{dI_d}\bigl(1-T'(I)\bigr).$$
Biên theo thu nhập trước thuế khác biên theo thu nhập khả dụng. Viết chuỗi phụ thuộc trước khi đạo hàm giúp tránh dùng đúng công thức nhưng diễn giải sai biến. Với hữu dụng, cũng cần phân biệt mức $U$, biên $U'$ và tốc độ thay đổi của biên $U''$.`,
    },
    'marginal-product-revenue': {
      gap: 'Thiếu cách thế đúng trạng thái và liên hệ điều kiện thuê đầu vào.',
      content: R`### Tính theo chuỗi trạng thái
Để tìm $MRP$ tại $L_0$, trước hết tính $q_0=q(L_0)$, sau đó tính $MR(q_0)$ và $MPL(L_0)$, cuối cùng nhân hai giá trị. Không thế $L_0$ vào một đạo hàm có biến là sản lượng $q$ chỉ vì các ký hiệu cùng xuất hiện trong một mô hình.

### Vì sao MRP có thể khác giá bán nhân năng suất biên?
Nếu bán thêm sản phẩm làm giá phải giảm, doanh thu tăng thêm trên một đơn vị sản lượng là $MR$, không phải giá hiện tại $p$. Chỉ trong giả thiết giá bán cố định mới có $MRP=p\,MPL$.

Nếu tiền công trên mỗi đơn vị lao động là hằng số $w$ và các chi phí khác không đổi theo $L$, lợi nhuận biên theo lao động là $MRP-w$. Tối ưu nội bộ khả vi đòi hỏi $MRP=w$, nhưng vẫn cần điều kiện cực đại và miền lao động khả thi. Nếu tiền công phụ thuộc lượng thuê, chi phí lao động là $w(L)L$ và biên của nó phải lấy đạo hàm toàn tích, tương tự trường hợp doanh thu có giá thay đổi.`,
    },
  },
  7: {
    'section-1': {
      gap: 'Thiếu quy trình đạo hàm theo từng lát cắt và phân biệt gradient với tác động theo đường.',
      content: R`### Một quy trình tính không bỏ phụ thuộc
Chọn biến đang xét, đánh dấu các biến khác là hằng số, rồi dùng quy tắc đạo hàm một biến cho toàn biểu thức. Ví dụ tổng quát $z=F(ax+by)$ có $z_x=aF'(ax+by)$, $z_y=bF'(ax+by)$; nếu có tích với một hàm khác của $x,y$, vẫn phải đạo hàm cả tích.

Gradient gom các độ dốc riêng vào một vectơ. Nếu $f$ khả vi và đi theo hướng đơn vị $u$, tốc độ theo hướng ấy là $D_uf=\nabla f\cdot u$. Hai đạo hàm riêng chỉ là hai trường hợp hướng trục tọa độ, không phải mọi hướng chuyển động đều có tốc độ bằng một trong hai số đó.

Khi $y=y(x)$ thay đổi đồng thời với $x$, tốc độ của $f(x,y(x))$ là $f_x+f_y y'$, không còn là riêng $f_x$. Chữ “giữ các biến khác cố định” là một điều kiện của phép đo, cần nêu trong diễn giải mô hình nhiều đầu vào.

### Ghép hàm hợp với một quan hệ ẩn
Trên một nhánh khả vi $g(x,y(x))=0$, lấy đạo hàm theo $x$ cho $g_x+g_y y'=0$. Nếu $g_y\ne0$, suy ra $y'=-g_x/g_y$. Với đầu ra $z=f(x,y(x))$, có **hai đường tác động**: trực tiếp qua $x$ và gián tiếp qua $y$:
$$\frac{dz}{dx}=f_x+f_y\frac{dy}{dx}=f_x-f_y\frac{g_x}{g_y}.$$
Không thay $f_x$ bằng $g_x$: $f$ mô tả đầu ra, còn $g=0$ mô tả quan hệ giữa các đầu vào.

Ví dụ tổng quát $z=x^a y^b$ trên miền dương, dọc $g(x,y)=0$:
$$\frac{dz}{dx}=ax^{a-1}y^b-bx^ay^{b-1}\frac{g_x}{g_y}.$$
Nếu đề hỏi biên theo $x$, dừng ở tốc độ này. Nếu hỏi co giãn của $z$ theo $x$ trên cùng quan hệ, nhân tiếp $x/z$. Nếu đề giữ $y$ cố định, bỏ nhánh gián tiếp và chỉ còn $f_x$.`,
    },
    'section-2': {
      gap: 'Thiếu ý nghĩa mặt phẳng tiếp xúc, quy trình gia số và kiểm soát tương tác bị bỏ qua.',
      content: R`### Mặt phẳng tiếp xúc là mô hình tuyến tính địa phương
Với $z_0=f(x_0,y_0)$, mặt phẳng tiếp xúc của đồ thị tại điểm khả vi có phương trình
$$z=z_0+f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0).$$
Nó là phiên bản nhiều biến của tiếp tuyến: cộng các tác động bậc nhất tại cùng trạng thái gốc, không tính lại đạo hàm ở từng điểm mới trong cùng một bước xấp xỉ.

### Thực hiện một ước lượng
Ghi điểm gốc, tính hai gia số có dấu, tính từng đóng góp $f_x\Delta x$ và $f_y\Delta y$, rồi cộng. Nếu hai đóng góp gần triệt tiêu, kết quả bậc nhất có thể rất nhỏ trong khi sai số bậc hai vẫn đáng kể. Khi cần kết luận chính xác về dấu, nên kiểm tra phần dư hoặc tính trực tiếp.

Các hạng như $\Delta x\Delta y$ được bỏ ở bậc nhất nhưng xuất hiện ở bậc hai nếu có tương tác. Một điều kiện đủ thuận tiện cho khả vi là các đạo hàm riêng liên tục trong lân cận. Chỉ biết hai con số đạo hàm riêng tại điểm không tự bảo đảm mặt phẳng này xấp xỉ được hàm theo mọi hướng.`,
    },
    'partial-elasticity': {
      gap: 'Thiếu bản chất co giãn logarit riêng và quy trình chuyển phần trăm nhiều biến.',
      content: R`### Giải thích trên thang tỷ lệ
Với các mức dương, $\varepsilon_{z,x}=\partial\ln z/\partial\ln x$ khi giữ $y$ cố định. Nó cho biết phản ứng tỷ lệ của đầu ra đối với một thay đổi tỷ lệ nhỏ của đúng đầu vào ấy. Đổi đơn vị đo bằng hệ số hằng dương không đổi co giãn, nhưng đổi điểm gốc thường làm giá trị co giãn thay đổi.

### Dùng nhất quán phần trăm và tỷ lệ
Nếu $x$ tăng $s\%$ và $y$ giảm $t\%$, dùng
$$\frac{\Delta z}{z}\approx\varepsilon_{z,x}\frac{s}{100}-\varepsilon_{z,y}\frac{t}{100}.$$
Vì vậy phần trăm thay đổi đầu ra xấp xỉ $\varepsilon_{z,x}s-\varepsilon_{z,y}t$. Không cộng riêng $s-t$ trước khi nhân với một co giãn chung trừ khi đã chứng minh hai hệ số bằng nhau.

Khi một biến hoặc đầu ra bằng $0$, tỷ lệ dựa trên mức đó không xác định; vẫn có thể dùng đạo hàm riêng để mô tả thay đổi tuyệt đối nếu hàm đủ trơn. Co giãn và biên phục vụ hai cách diễn giải khác nhau, không phải một đại lượng luôn thay thế được đại lượng kia.`,
    },
    'section-3': {
      gap: 'Thiếu suy luận logarit, tính thuần nhất và ảnh hưởng chéo giữa hai đầu vào.',
      content: R`### Suy công thức từ logarit
Với $A,K,L>0$:
$$\ln Q=\ln A+\alpha\ln K+\beta\ln L.$$
Lấy vi phân cho $dQ/Q=\alpha\,dK/K+\beta\,dL/L$. Vì vậy số mũ chính là co giãn riêng, còn biên nhận thêm tỷ số mức $Q/K$ hoặc $Q/L$. Không cần học các công thức này như các quy tắc rời rạc.

### Thuần nhất và chia đóng góp biên
Đặt $r=\alpha+\beta$. Hàm thuần nhất bậc $r$ và thỏa
$$KQ_K+LQ_L=rQ.$$
Đẳng thức có thể kiểm tra trực tiếp từ hai đạo hàm; khi $r=1$, tổng đầu vào nhân năng suất biên đúng bằng mức sản lượng. Đây là quan hệ kỹ thuật, chưa tự cho quy tắc trả công hay một kết luận phân phối thu nhập nếu mô hình kinh tế chưa thêm giả thiết.

Đạo hàm chéo $Q_{KL}=\alpha\beta Q/(KL)>0$ khi các số mũ dương: tăng một đầu vào làm năng suất biên của đầu vào kia tăng. Điều này hoàn toàn có thể đi cùng năng suất biên riêng giảm khi mỗi số mũ nhỏ hơn $1$. Phân biệt rõ đổi một đầu vào, đổi đầu vào kia và đổi đồng thời cả quy mô.`,
    },
    'multivariable-domain': {
      gap: 'Thiếu phương pháp mô tả miền hình học và sự khác biệt miền hàm với miền đạo hàm.',
      content: R`### Từ điều kiện đại số đến hình học miền
Lập riêng điều kiện cho từng mẫu, căn và log, rồi lấy **giao** của chúng. Dấu $\ge$ có thể nhận đường biên; dấu $>$ và $\ne$ loại các điểm tương ứng. Khi vẽ, xác định đường biên trước, chọn phía thỏa từng bất đẳng thức rồi tô vùng giao; không lấy hợp các vùng chỉ vì mỗi điều kiện riêng đều hợp lệ.

Nếu biểu thức được rút gọn bằng cách khử một nhân tử, các điểm đã bị mẫu gốc loại vẫn không tự trở lại miền. Một công thức rút gọn có thể cho một hàm mở rộng khác, nhưng đó là quyết định định nghĩa mới, không phải tự động cùng hàm.

### Miền hàm khác miền dùng công thức đạo hàm
Căn bậc hai có thể xác định khi biểu thức dưới căn bằng $0$, nhưng công thức đạo hàm chứa căn ở mẫu thường chỉ áp dụng khi biểu thức dương. Trong tối ưu cần ghi lại miền ban đầu để xét biên; không dùng riêng miền của công thức đạo hàm như toàn bộ miền của bài toán. Điểm bị loại không được đưa vào danh sách ứng viên chỉ vì hàm tiến đến một giá trị hữu hạn ở đó.`,
    },
    'second-partials': {
      gap: 'Thiếu cách kiểm tra đạo hàm hỗn hợp và diễn giải tương tác.',
      content: R`### Thực hiện hai phép đạo hàm có ghi thứ tự
Để tính $f_{xy}$ theo quy ước ở đây, trước hết giữ $y$ cố định để tính $f_x$, sau đó lấy đạo hàm biểu thức ấy theo $y$ và giữ $x$ cố định. Không tính hai đạo hàm cấp một riêng biệt rồi nhân chúng. Với hàm đủ trơn, có thể đối chiếu thêm $f_{yx}$ để phát hiện lỗi đại số.

### Dấu hỗn hợp mô tả tương tác cục bộ
$f_{xy}>0$ cho biết tăng $y$ làm độ dốc theo $x$ tăng tại điểm đang xét; $f_{xy}<0$ cho biết độ dốc ấy giảm. Nó không tự quyết định dấu của $f_x$, nên không tự quyết định đầu ra có tăng khi đổi $x$ hay không. Tốc độ có thể tăng từ một số âm lên một số âm ít hơn mà vẫn còn âm.

Định lý đổi thứ tự thường dùng giả thiết các đạo hàm cấp hai liên tục trong một lân cận. Nếu hàm cho từng đoạn hoặc có điểm đặc biệt, cần tính tại điểm bằng định nghĩa và kiểm tra giả thiết trước khi áp đối xứng Hessian. Sự trùng nhau của hai công thức ở các điểm lân cận không thay thế việc kiểm tra tại điểm bị gián đoạn.`,
    },
    'second-total-differential': {
      gap: 'Thiếu cách triển khai hạng chéo và ý nghĩa dạng toàn phương theo từng hướng.',
      content: R`### Vì sao hạng chéo có hệ số 2?
Lấy vi phân của $f_xdx$ sinh $f_{xx}(dx)^2+f_{xy}dy\,dx$; lấy vi phân của $f_ydy$ sinh $f_{yx}dx\,dy+f_{yy}(dy)^2$. Khi hai đạo hàm hỗn hợp bằng nhau, hai đóng góp chéo cộng lại. Trong Taylor, nhân $1/2$ cho toàn biểu thức nên hệ số của $dx\,dy$ trong phần xấp xỉ cuối là $f_{xy}$.

### Kiểm tra độ cong theo một hướng
Đặt $h=tu$ với $u$ cố định. Hạng bậc hai là $t^2u^TH_fu$. Nếu dạng toàn phương dương với mọi $u\ne0$, hàm cong lên theo mọi hướng tại điểm; nếu có cả hướng cho dấu dương lẫn âm, điểm dừng là yên ngựa.

Với một đa thức bậc không quá hai, Taylor bậc hai quanh mọi tâm là chính xác vì không còn hạng cao hơn. Với hàm tổng quát, vẫn còn phần dư; nếu hạng bậc hai triệt tiêu trên một hướng thì các hạng cao hơn trên hướng ấy có thể quyết định dấu. Không kết luận từ riêng các phần tử đường chéo của Hessian khi hạng chéo chưa được xét.`,
    },
    'cross-demand': {
      gap: 'Thiếu phân biệt quan hệ cầu chéo với đạo hàm hỗn hợp và quá trình tính nhiều tác động.',
      content: R`### Không nhầm hai loại “chéo”
Đạo hàm cầu chéo $\partial q_A/\partial p_B$ là đạo hàm cấp **một** của cầu hàng $A$ theo giá hàng khác $B$. Nó không phải đạo hàm hỗn hợp cấp hai $\partial^2 q_A/(\partial p_A\partial p_B)$. Cả hai có thể xuất hiện trong mô hình nhưng đo các quan hệ khác nhau.

### Tính phản ứng khi cả giá và thu nhập thay đổi
Tại trạng thái gốc:
$$\Delta q_A\approx (q_A)_{p_A}\Delta p_A+(q_A)_{p_B}\Delta p_B+(q_A)_I\Delta I.$$
Ghi từng đóng góp có dấu rồi cộng. Nếu cần phần trăm, chia toàn bộ kết quả cho $q_A$ ban đầu, hoặc dùng các co giãn riêng tương ứng. Một quan hệ thay thế theo chiều $p_B\to q_A$ chỉ mô tả thành phần thứ hai, không quyết định tổng ba tác động.

Nếu một đạo hàm cầu chéo bằng $0$ tại một điểm, chỉ có thể nói không có tác động bậc nhất theo chiều ấy tại điểm đó; không khẳng định hai hàng độc lập trên toàn miền. Dấu cũng có thể thay đổi giữa các vùng của một hàm cầu phi tuyến.`,
    },
    'input-compensation': {
      gap: 'Thiếu quan hệ chính xác trên đồng lượng, quy ước tỷ lệ thay thế và giới hạn xấp xỉ.',
      content: R`### Độ dốc có dấu và tỷ lệ thay thế dương
Trên đường $Q(K,L)=Q_0$, khi $Q_K>0,Q_L>0$, tăng lao động cần giảm vốn để giữ sản lượng. Vì vậy $dK/dL=-Q_L/Q_K<0$. Một số tài liệu gọi độ lớn $-dK/dL=Q_L/Q_K$ là tỷ lệ thay thế kỹ thuật biên; cần ghi rõ lấy độ dốc có dấu hay độ lớn dương.

### Giữ sản lượng chính xác với Cobb–Douglas
Nếu $Q=AK^\alpha L^\beta$ và $\alpha\ne0$, quan hệ hữu hạn chính xác là
$$K'=K\left(\frac{L}{L'}\right)^{\beta/\alpha},\qquad K,L,L'>0.$$
Khai triển quanh $L'=L$ cho $\Delta K/K\approx-(\beta/\alpha)\Delta L/L$. Công thức vi phân là tiếp tuyến của quan hệ chính xác, không bảo đảm giữ sản lượng đúng bằng $Q_0$ cho một bước lớn.

Nếu $Q_K=0$, không thể giải mức bù vốn bằng công thức chia ở trên. Có thể khảo sát nhánh theo biến còn lại nếu đạo hàm tương ứng khác $0$, hoặc phải xét bậc cao hơn. Một phương án bù cũng phải giữ các đầu vào trong miền khả thi; vốn âm không trở thành hợp lệ chỉ vì xuất hiện trong xấp xỉ.`,
    },
  },
};
