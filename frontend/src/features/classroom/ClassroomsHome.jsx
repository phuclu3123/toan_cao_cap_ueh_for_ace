import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Users, FileText, RefreshCw } from 'lucide-react';
import { ClassroomFrame, ClassroomDialog, EmptySheet, Notice, ResourceState } from './Shared';
import { classroomRequest, useClassroomResource, useClassroomAction, memberStatus } from './api';

export default function ClassroomsHome() {
  const resource = useClassroomResource(''), work = useClassroomAction(), navigate = useNavigate();
  const [create, setCreate] = useState(false), [form, setForm] = useState({ title: '', description: '' });
  const makeClass = async event => {
    event.preventDefault();
    const result = await work.run(() => classroomRequest('', form));
    if (result) navigate(`/classroom/${result.id}`);
  };
  const accept = async id => { if (await work.run(() => classroomRequest(`/${id}/accept-invitation`, {}))) resource.reload(); };
  return <ClassroomFrame title="Lớp học của bạn" back="/" backLabel="Trang chủ" actions={<><button className="cr-icon-button" onClick={resource.reload} aria-label="Làm mới lớp học"><RefreshCw size={17}/></button>{resource.data?.canCreate && <button className="cr-button cr-primary" onClick={() => setCreate(true)}><Plus size={17}/>Tạo lớp riêng</button>}</>}>
    <p className="cr-introduction">Buổi học online, đề thi thử và những bài làm cần được chữa kỹ. Mỗi lớp có danh sách học viên và quyền truy cập riêng.</p>
    <Notice error={work.error} message={work.message}/>
    <ResourceState resource={resource}>{resource.data?.classes.length ? <div className="cr-class-list"><div className="cr-list-heading"><span>Lớp học</span><span>Học viên</span><span>Đề thi</span><span>Quyền của bạn</span></div>{resource.data.classes.map(row => <article className="cr-class-row" key={row.id}><div><h2>{['TEACHER', 'ACTIVE'].includes(row.role) ? <Link to={`/classroom/${row.id}`}>{row.title}<ArrowRight size={17}/></Link> : row.title}</h2><p>{row.description || 'Lớp học riêng cùng α∫M4A.'}</p>{row.linkedCourseId && <small>Có liên kết học liệu · quyền lớp vẫn độc lập</small>}</div><span className="cr-cell-number"><Users size={15}/>{row.membersCount}</span><span className="cr-cell-number"><FileText size={15}/>{row.assessmentsCount}</span><div>{row.role === 'INVITED' ? <button className="cr-button" disabled={work.busy} onClick={() => accept(row.id)}>Nhận lời mời</button> : <span className={`cr-status ${row.role === 'PENDING' ? 'is-pending' : ''}`}>{row.role === 'TEACHER' ? 'Giáo viên' : memberStatus(row.role)}</span>}</div></article>)}</div> : <EmptySheet title="Lớp học đầu tiên bắt đầu từ đây" action={resource.data?.canCreate && <button className="cr-button cr-primary" onClick={() => setCreate(true)}><Plus size={16}/>Tạo lớp riêng</button>}>{resource.data?.canCreate ? 'Tạo lớp, mời học viên qua email rồi chuẩn bị đề thi. Đề có thể giữ ở bản nháp cho đến khi bạn bổ sung nội dung.' : 'Các lớp được mời sẽ xuất hiện tại đây. Bạn cũng có thể mở link giáo viên gửi để xin tham gia.'}</EmptySheet>}</ResourceState>
    <div className="cr-home-note"><span>01 · Tham gia lớp</span><span>02 · Làm và nộp bài</span><span>03 · Nhận điểm & bài chữa</span></div>
    {create && <ClassroomDialog title="Tạo lớp học riêng" onClose={() => { if (!work.busy) setCreate(false); }}><form className="cr-form" onSubmit={makeClass}><Notice error={work.error}/><label>Tên lớp<input autoFocus required maxLength={140} placeholder="Tên lớp bạn đang phụ trách" value={form.title} onChange={event => setForm({ ...form, title: event.target.value })}/></label><label>Mô tả ngắn<textarea rows={3} maxLength={2000} placeholder="Lịch học, mục tiêu hoặc một lời nhắn cho học viên" value={form.description} onChange={event => setForm({ ...form, description: event.target.value })}/></label><p className="cr-help">Lớp này hoạt động độc lập với các khóa eLearning. Bạn có thể liên kết học liệu sau trong Thiết lập.</p><button className="cr-button cr-primary" disabled={work.busy}>{work.busy ? 'Đang tạo lớp…' : 'Tạo lớp'}</button></form></ClassroomDialog>}
  </ClassroomFrame>;
}
