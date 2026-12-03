import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ClassroomDialog } from './Shared';
import { scoreLabel } from './api';

export default function RubricEditor({ question, onClose, onApply }) {
  const [rows, setRows] = useState(() => structuredClone(question.rubric));
  const total = Math.round(rows.reduce((sum,row) => sum + Number(row.points || 0),0)*100)/100;
  const valid = total === question.points && rows.length > 0 && rows.every(row => row.label.trim() && Number.isFinite(row.points) && row.points >= 0);
  const change = (id, patch) => setRows(previous => previous.map(row => row.id === id ? { ...row, ...patch } : row));
  return <ClassroomDialog title="Sửa tiêu chí chấm" onClose={onClose} wide>
    <p className="cr-help">Áp dụng cho bài đang chấm. Tổng câu giữ {scoreLabel(question.points)} điểm; thay đổi chỉ hiện cho học viên sau khi công bố lại.</p>
    <div className="cr-rubric-edit-list">{rows.map((row,index) => <div className="cr-rubric-edit-row" key={row.id}><label>Nội dung ý {index + 1}<input maxLength={500} value={row.label} onChange={event => change(row.id,{label:event.target.value})}/></label><label>Điểm<input type="number" min={0} max={question.points} step={.01} value={row.points} onChange={event => change(row.id,{points:event.target.value === '' ? '' : Number(event.target.value)})}/></label><button className="cr-icon-button" disabled={rows.length === 1} aria-label={`Xóa ý ${index + 1}`} onClick={() => setRows(previous => previous.filter(item => item.id !== row.id))}><Trash2 size={16}/></button></div>)}</div>
    <button className="cr-text-button" disabled={rows.length >= 12} onClick={() => setRows(previous => [...previous,{id:crypto.randomUUID(),label:'',points:0}])}><Plus size={15}/>Thêm ý chấm</button>
    <div className="cr-dialog-actions"><span className={valid ? '' : 'cr-danger-text'}>Tổng {scoreLabel(total)} / {scoreLabel(question.points)}đ</span><button className="cr-button" onClick={onClose}>Hủy</button><button className="cr-button cr-primary" disabled={!valid} onClick={() => onApply(rows)}>Áp dụng tiêu chí</button></div>
  </ClassroomDialog>;
}
