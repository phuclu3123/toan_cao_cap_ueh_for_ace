// Source review, 28 November 2026. PDF page numbers are physical pages.
// Stable topic/section IDs keep personal cards and review history attached.
// The legacy builders remain the source for optional examples, traps and scenes;
// this editorial pass makes the main reading path general rather than exam-led.
import { reviewQuizQuestions } from './quizReview2026.js';

const R = String.raw;
const pnta = (chapter, pages) => `Slide PNTA · Chương ${chapter} · trang PDF ${pages}`;
const lxt = (lecture, pages) => `Slide LXT · ${lecture}.pdf · trang PDF ${pages}`;
const board = (session, pages) => `Bảng viết tay · Buổi ${session} · trang PDF ${pages}`;

const reviews = {
  1: {
    'matrix-shape': {
      references: [pnta(1, '1–2'), lxt('lecture01', '2–5'), board(1, '1')],
      content: R`### Kích thước và địa chỉ
Với $A=(a_{ij})_{m\times n}$, hai chỉ số thỏa $1\le i\le m$, $1\le j\le n$. Chỉ số đầu chọn dòng, chỉ số sau chọn cột. Một địa chỉ ngoài khoảng này **không tồn tại**, khác với một phần tử có giá trị $0$.

### Các dạng cần nhận biết
| Dạng | Điều kiện |
|---|---|
| Ma trận dòng / cột | Kích thước $1\times n$ / $m\times1$. |
| Ma trận vuông cấp $n$ | Có $n$ dòng và $n$ cột. |
| Ma trận không $0_{m\times n}$ | Mọi phần tử bằng $0$. |
| Ma trận đường chéo | Vuông; $a_{ij}=0$ với $i\ne j$. |
| Ma trận đơn vị $I_n$ | Đường chéo; $a_{ii}=1$. |
| Ma trận đối xứng | Vuông; $a_{ij}=a_{ji}$ với mọi $i,j$. |

### Khi nào hai ma trận bằng nhau?
Phải cùng kích thước và bằng nhau tại **mọi** vị trí tương ứng. Cùng tổng số phần tử chưa đủ: thứ tự dòng–cột là một phần của đối tượng. Kiểm tra kích thước trước khi kiểm tra giá trị hoặc thực hiện phép toán.`,
    },
    'matrix-addition': {
      references: [pnta(1, '3–4'), lxt('lecture01', '6, 9'), board(1, '2, 8')],
      content: R`### Quy tắc theo từng vị trí
$$A\pm B=(a_{ij}\pm b_{ij})_{m\times n}.$$
Kết quả giữ nguyên kích thước. Phần tử tại $(i,j)$ chỉ kết hợp với phần tử cùng địa chỉ; không đổi dòng thành cột.

### Những tính chất được phép dùng
$$A+B=B+A,\qquad (A+B)+C=A+(B+C),$$
$$A+0=A,\qquad A+(-A)=0,\qquad A-B=A+(-B).$$
Các đẳng thức đúng vì chúng đúng ở từng ô. Khi trừ một số âm, dấu trừ tác động lên cả phần tử, nên cần giữ ngoặc.

### Số thực không phải ma trận đơn vị
$A+k$ không phải phép cộng ma trận trong phạm vi này. Với $A$ vuông cấp $n$, biểu thức có nghĩa là $A+kI_n$ khi đề thực sự cho như vậy: chỉ các phần tử đường chéo được cộng $k$. Phân biệt $A+kI_n$, $kA$ và $A+kA$; chúng biểu diễn ba phép toán khác nhau.`,
    },
    'matrix-scalar': {
      references: [pnta(1, '3–4'), lxt('lecture01', '6, 9'), board(1, '8–9')],
      content: R`### Một hệ số tác động lên toàn bộ bảng
$$kA=(ka_{ij})_{m\times n}.$$
Mọi phần tử nhận cùng hệ số; số dòng, số cột và địa chỉ không đổi. Đặc biệt $0A=0_{m\times n}$, $1A=A$, $(-1)A=-A$.

### Các quy tắc phân phối và kết hợp
$$k(A+B)=kA+kB,\qquad (k+\ell)A=kA+\ell A,$$
$$k(\ell A)=(k\ell)A.$$
Phép cộng ở đây vẫn cần các ma trận cùng kích thước. Nhân vô hướng dùng được cho cả ma trận vuông và chữ nhật.

### Phân biệt với nhân một dòng
Nhân $A$ với $k$ thay đổi **tất cả** các dòng. Với ma trận vuông cấp $n$, điều đó cho $\det(kA)=k^n\det A$. Chỉ nhân một dòng với $k$ thì định thức chỉ nhân $k$. Hai quy tắc không mâu thuẫn: chúng mô tả hai thao tác khác nhau.`,
    },
    'matrix-product': {
      conditions: R`$A\in\mathbb R^{m\times n}$, $B\in\mathbb R^{n\times p}$. Các tính chất chỉ được dùng khi mọi tổng và tích trong đẳng thức đều xác định.`,
      references: [pnta(1, '4–12'), lxt('lecture01', '7–9'), board(1, '2, 7–8')],
      content: R`### Kích thước quyết định tích có nghĩa hay không
$$(m\times n)(n\times p)\longrightarrow m\times p,\qquad
(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}.$$
Hai kích thước trong phải trùng; hai kích thước ngoài là kích thước kết quả. Mỗi ô là tổng của $n$ tích lấy từ một dòng của $A$ và một cột của $B$, không phải tích hai ô cùng địa chỉ.

### Thứ tự thừa số mang ý nghĩa
Với vectơ cột $x$, $ABx=A(Bx)$: $B$ tác động trước, rồi $A$. Nhìn chung $AB\ne BA$; có khi một trong hai tích còn không xác định. Cũng có thể $A\ne0$, $B\ne0$ nhưng $AB=0$. Vì vậy không được tự đổi thứ tự hoặc khử một thừa số chỉ vì nó khác $0$.

### Các tính chất giữ nguyên thứ tự
$$(AB)C=A(BC),\qquad A(B+C)=AB+AC,\qquad (A+B)C=AC+BC,$$
$$I_mA=A=AI_n.$$
Tính kết hợp cho phép đổi **ngoặc**, không cho phép đổi **vị trí**. Hai ma trận đơn vị ở hai phía của ma trận chữ nhật có thể khác cấp.

### Lũy thừa của ma trận vuông
$A^0=I_n$ và $A^r=A\cdots A$ với $r$ nguyên dương. Luôn có $(A+B)^2=A^2+AB+BA+B^2$. Chỉ khi $AB=BA$ mới gộp hai hạng giữa thành $2AB$ và áp dụng nhị thức như với số. Lũy thừa âm cần $A$ khả nghịch.`,
    },
    'matrix-transpose': {
      references: [pnta(1, '11–12'), lxt('lecture01', '3, 9'), board(1, '1, 7')],
      content: R`### Đổi vai trò của dòng và cột
$$(A^T)_{ij}=a_{ji},\qquad A:m\times n\ \Longrightarrow\ A^T:n\times m.$$
Phần tử không thay đổi giá trị; nó chuyển từ địa chỉ $(i,j)$ sang $(j,i)$. Chuyển vị hai lần trở lại bảng ban đầu.

### Quy tắc cần nhớ
$$(A^T)^T=A,\qquad (A+B)^T=A^T+B^T,\qquad(kA)^T=kA^T,$$
$$\boxed{(AB)^T=B^TA^T.}$$
Trong tích, chuyển vị **đảo thứ tự**. Có thể kiểm tra bằng kích thước: nếu $A:m\times n$, $B:n\times p$ thì $B^TA^T$ có cỡ $p\times m$, đúng bằng $(AB)^T$.

### Đối xứng và các tích đặc biệt
$A$ đối xứng khi $A$ vuông và $A^T=A$. Với mọi ma trận thực $A$, cả $A^TA$ và $AA^T$ đều đối xứng, nhưng kích thước có thể khác nhau. Hai tích này không bằng nhau nói chung.`,
    },
    'matrix-triangle': {
      references: [pnta(1, '2, 22'), lxt('lecture01', '4–5'), lxt('lecture02', '9'), board(1, '5–6')],
      content: R`### Nhận dạng bằng chỉ số
Ma trận tam giác trên có $a_{ij}=0$ khi $i>j$; tam giác dưới có $a_{ij}=0$ khi $i<j$. Các ô còn lại **được phép** bằng $0$. Ma trận đường chéo vừa là tam giác trên vừa là tam giác dưới.

### Định thức chỉ còn tích đường chéo
$$\det A=\prod_{i=1}^{n}a_{ii}.$$
Có thể giải thích bằng khai triển Laplace liên tiếp theo một cột/dòng chỉ có một số hạng cần giữ. Quy tắc này không dùng cho ma trận tổng quát chưa có dạng tam giác.

### Khả nghịch và hạng
Ma trận tam giác khả nghịch khi và chỉ khi mọi $a_{ii}\ne0$. Nếu một ô chéo bằng $0$ thì định thức bằng $0$, nhưng **không** được lấy số ô chéo khác $0$ làm hạng trong mọi trường hợp. Muốn đếm trụ phải kiểm tra dạng bậc thang thực sự; trụ có thể nằm lệch đường chéo.`,
      workedExample: { question: R`Vì sao có thể tính định thức ma trận tam giác mà không khai triển mọi số hạng?`, steps: [R`Với tam giác trên, khai triển theo cột đầu chỉ còn $a_{11}$ nhân định thức một ma trận tam giác nhỏ hơn.`, R`Lặp lại cho đến cấp một, thu được $\det A=a_{11}a_{22}\cdots a_{nn}$.`], casioTip: R`Chỉ cần một thừa số đường chéo bằng $0$ thì tích bằng $0$; không suy ra hạng cụ thể chỉ từ điều này.` },
    },
    determinant: {
      references: [pnta(1, '19–20'), lxt('lecture02', '2–4')],
      content: R`### Phân biệt ma trận và số
$A$ là ma trận; $\det A$ là một số thực. Ký hiệu $|A|$ cũng được dùng cho định thức, không phải lấy trị tuyệt đối của từng phần tử. Ma trận chữ nhật không có định thức của toàn bảng trong phạm vi này.

### Công thức cấp hai
$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.$$
Lấy tích đường chéo chính trừ tích đường chéo phụ. Dấu trừ tác động lên **toàn bộ** tích thứ hai, kể cả khi tích ấy âm. Với cấp một, $\det(a)=a$.

### Ý nghĩa hình học và đại số
Trong hai chiều, hệ số thay đổi diện tích của phép biến đổi $x\mapsto Ax$ là $|\det A|$. Dấu âm biểu thị đảo định hướng; định thức bằng $0$ biểu thị sự co sập về chiều thấp hơn. Với ma trận vuông, $\det A\ne0$ tương đương khả nghịch. Tính định thức là một cách kiểm tra tính đảo được, không phải một phép đảo ma trận.`,
    },
    'det-sarrus': {
      references: [lxt('lecture02', '5'), board(1, '3')],
      content: R`### Hai nhóm tích, một phép trừ
Với $A=\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}$:
$$S_+=aei+bfg+cdh,\qquad S_-=ceg+bdi+afh,$$
$$\det A=S_+-S_-.$$
Chép hai cột đầu sang phải chỉ là cách đọc sáu đường chéo. Ma trận gốc vẫn có ba cột. Mỗi tích có đúng ba thừa số.

### Giữ dấu của từng tích
$S_-$ là tổng có dấu, không phải tổng trị tuyệt đối. Tính hai tổng riêng rồi lấy $S_+-(S_-)$ giúp tránh đổi sai dấu khi nhóm trừ âm.

### Phạm vi của quy tắc
Sarrus chỉ dùng cho cấp $3$. Cấp $2$ dùng $ad-bc$; cấp cao hơn dùng Laplace hoặc khử về tam giác. Ngay ở cấp $3$, nếu có dòng/cột thưa số $0$ thì Laplace có thể ngắn hơn.`,
    },
    'det-laplace': {
      references: [pnta(1, '20–22'), lxt('lecture02', '2–3, 6'), board(1, '4–5')],
      content: R`### Ma trận con bù và phần bù đại số
Trong bài này, $M_{ij}$ là **ma trận** sau khi bỏ dòng $i$, cột $j$; $\det M_{ij}$ là **số**. Phần bù đại số là $C_{ij}=(-1)^{i+j}\det M_{ij}$. Một số tài liệu ký hiệu $M_{ij}$ ngay cho số định thức con; phải đọc quy ước trước khi dùng.

### Hai cách khai triển cùng một định thức
Giữ một dòng $i$ cố định:
$$\det A=\sum_{j=1}^{n}a_{ij}C_{ij}.$$
Hoặc giữ một cột $j$ cố định:
$$\det A=\sum_{i=1}^{n}a_{ij}C_{ij}.$$
Chỉ số của phần tử và phần bù phải trùng nhau. Dấu $(-1)^{i+j}$ bắt đầu bằng dấu cộng tại $(1,1)$ và đổi xen kẽ.

### Chọn cách tính
Ưu tiên dòng/cột có nhiều số $0$: phần tử $0$ triệt tiêu cả số hạng tương ứng. Mỗi lần khai triển đưa cấp $n$ về cấp $n-1$; kết quả không phụ thuộc dòng/cột đã chọn. Không cần tính tất cả phần bù nếu chỉ một số hạng đóng góp.`,
    },
    'row-operations': {
      references: [pnta(1, '24–28'), lxt('lecture02', '7–9'), board(1, '8–10')],
      content: R`### Ba phép biến đổi và tác động lên định thức
| Thao tác trên một dòng, $i\ne j$ | Định thức mới |
|---|---|
| Đổi $d_i\leftrightarrow d_j$ | $-\det A$ |
| Nhân $d_i\leftarrow k d_i$ | $k\det A$ |
| Cộng $d_i\leftarrow d_i+k d_j$ | $\det A$ |

Phép nhân dòng cần $k\ne0$ nếu muốn hoàn tác và bảo toàn hạng/tập nghiệm. Phép cộng bội dòng cho phép $k=0$. Tương tự với cột. Với $d_i\leftarrow\alpha d_i+\beta d_j$, định thức mới bằng $\alpha\det A$; tính tương đương cần $\alpha\ne0$.

### Khử về tam giác và quy đổi ngược
Ghi lại mọi lần đổi dòng và nhân dòng. Sau khi khử về $U$, tính $\det U$ bằng tích đường chéo rồi quy đổi các dấu/hệ số về $\det A$. Bảo toàn hạng không đồng nghĩa bảo toàn định thức.

### Những đẳng thức tổng quát
Với $A,B$ vuông cùng cấp $n$:
$$\det(A^T)=\det A,\quad\det(AB)=\det A\det B,\quad\det(kA)=k^n\det A.$$
Nếu $A$ khả nghịch thì $\det(A^{-1})=1/\det A$. Với $r$ nguyên dương, $\det(A^r)=(\det A)^r$. Định thức **không** có tính cộng: không tách $\det(A+B)$ thành $\det A+\det B$. Một dòng/cột toàn $0$, hoặc hai dòng/cột tỉ lệ, làm định thức bằng $0$.`,
    },
  },
  2: {
    'section-1': {
      references: [pnta(1, '30–31, 34, 39'), lxt('lecture03', '2–4')],
      definition: R`Ma trận vuông $A$ cấp $n$ là **khả nghịch**, **khả đảo** hay **không suy biến** nếu tồn tại $B$ sao cho $AB=BA=I_n$. Ma trận $B$ ấy duy nhất, ký hiệu $A^{-1}$. Nếu không tồn tại, $A$ suy biến.`,
      content: R`### Những tiêu chuẩn tương đương
Với $A\in\mathbb R^{n\times n}$, khả nghịch tương đương với mỗi điều kiện sau:
$$\det A\ne0\iff r(A)=n.$$
Cũng tương đương: hệ $Ax=b$ có nghiệm duy nhất với **mọi** $b\in\mathbb R^n$, hoặc hệ thuần nhất $Ax=0$ chỉ có nghiệm $x=0$. Với $A$ vuông, chỉ cần biết hệ có **đúng một nghiệm** đối với một vế phải cụ thể cũng đã suy ra khả nghịch: nếu hệ thuần nhất có nghiệm khác $0$, cộng nó vào nghiệm riêng sẽ tạo thêm nghiệm. Phân biệt điều này với việc chỉ biết hệ **có nghiệm** đối với một vế phải; sự tồn tại đơn thuần không đủ.

### Vì sao nghịch đảo duy nhất?
Nếu $B,C$ đều là nghịch đảo thì $B=B(AC)=(BA)C=C$. Với hai ma trận vuông cùng cấp, $AB=I_n$ đã đủ: lấy định thức suy ra $A$ khả nghịch, rồi $B=A^{-1}$ nên $BA=I_n$. Không áp dụng suy luận này cho ma trận chữ nhật.

### Đảo một phép biến đổi, không đảo từng ô
$A^{-1}$ hoàn tác quan hệ $y=Ax$. Nó không phải bảng các số $1/a_{ij}$. Một ô bằng $0$ không làm ma trận tự động suy biến; điều kiện nằm ở toàn bộ cấu trúc của $A$. Với biểu thức $F(A)$, phải kiểm tra $\det F(A)$, không tự thay bằng $\det A$.`,
    },
    'section-2': {
      references: [pnta(1, '44–45'), lxt('lecture03', '6'), board(1, '6–7')],
      content: R`### Ba đối tượng, ba vai trò
Bỏ dòng $i$, cột $j$ để được ma trận con $M_{ij}$. Số $\det M_{ij}$ là định thức con; $C_{ij}=(-1)^{i+j}\det M_{ij}$ là phần bù đại số. Lắp các phần bù thành $C$, rồi **chuyển vị**:
$$P_A=C^T,\qquad (P_A)_{ij}=C_{ji}.$$
$P_A$ được gọi là ma trận phụ hợp, còn ký hiệu $\operatorname{adj}(A)$ hoặc $A^*$. Ký hiệu $A^*$ ở đây là phụ hợp theo quy ước tài liệu, không phải phép liên hợp phức.

### Công thức nghịch đảo có điều kiện
$$A^{-1}=\frac{P_A}{\det A},\qquad(A^{-1})_{ij}=\frac{C_{ji}}{\det A}\quad(\det A\ne0).$$
Cần tìm một ô của nghịch đảo thì chỉ tính phần bù có chỉ số **đảo lại** và định thức chung. Khi $\det A=0$, phụ hợp vẫn tồn tại nhưng không được chia cho định thức.

### Công thức riêng cấp hai
$$P_{\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)}=
\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$
Đổi hai ô chéo, đổi dấu hai ô ngoài chéo chỉ là cách rút gọn ở cấp hai. Ở cấp cao hơn phải dùng đúng các phần bù và bước chuyển vị.`,
    },
    'adjugate-identities': {
      conditions: R`$A$ vuông cấp $n\ge2$. Đẳng thức $AP_A=P_AA=(\det A)I_n$ không cần $A$ khả nghịch; các công thức có $A^{-1}$ cần $\det A\ne0$.`,
      references: [pnta(1, '44–45, 48–50'), lxt('lecture03', '6'), board(1, '9–10')],
      definition: R`Khai triển Laplace cho đẳng thức tổng quát
$$\boxed{AP_A=P_AA=(\det A)I_n.}$$
Nếu $A$ khả nghịch, suy ra $P_A=(\det A)A^{-1}$ và $A^{-1}=P_A/\det A$.`,
      content: R`### Vì sao đường chéo giữ định thức?
Phần tử $(i,j)$ của $AP_A$ là $\sum_k a_{ik}C_{jk}$. Khi $i=j$, tổng là khai triển Laplace theo dòng $i$. Khi $i\ne j$, nó là định thức của bảng có hai dòng trùng nhau, nên bằng $0$. Lập luận theo cột cho tích $P_AA$.

### Tách công thức vô điều kiện khỏi phép chia
Đẳng thức tích phụ hợp vẫn đúng khi $A$ suy biến. Khi ấy $AP_A=P_AA=0$, nhưng không được suy ra $P_A=0$ bằng cách “khử $A$”. Chỉ khi $\det A\ne0$ mới chuyển sang công thức nghịch đảo.

### Hệ quả khi $A$ khả nghịch
Lấy định thức của $P_A=(\det A)A^{-1}$:
$$\det P_A=(\det A)^n\det(A^{-1})=(\det A)^{n-1}.$$
Số mũ $n$ xuất hiện vì vô hướng $\det A$ nhân **toàn bộ** ma trận cấp $n$. Có thể dùng hệ quả để rút gọn các định thức chứa phụ hợp, tích, chuyển vị và nghịch đảo mà không tính từng phần tử. Luôn xác định cấp và điều kiện của từng ma trận trước khi rút gọn.`,
    },
    'gauss-jordan': {
      title: 'Gauss–Jordan: tìm nghịch đảo bằng ma trận ghép',
      conditions: R`$A$ vuông cấp $n$. Chỉ dùng phép biến đổi dòng khả nghịch, tác động đồng thời lên cả hai khối của $[A\mid I_n]$.`,
      references: [lxt('lecture03', '5'), pnta(1, '59–61')],
      definition: R`Nếu chuỗi phép biến đổi dòng đưa $[A\mid I_n]$ thành $[I_n\mid B]$ thì $B=A^{-1}$. Không đưa được khối trái thành $I_n$ nghĩa là $A$ suy biến.`,
      content: R`### Vì sao phải biến đổi cả hai khối?
Một chuỗi phép biến đổi dòng là phép nhân trái bởi ma trận khả nghịch $E$. Bảng ghép trở thành $[EA\mid E]$. Khi $EA=I_n$, có $E=A^{-1}$; vì vậy khối phải chính là nghịch đảo. Chỉ sửa khối trái sẽ làm mất thông tin về phép biến đổi.

### Quy trình tổng quát
Chọn trụ khác $0$, đổi dòng khi cần. Khử các ô dưới trụ để được bậc thang; chuẩn hóa trụ thành $1$ và khử tiếp phía trên mỗi trụ. Thứ tự chuẩn hóa có thể thay đổi để hạn chế phân số, nhưng mọi thao tác phải áp dụng cho đủ $2n$ cột.

### Dấu hiệu dừng và kiểm tra
Nếu khối trái thiếu trụ thì không có nghịch đảo: không đọc một khối phải tùy ý thành đáp số. Nếu đủ $n$ trụ và đã thành $I_n$, lấy khối phải $B$ rồi kiểm tra $AB=I_n$. Với ma trận vuông, kiểm tra này cũng bảo đảm $BA=I_n$.`,
    },
    'matrix-equations': {
      references: [pnta(1, '34–37, 39, 46'), lxt('lecture03', '3, 7'), board(1, '7, 10')],
      content: R`### Nghịch đảo giữ phép khử đúng phía
$$AX=B\Rightarrow X=A^{-1}B,\qquad XA=B\Rightarrow X=BA^{-1},$$
$$AXC=B\Rightarrow X=A^{-1}BC^{-1}.$$
Các công thức lần lượt cần $A$, hoặc cả $A,C$, khả nghịch và các kích thước phù hợp. Không “chuyển $A$ qua dấu bằng” như phép chia số thực; hãy ghi phép nhân trái/phải để tạo ma trận đơn vị sát ẩn.

### Thứ tự của nghịch đảo một tích
$$(AB)^{-1}=B^{-1}A^{-1},\qquad (A^T)^{-1}=(A^{-1})^T,$$
$$(kA)^{-1}=k^{-1}A^{-1}\quad(k\ne0),\qquad(A^{-1})^{-1}=A.$$
Đảo thứ tự bảo đảm hai thừa số nghịch đảo đứng cạnh nhau khi kiểm tra tích. Không có quy tắc $(A+B)^{-1}=A^{-1}+B^{-1}$.

### Khi $A$ suy biến
Phương trình $AX=B$ vẫn có thể có nghiệm. Nếu $B$ có nhiều cột, xét từng hệ với cột vế phải tương ứng; dùng khử dòng hoặc điều kiện hạng để kiểm tra tương thích. Không tồn tại $A^{-1}$ chỉ loại công thức nghịch đảo, không tự chứng minh vô nghiệm.

### Trường hợp $AB=kI_n$
Với $A,B$ vuông cùng cấp và $k\ne0$, suy ra $B=kA^{-1}$, nên $BA=kI_n$. Điều kiện $k\ne0$ là thiết yếu. Với $k=0$, có thể $AB=0$ nhưng $BA\ne0$; không khử, không suy ra giao hoán.`,
    },
    'rank-minors': {
      references: [pnta(1, '70–71'), lxt('lecture04', '2–3')],
      content: R`### Hai chiều của một kết luận về hạng
Tồn tại định thức con cấp $r$ khác $0$ cho **cận dưới** $r(A)\ge r$. Mọi định thức con có cấp lớn hơn $r$ bằng $0$ cho **cận trên** $r(A)\le r$. Cần cả hai để kết luận đúng bằng $r$.

$$0\le r(A)\le\min(m,n),\qquad r(A)=0\iff A=0.$$
Ma trận chữ nhật vẫn có hạng: chọn $k$ dòng và $k$ cột để lấy định thức của ma trận vuông con. Không lấy định thức của toàn ma trận chữ nhật.

### “Một” khác “mọi”
Một định thức con cấp $r+1$ bằng $0$ không loại hết những cách chọn dòng/cột khác. Ngược lại, chỉ một định thức con cấp $r$ khác $0$ đã đủ chứng minh cận dưới. Có thể lấy cận trên bằng khử dòng rồi tìm một định thức con đạt cận, thay vì tính tất cả các định thức con.

### Ma trận vuông
Nếu $\det A\ne0$ thì hạng bằng cấp. Nếu $\det A=0$ thì hạng chỉ được biết là nhỏ hơn cấp, chưa chắc giảm đúng một đơn vị.`,
    },
    'section-3': {
      references: [pnta(1, '58–64, 68–70'), lxt('lecture04', '3–5'), board(5, '1–4')],
      content: R`### Đưa về bậc thang rồi mới đếm
Các dòng $0$ nằm cuối; phần tử khác $0$ đầu tiên của mỗi dòng dưới phải ở bên phải trụ của dòng trên. Khi đó số dòng khác $0$ chính là số trụ và bằng hạng. Trụ không bắt buộc nằm trên đường chéo chính.

### Các phép bảo toàn hạng
Đổi dòng/cột; nhân một dòng/cột với số khác $0$; cộng bội của một dòng/cột khác. Cùng thao tác ấy có thể đổi định thức, nên phải phân biệt mục tiêu “tìm hạng” và “tính định thức”.

### Quan hệ thường dùng
$$r(A^T)=r(A),\qquad r(kA)=r(A)\quad(k\ne0),$$
$$r(AB)\le\min\{r(A),r(B)\}.$$
Nhân trái hoặc phải với một ma trận khả nghịch phù hợp không đổi hạng. Với $A,B$ vuông cấp $n$, bất đẳng thức Sylvester cho $r(A)+r(B)-n\le r(AB)$. Do đó $r(A^2)\le r(A)$, nhưng dấu bằng không luôn đúng. Cũng không có đẳng thức $r(AB)=r(BA)$ trong mọi trường hợp.`,
    },
    'rank-parameter': {
      references: [pnta(1, '65–67'), lxt('lecture04', '2–5'), board(5, '5–12')],
      content: R`### Tìm các giá trị cần xét riêng
Với $A(t)$ vuông cấp $n$, $\det A(t)\ne0$ cho ngay hạng $n$. Tại các nghiệm của $\det A(t)=0$, thay tham số vào **ma trận trước khi chia** rồi khử hoặc xét định thức con. Không mặc định hạng bằng $n-1$.

### Kiểm soát phép chia theo tham số
Chia cho một biểu thức chỉ hợp lệ trong nhánh mà biểu thức ấy khác $0$. Nếu biểu thức có thể bằng $0$, phải tách nhánh trước. Trong phép cộng $d_i\leftarrow d_i+f(t)d_j$, bội số $f(t)=0$ vẫn hợp lệ; nó chỉ khiến dòng nhận không đổi.

### Kết luận đủ và không trùng nhánh
Ở mỗi nhánh, xác định số trụ hoặc hai cận hạng. Một định thức con khác $0$ độc lập với tham số có thể cho cận dưới chung. Kiểm tra các nhánh phủ hết miền tham số, không bỏ điểm đã loại bởi mẫu và không ghi hai kết luận mâu thuẫn tại cùng một giá trị. Với ma trận chữ nhật, dùng các định thức con hoặc pivot, không dựng định thức toàn bảng.`,
    },
  },
  3: {
    'section-1': {
      references: [pnta(2, '2–3'), lxt('lecture05', '2')],
      definition: R`Hệ tuyến tính gồm $m$ phương trình theo $n$ ẩn có dạng $\sum_{j=1}^n a_{ij}x_j=b_i$, $i=1,\ldots,m$. Đặt $A=(a_{ij})$, $X=(x_j)^T$, $B=(b_i)^T$, hệ được viết thành $AX=B$. Ma trận mở rộng là $\bar A=[A\mid B]$.`,
      content: R`### Mỗi dòng là một phương trình
$$A_{m\times n}X_{n\times1}=B_{m\times1},\qquad\bar A:m\times(n+1).$$
Dòng $i$ nhân cột $X$ cho đúng vế trái phương trình $i$. Giữ một thứ tự ẩn xuyên suốt; ẩn vắng mặt nhận hệ số $0$, không dịch các hệ số để lấp chỗ.

### Ma trận mở rộng dùng để khử
Vạch đứng chỉ phân cách khối hệ số với cột vế phải, không phải dấu định thức và không phải một cột dữ liệu. Mọi phép biến đổi phương trình phải tác động đồng thời lên cả hai khối.

### Không ép hệ chữ nhật thành hệ vuông
Số phương trình và số ẩn có thể khác nhau. Thêm phương trình $0=0$ không tạo thông tin hoặc biến hệ thành hệ Cramer. Kiểm tra mô hình bằng cách đọc ngược từng dòng thành phương trình ban đầu trước khi giải.`,
    },
    'gauss-system': {
      references: [pnta(2, '3–6'), lxt('lecture05', '4–8')],
      content: R`### Tương đương nghĩa là giữ toàn bộ tập nghiệm
Đổi hai phương trình; nhân một phương trình với số khác $0$; cộng bội một phương trình khác vào một phương trình. Các thao tác hoàn tác được nên không thêm hoặc mất nghiệm. Khi áp dụng trên $\bar A$, phải sửa cả cột $B$.

### Khử rồi thế ngược
Chọn trụ khác $0$, khử các ô bên dưới và tiếp tục từ trái sang phải. Bảng bậc thang đủ để thế ngược; không bắt buộc đưa khối hệ số thành ma trận đơn vị. Cột thiếu trụ tương ứng với một ẩn tự do nếu hệ tương thích.

### Đọc đúng ba loại dòng
| Dòng sau khi khử | Ý nghĩa |
|---|---|
| Toàn hệ số $0$, vế phải $c\ne0$ | Mâu thuẫn $0=c$: hệ vô nghiệm. |
| Toàn bộ dòng bằng $0$ | Phương trình thừa $0=0$; xét tiếp các dòng khác. |
| Có trụ khác $0$ trong khối hệ số | Biểu diễn ẩn trụ theo các ẩn còn lại. |

Đổi dòng chỉ đổi thứ tự phương trình. Đổi cột hệ số đổi thứ tự ẩn, nên quy trình thông thường ưu tiên khử dòng để tránh đọc nhầm nghiệm. Trước khi chia cho trụ phụ thuộc tham số, phải tách trường hợp trụ bằng $0$.`,
    },
    'section-2': {
      references: [pnta(2, '25–27'), lxt('lecture05', '3–6')],
      content: R`### Điều kiện tồn tại đi trước số nghiệm
Hệ $AX=B$ có nghiệm khi và chỉ khi
$$\boxed{r(A)=r(\bar A).}$$
Khi ghép một cột $B$, hạng chỉ tăng nhiều nhất $1$. Nếu tăng, cột vế phải tạo một trụ mới ở dòng có khối hệ số toàn $0$, tức một phương trình mâu thuẫn.

### Ba trường hợp trên tập số thực
| Hạng sau khử | Số nghiệm |
|---|---|
| $r(A)<r(\bar A)$ | Không có nghiệm. |
| $r(A)=r(\bar A)=n$ | Nghiệm duy nhất. |
| $r(A)=r(\bar A)=r<n$ | Vô số nghiệm, có $n-r$ tham số tự do. |

$n$ là **số ẩn**, không phải số phương trình. Có một dòng $0$ chưa đủ kết luận vô số nghiệm: cần xét hạng chung so với $n$.

### Viết nghiệm tổng quát
Chọn các ẩn không có trụ làm tham số thực độc lập, rồi thế ngược tìm ẩn trụ. Thế lại phải đúng với mọi giá trị tham số; ngược lại, mọi nghiệm của hệ phải được biểu diễn bằng cách chọn tham số ấy. Một bộ số thỏa hệ chỉ là nghiệm riêng, không thay thế được nghiệm tổng quát.`,
    },
    homogeneous: {
      references: [pnta(2, '2–3, 27, 31–33'), lxt('lecture05', '2–6')],
      content: R`### Luôn có nghiệm và luôn tương thích
$X=0$ thỏa $AX=0$, nên hệ thuần nhất không thể vô nghiệm. Cột vế phải toàn $0$ được giữ nguyên dưới phép khử, do đó $r([A\mid0])=r(A)$.

### Số ẩn tự do
Nếu $r(A)=n$, chỉ có nghiệm tầm thường. Nếu $r(A)<n$, có $n-r(A)$ ẩn tự do và vô số nghiệm, trong đó có nghiệm khác $0$. Đặc biệt, $m<n$ bảo đảm có nghiệm không tầm thường. Với $A$ vuông, điều kiện có nghiệm khác $0$ tương đương $\det A=0$.

### Nghiệm riêng cộng nghiệm thuần nhất
Nếu $X_p$ là một nghiệm của $AX=B$, toàn bộ nghiệm có dạng
$$X=X_p+X_h,\qquad AX_h=0.$$
Một chiều do $A(X_p+X_h)=B$; chiều ngược do $A(X-X_p)=0$. Vì vậy nghiệm của hệ thuần nhất mô tả các hướng có thể thay đổi mà không đổi vế phải. Điều này không bảo đảm một hệ không thuần nhất tùy ý luôn có nghiệm; trước hết vẫn phải kiểm tra tính tương thích.`,
      trap: { title: 'Bỏ qua tính tương thích', wrong: R`$r(A)<n$ nên mọi hệ $AX=B$ đều có vô số nghiệm.`, right: R`$AX=0$ có vô số nghiệm; $AX=B$ chỉ có vô số nghiệm nếu còn thỏa $r(A)=r([A\mid B])$.`, explanation: 'Hệ thuần nhất luôn tương thích, còn một vế phải khác có thể tạo phương trình mâu thuẫn.' },
    },
    'section-3': {
      title: 'Quy tắc Cramer: thay cột để tìm từng ẩn',
      conditions: R`$A$ vuông cấp $n$, $D=\det A\ne0$. Quy tắc áp dụng tổng quát; minh họa bên dưới dùng ba ẩn.`,
      references: [pnta(2, '8–12'), lxt('lecture05', '10')],
      definition: R`Từ $AX=B$, lập $A_j$ bằng cách thay **chỉ cột thứ $j$ của $A$ gốc** bằng $B$. Đặt $D_j=\det A_j$. Khi $D\ne0$, nghiệm duy nhất là $x_j=D_j/D$, $j=1,\ldots,n$.`,
      content: R`### Vì sao phải thay cột?
Viết $A=[C_1,\ldots,C_n]$ thì $B=\sum_k x_kC_k$. Nhờ tính tuyến tính của định thức theo cột, thay $B$ vào cột $j$ chỉ giữ hạng $x_j\det A$: các hạng khác có hai cột trùng nhau nên bằng $0$. Vì thế $D_j=x_jD$.

### Cách lập đúng mỗi định thức
Mỗi $A_j$ bắt đầu từ $A$ gốc; thứ tự các cột còn lại không thay đổi. Thay tiếp trên $A_{j-1}$ sẽ tạo nhiều cột $B$ và không còn là định thức cần tìm. Nếu chỉ hỏi một ẩn, chỉ cần $D$ và đúng $D_j$ ấy.

### Khi định thức hệ số bằng $0$
Không dùng công thức chia Cramer. Nếu có $D_j\ne0$, hệ không thể có nghiệm vì mọi nghiệm đều phải thỏa $D_j=x_jD$. Nếu tất cả $D_j=0$, vẫn phải xét hạng: điều này chưa đủ phân biệt vô nghiệm và vô số nghiệm ở cấp tổng quát. Khử Gauss là phương pháp xử lý đầy đủ trong nhánh suy biến.`,
    },
    'exam-methods': {
      title: 'Giải và biện luận hệ theo tham số',
      references: [pnta(2, '12, 18–24, 29–31'), lxt('lecture05', '9–10'), 'Lời giải K51 · main.pdf · trang PDF 222–223'],
      content: R`### Nhánh thường và các giá trị ngoại lệ
Với hệ vuông $A(t)X=B(t)$, đặt $D(t)=\det A(t)$. Nhánh $D(t)\ne0$ có nghiệm duy nhất; dùng Gauss hoặc Cramer nếu cần biểu thức nghiệm. Nhánh $D(t)=0$ chỉ cho các giá trị cần kiểm tra thêm, không tự cho biết vô nghiệm hay vô số nghiệm.

### Hai cách triển khai đầy đủ
- Khử trực tiếp $[A(t)\mid B(t)]$, tách nhánh trước mỗi phép chia cho biểu thức tham số.
- Tìm các giá trị làm $D(t)=0$, thay từng giá trị vào **toàn hệ gốc**, rồi so sánh hạng hệ số và hạng mở rộng.

Nếu $D(t)$ đồng nhất bằng $0$, không có nhánh Cramer; phải biện luận bằng khử hoặc định thức con. Với hệ chữ nhật cũng dùng phương pháp hạng thay cho định thức toàn bảng.

### Một dòng cuối chưa phải kết luận của cả hệ
Với dòng $(0,\ldots,0,p(t)\mid q(t))$: $p\ne0$ cho một trụ; $p=0,q\ne0$ cho mâu thuẫn; $p=q=0$ cho dòng thừa. Trong trường hợp cuối, xét các dòng còn lại để xác định hạng và số ẩn tự do.

### Chốt tập tham số
Ba tập giá trị cho nghiệm duy nhất, vô số nghiệm và vô nghiệm phải rời nhau, phủ hết miền tham số hợp lệ. Tập “có nghiệm” là hợp của hai nhánh đầu. Thử một vài giá trị bằng máy chỉ kiểm tra các giá trị ấy, không thay thế được lập luận cho toàn miền.`,
      trap: { title: 'Bỏ mất nhánh tham số', wrong: 'Chỉ xét các nghiệm của định thức rồi dừng biện luận.', right: 'Cần kết luận cả nhánh định thức khác 0 và kiểm tra riêng từng giá trị ngoại lệ.', explanation: 'Một phép chia có thể loại mất giá trị tham số; biện luận phải phủ hết miền được phép.' },
    },
    'exam-logic': {
      title: 'Cấu trúc tập nghiệm và tổ hợp các nghiệm',
      conditions: R`Xét hệ tuyến tính trên $\mathbb R$. Kết luận bằng định thức chỉ dùng khi $A$ vuông; các quan hệ tuyến tính giữa nghiệm không cần giả thiết vuông.`,
      references: [pnta(2, '27, 32–33'), lxt('lecture05', '3–6')],
      definition: R`Nếu $AX_1=AX_2=B$ thì $A(X_1-X_2)=0$. Hiệu hai nghiệm của cùng một hệ luôn giải hệ thuần nhất tương ứng.`,
      content: R`### Hai nghiệm phân biệt kéo theo vô số nghiệm
Nếu $X_1\ne X_2$, đặt $H=X_2-X_1\ne0$. Khi đó $AH=0$ và mọi $X_1+tH$, $t\in\mathbb R$, đều giải $AX=B$. Hệ tuyến tính trên số thực không thể có đúng hai nghiệm phân biệt.

### Điều kiện cho một tổ hợp vẫn là nghiệm
$$A(\alpha X_1+\beta X_2)=(\alpha+\beta)B.$$
Nếu $B\ne0$, tổ hợp này giải hệ ban đầu khi và chỉ khi $\alpha+\beta=1$. Nếu $B=0$, mọi $\alpha,\beta$ đều được phép. Hiệu hai nghiệm có tổng hệ số bằng $0$, nên chỉ tự động giải hệ ban đầu khi vế phải bằng $0$.

### Đừng bỏ giả thiết về kích thước
Nếu một hệ tương thích có nghiệm duy nhất thì $r(A)=n$, nên hệ thuần nhất chỉ có nghiệm $0$. Chiều đảo còn cần tương thích với $B$ khi $A$ chữ nhật nhiều dòng hơn cột. Riêng với $A$ vuông, hạng $n$ cho khả nghịch nên hệ có nghiệm duy nhất với mọi vế phải.`,
      workedExample: { question: R`Hệ $AX=B$ có hai nghiệm phân biệt $X_1,X_2$. Giải thích vai trò của $X_1-X_2$ và $2X_1-X_2$.`, steps: [R`$A(X_1-X_2)=B-B=0$: hiệu là nghiệm không tầm thường của hệ thuần nhất.`, R`$A(2X_1-X_2)=2B-B=B$: tổ hợp này luôn là nghiệm của hệ ban đầu.`, R`Hiệu chỉ giải lại $AX=B$ khi $B=0$. Nếu $B\ne0$, phải phân biệt rõ hai hệ.`], casioTip: R`Thực hiện phép toán ở cả vế phải; không ngầm giữ $B$ khi lấy hiệu hai phương trình.` },
    },
  },
  4: {
    'section-1': {
      references: [pnta(3, '1–3'), lxt('lecture06', '2–3'), board(7, '1–3')],
      content: R`### Giữ một quy ước dòng–cột
$i$ là ngành **cung**, $j$ là ngành **nhận**. Cột $j$ mô tả định mức đầu vào để ngành $j$ sản xuất một đơn vị giá trị. $a_{ij}$ là yêu cầu trực tiếp, chưa gồm vòng cung ứng gián tiếp qua các ngành khác.

### Từ một đơn vị sang toàn bộ quy mô
$$x_{ij}=a_{ij}X_j,\qquad a_{ij}=\frac{x_{ij}}{X_j}\quad(X_j>0).$$
Mẫu số là tổng sản lượng của ngành **nhận** $j$. Hệ số không có đơn vị tiền tệ khi cả tử và mẫu đo theo cùng đơn vị giá trị; $x_{ij}$ và $X_j$ có cùng đơn vị và cùng thời kỳ.

### Phân biệt các đại lượng
| Ký hiệu | Ý nghĩa |
|---|---|
| $a_{ij}$ | Định mức đầu vào trực tiếp từ $i$ cho mỗi đơn vị của $j$. |
| $x_{ij}$ | Giao dịch trung gian thực từ $i$ sang $j$ trong kỳ. |
| $X_i$ | Tổng giá trị sản lượng gộp của ngành $i$. |
| $D_i$ | Nhu cầu cuối đối với sản phẩm ngành $i$. |

Mô hình tuyến tính giữ định mức công nghệ cố định trong phạm vi phân tích. Đổi công nghệ thì phải đổi đúng hệ số; không chỉ đổi sản lượng một ngành rồi giữ nguyên các cân đối khác.`,
    },
    'io-table': {
      title: 'Bảng giao dịch: tổng theo dòng và theo cột',
      references: [pnta(3, '1–3, 7–9'), lxt('lecture06', '2–4'), board(7, '1–4')],
      content: R`### Một cột dùng chung sản lượng ngành nhận
Đặt $T=(x_{ij})$. Bảng hệ số và bảng giao dịch liên hệ bởi
$$T=A\,\operatorname{diag}(X_1,\ldots,X_n).$$
Vì vậy cột $j$ của $A$ được nhân toàn bộ với $X_j$. Không nhân từng dòng với $X_i$.

### Hai phép cộng trả lời hai câu hỏi
| Tổng | Ý nghĩa |
|---|---|
| $\sum_j x_{ij}=\sum_j a_{ij}X_j$ | Tổng ngành $i$ bán/cung trung gian cho các ngành. |
| $\sum_i x_{ij}=X_j\sum_i a_{ij}$ | Tổng đầu vào trung gian ngành $j$ mua/nhận. |

Trong tổng theo dòng, các ngành nhận có thể có quy mô khác nhau, nên không tự đặt một $X_i$ chung ra ngoài. Trong tổng theo cột, cùng ngành nhận nên đặt $X_j$ ra ngoài được. Tự cung $x_{ii}$ vẫn được tính nếu giả thiết không loại nó.

### Kiểm tra tổng và phần còn lại
Cộng toàn bảng theo dòng hoặc cột phải cho cùng tổng giao dịch trung gian; không cộng cả hai lần. Tổng dòng $i$ không cần bằng tổng cột $i$.

$D_i=X_i-\sum_j x_{ij}$ là phần còn lại **theo dòng**. Trong bảng chi phí đầy đủ, phần còn lại **theo cột** có dạng $X_j(1-\sum_i a_{ij})$ và phản ánh đầu vào ngoài hệ/giá trị tăng thêm theo quy ước bảng. Hai đại lượng không đồng nhất theo từng ngành.`,
    },
    'io-flows': {
      references: [pnta(3, '5–9, 14–15, 21–22'), board(7, '2–3, 8–10')],
      content: R`### Đổi câu chữ thành các chỉ số
“Ngành $i$ cung cho các ngành trong tập $J$” giữ cố định dòng $i$:
$$\sum_{j\in J}x_{ij}=\sum_{j\in J}a_{ij}X_j.$$
“Các ngành trong tập $S$ cung cho ngành $j$” giữ cố định cột $j$:
$$\sum_{i\in S}x_{ij}=X_j\sum_{i\in S}a_{ij}.$$

### Bài toán ngược có điều kiện
Nếu $a_{ij}>0$, biết một giao dịch cho $X_j=x_{ij}/a_{ij}$. Hai ô cùng cột có cùng sản lượng nhận, nên $x_{ij}/x_{kj}=a_{ij}/a_{kj}$ khi mẫu khác $0$. Hai ô khác cột không được tự khử các sản lượng khác nhau.

Biết tổng đầu vào của ngành $j$ bằng $C_j$ và $X_j>0$ thì $\sum_i a_{ij}=C_j/X_j$. Từ đó tìm hệ số chưa biết trong cột, rồi kiểm tra tính không âm và các giả thiết của bảng.

### Hai chiều giao dịch khác nhau
Mệnh đề $x_{ij}=k x_{ji}$ tương đương $a_{ij}X_j=k a_{ji}X_i$. Chỉ khi đã biết $X_i=X_j>0$ mới rút thành quan hệ giữa riêng hai hệ số. Hướng cung–nhận quyết định cả vị trí hệ số lẫn sản lượng cần nhân.`,
    },
    'section-2': {
      references: [pnta(3, '2–4'), lxt('lecture06', '3–6'), 'Lời giải K51 · main.pdf · trang PDF 198–200'],
      conditions: R`$A\ge0$ là ma trận hệ số cùng quy ước dòng cung–cột nhận. Nghiệm đại số duy nhất cần $I-A$ khả nghịch; để sản lượng có ý nghĩa kinh tế cần kiểm tra tính không âm.`,
      content: R`### Cân đối đầu ra của từng ngành
$$X_i=\sum_{j=1}^n x_{ij}+D_i=\sum_{j=1}^n a_{ij}X_j+D_i.$$
Gộp các dòng:
$$\boxed{X=AX+D\iff(I-A)X=D.}$$
Ô chéo của $I-A$ là $1-a_{ii}$; ô ngoài chéo là $-a_{ij}$. Ma trận cần giải/đảo là $I-A$, không phải $A$.

### Điều kiện đại số và ý nghĩa kinh tế
Khi $\det(I-A)\ne0$, có $X=(I-A)^{-1}D$. Điều kiện này tự nó chỉ bảo đảm nghiệm đại số duy nhất, chưa bảo đảm mọi thành phần là sản lượng không âm.

Trong giả thiết cơ bản của bài giảng, $a_{ij}\ge0$ và tổng **mỗi cột** nhỏ hơn $1$ là một điều kiện đủ để $I-A$ khả nghịch, nghịch đảo không âm và $D\ge0$ cho $X\ge0$. Tổng cột ở đây có nghĩa tổng định mức đầu vào của ngành nhận. Về mặt đại số, tổng **mỗi dòng** nhỏ hơn $1$ cũng là một điều kiện đủ khác cho cùng tính khả nghịch và không âm; nhưng không được nhầm tổng dòng với tổng đầu vào ngành nhận khi đọc bảng. Chỉ kiểm tra từng $a_{ij}<1$ riêng lẻ thì chưa đủ.

### Không âm khác dương nghiêm ngặt
Không mặc định mọi ô của nghịch đảo đều dương: nếu các ngành không liên kết, ô ngoài chéo có thể bằng $0$. Nếu $D$ có thành phần bằng $0$, không tự kết luận mọi sản lượng đều dương. Sau khi giải, kiểm tra từng phương trình cân đối và đơn vị của $X,D$ trước khi diễn giải.`,
    },
    'section-3': {
      references: [pnta(3, '4, 18–21'), lxt('lecture06', '6')],
      content: R`### Trừ hai trạng thái có cùng công nghệ
Đặt $L=(I-A)^{-1}$. Từ $(I-A)X=D$ và $(I-A)X'=D'$:
$$\boxed{\Delta X=L\Delta D},\qquad\Delta X=X'-X,\quad\Delta D=D'-D.$$
Đây là **đẳng thức chính xác** trong mô hình tuyến tính, không phải xấp xỉ chỉ đúng khi biến động nhỏ.

### Mỗi cột của nghịch đảo là một phản ứng
Nếu nhu cầu cuối chỉ tăng một đơn vị ở ngành $j$, $\Delta D=e_j$, thì $\Delta X=Le_j$ là cột $j$ của $L$. Phần tử $l_{ij}$ là mức sản lượng ngành $i$ cần điều chỉnh, gồm cả tác động trung gian, cho một đơn vị nhu cầu cuối ngành $j$.

### Nhiều nhu cầu thay đổi đồng thời
$$\Delta X=\sum_j\Delta D_jL_{\cdot j},\qquad X'=X+\Delta X=LD'.$$
Một thành phần $\Delta D_j$ giảm không buộc mọi sản lượng liên quan đều giảm khi các nhu cầu khác còn thay đổi. Cần cộng đầy đủ các tác động. Nếu $A$ đổi, không dùng công thức giữ nguyên $L$ này để thay cho việc giải mô hình công nghệ mới.`,
    },
    'io-technology': {
      references: [pnta(3, '16–18'), lxt('lecture06', '5'), board(7, '7–9'), 'Lời giải K51 · main.pdf · trang PDF 198–200'],
      content: R`### Đổi đúng định mức đầu vào
Ngành $j$ tiết kiệm tỷ lệ $s$ đầu vào mua từ ngành $i$ nghĩa là
$$a'_{ij}=(1-s)a_{ij},\qquad0\le s\le1.$$
Ngành cung $i$ xác định dòng, ngành tiết kiệm/nhận $j$ xác định cột. Tỷ lệ “tiết kiệm” khác tỷ lệ “còn sử dụng”; chỉ sửa các ô được giả thiết thay đổi.

### Giải lại toàn bộ cân đối
$$X'=A'X'+D',\qquad(I-A')X'=D'.$$
Nếu nhu cầu cuối không đổi thì $D'=D$. Không lấy một sản lượng cũ nhân trực tiếp với $1-s$: thay hệ số có thể làm các ngành cùng điều chỉnh thông qua liên kết sản xuất.

### Tách tác động công nghệ và nhu cầu
Từ hai hệ cũ/mới suy ra đẳng thức
$$\boxed{(I-A')\Delta X=(A'-A)X+\Delta D.}$$
Khi $\Delta D=0$, vế phải chỉ còn $(A'-A)X$. Khi $A'=A$, công thức trở lại $(I-A)\Delta X=\Delta D$. Nếu muốn tìm $\Delta X$ bằng nghịch đảo khi công nghệ đổi, phải dùng $(I-A')^{-1}$. Cuối cùng thế nghiệm vào **hệ mới**, không dùng $A$ cũ để kiểm tra $X'$.`,
    },
  },
  5: {
    'limits-core': {
      references: [pnta(4, '1–6')],
      content: R`### Giới hạn không phải giá trị tại điểm
Khi $x\to a$, xét các giá trị $x$ trong miền xác định và $x\ne a$. Hàm có thể không xác định tại $a$, hoặc có $f(a)$ khác giới hạn. Các phép biến đổi để tính giới hạn chỉ cần đúng trên một lân cận thủng của $a$.

### Hai phía và một phía
Giới hạn hữu hạn hai phía bằng $L$ khi cả giới hạn trái và phải tồn tại hữu hạn và cùng bằng $L$. Nếu khác nhau thì không có giới hạn hai phía. Tại đầu mút miền xét, dùng giới hạn một phía phù hợp.

### Tại vô cực và giới hạn vô cực
$x\to+\infty$ và $x\to-\infty$ là hai bài toán riêng. Dấu $+\infty$ hoặc $-\infty$ mô tả hàm không bị chặn theo một chiều, không phải số thực để thay vào mọi phép toán.

### Quy tắc tính và dạng vô định
Với các giới hạn hữu hạn, giới hạn bảo toàn tổng, hiệu, tích; với thương cần giới hạn mẫu khác $0$. Dạng $0/0$ hoặc $\infty/\infty$ chưa cho đáp số. Trước khi biến đổi, kiểm tra miền, chiều tiến đến và dạng thực sự của biểu thức.`,
    },
    'special-limits': {
      references: [pnta(4, '6–14')],
      content: R`### Đưa đúng về biến nhỏ
Khi $u\to0$, các tỷ số chuẩn trong định nghĩa có giới hạn đã biết. Nếu tử dùng $u=ax$, mẫu dùng $v=bx$, phải giữ hệ số phát sinh khi tách tỷ số; không đồng nhất $u$ và $v$ chỉ vì cả hai cùng tiến về $0$.

Với số mũ thực $\alpha$ cố định, biểu thức $(1+u)^\alpha$ được xét khi $1+u>0$ gần $0$. Góc lượng giác dùng radian.

### So sánh bậc ở vô cực
Với phân thức đa thức, chia cho một lũy thừa cao nhất thích hợp. Tử thấp bậc hơn mẫu cho giới hạn $0$; cùng bậc cho tỷ số hệ số đầu. Khi tử cao bậc hơn, cần xét dấu và chiều vô cực. Không suy ra dấu chỉ từ chênh lệch bậc.

### Định lý kẹp và nhân tử bị chặn
Nếu $g\le f\le h$ gần điểm xét và $g,h$ cùng có giới hạn $L$, thì $f\to L$. Đặc biệt, một hàm tiến về $0$ nhân một hàm bị chặn sẽ tiến về $0$, dù hàm bị chặn không có giới hạn.

### Cẩn thận khi các hạng triệt tiêu
Các tương đương vô cùng bé thường dùng thuận lợi trong tích và thương. Không thay từng hạng ở một tổng/hiệu rồi bỏ qua việc các hạng đầu triệt tiêu; khi đó cần giữ bậc cao hơn bằng biến đổi đại số, L’Hôpital đúng giả thiết hoặc Taylor có phần dư.`,
    },
    'continuity-piecewise': {
      references: [pnta(4, '14–17'), pnta(5, '1–7')],
      content: R`### Ba điều kiện của liên tục tại một điểm
$f(a)$ phải được định nghĩa; giới hạn khi $x\to a$ phải tồn tại hữu hạn; và giới hạn đó bằng $f(a)$. Với điểm nối của hàm từng đoạn:
$$\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a).$$
Giá trị tại điểm lấy từ đúng nhánh có chứa dấu bằng.

### Khả vi là bước kiểm tra tiếp theo
Đạo hàm trái và phải dùng cùng giá trị $f(a)$ trong thương sai phân. Hàm khả vi khi cả hai giới hạn hữu hạn và bằng nhau. Khả vi suy ra liên tục; liên tục không bảo đảm khả vi.

### Trình tự biện luận tham số
Trước hết tìm điều kiện liên tục, sau đó mới khớp hai đạo hàm một phía. Không chỉ lấy công thức đạo hàm của các nhánh rồi so sánh trong khi hàm còn nhảy tại điểm nối. Có thể dùng giới hạn đạo hàm nhánh như một tiêu chuẩn đủ khi nhánh liên tục đến đầu mút và các giả thiết tương ứng được bảo đảm; định nghĩa thương sai phân luôn là cách kiểm tra trực tiếp.`,
    },
    'section-1': {
      references: [pnta(5, '1–7'), lxt('lecture07', '3–6')],
      content: R`### Một giới hạn của tốc độ trung bình
Với $h\ne0$, tỷ số $[f(x_0+h)-f(x_0)]/h$ là hệ số góc cát tuyến. Đạo hàm là giới hạn hữu hạn của tỷ số này khi $h\to0$, không phải giá trị thu được bằng cách thế trực tiếp $h=0$.

### Tiếp tuyến và đơn vị
Nếu đạo hàm hữu hạn tồn tại, tiếp tuyến tại $(x_0,f(x_0))$ có phương trình
$$y=f(x_0)+f'(x_0)(x-x_0).$$
Đơn vị của $f'$ là đơn vị đầu ra chia đơn vị đầu vào. $f(x_0)$ là **mức**, còn $f'(x_0)$ là **tốc độ tức thời**. Độ lớn đạo hàm cho tốc độ biến thiên; dấu cho chiều tăng/giảm cục bộ theo xấp xỉ tuyến tính.

### Quan hệ với liên tục
Có đạo hàm suy ra liên tục, nhưng hàm liên tục có thể có góc gãy. Hai đạo hàm một phía hữu hạn phải bằng nhau để có đạo hàm hai phía. Độ dốc tiến tới vô cực không phải một đạo hàm hữu hạn theo định nghĩa đang dùng.

### Giá trị đạo hàm và hàm đạo hàm
$f'(x_0)$ là một số tại một trạng thái; $f'$ là hàm mô tả tốc độ thay đổi ở các trạng thái khác nhau. Muốn tính đạo hàm tại một điểm, điểm đó phải thuộc miền thích hợp của hàm gốc.`,
    },
    'derivative-formulas': {
      references: [pnta(5, '21–26'), lxt('lecture07', '4'), board(8, '2–3')],
      definition: R`Bảng công thức phải được dùng cùng miền xác định. Với các hàm khả vi: $(u\pm v)'=u'\pm v'$, $(uv)'=u'v+uv'$ và $(u/v)'=(u'v-uv')/v^2$ khi $v\ne0$. Hàm hợp cần nhân thêm đạo hàm trong.`,
      reviseContent: content => content.replace(/Công thức hàm ngược[\s\S]*$/, R`Đạo hàm của hàm ngược cần một nhánh ngược thực sự. Một giả thiết đủ thường dùng là $f$ có đạo hàm liên tục gần $x_0$ và $f'(x_0)\ne0$; khi ấy có hàm ngược cục bộ gần $y_0=f(x_0)$ và
$$ (f^{-1})'(y_0)=\frac1{f'(x_0)}.$$
Phân biệt $f^{-1}$ là hàm ngược với $1/f$ là nghịch đảo giá trị. Ở công thức hàm ngược, đạo hàm dưới mẫu được tính tại $x_0$, không phải tại $y_0$.`),
    },
    'section-2': {
      title: 'Hàm hợp và quy tắc dây chuyền',
      references: [pnta(5, '22–28'), lxt('lecture07', '4'), board(8, '2–3')],
      conditions: R`$u=u(x)$ khả vi tại điểm xét; $F$ khả vi tại giá trị tương ứng $u(x)$. Kiểm tra miền xác định của mọi tầng và mẫu số nếu có phép chia.`,
      content: R`### Tốc độ qua từng tầng phụ thuộc
$$y=F(u),\quad u=u(x)\quad\Longrightarrow\quad y'=F'(u(x))u'(x).$$
Lấy đạo hàm ngoài theo biến $u$, giữ nguyên giá trị $u(x)$ trong kết quả, rồi nhân đạo hàm trong. Không cần khai triển biểu thức trong trước.

### Nhiều tầng thì nhân đủ các tốc độ
Với $y=F(v)$, $v=G(u)$, $u=H(x)$:
$$\frac{dy}{dx}=F'(v)G'(u)H'(x).$$
Mỗi đạo hàm được tính tại đúng đối số của nó. Có thể vẽ chuỗi phụ thuộc để kiểm tra số tầng, thay vì nhớ công thức theo hình thức bên ngoài.

### Kết hợp với tích và thương
$$(uv)'=u'v+uv',\qquad (u/v)'=\frac{u'v-uv'}{v^2}\quad(v\ne0).$$
Nếu bản thân $u,v$ là hàm hợp, tiếp tục dùng dây chuyền ở mỗi đạo hàm. Đạo hàm của tích không phải tích hai đạo hàm. Sau khi tính công thức, mới thế điểm và kiểm tra điểm thuộc miền của hàm ban đầu.`,
    },
    'section-3': {
      references: [pnta(5, '29–33'), board(8, '6–7')],
      definition: R`Với quan hệ $g(x,y)=0$ xác định một nhánh khả vi $y=y(x)$ và $g_y\ne0$ tại điểm đang xét:
$$\boxed{y'=-\frac{g_x}{g_y}.}$$
Các đạo hàm riêng được tính tại cùng điểm trên quan hệ gốc.`,
      content: R`### Lấy đạo hàm của toàn bộ quan hệ
Trên nhánh nghiệm, $g(x,y(x))=0$. Dây chuyền cho
$$g_x+g_y y'=0.$$
$g_x$ giữ $y$ cố định, $g_y$ giữ $x$ cố định; nhưng khi lấy đạo hàm của **toàn quan hệ** theo $x$, $y$ cũng thay đổi nên phải có $y'$.

### Tìm đúng điểm trước khi thế
Nếu chỉ cho $x_0$, tìm $y_0$ từ $g(x_0,y_0)=0$, rồi chọn đúng nhánh theo dữ kiện. Nhiều nghiệm $y_0$ có thể cho nhiều độ dốc. Một điểm không thuộc đường cong không có tiếp tuyến của đường cong tại đó.

### Điều kiện đủ cho một nhánh cục bộ
Giả sử $g_x,g_y$ liên tục gần $(x_0,y_0)$, $g(x_0,y_0)=0$ và $g_y(x_0,y_0)\ne0$. Khi ấy quan hệ xác định cục bộ nhánh khả vi $y(x)$ và áp dụng công thức trên.

Nếu $g_y=0$, chỉ có thể kết luận công thức chia này không áp dụng trực tiếp. Không được tự kết luận rằng mọi nhánh đều không có đạo hàm: cần khảo sát quan hệ hoặc đổi cách tham số hóa.`,
    },
    'section-4': {
      references: [pnta(5, '59–61'), lxt('lecture07', '6')],
      content: R`### Phần tuyến tính của độ biến thiên
Với $h=dx$, khả vi tại $x_0$ nghĩa là
$$\Delta y=f(x_0+h)-f(x_0)=f'(x_0)h+o(h).$$
Vi phân $dy=f'(x_0)dx$ giữ phần tuyến tính. Vì vậy $\Delta y\approx dy$ khi bước đủ nhỏ; hai đại lượng không bằng nhau nói chung.

### Xấp xỉ giá trị hàm
$$f(x_0+h)\approx f(x_0)+f'(x_0)h.$$
Chọn điểm chuẩn $x_0$ gần điểm cần tính, thuộc miền và dễ tính hàm/đạo hàm. Nếu $|f''(t)|\le M$ trên đoạn nối hai điểm và các giả thiết Taylor thỏa, sai số tuyệt đối của xấp xỉ tuyến tính không vượt $M h^2/2$.

### Đọc dấu và độ lớn
$dy$ là mức thay đổi có đơn vị của đầu ra. Nó khác tốc độ $f'(x_0)$ và khác phần trăm thay đổi. Bước “một đơn vị” không tự động nhỏ: độ tin cậy còn tùy độ cong, quy mô và miền áp dụng của mô hình.`,
    },
    lhopital: {
      references: [pnta(5, '38–44'), lxt('lecture07', '9')],
      content: R`### Kiểm tra giả thiết trước mỗi lần dùng
Chỉ thay thương $f/g$ bằng thương $f'/g'$ trong bài giới hạn khi đã có dạng $0/0$ hoặc $\infty/\infty$ và các giả thiết khả vi, mẫu đạo hàm khác $0$, giới hạn thương đạo hàm tương ứng tồn tại. Với giới hạn hai phía, phải có kết quả phù hợp từ cả hai phía.

Đây không phải quy tắc đạo hàm của một thương. Sau mỗi lần lấy đạo hàm riêng tử và mẫu, kiểm tra lại dạng và điều kiện trước khi lặp.

### Chuyển các dạng khác
- $0\cdot\infty$: viết thành thương thích hợp.
- $\infty-\infty$: quy đồng, liên hợp hoặc phân tích trước.
- $1^\infty$, $0^0$, $\infty^0$: khi cơ số dương, đặt $y=u^v$, xét $\ln y=v\ln u$, rồi lấy hàm mũ sau khi tìm giới hạn.

### Một tiêu chuẩn có điều kiện
Không có giới hạn của $f'/g'$ không tự chứng minh thương gốc không có giới hạn. Ngược lại, nếu thương gốc không vô định thì thường thay trực tiếp hoặc dùng quy tắc giới hạn, không áp dụng L’Hôpital tùy tiện.`,
    },
    'higher-derivatives': {
      references: [pnta(5, '34–35')],
      content: R`### Lấy đạo hàm liên tiếp
$f^{(n)}$ là đạo hàm cấp $n$, không phải lũy thừa thứ $n$ của $f$. Quy ước $f^{(0)}=f$. Với $n\ge1$:
$$\frac{d^n}{dx^n}e^{ax}=a^ne^{ax},$$
$$\frac{d^n}{dx^n}\sin(ax)=a^n\sin\left(ax+\frac{n\pi}{2}\right),$$
$$\frac{d^n}{dx^n}\cos(ax)=a^n\cos\left(ax+\frac{n\pi}{2}\right).$$
Với $x>0$, $(\ln x)^{(n)}=(-1)^{n-1}(n-1)!/x^n$.

### Leibniz giữ tổng cấp bằng $n$
$$(uv)^{(n)}=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}.$$
Mỗi hạng có tổng cấp đạo hàm bằng $n$ và hệ số nhị thức tương ứng. Không thay bằng tích hai đạo hàm cùng cấp.

### Tận dụng cấu trúc trước khi tính
Đạo hàm của đa thức bậc $m$ bằng $0$ từ cấp $m+1$ trở đi. Tại một điểm đặc biệt, một số đạo hàm cấp thấp cũng có thể bằng $0$. Loại các hạng chắc chắn bằng $0$ trước khi tính tổng lớn; vẫn giữ đúng cấp của nhân tử còn lại và điều kiện miền.`,
    },
    'taylor-maclaurin': {
      references: [pnta(5, '44–48')],
      content: R`### Tâm khai triển và hệ số
Taylor quanh $x_0$ dùng các đạo hàm **tại $x_0$**, chia cho giai thừa tương ứng. Maclaurin là trường hợp $x_0=0$. Hệ số của $(x-x_0)^k$ bằng $f^{(k)}(x_0)/k!$.

### Phần dư quyết định mức chính xác
Nếu $|f^{(n+1)}(t)|\le M$ trên đoạn nối $x_0$ và $x$, thì
$$|R_n|\le\frac{M}{(n+1)!}|x-x_0|^{n+1}.$$
Điểm $\xi$ trong phần dư phụ thuộc $x$, không phải một hằng số cố định cho mọi lần tính. Bỏ phần dư thì dùng dấu xấp xỉ; không đổi đa thức hữu hạn thành đẳng thức chính xác với hàm.

### Các dạng địa phương thường dùng
Khi $h\to0$:
$$e^h=1+h+\frac{h^2}{2}+o(h^2),\qquad\cos h=1-\frac{h^2}{2}+o(h^2),$$
$$\sin h=h-\frac{h^3}{6}+o(h^3),\qquad\ln(1+h)=h-\frac{h^2}{2}+o(h^2).$$
Ký hiệu $o(h^k)$ nghĩa là phần dư chia cho $h^k$ tiến về $0$. Đây là phát biểu gần tâm, không khẳng định một chuỗi vô hạn hội tụ ở mọi $h$.

### Chọn bậc theo phép triệt tiêu
Trong giới hạn có tử là hiệu các biểu thức, giữ đến hạng đầu chưa triệt tiêu và kiểm soát phần dư so với mẫu. Trong xấp xỉ số, chọn bậc theo sai số cho phép và chặn đạo hàm trên đúng đoạn đang xét.`,
    },
    'second-differential': {
      references: [pnta(5, '61–63')],
      content: R`### Lấy vi phân tiếp với $dx$ cố định
Với $x$ là biến độc lập:
$$dy=f'(x)dx,\qquad d^2y=f''(x)(dx)^2.$$
Ký hiệu $d^2y$ khác $(dy)^2$; $(dx)^2$ khác $d(x^2)$.

### Hệ số một phần hai thuộc Taylor
Với hàm đủ khả vi gần điểm và $h=dx$ nhỏ:
$$f(x+h)-f(x)=f'(x)h+\frac12f''(x)h^2+o(h^2).$$
Vì vậy $\Delta y\approx dy+\tfrac12d^2y$. Vi phân cấp hai tự nó **không** có hệ số $1/2$.

### Tách hai loại bài toán
Tính $d^2y$ của một hàm đã biết là phép tính đạo hàm và vi phân. Nó không phải bài toán giải phương trình vi phân cấp hai. Trong phép đổi biến phụ thuộc, nếu $x$ không còn là biến độc lập thì phải dùng dây chuyền đầy đủ, không tự giữ công thức với $d^2x=0$.`,
    },
  },
  6: {
    'section-1': {
      references: [pnta(5, '7–10'), lxt('lecture07', '3–7'), board(8, '5')],
      content: R`### Biên là tốc độ tại một trạng thái
Với $y=f(x)$, biên $M_y(x_0)=f'(x_0)$ có đơn vị của $y$ chia đơn vị của $x$. Giá trị hàm $f(x_0)$ là mức đầu ra; đạo hàm là tốc độ thay đổi mức ấy. Hai đại lượng không thay thế cho nhau.

### Từ tốc độ đến thay đổi
Với bước $h$ nhỏ:
$$\Delta y=f(x_0+h)-f(x_0)=f'(x_0)h+o(h),\qquad dy=f'(x_0)h.$$
Do đó $\Delta y\approx dy$. Nếu tăng một đơn vị đầu vào, $\Delta y\approx f'(x_0)$ chỉ hữu ích khi bước một đơn vị đủ nhỏ đối với độ cong của hàm. Không tự đổi xấp xỉ thành đẳng thức.

### Dấu, đơn vị và cách đọc
Biên dương biểu thị đầu ra tăng theo đầu vào tại điểm; biên âm biểu thị giảm. Muốn biết mức thay đổi, nhân biên với **bước đầu vào có dấu**. Muốn biết phần trăm thay đổi, còn phải chia cho mức đầu ra hiện tại. Với hàm tuyến tính, xấp xỉ vi phân là chính xác trên mọi bước trong miền.`,
      trap: { title: 'Nhầm mức tổng với tốc độ', wrong: R`$f'(x_0)$ chính là $f(x_0)$ hoặc là mức tăng chính xác khi thêm một đơn vị.`, right: R`$f'(x_0)$ là tốc độ; $\Delta y=f(x_0+h)-f(x_0)$ và $dy=f'(x_0)h$ là hai đại lượng cần phân biệt.`, explanation: 'Nêu đơn vị và bước thay đổi trước khi diễn giải kết quả.' },
    },
    'section-3': {
      conditions: R`$y=f(x)$ khả vi tại điểm xét; $x\ne0$, $y\ne0$. Diễn giải thông thường theo phần trăm dùng các mức cơ sở dương.`,
      references: [pnta(5, '14–19'), lxt('lecture07', '7'), board(8, '5'), 'Bảng viết tay · Biên hscđ p1 · trang PDF 6–7'],
      content: R`### Đổi từ đơn vị tuyệt đối sang tỷ lệ
$$\varepsilon_{y,x}=\frac{x}{y}\frac{dy}{dx}.$$
Nhân đạo hàm với đầu vào chia đầu ra làm triệt tiêu đơn vị. Đổi đồng thời đơn vị đo bằng các hệ số hằng dương không đổi giá trị co giãn.

### Dùng với bước thay đổi nhỏ
$$\frac{\Delta y}{y}\approx\varepsilon_{y,x}\frac{\Delta x}{x}.$$
Hai vế đều là tỷ lệ; nếu đầu vào được cho bằng phần trăm thì đầu ra cũng được đọc bằng phần trăm. Giữ dấu của cả co giãn và bước thay đổi. Co giãn âm cùng một bước giảm đầu vào có thể tạo bước tăng đầu ra.

### Mức độ phản ứng tại điểm
Với các mức dương: $|\varepsilon|>1$ nghĩa là đầu ra phản ứng mạnh hơn theo tỷ lệ; $|\varepsilon|<1$ phản ứng yếu hơn; $|\varepsilon|=1$ phản ứng cùng độ lớn ở bậc nhất. Đây là nhận xét cục bộ. Không dùng co giãn tại một điểm để khẳng định chính xác thay đổi lớn trên cả khoảng.

### Liên hệ biên và bình quân
Khi $x\ne0$ và $y\ne0$:
$$\varepsilon_{y,x}=\frac{f'(x)}{f(x)/x}.$$
Nếu co giãn bằng $1$ tại một điểm thì biên bằng bình quân tại điểm đó; chưa suy ra $f(x)=x$ trên cả miền.`,
    },
    'section-2': {
      conditions: R`$x_1\ne x_2$ và hai giá trị hàm được xác định. Khi dùng định lý giá trị trung bình, cần liên tục trên đoạn và khả vi ở trong đoạn.`,
      references: [lxt('lecture07', '3–6'), pnta(5, '4–8')],
      content: R`### Cát tuyến và tiếp tuyến
Tốc độ thay đổi trung bình dùng hai trạng thái:
$$v_{\rm tb}=\frac{f(x_2)-f(x_1)}{x_2-x_1}.$$
Tốc độ biên $f'(x_0)$ dùng giới hạn khi khoảng co về điểm $x_0$. Trên một khoảng hữu hạn, chúng thường khác nhau. Nếu giả thiết định lý giá trị trung bình thỏa, có $c$ ở giữa hai đầu mút với $f'(c)=v_{\rm tb}$; không tự lấy $c$ là đầu mút hay trung điểm.

### Bình quân là phép chia khác
Đại lượng bình quân tại $x\ne0$ là $f(x)/x$, có ý nghĩa tổng đầu ra trên một đơn vị đầu vào. Nó chỉ trùng tốc độ trung bình tính từ gốc nếu $f(0)=0$. Khi lập công thức, xác định rõ cần **hiệu trên hiệu**, **tổng trên mức**, hay **đạo hàm tại điểm**.`,
    },
    'implicit-elasticity': {
      conditions: R`$g$ có đạo hàm riêng liên tục gần điểm $(x_0,y_0)$, $g(x_0,y_0)=0$, $g_y(x_0,y_0)\ne0$; thêm $x_0,y_0\ne0$ để tính co giãn.`,
      references: [pnta(5, '28–33'), 'Bảng viết tay · Biên hscđ p1 · trang PDF 7', 'Bảng viết tay · Biên hscđ tt · trang PDF 2–4'],
      content: R`### Độ dốc trước, co giãn sau
Lấy đạo hàm $g(x,y(x))=0$ theo $x$:
$$g_x+g_y y'=0,\qquad y'=-\frac{g_x}{g_y},\qquad \varepsilon_{y,x}=-\frac{g_x}{g_y}\frac{x}{y}.$$
Các đại lượng phải được tính tại **cùng một điểm** thuộc quan hệ. Không đảo vị trí $g_x,g_y$ hoặc bỏ dấu trừ.

### Chọn nhánh phù hợp
Nếu chỉ biết $x_0$, trước hết giải quan hệ để tìm $y_0$ và dùng điều kiện miền hoặc điều kiện kinh tế để chọn nhánh. Sau đó kiểm tra $g_y\ne0$. Không cần giải tường minh toàn bộ hàm $y(x)$.

### Khi mẫu bằng không
$g_y=0$ làm công thức trên không áp dụng tại điểm ấy; không tự suy ra không tồn tại hàm hoặc không tồn tại đạo hàm. Cần phân tích quan hệ/nhánh riêng. Nếu $y_0=0$ thì phần trăm thay đổi tính trên mức cơ sở ấy không được xác định bằng công thức co giãn.`,
      recall: { front: R`Tính co giãn của $y$ theo $x$ khi chỉ biết $g(x,y)=0$ theo trình tự nào?`, back: R`Tìm điểm và chọn nhánh; kiểm tra $g_y\ne0$; tính $y'=-g_x/g_y$; nhân $x/y$ khi $x,y\ne0$. Mọi giá trị phải cùng tại điểm xét.` },
    },
    'economic-marginals': {
      references: [pnta(5, '9–12'), lxt('lecture07', '7, 13')],
      content: R`### Đúng hàm, đúng biến
Với sản lượng $q$, tổng chi phí $C(q)$, giá $p(q)$ và doanh thu $R(q)=q\,p(q)$:
$$MC=C'(q),\qquad MR=R'(q)=p(q)+q p'(q).$$
Biên có đơn vị tiền trên đơn vị sản phẩm. $MR=p$ khi giá cố định; khi giá thay đổi theo sản lượng, phải đạo hàm cả tích.

### Lợi nhuận biên và điểm dừng
$$\pi(q)=R(q)-C(q),\qquad \pi'(q)=MR-MC.$$
Tại cực đại **nội bộ** khả vi, $MR=MC$. Đây là điều kiện cần. Để kết luận, kiểm tra dấu $\pi'$ hoặc dấu $\pi''$, điều kiện miền, biên khả thi và các ứng viên khác. Không áp phương trình điểm dừng cho một tối ưu ở đầu mút.

### Giá trị biên khác thay đổi hữu hạn
Với $h$ nhỏ, $\Delta C\approx MC\,h$, $\Delta R\approx MR\,h$ và $\Delta\pi\approx(MR-MC)h$. Một bước nguyên bằng một sản phẩm vẫn là xấp xỉ nếu các hàm không tuyến tính.`,
    },
    'economic-average': {
      references: [pnta(5, '35–36'), 'Bộ Biên–HSCĐ · trang PDF 6 · câu 8–9'],
      definition: R`Với $q>0$: $$AC(q)=\frac{C(q)}q,\qquad AC'(q)=\frac{qC'(q)-C(q)}{q^2}=\frac{MC(q)-AC(q)}q.$$`,
      content: R`### Biên kéo bình quân theo hướng nào?
Vì $q>0$, dấu $AC'$ chính là dấu $MC-AC$: biên thấp hơn bình quân làm bình quân giảm; biên cao hơn làm bình quân tăng. Tại điểm dừng nội bộ của $AC$, hai đại lượng bằng nhau. Muốn kết luận cực tiểu, kiểm tra chuyển dấu từ âm sang dương hoặc điều kiện đủ khác.

### Liên hệ co giãn chi phí
Nếu thêm $C(q)\ne0$:
$$\varepsilon_{C,q}=\frac{qC'(q)}{C(q)}=\frac{MC(q)}{AC(q)}.$$
Tại cực tiểu nội bộ khả vi của $AC$ với $AC\ne0$, co giãn chi phí bằng $1$. Ngược lại, co giãn bằng $1$ tại một điểm chỉ cho điểm dừng của $AC$.

### Ba đại lượng cần tách
$AC=C/q$ là chi phí trên mỗi sản phẩm tại một quy mô. $MC=C'$ là tốc độ tức thời. $[C(q_2)-C(q_1)]/(q_2-q_1)$ là tốc độ trung bình giữa hai quy mô. Chi phí cố định ảnh hưởng $AC$ nhưng đạo hàm của nó bằng $0$ trong $MC$.`,
    },
    'demand-revenue': {
      references: [pnta(5, '17–21, 31')],
      content: R`### Quy ước dấu
Co giãn cầu có dấu là $\varepsilon=(p/q)q'(p)$. Với cầu dốc xuống, $\varepsilon<0$; độ lớn dùng để phân loại là $\eta=-\varepsilon=|\varepsilon|$. Phải nhận ra nguồn đang dùng quy ước nào trước khi thay vào công thức.

### Doanh thu theo giá
$$R(p)=p\,q(p),\qquad \frac{dR}{dp}=q(1+\varepsilon).$$
Với cầu dốc xuống: $\eta>1$ làm đạo hàm theo giá âm, $0\le \eta<1$ làm nó dương, $\eta=1$ làm nó bằng $0$. Đây là phản ứng quanh mức giá xét; điểm dừng chưa bảo đảm cực đại trên toàn miền.

### Đề cho cầu ngược
Nếu $p=p(q)$ có nhánh đảo khả vi và $p'(q)\ne0$:
$$\frac{dq}{dp}=\frac1{p'(q)},\qquad\varepsilon=\frac{p}{q p'(q)}.$$
Tìm đúng $q$ tương ứng với giá trước khi thế. Doanh thu biên theo sản lượng là đại lượng khác:
$$MR=\frac{dR}{dq}=p+qp'=p\left(1+\frac1\varepsilon\right).$$
Công thức cuối cần $\varepsilon\ne0$. Với cầu dốc xuống, $MR=p(1-1/\eta)$; đừng nhầm dấu của $dR/dp$ với dấu của $dR/dq$.

### Ước lượng đồng thời
Với bước nhỏ: $\Delta q/q\approx\varepsilon\,\Delta p/p$ và $\Delta R/R\approx(1+\varepsilon)\,\Delta p/p$. Dùng dấu của bước tăng/giảm giá, không chỉ nhân các độ lớn.`,
    },
    'consumption-saving': {
      references: [pnta(5, '13–14, 32–33')],
      content: R`### Đồng nhất thức phân bổ thu nhập
Khi mô hình dùng $I=C(I)+S(I)$:
$$MPC=C'(I),\qquad MPS=S'(I),\qquad MPC+MPS=1.$$
Đẳng thức cuối đến từ việc đạo hàm đồng nhất thức theo $I$. Nếu mô hình có thuế hoặc chuyển giao, xác định rõ $I$ là thu nhập nào và viết đúng cân đối trước.

### Biên khác tỷ phần tổng
Với $I\ne0$: $APC=C/I$, $APS=S/I$ và $APC+APS=1$. Biết $MPC$ không đủ để kết luận $APC$ bằng nó. Một hằng số tiêu dùng tự định tác động vào mức tổng và bình quân nhưng không vào đạo hàm.

### Hữu dụng biên
Với $U=U(x)$, $MU=U'(x)$. Nếu $U'>0$ và $U''<0$ thì hữu dụng tổng tăng nhưng tốc độ tăng giảm. “Biên giảm” khác với “mức tổng giảm”; mức tổng giảm cần dấu của đạo hàm cấp một âm.`,
    },
    'marginal-product-revenue': {
      references: [pnta(5, '12–13, 33–34')],
      content: R`### Chuỗi phụ thuộc đầu vào → sản lượng → doanh thu
Với $q=q(L)$ và $R=R(q)$:
$$MPL=\frac{dq}{dL},\qquad MRP=\frac{dR}{dL}=\frac{dR}{dq}\frac{dq}{dL}=MR\cdot MPL.$$
Đơn vị lần lượt là sản phẩm trên lao động, tiền trên sản phẩm và tiền trên lao động. Quy tắc dây chuyền là **nhân**, không cộng hai tốc độ.

### Giá bán có cố định không?
Nếu giá cố định $p$, $MR=p$ và $MRP=p\,MPL$. Nếu $p=p(q)$, phải tính $MR=p+qp'$ rồi mới nhân năng suất biên. Mỗi giá trị phải được tính ở cùng trạng thái $L\mapsto q(L)\mapsto p(q(L))$.

### Khi có nhiều đầu vào
Với $q=q(L,K)$, dùng $MPL=q_L$ khi giữ $K$ cố định và $MPK=q_K$ khi giữ $L$ cố định. Nếu cả hai thay đổi theo thời gian, dùng đạo hàm toàn phần; không dùng một đạo hàm riêng để thay cho tổng tác động.`,
    },
  },
};

