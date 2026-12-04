import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock3, Link2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { joinFlashcardInvitation, loadFlashcardInvitation, previewFlashcardInvitation } from '../services/flashcardAccessService';
import BrandLoader from '../components/ui/BrandLoader';
import '../assets/styles/FlashcardAccess.css';
import '../assets/styles/FlashcardInvitations.css';

export default function FlashcardJoin() {
  const { token } = useParams();
  const { currentUser, loading } = useAuth();
  return <JoinPage key={`${token}:${currentUser?.id || 'guest'}`} token={token} user={currentUser} authLoading={loading}/>;
}
function JoinPage({ token, user, authLoading }) {
  const [data, setData] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false), [retry, setRetry] = useState(0);
  useEffect(() => {
    if (authLoading) return;
    const controller = new AbortController();
    const refresh = () => (user ? loadFlashcardInvitation(token, controller.signal) : previewFlashcardInvitation(token, controller.signal))
      .then(value => { if (!controller.signal.aborted) { setData(value); setError(''); } })
      .catch(failure => { if (!controller.signal.aborted) setError(failure.message); });
    refresh();
    const onFocus = () => { if (!controller.signal.aborted) refresh(); };
    const interval = setInterval(() => { if (document.visibilityState === 'visible') refresh(); }, 15000);
    window.addEventListener('focus', onFocus);
    return () => { controller.abort(); clearInterval(interval); window.removeEventListener('focus', onFocus); };
  }, [authLoading, token, user, retry]);
  const send = async () => {
    setBusy(true); setError('');
    try { setData(await joinFlashcardInvitation(token)); }
    catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  };
  if (authLoading || (!data && !error)) return <BrandLoader label="Đang mở lời mời ôn tập…" phase="content"/>;
  const allowed = data?.access?.allowed, status = data?.request?.status, invitation = data?.invitation;
  const revoked = data?.access?.status === 'REVOKED';
  const closed = invitation?.status !== 'ACTIVE';
  return <div className="fc-access fc-join-page"><Link className="fc-back" to="/flashcards"><ArrowLeft size={15}/>Về khu ôn tập</Link><section className="fc-join-content"><div className="fc-join-icon">{allowed ? <Check size={27}/> : status === 'PENDING' ? <Clock3 size={27}/> : <Link2 size={27}/>}</div><p className="fc-eyebrow">M4A / Lời mời ôn tập</p><h1>{allowed ? 'Bạn đã có quyền ôn tập.' : status === 'PENDING' ? 'Yêu cầu đang chờ duyệt.' : status === 'REJECTED' ? 'Yêu cầu chưa được chấp thuận.' : revoked ? 'Quyền ôn tập đã bị thu hồi.' : closed && invitation ? 'Link mời đã đóng.' : 'Tham gia không gian ôn tập.'}</h1>{invitation && <h2>{invitation.title}</h2>}
      <p className="fc-muted">{allowed ? 'Mở chuyên đề và bắt đầu học.' : status === 'PENDING' ? 'Quản trị viên sẽ kiểm tra và cấp quyền. Trang tự cập nhật khi bạn được duyệt.' : status === 'REJECTED' || revoked ? 'Liên hệ quản trị viên nếu bạn cần được kiểm tra lại quyền truy cập.' : closed && invitation ? 'Link này không nhận thêm yêu cầu. Hãy xin link mới từ người mời.' : 'Đăng nhập đúng tài khoản, gửi yêu cầu rồi chờ quản trị viên duyệt. Bạn không cần gửi email riêng.'}</p>
      {user && <p className="fc-join-account">Tài khoản nhận quyền: <strong>{user.email || user.username}</strong></p>}
      {invitation && !allowed && <dl><div><dt>Thời gian học sau khi duyệt</dt><dd>{invitation.accessDays ? `${invitation.accessDays} ngày` : 'Không giới hạn'}</dd></div><div><dt>Hạn nhận yêu cầu</dt><dd>{new Date(invitation.expiresAt).toLocaleString('vi-VN')}</dd></div></dl>}
      {error && <p className="fc-alert" role="alert">{error}</p>}
      <div className="fc-actions">{allowed ? <Link className="fc-primary" to="/flashcards">Vào ôn tập<ArrowRight size={16}/></Link> : !user && invitation && !closed ? <button className="fc-primary" onClick={() => window.dispatchEvent(new Event('ueh-tcc-open-login'))}>Đăng nhập để gửi yêu cầu<ArrowRight size={16}/></button> : user && !status && !closed && !revoked && invitation ? <button className="fc-primary" disabled={busy} onClick={send}>{busy ? 'Đang gửi…' : 'Gửi yêu cầu tham gia'}<ArrowRight size={16}/></button> : null}{error && <button className="fc-secondary" onClick={() => setRetry(value => value + 1)}>Thử lại</button>}</div>
    </section></div>;
}
