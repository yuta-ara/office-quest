// Difficulty proxy: model-based challenge, not a measurement of human difficulty.
export function estimateChallenge(p,s,e,baseline){
 const d=p.d,n=d.n,k=d.k,m=p.mode,clamp=x=>Math.max(0,Math.min(1,x)),mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const regret=j=>!j.valid?1:clamp(Math.abs(j.value-s.value)/Math.max(1,Math.abs(s.value)));
 const attempts=Array.from({length:5},(_,i)=>e.judge(p,baseline(p,"random",(p.seed+1)*10007+(i+1)*7919+m*123+p.requestedLevel),s));
 const greedy=e.judge(p,baseline(p,"greedy",p.seed+1),s);
 let info,interaction,decision;
 switch(m){
 case 1:info=n/8;interaction=(d.prereq.filter(Boolean).length+d.parity.filter(x=>x>=0).length+d.revoke.filter(Boolean).length)/(3*n);decision=s.answer.length/(2*n);break;
 case 2:info=n/8;interaction=d.edges.length/(n*(n-1)/2)*.75+(d.capacity<n?.25:0);decision=(s.value-1)/Math.max(1,n-1);break;
 case 3:info=n*d.days/30;interaction=(d.avail.flat().filter(x=>!x).length/(n*d.days)+d.bad.length/(n*(n-1)/2)+(d.maxRun<d.days?1:0))/3;decision=d.days/5;break;
 case 4:info=n/11;interaction=(d.conflicts.length+d.bonuses.length)/Math.max(1,n);decision=1-Math.abs(s.answer.length/n-.5)*2;break;
 case 5:info=n*k/9;interaction=(n-1)*(k-1)/4;decision=s.answer.length/9;break;
 case 6:info=n/8;interaction=(d.before.length/(n-1)+(d.cost.some((row,i)=>row.some((v,j)=>v!==d.cost[j][i]))?1:0))/2;decision=(n-1)/7;break;
 case 7:info=n*d.statements.length/80;interaction=d.statements.reduce((sum,x)=>sum+Math.min(x.set.length,n-x.set.length),0)/(d.statements.length*n/2);decision=(n-1)/7;break;
 case 8:info=n*k/6;interaction=clamp(d.demand.reduce((a,b)=>a+b,0)/d.cap.reduce((a,b)=>a+b,0));decision=n*k/6;break;
 case 9:info=n/8;interaction=d.meetings.flatMap((a,i)=>d.meetings.slice(i+1).filter(b=>a[0]<b[1]&&b[0]<a[1])).length/(n*(n-1)/2);decision=s.value/k;break;
 case 10:info=n/7;interaction=d.weights.flat().filter(v=>v<0).length/(n*n);decision=n/7;break;
 case 11:info=n*k/54;interaction=1-d.skills.reduce((s,b)=>s+b.toString(2).replaceAll("0","").length,0)/(n*k);decision=s.answer.length/Math.max(1,k);break;
 case 12:info=n/9;interaction=1-clamp((s.value*d.capacity-d.sizes.reduce((a,b)=>a+b,0))/d.capacity);decision=n/9;break;
 case 13:info=n/9;interaction=d.edges.length/(n*(n-1)/2);decision=(s.answer.length-1)/(n-1);break;
 case 14:info=n/11;interaction=d.jobs.flatMap((a,i)=>d.jobs.slice(i+1).filter(b=>a[0]<b[1]&&b[0]<a[1])).length/(n*(n-1)/2);decision=1-Math.abs(s.answer.length/n-.5)*2;break;
 case 15:info=n/7;interaction=d.edges.length/(n*(n-1)/2);decision=(n-1)/6;break;
 case 16:info=n/8;interaction=d.edges.length/(n*(n-1)/2);decision=d.edges.length/28;break;
 default:throw Error("mode");
 }
 const features={information:clamp(info),interaction:clamp(interaction),decision:clamp(decision),randomRegret:mean(attempts.map(regret)),greedyRegret:regret(greedy),randomOptimal:mean(attempts.map(j=>Number(j.optimal))),greedyOptimal:Number(greedy.optimal)};
 // No requested-tier or solver runtime term in score. Heuristic coefficients, not calibrated with humans.
 const score=Math.round(100*(.20*features.information+.20*features.interaction+.15*features.decision+.20*features.randomRegret+.25*features.greedyRegret));
 return {score,features,status:"heuristic-unvalidated-human"};
}