const multivariableReview = {
  'section-1': {
    conditions: R`Tính tại điểm trong miền mà đạo hàm riêng đang xét tồn tại. Giữ các biến độc lập còn lại cố định.`,
    definition: R`Với $z=f(x,y)$: $$f_x(x_0,y_0)=\lim_{h\to0}\frac{f(x_0+h,y_0)-f(x_0,y_0)}h,$$ và $f_y$ được định nghĩa tương tự khi giữ $x=x_0$. Gradient là vectơ $\nabla f=(f_x,f_y)$.`,
    references: [pnta(6, '1–5'), lxt('lecture08', '3–8'), board(8, '4')],
    content: R`### Một biến chuyển động, các biến khác đứng yên
Đạo hàm riêng là đạo hàm một biến sau khi cố định mọi biến còn lại. Số hạng không phụ thuộc biến đang lấy đạo hàm trở thành hằng số. Tích, thương, hàm hợp vẫn dùng đúng các quy tắc một biến.

### Đọc theo lát cắt của đồ thị
$f_x$ là độ dốc của lát cắt khi $y$ cố định; $f_y$ là độ dốc khi $x$ cố định. Đơn vị của mỗi đạo hàm là đơn vị đầu ra chia đơn vị đầu vào tương ứng. Chúng không mô tả việc mọi đầu vào cùng tăng.

### Hàm hợp cần nhân đạo hàm bên trong
Nếu $z=F(u(x,y))$ thì $z_x=F'(u)u_x$, $z_y=F'(u)u_y$. Với $x^y$ trên miền $x>0$, đạo hàm theo $x$ dùng quy tắc lũy thừa với $y$ cố định; theo $y$ dùng quy tắc hàm mũ với $x$ cố định.

### Tồn tại đạo hàm riêng chưa đủ khả vi
Hai đạo hàm riêng chỉ khảo sát hai hướng tọa độ. Sự tồn tại của chúng tại một điểm chưa bảo đảm liên tục hay xấp xỉ tuyến tính theo mọi hướng. Tính khả vi được dùng riêng khi lập vi phân toàn phần.`,
  },
  'section-2': {
    definition: R`Nếu $f$ khả vi tại $(x_0,y_0)$ thì $$df=f_x(x_0,y_0)dx+f_y(x_0,y_0)dy,\qquad\Delta f\approx df.$$ Giá trị mới được xấp xỉ bởi $f(x_0,y_0)+df$.`,
    references: [pnta(6, '50–54'), lxt('lecture08', '11–13'), 'Bảng viết tay · Biên hscđ tt · trang PDF 2'],
    content: R`### Bản chất là tuyến tính hóa tại điểm gốc
Đặt $h=(\Delta x,\Delta y)$ và $\|h\|=\sqrt{(\Delta x)^2+(\Delta y)^2}$. Khả vi nghĩa là
$$\Delta f=\nabla f(x_0,y_0)\cdot h+o(\|h\|).$$
Vi phân giữ phần tuyến tính; phần dư nhỏ hơn bậc một khi $h\to0$. Các đạo hàm đều được tính tại cùng điểm gốc. Một điều kiện đủ thường dùng là các đạo hàm riêng cấp một liên tục trong lân cận.

### Tính thay đổi hay tính giá trị mới?
Nếu hỏi độ thay đổi, dùng $df$. Nếu hỏi giá trị mới, cộng thêm $f(x_0,y_0)$. Quy đổi gia số sang đúng đơn vị của biến; giảm đầu vào tương ứng gia số âm.

### Mở rộng và quy tắc dây chuyền
Với nhiều đầu vào, $df=\sum_i f_{x_i}dx_i$. Nếu các đầu vào phụ thuộc thời gian:
$$\frac{df}{dt}=\sum_i f_{x_i}\frac{dx_i}{dt}.$$
Đạo hàm toàn phần cộng mọi đường tác động, còn một đạo hàm riêng giữ các đầu vào khác cố định. Xấp xỉ tốt hay không còn phụ thuộc độ lớn bước và độ cong, không chỉ việc tính đúng phép nhân.`,
  },
  'partial-elasticity': {
    conditions: R`Hàm khả vi tại điểm xét, đầu ra và các đầu vào dùng trong tỷ lệ khác $0$. Khi đọc theo phần trăm thông thường, dùng các mức cơ sở dương.`,
    references: [pnta(6, '5–11'), lxt('lecture08', '9–10'), 'Bảng viết tay · Biên hscđ tt · trang PDF 4–5'],
    content: R`### Từ tác động riêng sang phần trăm
Với $z=f(x,y)$:
$$\varepsilon_{z,x}=\frac{x}{z}f_x,\qquad\varepsilon_{z,y}=\frac{y}{z}f_y.$$
Mỗi hệ số không có đơn vị và giữ biến còn lại cố định. Không dùng đạo hàm theo $y$ cho thay đổi của $x$.

### Nhiều thay đổi cùng lúc
Chia vi phân toàn phần cho mức đầu ra ban đầu:
$$\frac{\Delta z}{z}\approx\varepsilon_{z,x}\frac{\Delta x}{x}+\varepsilon_{z,y}\frac{\Delta y}{y}.$$
Nhân từng co giãn với tỷ lệ thay đổi **có dấu của đúng biến**, rồi cộng. Nếu chỉ một biến thay đổi, các gia số còn lại bằng $0$. Tổng hai co giãn tự nó chưa phải phần trăm thay đổi đầu ra.

### Giới hạn của cách đọc
Đây là phản ứng cục bộ ở điểm xét. Một co giãn dương/âm nói chiều tác động riêng, không tự nói chiều tổng khi nhiều đầu vào biến động. Các tích tương tác của gia số được bỏ khỏi xấp xỉ bậc nhất.`,
  },
  'section-3': {
    conditions: R`$Q=AK^\alpha L^\beta$, $A,K,L>0$. Trong mô hình sản xuất thông thường, $\alpha,\beta>0$; nêu thêm giả thiết khi nói năng suất biên giảm.`,
    references: [pnta(6, '5–8'), lxt('lecture08', '8–9')],
    content: R`### Biên và co giãn không phải cùng đại lượng
$$MPK=Q_K=\alpha\frac QK,\qquad MPL=Q_L=\beta\frac QL.$$
Hai đạo hàm phụ thuộc trạng thái và có đơn vị. Co giãn riêng không đổi: $\varepsilon_{Q,K}=\alpha$, $\varepsilon_{Q,L}=\beta$. Hệ số $A$ thay đổi mức sản lượng nhưng không thay hai co giãn này.

### Thay đổi đồng thời
$$\frac{\Delta Q}{Q}\approx\alpha\frac{\Delta K}{K}+\beta\frac{\Delta L}{L}.$$
Với tỷ lệ hữu hạn $r_K,r_L>-1$, quan hệ chính xác là $Q'/Q=(1+r_K)^\alpha(1+r_L)^\beta$, khác tổng tuyến tính ở trên.

### Lợi suất theo quy mô
Nhân **cả hai đầu vào** với $t>0$ cho $Q(tK,tL)=t^{\alpha+\beta}Q(K,L)$. Tổng số mũ nhỏ hơn, bằng, lớn hơn $1$ tương ứng lợi suất giảm, không đổi, tăng theo quy mô.

### Năng suất biên giảm là phép thử khác
$$Q_{KK}=\alpha(\alpha-1)\frac Q{K^2},\qquad Q_{LL}=\beta(\beta-1)\frac Q{L^2}.$$
Với $0<\alpha<1$, năng suất biên theo vốn giảm khi tăng riêng vốn; tương tự cho $0<\beta<1$. Một hàm có thể đồng thời có năng suất biên riêng giảm và lợi suất theo quy mô không đổi.`,
  },
  'multivariable-domain': {
    references: [pnta(6, '1–2')],
    content: R`### Giao các điều kiện
Miền xác định là tập mọi cặp đầu vào làm **toàn bộ công thức** có nghĩa trong số thực. Căn bậc chẵn cần biểu thức dưới căn không âm; log cần đối số dương; mẫu số phải khác $0$. Nếu một căn nằm ở mẫu, kết hợp hai yêu cầu để được biểu thức dưới căn dương.

### Miền công thức và miền mô hình
Một hàm có thể có miền toán học rộng hơn miền kinh tế. Giá, lượng và đầu vào không âm hoặc dương theo giả thiết mô hình; không tự bỏ những điều kiện ấy khi chọn nghiệm.

### Điểm trong và biên
Điểm trong có một lân cận nhỏ nằm trọn trong miền. Các công thức đạo hàm và tiêu chuẩn cực trị nội bộ thường dùng tại đó. Một điểm biên vẫn có thể là tối ưu, dù không thỏa hệ gradient bằng $0$. Việc công thức có giá trị trên biên chưa bảo đảm đạo hàm hữu hạn tại biên.`,
  },
  'second-partials': {
    references: [pnta(6, '14–16'), lxt('lecture08', '5–6')],
    definition: R`Quy ước ở đây: $$f_{xx}=\partial_x(f_x),\quad f_{xy}=\partial_y(f_x),\quad f_{yx}=\partial_x(f_y),\quad f_{yy}=\partial_y(f_y).$$ Nếu $f\in C^2$ gần điểm thì $f_{xy}=f_{yx}$.`,
    content: R`### Đọc rõ thứ tự thay vì đoán theo chỉ số
Ở đây $f_{xy}$ nghĩa là lấy theo $x$ trước, rồi theo $y$. Hai bộ slide có quy ước viết chỉ số khác nhau; phép toán đã nêu là chuẩn dùng trong bài ôn. Khi các đạo hàm cấp hai liên tục gần điểm, hai đạo hàm hỗn hợp bằng nhau nên khác biệt ký hiệu không làm đổi giá trị.

### Đạo hàm của đạo hàm
$f_{xx}$ đo biến thiên của độ dốc theo $x$ khi tiếp tục đổi $x$; $f_{xy}$ đo độ dốc theo $x$ thay đổi thế nào khi đổi $y$. Khi tính lần hai, tiếp tục áp dụng quy tắc tích/hàm hợp; không chỉ đạo hàm hệ số đứng ngoài.

### Ma trận Hessian
$$H_f=\begin{pmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{pmatrix}.$$
Với $f\in C^2$, Hessian đối xứng. Chỉ biết hai đạo hàm hỗn hợp tồn tại tại đúng một điểm chưa đủ để tự đổi thứ tự.`,
  },
  'second-total-differential': {
    references: [pnta(6, '54–55'), lxt('lecture08', '11')],
    content: R`### Vi phân tiếp với các gia số độc lập
Lấy vi phân $df=f_xdx+f_ydy$ và giữ $dx,dy$ là các gia số độc lập. Hai hạng hỗn hợp cộng lại khi $f\in C^2$:
$$d^2f=f_{xx}(dx)^2+2f_{xy}dx\,dy+f_{yy}(dy)^2=h^TH_fh.$$
Ở đây $h=(dx,dy)^T$; mọi đạo hàm cùng tại điểm gốc. $d^2f$ khác $(df)^2$.

### Taylor bậc hai
Với $h\to0$:
$$\Delta f=df+\frac12d^2f+o(\|h\|^2).$$
Hệ số $1/2$ nhân **toàn bộ** dạng toàn phương, kể cả hạng chéo. Nếu cần giá trị mới, cộng thêm giá trị hàm ban đầu. Bậc hai vẫn là xấp xỉ trừ trường hợp phần dư triệt tiêu.

### Liên hệ cực trị
Tại điểm dừng, $df=0$. Khi đó dấu của dạng toàn phương Hessian quyết định phần biến thiên bậc hai. Nếu dạng này suy biến, nó có thể chưa đủ để phân loại; cần xét các hạng cao hơn hoặc trực tiếp dấu hàm quanh điểm.`,
  },
  'cross-demand': {
    references: [pnta(6, '11–14, 52–53'), lxt('lecture08', '10')],
    content: R`### Giữ rõ các yếu tố khác
Với $q_A=q_A(p_A,p_B,I)$, đạo hàm $\partial q_A/\partial p_B$ giữ giá $A$ và thu nhập cố định. Dấu dương biểu thị quan hệ thay thế theo chiều xét; dấu âm biểu thị bổ sung theo chiều xét. Đạo hàm theo chính giá $p_A$ trả lời câu hỏi khác.

### Co giãn chéo
$$\varepsilon_{q_A,p_B}=\frac{p_B}{q_A}\frac{\partial q_A}{\partial p_B}.$$
Nếu giá và lượng dương, dấu co giãn chéo trùng dấu đạo hàm chéo. Muốn kết luận theo hai chiều trong một mô hình hai hàm cầu, kiểm tra cả đạo hàm của $q_B$ theo $p_A$; dấu một chiều không tự chứng minh chiều còn lại.

### Khi nhiều giá cùng đổi
Dùng vi phân toàn phần với từng đạo hàm riêng và gia số tương ứng. Không dùng riêng một dấu đạo hàm chéo để kết luận lượng cầu tăng khi chính giá và thu nhập cũng thay đổi. Đây là mô tả cục bộ của mô hình, không phải quan hệ nhân quả tự được chứng minh từ công thức.`,
  },
  'input-compensation': {
    conditions: R`$Q$ có đạo hàm riêng liên tục gần điểm, $Q_K\ne0$. Xét nhánh đồng lượng qua điểm; các bước nhỏ dùng xấp xỉ vi phân.`,
    references: [pnta(6, '51–52'), lxt('lecture08', '11–12')],
    content: R`### Đường đồng lượng và độ dốc tiếp tuyến
Giữ $Q(K,L)$ không đổi:
$$dQ=Q_KdK+Q_LdL=0,\qquad\frac{dK}{dL}=-\frac{Q_L}{Q_K}.$$
Độ dốc là chính xác của nhánh đồng lượng tại điểm. Đổi nó thành gia số hữu hạn $\Delta K\approx-(Q_L/Q_K)\Delta L$ là xấp xỉ. Tỷ số thay đổi theo điểm và đơn vị; không phải một hệ số bù cố định toàn đường.

### Mục tiêu sản lượng cũng có thể thay đổi
Nếu muốn $\Delta Q$ nhỏ khác $0$:
$$\Delta K\approx\frac{\Delta Q-Q_L\Delta L}{Q_K}.$$
Đây là công thức bù đầu vào bậc nhất. Với Cobb–Douglas, giữ sản lượng cho $\alpha\,dK/K+\beta\,dL/L=0$; quan hệ hữu hạn chính xác là $(1+r_K)^\alpha(1+r_L)^\beta=1$.

### Khả thi chưa phải tối ưu
Đồng lượng giữ cùng đầu ra. Muốn tối thiểu chi phí còn phải biết giá đầu vào và kiểm tra điều kiện tối ưu. Không tự đồng nhất tỷ lệ kỹ thuật này với tỷ lệ giá ở mọi điểm.`,
  },
};
reviews[7] = multivariableReview;

