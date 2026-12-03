import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Camera, Check, CheckCheck, Clock3, FileUp, MessageSquare, Send, Trash2 } from 'lucide-react';
import MathRenderer from './ClassroomMath';
import PrivatePaperViewer from './PrivatePaperViewer';
import MultipleChoiceReview from './MultipleChoiceReview';
import { ClassroomFrame, ClassroomLeaveGuard, ConfirmDialog, Notice, ResourceState, SaveStatus } from './Shared';
import { classroomRequest, dateLabel, scoreLabel, uploadPaper, useClassroomAction, useClassroomResource } from './api';

// One request at a time, with a server version: rapid clicks cannot save out of order.
function useAnswerDraft(attempt) {
  const [answers, setAnswers] = useState(attempt.answers || {}), [status, setStatus] = useState('saved'), [error, setError] = useState(''), [time, setTime] = useState(null), [conflicted, setConflicted] = useState(false);
  const latest = useRef(attempt.answers || {}), saved = useRef(JSON.stringify(attempt.answers || {})), version = useRef(attempt.answerVersion);
  const timer = useRef(null), pending = useRef(null), conflict = useRef(false), live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; clearTimeout(timer.current); }; }, []);
  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    if (pending.current) await pending.current;
    if (conflict.current) throw new Error('Bài đã thay đổi ở tab khác. Tải lại để dùng bản lưu mới nhất.');
    while (saved.current !== JSON.stringify(latest.current)) {
      const sent = { ...latest.current }, signature = JSON.stringify(sent);
      if (live.current) { setStatus('saving'); setError(''); }
      const save = (async () => {
        try {
          let result;
          try { result = await classroomRequest(`/attempts/${attempt.id}/answers`, { answers: sent, version: version.current }, 'PUT'); }
          catch (failure) {
            if (failure.code !== 'ANSWERS_CHANGED') throw failure;
            // A lost response can mean the previous write succeeded. A different
            // payload is a genuine conflict and must never overwrite another tab.
            const fresh = await classroomRequest(`/attempts/${attempt.id}`);
            if (fresh.attempt.status !== 'IN_PROGRESS' || JSON.stringify(fresh.attempt.answers) !== signature) { conflict.current = true; if (live.current) setConflicted(true); throw failure; }
            result = { answerVersion: fresh.attempt.answerVersion };
          }
          version.current = result.answerVersion; saved.current = signature;
          if (live.current) { setTime(Date.now()); setStatus(saved.current === JSON.stringify(latest.current) ? 'saved' : 'dirty'); }
        } catch (failure) { if (live.current) { setError(failure.message); setStatus('dirty'); } throw failure; }
      })();
      pending.current = save;
      try { await save; } finally { if (pending.current === save) pending.current = null; }
    }
    return version.current;
  }, [attempt.id]);
  const choose = (id, answer) => {
    if (conflict.current) return;
    latest.current = { ...latest.current, [id]: answer }; setAnswers(latest.current); setStatus('dirty');
    clearTimeout(timer.current); timer.current = setTimeout(() => flush().catch(() => {}), 750);
  };
  return { answers, choose, flush, status, error, time, isDirty: () => saved.current !== JSON.stringify(latest.current) || Boolean(pending.current), conflict: conflicted };
}
export default function AttemptWorkspace() {
  const { attemptId } = useParams(), resource = useClassroomResource(`/attempts/${attemptId}`);
  return <ClassroomFrame wide title={resource.data?.attempt.snapshot.title || 'Bài làm của bạn'} back={resource.data ? `/classroom/${resource.data.classroom.id}` : '/classroom'} backLabel={resource.data?.classroom.title || 'Về lớp học'}><ResourceState resource={resource}>{resource.data && <StudentAttempt key={attemptId} initial={resource.data}/>}</ResourceState></ClassroomFrame>;
}
function StudentAttempt({ initial }) {
  const location = useLocation();
  const [data, setData] = useState(initial), [selected, setSelected] = useState(initial.attempt.snapshot.questions[0]?.id), [activeFile, setActiveFile] = useState(null);
  const [clock, setClock] = useState(() => Date.now()), [offset, setOffset] = useState(() => new Date(initial.serverNow).getTime() - Date.now());
  const [uploading, setUploading] = useState(''), [uploadError, setUploadError] = useState(''), [confirm, setConfirm] = useState(false), [remove, setRemove] = useState(null), [refreshError, setRefreshError] = useState('');
  const work = useClassroomAction(), attempt = data.attempt, draft = useAnswerDraft(initial.attempt), camera = useRef(null), uploader = useRef(null), uploadLock = useRef(false);
  const remaining = Math.max(0, Math.ceil((new Date(attempt.deadlineAt).getTime() - clock - offset) / 1000));
  const locked = attempt.status !== 'IN_PROGRESS' || remaining <= 0 || data.teacher;
  const questions = attempt.snapshot.questions, question = questions.find(row => row.id === selected) || questions[0], number = questions.indexOf(question) + 1;
  const questionFiles = attempt.files.filter(row => row.questionId === question.id), file = questionFiles.find(row => row.id === activeFile) || questionFiles[0];
  const refresh = useCallback(async () => {
    try {
      const fresh = await classroomRequest(`/attempts/${initial.attempt.id}`);
      setOffset(new Date(fresh.serverNow).getTime() - Date.now()); setRefreshError('');
      setData(previous => ({ ...fresh, attempt: { ...fresh.attempt, files: fresh.attempt.files, answers: fresh.attempt.status === 'SUBMITTED' ? fresh.attempt.answers : previous.attempt.answers } }));
      return fresh;
    } catch (failure) { setRefreshError(failure.message); return null; }
  }, [initial.attempt.id]);
  useEffect(() => { const timer = setInterval(() => setClock(Date.now()), 1000); return () => clearInterval(timer); }, []);
  useEffect(() => { const timer = setInterval(refresh, 25000); return () => clearInterval(timer); }, [refresh]);
  useEffect(() => { if (location.hash !== '#nhan-xet-giang-vien') return; const timer=setTimeout(refresh,0); return () => clearTimeout(timer); }, [location.key, location.hash, refresh]);
  useEffect(() => { if (remaining !== 0 || attempt.status !== 'IN_PROGRESS') return; const timer = setTimeout(refresh, 0); return () => clearTimeout(timer); }, [remaining, attempt.status, refresh]);
  useEffect(() => {
    const warn = event => { if (attempt.status === 'IN_PROGRESS' && (draft.isDirty() || uploadLock.current)) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn);
  });
  const upload = async files => {
    if (!files.length || locked || uploadLock.current) return;
    uploadLock.current = true; setUploadError('');
    const qid = question.id;
    try {
      for (const next of files) {
        setUploading(next.name);
        const added = await uploadPaper(attempt.id, qid, next);
        setData(previous => ({ ...previous, attempt: { ...previous.attempt, files: [...previous.attempt.files.filter(item => item.id !== added.id), added] } }));
        setActiveFile(added.id);
      }
    } catch (failure) { setUploadError(`${failure.message} Các tệp đã tải thành công vẫn được giữ lại. Kiểm tra danh sách trước khi thử lại.`); await refresh(); }
    finally { uploadLock.current = false; setUploading(''); if (camera.current) camera.current.value = ''; if (uploader.current) uploader.current.value = ''; }
  };
  const submit = async () => {
    if (uploadLock.current) return;
    const result = await work.run(async () => { const version = await draft.flush(); return classroomRequest(`/attempts/${attempt.id}/submit`, { version }); });
    if (result) { setConfirm(false); await refresh(); }
  };
  const removeFile = async () => {
    const result = await work.run(() => classroomRequest(`/attempts/${attempt.id}/files/${remove.id}/remove`, {}));
    if (result) { setData(previous => ({ ...previous, attempt: { ...previous.attempt, files: previous.attempt.files.filter(row => row.id !== remove.id) } })); setRemove(null); }
  };
  if (data.teacher) return <div className="cr-empty"><h2>Bạn đang xem bằng tài khoản giáo viên</h2><Link className="cr-button cr-primary" to={`/classroom/${attempt.classroomId}/assessments/${attempt.assessmentId}/grade`}>Mở bàn chấm bài <ArrowRight size={16}/></Link></div>;
  if (attempt.status === 'SUBMITTED') return <SubmissionResult key={`${attempt.gradeVersion}:${location.key}`} {...{ data, refresh }}/>;
  const answered = Object.keys(draft.answers).length, essaysWithFiles = new Set(attempt.files.map(row => row.questionId)).size;
  return <><ClassroomLeaveGuard when={draft.status !== 'saved' || Boolean(uploading)}/><div className="cr-local-toolbar"><div className="cr-toolbar-meta"><span className="cr-live-dot"/>Đang làm bài<SaveStatus status={draft.status} time={draft.time} error={draft.error}/></div><div className="cr-actions"><span className={`cr-timer ${remaining < 600 ? 'is-urgent' : ''}`} role="timer" aria-label="Thời gian còn lại"><Clock3 size={17}/>{String(Math.floor(remaining / 3600)).padStart(2, '0')}:{String(Math.floor(remaining / 60) % 60).padStart(2, '0')}:{String(remaining % 60).padStart(2, '0')}</span><button className="cr-button cr-primary" disabled={locked || work.busy || Boolean(uploading)} onClick={() => setConfirm(true)}><Send size={15}/>Nộp bài</button></div></div>
    <Notice error={draft.error}/>{draft.error && <div className="cr-recovery-actions">{!draft.conflict && <button className="cr-button" onClick={() => draft.flush().catch(() => {})}>Lưu lại lựa chọn</button>}<button className="cr-text-button" onClick={() => window.location.reload()}>Tải lại bản trên máy chủ</button></div>}<Notice error={work.error || uploadError || refreshError}/>{remaining === 0 && <Notice message="Đã hết giờ. Máy chủ đang khóa phần bài đã lưu; tệp chưa tải xong không được tính là đã nộp."/>}
    <div className="cr-attempt-layout"><aside className="cr-attempt-rail"><p className="cr-eyebrow">Tiến độ bài làm</p><strong>{answered}/10 <span>trắc nghiệm</span></strong><div className="cr-question-grid">{questions.filter(row => row.type === 'MC').map((row, index) => <button key={row.id} className={`${selected === row.id ? 'is-selected' : ''} ${draft.answers[row.id] !== undefined ? 'is-answered' : ''}`} onClick={() => { setSelected(row.id); setActiveFile(null); }} aria-label={`Câu ${index + 1}${draft.answers[row.id] !== undefined ? ', đã chọn đáp án' : ''}`}>{index + 1}</button>)}</div><strong>{essaysWithFiles}/{questions.filter(row => row.type === 'ESSAY').length} <span>tự luận có tệp</span></strong><div className="cr-essay-links">{questions.filter(row => row.type === 'ESSAY').map((row, index) => <button key={row.id} className={selected === row.id ? 'is-selected' : ''} onClick={() => { setSelected(row.id); setActiveFile(null); }}><span>Câu {index + 11}</span><small>{attempt.files.filter(item => item.questionId === row.id).length} tệp</small></button>)}</div><p className="cr-help">Không cần gõ lại bài tự luận. Viết trên giấy, chụp rõ từng trang và tải lên đúng câu.</p><p className="cr-help">Hạn nộp<br/><strong>{dateLabel(attempt.deadlineAt)}</strong></p></aside>
    <article className="cr-answer-sheet"><div className="cr-question-heading"><div><p className="cr-eyebrow">{question.type === 'MC' ? 'Trắc nghiệm · một đáp án' : 'Tự luận · bài viết tay'}</p><h2>Câu {number}</h2></div><span className="cr-points-label">{scoreLabel(question.points)} điểm</span></div><MathRenderer text={question.prompt}/>{question.type === 'MC' ? <fieldset className="cr-answer-options" disabled={locked || work.busy}><legend className="cr-sr-only">Chọn đáp án câu {number}</legend>{question.options.map((option, index) => <label className={draft.answers[question.id] === index ? 'is-selected' : ''} key={index}><input type="radio" name={question.id} checked={draft.answers[question.id] === index} onChange={() => draft.choose(question.id, index)}/><span className="cr-option-letter">{'ABCD'[index]}</span><MathRenderer text={option}/>{draft.answers[question.id] === index && <Check size={18}/>}</label>)}</fieldset> : <section className="cr-upload-section"><div className="cr-upload-zone"><FileUp size={26}/><div><h3>Đính kèm bài làm câu {number}</h3><p>Ảnh JPG, PNG, WebP hoặc PDF · tối đa 20 MB/tệp</p></div><div className="cr-actions"><button className="cr-button" disabled={locked || Boolean(uploading) || work.busy} onClick={() => camera.current.click()}><Camera size={17}/>Chụp ảnh</button><button className="cr-button cr-primary" disabled={locked || Boolean(uploading) || work.busy} onClick={() => uploader.current.click()}><FileUp size={17}/>Chọn ảnh / PDF</button></div><input ref={camera} className="cr-sr-only" tabIndex={-1} type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={event => upload([...event.target.files])}/><input ref={uploader} className="cr-sr-only" tabIndex={-1} type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple onChange={event => upload([...event.target.files])}/></div>{uploading && <p className="cr-upload-progress" role="status">Đang tải {uploading}… Giữ trang này mở cho đến khi tệp xuất hiện bên dưới.</p>}<FileTabs files={questionFiles} active={file?.id} onSelect={setActiveFile} onRemove={!locked && !uploading && !work.busy ? setRemove : null}/>{file ? <PrivatePaperViewer attemptId={attempt.id} file={file} readOnly/> : <p className="cr-upload-hint">Chưa có tệp cho câu này. Chụp đủ phần đầu, lời giải và kết quả; kiểm tra ảnh không mờ hoặc bị cắt.</p>}<p className="cr-help">Thứ tự ảnh là thứ tự tải lên. Tối đa 8 tệp mỗi câu, 80 MB cho cả bài. Tệp chỉ hiển thị khi máy chủ đã nhận thành công.</p></section>}
    <footer className="cr-question-navigation"><button className="cr-button" disabled={number === 1} onClick={() => { setSelected(questions[number - 2].id); setActiveFile(null); }}><ArrowLeft size={15}/>Câu trước</button><span>{number} / {questions.length}</span><button className="cr-button" disabled={number === questions.length} onClick={() => { setSelected(questions[number].id); setActiveFile(null); }}>Câu tiếp<ArrowRight size={15}/></button></footer></article></div>
    {confirm && <ConfirmDialog title="Kiểm tra trước khi nộp" busy={work.busy} onClose={() => setConfirm(false)} onConfirm={submit} label="Nộp bài chính thức">Bạn đã chọn {answered}/10 câu trắc nghiệm và đính kèm bài cho {essaysWithFiles}/{questions.filter(row => row.type === 'ESSAY').length} câu tự luận. Sau khi nộp, bạn không thể sửa đáp án hoặc thay tệp. {answered < 10 || essaysWithFiles < questions.filter(row => row.type === 'ESSAY').length ? 'Vẫn còn phần chưa làm; bạn có thể quay lại kiểm tra.' : 'Các tệp đã tải được giữ cùng bài nộp.'}</ConfirmDialog>}
    {remove && <ConfirmDialog title="Xóa tệp khỏi câu này?" busy={work.busy} onClose={() => setRemove(null)} onConfirm={removeFile} label="Xóa tệp" danger>{remove.name}. Bạn có thể tải tệp khác lên khi bài vẫn còn thời gian.</ConfirmDialog>}
  </>;
}
export function FileTabs({ files, active, onSelect, onRemove }) {
  if (!files.length) return null;
  return <div className="cr-file-tabs">{files.map((file, index) => <div key={file.id} className={file.id === active ? 'is-selected' : ''}><button onClick={() => onSelect(file.id)} title={file.name}><span>{String(index + 1).padStart(2, '0')}</span>{file.name}</button>{onRemove && <button className="cr-icon-button" aria-label={`Xóa ${file.name}`} onClick={() => onRemove(file)}><Trash2 size={14}/></button>}</div>)}</div>;
}

