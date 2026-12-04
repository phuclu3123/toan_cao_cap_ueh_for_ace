const math = String.raw;
// The same values drive the drawings and the numerical reference below.
export const inputOutputExample = {
  outputs:[210,180,200],
  outgoing:{supplier:2,coefficients:[0.3,0.2,0.1]},
  incoming:{receiver:3,coefficients:[0.2,0.1,0.3]},
};
const { outputs, outgoing, incoming } = inputOutputExample;
const outgoingValues = outgoing.coefficients.map((value,index) => value*outputs[index]);
const incomingValues = incoming.coefficients.map(value => value*outputs[incoming.receiver-1]);

export const inputOutputScaling = {
  id:'io-unit-scaling', title:'Kẻ bảng Cung–Nhận: từ một đơn vị đến thực tế',
  recognition:'Cột Cung là ngành i, cột Nhận là ngành j. Giữ tỷ lệ đầu vào trên mỗi đơn vị sản lượng ngành nhận.',
  conditions:math`$X_j>0$, công nghệ cố định và các đại lượng cùng đơn vị giá trị. Suy ngược bằng phép chia cần $a_{ij}>0$.`,
  definition:math`**Mức đơn vị:** ngành $i$ cung $a_{ij}$ để ngành $j$ tạo $1$ đơn vị sản lượng. **Mức thực tế:** ngành $j$ tạo $X_j$, nên nhân **cả hai cột** với $X_j$:
Đây là quy tắc tam suất trên hai cột; tỷ lệ được giữ nguyên:
$$\frac{x_{ij}}{X_j}=\frac{a_{ij}}1\quad\Longrightarrow\quad\boxed{x_{ij}=a_{ij}X_j}.$$

| Đã biết | Đọc ngược từ hai cột |
|---|---|
| Sản lượng ngành nhận $X_j$ | Nhân với $a_{ij}$ để tìm lượng ngành $i$ cung: $x_{ij}=a_{ij}X_j$ |
| Lượng cung thực tế $x_{ij}$ | Chia cho $a_{ij}$ để tìm sản lượng ngành nhận: $X_j=x_{ij}/a_{ij}$ |
| Cả $x_{ij}$ và $X_j$ | Chia hai mức thực tế: $a_{ij}=x_{ij}/X_j$ |

Nếu $a_{ij}=0$, mô hình cho $x_{ij}=0$; không thể suy riêng $X_j$ bằng cách chia cho $a_{ij}$.
**Cùng ngành nhận:** nếu ngành $1$ cung ngành $3$ gấp đôi ngành $2$ cung ngành $3$, cả hai bảng đều có mức Nhận là $X_3$:
$$x_{13}=2x_{23}\ \Longleftrightarrow\ a_{13}X_3=2a_{23}X_3\ \Longleftrightarrow\ a_{13}=2a_{23}\quad(X_3>0).$$
Ví dụ $a_{13}=0.2$, $a_{23}=m$ thì $0.2=2m$, suy ra $m=0.1$. Nếu hai luồng có **ngành nhận khác nhau**, không được triệt tiêu hai sản lượng khác nhau như vậy.`,
};

export const inputOutputOutgoing = {
  id:'io-supply-scaling', title:'Kẻ bảng: ngành 2 cung cho cả ba ngành',
  recognition:'Giữ ngành cung 2; thay ngành nhận 1, 2, 3. Mỗi cặp có sản lượng ngành nhận riêng.',
  conditions:'Ví dụ minh họa với ba ngành; tổng gồm cả phần ngành 2 tự cung cho chính nó.',
  definition:math`Cho $(X_1,X_2,X_3)=(210,180,200)$ và $(a_{21},a_{22},a_{23})=(0.3,0.2,0.1)$.
Đặt lần lượt $210$, $180$, $200$ vào cột **Nhận**; nhân mỗi cột **Cung** với đúng hệ số quy mô của cặp đó:
$$x_{21}=0.3\cdot210=63,\qquad x_{22}=0.2\cdot180=36,\qquad x_{23}=0.1\cdot200=20.$$
${math`$$\sum_{j=1}^3x_{2j}=a_{21}X_1+a_{22}X_2+a_{23}X_3=`}${outgoingValues.join('+')}=${outgoingValues.reduce((sum,value)=>sum+value,0)}.$$
Giữ **dòng 2** của bảng giao dịch. Ba ngành nhận có quy mô khác nhau nên không đưa cùng một $X$ ra ngoài tổng.
Tổng quát: $\sum_{j=1}^n x_{ij}=\sum_{j=1}^n a_{ij}X_j$.`,
};

export const inputOutputIncoming = {
  id:'io-input-scaling', title:'Kẻ bảng: cả ba ngành cung đầu vào cho ngành 3',
  recognition:'Giữ ngành nhận 3; thay ngành cung 1, 2, 3. Cả ba cặp cùng dùng sản lượng X₃.',
  conditions:'Tổng này là đầu vào trung gian từ ba ngành sản xuất, chưa cộng giá trị tăng thêm của ngành 3.',
  definition:math`Vẫn dùng $X_3=200$, với $(a_{13},a_{23},a_{33})=(0.2,0.1,0.3)$.
Cột **Nhận** của cả ba cặp đều là $200$; nhân lần lượt các hệ số ở cột **Cung**:
$$x_{13}=0.2\cdot200=40,\qquad x_{23}=0.1\cdot200=20,\qquad x_{33}=0.3\cdot200=60.$$
${math`$$\sum_{i=1}^3x_{i3}=(a_{13}+a_{23}+a_{33})X_3=`}${incomingValues.join('+')}=${incomingValues.reduce((sum,value)=>sum+value,0)}.$$
Giữ **cột 3** của bảng giao dịch. Cùng ngành nhận nên cùng một $X_3$, có thể đưa $X_3$ ra ngoài tổng.
Tổng quát cho ngành nhận $j$: $\sum_{i=1}^n x_{ij}=X_j\sum_{i=1}^n a_{ij}$.`,
};
