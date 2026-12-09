import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Check, ChevronDown, ChevronUp, Clock3, Heart, Loader2, MessageSquare, Send, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import CommunityAvatar from '../community/CommunityAvatar';
import { lessonInteractionRequest } from '../../services/lessonInteractionApi';
import { formatPlaybackTime } from '../../utils/coursePlaybackStorage';
import '../../assets/styles/LessonDiscussion.css';

const count = value => Number(value || 0).toLocaleString('vi-VN');
const login = () => window.dispatchEvent(new Event('ueh-tcc-open-login'));
const errorMessage = error => error?.message || 'Chưa kết nối được. Vui lòng thử lại.';
const dateLabel = value => new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
const uuid = () => crypto.randomUUID();

function CommentSort({ value, onChange, disabled }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null), trigger = useRef(null), optionsRef = useRef([]);
  const options = [{ value:'newest',label:'Mới nhất' },{ value:'oldest',label:'Cũ nhất' }];
  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown',outside);
    return () => document.removeEventListener('pointerdown',outside);
  },[open]);
  useEffect(() => { if (open) optionsRef.current[active]?.focus(); },[open,active]);
  const close = () => { setOpen(false); trigger.current?.focus(); };
  return <div className="lesson-sort" ref={root} onKeyDown={event => {
    if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); close(); }
    else if (['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault();
      if (!open) { setActive(value==='newest'?0:1); setOpen(true); }
      else setActive(index => event.key==='Home'?0:event.key==='End'?1:(index+(event.key==='ArrowDown'?1:-1)+2)%2);
    } else if (event.key==='Tab' && open) close();
  }}><button type="button" ref={trigger} className="lesson-sort__trigger" aria-label={`Thứ tự bình luận: ${options.find(item=>item.value===value).label}`} aria-haspopup="listbox" aria-controls="lesson-comment-sort" aria-expanded={open} disabled={disabled} onClick={() => { setActive(value==='newest'?0:1); setOpen(previous=>!previous); }}>{options.find(item=>item.value===value).label}<ChevronDown size={15}/></button>
    {open && <div id="lesson-comment-sort" role="listbox" aria-label="Thứ tự bình luận" className="lesson-sort__menu">{options.map((item,index)=><button type="button" role="option" aria-selected={value===item.value} key={item.value} tabIndex={active===index?0:-1} ref={node=>{optionsRef.current[index]=node;}} onClick={()=>{onChange(item.value);close();}}>{item.label}{value===item.value&&<Check size={15}/>}</button>)}</div>}
  </div>;
}

// Render text as React nodes: no injected HTML, and only valid in-video times are links.
function CommentContent({ content, duration, onSeek }) {
  return <p className="lesson-comment__content">{content.split(/(\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b)/g).map((part, index) => {
    if (!/^\d{1,2}(?::\d{1,2})?:\d{2}$/.test(part)) return part;
    const pieces = part.split(':').map(Number);
    const valid = pieces.at(-1) < 60 && (pieces.length < 3 || pieces[1] < 60);
    const seconds = pieces.reduce((total, piece) => total * 60 + piece, 0);
    return valid && duration > 0 && seconds <= duration
      ? <button type="button" className="lesson-comment__timestamp" key={index} onClick={() => onSeek(seconds)} aria-label={`Tua video đến ${part}`}>{part}</button> : part;
  })}</p>;
}

