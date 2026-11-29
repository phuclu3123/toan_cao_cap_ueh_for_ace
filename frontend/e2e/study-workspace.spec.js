import { openStudyIllustration, mockStudyContent } from './study-api.fixture.js';
import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { studyTopics } from '../src/data/studyCurriculum.js';
const screenshots = fileURLToPath(new URL('../../artifacts/study-workspace/', import.meta.url));

test.beforeEach(async ({ context }) => {
  await context.route('https://accounts.google.com/**', route => route.fulfill({ contentType: 'application/javascript', body: '' }));
  await context.route('**/api/**', route => {
    if (route.request().method() !== 'GET') return route.fulfill({ status: 403, json: { success: false } });
    return route.fulfill({ json: { success: true, user: { id: 'study-e2e-member', name: 'Thành viên kiểm tra', email: 'study@example.invalid', role: 'Student' }, access: { allowed: true, isAdmin: false, status: 'ACTIVE', expiresAt: null }, data: [], posts: [], notifications: [], members: [], stats: { trendingTags: [] }, leaderboard: [] } });
  });
  await mockStudyContent(context);
});
const enter = async page => { await page.goto('/flashcards'); await expect(page.locator('.study-heading h1')).toHaveText('Ma trận & Định thức'); };
const essential = async page => { await page.getByRole('button', { name: 'Chỉ dùng cần thiết', exact: true }).click(); };

test('Consent sits bottom left, remembers essential choice and can be revised', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 }); await enter(page);
  const banner = page.getByRole('region', { name: 'Lựa chọn cookie' });
  await expect(banner).toBeVisible(); const bounds = await banner.boundingBox();
  expect(bounds.x).toBeLessThan(40); expect(bounds.width).toBeLessThan(500);
  await mkdir(screenshots, { recursive: true }); await page.screenshot({ path: `${screenshots}/cookie-desktop.png` });
  await essential(page); await page.reload(); await expect(banner).not.toBeVisible();
  await page.getByRole('button', { name: 'Thay đổi cách lưu dữ liệu học tập' }).click();
  const dialog = page.getByRole('dialog', { name: 'Tùy chọn cookie và lưu trữ' });
  await expect(dialog).toBeVisible(); await dialog.getByRole('checkbox').check(); await dialog.getByRole('button', { name: 'Lưu lựa chọn' }).click();
  await expect(page.locator('.study-storage')).toContainText('Lưu trên thiết bị');
});

