// Presentation for the formula reference, separate from editable lesson prose.
// PPP and Solow notation follows the updated chapter 7 lecture, pp. 23–25, 38–48.
const R=String.raw;
const step=(title,formulas,note='',result=false)=>({title,formulas,note,result});
const time=['t',R`Thời gian; dấu $'$ chỉ đạo hàm theo $t$. Thời gian và các tốc độ dùng cùng đơn vị.`];
const growthNotation=[time,['N(t)','Quy mô tại thời điểm đang xét: dân số, sản lượng hoặc lượng vốn tùy đề.'],
  [R`t_0,\ N_0`,R`Mốc ban đầu và quy mô ban đầu: $N(t_0)=N_0$.`]];
const pppCore=[time,
  ['S(t)', 'Tỷ giá thực tế: số đơn vị nội tệ đổi được từ một đơn vị ngoại tệ.'],
  [R`S^e(t)`,'Tỷ giá cân bằng theo sức mua ngang nhau (PPP). Chữ e là ký hiệu cân bằng.'],
  ['s(t)',R`Logarit của tỷ giá thực tế: $s(t)=\ln S(t)$.`],
  [R`s^e(t)`,R`Logarit tỷ giá cân bằng: $s^e(t)=\ln S^e(t)$.`],
  [R`\alpha`,R`Log tỷ giá cân bằng ở mốc $0$: $\alpha=\ln S^e(0)$.`],
  [R`\pi`,R`Chênh lệch lạm phát liên tục: $\pi=\pi_d-\pi_f$; có thể âm, dương hoặc bằng $0$.`],
  [R`\pi_d,\ \pi_f`,'Tỷ lệ lạm phát liên tục của nội địa và nước ngoài; giả sử không đổi.'],
  [R`\gamma`,'Hệ số điều chỉnh sai lệch, luôn dương.'],
  ['E(t)',R`Sai lệch log: $E(t)=s(t)-s^e(t)$.`],
  ['E_0',R`Sai lệch ban đầu: $E_0=\ln S(0)-\alpha$.`],
  [R`E_\infty`,'Giới hạn dài hạn của sai lệch log, khi thời gian tăng vô hạn.']];
const solowCore=[time,
  ['K(t)','Tổng vốn của nền kinh tế.'],['L(t)','Lượng lao động.'],['Q(t)','Tổng sản lượng.'],
  ['s','Tỷ lệ sản lượng được tiết kiệm để tái đầu tư; là hằng số.'],
  [R`\delta`,'Tỷ lệ khấu hao vốn trên một đơn vị thời gian.'],
  [R`\eta`,R`Tốc độ tăng lao động: $L'=\eta L$; một số tài liệu dùng ký hiệu $n$.`],
  [R`\alpha`,R`Số mũ của vốn trong hàm Cobb–Douglas; $0<\alpha<1$.`]];

