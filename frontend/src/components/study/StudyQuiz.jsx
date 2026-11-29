import { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { scoreQuiz } from '../../utils/studyModel';
import { MathText } from './StudyPrimitives';
export default function StudyQuiz({ topic, onComplete, onTheory }) {
  const [questions, setQuestions] = useState(topic.quiz);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [finished, setFinished] = useState(false);
  const question = questions[index];
  const questionRef = useRef(null);
  const previousQuestion = useRef(question?.id);
  useEffect(() => {
    if (previousQuestion.current === question?.id) return;
    previousQuestion.current = question?.id;
    questionRef.current?.focus({ preventScroll: true });
    questionRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [question?.id]);
  const score = scoreQuiz(questions, answers);
  const allChecked = questions.every(item => checked[item.id]);
  const handleRestart = (incorrectOnly = false) => {
    setQuestions(incorrectOnly ? questions.filter(item => answers[item.id] !== item.correctIndex) : topic.quiz);
    setIndex(0); setAnswers({}); setChecked({}); setFinished(false);
  };
  const handleFinish = () => { if (allChecked) { onComplete(score); setFinished(true); } };
  if (!question) return <div className="study-empty"><h2>Chưa có câu tự kiểm tra</h2><p>Quay lại lý thuyết hoặc ôn bằng thẻ ghi nhớ.</p></div>;
  if (finished) return <div className="study-quiz-results"><span className="study-muted">Kết quả lượt tự kiểm tra</span><h2>{score.correct}<span> / {score.total}</span></h2><p>câu trả lời đúng · {score.incorrect} câu cần xem lại</p><p className="study-muted">Kết quả giúp xác định phần cần ôn, không thay thế đánh giá học phần.</p><div className="study-row-actions"><button className="study-button study-primary" onClick={() => handleRestart(false)}>Làm lại toàn bộ</button>{score.incorrect > 0 && <button className="study-button" onClick={() => handleRestart(true)}>Luyện các câu chưa đúng</button>}</div><div className="study-result-list">{questions.map((item, position) => <details key={item.id}><summary><span>Câu {position + 1}</span><span>{answers[item.id] === item.correctIndex ? 'Đúng' : 'Cần ôn lại'}</span><ChevronDown size={16} /></summary><MathText>{item.question}</MathText><strong>Đáp án đúng: {String.fromCharCode(65 + item.correctIndex)}</strong><MathText>{item.explanation}</MathText></details>)}</div></div>;
  return <div className="study-quiz"><div className="study-panel-heading"><div><h2>Tự kiểm tra và giải thích</h2><p className="study-muted">Chọn một đáp án rồi kiểm tra lập luận của bạn.</p></div><span className="study-muted">Câu {index + 1} / {questions.length}</span></div><div className="study-quiz-dots" aria-label="Chuyển câu hỏi">{questions.map((item, position) => <button key={item.id} aria-label={`Đến câu ${position + 1}${checked[item.id] ? ', đã kiểm tra' : ''}`} aria-current={index === position ? 'step' : undefined} onClick={() => setIndex(position)}>{position + 1}{checked[item.id] && <Check size={12} />}</button>)}</div><fieldset ref={questionRef} tabIndex={-1} className="study-question"><legend><span className="privacy-sr">Câu hỏi {index + 1}</span></legend><MathText>{question.question}</MathText><div className="study-options">{question.options.map((option, position) => <label key={position} className={`${answers[question.id] === position ? 'is-selected' : ''} ${checked[question.id] && question.correctIndex === position ? 'is-correct' : ''} ${checked[question.id] && answers[question.id] === position && position !== question.correctIndex ? 'is-incorrect' : ''}`}><input type="radio" name={`answer-${question.id}`} checked={answers[question.id] === position} disabled={Boolean(checked[question.id])} onChange={() => setAnswers(previous => ({ ...previous, [question.id]: position }))} /><span className="study-option-letter">{String.fromCharCode(65 + position)}</span><MathText>{option}</MathText>{checked[question.id] && question.correctIndex === position && <span className="study-answer-tag"><Check size={14} /> Đáp án đúng</span>}</label>)}</div></fieldset>{checked[question.id] && <section className="study-explanation" aria-live="polite"><h3>{answers[question.id] === question.correctIndex ? 'Chính xác' : `Chưa chính xác · Đáp án ${String.fromCharCode(65 + question.correctIndex)}`}</h3><MathText>{question.explanation}</MathText>{question.distractorAnalysis && <details><summary>Phân tích các lựa chọn khác</summary><MathText>{question.distractorAnalysis}</MathText></details>}<button className="study-text-button" onClick={() => onTheory(question.sectionId)}><BookOpen size={14} /> Đọc lại lý thuyết</button></section>}<div className="study-quiz-actions"><button className="study-button" disabled={index === 0} onClick={() => setIndex(index - 1)}><ChevronLeft size={16} /> Câu trước</button>{!checked[question.id] ? <button className="study-button study-primary" disabled={!Number.isInteger(answers[question.id])} onClick={() => setChecked(previous => ({ ...previous, [question.id]: true }))}>Kiểm tra đáp án</button> : index < questions.length - 1 ? <button className="study-button study-primary" onClick={() => setIndex(index + 1)}>Câu tiếp theo <ChevronRight size={16} /></button> : <button className="study-button study-primary" disabled={!allChecked} onClick={handleFinish}>Xem kết quả</button>}</div>{!allChecked && index === questions.length - 1 && checked[question.id] && <p className="study-muted">Kiểm tra đáp án ở tất cả các câu trước khi kết thúc.</p>}</div>;
}