test('Floating glass header hides down, reveals up and is scoped to flashcards', async ({ page }) => {
  await enter(page); await essential(page);
  const header = page.locator('.header-wrapper');
  expect(await header.evaluate(element => getComputedStyle(element).top)).toBe('16px');
  await page.evaluate(() => window.scrollTo(0, 700));
  await expect(page.locator('.app-container')).toHaveClass(/study-header-hidden/);
  await page.evaluate(() => window.scrollTo(0, 450));
  await expect(page.locator('.app-container')).not.toHaveClass(/study-header-hidden/);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toBeVisible();
  await page.goto('/courses');
  await expect(page.locator('.app-container')).not.toHaveClass(/study-route/);
  expect(await header.evaluate(element => getComputedStyle(element).top)).toBe('16px');
});
test('Theory links to related cards, rates and undoes a review', async ({ page }) => {
  await enter(page); await essential(page);
  await page.locator('.study-article-actions .study-primary').click();
  await expect(page.locator('.study-filter-note')).toBeVisible();
  const answerFace = page.locator('.study-card-back');
  await expect(answerFace).toHaveAttribute('aria-hidden', 'true');
  expect(await answerFace.evaluate(element => element.inert)).toBe(true);
  await page.getByRole('button', { name: 'Lật thẻ xem lời giải' }).click();
  await expect(answerFace).toHaveAttribute('aria-hidden', 'false');
  expect(await answerFace.evaluate(element => element.inert)).toBe(false);
  await expect(answerFace.locator('.study-card-label')).toContainText('Đáp án');
  await page.getByRole('button', { name: /Đã hiểu và nhớ/ }).click();
  await page.getByRole('button', { name: 'Hoàn tác đánh giá', exact: true }).click();
  await expect(answerFace).toHaveAttribute('aria-hidden', 'false');
  expect(await page.evaluate(() => localStorage.getItem('ueh_tcc_study_v2'))).toBeNull();
  await page.goBack(); await expect(page.locator('.study-article')).toBeVisible();
});
test('Unmarking a card from the starred filter leaves a valid empty state', async ({ page }) => {
  await enter(page); await essential(page);
  await page.getByRole('link', { name: 'Thẻ ghi nhớ', exact: true }).click();
  const progress = page.getByRole('progressbar', { name: 'Tiến độ bộ thẻ' });
  await expect(progress).toHaveAttribute('aria-valuenow', '1');
  await page.getByRole('button', { name: 'Thẻ tiếp theo' }).click();
  await expect(progress).toHaveAttribute('aria-valuenow', '2');
  await page.getByRole('button', { name: 'Đánh dấu thẻ', exact: true }).click();
  await page.getByRole('button', { name: /Lọc & tìm thẻ/ }).click();
  await page.getByLabel('Lọc thẻ').selectOption('starred');
  await expect(page.locator('.study-card-toolbar [role="status"]')).toHaveText('Thẻ 1 / 1');
  await page.getByRole('button', { name: 'Bỏ đánh dấu thẻ', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Chưa có thẻ trong lựa chọn này' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Xem tất cả thẻ', exact: true })).toBeVisible();
});
test('Personal cards persist only with permission and can be edited and deleted', async ({ page }) => {
  await enter(page); await page.getByRole('button', { name: 'Cho phép lưu', exact: true }).click();
  await page.getByRole('link', { name: 'Thẻ của tôi', exact: true }).click();
  await page.getByRole('button', { name: 'Tạo thẻ mới', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Biên soạn thẻ ghi nhớ' });
  await dialog.getByLabel('Câu hỏi', { exact: false }).fill('Khi nào A khả nghịch?');
  await dialog.getByLabel('Lời giải và lập luận', { exact: false }).fill('$\\det A \\ne 0$ với A vuông.');
  await dialog.getByRole('button', { name: 'Xem trước công thức' }).click(); await expect(dialog.locator('.katex')).toHaveCount(1);
  await dialog.getByRole('button', { name: 'Thêm vào bộ thẻ' }).click();
  await expect(page.locator('.study-personal-list')).toContainText('Khi nào A khả nghịch?');
  await page.reload(); await expect(page.locator('.study-personal-list')).toContainText('Khi nào A khả nghịch?');
  await page.getByRole('button', { name: 'Sửa thẻ', exact: true }).click();
  await page.getByRole('dialog').getByLabel('Câu hỏi', { exact: false }).fill('Điều kiện khả nghịch của A?');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.locator('.study-personal-list')).toContainText('Điều kiện khả nghịch của A?');
  await page.getByRole('button', { name: 'Xóa thẻ', exact: true }).click();
  await page.locator('.study-delete-confirm').getByRole('button', { name: 'Xóa thẻ', exact: true }).click();
  await expect(page.locator('.study-personal-list')).toHaveCount(0);
});
test('Quiz explains wrong answers, computes results and retries incorrect items', async ({ page }) => {
  await enter(page); await essential(page); await page.getByRole('link', { name: 'Tự kiểm tra', exact: true }).click();
  await page.getByRole('radio').nth(0).check(); await page.getByRole('button', { name: 'Kiểm tra đáp án', exact: true }).click();
  await expect(page.locator('.study-explanation h3')).toContainText('Chưa chính xác');
  await page.getByRole('button', { name: 'Câu tiếp theo', exact: true }).click();
  await page.getByRole('radio').nth(2).check(); await page.getByRole('button', { name: 'Kiểm tra đáp án', exact: true }).click();
  await page.getByRole('button', { name: 'Câu tiếp theo', exact: true }).click();
  await page.getByRole('radio').nth(1).check(); await page.getByRole('button', { name: 'Kiểm tra đáp án', exact: true }).click();
  await page.getByRole('button', { name: 'Xem kết quả', exact: true }).click();
  await expect(page.locator('.study-quiz-results>h2')).toHaveText('2 / 3');
  await page.getByRole('button', { name: 'Luyện các câu chưa đúng' }).click();
  await expect(page.locator('.study-panel-heading')).toContainText('Câu 1 / 1');
});

test('Mobile chapter chooser is a modal with search, Escape and focus return', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await enter(page); await essential(page);
  const picker = page.locator('.study-chapter-picker');
  await picker.click();
  const dialog = page.getByRole('dialog', { name: 'Chọn chuyên đề' });
  await expect(dialog).toBeVisible();
  await expect(picker).toHaveAttribute('aria-expanded', 'true');
  await dialog.getByRole('textbox', { name: 'Tìm chuyên đề' }).fill('Leontief');
  await expect(dialog.locator('.study-chapters button')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(picker).toBeFocused();
  await picker.click();
  await dialog.locator('.study-chapters button').click();
  await expect(page.locator('.study-heading h1')).toHaveText('Mô hình Leontief (I-O)');
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('.study-section-picker')).toBeVisible();
  await page.locator('.study-section-picker select').selectOption({ index: 1 });
  await expect(page).toHaveURL(/section=/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Moving to the next theory section returns focus to the new heading', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await enter(page); await essential(page);
  await page.getByRole('button', { name: 'Mục tiếp', exact: true }).click();
  const heading = page.locator('.study-article > h2');
  await expect(heading).toBeFocused();
  await expect(page).toHaveURL(/section=matrix-addition/);
  const box = await heading.boundingBox();
  expect(box.y).toBeGreaterThan(90);
  expect(box.y).toBeLessThan(200);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Parameterized system renders every regular and singular branch without raw TeX', async ({ page }) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/flashcards?topic=chuyen-de-3&mode=lesson&section=exam-methods'); await openStudyIllustration(page);
  const scene = page.locator('.study-scene-host');
  await expect(scene).toBeVisible(); await essential(page);
  for (const parameter of ['0', '1', '2', '3', '6']) {
    await scene.locator('select').selectOption(parameter);
    await scene.getByRole('button', { name: 'Từng bước', exact: true }).click();
    const next = scene.getByRole('button', { name: /^Bước tiếp / });
    for (let step = 0; step < 40 && !await next.isDisabled(); step++) await next.click();
    await expect(next).toBeDisabled();
    await expect(scene.locator('.math-render-error')).toHaveCount(0);
    const raw = await scene.evaluate(element => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), found = [];
      while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('.katex') && walker.currentNode.textContent.includes('$')) found.push(walker.currentNode.textContent);
      return found;
    });
    expect(raw).toEqual([]);
    if (parameter === '6') await expect(scene).toContainText('vô nghiệm');
    if (parameter === '1') await expect(scene).toContainText('Đặt');
  }
});

