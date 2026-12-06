import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewedStudyTopics as studyTopics } from '../src/data/studyCurriculum.js';

const near = (a, b, tolerance = 1e-7) => assert.ok(Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b)), `${a} != ${b}`);
const derivative = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

test('Reviewed-pass totals and application cards retain stable links before the Solow lecture revision', () => {
  assert.equal(studyTopics.flatMap(topic => topic.lesson.sections).length, 91);
  assert.equal(studyTopics.flatMap(topic => topic.flashcards).length, 287);
  assert.equal(studyTopics.flatMap(topic => topic.quiz).length, 65);
  for (const topic of studyTopics) for (const section of topic.lesson.sections) {
    assert.equal(Array.isArray(section.recall), false, `${topic.id}/${section.id} recall must be an object`);
    assert.equal(typeof section.recall.front, 'string');
    assert.equal(typeof section.recall.back, 'string');
    if (section.recalls) assert.deepEqual(section.recalls[0], section.recall);
    const card = topic.flashcards.find(card => card.sectionId === section.id && card.id.endsWith('-application'));
    assert.ok(card, `${topic.id}/${section.id}`);
    assert.ok(card.front.includes(section.title));
    assert.ok(card.back.includes(section.conditions));
    assert.ok(card.back.includes(section.definition));
    assert.notEqual(card.front, section.workedExample.question);
  }
  for (const card of studyTopics.flatMap(topic => topic.flashcards)) {
    assert.equal(typeof card.front, 'string', `${card.id} has a question`);
    assert.equal(typeof card.back, 'string', `${card.id} has an answer`);
    assert.ok(card.front.trim() && card.back.trim());
  }
});

test('Standalone quiz statements retain the assumptions used by their answers', () => {
  const questions = new Map(studyTopics.flatMap(topic => topic.quiz).map(question => [question.id, question]));
  assert.match(questions.get('chuyen-de-8-check-1').question, /liên tục/);
  assert.match(questions.get('chuyen-de-8-check-2').question, /liên tục/);
  assert.match(questions.get('chuyen-de-8-completion-2').question, /C\^2/);
  assert.match(questions.get('chuyen-de-9-check-1').question, /C\^2/);
  assert.match(questions.get('chuyen-de-9-check-1').question, /một ràng buộc/);
  assert.match(questions.get('chuyen-de-9-check-3').question, /w,r>0/);
  assert.match(questions.get('chuyen-de-10-check-9').question, /gamma>0/);
  assert.match(questions.get('chuyen-de-10-completion-3').question, /logistic/);
  assert.match(questions.get('chuyen-de-10-completion-4').question, /gamma>0/);
  assert.match(questions.get('chuyen-de-10-completion-5').question, /k>0/);
});

test('Warnings remain standalone and retain normalization and boundary assumptions', () => {
  const section = (order, id) => studyTopics.find(topic => topic.order === order).lesson.sections.find(item => item.id === id);
  assert.match(section(2, 'rank-parameter').trap.right, /trước phép chia/);
  assert.match(section(6, 'section-2').trap.right, /x_2-x_1/);
  assert.doesNotMatch(section(6, 'section-2').trap.explanation, /tab/);
  assert.match(section(6, 'implicit-elasticity').trap.right, /x_0\/y_0/);
  assert.doesNotMatch(section(6, 'implicit-elasticity').trap.right, /3\/4/);
  assert.match(section(8, 'section-3').trap.right, /không compact/);
  assert.match(section(9, 'utility-budget').trap.right, /nghiệm nội bộ/);
  assert.match(section(9, 'utility-budget').trap.right, /điều kiện cần/);
});

test('Implicit saving elasticity uses a valid branch and signed normalization', () => {
  const saving = income => income / 2 - Math.sqrt(income);
  const income = 16, amount = saving(income), slope = 0.5 - 0.5 / Math.sqrt(income);
  near(amount, 4);
  assert.ok(amount <= 0.3 * income);
  near(amount ** 2 + income ** 2 / 4 - amount * income - income, 0);
  near(derivative(saving, income), slope);
  near(slope, 3 / 8);
  near(slope * income / amount, 1.5);
});

test('Marginal, average and cost elasticity are distinct quantities with a shared identity', () => {
  const cost = q => q * q + 10 * q + 100;
  for (const q of [1, 5, 10, 20, 80]) {
    const mc = 2 * q + 10, ac = cost(q) / q;
    near(derivative(x => cost(x) / x, q), (mc - ac) / q, 1e-6);
    near(q * mc / cost(q), mc / ac);
  }
  near((cost(10) / 10), 30);
  near(2 * 10 + 10, 30);
});

test('Revenue derivatives by price and quantity use different signs and variables', () => {
  const q = p => Math.sqrt(2 * (250 - p));
  const p = quantity => 250 - quantity * quantity / 2;
  for (const price of [20, 50, 100, 180]) {
    const quantity = q(price), elasticity = -price / (quantity * quantity);
    near(derivative(x => x * q(x), price), quantity * (1 + elasticity), 1e-6);
    near(derivative(x => x * p(x), quantity), price * (1 + 1 / elasticity), 1e-6);
  }
});

test('Two-variable Taylor keeps its cross term and halves the full quadratic form', () => {
  const f = (x, y) => x * x * Math.exp(5 * y);
  const dx = 0.01, dy = 0.02;
  const df = 2 * dx + 5 * dy;
  const d2f = 2 * dx * dx + 20 * dx * dy + 25 * dy * dy;
  near(df, 0.12); near(d2f, 0.0142);
  near(1 + df + d2f / 2, 1.1271);
  near(f(1 + dx, dy), 1.1273848535);
  assert.ok(Math.abs(f(1 + dx, dy) - (1 + df + d2f / 2)) < Math.abs(f(1 + dx, dy) - (1 + df)));
});

