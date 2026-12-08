import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

// Export the hand-drawn SVG once; catalog cards do not need to repaint its grain.
const source = await readFile(new URL('../public/images/courses/solow.svg', import.meta.url), 'utf8');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage();
  const image = await page.evaluate(async svg => {
    const picture = new Image();
    const objectUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    try {
      picture.src = objectUrl;
      await picture.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 675;
      canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/webp', .86).split(',')[1];
    } finally { URL.revokeObjectURL(objectUrl); }
  }, source);
  await writeFile(new URL('../public/images/courses/solow.webp', import.meta.url), Buffer.from(image, 'base64'));
  console.log('Exported Solow cover to WebP (1200 × 675).');
} finally { await browser.close(); }