function Composer({ user, reply, time, busy, error, onSubmit, onCancel }) {
  const [draft, setDraft] = useState('');
  const requestRef = useRef(null);
  const fieldRef = useRef(null);
  const sendRef = useRef(false);
  useEffect(() => { if (reply) fieldRef.current?.focus(); }, [reply]);
  const submit = async event => {
    event.preventDefault();
    const content = draft.trim();
    if (!content || busy || sendRef.current) return;
    const signature = JSON.stringify([content, reply?.id]);
    if (requestRef.current?.signature !== signature) requestRef.current = { signature, requestId: uuid() };
    sendRef.current = true;
    try {
      if (await onSubmit({ content, parentId: reply?.id || null, requestId: requestRef.current.requestId })) {
        setDraft(''); requestRef.current = null;
      }
    } finally { sendRef.current = false; }
  };
  if (!user) return <div className="lesson-discussion__signin"><MessageSquare size={20} aria-hidden="true"/><div><strong>Cùng trao đổi về bài giảng</strong><p>Đăng nhập để bình luận, trả lời và thả tim.</p></div><button type="button" onClick={login}>Đăng nhập <span aria-hidden="true">↗</span></button></div>;
  return <form className={`lesson-composer ${reply ? 'is-reply' : ''}`} onSubmit={submit} onKeyDown={event => {
    if (event.key === 'Escape' && reply) { event.preventDefault(); event.stopPropagation(); onCancel?.(); }
  }}>
    <CommunityAvatar src={user.avatar || user.photoURL} name={user.name} imageClassName="lesson-avatar" fallbackClassName="lesson-avatar"/>
    <div className="lesson-composer__body">
      {reply && <div className="lesson-composer__reply-label">Trả lời {reply.author.name}<button type="button" aria-label="Hủy trả lời" onClick={onCancel}><X size={15}/></button></div>}
      <label className="sr-only" htmlFor={`lesson-draft-${reply?.id || 'root'}`}>{reply ? 'Nội dung trả lời' : 'Nội dung bình luận'}</label>
      <textarea id={`lesson-draft-${reply?.id || 'root'}`} ref={fieldRef} value={draft} maxLength={3000} rows={reply ? 2 : 3}
        placeholder={reply ? 'Viết câu trả lời của bạn…' : 'Bạn muốn trao đổi điều gì về bài học?'} onChange={event => setDraft(event.target.value)} disabled={busy}/>
      <div className="lesson-composer__footer"><button type="button" className="lesson-discussion__text-button" disabled={busy} title="Chèn thời điểm đang xem vào bình luận" onClick={() => {
        const field = fieldRef.current;
        const start = field?.selectionStart ?? draft.length, end = field?.selectionEnd ?? start;
        const marker = `${start > 0 && !/\s/.test(draft[start - 1]) ? ' ' : ''}${formatPlaybackTime(time)} `;
        if (draft.length - (end - start) + marker.length > 3000) return;
        setDraft(draft.slice(0, start) + marker + draft.slice(end));
        requestAnimationFrame(() => { field?.focus(); field?.setSelectionRange(start + marker.length, start + marker.length); });
      }}><Clock3 size={15}/>{formatPlaybackTime(time)}</button><span className="lesson-composer__hint">Mốc thời gian có thể nhấn để tua video.</span><button type="submit" className="lesson-discussion__submit" disabled={busy || !draft.trim()}>{busy ? <Loader2 size={15} className="learning-spin"/> : <Send size={15}/>} {reply ? 'Trả lời' : 'Gửi bình luận'}</button></div>
      {error && <p className="lesson-discussion__error" role="alert">{error}</p>}
    </div>
  </form>;
}

function Comment({ item, duration, onSeek, onReply, onHeart, onEdit, onDelete, busy }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.content);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');
  const act = async work => { setError(''); try { await work(); return true; } catch (cause) { setError(errorMessage(cause)); return false; } };
  return <article className="lesson-comment" id={`lesson-comment-${item.id}`} tabIndex={-1} onKeyDown={event => {
    if (event.key === 'Escape' && (editing || confirmDelete)) { event.preventDefault(); event.stopPropagation(); setEditing(false); setConfirmDelete(false); }
  }}>
    <CommunityAvatar src={item.author.avatar} name={item.author.name} imageClassName="lesson-avatar" fallbackClassName="lesson-avatar"/>
    <div className="lesson-comment__body"><header><strong>{item.deleted ? 'Bình luận đã xóa' : item.author.name}</strong>{item.author.isInstructor && !item.deleted && <span className="lesson-comment__instructor">Giảng viên</span>}<time dateTime={item.createdAt} title={dateLabel(item.createdAt)}>{dateLabel(item.createdAt)}{item.editedAt ? ' · đã sửa' : ''}</time></header>
      {item.deleted ? <p className="lesson-comment__deleted">Nội dung đã được xóa. Các câu trả lời vẫn được giữ lại.</p> : editing ? <form onSubmit={async event => {
        event.preventDefault(); if (await act(() => onEdit(item.id, draft))) setEditing(false);
      }}><textarea aria-label="Sửa bình luận" rows={3} maxLength={3000} value={draft} onChange={event => setDraft(event.target.value)} disabled={busy}/><div className="lesson-comment__actions"><button type="button" onClick={() => setEditing(false)} disabled={busy}>Hủy</button><button type="submit" disabled={busy || !draft.trim()}>Lưu thay đổi</button></div></form> : <>
        {item.replyToName && <span className="lesson-comment__reply-to">Trả lời {item.replyToName}</span>}
        <CommentContent content={item.content} duration={duration} onSeek={onSeek}/>
        <div className="lesson-comment__actions"><button type="button" aria-label={`${item.liked ? 'Bỏ tim' : 'Thả tim'} bình luận của ${item.author.name}`} aria-pressed={item.liked} disabled={busy} onClick={() => act(() => onHeart(item))}><Heart size={14} fill={item.liked ? 'currentColor' : 'none'}/>{item.heartCount > 0 && count(item.heartCount)}</button><button type="button" onClick={() => onReply(item)}>Trả lời</button>{item.canEdit && <button type="button" disabled={busy} onClick={() => { setDraft(item.content); setEditing(true); }}>Sửa</button>}{item.canDelete && <button type="button" disabled={busy} onClick={() => setConfirmDelete(true)}>Xóa</button>}</div>
      </>}
      {confirmDelete && <div className="lesson-comment__confirm" role="group" aria-label="Xác nhận xóa bình luận"><span>Xóa bình luận này?</span><button type="button" disabled={busy} onClick={() => setConfirmDelete(false)}>Giữ lại</button><button type="button" disabled={busy} onClick={async () => { if (await act(() => onDelete(item))) setConfirmDelete(false); }}>Xóa bình luận</button></div>}
      {error && <p className="lesson-discussion__error" role="alert">{error}</p>}
    </div>
  </article>;
}

