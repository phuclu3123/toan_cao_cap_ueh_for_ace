import { test, expect } from '@playwright/test';
import { mockStudyContent, mockStudySession, openStudyIllustration } from './study-api.fixture.js';

test.beforeEach(async({context})=>{
  await context.route('https://accounts.google.com/**',r=>r.fulfill({contentType:'application/javascript',body:''}));
  await context.route('**/api/**',r=>r.fulfill({json:{success:true,user:null,data:[],posts:[],notifications:[],members:[],stats:{trendingTags:[]},leaderboard:[]}}));
  await mockStudyContent(context); await mockStudySession(context);
});

for(const [width,theme] of [[1440,'light'],[1440,'dark'],[390,'light'],[390,'dark']]) {
  test(`Marginal and chain-rule tables are visible without disclosures (${width}, ${theme})`,async({page})=>{
    await page.setViewportSize({width,height:950});
    await page.addInitScript(theme=>localStorage.setItem('ueh_tcc_theme',theme),theme);
    await page.goto('/flashcards?topic=chuyen-de-6&mode=lesson&section=section-1');
    await expect(page.locator('.study-definition table')).toHaveCount(1);
    await expect(page.locator('.study-definition')).toContainText('Hữu dụng');
    await expect(page.locator('.study-definition')).toContainText('Tiết kiệm');
    await expect(page.locator('.study-definition .katex-error,.study-definition .math-render-error')).toHaveCount(0);
    await page.goto('/flashcards?topic=chuyen-de-7&mode=lesson&section=section-1');
    const table=page.locator('.study-definition table');
    await expect(table).toHaveCount(1);
    await expect(table.locator('tr:has(td)')).toHaveCount(4);
    await expect(page.locator('.study-definition')).toContainText('mọi nhánh phụ thuộc');
    await expect(page.locator('.study-deep-reading,.study-scene-host')).toHaveCount(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  });
}

test('Implicit example exposes the corrected product rule and course symbol g',async({page})=>{
  await page.goto('/flashcards?topic=chuyen-de-5&mode=lesson&section=section-3');
  const consent=page.getByRole('button',{name:'Chỉ dùng cần thiết',exact:true});
  if(await consent.isVisible())await consent.click();
  await expect(page.locator('.study-definition table')).toHaveCount(1);
  await expect(page.locator('.study-definition')).toContainText('Khi y');
  await openStudyIllustration(page);
  const host=page.locator('.study-scene-host');
  await expect(host).toBeVisible();
  // Formula content is read from KaTeX annotations to avoid duplicate accessible text.
  const annotations=await host.locator('annotation').allTextContents();
  expect(annotations.join(' ')).toContain('g(x,y)');
});
