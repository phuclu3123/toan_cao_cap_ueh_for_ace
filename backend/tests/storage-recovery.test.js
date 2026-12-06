import test from 'node:test';
import assert from 'node:assert/strict';
import { createStorageLifecycle } from '../src/app/storageLifecycle.js';

function fixture(overrides = {}) {
  const state = { status: 'disconnected', database: {} }, jobs = new Map(), delays = [];
  let serial = 0, connects = 0, starts = 0, stops = 0;
  const lifecycle = createStorageLifecycle({
    connection: () => state, configured: () => true, steps: [['indexes', async () => {}]],
    connect: async () => { connects++; state.status = 'connected'; return true; },
    onReady: () => starts++, onUnavailable: () => stops++, logger: { warn() {} },
    schedule: (callback, delay) => { delays.push(delay); jobs.set(++serial, callback); return serial; },
    cancel: id => jobs.delete(id), ...overrides
  });
  return { lifecycle, state, jobs, delays, counts: () => ({ connects, starts, stops }),
    async tick() { const [id, callback] = jobs.entries().next().value; jobs.delete(id); await callback(); }
  };
}

test('initial database failure recovers and starts workers exactly once', async () => {
  let tries = 0;
  const f = fixture({ connect: async () => { if (++tries === 1) return false; f.state.status = 'connected'; return true; } });
  assert.equal(await f.lifecycle.initialize(), false);
  f.lifecycle.start(); f.lifecycle.start();
  assert.deepEqual(f.delays, [5000]);
  await f.tick(); await f.tick();
  assert.equal(tries, 2); assert.equal(f.counts().starts, 1);
  f.lifecycle.stop(); assert.equal(f.jobs.size, 0); assert.equal(f.counts().stops, 1);
});

test('deferred indexes retry without repeating successful initializers', async () => {
  let good = 0, flaky = 0;
  const f = fixture({ steps: [['good', async () => good++], ['flaky', async () => { if (++flaky === 1) throw new Error('interrupted'); }]] });
  assert.equal(await f.lifecycle.initialize(), false);
  f.lifecycle.start(); assert.equal(f.counts().starts, 0);
  await f.tick(); assert.equal(good, 1); assert.equal(flaky, 2); assert.equal(f.counts().starts, 1);
  f.lifecycle.stop();
});

test('concurrent callers share a connection attempt and shutdown blocks worker startup', async () => {
  let release, calls = 0;
  const f = fixture({ connect: () => { calls++; return new Promise(resolve => { release = resolve; }); } });
  const first = f.lifecycle.initialize(), second = f.lifecycle.initialize();
  f.lifecycle.start(); f.lifecycle.stop();
  f.state.status = 'connected'; release(true);
  assert.deepEqual(await Promise.all([first, second]), [true, true]);
  assert.equal(calls, 1); assert.equal(f.counts().starts, 0); assert.equal(f.jobs.size, 0);
});

test('outage suspends workers and reconnect prepares a replacement database', async () => {
  let preparations = 0;
  const f = fixture({ steps: [['indexes', async () => preparations++]] });
  await f.lifecycle.initialize(); f.lifecycle.start();
  f.state.status = 'connecting'; await f.tick();
  assert.equal(f.counts().connects, 1); assert.equal(f.counts().stops, 1);
  f.state.status = 'connected'; f.state.database = {}; await f.tick();
  assert.equal(preparations, 2); assert.equal(f.counts().starts, 2);
  f.lifecycle.stop();
});

test('retry delays are bounded and exceptions do not stop recovery', async () => {
  const f = fixture({ connect: async () => { throw new Error('network'); } });
  await assert.rejects(f.lifecycle.initialize(), /network/);
  f.lifecycle.start();
  for (let i = 0; i < 10; i++) await f.tick();
  assert.ok(f.delays.every(delay => delay <= 60000)); assert.equal(f.delays.at(-1), 60000);
  f.lifecycle.stop();
});

test('missing configuration is validated once and never schedules retries', async () => {
  let attempts=0;
  const f = fixture({ configured: () => false, connect: async () => {attempts++;return false;} });
  assert.equal(await f.lifecycle.initialize(), false); f.lifecycle.start();
  assert.equal(attempts, 1); assert.equal(f.jobs.size, 0); f.lifecycle.stop();
  const required=fixture({ configured: () => false, connect: async () => {throw new Error('required database');} });
  await assert.rejects(required.lifecycle.initialize(),/required database/);assert.equal(required.jobs.size,0);
});

test('connection loss during initialization does not mark that step complete', async () => {
  let calls=0;
  const f=fixture({steps:[['indexes',async()=>{if(++calls===1)f.state.status='disconnected';}]]});
  assert.equal(await f.lifecycle.initialize(),false);f.lifecycle.start();await f.tick();
  assert.equal(calls,2);assert.equal(f.counts().starts,1);f.lifecycle.stop();
});
