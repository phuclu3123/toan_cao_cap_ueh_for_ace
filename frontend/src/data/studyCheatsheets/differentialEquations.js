const R = String.raw;

// Each entry: recognize the question, essential formula, procedure, final check.
// PNTA chapter 7, physical PDF pages 1–38. Notation alpha below is the CAPITAL
// exponent; PNTA sometimes calls the LABOUR exponent alpha instead.
export const differentialEquationSheets = {
  10: {
    'section-1': [
      'Đề cho đạo hàm hoặc tốc độ thay đổi và yêu cầu khôi phục hàm; tính tích phân hoặc tìm hằng số từ điều kiện ban đầu.',
      R`$$\int f(x)\,dx=F(x)+C\quad\Longleftrightarrow\quad F'(x)=f(x).$$
$$\int x^a dx=\frac{x^{a+1}}{a+1}+C\ (a\ne-1),\quad \int\frac{dx}{x}=\ln|x|+C.$$
$$\int e^{ax}dx=\frac{e^{ax}}a+C\ (a\ne0),\quad \int_a^b f(x)dx=F(b)-F(a).$$
$$\int\cos u\,du=\sin u+C,\quad \int\sin u\,du=-\cos u+C,\quad \int\frac{du}{1+u^2}=\arctan u+C.$$`,
      R`1. Ghi miền của hàm dưới dấu tích phân; dùng bảng nguyên hàm trên từng khoảng hợp lệ.
2. Nếu có hàm hợp đi cùng đạo hàm phần trong, đặt $u=g(x)$, $du=g'(x)dx$.
3. Tích phân bất định: giữ một $C$ rồi dùng dữ kiện để tìm $C$. Tích phân xác định: đổi cả cận nếu đổi biến, không cộng $C$.`,
      R`Lấy đạo hàm đáp số để trở lại hàm ban đầu. Không dùng $F(b)-F(a)$ qua điểm kỳ dị mà chưa xét tích phân suy rộng.`,
    ],
    'ode-model': [
      'Đề mô tả một tốc độ thay đổi, yêu cầu lập phương trình hoặc kiểm tra một hàm có phải nghiệm không.',
      R`Tách biến: $y'=g(x)h(y)$.
Tuyến tính cấp 1: $y'+p(x)y=q(x)$.
Điều kiện đầu: $y(x_0)=y_0$. Nghiệm phải thỏa phương trình trên một khoảng chứa $x_0$.`,
      R`1. Xác định đại lượng cần tìm, biến độc lập và đơn vị. “Tốc độ thay đổi của $y$” là $y'$, “tỷ lệ tăng trưởng” là $y'/y$ khi $y\ne0$.
2. Chuyển mô tả thành phương trình; nhận dạng trước khi chọn cách giải.
3. Giải phương trình, sau đó dùng điều kiện đầu để chọn hằng số và nhánh nghiệm.
4. Khi kiểm nghiệm một công thức: tính đạo hàm và thế vào phương trình gốc.`,
      'Kiểm tra riêng miền xác định, phương trình và điều kiện đầu. Đúng tại một thời điểm chưa chứng minh là nghiệm trên cả khoảng.',
    ],
    'section-2': [
      R`Đưa được về $y'=g(x)h(y)$: mỗi vế có thể gom về một biến. Các mô hình mũ, tăng trưởng giới hạn và logistic đều có thể thuộc dạng này.`,
      R`$$\frac{dy}{h(y)}=g(x)dx\quad(h(y)\ne0),\qquad
\int\frac{dy}{h(y)}=\int g(x)dx+C.$$
Trước khi chia, xét các nghiệm hằng $y\equiv c$ thỏa $h(c)=0$ và miền phương trình.`,
      R`1. Tìm nghiệm hằng có thể bị loại khi chia.
2. Gom $y,dy$ sang một vế; $x,dx$ sang vế còn lại, rồi tích phân.
3. Thế $y(x_0)=y_0$ để xác định $C$; giải hiện nếu thuận tiện, hoặc giữ nghiệm ẩn.
4. Chọn nhánh và khoảng chứa $x_0$ mà công thức có nghĩa.`,
      R`Không làm mất nghiệm cân bằng. Với logarit dùng $\ln|h|$ khi cần; không bỏ trị tuyệt đối trước khi chọn dấu nhánh. Kiểm tra đáp số ở phương trình gốc.`,
    ],
    'section-3': [
      R`Phương trình đưa được về $y'+p(x)y=q(x)$; $p,q$ chỉ phụ thuộc biến độc lập. Có $y^2$, $yy'$ hoặc $1/y$ thì chưa phải dạng tuyến tính này.`,
      R`$$P(x)=\int p(x)dx,\quad \mu(x)=e^{P(x)},\quad (\mu y)'=\mu q.$$
$$\boxed{y=e^{-P(x)}\left[\int e^{P(x)}q(x)dx+C\right]}$$`,
      R`1. Chia cho hệ số của $y'$ trên khoảng nó khác $0$, đưa đúng về dạng chuẩn.
2. Đọc hệ số $p$ gồm cả dấu; tính $\mu=e^{\int p}$.
3. Nhân hai vế với $\mu$, tích phân, rồi chia lại cho $\mu$.
4. Dùng điều kiện đầu để tìm $C$.`,
      R`Kiểm tra $\mu'=p\mu$ và $y'+py=q$. Hằng số đóng góp là $C/\mu$, không phải luôn là $+C$ sau cùng.`,
    ],
    'ode-parts': [
      R`Sau khi nhân nhân tử tích phân xuất hiện tích đa thức với hàm mũ, hoặc tích hai hàm không có cấu trúc đổi biến trực tiếp.`,
      R`$$\int u\,dv=uv-\int v\,du.$$
$$\int P(x)e^{ax}dx=\frac{P(x)e^{ax}}a-\frac1a\int P'(x)e^{ax}dx\quad(a\ne0).$$
Đặc biệt: $\int(b+cx)e^{ax}dx=e^{ax}\left(\frac{b+cx}{a}-\frac{c}{a^2}\right)+C$.`,
      R`1. Rút gọn các hàm mũ trước; chúng có thể triệt tiêu nhau.
2. Đặt $u$ là đa thức để đạo hàm giảm bậc, $dv$ là phần mũ dễ tích phân.
3. Lặp đến khi đạo hàm đa thức bằng $0$; giữ dấu trừ và từng hệ số $1/a$.
4. Nếu đang giải ODE, chia kết quả cho nhân tử tích phân rồi mới dùng điều kiện đầu.`,
      R`$(b+cx)'=c$. Nếu $a=0$, tích phân đa thức trực tiếp, không dùng công thức có mẫu $a$.`,
    ],
    'section-4': [
      'Tốc độ thay đổi tỷ lệ với quy mô hiện có, chưa có yếu tố sức chứa hoặc khoảng cách tới mục tiêu.',
      R`$$N'=rN,\qquad \boxed{N(t)=N_0e^{r(t-t_0)}}.$$
$$r=\frac{\ln(N_1/N_0)}{t_1-t_0},\qquad
t_*-t_0=\frac{\ln(N_*/N_0)}r\quad(r\ne0).$$`,
      R`1. Chọn mốc $t_0$, ghi $N(t_0)=N_0>0$ và thống nhất đơn vị thời gian.
2. Dùng quan sát thứ hai để tìm $r$, rồi viết lại hàm $N(t)$.
3. Tính quy mô bằng cách thế thời gian; tìm thời gian bằng cách lấy logarit.
4. Tăng gấp $a>0$ sau $T>0$ cho $r=\ln a/T$.`,
      R`$r>0$ tăng mũ; $r<0$ giảm mũ; $r=0$ hằng. Tăng $g$ sau một kỳ dài $T$ cho $r=\ln(1+g)/T$, không đồng nhất $r$ với $g/T$.`,
    ],
    'section-5': [
      R`Đề cho vốn $K$, lao động $L$, tiết kiệm và khấu hao; hỏi phương trình vốn trên một lao động hoặc mức vốn dừng.`,
      R`$$L'=nL,\quad K'=sF(L,K)-\delta K,\quad k=K/L,\quad f(k)=F(1,k).$$
Với $F$ thuần nhất bậc $1$: $F(L,K)=Lf(k)$ và
$$\boxed{k'=sf(k)-(n+\delta)k}.$$
Nếu $F=AL^{1-\alpha}K^\alpha$, $0<\alpha<1$, đặt $c=n+\delta>0$:
$$k'=sAk^\alpha-ck,\qquad k^*=\left(\frac{sA}{c}\right)^{1/(1-\alpha)}\quad(sA>0).$$`,
      R`1. Kiểm tra tổng số mũ của $L,K$ bằng $1$; tính $f(k)$ bằng cách thay $L=1,K=k$.
2. Ghi $c=n+\delta$, lập phương trình cho $k$, không dùng phương trình của $K$ thay thế.
3. Tìm mức dừng bằng $k'=0$; xét riêng $k=0$ và mức dương $k^*$.
4. Với $k>0$, so dấu $k'$ hai phía $k^*$ để đọc chiều tăng/giảm.`,
      R`$\alpha$ ở đây là số mũ của **vốn**; đọc đúng số mũ trong đề. Mức dừng của $k=K/L$ không có nghĩa tổng vốn $K$ đứng yên khi lao động còn tăng.`,
    ],
    'bounded-growth': [
      'Tốc độ thay đổi tỷ lệ với phần còn thiếu so với mức mục tiêu cố định, không tỷ lệ thêm với quy mô hiện có.',
      R`$$N'=a(M-N),\quad a>0,\qquad \boxed{N(t)=M+(N_0-M)e^{-a(t-t_0)}}.$$
$$a=-\frac1{t_1-t_0}\ln\frac{M-N_1}{M-N_0}\quad(N_0\ne M).$$`,
      R`1. Đọc mức mục tiêu $M$ và mức ban đầu $N_0$.
2. Dùng khoảng cách $E=M-N$: $E'=-aE$ để giải hoặc nhớ mẫu nghiệm.
3. Dữ kiện thứ hai giúp tìm $a$; nếu tìm thời gian đạt $N_*$, dùng
$$t_*-t_0=-\frac1a\ln\frac{M-N_*}{M-N_0}.$$
4. Kiểm tra tỷ số trong log dương và thời gian tương lai không âm.`,
      R`$N_0<M$ thì tăng chậm dần; $N_0>M$ thì giảm về $M$; $N_0=M$ thì hằng. Khác logistic: phương trình này không có thừa số $N$ trước $(M-N)$.`,
    ],
    'exchange-adjustment': [
      R`PPP: tỷ giá quy đổi một đơn vị ngoại tệ sang nội tệ; mô hình điều chỉnh được viết theo **logarit tỷ giá**.`,
      R`$$S^e=a\frac{P_d}{P_f},\quad \pi=\pi_d-\pi_f,\quad s^e=\ln S^e=\alpha+\pi t.$$
$$s=\ln S,\quad s'=-\gamma(s-s^e),\quad\gamma>0.$$
Đặt $E=s-s^e$, $E_0=s_0-\alpha$, $E_\infty=-\pi/\gamma$:
$$E'= -\gamma E-\pi,$$
$$E(t)=E_\infty+(E_0-E_\infty)e^{-\gamma t},\qquad s=s^e+E.$$`,
      R`1. Từ các tỷ lệ lạm phát liên tục, tính $\pi$ theo đúng quy ước báo giá.
2. Đổi dữ kiện đầu: $s_0=\ln S_0$, $\alpha=\ln S^e(0)$.
3. Giải phương trình tuyến tính cho $s$, hoặc giải cho sai lệch $E$ theo công thức trên.
4. Nếu đề hỏi mức tỷ giá, trả về $S=e^s$.`,
      R`Khi $\pi\ne0$, $E\to-\pi/\gamma$, không về $0$ trong mô hình không can thiệp. Đừng thế mức $S_0$ vào vị trí log $s_0$.`,
    ],
    'rational-integration': [
      R`Tích phân phân thức hữu tỷ, thường gặp sau khi tách biến logistic hoặc phương trình có tích các nhân tử tuyến tính.`,
      R`$$\frac1{N(M-N)}=\frac1M\left(\frac1N+\frac1{M-N}\right),$$
$$\int\frac{dN}{N(M-N)}=\frac1M\ln\left|\frac{N}{M-N}\right|+C\quad(M\ne0).$$`,
      R`1. Nếu bậc tử không thấp hơn bậc mẫu, chia đa thức trước.
2. Phân tích mẫu; đặt tử chưa biết trên từng nhân tử, nhân mẫu chung và đồng nhất hệ số.
3. Tích phân từng hạng; nhớ $\int dN/(M-N)=-\ln|M-N|$.
4. Ghép logarit nếu thuận tiện rồi dùng dữ kiện và dấu nhánh để chọn hằng số.`,
      R`Đạo hàm kết quả rồi quy đồng để kiểm tra dấu. Các giá trị làm mẫu bằng $0$ không thuộc miền phân thức; nếu xuất phát từ ODE, xét chúng như nghiệm hằng trước phép chia.`,
    ],
    logistic: [
      'Có sức chứa và tốc độ phụ thuộc cả quy mô hiện có lẫn phần sức chứa còn lại. Không nhầm với tăng trưởng giới hạn tuyến tính.',
      R`$$N'=rN\left(1-\frac NM\right)=KN(M-N),\qquad r=KM.$$
Với $r,M>0$, $N(0)=N_0>0$:
$$\boxed{N(t)=\frac M{1+be^{-rt}},\qquad b=\frac M{N_0}-1}.$$
Trên nhánh $0<N<M$: $\ln[N/(M-N)]=rt+C$.`,
      R`1. Đọc sức chứa $M$; từ $N_0$ tính $b$. Xét riêng nghiệm $N=0$ và $N=M$.
2. Nếu có quan sát $N(T)$, giải $e^{-rT}=(M/N(T)-1)/b$ khi $b\ne0$.
3. Tìm thời gian đạt $N_*$ bằng
$$t_*=-\frac1r\ln\frac{M/N_*-1}{b},$$
với tỷ số dương, thời gian và miền hợp lệ.
4. Hỏi tăng nhanh nhất: xét $N'=rN(1-N/M)$, cực đại tại $N=M/2$, giá trị $rM/4$, nếu quỹ đạo đi qua mức ấy trong thời gian xét.`,
      R`$0<N_0<M$ thì tăng về $M$; $N_0>M$ thì giảm về $M$ cho $t\ge0$. Không thế $K$ vào chỗ $r$. Chỉ nhánh tăng đi qua $M/2$ mới có điểm uốn trong khoảng đang xét.`,
    ],
    'ppp-intervention': [
      R`PPP có tác động bên ngoài $U$; đề hỏi giải mô hình, sai lệch dài hạn hoặc chọn $U$ để bám đường cân bằng log.`,
      R`$$s'=-\gamma(s-s^e)+U,\quad s^e=\alpha+\pi t,\quad\gamma>0.$$
$$E=s-s^e,\quad E'+\gamma E=U-\pi.$$
Đặt $E_0=s(0)-\alpha$, $E_\infty=(U-\pi)/\gamma$:
$$\boxed{E(t)=E_\infty+(E_0-E_\infty)e^{-\gamma t}}.$$
$$E\to0\iff U=\pi,\qquad \frac S{S^e}=e^E.$$`,
      R`1. Ghi đúng sai lệch $E=s-s^e$; đạo hàm phải trừ thêm $(s^e)'=\pi$.
2. Giải phương trình tuyến tính cho $E$, dùng dữ kiện đầu để tìm hằng số.
3. Lấy giới hạn $E$ để trả lời câu hỏi dài hạn.
4. Chọn $U=\pi$ nếu yêu cầu sai lệch log về $0$; tính $s=s^e+E$, $S=e^s$ nếu cần.`,
      R`$E\to0$ tương đương tỷ số $S/S^e\to1$, chưa tự suy ra hiệu mức $S-S^e\to0$ khi $S^e$ tăng vô hạn. Phần giải thích sâu phân biệt ba yêu cầu này.`,
    ],
    'solow-initial-value': [
      R`Sau khi lập Solow, đề yêu cầu công thức vốn bình quân theo thời gian hoặc dùng trạng thái đầu để tìm nghiệm.`,
      R`$$k'=sAk^\alpha-ck.$$
$$c=n+\delta>0,\quad 0<\alpha<1,\quad k_0>0.$$
Đặt $v=k^{1-\alpha}$:
$$v'+(1-\alpha)cv=(1-\alpha)sA.$$
Đặt $v_*=sA/c$, $v_0=k_0^{1-\alpha}$:
$$v(t)=v_*+(v_0-v_*)e^{-(1-\alpha)c(t-t_0)},$$
$$\boxed{k(t)=[v(t)]^{1/(1-\alpha)}}.$$
Trường hợp riêng $c=0$ (không dùng mẫu $c$): $v(t)=v_0+(1-\alpha)sA(t-t_0)$, rồi trả về $k=v^{1/(1-\alpha)}$.`,
      R`1. Đọc **số mũ vốn** $\alpha$ rồi chọn $v=k^{1-\alpha}$: vốn mũ $1/2$ dùng $\sqrt{k}$; vốn mũ $2/3$ dùng $\sqrt[3]{k}$.
2. Tính $v'=(1-\alpha)k^{-\alpha}k'$ và đưa về phương trình tuyến tính trên.
3. Giải $v$, dùng $v(t_0)=k_0^{1-\alpha}$; trả về $k=v^{1/(1-\alpha)}$ trên nhánh $v>0$.
4. Nếu hỏi tổng vốn/sản lượng: $L=L_0e^{n(t-t_0)}$ với $L_0=L(t_0)$, $K=kL$, $Q=ALk^\alpha$.`,
      R`Không bỏ hệ số $1-\alpha$. Công thức này dành cho $k_0>0$; tại $k_0=0$ phải xét riêng, không khẳng định nghiệm duy nhất sau phép chia cho $k^\alpha$.`,
    ],
    'linear-fund': [
      'Quỹ có lãi liên tục và dòng gửi/rút tính theo tiền trên một đơn vị thời gian. Số dư thay đổi bởi cả lãi và dòng tiền.',
      R`$$F'=rF+a(t),\quad F(t_0)=F_0.$$
$$F(t)=e^{r(t-t_0)}\left[F_0+\int_{t_0}^{t}e^{-r(u-t_0)}a(u)\,du\right].$$
Nếu $a$ hằng, $r\ne0$: $F=F_0e^{r(t-t_0)}+\frac ar(e^{r(t-t_0)}-1)$; nếu $r=0$: $F=F_0+a(t-t_0)$.`,
      R`1. Ghi dòng gửi dương, dòng rút âm; thống nhất đơn vị của $r,a,t$.
2. Viết $F'-rF=a(t)$, nhân với $e^{-rt}$ rồi tích phân.
3. Dùng số dư ban đầu; thế thời gian hoặc giải phương trình đạt mục tiêu.
4. Nếu chỉ chấp nhận số kỳ nguyên, giải thời gian liên tục rồi xét kỳ nguyên thỏa yêu cầu.`,
      'Gửi liên tục khác gửi một khoản cuối mỗi kỳ. Không dùng công thức lãi liên tục cho đề lãi ghép rời rạc nếu chưa đổi mô hình.',
    ],
  },
};
