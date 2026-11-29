import { test, expect } from '@playwright/test';
import { mockStudyContent, mockStudySession, openStudyIllustration } from './study-api.fixture.js';

test.beforeEach(async ({context})=>{
  await context.route('https://accounts.google.com/**',r=>r.fulfill({contentType:'application/javascript',body:''}));
  await context.route('**/api/**',r=>r.fulfill({json:{success:true,user:null,data:[],posts:[],notifications:[],members:[],stats:{trendingTags:[]},leaderboard:[]}}));
  await mockStudyContent(context); await mockStudySession(context,{role:'Admin'});
});

test('Exam reading starts with recognition, then conditions and formulas; optional content resets between sections',async({page})=>{
  await page.goto('/flashcards?topic=chuyen-de-10&mode=lesson');
  await expect(page.locator('.study-article>h2')).toHaveText('Nhận dạng phương trình và chọn mô hình');
  await expect(page.locator('.study-recognition')).toContainText('Chọn đúng mô hình');
  await expect(page.locator('.study-scene-host,.study-deep-reading,.study-worked')).toHaveCount(0);
  const order=await page.locator('.study-article').evaluate(root=>[...root.children].map(n=>['study-recognition','study-condition','study-definition'].find(name=>n.classList.contains(name))));
  expect(order.indexOf('study-recognition')).toBeLessThan(order.indexOf('study-condition'));
  expect(order.indexOf('study-condition')).toBeLessThan(order.indexOf('study-definition'));
  await page.getByRole('button',{name:'Chỉ dùng cần thiết',exact:true}).click();
  await page.goto('/flashcards?topic=chuyen-de-3&mode=lesson&section=gauss-system');
  await page.locator('summary').filter({hasText:'Hiểu vì sao và xem diễn giải đầy đủ'}).click();
  await expect(page.locator('.study-deep-reading')).toContainText('ẩn tự do');
  await openStudyIllustration(page);
  await expect(page.locator('.study-scene-host')).toBeVisible();
  await page.getByRole('button',{name:'Mục tiếp',exact:true}).click();
  await expect(page).toHaveURL(/section=section-2/);
  await expect(page.locator('.study-scene-host,.study-deep-reading,.study-worked')).toHaveCount(0);
  await expect(page.locator('.study-article>h2')).toBeFocused();
});

test('Optional explanations and recognition can be edited and survive a refused save without losing the draft',async({page,context})=>{
  let submitted;
  await context.route('**/api/flashcards/topics/chuyen-de-1',r=>{
    if(r.request().method()==='GET')return r.fallback();
    submitted=r.request().postDataJSON();
    return r.fulfill({status:403,json:{success:false,message:'Read-only acceptance.'}});
  });
  await page.setViewportSize({width:390,height:900});
  await page.goto('/flashcards?topic=chuyen-de-1&mode=lesson');
  await page.getByRole('button',{name:'Chỉ dùng cần thiết',exact:true}).click();
  await page.locator('.study-admin-tools>summary').click();
  await page.getByRole('button',{name:'Biên tập học liệu',exact:true}).click();
  const editor=page.locator('.study-content-editor[open]');
  const recognition=editor.getByLabel('Nhận dạng yêu cầu (không bắt buộc)',{exact:true});
  const explanation=editor.getByLabel('Diễn giải mở rộng (không bắt buộc)',{exact:true});
  await recognition.fill('Nhận dạng đã biên tập trong bản nháp.');
  await explanation.fill('Diễn giải đã biên tập trong bản nháp.');
  await editor.getByRole('button',{name:'Lưu học liệu',exact:true}).click();
  await expect(editor.getByRole('alert')).toContainText('Read-only acceptance.');
  expect(submitted.topic.lesson.sections[0].recognition).toBe('Nhận dạng đã biên tập trong bản nháp.');
  expect(submitted.topic.lesson.sections[0].explanation).toBe('Diễn giải đã biên tập trong bản nháp.');
  await expect(recognition).toHaveValue('Nhận dạng đã biên tập trong bản nháp.');
  await expect(explanation).toHaveValue('Diễn giải đã biên tập trong bản nháp.');
});
