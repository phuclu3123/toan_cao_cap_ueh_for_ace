import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BookOpen, CircleHelp, FileCheck2, GraduationCap, MessageSquareText, Users, X } from 'lucide-react';
import { LanguageContext } from '../../App';
import { safeLocalStorage } from '../../utils/safeStorage';
import { useAuth } from '../../contexts/AuthContext';
import { useStudyProgress } from '../../contexts/StudyActivityContext';
import { examReminderKey,examReminderMilestone,pendingExamReminders } from '../../utils/examReminders';
import useCourseCatalog from '../../hooks/useCourseCatalog';
import GuideWelcomeArtwork from './GuideWelcomeArtwork';
import ExamReminderDialog from './ExamReminderDialog';
import useExclusiveOverlay,{lockOverlayScroll} from '../../hooks/useExclusiveOverlay';
import { GUIDE_WELCOME_OPEN_EVENT } from './welcomeEvents';
import './guide-welcome.css';

const SEEN_KEY = 'm4a:guide-welcome:2026-12-v1';
const entryPages = new Set(['/', '/courses', '/resources', '/blog', '/community', '/about']);
const competingOverlay = '#app-boot, .cookie-banner, dialog[open], .auth-modal-overlay, .search-overlay, .mobile-drawer.open, .brand-loader, .modal-overlay, .learning-player-backdrop, .course-pdf-backdrop, .study-session-status__panel, .study-exam-dock__panel';
const shortcuts = [
  { slug: 'tham-gia-lop', icon: Users, title: 'Vào lớp học riêng', en: 'Join your class' },
  { slug: 'nop-bai-viet-tay', icon: FileCheck2, title: 'Làm bài & nộp tự luận', en: 'Take an exam and upload work' },
  { slug: 'xem-diem-loi-chua', icon: MessageSquareText, title: 'Xem điểm & lời chữa', en: 'Read grades and feedback' },
];

function WelcomeDialog({ onClose }) {
  useExclusiveOverlay(true,onClose,{kind:'modal'});
  const ref = useRef(null), previousFocus = useRef(null);
  const { language } = useContext(LanguageContext), en = language === 'en';
  const { courses } = useCourseCatalog();
  const course = courses.find(item => item.id === 'tu-hoc-toan-cao-cap');
  const isFree = course?.isFree && !course.isClosed;
  useEffect(() => {
    const dialog = ref.current, releaseScroll=lockOverlayScroll();
    previousFocus.current = document.activeElement;
    dialog.showModal();
    dialog.querySelector('h2')?.focus({ preventScroll: true });
    return () => {
      dialog.close(); releaseScroll();
      if (previousFocus.current?.isConnected) previousFocus.current.focus({ preventScroll: true });
    };
  }, []);
  const close = () => { ref.current?.close(); onClose(); };
  return createPortal(<dialog ref={ref} className="m4a-welcome" aria-labelledby="m4a-welcome-title" aria-describedby="m4a-welcome-summary"
    onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <header className="m4a-welcome-header"><div><img src="/images/brand/aim4a-mark.png" alt="" width="34" height="34"/><span>{en ? 'YOUR M4A GUIDE' : 'HƯỚNG DẪN M4A'}</span></div><button type="button" className="m4a-welcome-close" aria-label={en ? 'Close introduction' : 'Đóng thông báo giới thiệu'} onClick={close}><X size={21}/></button></header>
    <div className="m4a-welcome-content">
      <section className="m4a-welcome-guide">
        <h2 id="m4a-welcome-title" tabIndex="-1">{en ? <>New to M4A?<br/>Start here.</> : <>Mới đến M4A?<br/>Bắt đầu từ đây.</>}</h2>
        <p id="m4a-welcome-summary">{en ? 'Learn your way around courses, practice and private classes with our step-by-step guide.' : 'Học, luyện đề hay tham gia lớp riêng — tìm đúng tính năng và làm theo từng bước trong hướng dẫn mới.'}</p>
        <div className="m4a-welcome-shortcuts">{shortcuts.map(item => {
          const Icon = item.icon;
          return <Link key={item.slug} to={`/huong-dan/${item.slug}`} onClick={close}><Icon size={18}/><span>{en ? item.en : item.title}</span><ArrowRight size={15}/></Link>;
        })}</div>
        <Link className="m4a-welcome-primary" to="/huong-dan" onClick={close}><BookOpen size={18}/>{en ? 'Explore the guide' : 'Khám phá hướng dẫn'}<ArrowRight size={18}/></Link>
      </section>
      <aside className="m4a-welcome-course">
        <div className="m4a-welcome-course-art"><GuideWelcomeArtwork /></div>
        <div className="m4a-welcome-course-copy"><span className="m4a-welcome-course-label"><GraduationCap size={16}/>{isFree ? en ? 'Free for the community' : 'Miễn phí cho cộng đồng' : en ? 'Video lessons' : 'Bài giảng video'}</span><h3>{en ? 'Self-study Advanced Mathematics' : 'Tự học Toán cao cấp'}</h3><p>{en ? 'Build your foundations with structured video lessons.' : 'Từ nền tảng đến ứng dụng, học theo từng bài giảng video.'}</p><Link to="/course/tu-hoc-toan-cao-cap" onClick={close}>{isFree ? en ? 'Explore the free course' : 'Xem khóa học miễn phí' : en ? 'Explore the course' : 'Khám phá khóa học'}<ArrowRight size={16}/></Link></div>
      </aside>
    </div>
    <footer className="m4a-welcome-footer"><CircleHelp size={16}/><span>{en ? 'The guide is always available in the menu and the ? button.' : 'Bạn luôn có thể mở hướng dẫn từ menu hoặc nút ? trên thanh điều hướng.'}</span></footer>
  </dialog>, document.body);
}

