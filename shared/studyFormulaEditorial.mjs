// Reference-only organization. Published lessons remain editable independently.
const latex = String.raw;

export const derivativeTable = latex`Với $u=u(x)$, $v=v(x)$ khả vi; $a,c$ là hằng số.

| Hàm / phép toán | Đạo hàm | Điều kiện |
|---|---|---|
| $c$ | $0$ | $c$ không đổi |
| $u\pm v$ | $u'\pm v'$ | Hai hàm khả vi |
| $cu$ | $cu'$ | $c$ không đổi |
| $uv$ | $u'v+uv'$ | Hai hàm khả vi |
| $u/v$ | $\dfrac{u'v-uv'}{v^2}$ | $v\ne0$ |
| $u^a$ | $au^{a-1}u'$ | Trên miền hàm và đạo hàm có nghĩa |
| $\sqrt u$ | $\dfrac{u'}{2\sqrt u}$ | $u>0$ |
| $e^u$ | $e^u u'$ | $u\in\mathbb R$ |
| $a^u$ | $a^u\ln(a)u'$ | $a>0$ |
| $\ln|u|$ | $u'/u$ | $u\ne0$ |
| $\log_a u$ | $\dfrac{u'}{u\ln a}$ | $u>0$, $a>0$, $a\ne1$ |
| $\sin u$ | $u'\cos u$ | Góc tính bằng radian |
| $\cos u$ | $-u'\sin u$ | Góc tính bằng radian |
| $\tan u$ | $\dfrac{u'}{\cos^2u}$ | $\cos u\ne0$ |
| $\cot u$ | $-\dfrac{u'}{\sin^2u}$ | $\sin u\ne0$ |
| $\arctan u$ | $\dfrac{u'}{1+u^2}$ | $u\in\mathbb R$ |
| $\arcsin u$ | $\dfrac{u'}{\sqrt{1-u^2}}$ | $|u|<1$ |
| $\arccos u$ | $-\dfrac{u'}{\sqrt{1-u^2}}$ | $|u|<1$ |
| $u^v$ | $u^v\left(v'\ln u+v\dfrac{u'}u\right)$ | $u>0$ |`;

export const matrixPowers = {
  id: 'matrix-powers', title: 'Lũy thừa ma trận',
  recognition: 'Tích lặp của cùng một ma trận vuông và các quy tắc gộp số mũ.',
  conditions: 'A vuông cấp n. Số mũ âm chỉ dùng khi A khả nghịch. Quy tắc khai triển nhị thức cần AB=BA.',
  definition: latex`| Quy tắc | Công thức | Điều kiện |
|---|---|---|
| Lũy thừa không | $A^0=I_n$ | $A$ vuông |
| Gộp tích | $A^pA^q=A^{p+q}$ | $p,q\ge0$ nguyên |
| Lũy thừa của lũy thừa | $(A^p)^q=A^{pq}$ | $p,q\ge0$ nguyên |
| Số mũ âm | $A^{-p}=(A^{-1})^p$ | $A$ khả nghịch |
| Tích hai ma trận giao hoán | $(AB)^p=A^pB^p$ | $AB=BA$ |
| Bình phương tổng | $(A+B)^2=A^2+AB+BA+B^2$ | $A,B$ vuông cùng cấp |
| Nhị thức khi giao hoán | $(A+B)^p=\sum_{k=0}^{p}\binom pk A^{p-k}B^k$ | $AB=BA$, $p\ge0$ nguyên |
| Ma trận chéo | $\operatorname{diag}(d_1,\ldots,d_n)^p=\operatorname{diag}(d_1^p,\ldots,d_n^p)$ | $p\ge0$ nguyên |`,
};

// PNTA chapter 1, pp. 12–17. These patterns supplement the general power rules.
export const matrixPowerPatterns = {
  id:'matrix-power-patterns', title:'Lũy thừa: ma trận quay và ma trận lũy linh',
  recognition:'Những dạng lặp thường gặp khi tính lũy thừa cao của ma trận.',
  conditions:'Các ma trận vuông cùng cấp; n là số nguyên không âm. Công thức có N chỉ áp dụng khi đã kiểm tra N²=0.',
  definition:latex`| Dạng | Kết quả |
|---|---|
| $N^k=O$, $k\ge1$ | $N^n=O$ với mọi $n\ge k$ |
| $A=cI+N$, $N^2=O$ | $A^n=c^nI+nc^{n-1}N$ với $n\ge1$, $c\ne0$ |
| $A=I+N$, $N^2=O$ | $A^n=I+nN$ |

$$R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad R(\alpha)R(\beta)=R(\alpha+\beta).$$
$$R(\theta)^n=R(n\theta).$$
Nếu $c=0$, tính trực tiếp $N^0=I$, $N^1=N$ và $N^n=O$ với $n\ge2$ khi $N^2=O$.`,
};

