import {engine as E} from '../src/engine.mjs';
import {reference} from '../src/reference.mjs';
import {readFile,writeFile} from 'node:fs/promises';
const bank=JSON.parse(await readFile(new URL('../data/seed-bank.json',import.meta.url),'utf8'));if(bank.version!==E.version)throw Error('bank version');
let selected=0,failures=[],rows=[];
for(let m=1;m<=16;m++){const seen=new Set();let checked=0,skipped=0,mismatch=0;
for(let l=1;l<=10;l++){for(let seed of bank.modes[m][l]){const p=E.generate(m,l,seed),s=E.solve(p,250000),key=JSON.stringify(p.d);selected++;if(seen.has(key)||s.status!=='optimal'||E.evaluate(p,s.answer)!==s.value)failures.push({m,l,seed,reason:'bank'});seen.add(key);}
for(let seed=1000;seed<1003;seed++){let p=E.generate(m,l,seed),s=E.solve(p,250000),r=reference(p,E);if(r===undefined){skipped++;continue;}checked++;if(r!==(s.status==='optimal'?s.value:null)){mismatch++;failures.push({m,l,seed,reason:'reference'});}}
}rows.push({mode:m,checked,skipped,mismatch});}
console.log(JSON.stringify({selected,rows,failures},null,2));if(failures.length)process.exitCode=1;
