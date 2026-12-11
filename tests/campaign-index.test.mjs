import test from 'node:test';import assert from 'node:assert/strict';import {createCampaignIndex} from '../src/campaign-index.mjs';
const bank={modes:Object.fromEntries(Array.from({length:16},(_,i)=>[i+1,Object.fromEntries(Array.from({length:10},(_,j)=>[j+1,[[j+1,100],[j+1,101]]]))]))};
const id=(m,l,s)=>m+'-'+l+'-'+s;let calls=0;const c=createCampaignIndex((m,l,s)=>(calls++,{problemId:id(m,l,s)}));
test('quick starts with new department; replaying one department cannot starve another',()=>{assert.equal(c.quick(bank,{}).mode,1);assert.equal(c.quick(bank,{[id(1,1,100)]:true,[id(1,1,101)]:true}).mode,2);assert.equal(c.quick(bank,{[id(1,1,100)]:false}).mode,1);});
test('next skips solved stages and advances across difficulty ranks',()=>{const solved={[id(4,1,100)]:true,[id(4,1,101)]:true};assert.equal(c.next(bank,4,1,solved,0).rank,2);assert.equal(c.next(bank,4,1,solved,0).index,0);assert.equal(c.next(bank,4,10,{},1).rank,10);assert.equal(c.next(bank,4,10,{[id(4,10,100)]:true,[id(4,10,101)]:true},1).rank,1);});
test('completed campaign returns null and cached IDs do not regenerate',()=>{const all={};for(let l=1;l<=10;l++)for(let s of [100,101])all[id(3,l,s)]=true;assert.equal(c.next(bank,3,1,all,0),null);c.at(bank,3,1,0);let old=calls;c.at(bank,3,1,0);assert.equal(calls,old);});

import {engine as E} from '../src/engine.mjs';
test('campaign lookup preserves exact generated IDs in all sixteen modes',()=>{const actual=createCampaignIndex(E.generate);for(let m=1;m<=16;m++){const x=actual.at(bank,m,1,0);assert.equal(x.id,E.generate(m,1,100).problemId);assert.equal(actual.next(bank,m,1,{[x.id]:true}).index,1);}});
