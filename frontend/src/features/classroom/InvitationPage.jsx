import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { invitationRequest, useClassroomAction, dateLabel } from './api';
import { ClassroomFrame, Loading, Notice } from './Shared';

export default function InvitationPage() {
  const { token } = useParams(), { currentUser, loading } = useAuth(), navigate = useNavigate();
  const [data, setData] = useState(null), [error, setError] = useState(''), [joined, setJoined] = useState(null);
  const work = useClassroomAction();
  useEffect(() => { let active = true; invitationRequest(token).then(value => { if (active) setData(value); }).catch(failure => { if (active) setError(failure.message); }); return () => { active = false; }; }, [token]);
  const accept = async () => {
    const result = await work.run(() => invitationRequest(token, true));
    if (!result) return;
    if (result.status === 'ACTIVE') navigate(`/classroom/${result.classroomId}`);
    else setJoined(result);
  };
  return <ClassroomFrame title="Lời mời vào lớp" back="/classroom"><div className="cr-invitation-sheet"><ShieldCheck size={29}/><Notice error={error || work.error}/>{!data && !error ? <Loading label="Đang kiểm tra lời mời…"/> : data && <><p className="cr-eyebrow">Lớp học riêng · α∫M4A</p><h2>{data.classroom.title}</h2><p>{data.classroom.description || 'Một không gian học và làm bài dành riêng cho lớp.'}</p><dl><div><dt>Hạn nhận lời mời</dt><dd>{dateLabel(data.expiresAt)}</dd></div><div><dt>Hình thức</dt><dd>{data.kind === 'EMAIL' ? `Dành cho ${data.maskedEmail}` : 'Giáo viên duyệt học viên mới'}</dd></div></dl>{joined ? <div className="cr-notice cr-success"><Check size={18}/><div><strong>Đã gửi yêu cầu tham gia</strong><p>Giáo viên sẽ kiểm tra và duyệt quyền vào lớp. Bạn có thể theo dõi tại Lớp học của bạn.</p><Link to="/classroom">Về lớp học <ArrowRight size={15}/></Link></div></div> : currentUser ? <><p className="cr-signed-email"><Mail size={16}/>{currentUser.email || currentUser.username}</p><button className="cr-button cr-primary" disabled={work.busy} onClick={accept}>{work.busy ? 'Đang xác nhận…' : data.kind === 'EMAIL' ? 'Nhận lời mời' : 'Tham gia lớp'}<ArrowRight size={16}/></button><small>Email được mời sẽ vào lớp ngay. Tài khoản mới từ link chung cần được giáo viên duyệt.</small></> : <><button className="cr-button cr-primary" disabled={loading} onClick={() => window.dispatchEvent(new Event('ueh-tcc-open-login'))}>Đăng nhập / Đăng ký để tham gia</button><small>Đăng nhập bằng email được mời. Link này được giữ nguyên sau khi tạo tài khoản.</small></>}</>}</div></ClassroomFrame>;
}
