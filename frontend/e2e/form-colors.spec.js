import { test, expect } from '@playwright/test';

test.beforeEach(async ({ context }) => {
  await context.route('https://accounts.google.com/**', route => route.fulfill({ body: '' }));
  await context.route('**/api/**', route => route.fulfill({ status: route.request().method() === 'GET' ? 200 : 403, json: { success: false, user: null, data: [], posts: [], notifications: [], unreadCount: 0 } }));
});

test('Course paper fields retain readable ink before focus, during typing and under autofill', async ({ page, context }, info) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/courses');
    const consent = page.getByRole('button', { name: 'Chỉ dùng cần thiết', exact: true });
    if (await consent.isVisible()) await consent.click();
    const name = page.locator('.enroll-form input.form-input').first();
    const notes = page.locator('.enroll-form textarea.form-input');
    const readable = async element => {
      const colors = await element.evaluate(node => {
        const style = getComputedStyle(node);
        return { paper: style.backgroundColor, ink: style.webkitTextFillColor, placeholder: getComputedStyle(node, '::placeholder').webkitTextFillColor };
      });
      expect(colors.paper).toMatch(/^rgba?\(255, 254, 253/);
      expect(colors.ink).toBe('rgb(25, 25, 24)');
      const hint = colors.placeholder.match(/[\d.]+/g).slice(0, 3).map(Number);
      const luminance = rgb => rgb.map(value => { value /= 255; return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4; }).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
      expect((luminance([255, 254, 253]) + .05) / (luminance(hint) + .05)).toBeGreaterThanOrEqual(4.5);
    };
    for (const field of [name, notes]) {
      await field.scrollIntoViewIfNeeded();
      await readable(field);
      await field.fill('Học viên kiểm tra — ôn tập Toán cao cấp');
      await readable(field);
      await field.blur();
      await readable(field);
    }
    const cdp = await context.newCDPSession(page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument');
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '.enroll-form input.form-input' });
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['autofill'] });
    await expect.poll(() => name.evaluate(node => getComputedStyle(node).webkitTextFillColor)).toBe('rgb(25, 25, 24)');
    await expect.poll(() => name.evaluate(node => getComputedStyle(node).boxShadow)).toContain('1000px');
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
    await cdp.detach();
    await name.scrollIntoViewIfNeeded();
    await page.screenshot({ path: info.outputPath(`course-form-${width}.png`) });
  }
});