reviews[8] = {
  'one-variable-extrema': {
    references: [pnta(5, '50–53'), lxt('lecture07', '10–12')],
    content: R`### Tìm đủ ứng viên trên đúng miền
Tại cực trị nội bộ khả vi, $f'(x_0)=0$ là điều kiện cần. Đạo hàm bằng $0$ chưa bảo đảm cực trị. Các điểm hàm có giá trị nhưng không có đạo hàm và các đầu mút miền cũng cần được khảo sát riêng.

### Bảng dấu đạo hàm
Nếu $f$ liên tục tại $x_0$ và khả vi ở hai phía gần đó:
- $f'$ đổi dấu từ $+$ sang $-$: cực đại địa phương.
- $f'$ đổi dấu từ $-$ sang $+$: cực tiểu địa phương.
- $f'$ nghiêm ngặt cùng dấu ở cả hai phía: không có cực trị tại $x_0$.

Không chỉ kiểm tra một vài giá trị số; cần biết dấu trên các khoảng đủ gần điểm. Nếu hàm không liên tục tại điểm, không dùng máy móc bảng dấu hai phía để suy giá trị tại điểm.

### Phép thử cấp hai
Tại điểm dừng, dưới giả thiết đủ trơn: $f''(x_0)>0$ cho cực tiểu, $f''(x_0)<0$ cho cực đại; $f''(x_0)=0$ chưa kết luận. Trên đoạn đóng mà hàm liên tục, so sánh giá trị tại các ứng viên nội bộ và hai đầu mút để tìm giá trị lớn nhất/nhỏ nhất.`,
  },
  'section-1': {
    references: [pnta(6, '17–20'), lxt('lecture08', '14–16')],
    content: R`### Hai hướng tọa độ cùng phải dừng
Tại cực trị nội bộ, cố định $y=y_0$ cho một bài cực trị theo $x$, nên $f_x(x_0,y_0)=0$. Cố định $x=x_0$ cho điều kiện còn lại. Do đó tìm điểm dừng bằng hệ
$$\nabla f=0\quad\Longleftrightarrow\quad f_x=0,\ f_y=0.$$
Giải hệ đầy đủ, không bỏ nhánh khi chia cho một biểu thức có thể bằng $0$. Mọi nghiệm phải thuộc miền xác định/miền kinh tế.

### Điểm dừng chỉ là ứng viên
Gradient bằng $0$ không nói hàm tăng hay giảm theo các hướng khác nhau. Tiếp tục dùng Hessian hoặc xét trực tiếp biến thiên quanh điểm. Một hệ vô nghiệm chỉ loại cực trị nội bộ khả vi; chưa loại tối ưu trên biên hay tại điểm không trơn.

### Cực trị có ràng buộc là bài khác
Trên một đường ràng buộc, không phải mọi hướng tọa độ đều khả thi. Không ép điều kiện $f_x=f_y=0$ cho bài đó; dùng thế biến hoặc nhân tử Lagrange sau khi xét tính chính quy.`,
  },
  'section-2': {
    references: [pnta(6, '18–23'), lxt('lecture08', '14–16')],
    content: R`### Ma trận độ cong tại điểm dừng
Với $f\in C^2$ và $M$ là điểm dừng:
$$H_f=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix},\qquad D=f_{xx}f_{yy}-f_{xy}^2.$$
Tất cả đại lượng sau đây được tính **tại $M$**:
- $D<0$: Hessian không xác định, $M$ là điểm yên ngựa.
- $D>0$, $f_{xx}>0$: cực tiểu địa phương nghiêm ngặt.
- $D>0$, $f_{xx}<0$: cực đại địa phương nghiêm ngặt.
- $D=0$: phép thử cấp hai chưa kết luận.

### Vì sao cần cả định thức và một dấu?
Tại điểm dừng, Taylor bắt đầu bằng $\tfrac12h^TH_fh$. Định thức âm cho các hướng có độ cong trái dấu; định thức dương cho dạng toàn phương xác định, còn $f_{xx}$ cho biết dấu dương hay âm. Chỉ nhìn $f_{xx}$, hoặc chỉ nhìn định thức dương, đều chưa đủ.

### Tại điểm khác không phải điểm dừng
Hessian dương xác định tại một điểm bất kỳ không làm điểm đó thành cực tiểu: phần tuyến tính $\nabla f\cdot h$ có thể khác $0$. Đừng dùng tiêu chuẩn phân loại trước khi kiểm tra hệ điểm dừng.`,
  },
  'degenerate-extrema': {
    references: [pnta(6, '18'), lxt('lecture08', '15')],
    content: R`### Không đủ thông tin khác với không có cực trị
Khi $D=0$, hạng bậc hai có ít nhất một hướng không quyết định được dấu. Điểm dừng vẫn có thể là cực tiểu, cực đại hoặc yên ngựa. Nếu toàn Hessian bằng $0$, càng cần xem phần bậc cao hoặc hàm gốc.

### Cách chứng minh phù hợp
Xét $f(M+h)-f(M)$, cố gắng phân tích thành tổng các biểu thức không âm/không dương trong **cả một lân cận** để chứng minh cực trị. Nếu tìm được hai đường tiến đến $M$ mà hiệu mang dấu trái nhau, đã đủ bác cực trị và xác nhận tính yên ngựa.

### Thử vài đường chưa chứng minh cực tiểu
Các đường thẳng theo trục có thể cùng cho dấu dương trong khi một đường cong khác cho dấu âm. Vì vậy thử đường là công cụ tìm phản ví dụ; muốn khẳng định dấu trên mọi hướng phải có lập luận bao phủ lân cận.`,
  },
  'section-3': {
    references: [pnta(6, '24–25'), lxt('lecture07', '12'), lxt('lecture08', '15')],
    conditions: 'Hàm liên tục trên một miền không rỗng, đóng và bị chặn thì đạt giá trị lớn nhất và nhỏ nhất trên miền đó. Miền mở hoặc không bị chặn cần được khảo sát riêng.',
    content: R`### Phân biệt tồn tại và tìm ứng viên
Hàm liên tục trên một miền **không rỗng, đóng và bị chặn** đạt giá trị lớn nhất và nhỏ nhất. Điều này bảo đảm tồn tại, chưa chỉ ra vị trí. Miền mở hoặc không bị chặn không có bảo đảm tự động; có thể chỉ có cận mà không đạt.

### Khảo sát cả phần trong lẫn biên
Tìm ứng viên trong miền bằng gradient, kể cả điểm không trơn nếu có. Trên mỗi cạnh hoặc đường biên, tham số hóa hoặc thế điều kiện để xét bài một biến; kiểm tra góc/đầu mút và các nhánh bị bỏ khi biến đổi. Cuối cùng so sánh **giá trị hàm**, không so sánh định thức Hessian.

### Khi miền không gọn
Xét hành vi gần biên bị loại, khi biến đi ra vô hạn và trên các thành phần miền. Một cực tiểu địa phương không tự là nhỏ nhất toàn miền. Có thể dùng tính lồi/lõm hoặc một bất đẳng thức trực tiếp để chứng minh toàn cục nếu giả thiết phù hợp.

### Cực trị trên biên
Tối ưu ở biên có thể có gradient khác $0$, vì những hướng làm hàm tăng hoặc giảm có thể đi ra ngoài miền. Giữ miền khả thi xuyên suốt lời giải.`,
  },
  'higher-order-extrema': {
    conditions: R`$f\in C^n$ gần điểm trong $x_0$; $n\ge2$ là cấp đầu tiên có đạo hàm khác $0$ tại $x_0$.`,
    references: [lxt('lecture07', '11'), pnta(5, '44–48')],
    content: R`### Hạng đầu tiên khác không quyết định dấu
Nếu $f'(x_0)=\cdots=f^{(n-1)}(x_0)=0$ và $f^{(n)}(x_0)\ne0$, thì
$$f(x_0+h)-f(x_0)=\frac{f^{(n)}(x_0)}{n!}h^n+o(h^n).$$
Với $n$ chẵn, $h^n$ dương ở cả hai phía: đạo hàm đầu tiên khác $0$ dương cho cực tiểu, âm cho cực đại. Với $n$ lẻ, $h^n$ đổi dấu nên không có cực trị.

### Đúng chữ “đầu tiên”
Phải kiểm tra mọi đạo hàm cấp thấp hơn tại điểm đều bằng $0$. Không chọn tùy một đạo hàm cấp chẵn vừa tính được và bỏ qua hạng trước nó.

### Khi không tìm được cấp đầu
Nếu các đạo hàm đã tính đều bằng $0$, chưa được kết luận bằng phép thử này. Có hàm trơn mà mọi đạo hàm tại điểm bằng $0$; khi ấy xét dấu trực tiếp hoặc bảng dấu đạo hàm là cách thích hợp hơn.`,
  },
  'convex-global': {
    references: [pnta(6, '24–26'), lxt('lecture07', '12'), lxt('lecture08', '15')],
    content: R`### Dấu trên toàn miền lồi
Trên miền lồi mở $D$, $f\in C^2$: Hessian nửa xác định dương tại mọi điểm cho hàm lồi; nửa xác định âm cho hàm lõm. Điểm dừng của hàm lồi là cực tiểu toàn cục; của hàm lõm là cực đại toàn cục. Dấu tại một điểm dừng chỉ cho thông tin địa phương.

### Điều kiện dễ kiểm tra trong hai biến
Hessian dương xác định khi $f_{xx}>0$ và $D>0$; âm xác định khi $f_{xx}<0$ và $D>0$. Nếu điều kiện tương ứng đúng trên toàn miền lồi, hàm lồi chặt/lõm chặt và điểm dừng, nếu có, là tối ưu toàn cục duy nhất.

Với nửa xác định dương, cần $f_{xx}\ge0$, $f_{yy}\ge0$ và $D\ge0$; không chỉ kiểm tra một đường chéo bằng $0$ cùng định thức bằng $0$. Nửa xác định âm đổi hai dấu đường chéo thành không dương.

### Giới hạn của kết luận
Tính lồi không bảo đảm có điểm đạt min trên miền mở hoặc không bị chặn. Nếu tối ưu nằm trên biên, điểm ấy không nhất thiết là điểm dừng tự do. Một biến dùng dấu $f''$ trên cả khoảng tương ứng. Bài ôn dùng “lồi” cho độ cong $f''\ge0$, tránh nhầm cách gọi hình mặt cong trong một số tài liệu.`,
  },
  'monopoly-tax': {
    title: 'Mô hình thuế đơn vị: hai bước tối ưu',
    conditions: R`Doanh nghiệp chọn $q\ge0$; thuế $t\ge0$ trên mỗi sản phẩm. Cầu ngược $p=a-bq$, chi phí $C=cq^2+dq+C_0$ với $a,b>0$, $c,d\ge0$ và $a>d$. Chi phí cố định $C_0$ đã phát sinh trong mô hình.`,
    references: [lxt('lecture07', '13')],
    content: R`### Giữ thuế cố định để tìm phản ứng doanh nghiệp
$$\pi(q;t)=(a-d-t)q-(b+c)q^2-C_0.$$
Vì $\pi_{qq}=-2(b+c)<0$, lượng tối ưu là
$$q^*(t)=\max\left\{0,\frac{a-d-t}{2(b+c)}\right\}.$$
Nghiệm âm của phương trình điểm dừng được thay bằng biên $q=0$, không giữ lượng bán âm. Với các giả thiết trên, lượng này cũng thỏa miền giá không âm.

### Thay phản ứng vào mục tiêu thu thuế
$$T(t)=tq^*(t).$$
Trên $0\le t\le a-d$, đây là parabol quay xuống; điểm tối đa là $t^*=(a-d)/2$. Với $t\ge a-d$, sản lượng và thu thuế đều bằng $0$ trong mô hình. Kiểm tra cả điểm dừng và các đầu mút.

### Phân biệt hai chủ thể
Doanh nghiệp tối đa lợi nhuận theo $q$; cơ quan thuế tối đa thu ngân sách theo $t$. Không giữ $q$ cố định khi đổi thuế. Nếu mô hình cho phép rút lui để tránh chi phí cố định hoặc có ràng buộc khác, phải đưa lựa chọn đó vào; công thức phản ứng trên không tự bao phủ mọi thị trường.`,
  },
  'two-market-profit': {
    references: [pnta(6, '29–33, 55'), lxt('lecture08', '16')],
    conditions: R`Hai thị trường tách biệt; bán hết lượng phân phối $q_1,q_2\ge0$. Kiểm tra miền mà các giá $p_i(q_i)$ không âm và các hàm cần lấy đạo hàm được xác định.`,
    definition: R`Với cầu ngược riêng $p_i(q_i)$ và chi phí theo tổng sản lượng, lợi nhuận là
$$\pi(q_1,q_2)=p_1(q_1)q_1+p_2(q_2)q_2-C(q_1+q_2).$$
Tối ưu theo hai lượng phân phối; đạo hàm chi phí phải được tính sau khi thay tổng sản lượng.`,
    content: R`### Tổng sản lượng đi vào hàm chi phí
Với hai lượng phân phối $q_1,q_2$ và cầu ngược riêng $p_i(q_i)$:
$$\pi=p_1(q_1)q_1+p_2(q_2)q_2-C(q_1+q_2).$$
Nếu chi phí phụ thuộc tổng, thay $q=q_1+q_2$ **trước khi đạo hàm**. Nói chung $C(q_1+q_2)\ne C(q_1)+C(q_2)$; hàm phi tuyến có thể tạo hạng chéo.

### Điều kiện nội bộ
$$\pi_{q_1}=MR_1-MC=0,\qquad\pi_{q_2}=MR_2-MC=0.$$
Hai doanh thu biên bằng cùng chi phí biên tại tổng sản lượng. Tìm điểm dừng xong còn phải kiểm tra lượng không âm, miền cầu và loại cực trị bằng Hessian hoặc tính lõm trên miền.

### Biên và các biến thể
Nếu ứng viên không khả thi, xét các biên như chỉ phục vụ một thị trường. Nếu chi phí là hàm trực tiếp $C(q_1,q_2)$, mỗi phương trình dùng đạo hàm riêng chi phí tương ứng; không ép hai đạo hàm ấy bằng nhau khi mô hình không có cấu trúc tổng sản lượng.`,
  },
};

