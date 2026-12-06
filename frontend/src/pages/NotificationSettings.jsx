import { useEffect,useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bell, Mail, ShieldCheck, LogIn, Check, RotateCcw } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { apiFetch,readApiJson } from '../utils/apiClient';
import '../assets/styles/NotificationSettings.css';
const options=[
  ['community','Trao đổi cộng đồng','Lời giải mới, trả lời bình luận, nhắc tên và lời giải được chấp nhận. Chỉ trong web.'],
  ['articles','Bài viết mới','Thông báo bài viết do quản trị viên giới thiệu. Chỉ trong web.'],
  ['reminders','Nhắc học','Một lời nhắc mỗi ngày khi bạn có khóa học đang mở. Chỉ trong web.'],
  ['weekly','Nhìn lại tuần học','Tóm tắt bài đăng, trao đổi và khóa học được mở mỗi tuần. Chỉ trong web.'],
  ['promotions','Giới thiệu khóa học qua email','Nhận các đợt giới thiệu bài giảng, tài liệu hoặc khóa học mới. Có thể tắt bất cứ lúc nào.']
];
export default function NotificationSettings() {
  const {currentUser,loading}=useAuth();
  if(loading) return <main className="notification-settings" role="status"><p>Đang xác minh tài khoản…</p></main>;
  if(!currentUser) return <main className="notification-settings"><SettingsHeader/><section className="notification-signin"><div><Bell size={28} strokeWidth={1.5}/><h2>Thông báo theo cách của bạn.</h2><p>Đăng nhập để chọn tin xuất hiện trên web và email bạn muốn nhận. Tùy chọn được lưu riêng cho tài khoản của bạn.</p><button className="notification-save" type="button" onClick={()=>window.dispatchEvent(new Event('ueh-tcc-open-login'))}><LogIn size={17}/>Đăng nhập để cài đặt<ArrowRight size={17}/></button></div><aside><span>SAU KHI ĐĂNG NHẬP</span><p><Check size={16}/>Theo dõi phản hồi trong cộng đồng</p><p><Check size={16}/>Chọn nhắc học và tổng kết tuần</p><p><Check size={16}/>Bật hoặc tắt email giới thiệu khóa học</p></aside></section><SecurityNote/></main>;
  return <Preferences key={currentUser.id || currentUser.uid} user={currentUser}/>;
}
function SettingsHeader() {
  return <><Link className="notification-back" to="/"><ArrowLeft size={15}/>Trang chủ</Link><header className="notification-settings-heading"><span className="notification-eyebrow">TÀI KHOẢN / THÔNG BÁO</span><h1>Cài đặt nhận thông báo</h1><p>Giữ những cập nhật hữu ích.<br/>Bạn quyết định nội dung muốn nhận và có thể thay đổi bất cứ lúc nào.</p></header></>;
}
function SecurityNote() {
  return <aside className="notification-security"><ShieldCheck size={20}/><div><strong>Thông tin tài khoản luôn được gửi khi cần</strong><p>Email xác minh, bảo mật, thanh toán và thay đổi quyền học không phụ thuộc các tùy chọn bên trên.</p></div></aside>;
}
function Preferences({user}) {
  const [preferences,setPreferences]=useState(null),[saved,setSaved]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState(''),[reload,setReload]=useState(0),[fetching,setFetching]=useState(true);
  useEffect(()=>{
    const controller=new AbortController();
    apiFetch(`/api/notification-settings?accountId=${encodeURIComponent(user.id || user.uid)}`,{signal:AbortSignal.any([controller.signal,AbortSignal.timeout(10000)])}).then(readApiJson).then(result=>{if(!controller.signal.aborted){setPreferences(result.data);setSaved(result.data);setError('');}}).catch(()=>{if(!controller.signal.aborted) setError('Chưa tải được tùy chọn. Cài đặt đã lưu của bạn vẫn được giữ nguyên.');}).finally(()=>{if(!controller.signal.aborted) setFetching(false);});
    return ()=>controller.abort();
  },[reload,user.id,user.uid]);
  const handleSave=async event=>{
    event.preventDefault();if(busy) return;setBusy(true);setMessage('');setError('');
    try {
      const patch={accountId:user.id || user.uid,...Object.fromEntries(options.map(([key])=>[key,Boolean(preferences[key])]))};
      const response=await readApiJson(await apiFetch('/api/notification-settings',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(patch)}));
      setPreferences(response.data);setSaved(response.data);setMessage('Đã lưu tùy chọn nhận thông báo.');
    } catch {setError('Chưa lưu được thay đổi. Vui lòng thử lại; các lựa chọn bạn vừa chỉnh vẫn được giữ trên trang.');}finally {setBusy(false);}
  };
  const changed=preferences && saved && options.some(([key])=>Boolean(preferences[key])!==Boolean(saved[key]));
  return <main className="notification-settings"><SettingsHeader/>
    {error && <div className="notification-feedback" role="alert">{error} {!preferences && <button type="button" disabled={fetching} onClick={()=>{setFetching(true);setReload(v=>v+1);}}><RotateCcw size={14}/>Thử tải lại</button>}</div>}
    {fetching && !preferences && <p role="status">Đang tải tùy chọn nhận thông báo…</p>}
    {preferences && <form onSubmit={handleSave}><fieldset disabled={busy}>{[['web','Trên M4A','Tin xuất hiện trong hộp thông báo khi bạn sử dụng web.',Bell],['email','Qua email','Bạn chỉ nhận tin giới thiệu khi chủ động bật tùy chọn này.',Mail]].map(([group,title,description,Icon])=><section className="notification-preference-group" key={group}><div className="notification-group-heading"><Icon size={21} strokeWidth={1.6}/><div><h2>{title}</h2><p>{description}</p></div></div>{options.filter(([key])=>group==='email'?key==='promotions':key!=='promotions').map(([key,label,detail])=><label className="notification-choice" key={key}><span><strong>{label}</strong><small id={`notification-${key}-help`}>{detail}</small></span><input role="switch" type="checkbox" aria-describedby={`notification-${key}-help`} checked={Boolean(preferences[key])} onChange={event=>{setPreferences(old=>({...old,[key]:event.target.checked}));setMessage('');}}/></label>)}</section>)}</fieldset><div className="notification-savebar"><p role="status">{message || (changed?'Bạn có thay đổi chưa lưu.':'Tùy chọn đang được áp dụng cho tài khoản của bạn.')}</p><div>{changed && <button className="notification-reset" type="button" disabled={busy} onClick={()=>{setPreferences(saved);setMessage('');setError('');}}>Hoàn tác</button>}<button className="notification-save" disabled={busy || !changed}>{busy?'Đang lưu…':'Lưu thay đổi'}<Check size={16}/></button></div></div></form>}
    <SecurityNote/>
    {user.role==='Admin' && <p className="notification-admin-link"><Link to="/notifications/admin">Quản trị thông báo và email <ArrowRight size={15}/></Link></p>}
  </main>;
}
