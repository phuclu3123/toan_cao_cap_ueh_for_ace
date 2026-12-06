import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewedStudyTopics as studyTopics } from '../src/data/studyCurriculum.js';
import { applyTheoryDepth2026, theoryDepthReview } from '../src/data/theoryDepth2026.js';
import { normalizeStudyMathText } from '../../shared/studyMath.mjs';

const section = (order, id) => studyTopics.find(t => t.order === order).lesson.sections.find(s => s.id === id);
const near = (a, b, tolerance = 1e-6) => assert.ok(Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b)), `${a} != ${b}`);
const derivative = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

test('Every section in the reviewed pass has individual depth review before the Solow lecture revision', () => {
  let count = 0;
  for (const topic of studyTopics) {
    assert.deepEqual(Object.keys(theoryDepthReview[topic.order]).sort(), topic.lesson.sections.map(s => s.id).sort());
    for (const s of topic.lesson.sections) {
      const patch = theoryDepthReview[topic.order][s.id];
      assert.ok(patch.gap && patch.content);
      assert.ok(s.explanation.endsWith(normalizeStudyMathText(patch.content.trim())), `${topic.id}/${s.id}`);
      assert.ok(topic.flashcards.some(c => c.sectionId === s.id));
      count++;
    }
  }
  assert.equal(count, 91);
  const source = { order: 3, lesson: { sections: [{ id: 'gauss-system', content: 'Existing main reading.', recall: { front: 'Q', back: 'A' }, scene: 'scene' }] } };
  // Detect stale IDs instead of silently dropping authored material.
  assert.throws(() => applyTheoryDepth2026(source), /Unknown depth review section/);
});

test('Expandable explanation retains the full Gauss derivation and free-variable back substitution', () => {
  const body = section(3, 'gauss-system').explanation;
  assert.match(body, /d_i-\\d?frac\{u_\{ij\}\}\{u_\{kj\}\}d_k/);
  assert.match(body, /ẩn tự do/);
  assert.match(body, /j_k/);
  assert.match(body, /biểu thức tổng quát/);
  assert.match(section(2, 'gauss-jordan').explanation, /EA=I_n/);
  assert.match(section(3, 'exam-logic').explanation, /chỉ phủ một phần tập nghiệm/);
});

test('Square invertibility and Leontief sufficient conditions do not reject valid alternatives', () => {
  const inverseBody = section(2, 'section-1').explanation;
  assert.match(inverseBody, /đúng một nghiệm/);
  assert.doesNotMatch(inverseBody, /Từ khóa “mọi” không được thay bằng “một”/);
  // The nonnegative matrix has row sums <1 although its first column sums to 1.2.
  const A = [[0.6, 0.1], [0.6, 0.1]];
  assert.ok(A.every(row => row.reduce((a, b) => a + b, 0) < 1));
  const M = [[1 - A[0][0], -A[0][1]], [-A[1][0], 1 - A[1][1]]];
  const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const inverse = [[M[1][1] / det, -M[0][1] / det], [-M[1][0] / det, M[0][0] / det]];
  assert.ok(det > 0 && inverse.flat().every(x => x >= 0));
  assert.match(section(4, 'section-2').explanation, /mỗi dòng.*cũng là một điều kiện đủ/);
});

test('Published curriculum descriptions do not promise fixed exam weights or unverified syllabus changes', () => {
  for (const topic of studyTopics) {
    const copy = `${topic.badge} ${topic.examStats} ${topic.quote}`;
    assert.doesNotMatch(copy, /100%|mọi đề thi|mọi kỳ thi|ĐÃ BỎ|cứu rớt|Cứu rớt/);
    assert.match(topic.examStats, /\S/);
  }
  assert.match(studyTopics[5].quote, /điều kiện dừng nội bộ/);
});

test('Second derivative of an implicit branch includes both mixed terms', () => {
  // F=x²+xy+y²-1; the positive branch is smooth near x=0.
  const y = x => (-x + Math.sqrt(4 - 3 * x * x)) / 2;
  for (const x of [-0.4, 0, 0.3]) {
    const value = y(x), fx = 2 * x + value, fy = x + 2 * value;
    const first = -fx / fy;
    const second = -(2 + 2 * first + 2 * first * first) / fy;
    near(derivative(y, x), first);
    near((y(x + 1e-3) - 2 * value + y(x - 1e-3)) / 1e-6, second, 2e-6);
  }
  assert.ok(section(5, 'section-3').explanation.includes(String.raw`g_{xx}+2g_{xy}y'+g_{yy}(y')^2+g_y y''=0`));
});

test('Cobb–Douglas cost-minimizing ratio and scale agree with the reduced convex cost', () => {
  for (const [a, alpha, beta, w, r, target] of [[2, 0.4, 0.6, 3, 5, 20], [3, 2 / 3, 1 / 3, 1, 2, 100], [1, 0.7, 0.8, 4, 2, 15]]) {
    const ratio = alpha * w / (beta * r);
    const labor = (target / (a * ratio ** alpha)) ** (1 / (alpha + beta));
    const capital = ratio * labor;
    near(a * capital ** alpha * labor ** beta, target);
    const cost = l => w * l + r * (target / a) ** (1 / alpha) * l ** (-beta / alpha);
    near(derivative(cost, labor), 0);
    for (const factor of [0.5, 0.9, 1.1, 2]) assert.ok(cost(labor * factor) > cost(labor));
    near((beta / alpha) * capital / labor, w / r);
  }
  assert.match(section(9, 'production-budget').explanation, /K=\\d?frac\{\\alpha w\}\{\\beta r\}L/);
  assert.match(section(9, 'utility-budget').explanation, /chi tiêu/);
});

test('PPP log tracking distinguishes relative convergence from an absolute level difference', () => {
  const gamma = 0.5, initialGap = 0.2, a = 1;
  for (const pi of [0.2, 0.5, 0.8]) {
    const error = t => initialGap * Math.exp(-gamma * t);
    const actualLog = t => a + pi * t + error(t);
    const t = 4;
    // With U=pi, s'=gamma(se-s)+U.
    near(derivative(actualLog, t), -gamma * error(t) + pi);
    near(Math.exp(actualLog(t)) / Math.exp(a + pi * t), Math.exp(error(t)));
    const late = 30;
    const absoluteGap = Math.exp(a + pi * late) * Math.expm1(error(late));
    near(absoluteGap / (Math.exp(a) * initialGap * Math.exp((pi - gamma) * late)), 1);
  }
  assert.match(section(10, 'ppp-intervention').explanation, /pi-\\gamma/);
});

test('A Solow trajectory may wait at zero before departing when uniqueness assumptions fail', () => {
  const sA = 0.4, c = 0.2, tau = 3;
  const capital = t => t <= tau ? 0 : ((sA / c) * (1 - Math.exp(-c * (t - tau) / 2))) ** 2;
  for (const t of [0, 2, 4, 10]) near(derivative(capital, t), sA * Math.sqrt(capital(t)) - c * capital(t));
  near(capital(tau), 0);
  near(derivative(capital, tau), 0, 1e-5);
  assert.match(section(10, 'solow-initial-value').explanation, /nghiệm chờ/);
});