reviews[9] = {
  'section-1': {
    title: 'Nhân tử Lagrange: điều kiện dừng trên ràng buộc',
    conditions: R`$f,g\in C^1$ gần ứng viên, $g(x_0,y_0)=c$, $\nabla g(x_0,y_0)\ne0$; xét điểm trong phần trơn của tập khả thi.`,
    references: [pnta(6, '33–35'), lxt('lecture08', '17–19')],
    content: R`### Chọn một quy ước và giữ nhất quán
Bài ôn dùng $L=f+\lambda(c-g)$. Lấy đạo hàm của đúng biểu thức này cho $f_x-\lambda g_x=0$, $f_y-\lambda g_y=0$ và $g=c$. Có thể dùng $f+\mu(g-c)$ với $\mu=-\lambda$; điểm $(x,y)$ không đổi khi tính nhất quán.

### Ý nghĩa hình học
Vectơ tiếp tuyến $t$ của đường $g=c$ thỏa $\nabla g\cdot t=0$. Tại cực trị chính quy, mục tiêu cũng dừng theo hướng khả thi: $\nabla f\cdot t=0$. Do đó
$$\nabla f=\lambda\nabla g.$$
Không cần $f_x=f_y=0$: gradient mục tiêu có thể khác $0$ nhưng vuông góc đường ràng buộc.

### Những điểm cần xét riêng
Hệ Lagrange chỉ cho ứng viên. Kiểm tra điều kiện đủ hoặc giá trị trên toàn tập khả thi. Nếu $\nabla g=0$, định lý không bảo đảm tồn tại nhân tử; không được bỏ điểm ấy. Với điều kiện thêm như $x,y\ge0$, xét các đầu mút/giao biên riêng.

### Hằng số ràng buộc
$c$ là mức cho trước và có thể là số thực bất kỳ về mặt toán học. $c>0$ chỉ là giả thiết tự nhiên trong một số bài ngân sách/sản lượng, không phải điều kiện của phương pháp Lagrange.`,
    recall: { front: R`Hệ Lagrange với $L=f+\lambda(c-g)$ là gì, và khi nào điều kiện cần áp dụng?`, back: R`$f_x-\lambda g_x=0$, $f_y-\lambda g_y=0$, $g=c$; dùng tại cực trị chính quy với $\nabla g\ne0$ và các hàm đủ trơn. Điểm kỳ dị hoặc đầu mút phải xét riêng.` },
  },
  'section-2': {
    title: 'Hessian biên: độ cong theo hướng khả thi',
    references: [pnta(6, '35–37'), lxt('lecture08', '20'), 'main.pdf · trang PDF 186–187 · nền tảng lý thuyết Lagrange'],
    content: R`### Đạo hàm của hàm Lagrange
Với $L=f+\lambda(c-g)$ và thứ tự $(x,y,\lambda)$:
$$H_2=\begin{pmatrix}L_{xx}&L_{xy}&-g_x\\L_{xy}&L_{yy}&-g_y\\-g_x&-g_y&0\end{pmatrix}.$$
Lấy các đạo hàm theo $x,y$ khi **giữ $\lambda$ cố định**, rồi thay cả $(x_0,y_0,\lambda_0)$ vào. Phần độ cong dùng Hessian của $L$, không tự thay bằng Hessian của riêng $f$ khi ràng buộc phi tuyến.

### Một hướng tiếp tuyến đủ trong bài hai biến, một ràng buộc
Đặt $t=(g_y,-g_x)^T\ne0$ và $H_L$ là khối $2\times2$ đạo hàm theo $x,y$. Khai triển định thức cho
$$\det H_2=-\left(g_y^2L_{xx}-2g_xg_yL_{xy}+g_x^2L_{yy}\right)=-t^TH_Lt.$$
Vì vậy tại ứng viên chính quy:
- $\det H_2>0$: độ cong tiếp tuyến âm, cực đại địa phương có điều kiện.
- $\det H_2<0$: độ cong tiếp tuyến dương, cực tiểu địa phương có điều kiện.
- $\det H_2=0$: phép thử chưa kết luận.

### Đối chiếu hai cách xếp ma trận trong slide
Đưa đồng thời hàng/cột biên lên đầu là cùng một hoán vị cho hàng và cột, không đổi định thức. Đổi dấu đồng thời hàng/cột biên cũng không đổi nó. Bởi vậy ma trận dùng $+g_x,+g_y$ ở biên có cùng định thức, miễn khối $H_L$ thuộc đúng hàm Lagrange đã lập.

### Phạm vi kết luận
Quy tắc dấu này dành cho hai biến với một ràng buộc đẳng thức chính quy. Nó cho cực trị **địa phương**, không chứng minh toàn cục và không tự mở rộng sang nhiều biến/ràng buộc bằng một định thức duy nhất.`,
  },
  'section-3': {
    references: [pnta(6, '42–48'), lxt('lecture08', '21')],
    content: R`### Cân bằng tác động biên trên đơn vị ràng buộc
Từ $f_x=\lambda g_x$, $f_y=\lambda g_y$, nếu các mẫu khác $0$:
$$\frac{f_x}{g_x}=\frac{f_y}{g_y}=\lambda.$$
Tỷ lệ là hệ quả của hệ điều kiện dừng tại ứng viên nội bộ, không thay thế phương trình ràng buộc hay điều kiện đủ. Nếu một mẫu bằng $0$, giữ hệ phương trình gốc để tránh mất nghiệm.

### Tối thiểu chi phí với sản lượng cho trước
Với giá lao động $w>0$, giá vốn $r>0$, mục tiêu $C=wL+rK$ và yêu cầu $Q(L,K)=Q_0$:
$$\mathcal L=wL+rK+\lambda(Q_0-Q).$$
Điều kiện nội bộ cho $w=\lambda Q_L$, $r=\lambda Q_K$, nên
$$\frac{Q_L}{Q_K}=\frac wr\quad\Longleftrightarrow\quad\frac{Q_L}{w}=\frac{Q_K}{r}.$$
Hai vế cuối là sản lượng biên trên đơn vị chi phí. Phải kết hợp với $Q=Q_0$ và kiểm tra tính tối thiểu, miền dương hoặc khả năng nghiệm góc.`,
  },
  'budget-constraint': {
    references: [pnta(6, '33–34, 41–42, 48–50'), lxt('lecture08', '17–19')],
    definition: R`Ràng buộc đẳng thức $g(x,y)=c$ chỉ cho phép các điểm trên tập mức ấy. Bất đẳng thức $g(x,y)\le c$ còn cho phép các điểm có giá trị nhỏ hơn $c$. Không tự thay “ngân sách tối đa” bằng “dùng hết ngân sách”.`,
    content: R`### Đường bằng và miền không vượt quá
$g(x,y)=c$ chỉ cho đường mức. $g(x,y)\le c$ còn cho phần bên trong; tập khả thi khác nhau nên nghiệm tối ưu có thể khác. “Ngân sách tối đa” không tự nghĩa là phải dùng hết.

### Khi nào có thể dùng hết ngân sách?
Nếu mục tiêu tăng theo các hàng hóa có giá dương, mọi điểm còn dư ngân sách và còn có thể tăng một hàng thường chưa tối ưu. Cần kiểm tra giả thiết tăng/khả thi ấy trong mô hình. Với mục tiêu có mức bão hòa hoặc lợi nhuận, tối ưu có thể ở nội miền và còn dư ngân sách.

### Quy trình kiểm tra
Với bất đẳng thức, xét ứng viên khi ràng buộc chưa hoạt động, khi nó hoạt động, và các biên khác như không âm. Hệ Lagrange cho đẳng thức xử lý phần biên chính quy; không tự thay toàn bộ bài bất đẳng thức bằng bài trên đường biên. Điều kiện KKT là khuôn khổ rộng hơn nhưng không cần đưa thêm vào công thức của bài ôn đẳng thức này.`,
  },
  'constraint-substitution': {
    title: 'Thế biến và chọn ràng buộc tương đương',
    conditions: R`Phép biến đổi phải giữ đúng tập khả thi và mọi nhánh; điều kiện trơn/chính quy cần được kiểm tra lại nếu dùng Lagrange.`,
    definition: R`Nếu ràng buộc cho một nhánh $y=y(x)$ thì xét $F(x)=f(x,y(x))$ trên đúng miền của $x$. Một dạng tương đương $g=c$ có thể viết thành $g-c=0$ hoặc $c-g=0$; không cần ép $c$ dương.`,
    references: [lxt('lecture08', '18'), pnta(6, '33–39')],
    content: R`### Thế biến phải giữ miền
Giải ràng buộc theo một biến, thay vào mục tiêu, xác định miền rồi tối ưu hàm một biến. Đường tròn/đường cong có thể cần nhiều nhánh hoặc tham số hóa; chỉ giữ một căn dương có thể làm mất ứng viên.

### Dấu và hằng số không làm đổi tập nghiệm
Đảo dấu ràng buộc đổi dấu nhân tử tương ứng. Cộng hằng số vào cả hai vế chỉ đổi cách ghi mức. Không cần chuẩn hóa mức thành số dương để áp phương pháp.

### Cùng tập nghiệm chưa chắc cùng tính chính quy
Nếu bình phương một phương trình ràng buộc, tập nghiệm thực có thể không đổi nhưng gradient của biểu thức mới bằng $0$ trên cả tập ấy. Khi đó hệ Lagrange mới không còn tương đương như một **phương pháp tìm ứng viên**. Ưu tiên biểu thức có gradient khác $0$ tại điểm đang xét.

### Kết luận trên cả tập khả thi
Sau khi giảm về một biến, kiểm tra đầu mút, các nhánh và hành vi ở vô hạn hoặc biên bị loại. Cực trị địa phương không tự thành toàn cục chỉ vì bài toán được diễn giải bằng kinh tế.`,
    recall: { front: 'Vì sao hai phương trình có cùng tập nghiệm vẫn cần kiểm tra lại trước khi dùng Lagrange?', back: R`Một phép biến đổi như bình phương có thể làm gradient ràng buộc bằng $0$ trên tập nghiệm. Cần giữ tập khả thi và điều kiện chính quy, không chỉ tính tương đương đại số.` },
  },
  'utility-budget': {
    references: [pnta(6, '48–49')],
    conditions: R`$x,y\ge0$, giá $p_x,p_y>0$, ngân sách $B>0$. Điều kiện đạo hàm dùng tại nghiệm nội bộ đủ trơn; kiểm tra riêng các đầu mút thuộc miền xác định.`,
    definition: R`Tối đa hóa $U(x,y)$ với ngân sách dùng hết $p_xx+p_yy=B$, đặt
$$\mathcal L=U(x,y)+\lambda(B-p_xx-p_yy).$$
Ở ứng viên nội bộ, $U_x/p_x=U_y/p_y=\lambda$. Đây là cân bằng hữu dụng biên trên một đơn vị chi tiêu, chưa phải điều kiện đủ cho tối ưu toàn cục.`,
    content: R`### Mô hình và hệ điều kiện
Với ngân sách được dùng hết $p_xx+p_yy=B$ và giá dương:
$$L=U+\lambda(B-p_xx-p_yy),\qquad\frac{U_x}{p_x}=\frac{U_y}{p_y}=\lambda.$$
Mỗi tỷ số là hữu dụng biên trên một đơn vị chi tiêu. Cân bằng $U_x=U_y$ chỉ phù hợp khi hai giá bằng nhau hoặc mô hình có thêm cấu trúc tương ứng.

### Kiểm tra nghiệm
Kết hợp tỷ lệ với phương trình ngân sách để tìm mức cụ thể. Kiểm tra $x,y$ không âm, các đầu mút nếu thuộc miền, và tính cực đại. Hàm hữu dụng không trơn ở đầu mút cần đánh giá trực tiếp, không thế vào đạo hàm không tồn tại.

### Ngân sách tối đa và biến đổi mục tiêu
Với $p_xx+p_yy\le B$, trước hết chứng minh nghiệm dùng hết ngân sách hoặc xét cả nội miền. Một biến đổi **tăng nghiêm ngặt** của $U$ giữ thứ tự và nghiệm tối ưu trên miền; bình phương chỉ dùng an toàn khi đã biết dấu phù hợp. Nhân tử và các đạo hàm không giữ nguyên khi đổi mục tiêu.`,
  },
  'production-budget': {
    references: [pnta(6, '41–48'), lxt('lecture08', '21'), 'main.pdf · trang PDF 186–187'],
    conditions: R`$K,L>0$ tại nghiệm nội bộ; giá đầu vào $w,r>0$. Các đạo hàm dùng trong tỷ lệ phải khác $0$. Phân biệt tối đa sản lượng với tối thiểu chi phí.`,
    definition: R`Tối đa $Q(L,K)$ với $wL+rK=B$ và tối thiểu $C=wL+rK$ với $Q(L,K)=Q_0$ là hai bài khác nhau. Ở ứng viên nội bộ có phép chia hợp lệ, cả hai có tỷ lệ
$$\frac{Q_L}{Q_K}=\frac wr.$$
Kết hợp đúng ràng buộc để tìm quy mô, rồi kiểm tra miền và tính tối ưu. Ký hiệu $\mathcal L$ dành cho hàm Lagrange, còn $L$ là lao động.`,
    content: R`### Hai mục tiêu, hai ràng buộc
Tối đa sản lượng với ngân sách cho trước:
$$\mathcal L_1=Q(L,K)+\lambda(B-wL-rK).$$
Tối thiểu chi phí với sản lượng cho trước:
$$\mathcal L_2=wL+rK+\mu(Q_0-Q(L,K)).$$
Ở ứng viên nội bộ có phép chia hợp lệ, cả hai dẫn tới $Q_L/Q_K=w/r$. Tuy vậy một bài cho $B$ để tìm mức $Q$, bài kia cho $Q_0$ để tìm chi phí cần thiết; không tráo dữ kiện.

### Tỷ lệ chưa xác định quy mô
Một tỷ lệ giữa $K$ và $L$ chứa vô số cặp. Phải kết hợp đúng ràng buộc, kiểm tra miền và điều kiện đủ. Nếu có thể thay biến, dùng hàm một biến để kiểm chứng cực trị toàn cục, kể cả các giới hạn ở biên.

### Phân bổ đơn hàng
Khi chia tổng sản lượng cho nhiều phân xưởng, mục tiêu có thể là tổng chi phí và ràng buộc là tổng lượng phải bằng đơn hàng. Lập đúng hàm chi phí từng nơi rồi lấy đạo hàm; không dùng công thức năng suất biên nếu mô hình đang tối ưu một đại lượng khác.`,
  },
};