test('Access expires locally at its deadline before the next server refresh', async ({ page, context }) => {
  let expiresAt;
  await context.route('**/api/flashcard-access/me', route => {
    expiresAt ||= new Date(Date.now() + 2500).toISOString();
    return route.fulfill({ json: { success: true, access: { allowed: true, isAdmin: false, status: 'ACTIVE', expiresAt } } });
  });
  await enter(page); await essential(page);
  await expect(page.locator('#fc-lock-title')).toHaveText('Mở không gian ôn tập', { timeout: 6000 });
  await expect(page.locator('.study-sheet')).toHaveCount(0);
});

test('Content editor trims reference lines and retains the draft after a refused save', async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await context.route('**/api/auth/me', route => route.fulfill({ json: { success: true, user: { id: 'editor-audit', name: 'Audit', email: 'editor@example.invalid', role: 'Admin' } } }));
  await context.route('**/api/flashcard-access/me', route => route.fulfill({ json: { success: true, access: { allowed: true, isAdmin: true, status: 'ACTIVE', expiresAt: null } } }));
  let submitted;
  await context.route('**/api/flashcards/topics/chuyen-de-1', route => {
    if (route.request().method() === 'GET') return route.fallback();
    submitted = route.request().postDataJSON();
    return route.fulfill({ status: 403, json: { success: false, message: 'Phiên nghiệm thu không ghi dữ liệu.' } });
  });
  await enter(page); await essential(page);
  await page.locator('.study-admin-tools > summary').click();
  await expect(page.locator('.study-admin-tools')).toHaveAttribute('open', '');
  const menu = await page.locator('.study-admin-tools > div').boundingBox();
  expect(menu.x).toBeGreaterThanOrEqual(0);
  expect(menu.x + menu.width).toBeLessThanOrEqual(390);
  await page.getByRole('button', { name: 'Biên tập học liệu', exact: true }).click();
  const editor = page.locator('.study-content-editor[open]');
  const references = editor.getByLabel('Nguồn đối chiếu (mỗi dòng một nguồn)', { exact: true });
  const original = await references.inputValue();
  await references.fill(original + '\n\n');
  await editor.getByRole('button', { name: 'Lưu học liệu', exact: true }).click();
  await expect(editor.getByRole('alert')).toContainText('Phiên nghiệm thu không ghi dữ liệu.');
  expect(submitted.topic.lesson.sections.every(section => section.references.every(value => value.trim()))).toBe(true);
  expect(submitted.topic.references).toEqual([...new Set(submitted.topic.lesson.sections.flatMap(section => section.references))]);
  await expect(references).toHaveValue(original + '\n\n');
  page.once('dialog', dialog => dialog.accept());
  await editor.getByRole('button', { name: 'Đóng', exact: true }).click();
  await expect(editor).toHaveCount(0);
});

