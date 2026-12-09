import { useEffect, useMemo, useState } from 'react';
import { coursesData } from '../data/coursesData';
import { commerceRequest, COMMERCE_EVENT, money } from '../services/courseCommerceService';
import { COURSE_CLICK_EVENT, getCourseClickCounts } from '../services/courseClickService';

export default function useCourseCatalog() {
  const [offers, setOffers] = useState([]);
  const [error, setError] = useState('');
  const [clickCounts, setClickCounts] = useState({});
  useEffect(() => {
    const controller = new AbortController();
    const merge = incoming => setClickCounts(previous => {
      const next = { ...previous };
      for (const [id, count] of Object.entries(incoming)) next[id] = Math.max(next[id] ?? 0, count);
      return next;
    });
    getCourseClickCounts(controller.signal).then(counts => {
      if (!controller.signal.aborted) merge(counts);
    }).catch(() => { /* An unavailable counter must not block the course catalog. */ });
    const changed = event => merge({ [event.detail.courseId]: event.detail.clickCount });
    window.addEventListener(COURSE_CLICK_EVENT, changed);
    return () => { controller.abort(); window.removeEventListener(COURSE_CLICK_EVENT, changed); };
  }, []);
  useEffect(() => {
    let active = true;
    let controller;
    const load = () => {
      controller?.abort(); controller = new AbortController();
      commerceRequest('/catalog', undefined, controller.signal).then(result => {
        if (!Array.isArray(result.data)) throw new Error('Invalid course catalog response');
        if (active) { setOffers(result.data); setError(''); }
      }).catch(failure => { if (active && failure.name !== 'AbortError') setError('Chưa cập nhật được học phí. Giá sẽ được xác nhận lại khi đăng ký.'); });
    };
    const handleVisible = () => { if (document.visibilityState === 'visible') load(); };
    load(); window.addEventListener(COMMERCE_EVENT, load); window.addEventListener('focus', load); document.addEventListener('visibilitychange', handleVisible);
    return () => { active = false; controller?.abort(); window.removeEventListener(COMMERCE_EVENT, load); window.removeEventListener('focus', load); document.removeEventListener('visibilitychange', handleVisible); };
  }, []);
  const courses = useMemo(() => coursesData.map(course => {
    const counted = { ...course, clickCount: clickCounts[course.id] ?? null };
    const offer = offers.find(row => row.id === course.id);
    if (!offer) return counted;
    return { ...counted, discountPrice: offer.isFree ? 'Miễn phí' : money(offer.amount), originalPrice: offer.isFree ? '' : money(offer.compareAtAmount || offer.amount), badge: offer.isClosed ? 'TẠM ĐÓNG' : offer.isFree ? 'HỌC MIỄN PHÍ' : 'ĐANG MỞ ĐĂNG KÝ', priceNote: offer.isFree ? 'DÀNH CHO CỘNG ĐỒNG' : 'HỌC PHÍ', isClosed: offer.isClosed, checkoutEnabled: !offer.isClosed, isFree: Boolean(offer.isFree), commerceVersion: offer.version,
      studentsCount: Number.isInteger(offer.studentsCount) ? offer.studentsCount : null,
      lessonsCount: Number.isInteger(offer.lessonsCount) ? offer.lessonsCount : null,
      sectionsCount: Number.isInteger(offer.sectionsCount) ? offer.sectionsCount : null
    };
  }), [offers, clickCounts]);
  return { courses, error };
}