reviews[10] = {
  'section-1': {
    references: [lxt('cong_thuc_bien_doi_tich_phan_tung_phan', '1–2'), board(9, '2–4'), board(10, '3–6')],
    reviseContent: content => content.slice(0, content.indexOf('### Đổi biến:')) + R`### Đổi biến là quy tắc dây chuyền theo chiều ngược
Nếu $u=g(x)$ thì $du=g'(x)dx$ và
$$\int f(g(x))g'(x)dx=F(g(x))+C,\qquad F'=f.$$
Đổi toàn bộ biểu thức và vi phân sang cùng biến. Với tích phân bất định, trả về biến ban đầu; với tích phân xác định, đổi cả hai cận hoặc trả về biến ban đầu trước khi thế cận. Không dùng cận của $x$ cho biểu thức theo $u$.

### Từng phần là quy tắc đạo hàm tích theo chiều ngược
$$\int u\,dv=uv-\int v\,du.$$
Chọn $u$ để đạo hàm đơn giản hơn, $dv$ để tìm được nguyên hàm. Các thứ tự ưu tiên chỉ là mẹo; điều quyết định là tích phân mới có dễ hơn không. Giữ các hệ số của hàm trong và chỉ cần một hằng số tích phân cuối cùng.

### Tích phân có dấu và diện tích
$\int_a^b f(x)dx$ là tích lũy có dấu. Nếu đồ thị cắt trục, phần dưới trục đóng góp âm. Diện tích hình học giữa đồ thị và trục là $\int_a^b|f(x)|dx$; tách tại các điểm đổi dấu trước khi tính. Cách kiểm tra nguyên hàm là lấy đạo hàm kết quả trên đúng khoảng.`,
  },
  'ode-model': {
    references: [pnta(7, '1–2'), lxt('slides-lec9_Vie', '2–8')],
    content: R`### Ẩn là cả một hàm
Một nghiệm phải khả vi trên khoảng và thỏa phương trình tại mọi điểm của khoảng ấy. Kiểm tra bằng đạo hàm rồi thế vào phương trình gốc; một cặp số chỉ kiểm tra được điều kiện đầu, chưa chứng minh nghiệm hàm.

### Họ nghiệm và điều kiện đầu
Phương trình cấp một thường cho họ chứa một hằng số. Điều kiện $y(x_0)=y_0$ giúp xác định hằng số và chọn nhánh phù hợp. Tuy nhiên, không phải mọi bài toán giá trị đầu đều có nghiệm duy nhất. Với dạng $y'=f(x,y)$, một điều kiện đủ quen thuộc để có nghiệm địa phương duy nhất là $f$ và $f_y$ liên tục gần điểm đầu.

### Khoảng nghiệm thuộc về đáp số
Khoảng phải chứa điểm đầu, đồng thời phương trình gốc và nghiệm đều có nghĩa ở mọi điểm trên khoảng. Điểm hệ số không xác định hoặc nghiệm có mẫu bằng $0$ có thể ngăn việc kéo dài nghiệm. Hai nhánh ở hai phía một điểm bị loại không được tự nối thành một khoảng nghiệm.

### Các phép biến đổi cần kiểm tra ngược
Chia cho một hàm có thể làm mất nghiệm; lấy logarit có thể giới hạn dấu; bình phương có thể thêm nhánh. Luôn kiểm tra phương trình, điều kiện đầu và miền sau khi trả về biến gốc.`,
    recall: { front: 'Điều kiện đầu có luôn bảo đảm nghiệm duy nhất không?', back: R`Không tự động. Nó ràng buộc nghiệm đi qua $(x_0,y_0)$; tồn tại và duy nhất cần giả thiết phù hợp. Với $y'=f(x,y)$, $f$ và $f_y$ liên tục gần điểm là một điều kiện đủ địa phương thường dùng.` },
  },
  'section-2': {
    references: [pnta(7, '2–6'), lxt('slides-lec9_Vie', '9–11'), board(9, '6–8'), board(10, '2–3')],
    content: R`### Nhận đúng dạng và các nhánh bị chia
Với $y'=g(x)h(y)$, trước hết tìm $h(c)=0$ và thử $y=c$ trong phương trình gốc. Trên nhánh $h(y)\ne0$ mới viết
$$\int\frac{dy}{h(y)}=\int g(x)dx+C.$$
Nếu nguồn viết $a(y)y'=b(x)$ thì tích phân là $\int a(y)dy=\int b(x)dx+C$. Hai cách ký hiệu không có nghĩa cùng một hàm $h$; đọc đúng dạng đang có.

### Logarit và hằng số có dấu
Nguyên hàm $1/y$ là $\ln|y|$, không chỉ $\ln y$. Từ $\ln|y|=G(x)+C_1$ suy ra nhánh $y=Ce^{G(x)}$ với $C\ne0$; nghiệm $C=0$ chỉ được bổ sung nếu đã kiểm tra nó thỏa phương trình gốc.

### Áp điều kiện đầu và giới hạn nhánh
Dùng điểm đầu để xác định hằng số và dấu nhánh. Nếu chỉ có nghiệm ẩn, có thể giữ quan hệ ẩn kèm điều kiện miền thay vì ép ra công thức hiện. Không vượt qua điểm mẫu hoặc phương trình gốc không xác định.

### Cẩn thận khi tuyên bố toàn bộ nghiệm
Với các hàm không thỏa điều kiện duy nhất gần một mức cân bằng, có thể có nghiệm ghép rời mức cân bằng sau một thời gian. Phép chia chỉ mô tả nhánh không triệt tiêu; không dùng nó để khẳng định thiếu căn cứ rằng không còn nghiệm nào khác.`,
  },
  'section-3': {
    references: [pnta(7, '7–14'), lxt('slides-lec9_Vie', '12–14'), board(9, '2–5')],
    content: R`### Chuẩn hóa trước khi nhận hệ số
Từ $a(x)y'+b(x)y=c(x)$, chỉ chia trên khoảng $a(x)\ne0$ để được $y'+p(x)y=q(x)$. Hàm $p,q$ phụ thuộc $x$, còn $y$ và $y'$ xuất hiện tuyến tính; các hạng như $y^2$, $yy'$ không thuộc dạng chuẩn này.

### Suy ra nhân tử bằng quy tắc tích
Muốn $(\mu y)'=\mu(y'+py)$, cần $\mu'=p\mu$. Vì vậy chọn
$$\mu=e^{\int p(x)dx}>0,\qquad (\mu y)'=\mu q.$$
Nhân **cả hai vế và mọi hạng**. Một hằng số khác $0$ nhân vào $\mu$ không làm đổi họ nghiệm; có thể chọn hằng số trong nguyên hàm của $p$ bằng $0$.

### Tích phân và điều kiện đầu
$$y=\frac{1}{\mu}\left(C+\int\mu q\,dx\right).$$
Với $y(x_0)=y_0$, cũng có thể viết không cần hằng số chưa biết:
$$y(x)=\frac{\mu(x_0)y_0+\int_{x_0}^{x}\mu(t)q(t)dt}{\mu(x)}.$$
Nếu $p,q$ liên tục trên khoảng chứa $x_0$, bài tuyến tính có nghiệm duy nhất trên khoảng ấy. Nghiệm thuần nhất là $C/\mu$; dấu âm xuất hiện khi chia cho nhân tử, không phải tự đảo dấu của $p$ lúc lập nó.`,
  },
  'ode-parts': {
    references: [lxt('cong_thuc_bien_doi_tich_phan_tung_phan', '2'), board(10, '5–7')],
    content: R`### Hai công cụ giải hai phần khác nhau
Nhân tử tích phân xử lý các hạng chứa hàm chưa biết: biến chúng thành $(\mu y)'$. Tích phân từng phần xử lý nguyên hàm đã biết $\int\mu q\,dx$ ở vế phải. Không bỏ bước nhân tử rồi xem $y$ như một hằng số trong tích phân.

### Khi vế phải là đa thức nhân hàm mũ
Chọn $u$ là đa thức, $dv$ là phần hàm mũ kèm $dx$. Mỗi lần đạo hàm làm bậc đa thức giảm, nên có thể lặp đến hằng số. Với $e^{ax}$ và $a\ne0$, nguyên hàm có hệ số $1/a$; giữ hệ số này qua từng lượt.

### Trả về nghiệm của phương trình
Sau khi tính $\int\mu q\,dx$, chia cho $\mu$, gom hằng số rồi mới thế điều kiện đầu. Kiểm tra bằng $y'+py-q=0$ và giá trị đầu. Một nguyên hàm đúng nhưng quên chia nhân tử vẫn chưa phải nghiệm $y$.`,
  },
  'section-4': {
    references: [pnta(7, '24–29'), lxt('slides-lec9_Vie', '15–18'), board(10, '7–9')],
  },
  'section-5': {
    references: [pnta(7, '35–38')],
    reviseContent: content => content + R`

### Theo dõi vị trí số mũ trong nguồn
Bài ôn dùng $\alpha$ là số mũ của **vốn** trong $Y=AK^\alpha L^{1-\alpha}$. Nếu tài liệu viết $AL^\beta K^{1-\beta}$ thì số mũ vốn tương ứng là $1-\beta$. Nhìn đúng biến đi với số mũ, không thế cùng một chữ cái qua hai quy ước khác nhau.

Nếu $n+\delta=0$, không dùng công thức chia cho $n+\delta$: trên nhánh dương, $k'=sAk^\alpha>0$ nên không có trạng thái dừng dương hữu hạn trong mô hình này.`,
  },
  'bounded-growth': {
    references: [pnta(7, '15–18'), 'main.pdf · trang PDF 220–221 · mô hình tăng theo phần còn thiếu'],
    conditions: R`$k>0$, $M$ cố định và $N(0)=N_0$. Nhánh $N_0<M$ tăng về $M$; nhánh $N_0>M$ giảm về $M$; tại $N_0=M$ nghiệm hằng.`,
    definition: R`Tốc độ thay đổi tỉ lệ với khoảng cách có dấu đến mức $M$:
$$N'=k(M-N).$$
Đặt $E=M-N$ thì $E'=-kE$, do đó
$$N(t)=M+(N_0-M)e^{-kt}.$$
Đây là phương trình tuyến tính, khác với Malthus và logistic.`,
    content: R`### Khoảng cách đến đích giảm theo hàm mũ
Mô hình $N'=k(M-N)$ với $k>0$ cho $E=M-N$, $E'=-kE$, do đó
$$N(t)=M+(N_0-M)e^{-kt}.$$
Nếu $N_0<M$, nghiệm tăng về $M$; nếu $N_0>M$, nghiệm giảm về $M$; nếu $N_0=M$, nghiệm hằng. Không cần chia cho $M-N$ để giải bằng phương trình tuyến tính.

### Hiệu chỉnh bằng phần còn thiếu
Với hai quan sát không nằm đúng cân bằng và cùng phía $M$:
$$k=-\frac1{t_2-t_1}\ln\left|\frac{M-N(t_2)}{M-N(t_1)}\right|.$$
Tỷ số dùng khoảng cách đến mức giới hạn, không dùng tỷ số hai quy mô như Malthus. Chỉ lấy log khi tỷ số và miền có nghĩa.

### Phân biệt ba mô hình
Malthus: $N'=kN$; theo khoảng cách: $N'=k(M-N)$; logistic: $N'=rN(1-N/M)$. Cùng có chữ “tăng trưởng” chưa xác định cùng phương trình. Nếu khởi đầu khác $M$, nghiệm theo khoảng cách không đạt chính xác $M$ ở thời gian hữu hạn.`,
  },
  'exchange-adjustment': {
    references: [lxt('slides-lec9_Vie', '19–26'), pnta(7, '20–24')],
    reviseContent: content => content + R`

### Tỷ giá mức khác logarit tỷ giá
$S=e^s$ và $S^e=e^{s^e}$, nên $S/S^e=e^{s-s^e}$. Một sai lệch log cố định tạo tỷ số mức cố định; không phải một chênh lệch cố định tính bằng đơn vị tiền. Thuật ngữ “thực tế” ở đây chỉ tỷ giá quan sát $S$, không phải một chỉ số tỷ giá thực khác đã điều chỉnh mức giá.`,
  },
  'rational-integration': {
    references: [pnta(7, '4–5, 29–30'), lxt('cong_thuc_bien_doi_tich_phan_tung_phan', '1–2')],
    definition: R`Với $M>0$ và $N\ne0,M$, phân tích
$$\frac1{N(M-N)}=\frac1M\left(\frac1N+\frac1{M-N}\right).$$
Trên mỗi khoảng không chứa các điểm bị loại,
$$\int\frac{dN}{N(M-N)}=\frac{\ln|N|-\ln|M-N|}{M}+C.$$`,
    content: R`### Tách một phân thức thành các hạng đơn giản
Đặt $1/[N(M-N)]=A/N+B/(M-N)$ rồi nhân mẫu:
$$1=A(M-N)+BN.$$
Đồng nhất hệ số cho $A=B=1/M$. Đây là đồng nhất thức trên miền $N\ne0,M$, không tạo giá trị ở hai điểm bị loại.

### Dấu âm khi tích phân mẫu giảm
$$\int\frac{dN}{N(M-N)}=\frac1M\bigl(\ln|N|-\ln|M-N|\bigr)+C.$$
Hạng thứ hai có dấu âm vì đạo hàm $M-N$ theo $N$ bằng $-1$. Trên $0<N<M$, có thể bỏ trị tuyệt đối theo dấu đã biết; ngoài khoảng ấy phải giữ hoặc xử lý đúng nhánh.

### Áp vào phương trình vi phân
Phân thức này xuất hiện sau khi chia cho $N(M-N)$ trong logistic. Vì vậy thử riêng các nghiệm cân bằng $N=0$ và $N=M$ **trước phép chia**. Lấy đạo hàm kết quả nguyên hàm là cách kiểm tra độc lập dấu và hệ số.`,
  },
  'logistic': {
    references: [pnta(7, '29–35'), lxt('slides-lec9_Vie', '15')],
    conditions: R`$r,M>0$, quần thể không âm. Công thức với $b>0$ dành cho $0<N_0<M$; các nghiệm cân bằng và nhánh $N_0>M$ được xét riêng.`,
    definition: R`Mô hình logistic là
$$N'=rN\left(1-\frac NM\right),\qquad N(0)=N_0.$$
Trên nhánh $0<N_0<M$,
$$N(t)=\frac{M}{1+be^{-rt}},\qquad b=\frac{M}{N_0}-1>0.$$
Nếu viết $N'=KN(M-N)$ thì $r=KM$. Nếu viết $N'=k_0N(1-\alpha N)$ thì $r=k_0$ và $M=1/\alpha$.`,
    content: R`### Hai nghiệm cân bằng và nhánh tăng trưởng
Với $r,M>0$, $N=0$ và $N=M$ là nghiệm hằng. Trên nhánh $0<N_0<M$, tách biến và dùng điều kiện đầu cho
$$N(t)=\frac{M}{1+b e^{-rt}},\qquad b=\frac{M}{N_0}-1>0.$$
Nếu nguồn dùng $N'=KN(M-N)$ thì $r=KM$, không đồng nhất $K$ với $r$. Nhánh $N_0>M$ cũng có thể dùng công thức với $-1<b<0$ cho tương lai $t\ge0$: nghiệm giảm về $M$, không phải đường tăng chữ S.

### Hiệu chỉnh và thời điểm cần đạt
Với $M$ biết trước và hai quan sát ở nhánh tăng:
$$r=\frac1{t_1}\ln\frac{M/N_0-1}{M/N(t_1)-1},\qquad t_1\ne0.$$
Mức đích $N_*\in(0,M)$ cho $t=r^{-1}\ln[b/(M/N_*-1)]$. Kiểm tra cả dấu thời gian và mức đích có thuộc đoạn tương lai đang xét. Không dùng tỷ số $N(t_1)/N_0$ theo mô hình mũ.

### Khi nào tốc độ tăng lớn nhất?
Trên nhánh tăng:
$$N''=rN'(1-2N/M).$$
Tốc độ đạt đỉnh tại $N=M/2$, bằng $rM/4$; thời điểm tương ứng $t_*=\ln b/r$. Nếu chỉ xét $t\ge0$ mà $N_0>M/2$, điểm uốn đã ở quá khứ: tốc độ tương lai lớn nhất tại $t=0$.

### Giới hạn không phải mốc đạt hữu hạn
Với $0<N_0<M$, $N(t)\to M$ nhưng không đạt $M$ trong thời gian hữu hạn. Luôn ghi rõ mốc $t=0$ trước khi đọc các câu như “năm trước”, “ba năm nữa”.`,
  },
  'ppp-intervention': {
    references: [pnta(7, '22–24')],
    conditions: R`$\gamma>0$; $\pi,U$ không đổi, có cùng đơn vị nghịch đảo thời gian. $s,s^e$ là logarit của tỷ giá dương.`,
    definition: R`Với đường cân bằng log $s^e=a+\pi t$ và điều chỉnh $s'=\gamma(s^e-s)+U$, đặt $E=s-s^e$. Khi đó
$$E'+\gamma E=U-\pi.$$
Nghiệm là
$$E(t)=\frac{U-\pi}{\gamma}+\left(E(0)-\frac{U-\pi}{\gamma}\right)e^{-\gamma t}.$$`,
    content: R`### Sai lệch phải trừ tốc độ đường cân bằng
Với $s^e=a+\pi t$, đặt $E=s-s^e$. Từ $s'=\gamma(s^e-s)+U$:
$$E'=s'-\pi=-\gamma E+U-\pi.$$
Giải phương trình tuyến tính cho
$$E(t)=\frac{U-\pi}{\gamma}+\left(E(0)-\frac{U-\pi}{\gamma}\right)e^{-\gamma t}.$$

### Điều kiện bám theo xu hướng
Khi $t\to\infty$, $E\to(U-\pi)/\gamma$. Muốn sai lệch log về $0$ cần $U=\pi$; mô hình gốc $U=0$ chỉ có sai lệch về $0$ khi $\pi=0$. Không cần cả hai đường log có giới hạn hữu hạn: chúng có thể cùng tăng/giảm theo xu hướng.

### Trả về tỷ giá mức
$$\frac S{S^e}=e^E\longrightarrow e^{(U-\pi)/\gamma}.$$
Nếu $U=\pi$ thì tỷ số mức tiến về $1$. Điều đó chưa tự khẳng định chênh lệch tuyệt đối $S-S^e$ tiến về $0$, vì quy mô $S^e$ cũng có thể tăng. Tách rõ sai lệch log, tỷ số và hiệu khi đọc kết luận.`,
  },
  'solow-initial-value': {
    references: [pnta(7, '36–38')],
    conditions: R`$A,c>0$, $0<s<1$, $0<\alpha<1$, $c=n+\delta$ và $k_0>0$. Phép đổi biến thực hiện trên nhánh vốn bình quân dương.`,
    definition: R`Từ $k'=sAk^\alpha-ck$, đặt $v=k^{1-\alpha}$ thì
$$v'+(1-\alpha)cv=(1-\alpha)sA.$$
Với $k(0)=k_0>0$, nghiệm trên nhánh thích hợp là
$$k(t)=\left[\frac{sA}{c}+\left(k_0^{1-\alpha}-\frac{sA}{c}\right)e^{-(1-\alpha)ct}\right]^{1/(1-\alpha)}.$$`,
    content: R`### Đổi biến trên nhánh dương
Từ $k'=sAk^\alpha-ck$ với $c=n+\delta>0$ và $0<\alpha<1$, đặt $v=k^{1-\alpha}$:
$$v'=(1-\alpha)k^{-\alpha}k',\qquad v'+(1-\alpha)cv=(1-\alpha)sA.$$
Giải tuyến tính rồi trả về $k=v^{1/(1-\alpha)}$. Khi $\alpha=1/2$, biến phụ là $\sqrt{k}$; khi $\alpha=2/3$, biến phụ là $\sqrt[3]{k}$.

### Điều kiện đầu và miền
Với $k(0)=k_0>0$:
$$v(t)=\frac{sA}{c}+\left(k_0^{1-\alpha}-\frac{sA}{c}\right)e^{-(1-\alpha)ct}.$$
Với $t\ge0$, đây là tổ hợp hai mức dương nên trả về nhánh vốn dương. Nghiệm tiến về $k^*=(sA/c)^{1/(1-\alpha)}$. Nếu kéo thời gian về quá khứ, phải kiểm tra lại dấu biểu thức, không bình phương/lập phương máy móc một nhánh không phù hợp.

### Nghiệm bằng không được xét riêng
$k=0$ thỏa phương trình gốc nhưng bị loại khỏi phép chia cho $k^\alpha$. Công thức ở trên dành cho $k_0>0$. Ở mức $0$, giả thiết duy nhất thông thường không còn tự động thỏa do đạo hàm của $k^\alpha$; không dùng công thức nhánh dương để tuyên bố toàn bộ nghiệm với điều kiện đầu bằng $0$.`,
  },
  'linear-fund': {
    references: [pnta(7, '7–9, 15–18'), lxt('slides-lec9_Vie', '12–14')],
    conditions: R`Lãi suất liên tục $r$ và tốc độ gửi tiền $a$ không đổi, cùng đơn vị thời gian; $F(0)=F_0$. Mô hình chưa tính rút tiền hay phí.`,
    definition: R`Quỹ $F$ nhận tiền liên tục với tốc độ $a$ và sinh lãi theo số dư:
$$F'=rF+a.$$
Nếu $r\ne0$,
$$F(t)=\left(F_0+\frac ar\right)e^{rt}-\frac ar.$$
Nếu $r=0$, giải riêng được $F(t)=F_0+at$.`,
    content: R`### Lập phương trình từ các dòng tiền
Với lãi suất liên tục $r$ và tốc độ bổ sung không đổi $a$ cùng đơn vị thời gian:
$$F'=rF+a,\qquad F(0)=F_0.$$
Phần $rF$ là tăng trưởng do quỹ hiện có, $a$ có đơn vị tiền trên thời gian. Đây là ứng dụng trực tiếp của phương trình tuyến tính, khác với gửi một khoản rời rạc vào cuối mỗi kỳ.

### Giải cả trường hợp hệ số bằng không
Chuẩn hóa $F'-rF=a$ và dùng nhân tử $e^{-rt}$:
$$F(t)=\left(F_0+\frac ar\right)e^{rt}-\frac ar\quad(r\ne0).$$
Nếu $r=0$, giải riêng được $F(t)=F_0+at$; không thế $r=0$ vào mẫu công thức trước. Công thức chỉ phản ánh đúng các giả thiết dòng tiền đã nêu.

### Cấu trúc tuyến tính chung
Phương trình điều chỉnh $P'=a-bP$ với $b>0$ có nghiệm $P=a/b+(P_0-a/b)e^{-bt}$. Sai lệch khỏi cân bằng $a/b$ giảm mũ. Dấu của hệ số nhân đại lượng chưa biết quyết định hút về hay rời cân bằng.`,
  },
};