// PNTA chapter 1, pp. 8–12. Matrix cancellation needs an additional hypothesis.
export const matrixProductProperties = {
  id:'matrix-product-properties', title:'Tính chất phép nhân và điều kiện rút gọn',
  recognition:'Giữ đúng thứ tự thừa số và kích thước của các ma trận trong đẳng thức.',
  conditions:'Các kích thước phải làm mọi tổng và tích trong công thức xác định. Kết luận dùng chuyển vị và tổng bình phương dưới đây dành cho ma trận thực.',
  definition:latex`| Tính chất | Công thức |
|---|---|
| Kết hợp | $(AB)C=A(BC)$ |
| Phân phối bên trái | $A(B+C)=AB+AC$ |
| Phân phối bên phải | $(A+B)C=AC+BC$ |
| Nhân với đơn vị, $A$ cỡ $m\times n$ | $I_mA=AI_n=A$ |
| Nhân với ma trận không | $A_{m\times n}O_{n\times p}=O_{m\times p}$ |
| Chuyển vị tích nhiều thừa số | $(A_1\cdots A_k)^T=A_k^T\cdots A_1^T$ |

Nói chung $AB\ne BA$. Từ $AB=O$ **không suy ra** $A=O$ hoặc $B=O$; từ $AB=AC$ cũng chưa được rút gọn $A$.
Nếu $A$ khả nghịch, nhân trái với $A^{-1}$ mới suy ra $B=C$. Tương tự, rút gọn một thừa số bên phải phải nhân nghịch đảo từ bên phải.
Với ma trận thực:
$$AA^T=O\ \Longleftrightarrow\ A=O\ \Longleftrightarrow\ A^TA=O.$$
Các phần tử đường chéo của $AA^T$ là tổng bình phương phần tử trên từng dòng của $A$.`,
};

// PNTA chapter 1, pp. 19–28; chapter 2, pp. 8–16.
export const determinantProperties = {
  id:'determinant-reference', title:'Bảng tính chất định thức',
  recognition:'Nhận diện định thức bằng không và theo dõi hệ số khi biến đổi dòng hoặc cột.',
  conditions:'A,B vuông cùng cấp n; k là số nguyên không âm. Các tính chất về dòng có phiên bản tương ứng cho cột.',
  definition:latex`| Dữ kiện / phép toán | Định thức |
|---|---|
| Một dòng bằng $0$ | $\det A=0$ |
| Hai dòng bằng nhau hoặc tỷ lệ | $\det A=0$ |
| Đổi chỗ hai dòng | Đổi dấu |
| Nhân một dòng với $c$ | Nhân định thức với $c$ |
| Cộng vào một dòng bội của dòng khác | Không đổi |
| Nhân toàn bộ ma trận với $c$ | $\det(cA)=c^n\det A$ |
| Tích | $\det(AB)=\det A\det B$ |
| Lũy thừa | $\det(A^k)=(\det A)^k$ |
| Chuyển vị | $\det(A^T)=\det A$ |
| Tam giác trên / dưới | $\det A=\prod_{i=1}^n a_{ii}$ |

**Không có quy tắc** $\det(A+B)=\det A+\det B$ cho hai ma trận bất kỳ. Khi khử về tam giác, hoàn lại dấu và hệ số đã làm thay đổi định thức.`,
};

export const systemCompatibility = {
  id:'system-compatibility', title:'Định thức Cramer khi hệ suy biến',
  recognition:'Phân biệt kết luận được ngay với trường hợp cần tiếp tục khử Gauss.',
  conditions:'Hệ vuông AX=B; D=det A, Dⱼ=det Aⱼ, trong đó Aⱼ thay cột j bằng B. Các kết luận bằng hạng áp dụng cả cho hệ chữ nhật.',
  definition:latex`| Điều kiện | Kết luận |
|---|---|
| $D\ne0$ | Duy nhất, $x_j=D_j/D$ |
| $D=0$ và có $D_j\ne0$ | Vô nghiệm |
| $D=D_1=\cdots=D_n=0$ | Chưa phân biệt vô nghiệm và vô số nghiệm; cần so hạng |

Đặt $r=r(A)$, $\bar r=r([A\mid B])$:

| So hạng | Số nghiệm |
|---|---|
| $r<\bar r$ | Vô nghiệm |
| $r=\bar r=n$ | Duy nhất |
| $r=\bar r<n$ | Vô số nghiệm, $n-r$ ẩn tự do |

Với hệ thuần nhất $AX=0$, luôn có nghiệm $0$. Với hệ chữ nhật, $r(A)=n$ chỉ bảo đảm **nhiều nhất một nghiệm** cho $AX=B$; còn phải kiểm tra tính tương thích $r(A)=r([A\mid B])$.`,
};

