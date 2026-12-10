export function explainSubmission(p,a){
 const d=p.d,m=p.mode,n=d.n,k=d.k,sum=x=>x.reduce((s,v)=>s+v,0),A=i=>String.fromCharCode(65+i),unfilled=x=>x.some(v=>v<0);
 switch(m){
 case 1:return "社長までハンコを届けよう";
 case 2:return unfilled(a)?"未配属の社員がいます":"部署の定員・不仲を確認";
 case 3:{if(unfilled(a))return "空いている勤務枠があります";let run=Array(n).fill(0);for(let t=0;t<d.days;t++){let pair=a.slice(2*t,2*t+2);if(pair[0]===pair[1])return (t+1)+"日目：同じ社員が重複";if(pair.some(i=>!d.avail[t][i]))return (t+1)+"日目：休みの社員";if(d.bad.some(([u,v])=>pair.includes(u)&&pair.includes(v)))return (t+1)+"日目：不仲な組";for(let i=0;i<n;i++){run[i]=pair.includes(i)?run[i]+1:0;if(run[i]>d.maxRun)return "社員"+A(i)+"：連勤上限超過";}}return "勤務条件を確認";}
 case 4:{let cost=sum(a.map(i=>d.costs[i]));if(cost>d.budget)return "予算を"+(cost-d.budget)+"万円超過";let x=d.conflicts.find(([i,j])=>a.includes(i)&&a.includes(j));return x?A(x[0])+"・"+A(x[1])+"は同時購入不可":"購入条件を確認";}
 case 5:return "残り"+(n*k-a.length)+"工程を加工しよう";
 case 6:return "未訪問："+(n-1-a.length)+"拠点";
 case 7:return a.length?"真実の数が合いません":"犯人を指名しよう";
 case 8:{for(let i=0;i<n;i++){let x=sum(a.slice(i*k,i*k+k));if(x>d.cap[i])return "仕入先"+A(i)+"：供給超過 "+(x-d.cap[i]);}for(let j=0;j<k;j++){let v=sum(Array.from({length:n},(_,i)=>a[i*k+j]));if(v!==d.demand[j])return "拠点"+A(j)+"："+(v<d.demand[j]?"不足 ":"超過 ")+Math.abs(v-d.demand[j]);}return "調達条件を確認";}
 case 9:return unfilled(a)?"未配置の会議があります":"定員・時間の重複を確認";
 case 10:return unfilled(a)?"未配属の社員がいます":"業務の重複・適性を確認";
 case 11:{let mask=a.reduce((v,i)=>v|d.skills[i],0);return "不足技能："+Array.from({length:k},(_,i)=>i).filter(i=>!(mask>>i&1)).map(A).join("・");}
 case 12:return unfilled(a)?"未積載の荷物があります":"積載容量を確認";
 case 13:return "最終工程までつなげよう";
 case 14:{let x=a.find(i=>a.some(j=>i!==j&&d.jobs[i][0]<d.jobs[j][1]&&d.jobs[j][0]<d.jobs[i][1]));return x===undefined?"受注条件を確認":"案件"+A(x)+"の時間が重複";}
 case 15:return a.length!==n-1?"回線は"+(n-1)+"本必要":"未接続の拠点があります";
 case 16:{let bal=Array(n).fill(0);for(let i=0;i<a.length;i++){let [u,v,c]=d.edges[i];if(a[i]>c)return A(u)+"→"+A(v)+"：容量超過";bal[u]-=a[i];bal[v]+=a[i];}let j=bal.findIndex((v,i)=>i>0&&i<n-1&&v!==0);return j>=0?"拠点"+A(j)+"：流量差 "+Math.abs(bal[j]):"流量を確認";}
 default:return "条件を確認";
 }
}
