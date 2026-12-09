import { safeLocalStorage } from './safeStorage';

const DAY = 86400000;
const MILESTONES = [30, 10, 5, 3, 1];
const vietnamDate = value => new Date(value + 7 * 3600000).toISOString().slice(0, 10);

export const examReminderKey = (owner, exam, days) =>
  `m4a:exam-reminder:v1:${owner}:${exam.id}:${exam.examAt}:${days}`;

export function examReminderMilestone(exam, now) {
  const at=Date.parse(exam.examAt);
  if(!Number.isFinite(at) || !Number.isFinite(now) || at<=now)return null;
  const days=Math.round((Date.parse(`${vietnamDate(at)}T00:00:00Z`)-Date.parse(`${vietnamDate(now)}T00:00:00Z`))/DAY);
  return MILESTONES.includes(days)?days:null;
}

// Calendar days in Vietnam, rather than rounded 24-hour durations. A morning
// exam and an evening visit on the previous day still mean "tomorrow".
export function pendingExamReminders(owner, exams, now) {
  if (!owner || !Number.isFinite(now)) return [];
  return (exams || []).flatMap(exam => {
    const days=examReminderMilestone(exam,now);
    if (days===null || exam.dismissedReminderDays?.includes(days)
      || safeLocalStorage.getItem(examReminderKey(owner, exam, days)) === '1') return [];
    return [{ ...exam, days }];
  }).sort((a, b) => Date.parse(a.examAt) - Date.parse(b.examAt));
}