test('A card authored while reviewing joins the current deck without reloading', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await enter(page); await essential(page);
  await page.getByRole('link', { name: 'Thẻ ghi nhớ', exact: true }).click();
  const progress = page.getByRole('progressbar', { name: 'Tiến độ bộ thẻ' });
  await expect(progress).toHaveAttribute('aria-valuemax', '30');
  await page.locator('.study-heading-actions').getByRole('button', { name: 'Tạo thẻ', exact: true }).click();
  const editor = page.getByRole('dialog', { name: 'Biên soạn thẻ ghi nhớ' });
  await editor.getByLabel('Câu hỏi', { exact: false }).fill('Thẻ mới trong lượt ôn hiện tại');
  await editor.getByLabel('Lời giải và lập luận', { exact: false }).fill('Nội dung thẻ cá nhân dùng để kiểm tra cập nhật bộ thẻ.');
  await editor.getByRole('button', { name: 'Thêm vào bộ thẻ', exact: true }).click();
  await expect(progress).toHaveAttribute('aria-valuemax', '31');
  await page.getByRole('button', { name: /Lọc & tìm thẻ/ }).click();
  await page.getByRole('textbox', { name: 'Tìm trong bộ thẻ' }).fill('Thẻ mới trong lượt ôn hiện tại');
  await expect(page.locator('.study-card-front')).toContainText('Thẻ mới trong lượt ôn hiện tại');
  await expect(progress).toHaveAttribute('aria-valuemax', '1');
});
test('Illustration conclusions retain their operands and match the stated constraint', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await enter(page); await essential(page);
  await page.goto('/flashcards?topic=chuyen-de-1&mode=lesson&section=matrix-scalar'); await openStudyIllustration(page);
  const scalar = page.locator('[data-scene="scalar"]');
  const next = scalar.getByRole('button', { name: /^Bước tiếp / });
  for (let step = 0; step < 30 && !await next.isDisabled(); step++) await next.click();
  await expect(scalar.locator('.operand-calculation .hidden-result')).toHaveCount(0);
  await expect(scalar.locator('.operand-calculation strong annotation')).toHaveText('2');
  const entries = await scalar.locator('.geometry-matrix').last().locator('annotation').allTextContents();
  expect(entries).toEqual(['-2', '4', '0', '-6', '-8', '2']);

  await page.goto('/flashcards?topic=chuyen-de-9&mode=lesson&section=section-2'); await openStudyIllustration(page);
  const bordered = page.locator('[data-scene="bordered-hessian"]');
  await expect(bordered).toBeVisible();
  const matrix = await bordered.locator('.geometry-matrix annotation').allTextContents();
  // g=x+y has gradient (1,1); L=xy+lambda(10-x-y) has mixed derivative +1.
  expect(matrix).toEqual(['0', '1', '1', '1', '0', '1', '1', '1', '0']);
  await expect(bordered).toContainText('điểm dừng');
});