test('General unit-tax response respects the nonnegative boundary', () => {
  for (const [a, b, c, d] of [[2640, 1, 1, 1000], [120, 2, 0.5, 20], [10, 1, 0, 2]]) {
    const output = tax => Math.max(0, (a - d - tax) / (2 * (b + c)));
    const bestTax = (a - d) / 2;
    const bestRevenue = bestTax * output(bestTax);
    for (let i = 0; i <= 100; i++) {
      const tax = (a - d) * 1.2 * i / 100;
      const quantity = output(tax);
      assert.ok(quantity >= 0 && a - b * quantity >= 0);
      assert.ok(tax * quantity <= bestRevenue + 1e-8);
    }
    near(output(a - d + 1), 0);
  }
});

test('Constraint squaring preserves feasible points but destroys regularity there', () => {
  const h = (x, y) => x + 2 * y - 4;
  for (const y of [-2, 0, 1, 5]) {
    const x = 4 - 2 * y;
    near(h(x, y), 0);
    near(derivative(t => h(t, y) ** 2, x), 0);
    near(derivative(t => h(x, t) ** 2, y), 0);
    near(derivative(t => h(t, y), x), 1);
  }
});

test('Bordered Hessian uses tangent curvature even when one constraint partial vanishes', () => {
  const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  for (const [gx, gy] of [[1, 0], [0, 1], [2, -3]]) for (const [a, b, c] of [[2, 1, 4], [-2, -1, -4], [2, 0, -3]]) {
    const bordered = [[a, b, -gx], [b, c, -gy], [-gx, -gy, 0]];
    const tangentCurvature = a * gy * gy - 2 * b * gx * gy + c * gx * gx;
    near(det3(bordered), -tangentCurvature);
  }
  // f=-x² on the regular line y=0 has a strict constrained maximum at 0.
  // The minor involving g_x is zero, while the full bordered test is positive.
  near(det3([[-2, 0, 0], [0, 0, -1], [0, -1, 0]]), 2);
});

test('Parameter-system formulas satisfy every regular branch and the infinite family', () => {
  const residual = (m, [x, y, z]) => [x + 3 * y + 2 * z + 1, 2 * x + 4 * y + m * z - 2, x + m * y - z - 3];
  for (const m of [0, 2, 3, -10, 7]) {
    const solution = [-(m + 14) / (m - 6), 4 / (m - 6), 4 / (m - 6)];
    residual(m, solution).forEach(value => near(value, 0));
  }
  for (const t of [-4, 0, 2, 10]) residual(1, [5 + 2.5 * t, -2 - 1.5 * t, t]).forEach(value => near(value, 0));
  // At m=6, elimination gives a zero coefficient row with right side 20.
  near((6 - 1) * (6 - 6), 0);
  near(4 * (6 - 1), 20);
});

test('First-order linear story satisfies its equation and initial condition', () => {
  const y = x => x ** 4 / 6 + 5 / (6 * x * x);
  near(y(1), 1);
  for (const x of [0.5, 1, 2, 4]) near(derivative(y, x) + 2 / x * y(x), x ** 3, 1e-6);
});

test('Exponential calibration retains ln 2 and bounded growth uses the remaining gap', () => {
  const rate = Math.log(2) / 10;
  near(500 * Math.exp(rate * 10), 1000);
  assert.ok(Math.abs(500 * Math.exp(10 / 10) - 1000) > 300);
  const k = Math.log(1.5) / 10, population = t => 4 - 3 * Math.exp(-k * t);
  near(population(0), 1); near(population(10), 2);
  for (const t of [0, 10, 20, 40]) near(derivative(population, t), k * (4 - population(t)));
});

test('Logistic calibration, carrying capacity and turning time match the equation', () => {
  const capacity = 800, rate = Math.log(5), b = 15;
  const population = t => capacity / (1 + b * Math.exp(-rate * t));
  near(population(0), 50); near(population(1), 200); near(population(4), 781.25);
  const turningTime = Math.log(b) / rate;
  near(population(turningTime), capacity / 2);
  for (const t of [0, 1, 2, 4]) near(derivative(population, t), rate * population(t) * (1 - population(t) / capacity), 1e-6);
});

test('Solow transformed solutions satisfy both common capital exponents', () => {
  for (const alpha of [0.5, 2 / 3]) {
    const sA = 0.4, c = 0.2, initial = 1;
    const capital = t => (sA / c + (initial ** (1 - alpha) - sA / c) * Math.exp(-(1 - alpha) * c * t)) ** (1 / (1 - alpha));
    near(capital(0), initial);
    for (const t of [0, 1, 10, 30]) near(derivative(capital, t), sA * capital(t) ** alpha - c * capital(t));
    near(capital(1000), (sA / c) ** (1 / (1 - alpha)));
  }
});

test('PPP moving target needs its derivative and intervention for a zero log gap', () => {
  const gamma = 0.5, pi = 0.2, initialGap = 1, target = t => 2 + pi * t;
  for (const intervention of [0, pi, 0.4]) {
    const limit = (intervention - pi) / gamma;
    const gap = t => limit + (initialGap - limit) * Math.exp(-gamma * t);
    const observed = t => target(t) + gap(t);
    near(gap(0), initialGap);
    for (const t of [0, 1, 10]) near(derivative(observed, t), gamma * (target(t) - observed(t)) + intervention);
    near(gap(100), limit);
    near(Math.exp(observed(10)) / Math.exp(target(10)), Math.exp(gap(10)));
  }
});