// PNTA chapter 2, pp. 7–8 and 36–37: feasibility is part of the model,
// not implied by an algebraic solution of AX=B.
export const systemEconomicFeasibility = {
  id:'system-economic-feasibility', title:'Hệ tuyến tính: phương án khả thi và chi phí',
  recognition:'Bài phối hợp sản phẩm hoặc nguồn lực có điều kiện số lượng không âm, đôi khi phải nguyên.',
  conditions:'Xác định đề yêu cầu đáp ứng đúng lượng hay chỉ giới hạn công suất. Quy tắc đầu mút dưới đây dành cho họ nghiệm có một tham số và hàm chi phí tuyến tính.',
  definition:latex`$$AX=B,\qquad X\ge0.$$
Nếu số lượng phải nguyên, thêm $X\in\mathbb Z^n$.
Giải hệ trước, rồi giữ những nghiệm thỏa các điều kiện thực tế. Nếu họ nghiệm có dạng
$$X=X_p+tV,$$
thì điều kiện không âm là $X_{p,i}+tV_i\ge0$ với **mọi** $i$.
Với đơn giá $c_i$, chi phí là
$$C(X)=\sum_i c_iX_i,\qquad C(t)=c^TX_p+t\,c^TV.$$

| Hệ số góc $s=c^TV$ | Chi phí nhỏ nhất trên đoạn khả thi $[t_-,t_+]$ |
|---|---|
| $s>0$ | Tại $t_-$ |
| $s<0$ | Tại $t_+$ |
| $s=0$ | Mọi phương án khả thi có cùng chi phí |

Nếu cần số lượng nguyên, chọn giá trị tham số khả thi nhỏ nhất/lớn nhất tương ứng và kiểm tra **tất cả** các thành phần của $X$ nguyên. Hệ vô số nghiệm trên $\mathbb R$ có thể chỉ còn hữu hạn phương án nguyên không âm, hoặc không có phương án nào.
Nếu đề chỉ yêu cầu không vượt nguồn lực, dùng bất đẳng thức $AX\le B$ thay vì tự đặt dấu bằng.`,
};

// Rank bounds: Petersen & Pedersen, The Matrix Cookbook, section 9.5;
// all dimensions and invertibility hypotheses are kept alongside the rules.
export const rankReference = [
  { id:'rank-invariance', title:'Những phép toán giữ nguyên hạng', recognition:'Ký hiệu r(A), R(A) và rank(A) cùng chỉ hạng của A.',
    conditions:'Xét các ma trận thực; mọi tích phải xác định. P và Q là ma trận vuông khả nghịch có kích thước phù hợp.',
    definition:latex`| Phép toán | Hạng |
|---|---|
| Chuyển vị | $r(A^T)=r(A)$ |
| Nhân với số khác không | $r(cA)=r(A)$ với $c\ne0$ |
| Nhân với không | $r(0A)=0$ |
| Nhân bên trái / bên phải bởi ma trận khả nghịch | $r(PAQ)=r(A)$ |
| Tích Gram trên số thực | $r(A^TA)=r(AA^T)=r(A)$ |` },
  { id:'rank-sum-bounds', title:'Hạng của tổng và hiệu', recognition:'So sánh hạng khi cộng hoặc trừ hai ma trận cùng kích thước.',
    conditions:'A và B cùng kích thước m×n. Các chặn đúng cho cả tổng A+B và hiệu A−B.',
    definition:latex`| Chặn | Công thức |
|---|---|
| Chặn trên | $r(A\pm B)\le r(A)+r(B)$ |
| Chặn dưới | $r(A\pm B)\ge|r(A)-r(B)|$ |
| Gộp cả kích thước | $|r(A)-r(B)|\le r(A\pm B)\le\min\{m,n,r(A)+r(B)\}$ |` },
  { id:'rank-product-bounds', title:'Hạng của tích · Sylvester và Frobenius', recognition:'So sánh hạng của tích với hạng các thừa số.',
    conditions:'A có kích thước m×n, B có kích thước n×p. Trong công thức Frobenius, thêm C sao cho BC và ABC xác định.',
    definition:latex`| Chặn | Công thức |
|---|---|
| Chặn trên của tích | $r(AB)\le\min\{r(A),r(B)\}$ |
| Sylvester · chặn dưới | $r(AB)\ge r(A)+r(B)-n$ |
| Gộp hai phía | $\max\{0,r(A)+r(B)-n\}\le r(AB)\le\min\{r(A),r(B)\}$ |
| Frobenius | $r(ABC)\ge r(AB)+r(BC)-r(B)$ |` },
  { id:'rank-block-bounds', title:'Hạng của ma trận ghép', recognition:'Ghép ngang theo cột hoặc ghép dọc theo dòng.',
    conditions:'Ghép ngang cần cùng số dòng m; ghép dọc cần cùng số cột n.',
    definition:latex`| Kiểu ghép | Chặn dưới | Chặn trên |
|---|---|---|
| Ngang $[A\;B]$ | $\max\{r(A),r(B)\}$ | $\min\{m,r(A)+r(B)\}$ |
| Dọc $\begin{bmatrix}A\\C\end{bmatrix}$ | $\max\{r(A),r(C)\}$ | $\min\{n,r(A)+r(C)\}$ |

Hạng của ma trận ghép nằm giữa hai chặn tương ứng.` },
];

