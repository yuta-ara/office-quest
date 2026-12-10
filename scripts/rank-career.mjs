import {engine as E} from '../src/engine.mjs';
import {baseline} from '../src/baseline.mjs';
import {estimateChallenge} from '../src/challenge.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const bank=JSON.parse(await readFile(new URL('../data/distinct-bank.json',import.meta.url),'utf8'));
const modes={},rows=[];let total=0;
for(let m=1;m<=16;m++){let pool=[];for(let l=1;l<=10;l++)for(let seed of bank.modes[m][l]){let p=E.generate(m,l,seed),s=E.solve(p,250000);assert.equal(s.status,'optimal');pool.push({level:l,seed,score:estimateChallenge(p,s,E,baseline).score});}
pool.sort((a,b)=>a.score-b.score||a.level-b.level||a.seed-b.seed);modes[m]={};
for(let l=1;l<=10;l++){let tier=pool.slice(Math.floor(pool.length*(l-1)/10),Math.floor(pool.length*l/10));modes[m][l]=tier.map(x=>[x.level,x.seed]);rows.push({mode:m,rank:l,count:tier.length,min:tier[0]?.score,max:tier.at(-1)?.score,mean:tier.reduce((s,x)=>s+x.score,0)/tier.length});total+=tier.length;}}
const ranked={version:E.version,model:'challenge-0.2-quantiles',selection:'Relative within-mode challenge deciles; not human-calibrated. Each entry [generatorLevel,seed]. Original puzzle IDs unchanged.',modes};
const file=new URL('../data/career-bank.json',import.meta.url);
if(process.argv.includes('--check'))assert.deepEqual(JSON.parse(await readFile(file,'utf8')),ranked);else await writeFile(file,JSON.stringify(ranked));
const inversions=rows.filter((r,i)=>i%10&&r.min<rows[i-1].max).length;assert.equal(inversions,0);console.log(JSON.stringify({total,inversions,rows}));
