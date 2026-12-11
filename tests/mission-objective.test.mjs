import test from 'node:test';
import assert from 'node:assert/strict';
import {missions,missionObjective,goalStatus} from '../src/mission-objective.mjs';
test('all 16 objectives give a short action and measurable goal without revealing the answer',()=>{
 assert.equal(missions.length,16);
 for(let mode=1;mode<=16;mode++){
  const p={mode,d:{truth:2}},s={status:'optimal',value:37,answer:[999]};
  const easy=missionObjective(p,s,true),hard=missionObjective(p,s,false);
  assert.ok(easy.action.length<=15,mode+': '+easy.action);
  assert.ok(easy.goal.length>0);
  assert.ok(!JSON.stringify(easy).includes('999'));
  if(mode===7){assert.equal(easy.target,null);assert.equal(goalStatus(p,s,37,true),null);assert.equal(easy.goal,'真実の証言 2件');}
  else {assert.equal(easy.target,37);assert.ok(easy.goal.includes('37'));assert.equal(hard.target,null);assert.equal(goalStatus(p,s,37,true),'目標達成！ 判定しよう');assert.match(goalStatus(p,s,36,true),/^あと 1/);assert.equal(goalStatus(p,s,null,true),null);}
 }
});
test('unsolved or missing solution never exposes a target',()=>{for(const s of [null,{status:'timeout',value:1}])assert.equal(missionObjective({mode:4,d:{}},s,true).target,null);});