function SubmissionResult({ data, refresh }) {
  const { attempt, solutionsReleased } = data;
  const essays = attempt.snapshot.questions.filter(row => row.type === 'ESSAY');
  const [questionId, setQuestionId] = useState(essays[0]?.id), [activeFile, setActiveFile] = useState(null), [request, setRequest] = useState('');
  const work = useClassroomAction(), published = attempt.gradeState === 'PUBLISHED';
  const [activeSection, setActiveSection] = useState(() => published || data.mcAnswersVisible === false || window.location.hash === '#nhan-xet-giang-vien' ? 'ESSAY' : 'MC');
  const question = essays.find(row => row.id === questionId), questionNumber = attempt.snapshot.questions.findIndex(row => row.id === questionId) + 1;
  const files = attempt.files.filter(row => row.questionId === questionId), file = files.find(row => row.id === activeFile) || files[0];
  const grading = attempt.grading || {};
  const chooseQuestion = id => { setQuestionId(id); setActiveFile(null); };
  useEffect(() => {
    if (!published || window.location.hash !== '#nhan-xet-giang-vien') return;
    const timer = setTimeout(() => document.getElementById('nhan-xet-giang-vien')?.scrollIntoView({ block: 'start' }), 100);
    return () => clearTimeout(timer);
  }, [published]);
  const ask = async event => { event.preventDefault(); const result = await work.run(() => classroomRequest(`/attempts/${attempt.id}/regrade`, { message: request }), 'Đã gửi yêu cầu xem lại cho giáo viên.'); if (result) { setRequest(''); refresh(); } };
  const mcMax = attempt.snapshot.questions.filter(row => row.type === 'MC').reduce((sum, row) => sum + row.points, 0);
  return <div className="cr-result">
    <header className="cr-result-heading"><CheckCheck size={25}/><div><h2>{published ? 'Kết quả bài thi' : 'Đã nhận bài nộp'}</h2><p>{dateLabel(attempt.submittedAt)} · {attempt.submissionReason === 'TIME' ? 'Nộp khi hết giờ' : 'Đã nộp'} · {attempt.files.length} tệp bài viết tay</p></div><div className="cr-result-total"><span>Tổng điểm</span><strong>{published ? scoreLabel(attempt.summary?.totalScore) : 'Chờ chấm'}{published && <small> / 10</small>}</strong></div></header>
    <div className="cr-result-tabs" role="tablist" aria-label="Phần bài thi" onKeyDown={event => { if (['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) { event.preventDefault(); const next=event.key==='Home'?'MC':event.key==='End'?'ESSAY':activeSection==='MC'?'ESSAY':'MC'; setActiveSection(next); document.getElementById(`cr-result-tab-${next}`)?.focus(); } }}>
      <button role="tab" id="cr-result-tab-MC" aria-selected={activeSection==='MC'} aria-controls="cr-result-mc-panel" tabIndex={activeSection==='MC'?0:-1} onClick={()=>setActiveSection('MC')}><Check size={17}/><span>Trắc nghiệm</span><strong>{scoreLabel(attempt.mcScore)}<small> / {scoreLabel(mcMax)}</small></strong></button>
      <button role="tab" id="cr-result-tab-ESSAY" aria-selected={activeSection==='ESSAY'} aria-controls="nhan-xet-giang-vien" tabIndex={activeSection==='ESSAY'?0:-1} onClick={()=>setActiveSection('ESSAY')}><MessageSquare size={17}/><span>Tự luận & lời chữa</span><strong>{published?scoreLabel(attempt.summary?.essayScore):'Chờ chấm'}{published&&<small> / {scoreLabel(essays.reduce((sum,row)=>sum+row.points,0))}</small>}</strong></button>
    </div>
    <section id="cr-result-mc-panel" className="cr-result-panel" role="tabpanel" aria-labelledby="cr-result-tab-MC" hidden={activeSection!=='MC'}><MultipleChoiceReview questions={attempt.snapshot.questions} answers={attempt.answers} review={attempt.mcReview}/></section>
    <section id="nhan-xet-giang-vien" className="cr-result-panel" role="tabpanel" aria-labelledby="cr-result-tab-ESSAY" hidden={activeSection!=='ESSAY'}>
    {published && <section className="cr-instructor-feedback" aria-labelledby="cr-feedback-title"><div className="cr-feedback-heading"><MessageSquare size={19}/><h3 id="cr-feedback-title">Nhận xét chung</h3></div>{grading.note?.trim() ? <p>{grading.note}</p> : <p className="cr-help">Nhận xét và dấu chữa của giảng viên nằm trong từng câu bên dưới.</p>}</section>}
    <section className="cr-result-essays" id="cr-essay-review"><div className="cr-section-heading"><div><p>{published ? 'Chọn câu để xem nhận xét, dấu chữa và điểm từng ý.' : 'Bạn vẫn có thể kiểm tra các tệp đã nộp. Điểm và dấu chữa xuất hiện khi giáo viên công bố.'}</p></div></div>
      <div className="cr-essay-review-tabs" role="group" aria-label="Chọn câu tự luận để xem">{essays.map(row => <button key={row.id} aria-pressed={row.id === questionId} className={row.id === questionId ? 'is-selected' : ''} onClick={() => chooseQuestion(row.id)}><strong>Câu {attempt.snapshot.questions.findIndex(item => item.id === row.id) + 1}</strong><span>{published ? `${scoreLabel(Object.values(grading.scores?.[row.id] || {}).reduce((sum, value) => sum + (value || 0), 0))} / ${scoreLabel(row.points)}đ` : 'Bài đã nộp'}</span>{published && grading.feedback?.[row.id]?.trim() && <MessageSquare size={15} aria-label="Có nhận xét"/>}</button>)}</div>
      {published && grading.feedback?.[questionId]?.trim() && <section className="cr-question-feedback" aria-label={`Nhận xét của giảng viên câu ${questionNumber}`}><h3><MessageSquare size={18}/>Nhận xét của giảng viên · Câu {questionNumber}</h3><p>{grading.feedback[questionId]}</p></section>}
      {question && <details className="cr-result-prompt"><summary>Đề bài câu {questionNumber}</summary><MathRenderer text={question.prompt}/></details>}
      <div className="cr-result-paper-layout"><div><FileTabs files={files} active={file?.id} onSelect={setActiveFile}/>{file ? <PrivatePaperViewer attemptId={attempt.id} file={file} annotations={grading.annotations || []} readOnly/> : <p className="cr-empty-file">Không có tệp bài làm cho câu này.</p>}</div>
        {published && question && <section className="cr-result-rubric"><h3>Điểm từng ý · Câu {questionNumber}</h3>{question.rubric?.map(row => <div key={row.id}><span>{row.label}</span><strong>{scoreLabel(grading.scores?.[question.id]?.[row.id])} / {scoreLabel(row.points)}</strong></div>)}{solutionsReleased && question.solution && <details><summary>Hướng dẫn giải</summary><MathRenderer text={question.solution}/></details>}</section>}
      </div>
    </section>
    {published && <form className="cr-regrade-form" onSubmit={ask}><h3>Cần giáo viên xem lại một phần?</h3>{attempt.regradeRequest?.status === 'OPEN' ? <p>Đã gửi: {attempt.regradeRequest.message}. Giáo viên đang xem lại.</p> : <><label>Ghi rõ câu và phần bạn muốn được giải thích<textarea rows={3} maxLength={2000} required value={request} onChange={event => setRequest(event.target.value)}/></label><button className="cr-button" disabled={work.busy}>Gửi yêu cầu xem lại</button></>}<Notice error={work.error} message={work.message}/></form>}
    </section>
    <Link className="cr-back" to={`/classroom/${data.classroom.id}`}><ArrowLeft size={16}/>Về lớp học</Link>
  </div>;
}
