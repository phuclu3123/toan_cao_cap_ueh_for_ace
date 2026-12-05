// Chapter 7 (updated lecture), pp. 38–48. Follow the lecture's normalized
// Cobb–Douglas examples. A(t) denotes labour-augmenting technology only.
const R = String.raw;
const source = 'Chương 7 - Phương trình vi phân (cập nhật).pdf';
const example = (question, steps, casioTip) => ({ question, steps, casioTip });
const common = {
  conditions: R`$F$ thuần nhất bậc $1$, $L>0$, $0<s<1$, $0<\alpha<1$, $\eta,\delta\ge0$. Xét $k(t_0)=k_0>0$, $t\ge t_0$. Công thức có mẫu $c$ dùng khi $c>0$; nếu $c=0$ phải giải riêng.`,
  references: [`${source} · trang 38–48 · mô hình Solow cấp một`],
  recall: { front: 'Vốn bình quân lao động và vốn bình quân lao động hiệu quả khác nhau thế nào?', back: R`Không có công nghệ: $k=K/L$. Có công nghệ tăng lao động hiệu quả: $k=K/(AL)$; vốn trên một lao động khi đó là $\widetilde k=K/L=Ak$.` },
  trap: { title: 'Đọc nhầm đại lượng vốn đang xét', wrong: R`Cứ thấy Solow là đặt $k=K/L$ và $c=\eta+\delta$.`, right: R`Nếu $Q=F(AL,K)$, phải đặt $k=K/(AL)$ và $c=\eta+\delta+\gamma$.`, explanation: 'Đạo hàm mẫu AL mang cả tốc độ công nghệ lẫn tốc độ lao động.' },
};