// PNTA chapter 4, pp. 6–7; chapter 5, pp. 34–35 and 44–49.
export const calculusReference = [
  { id:'limits-infinity', title:'Giới hạn lũy thừa, mũ và logarit',
    recognition:'Các giới hạn tại vô cực và tại biên miền xác định.',
    conditions:'Các cơ số a dương; logarit lấy trên miền dương. Giới hạn một phía phải giữ đúng chiều tiến.',
    definition:latex`| Biểu thức | Giới hạn | Điều kiện |
|---|---|---|
| $1/t^\alpha$ | $0$ khi $t\to+\infty$ | $\alpha>0$ |
| $a^t$ | $+\infty$ khi $t\to+\infty$ | $a>1$ |
| $a^t$ | $0$ khi $t\to+\infty$ | $0<a<1$ |
| $e^t$ | $0$ khi $t\to-\infty$ | |
| $\ln t$ | $+\infty$ khi $t\to+\infty$ | $t>0$ |
| $\ln t$ | $-\infty$ khi $t\to0^+$ | $t>0$ |
| $(1+1/t)^t$ | $e$ khi $t\to\pm\infty$ | Cơ số dương khi đủ gần giới hạn |
| $f(x)g(x)$ | $0$ khi $f(x)\to0$ và $g$ bị chặn | $|g(x)|\le M$ gần điểm xét |` },
  { id:'derivative-monotonicity', title:'Dấu đạo hàm và chiều biến thiên',
    recognition:'Đọc sự tăng, giảm hoặc không đổi trên một khoảng.',
    conditions:'f khả vi trên khoảng I; giả thiết về dấu phải đúng trên cả khoảng đang xét.',
    definition:latex`| Dấu trên khoảng $I$ | Kết luận |
|---|---|
| $f'(x)>0$ với mọi $x\in I$ | $f$ tăng nghiêm ngặt |
| $f'(x)<0$ với mọi $x\in I$ | $f$ giảm nghiêm ngặt |
| $f'(x)=0$ với mọi $x\in I$ | $f$ là hàm hằng |
| $f'(x)\ge0$ với mọi $x\in I$ | $f$ không giảm |
| $f'(x)\le0$ với mọi $x\in I$ | $f$ không tăng |` },
];

// PNTA chapter 4, pp. 6–13; chapter 5, pp. 38–44 and 50–53.
export const limitTransformations = {
  id:'limit-transformations', title:'Dạng vô định và cách chuyển biểu thức',
  recognition:'Chọn dạng tương đương trước khi dùng giới hạn đặc biệt hoặc L’Hôpital.',
  conditions:'Mỗi phép biến đổi phải hợp lệ gần điểm xét. Dùng logarit cho lũy thừa thực khi cơ số dương. L’Hôpital cần đủ giả thiết riêng.',
  definition:latex`| Dạng gặp | Chuyển về |
|---|---|
| $0/0$ | Phân tích nhân tử, liên hợp hoặc giới hạn đặc biệt; có thể xét L’Hôpital |
| $\infty/\infty$ | Chia theo bậc lớn nhất hoặc xét L’Hôpital |
| $0\cdot\infty$ | $fg=f/(1/g)$ hoặc $g/(1/f)$ để tạo dạng thương |
| $\infty-\infty$ | Quy đồng, liên hợp hoặc đặt nhân tử chung |
| $1^\infty$, $0^0$, $\infty^0$ | Đặt $y=f^g>0$, xét $\ln y=g\ln f$, rồi lấy hàm mũ |

Nếu $g(x)\ln f(x)\to L$ thì $f(x)^{g(x)}\to e^L$, với quy ước mở rộng $e^{-\infty}=0$, $e^{+\infty}=+\infty$.
Riêng dạng $1^\infty$, khi $f\to1$:
$$\ln f\sim f-1,\qquad g(f-1)\to L\ \Longrightarrow\ f^g\to e^L.$$
Không thay tương đương riêng từng số hạng trong một hiệu nếu các hạng chính có thể triệt tiêu.`,
};

