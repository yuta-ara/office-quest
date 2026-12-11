// Local projections use only visible board data. No solver or optimum access.
const sum=x=>x.reduce((s,v)=>s+v,0);
export function purchasePreview(d,a,i){
 const selected=a.includes(i),others=a.filter(v=>v!==i);
 const extra=sum(d.bonuses.filter(([u,v])=>u===i&&others.includes(v)||v===i&&others.includes(u)).map(e=>e[2]));
 const remaining=d.budget-sum(a.map(v=>d.costs[v]))+(selected?d.costs[i]:-d.costs[i]);
 const clashes=selected?[]:d.conflicts.filter(([u,v])=>u===i&&a.includes(v)||v===i&&a.includes(u)).map(([u,v])=>u===i?v:u);
 return {delta:(selected?-1:1)*(d.values[i]+extra),remaining,clashes,extra,selected};
}
export function coveragePreview(d,a,i){
 const selected=a.includes(i),without=a.filter(v=>v!==i).reduce((mask,v)=>mask|d.skills[v],0);
 const unique=d.skills[i]&~without;
 return {selected,skills:Array.from({length:d.k},(_,j)=>j).filter(j=>unique>>j&1),costDelta:(selected?-1:1)*d.costs[i]};
}
export function contractPreview(jobs,a,i){
 return a.filter(j=>j!==i&&jobs[j][0]<jobs[i][1]&&jobs[i][0]<jobs[j][1]);
}
