import { test, expect } from '@playwright/test';

test.beforeEach(async ({ context }) => {
  await context.route('https://accounts.google.com/**', route => route.fulfill({ body: '' }));
  await context.route('**/api/**', route => route.fulfill({
    status: route.request().method() === 'GET' ? 200 : 403,
    json: { success: false, user: null, data: [], posts: [], notifications: [], unreadCount: 0 },
  }));
});

for (const size of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 844, height: 390 }, { width: 320, height: 568 }]) {
  test(`Search is contained, named and keyboard operable at ${size.width}`, async ({ page }, info) => {
    await page.setViewportSize(size);
    await page.goto('/resources');
    const consent = page.getByRole('button', { name: 'Chỉ dùng cần thiết', exact: true });
    if (await consent.isVisible()) await consent.click();
    const trigger = page.getByRole('button', { name: 'Mở tìm kiếm', exact: true });
    const menu = page.getByRole('button', { name: 'Mở menu', exact: true });
    const mobile = await menu.isVisible();
    const openSearch = async () => {
      if (mobile) {
        await menu.click();
        await page.getByRole('dialog', { name: 'Menu điều hướng' }).getByRole('button', { name: 'Tìm kiếm', exact: true }).click();
        await expect(page.getByRole('dialog', { name: 'Menu điều hướng' })).not.toBeVisible();
      } else await trigger.click();
    };
    await openSearch();
    const dialog = page.getByRole('dialog', { name: 'Tìm nhanh học liệu', exact: true });
    await expect(dialog).toBeVisible();
    const input = dialog.getByRole('searchbox', { name: 'Từ khóa tìm học liệu' });
    await expect(input).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press('Tab');
      expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true);
    }
    const close = dialog.getByRole('button', { name: 'Đóng tìm kiếm' });
    await expect(close).toBeInViewport({ ratio: 1 });
    expect(await close.evaluate(element => {
      const r = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
    })).toBe(true);
    await page.screenshot({ path: info.outputPath(`search-${size.width}.png`) });
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0); await expect(mobile ? menu : trigger).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
    await openSearch();
    await dialog.getByRole('button', { name: 'Ma trận', exact: true }).click();
    await expect(input).toHaveValue('Ma trận');
    await expect(input).toBeFocused();
    await input.press('Enter');
    await expect(page).toHaveURL(/\/resources\?q=Ma%20tr%E1%BA%ADn/);
    await expect(dialog).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width);
  });
}