export const studyModelSheets={
  'chuyen-de-10/section-4':{
    notation:[...growthNotation,['r','Tốc độ tăng trưởng liên tục: dương khi tăng, âm khi giảm.'],
      [R`t_1,\ N_1`,R`Thời điểm quan sát thứ hai và quy mô $N(t_1)=N_1$.`],
      [R`N_*,\ t_*`,'Quy mô mục tiêu và thời điểm đạt quy mô đó.']],
    steps:[
      step('Phương trình mô hình',[R`N'=rN`],'Tốc độ thay đổi tỷ lệ với chính quy mô hiện có.'),
      step('Nghiệm có điều kiện đầu',[R`N(t)=N_0e^{r(t-t_0)}`],'Nếu r bằng 0 thì quy mô giữ nguyên.',true),
      step('Tìm tốc độ từ hai quan sát',[R`r=\frac{\ln(N_1/N_0)}{t_1-t_0}`],R`Cần $N_0,N_1>0$ và $t_1\ne t_0$.`),
      step('Tìm thời điểm đạt mục tiêu',[R`t_*-t_0=\frac{\ln(N_*/N_0)}r`],R`Dùng khi $r\ne0$, $N_*>0$; kiểm tra thời điểm có nằm trong khoảng đề hỏi.`),
    ],
  },
  'chuyen-de-10/bounded-growth':{
    notation:[...growthNotation,['M','Mức mục tiêu hoặc mức giới hạn cố định.'],['a','Hệ số điều chỉnh dương; quyết định tốc độ tiến về mục tiêu.'],
      [R`N_1,\ t_1`,'Quy mô và thời điểm quan sát thứ hai.'],[R`N_*,\ t_*`,'Quy mô mục tiêu cần đạt và thời điểm tương ứng.']],
    steps:[
      step('Phương trình mô hình',[R`N'=a(M-N)`],'Tốc độ tỷ lệ với phần còn thiếu so với mục tiêu.'),
      step('Nghiệm có điều kiện đầu',[R`N(t)=M+(N_0-M)e^{-a(t-t_0)}`],R`$N_0<M$: tăng về $M$; $N_0>M$: giảm về $M$; $N_0=M$: giữ nguyên.`,true),
      step('Tìm hệ số điều chỉnh',[R`a=-\frac1{t_1-t_0}\ln\frac{M-N_1}{M-N_0}`],R`Cần $N_0\ne M$, $t_1\ne t_0$ và tỷ số trong log dương.`),
      step('Tìm thời điểm đạt một mức',[R`t_*-t_0=-\frac1a\ln\frac{M-N_*}{M-N_0}`],R`Mức $M$ thường chỉ đạt ở giới hạn; không thế vào công thức log để tìm một thời điểm hữu hạn.`),
    ],
  },
  'chuyen-de-10/logistic':{
    notation:[...growthNotation,['M','Sức chứa hoặc giới hạn quy mô, là hằng số dương.'],
      ['r','Tốc độ tăng trưởng khi quy mô còn nhỏ; là hằng số dương.'],
      ['K',R`Hệ số trong dạng $N'=KN(M-N)$; $K=r/M$, không phải tổng vốn của mô hình Solow.`],
      ['b',R`Hằng số từ điều kiện đầu: $b=M/N_0-1$.`],['C','Hằng số tích phân trong quan hệ logarit.'],
      [R`N_*,\ t_*`,'Quy mô mục tiêu và thời điểm đạt quy mô đó.']],
    steps:[
      step('Hai cách viết cùng mô hình',[R`N'=rN\left(1-\frac NM\right)`,R`N'=KN(M-N),\qquad r=KM`],'Đọc đúng hệ số đi cùng mỗi dạng phương trình.'),
      step('Nghiệm theo dữ kiện đầu',[R`b=\frac M{N_0}-1`,R`N(t)=\frac M{1+be^{-r(t-t_0)}}`],R`Với $N_0>0$, $r,M>0$, nghiệm tiến về $M$ khi $t\to\infty$.`,true),
      step('Quan hệ sau khi tách biến',[R`\ln\frac{N}{M-N}=r(t-t_0)+C`],R`Dòng này xét trên nhánh $0<N<M$. Nghiệm hằng $N=0$ và $N=M$ xét trước khi chia.`),
      step('Thời điểm đạt mục tiêu',[R`t_*-t_0=-\frac1r\ln\frac{M/N_*-1}{b}`],R`Cần $b\ne0$, tỷ số trong log dương và thời điểm hợp lệ.`),
      step('Tốc độ tăng lớn nhất',[R`N=\frac M2`,R`N'_{\max}=\frac{rM}{4}`],R`Chỉ áp dụng tại thời điểm quỹ đạo đi qua $M/2$ trong khoảng đang xét.`),
    ],
  },
  'chuyen-de-10/exchange-adjustment':{
    notation:[...pppCore,[R`P_d,\ P_f`,'Chỉ số giá nội địa và nước ngoài.'],
      ['a','Hệ số điều chỉnh mức tỷ giá do chi phí vận chuyển, thuế…; là hằng số dương.'],
    ],
    steps:[
      step('Tỷ giá cân bằng theo sức mua',[R`S^e(t)=a\frac{P_d(t)}{P_f(t)}`],'Giữ đúng chiều báo giá: nội tệ trên một đơn vị ngoại tệ.'),
      step('Đường cân bằng trong thang log',[R`s^e(t)=\alpha+\pi t`],R`$\alpha$ là giá trị ban đầu, còn $\pi$ là độ dốc của đường cân bằng log.`),
      step('Điều chỉnh tỷ giá thực tế',[R`s'=-\gamma(s-s^e)`],R`Phương trình viết cho $s=\ln S$, không viết trực tiếp cho mức tỷ giá $S$.`),
      step('Đưa về sai lệch log',[R`E'+\gamma E=-\pi`],R`Vì $E=s-s^e$ và $(s^e)'=\pi$, phải trừ thêm $\pi$ khi lấy đạo hàm.`),
      step('Sai lệch dài hạn',[R`E_\infty=-\frac\pi\gamma`],R`Không có can thiệp thì sai lệch chỉ về $0$ khi $\pi=0$.`),
      step('Nghiệm sai lệch',[R`E(t)=E_\infty+(E_0-E_\infty)e^{-\gamma t}`],'Dùng sai lệch ban đầu để xác định nghiệm.',true),
      step('Trả về đại lượng đề hỏi',[R`s(t)=s^e(t)+E(t)`,R`S(t)=e^{s(t)}`],R`Nếu đề hỏi tỷ giá, trả lời bằng $S$; nếu hỏi log tỷ giá, trả lời bằng $s$.`),
    ],
  },
  'chuyen-de-10/ppp-intervention':{
    notation:[...pppCore,['U','Tác động can thiệp từ bên ngoài lên tốc độ thay đổi log tỷ giá; giả sử là hằng số.']],
    steps:[
      step('Phương trình có can thiệp',[R`s'=-\gamma(s-s^e)+U`],R`Đường cân bằng vẫn là $s^e(t)=\alpha+\pi t$.`),
      step('Phương trình của sai lệch',[R`E'+\gamma E=U-\pi`],R`Đặt $E=s-s^e$ để phân biệt tác động $U$ với độ dốc $\pi$.`),
      step('Sai lệch dài hạn',[R`E_\infty=\frac{U-\pi}\gamma`],'Đây là giới hạn của sai lệch log, không phải mức tỷ giá.'),
      step('Nghiệm có dữ kiện đầu',[R`E(t)=E_\infty+(E_0-E_\infty)e^{-\gamma t}`],R`Sau đó tính $s=s^e+E$ và $S=e^s$ nếu cần.`,true),
      step('Chọn can thiệp để bám cân bằng',[R`E(t)\longrightarrow0\quad\Longleftrightarrow\quad U=\pi`,R`\frac{S(t)}{S^e(t)}=e^{E(t)}`],R`Sai lệch log về $0$ tương đương tỷ số tỷ giá về $1$; không tự suy ra hiệu mức $S-S^e$ về $0$.`),
    ],
  },
  'chuyen-de-10/section-5':{
    notation:[...solowCore,['k(t)',R`Vốn trên một lao động: $k=K/L$.`],
      ['F(L,K)','Hàm sản xuất tổng, giả sử thuần nhất bậc 1.'],['f(k)',R`Sản lượng trên một lao động: $f(k)=F(1,k)$.`],
      ['S(t)',R`Lượng tiết kiệm dùng cho đầu tư: $S=sQ$.`],['c',R`Tổng tăng lao động và khấu hao: $c=\eta+\delta$.`],
      [R`\overline k`,'Mức vốn bình quân dừng dương.']],
    steps:[
      step('Cân đối vốn tổng',[R`L'=\eta L`,R`Q=F(L,K)=Lf(k)`,R`K'=sQ-\delta K`],'Vốn tăng nhờ phần tiết kiệm tái đầu tư và giảm do khấu hao.'),
      step('Chuyển sang vốn mỗi lao động',[R`k'=\frac{K'}L-\frac KL\frac{L'}L`,R`k'=sf(k)-(\eta+\delta)k`],R`$\delta k$ bù hao mòn; $\eta k$ trang bị vốn cho lao động tăng thêm.`),
      step('Dạng Cobb–Douglas chuẩn',[R`F(L,K)=L^{1-\alpha}K^\alpha`,R`k'+ck=sk^\alpha`],R`Khi đó $f(k)=k^\alpha$, $c=\eta+\delta$.`),
      step('Mức vốn dừng dương',[R`\overline k=\left(\frac sc\right)^{1/(1-\alpha)}`],R`Cho $k'=0$ trên nhánh $k>0$. Nếu $0<k<\overline k$ thì $k$ tăng; nếu $k>\overline k$ thì $k$ giảm.`,true),
      step('Nếu có hệ số sản xuất hằng',[R`F(L,K)=aL^{1-\alpha}K^\alpha`,R`f(k)=ak^\alpha`],R`$a>0$ là hệ số không đổi: thay $s$ bằng $sa$ trong công thức chuẩn. Không nhầm $a$ với công nghệ biến thiên $A(t)$.`),
    ],
  },
  'chuyen-de-10/solow-initial-value':{
    notation:[time,['k(t)','Vốn bình quân đang xét, trên nhánh dương.'],
      [R`t_0,\ k_0`,R`Mốc và dữ kiện ban đầu: $k(t_0)=k_0>0$.`],['s','Tỷ lệ tiết kiệm của sản lượng.'],
      [R`\alpha`,'Số mũ vốn trong hàm sản xuất, nằm giữa 0 và 1.'],['c',R`Hệ số hao hụt vốn bình quân; ở mô hình cơ bản $c=\eta+\delta$.`],
      ['u(t)',R`Biến phụ $u=k^{1-\alpha}$ để đưa phương trình về tuyến tính.`],['u_0',R`Giá trị đầu của biến phụ: $u_0=k_0^{1-\alpha}$.`],
      [R`u_\infty`,R`Mức dừng của biến phụ khi $c>0$: $u_\infty=s/c$.`],
      [R`\mu(t)`,'Nhân tử tích phân để giải phương trình tuyến tính theo biến phụ.'],['C','Hằng số tích phân, được xác định bằng dữ kiện đầu.']],
    steps:[
      step('Phương trình cần giải',[R`k'+ck=sk^\alpha`],'Đọc số mũ của vốn trước khi chọn biến phụ.'),
      step('Đổi biến Bernoulli',[R`u=k^{1-\alpha}`,R`u'=(1-\alpha)k^{-\alpha}k'`,R`u'+(1-\alpha)cu=(1-\alpha)s`],R`$\alpha=1/2$: đặt $u=\sqrt k$. $\alpha=2/3$: đặt $u=\sqrt[3]k$.`),
      step('Giải tuyến tính theo biến phụ',[R`\mu(t)=e^{(1-\alpha)ct}`,R`u(t)=u_\infty+(u_0-u_\infty)e^{-(1-\alpha)c(t-t_0)}`],R`$\mu$ là nhân tử tích phân; nếu viết nghiệm với $C$, thì $C=u_0-u_\infty$.`),
      step('Trả về vốn bình quân',[R`k(t)=[u(t)]^{1/(1-\alpha)}`,R`\overline k=\left(\frac sc\right)^{1/(1-\alpha)}`],R`Giới hạn dương dùng khi $c>0$. Nghiệm $k=0$ xét riêng trước khi chia cho $k^\alpha$.`,true),
      step('Trường hợp không có hao hụt',[R`c=0:\quad u(t)=u_0+(1-\alpha)s(t-t_0)`],R`Vẫn trả về $k=u^{1/(1-\alpha)}$; không dùng công thức có mẫu $c$ và không có mức dừng dương hữu hạn.`),
    ],
  },
  'chuyen-de-10/solow-technology':{
    notation:[...solowCore,['A(t)',R`Chỉ số công nghệ làm tăng lao động hiệu quả; $AL$ là lượng lao động hiệu quả.`],
      [R`\gamma`,R`Tốc độ tăng công nghệ: $A'=\gamma A$.`],['k(t)',R`Vốn trên một đơn vị lao động hiệu quả: $k=K/(AL)$.`],
      [R`\widetilde k(t)`,R`Vốn trên một lao động thông thường: $\widetilde k=K/L=Ak$.`],
      ['f(k)',R`Sản lượng trên một đơn vị lao động hiệu quả: $f(k)=Q/(AL)$.`],
      ['F(AL,K)','Hàm sản xuất tổng theo lao động hiệu quả và vốn; thuần nhất bậc 1.'],
      ['c',R`Tổng hao hụt bình quân hiệu quả: $c=\eta+\delta+\gamma$.`],
      [R`t_0,\ A_0,\ L_0`,'Mốc ban đầu, chỉ số công nghệ và lượng lao động tại mốc đó.'],
      ['u(t)',R`Biến phụ $u=k^{1-\alpha}$ dùng để giải phương trình vốn hiệu quả.`],
      ['k_0',R`Vốn hiệu quả ban đầu: $k(t_0)=k_0>0$.`],
      [R`u_0,\ u_\infty`,R`Giá trị đầu $u_0=k_0^{1-\alpha}$ và mức dừng $u_\infty=s/c$ khi $c>0$.`],
      [R`\overline k`,'Mức vốn dừng trên một đơn vị lao động hiệu quả.']],
    steps:[
      step('Mô hình tổng có công nghệ',[R`Q=F(AL,K)=ALf(k)`,R`K'=sQ-\delta K`],R`Với dạng chuẩn $F(AL,K)=(AL)^{1-\alpha}K^\alpha$, có $f(k)=k^\alpha$.`),
      step('Phương trình vốn hiệu quả',[R`k'=sf(k)-(\eta+\delta+\gamma)k`,R`k'+ck=sk^\alpha`],R`Tốc độ tăng của mẫu $AL$ gồm cả $\eta$ và $\gamma$, nên phải cộng thêm $\gamma$ vào $c$.`),
      step('Đổi biến để giải',[R`u=k^{1-\alpha}`,R`u'+(1-\alpha)cu=(1-\alpha)s`],R`Dùng cùng cách giải Bernoulli, với hệ số mới $c=\eta+\delta+\gamma$.`),
      step('Nghiệm có điều kiện đầu',[R`u(t)=u_\infty+(u_0-u_\infty)e^{-(1-\alpha)c(t-t_0)}`,R`k(t)=[u(t)]^{1/(1-\alpha)}`],R`Thay $u_0=k_0^{1-\alpha}$ và $u_\infty=s/c$, trên nhánh $u>0$.`,true),
      step('Mức vốn dừng hiệu quả',[R`\overline k=\left(\frac sc\right)^{1/(1-\alpha)}`],R`Mức dừng này thuộc $K/(AL)$; không phải mức dừng của $K/L$.`),
      step('Khôi phục công nghệ và lao động',[R`A(t)=A_0e^{\gamma(t-t_0)}`,R`L(t)=L_0e^{\eta(t-t_0)}`],'Các giá trị đầu ứng với cùng một mốc thời gian.'),
      step('Đổi sang đại lượng đề hỏi',[R`\widetilde k=Ak`,R`K=ALk`,R`\frac QL=Af(k)`],R`Tại mức dừng dương của $k$, vốn và sản lượng mỗi lao động tăng với tốc độ $\gamma$; tổng vốn và sản lượng tăng với tốc độ $\eta+\gamma$.`),
    ],
  },
  'chuyen-de-10/solow-technology-example':{
    description:'Ví dụ trong bài giảng: đọc dữ kiện, lập phương trình vốn hiệu quả, giải điều kiện đầu rồi đổi về vốn mỗi lao động.',
    notation:[time,['K(t)','Tổng vốn của nền kinh tế.'],['L(t)','Lượng lao động.'],['Q(t)','Tổng sản lượng.'],
      ['A(t)',R`Chỉ số công nghệ, với $A(0)=1$.`],['k(t)',R`Vốn hiệu quả $k=K/(AL)$, với $k(0)=1$.`],
      [R`\widetilde k(t)`,R`Vốn mỗi lao động: $\widetilde k=K/L$.`],
      [R`\eta`,R`$0{,}1$: tốc độ tăng lao động.`],[R`\gamma`,R`$0{,}15$: tốc độ tăng công nghệ.`],
      ['s',R`$0{,}6$: tỷ lệ tiết kiệm, tương ứng $60\%$ sản lượng.`],
      [R`\delta`,R`$0{,}05$: tỷ lệ khấu hao vốn, tương ứng $5\%$.`],
      [R`\alpha`,R`$2/3$: số mũ của vốn trong $Q=(AL)^{1/3}K^{2/3}$.`],
      ['c',R`$0{,}3$: tổng $\eta+\gamma+\delta$.`],['u(t)',R`Biến phụ $u=k^{1/3}$; $C$ là hằng số tích phân.`]],
    steps:[
      step('Lập phương trình vốn hiệu quả',[R`k'+0{,}3k=0{,}6k^{2/3}`],R`Cộng $c=0{,}1+0{,}15+0{,}05=0{,}3$ trước khi thay vào mô hình.`),
      step('Đổi sang phương trình tuyến tính',[R`u=k^{1/3}`,R`u'+0{,}1u=0{,}2`],R`Vì $k^{-2/3}k'=3u'$, phương trình sau khi chia là $3u'+0{,}3u=0{,}6$.`),
      step('Dùng dữ kiện ban đầu',[R`u(t)=2+Ce^{-0{,}1t}`,R`u(0)=1\quad\Longrightarrow\quad C=-1`],R`Dữ kiện $k(0)=1$ cho $u(0)=\sqrt[3]1=1$.`),
      step('Nghiệm vốn hiệu quả và mức dừng',[R`k(t)=(2-e^{-0{,}1t})^3`,R`\overline k=8`],R`Với $t\ge0$, vốn hiệu quả tăng từ $1$ về $8$.`,true),
      step('Vốn trên mỗi lao động',[R`A(t)=e^{0{,}15t}`,R`\widetilde k(t)=e^{0{,}15t}(2-e^{-0{,}1t})^3`],R`Nhân nghiệm $k$ với $A$. Mức dừng $8$ thuộc $K/(AL)$; không phải mức dừng của $K/L$.`,true),
    ],
    conditions:R`Xét $t\ge0$, công nghệ tăng lao động hiệu quả $Q=F(AL,K)$; mọi tốc độ tính theo cùng một đơn vị thời gian.`,
  },
  'chuyen-de-10/linear-fund':{
    notation:[time,['F(t)','Số dư quỹ tại thời điểm đang xét.'],[R`t_0,\ F_0`,R`Mốc và số dư ban đầu: $F(t_0)=F_0$.`],
      ['r','Lãi suất liên tục trên một đơn vị thời gian; là hằng số.'],['a(t)','Dòng tiền trên một đơn vị thời gian: dương khi gửi thêm, âm khi rút ra.'],
      ['a','Giá trị không đổi của dòng tiền khi gửi hoặc rút đều liên tục.'],['u','Biến thời gian phụ trong tích phân xác định.']],
    steps:[
      step('Cân đối số dư',[R`F'=rF+a(t)`],'Tốc độ thay đổi bằng tiền lãi cộng dòng tiền ròng.'),
      step('Nghiệm cho dòng tiền bất kỳ',[R`F(t)=e^{r(t-t_0)}\left[F_0+\int_{t_0}^{t}e^{-r(u-t_0)}a(u)\,du\right]`],'Cùng một đơn vị cho lãi suất, dòng tiền và thời gian.',true),
      step('Dòng tiền đều, có lãi suất',[R`F(t)=F_0e^{r(t-t_0)}+\frac ar\left(e^{r(t-t_0)}-1\right)`],R`Dùng khi $a$ không đổi và $r\ne0$.`),
      step('Dòng tiền đều, không có lãi',[R`F(t)=F_0+a(t-t_0)`],R`Dùng khi $r=0$. Dòng tiền liên tục khác gửi một khoản vào cuối mỗi kỳ.`),
    ],
  },
};

export function modelSheetText(model) {
  return ['### Ký hiệu trong mô hình',...model.notation.map(([symbol,meaning])=>`- $${symbol}$: ${meaning}`),
    ...model.steps.flatMap(item=>[`### ${item.title}`,...item.formulas.map(formula=>`$$${formula}$$`),item.note||''])].join('\n\n');
}
export function applyModelSheet(section,topicId) {
  const model=studyModelSheets[`${topicId}/${section.id}`];
  if(!model)return section;
  return {...section,model,definition:modelSheetText(model),
    ...(model.description?{description:model.description}:{}),...(model.conditions?{conditions:model.conditions}:{})};
}
