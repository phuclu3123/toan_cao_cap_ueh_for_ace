import { test, expect } from '@playwright/test';
import { translations } from '../src/utils/translations.js';

test.beforeEach(async ({ context }) => {
  await context.route('https://accounts.google.com/**', route => route.fulfill({ body: '' }));
  await context.route('**/api/**', route => route.fulfill({ status: route.request().method() === 'GET' ? 200 : 403, json: { success: true, user: null, data: [], posts: [], notifications: [], unreadCount: 0 } }));
});

async function essential(page) {
  const consent = page.getByRole('button', { name: 'Chỉ dùng cần thiết', exact: true });
  if (await consent.isVisible()) await consent.click();
}
async function isReachable(locator) {
  return locator.evaluate(element => {
    const rect = element.getBoundingClientRect();
    const target = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
    return Boolean(target && (target === element || element.contains(target)));
  });
}

test('Missing routes retain readable theme ink and a working recovery action', async ({ page }) => {
  await page.goto('/audit-missing-page'); await essential(page);
  const heading = page.locator('.not-found-card h1');
  await expect(heading).toHaveText('404 - Trang Không Tồn Tại');
  expect(await heading.evaluate(element => {
    const color = document.createElement('span');
    color.style.color = 'var(--ui-ink)'; element.append(color);
    const matches = getComputedStyle(element).color === getComputedStyle(color).color;
    color.remove(); return matches;
  })).toBe(true);
  await page.getByRole('link', { name: 'Về trang chủ', exact: true }).click();
  await expect(page).toHaveURL('/');
});

test('Footer credits remain reachable above floating controls on narrow and short screens', async ({ page }) => {
  for (const size of [{ width: 320, height: 740 }, { width: 390, height: 844 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(size); await page.goto('/resources'); await essential(page);
    const credits = page.locator('#footer .credits');
    await credits.scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(credits).toBeInViewport();
    for (const element of await credits.locator('a,button').all()) expect(await isReachable(element)).toBe(true);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width);
  }
});

test('Gift opens by keyboard, supports reduced motion and keeps its close action while scrolling', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const size of [{ width: 390, height: 844 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(size); await page.goto('/20-10');
    const rose = page.locator('button.rose-svg-wrapper');
    await rose.focus(); await rose.press('Enter');
    const trigger = page.getByRole('button', { name: 'Mở thư chúc mừng', exact: true });
    await expect(trigger).toBeFocused(); await trigger.press('Enter');
    const dialog = page.getByRole('dialog', { name: translations.vi.giftPage.letterTitle });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.letter-body-text')).toHaveText(translations.vi.giftPage.letterBody);
    await dialog.locator('.letter-modal-dashed-border').evaluate(element => { element.scrollTop = element.scrollHeight; });
    expect(await dialog.locator('.letter-body-text').evaluate(element => {
      const body = element.getBoundingClientRect();
      const scroller = element.closest('.letter-modal-dashed-border').getBoundingClientRect();
      return body.bottom <= Math.min(scroller.bottom, innerHeight) + 1;
    })).toBe(true);
    const close = dialog.getByRole('button', { name: 'Đóng thư', exact: true });
    expect(await isReachable(close)).toBe(true);
    await page.screenshot({ path: info.outputPath(`gift-dialog-${size.width}.png`) });
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0); await expect(trigger).toBeFocused();
  }
});

test('Normal letter typing completes the original message and clears its timers on close', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/20-10');
  const rose = page.locator('button.rose-svg-wrapper');
  await rose.focus(); await rose.press('Enter');
  const trigger = page.getByRole('button', { name: 'Mở thư chúc mừng', exact: true });
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: translations.vi.giftPage.letterTitle });
  await expect(dialog.locator('.letter-title')).toHaveText(translations.vi.giftPage.letterTitle, { timeout: 10000 });
  await expect(dialog.locator('.letter-body-text')).toHaveText(translations.vi.giftPage.letterBody, { timeout: 25000 });
  await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await expect(dialog.locator('.letter-body-text')).toHaveText('');
  await page.keyboard.press('Escape'); await expect(dialog).toHaveCount(0);
});
