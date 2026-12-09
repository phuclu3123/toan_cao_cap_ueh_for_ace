export const GUIDE_WELCOME_OPEN_EVENT = 'm4a:guide-welcome:open';
export const STUDY_EXAM_OPEN_EVENT = 'm4a:study-exam:open';

export function openGuideWelcome() {
  window.dispatchEvent(new Event(GUIDE_WELCOME_OPEN_EVENT));
}
