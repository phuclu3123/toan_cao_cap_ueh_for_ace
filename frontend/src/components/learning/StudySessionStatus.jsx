import { useEffect,useRef,useState } from 'react';
import { Check,Clock3 } from 'lucide-react';
import { useStudyProgress } from '../../contexts/StudyActivityContext';
import { formatPlaybackTime } from '../../utils/coursePlaybackStorage';
import '../../assets/styles/StudyProgress.css';
import StudyExamCountdown from './StudyExamCountdown';
import StreakFlame from './StreakFlame';
import useExclusiveOverlay from '../../hooks/useExclusiveOverlay';

export default function StudySessionStatus({compact=false,floating=false}) {
  const study=useStudyProgress();
  const [open,setOpen]=useState(false);
  const root=useRef(null),trigger=useRef(null);
  useExclusiveOverlay(open,()=>setOpen(false),{hostRef:root});
  const previousStreak=useRef(null);
  const qualified=Boolean(study?.progress?.today===study?.today && study?.progress?.todayQualified);
  useEffect(()=>{
    const scope=`${study?.owner || 'guest'}:${study?.today}`;
    const previous=previousStreak.current;
    previousStreak.current={scope,qualified,loaded:Boolean(study?.progress)};
    if(!qualified || !previous?.loaded || previous.scope!==scope || previous.qualified
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    // Celebrate the server-confirmed transition once, never on every reload.
    const animation=trigger.current?.animate([
      {transform:'scale(1)'},{transform:'scale(1.08)',offset:.4},{transform:'scale(1)'}
    ],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
    return()=>animation?.cancel();
  },[qualified,study?.today,study?.owner,study?.progress]);
  useEffect(()=>{
    if(!open)return;
    const outside=event=>{if(!root.current?.contains(event.target))setOpen(false);};
    document.addEventListener('pointerdown',outside);
    return ()=>document.removeEventListener('pointerdown',outside);
  },[open]);
  if(!study)return null;
  const {progress,sessionSeconds,error,signedIn}=study;
  const seconds=Math.min(300,Math.floor(study.liveTodaySeconds || 0));
  const state=qualified?'lit':study.active&&seconds>0?'warming':'unlit';
  const statusLabel=!signedIn?'Đăng nhập để lưu streak':!progress?'Đang tải streak':qualified?'Đã thắp lửa hôm nay':`Chưa thắp lửa hôm nay · ${formatPlaybackTime(seconds)} / 05:00`;
  const days=Array.from({length:7},(_,index)=>{
    const value=new Date(Date.parse(`${study.today}T00:00:00Z`)-(6-index)*86400000);
    const key=value.toISOString().slice(0,10);
    return {key,label:['CN','T2','T3','T4','T5','T6','T7'][value.getUTCDay()],qualified:Boolean(progress?.days?.find(item=>item.day===key)?.qualified)};
  });
  return <div ref={root} data-streak-state={state} className={`study-session-status is-${state} ${compact?'is-compact':''} ${floating?'is-floating':''} ${open?'overlay-popover-active':''}`} onKeyDown={event=>{
    if(event.key==='Escape' && open){event.preventDefault();event.stopPropagation();setOpen(false);trigger.current?.focus();}
  }}><button type="button" ref={trigger} className="study-session-status__trigger" aria-expanded={open} title={statusLabel} aria-label={compact?`Streak ${progress?.currentStreak || 0} ngày. ${statusLabel}`:`Phiên học ${formatPlaybackTime(sessionSeconds)}, streak ${progress?.currentStreak || 0} ngày. ${statusLabel}`} onClick={()=>setOpen(value=>!value)}>
    {!compact && <><Clock3 size={15}/><span className="study-session-status__label" title="Thời gian học hôm nay, được khôi phục khi đăng nhập lại">Phiên học</span><strong>{signedIn&&!progress?'—':formatPlaybackTime(sessionSeconds)}</strong><span className="study-session-status__divider"/></>}
    <StreakFlame size={floating?28:compact?18:15} owner={study.owner} loss={progress?.streakBreak} floating={floating}/><span className="study-session-status__count">{signedIn && progress?progress.currentStreak:'—'}</span>
  </button>{open && <div className="study-session-status__panel" role="region" aria-label="Tiến độ học liên tiếp">
    <header><span>STREAK HỌC TẬP</span><strong>{signedIn && progress?progress.currentStreak:'—'} <small>ngày liên tiếp</small></strong></header>
    {signedIn&&!progress?<><p role="status">{error?'Chưa tải được tiến độ đã lưu. Vui lòng thử lại.':'Đang khôi phục tiến độ học từ tài khoản…'}</p>{error&&<button type="button" className="study-session-status__login" onClick={()=>study.refresh()}>Thử lại</button>}</>:signedIn?<><div className="study-session-status__today"><span>{qualified?'Hôm nay đã hoàn thành':seconds>=300?'Đang xác nhận streak…':'Mục tiêu hôm nay'}</span><strong>{formatPlaybackTime(seconds)} / 05:00</strong></div><progress max={300} value={seconds} aria-label="Thời gian học hôm nay"/>
      <p>Mỗi ngày đủ 5 phút xem bài giảng, luyện đề hoặc đọc tài liệu. Tính theo giờ Việt Nam.</p>
      <div className="study-week" aria-label="7 ngày học gần nhất">{days.map(day=><div key={day.key} className={`${day.qualified?'is-complete':''} ${day.key===study.today?'is-today':''}`}><span>{day.label}</span><span title={`${day.key}${day.qualified?' · Đã hoàn thành':''}`}>{day.qualified?<Check size={14}/>:new Date(`${day.key}T00:00:00Z`).getUTCDate()}</span></div>)}</div>
      <div className="study-session-status__milestones">{(progress?.milestones || [50,100,200,500,1000].map(days=>({days}))).map(item=><span key={item.days} className={item.earnedAt?'is-earned':''} title={item.earnedAt?`Đã đạt mốc ${item.days} ngày`:`Mốc ${item.days} ngày`}>{item.earnedAt&&<Check size={12}/>} {item.days}</span>)}</div>
      <footer>Kỷ lục: {progress?.longestStreak || 0} ngày · {qualified?'Đã thắp lửa hôm nay':study.active?'Đang học · tự lưu mỗi 10 giây':'Đã tạm dừng phiên học'}</footer>
      {progress?.streakBreak&&<p className="study-session-status__restart">Chuỗi {progress.streakBreak.days} ngày đã dừng. Học đủ 5 phút hôm nay để bắt đầu lại nhé.</p>}
      {error&&<div className="study-session-status__error" role="status">{error}<button type="button" onClick={()=>study.refresh()}>Thử lại</button></div>}
      <StudyExamCountdown/>
    </>:<><p>Đăng nhập để lưu streak và các mốc học tập vào tài khoản của bạn.</p><button type="button" className="study-session-status__login" onClick={()=>window.dispatchEvent(new Event('ueh-tcc-open-login'))}>Đăng nhập</button></>}
  </div>}</div>;
}