test('Changing matrix size keeps a paused demonstration within its new timeline', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await enter(page); await essential(page);
  await openStudyIllustration(page);
  const scene = page.locator('[data-scene="dimensions"]');
  await scene.getByLabel('Số dòng m').selectOption('4');
  await scene.getByLabel('Số cột n').selectOption('5');
  const next = scene.getByRole('button', { name: /^Bước tiếp / });
  for (let step = 0; step < 25 && !await next.isDisabled(); step++) await next.click();
  await expect(scene.locator('.math-playback-transport > span')).toHaveText('20 / 20');
  await scene.getByLabel('Số dòng m').selectOption('2');
  await scene.getByLabel('Số cột n').selectOption('2');
  await expect(scene.locator('.math-playback-transport > span')).toHaveText('4 / 4');
  await expect(next).toBeDisabled();
  await scene.getByRole('button', { name: /^Bước trước / }).click();
  await expect(scene.locator('.math-playback-transport > span')).toHaveText('3 / 4');
  await scene.getByLabel('Số cột n').selectOption('5');
  await expect(scene.locator('.math-playback-transport > span')).toHaveText('3 / 10');
});

test('Leontief timelines distinguish the initial state and retain the computed output for checking', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await enter(page); await essential(page);
  await page.goto('/flashcards?topic=chuyen-de-4&mode=lesson&section=section-3'); await openStudyIllustration(page);
  const demand = page.locator('[data-scene="io-demand"]');
  await expect(demand.locator('.course-formula')).toContainText('Chưa đổi nhu cầu');
  const readings = demand.locator('.course-readings strong');
  await expect(readings).toHaveText(['+0', '+0', '+0']);
  await demand.getByRole('button', { name: /^Bước tiếp / }).click();
  await expect(demand.locator('.course-formula')).toContainText('Nhu cầu mới');
  await expect(readings).not.toHaveText(['+0', '+0', '+0']);

  await page.goto('/flashcards?topic=chuyen-de-4&mode=lesson&section=io-technology'); await openStudyIllustration(page);
  const technology = page.locator('[data-scene="io-technology"]');
  const next = technology.getByRole('button', { name: /^Bước tiếp / });
  for (let step = 0; step < 3; step++) await next.click();
  const output = technology.locator('.io-tech-vector .course-reading').first();
  const computed = await output.locator('annotation').allTextContents();
  expect(computed.join(' ')).toContain('199{,}5262');
  await next.click();
  expect(await output.locator('annotation').allTextContents()).toEqual(computed);
  await expect(technology.locator('.io-tech-checks')).toBeVisible();
});

test('A reviewed slide citation opens its physical PDF page without losing the lesson', async ({ page, context }) => {
  await enter(page); await essential(page);
  const original = page.url();
  const reference = page.locator('.study-references a').first();
  await expect(reference).toHaveAttribute('href', '/document/slide-pnta-c1?page=1');
  await expect(reference).toHaveAttribute('target', '_blank');
  await page.evaluate(() => document.fonts.ready);
  await reference.scrollIntoViewIfNeeded();
  await expect(reference).toBeInViewport();
  const [reader] = await Promise.all([context.waitForEvent('page'), reference.click()]);
  await expect(reader.locator('.pdf-sheet[data-rendered-page="1"]')).toBeVisible({ timeout: 30000 });
  await expect(reader.locator('#pdf-page-number')).toHaveValue('1');
  await reader.close();
  await expect(page).toHaveURL(original);
  await expect(page.locator('.study-heading h1')).toHaveText('Ma trận & Định thức');
});