const exampleRepairs = {
  '8/monopoly-tax': { question: R`Doanh nghiệp có $p=2640-q$, $C=q^2+1000q+100$, chịu thuế $t\ge0$ trên mỗi sản phẩm. Chi phí cố định đã phát sinh. Doanh nghiệp tối đa lợi nhuận theo $q\ge0$. Tìm mức thuế làm tổng thu thuế lớn nhất.` },
  '7/section-2': { question: R`Cho $P=8+0{,}25x-0{,}4y+0{,}6z+0{,}02xy$, trong đó $P$ đo bằng trăm triệu đồng. Tại $(7,4,3)$, dùng vi phân để ước lượng thay đổi khi $dx=0{,}2$, $dy=-0{,}5$, $dz=1$.` },
  '2/rank-parameter': { question: R`Biện luận hạng của $A(m)=\begin{pmatrix}1&2&0\\2&5&1\\1&m&1\end{pmatrix}$. Vì sao $m=2$ không phải giá trị ngoại lệ?` },
  '4/io-table': { question: R`Với $A=\begin{pmatrix}0{,}1&0{,}2&0{,}2\\0{,}3&0{,}2&0{,}1\\0{,}2&0{,}3&0{,}3\end{pmatrix}$ và $X=(210,180,200)^T$, tính tổng ngành $2$ cung trung gian, tổng đầu vào ngành $3$ nhận và tổng giao dịch toàn bảng.` },
  '4/section-2': { question: R`Với $A=\begin{pmatrix}0{,}1&0{,}2&0{,}2\\0{,}3&0{,}2&0{,}1\\0{,}2&0{,}3&0{,}3\end{pmatrix}$, $D=(113,61,44)^T$, tìm và kiểm tra $X$.` },
  '4/section-3': { question: R`Giữ $A=\begin{pmatrix}0{,}1&0{,}2&0{,}2\\0{,}3&0{,}2&0{,}1\\0{,}2&0{,}3&0{,}3\end{pmatrix}$ cố định. Ban đầu $D=(113,61,44)^T$, $X=(210,180,200)^T$. Nhu cầu đổi thành $D'=(123,56,49)^T$. Tìm $\Delta X$ và $X'$.` },
  '4/io-technology': {
    question: R`Cho $A=\begin{pmatrix}0{,}1&0{,}2&0{,}2\\0{,}3&0{,}2&0{,}1\\0{,}2&0{,}3&0{,}3\end{pmatrix}$, $D=(113,61,44)^T$. Ngành $1$ tiết kiệm $1/3$ đầu vào từ ngành $2$, nhu cầu cuối không đổi. Tìm $X'$.`,
    steps: [R`Đổi $a_{21}=0{,}3$ thành $a'_{21}=0{,}3(1-1/3)=0{,}2$; giữ các hệ số khác.`, R`$I-A'=\begin{pmatrix}0{,}9&-0{,}2&-0{,}2\\-0{,}2&0{,}8&-0{,}1\\-0{,}2&-0{,}3&0{,}7\end{pmatrix}$.`, R`Giải được $X'=\dfrac1{401}(80010,59790,73690)^T$.`, R`Nhân lại $(I-A')X'$ cho đúng $D=(113,61,44)^T$ ở từng dòng.`],
  },
};

