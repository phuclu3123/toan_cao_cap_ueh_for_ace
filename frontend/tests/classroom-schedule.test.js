import test from 'node:test';
import assert from 'node:assert/strict';
import { openingPreset, vietnamInput, vietnamIso } from '../src/features/classroom/scheduleTime.js';
import { exportExamFile } from '../src/features/classroom/importExport.js';
test('schedule inputs use Vietnam time independently of browser timezone',()=>{
  assert.equal(vietnamInput('2026-12-03T08:00:00.000Z'),'2026-12-03T15:00');
  assert.equal(vietnamIso('2026-12-03T15:00'),'2026-12-03T08:00:00.000Z');
  const now=Date.parse('2026-12-03T05:00:00Z');
  assert.equal(openingPreset(5,now),'2026-12-03T10:00:00.000Z');assert.equal(openingPreset('today15',now),'2026-12-03T08:00:00.000Z');assert.equal(openingPreset('now',now),null);
});
test('export preserves option A and leaves missing key null',()=>{
  const file=exportExamFile({title:'x',instructions:'',durationMinutes:120,questions:[{type:'MC',prompt:'',points:.5,solution:'',options:['A','B','C','D'],correct:0},{type:'MC',prompt:'',points:.5,solution:'',options:['A','B','C','D'],correct:null}]});
  assert.equal(file.questions[0].answer,'A');assert.equal(file.questions[1].answer,null);
});
