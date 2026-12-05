// Practical reference wording requested by the course author. These overrides
// are shared by the protected API and remain separate from editable lessons.
const math = String.raw;

const rowOperations = math`Gọi $A'$ là ma trận sau **một** phép biến đổi, $i\ne j$:

| Phép biến đổi dòng | Hạng | Định thức, nếu $A$ vuông |
|---|---|---|
| $R_i\leftrightarrow R_j$ | $r(A')=r(A)$ | $\det A'=-\det A$ |
| $R_i\leftarrow\alpha R_i$, $\alpha\ne0$ | $r(A')=r(A)$ | $\det A'=\alpha\det A$ |
| $R_i\leftarrow R_i+\beta R_j$ | $r(A')=r(A)$ | $\det A'=\det A$ |
| $R_i\leftarrow\alpha R_i+\beta R_j$, $\alpha\ne0$ | $r(A')=r(A)$ | $\boxed{\det A'=\alpha\det A}$ |

**Phép biến đổi sơ cấp giữ nguyên hạng, nhưng có thể làm đổi định thức.** Phép cuối là nhân dòng $i$ với $\alpha$, rồi cộng $\beta$ lần dòng $j$; dòng $j$ giữ nguyên. Với $\alpha=0$, phép này không còn là phép biến đổi sơ cấp khả nghịch và có thể làm giảm hạng.
Ví dụ $R_2\leftarrow3R_2-2R_1$: hạng không đổi, định thức mới gấp $3$ lần định thức cũ.
Nếu $A\longrightarrow U$ qua $s$ lần đổi dòng và các bước có hệ số nhân dòng $\alpha_1,\ldots,\alpha_k\ne0$:
$$\det U=(-1)^s\left(\prod_{\ell=1}^k\alpha_\ell\right)\det A,\qquad \det A=\frac{(-1)^s\prod_i u_{ii}}{\prod_{\ell=1}^k\alpha_\ell}.$$
Công thức cuối dùng khi $U$ tam giác. Khử hệ phương trình phải làm cùng phép biến đổi trên **toàn bộ** $[A\mid B]$; giữ hạng chưa đủ để tùy ý biến đổi cột của hệ.`;

export const matrixFamilies = {
  id:'matrix-families', title:'Các dạng ma trận thường gặp',
  recognition:'Nhận diện qua vị trí phần tử bằng 0, đường chéo hoặc tính đối xứng.',
  conditions:'Ma trận tam giác, đường chéo, đơn vị và đối xứng đều vuông. Ma trận không và bậc thang có thể chữ nhật.',
  definition:math`| Dạng | Điều kiện nhận diện | Nhận xét |
|---|---|---|
| Ma trận không $O_{m\times n}$ · zero matrix | $a_{ij}=0$ với mọi $i,j$ | $r(O)=0$ |
| Ma trận đơn vị $I_n$ · identity matrix | $a_{ii}=1$; $a_{ij}=0$ khi $i\ne j$ | $AI_n=A$, $I_nA=A$ khi đúng kích thước |
| Tam giác trên · upper triangular | $a_{ij}=0$ khi $i>j$ | Mọi ô dưới chéo chính bằng $0$ |
| Tam giác dưới · lower triangular | $a_{ij}=0$ khi $i<j$ | Mọi ô trên chéo chính bằng $0$ |
| Đường chéo · diagonal matrix | $a_{ij}=0$ khi $i\ne j$ | Đồng thời là tam giác trên và dưới |
| Đối xứng · symmetric matrix | $A^T=A$, tức $a_{ij}=a_{ji}$ | Các ô đối xứng qua chéo chính bằng nhau |
| Bậc thang dòng · row echelon form | Dòng $0$ ở cuối; trụ mỗi dòng sau nằm bên phải trụ dòng trước; dưới mỗi trụ bằng $0$ | Hạng bằng số dòng khác $0$ |

Ma trận tam giác vuông là dạng bậc thang khi các trụ thỏa đúng quy tắc dịch sang phải; không đồng nhất hai khái niệm chỉ vì nhìn thấy nhiều số $0$.
Với ma trận tam giác hoặc đường chéo: $\det A=\prod_i a_{ii}$.`,
};

