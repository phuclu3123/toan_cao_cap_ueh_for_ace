// Standalone questions must carry their own assumptions, even when the lesson
// immediately before them has already stated those assumptions.
const R = String.raw;
const patches = {
  'chuyen-de-5-completion-1': {
    question: R`Tính $\displaystyle\lim_{x\to1}\frac{x^2-1}{x-1}$.`,
    explanation: R`Với $x\ne1$, thương bằng $x+1$, nên giới hạn bằng $2$. Giới hạn không đòi biểu thức ban đầu có giá trị tại $x=1$.`,
  },
  'chuyen-de-5-completion-2': {
    question: R`Tính $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{\sin(3x)}$.`,
    explanation: R`Viết thành $\dfrac{e^{2x}-1}{2x}\cdot\dfrac{3x}{\sin(3x)}\cdot\dfrac23$. Hai tỷ số chuẩn tiến về $1$, nên giới hạn bằng $2/3$.`,
  },
  'chuyen-de-5-completion-3': {
    question: R`Cho $f(x)=ax+b$ khi $x\le1$ và $f(x)=x^2$ khi $x>1$. Điều kiện để $f$ khả vi tại $1$ là gì?`,
    options: [R`$a+b=1$ là đủ`, R`$a=2$ là đủ`, R`$a=2,\ b=-1$`, R`$a=1,\ b=0$`],
    explanation: R`Liên tục tại $1$ cần $a+b=1$. Khi đó hai đạo hàm một phía là $a$ và $2$; cho chúng bằng nhau thu được $a=2,\ b=-1$.`,
  },
  'chuyen-de-5-completion-4': {
    question: R`Tính $\displaystyle\lim_{x\to0^+}x^x$.`,
    options: ['$0$', '$1$', '$e$', R`$+\infty$`],
    explanation: R`Trên $x>0$, đặt $y=x^x$ thì $\ln y=x\ln x\to0$. Do hàm mũ liên tục, $y\to e^0=1$.`,
  },
  'chuyen-de-5-completion-5': {
    question: R`Với $f(x)=x^3\sin x$, tính $f^{(20)}(0)$.`,
    explanation: R`Trong công thức Leibniz tại $0$, chỉ hạng lấy đạo hàm cấp $3$ của $x^3$ còn khác $0$. Vì $\sin^{(17)}(0)=1$, ta có $f^{(20)}(0)=\binom{20}{3}\cdot6=6840$.`,
  },
  'chuyen-de-5-completion-6': {
    question: R`Trong đa thức Taylor của $f$ quanh $x_0$, hệ số nhân $(x-x_0)^k$ là gì?`,
    options: [R`$f^{(k)}(x_0)$`, R`$f^{(k)}(x_0)/k!$`, R`$f(x_0)/k$`, R`$k!f^{(k)}(x_0)$`],
    explanation: R`Đạo hàm cấp $k$ của $(x-x_0)^k$ tại tâm bằng $k!$. Muốn khớp đạo hàm cấp $k$ của $f$, hệ số phải là $f^{(k)}(x_0)/k!$.`,
  },
  'chuyen-de-6-completion-1': {
    question: R`Giá bán là $p(q)=100-q$. Doanh thu biên theo sản lượng bằng gì?`,
    options: ['$100-q$', '$100-2q$', '$100$', '$-1$'],
    explanation: R`$R(q)=qp(q)=100q-q^2$, nên $MR=R'(q)=100-2q$. Khi giá phụ thuộc sản lượng, doanh thu biên không bằng giá bán.`,
  },
  'chuyen-de-6-completion-2': {
    question: R`Tại sản lượng $q>0$, hàm chi phí khả vi và $MC<AC$. Chi phí bình quân đang thay đổi thế nào?`,
    explanation: R`$AC=C(q)/q$ nên $AC'(q)=(MC-AC)/q<0$. Chi phí bình quân đang giảm tại điểm xét.`,
  },
  'chuyen-de-6-completion-3': {
    question: R`Cầu $q=q(p)>0$ khả vi, dốc xuống, và độ lớn co giãn theo giá là $E=-pq'(p)/q(p)=2$. Giá tăng một lượng nhỏ làm doanh thu thay đổi thế nào?`,
    explanation: R`Với $R(p)=pq(p)$, $R'(p)=q(1-E)=-q<0$. Doanh thu giảm cục bộ khi giá tăng đủ nhỏ quanh điểm xét.`,
  },
  'chuyen-de-6-completion-4': {
    question: R`Trong mô hình $I=C(I)+S(I)$, biết $MPC=0{,}8$. Tính $MPS$.`,
    explanation: R`Lấy đạo hàm theo $I$: $1=C'(I)+S'(I)=MPC+MPS$. Do đó $MPS=0{,}2$.`,
  },
  'chuyen-de-6-completion-5': {
    question: R`Biết $MR=3000$ và $MP_L=10{,}1$ tại điểm xét. Tính doanh thu sản phẩm biên của lao động $MRP_L$.`,
    explanation: R`Quy tắc dây chuyền cho $MRP_L=(dR/dq)(\partial q/\partial L)=MR\cdot MP_L=30300$, có đơn vị tiền trên một đơn vị lao động.`,
  },
  'chuyen-de-7-check-1': {
    question: R`Giá nhà là $P=P(S,d,u)$, trong đó $S$ là diện tích, còn $d,u$ là hai đặc trưng độc lập khác. Đạo hàm riêng $P_S$ diễn tả điều gì?`,
    options: ['Tất cả yếu tố cùng tăng', R`Diện tích đổi, $d$ và $u$ giữ cố định`, 'Giá nhà chia diện tích', 'Khoảng cách thay đổi'],
  },
  'chuyen-de-7-check-2': {
    question: R`Biết $f(10,5)=1000$, $f_x(10,5)=2$, $f_y(10,5)=-3$ và $f$ khả vi tại đó. Dùng vi phân để xấp xỉ $f(10{,}1;4{,}8)$.`,
  },
  'chuyen-de-7-completion-1': {
    question: R`Miền xác định của $f(x,y)=\ln(4-x^2-y^2)$ là gì?`,
    options: [R`$x^2+y^2\le4$`, '$x^2+y^2<4$', '$x^2+y^2>4$', R`$\mathbb R^2$`],
  },
  'chuyen-de-7-completion-2': {
    question: R`Với $f(x,y)=x^2e^{5y}$, tính $f_{xy}(1,0)$.`,
    explanation: R`$f_x=2xe^{5y}$, rồi lấy đạo hàm theo $y$ được $f_{xy}=10xe^{5y}$. Tại $(1,0)$, giá trị bằng $10$.`,
  },
  'chuyen-de-7-completion-3': {
    question: R`Với $f(x,y)=x^2e^{5y}$, hệ số nhân $dx\,dy$ trong $d^2f$ tại $(1,0)$ bằng bao nhiêu?`,
    explanation: R`$d^2f=f_{xx}(dx)^2+2f_{xy}dx\,dy+f_{yy}(dy)^2$. Vì $f_{xy}(1,0)=10$, hệ số chéo bằng $20$. Hệ số $1/2$ thuộc công thức Taylor bậc hai.`,
  },
  'chuyen-de-7-completion-4': {
    question: R`Khi giá hàng hóa $B$ tăng, lượng cầu hàng hóa $A$ tăng, giữ các yếu tố khác cố định. Theo chiều phản ứng đang xét, hai hàng hóa có quan hệ gì?`,
  },
  'chuyen-de-7-completion-5': {
    question: R`Giữ sản lượng $Q(L,K)$ không đổi ở bậc nhất, với $Q$ khả vi và $Q_K\ne0$. Tỷ lệ bù $dK/dL$ bằng gì?`,
    explanation: R`Từ $dQ=Q_L\,dL+Q_K\,dK=0$, suy ra $dK/dL=-Q_L/Q_K$. Đây là độ dốc tiếp tuyến của đường đồng lượng tại điểm xét.`,
  },
  'chuyen-de-8-check-1': {
    question: R`Hàm $f$ liên tục trong một lân cận của $x_0$, khả vi ở hai phía và $f'$ đổi dấu từ âm sang dương khi qua $x_0$. Kết luận nào đúng?`,
  },
  'chuyen-de-8-check-2': {
    question: R`Hàm $f$ có các đạo hàm riêng cấp hai liên tục gần một điểm dừng. Tại đó, $D=f_{xx}f_{yy}-f_{xy}^2<0$. Kết luận nào đúng?`,
  },
  'chuyen-de-8-completion-1': {
    question: R`Hàm $f$ có đạo hàm liên tục đến cấp $4$ gần $x_0$, với $f'(x_0)=f''(x_0)=f'''(x_0)=0$ và $f^{(4)}(x_0)>0$. Kết luận nào đúng?`,
  },
  'chuyen-de-8-completion-2': {
    question: R`Hàm $f\in C^2$ trên một miền mở lồi, Hessian dương xác định tại mọi điểm và có một điểm dừng trong miền. Kết luận nào đúng?`,
  },
  'chuyen-de-8-completion-3': {
    question: R`Sản lượng tối ưu theo thuế là $q^*(t)=(1640-t)/4$, với $0\le t\le1640$. Thuế nào làm tổng thu $T(t)=tq^*(t)$ lớn nhất?`,
    explanation: R`$T'(t)=410-t/2=0$ cho $t=820$. Vì $T''=-1/2<0$ và $T(0)=T(1640)=0$, đây là mức tối đa trên đoạn đã cho.`,
  },
  'chuyen-de-8-completion-4': {
    question: R`Với $C(q_1,q_2)=(q_1+q_2)^2$, tính $\partial C/\partial q_1$.`,
    options: ['$2q_1$', '$2(q_1+q_2)$', '$2q_2$', '$q_1+q_2$'],
    explanation: R`Theo quy tắc hàm hợp, $C_{q_1}=2(q_1+q_2)\cdot1$. Giữ $q_2$ cố định khi lấy đạo hàm không có nghĩa là bỏ $q_2$ khỏi biểu thức.`,
  },
  'chuyen-de-9-check-1': {
    question: R`Cho $f,g\in C^2$ gần ứng viên dừng chính quy của bài toán hai biến, một ràng buộc $g(x,y)=c$. Với $L=f+\lambda(c-g)$, ma trận $H_2=\begin{pmatrix}L_{xx}&L_{xy}&L_{x\lambda}\\L_{yx}&L_{yy}&L_{y\lambda}\\L_{\lambda x}&L_{\lambda y}&0\end{pmatrix}$ có định thức dương tại ứng viên đó. Kết luận nào đúng?`,
  },
  'chuyen-de-9-check-3': {
    question: R`Tối thiểu hóa $C=wL+rK$, với $w,r>0$, dưới ràng buộc $Q(L,K)=Q_0$. Tại ứng viên nội bộ chính quy có $Q_L,Q_K\ne0$, điều kiện tỷ lệ cần thiết là gì?`,
  },
  'chuyen-de-9-completion-2': {
    question: R`Tối đa hóa $U=xy$ với $2x+y=100$, $x,y\ge0$. Nghiệm là gì?`,
    options: ['$(50,0)$', '$(0,100)$', '$(25,50)$', '$(50,50)$'],
    explanation: R`Thế $y=100-2x$, với $0\le x\le50$, cho $U=1250-2(x-25)^2$. Giá trị lớn nhất đạt tại $(x,y)=(25,50)$.`,
  },
  'chuyen-de-9-completion-3': {
    question: R`Tối đa $Q(L,K)=2\sqrt{LK}$ trên $L,K\ge0$ với ngân sách $3L+6K\le180$. Nghiệm là gì?`,
    options: [R`$L=15,\ K=30$`, R`$L=30,\ K=15$`, R`$L=20,\ K=20$`, R`$L=60,\ K=0$`],
    explanation: R`Trên nhánh dương, sản lượng tăng theo mỗi đầu vào nên dùng hết ngân sách. Điều kiện $Q_L/Q_K=K/L=3/6$ cùng $3L+6K=180$ cho $L=30, K=15$. Tại hai đầu mút, sản lượng bằng $0$.`,
  },
  'chuyen-de-10-check-9': {
    question: R`Trong mô hình PPP $s'=\gamma(s^e-s)$, $s^e=a+\pi t$, với $\gamma>0$ và $a,\pi$ không đổi, sai lệch $E=s-s^e$ tiến về giá trị nào khi $t\to\infty$?`,
  },
  'chuyen-de-10-completion-1': {
    question: R`Với $M$ không đổi, tính $\displaystyle\int\frac{dN}{M-N}$ trên một khoảng không chứa $M$.`,
  },
  'chuyen-de-10-completion-2': {
    question: R`Mô hình logistic $N'=rN(1-N/M)$ có $r,M>0$. Trên nhánh $0<N<M$, tốc độ tăng $N'$ lớn nhất ở mức quy mô nào?`,
    options: ['$N=0$', '$N=M$', '$N=M/2$', '$N=rM$'],
    explanation: R`$N'=rN-rN^2/M$ là parabol theo $N$, đạt đỉnh tại $N=M/2$, với giá trị $rM/4$. Khi tìm thời điểm trong tương lai, vẫn cần kiểm tra mức này có nằm trên đoạn quỹ đạo đang xét.`,
  },
  'chuyen-de-10-completion-3': {
    question: R`Một quần thể theo logistic $N'=rN(1-N/800)$, với $N(0)=50$ và $N(1)=200$. Tính $N(2)$.`,
    explanation: R`$N(t)=800/(1+be^{-rt})$ cho $b=15$. Từ $N(1)=200$ suy ra $e^{-r}=1/5$, nên $N(2)=800/(1+15/25)=500$.`,
  },
  'chuyen-de-10-completion-4': {
    question: R`Cho $s^e=a+0{,}2t$, $s'=\gamma(s^e-s)+U$, với $\gamma>0$ và $U$ không đổi. Muốn $s-s^e\to0$ khi $t\to\infty$ cần chọn $U$ thế nào?`,
    options: ['$U=0$', R`$U=\gamma$`, '$U=0{,}2$', '$U=-0{,}2$'],
    explanation: R`Đặt $E=s-s^e$ thì $E'+\gamma E=U-0{,}2$. Vì $\gamma>0$, $E\to(U-0{,}2)/\gamma$. Muốn giới hạn bằng $0$ cần $U=0{,}2$.`,
  },
  'chuyen-de-10-completion-5': {
    question: R`Mô hình Solow là $k'=sAk^\alpha-ck$, với $s,A,c>0$, $\alpha=2/3$. Trên nhánh $k>0$, biến nào tuyến tính hóa phương trình?`,
    options: ['$v=k^2$', R`$v=\sqrt{k}$`, '$v=k^{1/3}$', '$v=k^{2/3}$'],
    explanation: R`Đặt $v=k^{1-\alpha}=k^{1/3}$, thu được $v'+(c/3)v=sA/3$. Sau khi giải, trả về $k=v^3$ trên nhánh dương phù hợp.`,
  },
  'chuyen-de-10-completion-6': {
    question: R`Quỹ có số dư $F(t)$, nhận tiền liên tục với tốc độ không đổi $a$ mỗi năm và hưởng lãi kép liên tục với lãi suất năm $r$. Phương trình nào đúng?`,
    options: [R`$F'=rF$`, R`$F'=aF$`, R`$F'=rF+a$`, R`$F'=r+a$`],
    explanation: R`$rF$ là lãi trên số dư đang có, còn $a$ là dòng tiền bổ sung. Hai hạng cùng có đơn vị tiền trên năm và cộng vào tốc độ $F'$.`,
  },
};

export function reviewQuizQuestions(questions) {
  return questions.map(question => ({ ...question, ...patches[question.id] }));
}