export default function LessonDiscussion({ courseId, lessonId, playing, time, duration, onSeek, onSummary }) {
  const { currentUser } = useAuth();
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState('');
  const [page, setPage] = useState({ items: [], nextCursor: null });
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState('');
  const [sort, setSort] = useState('newest');
  const [replies, setReplies] = useState({});
  const [reply, setReply] = useState(null);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState('');
  const [postTarget, setPostTarget] = useState(null);
  const [busy, setBusy] = useState({});
  const locks = useRef(new Set());
  const alive = useRef(true);
  const commentsRef = useRef(null);
  const listVersion = useRef(0);
  const [linkNotice,setLinkNotice] = useState('');
  const linkedComment = useRef(null);
  const tokenRef = useRef(null);
  const watchRef = useRef({ seconds: 0, sent: false, pending: false, retryAt: 0, attempts: 0 });
  const request = useCallback((path, options) => lessonInteractionRequest(courseId, lessonId, path, options), [courseId, lessonId]);
  useEffect(() => { onSummary?.(summary); }, [summary,onSummary]);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const readSummary = useCallback(async signal => {
    try { const data = await request('/engagement', { signal }); if (alive.current) { tokenRef.current = data.viewToken; setSummary(data); setSummaryError(''); } }
    catch (error) { if (error.name !== 'AbortError' && alive.current) setSummaryError(errorMessage(error)); }
  }, [request]);
  useEffect(() => { const controller = new AbortController(); readSummary(controller.signal); return () => controller.abort(); }, [readSummary, currentUser?.id]);
  const readComments = useCallback(async (cursor = null, signal) => {
    const version = ++listVersion.current;
    setLoading(true); setListError('');
    try {
      const data = await request(`/comments?sort=${sort}${cursor ? `&cursor=${cursor}` : ''}`, { signal });
      if (alive.current && !signal?.aborted && listVersion.current === version) setPage(previous => ({ ...data, items: cursor ? [...previous.items, ...data.items.filter(item => !previous.items.some(old => old.id === item.id))] : data.items }));
    } catch (error) { if (error.name !== 'AbortError' && alive.current && listVersion.current === version) setListError(errorMessage(error)); }
    finally { if (alive.current && !signal?.aborted && listVersion.current === version) setLoading(false); }
  }, [request, sort]);
  useEffect(() => { const controller = new AbortController(); setPage({ items: [], nextCursor: null }); readComments(null, controller.signal); return () => controller.abort(); }, [readComments, currentUser?.id]);
  useEffect(() => {
    if (loading) return;
    const params=new URLSearchParams(window.location.search),commentId=params.get('comment');
    if (params.get('lesson')!==lessonId || !/^[a-f\d]{24}$/i.test(commentId || '') || linkedComment.current===commentId) return;
    const controller=new AbortController();
    request(`/comments/${commentId}/context`,{signal:controller.signal}).then(data=>{
      if (controller.signal.aborted) return;
      linkedComment.current=commentId;
      setPage(value=>({...value,items:value.items.some(item=>item.id===data.root.id)?value.items:[data.root,...value.items]}));
      if (data.target.parentId) setReplies(value=>({...value,[data.root.id]:{open:true,items:[data.target],nextCursor:null}}));
      requestAnimationFrame(()=>{
        const target=document.getElementById(`lesson-comment-${commentId}`);
        target?.scrollIntoView({block:'center',behavior:'instant'});target?.focus({preventScroll:true});
      });
    }).catch(error=>{if(error.name!=='AbortError'){linkedComment.current=commentId;setLinkNotice(errorMessage(error));}});
    return ()=>controller.abort();
  },[loading,lessonId,request]);
  // Actual visible playback time, independent of seeking or playback speed.
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = window.setInterval(async () => {
      const now = performance.now(), elapsed = now - last; last = now;
      const watch = watchRef.current;
      if (document.visibilityState !== 'visible') return;
      watch.seconds += Math.min(elapsed, 1500) / 1000;
      if (watch.seconds < 30 || watch.sent || watch.pending || !tokenRef.current || Date.now() < watch.retryAt || watch.attempts >= 4) return;
      watch.pending = true;
      try {
        const data = await request('/views', { method: 'POST', body: { viewToken: tokenRef.current } });
        watch.sent = true; if (alive.current) setSummary(previous => ({ ...previous, viewCount:data.viewCount }));
      } catch { watch.attempts += 1; watch.retryAt = Date.now() + 30000 * watch.attempts; }
      finally { watch.pending = false; }
    }, 1000);
    return () => clearInterval(timer);
  }, [playing, request]);
  const mutate = async (key, work) => {
    if (locks.current.has(key)) return;
    locks.current.add(key); setBusy(value => ({ ...value, [key]: true }));
    try { return await work(); }
    finally { locks.current.delete(key); if (alive.current) setBusy(value => ({ ...value, [key]: false })); }
  };
  const updateComment = data => {
    const replace = items => items.map(item => item.id === data.id ? { ...item, ...data } : item);
    setPage(value => ({ ...value, items: replace(value.items) }));
    setReplies(value => Object.fromEntries(Object.entries(value).map(([key, thread]) => [key, { ...thread, items: replace(thread.items || []) }])));
  };
  const loadReplies = async (rootId, append = false) => {
    if (locks.current.has(`replies:${rootId}`)) return;
    return mutate(`replies:${rootId}`, async () => {
      const previous = replies[rootId];
      setReplies(value => ({ ...value, [rootId]: { ...value[rootId], open: true, error: '' } }));
      try {
        const data = await request(`/comments/${rootId}/replies${append && previous?.nextCursor ? `?cursor=${previous.nextCursor}` : ''}`);
        if (alive.current) setReplies(value => ({ ...value, [rootId]: { ...data, open: true, items: append ? [...(value[rootId]?.items || []), ...data.items.filter(item => !value[rootId]?.items?.some(old => old.id === item.id))] : data.items } }));
      } catch (error) { if (alive.current) setReplies(value => ({ ...value, [rootId]: { ...value[rootId], error: errorMessage(error) } })); }
    });
  };
  const startReply = (item, rootId) => {
    if (!currentUser) return login();
    setPostError(''); setReply({ ...item, rootId });
  };
  const submit = async input => {
    if (locks.current.has('post')) return false;
    return mutate('post', async () => {
      setPosting(true); setPostError(''); setPostTarget(input.parentId);
      try {
        const data = await request('/comments', { method: 'POST', body: input });
        if (!alive.current) return false;
        setSummary(value => ({ ...value, ...data, comment: undefined }));
        if (input.parentId && reply) { await loadReplies(reply.rootId); setReply(null); }
        await readComments(); return true;
      } catch (error) { if (alive.current) setPostError(errorMessage(error)); return false; }
      finally { if (alive.current) setPosting(false); }
    });
  };
  const commentActions = {
    onHeart: item => {
      if (!currentUser) return login();
      return mutate(item.id, async () => updateComment(await request(`/comments/${item.id}/heart`, { method: 'PUT', body: { liked: !item.liked } })));
    },
    onEdit: (id, content) => mutate(id, async () => {
      const data = await request(`/comments/${id}`, { method: 'PUT', body: { content } });
      updateComment(data.comment);
    }),
    onDelete: item => mutate(item.id, async () => {
      const data = await request(`/comments/${item.id}`, { method: 'DELETE' });
      setSummary(value => ({ ...value, ...data }));
      if (item.parentId) await loadReplies(item.parentId);
      await readComments();
      if (reply?.id === item.id) setReply(null);
    })
  };
  return <section className="lesson-discussion" aria-label="Tương tác bài giảng">
    <div className="lesson-discussion__engagement"><div className="lesson-discussion__views"><strong>{summary ? count(summary.viewCount) : '—'} lượt xem</strong><span>Trên M4A · {summary ? count(summary.heartCount) : '—'} lượt tim</span></div><div className="lesson-discussion__quick-actions"><button type="button" className="lesson-discussion__heart" disabled={busy.video || !summary} aria-pressed={Boolean(summary?.liked)} onClick={async () => {
      if (!currentUser) return login();
      setSummaryError('');
      try { await mutate('video', async () => { const data = await request('/heart', { method: 'PUT', body: { liked: !summary.liked } }); if (alive.current) setSummary(value => ({ ...value, ...data })); }); }
      catch (error) { setSummaryError(errorMessage(error)); }
    }}><Heart size={17} fill={summary?.liked ? 'currentColor' : 'none'}/>{summary?.liked ? 'Đã thả tim' : 'Thả tim'}<span className="lesson-discussion__heart-count">{summary ? count(summary.heartCount) : '—'}</span></button><button type="button" className="lesson-discussion__jump" onClick={() => commentsRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })}><MessageSquare size={17}/>{summary ? count(summary.commentCount) : '—'}<ArrowDown size={14}/></button></div></div>
    {summaryError && <div className="lesson-discussion__error" role="status">{summaryError}<button type="button" onClick={() => readSummary()}>Thử lại</button></div>}
    <div className="lesson-discussion__conversation" ref={commentsRef}>
      <header className="lesson-discussion__heading"><div><span>HỌC & TRAO ĐỔI</span><h3>Bình luận <small>{summary ? count(summary.commentCount) : '—'}</small></h3></div><CommentSort value={sort} disabled={loading || posting} onChange={setSort}/></header>
      <Composer user={currentUser} time={time} busy={posting} error={!postTarget ? postError : ''} onSubmit={submit}/>
      <div className="lesson-discussion__list" aria-busy={loading}>
        {linkNotice && <p className="lesson-discussion__error" role="status">{linkNotice}</p>}
        {page.items.map(item => <div className="lesson-discussion__thread" key={item.id}>
          <Comment item={item} duration={duration} onSeek={onSeek} onReply={target => startReply(target, item.id)} busy={busy[item.id]} {...commentActions}/>
          {(item.replyCount > 0 || replies[item.id]?.open) && <div className="lesson-discussion__replies-toggle"><button type="button" disabled={busy[`replies:${item.id}`]} aria-expanded={Boolean(replies[item.id]?.open)} onClick={() => replies[item.id]?.open ? setReplies(value => ({ ...value, [item.id]: { ...value[item.id], open: false } })) : loadReplies(item.id)}>{busy[`replies:${item.id}`] ? <Loader2 size={15} className="learning-spin"/> : replies[item.id]?.open ? <ChevronUp size={15}/> : <ChevronDown size={15}/>} {replies[item.id]?.open ? 'Ẩn câu trả lời' : `${count(item.replyCount)} câu trả lời`}</button></div>}
          {replies[item.id]?.open && <div className="lesson-discussion__replies">{replies[item.id]?.items?.map(child => <Comment key={child.id} item={child} duration={duration} onSeek={onSeek} onReply={target => startReply(target, item.id)} busy={busy[child.id]} {...commentActions}/>)}{replies[item.id]?.error && <p className="lesson-discussion__error" role="alert">{replies[item.id].error}<button type="button" onClick={() => loadReplies(item.id)}>Thử lại</button></p>}{replies[item.id]?.nextCursor && <button type="button" className="lesson-discussion__text-button" disabled={busy[`replies:${item.id}`]} onClick={() => loadReplies(item.id, true)}>Xem thêm câu trả lời</button>}</div>}
          {reply?.rootId === item.id && <div className="lesson-discussion__reply-composer"><Composer key={reply.id} user={currentUser} reply={reply} time={time} busy={posting} error={postTarget === reply.id ? postError : ''} onCancel={() => { if (!posting) { setReply(null); setPostError(''); } }} onSubmit={submit}/></div>}
        </div>)}
        {loading && <p className="lesson-discussion__status" role="status"><Loader2 size={17} className="learning-spin"/> Đang tải bình luận…</p>}
        {listError && <p className="lesson-discussion__error" role="alert">{listError}<button type="button" onClick={() => readComments(page.nextCursor)}>Thử lại</button></p>}
        {!loading && !listError && !page.items.length && <div className="lesson-discussion__empty"><div><h4>Cuộc trao đổi bắt đầu từ bạn.</h4><p>Hỏi một câu, chia sẻ cách hiểu hoặc để lại mốc thời gian cần giải thích.</p></div></div>}
        {!loading && page.nextCursor && <button type="button" className="lesson-discussion__load" onClick={() => readComments(page.nextCursor)}>Xem thêm bình luận <ChevronDown size={15}/></button>}
      </div>
    </div>
  </section>;
}
