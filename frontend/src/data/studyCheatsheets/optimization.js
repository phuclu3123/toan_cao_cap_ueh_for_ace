const R = String.raw;

export const optimizationSheets = {
  9: {
    'section-1': [
      R`Tìm cực trị của $f(x,y)$ khi hai biến phải thỏa một phương trình $g(x,y)=0$. Không giải riêng $f_x=f_y=0$ như bài không ràng buộc.`,
      R`Chọn $L=f+\lambda g$:
$$\boxed{f_x+\lambda g_x=0,\quad f_y+\lambda g_y=0,\quad g=0.}$$
Điều kiện cần này dùng tại điểm chính quy $\nabla g\ne0$.`,
      R`1. Viết rõ hàm mục tiêu, ràng buộc và miền khả thi (dương, không âm, khoảng giới hạn…).
2. Đưa ràng buộc về $g=0$, chọn nhất quán $L=f+\lambda g$ hoặc $L=f-\lambda g$.
3. Giải cả ba phương trình, giữ mọi nghiệm phù hợp miền; xét riêng điểm ràng buộc không chính quy.
4. Phân loại bằng Hessian biên, thế ràng buộc hoặc so sánh giá trị; nếu hỏi lớn nhất/nhỏ nhất toàn miền, xét cả biên.`,
      R`Hệ Lagrange cho ứng viên, chưa tự chứng minh cực trị. Đổi dấu $g$ chỉ đổi quy ước $\lambda$; không được làm mất phương trình $g=0$.`,
    ],
    'section-2': [
      R`Đã có nghiệm hệ Lagrange cho hai biến và một ràng buộc; cần phân loại cực đại/cực tiểu địa phương.`,
      R`Với $L=f+\lambda g$, $f,g\in C^2$, $\nabla g\ne0$ tại điểm xét:
$$H_b=\begin{pmatrix}L_{xx}&L_{xy}&g_x\\L_{xy}&L_{yy}&g_y\\g_x&g_y&0\end{pmatrix}.$$
$\det H_b<0$: cực tiểu; $\det H_b>0$: cực đại.
Nếu $\det H_b=0$: tiêu chuẩn chưa kết luận.`,
      R`1. Lấy đạo hàm cấp hai của **$L$**, giữ $\lambda$ là hằng số khi đạo hàm theo $x,y$.
2. Thế đủ $(x_0,y_0,\lambda_0)$ vào các phần tử.
3. Lập đúng vị trí hàng/cột biên và tính định thức.
4. Đọc dấu theo đúng ma trận trên; nếu bằng $0$, chuyển sang thế ràng buộc hoặc xét trực tiếp.`,
      R`Không dùng bảng dấu Hessian không ràng buộc. Định thức biên chỉ chứng minh cực trị địa phương; muốn kết luận toàn cục cần thêm lập luận trên toàn miền.`,
    ],
    'section-3': [
      R`Hai phương trình đạo hàm trong hệ Lagrange có chung nhân tử; cần loại $\lambda$ để tìm tỷ lệ giữa hai biến.`,
      R`$$f_xg_y-f_yg_x=0,\qquad g(x,y)=0.$$
Nếu các mẫu khác $0$, có thể dùng $f_x/g_x=f_y/g_y$. Với giá dương $p_x,p_y$ và ràng buộc $p_xx+p_yy=B$:
$$\frac{f_x}{p_x}=\frac{f_y}{p_y}.$$`,
      R`1. Viết đầy đủ hệ Lagrange trước khi rút tỷ lệ.
2. Ưu tiên nhân chéo để tránh chia mất nghiệm khi đạo hàm bằng $0$.
3. Kết hợp quan hệ tỷ lệ với ràng buộc để tìm các biến.
4. Thế ngược vào hệ để tìm/kiểm tra $\lambda$, rồi phân loại ứng viên.`,
      R`Quan hệ tỷ lệ không thay thế được ràng buộc. Nếu chia cho $x,y$ hoặc đạo hàm, xét riêng trường hợp mẫu bằng $0$.`,
    ],
    'budget-constraint': [
      R`Bài tối ưu dưới ngân sách hoặc nguồn lực; trước khi đạo hàm cần xác định đúng miền và việc dùng hết ngân sách có hợp lý không.`,
      R`$$p_xx+p_yy\le B,\quad x,y\ge0,\quad p_x,p_y,B>0.$$
Nếu mục tiêu tăng theo cả hai biến trên miền, nghiệm tối đa dùng hết ngân sách:
$$p_xx+p_yy=B,\quad 0\le x\le B/p_x,\quad y=(B-p_xx)/p_y.$$`,
      R`1. Giữ dấu $\le$ nếu đề cho chi tiêu không quá ngân sách; chỉ chuyển thành dấu $=$ khi đề yêu cầu hoặc có lý do dùng hết.
2. Xác định miền dương/không âm và các điểm góc.
3. Với ứng viên nội bộ trên đường ngân sách, dùng Lagrange hoặc thế về một biến.
4. So sánh với các điểm góc nếu chúng thuộc miền.`,
      R`“Có ngân sách” không tự động nghĩa là mọi bài đều có ràng buộc bằng. Một nghiệm nội bộ không hợp lệ nếu $x$ hoặc $y$ âm.`,
    ],
    'constraint-substitution': [
      R`Ràng buộc dễ giải một biến theo biến kia; cách thế thường ngắn hơn Hessian biên và thuận tiện xét toàn cục.`,
      R`Nếu $y=\varphi(x)$ trên một nhánh khả thi, đặt
$$h(x)=f(x,\varphi(x)),\qquad h'=f_x+f_y\varphi'.$$
Với $g(x,y)=0$, $g_y\ne0$: $\varphi'=-g_x/g_y$.`,
      R`1. Giải ràng buộc và ghi miền của từng nhánh, kể cả đầu mút được phép lấy.
2. Thế vào mục tiêu để được hàm một biến $h$.
3. Tìm điểm dừng, xét dấu $h'$ hoặc dùng $h''$; tính giá trị ở đầu mút/giới hạn khi cần.
4. Khôi phục biến còn lại và trả lời bằng mục tiêu ban đầu.`,
      R`Không bỏ nhánh khi lấy căn hoặc chia. Nếu tối ưu $f^2$ thay $f$, phải có tính đơn điệu phù hợp (chẳng hạn $f\ge0$); nếu không, điểm tối ưu có thể đổi.`,
    ],
    'utility-budget': [
      R`Tối đa hóa lợi ích Cobb–Douglas $U=Ax^ay^b$ dưới ngân sách, với $A,a,b>0$ và giá dương.`,
      R`$$p_xx+p_yy=B,\qquad \frac{U_x}{p_x}=\frac{U_y}{p_y}.$$
$$\boxed{x^*=\frac{a}{a+b}\frac B{p_x},\qquad y^*=\frac{b}{a+b}\frac B{p_y}}.$$
Tỷ lệ chi tiêu: $p_xx^*:p_yy^*=a:b$.`,
      R`1. Kiểm tra hàm đúng dạng Cobb–Douglas và các hệ số dương.
2. Trên $x,y>0$, có thể tối ưu $\ln U=\ln A+a\ln x+b\ln y$.
3. Dùng tỷ lệ đạo hàm cùng ngân sách để tìm $(x^*,y^*)$.
4. Xác nhận tối đa: $\ln U$ lõm nghiêm ngặt trên miền dương; nếu miền có góc, $U=0$ ở góc trong khi nghiệm nội bộ cho $U>0$.`,
      R`Không bỏ mẫu $a+b$ trừ khi đề có $a+b=1$. Công thức này không áp nguyên xi cho hàm lợi ích có thêm tổng, hằng số dịch hoặc số mũ không dương.`,
    ],
    'production-budget': [
      R`Chọn lao động $L$, vốn $K$ để tối đa sản lượng dưới chi phí, hoặc tối thiểu chi phí với sản lượng mục tiêu. Phân biệt hai yêu cầu trước khi lập hàm.`,
      R`Với $Q=AL^aK^b$, $A,a,b,w,r>0$:
$$\frac{Q_L}{Q_K}=\frac wr,\qquad wL:rK=a:b.$$
Nếu ngân sách $wL+rK=B$:
$$L^*=\frac{aB}{(a+b)w},\quad K^*=\frac{bB}{(a+b)r}.$$
Nếu sản lượng $Q=Q_0>0$: dùng $K=\frac{bw}{ar}L$ cùng $AL^aK^b=Q_0$.`,
      R`1. Chọn đúng mục tiêu: $Q$ cần cực đại, hay $C=wL+rK$ cần cực tiểu.
2. Viết ràng buộc tương ứng rồi lập Lagrange.
3. Rút tỷ lệ và kết hợp ràng buộc; không dùng ngân sách $B$ nếu đề chỉ cho sản lượng $Q_0$.
4. Kiểm tra dương, thế lại sản lượng/chi phí; xác nhận tối ưu bằng hàm một biến hoặc tính lõm của log sản lượng.`,
      R`Nếu $Q$ có dạng dịch như $(L+d)K$, phải đạo hàm đúng hàm mới; không dùng tỷ lệ Cobb–Douglas của $LK$ thay thế.`,
    ],
  },
  8: {
    'one-variable-extrema': [
      'Tìm cực đại/cực tiểu của một hàm một biến, hoặc giá trị lớn nhất/nhỏ nhất trên một khoảng.',
      R`Điểm nội bộ khả vi có cực trị phải thỏa $f'(x_0)=0$.
Nếu $f'(x_0)=0$: $f''(x_0)>0$ cho cực tiểu; $f''(x_0)<0$ cho cực đại.
Đổi dấu $f'$: $-\to+$ cho cực tiểu, $+\to-$ cho cực đại.`,
      R`1. Tìm miền xác định; liệt kê điểm $f'=0$ và điểm hàm xác định nhưng không khả vi.
2. Lập dấu $f'$ hai phía từng điểm hoặc dùng điều kiện đủ cấp hai.
3. Nếu hỏi lớn nhất/nhỏ nhất trên đoạn đóng, tính thêm giá trị tại hai đầu mút.
4. Trên khoảng mở hoặc không bị chặn, xét giới hạn và khả năng không đạt giá trị biên.`,
      R`$f'=0$ chỉ cho ứng viên; $f''=0$ chưa kết luận. Cực trị địa phương khác giá trị lớn nhất/nhỏ nhất toàn miền.`,
    ],
    'section-1': [
      R`Tìm ứng viên cực trị của $f(x,y)$ không có phương trình ràng buộc.`,
      R`$$\boxed{f_x(x,y)=0,\qquad f_y(x,y)=0}.$$
Đây là điều kiện cần cho cực trị tại điểm nội bộ khả vi, chưa phải điều kiện đủ.`,
      R`1. Ghi miền $D$ và các điểm mà hàm/đạo hàm không có nghĩa.
2. Tính đạo hàm riêng theo từng biến, giữ biến kia cố định.
3. Giải hệ cùng lúc; khi tích bằng $0$, tách tất cả trường hợp, không chia mất nghiệm.
4. Chuyển từng điểm dừng sang kiểm tra Hessian; xét riêng biên hoặc điểm không khả vi khi bài yêu cầu.`,
      R`Nếu $f_x=f_y=0$ không có nghiệm, chỉ loại cực trị nội bộ khả vi; miền có biên hoặc điểm không khả vi vẫn phải được xét.`,
    ],
    'section-2': [
      R`Đã tìm điểm dừng của hàm hai biến $C^2$; cần phân loại bằng đạo hàm cấp hai.`,
      R`$$H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix},\qquad D=f_{xx}f_{yy}-f_{xy}^2.$$
Tại điểm dừng: $D>0,f_{xx}>0$ ⇒ cực tiểu; $D>0,f_{xx}<0$ ⇒ cực đại; $D<0$ ⇒ yên ngựa; $D=0$ ⇒ chưa kết luận.`,
      R`1. Tính $f_{xx},f_{xy},f_{yy}$ ở dạng tổng quát.
2. Thế tọa độ **từng** điểm dừng vào ba đạo hàm, rồi tính $D$.
3. Với $D>0$ mới dùng dấu $f_{xx}$ để chọn cực đại/cực tiểu.
4. Ghi cả tọa độ và giá trị hàm nếu đề yêu cầu.`,
      R`Bảng dấu này dành cho Hessian không ràng buộc. $D>0$ là điều kiện đủ trong tiêu chuẩn, không phải điều kiện cần của mọi cực trị.`,
    ],
    'degenerate-extrema': [
      R`Tại điểm dừng có $D=0$, nên bảng Hessian không phân loại được.`,
      R`Đặt $\Delta f=f(x_0+h,y_0+k)-f(x_0,y_0)$.
Nếu $\Delta f\ge0$ trong cả một lân cận: cực tiểu; nếu $\Delta f\le0$: cực đại. Có giá trị dương và âm tùy ý gần điểm xét: không cực trị.`,
      R`1. Tính và rút gọn $\Delta f$, ưu tiên phân tích thành tổng bình phương/tích dễ xét dấu.
2. Muốn bác bỏ cực trị, tìm hai đường tiến đến điểm cho dấu trái nhau.
3. Muốn chứng minh cực trị, cần bất đẳng thức đúng với **mọi** điểm đủ gần, không chỉ vài đường.
4. Nếu dùng khai triển, giữ hạng đầu đủ để kiểm soát phần dư.`,
      'Hàm cùng dấu trên vài đường thẳng chưa chứng minh cực trị. Nếu hạng đầu chỉ bán xác định, các hạng cao hơn có thể quyết định dấu.',
    ],
    'section-3': [
      'Đề hỏi giá trị lớn nhất/nhỏ nhất trên một miền, thay vì chỉ phân loại cực trị quanh điểm dừng.',
      R`Hàm liên tục trên miền **compact** (đóng và bị chặn) đạt cả GTLN và GTNN.
Ứng viên gồm: điểm dừng nội bộ, điểm không khả vi hợp lệ, và các ứng viên trên biên.`,
      R`1. Xác định miền và kiểm tra có đảm bảo đạt cực trị toàn cục không.
2. Tìm các ứng viên nội bộ; tối ưu trên từng phần biên bằng thế tham số/ràng buộc.
3. Tính giá trị hàm tại tất cả ứng viên và các góc.
4. Với miền không compact, xét giới hạn hoặc dùng tính lồi/lõm/bất đẳng thức để kết luận.`,
      'Chỉ tìm được một cực tiểu địa phương chưa đủ nói đó là GTNN. Phân biệt giá trị đạt được với cận chỉ tiến gần nhưng không đạt.',
    ],
    'higher-order-extrema': [
      R`Một biến có $f'(x_0)=f''(x_0)=0$ hoặc nhiều đạo hàm liên tiếp triệt tiêu; cần dùng đạo hàm bậc cao.`,
      R`Nếu đạo hàm khác $0$ đầu tiên sau $f(x_0)$ là $f^{(m)}(x_0)$, với khai triển Taylor hợp lệ:
$$f(x_0+h)-f(x_0)=\frac{f^{(m)}(x_0)}{m!}h^m+o(h^m).$$
$m$ chẵn: dấu dương cho cực tiểu, âm cho cực đại. $m$ lẻ: không cực trị.`,
      R`1. Xác nhận các đạo hàm bậc $1,\ldots,m-1$ tại điểm đều bằng $0$.
2. Tìm đạo hàm đầu tiên khác $0$ và xét tính chẵn/lẻ của $m$.
3. Đọc dấu hệ số nếu $m$ chẵn; nếu khó tính đạo hàm, xét dấu $f'$ trực tiếp.
4. Dùng kết luận địa phương đúng phạm vi.`,
      'Không áp tiêu chuẩn một biến máy móc cho đa thức nhiều biến. Nếu mọi đạo hàm đều bằng 0, tiêu chuẩn này chưa cho kết luận.',
    ],
    'convex-global': [
      'Cần nâng kết luận tại điểm dừng thành kết luận toàn cục trên một miền lồi.',
      R`Trên miền lồi, $f\in C^2$: $H\succeq0$ mọi nơi ⇒ $f$ lồi; $H\preceq0$ mọi nơi ⇒ $f$ lõm.
Hàm lồi có điểm $\nabla f=0$ ⇒ điểm đó là cực tiểu toàn cục; hàm lõm ⇒ cực đại toàn cục. Lồi/lõm nghiêm ngặt ⇒ nếu có điểm tối ưu thì duy nhất.`,
      R`1. Kiểm tra miền đang xét lồi.
2. Xét Hessian trên **toàn miền**, không chỉ tại ứng viên.
3. Tìm điểm dừng hợp lệ; dùng tính lồi/lõm để chứng minh kết luận toàn cục.
4. Trong hai biến, để chứng minh Hessian xác định dương có thể dùng $f_{xx}>0,D>0$ mọi nơi; xác định âm dùng $f_{xx}<0,D>0$.`,
      R`$D\ge0$ một mình không chứng minh Hessian bán xác định dương; cần thêm các phần tử đường chéo không âm. Một kiểm tra tại điểm chỉ cho thông tin địa phương.`,
    ],
    'monopoly-tax': [
      'Doanh nghiệp độc quyền chọn sản lượng; có thể thêm thuế trên mỗi đơn vị hàng. Đề có thể hỏi tối đa lợi nhuận hoặc tối đa thu ngân sách.',
      R`$$R(q)=p(q)q,\quad \Pi(q,t)=R(q)-C(q)-tq.$$
Ứng viên nội bộ: $MR=MC+t$.
Với $p=a-bq$, $C=cq^2+dq+F$, $b>0,c\ge0$:
$$q^*(t)=\max\left\{0,\frac{a-d-t}{2(b+c)}\right\}$$
khi không có ràng buộc bổ sung khác.`,
      R`1. Lập doanh thu từ giá nhân lượng; thuế đơn vị tạo hạng $tq$ trong chi phí.
2. Tối ưu $\Pi$ theo $q$ với $t$ cố định, kiểm tra $q\ge0$ và các giới hạn giá/công suất đề cho.
3. Nếu Nhà nước chọn thuế: lập $T(t)=tq^*(t)$, xét theo các miền của $q^*$.
4. So sánh điểm dừng với biên để chọn thuế/sản lượng hợp lệ.`,
      R`Thuế đơn vị khác thuế phần trăm doanh thu. $t$ tăng quá ngưỡng có thể làm sản lượng tối ưu bằng $0$; không kéo dài công thức nội bộ sang sản lượng âm.`,
    ],
    'two-market-profit': [
      R`Doanh nghiệp bán ở hai thị trường, có hai lượng $q_1,q_2$ và chi phí liên hệ tổng sản lượng.`,
      R`$$\Pi=p_1(q_1)q_1+p_2(q_2)q_2-C(q_1+q_2).$$
Ứng viên nội bộ:
$$p_1+q_1p_1'=C'(q_1+q_2),\quad p_2+q_2p_2'=C'(q_1+q_2).$$
Nếu chi phí là $C(q_1,q_2)$, thay vế phải bằng $C_{q_1},C_{q_2}$ tương ứng.`,
      R`1. Lập riêng doanh thu từng thị trường, cộng lại rồi trừ chi phí đúng một lần.
2. Thêm đúng khoản thuế/phí cho thị trường chịu khoản đó.
3. Giải $\Pi_{q_1}=\Pi_{q_2}=0$; xét Hessian và miền $q_1,q_2\ge0$.
4. Nếu một lượng ra âm, xét các biên $q_1=0$, $q_2=0$ và các giới hạn khác.`,
      R`Hai thị trường không đồng nghĩa hai giá bằng nhau. Ở nghiệm nội bộ, đại lượng bằng nhau là doanh thu biên sau các điều chỉnh thuế, không phải luôn là giá bán.`,
    ],
  },
};
