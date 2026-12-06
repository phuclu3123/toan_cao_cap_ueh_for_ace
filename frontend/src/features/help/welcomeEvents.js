export const GUIDE_WELCOME_OPEN_EVENT = 'm4a:guide-welcome:open';

export function openGuideWelcome() {
  window.dispatchEvent(new Event(GUIDE_WELCOME_OPEN_EVENT));
}
