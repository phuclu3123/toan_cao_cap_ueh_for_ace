import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock3, Link2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { courseInvitationClient } from '../services/courseInvitationService';
import { COURSE_ACCESS_EVENT } from '../services/courseAccessService';
import BrandLoader from '../components/ui/BrandLoader';
import '../assets/styles/FlashcardAccess.css';
import '../assets/styles/FlashcardInvitations.css';

export default function CourseJoin() {
  const { courseId, token } = useParams();
  const { currentUser, loading } = useAuth();
  return <JoinPage key={`${courseId}:${token}:${currentUser?.id || 'guest'}`} courseId={courseId} token={token} user={currentUser} authLoading={loading}/>;
}

function JoinPage({ courseId, token, user, authLoading }) {
  const api = useMemo(() => courseInvitationClient(courseId), [courseId]);
  const [data, setData] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false), [retry, setRetry] = useState(0);
  useEffect(() => {
    if (authLoading) return;
    const controller = new AbortController();
    let refreshing = false;
    const refresh = async () => {
      if (refreshing || controller.signal.aborted) return;
      refreshing = true;
      try {
        const value = await (user ? api.load(token, controller.signal) : api.preview(token, controller.signal));
        if (!controller.signal.aborted) { setData(value); setError(''); }
      } catch (failure) { if (!controller.signal.aborted) setError(failure.message); }
      finally { refreshing = false; }
    };
    refresh();
    const onFocus = () => refresh();
    const interval = setInterval(() => { if (document.visibilityState === 'visible') refresh(); }, 15000);
    window.addEventListener('focus', onFocus);
    return () => { controller.abort(); clearInterval(interval); window.removeEventListener('focus', onFocus); };
  }, [authLoading, api, token, user, retry]);
  const allowed = data?.access?.allowed;
  useEffect(() => {
    if (allowed) window.dispatchEvent(new CustomEvent(COURSE_ACCESS_EVENT, { detail: { courseId } }));
  }, [allowed, courseId]);
  const send = async () => {
    if (busy) return;
    setBusy(true); setError('');
    try { setData(await api.join(token)); }
    catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  };
  if (authLoading || (!data && !error)) return <BrandLoader label="Đang mở lời mời khóa học…" phase="content"/>;
  const status = data?.request?.status, invitation = data?.invitation;
  const revoked = data?.access?.reason === 'REVOKED';
  const closed = invitation?.status !== 'ACTIVE';
  const title = allowed ? 'Khóa học đã sẵn sàng.' : revoked ? 'Quyền học đã bị thu hồi.' : status === 'PENDING' ? 'Yêu cầu đang chờ duyệt.' : status === 'REJECTED' ? 'Yêu cầu chưa được chấp thuận.' : closed && invitation ? 'Link mời đã đóng.' : 'Cùng bắt đầu khóa học.';
  return <main className="fc-access fc-join-page course-invitation-page">
    <Link className="fc-back" to={`/course/${encodeURIComponent(courseId)}`}><ArrowLeft size={15}/>Về trang khóa học</Link>
    <section className="fc-join-content">
      <div className="fc-join-icon">{allowed ? <Check size={27}/> : status === 'PENDING' ? <Clock3 size={27}/> : <Link2 size={27}/>}</div>
      <p className="fc-eyebrow">M4A / Lời mời học cùng nhau</p>
      <h1>{title}</h1>
      {invitation && <><h2>{invitation.courseTitle}</h2><p className="fc-muted">{invitation.title}</p></>}
      <p className="fc-muted" role="status">{allowed ? 'Bạn đã có quyền xem bài giảng và mở toàn bộ tài liệu của khóa học.' : revoked || status === 'REJECTED' ? 'Liên hệ quản trị viên nếu bạn cần được kiểm tra lại quyền học.' : status === 'PENDING' ? 'Quản trị viên sẽ kiểm tra và duyệt yêu cầu. Trang tự cập nhật khi bạn được cấp quyền học miễn phí.' : closed && invitation ? 'Link này không nhận thêm yêu cầu. Hãy xin link mới từ người mời.' : 'Đăng nhập đúng tài khoản và gửi yêu cầu. Sau khi quản trị viên duyệt, khóa học được kích hoạt miễn phí như dùng mã; bạn không cần thanh toán hay nhập mã.'}</p>
      {user && <p className="fc-join-account">Tài khoản nhận quyền: <strong>{user.email || user.username}</strong></p>}
      {invitation && !allowed && <dl><div><dt>Học phí qua lời mời</dt><dd>Miễn phí sau khi được duyệt</dd></div><div><dt>Hạn nhận yêu cầu</dt><dd>{new Date(invitation.expiresAt).toLocaleString('vi-VN')}</dd></div></dl>}
      {error && <p className="fc-alert" role="alert">{error}</p>}
      <div className="fc-actions">{allowed ? <Link className="fc-primary" to={`/course/${encodeURIComponent(courseId)}`}>Vào học ngay<ArrowRight size={16}/></Link> : !user && invitation && !closed ? <button className="fc-primary" onClick={() => window.dispatchEvent(new Event('ueh-tcc-open-login'))}>Đăng nhập để tham gia<ArrowRight size={16}/></button> : user && !status && !closed && !revoked && invitation ? <button className="fc-primary" disabled={busy || Boolean(error)} onClick={send}>{busy ? 'Đang gửi…' : 'Gửi yêu cầu tham gia'}<ArrowRight size={16}/></button> : null}
        {(error || status === 'PENDING') && <button className="fc-secondary" disabled={busy} onClick={() => setRetry(value => value + 1)}>Cập nhật trạng thái</button>}
      </div>
    </section>
  </main>;
}
