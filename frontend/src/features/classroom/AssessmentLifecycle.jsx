import { useImperativeHandle, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock3, Copy, Eye, Pause, Play, RotateCcw, Trash2, Undo2 } from 'lucide-react';
import ActionMenu from './ActionMenu';
import { classroomRequest, useClassroomAction } from './api';
import { ConfirmDialog, Notice } from './Shared';
import ScheduleFields from './ScheduleFields';

const labels = { 'review-settings': 'Hiện đáp án', schedule: 'Đặt lịch', close: 'Tạm đóng lượt mới', reopen: 'Mở lại đề', retract: 'Thu hồi về nháp', duplicate: 'Nhân bản đề', delete: 'Xóa đề', restore: 'Khôi phục đề' };
const titles = { 'review-settings': 'Hiển thị đáp án trắc nghiệm', schedule: 'Đặt lịch mở đề', close: 'Tạm đóng nhận lượt mới?', reopen: 'Mở lại nhận lượt làm?', retract: 'Thu hồi đề về bản nháp?', duplicate: 'Tạo một bản sao để soạn tiếp?', delete: 'Chuyển đề vào mục Đã xóa?', restore: 'Khôi phục đề đã xóa?' };
export default function AssessmentLifecycle({ exam, attemptCount = 0, disabled = false, onChange, onDeleted, compact = false, actionRef }) {
  const [action, setAction] = useState(null), [schedule, setSchedule] = useState({}), [scheduleValid, setScheduleValid] = useState(true);
  const [reviewMode, setReviewMode] = useState('AFTER_SUBMIT'), menu = useRef(null);
  const work = useClassroomAction(), navigate = useNavigate();
  const open = value => { menu.current?.hidePopover(); work.setError(''); setAction(value); setSchedule({ opensAt: value === 'reopen' ? null : exam.opensAt || null, closesAt: exam.closesAt || null }); setReviewMode(exam.mcReviewMode || 'AFTER_SUBMIT'); };
  useImperativeHandle(actionRef,()=>({schedule:()=>{if(!disabled&&!exam.deletedAt&&!exam.solutionsReleased)open('schedule');}}));
  const run = async () => {
    const result = await work.run(() => classroomRequest(`/assessments/${exam.id}/${action}`, { version: exam.version, ...(action === 'review-settings' ? {mcReviewMode:reviewMode} : {}), ...(['reopen','schedule'].includes(action) ? { ...schedule, open: exam.status === 'CLOSED' } : {}) }));
    if (!result) return;
    setAction(null);
    if (action === 'duplicate') navigate(`/classroom/${exam.classroomId}/assessments/${result.id}/edit`);
    else { onChange?.(result, action); if (action === 'delete') onDeleted?.(); }
  };
  const button = (name, Icon, extra = {}) => <button className={`cr-text-button ${name === 'delete' ? 'cr-danger-text' : ''}`} disabled={disabled || work.busy} onClick={() => open(name)} {...extra}><Icon size={15}/>{extra.children || labels[name]}</button>;
  return <div className="cr-lifecycle">
    {exam.deletedAt ? button('restore', RotateCcw) : <>
      {!compact && !exam.solutionsReleased && button('schedule', Clock3)}
      {!compact && button('review-settings', Eye)}
      <ActionMenu menuRef={menu} compact={compact}>
      {compact&&!exam.solutionsReleased&&button('schedule',Clock3)}{compact&&button('review-settings',Eye)}
      {exam.status === 'OPEN' && button('close', Pause)}
      {exam.status === 'CLOSED' && button('reopen', Play, { disabled: disabled || work.busy || exam.solutionsReleased, title: exam.solutionsReleased ? 'Đáp án đã công bố. Nhân bản thành đợt thi mới.' : undefined })}
      {exam.status !== 'DRAFT' && attemptCount === 0 && !exam.solutionsReleased && button('retract', Undo2)}
      {button('duplicate', Copy)}<span className="cr-menu-divider" role="separator"/>{button('delete', Trash2)}
      </ActionMenu>
    </>}
    {action && <ConfirmDialog title={titles[action]} label={action === 'review-settings' ? 'Lưu cài đặt' : action === 'schedule' ? exam.status === 'CLOSED' ? 'Lưu lịch & mở lại' : 'Lưu lịch' : labels[action]} disabled={['reopen','schedule'].includes(action) && !scheduleValid} busy={work.busy} danger={action === 'delete'} onClose={() => { if (!work.busy) setAction(null); }} onConfirm={run}>
      <Notice error={work.error}/>
      <p><strong>{exam.title}</strong></p>
      {action === 'review-settings' && <div className="cr-answer-settings">{[['AFTER_SUBMIT','Ngay sau khi nộp','Hiện đáp án đúng và lời giải đã nhập trong đề.'],['ON_RELEASE','Khi giáo viên công bố','Chỉ hiện đáp án sau thao tác Công bố đáp án.'],['HIDDEN','Không hiện đáp án','Vẫn xem được lựa chọn đã nộp, đúng/sai và điểm từng câu.']].map(([value,title,description]) => <label key={value}><input type="radio" name="mc-review-mode" checked={reviewMode === value} onChange={() => setReviewMode(value)}/><span><strong>{title}</strong><small>{description}</small></span></label>)}</div>}
      {action === 'close' && <p>Chỉ ngừng nhận lượt mới. Các lượt đang làm giữ đề và thời hạn đã cấp. Bạn có thể sửa rồi mở lại đề, hoặc thu hồi về nháp nếu chưa ai bắt đầu.</p>}
      {['reopen','schedule'].includes(action) && <div className="cr-form cr-lifecycle-schedule"><ScheduleFields value={schedule} onChange={setSchedule} onValidityChange={setScheduleValid}/></div>}
      {action === 'retract' && <p>Chỉ thực hiện khi chưa có học viên bắt đầu. Đề sẽ ẩn khỏi học viên và trở lại bản nháp để bạn sửa, sau đó phát hành lại.</p>}
      {action === 'duplicate' && <p>Sao chép nội dung, đáp án và thang điểm thành bản nháp mới. Không sao chép học viên, bài nộp hoặc điểm. Lịch thi sẽ để trống để bạn đặt lại.</p>}
      {action === 'delete' && <p>Đề được ẩn khỏi danh sách học viên và ngừng nhận lượt mới. {attemptCount} lượt đã bắt đầu, bài nộp và điểm được giữ nguyên; lượt đang làm vẫn tiếp tục theo thời hạn cũ. Bạn có thể khôi phục trong mục <strong>Đã xóa</strong>.</p>}
      {action === 'restore' && <p>Đề, bài nộp và điểm sẽ trở lại danh sách. Đề từng phát hành sẽ giữ trạng thái đóng; bạn chủ động bấm Mở lại đề khi đã sẵn sàng.</p>}
    </ConfirmDialog>}
  </div>;
}
