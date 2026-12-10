import {engine as E} from '../src/engine.mjs';
import {baseline} from '../src/baseline.mjs';
import {rankCandidate,selectCandidates} from '../src/selection.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
const candidates=Number(process.argv[2]||1000),target=Number(process.argv[3]||100);
if(!Number.isSafeInteger(candidates)||candidates<1||!Number.isSafeInteger(target)||target<1)throw Error('positive integers required');
const bank={version:E.version,selection:'Provisional exact-solver-verified seed bank; exact serialized-structure deduplication, structural diversity buckets and baseline-based priority. Requested tiers are not human-calibrated.',modes:{}};
const rows=[],failures=[];
for(let mode=1;mode<=16;mode++){
 let seen=new Set();bank.modes[mode]={};
 for(let level=1;level<=10;level++){
 let row={mode,level,candidates,optimal:0,infeasible:0,ambiguous:0,timeout:0,invalid:0,duplicate:0,selected:0},pool=[],local=new Set();
 for(let seed=0;seed<candidates;seed++){
 const p=E.generate(mode,level,seed),s=E.solve(p,250000);
 if(s.status!=='optimal'){row[s.status]++;continue;}row.optimal++;
 if(E.evaluate(p,s.answer)!==s.value||JSON.stringify(p)!==JSON.stringify(E.generate(mode,level,seed))){row.invalid++;failures.push({mode,level,seed});continue;}
 const key=JSON.stringify(p.d);if(local.has(key)||seen.has(key)){row.duplicate++;continue;}local.add(key);pool.push(rankCandidate(p,s,E,baseline));
 }
 const chosen=selectCandidates(pool,seen,target);bank.modes[mode][level]=chosen.map(c=>c.seed);row.selected=chosen.length;row.meanChallenge=chosen.length?chosen.reduce((s,c)=>s+c.challenge,0)/chosen.length:null;row.shapes=new Set(chosen.map(c=>c.shape)).size;rows.push(row);
 }
}
const totals={};for(let k of ['candidates','optimal','infeasible','ambiguous','timeout','invalid','duplicate','selected'])totals[k]=rows.reduce((s,r)=>s+r[k],0);
let recheck=0;for(let m=1;m<=16;m++){let seen=new Set();for(let l=1;l<=10;l++)for(let seed of bank.modes[m][l]){let p=E.generate(m,l,seed),s=E.solve(p,250000),key=JSON.stringify(p.d);if(s.status!=='optimal'||E.evaluate(p,s.answer)!==s.value||seen.has(key))failures.push({m,l,seed,reason:'replay'});seen.add(key);recheck++;}}
if(failures.length)throw Error(JSON.stringify(failures.slice(0,10)));
await mkdir('data',{recursive:true});await mkdir('reports',{recursive:true});
await writeFile('data/seed-bank.json',JSON.stringify(bank));await writeFile('reports/bank-audit.json',JSON.stringify({version:E.version,method:'Ranked seed selection and selected seed replay',...totals,recheck,rows,failures},null,2));console.log(JSON.stringify(totals));
