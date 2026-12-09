import { useState, useRef, useEffect, useLayoutEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Bell, BellOff, CheckCheck, Trash2, MessageSquare, Heart, CheckCircle2, Clock3, CreditCard,BookOpen,ShieldCheck,FileText, X, Settings2, ArrowRight, LogIn } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';
import CommunityAvatar from './CommunityAvatar';
import useExclusiveOverlay from '../../hooks/useExclusiveOverlay';
import '../../assets/styles/community.css';
import '../../assets/styles/NotificationInbox.css';

/**
 * Format relative date time for notifications
 */
function formatNotifTime(dateString) {
  if (!dateString) return 'Gần đây';
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffMin = Math.floor(diffMs / (1000 * 60));
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffMin < 1) return 'Vừa xong';
  if (diffMin < 60) return `${diffMin} phút trước`;
  if (diffHour < 24) return `${diffHour} giờ trước`;
  return `${diffDay} ngày trước`;
}

/**
 * NotificationDropdown component with real-time updates and deep link scrolling.
 */
export default function NotificationDropdown() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAllNotifications, notificationError, notificationBusy, notificationLoading, refreshNotifications } = useNotifications();
  const { currentUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const panelId = useId();
  useExclusiveOverlay(isOpen,()=>setIsOpen(false),{hostRef:dropdownRef});
  const [position, setPosition] = useState({});
  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!isOpen) return;
    const place = () => {
      const box = triggerRef.current.getBoundingClientRect();
      if (!box.width || !box.height) {setIsOpen(false);return;}
      const width = Math.min(400, window.innerWidth - 24);
      const top = Math.min(box.bottom + 12, window.innerHeight - 160);
      setPosition({ top: Math.max(12, top), left: Math.max(12, Math.min(box.right - width, window.innerWidth - width - 12)), width, maxHeight: Math.max(140, window.innerHeight - top - 16) });
    };
    place();
    closeRef.current?.focus();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    refreshNotifications();

    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target) && !panelRef.current?.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') { setIsOpen(false); triggerRef.current?.focus(); }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  // The provider owns polling; opening the panel requests one fresh snapshot.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleItemClick = (notif) => {
    markAsRead(notif.id);
    setIsOpen(false);

    if (notif.link) {
      navigate(notif.link);
      // If link contains hash (#ans-...), smooth scroll after navigation
      if (notif.link.includes('#')) {
        const hash = notif.link.split('#')[1];
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
            el.classList.add('highlight-target-pulse');
            setTimeout(() => el.classList.remove('highlight-target-pulse'), 3000);
          }
        }, 300);
      }
    }
  };

  const getNotifIcon = (type) => {
    switch (type) {
      case 'classroom_grade_published':
        return <CheckCheck size={16} className="notif-type-icon icon-accepted" />;
      case 'classroom_regrade_requested':
        return <MessageSquare size={16} className="notif-type-icon icon-comment" />;
      case 'payment_paid':
      case 'enrollment_granted':
      case 'enrollment_restored':
        return <CheckCircle2 size={16} className="notif-type-icon icon-accepted" />;
      case 'payment_expiring':
      case 'payment_pending_access':
      case 'study_reminder':
        return <Clock3 size={16} className="notif-type-icon" />;
      case 'payment_closed':
      case 'refund_confirmed':
        return <CreditCard size={16} className="notif-type-icon" />;
      case 'password_changed':
      case 'email_changed':
      case 'enrollment_revoked':
      case 'access_changed':
        return <ShieldCheck size={16} className="notif-type-icon" />;
      case 'course_update':
      case 'weekly_summary':
        return <BookOpen size={16} className="notif-type-icon" />;
      case 'new_article':
        return <FileText size={16} className="notif-type-icon" />;
      case 'support_paid':
        return <Heart size={16} className="notif-type-icon icon-heart" />;
      case 'accepted_solution':
        return <CheckCircle2 size={16} className="notif-type-icon icon-accepted" />;
      case 'upvote':
      case 'comment_reaction':
      case 'lesson_comment_heart':
      case 'lesson_video_heart':
        return <Heart size={16} className="notif-type-icon icon-heart" />;
      case 'answer':
      case 'comment':
      default:
        return <MessageSquare size={16} className="notif-type-icon icon-comment" />;
    }
  };

  return (
    <div className="notif-dropdown-container" ref={dropdownRef}>
      <button
        type="button"
        ref={triggerRef}
        className="notif-trigger-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={unreadCount ? `Thông báo, ${unreadCount} chưa đọc` : 'Xem thông báo'}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={isOpen ? panelId : undefined}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="notif-badge-pill">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && createPortal(
        <div className="notification-inbox notif-dropdown-popover overlay-popover-active" ref={panelRef} id={panelId} style={position} role="dialog" aria-label="Trung tâm thông báo">
          <div className="notif-popover-header">
            <div className="notif-title-row">
              <h3>Thông báo</h3>
              {unreadCount > 0 && (
                <span className="notif-unread-tag">{unreadCount} mới</span>
              )}
            </div>

            <div className="notif-header-actions">
              <button ref={closeRef} type="button" className="notif-close" aria-label="Đóng thông báo" onClick={()=>{setIsOpen(false);triggerRef.current?.focus();}}><X size={18}/></button>
            </div>
          </div>
          {currentUser && notifications.length > 0 && <div className="notif-toolbar">
              {unreadCount > 0 && (
                <button
                  type="button"
                  className="notif-text-btn"
                  onClick={markAllAsRead}
                  disabled={notificationBusy}
                  title="Đánh dấu tất cả là đã đọc"
                >
                  <CheckCheck size={14} />
                  <span>Đã đọc tất cả</span>
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  type="button"
                  className="notif-text-btn btn-clear-all"
                  onClick={clearAllNotifications}
                  disabled={notificationBusy}
                  title="Xóa toàn bộ thông báo"
                  aria-label="Xóa toàn bộ thông báo"
                >
                  <Trash2 size={14} />
                </button>
              )}
          </div>}

          <div className="notif-popover-list">
            {notificationError && <div className="notif-fetch-error" role="status">Chưa cập nhật được thông báo. {notifications.length > 0 && 'Đang hiển thị dữ liệu đã tải.'} <button type="button" onClick={refreshNotifications}>Thử lại</button></div>}
            {!currentUser ? <div className="notif-empty-state"><Bell size={28}/><strong>Thông báo dành cho bạn</strong><p>Đăng nhập để xem phản hồi, cập nhật khóa học và kết quả học tập.</p><button className="notif-login" type="button" onClick={()=>{setIsOpen(false);window.dispatchEvent(new Event('ueh-tcc-open-login'));}}><LogIn size={16}/>Đăng nhập</button></div> : notificationLoading ? <div className="notif-empty-state" role="status"><Bell size={26}/><p>Đang tải thông báo…</p></div> : notifications.length === 0 ? (
              <div className="notif-empty-state">
                <BellOff size={28} />
                <strong>{notificationError ? 'Chưa tải được thông báo' : 'Bạn đã xem hết thông báo'}</strong>
                <p>{notificationError ? 'Hãy thử tải lại sau ít phút.' : 'Phản hồi và cập nhật mới sẽ xuất hiện tại đây.'}</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`notif-item-card ${!n.isRead ? 'unread' : 'read'}`}
                  onClick={() => handleItemClick(n)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleItemClick(n); } }}
                >
                  <div className="notif-item-icon-box">
                    {n.actor?.id ? <CommunityAvatar src={n.actor.avatar} name={n.actor.name} /> : getNotifIcon(n.type)}
                  </div>

                  <div className="notif-item-content">
                    <h4 className="notif-item-title">{n.title}</h4>
                    <p className="notif-item-message">{n.message}</p>
                    <span className="notif-item-time">{formatNotifTime(n.createdAt)}</span>
                  </div>

                  {!n.isRead && <span className="notif-unread-dot" aria-label="Chưa đọc" />}
                </div>
              ))
            )}
          </div>
          <button type="button" className="notif-settings-link" onClick={()=>{setIsOpen(false);navigate('/notifications/settings');}}><Settings2 size={17}/><span>Cài đặt nhận thông báo</span><ArrowRight size={17}/></button>
        </div>
      , document.body)}
    </div>
  );
}
