// Player-selected changes only. No optimum/solver calls; these preserve the plan's constraints.
export function swapAdjacent(p,a,i){
 if(![5,6].includes(p.mode)||!Number.isInteger(i)||i<0||i>=a.length-1||a[i]===a[i+1])return null;
 const b=a.slice();[b[i],b[i+1]]=[b[i+1],b[i]];
 if(p.mode===6){const pos=new Map(b.map((v,i)=>[v,i]));if(p.d.before.some(([u,v])=>pos.has(v)&&(!pos.has(u)||pos.get(u)>pos.get(v))))return null;}
 return b;
}
export function planCost(p,a){
 if(p.mode===6){const route=[0,...a,...(a.length===p.d.n-1?[0]:[])];return route.slice(1).reduce((s,v,i)=>s+p.d.cost[route[i]][v],0);}
 if(p.mode===5){const d=p.d,job=Array(d.n).fill(0),machine=Array(d.machines).fill(0),count=Array(d.n).fill(0);for(const j of a){const op=d.jobs[j][count[j]++];if(!op)return null;const [m,t]=op;job[j]=machine[m]=Math.max(job[j],machine[m])+t;}return Math.max(...job);}
 return null;
}
export function swapDelivery(d,a,i,j,u,v,amount=1){
 const n=d.n,k=d.k;
 if(![i,j,u,v,amount].every(Number.isInteger)||i===u||j===v||i<0||u<0||i>=n||u>=n||j<0||v<0||j>=k||v>=k||amount<1||a[i*k+j]<amount||a[u*k+v]<amount)return null;
 const b=a.slice();b[i*k+j]-=amount;b[u*k+v]-=amount;b[i*k+v]+=amount;b[u*k+j]+=amount;
 return {answer:b,delta:amount*(d.cost[i][v]+d.cost[u][j]-d.cost[i][j]-d.cost[u][v])};
}
export function rewindPath(a,index){return Number.isInteger(index)&&index>=0&&index<a.length-1?a.slice(0,index+1):null;}