test('Economic plots reach the stated optimum and distinguish logarithms from level variables', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await enter(page); await essential(page);
  await page.goto('/flashcards?topic=chuyen-de-8&mode=lesson&section=section-3'); await openStudyIllustration(page);
  const optimum = page.locator('[data-scene="global-optimum"]');
  const next = optimum.getByRole('button', { name: /^Bước tiếp / });
  for (let frame = 0; frame < 10 && !await next.isDisabled(); frame++) await next.click();
  await expect(optimum.locator('.course-readings strong')).toHaveText(['8', '4', '112']);
  await expect(next).toBeDisabled();

  await page.goto('/flashcards?topic=chuyen-de-10&mode=lesson&section=exchange-adjustment'); await openStudyIllustration(page);
  const exchange = page.locator('[data-scene="exchange"]');
  await expect(exchange).toContainText('Logarit tỷ giá s(t)');
  await expect(exchange.locator('.course-formula')).toContainText('không phải chênh lệch tiền tệ cố định');
  await page.goto('/flashcards?topic=chuyen-de-10&mode=lesson&section=section-5'); await openStudyIllustration(page);
  const solow = page.locator('[data-scene="solow"]');
  await expect(solow.locator('.math-explorer-heading > p annotation')).toContainText(['k(0)=1']);
  await expect(solow.locator('.course-readings strong').nth(1)).toHaveText('1');
});

test('Study mode changes reveal the destination and the active phone tab', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/flashcards?topic=chuyen-de-9&mode=progress'); await essential(page);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.study-progress')).toBeVisible();
  const active = page.locator('.study-tabs a[aria-current="page"]');
  await expect(active).toBeInViewport({ ratio: 1 });
  await page.goto('/flashcards?topic=chuyen-de-9&mode=lesson&section=section-2'); await openStudyIllustration(page);
  await page.getByRole('button', { name: 'Ôn thẻ liên quan', exact: true }).click();
  await expect(page).toHaveURL(/mode=flashcard/);
  const content = page.locator('.study-content');
  await expect(content).toBeFocused();
  const box = await content.boundingBox();
  expect(box.y).toBeGreaterThanOrEqual(80);
  expect(box.y).toBeLessThan(180);
  await expect(page.locator('.study-tabs a[aria-current="page"]')).toContainText('Thẻ ghi nhớ');
});

test('Responsive screenshots, all topic explorers and no horizontal overflow', async ({ page }) => {
  test.setTimeout(90_000);
  await enter(page); await essential(page); await mkdir(screenshots, { recursive: true });
  await openStudyIllustration(page);
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(page.locator('.math-explorer')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: `${screenshots}/theory-${width}.png`, fullPage: true });
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (let topic = 1; topic <= 10; topic++) {
    const chapter = studyTopics.find(item => item.id === `chuyen-de-${topic}`);
    const illustrated = chapter.lesson.sections.find(section => section.scene);
    expect(illustrated, `Chapter ${topic} has a supported illustration`).toBeTruthy();
    await page.goto(`/flashcards?topic=${chapter.id}&mode=lesson&section=${illustrated.id}`); await openStudyIllustration(page);
    await expect(page.locator('.math-explorer')).toBeVisible();
    await expect(page.locator('.study-sheet .katex')).not.toHaveCount(0);
    await page.locator('.math-explorer').screenshot({ path: `${screenshots}/explorer-${topic}.png` });
  }
  await page.goto('/flashcards?topic=chuyen-de-1&mode=lesson&section=determinant'); await openStudyIllustration(page);
  await page.goto('/flashcards?topic=chuyen-de-1&mode=lesson&section=matrix-triangle'); await openStudyIllustration(page);
  await expect(page.locator('.triangle-gallery-item')).toHaveCount(3);
  await page.locator('.math-explorer').screenshot({ path: `${screenshots}/triangle.png` });
  await page.goto('/flashcards?topic=chuyen-de-1&mode=flashcard');
  await page.getByRole('button', { name: 'Lật thẻ xem lời giải' }).click(); await page.screenshot({ path: `${screenshots}/cards-desktop.png`, fullPage: true });
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  await page.setViewportSize({ width: 390, height: 1000 }); await page.screenshot({ path: `${screenshots}/cards-mobile-dark.png`, fullPage: true });
});
