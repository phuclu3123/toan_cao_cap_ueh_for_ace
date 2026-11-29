import test from 'node:test';
import assert from 'node:assert/strict';
import { studyReferenceHref } from '../src/utils/studyReference.js';
import { studyTopics } from '../src/data/studyCurriculum.js';

test('Reviewed PNTA and LXT citations resolve to the first physical PDF page', () => {
  assert.equal(studyReferenceHref('Slide PNTA · Chương 6 · trang PDF 33–39'), '/document/slide-pnta-c6?page=33');
  assert.equal(studyReferenceHref('Slide LXT · lecture03.pdf · trang PDF 3, 7'), '/document/lxt-lecture-03?page=3');
  assert.equal(studyReferenceHref('Slide LXT · slides-lec9_Vie.pdf · trang PDF 19–26'), '/document/lxt-lecture-09?page=19');
  assert.equal(studyReferenceHref('Slide LXT · cong_thuc_bien_doi_tich_phan_tung_phan.pdf · trang PDF 2'), '/document/lxt-cong-thuc-bien-doi?page=2');
});

test('Unknown source editions and invalid page references are never guessed', () => {
  for (const value of [null, '', 'main.pdf · trang PDF 198', 'Bảng viết tay · Buổi 1 · trang PDF 3', 'Slide PNTA · Chương 8 · trang PDF 1', 'Slide PNTA · Chương 1 · trang PDF 0', 'Slide LXT · lecture99.pdf · trang PDF 1']) assert.equal(studyReferenceHref(value), null);
});

test('Every PNTA and LXT citation in the ten topics has an explicit document mapping', () => {
  for (const topic of studyTopics) for (const section of topic.lesson.sections) for (const reference of section.references) {
    if (!/^Slide (PNTA|LXT) ·/.test(reference)) continue;
    assert.match(studyReferenceHref(reference), /^\/document\/[a-z0-9-]+\?page=[1-9]\d*$/, reference);
  }
});
