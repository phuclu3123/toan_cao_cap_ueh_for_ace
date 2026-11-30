import { expect, test } from '@playwright/test';

const courseId = 'tu-hoc-toan-cao-cap';
const owner = { id: 'deployment-owner-fixture', email: 'owner@example.test', username: 'owner@example.test', name: 'Kiểm tra quản trị', role: 'Admin' };

async function installFixture(context, { legacy = false, ignoreFreeMode = false, missingNotifications = false } = {}) {
  const state = {
    missingNotifications, writes: [],
    offer: { id: courseId, courseId, title: 'Tự học Toán Cao Cấp', amount: 10000, compareAtAmount: 599000, status: 'OPEN', version: 4, isClosed: false,
      ...(!legacy ? { accessMode: 'PAID', isFree: false } : {}) }
  };
  await context.addInitScript(() => localStorage.setItem('ueh_tcc_consent_v1', JSON.stringify({ version: 1, necessary: true, preferences: false })));
  await context.route('https://accounts.google.com/**', route => route.abort());
  await context.route('https://challenges.cloudflare.com/**', route => route.abort());
  await context.route('**/api/**', async route => {
    const request = route.request(), path = new URL(request.url()).pathname;
    const json = data => route.fulfill({ json: { success: true, data } });
    if (path === '/api/auth/me') return route.fulfill({ json: { success: true, user: owner, enrollments: [] } });
    if (path === '/api/auth/providers') return route.fulfill({ json: { providers: { google: { enabled: false }, github: { enabled: false } } } });
    if (path === '/api/course-commerce/catalog') return json([state.offer]);
    if (path === '/api/course-commerce/admin/overview') return json({ courses: [state.offer], totals: [], server: { database: 'connected', commerceReady: true, environment: 'test', uptimeSeconds: 60 } });
    if (path === `/api/course-commerce/admin/${courseId}/price`) {
      const input = request.postDataJSON(); state.writes.push(input);
      state.offer = { ...state.offer, ...input, accessMode: ignoreFreeMode ? 'PAID' : input.accessMode, version: input.version + 1, isFree: !ignoreFreeMode && input.accessMode === 'FREE', updatedAt: new Date().toISOString() };
      return json(state.offer);
    }
    if (path === '/api/notification-admin') {
      if (state.missingNotifications) return route.fulfill({ status: 404, json: { success: false, code: 'API_NOT_FOUND', message: 'API endpoint does not exist.' } });
      return json({ readiness: { enabled: false, provider: 'test', senderConfigured: true, replyToConfigured: true, promotionConfigured: false }, items: [], total: 0, campaigns: [], counts: [] });
    }
    if (path.includes('/course-access/admin/')) return json({ items: [], pagination: { page: 1, total: 0, pages: 1 } });
    return route.fulfill({ json: { success: true, data: [], notifications: [], unreadCount: 0, posts: [], resources: [], stats: { trendingTags: [] }, leaderboard: [], members: [] } });
  });
  return state;
}

test('legacy backend disables free mode without submitting an invalid zero-price update', async ({ page, context }) => {
  const state = await installFixture(context, { legacy: true });
  await page.goto('/admin/courses');
  await expect(page.getByRole('radio', { name: /Khóa học miễn phí/ })).toBeDisabled();
  await expect(page.locator('#free-course-compatibility')).toContainText('Cập nhật backend');
  await expect(page.getByLabel('Học phí (VNĐ)')).toHaveValue('10000');
  expect(state.writes).toEqual([]);
});

test('current backend saves FREE with zero prices and can switch back to PAID', async ({ page, context }) => {
  const state = await installFixture(context);
  await page.goto('/admin/courses');
  await page.getByRole('radio', { name: /Khóa học miễn phí/ }).check();
  await page.getByRole('button', { name: 'Lưu thay đổi', exact: true }).click();
  await expect(page.getByText('Đang mở miễn phí', { exact: true })).toBeVisible();
  expect(state.writes[0]).toEqual({ accessMode: 'FREE', amount: 0, compareAtAmount: 0, status: 'OPEN', version: 4 });
  await page.getByRole('radio', { name: /Khóa học thu phí/ }).check();
  await page.getByLabel('Học phí (VNĐ)').fill('10000');
  await page.getByLabel('Giá tham chiếu (VNĐ)').fill('599000');
  await page.getByRole('button', { name: 'Lưu thay đổi', exact: true }).click();
  await expect(page.getByText('Đang mở thu phí', { exact: true })).toBeVisible();
  expect(state.writes[1]).toEqual({ accessMode: 'PAID', amount: 10000, compareAtAmount: 599000, status: 'OPEN', version: 5 });
});

test('an incompatible save response never displays a false success message', async ({ page, context }) => {
  const state = await installFixture(context, { ignoreFreeMode: true });
  await page.goto('/admin/courses');
  await page.getByRole('radio', { name: /Khóa học miễn phí/ }).check();
  await page.getByRole('button', { name: 'Lưu thay đổi', exact: true }).click();
  await expect(page.locator('.admin-alert.is-error')).toContainText('Máy chủ chưa xác nhận');
  await expect(page.locator('.admin-alert.is-success')).toHaveCount(0);
  expect(state.writes).toHaveLength(1);
});

test('notification admin explains a stale deployment and recovers after refresh', async ({ page, context }, testInfo) => {
  const state = await installFixture(context, { missingNotifications: true });
  await page.goto('/notifications/admin');
  await expect(page.getByRole('alert')).toContainText('Cập nhật backend trên Render');
  await expect(page.getByRole('alert')).not.toContainText('API endpoint does not exist.');
  await page.screenshot({ path: testInfo.outputPath('notification-deployment-message.png') });
  state.missingNotifications = false;
  await page.getByRole('button', { name: 'Làm mới', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Cấu hình gửi thư', exact: true })).toBeVisible();
  await expect(page.locator('.admin-alert.is-error')).toHaveCount(0);
});
