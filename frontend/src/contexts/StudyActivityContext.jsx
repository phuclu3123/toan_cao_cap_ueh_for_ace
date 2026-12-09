import { createContext,useCallback,useContext,useEffect,useId,useMemo,useRef,useState } from 'react';
import { useAuth } from './AuthContext';
import { apiFetch,readApiJson } from '../utils/apiClient';

const Context=createContext(null);
const request=async(path='',options={})=>(await readApiJson(await apiFetch(`/api/study-progress${path}`,options))).data;
const post=(body,options={})=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),...options});
const vietnamDay=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10);

export function StudyActivityProvider({children}) {
  const {currentUser}=useAuth();
  const [sources,setSources]=useState({}),[eligible,setEligible]=useState(false);
  const [sessionSeconds,setSessionSeconds]=useState(0),[progress,setProgress]=useState(null),[error,setError]=useState('');
  const [liveTodaySeconds,setLiveTodaySeconds]=useState(0);
  const [loadedOwner,setLoadedOwner]=useState(null);
  const [today,setToday]=useState(vietnamDay);
  const liveDay=useRef(today);
  const owner=currentUser?.id || null;
  const ownerRef=useRef(owner),interaction=useRef(0);
  const flushRef=useRef(null);
  const resumeRef=useRef(null);
  const refreshVersion=useRef(0);
  const acceptProgress=useCallback(data=>{
    // A heartbeat/refresh started before a calendar edit may arrive after it.
    // Keep the newer saved calendar instead of temporarily showing it as empty.
    setProgress(previous=>previous && (previous.calendarVersion || 0)>(data.calendarVersion || 0)
      ?{...data,exams:previous.exams,calendarVersion:previous.calendarVersion}:data);
    setLoadedOwner(owner);
    const day=vietnamDay();
    if(liveDay.current!==day){liveDay.current=day;setToday(day);setLiveTodaySeconds(data.today===day?data.todaySeconds:0);setSessionSeconds(data.today===day?data.todaySeconds:0);}
    else if(data.today===day){setLiveTodaySeconds(value=>Math.max(value,data.todaySeconds));setSessionSeconds(value=>Math.max(value,data.todaySeconds));}
  },[owner]);
  const register=useCallback((key,source)=>{
    setSources(value=>({...value,[key]:source}));
    return ()=>setSources(value=>{const next={...value};delete next[key];return next;});
  },[]);
  const active=Object.values(sources).filter(source=>source.active).at(-1);
  const activityKey=active?JSON.stringify([active.kind,active.courseId,active.resourceId]):'';
  const refresh=useCallback(async(signal)=>{
    if(!owner) return;
    const version=++refreshVersion.current;
    try { const data=await request('',{signal:signal || AbortSignal.timeout(10000)});if(!signal?.aborted && version===refreshVersion.current && ownerRef.current===owner){acceptProgress(data);setError('');} }
    catch(cause){if(cause.name!=='AbortError' && version===refreshVersion.current && ownerRef.current===owner)setError(cause.message || 'Chưa đồng bộ được streak.');}
  },[owner,acceptProgress]);
  useEffect(()=>{
    // Clear account-bound progress when authentication changes; never carry a
    // previous learner's timer into the newly authenticated account.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    ownerRef.current=owner;setProgress(null);setError('');setSessionSeconds(0);setLiveTodaySeconds(0);liveDay.current=vietnamDay();
    const controller=new AbortController();refresh(AbortSignal.any([controller.signal,AbortSignal.timeout(10000)]));
    const focus=()=>refresh(controller.signal);window.addEventListener('focus',focus);
    return ()=>{controller.abort();window.removeEventListener('focus',focus);};
  },[owner,refresh]);
  useEffect(()=>{
    // Auth waits for this flush before revoking the cookie. Closing a tab also
    // sends the last heartbeat while the account's cookie is still available.
    const beforeLogout=event=>event.detail?.waitUntil?.(flushRef.current?.(true));
    const hidden=()=>{if(document.hidden)void flushRef.current?.(false);};
    const leaving=()=>{void flushRef.current?.(false);};
    const resume=()=>resumeRef.current?.();
    window.addEventListener('ueh-tcc-before-logout',beforeLogout);
    window.addEventListener('ueh-tcc-logout-failed',resume);
    document.addEventListener('visibilitychange',hidden);
    window.addEventListener('pagehide',leaving);
    return()=>{window.removeEventListener('ueh-tcc-before-logout',beforeLogout);window.removeEventListener('ueh-tcc-logout-failed',resume);document.removeEventListener('visibilitychange',hidden);window.removeEventListener('pagehide',leaving);};
  },[]);
  useEffect(()=>{
    interaction.current=performance.now();
    const interacted=()=>{interaction.current=performance.now();};
    for(const event of ['pointerdown','keydown','wheel','touchstart','focus'])window.addEventListener(event,interacted,{passive:true});
    return ()=>{for(const event of ['pointerdown','keydown','wheel','touchstart','focus'])window.removeEventListener(event,interacted);};
  },[]);
  useEffect(()=>{
    let previous=performance.now();
    const tick=()=>{
      const now=performance.now(),delta=Math.min(1.5,(now-previous)/1000);previous=now;
      if(liveDay.current!==vietnamDay()){liveDay.current=vietnamDay();setToday(liveDay.current);setLiveTodaySeconds(0);setSessionSeconds(0);}
      const studying=Boolean(activityKey && !document.hidden && document.hasFocus() && (active.kind==='video' || now-interaction.current<90000));
      setEligible(studying);
      if(studying){setSessionSeconds(value=>value+delta);setLiveTodaySeconds(value=>value+delta);}
    };
    tick();const timer=setInterval(tick,1000);
    return ()=>clearInterval(timer);
  // The key holds all scalar activity fields; do not restart the timer on playback samples.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[activityKey]);
  useEffect(()=>{
    if(!owner || !eligible || !activityKey)return;
    const [kind,courseId,resourceId]=JSON.parse(activityKey);
    const controller=new AbortController();let sessionId,busy=false,disposed=false,nextAttempt=0,loggingOut=false;
    const beat=async()=>{
      if(busy || disposed || loggingOut || document.hidden || !document.hasFocus() || Date.now()<nextAttempt)return;
      busy=true;
      try {
        const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(10000)]);
        const data=sessionId?await request(`/sessions/${sessionId}/heartbeat`,post({}, {signal})):await request('/sessions',post({kind,resourceId,...(courseId?{courseId}:{})},{signal}));
        if(disposed)return;
        sessionId ||= data.sessionId;
        if(ownerRef.current===owner){acceptProgress(data);setError('');}
      }catch(cause){if(!disposed && cause.name!=='AbortError'){
        if(cause.status===410)sessionId=null;
        nextAttempt=Date.now()+30000;
        if(ownerRef.current===owner)setError(cause.message || 'Chưa đồng bộ được streak.');
      }}finally{busy=false;}
    };
    const flush=async(forLogout=false)=>{
      loggingOut ||= forLogout;
      if(!sessionId || ownerRef.current!==owner)return;
      try {
        const data=await request(`/sessions/${sessionId}/heartbeat`,post({}, {keepalive:true,signal:AbortSignal.timeout(4000)}));
        if(!disposed && ownerRef.current===owner){acceptProgress(data);setError('');}
      }catch{/* Keep the last confirmed time; never replay client-provided seconds. */}
    };
    flushRef.current=flush;
    const resume=()=>{loggingOut=false;};resumeRef.current=resume;
    beat();const timer=setInterval(beat,10000);
    return ()=>{
      disposed=true;controller.abort();clearInterval(timer);
      if(flushRef.current===flush)flushRef.current=null;
      if(resumeRef.current===resume)resumeRef.current=null;
      // Flush the last active seconds when pausing or closing a reader. No
      // client-supplied duration is accepted by the server.
      if(sessionId && !loggingOut)void flush().then(()=>{if(ownerRef.current===owner)refresh();});
    };
  },[activityKey,eligible,owner,refresh,acceptProgress]);
  const saveExam=useCallback(async(input,id)=>{
    const data=await request(`/exams${id?`/${id}`:''}`,{...post(input),method:id?'PUT':'POST'});
    if(ownerRef.current===owner)acceptProgress(data);
  },[owner,acceptProgress]);
  const deleteExam=useCallback(async(id)=>{
    const data=await request(`/exams/${id}`,{method:'DELETE'});
    if(ownerRef.current===owner)acceptProgress(data);
  },[owner,acceptProgress]);
  const dismissExamReminder=useCallback(async(exam,days)=>{
    const data=await request(`/exams/${exam.id}/reminders/dismiss`,post({days,examAt:exam.examAt}));
    if(ownerRef.current===owner)acceptProgress(data);
  },[owner,acceptProgress]);
  const visibleProgress=loadedOwner===owner?progress:null;
  const value=useMemo(()=>({register,owner,sessionSeconds:owner && loadedOwner!==owner?0:sessionSeconds,liveTodaySeconds,today,progress:visibleProgress,error,refresh,saveExam,deleteExam,dismissExamReminder,active:eligible,signedIn:Boolean(owner),loading:Boolean(owner && !visibleProgress && !error)}),[register,sessionSeconds,liveTodaySeconds,today,visibleProgress,error,refresh,saveExam,deleteExam,dismissExamReminder,eligible,owner,loadedOwner]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStudyProgress(){return useContext(Context);}
// eslint-disable-next-line react-refresh/only-export-components
export function useStudyActivity({kind,courseId,resourceId,active=true}) {
  const context=useContext(Context),key=useId(),register=context?.register;
  useEffect(()=>register?.(key,{kind,courseId,resourceId,active:Boolean(active && resourceId)}),[register,key,kind,courseId,resourceId,active]);
}
