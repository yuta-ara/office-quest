// Independent search strategies for bounded reference cases. Generic enumerators use the submission evaluator.
export function reference(p,e){
const d=p.d,n=d.n,k=d.k,m=p.mode,max=[4,10,13,14,16].includes(m);let best=null;
const R=x=>Array.from({length:x},(_,i)=>i);
const accept=a=>{let v=e.evaluate(p,a);if(v!==null&&(best===null||(max?v>best:v<best)))best=v;};
function product(domains,a=[]){if(a.length===domains.length){accept(a);return;}for(let v of domains[a.length])product(domains,[...a,v]);}
function perm(domain,len,a=[]){if(a.length===len){accept(a);return;}for(let v of domain)if(!a.includes(v))perm(domain,len,[...a,v]);}
function subsets(len){for(let bits=0;bits<2**len;bits++)accept(R(len).filter(i=>bits>>i&1));}
switch(m){
case 1:{
// Time-bounded independent state search: explicit sets, sorted queue, no bitmask state transition.
let queue=[{place:0,time:0,approved:[],route:[]}],seen=new Set();
while(queue.length){queue.sort((a,b)=>b.time-a.time);let x=queue.pop();let key=JSON.stringify([x.place,x.time,x.approved]);if(seen.has(key))continue;seen.add(key);
if(x.place===n-1){accept(x.route);if(best!==null)return best;continue;}
for(let [place,delta] of [[x.place,1],...d.edges.flatMap(([u,v,w])=>u===x.place?[[v,w]]:v===x.place?[[u,w]]:[])]){let time=x.time+delta;if(time>d.deadline)continue;let approved=new Set(x.approved);if(place>0&&!approved.has(place)&&R(n).filter(i=>d.prereq[place]>>i&1).every(i=>approved.has(i))&&(d.parity[place]===-1||d.parity[place]===time%2)){for(let i of R(n))if(d.revoke[place]>>i&1)approved.delete(i);approved.add(place);}if(place===n-1&&!approved.has(place))continue;
queue.push({place,time,approved:[...approved].sort((a,b)=>a-b),route:[...x.route,place===x.place?-1:place]});}}
break;}
case 2:case 12:if(n>6)return undefined;product(R(n).map(()=>R(n)));break;
case 3:if(d.days>3)return undefined;product(R(d.days*2).map(()=>R(n)));break;
case 4:case 11:case 14:subsets(n);break;
case 5:if(n*k>6)return undefined;product(R(n*k).map(()=>R(n)));break;
case 6:perm(R(n).slice(1),n-1);break;
case 7:{let count=0;for(let i=0;i<n;i++)if(e.evaluate(p,[i])!==null)count++;return count===1?0:null;}
case 8:if(n>2)return undefined;product(R(n*k).map(i=>R(d.demand[i%k]+1)));break;
case 9:product(R(n).map(()=>R(k)));break;
case 10:perm(R(n),n);break;
case 13:{function walk(a){if(a.at(-1)===n-1){accept(a);return;}for(let [u,v] of d.edges)if(u===a.at(-1))walk([...a,v]);}walk([0]);break;}
case 15:{function choose(a,i){if(a.length===n-1){accept(a);return;}for(let j=i;j<d.edges.length;j++)choose([...a,j],j+1);}choose([],0);break;}
case 16:{let cut=Infinity;for(let mask=0;mask<2**n;mask++){if(!(mask&1)||(mask>>(n-1)&1))continue;let v=d.edges.filter(([u,v])=>(mask>>u&1)&&!(mask>>v&1)).reduce((s,x)=>s+x[2],0);cut=Math.min(cut,v);}return cut;}
}return best;
}
