const R = String.raw;
export const differentialEquationsDepth = {
  10: {
    'section-1': {
      gap: 'Thiếu tiêu chí chọn kỹ thuật, công thức từng phần có cận và miền của bảng nguyên hàm.',
      content: R`### Chọn kỹ thuật từ cấu trúc biểu thức
Nếu thấy một hàm hợp đi cùng đạo hàm của phần trong, thử đổi biến để đưa về bảng nguyên hàm. Nếu thấy tích của hai loại hàm mà đạo hàm một nhân tử đơn giản dần, thử từng phần. Với phân thức hữu tỷ, chia đa thức trước nếu bậc tử không thấp hơn bậc mẫu, rồi mới phân tích thành các phân thức đơn giản khi phù hợp.

Với tích phân xác định, từng phần có dạng
$$\int_a^b u(x)v'(x)dx=[u(x)v(x)]_a^b-\int_a^b v(x)u'(x)dx.$$
Không thêm hằng số $C$ vào giá trị tích phân xác định. Nếu đổi biến $u=g(x)$, cận mới là $g(a),g(b)$; thứ tự cận mới tự mang dấu của phép đổi biến, không tự sắp lại từ nhỏ đến lớn mà bỏ dấu.

### Khoảng xác định là một phần của công thức
Với lũy thừa thực bất kỳ, bảng $\int x^n dx$ dùng trên miền thực thích hợp, thường chọn $x>0$; trường hợp $n=-1$ phải tách sang logarit. Các hằng số nguyên hàm có thể khác nhau trên hai khoảng bị ngăn bởi điểm kỳ dị. Nếu hàm không xác định bên trong $[a,b]$, không áp máy móc $F(b)-F(a)$ xuyên qua điểm ấy như một tích phân thông thường; phải kiểm tra bài toán tích phân suy rộng riêng.`,
    },
    'ode-model': {
      gap: 'Thiếu tiêu chí nhận dạng loại phương trình, cách kiểm nghiệm và vai trò độc lập của điều kiện đầu.',
      content: R`### Nhận dạng trước khi giải
Sau khi ghi miền hệ số, xem có thể viết thành $y'=g(x)h(y)$ để tách biến, hay $y'+p(x)y=q(x)$ để dùng nhân tử tích phân. Một phương trình có thể thuộc cả hai loại; chọn cách ngắn hơn nhưng vẫn giữ nghiệm bị chia. Không phải phương trình cấp một nào cũng thuộc hai dạng này.

Cấp phương trình do đạo hàm cao nhất quyết định, không do số mũ của $y$. Vì vậy $y'=y^2$ là cấp một nhưng phi tuyến; $y''+y=0$ là cấp hai dù các hạng đều tuyến tính.

### Ba phép kiểm tra độc lập
Một đáp số cần: công thức hàm có nghĩa trên một khoảng chứa điểm đầu; đạo hàm của nó thỏa phương trình gốc tại **mọi điểm** trên khoảng; giá trị tại $x_0$ bằng $y_0$. Thỏa một hoặc hai yêu cầu không đủ thay cho yêu cầu còn lại.

Hằng số tích phân phản ánh quyền chọn một nghiệm trong họ; điều kiện đầu thường ấn định nó sau khi giải. Tuy nhiên, tồn tại và duy nhất là các tính chất cần giả thiết. Đặc biệt, một phép chia loại mất trạng thái đầu hoặc một phương trình không Lipschitz theo $y$ có thể làm cách giải thông thường bỏ sót nhánh.`,
    },
    'section-2': {
      gap: 'Thiếu quy trình tách biến đầy đủ và phân biệt đẳng thức nghiệm ẩn với việc chọn khoảng nghiệm.',
      content: R`### Quy trình tách biến có kiểm soát
1. Ghi miền phương trình gốc và thử các nghiệm hằng $h(c)=0$ tại những mức hợp lệ.
2. Trên một khoảng mà $h(y)\ne0$, chuyển toàn bộ phần chứa $y$ cùng $dy$ sang một vế, phần chứa $x$ cùng $dx$ sang vế kia.
3. Tích phân hai vế, chỉ cần một hằng số tổng hợp $C$.
4. Thế điều kiện đầu vào quan hệ tích phân để xác định $C$; nếu có nhiều nhánh, dùng dấu và miền để chọn.
5. Tìm khoảng chứa điểm đầu mà nghiệm và phương trình gốc có nghĩa, rồi kiểm tra ngược bằng đạo hàm.

Nếu $H'(y)=1/h(y)\ne0$, quan hệ $H(y)=G(x)+C$ cho một nhánh hiện cục bộ theo định lý hàm ẩn. Không bắt buộc giải tường minh nếu biểu thức ngược quá phức tạp; có thể trình bày nghiệm ẩn và khoảng hợp lệ.

Không tự nối hai nghiệm ở một điểm chỉ vì giá trị trùng nhau: hàm ghép còn phải khả vi và thỏa phương trình ở điểm nối. Với phương trình có tính duy nhất, một nghiệm không cân bằng không thể tùy ý chạm rồi rời cùng nghiệm cân bằng tại thời gian hữu hạn trong vùng duy nhất.`,
    },
    'section-3': {
      gap: 'Thiếu kiểm tra dạng tuyến tính, dấu nhân tử và cấu trúc nghiệm riêng cộng nghiệm thuần nhất.',
      content: R`### Dấu của hệ số được lấy từ dạng chuẩn
Nếu phương trình ban đầu là $y'-a(x)y=b(x)$ thì $p=-a$, không phải $a$. Chọn $P$ là một nguyên hàm của $p$, đặt $\mu=e^P$, rồi kiểm tra trực tiếp $\mu'=p\mu$. Phép kiểm tra ngắn này tránh dùng nhầm dấu khi tích phân hệ số âm hoặc chứa logarit.

### Cấu trúc nghiệm tuyến tính
Nếu $y_p$ là một nghiệm riêng của phương trình không thuần nhất và $y_h$ giải $y_h'+py_h=0$, thì $y=y_p+y_h$ vẫn thỏa phương trình. Ngược lại, hiệu hai nghiệm của cùng phương trình giải phần thuần nhất. Vì thế toàn bộ nghiệm có cấu trúc
$$y=y_p+Ce^{-P(x)}.$$
Đây là nguyên lý tương tự nghiệm riêng cộng nghiệm thuần nhất của hệ tuyến tính; tổng hai nghiệm không thuần nhất tùy ý không còn cho cùng vế phải.

Nếu hệ số của $y'$ ban đầu bằng $0$ tại một điểm, công thức chuẩn hóa chỉ giải trên các khoảng đã loại điểm ấy. Muốn có nghiệm đi qua điểm kỳ dị phải xét phương trình gốc riêng, không kéo dài công thức một cách tự động qua phép chia không hợp lệ.`,
    },
    'ode-parts': {
      gap: 'Thiếu công thức truy hồi tổng quát và trường hợp hệ số mũ bằng 0.',
      content: R`### Một công thức từng phần dùng lại được
Với đa thức $P$ và $a\ne0$, đặt $u=P(x)$, $dv=e^{ax}dx$:
$$\int P(x)e^{ax}dx=\frac{P(x)e^{ax}}a-\frac1a\int P'(x)e^{ax}dx.$$
Mỗi lần lặp giảm bậc đa thức một đơn vị. Nếu $P$ có bậc $m$, quá trình dừng sau hữu hạn bước. Mỗi lần tích phân hàm mũ lại xuất hiện thêm hệ số $1/a$, nên phải giữ cả dấu và lũy thừa của $a$.

Nếu $a=0$, hàm mũ bằng $1$, tích phân trở thành nguyên hàm đa thức; không thế $a=0$ vào công thức đang có mẫu $a$. Nếu nhân tử tích phân và vế phải làm các số mũ triệt tiêu, nên rút gọn trước để tránh thực hiện từng phần không cần thiết.

### Không để hằng số làm sai cấu trúc nghiệm
Hằng số trong $\int\mu q$ nằm **trong ngoặc trước khi chia cho $\mu$**, nên đóng góp vào $y$ dưới dạng $C/\mu$, không phải luôn là cộng một hằng số sau cùng. Kiểm tra đạo hàm của cả $y$, nhất là hạng thuần nhất này, rồi đối chiếu điều kiện đầu.`,
    },
    'section-4': {
      gap: 'Thiếu phân biệt tốc độ liên tục với tỷ lệ tăng rời rạc và cách đổi mốc thời gian.',
      content: R`### Mốc thời gian không nhất thiết là 0
Với $N(t_0)=N_0$, nghiệm là
$$N(t)=N_0e^{k(t-t_0)}.$$
Đổi mốc chỉ thay phần $t-t_0$, không thay bản chất hệ số tăng trưởng. Khoảng thời gian giữa hai quan sát phải cùng đơn vị với $k$; nếu đổi từ năm sang tháng, hệ số tương ứng được chia cho $12$.

### Tỷ lệ tăng liên tục khác phần trăm tăng sau một kỳ
Trong một khoảng dài $T$, tỷ lệ tăng thực là $N(t+T)/N(t)-1=e^{kT}-1$. Nếu biết tỷ lệ tăng hữu hạn $g>-1$ trong thời gian $T>0$, hệ số liên tục là
$$k=\frac{\ln(1+g)}T.$$
Chỉ khi $|kT|$ nhỏ mới có $e^{kT}-1\approx kT$. Nói “tăng gấp đôi sau $T$” cho $k=\ln2/T$, không phải $1/T$.

Với $N_0>0$, nghiệm giữ dương trên mọi thời gian hữu hạn; suy giảm mũ với $k<0$ tiến về $0$ nhưng không chạm $0$ hữu hạn. Nếu $N_0=0$, nghiệm bằng $0$ phải được nhận ra trước phép chia cho $N$.`,
    },
    'section-5': {
      gap: 'Thiếu diễn giải cân bằng bình quân/tổng và tác động tham số trong đúng mô hình.',
      content: R`### Phân biệt trạng thái dừng bình quân và tăng trưởng tổng
Tại $k=k^*$, sản lượng trên lao động $y^*=A(k^*)^\alpha$ cố định. Nếu $L'=nL$, tổng vốn $K=k^*L$ và tổng sản lượng $Y=y^*L$ vẫn tăng với tốc độ $n$ khi $n>0$. “Trạng thái dừng” ở đây nói về đại lượng trên một lao động, không có nghĩa mọi tổng lượng đứng yên.

### Đọc tác động tham số qua công thức cân bằng
Với $c=n+\delta>0$:
$$k^*=\left(\frac{sA}{c}\right)^{1/(1-\alpha)},\qquad
y^*=A(k^*)^\alpha.$$
Giữ các tham số khác cố định, tăng tiết kiệm $s$ hoặc năng suất $A$ làm mức vốn dừng tăng; tăng $n$ hoặc $\delta$ làm mức vốn dừng giảm. Đây là so sánh các **mức cân bằng** của những mô hình tham số khác nhau, không nói vốn nhảy ngay đến mức mới tại lúc thay tham số.

Sản lượng trên lao động khác tiêu dùng trên lao động: khi mô hình phân bổ tỷ lệ $s$ cho tiết kiệm, tiêu dùng là $(1-s)y$. Vì vậy không suy rằng tăng $s$ luôn tăng tiêu dùng chỉ từ việc $k^*$ và $y^*$ tăng. Cần xác định đúng mục tiêu trước khi diễn giải.`,
    },
    'bounded-growth': {
      gap: 'Thiếu thời gian đạt một phần khoảng cách và khác biệt động học với logistic.',
      content: R`### Tốc độ phụ thuộc phần còn thiếu
Đặt $E(t)=M-N(t)$, ta có $E(t)=E(0)e^{-kt}$. Nếu muốn còn lại tỷ lệ $0<\theta<1$ của khoảng cách ban đầu, thời gian là
$$t=\frac{\ln(1/\theta)}k.$$
Thời gian giảm một nửa khoảng cách bằng $\ln2/k$, khác thời gian để quy mô $N$ tăng gấp đôi. Nếu $E(0)=0$, nghiệm đã ở cân bằng; không chia cho khoảng cách bằng $0$ để hiệu chỉnh $k$.

### Độ cong của nhánh tăng
Khi $N_0<M$, có $N'>0$ và $N''=-kN'<0$: quy mô tăng nhưng tốc độ giảm ngay từ đầu. Logistic có thể có giai đoạn đầu tăng nhanh dần khi $N<M/2$. Đây là một khác biệt động học giúp nhận diện phương trình từ mô tả, thay vì chọn mô hình chỉ vì cả hai đều có mức giới hạn.

Nếu tìm thời gian đạt $N_*$, phải có $N_*$ nằm giữa trạng thái ban đầu và giới hạn theo chiều thời gian xét. Đích đúng bằng $M$ chỉ đạt ở vô hạn trừ trường hợp đã bắt đầu tại $M$; một giá trị logarit cho thời gian âm có thể là trạng thái quá khứ, không phải thời điểm tương lai.`,
    },
    'exchange-adjustment': {
      gap: 'Thiếu kiểm tra quy ước tỷ giá, mốc đầu và cách chuyển nghiệm logarit về mức.',
      content: R`### Quy ước tỷ giá quyết định dấu chênh lệch lạm phát
Trong công thức $S^e=aP_d/P_f$, tỷ giá được định nghĩa theo đúng quy ước của slide. Nếu đảo tỷ giá sang $1/S$, logarit đổi dấu và chênh lệch lạm phát tương ứng cũng đổi dấu. Không chuyển công thức giữa hai quy ước báo giá mà giữ nguyên mọi ký hiệu.

### Từ nghiệm logarit về mức tỷ giá
Với mốc $t=0$, phải dùng $s_0=\ln S_0$ và $s^e_0=\ln S^e_0$, không thế trực tiếp $S_0$ vào phương trình theo $s$. Sau khi giải:
$$S(t)=\exp\bigl(s(t)\bigr),\qquad \frac{S'}S=s'.$$
Tốc độ $s'$ là tốc độ tương đối liên tục của $S$, không phải mức tăng tuyệt đối $S'$. Với bước thời gian nhỏ $h$, $\Delta S/S\approx s'h$; thay đổi hữu hạn chính xác là $S(t+h)/S(t)=e^{s(t+h)-s(t)}$.

### Kiểm tra độ trễ
Nếu chênh lệch lạm phát $\pi>0$, đường cân bằng log tăng; nghiệm không can thiệp có sai lệch dài hạn $E=-\pi/\gamma<0$, tức tỷ giá thực tế đi sau xu hướng theo tỷ lệ mức. Nếu $\pi<0$, chiều lệch đảo lại. Tính hội tụ của **sai lệch** không đòi hỏi mỗi tỷ giá mức có một giới hạn hữu hạn.`,
    },
    'rational-integration': {
      gap: 'Thiếu phương pháp đồng nhất hệ số tổng quát và quy trình kiểm tra miền khi ghép logarit.',
      content: R`### Phân tích phân thức là một đẳng thức đại số
Với mẫu có các nhân tử tuyến tính phân biệt, đặt một tử hằng chưa biết trên mỗi nhân tử rồi nhân mẫu chung và đồng nhất hệ số. Nếu có nhân tử lặp, phải giữ các lũy thừa từ bậc $1$ đến bậc lặp; nếu có nhân tử bậc hai bất khả quy, tử phù hợp là đa thức bậc nhất. Chỉ dùng dạng phân tích khớp cấu trúc mẫu, không bỏ hạng vì muốn tích phân ngắn hơn.

### Ghép logarit không được làm mất dấu nhánh
Từ $\ln|N|-\ln|M-N|$ có thể ghép thành $\ln|N/(M-N)|$ trên miền $N\ne0,M$. Sau khi lấy hàm mũ, trị tuyệt đối tạo một hằng số dương cho độ lớn; muốn viết tỷ số có dấu phải dùng một hằng số thực có dấu phù hợp với nhánh.

Lấy đạo hàm tổng các nguyên hàm rồi quy đồng trở lại phân thức ban đầu là cách kiểm tra cả dấu lẫn hệ số. Đẳng thức nguyên hàm có thể dùng các hằng số khác nhau trên những khoảng bị ngăn bởi các nghiệm của mẫu; không dùng cùng một biểu thức để tự nối nghiệm qua một điểm kỳ dị.`,
    },
    logistic: {
      gap: 'Thiếu suy nghiệm từ phân thức, giải thích ổn định và phạm vi đường chữ S.',
      content: R`### Suy công thức nghiệm thay vì chỉ nhớ mẫu
Trên nhánh $0<N<M$, viết
$$\frac{N'}{N(1-N/M)}=r.$$
Phân tích phân thức và tích phân cho
$$\ln\frac{N}{M-N}=rt+C.$$
Dùng $N(0)=N_0$ rồi giải theo $N$ được $N=M/(1+be^{-rt})$. Với nhánh ngoài $(0,M)$, phải giữ trị tuyệt đối và chọn dấu hằng số đúng; các nghiệm $0,M$ được xét riêng trước phép chia.

### Vì sao có cân bằng bền và giới hạn sức chứa?
Với $0<N<M$, vế phải dương nên $N$ tăng. Với $N>M$, vế phải âm nên $N$ giảm. Hai phía dương đều hướng về $M$, còn gần $0$ ở phía dương, nghiệm đi xa khỏi $0$. Phân tích dấu này giải thích ổn định mà không cần đoán từ hình đường cong.

Đường tăng có điểm uốn ở $M/2$, nhưng phần đồ thị quan sát từ $t=0$ chỉ có cả hai giai đoạn nếu mức đầu đủ thấp. $r$ có đơn vị nghịch đảo thời gian, $M$ có đơn vị quần thể, còn $b$ không có đơn vị. Nếu viết $N'=KN(M-N)$ thì $K$ có đơn vị nghịch đảo quần thể nhân thời gian, nên không thể thế trực tiếp $K$ vào vị trí $r$.`,
    },
    'ppp-intervention': {
      gap: 'Thiếu ý nghĩa hai thành phần sai lệch và kiểm tra hội tụ tuyệt đối khi xu hướng mức tăng.',
      content: R`### Tách thành phần dài hạn và chuyển tiếp
Nghiệm sai lệch có hai phần: mức dài hạn $(U-\pi)/\gamma$ và phần chuyển tiếp giảm mũ. Điều kiện đầu chỉ quyết định hệ số phần chuyển tiếp, không đổi mức dài hạn khi các tham số cố định. Hệ số hiệu chỉnh $\gamma$ lớn làm phần chuyển tiếp mất nhanh hơn và giảm độ lớn sai lệch dài hạn khi $U-\pi$ được giữ cố định.

### Sai lệch log về 0 chưa đủ cho hiệu mức về 0
Khi $U=\pi$, có $E(t)=E(0)e^{-\gamma t}$ và $S^e(t)=e^ae^{\pi t}$. Do
$$S-S^e=S^e(e^E-1),$$
nếu $E(0)\ne0$, tương đương $e^E-1\sim E$ cho
$$S-S^e\sim e^aE(0)e^{(\pi-\gamma)t}.$$
Vì vậy trong mô hình này hiệu mức tiến về $0$ nếu $\pi<\gamma$; nếu hai tốc độ bằng nhau nó có thể tiến về một hằng khác $0$; nếu $\pi>\gamma$ độ lớn có thể tăng. Nếu $E(0)=0$, hai mức trùng ngay từ đầu. Đây là lý do phải nói rõ đang yêu cầu bám theo logarit, tỷ số mức hay hiệu tuyệt đối, thay vì dùng chung chữ “hội tụ” cho mọi đại lượng.`,
    },
    'solow-initial-value': {
      gap: 'Thiếu kiểm tra biến đổi ngược lũy thừa và điều kiện đầu bằng 0 không duy nhất.',
      content: R`### Giữ đúng nhánh khi trả về vốn
Biến phụ $v=k^{1-\alpha}$ được chọn trên $k>0$, nên bắt buộc $v>0$. Nếu $\alpha=1/2$, viết $k=v^2$ với một nghiệm tuyến tính $v<0$ sẽ không đảo đúng phép đặt $v=\sqrt{k}$. Với $\alpha=2/3$, nhánh vốn kinh tế vẫn phải không âm dù phép căn bậc ba còn có nghĩa cho số âm. Luôn kiểm tra dấu biến phụ trước khi nâng lũy thừa.

### Kiểm nghiệm cả phương trình lẫn trạng thái đầu
Thế $t=0$ vào biểu thức trong ngoặc phải cho $k_0^{1-\alpha}$; sau lũy thừa phải trở về $k_0$. Lấy đạo hàm bằng dây chuyền và thế vào $k'=sAk^\alpha-ck$ kiểm tra hệ số $(1-\alpha)c$. Không nhầm tốc độ hội tụ của biến phụ với riêng hệ số $c$.

Tại $k_0=0$, phương trình trên miền không âm có nghiệm hằng $0$ và có thể có nghiệm chờ tại $0$ rồi rời đi. Đây là hiện tượng do hàm $k^\alpha$ với $0<\alpha<1$ không có đạo hàm hữu hạn ở $0$. Phần công thức cho $k_0>0$ không được dùng để khẳng định tính duy nhất tại biên ấy.`,
    },
    'linear-fund': {
      gap: 'Thiếu diễn giải tích lũy từng dòng gửi và phân biệt lãi liên tục với gửi cuối kỳ.',
      content: R`### Mỗi khoản gửi có thời gian sinh lãi khác nhau
Với tốc độ gửi tiền $a(t)$ và lãi liên tục $r$ cố định, công thức theo điều kiện đầu là
$$F(t)=F_0e^{rt}+\int_0^t e^{r(t-u)}a(u)\,du.$$
Khoản gửi trong thời gian nhỏ quanh $u$ sinh lãi từ $u$ đến $t$, nên nhận hệ số $e^{r(t-u)}$. Nếu $a$ hằng, tính tích phân được $F_0e^{rt}+a(e^{rt}-1)/r$ khi $r\ne0$, đúng với công thức đã nêu.

### Đọc dữ kiện đúng loại dòng tiền
Lãi suất phần trăm phải đổi sang tỷ lệ trên đúng đơn vị thời gian. Gửi liên tục với tốc độ tiền/thời gian khác gửi một khoản vào cuối mỗi kỳ; không chuyển giữa hai mô hình mà giữ nguyên công thức. Nếu có dòng rút hoặc phí, đưa chúng vào với dấu đúng trước khi giải.

Khi $r\to0$, tỷ số $(e^{rt}-1)/r\to t$, nên công thức tiến đến $F_0+at$. Đây là kiểm tra giới hạn nhất quán; tại $r=0$ vẫn nên giải trực tiếp phương trình $F'=a$ thay vì thực hiện phép chia cho $0$.`,
    },
  },
};
