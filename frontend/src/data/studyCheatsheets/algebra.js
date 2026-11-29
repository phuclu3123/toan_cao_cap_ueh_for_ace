const R = String.raw;

export const algebraSheets = {
  4: {
    'section-1': [
      R`Đọc hệ số kỹ thuật hoặc lập ma trận đầu vào Leontief từ lượng giao dịch giữa các ngành.`,
      R`Quy ước: $x_{ij}$ là đầu vào **ngành $i$ bán cho ngành $j$**; $X_j$ là tổng sản lượng ngành mua $j$.
$$\boxed{a_{ij}=x_{ij}/X_j,\qquad x_{ij}=a_{ij}X_j}\quad(X_j>0).$$
**Cột $j$** mô tả đầu vào cần cho một đơn vị sản lượng ngành $j$.`,
      R`1. Đọc quy ước hàng/cột của bảng trước; nếu bảng dùng chiều ngược, chuyển về quy ước trên.
2. Chia mọi ô ở cột $j$ cho tổng sản lượng $X_j$, không chia theo hàng bán.
3. Viết ma trận $A=(a_{ij})$ đúng thứ tự ngành.
4. Kiểm tra hệ số không âm và tổng chi phí đầu vào của từng ngành theo mô hình.`,
      R`$a_{ij}$ là định mức trên một đơn vị sản lượng, khác giao dịch tổng $x_{ij}$. $a_{ij}=0$ nghĩa không có đầu vào trực tiếp loại đó, chưa loại tác động gián tiếp.`,
    ],
    'io-table': [
      'Đề cho bảng cân đối liên ngành với các ô khuyết, cầu cuối hoặc giá trị tăng thêm.',
      R`Theo hàng bán $i$:
$$X_i=\sum_j x_{ij}+D_i.$$
Theo cột mua $j$ (bảng giá trị cân đối):
$$X_j=\sum_i x_{ij}+V_j.$$
$D_i$: cầu cuối; $V_j$: giá trị tăng thêm. Hệ số đầu vào từ ngành mở:
$$\frac{V_j}{X_j}=1-\sum_i a_{ij}\quad(X_j>0).$$`,
      R`1. Dùng tổng hàng để tìm cầu cuối hoặc giao dịch còn thiếu.
2. Dùng tổng cột để tìm giá trị tăng thêm hoặc đầu vào còn thiếu.
3. Khi cần hệ số kỹ thuật, lấy $a_{ij}=x_{ij}/X_j$.
4. Kiểm tra tổng cầu cuối bằng tổng giá trị tăng thêm nếu cả bảng dùng cùng hệ đo và đã cân đối.`,
      R`Tổng hàng và tổng cột có ý nghĩa khác nhau dù đều bằng tổng sản lượng của ngành tương ứng. Không lấy cầu cuối làm mẫu số tính $a_{ij}$.`,
    ],
    'io-flows': [
      'Đề diễn đạt bằng lời tổng giao dịch, tỷ lệ đầu vào hoặc quan hệ giữa các ngành; cần lập hệ trước khi giải.',
      R`$$x_{ij}=a_{ij}X_j,\qquad \sum_{i,j}x_{ij}=\sum_j\left(\sum_i a_{ij}\right)X_j.$$
Giao dịch từ một nhóm ngành bán đến một nhóm ngành mua phải cộng đúng các ô thuộc hai nhóm.`,
      R`1. Đặt ẩn là các tổng sản lượng $X_j$ hoặc hệ số chưa biết, tùy dữ kiện.
2. Dịch từng câu thành ô $x_{ij}$ rồi thay $x_{ij}=a_{ij}X_j$.
3. Với tổng nhiều giao dịch, viết đủ các ô trước khi gom theo $X_j$.
4. Giải hệ và thế lại từng dữ kiện ban đầu, kiểm tra không âm.`,
      R`Không thay $x_{ij}$ bằng $a_{ij}X_i$. Một hệ số bằng $0$ làm mất giao dịch trực tiếp tương ứng, không cho phép xóa cả ngành khỏi hệ.`,
    ],
    'section-2': [
      'Tìm tổng sản lượng để đáp ứng cầu cuối khi nhu cầu sản xuất nội bộ còn phụ thuộc sản lượng.',
      R`$$X=AX+D\quad\Longleftrightarrow\quad (I-A)X=D.$$
Nếu $I-A$ khả nghịch:
$$\boxed{X=(I-A)^{-1}D}.$$
Với $A\ge0$, mọi tổng cột nhỏ hơn $1$ là một điều kiện đủ để nghịch đảo tồn tại và không âm.`,
      R`1. Lập $A,D$ cùng thứ tự ngành và đơn vị.
2. Tính $I-A$: ô chéo là $1-a_{ii}$, ngoài chéo là $-a_{ij}$.
3. Giải hệ $(I-A)X=D$ bằng Gauss; nếu đề cần nghịch đảo/hệ số tác động thì tính $(I-A)^{-1}$.
4. Kiểm tra $X\ge0$ và thế $X-AX=D$.`,
      R`Không đảo từng phần tử. Chỉ biết từng $a_{ij}<1$ chưa đủ kết luận mô hình khả nghịch; không khẳng định mọi phần tử nghịch đảo đều **dương nghiêm ngặt** trong mọi hệ.`,
    ],
    'section-3': [
      'Công nghệ giữ nguyên, cầu cuối tăng/giảm; hỏi mức thay đổi hoặc sản lượng mới.',
      R`Đặt $B=(I-A)^{-1}$:
$$\boxed{\Delta X=B\Delta D,\qquad X_1=X_0+\Delta X}.$$
$X_0$ là sản lượng cũ, $X_1$ là sản lượng mới.
Nếu chỉ cầu cuối ngành $j$ tăng $h$: $\Delta X=hB_{\cdot j}$ (cột $j$ của $B$).`,
      R`1. Lập vectơ thay đổi cầu có dấu; thành phần không đổi bằng $0$.
2. Dữ kiện phần trăm phải đổi sang mức thay đổi: $\Delta D_j=\varepsilon_jD_j$.
3. Nhân $B\Delta D$ để được thay đổi tuyệt đối sản lượng.
4. Cần sản lượng mới thì cộng mức cũ; cần phần trăm thì chia từng $\Delta X_i$ cho $X_i$ khi $X_i\ne0$.`,
      R`Cột $j$ là tác động của cầu cuối ngành $j$, không phải hàng $j$. Công thức dùng cùng một $A$; công nghệ thay đổi phải lập lại hệ.`,
    ],
    'io-technology': [
      'Định mức nguyên liệu/công nghệ thay đổi; hỏi hệ số mới hoặc sản lượng sau thay đổi.',
      R`Nếu tiết kiệm tỷ lệ $r$ đầu vào $i$ trên một đơn vị sản lượng $j$:
$$a'_{ij}=(1-r)a_{ij}.$$
Mô hình mới: $$(I-A')X'=D',\qquad x'_{ij}=a'_{ij}X'_j.$$`,
      R`1. Xác định đúng ô, hàng hoặc cột chịu thay đổi và thay vào $A'$.
2. Phân biệt giảm theo tỷ lệ với giảm tuyệt đối một lượng hệ số.
3. Lập lại $I-A'$, kiểm tra khả nghịch rồi giải với cầu cuối mới $D'$.
4. Nếu hỏi lượng giao dịch mới, dùng cả hệ số mới lẫn sản lượng mới.`,
      R`Giảm định mức $a_{ij}$ không đồng nghĩa giao dịch thực $x_{ij}$ giảm cùng tỷ lệ vì tổng sản lượng có thể đổi.`,
    ],
  },
  3: {
    'section-1': [
      'Viết hệ phương trình tuyến tính thành dạng ma trận hoặc lập ma trận mở rộng để khử.',
      R`$$AX=B,\quad A=(a_{ij})_{m\times n},\ X=(x_1,\ldots,x_n)^T,\ B=(b_1,\ldots,b_m)^T.$$
$$\overline A=[A\mid B].$$
Mỗi hàng là một phương trình; mỗi cột của $A$ gắn với một ẩn cố định.`,
      R`1. Chọn thứ tự ẩn và đưa các hạng hằng sang cùng một vế.
2. Điền hệ số theo đúng thứ tự; ẩn không xuất hiện có hệ số $0$.
3. Ghép cột vế phải thành $[A\mid B]$.
4. Kiểm tra hệ tuyến tính: hệ số không phụ thuộc ẩn; không có tích các ẩn, bình phương ẩn hoặc ẩn ở mẫu.`,
      R`Tham số chưa biết giá trị vẫn có thể là hệ số nếu nó không phải ẩn của hệ. Cột $B$ không tính vào số ẩn.`,
    ],
    'gauss-system': [
      'Giải hệ tuyến tính bằng khử Gauss, kể cả hệ chữ nhật, phụ thuộc hoặc có nhiều nghiệm.',
      R`Các phép giữ nguyên tập nghiệm trên **toàn bộ** $[A\mid B]$:
$$R_i\leftrightarrow R_j,\quad R_i\leftarrow cR_i\ (c\ne0),\quad R_i\leftarrow R_i+cR_j\ (i\ne j).$$
Khử ô dưới trụ $a_{pj}\ne0$: $R_i\leftarrow R_i-(a_{ij}/a_{pj})R_p$.`,
      R`1. Chọn trụ khác $0$, đổi dòng nếu cần; khử phía dưới để được dạng bậc thang.
2. Gặp hàng $[0\ \cdots\ 0\mid b]$, $b\ne0$: hệ vô nghiệm.
3. Nếu có nghiệm, chọn ẩn tự do ở cột không có trụ trong khối $A$.
4. Thế ngược từ phương trình cuối lên; biểu diễn các ẩn trụ theo ẩn tự do.`,
      R`Biến đổi cả cột vế phải. Khi hệ số trụ chứa tham số, xét nhánh nó bằng $0$ trước khi chia. Thế nghiệm/họ nghiệm vào hệ gốc để kiểm tra.`,
    ],
    'section-2': [
      'Đề chỉ hỏi số nghiệm, điều kiện có nghiệm hoặc số tham số tự do; dùng hạng thay vì giải mọi ẩn.',
      R`Đặt $r=\operatorname{rank}A$, $\bar r=\operatorname{rank}[A\mid B]$, $n$ là số ẩn:
$r<\bar r$: vô nghiệm; $r=\bar r=n$: duy nhất;
$r=\bar r<n$: vô số nghiệm với $n-r$ ẩn tự do.`,
      R`1. Khử ma trận mở rộng bằng phép biến đổi dòng.
2. Đếm hạng khối hệ số và hạng toàn ma trận mở rộng **riêng biệt**.
3. So với số ẩn $n$ để kết luận theo bảng trên.
4. Nếu đề cần họ nghiệm, tiếp tục chọn ẩn tự do và thế ngược.`,
      R`Số phương trình không tự quyết định số nghiệm. Không lấy hạng ma trận mở rộng thay cho hạng hệ số khi tính số ẩn tự do.`,
    ],
    homogeneous: [
      R`Hệ thuần nhất $AX=0$; tìm điều kiện có nghiệm khác $0$ hoặc mô tả toàn bộ nghiệm.`,
      R`Luôn có nghiệm $X=0$. Nếu $A$ có $n$ cột, hạng $r$:
$r=n$: chỉ có $X=0$; $r<n$: có $n-r$ ẩn tự do.
Với $A$ vuông: có nghiệm khác $0\iff\det A=0$.`,
      R`1. Tính hạng hoặc định thức nếu ma trận vuông.
2. Đề hỏi nghiệm không tầm thường: yêu cầu hạng nhỏ hơn số ẩn.
3. Khử hệ và lần lượt cho mỗi ẩn tự do bằng $1$, các ẩn tự do khác bằng $0$ để dựng một hệ nghiệm cơ bản.
4. Viết $X=t_1v_1+\cdots+t_{n-r}v_{n-r}$.`,
      R`Hệ thuần nhất không bao giờ vô nghiệm. Nhiều phương trình hơn ẩn vẫn có thể có nghiệm khác $0$ nếu hạng chưa đầy.`,
    ],
    'section-3': [
      R`Hệ vuông $n$ phương trình, $n$ ẩn, ma trận hệ số có định thức khác $0$; cần công thức từng ẩn.`,
      R`$$D=\det A\ne0,\qquad \boxed{x_j=\frac{D_j}{D}},\quad D_j=\det A_j.$$
$A_j$ được tạo bằng cách thay **cột $j$** của $A$ bằng cột $B$, giữ các cột khác.`,
      R`1. Tính $D$ trước; chỉ áp Cramer khi $D\ne0$.
2. Với từng ẩn cần tìm, dựng đúng ma trận thay cột $A_j$.
3. Tính $D_j$, lấy tỷ số rồi giữ thứ tự ẩn.
4. Thế lại ít nhất các phương trình gốc để kiểm tra; hệ lớn thường dùng Gauss gọn hơn.`,
      R`$D=0$ không đủ kết luận vô nghiệm; chuyển sang xét hạng hoặc Gauss. Không thay hàng khi công thức yêu cầu thay cột.`,
    ],
    'exam-methods': [
      'Hệ có tham số; đề hỏi điều kiện duy nhất, vô nghiệm, vô số nghiệm hoặc giải và biện luận.',
      R`Với $A(m)$ vuông: $\det A(m)\ne0$ ⇒ duy nhất.
Ở mỗi giá trị $m$ làm $\det A=0$, phải so hạng $A$ và $[A\mid B]$ để phân biệt vô nghiệm/vô số nghiệm.`,
      R`1. Đọc yêu cầu: nếu chỉ hỏi điều kiện duy nhất, không nhất thiết giải từng ẩn.
2. Phân tích định thức hoặc biểu thức trụ để tìm các giá trị ngoại lệ.
3. Xét nhánh tổng quát khi các mẫu khác $0$.
4. Thế từng giá trị ngoại lệ vào **hệ gốc**, khử riêng; lập bảng kết luận đầy đủ theo tham số.`,
      R`Không thế tham số làm mẫu bằng $0$ vào nghiệm của nhánh đã chia. “Định thức bằng $0$” chưa phân loại được số nghiệm.`,
    ],
    'exam-logic': [
      'Đề suy luận về tổng/hiệu các nghiệm hoặc cấu trúc nghiệm tổng quát của hệ tuyến tính.',
      R`Nếu $AX_p=B$, thì mọi nghiệm có dạng
$$\boxed{X=X_p+Z,\qquad AZ=0}.$$
Nếu $AX_1=AX_2=B$: $A(X_1-X_2)=0$ và $A[tX_1+(1-t)X_2]=B$.`,
      R`1. Xác định các nghiệm đang thuộc cùng vế phải hay khác vế phải.
2. Dùng tính tuyến tính $A(aX+bY)=aAX+bAY$ để tính vế phải mới.
3. Với cùng $B\ne0$, tổ hợp hệ số tổng bằng $1$ vẫn là nghiệm của $AX=B$.
4. Muốn mô tả toàn bộ nghiệm, cộng một nghiệm riêng với **toàn bộ** không gian nghiệm thuần nhất.`,
      R`Tổng hai nghiệm của $AX=B$ cho vế phải $2B$, không phải $B$ nói chung. Đường qua hai nghiệm chỉ là một phần tập nghiệm nếu còn nhiều hướng tự do khác.`,
    ],
  },
  2: {
    'section-1': [
      'Kiểm tra ma trận có nghịch đảo, hoặc suy luận từ định thức, hạng và số nghiệm của hệ vuông.',
      R`Với $A$ vuông cấp $n$:
$A$ khả nghịch ⇔ $\det A\ne0$ ⇔ $\operatorname{rank}A=n$.
$$AA^{-1}=A^{-1}A=I,\quad \det A^{-1}=1/\det A.$$
Khi đó $AX=B$ có nghiệm duy nhất $X=A^{-1}B$.`,
      R`1. Kiểm tra $A$ vuông trước khi dùng nghịch đảo thông thường.
2. Tính định thức hoặc hạng; với tham số, nêu rõ các giá trị bị loại.
3. Nếu đề yêu cầu tìm nghịch đảo, chọn phụ hợp cho cấp nhỏ hoặc Gauss–Jordan.
4. Kiểm tra tích với $A$ trở về $I$.`,
      R`Với ma trận vuông, có nghiệm **duy nhất** cho một vế phải đã đủ suy khả nghịch; chỉ “có nghiệm” cho một vế phải thì chưa đủ.`,
    ],
    'section-2': [
      'Tính nghịch đảo bằng phần bù đại số và ma trận phụ hợp.',
      R`$$C_{ij}=(-1)^{i+j}\det M_{ij},\qquad \operatorname{adj}(A)=(C_{ij})^T.$$
$$\boxed{A^{-1}=\frac{\operatorname{adj}(A)}{\det A}}\quad(\det A\ne0).$$
Cấp $2$: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
      R`1. Tính định thức $A$ trước.
2. Với từng ô $(i,j)$, xóa dòng $i$, cột $j$ để lập $M_{ij}$, rồi nhân dấu $(-1)^{i+j}$.
3. Lập ma trận các phần bù $C$ rồi **chuyển vị** để được phụ hợp.
4. Chia toàn ma trận phụ hợp cho $\det A$, kiểm tra tích bằng $I$.`,
      R`Không bỏ bước chuyển vị. Phần bù đại số đã có dấu; định thức con $\det M_{ij}$ chưa có dấu đó.`,
    ],
    'adjugate-identities': [
      R`Đề cho tích ma trận bằng bội của đơn vị hoặc hỏi phụ hợp khi ma trận suy biến.`,
      R`$$A\operatorname{adj}(A)=\operatorname{adj}(A)A=(\det A)I.$$
$$\det(\operatorname{adj}A)=(\det A)^{n-1}\quad(n\ge2).$$
Với $A$ cấp $n\ge2$:
$\operatorname{rank}A=n-1$ ⇒ hạng phụ hợp bằng $1$;
$\operatorname{rank}A\le n-2$ ⇒ phụ hợp bằng $0$.
Nếu $AB=cI$, $c\ne0$: $A^{-1}=B/c$ và $BA=cI$.`,
      R`1. Phân biệt đẳng thức phụ hợp luôn đúng với công thức nghịch đảo cần định thức khác $0$.
2. Với $AB=cI$, kiểm tra $c\ne0$ trước khi chia và suy khả nghịch.
3. Khi $\det A=0$, dùng hạng/định thức con cấp $n-1$ để xét phụ hợp.
4. Thế kết luận vào tích gốc để kiểm tra.`,
      R`$AB=0$ không suy $BA=0$, cũng không suy một thừa số bằng $0$. Phụ hợp bằng $0$ không đồng nghĩa ma trận gốc bằng $0$.`,
    ],
    'gauss-jordan': [
      'Tính nghịch đảo bằng phép biến đổi dòng, tránh tính nhiều phần bù đại số.',
      R`Dùng phép biến đổi dòng:
$$[A\mid I]\longrightarrow[I\mid A^{-1}].$$
Chỉ khi khối trái đưa được về $I$ mới đọc khối phải là nghịch đảo.`,
      R`1. Ghép $A$ với ma trận đơn vị cùng cấp.
2. Chọn trụ khác $0$, đổi dòng khi cần, chia dòng để trụ bằng $1$.
3. Khử cả trên và dưới từng trụ; mọi phép tác động lên **toàn bộ hai khối**.
4. Nếu khối trái thành $I$, đọc khối phải; nếu hạng khối trái thiếu, $A$ không khả nghịch.`,
      R`Một ô trụ dự kiến bằng $0$ chưa đủ kết luận suy biến: thử đổi dòng hoặc xét hạng. Không chỉ biến đổi khối trái rồi giữ nguyên khối phải.`,
    ],
    'matrix-equations': [
      R`Tìm ma trận ẩn $X$ trong tích với các ma trận đã biết; vị trí thừa số quyết định phía nhân nghịch đảo.`,
      R`$$AX=B\Rightarrow X=A^{-1}B,\quad XA=B\Rightarrow X=BA^{-1}.$$
$$AXB=C\Rightarrow X=A^{-1}CB^{-1}$$
khi các kích thước phù hợp và $A,B$ khả nghịch.
$$(AB)^{-1}=B^{-1}A^{-1},\quad (A^T)^{-1}=(A^{-1})^T,$$
$$(kA)^{-1}=k^{-1}A^{-1}\ (k\ne0),\quad (A^{-1})^{-1}=A.$$`,
      R`1. Gom các hạng chứa $X$ nhưng giữ nguyên thứ tự: chẳng hạn $AX+BX=(A+B)X$.
2. Kiểm tra ma trận hệ số khả nghịch.
3. Nhân nghịch đảo đúng phía để sát thừa số cần khử.
4. Thế ma trận tìm được vào biểu thức gốc và kiểm tra kích thước.`,
      R`Không “chia ma trận” hay chuyển $A$ qua dấu bằng mà tùy ý đổi thứ tự. Nếu hệ số không khả nghịch, chuyển sang giải hệ theo cột/hàng, không dùng công thức trên.`,
    ],
    'rank-minors': [
      'Tìm hoặc chứng minh hạng bằng định thức con, đặc biệt khi chỉ cần một cận hoặc một giá trị tham số.',
      R`$\operatorname{rank}A=r$ ⇔ có định thức con cấp $r$ khác $0$ và mọi định thức con cấp $r+1$ (nếu có) bằng $0$; với $r=0$, xét ma trận không.
$$0\le\operatorname{rank}A\le\min(m,n).$$
Ma trận không có hạng $0$.`,
      R`1. Tìm một định thức con khác $0$ để có cận dưới của hạng.
2. Dùng kích thước, sự phụ thuộc dòng/cột hoặc khử Gauss để có cận trên.
3. Nếu hai cận bằng nhau, kết luận hạng mà không cần tính tất cả định thức con.
4. Với ma trận vuông, định thức khác $0$ cho ngay hạng đầy.`,
      R`$\det A=0$ chỉ cho hạng nhỏ hơn cấp, chưa cho chính xác hạng. Một định thức con bằng $0$ không đủ kết luận mọi định thức con cùng cấp đều bằng $0$.`,
    ],
    'section-3': [
      'Tìm hạng bằng dạng bậc thang, thường nhanh hơn liệt kê định thức con.',
      R`Hạng bằng **số dòng khác $0$ của một dạng bậc thang** của ma trận.
Phép đổi dòng, nhân dòng với số khác $0$, cộng bội dòng khác đều giữ hạng.`,
      R`1. Chọn trụ từ trái sang phải và khử các ô phía dưới.
2. Chuyển dòng không xuống cuối; trụ của dòng sau phải nằm bên phải trụ dòng trước.
3. Đếm các dòng khác $0$ sau khi đã có bậc thang.
4. Nếu có tham số trong hệ số chia, tách trường hợp trước khi tiếp tục.`,
      R`Đếm dòng khác $0$ của ma trận ban đầu không phải lúc nào cũng cho hạng. Trụ không bắt buộc nằm trên đường chéo chính của một ma trận chữ nhật.`,
    ],
    'rank-parameter': [
      'Tìm hạng theo tham số; một phép chia hoặc định thức có thể sinh ra các trường hợp đặc biệt.',
      R`Nếu khử tạo trụ $p(m)$: phải xét $p(m)\ne0$ và $p(m)=0$ riêng.
Với $A(m)$ vuông cấp $n$, $\det A(m)\ne0$ ⇒ hạng $n$; tại nghiệm định thức, cần tính tiếp hạng.`,
      R`1. Khử bằng các phép ít chia cho biểu thức chứa tham số; ghi lại điều kiện của từng phép chia.
2. Tìm các giá trị làm trụ/định thức bằng $0$.
3. Với nhánh tổng quát, đếm trụ hợp lệ.
4. Thế từng ngoại lệ vào ma trận gốc rồi khử lại hoặc tìm định thức con khác $0$; lập bảng hạng cuối cùng.`,
      R`Không thế ngoại lệ vào ma trận đã được tạo nhờ chia cho biểu thức bằng $0$ tại ngoại lệ ấy. Mọi giá trị tham số phải nằm trong một nhánh kết luận.`,
    ],
  },
  1: {
    'matrix-shape': [
      'Đọc phần tử, kích thước, dạng ma trận hoặc so sánh hai ma trận.',
      R`$A=(a_{ij})_{m\times n}$: $m$ dòng, $n$ cột; $a_{ij}$ ở dòng $i$, cột $j$.
Hai ma trận bằng nhau ⇔ cùng kích thước và mọi phần tử tương ứng bằng nhau. $I_n$ có đường chéo chính bằng $1$, các ô khác bằng $0$.`,
      R`1. Đếm dòng trước, cột sau; kiểm tra chỉ số trong phạm vi.
2. Ma trận vuông có $m=n$; đường chéo yêu cầu các ô ngoài chéo bằng $0$.
3. Đối xứng yêu cầu vuông và $a_{ij}=a_{ji}$.
4. Khi tìm tham số từ hai ma trận bằng nhau, lập các phương trình ở cùng địa chỉ ô.`,
      'Chỉ số ngoài kích thước là phần tử không tồn tại, khác phần tử bằng 0. Hai ma trận có cùng số ô chưa chắc cùng kích thước.',
    ],
    'matrix-addition': [
      'Cộng, trừ ma trận hoặc giải đẳng thức ma trận theo từng ô.',
      R`Với $A,B$ cùng kích thước:
$$A\pm B=(a_{ij}\pm b_{ij}),\qquad A-B=A+(-B).$$
$A+B=B+A$, $(A+B)+C=A+(B+C)$.`,
      R`1. Kiểm tra hai ma trận cùng số dòng và cột.
2. Cộng/trừ từng cặp ô cùng vị trí, giữ nguyên kích thước.
3. Trừ một ma trận phải đổi dấu **mọi ô** của nó.
4. Tìm ma trận ẩn trong tổng: chuyển hạng và gom hệ số như đẳng thức tuyến tính, với kích thước phù hợp.`,
      R`$A+k$ không phải phép cộng ma trận với số trong phạm vi này. Nếu đề viết $A+kI$, chỉ các ô chéo nhận thêm $k$, không phải toàn bộ ô.`,
    ],
    'matrix-scalar': [
      'Nhân một số với ma trận, gom hệ số hoặc so sánh với phép nhân riêng một dòng.',
      R`$$kA=(ka_{ij}),\quad k(A+B)=kA+kB,\quad (k+\ell)A=kA+\ell A.$$
Với $A$ vuông cấp $n$: $\det(kA)=k^n\det A$.`,
      R`1. Nhân hệ số vào **tất cả** các phần tử.
2. Giữ nguyên số dòng, số cột.
3. Nếu giải $kX=B$, chỉ chia cho $k$ khi $k\ne0$.
4. Nhánh $k=0$: $B=0$ thì mọi $X$ đúng kích thước đều thỏa; $B\ne0$ thì vô nghiệm.`,
      R`Nhân toàn ma trận với $k$ khác nhân một dòng: thao tác thứ hai chỉ làm định thức nhân $k$, không phải $k^n$.`,
    ],
    'matrix-product': [
      'Nhân ma trận hoặc xác định một tích có nghĩa, kích thước và phần tử của kết quả.',
      R`$$A_{m\times n}B_{n\times p}=(AB)_{m\times p},\qquad (AB)_{ij}=\sum_{k=1}^n a_{ik}b_{kj}.$$
Ô $(i,j)$ = **dòng $i$ của $A$ nhân cột $j$ của $B$**, rồi cộng.`,
      R`1. Kiểm tra hai kích thước ở giữa bằng nhau.
2. Xác định kích thước ngoài của kết quả.
3. Tính mỗi ô bằng tích vô hướng dòng–cột; giữ đúng thứ tự $AB$.
4. Có thể phân phối $A(B+C)=AB+AC$ và kết hợp $(AB)C=A(BC)$ khi xác định.`,
      R`Nói chung $AB\ne BA$, thậm chí một tích có nghĩa còn tích kia không. Không khử thừa số từ $AB=AC$ trừ khi có điều kiện như $A$ khả nghịch.`,
    ],
    'matrix-transpose': [
      'Chuyển vị, rút gọn chuyển vị của tích hoặc nhận dạng ma trận đối xứng.',
      R`$$(A^T)_{ij}=a_{ji},\quad (A+B)^T=A^T+B^T,\quad (kA)^T=kA^T.$$
$$\boxed{(AB)^T=B^TA^T},\qquad (A^T)^T=A.$$
Nếu $A$ vuông: $\det A^T=\det A$.`,
      R`1. Đổi mỗi dòng của $A$ thành một cột cùng thứ tự.
2. Kích thước $m\times n$ chuyển thành $n\times m$.
3. Với tích nhiều thừa số, đảo thứ tự khi chuyển vị từng thừa số.
4. Đối xứng khi $A^T=A$, kiểm tra từng cặp ô qua đường chéo.`,
      R`Chuyển vị không đảo dấu và không đảo thứ tự phần tử trong từng dòng tùy ý. $(AB)^T$ không bằng $A^TB^T$ nói chung.`,
    ],
    'matrix-triangle': [
      'Nhận dạng tam giác, tính định thức nhanh hoặc thế ngược một hệ tam giác.',
      R`Tam giác trên: $a_{ij}=0$ khi $i>j$; tam giác dưới: $a_{ij}=0$ khi $i<j$.
Với ma trận tam giác vuông:
$$\boxed{\det A=\prod_{i=1}^n a_{ii}}.$$
Ma trận đường chéo đồng thời là tam giác trên và dưới.`,
      R`1. Kiểm tra các ô bắt buộc bằng $0$, không yêu cầu mọi ô phía còn lại phải khác $0$.
2. Tính định thức bằng tích chéo chính.
3. Hệ tam giác trên: giải từ phương trình cuối lên khi các trụ khác $0$.
4. Ô chéo bằng $0$ làm định thức bằng $0$; hạng cần xét thêm.`,
      R`Không đếm số ô chéo khác $0$ để kết luận hạng của mọi ma trận tam giác suy biến. Hạng phụ thuộc cả các ô ngoài chéo.`,
    ],
    determinant: [
      'Tính định thức cấp nhỏ hoặc dùng tính chất định thức để kiểm tra khả nghịch.',
      R`$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.$$
Với các ma trận vuông cùng cấp:
$$\det(AB)=\det A\det B,\quad \det A^T=\det A,\quad \det I=1.$$
$\det A\ne0$ ⇔ $A$ khả nghịch.`,
      R`1. Xác nhận ma trận vuông.
2. Cấp $2$: tích chéo chính trừ tích chéo phụ; cấp $3$: Sarrus hoặc khai triển.
3. Có tích ma trận: có thể tách định thức tích để tính gọn.
4. Có tham số: giải $\det A=0$ để tìm các giá trị suy biến.`,
      R`Nói chung $\det(A+B)\ne\det A+\det B$. Định thức là một số, không phải ma trận.`,
    ],
    'det-sarrus': [
      'Tính định thức ma trận cấp 3 bằng sáu tích, dùng đúng phạm vi Sarrus.',
      R`$$\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}
=aei+bfg+cdh-ceg-bdi-afh.$$`,
      R`1. Viết ba tích mang dấu cộng và ba tích mang dấu trừ riêng.
2. Nhân cả dấu của các phần tử âm trong mỗi tích.
3. Cộng nhóm dương rồi trừ toàn bộ nhóm còn lại.
4. Nếu ma trận có nhiều số $0$, cân nhắc Laplace để giảm số phép tính.`,
      'Sarrus chỉ dùng cấp 3; không chép thêm cột để mở rộng quy tắc này lên cấp 4. Hạng tử âm trừ một tích âm phải đổi thành cộng.',
    ],
    'det-laplace': [
      'Tính định thức cấp bất kỳ, nhất là hàng/cột có nhiều số 0; cũng là bước dựng phụ hợp.',
      R`Khai triển theo dòng $i$:
$$C_{ij}=(-1)^{i+j}\det M_{ij},\quad \det A=\sum_j a_{ij}C_{ij}.$$
Theo cột $j$: $\det A=\sum_i a_{ij}C_{ij}$. Bảng dấu bắt đầu $+$ ở ô $(1,1)$, xen kẽ theo dòng và cột.`,
      R`1. Chọn một dòng/cột có nhiều số $0$.
2. Với từng ô khác $0$, xóa đúng dòng và cột để lấy định thức con.
3. Nhân phần tử với dấu $(-1)^{i+j}$ và định thức con.
4. Cộng các hạng; nếu cần, tiếp tục khai triển định thức con đến cấp $2$.`,
      R`Chỉ khai triển theo một dòng/cột đã chọn, không cộng tất cả phần bù của cả ma trận. Đừng quên dấu phần bù.`,
    ],
    'row-operations': [
      'Biến đổi dòng để tính định thức hoặc suy quan hệ giữa các định thức.',
      R`$R_i\leftrightarrow R_j$: định thức đổi dấu.
$R_i\leftarrow cR_i$: định thức nhân $c$.
$R_i\leftarrow R_i+cR_j$ ($i\ne j$): định thức không đổi.
Sau khi về tam giác, định thức mới bằng tích chéo chính.`,
      R`1. Ghi lại hệ số và số lần đổi dòng bên cạnh phép biến đổi.
2. Ưu tiên cộng bội dòng khác để tạo số $0$ mà không phát sinh hệ số định thức.
3. Tính định thức ma trận tam giác thu được.
4. Hoàn lại các hệ số/dấu để trả về định thức ban đầu; nếu ma trận mới có định thức $c\det A$, phải chia lại cho $c\ne0$.`,
      R`Cộng bội dòng khác giữ định thức, nhưng nhân một dòng không giữ định thức. Có thể dùng phép biến đổi cột tương tự; không nhầm với giải hệ, nơi biến đổi cột có thể đổi ý nghĩa ẩn.`,
    ],
  },
};
