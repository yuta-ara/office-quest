import {engine as E} from '../src/engine.mjs';
import {independentOptimum} from '../src/independent-optimum.mjs';
import {canonicalKey} from '../src/canonical.mjs';
import {puzzleHint} from '../src/hints.mjs';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const load=async name=>JSON.parse(await readFile(new URL('../data/'+name,import.meta.url),'utf8'));
const bank=await load('seed-bank.json'),distinct=await load('distinct-bank.json');
assert.equal(bank.version,E.version);assert.equal(distinct.version,E.version);
let checked=0,unique=0,hintCount=0;const rows=[];
for(let m=1;m<=16;m++){const seen=new Set();let row={mode:m,checked:0,unique:0};for(let l=1;l<=10;l++){let expected=[];
for(const seed of bank.modes[m][l]){const p=E.generate(m,l,seed),s=E.solve(p,250000),v=independentOptimum(p);
assert.equal(s.status,'optimal',p.problemId);assert.equal(s.value,v,p.problemId);assert.equal(E.evaluate(p,s.answer),v,p.problemId);
if(s.answer.length)assert.equal(E.evaluate(p,Array(s.answer.length)),null,p.problemId);
for(let step=1;step<=5;step++){const h=puzzleHint(p,s,step,[]);assert.equal(typeof h.text,'string');if(step===5)assert.equal(E.evaluate(p,h.answer),v);hintCount++;}
const key=canonicalKey(p).key;if(!seen.has(key)){seen.add(key);expected.push(seed);unique++;row.unique++;}
checked++;row.checked++;
}assert.deepEqual(expected,distinct.modes[m][l],m+':'+l);}rows.push(row);}
console.log(JSON.stringify({checked,unique,hintCount,rows,failures:0},null,2));
