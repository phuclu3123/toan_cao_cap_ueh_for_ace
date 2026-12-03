import { useState } from 'react';
import { Download, FileUp } from 'lucide-react';
import MathRenderer from './ClassroomMath';
import { ClassroomDialog, Notice, ResourceState } from './Shared';
import { classroomRequest, scoreLabel, useClassroomAction, useClassroomResource } from './api';

import { downloadExamText } from './importExport';

export default function AssessmentImport({ classroomId, assessmentId, onClose, onApply }) {
  const resource = useClassroomResource(`/${classroomId}/import-template`), work = useClassroomAction();
  const [text, setText] = useState(''), [preview, setPreview] = useState(null), [selected, setSelected] = useState(0);
  const changeText = value => { setText(value); setPreview(null); work.setError(''); };
  const readFile = async event => {
    const file = event.target.files?.[0]; if (!file) return;
    try { if (file.size > 1024 * 1024) throw new Error('File tối đa 1 MB. Chỉ nhập nội dung văn bản, không đưa ảnh/PDF vào JSON.'); changeText(await file.text()); }
    catch (error) { work.setError(error.message); }
    event.target.value = '';
  };
  const inspect = async () => { const result = await work.run(() => classroomRequest(`/assessments/${assessmentId}/preview-import`, { text })); if (result) { setPreview(result); setSelected(0); } };
  const question = preview?.assessment.questions[selected];
  return <ClassroomDialog wide title="Nhập đề từ JSON / TXT" onClose={() => { if (!work.busy) onClose(); }}>
    <p className="cr-help">Tải mẫu và hướng dẫn, gửi cùng ảnh đề cho AI, rồi nhập file AI trả về. Công thức dùng LaTeX bên trong JSON. File chỉ tạo nội dung soạn; bạn kiểm tra và lưu trước khi phát hành.</p>
    <ResourceState resource={resource}>{resource.data && <div className="cr-import-downloads"><button className="cr-button" onClick={() => downloadExamText('m4a-mau-de-thi.json', resource.data.template)}><Download size={16}/>Tải mẫu JSON</button><button className="cr-button" onClick={() => downloadExamText('m4a-huong-dan-cho-ai.txt', resource.data.aiInstructions, 'text/plain')}><Download size={16}/>Tải hướng dẫn cho AI</button></div>}</ResourceState>
    <Notice error={work.error}/>
    <div className="cr-form cr-import-input"><label>Nội dung JSON<textarea rows={7} spellCheck={false} value={text} onChange={event => changeText(event.target.value)} placeholder="Dán JSON do AI tạo theo mẫu m4a.classroom-exam.v1…"/></label><div className="cr-actions"><label className="cr-button cr-file-picker"><FileUp size={16}/>Chọn file .json / .txt<input type="file" accept=".json,.txt,application/json,text/plain" onChange={readFile} disabled={work.busy}/></label><button className="cr-button cr-primary" disabled={work.busy || !text.trim()} onClick={inspect}>{work.busy ? 'Đang đọc đề…' : 'Kiểm tra & xem trước'}</button></div></div>
    {preview && <section className="cr-import-preview"><h3>{preview.assessment.title}</h3><p>{preview.summary.durationMinutes} phút · {preview.summary.mcCount} trắc nghiệm ({scoreLabel(preview.summary.mcPoints)}đ) + {preview.summary.essayCount} tự luận ({scoreLabel(preview.summary.essayPoints)}đ)</p>
      {preview.issues.length > 0 ? <details className="cr-import-issues" open><summary>{preview.issues.length} mục cần kiểm tra / bổ sung</summary><ul>{preview.issues.map((issue,index) => <li key={index}>{issue}</li>)}</ul></details> : <Notice message="Cấu trúc và thang điểm hợp lệ. Vẫn cần đối chiếu nội dung, đáp án và công thức với đề gốc."/>}
      <label className="cr-import-question-label">Xem câu<select value={selected} onChange={event => setSelected(Number(event.target.value))}>{preview.assessment.questions.map((row,index) => <option key={row.id} value={index}>Câu {index + 1} · {row.type === 'MC' ? 'Trắc nghiệm' : 'Tự luận'} · {scoreLabel(row.points)}đ</option>)}</select></label>
      <div className="cr-question-preview"><MathRenderer text={question.prompt || 'Chưa có nội dung câu hỏi.'}/>{question.type === 'MC' && <div className="cr-preview-options">{question.options.map((option,index) => <div key={index}><strong>{'ABCD'[index]}</strong><MathRenderer text={option || 'Chưa có lựa chọn.'}/></div>)}</div>}<p className="cr-help">{question.type === 'MC' ? `Đáp án: ${question.correct === null ? 'Chưa xác định' : 'ABCD'[question.correct]}` : 'Tiêu chí chấm:'}</p>{question.type === 'ESSAY' && question.rubric.map(row => <div key={row.id}><MathRenderer text={`${row.label || 'Chưa có tiêu chí'} · ${scoreLabel(row.points)}đ`}/></div>)}<details><summary>Lời giải / hướng dẫn chấm</summary><MathRenderer text={question.solution || 'Chưa có hướng dẫn chấm.'}/></details></div>
      <p className="cr-help">Áp dụng sẽ thay toàn bộ nội dung, đáp án, thang điểm và thời lượng trong bản đang soạn. Giữ nguyên lớp, trạng thái và lịch thi. Chưa ghi lên máy chủ; có thể hoàn tác trước khi lưu.</p>
      <button className="cr-button cr-primary" disabled={work.busy} onClick={() => onApply(preview.assessment)}>Áp dụng {preview.assessment.questions.length} câu vào bản soạn</button>
    </section>}
  </ClassroomDialog>;
}