export const solowSections = [{
  ...common, id: 'section-5', title: 'Solow: từ vốn tổng đến vốn bình quân',
  recall: { front: 'Mức vốn dừng dương trong Solow cơ bản được xác định thế nào?', back: R`Cho $k'=0$: $sf(k)=(\eta+\delta)k$. Với $f(k)=k^\alpha$, mức dừng dương là $\overline k=[s/(\eta+\delta)]^{1/(1-\alpha)}$ khi $\eta+\delta>0$.` },
  recognition: 'Đề cho hàm sản xuất, lao động, tỷ lệ tiết kiệm và khấu hao; cần lập phương trình cho vốn trên một lao động hoặc tìm mức vốn dừng.',
  definition: R`| Ký hiệu | Đại lượng |
|---|---|
| $L(t),K(t),Q(t)$ | Lao động, tổng vốn, tổng sản lượng |
| $s,\delta$ | Tỷ lệ tiết kiệm và tỷ lệ khấu hao vốn |
| $\eta$ | Tốc độ tăng lao động: $L'=\eta L$ (cũng thường ký hiệu $n$) |
| $k=K/L$ | Vốn trên một lao động |
| $f(k)=F(1,k)$ | Sản lượng trên một lao động, với $F$ thuần nhất bậc $1$ |

$$Q=F(L,K)=Lf(k),\qquad S=sQ,\qquad K'=sQ-\delta K.$$
$$k'=\frac{K'}L-\frac KL\frac{L'}L=sf(k)-(\eta+\delta)k.$$
Theo dạng Cobb–Douglas dùng ở trang 40: $F(L,K)=L^{1-\alpha}K^\alpha$, nên $f(k)=k^\alpha$. Đặt $c=\eta+\delta$:
$$\boxed{k'=sk^\alpha-ck},\qquad \boxed{\overline k=\left(\frac{s}{c}\right)^{1/(1-\alpha)}}\quad(c>0).$$

| So sánh dòng vốn | Dấu của $k'$ | Chiều chuyển động |
|---|---|---|
| $sf(k)>ck$ | $k'>0$ | Vốn bình quân tăng |
| $sf(k)=ck$ | $k'=0$ | Mức vốn dừng |
| $sf(k)<ck$ | $k'<0$ | Vốn bình quân giảm |`,
  content: R`### Lập phương trình theo đúng dòng vốn
1. Dùng tính thuần nhất bậc $1$: $F(L,K)=LF(1,K/L)=Lf(k)$.
2. Viết $L'=\eta L$, $K'=sLf(k)-\delta K$.
3. Lấy đạo hàm thương $k=K/L$, rồi thay hai phương trình trên.
4. Gom được $k'=sf(k)-(\eta+\delta)k$.

### Đọc mức dừng
$sf(k)$ là đầu tư bình quân; $\delta k$ bù khấu hao và $\eta k$ trang bị cho lao động tăng thêm. Khi $c>0$ và $0<\alpha<1$, $0<k<\overline k$ thì $k$ tăng, còn $k>\overline k$ thì $k$ giảm. $k$ đứng yên không có nghĩa $K$ đứng yên: $K=kL$ vẫn tăng cùng lao động. Xét $k=0$ riêng trước khi chia cho $k^\alpha$.

### Nếu đề cho thêm hệ số sản xuất hằng
Trang 38 nêu dạng tổng quát $F(L,K)=aL^{1-\alpha}K^\alpha$, $a>0$. Khi đó $f(k)=ak^\alpha$: thay $s$ bằng $sa$ trong các công thức Cobb–Douglas. Hệ số hằng $a$ khác công nghệ biến thiên $A(t)$ ở phần sau.`,
  workedExample: example(R`Cho $F(L,K)=L^{1/2}K^{1/2}$, $\eta=\delta=0{,}1$, $s=0{,}4$. Lập phương trình và tìm mức dừng dương.`, [R`$f(k)=k^{1/2}$ và $c=\eta+\delta=0{,}2$.`, R`$k'+0{,}2k=0{,}4\sqrt{k}$.`, R`$0{,}4\sqrt{k}=0{,}2k$ trên nhánh dương cho $\sqrt{k}=2$, nên $\overline k=4$.`], 'Cộng tăng lao động và khấu hao trước khi thay vào phương trình.'),
}, {
  ...common, id: 'solow-initial-value', title: 'Solow: đổi biến Bernoulli và điều kiện đầu',
  recall: { front: R`Đặt biến gì để tuyến tính hóa $k'+ck=sk^\alpha$?`, back: R`Trên nhánh $k>0$, đặt $u=k^{1-\alpha}$. Khi đó $u'+(1-\alpha)cu=(1-\alpha)s$. Điều kiện đầu đổi thành $u(t_0)=k_0^{1-\alpha}$.` },
  recognition: 'Đề yêu cầu nghiệm k(t), giới hạn dài hạn hoặc dùng dữ kiện đầu để tìm hằng số. Đọc số mũ của vốn để chọn biến phụ.',
  definition: R`Với $k'+ck=sk^\alpha$, $c=\eta+\delta$, đặt $u=k^{1-\alpha}$ trên nhánh $k>0$:
$$u'=(1-\alpha)k^{-\alpha}k',\qquad \boxed{u'+(1-\alpha)cu=(1-\alpha)s}.$$
Nhân tử tích phân: $\mu(t)=e^{(1-\alpha)ct}$. Khi $c>0$:
$$u(t)=\frac{s}{c}+Ce^{-(1-\alpha)c(t-t_0)},\qquad C=k_0^{1-\alpha}-\frac{s}{c}.$$
$$\boxed{k(t)=\left[\frac{s}{c}+\left(k_0^{1-\alpha}-\frac{s}{c}\right)e^{-(1-\alpha)c(t-t_0)}\right]^{1/(1-\alpha)}}.$$
$$\lim_{t\to\infty}k(t)=\overline k=\left(\frac{s}{c}\right)^{1/(1-\alpha)}.$$

| Số mũ vốn $\alpha$ | Biến phụ | Trả về vốn |
|---|---|---|
| $1/2$ | $u=\sqrt{k}$ | $k=u^2$ |
| $2/3$ | $u=\sqrt[3]{k}$ | $k=u^3$ |
| $\alpha\in(0,1)$ | $u=k^{1-\alpha}$ | $k=u^{1/(1-\alpha)}$ |

Nếu $c=0$: $u(t)=k_0^{1-\alpha}+(1-\alpha)s(t-t_0)$, rồi trả về $k=u^{1/(1-\alpha)}$. Khi đó không có mức dừng dương hữu hạn.`,
  content: R`### Quy trình giải
1. Chia phương trình cho $k^\alpha$ trên nhánh $k>0$.
2. Đặt $u=k^{1-\alpha}$; thay $k^{-\alpha}k'=u'/(1-\alpha)$.
3. Giải tuyến tính theo $u$ bằng nhân tử tích phân.
4. Dùng $u(t_0)=k_0^{1-\alpha}$ tìm $C$, rồi trả về $k$.
5. Kiểm tra điều kiện đầu, dấu nhánh và giới hạn dài hạn.

### Hai mẫu trong tài liệu
| Dữ kiện | Phương trình tuyến tính | Nghiệm vốn, mốc $t_0=0$ | Mức dừng |
|---|---|---|---|
| $\alpha=1/2$, $s=0{,}4$, $\eta=\delta=0{,}1$ | $u'+0{,}1u=0{,}2$ | $k=(2+Ce^{-0{,}1t})^2$ | $4$ |
| $\alpha=2/3$, $s=0{,}3$, $\eta=\delta=0{,}15$ | $u'+0{,}1u=0{,}1$ | $k=(1+Ce^{-0{,}1t})^3$ | $1$ |

Các công thức dùng trên khoảng $u>0$. Không bỏ hệ số $1-\alpha$; nghiệm $k=0$ xét riêng trong phương trình gốc.`,
  workedExample: example(R`Theo trang 43–44: $F(L,K)=L^{1/3}K^{2/3}$, $\eta=\delta=0{,}15$, $s=0{,}3$. Giải phương trình của $k$ và tìm mức dừng.`, [R`$f(k)=k^{2/3}$, $c=0{,}3$, nên $k'+0{,}3k=0{,}3k^{2/3}$.`, R`Đặt $u=k^{1/3}$: $3u'+0{,}3u=0{,}3$, hay $u'+0{,}1u=0{,}1$.`, R`Nhân $e^{0{,}1t}$: $(ue^{0{,}1t})'=0{,}1e^{0{,}1t}$, nên $u=1+Ce^{-0{,}1t}$.`, R`$k(t)=(1+Ce^{-0{,}1t})^3$ trên nhánh $u>0$; khi $t\to\infty$, $k\to1$.`], 'Giữ C vì ví dụ này không cho điều kiện đầu. Nếu đề bổ sung k(0)=k₀>0 thì C=k₀^(1/3)−1.'),
}, {
  ...common, id: 'solow-technology', title: 'Solow có công nghệ: vốn trên lao động hiệu quả',
  conditions: R`$A,L>0$, $A'=\gamma A$, $L'=\eta L$, $Q=F(AL,K)$ với $F$ thuần nhất bậc $1$. $0<s<1$, $0<\alpha<1$, $\eta,\delta,\gamma\ge0$; xét $k_0>0$, $t\ge t_0$. Công thức chia cho $c=\eta+\delta+\gamma$ dùng khi $c>0$.`,
  recognition: 'Đề có A(t), lao động hiệu quả AL hoặc yêu cầu phân biệt K/L với K/(AL). Đây vẫn là phương trình vi phân cấp một.',
  definition: R`Theo tài liệu, công nghệ làm tăng lao động hiệu quả:
$$A'=\gamma A,\quad L'=\eta L,\quad Q=F(AL,K),\quad K'=sQ-\delta K.$$
$$k=\frac{K}{AL},\quad f(k)=F(1,k),\quad Q=ALf(k),\quad \frac{(AL)'}{AL}=\gamma+\eta.$$
$$k'=\frac{K'}{AL}-k\left(\frac{A'}A+\frac{L'}L\right)=sf(k)-(\delta+\eta+\gamma)k.$$

| Mô hình | Vốn đang xét | Hệ số $c$ |
|---|---|---|
| Không có công nghệ tăng theo thời gian | $k=K/L$ | $\eta+\delta$ |
| Có lao động hiệu quả $AL$ | $k=K/(AL)$ | $\eta+\delta+\gamma$ |

Theo dạng chuẩn ở trang 45, $F(AL,K)=(AL)^{1-\alpha}K^\alpha$, nên $f(k)=k^\alpha$. Đặt $c=\eta+\delta+\gamma$:
$$k'+ck=sk^\alpha,\quad u=k^{1-\alpha},\quad \overline k=\left(\frac{s}{c}\right)^{1/(1-\alpha)}.$$
$$\boxed{k(t)=\left[\frac{s}{c}+\left(k_0^{1-\alpha}-\frac{s}{c}\right)e^{-(1-\alpha)c(t-t_0)}\right]^{1/(1-\alpha)}}.$$
Đây là nghiệm Bernoulli với hệ số mới $c=\eta+\delta+\gamma$, trên nhánh vốn hiệu quả dương.

$$A(t)=A_0e^{\gamma(t-t_0)},\quad L(t)=L_0e^{\eta(t-t_0)}.$$
$$\boxed{\widetilde k=\frac KL=Ak},\qquad K=ALk,\qquad \frac QL=Af(k),\qquad Q=ALf(k).$$
Ở trạng thái dừng dương của $k$, vốn và sản lượng trên mỗi lao động tăng với tốc độ $\gamma$; tổng vốn và tổng sản lượng tăng với tốc độ $\eta+\gamma$.`,
  content: R`### Đọc đề trước khi chọn hệ số
1. Đọc cả hàm sản xuất lẫn đại lượng vốn. Mô hình cơ bản $Q=F(L,K)$, $k=K/L$ cho $c=\eta+\delta$.
2. Mô hình công nghệ $Q=F(AL,K)$, $k=K/(AL)$ và $A'=\gamma A$ cho $c=\eta+\delta+\gamma$.
3. Tính $f(k)$ bằng tính thuần nhất, rồi giải phương trình Bernoulli.
4. Muốn vốn trên một lao động, nhân nghiệm $k$ với $A(t)$; muốn tổng vốn, nhân tiếp với $L(t)$.

### Ý nghĩa mức dừng
$\overline k$ là vốn dừng trên **một đơn vị lao động hiệu quả**. Không suy ra $K/L$ đứng yên khi $A$ còn tăng. Với $f(k)=k^\alpha$ và $c>0$, tăng $s$ làm tăng $\overline k$; tăng $\delta,\eta,\gamma$ làm giảm $\overline k$ khi giữ các hệ số khác cố định. Điều này nói về đại lượng bình quân hiệu quả, không kết luận công nghệ làm giảm sản lượng trên mỗi người.

### Nếu vẫn dùng vốn trên một lao động khi có công nghệ
Với cùng mô hình $Q=F(AL,K)$, đặt $\widetilde k=K/L=Ak$. Khi đó
$$\widetilde k'=sA(t)f\!\left(\frac{\widetilde k}{A(t)}\right)-(\eta+\delta)\widetilde k.$$
Không được viết ngay $\widetilde k'=sf(\widetilde k)-(\eta+\delta)\widetilde k$: phần sản xuất còn phụ thuộc $A(t)$. Công thức trong PDF được đơn giản hóa nhờ dùng $k=K/(AL)$.`,
  workedExample: example(R`Đề có $A'=0{,}15A$, $L'=0{,}1L$, khấu hao $5\%$. Cần dùng hệ số nào?`, [R`$\gamma=0{,}15$, $\eta=0{,}1$, $\delta=0{,}05$.`, R`Với $k=K/(AL)$: $c=0{,}15+0{,}1+0{,}05=0{,}3$.`, R`Với $\widetilde k=K/L$, ta có $\widetilde k=Ak$; không đồng nhất hai đại lượng.`], 'Trang 46 có một dòng nhầm ký hiệu γ cho tỷ lệ khấu hao 5%; đọc theo định nghĩa δ là khấu hao, γ là tăng công nghệ.'),
}, {
  ...common, id: 'solow-technology-example', scene: 'solow', title: 'Solow có công nghệ: mẫu bài đầy đủ',
  conditions: R`Dữ kiện của bài ở trang 46–48: $k=K/(AL)$, $\eta=0{,}1$, $\gamma=0{,}15$, $\delta=0{,}05$, $s=0{,}6$, $\alpha=2/3$, $k(0)=A(0)=1$. Xét $t\ge0$.`,
  recall: { front: R`Với $k'+0{,}3k=0{,}6k^{2/3}$, $k(0)=1$, nghiệm và mức dừng là gì?`, back: R`$u=\sqrt[3]{k}$ cho $u'+0{,}1u=0{,}2$. Do $u(0)=1$, suy ra $k(t)=(2-e^{-0{,}1t})^3$ và $\overline k=8$.` },
  recognition: 'Mẫu từ trang 46–48: lập phương trình, tìm nghiệm có điều kiện đầu, mức vốn dài hạn và vốn trên một lao động.',
  definition: R`Cho $F(L,K)=L^{1/3}K^{2/3}$; có công nghệ thì $Q=F(AL,K)$. Dữ kiện:
$$\eta=0{,}1,\quad\gamma=0{,}15,\quad s=0{,}6,\quad\delta=0{,}05,\quad k(0)=1,\quad A(0)=1.$$
$$\alpha=\frac23,\quad c=0{,}3,\quad k'+0{,}3k=0{,}6k^{2/3}.$$
$$u=k^{1/3}\quad\Longrightarrow\quad u'+0{,}1u=0{,}2\quad\Longrightarrow\quad u=2+Ce^{-0{,}1t}.$$
$$u(0)=1\Rightarrow C=-1,\qquad \boxed{k(t)=(2-e^{-0{,}1t})^3},\qquad \boxed{\overline k=8}.$$
$$A(t)=e^{0{,}15t},\qquad \boxed{\widetilde k(t)=\frac{K}{L}=e^{0{,}15t}(2-e^{-0{,}1t})^3}.$$
Với $t\ge0$, $k$ tăng từ $1$ về $8$; $A$ và $k$ đều dương, tăng nên $\widetilde k=Ak$ cũng tăng. Mức dừng $8$ thuộc $K/(AL)$, không thuộc $K/L$.`,
  content: R`### Trình tự làm bài
1. Nhận $\alpha=2/3$ từ số mũ của vốn, đổi $60\%=0{,}6$, $5\%=0{,}05$.
2. Cộng $c=\eta+\gamma+\delta=0{,}3$.
3. Chia phương trình cho $k^{2/3}$; đặt $u=\sqrt[3]{k}$ nên $k^{-2/3}k'=3u'$.
4. Giải $u'+0{,}1u=0{,}2$, áp dụng điều kiện đầu, rồi lập phương trở lại.
5. Tính giới hạn $k\to8$, giải $A'=0{,}15A$ và nhân $A$ để có vốn trên mỗi lao động.

### Kiểm tra nhanh
Đặt $u=2-e^{-0{,}1t}$: $u'=0{,}1e^{-0{,}1t}$, nên
$$k'=3u^2u'=0{,}3u^2e^{-0{,}1t}=0{,}6u^2-0{,}3u^3=0{,}6k^{2/3}-0{,}3k.$$
Đồng thời $k(0)=1$. Hai phép kiểm tra xác nhận đúng phương trình và đúng điều kiện đầu.`,
  workedExample: example('Tóm tắt ba câu hỏi của bài Solow có công nghệ trong tài liệu.', [R`Nghiệm vốn hiệu quả: $k(t)=(2-e^{-0{,}1t})^3$.`, R`Mức vốn dừng: $\overline k=(0{,}6/0{,}3)^3=8$.`, R`Vốn mỗi lao động: $\widetilde k=e^{0{,}15t}(2-e^{-0{,}1t})^3$, tăng với $t\ge0$.`], 'Tính mức dừng trực tiếp từ k′=0 để đối chiếu giới hạn của nghiệm.'),
}];