// These warnings must make sense with the optional worked example collapsed.
const standaloneTrapRepairs = {
  '2/rank-parameter': {
    title: 'Chia cho trụ có thể bằng không',
    wrong: R`Chia cho $p(t)$ rồi dùng kết quả ấy cho cả các nghiệm của $p(t)=0$.`,
    right: R`Chỉ chia trong nhánh $p(t)\ne0$. Tại mỗi nghiệm $p(t)=0$, quay lại ma trận trước phép chia và xác định hạng riêng.`,
    explanation: 'Phép chia không hợp lệ có thể làm mất hoặc gán sai hạng cho nhánh ngoại lệ; hạng không tự động giảm đúng một đơn vị.',
  },
  '6/section-2': {
    title: 'Nhầm tốc độ trung bình với bình quân',
    wrong: R`Tốc độ thay đổi trung bình trên mọi khoảng đều bằng $f(x)/x$.`,
    right: R`Tốc độ trung bình trên $[x_1,x_2]$ là $[f(x_2)-f(x_1)]/(x_2-x_1)$; bình quân tại $x\ne0$ là $f(x)/x$.`,
    explanation: 'Hiệu trên hiệu dùng hai trạng thái; tổng trên mức dùng một trạng thái. Hai đại lượng chỉ trùng trong những trường hợp có điều kiện phù hợp.',
  },
  '6/implicit-elasticity': {
    title: 'Đọc đạo hàm như một tỷ lệ phần trăm',
    wrong: R`$y'(x_0)=k$ nên $x$ tăng $1\%$ thì $y$ luôn tăng chính xác $k\%$.`,
    right: R`Tại cùng điểm có $x_0,y_0\ne0$, dùng $\varepsilon_{y,x}=y'(x_0)x_0/y_0$ và $\Delta y/y_0\approx\varepsilon_{y,x}\Delta x/x_0$.`,
    explanation: 'Cần chuẩn hóa đạo hàm bằng tỷ số hai mức. Đây là quan hệ xấp xỉ cục bộ, có dấu, không phải thay đổi hữu hạn chính xác.',
  },
  '8/section-3': {
    title: 'Dùng kết luận địa phương thay cho toàn cục',
    wrong: 'Có cực tiểu địa phương nên đó là giá trị nhỏ nhất trên cả miền.',
    right: 'Cần lập luận trên toàn miền: chẳng hạn dùng tính lồi, hoặc tìm đủ ứng viên trong miền và trên biên rồi so sánh. Nếu miền không compact, còn phải xét hành vi ở vô cực hoặc gần các điểm bị loại.',
    explanation: 'Cực trị địa phương chỉ kiểm soát một lân cận. Một infimum có thể không đạt được, nên không mặc định luôn tồn tại giá trị nhỏ nhất.',
  },
  '9/utility-budget': {
    title: 'Cân bằng hữu dụng biên chưa chia giá',
    wrong: R`Tối ưu ngân sách luôn đòi hỏi $U_x=U_y$.`,
    right: R`Ở nghiệm nội bộ chính quy với ngân sách dùng hết và giá dương, điều kiện cần là $U_x/p_x=U_y/p_y$. Nghiệm biên phải kiểm tra riêng; điều kiện này chưa tự chứng minh tối ưu.`,
    explanation: 'Hữu dụng biên cần được so trên cùng một đơn vị chi tiêu. Khi hai giá bằng nhau mới rút điều kiện nội bộ thành hai hữu dụng biên bằng nhau.',
  },
};

