import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, History, RefreshCw } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { attemptLink, attemptTime, historyOwner, loadPracticeHistory, syncPendingPracticeAttempts, watchPracticeHistory } from './history';
import './history.css';
import { openCookieSettings, readConsent } from '../../utils/cookieConsent';

const dateLabel=value=>new Intl.DateTimeFormat('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(value));
export default function PracticeHistory({examId='',compact=false}) {
  const {currentUser,loading:authLoading}=useAuth();
  return <HistoryList key={`${historyOwner(currentUser)}:${examId}`} user={currentUser} authLoading={authLoading} examId={examId} compact={compact}/>;
}
function HistoryList({user,authLoading,examId,compact}) {
  const [data,setData]=useState({items:[],hasMore:false}),[loading,setLoading]=useState(true),[page,setPage]=useState(1),[revision,setRevision]=useState(0);
  const refresh=useCallback(()=>setRevision(value=>value+1),[]);
  useEffect(()=>watchPracticeHistory(user,refresh),[user,refresh]);
  useEffect(()=>{
    if(authLoading) return;
    let active=true;const controller=new AbortController();
    loadPracticeHistory(user,{examId,page,limit:compact?3:8,signal:controller.signal})
      .then(value=>{if(active){setData(value);setLoading(false);}})
      .catch(()=>{if(active)setLoading(false);});
    return ()=>{active=false;controller.abort();};
  },[user,authLoading,examId,page,compact,revision]);
  useEffect(()=>{
    if(authLoading||!user) return;
    const sync=()=>syncPendingPracticeAttempts(user).catch(()=>{});
    sync();window.addEventListener('online',sync);
    return ()=>window.removeEventListener('online',sync);
  },[user,authLoading]);
  return <section className={`practice-history${compact?' is-compact':''}`} id={compact?undefined:'practice-history'} aria-label="Lịch sử luyện đề">
    <header className="practice-history-heading"><div><h2><History size={17}/>Lượt làm gần đây</h2>{!compact&&<p>{user?'Điểm số và bài đã nộp của bạn. Mở một lượt để xem lại từng câu.':'Lưu trong trình duyệt này. Đăng nhập trước khi làm bài để lưu vào tài khoản.'}</p>}</div><button type="button" onClick={refresh} aria-label="Cập nhật lịch sử"><RefreshCw size={15}/></button></header>
    {!user&&!readConsent()?.preferences&&!compact&&<p className="practice-history-notice">Bạn đang dùng chế độ chỉ lưu trong phiên. <button type="button" onClick={openCookieSettings}>Bật lưu trên thiết bị</button></p>}
    {data.error&&<p className="practice-history-notice" role="status">{data.error}</p>}
    {(loading||authLoading) ? <p className="practice-history-empty">Đang tải lịch sử…</p>
      : !data.items.length ? <p className="practice-history-empty">Chưa có lượt đã nộp. Kết quả sẽ xuất hiện ở đây sau khi bạn làm xong một đề.</p>
      : compact ? <div className="practice-history-short">{data.items.map(row=>
        <Link key={row.id} to={attemptLink(row)}>
          <span><time dateTime={row.submittedAt}>{dateLabel(row.submittedAt)}</time><small>{row.correctCount}/{row.total} đúng · {attemptTime(row.elapsedSeconds)}</small></span>
          <strong>{row.score}<small>/100</small></strong><ArrowUpRight size={15}/>
        </Link>)}</div>
      : <div className="practice-history-table-wrap"><table>
        <thead><tr><th>Bộ đề / Thời điểm</th><th>Điểm</th><th>Câu đúng</th><th>Thời gian</th><th>Lưu trữ</th><th><span className="history-sr-only">Xem lại bài làm</span></th></tr></thead>
        <tbody>{data.items.map(row=><tr key={row.id}>
          <td>
            <Link to={attemptLink(row)}>{row.title}</Link>
            <time dateTime={row.submittedAt}>{dateLabel(row.submittedAt)}{row.reason==='time'?' · Hết giờ':''}</time>
            <span className="history-mobile-details">{row.correctCount}/{row.total} đúng · {attemptTime(row.elapsedSeconds)}{row.syncState==='pending'?' · Chờ đồng bộ':''}</span>
          </td>
          <td className="history-score">{row.score}<small>/100</small></td>
          <td>{row.correctCount}<span className="history-muted"> / {row.total}</span></td>
          <td className="history-duration">{attemptTime(row.elapsedSeconds)}</td>
          <td><span className={`history-storage ${row.syncState==='pending'?'is-pending':''}`}>{row.syncState==='synced'?'Tài khoản':row.syncState==='pending'?'Chờ đồng bộ':row.syncState==='session'?'Phiên này':'Thiết bị'}</span></td>
          <td><Link className="history-review" to={attemptLink(row)}>Xem lại <ArrowUpRight size={15}/></Link></td>
        </tr>)}</tbody>
      </table></div>}
    {!compact&&(page>1||data.hasMore)&&<nav className="practice-history-pagination" aria-label="Trang lịch sử"><button disabled={page===1} onClick={()=>{setLoading(true);setPage(value=>value-1);}}>Trước</button><span>Trang {page}</span><button disabled={!data.hasMore} onClick={()=>{setLoading(true);setPage(value=>value+1);}}>Tiếp</button></nav>}
    {compact&&<Link className="history-all" to="/exams#practice-history">Tất cả lượt làm <ArrowUpRight size={14}/></Link>}
  </section>;
}
