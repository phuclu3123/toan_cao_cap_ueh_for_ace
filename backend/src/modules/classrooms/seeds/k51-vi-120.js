// Teacher-side content only. Never import answer keys into the public frontend.
const m = String.raw;
const mc = (number, prompt, options, correct, solution) => ({ id: `k51-mc-${number}`, type: 'MC', points: .5, prompt, options, correct, solution });
const criterion = (id, label, points) => ({ id, label, points });
export const K51_TEMPLATE_KEY = 'k51-vi-120-v1';
export const k51VietnameseAssessment = {
  title: 'Thi thử Toán cao cấp K51 · 120 phút',
  durationMinutes: 120, opensAt: null, closesAt: null,
  instructions: 'Thời gian làm bài: 120 phút kể từ khi bắt đầu. Đề gồm 10 câu trắc nghiệm (5 điểm) và 4 câu tự luận (5 điểm), tổng 10 điểm. Mỗi câu trắc nghiệm chọn một đáp án đúng. Phần tự luận trình bày trên giấy, chụp rõ hoặc tải PDF theo từng câu. Dành thời gian cuối buổi kiểm tra tệp đã tải trước khi nộp. Các phương pháp giải đúng, tương đương được chấp nhận.',
  questions: [
    mc(1, m`Xét phương trình vi phân $y'-y=e^{-x}$. Nghiệm tổng quát của phương trình là:`, [m`$y=-\dfrac12e^{-x}+Ce^x$.`,m`$y=e^{-x}+Ce^x$.`,m`$y=-e^{-x}+Ce^x$.`,m`$y=\dfrac12e^{-x}+Ce^x$.`], 0, m`Nhân hai vế với $e^{-x}$, ta có $(ye^{-x})'=e^{-2x}$. Lấy tích phân: $ye^{-x}=-\dfrac12e^{-2x}+C$, suy ra $y=-\dfrac12e^{-x}+Ce^x$. Chọn A.`),
    mc(2, m`Cho ma trận $A$ cấp $3$ có $\operatorname{rank}(A)\le2$. Chọn khẳng định **sai**.`, [m`$A$ là ma trận suy biến.`,m`$\operatorname{rank}(A^2)=3$.`,m`Hệ phương trình $AX=0$ có nghiệm khác nghiệm không.`,m`$\det(A^2-A)=0$.`], 1, m`Vì $\operatorname{rank}(A)<3$ nên $\det A=0$, $A$ suy biến và hệ thuần nhất có nghiệm không tầm thường. Ta có $\operatorname{rank}(A^2)\le\operatorname{rank}(A)\le2$, vì vậy B sai. Đồng thời $\det(A^2-A)=\det A\det(A-I)=0$.`),
    mc(3, m`Cho hàm khả vi $f:\mathbb R\to\mathbb R$ với $f'(4)=1$. Hàm sản xuất là $Q=f(K+3\sqrt L)$, trong đó $K$ là vốn và $L$ là lao động. Tại $K=L=1$, nếu lao động tăng thêm một đơn vị thì mức tăng sản lượng **xấp xỉ theo vi phân** là:`, [m`$3$.`,m`$\dfrac12$.`,m`$1$.`,m`$\dfrac32$.`], 3, m`Giữ $K$ không đổi. $Q_L=f'(K+3\sqrt L)\dfrac{3}{2\sqrt L}$. Tại $(1,1)$, $Q_L=f'(4)\dfrac32=\dfrac32$. Với $\Delta L=1$, $\Delta Q\approx Q_L\Delta L=\dfrac32$. Đây là xấp xỉ tuyến tính, không phải mức tăng chính xác. Chọn D.`),
    mc(4, m`Cho ma trận vuông $A$ cấp $2$ thỏa mãn $(3A^T)^{-1}=B^2$, với $B=\begin{bmatrix}1&0\\-1&1\end{bmatrix}$. Chọn khẳng định đúng.`, [m`$A^{-1}=\begin{bmatrix}\dfrac13&0\\-\dfrac23&\dfrac13\end{bmatrix}$.`,m`$A^{-1}=\begin{bmatrix}\dfrac13&-\dfrac23\\0&\dfrac13\end{bmatrix}$.`,m`$A^{-1}=\begin{bmatrix}3&-6\\0&3\end{bmatrix}$.`,m`$A^{-1}=\begin{bmatrix}3&0\\-6&3\end{bmatrix}$.`], 2, m`$(3A^T)^{-1}=\dfrac13(A^{-1})^T=B^2$ nên $A^{-1}=3(B^2)^T$. Tính $B^2=\begin{bmatrix}1&0\\-2&1\end{bmatrix}$, suy ra $A^{-1}=\begin{bmatrix}3&-6\\0&3\end{bmatrix}$. Chọn C.`),
    mc(5, m`Hàm ẩn $y=y(x)$ được xác định bởi $x^3+xy^3+e^{2x}y=2$. Giá trị $y'(0)$ bằng:`, [m`$12$.`,m`$-10$.`,m`$0$.`,m`$-12$.`], 3, m`Tại $x=0$, phương trình cho $y(0)=2$. Lấy đạo hàm: $3x^2+y^3+3xy^2y'+2e^{2x}y+e^{2x}y'=0$. Thay $(x,y)=(0,2)$: $8+4+y'(0)=0$, nên $y'(0)=-12$. Chọn D.`),
    mc(6, m`Cho các ma trận $A,B$ cấp $3$ thỏa mãn $\det A=3$, $\det B=2$. Tính $\det\!\left[2A^2(B^{-1})^T\right]$.`, [m`$48$.`,m`$12$.`,m`$36$.`,m`$24$.`], 2, m`Hiệu đính theo ghi chú trong tài liệu gốc: ảnh đề in $A^3$, khi đó kết quả là $108$ và không có đáp án phù hợp. Bản thi này dùng $A^2$, nhất quán với lời giải và bộ lựa chọn. Khi đó $\det[2A^2(B^{-1})^T]=2^3(\det A)^2/\det B=8\cdot9/2=36$. Chọn C.`),
    mc(7, m`Hàm lợi nhuận của một sản phẩm là $\pi(Q)=Q^3-\dfrac92Q^2+6Q$, với $Q\ge0$ là sản lượng. Lợi nhuận biên đạt giá trị nhỏ nhất tại:`, [m`$Q=1$.`,m`$Q=0$.`,m`$Q=\dfrac32$.`,m`$Q=2$.`], 2, m`Lợi nhuận biên $M\pi(Q)=\pi'(Q)=3Q^2-9Q+6$. Ta có $(M\pi)'=6Q-9=0$ khi $Q=\dfrac32$ và $(M\pi)''=6>0$. Do đây là tam thức bậc hai có hệ số đầu dương, $Q=\dfrac32$ cho cực tiểu toàn cục trên $Q\ge0$. Chọn C.`),
    mc(8, m`Cho các ma trận $A,B$ cấp $3$ thỏa mãn $\det A=0$, $\det B=2$. Chọn khẳng định **sai**.`, [m`$A^2\ne B$.`,m`$\operatorname{rank}(AB^2)<3$.`,m`$\operatorname{rank}(B)<\operatorname{rank}(A^2)$.`,m`Không tồn tại ma trận $C$ sao cho $ACB=I_3$.`], 2, m`$B$ khả nghịch nên $\operatorname{rank}(B)=3$, trong khi $\operatorname{rank}(A^2)\le\operatorname{rank}(A)<3$. Vì thế C sai. A đúng do $\det(A^2)=0\ne\det B$. B đúng do hạng tích không vượt hạng $A$. D đúng vì $\det(ACB)=0$ nên không thể bằng $I_3$.`),
    mc(9, m`Hàm $f(x,y)=x^3+y^3-6xy$ có hai điểm dừng $A=(0,0)$ và $B=(2,2)$. Chọn khẳng định đúng.`, [m`$A$ không là điểm cực trị, $B$ là điểm cực đại địa phương.`,m`$A$ là điểm cực tiểu địa phương, $B$ là điểm cực đại địa phương.`,m`$A$ là điểm cực đại địa phương, $B$ là điểm cực tiểu địa phương.`,m`$A$ không là điểm cực trị, $B$ là điểm cực tiểu địa phương.`], 3, m`Hessian có $f_{xx}=6x$, $f_{yy}=6y$, $f_{xy}=-6$, nên $D=36xy-36$. Tại $A$, $D=-36<0$: điểm yên ngựa, không cực trị. Tại $B$, $D=108>0$ và $f_{xx}=12>0$: cực tiểu địa phương. Chọn D.`),
    mc(10, m`Xét hệ phương trình $$\begin{cases}mx+y+2z=1,\\x+2y+3z=2,\\2x+3y+5z=4,\end{cases}$$ trong đó $m\in\mathbb R$ là tham số. Chọn khẳng định **sai**.`, [m`Với mọi $m$, hệ luôn có nghiệm.`,m`Tồn tại $m$ để hệ vô nghiệm.`,m`Không tồn tại $m$ để hệ có vô số nghiệm.`,m`Tồn tại $m$ để hệ có nghiệm duy nhất.`], 0, m`Định thức ma trận hệ số bằng $m-1$. Nếu $m\ne1$, hệ có nghiệm duy nhất. Nếu $m=1$, cộng hai phương trình đầu cho vế trái của phương trình thứ ba nhưng vế phải bằng $3\ne4$, nên hệ vô nghiệm. Không có giá trị $m$ cho vô số nghiệm. Vì thế A sai.`),
    {
      id:'k51-essay-1', type:'ESSAY', points:1.2,
      prompt:m`GDP của một quốc gia tăng với tốc độ tỉ lệ thuận với GDP hiện tại, tuân theo mô hình tăng trưởng mũ. Biết GDP năm 2005 là 800 tỷ USD và năm 2015 là 1040 tỷ USD.

a) Xác định hàm GDP $G(t)$, trong đó $t$ là số năm kể từ năm 2005.

b) Ước tính GDP năm 2025.`,
      solution:m`Đặt $t=0$ tại năm 2005; $G$ tính bằng tỷ USD. Mô hình $G'=kG$ cho $G(t)=800e^{kt}$. Từ $G(10)=1040$, suy ra $e^{10k}=1.3$ nên $k=\dfrac{\ln1.3}{10}$.

Vậy $$G(t)=800e^{\dfrac{\ln1.3}{10}t}=800(1.3)^{t/10},\quad t\ge0.$$

Năm 2025 ứng với $t=20$: $G(20)=800(1.3)^2=1352$ tỷ USD. Chấp nhận dạng hàm tương đương; không trừ điểm do làm tròn hợp lý nếu phương pháp và đơn vị đúng.`,
      rubric:[criterion('gdp-model','Lập mô hình G′ = kG, chọn đúng mốc t = 0 và G(0) = 800.',.3),criterion('gdp-rate','Dùng G(10) = 1040 để tìm k = ln(1,3)/10.',.3),criterion('gdp-function','Viết đúng hàm GDP, chấp nhận dạng mũ hoặc lũy thừa tương đương.',.3),criterion('gdp-estimate','Tính G(20) = 1352 và kết luận đúng đơn vị tỷ USD.',.3)]
    },
    {
      id:'k51-essay-2',type:'ESSAY',points:1.6,
      prompt:m`Xét mô hình đầu vào – đầu ra mở Leontief gồm ba ngành với ma trận hệ số đầu vào $$A=\begin{bmatrix}0.1&0.5&0.2\\0.3&0.2&0.4\\0.2&0.1&0.3\end{bmatrix}.$$

a) Biết giá trị đầu vào ngành 1 cung cấp cho ngành 3 là 400. Tính giá trị đầu vào ngành 2 cung cấp cho ngành 3.

b) Nhu cầu cuối cùng của ngành 1 tăng 10, ngành 2 giảm 5 và ngành 3 tăng 5. Xác định mức thay đổi sản lượng của từng ngành.`,
      solution:m`a) Theo quy ước $x_{ij}=a_{ij}X_j$, từ $x_{13}=0.2X_3=400$ suy ra $X_3=2000$. Vì vậy $x_{23}=0.4\cdot2000=800$.

b) Đặt $\Delta D=(10,-5,5)^T$. Quan hệ Leontief cho $(I-A)\Delta X=\Delta D$, tức là $$\begin{bmatrix}0.9&-0.5&-0.2\\-0.3&0.8&-0.4\\-0.2&-0.1&0.7\end{bmatrix}\Delta X=\begin{bmatrix}10\\-5\\5\end{bmatrix}.$$

Định thức chính $D=0.285$; các định thức thay cột là $D_1=5.15$, $D_2=2.05$, $D_3=3.8$. Do đó $$\Delta X=\begin{bmatrix}1030/57\\410/57\\760/57\end{bmatrix}\approx\begin{bmatrix}18.07\\7.19\\13.33\end{bmatrix}.$$

Sản lượng cả ba ngành đều tăng, dù nhu cầu cuối ngành 2 giảm. Chấp nhận khử Gauss, ma trận nghịch đảo hoặc Cramer nếu lập đúng hệ và kết quả tương đương.`,
      rubric:[criterion('io-output3','Ý a: dùng x13 = 0,2X3 để suy ra X3 = 2000.',.2),criterion('io-flow23','Ý a: tính x23 = 0,4 × 2000 = 800.',.2),criterion('io-model','Ý b: lập đúng ΔD = (10, −5, 5)ᵀ và (I − A)ΔX = ΔD.',.4),criterion('io-solve','Giải đúng hệ, thu được (1030/57, 410/57, 760/57)ᵀ hoặc xấp xỉ tương đương.',.6),criterion('io-conclude','Kết luận đúng chiều và mức tăng của từng ngành.',.2)]
    },
    {
      id:'k51-essay-3',type:'ESSAY',points:1.2,
      prompt:m`Hàm sản xuất của một sản phẩm là $$Q=3L^{1/3}K^{2/3},$$ trong đó $L$ là lượng lao động và $K$ là lượng vốn. Chi phí một đơn vị lao động bằng 1, chi phí một đơn vị vốn bằng 2. Với sản lượng cố định $Q=100$, hãy dùng **phương pháp nhân tử Lagrange** để xác định $L,K>0$ sao cho tổng chi phí nhỏ nhất.`,
      solution:m`Cần tối thiểu hóa $C=L+2K$ dưới ràng buộc $3L^{1/3}K^{2/3}=100$. Lập $$\mathcal L=L+2K+\lambda(100-3L^{1/3}K^{2/3}).$$

Điều kiện dừng: $$1=\lambda L^{-2/3}K^{2/3},\quad 2=2\lambda L^{1/3}K^{-1/3},\quad 3L^{1/3}K^{2/3}=100.$$

Chia hai phương trình đầu (sau rút gọn) suy ra $K=L$. Thay vào ràng buộc được $L=K=100/3$, $\lambda=1$. Kiểm tra đủ theo cách trong tài liệu: Hessian viền có định thức $-9/50<0$ tại điểm dừng, nên là cực tiểu có điều kiện.

Có thể kiểm tra tối ưu toàn cục bằng $L+2K\ge3\sqrt[3]{LK^2}=100$, đẳng thức khi $L=K$. Vậy $C_{\min}=100$ tại $L=K=100/3$. Chấp nhận dấu nhân tử Lagrange ngược nếu lập và giải nhất quán.`,
      rubric:[criterion('lagrange-model','Lập đúng tổng chi phí, ràng buộc và hàm Lagrange.',.3),criterion('lagrange-first','Viết đúng điều kiện dừng và suy ra K = L.',.3),criterion('lagrange-point','Tìm đúng L = K = 100/3 từ ràng buộc.',.3),criterion('lagrange-min','Kiểm tra cực tiểu có điều kiện/toàn cục và kết luận Cmin = 100.',.3)]
    },
    {
      id:'k51-essay-4',type:'ESSAY',points:1,
      prompt:m`Cho hệ phương trình với tham số $m\in\mathbb R$: $$\begin{cases}-x+y+2z-t=1,\\-4x+3y+3z=m,\\-x+2y+(m+6)z-5t=3.\end{cases}$$

a) Giải hệ khi $m=3$.

b) Tìm tất cả giá trị $m$ để hệ có nghiệm.`,
      solution:m`Đổi dấu dòng đầu, sau đó thực hiện $R_2\leftarrow R_2+4R_1$, $R_3\leftarrow R_3+R_1$, rồi $R_3\leftarrow R_3+R_2$. Hệ tương đương $$\begin{cases}x-y-2z+t=-1,\\-y-5z+4t=m-4,\\(m-1)z=m-2.\end{cases}$$

a) Với $m=3$, $z=1/2$. Chọn $t=s\in\mathbb R$ tự do, ta có $$ (x,y,z,t)=\left(-\dfrac32+3s,-\dfrac32+4s,\dfrac12,s\right),\quad s\in\mathbb R.$$

b) Nếu $m=1$, phương trình cuối thành $0=-1$, hệ vô nghiệm. Nếu $m\ne1$, chọn $t=s$ bất kỳ và đặt $$z=\dfrac{m-2}{m-1},\quad y=4s+\dfrac{6-m^2}{m-1},\quad x=3s+\dfrac{3+m-m^2}{m-1}.$$

Vậy hệ có nghiệm khi và chỉ khi $m\ne1$; với mỗi giá trị đó có vô số nghiệm theo một tham số. Hiệu đính ảnh lời giải: hệ số cuối là $m-1$, không phải $m-10$. Chấp nhận mọi tham số hóa nghiệm tương đương.`,
      rubric:[criterion('system-reduce','Biến đổi tương đương đúng; khi m = 3 suy ra z = 1/2.',.25),criterion('system-family','Ý a: viết đầy đủ họ nghiệm, có một tham số tự do.',.25),criterion('system-exception','Ý b: nhận ra (m − 1)z = m − 2 và m = 1 vô nghiệm.',.25),criterion('system-condition','Chứng minh m ≠ 1 có nghiệm và kết luận điều kiện đầy đủ.',.25)]
    }
  ]
};
