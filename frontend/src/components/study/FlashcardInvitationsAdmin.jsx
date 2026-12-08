import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Link2 } from 'lucide-react';
import { createFlashcardInvitation, decideFlashcardRequests, disableFlashcardInvitation, listFlashcardInvitations, listFlashcardRequests } from '../../services/flashcardAccessService';
import { courseInvitationClient } from '../../services/courseInvitationService';
import '../../assets/styles/FlashcardInvitations.css';

const date = value => new Date(value).toLocaleString('vi-VN');
const labels = { ACTIVE: 'Đang nhận yêu cầu', DISABLED: 'Đã đóng', EXPIRED: 'Hết hạn', PENDING: 'Chờ duyệt', APPROVED: 'Đã duyệt', REJECTED: 'Đã từ chối' };

const flashcardApi = { list: listFlashcardInvitations, requests: listFlashcardRequests, create: createFlashcardInvitation, disable: disableFlashcardInvitation, decide: decideFlashcardRequests };

export default function FlashcardInvitationsAdmin({ refreshToken, course }) {
  const courseId = course?.id;
  const api = useMemo(() => courseId ? courseInvitationClient(courseId) : flashcardApi, [courseId]);
  const [refresh, setRefresh] = useState(0);
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [accessDays, setAccessDays] = useState('');
  const [invitations, setInvitations] = useState(null);
  const [invitePage, setInvitePage] = useState(1);
  const [requests, setRequests] = useState(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('PENDING');
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [failures, setFailures] = useState([]);
  const requestKey = JSON.stringify([page,status,invitePage,refresh,refreshToken]);
  const [previousRequestKey,setPreviousRequestKey] = useState(requestKey);
  if(previousRequestKey!==requestKey) {setPreviousRequestKey(requestKey);setLoading(true);setError('');setSelected([]);}
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([api.list(invitePage, controller.signal), api.requests(page, status, controller.signal)])
      .then(([links, pending]) => { if (!controller.signal.aborted) { setInvitations(links); setRequests(pending); } })
      .catch(failure => { if (!controller.signal.aborted) setError(failure.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [page, status, invitePage, refresh, refreshToken, api]);
  const reload = () => setRefresh(value => value + 1);
  const create = async event => {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      await api.create({ title, expiresAt: deadline ? new Date(deadline).toISOString() : null, ...(!course ? { accessDays: accessDays ? Number(accessDays) : null } : {}) });
      setTitle(''); setInvitePage(1); reload(); setNotice('Đã tạo link mời. Sao chép link bên dưới để gửi cho học viên.');
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  };
  const copy = async path => {
    try { await navigator.clipboard.writeText(new URL(path, window.location.origin).href); setNotice('Đã sao chép link mời.'); }
    catch { setNotice('Chưa sao chép tự động được. Chọn ô link bên dưới rồi sao chép.'); }
  };
  const disable = async id => {
    setBusy(true); setError('');
    try { await api.disable(id); reload(); setNotice('Đã ngừng nhận yêu cầu qua link này. Yêu cầu đã gửi và quyền đã cấp vẫn được giữ.'); }
    catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  };
  const decide = async (ids, decision) => {
    setBusy(true); setError(''); setFailures([]); setNotice('');
    try {
      const data = await api.decide({ ids, decision });
      setFailures(data.results.filter(row => !row.success));
      setNotice(`${decision === 'APPROVED' ? 'Đã duyệt' : 'Đã từ chối'} ${data.results.filter(row => row.success).length}/${ids.length} yêu cầu.`);
      reload();
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  };
  const toggle = id => setSelected(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id]);
  const unavailable = loading || busy || Boolean(error);
  return <div className="fc-invitations">
    <section className="fc-invite-create"><div><Link2 size={24}/><h2>Một link cho cả nhóm</h2>{course && <p><strong>{course.title}</strong></p>}<p>Học viên mở link, đăng nhập và gửi yêu cầu. Bạn kiểm tra danh sách rồi duyệt một lần cho nhiều người.</p><p className="fc-help">{course ? 'Duyệt để cấp quyền học miễn phí, gồm bài giảng và tài liệu. Không tạo đơn thanh toán và không cần nhập mã.' : 'Link chỉ tiếp nhận yêu cầu. Quyền ôn tập được mở sau khi bạn duyệt.'}</p></div>
      <form onSubmit={create}><label htmlFor="fc-invite-title">Tên nhóm / đợt mời</label><input id="fc-invite-title" value={title} onChange={event => setTitle(event.target.value)} maxLength={100} placeholder="Ví dụ: Ôn tập Toán cao cấp — K52" required disabled={busy}/>
        <div className="fc-form-pair"><div><label htmlFor="fc-invite-deadline">Nhận yêu cầu đến</label><input id="fc-invite-deadline" type="datetime-local" value={deadline} onChange={event => setDeadline(event.target.value)} disabled={busy}/><p className="fc-help">Để trống: 7 ngày kể từ lúc tạo.</p></div>{!course && <div><label htmlFor="fc-invite-days">Số ngày học sau khi duyệt</label><input id="fc-invite-days" type="number" min="1" max="3650" placeholder="Không giới hạn" value={accessDays} onChange={event => setAccessDays(event.target.value)} disabled={busy}/><p className="fc-help">Tính từ lúc duyệt từng học viên.</p></div>}</div>
        <button className="fc-primary" disabled={busy || !title.trim()}><Link2 size={16}/>{busy ? 'Đang xử lý…' : 'Tạo link mời'}</button>
      </form>
    </section>
    {error && <p className="fc-alert" role="alert">{error}</p>}{notice && <p className="fc-invite-notice" role="status">{notice}</p>}
    <section className="fc-invite-links"><h2>Link đã tạo</h2>{loading ? <p role="status">Đang tải…</p> : !invitations?.items.length ? <p className="fc-muted">Chưa có link mời. Tạo link đầu tiên ở phía trên.</p> : invitations.items.map(link => <article key={link.id}><div className="fc-invite-link-heading"><div><h3>{link.title}</h3><p>{labels[link.status]} · Hạn nhận: {date(link.expiresAt)} · Quyền học: {link.accessDays ? `${link.accessDays} ngày` : 'Không giới hạn'}</p></div>{link.status === 'ACTIVE' && <button className="fc-secondary" disabled={unavailable} onClick={() => disable(link.id)}>Đóng link</button>}</div>{link.path ? <div className="fc-invite-copy"><input aria-label={`Link mời ${link.title}`} value={new URL(link.path, window.location.origin).href} readOnly onFocus={event => event.target.select()}/><button className="fc-secondary" onClick={() => copy(link.path)}><Copy size={15}/>Sao chép</button></div> : <p className="fc-error">Không đọc được link. Hãy kiểm tra khóa mã hóa hoặc tạo link mới.</p>}</article>)}{invitations?.pages > 1 && <div className="fc-pagination"><span>Trang link {invitePage}/{invitations.pages}</span><button className="fc-secondary" disabled={loading || invitePage <= 1} onClick={() => setInvitePage(value => value - 1)}>Trước</button><button className="fc-secondary" disabled={loading || invitePage >= invitations.pages} onClick={() => setInvitePage(value => value + 1)}>Sau</button></div>}</section>
    <section className="fc-invite-requests"><div className="fc-list-heading"><h2>Yêu cầu tham gia {requests && !loading ? `(${requests.total})` : ''}</h2><label className="fc-request-filter">Trạng thái<select value={status} onChange={event => { setStatus(event.target.value); setPage(1); }} disabled={busy}>{['PENDING', 'APPROVED', 'REJECTED'].map(value => <option key={value} value={value}>{labels[value]}</option>)}</select></label></div>
      {status === 'PENDING' && <div className="fc-request-bulk"><span>{selected.length ? `Đã chọn ${selected.length} học viên` : 'Chọn học viên cần duyệt'}</span><button className="fc-primary" disabled={unavailable || !selected.length} onClick={() => decide(selected, 'APPROVED')}><Check size={16}/>Duyệt đã chọn</button><button className="fc-secondary" disabled={unavailable || !selected.length} onClick={() => decide(selected, 'REJECTED')}>Từ chối đã chọn</button></div>}
      {failures.map(row => <p className="fc-error" role="alert" key={row.id}>{row.message} ({row.id})</p>)}
      {loading ? <p role="status">Đang tải yêu cầu…</p> : error ? <p className="fc-muted">Làm mới để tải lại danh sách trước khi xử lý.</p> : !requests?.items.length ? <p className="fc-muted">{status === 'PENDING' ? 'Chưa có học viên đang chờ duyệt.' : 'Chưa có yêu cầu ở trạng thái này.'}</p> : <div className="fc-table-scroll"><table><thead><tr>{status === 'PENDING' && <th><input type="checkbox" aria-label="Chọn tất cả yêu cầu trên trang" checked={selected.length === requests.items.length && selected.length > 0} onChange={event => setSelected(event.target.checked ? requests.items.map(row => row._id) : [])} disabled={busy}/></th>}<th>Học viên</th><th>Nhóm mời</th><th>Ngày gửi</th><th>{status === 'PENDING' ? 'Thao tác' : 'Kết quả'}</th></tr></thead><tbody>{requests.items.map(row => <tr key={row._id}>{status === 'PENDING' && <td><input type="checkbox" aria-label={`Chọn ${row.email}`} checked={selected.includes(row._id)} onChange={() => toggle(row._id)} disabled={busy}/></td>}<td><strong>{row.name || row.email}</strong><small>{row.email}</small></td><td>{row.invitationTitle}</td><td>{date(row.createdAt)}</td><td>{status === 'PENDING' ? <div className="fc-row-actions"><button className="fc-secondary" disabled={busy} onClick={() => decide([row._id], 'APPROVED')}>Duyệt</button><button className="fc-secondary" disabled={busy} onClick={() => decide([row._id], 'REJECTED')}>Từ chối</button></div> : labels[row.status]}</td></tr>)}</tbody></table></div>}
      <div className="fc-pagination"><span>{requests && !loading ? `Trang ${page}/${requests.pages}` : ''}</span><button className="fc-secondary" disabled={unavailable || page <= 1} onClick={() => setPage(value => value - 1)}>Trước</button><button className="fc-secondary" disabled={unavailable || !requests || page >= requests.pages} onClick={() => setPage(value => value + 1)}>Sau</button></div>
    </section>
  </div>;
}
