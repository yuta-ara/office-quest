import {engine as E} from '../src/engine.mjs';
import {canonicalKey} from '../src/canonical.mjs';
import {readFile,writeFile} from 'node:fs/promises';
const bank=JSON.parse(await readFile(new URL('../data/seed-bank.json',import.meta.url),'utf8'));
if(bank.version!==E.version)throw Error('version mismatch');
const distinct={version:E.version,selection:'Canonical-filtered alternative bank. Earliest tier wins; some tiers have fewer than 100. Scope per mode in audit.',modes:{}};
const rows=[];
for(let m=1;m<=16;m++){let seen=new Set(),row={mode:m,original:0,unique:0,tiers:[],scope:''};distinct.modes[m]={};for(let l=1;l<=10;l++){let kept=[];for(let seed of bank.modes[m][l]){const c=canonicalKey(E.generate(m,l,seed));row.scope=c.scope;row.original++;if(seen.has(c.key))continue;seen.add(c.key);kept.push(seed);}distinct.modes[m][l]=kept;row.unique+=kept.length;row.tiers.push({level:l,unique:kept.length});}rows.push(row);}
await writeFile(new URL('../data/distinct-bank.json',import.meta.url),JSON.stringify(distinct));
await writeFile(new URL('../reports/canonical-audit.json',import.meta.url),JSON.stringify({version:E.version,total:rows.reduce((s,r)=>s+r.unique,0),rows,method:'Exact equivalences only within listed scope; earlier tiers retain the representative.'},null,2));
