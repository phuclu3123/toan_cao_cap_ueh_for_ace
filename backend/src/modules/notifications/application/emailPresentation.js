import { emailDate } from '../../../platform/mail/emailDocument.js';

const reason = {
  access: 'Bạn nhận email này vì quyền học gắn với tài khoản của bạn vừa được cập nhật trên M4A.',
  payment: 'Bạn nhận email này để theo dõi đơn thanh toán gắn với tài khoản của bạn trên M4A.',
  security: 'Đây là thông báo bảo mật liên quan đến tài khoản M4A của bạn.',
  community: 'Bạn nhận email này vì có hoạt động liên quan đến bạn trong cộng đồng M4A.',
  learning: 'Bạn nhận email này theo tùy chọn thông báo học tập của tài khoản M4A.',
};
const emailTitles = {
  enrollment_granted: 'Quyền học đã được mở',
  enrollment_restored: 'Đã khôi phục quyền học',
  enrollment_revoked: 'Quyền học đã được thu hồi',
  access_changed: 'Cập nhật quyền học',
  payment_paid: 'Xác nhận thanh toán',
  payment_closed: 'Đơn thanh toán đã đóng',
  payment_pending_access: 'Đã nhận thanh toán',
  payment_access_alert: 'Cần xử lý quyền học',
  refund_confirmed: 'Xác nhận hoàn tiền',
  support_paid: 'Cảm ơn bạn đã ủng hộ',
  password_changed: 'Mật khẩu đã thay đổi',
  email_changed: 'Email đăng nhập đã thay đổi',
  contact_received: 'Đã nhận yêu cầu của bạn',
  contact_admin: 'Yêu cầu tư vấn mới',
  answer: 'Câu hỏi có lời giải mới',
  comment: 'Bạn có phản hồi mới',
  mention: 'Bạn được nhắc tên',
  accepted_solution: 'Lời giải được chấp nhận',
  study_reminder: 'Tiếp tục buổi học của bạn',
  weekly_summary: 'Tuần học vừa qua',
};

