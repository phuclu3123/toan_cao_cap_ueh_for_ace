const R = String.raw;

// Editorial additions to the main reading path. IDs remain stable for saved cards.
export const algebraDepth = {
  1: {
    'matrix-shape': {
      gap: 'Thiếu cách đọc ma trận như một mô hình và phân biệt điều kiện bắt buộc với phần tử được phép bằng 0.',
      content: R`### Đọc ma trận như một đối tượng có cấu trúc
Một cột có thể biểu diễn một trạng thái gồm nhiều đại lượng; một bảng có thể biểu diễn nhiều trạng thái cạnh nhau. Trước khi tính, cần xác định ý nghĩa của dòng, cột và đơn vị đo. Hai bảng chứa cùng các số nhưng sắp theo quy ước khác nhau chưa biểu diễn cùng một đối tượng.

Điều kiện của một dạng ma trận chỉ buộc các vị trí đã nêu: ma trận đường chéo **cho phép** phần tử trên đường chéo bằng $0$; ma trận đối xứng không buộc các phần tử ngoài đường chéo bằng $0$. Ma trận đơn vị là trường hợp đặc biệt của ma trận đường chéo, còn ma trận không có thể có bất kỳ kích thước nào.

### Tìm tham số bằng đẳng thức ma trận
Nếu $A(t)=B(t)$, trước hết kiểm tra cùng kích thước, rồi lập đồng thời các đẳng thức $a_{ij}(t)=b_{ij}(t)$ tại mọi vị trí. Tập giá trị cần tìm là **giao** các điều kiện ấy. Một tham số đúng ở một ô nhưng sai ở ô khác không cho hai ma trận bằng nhau.`,
    },
    'matrix-addition': {
      gap: 'Thiếu phương pháp giải đẳng thức tuyến tính giữa ma trận và kiểm soát dấu ngoặc.',
      content: R`### Giải một đẳng thức bằng các phép toán cùng kích thước
Phép cộng có phần tử đối, nên từ $X+B=C$ suy ra $X=C-B$ bằng cách cộng $-B$ vào cả hai vế. Với $\alpha X+B=C$ và $\alpha\ne0$:
$$X=\frac1\alpha(C-B).$$
Nếu $\alpha=0$, phương trình trở thành $B=C$: đúng thì mọi ma trận $X$ cùng kích thước đều thỏa, sai thì vô nghiệm. Đây là lý do phải xét hệ số trước khi chia.

Dấu trừ trước ngoặc tác động lên **mọi** phần tử và mọi số hạng: $A-(B-C)=A-B+C$. Có thể kiểm tra bất kỳ biến đổi nào bằng cách xét ô $(i,j)$, khi ấy nó trở thành một đẳng thức số thực. Cách kiểm tra theo từng ô phù hợp với cộng và nhân vô hướng; không được suy rộng thành quy tắc nhân hai ma trận theo từng ô.`,
    },
    'matrix-scalar': {
      gap: 'Thiếu vai trò hệ số bằng 0 và cách phân biệt nhân toàn ma trận với nhân một dòng.',
      content: R`### Khi nào có thể khử một hệ số?
Với $k\ne0$, $kA=kB$ tương đương $A=B$ vì chia được từng ô cho $k$. Với $k=0$, đẳng thức chỉ còn $0=0$ và không cung cấp thông tin về $A,B$. Tương tự, $kA=0$ chỉ kéo theo $A=0$ khi đã biết $k\ne0$.

### Vì sao định thức nhận lũy thừa của hệ số?
Định thức tuyến tính theo **từng dòng khi giữ các dòng khác cố định**. Nhân toàn ma trận vuông cấp $n$ với $k$ tương đương nhân liên tiếp $n$ dòng với $k$, nên lấy ra $n$ thừa số:
$$\det(kA)=\underbrace{k\cdots k}_{n\text{ lần}}\det A.$$
Ngược lại, nếu chỉ dòng $i$ được nhân với $k$, chỉ lấy ra một thừa số. Còn bản thân ma trận $kA$ luôn chỉ nhân từng ô với $k$, không với $k^n$. Cần xác định đang tính ma trận hay định thức trước khi áp dụng quy tắc.`,
    },
    'matrix-product': {
      gap: 'Thiếu ý nghĩa theo cột và nguyên nhân không được khử thừa số ma trận tùy ý.',
      content: R`### Nhìn tích theo các cột
Viết $B=[b_1\ \cdots\ b_p]$, trong đó mỗi $b_j$ là một vectơ cột. Khi đó
$$AB=[Ab_1\ \cdots\ Ab_p].$$
Nếu $A=[a_1\ \cdots\ a_n]$ và $x=(x_1,\ldots,x_n)^T$ thì
$$Ax=x_1a_1+\cdots+x_na_n.$$
Vì vậy mỗi cột của $AB$ là một tổ hợp các cột của $A$, với hệ số lấy từ cột tương ứng của $B$. Cách nhìn này nối phép nhân với hệ phương trình tuyến tính và giải thích vì sao một phép biến đổi có thể làm mất thông tin.

### Điều kiện để khử thừa số
Từ $AB=AC$ chỉ suy ra $A(B-C)=0$. Muốn nhân trái với $A^{-1}$ để kết luận $B=C$, phải biết $A$ vuông khả nghịch. Điều kiện $A\ne0$ không đủ. Tương tự, khử thừa số ở **bên phải** phải dùng phép nhân bên phải với nghịch đảo thích hợp. Đây là cùng một yêu cầu về thứ tự như khi giải phương trình ma trận.`,
    },
    'matrix-transpose': {
      gap: 'Thiếu lập luận cho thứ tự chuyển vị tích và cách nhận diện đối xứng bằng phần tử.',
      content: R`### Vì sao chuyển vị tích phải đảo thứ tự?
Với các kích thước phù hợp, ô $(i,j)$ của $(AB)^T$ là
$$((AB)^T)_{ij}=(AB)_{ji}=\sum_k a_{jk}b_{ki}.$$
Còn ô $(i,j)$ của $B^TA^T$ là $\sum_k b_{ki}a_{jk}$, đúng bằng tổng ấy vì **từng thừa số ở đây là số thực**. Đây là chứng minh đẳng thức hai ma trận bằng từng ô, không phải lập luận rằng phép nhân ma trận giao hoán.

Để kiểm tra đối xứng, so sánh các cặp ô $(i,j)$ và $(j,i)$; các ô trên đường chéo tự thỏa điều kiện. Khi lập $A^TA$, ô $(i,j)$ là tích vô hướng giữa cột $i$ và cột $j$ của $A$. Đổi hai cột chỉ đổi thứ tự các số trong mỗi tích, nên giá trị không đổi. Đó cũng là một cách thấy tính đối xứng của $A^TA$.`,
    },
    'matrix-triangle': {
      gap: 'Thiếu liên hệ dạng tam giác với giải hệ và khác biệt giữa trụ và ô chéo.',
      content: R`### Vì sao dạng tam giác giúp giải hệ?
Với $UX=b$ tam giác trên và $u_{ii}\ne0$ với mọi $i$, phương trình cuối chỉ còn một ẩn; tìm lần lượt từ dưới lên:
$$x_i=\frac{b_i-\sum_{j=i+1}^{n}u_{ij}x_j}{u_{ii}},\qquad i=n,n-1,\ldots,1.$$
Với ma trận tam giác dưới, tiến từ trên xuống. Như vậy cùng một điều kiện đường chéo khác $0$ vừa cho định thức khác $0$, vừa bảo đảm mỗi bước tìm được đúng một ẩn.

Nếu một ô chéo bằng $0$, công thức chia đó không còn hợp lệ. Cần đọc lại phương trình: có thể là một ràng buộc lên các ẩn phía sau, một dòng thừa, hoặc một mâu thuẫn tùy vế phải. Ma trận tam giác có ô chéo $0$ chưa chắc đã là dạng bậc thang; khi tìm hạng phải xác định lại vị trí các phần tử trụ.`,
    },
    determinant: {
      gap: 'Thiếu suy luận liên hệ định thức cấp hai với phụ thuộc giữa hai cột.',
      content: R`### Định thức bằng 0 cho biết điều gì?
Hai cột của ma trận cấp hai là $v_1=(a,c)^T$, $v_2=(b,d)^T$. Nếu chúng cùng phương hoặc có một cột bằng $0$, hình bình hành sinh bởi hai cột có diện tích $0$, và $ad-bc=0$. Khi $ad-bc\ne0$, hai cột tạo được mọi vectơ trong mặt phẳng bằng một tổ hợp tuyến tính duy nhất; đó là nội dung của tính khả nghịch trong hai chiều.

Định thức bằng $0$ **không** nói mọi phần tử bằng $0$, cũng không nói một dòng phải toàn $0$. Nó nói các dòng/cột không còn độc lập đầy đủ. Định thức âm vẫn khác $0$, nên vẫn cho khả nghịch; chỉ dấu định hướng thay đổi.

### Dùng định thức có tham số
Lập biểu thức $D(t)=a(t)d(t)-b(t)c(t)$, rút gọn rồi tìm các giá trị làm $D(t)=0$. Ở các giá trị còn lại ma trận khả nghịch. Nếu câu hỏi là hạng hoặc số nghiệm của hệ tại $D=0$, cần quay lại ma trận/hệ; riêng số $D=0$ chưa chứa đủ thông tin ấy.`,
    },
    'det-sarrus': {
      gap: 'Thiếu cấu trúc các tích và quy trình kiểm tra tránh sai dấu.',
      content: R`### Mỗi số hạng chọn đúng một ô ở mỗi dòng và mỗi cột
Sáu tích trong Sarrus tương ứng với sáu cách chọn một phần tử trên mỗi dòng mà không lặp cột của bảng cấp $3$. Ba cách mang dấu cộng và ba cách mang dấu trừ theo quy tắc định thức. Với cấp $4$, có $24$ cách chọn, nên kéo dài vài đường chéo không thể bao quát công thức định thức.

Khi tính bằng tay, viết riêng $S_+$ và $S_-$, thay các số âm trong ngoặc, tính các tích rồi mới cộng và trừ hai nhóm. Nếu một dòng chứa hệ số chung, có thể đưa hệ số ra trước trước khi dùng Sarrus. Nếu một dòng chứa nhiều số $0$, dùng Laplace sẽ giảm số tích phải tính.

Sau khi có kết quả, có thể đối chiếu bằng một khai triển theo dòng hoặc khử về tam giác có theo dõi hệ số. Hai cách độc lập giúp phát hiện lỗi dấu; tính lại cùng một chuỗi số bằng cùng cách ít có khả năng phát hiện lỗi chép sai ban đầu.`,
    },
    'det-laplace': {
      gap: 'Thiếu quy trình khai triển đệ quy và mối liên hệ phần bù với phụ hợp.',
      content: R`### Trình tự khai triển không bỏ bước
1. Chọn **một** dòng hoặc **một** cột của bảng hiện tại; không ghép tùy ý các ô từ nhiều dòng.
2. Với mỗi phần tử khác $0$, bỏ đúng dòng và cột đi qua nó; giữ nguyên thứ tự các dòng/cột còn lại.
3. Tính định thức con cấp thấp hơn và nhân với phần tử gốc cùng dấu $(-1)^{i+j}$.
4. Cộng các số hạng. Nếu tiếp tục khai triển một ma trận con, chỉ số để tính dấu ở bước ấy là chỉ số **trong ma trận con**.

Khai triển theo một dòng là tổng tích của dòng ấy với các phần bù **cùng dòng**. Khi xây ma trận phụ hợp, các phần bù lại phải được chuyển vị. Hai thao tác này phục vụ hai công thức khác nhau, nên không chuyển vị các chỉ số ngay trong tổng Laplace.

Nếu khử tạo số $0$ trước khi khai triển, phải theo dõi mọi thao tác đổi dấu hoặc nhân hệ số như ở mục biến đổi định thức. Thêm một bội của dòng khác không đổi định thức nên thường thuận tiện để tạo dòng/cột thưa.`,
    },
    'row-operations': {
      gap: 'Thiếu công thức ghi sổ hệ số và giải thích tính tuyến tính theo từng dòng.',
      content: R`### Quy đổi từ bảng sau khử về bảng ban đầu
Nếu quá trình từ $A$ đến $U$ có $s$ lần đổi dòng, các lần nhân dòng lần lượt dùng hệ số khác $0$ là $k_1,\ldots,k_q$, còn lại chỉ cộng bội dòng, thì
$$\det U=(-1)^s\left(\prod_{\ell=1}^{q}k_\ell\right)\det A.$$
Vì vậy lấy tích đường chéo của $U$ rồi **chia** cho hệ số tổng ở trên để tìm $\det A$. Ghi hệ số ngay sau mỗi thao tác giúp tránh nhầm chiều quy đổi.

### Tuyến tính theo một dòng, không theo cả ma trận
Khi chỉ dòng $i$ là $u+v$ còn các dòng khác giữ nguyên, định thức tách thành hai định thức có dòng $i$ lần lượt là $u$ và $v$. Cộng bội dòng khác tạo thêm một định thức có hai dòng tỉ lệ, bằng $0$, nên giá trị không đổi. Nhưng thay $A$ bằng $A+B$ làm **tất cả** các dòng thay đổi, sinh nhiều hạng chéo; vì thế không có tính cộng cho toàn ma trận.

Một lần nhân dòng với $0$ vẫn cho định thức mới bằng $0$, nhưng làm mất thông tin: không thể chia ngược để phục hồi định thức ban đầu hoặc dùng nó như một phép biến đổi tương đương.`,
    },
  },
  2: {
    'section-1': {
      gap: 'Thiếu lý do định thức khác 0 bảo đảm giải được mọi vế phải và ý nghĩa trường hợp suy biến.',
      content: R`### Liên hệ giữa phép đảo và giải hệ
Nếu $A$ khả nghịch, từ $AX=b$ nhân trái với $A^{-1}$ được $X=A^{-1}b$; thế lại cho $AX=b$, nên vừa có tồn tại vừa có duy nhất. Nếu $AX_1=AX_2$, nhân nghịch đảo cho $X_1=X_2$.

Ngược lại, nếu hệ $AX=0$ có một nghiệm $H\ne0$, thì bất kỳ nghiệm riêng $X_p$ của $AX=b$ đều sinh cả họ $X_p+tH$. Khi ấy phép biến đổi $X\mapsto AX$ gộp nhiều đầu vào thành cùng đầu ra và không thể có phép hoàn tác duy nhất. Với ma trận vuông, đây chính là trường hợp định thức bằng $0$.

### Kiểm tra một ma trận được đề xuất là nghịch đảo
Kiểm tra cùng cấp rồi tính tích với $A$. Trong trường hợp vuông cùng cấp, một tích bằng $I_n$ đã đủ về mặt lý thuyết; kiểm tra thêm tích còn lại có thể phát hiện lỗi tính. Nếu tích là $kI_n$ với $k\ne0$ thì ma trận đang kiểm tra phải chia thêm cho $k$, chứ chưa phải ngay nghịch đảo.`,
    },
    'section-2': {
      gap: 'Thiếu quy trình phụ hợp từng bước và cách ghi chỉ số tránh nhầm chuyển vị.',
      content: R`### Quy trình lập phụ hợp
1. Với mỗi ô $(i,j)$ của $A$, tính định thức ma trận bỏ dòng $i$, cột $j$.
2. Gắn dấu $(-1)^{i+j}$ để được $C_{ij}$; lập bảng phần bù $C$.
3. Chuyển vị **toàn bộ bảng** $C$ để được $P_A$.
4. Chỉ khi $\det A\ne0$ mới chia $P_A$ cho $\det A$ để có nghịch đảo.

Đối với cấp hai, quy trình này rút thành
$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad
P_A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$
Nó giải thích quy tắc đổi chỗ hai ô chéo và đổi dấu hai ô ngoài chéo; không phải một quy tắc đổi ô áp dụng nguyên xi cho cấp cao hơn.

Khi chỉ cần một phần tử $(A^{-1})_{ij}$, tính đúng $C_{ji}$ và định thức $A$, không cần lập toàn bộ nghịch đảo. Nếu chỉ cần phụ hợp, không phải kiểm tra khả nghịch: phụ hợp vẫn xác định khi định thức bằng $0$.`,
    },
    'adjugate-identities': {
      gap: 'Thiếu chứng minh ô chéo/ngoài chéo và các nhánh phụ hợp khi ma trận suy biến.',
      replace: true,
      content: R`### Vì sao tích với phụ hợp ra ma trận đơn vị nhân định thức?
Ô $(i,j)$ của $AP_A$ bằng $\sum_k a_{ik}C_{jk}$. Khi $i=j$, đây là khai triển Laplace theo dòng $i$, cho $\det A$. Khi $i\ne j$, đây là định thức của bảng lấy dòng $i$ thay dòng $j$ nhưng giữ phần bù theo dòng $j$; bảng mới có hai dòng trùng nhau nên bằng $0$. Do đó $AP_A=(\det A)I_n$. Lập luận theo cột cho $P_AA=(\det A)I_n$.

### Suy biến không có nghĩa phụ hợp luôn bằng 0
Với $n\ge2$, nếu $r(A)\le n-2$, mọi định thức con cấp $n-1$ bằng $0$, nên $P_A=0$. Nếu $r(A)=n-1$, có ít nhất một phần bù khác $0$, nên $P_A\ne0$; các cột của nó thỏa $Av=0$ và hạng của $P_A$ bằng $1$.

Nếu $A$ khả nghịch, lấy định thức của $P_A=(\det A)A^{-1}$ được $\det P_A=(\det A)^{n-1}$. Trường hợp suy biến với $n\ge2$ cũng cho cả hai vế bằng $0$ vì $r(P_A)<n$. Không chia cho $\det A$ để chứng minh nhánh suy biến.`,
    },
    'gauss-jordan': {
      gap: 'Thiếu thuật toán chọn trụ, cách biến đổi hai khối và bằng chứng vì sao khối phải là nghịch đảo.',
      replace: true,
      content: R`### Thuật toán trên ma trận ghép
Lập bảng $[A\mid I_n]$, chỉ dùng biến đổi **dòng trên cả hai khối**. Tại bước $k$:
1. Trong cột $k$, tìm một ô khác $0$ từ dòng $k$ trở xuống và đổi dòng để đưa nó đến $(k,k)$.
2. Chia toàn dòng $k$ cho trụ để trụ thành $1$.
3. Với mỗi $i\ne k$, thực hiện $d_i\leftarrow d_i-a_{ik}d_k$ bằng các giá trị hiện tại để đưa các ô khác trong cột $k$ về $0$.
4. Tiếp tục đến cột $n$. Khi khối trái là $I_n$, đọc khối phải là $A^{-1}$.

Nếu một bước không tìm được trụ trong phần còn lại của cột cần xử lý, không thể đưa khối trái đến $I_n$; $A$ suy biến. Không chia cho trụ bằng $0$. Với hệ số chứa tham số, tách nhánh trước khi chia hoặc tìm một trụ khác đã biết khác $0$.

### Tại sao khối phải là nghịch đảo?
Mỗi phép biến đổi dòng tương đương nhân trái với một ma trận sơ cấp khả nghịch. Gọi tích các ma trận ấy là $E$, bảng cuối là $[EA\mid E]$. Nếu $EA=I_n$ thì $E=A^{-1}$. Vì vậy áp dụng cùng thao tác lên $I_n$ chính là ghi lại phép hoàn tác của $A$.

Không biến đổi cột độc lập trong quy trình này: nó không còn ghi cùng một tích nhân trái trên hai khối. Sau cùng kiểm tra $AA^{-1}=I_n$ và giữ phân số chính xác trong lúc khử nếu có thể, tránh kết luận suy biến từ một trụ rất nhỏ do làm tròn.`,
    },
    'matrix-equations': {
      gap: 'Thiếu cách cô lập ẩn từ biểu thức nhiều hạng và giải nhiều cột vế phải.',
      content: R`### Cô lập ẩn trước khi lấy nghịch đảo
Từ $AX+BX=C$, có thể đặt $X$ ở **bên phải**: $(A+B)X=C$. Công thức nghiệm cần $A+B$ khả nghịch, không phải chỉ $A,B$ riêng lẻ khả nghịch. Tương tự, $XA+XB=X(A+B)$.

Nhưng $AX+XB$ không có một thừa số chung cùng phía để đặt thành $(A+B)X$ hoặc $X(A+B)$. Khi không có phép cô lập phù hợp, có thể viết $X=(x_{ij})$ và so sánh từng ô để được một hệ tuyến tính theo các phần tử chưa biết; không tự tạo một “phép chia ma trận”.

### Một ma trận ẩn có thể là nhiều hệ chung hệ số
Nếu $AX=B$ và $B=[b_1\ \cdots\ b_p]$, viết $X=[x_1\ \cdots\ x_p]$ thì cần giải $Ax_j=b_j$ cho từng $j$. Có thể khử chung bảng $[A\mid B]$. Nếu $A$ suy biến, tất cả các cột phải tương thích thì phương trình ma trận mới có nghiệm; chỉ một cột mâu thuẫn đã làm toàn phương trình vô nghiệm.`,
    },
    'rank-minors': {
      gap: 'Thiếu ý nghĩa số hướng độc lập và cách chứng minh cận trên/cận dưới hiệu quả.',
      content: R`### Hạng đo lượng thông tin độc lập
Hạng cũng là số cột độc lập tuyến tính lớn nhất, bằng số dòng độc lập tuyến tính lớn nhất. Nhiều dòng khác $0$ vẫn có thể lặp thông tin nếu một dòng là tổ hợp các dòng khác. Vì thế đếm dòng khác $0$ chỉ đúng sau khi đã đưa về dạng bậc thang.

Một định thức con cấp $r$ khác $0$ chứng minh có một khối vuông chứa $r$ hướng độc lập. Ngược lại, nếu khử cho đúng $r$ trụ thì không thể có định thức con cấp cao hơn khác $0$. Có thể phối hợp hai cách: tìm một định thức con để chứng minh $r(A)\ge r$, rồi chỉ ra số dòng độc lập tối đa để chứng minh $r(A)\le r$.

### Cách chọn định thức con
Giữ thứ tự dòng/cột khi trích bảng con. Ưu tiên một khối ít tham số hoặc tam giác dễ tính. Nếu một khối cấp $r$ bằng $0$, đổi khối khác thay vì kết luận ngay hạng nhỏ hơn $r$. Trường hợp $r=0$ phải kiểm tra toàn bảng bằng $0$; một ô khác $0$ đã cho hạng ít nhất $1$.`,
    },
    'section-3': {
      gap: 'Thiếu thuật toán tạo bậc thang và lập luận các phép sơ cấp không đổi hạng.',
      content: R`### Khử có thứ tự để xác định trụ
Xét cột từ trái sang phải và các dòng chưa có trụ. Nếu cột đang xét có một ô khác $0$ trong vùng ấy, đổi dòng đưa nó lên trên, dùng nó khử các ô phía dưới rồi chuyển xuống một dòng. Nếu cả phần cột đang xét bằng $0$, bỏ qua cột ấy và đi tiếp sang phải. Kết thúc khi hết dòng hoặc hết cột.

Không cần chuẩn hóa trụ thành $1$ hoặc khử phía trên để tính hạng. Điều cần kiểm tra là các dòng $0$ nằm cuối và cột trụ dịch sang phải nghiêm ngặt. Sau đó đếm trụ, không đếm số phần tử khác $0$.

### Vì sao hạng được giữ nguyên?
Mỗi phép sơ cấp có thao tác ngược: đổi lại hai dòng, nhân với nghịch đảo hệ số, hoặc trừ lại bội dòng. Dòng mới vẫn là tổ hợp các dòng cũ và ngược lại, nên không gian thông tin do các dòng sinh ra không đổi. Với giải hệ phải biến đổi cả vế phải; với tính hạng riêng của một bảng có thể dùng cả dòng lẫn cột, miễn mỗi thao tác hợp lệ.`,
    },
    'rank-parameter': {
      gap: 'Thiếu cách quản lý cây trường hợp và minh chứng hạng tại các điểm ngoại lệ.',
      content: R`### Một quy trình biện luận có thể kiểm tra lại
1. Ghi miền tham số ban đầu, kể cả các mẫu có sẵn trong ma trận.
2. Tìm cận hạng chung: một khối con khác $0$ với mọi tham số thường tiết kiệm nhiều bước.
3. Khử bằng các thao tác không đòi hỏi chia tham số khi có thể. Mỗi lần cần chia cho $p(t)$, mở hai nhánh $p(t)\ne0$ và $p(t)=0$.
4. Trong mỗi nhánh, tiếp tục đến khi xác định được số trụ hoặc đủ hai cận hạng.
5. Ghi kết luận theo từng tập giá trị, kèm lý do hạng đạt đúng số đó.

Định thức con phụ thuộc $t$ có thể bằng $0$ tại một điểm chỉ vì **khối đã chọn** suy biến, trong khi khối khác cùng cấp vẫn khác $0$. Vì thế một nghiệm của định thức con chưa chắc là điểm làm hạng toàn ma trận giảm. Thay vào bảng gốc hoặc dùng khối khác để kiểm tra.

Sau khi giải, những giá trị ngoại lệ cho hạng bằng nhau có thể gộp trong kết luận, nhưng phải giữ các bước chứng minh đã xét đủ từng nhánh.`,
    },
  },
  3: {
    'section-1': {
      gap: 'Thiếu cách nhận diện tuyến tính, ý nghĩa cột và vai trò hệ số phụ thuộc tham số.',
      content: R`### Tuyến tính theo ẩn, không phải theo mọi ký hiệu
Một phương trình tuyến tính theo $x_1,\ldots,x_n$ có hệ số không phụ thuộc các ẩn ấy. Hệ số có thể phụ thuộc một tham số được xem là cố định khi giải hệ. Các biểu thức $x_1x_2$, $x_1^2$, $1/x_1$ hoặc $\sin x_1$ làm phương trình không còn tuyến tính theo những ẩn đang xét.

### Cách nhìn theo cột
Nếu $A=[a_1\ \cdots\ a_n]$, hệ tương đương
$$x_1a_1+\cdots+x_na_n=B.$$
Vì thế hệ có nghiệm khi và chỉ khi $B$ biểu diễn được bằng một tổ hợp các cột của $A$. Đây là ý nghĩa của điều kiện ghép $B$ không làm tăng hạng.

Nếu đổi thứ tự ẩn, phải đổi đồng thời thứ tự cột hệ số và tọa độ của $X$. Ngược lại, đổi thứ tự phương trình chỉ là đổi các dòng tương ứng ở cả $A$ và $B$. Phân biệt hai thao tác này ngay lúc lập bảng sẽ tránh được nghiệm đúng về số nhưng gán sai tên ẩn.`,
    },
    'gauss-system': {
      gap: 'Thiếu công thức khử tổng quát, cách chọn ẩn tự do và thế ngược có hệ thống.',
      replace: true,
      content: R`### Biến đổi tương đương giữ toàn bộ tập nghiệm
Lập ma trận mở rộng $\bar A=[A\mid B]$. Đổi hai dòng, nhân một dòng với số khác $0$, hoặc cộng một bội của dòng khác vào một dòng đều hoàn tác được, nên giữ nguyên mọi nghiệm. Thao tác phải áp dụng đồng thời lên cả hệ số và vế phải. Đổi cột hệ số lại đổi thứ tự ẩn, nên quy trình dưới đây chỉ dùng biến đổi dòng.

### Quy trình khử Gauss đầy đủ
Xét các cột hệ số từ trái sang phải. Tại cột $j$, trong các dòng chưa xử lý, tìm một hệ số khác $0$ làm trụ; đổi dòng để đặt nó ở dòng trên cùng của vùng ấy. Nếu không có, bỏ qua cột $j$. Nếu có trụ $u_{kj}\ne0$, với mỗi dòng $i>k$ thực hiện
$$d_i\leftarrow d_i-\frac{u_{ij}}{u_{kj}}d_k.$$
Thao tác dùng các giá trị hiện tại và tác động lên cả hệ số lẫn vế phải. Chuyển sang vùng dưới dòng $k$ và bên phải cột $j$ cho đến hết bảng. Trước khi chia cho trụ chứa tham số, phải tách nhánh trụ bằng $0$; không giữ công thức đã chia cho nhánh ấy.

### Đọc các dòng sau khử
| Dòng của bảng mở rộng | Kết luận |
|---|---|
| $(0,\ldots,0\mid c)$, $c\ne0$ | Mâu thuẫn $0=c$, hệ vô nghiệm. |
| Toàn dòng bằng $0$ | Phương trình thừa $0=0$, chưa quyết định số ẩn tự do. |
| Có trụ trong khối hệ số | Ràng buộc xác định một ẩn trụ theo các ẩn phía sau. |

Chỉ một dòng mâu thuẫn ở bất kỳ bước nào đã đủ dừng với kết luận vô nghiệm. Nếu không có mâu thuẫn, tiếp tục đọc toàn bộ bảng để tìm họ nghiệm.

### Từ bảng bậc thang đến toàn bộ nghiệm
Nếu hệ tương thích, đánh dấu các cột trụ. Những ẩn thuộc cột không có trụ là ẩn tự do, đặt mỗi ẩn bằng một tham số thực độc lập. Bắt đầu từ dòng khác $0$ cuối cùng. Nếu trụ của dòng $k$ ở cột $j_k$, viết
$$x_{j_k}=\frac{c_k-\sum_{\ell>j_k}u_{k\ell}x_\ell}{u_{k j_k}}.$$
Các ẩn trụ phía sau đã được tính ở bước trước, còn ẩn tự do được giữ như tham số. Đi dần lên trên để tìm tất cả ẩn trụ.

### Đọc kết quả thay vì dừng ở bảng
Trình bày nghiệm bằng một vectơ hoặc một hệ công thức, nêu rõ miền tham số. Thế **biểu thức tổng quát** vào các phương trình gốc để kiểm tra, không chỉ thử một bộ tham số. Gauss dừng ở bậc thang rồi thế ngược; Gauss–Jordan khử thêm phía trên các trụ. Hai cách có thể cho cùng tập nghiệm nhưng không nên nhầm các bước đọc kết quả của chúng.`,
    },
    'section-2': {
      gap: 'Thiếu lý do định lý hạng và dạng vectơ của nghiệm tổng quát.',
      content: R`### Tại sao so sánh hai hạng?
Các cột của $A$ sinh ra tất cả các vectơ có dạng $AX$. Nếu ghép $B$ không thêm hướng độc lập, $B$ đã nằm trong tập ấy, nên có nghiệm. Nếu hạng tăng, không có cách chọn $X$ để tạo ra $B$. Trên bảng bậc thang, điều này xuất hiện thành dòng $(0,\ldots,0\mid c)$ với $c\ne0$.

### Dạng vectơ của họ nghiệm
Với hạng chung $r<n$, sau khi thế ngược có thể thu gọn thành
$$X=X_p+t_1v_1+\cdots+t_{n-r}v_{n-r},\qquad t_i\in\mathbb R.$$
$X_p$ là một nghiệm riêng, còn $v_i$ là các hướng nghiệm của hệ thuần nhất. Mỗi tham số tương ứng một ẩn tự do; chọn các vectơ theo đúng quy trình khử cho một hệ hướng độc lập. Không chọn thêm các tham số có quan hệ phụ thuộc rồi đếm chúng như các bậc tự do khác nhau.

Nếu $m<n$, hệ tương thích không thể có nghiệm duy nhất vì $r(A)\le m<n$. Nếu $m>n$, hệ vẫn có thể duy nhất, nhưng các phương trình dư phải nhất quán với các phương trình độc lập. Chỉ đếm số phương trình không quyết định được tính tương thích.`,
    },
    homogeneous: {
      gap: 'Thiếu cấu trúc không gian nghiệm và cách dựng hệ nghiệm cơ bản từ ẩn tự do.',
      content: R`### Vì sao tổ hợp tuyến tính các nghiệm vẫn là nghiệm?
Nếu $AU=AV=0$ thì $A(\alpha U+\beta V)=0$ với mọi số thực $\alpha,\beta$. Tập nghiệm chứa $0$, đóng với cộng và nhân vô hướng. Có $n-r(A)$ hướng nghiệm độc lập; chúng mô tả những thay đổi đầu vào không làm thay đổi đầu ra.

### Dựng hệ nghiệm cơ bản
Sau khi khử, đặt $n-r(A)$ ẩn tự do bằng $t_1,\ldots,t_{n-r(A)}$. Lần lượt cho một tham số bằng $1$, các tham số khác bằng $0$ để thu được $v_1,\ldots,v_{n-r(A)}$. Mọi nghiệm viết được duy nhất dưới dạng $\sum_i t_iv_i$. Nếu không có ẩn tự do, tập nghiệm chỉ gồm vectơ $0$, không cần và không thể chọn một vectơ nghiệm khác $0$ làm cơ sở.

Đối với hệ không thuần nhất có nghiệm, cộng cùng một nghiệm riêng $X_p$ vào mọi nghiệm thuần nhất để được toàn bộ họ $X=X_p+\sum_i t_iv_i$. Họ ấy có cùng các hướng tự do nhưng thường không đi qua gốc. Vì vậy tổ hợp tuyến tính tùy ý của các nghiệm không thuần nhất không còn là nghiệm của hệ đó.`,
    },
    'section-3': {
      gap: 'Thiếu thuật toán Cramer hoàn chỉnh, kiểm tra nghiệm và giới hạn thực hành.',
      content: R`### Trình tự sử dụng Cramer
1. Viết hệ theo cùng thứ tự ẩn, xác định đúng bảng vuông $A$ và cột $B$.
2. Tính $D=\det A$. Nếu $D=0$, chuyển sang Gauss/hạng trước khi làm bất kỳ phép chia nào.
3. Với mỗi ẩn cần tìm, sao lại $A$ gốc và thay đúng cột hệ số của ẩn đó bằng $B$ để tính $D_j$.
4. Tính $x_j=D_j/D$, rồi thế nghiệm vào hệ gốc.

Khi $D$ âm, giữ nguyên dấu ấy trong mẫu của mọi tỷ số. Khi hệ chứa tham số, công thức chỉ áp dụng trên tập $D(t)\ne0$; không lấy giới hạn của biểu thức đã rút gọn làm nghiệm cho điểm $D(t)=0$ nếu chưa xét lại hệ.

Cramer phù hợp để biểu diễn lý thuyết, tìm một ẩn hoặc xử lý hệ nhỏ có cấu trúc định thức thuận lợi. Khi cần toàn bộ nghiệm của hệ lớn, khử Gauss thường tránh tính lặp nhiều định thức. Việc chọn phương pháp thay đổi khối lượng tính, không thay đổi điều kiện nghiệm.`,
    },
    'exam-methods': {
      gap: 'Thiếu phân biệt nhánh có nghiệm duy nhất nhưng không cần giải với nhánh phải tìm họ nghiệm.',
      content: R`### Xác định đúng yêu cầu trước khi tính
Nếu chỉ hỏi số nghiệm theo tham số, trong nhánh định thức khác $0$ không cần tính tất cả các tỷ số Cramer. Ở nhánh suy biến, một dòng mâu thuẫn đủ cho vô nghiệm; còn khi không mâu thuẫn phải đếm trụ so với số ẩn mới kết luận duy nhất hay vô số.

Nếu hỏi **giải và biện luận**, cần thêm nghiệm duy nhất trong nhánh thường và biểu thức tổng quát trong mọi nhánh vô số nghiệm. Viết $r(A)=r(\bar A)<n$ chỉ hoàn thành phần phân loại, chưa hoàn thành phần giải.

### Vì sao không được giữ nguyên phép khử đã chia cho 0?
Một bảng suy ra sau phép chia cho $p(t)$ chỉ tương đương hệ gốc trên miền $p(t)\ne0$. Thay một nghiệm của $p(t)=0$ vào bảng ấy không hợp lệ, kể cả khi sau rút gọn không còn thấy mẫu. Quay lại bảng ngay trước phép chia hoặc hệ ban đầu. Mỗi nhánh cần giữ các điều kiện đã tích lũy, tránh xét lại một giá trị đã bị loại bởi miền xác định ban đầu.`,
    },
    'exam-logic': {
      gap: 'Thiếu phân biệt họ nối hai nghiệm với toàn bộ tập nghiệm và nghiệm của các vế phải khác nhau.',
      content: R`### Một đường nghiệm chưa chắc là toàn bộ nghiệm
Từ hai nghiệm $X_1,X_2$, đường $X_1+t(X_2-X_1)$ luôn thuộc tập nghiệm. Nhưng nếu hệ có từ hai ẩn tự do trở lên, đường này chỉ phủ một phần tập nghiệm. Muốn khẳng định đã mô tả hết phải dùng đủ $n-r(A)$ hướng nghiệm độc lập.

### Tính tuyến tính khi vế phải thay đổi
Nếu $AX_1=B_1$, $AX_2=B_2$ thì
$$A(\alpha X_1+\beta X_2)=\alpha B_1+\beta B_2.$$
Đây là nguyên lý chồng chất cho **cả nghiệm lẫn vế phải**. Nó không nói tổng hai nghiệm cùng vế phải $B$ vẫn giải hệ vế phải $B$; tổng ấy giải hệ có vế phải $2B$.

Để bác bỏ một mệnh đề tổng quát về nghiệm, một phản ví dụ đúng giả thiết là đủ. Để chứng minh mệnh đề, cần dùng quan hệ đại số cho mọi nghiệm, hoặc định lý hạng. Thử vài bộ nghiệm riêng không chứng minh được khẳng định về toàn bộ tập nghiệm hay toàn bộ giá trị tham số.`,
    },
  },
};
