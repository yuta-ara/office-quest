// Provisional selection: structural buckets and heuristic challenge proximity, not human quality/difficulty.
export function rankCandidate(p,s,e,baseline){
const d=p.d,m=p.mode,n=d.n,l=p.requestedLevel;const greedy=e.judge(p,baseline(p,"greedy",p.seed+1),s),random=e.judge(p,baseline(p,"random",p.seed+1234),s);
const regret=j=>!j.valid?1:Math.min(1,Math.abs(j.value-s.value)/Math.max(1,Math.abs(s.value)));
const gap=regret(greedy),rgap=regret(random);
const relations=d.edges?.length??d.conflicts?.length??d.bad?.length??d.before?.length??d.statements?.length??0;
let shape;
switch(m){
case 1:shape=[n,relations,d.prereq.filter(Boolean).length,d.parity.filter(v=>v>=0).length,d.revoke.filter(Boolean).length];break;
case 2:shape=[n,d.capacity,...Array.from({length:n},(_,i)=>d.edges.filter(e=>e.includes(i)).length).sort((a,b)=>a-b)];break;
case 3:shape=[n,d.days,d.maxRun,d.bad.length,d.avail.flat().filter(v=>!v).length];break;
case 4:shape=[n,d.conflicts.length,d.bonuses.length,Math.floor(d.budget/10),s.answer.length];break;
case 5:shape=[n,d.k,...d.jobs.map(j=>j.map(x=>x[0]).join("")).sort(),Math.floor(s.value/5)];break;
case 6:shape=[n,d.before.length,Math.floor(s.value/10)];break;
case 7:shape=[n,d.statements.length,d.truth,...d.statements.map(x=>x.set.length).sort((a,b)=>a-b)];break;
case 8:shape=[n,d.k,...d.demand.slice().sort((a,b)=>a-b),Math.floor(s.value/10)];break;
case 9:shape=[n,d.k,s.value,...d.meetings.map(v=>v[1]-v[0]).sort((a,b)=>a-b)];break;
case 10:shape=[n,d.weights.flat().filter(x=>x<0).length,Math.floor(s.value/10)];break;
case 11:shape=[n,d.k,s.answer.length,...d.skills.map(x=>x.toString(2).replaceAll("0","").length).sort((a,b)=>a-b)];break;
case 12:shape=[n,d.capacity,s.value,...d.sizes.slice().sort((a,b)=>a-b)];break;
case 13:case 15:case 16:shape=[n,relations,Math.floor(s.value/5)];break;
case 14:shape=[n,s.answer.length,Math.floor(s.value/10),...d.jobs.map(v=>v[1]-v[0]).sort((a,b)=>a-b)];break;
}
const target=(l-1)/9,challenge=.55*gap+.25*rgap+.20*Math.min(1,Math.log2(s.visited+1)/12);
const preference=100-70*Math.abs(challenge-target)+10*Math.min(1,rgap+gap);
return {seed:p.seed,key:JSON.stringify(d),shape:JSON.stringify(shape),priority:preference,challenge,greedyOptimal:greedy.optimal,randomOptimal:random.optimal};
}
export function selectCandidates(candidates,seen,target){
const buckets=new Map();for(const c of candidates){if(seen.has(c.key))continue;if(!buckets.has(c.shape))buckets.set(c.shape,[]);buckets.get(c.shape).push(c);}
for(const b of buckets.values())b.sort((a,b)=>b.priority-a.priority||a.seed-b.seed);
let active=[...buckets.values()].sort((a,b)=>b[0].priority-a[0].priority||a[0].seed-b[0].seed),out=[];
while(active.length&&out.length<target){let next=[];for(let b of active){while(b.length&&seen.has(b[0].key))b.shift();if(!b.length)continue;let c=b.shift();seen.add(c.key);out.push(c);if(out.length===target)break;if(b.length)next.push(b);}active=next;}
return out;
}
