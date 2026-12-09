import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Play, X } from 'lucide-react';
import { STUDY_EXAM_OPEN_EVENT } from './welcomeEvents';
import useExclusiveOverlay,{lockOverlayScroll} from '../../hooks/useExclusiveOverlay';
import './exam-reminder.css';

export default function ExamReminderDialog({ exams, onClose, en = false }) {
  useExclusiveOverlay(true,onClose,{kind:'modal'});
  const ref = useRef(null);
  const first = exams[0];
  const date = new Intl.DateTimeFormat(en ? 'en-GB' : 'vi-VN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh'
  });
  useEffect(() => {
    const dialog = ref.current, previous = document.activeElement;
    const releaseScroll=lockOverlayScroll();
    dialog.showModal();
    dialog.querySelector('h2')?.focus({ preventScroll: true });
    return () => {
      dialog.close(); releaseScroll();
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);
  const encouragement = en
    ? first.days <= 3 ? 'Review the essentials, practise a little, and make time to rest.' : 'Make a little room for revision today. Start with the topic you need most.'
    : first.days <= 3 ? 'Ôn lại phần trọng tâm, làm một ít bài tập và dành thời gian nghỉ ngơi nhé.' : 'Dành một khoảng thời gian ôn tập hôm nay. Bắt đầu từ phần bạn cần củng cố nhất.';
  return createPortal(<dialog ref={ref} className="exam-reminder" aria-labelledby="exam-reminder-title" aria-describedby="exam-reminder-copy"
    onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
    }}>
    <header className="exam-reminder__header"><div><img src="/images/brand/aim4a-mark.png" alt="M4A" width="32" height="32"/><span>{en ? 'YOUR EXAM REMINDER' : 'NHẮC LỊCH THI'}</span></div><button type="button" aria-label={en ? 'Close reminder' : 'Đóng nhắc lịch thi'} onClick={onClose}><X size={21}/></button></header>
    <div className="exam-reminder__body">
      <section className="exam-reminder__message">
        <h2 id="exam-reminder-title" tabIndex={-1}>{en ? 'A little closer to exam day.' : 'Kỳ thi đang đến gần.'}</h2>
        <p id="exam-reminder-copy">{encouragement}</p>
        <div className="exam-reminder__actions"><Link to="/courses" onClick={onClose}><Play size={17}/>{en ? 'Watch lessons' : 'Xem bài giảng'}<ArrowRight size={17}/></Link><Link className="exam-reminder__practice" to="/exams" onClick={onClose}>{en ? 'Start practising' : 'Luyện đề ngay'}<ArrowRight size={17}/></Link><button type="button" onClick={() => {
          onClose(); requestAnimationFrame(() => window.dispatchEvent(new Event(STUDY_EXAM_OPEN_EVENT)));
        }}><CalendarDays size={17}/>{en ? 'Your exam calendar' : 'Xem lịch thi'}</button></div>
      </section>
      <section className="exam-reminder__schedule" aria-label={en ? 'Upcoming exams' : 'Các kỳ thi sắp tới'}>
        <div className="exam-reminder__days"><span>{en ? 'IN' : 'CÒN'}</span><strong>{first.days}</strong><span>{en ? 'DAYS' : 'NGÀY'}{first.days === 30 ? en ? ' · ABOUT A MONTH' : ' · KHOẢNG 1 THÁNG' : ''}</span></div>
        <ul>{exams.map(exam => <li key={exam.id}><div><strong>{exam.title}</strong>{exams.length > 1 && <span>{en ? `${exam.days} days` : `Còn ${exam.days} ngày`}</span>}</div><time dateTime={exam.examAt}>{date.format(new Date(exam.examAt))}</time></li>)}</ul>
      </section>
    </div>
    <footer>{en ? 'Vietnam time (UTC+7).' : 'Theo giờ Việt Nam (UTC+7).'}</footer>
  </dialog>, document.body);
}