export const systemFiveCases = math`Xét hệ vuông $A(m)X=B(m)$ có $n$ ẩn, tham số thuộc miền $\Omega$. Đặt
$$D(m)=\det A(m),\qquad S=\{m\in\Omega:D(m)=0\}.$$
**Định thức trước, xét từng giá trị suy biến sau.** Với mỗi $m\in S$, thế vào **hệ gốc**, rồi đặt $r=r(A)$, $\bar r=r([A\mid B])$:

| Dạng bài | Điều kiện / cách chọn tham số |
|---|---|
| 1. Nghiệm duy nhất · unique solution | $D(m)\ne0$, tức $m\in\Omega\setminus S$ |
| 2. Vô số nghiệm **hoặc** vô nghiệm · singular case | $D(m)=0$, tức $m\in S$; đây mới là nhóm cần phân loại tiếp |
| 3. Vô số nghiệm · infinitely many solutions | Trong $S$, nhận đúng các $m$ cho $r=\bar r<n$ |
| 4. Vô nghiệm · no solution | Trong $S$, nhận đúng các $m$ cho $r<\bar r$ |
| 5. Có nghiệm · consistent system | Lấy hợp dạng 1 và dạng 3, hoặc lấy phần bù của dạng 4 trong $\Omega$ |

Đặt $S_{\infty}$ là tập ở dạng 3 và $S_{\varnothing}$ là tập ở dạng 4:
$$S=S_{\infty}\cup S_{\varnothing},\qquad S_{\infty}\cap S_{\varnothing}=\varnothing,$$
$$S_{\mathrm{co\ nghiem}}=(\Omega\setminus S)\cup S_{\infty}=\Omega\setminus S_{\varnothing}.$$
**Tự luận:** tính $D(m)$, tách nhánh $D\ne0$; tại từng nghiệm của $D=0$, khử $[A\mid B]$ để chứng minh kết luận bằng hạng. Nếu cần, dùng định thức con khác $0$ để xác định hạng.
**Trắc nghiệm:** vẫn giải $D(m)=0$ trước, thay từng giá trị cụ thể vào hệ rồi dùng fx-580VN X như mục ngay dưới.
Số nghiệm của phương trình $D(m)=0$ không quyết định việc có đủ cả hai loại vô nghiệm/vô số nghiệm. Hai giá trị tham số có thể cho cùng một loại; phải thử từng giá trị. Nếu $D\equiv0$, cần biện luận hạng theo tham số, không thể thử hữu hạn vài giá trị để kết luận toàn bộ.`;

export const casioSystems = {
  id:'system-casio-580', title:'fx-580VN X · kiểm tra từng giá trị tham số',
  recognition:'Sau khi tìm được các giá trị làm định thức bằng 0, giải hệ có hệ số cụ thể để chọn đáp án.',
  conditions:'Equation/Func hỗ trợ hệ 2, 3 hoặc 4 ẩn. Thay hết tham số trước khi nhập; giữ cùng thứ tự các ẩn và cả vế phải.',
  definition:math`### Thao tác trên fx-580VN X
1. Tính $D(m)=\det A(m)$ và giải $D(m)=0$ để có các giá trị cần kiểm tra.
2. Với từng $m=m_k$, thay vào tất cả hệ số và vế phải của **hệ gốc**.
3. Bấm **MENU → Equation/Func (Phương trình/Hàm số) → 1: Simul Equation → số ẩn 2, 3 hoặc 4**. Với hệ ba ẩn, chọn **3**.
4. Nhập theo từng dòng: hệ số của $x$, $y$, $z$, rồi vế phải; nhấn **=** sau mỗi số. Ô nào thiếu ẩn thì nhập **0**.
5. Nhập đủ các dòng, nhấn **=** để xem kết quả. Lặp lại cho từng giá trị $m_k$.

| Màn hình kết quả | Nhận vào dạng bài |
|---|---|
| Infinite Solution / Infinite Sol | Vô số nghiệm → dạng 3 |
| No Solution | Vô nghiệm → dạng 4 |
| Hiện lần lượt $x,y,z$ (hoặc số ẩn tương ứng) | Nghiệm duy nhất → dạng 1 |

### Mẫu nhập cho hệ ba ẩn
$$\begin{cases}a_1x+b_1y+c_1z=d_1,\\a_2x+b_2y+c_2z=d_2,\\a_3x+b_3y+c_3z=d_3.\end{cases}$$

| Dòng | Chuỗi hệ số cần nhập |
|---|---|
| 1 | $a_1$ **=** $b_1$ **=** $c_1$ **=** $d_1$ **=** |
| 2 | $a_2$ **=** $b_2$ **=** $c_2$ **=** $d_2$ **=** |
| 3 | $a_3$ **=** $b_3$ **=** $c_3$ **=** $d_3$ **=** |

Dùng phân số hoặc căn chính xác khi có thể; không làm tròn sớm giá trị tham số. Nếu giá trị đã biết làm $D=0$ mà máy lại trả nghiệm duy nhất, kiểm tra phép thay, thứ tự ô nhập và sai số số học; không đổi kết luận đại số chỉ vì một lần bấm máy.
Trong tự luận, trình bày bằng khử Gauss/hạng; kết quả máy dùng để đối chiếu.
[Hướng dẫn Equation/Func chính thức của Casio](https://support.casio.com/global/vi/fx/manual/fx-580VNX_VI/using_calculation_modes/equation_calculations/).`,
};

