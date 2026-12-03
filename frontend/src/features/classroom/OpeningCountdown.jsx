import { useEffect, useState } from 'react';
import { Clock3 } from 'lucide-react';

export default function OpeningCountdown({ until, serverNow, onElapsed }) {
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.ceil((new Date(until) - new Date(serverNow)) / 1000)));
  useEffect(() => {
    const initial = new Date(until) - new Date(serverNow), started = performance.now();
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((initial - (performance.now() - started)) / 1000));
      setRemaining(seconds);
      if (!seconds) { clearInterval(timer); onElapsed(); }
    }, 250);
    return () => clearInterval(timer);
  }, [until, serverNow, onElapsed]);
  const days = Math.floor(remaining / 86400), hours = Math.floor(remaining % 86400 / 3600), minutes = Math.floor(remaining % 3600 / 60), seconds = remaining % 60;
  const time = [hours, minutes, seconds].map(value => String(value).padStart(2, '0')).join(':');
  return <div className="cr-opening-countdown"><span><Clock3 size={16}/>Đề sẽ mở sau</span><strong aria-label={`Còn ${days ? `${days} ngày, ` : ''}${hours} giờ ${minutes} phút ${seconds} giây`}>{days > 0 && `${days} ngày `}{time}</strong><small>Giờ Việt Nam · GMT+7. Thời gian làm bài chỉ tính sau khi bạn bấm bắt đầu.</small></div>;
}
