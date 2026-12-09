import { useEffect,useRef,useState } from 'react';
import { CalendarDays,X } from 'lucide-react';
import { useStudyProgress } from '../../contexts/StudyActivityContext';
import StudyExamCountdown from './StudyExamCountdown';
import { STUDY_EXAM_OPEN_EVENT } from '../../features/help/welcomeEvents';
import useExclusiveOverlay from '../../hooks/useExclusiveOverlay';
import '../../assets/styles/StudyProgress.css';

export default function StudyExamDock() {
  const study=useStudyProgress();
  const [open,setOpen]=useState(false),[now,setNow]=useState(Date.now);
  const root=useRef(null),trigger=useRef(null),offset=useRef(0);
  useExclusiveOverlay(open,()=>setOpen(false),{hostRef:root});
  useEffect(()=>{const show=()=>setOpen(true);window.addEventListener(STUDY_EXAM_OPEN_EVENT,show);return()=>window.removeEventListener(STUDY_EXAM_OPEN_EVENT,show);},[]);
  useEffect(()=>{if(study.progress?.serverTime)offset.current=Date.parse(study.progress.serverTime)-Date.now();},[study.progress?.serverTime]);
  useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()+offset.current),1000);return()=>clearInterval(timer);},[]);
  useEffect(()=>{
    if(!open)return;
    const outside=event=>{if(!root.current?.contains(event.target))setOpen(false);};
    document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside);
  },[open]);
  const exams=study.progress?.exams || [],exam=exams.find(item=>Date.parse(item.examAt)>now) || exams.at(-1);
  const seconds=exam?Math.max(0,Math.ceil((Date.parse(exam.examAt)-now)/1000)):0;
  const pad=value=>String(value).padStart(2,'0');
  const remaining=`${Math.floor(seconds/86400)} ngày · ${pad(Math.floor(seconds%86400/3600))}:${pad(Math.floor(seconds%3600/60))}:${pad(seconds%60)}`;
  const caption=!study.signedIn?'Lịch thi của bạn':exam?exam.title:'Kỳ thi sắp tới';
  const summary=!study.signedIn?'Đăng nhập để xem':study.loading?'Đang tải lịch thi…':!study.progress&&study.error?'Tải lại lịch thi':exam?(seconds?remaining:'Đã đến giờ thi'):'Thêm lịch thi';
  return <aside className={`study-exam-dock study-session-status ${open?'overlay-popover-active':''}`} ref={root} aria-label="Đếm ngược kỳ thi" onKeyDown={event=>{
    if(event.key==='Escape' && open){event.preventDefault();event.stopPropagation();setOpen(false);trigger.current?.focus();}
  }}><button type="button" ref={trigger} className="study-exam-dock__trigger" aria-expanded={open} title={caption} onClick={()=>setOpen(value=>!value)}><CalendarDays size={18}/><span><span>{caption}</span><strong>{summary}</strong></span></button>
    {open&&<div className="study-exam-dock__panel"><button type="button" className="study-exam-dock__close" aria-label="Đóng lịch thi" onClick={()=>setOpen(false)}><X size={17}/></button>{study.signedIn?<StudyExamCountdown/>:<><h4>Đếm ngược đến kỳ thi.</h4><p>Lịch thi được lưu theo tài khoản. Đăng nhập lại để tiếp tục theo dõi lịch đã lưu.</p><button type="button" className="study-session-status__login" onClick={()=>window.dispatchEvent(new Event('ueh-tcc-open-login'))}>Đăng nhập</button></>}</div>}
  </aside>;
}
