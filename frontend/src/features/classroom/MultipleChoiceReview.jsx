import { useState } from 'react';
import MathRenderer from './ClassroomMath';
import { scoreLabel } from './api';

export default function MultipleChoiceReview({ questions, answers = {}, review = [], heading = 'Trắc nghiệm của bạn' }) {
  const rows = questions.filter(row => row.type === 'MC');
  const [selected, setSelected] = useState(0);
  const question = rows[selected];
  if (!question) return null;
  const result = review?.find(row => row.questionId === question.id);
  const chosen = answers[question.id], knownKey = Number.isInteger(question.correct);
  const correct = result ? result.isCorrect : knownKey ? chosen === question.correct : null;
  return <section className="cr-mc-review-panel"><div className="cr-section-heading"><div><h2>{heading}</h2><p>Nội dung câu hỏi, lựa chọn đã nộp và điểm từng câu.</p></div></div>
    <nav className="cr-mc-navigation" aria-label="Xem lại trắc nghiệm">{rows.map((row,index) => <button key={row.id} aria-label={`Xem câu trắc nghiệm ${index + 1}`} aria-pressed={selected === index} onClick={() => setSelected(index)}>{index + 1}</button>)}</nav>
    <div className="cr-mc-review-heading"><h3>Câu {selected + 1}</h3><span className={correct === true ? 'cr-correct-text' : chosen != null && correct === false ? 'cr-danger-text' : 'cr-muted'}>{chosen == null ? 'Chưa trả lời' : correct === true ? 'Đúng' : correct === false ? 'Chưa đúng' : 'Đã trả lời'}{result && ` · ${scoreLabel(result.points)} / ${scoreLabel(question.points)}đ`}</span></div>
    <MathRenderer text={question.prompt}/>
    <div className="cr-mc-review-options">{question.options.map((option,index) => <div key={index} className={`${chosen === index ? 'is-chosen' : ''} ${knownKey && question.correct === index ? 'is-key' : ''} ${chosen === index && correct === true ? 'is-correct-choice' : ''} ${chosen === index && correct === false ? 'is-wrong' : ''}`}><span className="cr-option-letter">{'ABCD'[index]}</span><MathRenderer text={option}/>{knownKey && question.correct === index ? <small className="cr-answer-verdict cr-correct-text">{chosen===index?'Bạn chọn đúng':'Đáp án đúng'}</small> : chosen === index && <small className={`cr-answer-verdict ${correct===false?'cr-danger-text':correct===true?'cr-correct-text':''}`}>{correct===false?'Bạn chọn · Chưa đúng':correct===true?'Bạn chọn đúng':'Đã chọn'}</small>}</div>)}</div>
    {knownKey && question.solution ? <details className="cr-grading-reference"><summary>Lời giải câu {selected + 1}</summary><MathRenderer text={question.solution}/></details> : !knownKey && <p className="cr-help">Đáp án và lời giải đang được ẩn theo thiết lập của giáo viên.</p>}
  </section>;
}
