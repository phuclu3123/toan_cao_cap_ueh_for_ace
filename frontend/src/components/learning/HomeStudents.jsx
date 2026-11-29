import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import '../../assets/styles/HomeStudents.css';

const students = [
  { name: 'Châu', image: 'chau', color: 'lavender', wish: 'Chúc Châu luôn tự tin với cách nghĩ của mình, gặp bài khó vẫn đủ kiên nhẫn để thử thêm một hướng giải. Mong những lần “à, hiểu rồi!” ngày càng nhiều, và điểm A đến từ chính điều Châu đã hiểu.' },
  { name: 'Vanh', image: 'vanh', color: 'peach', wish: 'Chúc Vanh giữ được sự bình tĩnh trước mỗi kỳ thi và niềm vui trong từng buổi học. Cứ chắc từng bước, làm kỹ từng bài; mong mỗi lần nhìn lại, Vanh đều thấy mình đã tiến xa hơn một chút.' },
  { name: 'Ánh', image: 'anh', color: 'sky', wish: 'Chúc Ánh có một hành trình đại học nhiều trải nghiệm đẹp, học được điều mình thích và chinh phục được điều từng thấy khó. Mong Toán trở thành một người bạn dễ gần hơn, và những mục tiêu phía trước lần lượt thành hiện thực.' }
];

// Names and photographs supplied by the owner. Reviews require the student's own words.
export default function HomeStudents() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const titleId = useId();
  useEffect(() => {
    if (!selected) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.current.open) dialog.current.showModal();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [selected]);
  return <section className="hp-students container" aria-labelledby="hp-students-title">
    <header className="hp-students-intro hp-reveal">
      <span className="hp-kicker">CÙNG NHAU HỌC TOÁN</span>
      <h2 id="hp-students-title">Mỗi người một điểm bắt đầu.</h2>
      <p>Cảm ơn các bạn đã trở thành một phần của α∫M4A. Mình muốn nơi này là chỗ bạn có thể hỏi lại, thử lại, và hiểu thêm một chút sau mỗi bài học.</p>
      <Link to="/community">Cùng trao đổi một bài Toán <ArrowUpRight size={18}/></Link>
    </header>
    <div className="hp-students-portraits">
      {students.map(student => <button type="button" className="hp-student-print hp-reveal" data-tone={student.color} key={student.image} aria-haspopup="dialog" aria-label={`Mở lời nhắn cùng ${student.name}`} onClick={() => setSelected(student)}>
        <img src={`/images/home/students/${student.image}.webp`} width="600" height="760" alt={student.name} loading="lazy" decoding="async"/>
        <span className="hp-student-name">{student.name}<ArrowUpRight size={16} aria-hidden="true"/></span>
        <span className="hp-student-open">Mở lời nhắn</span>
      </button>)}
    </div>
    <dialog ref={dialog} className="hp-student-dialog" aria-labelledby={titleId} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      {selected && <div className="hp-student-letter" data-tone={selected.color}>
        <button type="button" className="hp-student-dialog-close" onClick={() => dialog.current.close()} aria-label="Đóng lời nhắn" autoFocus><X size={22}/></button>
        <img src={`/images/home/students/${selected.image}.webp`} alt={selected.name} width="600" height="800"/>
        <div className="hp-student-letter-copy">
          <span className="hp-kicker">MỘT LỜI NHẮN TỪ PHÚC</span>
          <h3 id={titleId}>Gửi {selected.name},</h3>
          <p>Cảm ơn {selected.name} đã đồng hành cùng α∫M4A.</p>
          <p>{selected.wish}</p>
          <p>Có điều gì chưa rõ thì cứ hỏi lại nhé. Mình cùng đi tiếp, từng bài một.</p>
          <span className="hp-student-letter-signature">Phúc</span>
          <Link to="/community" onClick={() => dialog.current.close()}>Ghé góc hỏi đáp <ArrowUpRight size={17}/></Link>
        </div>
      </div>}
    </dialog>
  </section>;
}
import { useEffect, useId, useRef, useState } from 'react';