export const casioSystemExample = {
  id:'system-casio-example', title:'Ví dụ 5 dạng bài · thay tham số rồi bấm máy',
  recognition:'Một hệ hai ẩn minh họa cách tách hai giá trị suy biến và kết luận đủ năm yêu cầu.',
  conditions:'Ví dụ minh họa trên số thực. Dùng MENU → Equation/Func → 1: Simul Equation → 2 cho hai ẩn.',
  definition:math`$$\begin{cases}x+y=1,\\x+m^2y=m.\end{cases}\qquad D(m)=\begin{vmatrix}1&1\\1&m^2\end{vmatrix}=m^2-1.$$
Giải $D(m)=0$ được $m=1$ hoặc $m=-1$. Chọn hệ **2 ẩn** trên fx-580VN X rồi nhập lần lượt các hệ số theo bảng:

| Giá trị thay | Dòng 1: hệ số $x$, $y$, vế phải | Dòng 2: hệ số $x$, $y$, vế phải | Kết luận |
|---|---|---|---|
| $m=1$ | **1 = 1 = 1 =** | **1 = 1 = 1 =** | Infinite Solution: vô số nghiệm |
| $m=-1$ | **1 = 1 = 1 =** | **1 = 1 = (−1) =** | No Solution: vô nghiệm |

Với $m=-1$, dùng phím dấu âm **(−)** để nhập vế phải $-1$. Trong tự luận, hai phương trình trùng nhau khi $m=1$; chúng mâu thuẫn $x+y=1$ và $x+y=-1$ khi $m=-1$.

| Dạng yêu cầu | Tập tham số nhận được |
|---|---|
| 1. Duy nhất | $m\ne-1$, $m\ne1$ |
| 2. Vô số nghiệm hoặc vô nghiệm | $m\in\{-1,1\}$ |
| 3. Vô số nghiệm | $m=1$ |
| 4. Vô nghiệm | $m=-1$ |
| 5. Có nghiệm | $m\ne-1$ |

Ở nhánh duy nhất, $y=1/(m+1)$ và $x=m/(m+1)$, với điều kiện **vẫn phải giữ $m\ne\pm1$** từ bước chia. Không dùng công thức của nhánh này để loại mất họ nghiệm tại $m=1$.`,
};

export const integralFamilies = {
  id:'integration-function-families', title:'Nhận diện đa thức, mũ, logarit và lượng giác',
  recognition:'Nhìn vị trí của biến trước khi chọn đổi biến hay tích phân từng phần.',
  conditions:'Kiểm tra miền xác định; với hàm lượng giác, góc tính bằng radian. Hằng số đứng trước không làm đổi nhóm hàm.',
  definition:math`| Nhóm hàm | Ví dụ | Nhận diện |
|---|---|---|
| Đa thức · polynomial | $x^3-2x+1$, $(2x+1)^4$ | Tổng hữu hạn các lũy thừa nguyên không âm của $x$ |
| Mũ · exponential | $e^{2x}$, $3^x$ | Biến nằm ở số mũ, cơ số là hằng số dương khác $1$ |
| Logarit · logarithmic | $\ln x$, $\log_2x$ | Biến nằm trong logarit |
| Lượng giác · trigonometric | $\sin x$, $\cos(2x)$, $\tan x$ | Hàm sin, cos, tan, cot của một biểu thức |
| Lũy thừa / căn · power / radical | $x^{-2}$, $\sqrt{x}$, $x^{1/3}$ | Không phải đa thức nếu số mũ không nguyên không âm |
| Phân thức hữu tỷ · rational | $(x+1)/(x^2+1)$ | Thương của hai đa thức |

Phân biệt $x^3$ (đa thức), $3^x$ (mũ) và $x^x$ (cả cơ số lẫn số mũ phụ thuộc biến). Không áp trực tiếp một quy tắc dành cho $a^x$ hoặc $x^a$ lên $x^x$.`,
};

