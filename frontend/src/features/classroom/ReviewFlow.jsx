import { Check, CheckCheck, MessageSquare, PenLine } from 'lucide-react';

export default function ReviewFlow({ commented, published }) {
  const steps=[{label:'Chấm điểm',Icon:PenLine,done:true},{label:'Nhận xét',Icon:MessageSquare,done:commented},{label:'Công bố',Icon:CheckCheck,done:published}];
  return <div className="cr-review-flow" aria-label="Tiến trình chấm bài"><svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M 50 12 H 250"/><path className="cr-flow-progress" d={published?'M 50 12 H 250':commented?'M 50 12 H 150':'M 50 12 H 50'}/></svg><ol>{steps.map(({label,Icon,done})=><li key={label} className={done?'is-complete':''}><span>{done&&published?<Check size={13}/>:<Icon size={13}/>}</span><strong>{label}</strong></li>)}</ol></div>;
}