export default function GuideWelcome() {
  const location = useLocation();
  const {currentUser,loading:authLoading}=useAuth();
  const study=useStudyProgress();
  const {language}=useContext(LanguageContext);
  const owner=currentUser?.id || null;
  const [dismissed, setDismissed] = useState(() => safeLocalStorage.getItem(SEEN_KEY) === '1');
  const [popup,setPopup]=useState(null);
  const [now,setNow]=useState(Date.now);
  const autoShown=useRef(new Set());
  const open=popup?.page===location.pathname && (popup.kind==='guide' || popup.owner===owner);
  const setOpen = useCallback(value => setPopup(value?{kind:'guide',page:location.pathname}:null), [location.pathname]);
  const eligible = entryPages.has(location.pathname);
  const reminderEligible=eligible || /^\/course\/[^/]+\/?$/.test(location.pathname);
  useEffect(()=>{
    const offset=study.progress?.serverTime?Date.parse(study.progress.serverTime)-Date.now():0;
    const tick=()=>setNow(Date.now()+offset);
    tick();const timer=setInterval(tick,30000);
    window.addEventListener('focus',tick);
    return()=>{clearInterval(timer);window.removeEventListener('focus',tick);};
  },[study.progress?.serverTime]);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(GUIDE_WELCOME_OPEN_EVENT, show);
    return () => window.removeEventListener(GUIDE_WELCOME_OPEN_EVENT, show);
  }, [setOpen]);
  useEffect(() => {
    const visitor=owner || 'guest';
    if (open || authLoading || autoShown.current.has(visitor) || (!eligible && !reminderEligible)) return;
    // Wait for the account calendar before selecting the introductory popup.
    // A critical exam day takes its place, including for returning visitors.
    if(owner && !study.progress) return;
    const reminders=reminderEligible?pendingExamReminders(owner,study.progress?.exams,now):[];
    const criticalDay=owner && study.progress?.exams?.some(exam=>examReminderMilestone(exam,now)!==null);
    if(!reminders.length && criticalDay)return;
    if(!reminders.length && (dismissed || !eligible)) return;
    let timer;
    const blocked = () => document.visibilityState !== 'visible' || Boolean(document.querySelector(competingOverlay));
    const schedule = () => {
      if (blocked()) { clearTimeout(timer); timer = undefined; return; }
      if (timer) return;
      timer = setTimeout(() => {
        timer = undefined;
        if (blocked()) return;
        autoShown.current.add(visitor);
        setPopup(reminders.length?{kind:'exam',page:location.pathname,owner,exams:reminders}:{kind:'guide',page:location.pathname});
      }, 1800);
    };
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'open'] });
    document.addEventListener('visibilitychange', schedule); schedule();
    return () => { clearTimeout(timer); observer.disconnect(); document.removeEventListener('visibilitychange', schedule); };
  }, [dismissed,open,eligible,reminderEligible,location.pathname,authLoading,owner,study.progress,now]);
  useEffect(() => {
    const sync = event => { if (event.key === SEEN_KEY && event.newValue === '1') { setDismissed(true); setOpen(false); } };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [setOpen]);
  const close = () => {
    if(popup?.kind==='exam') {
      for(const exam of popup.exams) {
        safeLocalStorage.setItem(examReminderKey(owner,exam,exam.days),'1');
        // Closing remains immediate if the network drops. The local account-
        // scoped receipt avoids repeats if the server receipt cannot be saved.
        void study.dismissExamReminder(exam,exam.days).catch(()=>{});
      }
    } else {safeLocalStorage.setItem(SEEN_KEY,'1');setDismissed(true);}
    setPopup(null);
  };
  return !open?null:popup.kind==='exam'?<ExamReminderDialog exams={popup.exams} onClose={close} en={language==='en'}/>:<WelcomeDialog onClose={close}/>;
}
