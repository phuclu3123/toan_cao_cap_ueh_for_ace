import { studyTopics } from '../src/data/studyCurriculum.js';

// Illustration checks opt in explicitly; the normal exam reading starts closed.
export async function openStudyIllustration(page) {
  await page.locator('.study-article > h2').waitFor({ state: 'visible' });
  const toggle = page.locator('.study-example-disclosure > summary').filter({ hasText: 'Khám phá minh họa tương tác' });
  if (await toggle.count() && !await toggle.evaluate(node => node.parentElement.open)) await toggle.click();
}

// Explicit opt-in session for offline UI tests. Content fixtures never grant access.
export async function mockStudySession(surface, { role = 'Student' } = {}) {
  const user = { id: 'study-offline-audit', name: 'Thành viên kiểm tra', email: 'study@example.invalid', role };
  for (const [path, data] of [
    ['auth/me', { success: true, user }],
    ['flashcard-access/me', { success: true, access: { allowed: true, isAdmin: role === 'Admin', status: 'ACTIVE', expiresAt: null } }],
  ]) await surface.route(`**/api/${path}`, route => route.fulfill({
    status: route.request().method() === 'GET' ? 200 : 403,
    json: route.request().method() === 'GET' ? data : { success: false, message: 'Read-only study fixture.' },
  }));
}

export async function mockStudyContent(surface, { topics = studyTopics, versions = {} } = {}) {
  await surface.route('**/api/flashcards/topics', route => {
    if (route.request().method() !== 'GET') return route.fulfill({ status: 403, json: { success: false, message: 'Read-only study fixture.' } });
    return route.fulfill({ json: { success: true, topics: topics.map(({ id, order, shortTitle, title, category }) => ({ id, order, shortTitle, title, category, version: versions[id] || 1 })) } });
  });
  await surface.route('**/api/flashcards/topics/*', route => {
    if (route.request().method() !== 'GET') return route.fulfill({ status: 403, json: { success: false, message: 'Read-only study fixture.' } });
    const topic = topics.find(t => t.id === new URL(route.request().url()).pathname.split('/').at(-1));
    return route.fulfill({ status: topic ? 200 : 404, json: { success: Boolean(topic), topic, version: versions[topic?.id] || 1 } });
  });
}