// Email can explain the next step without lengthening the short inbox message.
// Every value here comes from the event; missing data never becomes a fake receipt.
export function emailPresentation(kind, p, content) {
  const details = [];
  const add = (label, value) => { if (value !== undefined && value !== null && String(value).trim()) details.push([label, String(value)]); };
  const amount = label => {
    if (p.amount !== undefined && p.amount !== null && String(p.amount).trim() && Number.isFinite(Number(p.amount))) {
      add(label, new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(p.amount)));
    }
  };
  const hasCourse = /^(payment_|enrollment_|access_changed|refund_confirmed)/.test(kind);
  if (hasCourse) add('Khóa học', p.courseTitle);
  let profile;
  switch (kind) {
    case 'enrollment_granted':
      add('Trạng thái', 'Đã mở quyền học');
      add('Hình thức', { FREE: 'Kích hoạt miễn phí', KEY: 'Kích hoạt bằng mã', ADMIN: 'Quản trị viên cấp quyền' }[p.source]);
      profile = {
        category: 'Quyền học / Xác nhận kích hoạt', reason: reason.access,
        paragraphs: [p.source === 'FREE'
          ? `Bạn đã kích hoạt miễn phí ${p.courseTitle || 'khóa học'}. Quyền truy cập nội dung đã được mở cho tài khoản của bạn.`
          : content.message],
        steps: ['Đăng nhập bằng tài khoản vừa được cấp quyền, rồi chọn bài trong lộ trình để bắt đầu học.'],
        notice: { title: 'Nếu bài học vẫn hiển thị khóa', body: 'Kiểm tra lại tài khoản đang đăng nhập và tải lại trang. Nếu chưa vào được, gửi tên khóa học và email tài khoản cho bộ phận hỗ trợ.' },
      }; break;
    case 'enrollment_restored':
      add('Trạng thái', 'Đã khôi phục quyền học');
      profile = { category: 'Quyền học / Khôi phục', reason: reason.access, steps: ['Đăng nhập tài khoản được cấp quyền và mở lại khóa học.', 'Chọn bài cần học trong lộ trình để tiếp tục.'], notice: { title: 'Kiểm tra lại quyền truy cập', body: 'Nếu trang khóa học vẫn hiển thị khóa, tải lại trang và kiểm tra tài khoản đang đăng nhập trước khi liên hệ hỗ trợ.' } }; break;
    case 'enrollment_revoked':
      add('Trạng thái', 'Đã thu hồi quyền học');
      add('Lý do được ghi nhận', p.reason);
      profile = { category: 'Quyền học / Thay đổi truy cập', reason: reason.access, paragraphs: [`Quyền học ${p.courseTitle || 'khóa học'} đã được quản trị viên thu hồi. Bạn có thể mở trang khóa học để kiểm tra tình trạng truy cập hiện tại.`], notice: { title: 'Cần làm rõ thay đổi này?', body: 'Liên hệ hỗ trợ với tên khóa học và email tài khoản. Việc thu hồi quyền học không đồng nghĩa khoản thanh toán đã được hoàn; hoàn tiền, nếu có, được xác nhận riêng.' } }; break;
    case 'access_changed':
      profile = { category: 'Quyền học / Cập nhật tài khoản', reason: reason.access, steps: ['Mở khóa học và kiểm tra quyền truy cập hiện tại.', 'Nếu thông tin chưa khớp, gửi nội dung email này cùng email tài khoản cho bộ phận hỗ trợ.'] }; break;
    case 'payment_paid':
      add('Trạng thái', 'Đã thanh toán · Đã mở quyền học'); amount('Số tiền đã thanh toán');
      profile = { category: 'Thanh toán / Xác nhận thành công', reason: reason.payment, paragraphs: ['M4A đã ghi nhận thanh toán của bạn và mở quyền học cho khóa học bên dưới. Bạn có thể bắt đầu học bằng tài khoản đã dùng khi thanh toán.'], steps: ['Kiểm tra tên khóa học, số tiền và mã đơn trong email này.', 'Chọn Vào học, đăng nhập đúng tài khoản rồi mở bài trong lộ trình.'], notice: { title: 'Lưu thông tin giao dịch', body: 'Giữ email này để tra cứu khi cần hỗ trợ. Nếu chưa vào được nội dung, gửi mã đơn và email tài khoản; bạn không cần thanh toán lại.' } }; break;
    case 'payment_closed':
      add('Trạng thái đơn', p.status === 'FAILED' ? 'Không thành công' : 'Đã đóng / hủy'); amount('Giá trị đơn');
      profile = { category: 'Thanh toán / Đơn chưa hoàn tất', reason: reason.payment, paragraphs: ['Đơn thanh toán bên dưới đã đóng. Hệ thống chưa ghi nhận thanh toán thành công cho đơn này.'], notice: { title: 'Nếu tài khoản ngân hàng đã bị trừ tiền', body: 'Không thanh toán lại ngay. Liên hệ hỗ trợ, gửi mã đơn, thời điểm chuyển khoản và chứng từ giao dịch để đối soát.' }, steps: ['Kiểm tra lịch sử giao dịch ngân hàng của bạn.', 'Nếu chưa phát sinh khoản trừ tiền và vẫn muốn đăng ký, mở trang khóa học để tạo đơn mới.'] }; break;
    case 'payment_pending_access':
      add('Thanh toán', 'Đã ghi nhận'); add('Quyền học', 'Đang xử lý'); amount('Số tiền đã nhận');
      profile = { category: 'Thanh toán / Đang xử lý quyền học', reason: reason.payment, paragraphs: ['M4A đã nhận thanh toán nhưng chưa hoàn tất mở quyền học. Thông tin giao dịch đã được ghi nhận để tiếp tục xử lý.'], notice: { title: 'Bạn không cần thanh toán lại', body: 'Hệ thống sẽ thông báo khi quyền học sẵn sàng. Nếu cần đối soát, gửi mã đơn và email tài khoản cho bộ phận hỗ trợ.' } }; break;
    case 'payment_access_alert':
      add('Thanh toán', 'Đã xác minh'); add('Quyền học', 'Chưa hoạt động'); amount('Số tiền đã xác minh');
      profile = { category: 'Quản trị / Cần xử lý quyền học', reason: 'Bạn nhận email này tại địa chỉ quản trị được cấu hình để theo dõi thanh toán và quyền học.', paragraphs: ['Có đơn đã xác minh thanh toán nhưng chưa có quyền học hoạt động. Cần kiểm tra trạng thái hiện tại trước khi can thiệp.'], steps: ['Đối chiếu mã đơn, trạng thái thanh toán và tài khoản nhận quyền.', 'Kiểm tra lịch sử cấp / thu hồi quyền trước khi cấp lại; không tự động cấp lại quyền đã bị thu hồi.', 'Cập nhật kết quả xử lý và kiểm tra thông báo gửi học viên.'] }; break;
    case 'refund_confirmed':
      add('Trạng thái', 'Quản trị viên xác nhận đã hoàn tiền'); amount('Số tiền hoàn');
      profile = { category: 'Thanh toán / Xác nhận hoàn tiền', reason: reason.payment, paragraphs: ['Quản trị viên đã xác nhận hoàn tiền cho giao dịch bên dưới.', ...(p.message ? [p.message] : [])], steps: ['Đối chiếu số tiền và mã đối soát với lịch sử tài khoản nhận tiền.', 'Nếu chưa thấy khoản hoàn hoặc thông tin chưa khớp, gửi mã đơn và mã đối soát cho bộ phận hỗ trợ.'], notice: { title: 'Theo dõi riêng quyền học', body: 'Email này xác nhận thao tác hoàn tiền do quản trị viên ghi nhận. Trạng thái quyền học được quản lý riêng; mở trang khóa học để kiểm tra quyền truy cập hiện tại.' } }; break;
    case 'support_paid':
      amount('Khoản ủng hộ đã nhận');
      profile = { category: 'Đồng hành / Xác nhận ủng hộ', reason: 'Bạn nhận email này vì địa chỉ email được dùng để nhận xác nhận khoản ủng hộ M4A.', paragraphs: ['M4A đã ghi nhận khoản ủng hộ của bạn. Cảm ơn bạn đã đồng hành cùng việc xây dựng và chia sẻ học liệu.'], notice: { title: 'Khoản đóng góp tự nguyện', body: 'Đây là khoản ủng hộ cho học liệu mở, không phải đơn mua khóa học và không tự động cấp quyền học trả phí.' } }; break;
    case 'password_changed':
      add('Thay đổi', 'Mật khẩu đã được cập nhật');
      profile = { category: 'Bảo mật / Thay đổi mật khẩu', reason: reason.security, paragraphs: ['Mật khẩu của tài khoản M4A gắn với địa chỉ email này vừa được thay đổi.'], stepsTitle: 'Bạn cần làm gì?', steps: ['Nếu bạn vừa đổi mật khẩu, có thể tiếp tục đăng nhập bằng mật khẩu mới.', 'Nếu không phải bạn thực hiện, vào website → Đăng nhập → Quên mật khẩu để khôi phục và liên hệ hỗ trợ ngay.'], notice: { title: 'Giữ kín thông tin bảo mật', body: 'Không gửi mật khẩu hoặc mã OTP qua email, tin nhắn hay cho người tự nhận là nhân viên hỗ trợ.' } }; break;
    case 'email_changed':
      add('Thay đổi', 'Email đăng nhập đã được cập nhật');
      profile = { category: 'Bảo mật / Thay đổi email', reason: reason.security, paragraphs: ['Địa chỉ email đăng nhập của tài khoản M4A vừa được cập nhật. Thông báo được gửi để bạn kiểm tra thay đổi này.'], notice: { title: 'Nếu bạn không thực hiện thay đổi', body: 'Liên hệ hỗ trợ ngay qua thông tin ở cuối thư và cung cấp địa chỉ email trước khi thay đổi. Không gửi mật khẩu hoặc mã OTP.' }, steps: ['Nếu bạn vừa cập nhật email, dùng địa chỉ mới khi đăng nhập lần tiếp theo.'] }; break;
    case 'contact_received':
      add('Người gửi yêu cầu', p.name); add('Chủ đề', p.subject || 'Tư vấn khóa học'); add('Trạng thái', 'Đã tiếp nhận');
      profile = { category: 'Hỗ trợ / Đã nhận yêu cầu', reason: 'Bạn nhận email này vì địa chỉ này được cung cấp trong yêu cầu liên hệ gửi tới M4A.', paragraphs: [`Xin chào ${p.name || 'bạn'}, yêu cầu của bạn đã được lưu. Bộ phận hỗ trợ sẽ liên hệ qua thông tin bạn cung cấp.`], notice: { title: 'Cần bổ sung thông tin?', body: 'Liên hệ địa chỉ hỗ trợ ở cuối thư và nêu lại chủ đề yêu cầu. Với vấn đề thanh toán, hãy gửi kèm mã đơn để thuận tiện tra cứu.' } }; break;
    case 'contact_admin':
      add('Họ tên', p.name); add('Email liên hệ', p.email); add('Số điện thoại', p.phone); add('Chủ đề', p.subject);
      profile = { category: 'Quản trị / Yêu cầu liên hệ mới', reason: 'Bạn nhận email này tại địa chỉ quản trị được cấu hình để tiếp nhận yêu cầu liên hệ.', paragraphs: ['Có yêu cầu liên hệ mới từ website M4A. Kiểm tra thông tin người gửi bên dưới trước khi phản hồi.', ...(p.message ? [p.message] : [])], detailsTitle: 'Thông tin người gửi', steps: ['Mở trang quản trị để xem yêu cầu và bối cảnh đầy đủ.', 'Phản hồi qua thông tin liên hệ người gửi đã cung cấp; không trả lời vào địa chỉ gửi tự động.'] }; break;
    case 'course_update':
      profile = { category: 'Khóa học / Thông tin mới', reason: reason.learning, notice: { title: 'Trước khi đăng ký', body: 'Mở trang khóa học để xem nội dung, hình thức truy cập và điều kiện hiện tại. Khóa miễn phí và khóa trả phí có cách kích hoạt riêng.' } }; break;
    case 'new_article':
      profile = { category: 'Góc đọc / Bài viết mới', reason: reason.learning, steps: ['Mở bài viết để đọc đầy đủ nội dung và các tài liệu được dẫn nguồn.'] }; break;
    case 'answer':
      add('Câu hỏi', p.postTitle); add('Người trả lời', p.actorName);
      profile = { category: 'Cộng đồng / Lời giải mới', reason: reason.community, steps: ['Mở lời giải để xem lập luận và công thức đầy đủ.', 'Nếu còn vướng, phản hồi ngay trong cuộc trao đổi để người trả lời hiểu bước bạn đang cần hỗ trợ.'] }; break;
    case 'comment':
      add('Bài trao đổi', p.postTitle); add('Người phản hồi', p.actorName);
      profile = { category: 'Cộng đồng / Phản hồi mới', reason: reason.community, steps: ['Mở bình luận để đọc ngữ cảnh và tiếp tục trao đổi tại bài viết.'] }; break;
    case 'mention':
      add('Bài trao đổi', p.postTitle); add('Người nhắc tên', p.actorName);
      profile = { category: 'Cộng đồng / Nhắc tên bạn', reason: reason.community, steps: ['Mở trao đổi để xem nội dung nhắc tên và phản hồi nếu bạn muốn tham gia.'] }; break;
    case 'accepted_solution':
      add('Câu hỏi', p.postTitle); add('Trạng thái lời giải', 'Đã được chấp nhận');
      profile = { category: 'Cộng đồng / Lời giải được chấp nhận', reason: reason.community, paragraphs: [content.message, 'Cảm ơn bạn đã chia sẻ cách giải và giúp cuộc trao đổi có thêm một hướng tham khảo.'], steps: ['Mở bài viết để xem lời giải và những phản hồi tiếp theo.'] }; break;
    case 'study_reminder':
      profile = { category: 'Học tập / Nhắc học', reason: reason.learning, paragraphs: ['Bạn có thể dành một khoảng thời gian ngắn để tiếp tục bài đang học hoặc ôn lại phần kiến thức cần củng cố.'], steps: ['Chọn một bài trong khóa học đang có quyền truy cập.', 'Sau khi học, thử vài thẻ ôn tập hoặc một đề luyện phù hợp.'] }; break;
    case 'weekly_summary':
      add('Khoảng tổng hợp', '7 ngày qua'); add('Bài đã đăng', p.posts ?? 0); add('Cuộc trao đổi có lời giải của bạn', p.discussions ?? 0); add('Khóa học đang được mở', p.activeCourses ?? 0);
      profile = { category: 'Học tập / Nhìn lại tuần qua', reason: reason.learning, paragraphs: ['Cùng nhìn lại hoạt động học tập và đóng góp của bạn trên M4A trong 7 ngày qua.'], detailsTitle: 'Hoạt động được ghi nhận', steps: ['Xem lại cuộc trao đổi còn dang dở hoặc bài học bạn muốn củng cố.', 'Chọn một mục tiêu nhỏ cho lần học tiếp theo.'] }; break;
    default: throw new Error('UNKNOWN_NOTIFICATION_KIND');
  }
  add('Mã đơn / giao dịch', p.orderCode); add('Mã đối soát', p.reference);
  add('Thời điểm ghi nhận', emailDate(p.occurredAt));
  return { title: emailTitles[kind] || content.title, paragraphs: [content.message], ...profile, details };
}
