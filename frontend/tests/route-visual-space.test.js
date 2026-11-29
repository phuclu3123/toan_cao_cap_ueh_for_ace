import test from 'node:test';
import assert from 'node:assert/strict';
import { routeVisualSpace } from '../src/utils/routeVisualSpace.js';

test('catalog and detail routes share their visual material', () => {
  for (const [path, family] of [
    ['/courses', 'courses'], ['/course/tu-hoc-toan-cao-cap', 'courses'],
    ['/resources', 'resources'], ['/document/slide-ch1', 'resources'], ['/doc/legacy', 'resources'],
    ['/exams', 'exams'], ['/exam/k51-204', 'exams'],
    ['/community/a-post', 'community'], ['/blog/a-story', 'blog']
  ]) assert.equal(routeVisualSpace(path), family);
});

test('homepage and utility routes retain their own visual scope', () => {
  for (const [path, family] of [['/', 'home'], ['/flashcards', 'flashcards'], ['/account', 'account'], ['/admin/courses', 'admin'], ['/toString', 'toString'], ['/constructor', 'constructor']]) {
    assert.equal(routeVisualSpace(path), family);
  }
});
