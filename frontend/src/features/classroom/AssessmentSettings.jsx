import { Clock3 } from 'lucide-react';
import ScheduleFields from './ScheduleFields';
import { dateLabel } from './api';

export default function AssessmentSettings({ draft, locked, onChange, onSchedule, onValidityChange }) {
  const essays=draft.questions.filter(row=>row.type==='ESSAY').length;
  return <div className="cr-settings-columns">
    <section className="cr-settings-basics">
      <h2>Thông tin đề thi</h2>
      {locked ? <dl className="cr-readonly-details"><div><dt>Tên đề thi</dt><dd>{draft.title}</dd></div><div><dt>Hướng dẫn cho học viên</dt><dd className="cr-preserve-lines">{draft.instructions || 'Chưa có hướng dẫn.'}</dd></div></dl> : <div className="cr-form">
        <label>Tên đề thi<input required maxLength={180} value={draft.title} onChange={event=>onChange({...draft,title:event.target.value})}/></label>
        <label>Hướng dẫn cho học viên<textarea rows={5} maxLength={6000} value={draft.instructions} onChange={event=>onChange({...draft,instructions:event.target.value})}/></label>
      </div>}
      <p className="cr-settings-structure">10 câu trắc nghiệm · {essays} câu tự luận · tổng 10 điểm</p>
    </section>
    <section className="cr-settings-timing">
      <h2>Thời gian & lịch thi</h2>
      {locked ? <><dl className="cr-readonly-details"><div><dt>Thời gian làm bài</dt><dd><strong>{draft.durationMinutes} phút</strong></dd></div><div><dt>Mở nhận bài</dt><dd>{draft.opensAt ? dateLabel(draft.opensAt) : 'Không giới hạn giờ mở'}</dd></div><div><dt>Hạn nộp chung</dt><dd>{draft.closesAt ? dateLabel(draft.closesAt) : 'Không giới hạn'}</dd></div></dl>{!draft.solutionsReleased&&!draft.deletedAt&&<button type="button" className="cr-button cr-schedule-edit" onClick={onSchedule}><Clock3 size={15}/>Đổi lịch nhận bài</button>}</> : <>
        <label className="cr-duration-field">Thời gian làm bài · phút<input type="number" min={75} max={120} step={1} value={draft.durationMinutes} onChange={event=>onChange({...draft,durationMinutes:Number(event.target.value)})}/><small>75–120 phút, tính từ lúc bấm bắt đầu.</small></label>
        <ScheduleFields key={draft.version} value={draft} onChange={onChange} onValidityChange={onValidityChange}/>
        <p className="cr-help">Nếu đặt hạn chung, bài kết thúc ở mốc đó dù chưa dùng hết thời lượng.</p>
      </>}
    </section>
  </div>;
}
