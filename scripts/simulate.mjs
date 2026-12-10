import {engine as E} from '../src/engine.mjs';
import {baseline} from '../src/baseline.mjs';
import {readFile,writeFile} from 'node:fs/promises';
const bank=JSON.parse(await readFile(new URL('../data/seed-bank.json',import.meta.url),'utf8'));
const report={version:E.version,method:'10 retained seeds per tier; 3 randomized and 1 greedy trial per seed; not human data',cases:0,trials:0,rows:[]};
for(let mode=1;mode<=16;mode++)for(let level=1;level<=10;level++){let row={mode,level,cases:0,random:{trials:0,valid:0,optimal:0,absoluteGapSum:0},greedy:{trials:0,valid:0,optimal:0,absoluteGapSum:0}};for(let seed of bank.modes[mode][level].slice(0,10)){let p=E.generate(mode,level,seed),s=E.solve(p,250000);row.cases++;report.cases++;for(let strategy of ['random','greedy'])for(let t=0;t<(strategy==='random'?3:1);t++){let a=baseline(p,strategy,(seed+1)*10007+t*7919+mode*123+level),j=E.judge(p,a,s),v=row[strategy];v.trials++;report.trials++;if(j.valid){v.valid++;v.absoluteGapSum+=Math.abs(j.value-s.value);}if(j.optimal)v.optimal++;}}report.rows.push(row);}
await writeFile(new URL('../reports/player-baselines.json',import.meta.url),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
