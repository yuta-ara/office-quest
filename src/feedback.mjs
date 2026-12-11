export function explainSubmission(p,a){
 const d=p.d,m=p.mode,n=d.n,k=d.k,sum=x=>x.reduce((s,v)=>s+v,0),A=i=>String.fromCharCode(65+i),unfilled=x=>x.some(v=>v<0);
 switch(m){
 case 1:{let pos=0,day=0,mask=0;for(const v of a){if(pos===n-1)return "社長の席からは移動できません";if(v===-1)day++;else{let e=d.edges.find(([x,y])=>x===pos&&y===v||y===pos&&x===v);if(!e)return "移動できない経路です";day+=e[2];pos=v;}if(day>d.deadline)return "期限を"+(day-d.deadline)+"日超過";if(pos>0&&!(mask>>pos&1)&&(mask&d.prereq[pos])===d.prereq[pos]&&(d.parity[pos]<0||day%2===d.parity[pos]))mask=(mask&~d.revoke[pos])|(1<<pos);}const missing=Array.from({length:n-1},(_,i)=>i+1).filter(i=>!(mask>>i&1));return missing.length?"未承認："+missing.map(i=>i===n-1?"社長":A(i)).join("・"):"社長の席まで移動しよう";}
 case 2:{if(unfilled(a))return "未配属："+a.filter(v=>v<0).length+"人";let pair=d.edges.find(([u,v])=>a[u]===a[v]);if(pair)return "社員"+A(pair[0])+"と"+A(pair[1])+"が同じ部署";for(let j=0;j<n;j++){let count=a.filter(v=>v===j).length;if(count>d.capacity)return "部署"+A(j)+"："+(count-d.capacity)+"人超過";}return "部署条件を確認";}
 case 3:{if(unfilled(a))return "空いている勤務枠があります";let run=Array(n).fill(0);for(let t=0;t<d.days;t++){let pair=a.slice(2*t,2*t+2);if(pair[0]===pair[1])return (t+1)+"日目：同じ社員が重複";if(pair.some(i=>!d.avail[t][i]))return (t+1)+"日目：休みの社員";if(d.bad.some(([u,v])=>pair.includes(u)&&pair.includes(v)))return (t+1)+"日目：不仲な組";for(let i=0;i<n;i++){run[i]=pair.includes(i)?run[i]+1:0;if(run[i]>d.maxRun)return "社員"+A(i)+"：連勤上限超過";}}return "勤務条件を確認";}
 case 4:{let cost=sum(a.map(i=>d.costs[i]));if(cost>d.budget)return "予算を"+(cost-d.budget)+"万円超過";let x=d.conflicts.find(([i,j])=>a.includes(i)&&a.includes(j));return x?A(x[0])+"・"+A(x[1])+"は同時購入不可":"購入条件を確認";}
 case 5:return "残り"+(n*k-a.length)+"工程を加工しよう";
 case 6:{let missing=Array.from({length:n-1},(_,i)=>i+1).filter(i=>!a.includes(i));if(missing.length)return "未訪問："+missing.map(A).join("・");let bad=d.before.find(([u,v])=>a.indexOf(u)>a.indexOf(v));return bad?A(bad[0])+"を"+A(bad[1])+"より先に訪問":"訪問順を確認";}
 case 7:return a.length?"証言の真偽を見直そう":"犯人を指名しよう";
 case 8:{for(let i=0;i<n;i++){let x=sum(a.slice(i*k,i*k+k));if(x>d.cap[i])return "仕入先"+A(i)+"：供給超過 "+(x-d.cap[i]);}for(let j=0;j<k;j++){let v=sum(Array.from({length:n},(_,i)=>a[i*k+j]));if(v!==d.demand[j])return "拠点"+A(j)+"："+(v<d.demand[j]?"不足 ":"超過 ")+Math.abs(v-d.demand[j]);}return "調達条件を確認";}
 case 9:{if(unfilled(a))return "未配置："+a.filter(v=>v<0).length+"件";for(let i=0;i<n;i++){if(d.meetings[i][2]>d.rooms[a[i]])return "会議"+A(i)+"：定員不足";for(let j=0;j<i;j++)if(a[i]===a[j]&&d.meetings[i][0]<d.meetings[j][1]&&d.meetings[j][0]<d.meetings[i][1])return "会議"+A(j)+"と"+A(i)+"が重複";}return "会議室条件を確認";}
 case 10:{if(unfilled(a))return "未配属："+a.filter(v=>v<0).length+"人";let wrong=a.findIndex((j,i)=>d.weights[i][j]<0);if(wrong>=0)return "社員"+A(wrong)+"：配属不可";let duplicate=a.find((v,i)=>a.indexOf(v)!==i);return duplicate===undefined?"配属条件を確認":"業務"+A(duplicate)+"が重複";}
 case 11:{let mask=a.reduce((v,i)=>v|d.skills[i],0);return "不足技能："+Array.from({length:k},(_,i)=>i).filter(i=>!(mask>>i&1)).map(A).join("・");}
 case 12:{if(unfilled(a))return "未積載："+a.filter(v=>v<0).length+"個";for(let j=0;j<n;j++){let load=sum(d.sizes.filter((_,i)=>a[i]===j));if(load>d.capacity)return "車両"+A(j)+"：容量"+(load-d.capacity)+"超過";}return "積載条件を確認";}
 case 13:return "最終工程までつなげよう";
 case 14:{let x=a.find(i=>a.some(j=>i!==j&&d.jobs[i][0]<d.jobs[j][1]&&d.jobs[j][0]<d.jobs[i][1]));return x===undefined?"受注条件を確認":"案件"+A(x)+"の時間が重複";}
 case 15:return a.length!==n-1?"回線は"+(n-1)+"本必要":"未接続の拠点があります";
 case 16:{let bal=Array(n).fill(0);for(let i=0;i<a.length;i++){let [u,v,c]=d.edges[i];if(a[i]>c)return A(u)+"→"+A(v)+"：容量超過";bal[u]-=a[i];bal[v]+=a[i];}let j=bal.findIndex((v,i)=>i>0&&i<n-1&&v!==0);return j>=0?"拠点"+A(j)+"：流量差 "+Math.abs(bal[j]):"流量を確認";}
 default:return "条件を確認";
 }
}
