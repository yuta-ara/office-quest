// Exact equivalence under the explicitly listed transformations. Other modes use literal equality.
export function canonicalKey(p){
 const d=p.d,n=d.n,k=d.k,R=n=>Array.from({length:n},(_,i)=>i),sort=a=>a.slice().sort(),lex=a=>JSON.stringify(a),numeric=(a,b)=>a-b;
 function permutations(a,cb,prefix=[]){if(!a.length){cb(prefix);return;}for(let i=0;i<a.length;i++)permutations(a.filter((_,j)=>i!==j),cb,[...prefix,a[i]]);}
 // Only permute within equal invariant groups; ordering between groups is determined by signature.
 function grouped(signatures,cb){let groups=new Map();signatures.forEach((s,i)=>{if(!groups.has(s))groups.set(s,[]);groups.get(s).push(i);});let ordered=[...groups.keys()].sort().map(k=>groups.get(k));function walk(t,order){if(t===ordered.length){cb(order);return;}permutations(ordered[t],a=>walk(t+1,[...order,...a]));}walk(0,[]);}
 function minimize(signatures,encode){let best=null;grouped(signatures,order=>{let s=encode(order);if(best===null||s<best)best=s;});return best;}
 let value,scope;
 switch(p.mode){
 case 2:{
 const adj=R(n).map(()=>R(n).map(()=>0));for(let [i,j] of d.edges)adj[i][j]=adj[j][i]=1;
 const degree=adj.map(row=>row.reduce((s,x)=>s+x,0)),sig=adj.map((row,i)=>degree[i]+":"+row.flatMap((v,j)=>v?[degree[j]]:[]).sort(numeric).join(","));
 value=minimize(sig,order=>{let bits="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)bits+=adj[order[i]][order[j]];return bits;});value=lex([n,Math.min(n,d.capacity),value]);scope="exact graph relabeling with capacity";break;}
 case 5:{
 // Jobs are unlabeled, machine IDs may be permuted, durations preserved.
 let best=null;permutations(R(d.machines),order=>{let jobs=d.jobs.map(job=>lex(job.map(([m,t])=>[order.indexOf(m),t]))).sort(),s=lex(jobs);if(best===null||s<best)best=s;});value=lex([n,k,best]);scope="job and machine relabeling";break;}
 case 7:{
 // Speaker ID does not affect the mathematical rules. Normalize negative clauses to their positive complement.
 const rows=d.statements.map(s=>R(n).map(i=>Number(s.set.includes(i)!==s.neg)));
 const sig=R(n).map(i=>String(rows.reduce((s,r)=>s+r[i],0)));
 value=lex([d.truth,minimize(sig,order=>lex(rows.map(r=>order.map(i=>r[i]).join("")).sort()))]);scope="candidate/statement relabeling and negation normalization";break;}
 case 8:{
 let best=null;permutations(R(k),order=>{let rows=R(n).map(i=>lex([d.cap[i],...order.map(j=>d.cost[i][j])])).sort(),s=lex([order.map(j=>d.demand[j]),rows]);if(best===null||s<best)best=s;});value=best;scope="supplier and destination relabeling";break;}
 case 10:{
 const sig=R(n).map(j=>lex(d.weights.map(row=>row[j]).sort(numeric)));
 value=minimize(sig,order=>lex(d.weights.map(r=>lex(order.map(j=>r[j]))).sort()));scope="employee and job relabeling";break;}
 case 11:{
 const sig=R(k).map(j=>lex(d.costs.filter((_,i)=>d.skills[i]>>j&1).sort(numeric)));
 value=minimize(sig,order=>lex(d.costs.map((c,i)=>lex([c,...order.map(j=>(d.skills[i]>>j)&1)])).sort()));scope="employee and skill relabeling";break;}
 case 12:{
 const gcd=(a,b)=>b?gcd(b,a%b):a,g=d.sizes.reduce(gcd,d.capacity);
 value=lex([d.capacity/g,d.sizes.map(x=>x/g).sort(numeric)]);scope="item relabeling and uniform integer scaling";break;}
 case 14:{
 const offset=Math.min(...d.jobs.map(x=>x[0]));value=lex(d.jobs.map(([a,b,c])=>lex([a-offset,b-offset,c])).sort());scope="job relabeling and common time translation";break;}
 default:value=lex(d);scope="literal structure only";
 }
 return {key:p.mode+"|"+value,scope};
}