export const integrationSubstitution = {
  id:'integration-substitution', title:'Đổi biến · substitution: nhận dạng và mẹo đặt',
  recognition:'Tìm một biểu thức đi cùng đạo hàm của nó; thay đồng bộ cả hàm và vi phân.',
  conditions:'Làm trên từng khoảng mà phép đổi biến và biểu thức gốc có nghĩa. Nếu đổi biến không đơn ánh, chọn nhánh phù hợp.',
  definition:math`$$u=g(x),\qquad du=g'(x)\,dx,\qquad \int F(g(x))g'(x)\,dx=\int F(u)\,du.$$

| Dạng nhận diện | Đặt | Kết quả / mẹo |
|---|---|---|
| $g'(x)[g(x)]^a$ | $u=g(x)$ | $u^{a+1}/(a+1)+C$, $a\ne-1$ |
| $g'(x)/g(x)$ | $u=g(x)$ | $\ln\lvert g(x)\rvert+C$ |
| $g'(x)e^{g(x)}$ | $u=g(x)$ | $e^{g(x)}+C$ |
| $g'(x)\cos g(x)$ | $u=g(x)$ | $\sin g(x)+C$ |
| $g'(x)\sin g(x)$ | $u=g(x)$ | $-\cos g(x)+C$ |
| $g'(x)/(1+g(x)^2)$ | $u=g(x)$ | $\arctan g(x)+C$ |
| $x\,F(x^2+c)$ | $u=x^2+c$ | $x\,dx=du/2$; giữ hệ số $1/2$ |
| $F(\ln x)\,dx/x$ | $u=\ln x$ | $du=dx/x$, $x>0$ |
| $e^xF(e^x)\,dx$ | $u=e^x$ | $du=e^x dx$ |

**Ba bước:** chọn $u$ → tính $du$ và đổi hết sang $u$ → lấy nguyên hàm rồi trả về $x$.
Ví dụ:
$$\int\frac{x}{x^2+1}\,dx=\frac12\int\frac{du}{u}=\frac12\ln(x^2+1)+C,\qquad u=x^2+1.$$
Nếu tử là $\alpha g'(x)$, chỉ cần đưa hệ số $\alpha$ ra ngoài. Nếu tử chưa đúng đạo hàm mẫu, thử tách tử thành một bội của đạo hàm mẫu cộng phần dư; xử lý hai phần riêng.
Với tích phân xác định:
$$\int_a^b F(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}F(u)\,du.$$
Chọn căn thức $u=\sqrt{ax+b}$ thì viết lại $x=(u^2-b)/a$ và $dx=2u\,du/a$ ($a\ne0$). Đừng chỉ đổi căn mà bỏ quên $dx$; không trộn cận của $x$ với biến $u$.`,
};

