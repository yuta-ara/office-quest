// Alternative exact objective solvers for the bounded v0.1.1 generator. Does not import or call the primary solver or answer evaluator.
export function independentOptimum(p){
 const d=p.d,n=d.n,k=d.k,m=p.mode,full=(1<<n)-1,R=x=>Array.from({length:x},(_,i)=>i),S=a=>a.reduce((s,v)=>s+v,0),members=b=>R(n).filter(i=>b>>i&1),pop=b=>{let c=0;while(b){b&=b-1;c++}return c},memo=new Map(),cached=(key,fn)=>{if(!memo.has(key))memo.set(key,fn());return memo.get(key)},finite=x=>Number.isFinite(x)?x:null;
 switch(m){
 case 1:{
 let layers=R(d.deadline+1).map(()=>new Set());layers[0].add(0);
 const adj=R(n).map(i=>[[i,1],...d.edges.flatMap(([u,v,w])=>u===i?[[v,w]]:v===i?[[u,w]]:[])]);
 for(let t=0;t<=d.deadline;t++)for(let id of layers[t]){
 let pos=id%n,mask=Math.floor(id/n);if(pos===n-1){if(mask===full-1)return t;continue;}
 for(let [j,w] of adj[pos]){let next=t+w;if(next>d.deadline)continue;let mask2=mask;
 const missing=d.prereq[j]&~mask,allowed=d.parity[j]===-1||next%2===d.parity[j];
 if(j!==0&&(mask&(1<<j))===0&&missing===0&&allowed)mask2=(mask&~d.revoke[j])+(1<<j);
 if(j===n-1&&mask2!==full-1)continue;
 layers[next].add(mask2*n+j);}
 }return null;}
 case 2:case 12:{
 let valid=R(full+1).map(b=>{let a=members(b);return m===2?a.length<=d.capacity&&!d.edges.some(([u,v])=>(b>>u&1)&&(b>>v&1)):S(a.map(i=>d.sizes[i]))<=d.capacity;});
 function f(b){if(!b)return 0;return cached(b,()=>{let best=Infinity,first=b&-b;for(let sub=b;sub;sub=(sub-1)&b)if((sub&first)&&valid[sub])best=Math.min(best,1+f(b^sub));return best;});}return finite(f(full));}
 case 3:{
 let allowed=R(d.days).map(t=>R(n).flatMap(i=>R(n).filter(j=>j>i&&d.avail[t][i]&&d.avail[t][j]&&!d.bad.some(([a,b])=>a===i&&b===j)).map(j=>({mask:(1<<i)|(1<<j),cost:d.cost[t][i]+d.cost[t][j]}))));
 function f(t,history){if(t===d.days)return 0;return cached(t+"|"+history.join(","),()=>{let forbidden=history.length===d.maxRun?history.reduce((a,b)=>a&b,full):0,best=Infinity;for(let x of allowed[t])if(!(x.mask&forbidden))best=Math.min(best,x.cost+f(t+1,[...history,x.mask].slice(-d.maxRun)));return best;});}return finite(f(0,[]));}
 case 4:{
 function f(i,chosen,left,value){if(i===n)return value;let best=f(i+1,chosen,left,value);if(d.costs[i]<=left&&!d.conflicts.some(([a,b])=>b===i&&(chosen>>a&1)||a===i&&(chosen>>b&1))){let bonus=S(d.bonuses.filter(([a,b])=>b===i&&(chosen>>a&1)||a===i&&(chosen>>b&1)).map(x=>x[2]));best=Math.max(best,f(i+1,chosen|(1<<i),left-d.costs[i],value+d.values[i]+bonus));}return best;}return f(0,0,d.budget,0);}
 case 5:{
 // Enumerate machine orders, then compute longest path of precedence DAG.
 const total=n*k,ops=R(total),duration=ops.map(i=>d.jobs[Math.floor(i/k)][i%k][1]),machine=ops.map(i=>d.jobs[Math.floor(i/k)][i%k][0]),base=ops.filter(i=>i%k!==k-1).map(i=>[i,i+1]);let best=Infinity;
 function perm(a,prefix,cb){if(!a.length){cb(prefix);return;}for(let i=0;i<a.length;i++)perm(a.filter((_,j)=>i!==j),[...prefix,a[i]],cb);}
 function choose(j,arcs){if(j===d.machines){let outgoing=ops.map(()=>[]),degree=ops.map(()=>0),end=duration.slice();for(let [u,v] of [...base,...arcs]){outgoing[u].push(v);degree[v]++;}
 let queue=ops.filter(i=>degree[i]===0);for(let i=0;i<queue.length;i++){let u=queue[i];for(let v of outgoing[u]){end[v]=Math.max(end[v],end[u]+duration[v]);if(--degree[v]===0)queue.push(v);}}if(queue.length===total)best=Math.min(best,Math.max(...end));return;}
 perm(ops.filter(i=>machine[i]===j),[],order=>choose(j+1,[...arcs,...order.slice(1).map((v,i)=>[order[i],v])]));}choose(0,[]);return finite(best);}
 case 6:{
 function f(mask,last){if(mask===full)return d.cost[last][0];return cached(mask*n+last,()=>{let best=Infinity;for(let j=1;j<n;j++)if(!(mask>>j&1)&&d.before.every(([u,v])=>v!==j||(mask>>u&1)))best=Math.min(best,d.cost[last][j]+f(mask|(1<<j),j));return best;});}return finite(f(1,0));}
 case 7:{const counts=R(n).map(()=>0);for(let statement of d.statements){let mask=S(statement.set.map(i=>1<<i));if(statement.neg)mask=full^mask;for(let i=0;i<n;i++)counts[i]+=(mask>>i)&1;}return counts.filter(v=>v===d.truth).length===1?0:null;}
 case 8:{
 function f(i,need){if(i===n)return need.every(v=>v===0)?0:Infinity;return cached(i+"|"+need.join(","),()=>{let best=Infinity;
 function alloc(j,left,rest,cost){if(j===k){best=Math.min(best,cost+f(i+1,rest));return;}for(let x=0;x<=Math.min(left,need[j]);x++)alloc(j+1,left-x,[...rest,need[j]-x],cost+x*d.cost[i][j]);}alloc(0,d.cap[i],[],0);return best;});}return finite(f(0,d.demand));}
 case 9:{
 let choices=d.rooms.map(cap=>R(full+1).filter(b=>{let a=members(b).map(i=>d.meetings[i]).sort((x,y)=>x[0]-y[0]);return a.every((x,i)=>x[2]<=cap&&(!i||a[i-1][1]<=x[0]));}));
 function f(i,mask){if(mask===full)return 0;if(i===k)return Infinity;return cached(i*(full+1)+mask,()=>{let best=Infinity;for(let b of choices[i])if(!(mask&b))best=Math.min(best,Number(b!==0)+f(i+1,mask|b));return best;});}return finite(f(0,0));}
 case 10:{
 function f(mask){if(mask===full)return 0;return cached(mask,()=>{let row=pop(mask),best=-Infinity;for(let j=0;j<n;j++)if(!(mask>>j&1)&&d.weights[row][j]>=0)best=Math.max(best,d.weights[row][j]+f(mask|(1<<j)));return best;});}return finite(f(0));}
 case 11:{let dp=R(1<<k).map(()=>Infinity);dp[0]=0;for(let i=0;i<n;i++){let next=dp.slice();for(let b=0;b<dp.length;b++)next[b|d.skills[i]]=Math.min(next[b|d.skills[i]],dp[b]+d.costs[i]);dp=next;}return finite(dp.at(-1));}
 case 13:{function f(i){if(i===n-1)return 0;return cached(i,()=>Math.max(-Infinity,...d.edges.filter(([u])=>u===i).map(([u,v,w])=>w+f(v))));}return finite(f(0));}
 case 14:{let jobs=d.jobs.slice().sort((a,b)=>a[1]-b[1]),dp=[0];for(let i=0;i<n;i++){let j=i-1;while(j>=0&&jobs[j][1]>jobs[i][0])j--;dp.push(Math.max(dp[i],jobs[i][2]+dp[j+1]));}return dp[n];}
 case 15:{let connected=new Set([0]),cost=0;while(connected.size<n){let best=d.edges.filter(([u,v])=>connected.has(u)!==connected.has(v)).sort((a,b)=>a[2]-b[2])[0];if(!best)return null;connected.add(best[0]);connected.add(best[1]);cost+=best[2];}return cost;}
 case 16:{let min=Infinity;for(let mask=1;mask<=full;mask+=2)if(!(mask>>(n-1)&1)){let c=S(d.edges.filter(([u,v])=>(mask>>u&1)&&!(mask>>v&1)).map(x=>x[2]));min=Math.min(min,c);}return finite(min);}
 default:throw Error("unknown mode");
 }
}
