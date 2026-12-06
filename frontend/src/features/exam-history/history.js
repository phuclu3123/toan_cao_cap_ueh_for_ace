import { apiFetch, readApiJson } from '../../utils/apiClient';
import { CONSENT_EVENT, readConsent } from '../../utils/cookieConsent';

const eventName='m4a-practice-history';
export const historyOwner=user=>String(user?.id||user?.uid||'guest');
const keyFor=user=>`m4a_practice_history_v1:${encodeURIComponent(historyOwner(user))}`;
const sessionHistory=new Map();
const newest=rows=>rows.sort((a,b)=>new Date(b.submittedAt)-new Date(a.submittedAt)||b.id.localeCompare(a.id));
export function localPracticeHistory(user) {
  try {
    const value=readConsent()?.preferences?JSON.parse(localStorage.getItem(keyFor(user))||'[]'):[];
    const disk=Array.isArray(value)?value.filter(row=>row?.id && row.examId && Number.isFinite(row.score) && Number.isFinite(+new Date(row.submittedAt))):[];
    const memory=sessionHistory.get(keyFor(user))||[];
    const merged=newest([...new Map([...memory,...disk,...memory.filter(row=>row.deviceStorage==='session')].map(row=>[row.id,row])).values()]);
    sessionHistory.set(keyFor(user),merged);return merged;
  } catch {return sessionHistory.get(keyFor(user))||[];}
}
function store(user,row) {
  const rows=localPracticeHistory(user).filter(item=>item.id!==row.id);
  row.deviceStorage=readConsent()?.preferences?'persistent':'session';
  if(!user && row.deviceStorage==='session') row.syncState='session';
  let merged=newest([row,...rows]).slice(0,100);
  if(readConsent()?.preferences) {
    try {localStorage.setItem(keyFor(user),JSON.stringify(merged));}
    catch {row.deviceStorage='session';if(!user)row.syncState='session';}
  }
  sessionHistory.set(keyFor(user),merged);
  window.dispatchEvent(new CustomEvent(eventName,{detail:historyOwner(user)}));
  return row;
}
const requests=new Map();
export async function persistPracticeAttempt(user,attempt) {
  const row={...attempt,syncState:user?'pending':'local'};
  // Synchronous local write happens before a route can unmount the exam.
  store(user,row);
  if(!user) return row;
  const requestKey=`${historyOwner(user)}:${row.id}`;
  if(requests.has(requestKey)) return requests.get(requestKey);
  const request=(async()=>{
    try {
      const {id,examId,startedAt,submittedAt,elapsedSeconds,reason,answers,flaggedQuestions,revision}=row;
      const result=await readApiJson(await apiFetch('/api/practice-attempts',{
        method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),
        body:JSON.stringify({id,examId,startedAt,submittedAt,elapsedSeconds,reason,answers,flaggedQuestions,revision,ownerId:historyOwner(user)}),
      }));
      return store(user,{...result.attempt,syncState:'synced'});
    } catch(error) {
      return store(user,{...row,syncState:error.status===409&&error.code!=='ACCOUNT_CHANGED'?'local':'pending',syncError:error.message});
    } finally {requests.delete(requestKey);}
  })();
  requests.set(requestKey,request);
  return request;
}
export async function syncPendingPracticeAttempts(user) {
  if(!user || !navigator.onLine) return;
  const pending=localPracticeHistory(user).filter(row=>row.syncState==='pending');
  // Serial retries respect the normal account API rate limit.
  for(const row of pending) await persistPracticeAttempt(user,row);
}
export async function loadPracticeHistory(user,{examId='',page=1,limit=8,signal}={}) {
  const local=localPracticeHistory(user).filter(row=>!examId||row.examId===examId);
  if(!user) return {items:local.slice((page-1)*limit,page*limit),hasMore:local.length>page*limit};
  const params=new URLSearchParams({page:String(page),limit:String(limit)});
  if(examId) params.set('examId',examId);
  try {
    const response=await readApiJson(await apiFetch(`/api/practice-attempts?${params}`,{signal}));
    const merged=new Map((page===1?local:[]).map(row=>[row.id,row]));
    for(const row of response.items) merged.set(row.id,{...merged.get(row.id),...row,syncState:'synced'});
    return {items:newest([...merged.values()]).slice(0,limit),hasMore:response.hasMore};
  } catch(error) {
    if(error.name==='AbortError') throw error;
    return {items:local.slice((page-1)*limit,page*limit),hasMore:local.length>page*limit,error:'Chưa tải được lịch sử từ tài khoản. Các lượt lưu trên thiết bị vẫn hiện ở đây.'};
  }
}
export async function loadPracticeAttempt(user,id,signal) {
  const local=localPracticeHistory(user).find(row=>row.id===id);
  if(local?.snapshot) return local;
  if(!user) throw new Error('Không tìm thấy lượt làm trong trình duyệt này. Đăng nhập nếu lượt làm được lưu trong tài khoản.');
  const result=await readApiJson(await apiFetch(`/api/practice-attempts/${encodeURIComponent(id)}`,{signal}));
  return result.attempt;
}
export function watchPracticeHistory(user,callback) {
  const changed=event=>{
    if((event.type==='storage' && event.key===keyFor(user)) || event.detail===historyOwner(user)) callback();
  };
  const consentChanged=event=>{
    const rows=localPracticeHistory(user);
    if(event.detail?.preferences) {
      for(const row of rows)store(user,{...row,syncState:row.syncState==='session'?'local':row.syncState});
    } else {
      sessionHistory.set(keyFor(user),rows.map(row=>({...row,deviceStorage:'session',syncState:!user?'session':row.syncState})));
    }
    callback();
  };
  window.addEventListener(eventName,changed);window.addEventListener('storage',changed);
  window.addEventListener(CONSENT_EVENT,consentChanged);
  return ()=>{window.removeEventListener(eventName,changed);window.removeEventListener('storage',changed);window.removeEventListener(CONSENT_EVENT,consentChanged);};
}
export const attemptLink=row=>`/exam/${encodeURIComponent(row.examId)}?attempt=${encodeURIComponent(row.id)}`;
export const attemptTime=seconds=>`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
