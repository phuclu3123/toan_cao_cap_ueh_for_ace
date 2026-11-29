import test from 'node:test';
import assert from 'node:assert/strict';
import { hasRichTextMarkup } from '../src/utils/richTextMarkup.js';

test('Mathematical inequalities cannot turn a Markdown lesson into rich HTML', () => {
  for (const value of [
    '### Logistic\nVới $-1<b<0$ và $N_0>M$, nghiệm giảm.\n### Cân bằng\nNội dung.',
    'Cho $x<a$ và $y>0$.',
    '$$0 < p < 1,\\quad x>0$$',
    'Dạng -1<b<0, N>M trong văn bản.',
    '`<p>literal example</p>`',
    '```html\n<div>example</div>\n```',
  ]) assert.equal(hasRichTextMarkup(value), false, value);
});

test('Real WYSIWYG HTML remains recognized, including formulas inside paragraphs', () => {
  for (const value of ['<p>Với $x<a$ thì xét tiếp.</p>', '<strong>Định nghĩa</strong>', '<p class="note">Nội dung</p>', '<br/>', '<br />', '<img src="/images/a.webp" alt="Hình" />', '<table><tr><td>$x>0$</td></tr></table>']) {
    assert.equal(hasRichTextMarkup(value), true, value);
  }
});