export function applyTheoryReview2026(topic) {
  const patches = reviews[topic.order];
  if (!patches) return topic;
  const sections = topic.lesson.sections.map(section => {
    const { reviseContent, ...patch } = patches[section.id] || {};
    const reviewed = { ...section, ...patch };
    const trap = standaloneTrapRepairs[`${topic.order}/${section.id}`];
    if (trap) reviewed.trap = trap;
    if (patch.recall && section.recalls) reviewed.recalls = [patch.recall, ...section.recalls.slice(1)];
    if (reviseContent) reviewed.content = reviseContent(reviewed.content);
    const example = exampleRepairs[`${topic.order}/${section.id}`];
    return example ? { ...reviewed, workedExample: { ...reviewed.workedExample, ...example } } : reviewed;
  });
  const references = [...new Set(sections.flatMap(section => section.references))];
  const quiz = topic.quiz.map(question => {
    if (topic.order === 1 && question.id.endsWith('check-3')) return { ...question, question: R`$A$ vuông cấp $3$, $\det A=2$. Phép $d_2\leftarrow2d_2-3d_1$ cho $A'$. Tính $\det A'$.` };
    if (topic.order === 2 && question.id.endsWith('check-1')) return { ...question, question: R`$A$ vuông cấp $3$, $\det A=-2$. Tính $\det P_A$.` };
    if (topic.order === 2 && question.id.endsWith('check-3')) return { ...question, options: [R`$Y=A^{-1}C$`, R`$Y=CA^{-1}$`, R`$Y=AC$`, R`$Y=CA$`] };
    if (topic.order === 4 && question.id.endsWith('check-2')) return { ...question, question: R`Ngành $1$ tiết kiệm $1/3$ đầu vào từ ngành $2$. Ban đầu $a_{21}=0{,}3$. Hệ số mới là gì?` };
    if (topic.order === 9 && question.id.endsWith('completion-1')) return { ...question, question: R`Biến đổi ràng buộc $h(x,y)=0$ thành $h(x,y)^2=0$ giữ nguyên tập nghiệm. Khi dùng Lagrange cần lưu ý điều gì?`, options: ['Luôn cho cùng hệ ứng viên', 'Gradient ràng buộc mới bằng 0 trên tập nghiệm; phải kiểm tra tính chính quy', 'Bắt buộc hằng số ở vế phải dương', 'Mọi điểm khả thi trở thành cực trị'], correctIndex: 1, explanation: R`$\nabla(h^2)=2h\nabla h=0$ khi $h=0$. Tương đương tập nghiệm chưa bảo đảm cùng điều kiện chính quy để áp định lý Lagrange.` };
    return question;
  });
  const summary = topic.order === 3 ? 'Biểu diễn hệ bằng ma trận, giải bằng khử Gauss và phân loại nghiệm qua hai hạng. Nắm điều kiện Cramer, nghiệm thuần nhất và cách biện luận tham số đầy đủ.' : topic.order === 9 ? 'Lập hệ Lagrange trên ràng buộc đẳng thức chính quy, hiểu độ cong theo hướng khả thi qua Hessian biên, rồi kiểm tra miền và tính toàn cục. Phân biệt ngân sách dùng hết với ngân sách tối đa.' : topic.lesson.summary;
  const objectives = topic.order === 3 ? ['Lập ma trận hệ số và ma trận mở rộng theo cùng thứ tự ẩn.', 'Khử tương đương, xác định ẩn tự do và viết toàn bộ nghiệm.', 'Dùng Cramer đúng điều kiện, giữ đúng cột được thay.', 'Phân loại đủ các nhánh tham số và giải thích quan hệ giữa các nghiệm.'] : topic.order === 9 ? ['Lập hàm Lagrange với quy ước dấu nhất quán và kiểm tra tính chính quy.', 'Giải thích điều kiện bậc nhất theo hướng tiếp tuyến khả thi.', 'Dùng Hessian biên đúng phạm vi hai biến, một ràng buộc đẳng thức.', 'Kiểm tra các nhánh, điểm biên và bằng chứng toàn cục trong mô hình kinh tế.'] : topic.lesson.objectives;
  return { ...topic, quiz: reviewQuizQuestions(quiz), references, lesson: { ...topic.lesson, summary, objectives, references, sections } };
}
