import { useState, useContext, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, X, ArrowUpRight, PhoneCall, FileText, ArrowUp } from 'lucide-react';
import { LanguageContext } from '../../App';
import ConsultationForm from '../ConsultationForm';
import useExclusiveOverlay,{lockOverlayScroll} from '../../hooks/useExclusiveOverlay';
import './ContactLauncher.css';

export default function ContactLauncher() {
  const [isOpen, setIsOpen] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { language } = useContext(LanguageContext);
  const menuRef = useRef(null);
  const consultationRef = useRef(null);
  useExclusiveOverlay(isOpen,()=>setIsOpen(false));
  useExclusiveOverlay(showConsultationModal,()=>setShowConsultationModal(false),{kind:'modal'});

  useEffect(() => {
    if (!showConsultationModal) return undefined;
    const dialog = consultationRef.current;
    const releaseScroll=lockOverlayScroll();
    dialog?.showModal();
    return () => { dialog?.close(); releaseScroll(); };
  }, [showConsultationModal]);

  // Observe one stable marker instead of updating React on every scroll frame.
  useEffect(() => {
    const marker = document.querySelector('[data-scroll-replay-top]');
    if (!marker) return undefined;
    const observer = new IntersectionObserver(([entry]) => setShowBackToTop(!entry.isIntersecting), { rootMargin: '480px 0px 0px 0px' });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEscape = event => { if (event.key === 'Escape') setIsOpen(false); };
    const handleOutside = event => { if (!menuRef.current?.contains(event.target)) setIsOpen(false); };
    window.addEventListener('keydown', handleEscape);
    window.addEventListener('pointerdown', handleOutside);
    return () => { window.removeEventListener('keydown', handleEscape); window.removeEventListener('pointerdown', handleOutside); };
  }, [isOpen]);

  // Keep the original chat position as the destination of the return button.
  const handleBackToTop = event => {
    setIsOpen(false);
    document.getElementById('main-content')?.focus({ preventScroll: true });
    const instant = event.detail === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: instant ? 'instant' : 'smooth' });
  };

  const labels = {
    vi: {
      launcher: 'Hỗ trợ & Liên hệ',
      zalo: 'Zalo Hỗ Trợ (0833 830 322)',
      consultation: 'Đăng Ký Tư Vấn 1-1'
    },
    en: {
      launcher: 'Support & Contact',
      zalo: 'Zalo Support (0833 830 322)',
      consultation: 'Request 1-on-1 Consultation'
    },
    ja: {
      launcher: 'サポート・お問い合わせ',
      zalo: 'Zalo サポート (0833 830 322)',
      consultation: '1対1相談の申し込み'
    },
    zh: {
      launcher: '支持与联系',
      zalo: 'Zalo 支持 (0833 830 322)',
      consultation: '预约一对一咨询'
    }
  };

  const t = labels[language] || labels.vi;

  return (
    <>
      <div ref={menuRef} className={`contact-launcher-container${showBackToTop ? ' has-back-to-top' : ''}${isOpen?' overlay-popover-active':''}`}>
        <div className="contact-launcher-chat">
        {isOpen && (
          <div className="contact-launcher-menu" id="contact-launcher-menu">
            <header className="launcher-menu-heading"><span>α∫M4A / {language === 'en' ? 'A LITTLE HELP' : 'CÙNG GỠ MỘT CHÚT'}</span><strong>{language === 'en' ? 'Let’s talk.' : 'Bạn cần hỗ trợ gì nè?'}</strong><svg viewBox="0 0 80 25" aria-hidden="true"><path d="M3 12q18-12 36 0t36-3M64 4l12 5-8 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></header>
            <Link to="/huong-dan" className="launcher-item" onClick={() => setIsOpen(false)}><FileText size={18}/><span><strong>{language === 'en' ? 'How to use M4A' : 'Hướng dẫn sử dụng'}</strong><small>{language === 'en' ? 'Find a task and follow the steps.' : 'Tìm đúng việc và làm theo từng bước.'}</small></span><ArrowUpRight size={16}/></Link>
            <a
              href="https://zalo.me/0833830322"
              target="_blank"
              rel="noopener noreferrer"
              className="launcher-item"
            >
              <PhoneCall size={18} />
              <span><strong>{language === 'en' ? 'Chat on Zalo' : 'Nhắn mình qua Zalo'}</strong><small>0833 830 322</small></span><ArrowUpRight size={16}/>
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                setShowConsultationModal(true);
              }}
              className="launcher-item btn-consultation"
            >
              <FileText size={18} />
              <span><strong>{language === 'en' ? 'Find your learning path' : 'Tư vấn lộ trình học'}</strong><small>{language === 'en' ? 'Leave a request. We’ll get in touch.' : 'Để lại lời nhắn, mình sẽ liên hệ.'}</small></span><ArrowUpRight size={16}/>
            </button>
          </div>
        )}

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className={`contact-launcher-trigger ${isOpen ? 'active' : ''}`}
          aria-label={t.launcher}
          aria-expanded={isOpen}
          aria-controls="contact-launcher-menu"
        >
          {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </button>
        </div>
        <button type="button" className="back-to-top-trigger" onClick={handleBackToTop} aria-label={language === 'en' ? 'Back to top' : 'Lên đầu trang'} title={language === 'en' ? 'Back to top' : 'Lên đầu trang'} tabIndex={showBackToTop ? 0 : -1} aria-hidden={!showBackToTop}>
          <ArrowUp size={22} strokeWidth={1.8}/>
        </button>
      </div>

      <dialog ref={consultationRef} aria-label={language === 'en' ? 'Learning consultation' : 'Đăng ký tư vấn lộ trình học'} className="launcher-consultation-dialog" onCancel={() => setShowConsultationModal(false)} onClick={event => { if (event.target === event.currentTarget) setShowConsultationModal(false); }}>
        {showConsultationModal && <ConsultationForm theme="light" variant="guided" onClose={() => setShowConsultationModal(false)} />}
      </dialog>
    </>
  );
}
