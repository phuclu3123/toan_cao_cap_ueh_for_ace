const R = String.raw;

export const calculusSheets = {
  7: {
    'section-1': [
      R`Phân biệt đạo hàm riêng với chain rule: đề cho $z=f(x,y)$ và hỏi theo $x$, theo thời gian $t$, hoặc dọc quan hệ $g(x,y)=0$.`,
      R`$$f_x=\frac{\partial f}{\partial x},\quad f_y=\frac{\partial f}{\partial y},\quad \nabla f=(f_x,f_y).$$
Ví dụ tổng quát: $(x^ay^b)_x=ax^{a-1}y^b$, $(x^ay^b)_y=bx^ay^{b-1}$ trên miền đạo hàm có nghĩa.

### Chain rule khi các biến cùng thay đổi
Với $f$ khả vi, các đạo hàm riêng tính tại đúng trạng thái $(x,y)$:

| Quan hệ đầu vào | Đạo hàm cần dùng |
|---|---|
| $y$ giữ cố định | $\partial z/\partial x=f_x$ |
| $x=x(t),\ y=y(t)$ | $dz/dt=f_x\,dx/dt+f_y\,dy/dt$ |
| $y=\varphi(x)$ | $dz/dx=f_x+f_y\varphi'(x)$ |
| $g(x,y)=0$, $g\in C^1$, $g_y\ne0$ | $y'=-g_x/g_y$, nên $dz/dx=f_x-f_y g_x/g_y$ |

Nếu $z=f(u,v)$, $u=u(x,y)$, $v=v(x,y)$:
$$z_x=f_u u_x+f_v v_x,\qquad z_y=f_u u_y+f_v v_y.$$
Đây là cộng tác động qua **mọi nhánh phụ thuộc**, không nhân hai đạo hàm riêng với nhau.`,
      R`1. Ghi đầu ra và sơ đồ các biến phụ thuộc; xác định đề giữ biến nào cố định.
2. Tính các đạo hàm riêng, chưa thế điểm quá sớm.
3. Nếu các đầu vào cùng thay đổi, chọn đúng hàng của bảng chain rule; tìm $y'$ từ quan hệ trước khi đạo hàm $z$.
4. Thế cùng một trạng thái vào mọi đạo hàm và kiểm tra mẫu khác $0$.
5. Biên và co giãn theo $x$ **dọc quan hệ** lần lượt là $dz/dx$ và $(x/z)dz/dx$; giữ $y$ cố định mới dùng $f_x$ và $xf_x/z$.`,
      R`Giữ $y$ cố định: $(xy)_x=y$. Nhưng nếu $y=y(x)$ thì $d(xy)/dx=y+xy'$. Hai phép đo trả lời hai câu hỏi khác nhau.`,
    ],
    'section-2': [
      R`Ước lượng thay đổi đầu ra khi nhiều đầu vào thay đổi nhỏ; tìm mặt phẳng tiếp xúc của đồ thị.`,
      R`$$dz=f_x(x_0,y_0)dx+f_y(x_0,y_0)dy,$$
$$\Delta z\approx dz,\qquad f(x_0+\Delta x,y_0+\Delta y)\approx f_0+f_x\Delta x+f_y\Delta y.$$
Các đạo hàm ở vế phải đều tính tại điểm ban đầu.`,
      R`1. Ghi điểm gốc $(x_0,y_0)$ và gia số có dấu: $dx=x_1-x_0$, $dy=y_1-y_0$.
2. Tính $f_0,f_x,f_y$ tại điểm gốc.
3. Cần mức thay đổi: tính $dz$; cần mức mới: cộng $f_0+dz$.
4. Nếu biến thay đổi theo phần trăm, đổi sang gia số: $dx\approx x_0\varepsilon_x$, $dy\approx y_0\varepsilon_y$.`,
      R`Dấu $\approx$ vì đây là xấp xỉ tuyến tính, không phải gia số chính xác cho mọi biến động. Có các đạo hàm riêng chưa đủ đảm bảo khả vi toàn phần.`,
    ],
    'partial-elasticity': [
      R`Đề hỏi đầu vào tăng 1% làm đầu ra thay đổi khoảng bao nhiêu phần trăm, giữ đầu vào khác cố định.`,
      R`Với $z=f(x,y)$, giữ biến còn lại cố định:
$\varepsilon_{z,x}=\frac{x f_x}{z},\qquad \varepsilon_{z,y}=\frac{y f_y}{z}\quad(x,y,z\ne0).$
$\frac{dz}{z}=\varepsilon_{z,x}\frac{dx}{x}+\varepsilon_{z,y}\frac{dy}{y}.$
Biên riêng $f_x,f_y$ có đơn vị; co giãn riêng không có đơn vị. Nếu $y$ phụ thuộc $x$ qua ràng buộc, dùng đạo hàm toàn phần trong mục “Đạo hàm riêng và chain rule” thay vì giữ $y$ cố định.`,
      R`1. Tính đạo hàm riêng theo đầu vào được hỏi.
2. Thế **cùng một trạng thái** vào $x,y,f$ và đạo hàm.
3. Nhân đạo hàm với đầu vào rồi chia cho đầu ra.
4. Với nhiều phần trăm nhỏ, cộng các đóng góp co giãn có dấu.`,
      R`Co giãn riêng khác đạo hàm riêng và không mang đơn vị. Giữ dấu âm nếu đầu ra giảm khi đầu vào tăng.`,
    ],
    'section-3': [
      R`Hàm sản xuất dạng tích lũy thừa $Q=AL^aK^b$; hỏi sản phẩm biên, co giãn, hiệu suất theo quy mô.`,
      R`$$MP_L=\frac{aQ}{L},\quad MP_K=\frac{bQ}{K},\quad \varepsilon_{Q,L}=a,\quad \varepsilon_{Q,K}=b.$$
$$Q(tL,tK)=t^{a+b}Q(L,K).$$
$LQ_L+KQ_K=(a+b)Q$ (hệ thức Euler cho dạng thuần nhất này).
$a+b>1$: tăng theo quy mô; $=1$: không đổi; $<1$: giảm theo quy mô (với số mũ dương).`,
      R`1. Đọc đúng số mũ của từng đầu vào; kiểm tra miền thường dùng $L,K>0$.
2. Đạo hàm tổng quát rồi thế mức đầu vào nếu hỏi sản phẩm biên.
3. Hỏi tác động phần trăm nhỏ: $dQ/Q\approx a\,dL/L+b\,dK/K$.
4. Hỏi biến động hữu hạn: dùng chính xác $Q_1/Q_0=(L_1/L_0)^a(K_1/K_0)^b$.`,
      R`Sản phẩm biên giảm theo $L$ khi $0<a<1$ khác hiệu suất theo quy mô giảm; tiêu chí thứ hai dùng **tổng** $a+b$.`,
    ],
    'multivariable-domain': [
      'Tìm tập xác định trước khi tính đạo hàm, tối ưu hoặc chọn nhánh hàm ẩn.',
      R`Các điều kiện phải thỏa **đồng thời**: mẫu khác $0$; biểu thức dưới căn chẵn không âm; đối số logarit dương.
Miền kinh tế còn có thể yêu cầu lượng hàng, lao động, vốn không âm hoặc dương.`,
      R`1. Ghi điều kiện của từng mẫu, căn, log trong biểu thức gốc.
2. Lấy giao các điều kiện, không lấy hợp.
3. Thêm ràng buộc kinh tế từ đề.
4. Phân biệt điểm nội bộ, biên và các điểm bị loại trước khi dùng đạo hàm hoặc tiêu chuẩn cực trị.`,
      R`Rút gọn biểu thức không tự khôi phục điểm bị loại bởi mẫu gốc. Miền đạo hàm có thể hẹp hơn miền hàm, như $\sqrt{x}$ tại $x=0$.`,
    ],
    'second-partials': [
      R`Đề hỏi đạo hàm riêng cấp hai, tác động chéo hoặc lập Hessian.`,
      R`Trong tài liệu này: $f_{xy}:=\partial_y(\partial_x f)$ (theo $x$ trước, $y$ sau).
$$f_{xx}=\partial_x f_x,\quad f_{yy}=\partial_y f_y,\quad f_{xy}=\partial_y f_x,\quad f_{yx}=\partial_x f_y.$$
Nếu $f\in C^2$ gần điểm xét: $f_{xy}=f_{yx}$.`,
      R`1. Tính $f_x,f_y$ ở dạng hàm, chưa thế điểm quá sớm.
2. Đạo hàm mỗi biểu thức theo đúng biến để lấy bốn đạo hàm cấp hai.
3. Thế tọa độ; dùng đẳng thức hỗn hợp để kiểm tra khi giả thiết $C^2$ thỏa.
4. Nếu ký hiệu nguồn khác thứ tự, đọc rõ định nghĩa trước khi áp dụng.`,
      R`Không đạo hàm một giá trị đã thế điểm rồi kết luận đạo hàm cấp hai bằng $0$. Không mặc định đổi thứ tự đạo hàm khi thiếu giả thiết.`,
    ],
    'second-total-differential': [
      R`Xấp xỉ cấp hai của hàm hai biến hoặc xét độ cong theo một hướng thay đổi.`,
      R`Với $f\in C^2$:
$$d^2f=f_{xx}(dx)^2+2f_{xy}dx\,dy+f_{yy}(dy)^2.$$
$$f(x_0+dx,y_0+dy)\approx f_0+df+\tfrac12d^2f.$$
Mọi đạo hàm tính tại $(x_0,y_0)$.`,
      R`1. Tính $df$ và các đạo hàm cấp hai tại điểm gốc.
2. Thế các gia số **có dấu**, giữ hệ số $2$ của hạng chéo.
3. Cần vi phân cấp hai: dừng ở $d^2f$; cần xấp xỉ mức mới: cộng $f_0+df+d^2f/2$.
4. So độ lớn gia số với mức gốc để đánh giá việc dùng xấp xỉ.`,
      R`Không nhầm $d^2f$ với $\Delta f$ hoặc tự thêm hệ số $1/2$ vào định nghĩa $d^2f$. Nếu biến chạy theo đường cong, đạo hàm theo thời gian còn có hạng gia tốc.`,
    ],
    'cross-demand': [
      R`Lượng cầu $q_1(p_1,p_2)$ phụ thuộc giá của chính hàng và giá hàng khác; hỏi quan hệ thay thế/bổ sung hoặc ước lượng cầu.`,
      R`$$dq_1=(q_1)_{p_1}dp_1+(q_1)_{p_2}dp_2,\qquad \varepsilon_{q_1,p_2}=\frac{p_2}{q_1}(q_1)_{p_2}.$$
Tại trạng thái xét: $(q_1)_{p_2}>0$ gợi ý hàng thay thế; $<0$ gợi ý hàng bổ sung (các yếu tố khác giữ nguyên).`,
      R`1. Xác định lượng cầu nào và giá của hàng nào đang thay đổi.
2. Đạo hàm riêng theo giá được hỏi; nếu cần co giãn, nhân với $p_j/q_i$.
3. Nếu cả hai giá thay đổi nhỏ, cộng hai đóng góp trong vi phân.
4. Diễn giải dấu tại trạng thái và trong mô hình đã cho.`,
      R`Cầu chéo dùng đạo hàm riêng **cấp một** theo giá hàng khác, không phải tự động dùng đạo hàm hỗn hợp cấp hai.`,
    ],
    'input-compensation': [
      R`Giữ sản lượng không đổi và điều chỉnh một đầu vào để bù cho thay đổi đầu vào kia.`,
      R`$$dQ=Q_LdL+Q_KdK=0\quad\Rightarrow\quad \frac{dK}{dL}=-\frac{Q_L}{Q_K}\quad(Q_K\ne0).$$
Nếu định nghĩa mức thay thế dương $MRTS_{LK}:=-dK/dL$, thì $MRTS_{LK}=Q_L/Q_K$.
Với Cobb–Douglas: $dK/K\approx-(a/b)dL/L$ khi $b\ne0$.`,
      R`1. Viết điều kiện giữ nguyên đầu ra: $dQ=0$.
2. Tính hai sản phẩm biên tại trạng thái đầu.
3. Giải gia số cần bù; chú ý dấu âm giữa hai đầu vào khi sản phẩm biên đều dương.
4. Nếu thay đổi lớn và hàm biết rõ, giải chính xác phương trình $Q(L_1,K_1)=Q(L_0,K_0)$ thay cho vi phân.`,
      R`Độ dốc đường đồng lượng có dấu âm; tỷ lệ thay thế thường được định nghĩa dương. Luôn nêu quy ước trước khi đọc giá trị.`,
    ],
  },
  6: {
    'section-1': [
      R`Đề hỏi đại lượng biên: chi phí, doanh thu, hữu dụng, sản lượng, tiêu dùng, tiết kiệm hoặc mức thay đổi nhỏ.`,
      R`Với $y=f(x)$, ký hiệu biên theo bài giảng là $M_y$:
$$\boxed{M_y(x)=\frac{dy}{dx}=f'(x)},\qquad \Delta y\approx M_y(x_0)\Delta x.$$
Đơn vị của biên là **đơn vị đầu ra / đơn vị đầu vào**. Biên đo tốc độ, không phải mức $y$ hay mức tăng hữu hạn chính xác.

### Bảng tra các đại lượng biên
| Đại lượng | Hàm và biến độc lập | Biên cần tính |
|---|---|---|
| Chi phí | $C=C(q)$ | $MC=dC/dq$ |
| Doanh thu | $R=qp(q)$ | $MR=dR/dq=p+qp'$ |
| Lợi nhuận | $\Pi=R-C$ | $d\Pi/dq=MR-MC$ |
| Sản lượng theo lao động | $Q=Q(L)$ | $MP_L=dQ/dL$ |
| Hữu dụng | $U=U(x)$ | $MU=dU/dx$ |
| Tiêu dùng theo thu nhập | $C=C(I)$ | $MPC=dC/dI$ |
| Tiết kiệm theo thu nhập | $S=S(I)$ | $MPS=dS/dI$ |
| Doanh thu theo lao động | $R=R(Q(L))$ | $MRP_L=(dR/dQ)(dQ/dL)=MR\,MP_L$ |

Nếu $Q=Q(L,K)$, biên theo lao động là $Q_L$ khi giữ $K$ cố định. Nếu $K$ cũng đổi theo $L$, dùng chain rule ở chương 7.`,
      R`1. Xác định biến độc lập và đầu ra; chọn đúng hàng của bảng, không chỉ dựa vào tên ký hiệu.
2. Đạo hàm theo đúng biến rồi thế mức hiện tại; nếu cho quan hệ ẩn, dùng mục “Hàm ẩn: biên và co giãn”.
3. Hỏi thay đổi ước lượng: nhân biên với $\Delta x=x_1-x_0$ có dấu.
4. Hỏi mức mới: cộng $f(x_0)$ với thay đổi; hỏi phần trăm: chia thay đổi cho mức đầu ra ban đầu khác $0$.`,
      R`Biên âm nghĩa là đầu ra giảm theo đầu vào; “biên giảm” nói đạo hàm của biên âm, tức $f''<0$, không nhất thiết $f'<0$. Một bước tăng đúng một đơn vị vẫn chỉ cho xấp xỉ nếu hàm không tuyến tính.`,
    ],
    'section-3': [
      R`Đề hỏi hệ số co giãn hoặc tác động phần trăm; xác định đầu ra và biến thay đổi trước khi chọn công thức.`,
      R`Với $x,y\ne0$, co giãn **có dấu** của $y$ theo $x$:
$$\boxed{\varepsilon_{y,x}=\frac{x}{y}\frac{dy}{dx}=\frac{M_y(x)}{y/x}},\qquad \frac{\Delta y}{y}\approx\varepsilon_{y,x}\frac{\Delta x}{x}.$$
Slide PNTA viết cùng đại lượng là $\varepsilon_x y$; chỉ số $y,x$ ở đây ghi rõ **đầu ra trước, đầu vào sau**.

| Dạng dữ kiện | Tốc độ $dy/dx$ | Co giãn của $y$ theo $x$ |
|---|---|---|
| Tường minh $y=f(x)$ | $f'(x)$ | $xf'(x)/f(x)$ |
| Hàm ẩn $g(x,y)=0$ | $-g_x/g_y$, cần $g\in C^1$, $g_y\ne0$ | $-xg_x/(yg_y)$ |
| Hàm ngược $x=h(y)$ | $1/h'(y)$, cần nhánh đảo khả vi | $x/(yh'(y))$ |

Nếu $y=Ax^a$ trên miền dương: $M_y=aAx^{a-1}$, nhưng $\varepsilon_{y,x}=a$. Biên không phải số mũ.

Nếu đề cho **hai trạng thái hữu hạn**, tỷ số thay đổi tương đối theo mức gốc là
$$\frac{\Delta y/y_0}{\Delta x/x_0}=\frac{x_0}{y_0}\frac{\Delta y}{\Delta x}\quad(x_0,y_0,\Delta x\ne0).$$
Đây chưa phải hệ số co giãn điểm; chỉ tiến về $\varepsilon_{y,x}(x_0)$ khi $\Delta x\to0$ và hàm khả vi.`,
      R`1. Xác định rõ “co giãn của đại lượng nào theo biến nào”; tìm đúng cặp $(x_0,y_0)$.
2. Tính $dy/dx$, sau đó nhân $x/y$ tại cùng trạng thái.
3. Với mức cơ sở dương, đầu vào tăng $1\%$ làm đầu ra thay đổi xấp xỉ $\varepsilon_{y,x}\%$; giữ dấu tăng/giảm.
4. Với bước nhỏ $s\%$, phần trăm đầu ra xấp xỉ $\varepsilon_{y,x}s\%$. Bước lớn phải tính lại từ hàm gốc.`,
      R`Co giãn không có đơn vị. Với cầu dốc xuống, hệ số có dấu âm; phân loại theo $|\varepsilon|$: lớn hơn $1$ là co giãn mạnh, bằng $1$ là co giãn đơn vị, nhỏ hơn $1$ là ít co giãn. Không bỏ dấu trước khi diễn giải tăng hay giảm.`,
    ],
    'section-2': [
      'Đề cho hai trạng thái và hỏi tốc độ thay đổi bình quân trên cả khoảng.',
      R`Tốc độ thay đổi bình quân:
$$\boxed{\frac{f(x_2)-f(x_1)}{x_2-x_1}}\quad(x_2\ne x_1).$$
So sánh ba đại lượng:

| Câu hỏi | Đại lượng |
|---|---|
| Biên tại một trạng thái | $M_y(x)=f'(x)$ |
| Bình quân tại quy mô hiện tại | $\bar y(x)=f(x)/x$, $x\ne0$ |
| Tốc độ trung bình giữa hai trạng thái | $[f(x_2)-f(x_1)]/(x_2-x_1)$ |

Với $x>0$: $\bar y'=(M_y-\bar y)/x$. Biên thấp hơn bình quân làm bình quân giảm; cao hơn làm bình quân tăng. Biên bằng bình quân chỉ cho điểm dừng của bình quân, cần xét dấu để phân loại.`,
      R`1. Tính hai giá trị đầu ra $f(x_1),f(x_2)$.
2. Lấy hiệu đầu ra chia cho hiệu đầu vào, giữ đúng thứ tự cùng chiều.
3. Ghi đơn vị đầu ra/đầu vào.
4. Nếu đề hỏi phần trăm thay đổi, chia hiệu đầu ra cho mức gốc, không chia cho $x_2-x_1$.`,
      R`Không đồng nhất $\Delta f/\Delta x$ với $f'(x_1)$. Trên đoạn thỏa định lý giá trị trung bình, nó bằng $f'(c)$ ở một điểm bên trong, không nhất thiết ở đầu đoạn.`,
    ],
    'implicit-elasticity': [
      R`Quan hệ $g(x,y)=0$ chưa cho $y$ tường minh; cần tính biên, co giãn hoặc phản ứng phần trăm trên một nhánh.`,
      R`Nếu $g\in C^1$, $g_y\ne0$ tại điểm trên đường quan hệ:
$$M_y=\frac{dy}{dx}=-\frac{g_x}{g_y},\qquad \boxed{\varepsilon_{y,x}=-\frac{xg_x}{yg_y}}\quad(x,y\ne0).$$
Ví dụ dạng tổng quát với tiết kiệm: $g(I,S)=0$ cho
$$MPS=-\frac{g_I}{g_S},\qquad \varepsilon_{S,I}=-\frac{Ig_I}{Sg_S}.$$
Biên tính theo đơn vị tuyệt đối; co giãn còn phải nhân $I/S$.`,
      R`1. Từ mức $x_0$ cho trước, giải $g(x_0,y)=0$; chọn $y_0$ theo miền và điều kiện kinh tế, không chọn tùy ý.
2. Tính $g_x,g_y$ như đạo hàm riêng, thế cùng điểm và kiểm tra $g_y\ne0$.
3. Tìm $M_y=y'$ rồi nhân hệ số chuẩn hóa $x_0/y_0$ nếu hỏi co giãn.
4. Hỏi thay đổi tuyệt đối: $\Delta y\approx y'\Delta x$; hỏi phần trăm: $\Delta y/y_0\approx\varepsilon_{y,x}\Delta x/x_0$.`,
      R`Đạo hàm hàm ẩn chưa phải co giãn. Không đảo $x/y$ thành $y/x$. Khi đảo chiều co giãn, cần nhánh đảo khả vi, các độ dốc và các mức liên quan đều khác $0$.`,
    ],
    'economic-marginals': [
      R`Lợi nhuận, doanh thu và chi phí theo sản lượng; tìm sản lượng tối ưu hoặc so sánh các mức biên.`,
      R`$$MC=C'(q),\quad MR=R'(q),\quad \Pi=R-C,\quad \Pi'=MR-MC.$$
Ứng viên lợi nhuận cực đại nội bộ: $MR=MC$, rồi kiểm tra $\Pi''<0$ hoặc đổi dấu $\Pi'$.`,
      R`1. Nếu cho cầu ngược $p=p(q)$, lập $R(q)=qp(q)$.
2. Tính $MC,MR$, giải $MR-MC=0$.
3. Kiểm tra loại cực trị và miền sản lượng/giá hợp lệ.
4. Nếu hỏi tối đa trên toàn miền, xét biên như $q=0$ và các giới hạn công suất.`,
      R`Chi phí cố định mất khi đạo hàm nhưng vẫn có trong lợi nhuận. $MR=MC$ là điều kiện ứng viên nội bộ, chưa bảo đảm có lãi hay tối đa toàn cục.`,
    ],
    'economic-average': [
      R`Đề hỏi chi phí bình quân, so sánh chi phí biên với bình quân hoặc tìm mức chi phí bình quân thấp nhất.`,
      R`$$AC(q)=\frac{C(q)}q\quad(q>0),\qquad AC'(q)=\frac{MC(q)-AC(q)}q.$$
Vì vậy $MC<AC$ ⇒ $AC$ giảm; $MC>AC$ ⇒ $AC$ tăng; ứng viên nội bộ $AC$ nhỏ nhất thỏa $MC=AC$.`,
      R`1. Chia tổng chi phí cho sản lượng để lập $AC$.
2. Đạo hàm $AC$ hoặc dùng dấu $MC-AC$.
3. Tìm giao điểm $MC=AC$ rồi kiểm tra đổi dấu giảm sang tăng.
4. Nếu có miền sản lượng hữu hạn, xét các biên hợp lệ.`,
      R`Chi phí cố định không biến mất khỏi $AC$. $MC=AC$ chỉ là điều kiện tại ứng viên; cần xét dấu hoặc điều kiện đủ để kết luận mức thấp nhất.`,
    ],
    'demand-revenue': [
      R`Đề liên hệ cầu, giá, doanh thu và co giãn; phân biệt đạo hàm doanh thu theo giá với doanh thu biên theo lượng.`,
      R`Với $p,q>0$, dùng co giãn cầu **có dấu** $\varepsilon=(p/q)q'(p)$:
$$R(p)=pq(p),\qquad \frac{dR}{dp}=q(1+\varepsilon).$$
Nếu cho cầu ngược $p=p(q)$, có nhánh đảo khả vi và $p'(q)\ne0$:
$$\varepsilon=\frac{p}{q p'(q)},\qquad MR=\frac{dR}{dq}=p+qp'=p\left(1+\frac1\varepsilon\right).$$
Đặt độ lớn $\eta=|\varepsilon|$. Với cầu dốc xuống ($\varepsilon<0$), công thức tương đương là $MR=p(1-1/\eta)$.`,
      R`1. Ghi biến mà doanh thu phụ thuộc: $p$ hay $q$.
2. Với cầu dốc xuống: $\eta>1$ thì tăng giá làm doanh thu giảm; $\eta<1$ thì tăng giá làm doanh thu tăng.
3. $\varepsilon=-1$ (tức $\eta=1$) cho đạo hàm doanh thu theo giá bằng $0$; xét dấu để kết luận cực đại.
4. Tối đa lợi nhuận còn phải trừ chi phí và xét miền, không chỉ tối đa doanh thu.`,
      R`Không thế độ lớn dương $\eta$ vào công thức $q(1+\varepsilon)$: với cầu dốc xuống phải là $q(1-\eta)$. Đạo hàm theo giá và theo lượng có thể trái dấu vì lượng giảm khi giá tăng.`,
    ],
    'consumption-saving': [
      R`Đề cho thu nhập được chia cho tiêu dùng và tiết kiệm, hỏi khuynh hướng biên, bình quân hoặc co giãn.`,
      R`Dùng $I$ là thu nhập như trong slide PNTA:
$$I=C(I)+S(I),\quad MPC=C'(I),\quad MPS=S'(I),\quad MPC+MPS=1.$$
$$APC=C/I,\quad APS=S/I,\quad APC+APS=1\quad(I\ne0).$$
Khi $I,C,S>0$: $\varepsilon_{C,I}=I\,MPC/C$, $\varepsilon_{S,I}=I\,MPS/S$.
Nếu $S$ được cho ẩn, dùng mục “Hàm ẩn: biên và co giãn” để tính $MPS$ trước.`,
      R`1. Từ một hàm đã cho, tìm hàm còn lại: $S=I-C$ hoặc $C=I-S$.
2. Hỏi biên: đạo hàm theo thu nhập $I$; hỏi bình quân: chia mức cho $I$.
3. Hỏi thay đổi nhỏ: $\Delta C\approx MPC\Delta I$, $\Delta S\approx MPS\Delta I$; hỏi phần trăm dùng thêm tỷ số mức.
4. Kiểm tra hai tỷ lệ biên cộng bằng $1$ và hai tỷ lệ bình quân cộng bằng $1$.`,
      R`Không đồng nhất $C'(I)$ với $C(I)/I$. Các tỷ lệ này không tự động thuộc $[0,1]$ nếu mô hình và miền chưa có giả thiết bảo đảm.`,
    ],
    'marginal-product-revenue': [
      R`Đề hỏi giá trị doanh thu tạo thêm bởi một đơn vị lao động/vốn hoặc điều kiện thuê đầu vào.`,
      R`$$MP_L=\frac{\partial Q}{\partial L},\qquad MRP_L=\frac{dR}{dQ}MP_L=MR\,MP_L.$$
Nếu giá bán cố định $p$: $MRP_L=pMP_L$. Ứng viên tối ưu nội bộ với tiền công đơn vị $w$ cố định: $MRP_L=w$.`,
      R`1. Tính sản phẩm biên từ hàm sản xuất theo đúng đầu vào.
2. Xác định doanh thu biên theo sản lượng: giá cố định dùng $p$, giá biến theo lượng dùng $MR$.
3. Nhân hai đại lượng tại cùng mức đầu vào/sản lượng.
4. Nếu tìm mức thuê tối ưu, so với chi phí đầu vào và kiểm tra cực đại/biên.`,
      R`Không dùng $pMP_L$ cho doanh nghiệp có giá giảm theo lượng mà chưa xét $MR$. Phân biệt sản phẩm biên (đơn vị hàng) và giá trị doanh thu biên (đơn vị tiền).`,
    ],
  },
  5: {
    'limits-core': [
      'Tính giới hạn tại điểm, vô cực hoặc một phía; nhận dạng vô định trước khi biến đổi.',
      R`$$\lim_{x\to a}f(x)=L\iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L.$$
Với hàm liên tục tại $a$, có thể thế $x=a$. Các dạng $0/0$, $\infty/\infty$ là **vô định**, chưa phải đáp số.`,
      R`1. Xác định miền và chiều tiến; thử thế để nhận dạng.
2. $0/0$: phân tích nhân tử, liên hợp, giới hạn chuẩn hoặc L’Hôpital khi đủ điều kiện.
3. Ở vô cực với phân thức đa thức: chia cho lũy thừa cao nhất phù hợp, so bậc tử–mẫu.
4. Nếu mẫu tiến $0$ còn tử khác $0$, xét dấu hai phía trước khi kết luận vô cực.`,
      R`Giới hạn hai phía không tồn tại nếu hai phía khác nhau. Hàm không bị chặn chưa đủ kết luận nó tiến tới $+\infty$ hoặc $-\infty$.`,
    ],
    'special-limits': [
      R`Biểu thức có sin, log, mũ hoặc lũy thừa gần điểm chuẩn; thường đưa đối số phụ $u\to0$.`,
      R`Khi $u\to0$ (góc tính radian):
$$\frac{\sin u}{u}\to1,\quad \frac{\ln(1+u)}u\to1,\quad \frac{e^u-1}u\to1,$$
$$\frac{(1+u)^a-1}u\to a,\qquad (1+u)^{1/u}\to e,$$
$$\frac{\tan u}u\to1,\qquad \frac{1-\cos u}{u^2}\to\frac12.$$
Định lý kẹp: nếu $g\le f\le h$ gần điểm xét và $g,h$ cùng tiến $L$ thì $f\to L$.`,
      R`1. Xác định phần nhỏ $u$ và kiểm tra nó thực sự tiến $0$.
2. Nhân/chia để tạo đúng mẫu giới hạn chuẩn, giữ các hệ số bên ngoài.
3. Dùng tương đương trong tích/thương khi hợp lệ.
4. Nếu các hạng đầu bị trừ triệt tiêu, khai triển lên bậc tiếp theo thay vì thay tương đương bậc một tùy tiện.`,
      R`$\sin u\sim u$ không cho phép suy $\sin u-u\sim0$ rồi kết luận giới hạn; phép trừ có thể làm mất bậc quyết định.`,
    ],
    'continuity-piecewise': [
      'Hàm cho theo từng đoạn; tìm tham số để liên tục hoặc khả vi tại điểm nối.',
      R`Liên tục tại $a$:
$$\lim_{x\to a^-}f(x)=f(a)=\lim_{x\to a^+}f(x).$$
Khả vi tại $a$: hai giới hạn thương sai phân
$$\lim_{h\to0^\pm}\frac{f(a+h)-f(a)}h$$
cùng tồn tại hữu hạn và bằng nhau.`,
      R`1. Tính giá trị $f(a)$ theo đúng nhánh chứa dấu bằng.
2. Tính giới hạn trái/phải, lập điều kiện liên tục trước.
3. Dưới điều kiện liên tục, tính hai đạo hàm một phía bằng định nghĩa; nếu dùng giới hạn đạo hàm nhánh, kiểm tra giả thiết phù hợp.
4. Giải các điều kiện tham số và thế lại để xác nhận.`,
      'Hai đạo hàm nhánh bằng nhau không cứu được một hàm bị nhảy tại điểm nối. Khả vi kéo theo liên tục; chiều ngược lại không đúng.',
    ],
    'section-1': [
      'Tốc độ tức thời, tiếp tuyến hoặc đạo hàm tại điểm theo định nghĩa.',
      R`$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}h.$$
Tiếp tuyến: $y=f(x_0)+f'(x_0)(x-x_0)$ khi đạo hàm hữu hạn.
Tuyến tính hóa: $f(x_0+h)=f(x_0)+f'(x_0)h+o(h)$.`,
      R`1. Kiểm tra điểm nằm trong miền; phân biệt đạo hàm hai phía và một phía.
2. Hỏi bằng định nghĩa: lập thương sai phân, rút gọn rồi lấy giới hạn.
3. Hỏi tiếp tuyến: tính cả giá trị hàm và hệ số góc tại điểm.
4. Diễn giải đạo hàm như tốc độ địa phương, không thay cho thay đổi hữu hạn chính xác.`,
      R`$f'(x_0)=0$ không tự suy cực trị; dấu $f'$ trên một khoảng mới giúp kết luận đơn điệu trên khoảng đó.`,
    ],
    'derivative-formulas': [
      'Đề tính đạo hàm biểu thức tường minh: chọn quy tắc theo phép toán ngoài cùng rồi xử lý hàm hợp.',
      R`$$(uv)'=u'v+uv',\quad (u/v)'=\frac{u'v-uv'}{v^2},\quad (u^a)'=au^{a-1}u'.$$
$$(e^u)'=e^uu',\quad (\ln|u|)'=u'/u,\quad (\sin u)'=u'\cos u,\quad (\cos u)'=-u'\sin u.$$
$$(a^u)'=a^u\ln(a)u'\ (a>0),\quad (\tan u)'=\frac{u'}{\cos^2u},\quad (\cot u)'=-\frac{u'}{\sin^2u}.$$
$$(\arctan u)'=\frac{u'}{1+u^2},\quad (\arcsin u)'=\frac{u'}{\sqrt{1-u^2}}\quad(|u|<1).$$
$(\log_a u)'=\frac{u'}{u\ln a}\quad(a>0,\ a\ne1,\ u>0),\qquad (\sqrt u)'=\frac{u'}{2\sqrt u}\quad(u>0).$
Với $u>0$: $(u^v)'=u^v\left(v'\ln u+vu'/u\right)$.`,
      R`1. Ghi miền (mẫu, log, căn, lũy thừa thực).
2. Xác định tổng/tích/thương/hàm hợp ở ngoài cùng.
3. Áp quy tắc và nhân đạo hàm phần trong; giữ ngoặc trước khi rút gọn.
4. Với cả cơ số và số mũ thay đổi, lấy logarit để đạo hàm.`,
      R`Không dùng $(u/v)'=u'/v'$. Công thức lũy thừa số mũ hằng không áp trực tiếp cho $u(x)^{v(x)}$.`,
    ],
    'section-2': [
      R`Chain rule (quy tắc dây chuyền): một đầu ra phụ thuộc biến trung gian; tính đạo hàm theo biến gốc.`,
      R`Một biến trung gian: $y=f(u)$, $u=g(x)$:
$$\boxed{\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}=f'(g(x))g'(x)}.$$
Nhiều tầng: $y=f(u)$, $u=g(v)$, $v=h(x)$:
$$\frac{dy}{dx}=f'(u)g'(v)h'(x).$$
Nếu đủ đạo hàm: $y''=f''(u)(u')^2+f'(u)u''$.

| Tầng ngoài | Đạo hàm sau khi nhân tốc độ của tầng trong |
|---|---|
| $y=u(x)^a$, $a$ hằng | $y'=a u^{a-1}u'$ |
| $y=e^{u(x)}$ | $y'=e^u u'$ |
| $y=\ln|u(x)|$ | $y'=u'/u$, $u\ne0$ |
| $y=\log_a u(x)$ | $y'=u'/(u\ln a)$, $u>0$, $a>0$, $a\ne1$ |

Với nhiều đầu vào $z=f(x,y)$, phải **cộng các nhánh**: $dz/dt=f_xx'(t)+f_yy'(t)$. Bảng đầy đủ cho $y=\varphi(x)$ và $g(x,y)=0$ nằm ở chương 7, mục “Đạo hàm riêng và chain rule”.`,
      R`1. Viết chuỗi $x\to u\to y$ hoặc sơ đồ nhiều nhánh trước khi đạo hàm.
2. Tính đạo hàm ngoài tại đúng giá trị biến trong, rồi nhân tốc độ của biến trong.
3. Tích/thương của các hàm hợp vẫn phải dùng quy tắc tích/thương cho toàn biểu thức.
4. Khi lấy cấp hai, đạo hàm cả hai nhân tử của $f'(u)u'$; thế điểm sau khi đã tính đủ các tầng.`,
      R`Không bỏ $u'$. Đạo hàm cấp hai không chỉ là $f''(u)u''$. Trong $f'(g(x_0))$, không thay đối số bằng $x_0$ nếu chưa có $g(x_0)=x_0$.`,
    ],
    'section-3': [
      R`Đề cho $y=f(x)$ tường minh hoặc cho quan hệ $g(x,y)=0$; cần đạo hàm, tiếp tuyến hay đạo hàm cấp hai.`,
      R`### Tường minh và hàm ẩn
| Dạng cho hàm | Cách tính $dy/dx$ |
|---|---|
| $y=f(x)$ | $y'=f'(x)$ theo bảng đạo hàm và chain rule |
| $g(x,y)=0$ | $g_x+g_y y'=0$, nên $y'=-g_x/g_y$ |

Hàm ẩn cần $g\in C^1$, điểm $(x_0,y_0)$ thỏa $g=0$ và $g_y(x_0,y_0)\ne0$ để có nhánh $y(x)$ khả vi cục bộ. **Các đạo hàm riêng tính tại cùng điểm trên nhánh ấy.** Nếu $g\in C^2$:
$$y''=-\frac{g_{xx}+2g_{xy}y'+g_{yy}(y')^2}{g_y}.$$

### Khi $y$ còn xuất hiện trong vế phải
Nếu đề viết $y=f(x)+h(x,y)$, chuyển về $g(x,y)=y-f(x)-h(x,y)=0$. Khi $f,h$ đủ trơn và $1-h_y\ne0$:
$$\boxed{y'=\frac{f'(x)+h_x}{1-h_y}}.$$
Hạng $h_y y'$ không được bỏ khi đạo hàm $h(x,y(x))$.`,
      R`1. Nếu chỉ biết $x_0$, giải quan hệ gốc để tìm $y_0$; chọn nhánh đúng dữ kiện.
2. Đưa mọi hạng sang một vế $g=0$, tính $g_x,g_y$ như đạo hàm riêng.
3. Kiểm tra mẫu khác $0$, tính $y'$; tiếp tuyến hữu hạn là $y-y_0=y'(x_0)(x-x_0)$.
4. Cần cấp hai: đạo hàm tiếp hoặc dùng công thức trên, giữ hai hạng hỗn hợp.
5. Nếu còn có đầu ra $z=f(x,y)$ dọc quan hệ này, dùng tiếp $dz/dx=f_x+f_y y'$; không dừng ở $y'$.`,
      R`$g_y=0$ không đủ kết luận đường cong không có tiếp tuyến. Tại điểm chính quy $\nabla g\ne0$, dùng $g_x(x_0,y_0)(x-x_0)+g_y(x_0,y_0)(y-y_0)=0$; tiếp tuyến có thể thẳng đứng. Nếu cả hai đạo hàm bằng $0$, phải khảo sát riêng.`,
    ],
    'section-4': [
      'Ước lượng giá trị hàm, thay đổi nhỏ hoặc sai số nhờ một điểm chuẩn dễ tính.',
      R`$$dy=f'(x_0)dx,\quad \Delta y\approx dy,\quad f(x_0+dx)\approx f(x_0)+dy.$$
Sai số tương đối ước lượng: $dy/f(x_0)$ khi $f(x_0)\ne0$; phần trăm: nhân $100\%$.`,
      R`1. Chọn $x_0$ gần giá trị cần tính và có $f(x_0),f'(x_0)$ dễ tính.
2. Tính $dx=x_1-x_0$ có dấu.
3. Thay vào vi phân; phân biệt đề hỏi thay đổi hay mức mới.
4. Hỏi độ lớn sai số: dùng trị tuyệt đối; nếu cần chặn sai số tuyến tính, có thể dùng $|f''|\le M$ cho chặn $M(dx)^2/2$.`,
      R`$dy$ là phần tuyến tính, khác gia số chính xác $\Delta y$. Không chia cho giá trị gốc bằng $0$ khi tính sai số tương đối.`,
    ],
    lhopital: [
      R`Giới hạn thương có dạng $0/0$ hoặc $\infty/\infty$ và thỏa các giả thiết đạo hàm trên lân cận thủng.`,
      R`Nếu đủ điều kiện L’Hôpital và giới hạn bên phải tồn tại (hữu hạn hoặc vô cực):
$$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}.$$
Cần $g'\ne0$ trên khoảng một phía thích hợp; đây không phải quy tắc đạo hàm của thương.`,
      R`1. Thế thử để xác định đúng dạng vô định.
2. Nếu là $0\cdot\infty$, $\infty-\infty$, biến đổi về thương trước.
3. Với $u^v$ vô định và $u>0$, đặt $z=u^v$, tính giới hạn $\ln z=v\ln u$, cuối cùng lấy mũ.
4. Mỗi lần lặp L’Hôpital, kiểm tra thương mới vẫn thuộc dạng được phép.`,
      R`Không áp cho tử khác $0$ còn mẫu về $0$. Nếu giới hạn thương đạo hàm không tồn tại thì chưa thể suy giới hạn thương gốc không tồn tại.`,
    ],
    'higher-derivatives': [
      'Đạo hàm cấp cao, nhất là tích hoặc các hàm có quy luật lặp.',
      R`$$D^n(e^{ax})=a^ne^{ax},\quad D^n(x^a)=a(a-1)\cdots(a-n+1)x^{a-n}.$$
$$D^n(uv)=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}.$$
$$D^n\sin(ax+b)=a^n\sin\left(ax+b+\frac{n\pi}{2}\right).$$
Với đa thức bậc $m$, mọi đạo hàm bậc $>m$ bằng $0$.`,
      R`1. Tính vài bậc đầu để nhận quy luật, sau đó viết công thức tổng quát.
2. Với tích, dùng Leibniz; nếu một nhân tử là đa thức, chỉ giữ các hạng chưa triệt tiêu.
3. Kiểm tra hệ số, dấu và bậc giảm của lũy thừa.
4. Thế điểm sau khi đã lập đạo hàm cần tìm.`,
      R`Không suy $(uv)^{(n)}=u^{(n)}v^{(n)}$. Với số mũ thực hoặc số âm, quy tắc lũy thừa cần miền có nghĩa và không dừng như đa thức số mũ nguyên không âm.`,
    ],
    'taylor-maclaurin': [
      R`Giới hạn bị triệt tiêu bậc thấp, xấp xỉ giá trị hoặc suy đạo hàm từ hệ số khai triển.`,
      R`$$f(a+h)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}h^k+o(h^n).$$
Gần $0$: $e^x=1+x+x^2/2+o(x^2)$;
$\ln(1+x)=x-x^2/2+o(x^2)$;
$\sin x=x-x^3/6+o(x^3)$;
$\cos x=1-x^2/2+o(x^2)$.`,
      R`1. Xác định điểm khai triển $a$ và phần nhỏ $h=x-a$.
2. Chọn bậc đủ cao để sau triệt tiêu vẫn còn hạng quyết định.
3. Thay hàm hợp vào khai triển, giữ đúng bậc và phần dư.
4. Hệ số của $h^k$ bằng $f^{(k)}(a)/k!$, nên muốn tìm đạo hàm phải nhân lại $k!$.`,
      'Khai triển địa phương hữu hạn không khẳng định hàm bằng một chuỗi vô hạn ở mọi điểm. Không bỏ phần dư trước khi biết bậc cần thiết.',
    ],
    'second-differential': [
      'Đề hỏi vi phân cấp hai hoặc xấp xỉ chính xác hơn tuyến tính cho hàm một biến.',
      R`Với biến $x$ độc lập:
$$d^2y=f''(x)(dx)^2,\qquad f(x+dx)\approx f(x)+dy+\tfrac12d^2y.$$
Nếu $x=x(t)$: $\frac{d^2y}{dt^2}=f''(x)(x')^2+f'(x)x''$.`,
      R`1. Tính $f'$ và $f''$ rồi thế điểm gốc.
2. Phân biệt $d^2y$ với xấp xỉ mức mới; chỉ công thức Taylor có hệ số $1/2$.
3. Nếu biến độc lập thực sự là $t$, dùng đầy đủ quy tắc dây chuyền cấp hai.
4. Cần sai số: xét phần dư và độ nhỏ của $dx$.`,
      R`Không viết $d^2y=f''dx$ hoặc bỏ bình phương gia số. Khi $x$ không phải biến độc lập, có thể còn hạng $f'(x)d^2x$.`,
    ],
  },
};