// PNTA chapter 4, p. 17; chapter 5, pp. 1–7.
export const continuityReference = {
  id:'continuity-reference', title:'Liên tục, khả vi và các phép toán',
  recognition:'Các điều kiện ở điểm ghép và ở hai đầu mút của một đoạn.',
  conditions:'Giới hạn và đạo hàm được xét theo miền xác định. Khả vi hai phía áp dụng tại điểm nội bộ; tại đầu mút dùng phía thuộc đoạn.',
  definition:latex`| Nội dung | Điều kiện / kết luận |
|---|---|
| Liên tục tại điểm nội bộ $x_0$ | $\lim_{x\to x_0^-}f(x)=f(x_0)=\lim_{x\to x_0^+}f(x)$ |
| Liên tục trên đoạn $[a,b]$ | Liên tục trên $(a,b)$; $\lim_{x\to a^+}f(x)=f(a)$, $\lim_{x\to b^-}f(x)=f(b)$ |
| Khả vi tại $x_0$ | $f'_-(x_0)=f'_+(x_0)$ và cùng hữu hạn |
| Quan hệ cần nhớ | Khả vi tại $x_0$ ⇒ liên tục tại $x_0$; chiều ngược lại không đúng |
| Tổng, hiệu, tích | Giữ liên tục tại điểm nếu các hàm thành phần liên tục tại điểm đó |
| Thương $f/g$ | Thêm $g(x_0)\ne0$ |
| Hợp $F\circ g$ | $g$ liên tục tại $x_0$, $F$ liên tục tại $g(x_0)$ |

Ví dụ $f(x)=\lvert x\rvert$ liên tục tại $0$ nhưng $f'_-(0)=-1$, $f'_+(0)=1$, nên không khả vi tại $0$.
Đạo hàm tồn tại chưa tự bảo đảm đạo hàm liên tục; muốn dùng giả thiết $C^1$ hoặc $C^2$ phải kiểm tra thêm.`,
};

export const oneVariableGlobal = {
  id:'one-variable-global', title:'GTLN, GTNN và dấu đạo hàm cấp hai',
  recognition:'Phân biệt cực trị tại một điểm với giá trị lớn nhất, nhỏ nhất trên toàn miền.',
  conditions:'Trên đoạn [a,b], f liên tục; đạo hàm được dùng tại các điểm trong đoạn mà nó tồn tại. Tiêu chuẩn lồi/lõm áp dụng trên cả khoảng I.',
  definition:latex`Trên đoạn $[a,b]$, lập tập ứng viên gồm hai đầu mút, các điểm trong đoạn thỏa $f'=0$ và các điểm không khả vi thuộc miền. Tính giá trị hàm tại các ứng viên rồi so sánh.

| Giả thiết trên **mọi** $x\in I$ | Tại điểm $x_0\in I$, $f'(x_0)=0$ |
|---|---|
| $f''(x)\ge0$ | $x_0$ là điểm nhỏ nhất toàn cục trên $I$ |
| $f''(x)\le0$ | $x_0$ là điểm lớn nhất toàn cục trên $I$ |
| $f''(x)>0$ | Điểm nhỏ nhất toàn cục là duy nhất |
| $f''(x)<0$ | Điểm lớn nhất toàn cục là duy nhất |

Chỉ biết $f''(x_0)>0$ hoặc $<0$ tại một điểm dừng thì mới có kết luận **cực trị địa phương**. Trên miền mở hoặc vô hạn, còn xét giới hạn ở biên; cận trên/cận dưới có thể không đạt được.`,
};

