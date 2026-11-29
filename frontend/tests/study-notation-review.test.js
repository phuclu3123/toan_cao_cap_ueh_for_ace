import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { studyTopics } from '../src/data/studyCurriculum.js';

const get = (order, id) => studyTopics.find(t => t.order === order).lesson.sections.find(s => s.id === id);
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-6*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`);
const d = (f,x) => (f(x+1e-5)-f(x-1e-5))/2e-5;

test('Backend seed is the complete current authored curriculum',()=>{
  const seed=JSON.parse(readFileSync(new URL('../../backend/data/flashcard-topics.json',import.meta.url),'utf8'));
  // JSON omits optional fields whose authored value is undefined (for example scene).
  assert.deepEqual(seed,JSON.parse(JSON.stringify(studyTopics)));
});

test('I/O follows the handwritten x_ij = a_ij X_j convention across article and generated cards', () => {
  const topic=studyTopics.find(t=>t.order===4);
  const core=JSON.stringify([topic.lesson.sections,topic.flashcards]);
  assert.doesNotMatch(core,/z_\{ij\}/);
  assert.match(get(4,'section-1').definition,/a_\{ij\}=x_\{ij\}\/X_j/);
  assert.match(get(4,'io-table').definition,/X_i=.*x_\{ij\}.*D_i/);
  assert.match(get(4,'io-technology').definition,/x'_\{ij\}=a'_\{ij\}X'_j/);
  // Unequal outputs distinguish column normalization from the incorrect row one.
  const A=[[0.1,0.3],[0.2,0.1]], X=[200,100];
  const flows=A.map(row=>row.map((a,j)=>a*X[j]));
  near(flows[0][1],30);
  near(flows[0][1]/X[1],0.3);
  assert.notEqual(flows[0][1]/X[0],A[0][1]);
});

test('Main reading contains the full marginal lookup, including utility and consumption', () => {
  const text=get(6,'section-1').definition;
  for(const symbol of ['M_y','MC','MR','MU','MP_L','MPC','MPS','MRP_L']) assert.ok(text.includes(symbol),symbol);
  assert.match(get(6,'consumption-saving').definition,/I=C\(I\)\+S\(I\)/);
  assert.doesNotMatch(get(6,'consumption-saving').definition,/C\(Y\)|S\(Y\)/);
  assert.match(get(6,'section-2').definition,/bar y/);
});

test('Chain rule covers explicit paths, implicit paths and multiple intermediate variables in the visible formulas', () => {
  const formula=get(7,'section-1').definition;
  for(const part of ['dz/dt','varphi','g_y','dz/dx=f_x-f_y g_x/g_y','z_x=f_u u_x+f_v v_x']) assert.ok(formula.includes(part),part);
  assert.match(get(5,'section-3').definition,/y=f\(x\)\+h\(x,y\)/);
  assert.match(get(5,'section-3').definition,/1-h_y/);
  const along=x=>x*x*(5-x)+Math.sin(5-x); // f=x^2*y+sin(y), g=x+y-5
  for(const x of [0.2,1,3]) {
    const y=5-x,fx=2*x*y,fy=x*x+Math.cos(y),gx=1,gy=1;
    near(d(along,x),fx-fy*gx/gy);
    near(d(along,x)*x/along(x),(fx-fy*gx/gy)*x/along(x));
  }
  // y=f(x)+h(x,y), f=x^2, h=x*y/4; exact branch away from x=4.
  for(const x of [0.2,1,2]) {
    const y=x*x/(1-x/4), hx=y/4,hy=x/4;
    near(d(t=>t*t/(1-t/4),x),(2*x+hx)/(1-hy));
  }
  // Two intermediate branches u=x^2+y, v=x*y, outer f=u^2+v^3.
  for(const [x,y] of [[1,2],[0.5,3]]) {
    const u=x*x+y,v=x*y,fu=2*u,fv=3*v*v;
    near(d(t=>(t*t+y)**2+(t*y)**3,x),fu*2*x+fv*y);
    near(d(t=>(x*x+t)**2+(x*t)**3,y),fu+fv*x);
  }
});

test('Elasticity keeps sign, finite changes, inverse demand and implicit branch conditions distinct', () => {
  const formula=get(6,'section-3').definition;
  for(const part of ['g_x','h\'(y)','M_y','Delta x','varepsilon_x y']) assert.ok(formula.includes(part),part);
  for(const p of [10,20,30]) {
    const q=100-2*p,epsilon=-2*p/q,eta=Math.abs(epsilon);
    near(d(t=>t*(100-2*t),p),q*(1+epsilon));
    near(q*(1+epsilon),q*(1-eta));
    const price=q=>(100-q)/2;
    near(d(t=>t*price(t),q),p*(1+1/epsilon));
  }
  // PNTA's valid low-saving branch S=I/2-sqrt(I), at I=16.
  const I=16,S=4,gI=I/2-S-1,gS=2*S-I;
  near(-gI/gS,3/8);
  near(-I*gI/(S*gS),1.5);
  near(d(i=>i/2-Math.sqrt(i),I),-gI/gS);
  assert.match(get(6,'implicit-elasticity').conditions,/g_y/);
  assert.match(get(7,'partial-elasticity').definition,/varepsilon/);
});

test('Implicit illustration differentiates 4*y*exp(x) without an extra y factor', () => {
  const scene=readFileSync(new URL('../src/components/study/CourseScenes.jsx',import.meta.url),'utf8');
  assert.ok(scene.includes("4ye^x+4e^xy'"));
  assert.ok(!scene.includes("4ye^xy'"));
  for(const x of [-0.2,0.2,0.6]) {
    const y=t=>1+t*t;
    near(d(t=>4*y(t)*Math.exp(t),x),4*y(x)*Math.exp(x)+4*Math.exp(x)*2*x);
  }
});