export const practiceOverrides = {
  'chuyen-de-1/row-operations': {
    title:'Khử dòng: hạng và định thức thay đổi thế nào?',
    recognition:'So sánh tác động của cùng một phép khử lên hạng và định thức.',
    definition:rowOperations,
    conditions:math`$i\ne j$; $\alpha\ne0$ khi dùng để giữ hạng hoặc tập nghiệm. Định thức chỉ xét cho ma trận vuông; các quy tắc định thức có phiên bản tương ứng theo cột.`,
  },
  'chuyen-de-1/determinant-reference': {
    definition:math`Gọi $A'$ là ma trận sau phép biến đổi, $i\ne j$:

| Dữ kiện / phép toán | Minh họa bằng ký hiệu | Kết quả |
|---|---|---|
| Một dòng bằng không | $R_i=0$ | $\det A=0$ |
| Hai dòng tỷ lệ | $R_i=cR_j$ | $\det A=0$ |
| Đổi chỗ hai dòng | $R_i\leftrightarrow R_j$ | $\det A'=-\det A$ |
| Nhân riêng một dòng | $R_i\leftarrow cR_i$ | $\det A'=c\det A$ |
| Cộng bội của dòng khác | $R_i\leftarrow R_i+\beta R_j$ | $\det A'=\det A$ |
| Kết hợp nhân và cộng dòng | $R_i\leftarrow\alpha R_i+\beta R_j$ | $\det A'=\alpha\det A$ |
| Nhân toàn bộ ma trận | $A'=cA$, $A$ cấp $n$ | $\det A'=c^n\det A$ |
| Tích | $AB$ | $\det(AB)=\det A\det B$ |
| Lũy thừa | $A^k$ | $\det(A^k)=(\det A)^k$ |
| Chuyển vị | $A^T$ | $\det(A^T)=\det A$ |
| Tam giác trên / dưới | $a_{ij}=0$ khi $i>j$ hoặc khi $i<j$ | $\det A=\prod_i a_{ii}$ |

Không có quy tắc tổng quát $\det(A+B)=\det A+\det B$. Các công thức định thức nhân dòng vẫn đúng khi hệ số bằng $0$, nhưng khi ấy phép biến đổi có thể không giữ hạng.`,
  },
  'chuyen-de-2/section-2': {
    title:'Ma trận phụ hợp và nghịch đảo',
    conditions:math`$A$ vuông cấp $n\ge2$; $M_{ij}$ là ma trận bỏ dòng $i$, cột $j$. $P_A$ xác định kể cả khi $A$ suy biến; phép chia để tìm nghịch đảo cần $\det A\ne0$.`,
    definition:math`Phần bù đại số $C_{ij}$ và ma trận phụ hợp $P_A$:
$$C_{ij}=(-1)^{i+j}\det M_{ij},\qquad \boxed{P_A=(C_{ij})^T}.$$
$$\boxed{A^{-1}=\frac{P_A}{\det A}}\qquad(\det A\ne0).$$
Tính các phần bù đại số, **chuyển vị** bảng đó để được $P_A$, rồi chia cho $\det A$.
Cấp hai:
$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\quad P_A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix},\quad A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$
Đổi chỗ hai ô chéo chính và đổi dấu hai ô chéo phụ là cách tính $P_A$ riêng cho cấp hai.`,
  },
  'chuyen-de-2/adjugate-identities': {
    title:'Tính chất ma trận phụ hợp',
    definition:math`$$AP_A=P_AA=(\det A)I_n,\qquad \det P_A=(\det A)^{n-1}\quad(n\ge2).$$

| Hạng của $A$ | Hạng của $P_A$ |
|---|---|
| $r(A)=n$ | $r(P_A)=n$ |
| $r(A)=n-1$ | $r(P_A)=1$ |
| $r(A)\le n-2$ | $P_A=O$, nên $r(P_A)=0$ |

Nếu $AB=cI$, $c\ne0$, với $A,B$ vuông cùng cấp: $A^{-1}=B/c$ và $BA=cI$.`,
    conditions:math`$A$ vuông cấp $n\ge2$. Các đẳng thức với $P_A$ không yêu cầu $A$ khả nghịch; công thức có nghịch đảo cần $\det A\ne0$.`,
  },
  'chuyen-de-2/section-3': {
    definition:math`Khử ma trận về dạng bậc thang; hạng bằng **số dòng khác $0$ của dạng bậc thang**, không phải số dòng khác $0$ trước khi khử.
$$R_i\leftrightarrow R_j,\qquad R_i\leftarrow\alpha R_i\ (\alpha\ne0),\qquad R_i\leftarrow R_i+\beta R_j.$$
Có thể gộp hai thao tác:
$$\boxed{R_i\leftarrow\alpha R_i+\beta R_j},\qquad i\ne j,\quad\alpha\ne0.$$
Các phép trên đều giữ nguyên hạng. Với ma trận vuông, phép gộp làm định thức nhân $\alpha$; chỉ riêng bước cộng bội dòng khác giữ nguyên cả định thức.`,
  },
  'chuyen-de-3/gauss-system': {
    definition:math`Biến đổi trên **toàn bộ** $[A\mid B]$:
$$R_i\leftrightarrow R_j,\qquad R_i\leftarrow\alpha R_i\ (\alpha\ne0),\qquad R_i\leftarrow R_i+\beta R_j\ (i\ne j).$$
Phép gộp $R_i\leftarrow\alpha R_i+\beta R_j$ cũng giữ tập nghiệm khi $i\ne j$, $\alpha\ne0$; áp dụng đồng thời cho cả vế phải.
Khử ô dưới trụ $a_{pj}\ne0$:
$$R_i\leftarrow R_i-\frac{a_{ij}}{a_{pj}}R_p.$$
Dòng $[0\ \cdots\ 0\mid b]$ với $b\ne0$ cho hệ vô nghiệm. Nếu không mâu thuẫn, chọn ẩn tự do ở cột không có trụ rồi thế ngược. Không dùng phép biến đổi cột như một phép giữ nguyên các ẩn của hệ.`,
  },
  'chuyen-de-3/exam-methods': {
    title:'Biện luận hệ: 5 dạng bài theo định thức',
    recognition:'Từ điều kiện định thức, tách nhánh tổng quát và các giá trị tham số cần xét riêng.',
    definition:systemFiveCases,
    conditions:'Bảng định thức dùng cho hệ vuông n phương trình, n ẩn trên số thực. Hệ chữ nhật dùng trực tiếp hạng của A và ma trận mở rộng. Ω là miền tham số đề cho.',
  },
  'chuyen-de-4/section-1': {
    definition:math`$$\boxed{a_{ij}=\frac{x_{ij}}{X_j},\qquad x_{ij}=a_{ij}X_j}\qquad(X_j>0).$$

| Ký hiệu | Đọc theo ngôn ngữ bài toán |
|---|---|
| $x_{ij}$ | Giá trị sản phẩm **ngành $i$ cung cho ngành $j$** |
| $a_{ij}$ | Để tạo $1$ đơn vị giá trị sản lượng ngành $j$, cần $a_{ij}$ đơn vị đầu vào từ ngành $i$ |
| $X_j$ | Tổng sản lượng của **ngành nhận $j$** |

**Chỉ số trước là ngành cung, chỉ số sau là ngành nhận.** Tính $x_{ij}$ phải nhân $a_{ij}$ với $X_j$, không phải $X_i$.`,
  },
  'chuyen-de-4/io-table': {
    title:'Bảng Input–Output: dòng cung, cột nhận',
    recognition:'Đọc bảng theo hướng cung → nhận; phân biệt tổng sản lượng, cầu cuối và đầu vào trung gian.',
    definition:math`Bảng tổng quát cho $n$ ngành. Các ô không viết ra giữa cột $1$, $j$, $n$ được hiểu là những cột ngành còn lại:

| Ngành cung ↓ / nhận → | Ngành $1$ | Ngành $j$ | Ngành $n$ | Cầu cuối | Tổng sản lượng |
|---|---|---|---|---|---|
| Ngành $1$ | $x_{11}$ | $x_{1j}$ | $x_{1n}$ | $D_1$ | $X_1$ |
| Ngành $i$ | $x_{i1}$ | $x_{ij}$ | $x_{in}$ | $D_i$ | $X_i$ |
| Ngành $n$ | $x_{n1}$ | $x_{nj}$ | $x_{nn}$ | $D_n$ | $X_n$ |
| Giá trị tăng thêm | $V_1$ | $V_j$ | $V_n$ | | |
| Tổng đầu vào theo giá trị | $X_1$ | $X_j$ | $X_n$ | | |

Trong bảng cân đối cùng đơn vị giá trị:
$$\underbrace{X_i}_{\text{output}}=\underbrace{\sum_{j=1}^n x_{ij}}_{\text{intermediate supply}}+D_i,$$
$$\underbrace{X_j}_{\text{total input value}}=\underbrace{\sum_{i=1}^n x_{ij}}_{\text{intermediate input}}+V_j.$$
**Cộng dòng $i$:** ngành $i$ bán cho đâu. **Cộng cột $j$:** ngành $j$ mua từ đâu.
$$D_i=X_i-\sum_j a_{ij}X_j,\qquad V_j=X_j\left(1-\sum_i a_{ij}\right).$$
Cầu cuối $D_i$ ở cuối **dòng**; giá trị tăng thêm $V_j$ ở cuối **cột**. Không đồng nhất hai đại lượng này.`,
  },
  'chuyen-de-4/io-flows': {
    title:'i cung j · một ngành cung tất cả · tất cả cung một ngành',
    recognition:'Chọn đúng ô, dòng hoặc cột theo câu hỏi; công thức tổng quát áp dụng cho n ngành.',
    definition:math`| Câu hỏi | Công thức tổng quát |
|---|---|
| Ngành $i$ cung ngành $j$ bao nhiêu? | $x_{ij}=a_{ij}X_j$ |
| Ngành $i$ tự dùng bao nhiêu? | $x_{ii}=a_{ii}X_i$ |
| Ngành $i$ cung cho **cả $n$ ngành**, kể cả chính nó? | $\sum_{j=1}^n x_{ij}=\sum_{j=1}^n a_{ij}X_j=X_i-D_i$ |
| **Cả $n$ ngành** cung đầu vào trung gian cho ngành $i$? | $\sum_{k=1}^n x_{ki}=X_i\sum_{k=1}^n a_{ki}=X_i-V_i$ |
| Ngành $i$ cung cho các ngành khác, không kể chính nó? | $\sum_{j\ne i}a_{ij}X_j$ |
| Các ngành khác cung cho ngành $i$, không kể tự cung? | $X_i\sum_{k\ne i}a_{ki}$ |
| Ngành $i$ cung cho nhóm ngành $J$? | $\sum_{j\in J}a_{ij}X_j$ |
| Nhóm ngành $K$ cung cho ngành $i$? | $X_i\sum_{k\in K}a_{ki}$ |

### Ba ngành: 1 cho 3 và 3 cho 1
**Ngành 1 cung cả ba ngành** — cộng theo dòng $1$:
$$x_{11}+x_{12}+x_{13}=a_{11}X_1+a_{12}X_2+a_{13}X_3=X_1-D_1.$$
**Cả ba ngành cung cho ngành 1** — cộng theo cột $1$:
$$x_{11}+x_{21}+x_{31}=(a_{11}+a_{21}+a_{31})X_1=X_1-V_1.$$
**Riêng ngành 1 cung ngành 3:** $x_{13}=a_{13}X_3$. **Riêng ngành 3 cung ngành 1:** $x_{31}=a_{31}X_1$.

### Suy ngược từ một giao dịch
$$X_j=\frac{x_{ij}}{a_{ij}}\quad(a_{ij}>0),\qquad X_i=\frac{\sum_k x_{ki}}{\sum_k a_{ki}}\quad\left(\sum_k a_{ki}>0\right).$$
Tổng giao dịch trung gian của nền kinh tế: $\sum_i\sum_j x_{ij}$. “Cả ba ngành” trong các tổng trên là ba ngành sản xuất, chưa cộng riêng ngành mở/cầu cuối.`,
  },
  'chuyen-de-5/section-3': {
    title:'Đạo hàm hàm ẩn · Implicit differentiation',
    recognition:math`Cho $y=f(x)$ thỏa $g(x,y)=0$; tìm $dy/dx$ mà không cần giải tường minh $y$ theo $x$.`,
    conditions:math`$g\in C^1$ gần $(x_0,y_0)$, $g(x_0,y_0)=0$ và $g_y(x_0,y_0)\ne0$. Công thức đạo hàm cấp hai cần $g\in C^2$. Các đạo hàm riêng đều tính trên cùng nhánh $y=f(x)$.`,
    definition:math`**Hàm ẩn · implicit function.** Quan hệ $g(x,y)=0$ có thể xác định một nhánh $y=f(x)$ dù không viết được công thức tường minh của $f$.
**Định lý hàm ẩn · Implicit Function Theorem:** nếu $g\in C^1$ gần $(x_0,y_0)$, $g(x_0,y_0)=0$ và $g_y(x_0,y_0)\ne0$, tồn tại nhánh khả vi $y=f(x)$ gần điểm đó.
Lấy đạo hàm toàn bộ quan hệ $g(x,f(x))=0$ theo $x$:
$$g_x(x,f(x))+g_y(x,f(x))f'(x)=0,$$
$$\boxed{\frac{dy}{dx}=f'(x)=-\frac{g_x(x,y)}{g_y(x,y)}}.$$

| Dạng đề cho | Cách thực hiện |
|---|---|
| $g(x,y)=0$ | Tính $g_x,g_y$ bằng đạo hàm riêng rồi dùng $-g_x/g_y$ |
| $y=f(x)$ thỏa $g(x,y)=0$ | Viết $g(x,f(x))=0$; khi đạo hàm phải có $f'(x)$ ở mọi phần chứa $y$ |
| $y=F(x)+h(x,y)$ | Đặt $g=y-F-h$; $y'=[F'(x)+h_x]/(1-h_y)$ khi $1-h_y\ne0$ |
| Chỉ biết $x_0$ | Tìm $y_0$ từ quan hệ gốc, chọn đúng nhánh rồi mới thế vào đạo hàm |

Ví dụ $x^2+xy+y^2=7$: $g_x=2x+y$, $g_y=x+2y$, nên
$$y'=-\frac{2x+y}{x+2y};\qquad y'(1)=-\frac45.$$
Giá trị $y'(1)$ ở đây được tính trên nhánh qua $(1,2)$.
Nếu $g_y=0$, công thức chia này không áp dụng trực tiếp; không tự kết luận đường cong không có tiếp tuyến. Tại điểm chính quy, tiếp tuyến là
$$g_x(x_0,y_0)(x-x_0)+g_y(x_0,y_0)(y-y_0)=0.$$
Nếu $g\in C^2$ và $g_y\ne0$, đạo hàm thêm một lần:
$$y''=-\frac{g_{xx}+2g_{xy}y'+g_{yy}(y')^2}{g_y}.$$`,
  },
  'chuyen-de-10/ode-parts': {
    title:'Tích phân từng phần · chọn u và dv',
    recognition:'Tách tích thành phần lấy đạo hàm đơn giản hơn và phần dễ tìm nguyên hàm.',
    conditions:'u,v đủ trơn trên khoảng xét. Quy tắc chọn u là mẹo ưu tiên, không bảo đảm mọi tích đều phù hợp. Hằng số a trong các ví dụ mũ phải khác 0.',
    definition:math`$$\boxed{\int u\,dv=uv-\int v\,du},\qquad \int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du.$$
**Mẹo chọn $u$: nhất log, nhì đa, tam lượng, tứ mũ.** Trong các thừa số xuất hiện, ưu tiên logarit → đa thức → lượng giác → hàm mũ. Phần còn lại cùng $dx$ là $dv$ và phải lấy nguyên hàm được. Tên phương pháp: **integration by parts**.

| Dạng gặp | Chọn $u$ | Chọn $dv$ | $du$, $v$ |
|---|---|---|---|
| $\int\ln x\,dx$ | $\ln x$ | $dx$ | $du=dx/x$, $v=x$ |
| $\int x\ln x\,dx$ | $\ln x$ | $x\,dx$ | $du=dx/x$, $v=x^2/2$ |
| $\int P(x)e^{ax}\,dx$ | $P(x)$ | $e^{ax}dx$ | $du=P'(x)dx$, $v=e^{ax}/a$ |
| $\int P(x)\sin ax\,dx$ | $P(x)$ | $\sin ax\,dx$ | $du=P'(x)dx$, $v=-\cos ax/a$ |
| $\int P(x)\cos ax\,dx$ | $P(x)$ | $\cos ax\,dx$ | $du=P'(x)dx$, $v=\sin ax/a$ |

**Cách đặt:** ghi đủ $u,dv$ → tính $du,v$ → thay vào $uv-\int vdu$ → rút gọn, cộng $C$ và đạo hàm lại để kiểm tra.
Ví dụ:
$$\int x e^{2x}\,dx=\frac{x e^{2x}}2-\frac12\int e^{2x}\,dx=e^{2x}\left(\frac x2-\frac14\right)+C.$$
Đa thức nhân mũ/lượng giác: lặp từng phần đến khi đạo hàm đa thức bằng $0$. Chỉ có $\ln x$ thì coi là $\ln x\cdot1$. Với $e^{ax}\sin bx$ hoặc $e^{ax}\cos bx$, có thể lặp hai lần rồi chuyển tích phân ban đầu sang cùng một vế để giải.
Nếu đổi biến đã tạo ngay mẫu $g'(x)F(g(x))$, dùng đổi biến trước; không ép từng phần chỉ vì thấy tích hai hàm.`,
  },
  'chuyen-de-10/ode-model': {
    title:'Nhận dạng phương trình và chọn mô hình',
    recognition:'Nhận diện đại lượng có tốc độ thay đổi, rồi viết đúng phương trình và điều kiện đầu.',
    definition:math`| Dữ kiện nhận dạng | Phương trình | Mục cần tra |
|---|---|---|
| Tách được phần của $x$ và phần của $y$ | $y'=g(x)h(y)$ | Tách biến; xét nghiệm hằng trước khi chia |
| $y$ và $y'$ xuất hiện tuyến tính | $y'+p(x)y=q(x)$ | Nhân tử tích phân |
| Tốc độ tỷ lệ với quy mô hiện có | $N'=rN$ | Malthus, tăng trưởng mũ |
| Tốc độ tỷ lệ khoảng cách tới mục tiêu | $N'=a(M-N)$ | Tăng trưởng theo mức giới hạn |
| Tốc độ tỷ lệ cả quy mô và phần sức chứa còn lại | $N'=rN(1-N/M)$ | Logistic |
| Log tỷ giá điều chỉnh theo sai lệch PPP | $s'=-\gamma(s-s^e)+U$ | PPP, có hoặc không can thiệp |
| Vốn trên một lao động: $k=K/L$, $Q=F(L,K)$ | $k'=sf(k)-(\eta+\delta)k$ | Solow cơ bản |
| Vốn trên lao động hiệu quả: $k=K/(AL)$, $Q=F(AL,K)$ | $k'=sf(k)-(\eta+\delta+\gamma)k$ | Solow có công nghệ, $A'=\gamma A$ |
| Quỹ sinh lãi và có dòng gửi/rút | $F'=rF+a(t)$ | Quỹ tuyến tính |

Điều kiện đầu $y(x_0)=y_0$ dùng để xác định hằng số sau khi tìm nghiệm tổng quát. Không chọn mô hình chỉ theo chữ “tăng trưởng”: xác định chính xác **tốc độ tỷ lệ với đại lượng nào**.`,
  },
};