export const formulaOverrides = {
  'chuyen-de-5/section-4': {
    definition:latex`$$dy=f'(x_0)dx,\qquad \Delta y=f(x_0+dx)-f(x_0)\approx dy.$$
$$f(x_0+dx)\approx f(x_0)+f'(x_0)dx.$$
Với $f(x_0)\ne0$, **mức biến thiên tương đối** được ước lượng bằng
$$\frac{\Delta y}{f(x_0)}\approx\frac{dy}{f(x_0)};\qquad \text{phần trăm biến thiên}\approx\frac{dy}{f(x_0)}\,100\%.$$
Đây không phải sai số của phép xấp xỉ. Đặt $L=f(x_0)+dy$, sai số tuyệt đối của giá trị xấp xỉ là
$$E_{\mathrm{abs}}=\lvert f(x_0+dx)-L\rvert.$$
Nếu $f\in C^2$ trên lân cận đoạn nối $x_0$ và $x_0+dx$, $\lvert f''\rvert\le M$ trên đoạn đó thì
$$E_{\mathrm{abs}}\le\frac{M(dx)^2}{2}.$$
Sai số tương đối là $E_{\mathrm{abs}}/\lvert f(x_0+dx)\rvert$ khi giá trị thật khác $0$.`,
  },
  'chuyen-de-8/section-2': {
    definition:latex`$$H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix},\qquad H_1=f_{xx},\qquad H_2=\det H=f_{xx}f_{yy}-f_{xy}^2.$$
Trong các công thức dùng ký hiệu $D$, ta có $D=H_2$. Tính tất cả đại lượng tại cùng điểm dừng:

| Điều kiện | Phân loại |
|---|---|
| $H_2>0$, $H_1>0$ | Cực tiểu địa phương |
| $H_2>0$, $H_1<0$ | Cực đại địa phương |
| $H_2<0$ | Điểm yên ngựa, không cực trị |
| $H_2=0$ | Chưa kết luận; khảo sát trực tiếp độ tăng của hàm |`,
  },
  'chuyen-de-8/convex-global': {
    definition:latex`Trên miền $\Omega$ mở và lồi, $f\in C^2(\Omega)$:

| Điều kiện tại **mọi điểm** trong $\Omega$ | Kết luận |
|---|---|
| $H\succeq0$ | $f$ lồi; điểm dừng là điểm nhỏ nhất toàn cục |
| $H\preceq0$ | $f$ lõm; điểm dừng là điểm lớn nhất toàn cục |
| $H\succ0$ | $f$ lồi nghiêm ngặt; điểm nhỏ nhất nếu có là duy nhất |
| $H\prec0$ | $f$ lõm nghiêm ngặt; điểm lớn nhất nếu có là duy nhất |

Với hai biến, $H_1=f_{xx}$, $H_2=f_{xx}f_{yy}-f_{xy}^2$:

| Loại Hessian | Điều kiện tương đương |
|---|---|
| Xác định dương | $H_1>0$, $H_2>0$ |
| Xác định âm | $H_1<0$, $H_2>0$ |
| Nửa xác định dương | $f_{xx}\ge0$, $f_{yy}\ge0$, $H_2\ge0$ |
| Nửa xác định âm | $f_{xx}\le0$, $f_{yy}\le0$, $H_2\ge0$ |

Trong trường hợp $H_2=0$, không được chỉ xét dấu $H_1$ để kết luận nửa xác định. Các điều kiện trên toàn miền khác với bảng phân loại địa phương tại một điểm.`,
  },
  'chuyen-de-10/section-1': {
    title:'Bảng nguyên hàm cơ bản',
    definition:latex`$$\int f(x)\,dx=F(x)+C\quad\Longleftrightarrow\quad F'(x)=f(x).$$
Với $u$ là biến lấy tích phân, $a>0$, các công thức dưới đây đều cộng hằng số $C$:

| Hàm dưới dấu tích phân | Nguyên hàm | Điều kiện |
|---|---|---|
| $u^\alpha$ | $u^{\alpha+1}/(\alpha+1)$ | $\alpha\ne-1$, trên khoảng có nghĩa |
| $1/u$ | $\ln\lvert u\rvert$ | $u\ne0$ |
| $e^u$ | $e^u$ | |
| $a^u$ | $a^u/\ln a$ | $a\ne1$ |
| $\cos u$ | $\sin u$ | |
| $\sin u$ | $-\cos u$ | |
| $1/\cos^2u$ | $\tan u$ | $\cos u\ne0$ |
| $1/\sin^2u$ | $-\cot u$ | $\sin u\ne0$ |
| $1/(a^2+u^2)$ | $\dfrac1a\arctan(u/a)$ | $a>0$ |
| $1/\sqrt{a^2-u^2}$ | $\arcsin(u/a)$ | $\lvert u\rvert<a$ |

$$\int[cf(x)+dg(x)]\,dx=c\int f(x)\,dx+d\int g(x)\,dx.$$
Đổi biến $u=\varphi(x)$ cần $du=\varphi'(x)dx$; thay đồng bộ cả biểu thức và vi phân.
$$\int f(\varphi(x))\varphi'(x)\,dx=F(\varphi(x))+C.$$
Với $f$ liên tục trên $[a,b]$ và $F'=f$:
$$\int_a^b f(x)\,dx=F(b)-F(a).$$
Đổi biến trong tích phân xác định thì đổi cả hai cận sang biến mới; nếu trả về biến cũ trước khi thế cận, dùng cận cũ.`,
  },
  'chuyen-de-5/higher-derivatives': {
    definition:latex`Với $n\ge1$ nguyên, $a,b$ là hằng số:

| Hàm | Đạo hàm cấp $n$ | Điều kiện |
|---|---|---|
| $e^{ax+b}$ | $a^ne^{ax+b}$ | $x\in\mathbb R$ |
| $x^\alpha$ | $\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n}$ | Trên miền đạo hàm có nghĩa |
| $\ln(ax+b)$ | $(-1)^{n-1}(n-1)!\dfrac{a^n}{(ax+b)^n}$ | $ax+b>0$ |
| $\sin(ax+b)$ | $a^n\sin(ax+b+n\pi/2)$ | Góc tính bằng radian |
| $\cos(ax+b)$ | $a^n\cos(ax+b+n\pi/2)$ | Góc tính bằng radian |
| $uv$ · Leibniz | $\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$ | $u,v$ có đạo hàm đến cấp $n$ |

Với đa thức bậc $m$, đạo hàm cấp $n>m$ bằng $0$.`,
  },
  'chuyen-de-5/taylor-maclaurin': {
    definition:latex`Khai triển tại $a$, với $h=x-a$:
$$f(a+h)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}h^k+R_n.$$
$$R_n=\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1},\qquad |R_n|\le\frac{M|h|^{n+1}}{(n+1)!}.$$
$\xi$ nằm giữa $a$ và $a+h$; $M$ chặn trên của $|f^{(n+1)}|$ trên đoạn đó. Với dạng Peano: $R_n=o(h^n)$ khi $f\in C^n$ gần $a$.

| Hàm | Maclaurin thường dùng | Miền của chuỗi vô hạn |
|---|---|---|
| $e^x$ | $\sum_{k=0}^{\infty}x^k/k!$ | $x\in\mathbb R$ |
| $\sin x$ | $\sum_{k=0}^{\infty}(-1)^kx^{2k+1}/(2k+1)!$ | $x\in\mathbb R$ |
| $\cos x$ | $\sum_{k=0}^{\infty}(-1)^kx^{2k}/(2k)!$ | $x\in\mathbb R$ |
| $\ln(1+x)$ | $\sum_{k=1}^{\infty}(-1)^{k-1}x^k/k$ | $-1<x\le1$ |
| $(1+x)^\alpha$ | $\sum_{k=0}^{\infty}\binom\alpha k x^k$ | $|x|<1$; số mũ nguyên không âm cho đa thức |

Cắt ở bậc cần dùng và giữ phần dư khi phải đánh giá sai số.`,
    conditions:'Phần dư Lagrange dùng f có đạo hàm đến cấp n+1 trên khoảng chứa đoạn nối a và x; chặn M phải áp dụng trên toàn đoạn. Với khai triển Peano dùng giả thiết Cⁿ gần điểm khai triển.',
  },
};

