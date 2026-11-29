const R = String.raw;

// The scan view uses one notation per item. Expanded source explanations define
// their own notation locally; no unknown legacy symbol belongs in this header.
export const cheatsheetLabels = {
  10: {
    'ode-model': { title: 'Nhận dạng phương trình và chọn mô hình' },
    'section-3': { title: 'Phương trình tuyến tính cấp một' },
    'section-4': { title: 'Malthus: tăng trưởng và suy giảm mũ', conditions: R`Hệ số $r$ không đổi, cùng đơn vị nghịch đảo thời gian của $t$. Công thức hiệu chỉnh bằng log dùng các mức $N_0,N_1>0$.` },
    'bounded-growth': { title: 'Tăng trưởng theo mức giới hạn', conditions: R`$a>0$, mức mục tiêu $M$ cố định; $N(t_0)=N_0$. Nếu $N_0=M$, xét nghiệm hằng trước khi chia cho khoảng cách tới mục tiêu.` },
    'logistic': { title: 'Logistic: sức chứa và tốc độ tăng', conditions: R`$r,M>0$, $N(0)=N_0\ge0$. Xét nghiệm cân bằng $0,M$ riêng; công thức không hằng chỉ dùng trên khoảng mẫu số khác $0$.` },
    'exchange-adjustment': { title: 'PPP: tỷ giá và sai lệch logarit' },
    'ppp-intervention': { title: 'PPP: can thiệp và sai lệch dài hạn' },
    'solow-initial-value': { title: 'Solow: giải theo điều kiện đầu', conditions: R`$A>0$, $0<s<1$, $0<\alpha<1$, $c=n+\delta\ge0$, $k(t_0)=k_0>0$. Phép đổi biến dùng nhánh vốn dương. Công thức có mẫu $c$ dành cho $c>0$; nhánh $c=0$ xét riêng.` },
    'linear-fund': { title: 'Quỹ tích lũy với dòng tiền liên tục', conditions: R`Lãi suất liên tục $r$ không đổi; $a(t)$ là dòng tiền ròng (gửi dương, rút âm) đủ khả tích trên khoảng xét. Các đại lượng dùng cùng đơn vị thời gian; $F(t_0)=F_0$.` },
    'section-1': { title: 'Nguyên hàm: bảng và đổi biến' },
    'ode-parts': { title: 'Tích phân từng phần', conditions: R`Chọn $u,v$ đủ khả vi trên khoảng xét. Khi dùng để giải ODE tuyến tính, tích phân vế phải sau khi đã nhân nhân tử tích phân; chỉ cần một hằng số tổng hợp $C$.` },
    'rational-integration': { title: 'Tích phân phân thức hữu tỷ' },
  },
  9: {
    'section-1': { title: 'Lagrange: lập và giải hệ dừng', conditions: R`$f,g\in C^1$ gần điểm xét, ràng buộc được viết là $g(x,y)=0$, $\nabla g\ne0$ tại ứng viên. Biên và điểm không chính quy phải xét riêng.` },
    'section-2': { title: 'Hessian biên: phân loại cực trị' },
    'section-3': { title: 'Loại nhân tử và tìm tỷ lệ đầu vào', conditions: R`Xét ứng viên nội bộ chính quy của bài toán có một ràng buộc đẳng thức. Dạng nhân chéo không cần chia; chỉ dùng tỷ số khi các mẫu khác $0$.` },
    'budget-constraint': { title: 'Ngân sách và miền khả thi', conditions: R`Giá $p_x,p_y>0$, ngân sách $B>0$; xác định đề cho ràng buộc $p_xx+p_yy=B$ hay $p_xx+p_yy\le B$.` },
    'constraint-substitution': { title: 'Thế ràng buộc về một biến' },
    'utility-budget': { title: 'Tối đa lợi ích dưới ngân sách' },
    'production-budget': { title: 'Sản lượng tối đa, chi phí tối thiểu' },
  },
  8: {
    'higher-order-extrema': { conditions: R`Điểm $x_0$ nằm trong miền; $f\in C^m$ gần điểm, $m\ge2$ là cấp đầu tiên có đạo hàm khác $0$ tại $x_0$.` },
    'degenerate-extrema': { conditions: R`Xét điểm dừng có $D=f_{xx}f_{yy}-f_{xy}^2=0$; tiêu chuẩn Hessian thông thường chưa kết luận.` },
    'convex-global': { title: 'Lồi, lõm và tối ưu toàn cục' },
    'monopoly-tax': { title: 'Độc quyền và thuế đơn vị', conditions: R`$q,t\ge0$; cầu ngược $p=a-bq$ với $a,b>0$; chi phí $C=cq^2+dq+F$, $c,d\ge0$, $a>d$. Chi phí cố định $F$ đã phát sinh; xét thêm giới hạn giá/công suất nếu đề cho.` },
    'two-market-profit': { title: 'Lợi nhuận trên hai thị trường' },
  },
  7: {
    'section-1': {
      title: 'Đạo hàm riêng và chain rule',
      conditions: R`$f$ khả vi gần trạng thái xét; các biến trung gian khả vi. Với quan hệ $g(x,y)=0$, cần $g\in C^1$, điểm thuộc quan hệ và $g_y\ne0$ để dùng nhánh $y(x)$.`,
      references: ['Slide PNTA · Chương 6 · trang PDF 1–5, 50–54', 'Slide PNTA · Chương 5 · trang PDF 22–23, 29–33', 'Slide LXT · lecture08.pdf · trang PDF 3–8, 11–13', 'Bảng viết tay · Buổi 8 · trang PDF 4'],
      recall: { front: R`Với $z=f(x,y)$ và $g(x,y)=0$, đạo hàm của $z$ theo $x$ có bằng $f_x$ không?`, back: R`Không giữ $y$ cố định: $y'=-g_x/g_y$ nên $dz/dx=f_x+f_y y'=f_x-f_y g_x/g_y$ khi $f$ khả vi, $g\in C^1$, điểm thuộc $g=0$ và $g_y\ne0$.` },
    },
    'section-2': { title: 'Vi phân toàn phần và ước lượng' },
    'section-3': { title: 'Cobb–Douglas: biên, co giãn, quy mô', conditions: R`$Q=AL^aK^b$, $A,L,K>0$. Khi diễn giải sản xuất thông thường, $a,b>0$; điều kiện sản phẩm biên giảm xét riêng theo từng số mũ.` },
    'second-partials': { conditions: R`Quy ước $f_{xy}=\partial_y(\partial_x f)$: đạo hàm theo $x$ trước, theo $y$ sau. Đổi thứ tự khi các đạo hàm hỗn hợp liên tục gần điểm xét.` },
    'second-total-differential': { conditions: R`$f\in C^2$ gần điểm gốc; $dx,dy$ là các gia số độc lập. Công thức xấp xỉ dùng các gia số đủ nhỏ.` },
  },
  6: {
    'section-1': { title: 'Đại lượng biên: bảng tra và ước lượng', references: ['Slide PNTA · Chương 5 · trang PDF 7–14, 33–34', 'Slide LXT · lecture07.pdf · trang PDF 3–7', 'Bảng viết tay · Buổi 8 · trang PDF 5'] },
    'section-2': { title: 'Phân biệt biên, bình quân và tốc độ trung bình' },
    'section-3': { title: 'Hệ số co giãn' },
    'implicit-elasticity': { title: 'Hàm ẩn: biên và co giãn', conditions: R`$g\in C^1$ gần điểm, $g(x_0,y_0)=0$, $g_y(x_0,y_0)\ne0$ để tính biên. Thêm $x_0,y_0\ne0$ khi tính co giãn; kiểm tra nhánh có ý nghĩa kinh tế.` },
    'consumption-saving': { title: 'Tiêu dùng, tiết kiệm: biên và bình quân', conditions: R`Thu nhập $I=C(I)+S(I)$, các mức cùng đơn vị và cùng kỳ. Các hàm cần khả vi khi tính biên; $I\ne0$ khi tính bình quân.` },
    'marginal-product-revenue': { title: 'Sản phẩm biên và doanh thu đầu vào' },
  },
  5: {
    'section-1': { title: 'Đạo hàm tại điểm và tiếp tuyến' },
    'section-2': { title: 'Hàm hợp và chain rule' },
    'section-3': {
      title: 'Tường minh, hàm ẩn và đạo hàm theo quan hệ',
      conditions: R`$g\in C^1$ gần điểm, $g(x_0,y_0)=0$, $g_y(x_0,y_0)\ne0$ để có nhánh $y(x)$ khả vi cục bộ. Công thức cấp hai cần $g\in C^2$.`,
      recall: { front: 'Khi nào dùng công thức đạo hàm hàm ẩn?', back: R`Tại điểm thuộc $g(x,y)=0$, với $g\in C^1$ và $g_y\ne0$, có nhánh $y(x)$ khả vi và $y'=-g_x/g_y$. Nếu đề chỉ cho $x_0$, phải tìm đúng $y_0$ trước.` },
    },
    'section-4': { title: 'Vi phân và xấp xỉ tuyến tính' },
    'taylor-maclaurin': { conditions: R`Khai triển Peano bậc $n$ dùng $f\in C^n$ gần điểm khai triển. Muốn chặn sai số theo phần dư Lagrange, cần thêm đạo hàm cấp $n+1$ và chặn trị tuyệt đối của nó trên đoạn liên quan.` },
  },
  4: {
    'section-1': { title: 'Hệ số kỹ thuật và giao dịch', conditions: R`Các giao dịch cùng đơn vị giá trị và thời kỳ; $X_j>0$ khi tính $a_{ij}=x_{ij}/X_j$. Công nghệ cố định trong mô hình.` },
    'io-table': { conditions: R`Hàng $i$ là ngành cung, cột $j$ là ngành nhận trong quy ước ở đây. Phân biệt ma trận hệ số $A=(a_{ij})$ và bảng giao dịch $(x_{ij})$.` },
    'io-flows': { conditions: R`Ghi rõ ngành cung → ngành nhận. Nếu suy $X_j$ từ $x_{ij}=a_{ij}X_j$ bằng phép chia, cần $a_{ij}>0$.` },
    'section-2': { title: 'Cân đối sản lượng Leontief' },
    'section-3': { title: 'Thay đổi cầu cuối và sản lượng' },
  },
  3: {
    'section-1': { title: 'Hệ tuyến tính và ma trận mở rộng' },
    'gauss-system': { title: 'Gauss: khử dòng và thế ngược' },
    'section-2': { title: 'Hạng và số nghiệm của hệ' },
  },
  2: {
    'section-1': { title: 'Điều kiện khả nghịch' },
    'section-2': { title: 'Nghịch đảo bằng phụ hợp', conditions: R`$A$ vuông cấp $n\ge2$. Phụ hợp $\operatorname{adj}(A)$ (còn ký hiệu $P_A$) luôn xác định; để tìm nghịch đảo phải có $\det A\ne0$.` },
    'adjugate-identities': { conditions: R`$A$ vuông cấp $n\ge2$; đẳng thức phụ hợp không cần khả nghịch. Các phép chia cho $\det A$ và công thức chứa $A^{-1}$ cần $\det A\ne0$.` },
    'matrix-equations': { conditions: R`Các tích xác định; ma trận dùng nghịch đảo phải vuông và khả nghịch. Giữ đúng thứ tự nhân trong mọi phép biến đổi.` },
    'rank-minors': { title: 'Hạng qua định thức con' },
  },
  1: {
    'matrix-scalar': { title: 'Nhân ma trận với một số' },
    'matrix-product': { title: 'Nhân ma trận theo dòng–cột' },
    determinant: { title: 'Định thức và các tính chất cơ bản', conditions: R`Định thức chỉ xác định cho ma trận vuông. Tính chất định thức tích dùng các ma trận vuông cùng cấp.` },
    'row-operations': { conditions: R`Xét ma trận vuông. Theo dõi riêng đổi dấu và hệ số khi đổi dòng/nhân dòng; nếu cần biến đổi tương đương thì hệ số nhân dòng phải khác $0$.` },
  },
};
