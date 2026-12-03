import { Fragment, useEffect, useRef } from 'react';
import { Link, useBlocker } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen, Check, CircleAlert, Loader2, LockKeyhole, RefreshCw, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function ClassroomFrame({ children, title, back = '/classroom', backLabel = 'Lớp học riêng', actions, wide = false, className = '' }) {
  return <section className={`cr-workspace${wide ? ' cr-wide' : ''} ${className}`}><header className="cr-page-heading"><div>{back && <Link className="cr-back" to={back}><ArrowLeft size={15}/>{backLabel}</Link>}<div className="cr-brand"><span>α∫M4A</span><span>Lớp học riêng</span></div><h1>{title}</h1></div>{actions && <div className="cr-actions">{actions}</div>}</header>{children}</section>;
}
export function ClassroomAuth({ children }) {
  const { currentUser, loading } = useAuth();
  if (loading) return <ClassroomFrame title="Đang mở lớp học"><Loading/></ClassroomFrame>;
  if (!currentUser) return <ClassroomFrame title="Một không gian dành cho lớp của bạn" back="/" backLabel="Về trang chủ"><div className="cr-auth-sheet"><LockKeyhole size={30}/><h2>Đăng nhập để vào lớp riêng</h2><p>Dùng email giáo viên đã mời. Nếu chưa có tài khoản, bạn có thể đăng ký trong hộp đăng nhập; link lớp vẫn được giữ tại đây.</p><button className="cr-button cr-primary" onClick={() => window.dispatchEvent(new Event('ueh-tcc-open-login'))}>Đăng nhập / Đăng ký <ArrowUpRight size={16}/></button></div></ClassroomFrame>;
  return <Fragment key={currentUser.id || currentUser.uid || currentUser.username || currentUser.email}>{children}</Fragment>;
}
export function Loading({ label = 'Đang tải dữ liệu lớp học…' }) { return <div className="cr-loading" role="status"><Loader2 size={19} className="cr-spin"/>{label}</div>; }
export function Notice({ error, message, retry }) {
  return <>{error && <div className="cr-notice cr-error" role="alert"><CircleAlert size={17}/><div>{typeof error === 'string' ? error : error.message}{retry && <button onClick={retry}>Thử lại <RefreshCw size={13}/></button>}</div></div>}{message && <div className="cr-notice cr-success" role="status"><Check size={17}/><span>{message}</span></div>}</>;
}
export function ResourceState({ resource, children }) {
  if (resource.loading && !resource.data) return <Loading/>;
  if (!resource.data) return <Notice error={resource.error || 'Chưa có dữ liệu.'} retry={resource.reload}/>;
  return <><Notice error={resource.error} retry={resource.reload}/>{children}</>;
}
export function EmptySheet({ title, children, action }) { return <div className="cr-empty"><BookOpen size={26}/><h2>{title}</h2><p>{children}</p>{action}</div>; }
export function ClassroomDialog({ title, children, onClose, wide = false }) {
  const ref = useRef(null);
  useEffect(() => { const node = ref.current; node.showModal(); return () => { if (node.open) node.close(); }; }, []);
  return <dialog ref={ref} className={`cr-dialog${wide ? ' cr-dialog-wide' : ''}`} aria-label={title} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}><header><h2>{title}</h2><button className="cr-icon-button" onClick={onClose} aria-label="Đóng"><X size={19}/></button></header>{children}</dialog>;
}
export function ConfirmDialog({ title, children, busy, disabled = false, onClose, onConfirm, label = 'Xác nhận', danger = false }) {
  return <ClassroomDialog title={title} onClose={() => { if (!busy) onClose(); }}><div className="cr-dialog-description">{children}</div><div className="cr-dialog-actions"><button className="cr-button" disabled={busy} onClick={onClose}>Quay lại</button><button className={`cr-button ${danger ? 'cr-danger' : 'cr-primary'}`} disabled={busy || disabled} onClick={onConfirm}>{busy ? 'Đang xử lý…' : label}</button></div></ClassroomDialog>;
}
export function SaveStatus({ status, time, error }) {
  return <span className={`cr-save-status ${error ? 'is-error' : ''}`} role="status">{error ? 'Chưa lưu được' : status === 'saving' ? 'Đang lưu…' : status === 'dirty' ? 'Có thay đổi chưa lưu' : time ? `Đã lưu ${new Date(time).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}` : 'Đã lưu'}</span>;
}
export function ClassroomLeaveGuard({ when }) {
  const blocker = useBlocker(Boolean(when));
  if (blocker.state !== 'blocked') return null;
  return <ConfirmDialog title="Bạn có thay đổi chưa lưu" onClose={() => blocker.reset()} onConfirm={() => blocker.proceed()} label="Rời trang & bỏ thay đổi" danger>Quay lại để lưu trước khi rời trang. Tệp và dữ liệu đã lưu lên máy chủ vẫn được giữ; những thay đổi chưa lưu trong lần này có thể mất.</ConfirmDialog>;
}