// Updated chapter 7, pp. 41–47 uses this substitution in the Solow model.
export const bernoulliReference = {
  id:'ode-bernoulli', title:'Dạng Bernoulli và phép đổi biến trong Solow',
  recognition:'Lũy thừa của ẩn xuất hiện cạnh một phương trình tuyến tính cấp một.',
  conditions:'p,q liên tục trên khoảng xét. Với số mũ thực, chọn nhánh mà các lũy thừa có nghĩa; kiểm tra nghiệm hằng trước khi chia cho y.',
  definition:latex`$$y'+p(x)y=q(x)y^\alpha,\qquad \alpha\ne0,1.$$
Trên nhánh $y\ne0$, đặt $v=y^{1-\alpha}$:
$$v'=(1-\alpha)y^{-\alpha}y',\qquad v'+(1-\alpha)p(x)v=(1-\alpha)q(x).$$
Giải phương trình tuyến tính theo $v$, rồi trả về nhánh $y$ phù hợp. Nếu $\alpha=0$, phương trình đã tuyến tính; nếu $\alpha=1$, gộp thành $y'+(p-q)y=0$.

Trong dạng Solow của tài liệu: $k'+ck=sk^\alpha$, $k>0$, $0<\alpha<1$:
$$u=k^{1-\alpha}\quad\Longrightarrow\quad u'+(1-\alpha)cu=(1-\alpha)s.$$
Mô hình cơ bản dùng $k=K/L$, $c=\eta+\delta$. Mô hình lao động hiệu quả dùng $k=K/(AL)$, $c=\eta+\delta+\gamma$, với $A'=\gamma A$. $A(t)$ là công nghệ biến thiên, không phải một hệ số hằng nhân vào vế phải.
Nghiệm $y\equiv0$ hoặc $k\equiv0$ chỉ được nhận khi biểu thức gốc xác định và thỏa phương trình.`,
};

