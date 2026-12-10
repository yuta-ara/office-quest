/* Office Quest generator v0.1.1 — answer input hardening, generation unchanged */
function createEngine(){
const version="0.1.1";
const names=["稟議の迷宮","派閥の掟","地獄のシフト表","経費削減命令","納期は昨日です","社長のお使い","犯人は誰だ","仕入先の罠","会議室争奪戦","人事部の苦悩","人員整理","積めるだけ積め","炎上プロジェクト","受注争奪戦","老朽化ネットワーク","ボトルネックを潰せ"];
const titles=["最短日数で全員の承認を得る","不仲な社員を分け、部署数を最小化","条件を守り勤務費を最小化","予算内で成果を最大化","加工順を決め、完了時間を最小化","全拠点を訪問し本社に戻る最短経路","証言から唯一の犯人を特定","需要を満たす最小調達費","全会議を収容し使用室数を最小化","社員と業務の適性合計を最大化","全技能を確保して人件費を最小化","全荷物を最少のトラックに積む","最長の依存経路（クリティカルパス）を特定","重複しない受注の利益を最大化","全拠点を最小費用で接続","工程を通過する流量を最大化"];
const maxModes=new Set([4,10,13,14,16]);
const range=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((s,x)=>s+x,0);
const distinct=a=>new Set(a).size===a.length;
const int=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
const allInt=(a,n,min,max)=>Array.isArray(a)&&a.length===n&&a.every(x=>int(x,min,max));
const pairs=n=>range(n).flatMap(i=>range(n).filter(j=>j>i).map(j=>[i,j]));
function rng(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,"0");}
function generate(mode,level,seed){
if(!int(mode,1,16)||!int(level,1,10)||!int(seed,0,4294967295))throw Error("invalid seed/mode/level");
const r=rng((seed^Math.imul(mode,0x9e3779b1)^Math.imul(level,0x85ebca6b))>>>0), R=(a,b)=>a+Math.floor(r()*(b-a+1)), chance=p=>r()<p, arr=(n,f)=>range(n).map(f), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
let d,n,k;
switch(mode){
case 1:{
n=4+Math.floor((level-1)/2);let edges=pairs(n).filter(([a,b])=>b===a+1||chance(.18+level*.025)).map(([a,b])=>[a,b,R(1,2)]);
let prereq=arr(n,i=>i===n-1?(1<<i)-2:i>1&&chance(.25+level*.05)?1<<R(1,i-1):0);
let parity=arr(n,i=>i>0&&i<n-1&&level>=5&&chance(.25)?R(0,1):-1);
let revoke=arr(n,i=>i>2&&i<n-1&&level>=8&&chance(.35)?1<<R(1,i-1):0);
d={n,edges,prereq,parity,revoke,deadline:n*4+4};break;}
case 2:{
n=5+Math.floor((level-1)/3);const edges=pairs(n).filter(()=>chance(.25+level*.055));d={n,edges,capacity:level>=6?R(2,Math.ceil(n/2)):n};break;}
case 3:{
n=4+Math.floor((level-1)/4);const days=3+Math.floor((level-1)/4),plant=arr(days,i=>[i%n,(i+1)%n]);const avail=arr(days,i=>arr(n,j=>plant[i].includes(j)||chance(.75)));
const bad=pairs(n).filter(([a,b])=>!plant.some(p=>p.includes(a)&&p.includes(b))&&level>=4&&chance(.2));
d={n,days,avail,bad,cost:arr(days,()=>arr(n,()=>R(1,9))),maxRun:level>=5?2:days};break;}
case 4:{
n=5+Math.floor((level-1)*.65);const costs=arr(n,()=>R(2,14)),values=arr(n,()=>R(3,25));
d={n,costs,values,budget:Math.floor(sum(costs)*(.4+r()*.2)),conflicts:pairs(n).filter(()=>level>=5&&chance(.06)),bonuses:pairs(n).filter(()=>level>=7&&chance(.12)).map(([a,b])=>[a,b,R(2,8)])};break;}
case 5:{
n=level<5?2:3;k=level<8?2:3;d={n,k,machines:k,jobs:arr(n,()=>shuffle(range(k)).map(m=>[m,R(1,6)]))};break;}
case 6:{
n=4+Math.floor((level-1)/2);let cost=arr(n,i=>arr(n,j=>i===j?0:R(1,18)));if(level<=3)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)cost[j][i]=cost[i][j];let order=shuffle(range(n).slice(1));d={n,cost,before:level>=5?order.slice(1).map((b,i)=>[order[i],b]).filter(()=>chance(.35)):[]};break;}
case 7:{
n=4+Math.floor((level-1)/2);let culprit=R(0,n-1),statements=[],truth=0;
for(let t=0;t<100;t++){statements=arr(n+level%3,i=>{let set=range(n).filter(()=>chance(.45));if(!set.length)set=[R(0,n-1)];return {speaker:i%n,set,neg:chance(.35)};});let scores=arr(n,j=>sum(statements.map(s=>Number(s.set.includes(j)!==s.neg))));truth=scores[culprit];if(scores.filter(x=>x===truth).length===1)break;}
d={n,statements,truth};break;}
case 8:{
n=level<5?2:3;k=2;const demand=arr(k,()=>R(2,level<6?4:6));d={n,k,demand,cap:arr(n,()=>Math.ceil(sum(demand)/n)+R(0,3)),cost:arr(n,()=>arr(k,()=>R(1,12)))};break;}
case 9:{
n=4+Math.floor((level-1)/2);k=level<5?3:4;let meetings=arr(n,()=>{let start=R(0,6);return [start,start+R(1,3),R(2,8)];});d={n,k,meetings,rooms:arr(k,i=>i===k-1?10:R(4,10))};break;}
case 10:{
n=3+Math.floor((level-1)/2);let perm=shuffle(range(n));d={n,weights:arr(n,i=>arr(n,j=>perm[i]===j||level<4||chance(.8)?R(1,20):-1))};break;}
case 11:{
n=5+Math.floor((level-1)/2);k=3+Math.floor((level-1)/3);let skills=arr(n,()=>R(1,(1<<k)-1));for(let j=0;j<k;j++)skills[j%n]|=1<<j;d={n,k,skills,costs:arr(n,()=>R(2,15))};break;}
case 12:{
n=5+Math.floor((level-1)/2);k=R(10,16);d={n,capacity:k,sizes:arr(n,()=>R(2,k-2))};break;}
case 13:{
n=5+Math.floor((level-1)/2);let edges=pairs(n).filter(([a,b])=>b===a+1||chance(.24+level*.015)); // durations on edges, not on nodes
d={n,edges:edges.map(([a,b])=>[a,b,R(1,10)])};break;}
case 14:{
n=5+Math.floor((level-1)*.7);d={n,jobs:arr(n,()=>{let s=R(0,8);return [s,s+R(1,5),R(2,24)];})};break;}
case 15:{
n=4+Math.floor((level-1)/3);d={n,edges:pairs(n).filter(([a,b])=>b===a+1||chance(.3+level*.025)).map(([a,b])=>[a,b,R(1,16)])};break;}
case 16:{
n=4+Math.floor((level-1)/2);d={n,edges:pairs(n).filter(([a,b])=>b===a+1||chance(.25+level*.025)).map(([a,b])=>[a,b,R(1,12)])};break;}
}
const structureHash=hash(JSON.stringify([mode,d]));return {schemaVersion:1,generatorVersion:version,mode,requestedLevel:level,seed,problemId:`${mode}-${level}-${seed}-${structureHash}`,structureHash,d};
}
// Independent scoring of submitted answers. Null = invalid; integer = objective.
function evaluate(p,a){
const d=p.d,n=d.n,k=d.k;if(!Array.isArray(a)||Array.from(a).some(x=>!Number.isSafeInteger(x)))return null;
switch(p.mode){
case 1:{let pos=0,day=0,mask=0;for(const v of a){if(pos===n-1)return null;if(v===-1)day++;else{const e=d.edges.find(([x,y])=>(x===pos&&y===v)||(y===pos&&x===v));if(!e)return null;day+=e[2];pos=v;}
if(day>d.deadline)return null;
if(pos>0&&!(mask&(1<<pos))&&(mask&d.prereq[pos])===d.prereq[pos]&&(d.parity[pos]<0||day%2===d.parity[pos])){mask=(mask&~d.revoke[pos])|(1<<pos);}
if(pos===n-1&&!(mask&(1<<pos)))return null;
}return pos===n-1&&(mask&((1<<n)-2))===((1<<n)-2)?day:null;}
case 2:{if(!allInt(a,n,0,n-1)||d.edges.some(([i,j])=>a[i]===a[j]))return null;for(let i=0;i<n;i++)if(a.filter(v=>v===i).length>d.capacity)return null;return new Set(a).size;}
case 3:{if(!allInt(a,d.days*2,0,n-1))return null;let runs=range(n).map(()=>0),cost=0;for(let t=0;t<d.days;t++){let x=a[2*t],y=a[2*t+1];if(x===y||!d.avail[t][x]||!d.avail[t][y]||d.bad.some(([i,j])=>i===Math.min(x,y)&&j===Math.max(x,y)))return null;for(let i=0;i<n;i++){runs[i]=(i===x||i===y)?runs[i]+1:0;if(runs[i]>d.maxRun)return null;}cost+=d.cost[t][x]+d.cost[t][y];}return cost;}
case 4:{if(!a.every(x=>int(x,0,n-1))||!distinct(a)||sum(a.map(i=>d.costs[i]))>d.budget||d.conflicts.some(([i,j])=>a.includes(i)&&a.includes(j)))return null;return sum(a.map(i=>d.values[i]))+sum(d.bonuses.filter(([i,j])=>a.includes(i)&&a.includes(j)).map(e=>e[2]));}
case 5:{if(!allInt(a,n*k,0,n-1))return null;let count=range(n).map(()=>0),job=range(n).map(()=>0),machine=range(d.machines).map(()=>0);for(let j of a){if(count[j]>=k)return null;let [m,t]=d.jobs[j][count[j]++];let end=Math.max(job[j],machine[m])+t;job[j]=machine[m]=end;}return Math.max(...job);}
case 6:{if(!allInt(a,n-1,1,n-1)||!distinct(a)||d.before.some(([i,j])=>a.indexOf(i)>a.indexOf(j)))return null;let route=[0,...a,0];return sum(route.slice(1).map((j,i)=>d.cost[route[i]][j]));}
case 7:{if(!allInt(a,1,0,n-1))return null;return sum(d.statements.map(s=>Number(s.set.includes(a[0])!==s.neg)))===d.truth?0:null;}
case 8:{if(!allInt(a,n*k,0,Math.max(...d.demand)))return null;for(let i=0;i<n;i++)if(sum(a.slice(i*k,i*k+k))>d.cap[i])return null;for(let j=0;j<k;j++)if(sum(range(n).map(i=>a[i*k+j]))!==d.demand[j])return null;return sum(a.map((x,i)=>x*d.cost[Math.floor(i/k)][i%k]));}
case 9:{if(!allInt(a,n,0,k-1))return null;for(let i=0;i<n;i++){if(d.meetings[i][2]>d.rooms[a[i]])return null;for(let j=0;j<i;j++)if(a[i]===a[j]&&d.meetings[i][0]<d.meetings[j][1]&&d.meetings[j][0]<d.meetings[i][1])return null;}return new Set(a).size;}
case 10:{if(!allInt(a,n,0,n-1)||!distinct(a)||a.some((j,i)=>d.weights[i][j]<0))return null;return sum(a.map((j,i)=>d.weights[i][j]));}
case 11:{if(!a.every(x=>int(x,0,n-1))||!distinct(a)||a.reduce((m,i)=>m|d.skills[i],0)!==(1<<k)-1)return null;return sum(a.map(i=>d.costs[i]));}
case 12:{if(!allInt(a,n,0,n-1))return null;for(let i=0;i<n;i++)if(sum(d.sizes.filter((_,j)=>a[j]===i))>d.capacity)return null;return new Set(a).size;}
case 13:{if(a.length<2||a[0]!==0||a.at(-1)!==n-1||!distinct(a))return null;let val=0;for(let i=1;i<a.length;i++){let e=d.edges.find(([x,y])=>x===a[i-1]&&y===a[i]);if(!e)return null;val+=e[2];}return val;}
case 14:{if(!a.every(x=>int(x,0,n-1))||!distinct(a))return null;for(let i of a)for(let j of a)if(i!==j&&d.jobs[i][0]<d.jobs[j][1]&&d.jobs[j][0]<d.jobs[i][1])return null;return sum(a.map(i=>d.jobs[i][2]));}
case 15:{if(!allInt(a,n-1,0,d.edges.length-1)||!distinct(a))return null;let seen=new Set([0]);for(let t=0;t<n;t++)for(let i of a){let [x,y]=d.edges[i];if(seen.has(x)||seen.has(y)){seen.add(x);seen.add(y);}}return seen.size===n?sum(a.map(i=>d.edges[i][2])):null;}
case 16:{if(!allInt(a,d.edges.length,0,Math.max(...d.edges.map(e=>e[2]))))return null;let bal=range(n).map(()=>0);for(let i=0;i<a.length;i++){let [u,v,c]=d.edges[i];if(a[i]>c)return null;bal[u]-=a[i];bal[v]+=a[i];}return bal.slice(1,-1).every(x=>x===0)&&bal[0]===-bal[n-1]?bal[n-1]:null;}
default:return null;
}}
function solve(p,limit=1000000){
const d=p.d,n=d.n,k=d.k,mode=p.mode,max=maxModes.has(mode);let best=null,answer=null,visited=0,count=0,aborted=false,second=null;
function tick(){if(++visited>limit){aborted=true;return false;}return true;}
function consider(a,v){if(v===null||v===undefined)return;if(best===null||(max?v>best:v<best)){second=best;best=v;answer=[...a];count=1;}else if(v===best){count++;}else if(second===null||(max?v>second:v<second))second=v;}
function subset(){for(let m=0;m<(1<<n);m++){if(!tick())break;const a=range(n).filter(i=>m&(1<<i));if(mode===4){if(sum(a.map(i=>d.costs[i]))<=d.budget&&!d.conflicts.some(([i,j])=>(m>>i&1)&&(m>>j&1)))consider(a,sum(a.map(i=>d.values[i]))+sum(d.bonuses.filter(([i,j])=>(m>>i&1)&&(m>>j&1)).map(e=>e[2])));}else if(mode===11){if(a.reduce((s,i)=>s|d.skills[i],0)===(1<<k)-1)consider(a,sum(a.map(i=>d.costs[i])));}else{let ordered=a.slice().sort((i,j)=>d.jobs[i][0]-d.jobs[j][0]);if(ordered.every((j,i)=>!i||d.jobs[ordered[i-1]][1]<=d.jobs[j][0]))consider(a,sum(a.map(i=>d.jobs[i][2])));}}}
switch(mode){
case 1:{const layers=Array.from({length:d.deadline+1},()=>new Map());layers[0].set("0,0",{pos:0,mask:0,path:[]});let full=(1<<n)-2;outer:for(let t=0;t<=d.deadline;t++)for(let s of layers[t].values()){if(!tick())break outer;if(s.pos===n-1){if(s.mask===full){consider(s.path,t);break outer;}continue;}let moves=[[-1,1],...d.edges.filter(e=>e[0]===s.pos||e[1]===s.pos).map(e=>[e[0]===s.pos?e[1]:e[0],e[2]])];for(let [v,c] of moves){let time=t+c;if(time>d.deadline)continue;let pos=v===-1?s.pos:v,m=s.mask;if(pos&&!(m&(1<<pos))&&(m&d.prereq[pos])===d.prereq[pos]&&(d.parity[pos]===-1||d.parity[pos]===time%2))m=(m&~d.revoke[pos])|(1<<pos);if(pos===n-1&&m!==full)continue;let key=pos+","+m;if(!layers[time].has(key))layers[time].set(key,{pos,mask:m,path:[...s.path,v]});}}break;}
case 2:case 12:{let a=[],loads=range(n).map(()=>0);function rec(i,used){if(!tick())return;if(i===n){consider(a,used);return;}for(let j=0;j<=Math.min(used,n-1);j++){if(best!==null&&j+1>best)continue;if(mode===2&&(loads[j]>=d.capacity||d.edges.some(([u,v])=>v===i&&a[u]===j)))continue;if(mode===12&&loads[j]+d.sizes[i]>d.capacity)continue;let x=mode===2?1:d.sizes[i];a.push(j);loads[j]+=x;rec(i+1,Math.max(used,j+1));loads[j]-=x;a.pop();if(aborted)return;}}rec(0,0);break;}
case 3:{let a=[];function rec(t,runs,cost){if(!tick())return;if(best!==null&&cost>best)return;if(t===d.days){consider(a,cost);return;}for(let [x,y] of pairs(n)){if(!d.avail[t][x]||!d.avail[t][y]||d.bad.some(e=>e[0]===x&&e[1]===y))continue;let rr=runs.map((r,i)=>i===x||i===y?r+1:0);if(Math.max(...rr)>d.maxRun)continue;a.push(x,y);rec(t+1,rr,cost+d.cost[t][x]+d.cost[t][y]);a.length-=2;if(aborted)return;}}rec(0,range(n).map(()=>0),0);break;}
case 4:case 11:case 14:subset();break;
case 5:{let a=[],idx=range(n).map(()=>0);function rec(job,mach){if(!tick())return;if(best!==null&&Math.max(...job)>best)return;if(a.length===n*k){consider(a,Math.max(...job));return;}for(let j=0;j<n;j++)if(idx[j]<k){let [m,t]=d.jobs[j][idx[j]++],jj=[...job],mm=[...mach];jj[j]=mm[m]=Math.max(jj[j],mm[m])+t;a.push(j);rec(jj,mm);a.pop();idx[j]--;if(aborted)return;}}rec(range(n).map(()=>0),range(k).map(()=>0));break;}
case 6:case 10:{let a=[];function rec(mask,val,last){if(!tick())return;if(a.length===(mode===6?n-1:n)){consider(a,val+(mode===6?d.cost[last][0]:0));return;}for(let j=mode===6?1:0;j<n;j++){if(mask>>j&1)continue;if(mode===6&&d.before.some(([x,y])=>y===j&&!(mask>>x&1)))continue;if(mode===10&&d.weights[a.length][j]<0)continue;let v=mode===6?d.cost[last][j]:d.weights[a.length][j];a.push(j);rec(mask|(1<<j),val+v,j);a.pop();if(aborted)return;}}rec(0,0,0);break;}
case 7:{for(let j=0;j<n;j++){if(!tick())break;let t=d.statements.filter(s=>s.neg?!s.set.includes(j):s.set.includes(j)).length;if(t===d.truth)consider([j],0);}break;}
case 8:{let a=range(n*k).map(()=>0);function rec(i,remaining,cost){if(!tick())return;if(best!==null&&cost>best)return;if(i===n*k){if(remaining.every(x=>x===0))consider(a,cost);return;}let row=Math.floor(i/k),col=i%k,used=sum(a.slice(row*k,i));let cap=Math.min(d.cap[row]-used,remaining[col]);for(let x=0;x<=cap;x++){a[i]=x;let rr=[...remaining];rr[col]-=x;rec(i+1,rr,cost+x*d.cost[row][col]);if(aborted)return;}a[i]=0;}rec(0,d.demand,0);break;}
case 9:{let a=[];function rec(i){if(!tick())return;if(i===n){consider(a,new Set(a).size);return;}for(let j=0;j<k;j++){if(d.meetings[i][2]>d.rooms[j]||a.some((r,t)=>r===j&&d.meetings[t][0]<d.meetings[i][1]&&d.meetings[i][0]<d.meetings[t][1]))continue;a.push(j);rec(i+1);a.pop();if(aborted)return;}}rec(0);break;}
case 13:{let dp=range(n).map(()=>-Infinity),path=range(n).map(()=>[]);dp[0]=0;path[0]=[0];for(let i=0;i<n;i++)for(let [u,v,w] of d.edges)if(u===i){if(!tick())break;if(dp[u]+w>dp[v]){dp[v]=dp[u]+w;path[v]=[...path[u],v];}}if(Number.isFinite(dp[n-1]))consider(path[n-1],dp[n-1]);break;}
case 15:{let parent=range(n);function root(i){while(parent[i]!==i)i=parent[i];return i;}let a=[],cost=0;for(let i of range(d.edges.length).sort((i,j)=>d.edges[i][2]-d.edges[j][2])){if(!tick())break;let [u,v,w]=d.edges[i],x=root(u),y=root(v);if(x!==y){parent[x]=y;a.push(i);cost+=w;}}if(a.length===n-1)consider(a,cost);break;}
case 16:{let cap=range(n).map(()=>range(n).map(()=>0));for(let [u,v,c] of d.edges)cap[u][v]=c;let residual=cap.map(r=>r.slice()),value=0;while(true){let pred=range(n).map(()=>-1),q=[0];pred[0]=0;for(let i=0;i<q.length&&pred[n-1]<0;i++)for(let v=0;v<n;v++)if(pred[v]<0&&residual[q[i]][v]>0){pred[v]=q[i];q.push(v);}if(!tick()||pred[n-1]<0)break;let flow=Infinity;for(let v=n-1;v;v=pred[v])flow=Math.min(flow,residual[pred[v]][v]);for(let v=n-1;v;v=pred[v]){residual[pred[v]][v]-=flow;residual[v][pred[v]]+=flow;}value+=flow;}consider(d.edges.map(([u,v])=>cap[u][v]-residual[u][v]),value);break;}
}
return {status:aborted?"timeout":best===null?"infeasible":mode===7&&count!==1?"ambiguous":"optimal",value:best,answer,visited,optimalCount:mode===7?count:null,secondValue:null};
}
function features(p,s){const d=p.d;return {entities:d.n,relations:d.edges?.length??d.conflicts?.length??d.before?.length??d.bad?.length??d.statements?.length??0,searchVisits:s.visited,solutionActions:s.answer?.length??0};}
function difficulty(p,s){const f=features(p,s);const score=Math.min(100,Math.round(6*f.entities+2*f.relations+4*Math.log2(1+f.searchVisits)+f.solutionActions));return {score,features:f,status:"uncalibrated",requestedLevel:p.requestedLevel};}
function judge(p,a,s){const value=evaluate(p,a);return {valid:value!==null,value,optimal:value!==null&&s.status==="optimal"&&value===s.value};}
function hint(p,s,step=1){if(s.status!=="optimal")return null;return {text:step===1?titles[p.mode-1]:step===2?"最適解の先頭の入力例（別解も可）":"最適解の一例",answer:step===1?null:step===2?s.answer.slice(0,1):s.answer};}
return {version,names,titles,generate,solve,evaluate,judge,difficulty,hint,hash,range};
}
export const engine=createEngine();
