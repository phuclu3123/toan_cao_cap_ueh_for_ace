import test from 'node:test';
import assert from 'node:assert/strict';
import { notificationAdminError, prepareOfferingUpdate, supportsFreeCourseOffering, verifyOfferingUpdate } from '../src/utils/backendCompatibility.js';

const offer = { accessMode: 'PAID', amount: 10000, compareAtAmount: 599000, status: 'OPEN', version: 4 };
const freeForm = { ...offer, accessMode: 'FREE' };

test('legacy offerings cannot silently become zero-price paid courses', () => {
  const { accessMode, ...legacy } = offer;
  assert.equal(supportsFreeCourseOffering(legacy), false);
  assert.equal(supportsFreeCourseOffering({ accessMode: 'UNKNOWN' }), false);
  assert.equal(supportsFreeCourseOffering(offer), true);
  assert.equal(supportsFreeCourseOffering(freeForm), true);
  assert.throws(() => prepareOfferingUpdate(legacy, freeForm), { code: 'BACKEND_UPDATE_REQUIRED' });
  assert.deepEqual(prepareOfferingUpdate(legacy, offer), offer);
  assert.equal(accessMode, 'PAID');
});

test('explicit free updates zero both prices and retain optimistic concurrency', () => {
  assert.deepEqual(prepareOfferingUpdate(offer, freeForm), {
    accessMode: 'FREE', amount: 0, compareAtAmount: 0, status: 'OPEN', version: 4
  });
  assert.equal(offer.amount, 10000);
  assert.equal(freeForm.amount, 10000);
});

test('a successful HTTP response must acknowledge the free mode before reporting success', () => {
  const input = prepareOfferingUpdate(offer, freeForm);
  for (const data of [undefined, { amount: 0 }, { ...input }, { ...input, version: 5, accessMode: 'PAID' }, { ...input, version: 5, status: 'CLOSED' }]) {
    assert.throws(() => verifyOfferingUpdate({ data }, input), { code: 'BACKEND_UPDATE_REQUIRED' });
  }
  const saved = { success: true, data: { ...input, version: 5 } };
  assert.equal(verifyOfferingUpdate(saved, input), saved);
});

test('only a missing notification API is explained as a deployment mismatch', () => {
  const missing = Object.assign(new Error('API endpoint does not exist.'), { status: 404, code: 'API_NOT_FOUND' });
  assert.equal(notificationAdminError(missing).code, 'BACKEND_UPDATE_REQUIRED');
  assert.match(notificationAdminError(missing).message, /Render/);
  for (const status of [401, 403, 429, 503]) {
    const error = Object.assign(new Error('Original failure'), { status });
    assert.equal(notificationAdminError(error), error);
  }
});