// PNTA chapter 7, pp. 38–57: this whole second-order block was absent
// from the initial study reference, which only exposed first-order ODEs.
export const secondOrderReference = [
  { id:'ode-second-order', title:'PTVP cấp hai · phương trình đặc trưng',
    recognition:'Phương trình tuyến tính cấp hai có hệ số hằng.',
    conditions:'Chuẩn hóa hệ số của y″ về 1; a,b là hằng số. Vế phải f liên tục trên khoảng xét.',
    definition:latex`$$y''+ay'+by=f(x),\qquad \lambda^2+a\lambda+b=0.$$

| Nghiệm đặc trưng | Nghiệm thuần nhất $y_h$ |
|---|---|
| Hai nghiệm thực phân biệt $\lambda_1\ne\lambda_2$ | $C_1e^{\lambda_1x}+C_2e^{\lambda_2x}$ |
| Nghiệm kép $\lambda_0$ | $(C_1+C_2x)e^{\lambda_0x}$ |
| Hai nghiệm phức $\alpha\pm i\beta$, $\beta>0$ | $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

Nếu $y_p$ là một nghiệm riêng của phương trình không thuần nhất thì $y=y_h+y_p$. Hai điều kiện $y(x_0)=y_0$, $y'(x_0)=v_0$ xác định hai hằng số $C_1,C_2$.` },
  { id:'ode-second-particular', title:'Chọn dạng nghiệm riêng · hệ số bất định',
    recognition:'Vế phải là đa thức, mũ hoặc lượng giác nhân đa thức.',
    conditions:'Dùng cho phương trình y″+ay′+by=f(x) với a,b hằng. Ở dòng lượng giác, β>0. s là bội của nghiệm liên quan trong đa thức đặc trưng; không phải số mũ tự chọn.',
    definition:latex`| Vế phải $f(x)$ | Dạng thử $y_p$ | Quy tắc chọn $s$ |
|---|---|---|
| $e^{\alpha x}P_n(x)$ | $x^se^{\alpha x}Q_n(x)$ | $s=0,1,2$ theo bội của $\alpha$ |
| Đa thức $P_n(x)$ | $x^sQ_n(x)$ | Xét nghiệm $\lambda=0$ |
| $ce^{\alpha x}$ | $Ax^se^{\alpha x}$ | $P_n$ bậc $0$ |
| $e^{\alpha x}[P_m(x)\cos\beta x+Q_n(x)\sin\beta x]$ | $x^se^{\alpha x}[U_N(x)\cos\beta x+V_N(x)\sin\beta x]$ | $N=\max(m,n)$; $s=0$ hoặc $1$ theo bội của $\alpha+i\beta$ |

Các đa thức thử có đầy đủ hệ số đến bậc chỉ định. Lấy đạo hàm, thế vào phương trình rồi đồng nhất hệ số. Với lượng giác, giữ cả sin và cos trong dạng thử, kể cả khi vế phải chỉ có một loại.` },
  { id:'ode-variation-parameters', title:'Biến thiên hằng số · cấp hai',
    recognition:'Tìm nghiệm riêng khi vế phải không thuộc các dạng thử đơn giản.',
    conditions:'y₁,y₂ là hai nghiệm độc lập của phương trình thuần nhất; W khác 0 trên khoảng xét. Phương trình đã có hệ số y″ bằng 1.',
    definition:latex`Đặt $y_p=u_1(x)y_1(x)+u_2(x)y_2(x)$ và
$$\begin{cases}u_1'y_1+u_2'y_2=0,\\u_1'y_1'+u_2'y_2'=f(x).\end{cases}$$
$$W=y_1y_2'-y_1'y_2,\qquad u_1'=-\frac{y_2f}{W},\qquad u_2'=\frac{y_1f}{W}.$$
$$y_p=-y_1\int\frac{y_2f}{W}\,dx+y_2\int\frac{y_1f}{W}\,dx.$$
Các hằng số sinh ra khi lấy nguyên hàm được gộp vào $y_h$.` },
  { id:'ode-superposition', title:'Nguyên lý chồng chất nghiệm riêng',
    recognition:'Tách vế phải thành những phần dễ tìm nghiệm riêng.',
    conditions:'Các phương trình phải cùng toán tử tuyến tính L[y]=y″+ay′+by. Tổng nghiệm thuần nhất được thêm một lần.',
    definition:latex`$$L[y_{p,1}]=f_1,\quad L[y_{p,2}]=f_2\quad\Longrightarrow\quad L[c_1y_{p,1}+c_2y_{p,2}]=c_1f_1+c_2f_2.$$
Với $f=\sum_j f_j$, chọn $y_p=\sum_j y_{p,j}$, rồi viết $y=y_h+y_p$.` },
];
