import {engine as E} from '../src/engine.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
const candidates=Number(process.argv[2]||120),target=Number(process.argv[3]||100);
if(!Number.isSafeInteger(candidates)||candidates<1||!Number.isSafeInteger(target)||target<1)throw Error('positive integers required');
const bank={version:E.version,selection:'Prototype seed bank; exact serialized structure deduplication, not human-calibrated.',modes:{}};
const report={version:E.version,tests:0,optimal:0,invalid:0,infeasible:0,ambiguous:0,timeout:0,duplicate:0,selected:0,byMode:[],failures:[]};
for(let mode=1;mode<=16;mode++){
 const seen=new Set(),row={mode,tests:0,optimal:0,invalid:0,infeasible:0,ambiguous:0,timeout:0,duplicate:0,selected:0,tiers:[]};bank.modes[mode]={};
 for(let level=1;level<=10;level++){
 let seeds=[],maxVisits=0,optimal=0;
 for(let seed=0;seed<candidates;seed++){
 const p=E.generate(mode,level,seed),s=E.solve(p,250000);row.tests++;maxVisits=Math.max(maxVisits,s.visited);
 if(s.status!=='optimal'){row[s.status]++;continue;}row.optimal++;optimal++;
 if(E.evaluate(p,s.answer)!==s.value||JSON.stringify(p)!==JSON.stringify(E.generate(mode,level,seed))){row.invalid++;report.failures.push({mode,level,seed});continue;}
 const key=JSON.stringify(p.d);if(seen.has(key)){row.duplicate++;continue;}seen.add(key);if(seeds.length<target)seeds.push(seed);
 }
 bank.modes[mode][level]=seeds;row.selected+=seeds.length;row.tiers.push({level,selected:seeds.length,optimal,maxVisits});
 }report.byMode.push(row);for(const key of ['tests','optimal','invalid','infeasible','ambiguous','timeout','duplicate','selected'])report[key]+=row[key];
}
if(report.failures.length)throw Error(JSON.stringify(report.failures.slice(0,10)));
await mkdir('data',{recursive:true});await mkdir('reports',{recursive:true});
await writeFile('data/seed-bank.json',JSON.stringify(bank));await writeFile('reports/bank-audit.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
