const R = String.raw;
export const calculusDepth = {
  5: {
    'limits-core': {
      gap: 'Thiếu diễn giải kiểm soát sai số và quy trình chọn phương pháp tính giới hạn.',
      content: R`### “Tiến gần” phải kiểm soát được sai số
Phát biểu $f(x)\to L$ khi $x\to a$ nghĩa là: với mỗi sai số đầu ra $\varepsilon>0$, có thể chọn một khoảng đủ nhỏ quanh $a$ sao cho mọi $x$ hợp lệ trong khoảng ấy, khác $a$, đều cho $|f(x)-L|<\varepsilon$. Không chỉ một dãy điểm được chọn thuận tiện, mà mọi cách tiến đến trong miền đều phải cho cùng kết quả.

Với $f(x)\to+\infty$ khi $x\to a$, yêu cầu mạnh hơn việc hàm chỉ không bị chặn: với **mọi** mức $M>0$, mọi $x$ hợp lệ đủ gần $a$ và khác $a$ đều phải cho $f(x)>M$. Một hàm dao động không bị chặn chưa chắc có giới hạn vô cực. Với $x\to+\infty$, thay điều kiện “đủ gần $a$” bằng “$x$ đủ lớn”; khi kết luận hữu hạn $L$, vẫn phải khống chế sai số $|f(x)-L|$.

### Một trình tự tính có căn cứ
1. Xác định miền và phía tiến đến. Với căn, log hoặc mẫu số, miền có thể loại một phía.
2. Thử quy tắc liên tục/giới hạn thông thường. Nếu mẫu tiến tới số khác $0$, không cần tạo một phương pháp phức tạp hơn.
3. Nếu vô định, chọn biến đổi giữ nguyên biểu thức trên lân cận thủng: phân tích nhân tử, liên hợp, quy đồng hoặc đưa về tỷ số chuẩn.
4. Chỉ dùng L’Hôpital/Taylor khi các giả thiết của chúng được bảo đảm; kết luận rõ hữu hạn, vô cực hay không tồn tại.

Một phép rút gọn nhân tử bằng $0$ tại $a$ có thể hợp lệ khi tính giới hạn vì chỉ cần xét $x\ne a$ gần $a$. Nó không tự định nghĩa lại giá trị hàm tại $a$ và không cho phép bỏ những điểm không thuộc miền gốc.`,
    },
    'special-limits': {
      gap: 'Thiếu cách thao tác tương đương và phát hiện triệt tiêu bằng khai triển.',
      content: R`### Tương đương là tỷ số tiến tới 1
Ký hiệu $f\sim g$ khi $f/g\to1$ tại điểm xét. Chẳng hạn $\sin u\sim u$, $e^u-1\sim u$, $\ln(1+u)\sim u$ khi $u\to0$. Có thể thay các nhân tử tương đương trong tích hoặc thương có nghĩa, nhưng không mặc định thay từng hạng trong một hiệu.

Lý do là sai số nhỏ so với từng hạng có thể lớn so với **hiệu** của chúng. Với $\sin u-u$, hai hạng bậc nhất triệt tiêu; cần giữ $\sin u=u-u^3/6+o(u^3)$ mới nhận ra bậc đầu còn lại. Đưa cả tử và mẫu về cùng biến nhỏ rồi so sánh bậc là cách kiểm tra điều này.

### Chọn biến đổi theo cấu trúc
Hiệu hai căn thường thuận lợi khi nhân liên hợp; phân thức đa thức ở vô cực thuận lợi khi chia theo bậc cao nhất. Với lũy thừa $u(x)^{v(x)}$ có cơ số dương, xét $v(x)\ln u(x)$ rồi lấy hàm mũ. Trong định lý kẹp, bất đẳng thức phải đúng gần điểm đang xét; bị chặn một phía chưa đủ cho kết luận “vô cùng bé nhân hàm bị chặn”.`,
    },
    'continuity-piecewise': {
      gap: 'Thiếu công thức kiểm tra đạo hàm một phía và phân biệt đạo hàm nhánh với đạo hàm tại điểm nối.',
      content: R`### Kiểm tra tại điểm nối bằng đúng định nghĩa
Sau khi tìm điều kiện liên tục tại $a$, tính
$$f'_-(a)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}h,\qquad
f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}h.$$
Ở tử của cả hai thương, $f(a)$ là **cùng một giá trị của hàm được định nghĩa tại điểm nối**. Chỉ khi hai giới hạn hữu hạn bằng nhau mới có $f'(a)$.

Nếu các nhánh trơn đến đầu mút và đã khớp liên tục, có thể dùng giới hạn đạo hàm nhánh thích hợp để tính đạo hàm một phía. Nhưng việc hai công thức đạo hàm nhánh cho cùng một số không chữa được một bước nhảy của chính hàm.

### Hai cấp độ khớp tham số
Điều kiện liên tục khớp **mức** của hai nhánh; điều kiện khả vi khớp thêm **độ dốc**. Một hàm có thể khớp mức nhưng vẫn tạo góc gãy, hoặc khả vi mà đạo hàm không liên tục. Nếu yêu cầu liên tục đạo hàm, phải kiểm tra giới hạn của $f'$ bằng $f'(a)$ như một yêu cầu riêng, không xem nó đồng nghĩa với khả vi.`,
    },
    'section-1': {
      gap: 'Thiếu bản chất tuyến tính hóa và giới hạn của việc suy chiều biến thiên từ đạo hàm tại một điểm.',
      content: R`### Đạo hàm là hệ số của phần tuyến tính
Từ định nghĩa giới hạn suy ra
$$f(x_0+h)=f(x_0)+f'(x_0)h+r(h),\qquad\frac{r(h)}h\to0.$$
Đường tiếp tuyến giữ phần thay đổi bậc nhất; phần dư nhỏ hơn bậc $h$. Đây là cơ sở chung của vi phân, xấp xỉ và ý nghĩa biên trong kinh tế. Cát tuyến dùng hai điểm thực của đồ thị, còn tiếp tuyến là mô hình giới hạn tại một điểm.

### Dấu tại một điểm và dấu trên một khoảng
$f'(x_0)>0$ cho $f(x_0+h)>f(x_0)$ với $h>0$ đủ nhỏ và giá trị nhỏ hơn với $h<0$ đủ nhỏ. Nhưng để kết luận hàm tăng trên **một khoảng**, cần kiểm soát dấu đạo hàm trên khoảng ấy, không chỉ tại một điểm. Tương tự, $f'(x_0)=0$ chỉ nói tiếp tuyến ngang; đó có thể là cực trị, điểm uốn ngang hoặc một phần của đoạn hằng.

Khi tính theo định nghĩa, giữ $h\ne0$ trong bước rút gọn rồi mới lấy giới hạn. Một thương còn dạng $0/0$ sau khi thế không có nghĩa đạo hàm bằng $0$; đó là dấu hiệu cần xử lý giới hạn.`,
    },
    'derivative-formulas': {
      gap: 'Thiếu phương pháp chọn quy tắc và đạo hàm logarit cho số mũ biến thiên.',
      content: R`### Chọn quy tắc từ cấu trúc ngoài cùng
Xác định biểu thức ngoài cùng là tổng, tích, thương hay hàm hợp. Áp dụng quy tắc tương ứng, sau đó tiếp tục vào từng nhánh. Không cần khai triển một lũy thừa lớn nếu dây chuyền cho kết quả trực tiếp. Giữ nguyên miền của hàm gốc ngay cả khi công thức đạo hàm sau rút gọn có vẻ xác định rộng hơn.

### Khi cả cơ số và số mũ cùng thay đổi
Với $y=u(x)^{v(x)}$ và $u(x)>0$, lấy logarit:
$$\ln y=v\ln u,\qquad
y'=u^v\left(v'\ln u+v\frac{u'}u\right).$$
Công thức lũy thừa $\alpha u^{\alpha-1}u'$ chỉ dùng trực tiếp khi $\alpha$ là hằng số. Công thức mũ $a^u\ln(a)u'$ chỉ dùng trực tiếp khi cơ số $a$ là hằng số dương. Dùng sai một trong hai quy tắc sẽ bỏ mất một phần tác động.

### Kiểm tra kết quả
Đối chiếu đơn vị, điểm xác định và các trường hợp hằng số. Với hàm ngược, cặp điểm luôn là $y_0=f(x_0)$: $(f^{-1})'(y_0)=1/f'(x_0)$ khi nhánh ngược khả vi. Ký hiệu nghịch đảo hàm không phải phép lấy nghịch đảo từng giá trị $1/f(x)$.`,
    },
    'section-2': {
      gap: 'Thiếu cách phân rã chuỗi phụ thuộc và suy ra đạo hàm bậc hai của hàm hợp.',
      content: R`### Ghi biến trung gian để tránh bỏ tầng
Với $y=F(G(x))$, đặt $u=G(x)$ và viết hai tốc độ riêng $dy/du$, $du/dx$. Nhân chúng chỉ sau khi đã tính đúng từng tốc độ tại đúng đối số. Nếu đạo hàm ngoài được cho dưới dạng dữ kiện $F'(u_0)$, cần kiểm tra $G(x_0)=u_0$ trước khi sử dụng dữ kiện ấy.

### Đạo hàm cấp hai cần thêm quy tắc tích
Nếu các hàm đủ khả vi:
$$y''=F''(u)(u')^2+F'(u)u''.$$
Hạng thứ nhất đến từ thay đổi của $F'(u)$, hạng thứ hai đến từ thay đổi của tốc độ trong $u'$. Vì vậy đạo hàm cấp hai không chỉ là $F''(u)u''$. Nếu $u=ax+b$, hạng $u''$ mất đi, còn hệ số $a^2$ vẫn phải giữ.

Khi nhiều đại lượng phụ thuộc cùng một biến, có thể vẽ sơ đồ các nhánh phụ thuộc: nhân các tốc độ trên mỗi nhánh, rồi cộng các nhánh ảnh hưởng đến cùng đầu ra. Quy tắc này mở rộng thành dây chuyền toàn phần ở hàm nhiều biến.`,
    },
    'section-3': {
      gap: 'Thiếu cách tính đạo hàm cấp hai hàm ẩn và tiếp tuyến không phụ thuộc chọn nhánh y(x).',
      content: R`### Đạo hàm cấp hai trên một nhánh
Nếu $g\in C^2$ và $g_y\ne0$ quanh điểm trên nhánh, lấy đạo hàm tiếp của $g_x+g_y y'=0$:
$$g_{xx}+2g_{xy}y'+g_{yy}(y')^2+g_y y''=0,$$
$$y''=-\frac{g_{xx}+2g_{xy}y'+g_{yy}(y')^2}{g_y}.$$
Mỗi đạo hàm riêng phải tính tại $(x,y(x))$. Hệ số $2$ của hạng hỗn hợp đến từ hai lần dùng dây chuyền và đẳng thức đạo hàm hỗn hợp khi $g\in C^2$.

### Tiếp tuyến của quan hệ ẩn
Tại điểm chính quy $\nabla g\ne0$, tiếp tuyến viết được dưới dạng
$$g_x(x_0,y_0)(x-x_0)+g_y(x_0,y_0)(y-y_0)=0.$$
Nếu $g_y=0$ nhưng $g_x\ne0$, có thể biểu diễn cục bộ $x=x(y)$ và tiếp tuyến ở đây là đường thẳng đứng. Nếu cả hai bằng $0$, tiêu chuẩn chính quy không áp dụng; phải phân tích riêng cấu trúc đường cong. Không chia cho một đạo hàm bằng $0$ để ép ra một độ dốc hữu hạn.`,
    },
    'section-4': {
      gap: 'Thiếu quy trình chọn điểm chuẩn và phân biệt sai số tuyệt đối/tương đối.',
      content: R`### Cách thực hiện một xấp xỉ tuyến tính
1. Chọn điểm chuẩn $x_0$ gần $x$ và tính được chính xác $f(x_0),f'(x_0)$.
2. Tính bước **có dấu** $h=x-x_0$.
3. Tính $dy=f'(x_0)h$, rồi cộng vào mức gốc để ước lượng $f(x)$.
4. Nếu có yêu cầu độ chính xác, chặn phần dư trên cả đoạn nối hai điểm; không chỉ nói $h$ “nhỏ”.

Sai số tuyệt đối là độ chênh giữa giá trị thật và giá trị xấp xỉ. Sai số tương đối lấy sai số tuyệt đối chia độ lớn giá trị thật khi khác $0$; gần mức đầu ra bằng $0$, một sai số tuyệt đối nhỏ vẫn có thể cho sai số tương đối lớn.

Nếu $f''\ge0$ trên đoạn xét, đồ thị hàm lồi nằm trên tiếp tuyến, nên xấp xỉ tuyến tính đánh giá thấp hoặc bằng giá trị thật. Nếu $f''\le0$, chiều đánh giá đảo lại. Nhận xét này cần độ cong trên đoạn liên quan, không chỉ một dấu đạo hàm cấp hai tại điểm chuẩn.`,
    },
    lhopital: {
      gap: 'Thiếu thuật toán chuyển lũy thừa vô định và lý do không được suy ngược tiêu chuẩn.',
      content: R`### Xử lý lũy thừa vô định từng bước
Với $y=u(x)^{v(x)}>0$, trước hết ghi $\ln y=v\ln u$. Nếu tích này có dạng $0\cdot\infty$, có thể viết thành $\ln u/(1/v)$ hoặc $v/(1/\ln u)$ sao cho thương mới có dạng hợp lệ. Sau khi tìm $\ln y\to\ell$, dùng tính liên tục của hàm mũ để kết luận $y\to e^\ell$; nếu $\ell\to-\infty$ thì $y\to0$, nếu $\ell\to+\infty$ thì $y\to+\infty$.

Mỗi cách chuyển cần kiểm tra các mẫu mới có nghĩa gần điểm xét. Không lấy logarit một cơ số không dương trong phạm vi số thực chỉ vì biểu thức nhìn giống dạng $1^\infty$.

### Kết luận khi phương pháp chưa cho kết quả
L’Hôpital là một định lý đủ để suy giới hạn thương gốc từ giới hạn thương đạo hàm dưới các giả thiết. Nếu thương đạo hàm dao động hoặc khó tính hơn, chỉ có thể nói cách ấy chưa kết luận; quay lại biến đổi, kẹp hoặc Taylor. Việc lấy đạo hàm lặp đến khi có đáp số không hợp thức hóa một bước đã dùng sai dạng vô định ở trước.`,
    },
    'higher-derivatives': {
      gap: 'Thiếu công thức lũy thừa tổng quát và lý do xuất hiện hệ số nhị thức Leibniz.',
      content: R`### Đạo hàm cấp cao của lũy thừa
Trên miền thích hợp, với $\alpha$ cố định:
$$\frac{d^n}{dx^n}x^\alpha=\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n}.$$
Nếu $\alpha=m$ là số nguyên không âm, đạo hàm bằng $0$ khi $n>m$; không cần sử dụng một lũy thừa âm tại $x=0$ để diễn tả đa thức đã có đạo hàm bằng $0$.

### Hệ số trong Leibniz đến từ đâu?
Mỗi lần lấy đạo hàm một tích, đạo hàm có thể rơi vào nhân tử thứ nhất hoặc thứ hai. Sau $n$ lần, để có $k$ lần rơi vào $u$ và $n-k$ lần rơi vào $v$ có $\binom nk$ cách sắp thứ tự. Vì thế không thể bỏ hệ số nhị thức.

Khi chỉ cần $f^{(n)}(x_0)$, lập các hạng còn khả năng khác $0$ trước. Nếu một nhân tử là đa thức bậc $m$, chỉ cần các $k\le m$ cho nhân tử đó. Nếu dùng một quy luật đoán từ vài cấp đầu, cần chứng minh bằng quy nạp hoặc công thức tổng quát, thay vì xem vài lần trùng là đủ.`,
    },
    'taylor-maclaurin': {
      gap: 'Thiếu cách chọn bậc, ghép phần dư và phân biệt khai triển địa phương với chuỗi vô hạn.',
      content: R`### Dùng Taylor để tính giới hạn
Đưa biểu thức về biến nhỏ $h=x-x_0$, chọn bậc đủ để tìm số hạng đầu không bị triệt tiêu ở tử và mẫu. Nếu sau rút gọn tử là $ah^r+o(h^r)$, mẫu là $bh^r+o(h^r)$ với $b\ne0$, thương tiến tới $a/b$. Nếu tử bắt đầu ở bậc cao hơn mẫu, thương tiến tới $0$; nếu thấp hơn phải xét dấu và phía tiến đến.

Không bỏ phần dư trước khi kiểm tra phép chia: $o(h^2)$ chia cho $h^3$ chưa chắc tiến về $0$. Bậc khai triển phải phù hợp bậc mẫu sau khi mọi triệt tiêu đã xảy ra.

### Dùng Taylor để xấp xỉ
Chọn tâm dễ tính gần điểm cần tính, lập đa thức rồi chặn đạo hàm cấp tiếp theo trên đoạn nối hai điểm. Nếu chặn phần dư chưa đạt yêu cầu, tăng bậc hoặc chọn tâm gần hơn. Khai triển hữu hạn có phần dư là một đẳng thức; đa thức bỏ phần dư là xấp xỉ. Một hàm có nhiều đạo hàm không tự bảo đảm bằng chuỗi Taylor vô hạn của nó trên mọi miền.`,
    },
    'second-differential': {
      gap: 'Thiếu bản chất độ cong và công thức khi biến bên trong cũng phụ thuộc tham số.',
      content: R`### Vi phân cấp hai ghi sự thay đổi của độ dốc
Ở bậc nhất, $dy$ phụ thuộc tuyến tính vào $dx$. Ở bậc hai, $d^2y$ phụ thuộc bình phương bước và hệ số độ cong $f''(x)$. Nếu $f'(x_0)=0$, phần biến thiên đầu tiên có thể là $\tfrac12 f''(x_0)h^2$; nhưng nếu cả $f''(x_0)=0$, cần xét bậc cao hơn, không kết luận hàm hằng hoặc không có cực trị.

### Khi $x$ cũng là hàm của biến khác
Nếu $x=x(t)$, $y=f(x(t))$, lấy đạo hàm theo $t$ cho
$$\frac{d^2y}{dt^2}=f''(x)\left(\frac{dx}{dt}\right)^2+f'(x)\frac{d^2x}{dt^2}.$$
Hạng thứ hai mất đi chỉ khi $x''(t)=0$, chẳng hạn $x=t$ hoặc một hàm affine của $t$. Công thức $d^2y=f''(x)(dx)^2$ trong mục này dùng $x$ là biến độc lập, nên giữ $dx$ cố định khi lấy vi phân tiếp. Không áp nguyên xi công thức ấy cho một phép tham số hóa bất kỳ.`,
    },
  },
};