// Keep existing question IDs and correct-option positions for saved attempts.
export const solowQuizUpdates = {
  'chuyen-de-10-check-7': {
    question: R`Theo ví dụ Solow cơ bản: $F(L,K)=L^{1/2}K^{1/2}$, $\eta=\delta=0{,}1$, $s=0{,}4$. Mức vốn dừng dương là gì?`,
    options: [R`$\overline k=8$`, R`$\overline k=16$`, R`$\overline k=4$`, R`$\overline k=40$`],
    correctIndex: 2,
    explanation: R`$c=\eta+\delta=0{,}2$, nên $k'=0{,}4\sqrt{k}-0{,}2k$. Với $k>0$, $k'=0$ cho $\sqrt{k}=2$, suy ra $\overline k=4$.`,
  },
  'chuyen-de-10-completion-5': {
    question: R`Với mô hình $k'+ck=sk^\alpha$, $s,c>0$, $\alpha=2/3$, trên nhánh $k>0$ cần đặt biến nào để có phương trình tuyến tính?`,
    options: [R`$u=k^2$`, R`$u=\sqrt{k}$`, R`$u=k^{1/3}$`, R`$u=k^{2/3}$`],
    correctIndex: 2,
    explanation: R`Đặt $u=k^{1-\alpha}=k^{1/3}$, ta được $u'+(c/3)u=s/3$. Sau khi giải, trả về $k=u^3$ trên nhánh dương.`,
  },
};

export function applySolowUpdate(topic) {
  if (topic.id !== 'chuyen-de-10') return topic;
  const ids = new Set(solowSections.map(section => section.id));
  const sections = topic.lesson.sections.filter(section => !ids.has(section.id));
  const index = topic.lesson.sections.findIndex(section => section.id === 'section-5');
  sections.splice(index < 0 ? sections.length : index, 0, ...solowSections);
  return { ...topic, references: [...new Set([...topic.references, common.references[0]])],
    quiz: topic.quiz.map(question => ({ ...question, ...solowQuizUpdates[question.id] })),
    lesson: { ...topic.lesson, sections } };
}
