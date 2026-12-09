import { useEffect,useRef,useState } from 'react';
import { CalendarDays,Check,Plus,X } from 'lucide-react';
import { useStudyProgress } from '../../contexts/StudyActivityContext';

const localInput=value=>new Date(Date.parse(value)+7*3600000).toISOString().slice(0,16);
const label=value=>new Intl.DateTimeFormat('vi-VN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(value));
export default function StudyExamCountdown() {
  const study=useStudyProgress(),exams=study.progress?.exams || [];
  const [now,setNow]=useState(Date.now),[draft,setDraft]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[confirm,setConfirm]=useState(null);
  const offset=useRef(0),lock=useRef(false);
  useEffect(()=>{if(study.progress?.serverTime)offset.current=Date.parse(study.progress.serverTime)-Date.now();},[study.progress?.serverTime]);
  useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()+offset.current),1000);return()=>clearInterval(timer);},[]);
  const exam=exams.find(item=>Date.parse(item.examAt)>now) || exams.at(-1);
  const remaining=exam?Math.max(0,Math.ceil((Date.parse(exam.examAt)-now)/1000)):0;
  const values=[Math.floor(remaining/86400),Math.floor(remaining%86400/3600),Math.floor(remaining%3600/60),remaining%60];
  const act=async work=>{
    if(lock.current)return;
    lock.current=true;setBusy(true);setError('');
    try{await work();return true;}catch(cause){setError(cause.message || 'Chưa lưu được lịch thi.');return false;}
    finally{lock.current=false;setBusy(false);}
  };
  if(!study.progress)return <section className="study-exam"><h4>Kỳ thi của bạn</h4><p role="status">{study.error?'Chưa kết nối được lịch thi trong tài khoản. Vui lòng thử tải lại.':'Đang tải lịch thi từ tài khoản…'}</p>{study.error&&<button type="button" onClick={()=>study.refresh()}>Thử lại</button>}</section>;
  return <section className="study-exam"><div className="study-exam__heading"><h4><CalendarDays size={15}/> Kỳ thi của bạn</h4><button type="button" disabled={busy || exams.length>=10} aria-label="Thêm kỳ thi" onClick={()=>{setDraft({title:'Thi cuối kỳ',time:''});setError('');}}><Plus size={15}/></button></div>
    {exam?<><h5>{exam.title}</h5><div className="study-exam__countdown" aria-label={`${values[0]} ngày ${values[1]} giờ ${values[2]} phút ${values[3]} giây`}>{values.map((value,index)=><div key={index}><strong>{String(value).padStart(2,'0')}</strong><span>{['NGÀY','GIỜ','PHÚT','GIÂY'][index]}</span></div>)}</div><p className="study-exam__date">{remaining===0?'Đã đến giờ thi · ':''}{label(exam.examAt)} (UTC+7)</p></>:<p>Thêm lịch thi để biết mình còn bao nhiêu thời gian chuẩn bị.</p>}
    {exams.length>0&&<div className="study-exam__list">{exams.map(item=><div key={item.id}><span><strong>{item.title}</strong><small>{label(item.examAt)}</small></span><button type="button" disabled={busy} onClick={()=>{setDraft({...item,time:localInput(item.examAt)});setError('');}}>Sửa</button><button type="button" disabled={busy} aria-label={`Xóa lịch ${item.title}`} onClick={()=>setConfirm(item.id)}><X size={13}/></button></div>)}</div>}
    {confirm&&<div className="study-exam__confirm"><span>Xóa lịch thi này?</span><button type="button" disabled={busy} onClick={()=>setConfirm(null)}>Giữ lại</button><button type="button" disabled={busy} onClick={async()=>{if(await act(()=>study.deleteExam(confirm)))setConfirm(null);}}>Xóa</button></div>}
    {draft&&<form className="study-exam__form" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();if(!busy)setDraft(null);}}} onSubmit={async event=>{
      event.preventDefault();
      if(await act(()=>study.saveExam({title:draft.title,examAt:new Date(`${draft.time}:00+07:00`).toISOString()},draft.id)))setDraft(null);
    }}><label>Tên kỳ thi<input autoFocus required maxLength={80} value={draft.title} disabled={busy} onChange={event=>setDraft(value=>({...value,title:event.target.value}))}/></label><label>Ngày và giờ thi · giờ Việt Nam<input required type="datetime-local" value={draft.time} disabled={busy} onChange={event=>setDraft(value=>({...value,time:event.target.value}))}/></label><div><button type="button" disabled={busy} onClick={()=>setDraft(null)}>Hủy</button><button type="submit" disabled={busy || !draft.time || !draft.title.trim()}><Check size={14}/>{busy?'Đang lưu…':'Lưu lịch thi'}</button></div></form>}
    {error&&<p role="alert" className="study-session-status__error">{error}</p>}
  </section>;
}
