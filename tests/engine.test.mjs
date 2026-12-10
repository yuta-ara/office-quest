import test from 'node:test';
import assert from 'node:assert/strict';
import {engine as E} from '../src/engine.mjs';
import {reference} from '../src/reference.mjs';
for(let m=1;m<=16;m++)test(E.names[m-1],()=>{for(let l=1;l<=10;l++){for(let seed=0;seed<3;seed++){const p=E.generate(m,l,seed),s=E.solve(p,250000);assert.deepEqual(p,E.generate(m,l,seed));assert.equal(E.evaluate(p,null),null);assert.equal(E.evaluate(p,[999]),null);if(s.status==='optimal'){assert.equal(E.evaluate(p,s.answer),s.value);assert.equal(E.judge(p,s.answer,s).optimal,true);}else assert.ok(['infeasible','ambiguous','timeout'].includes(s.status));if(l===1){let r=reference(p,E);if(r!==undefined)assert.equal(r,s.status==='optimal'?s.value:null);}}}});
test('invalid generation arguments',()=>{for(const x of [[0,1,0],[17,1,0],[1,0,0],[1,11,0],[1,1,-1],[1,1,0.1]])assert.throws(()=>E.generate(...x));});
test('multiple optimal color label permutations accepted',()=>{const p={mode:2,d:{n:3,edges:[[0,1],[1,2]],capacity:3}},s=E.solve(p);assert.equal(s.value,2);assert.equal(E.judge(p,[1,0,1],s).optimal,true);assert.equal(E.judge(p,[0,0,0],s).valid,false);});
test('maximum flow cut certificate',()=>{const p={mode:16,d:{n:4,edges:[[0,1,3],[0,2,2],[1,2,1],[1,3,2],[2,3,4]]}},s=E.solve(p);assert.equal(s.value,5);assert.equal(reference(p,E),5);assert.equal(E.evaluate(p,s.answer),5);assert.equal(E.evaluate(p,[3,2,0,2,4]),null);});
test('timeout is not optimal or infeasible',()=>{const s=E.solve(E.generate(6,10,0),1);assert.equal(s.status,'timeout');});
