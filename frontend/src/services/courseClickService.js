import { apiFetch, readApiJson } from '../utils/apiClient';

export const COURSE_CLICK_EVENT = 'm4a:course-click-count';
const validCount = count => Number.isSafeInteger(count) && count >= 0;

export async function getCourseClickCounts(signal) {
  const payload = await readApiJson(await apiFetch('/api/courses/click-counts', { signal }));
  if (!payload.success || !payload.data || typeof payload.data !== 'object' || Array.isArray(payload.data)) {
    throw new Error('Invalid course click counts');
  }
  return Object.fromEntries(Object.entries(payload.data).filter(([, count]) => validCount(count)));
}

export async function recordCourseClick(courseId) {
  const payload = await readApiJson(await apiFetch(`/api/courses/${encodeURIComponent(courseId)}/clicks`, {
    method: 'POST', keepalive: true, signal: AbortSignal.timeout(8000)
  }));
  if (!payload.success || payload.data?.courseId !== courseId || !validCount(payload.data.clickCount)) {
    throw new Error('Invalid course click receipt');
  }
  window.dispatchEvent(new CustomEvent(COURSE_CLICK_EVENT, { detail: payload.data }));
  return payload.data.clickCount;
}
