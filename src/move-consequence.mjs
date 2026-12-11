const sum=a=>a.reduce((x,y)=>x+y,0), A=i=>String.fromCharCode(65+i);
export function moveConsequence(p,old,next){
 const m=p.mode,d=p.d,ix=next.findIndex((v,i)=>v!==old[i]),added=next.length>old.length,removed=next.length<old.length,v=added?next.at(-1):removed?old.find(x=>!next.includes(x)):next[ix];
 if(m===1&&removed)return "途中まで戻った";
 if(m===1&&added)return v===-1?"待機 ＋1日":(v===0?"自席":v===d.n-1?"社長":A(v)+"の席")+"へ移動";
 if([2,9,10,12].includes(m)&&ix>=0){
  const name=m===9?"会議":m===12?"荷物":"社員";
  if(next[ix]<0)return name+A(ix)+"を戻した";
  if(m===10){let delta=sum(next.map((j,i)=>j<0?0:d.weights[i][j]))-sum(old.map((j,i)=>j<0?0:d.weights[i][j]));return (next.filter((j,i)=>j!==old[i]).length>1?"入替":"配属")+" "+(delta>=0?"+":"")+delta+"点";}
  return name+A(ix)+" → "+(m===2?"部署":m===9?"会議室":"車両")+A(next[ix]);
 }
 if(m===3&&ix>=0)return (Math.floor(ix/2)+1)+"日目 "+(next[ix]<0?"勤務解除":A(next[ix])+"が出勤");
 if(m===4&&(added||removed)){let score=a=>sum(a.map(i=>d.values[i]))+sum(d.bonuses.filter(([u,v])=>a.includes(u)&&a.includes(v)).map(x=>x[2]));let delta=score(next)-score(old);return (added?"購入":"返却")+" "+(delta>=0?"+":"")+delta+"点";}
 if(m===5&&old.length===next.length)return "加工順を変更";
 if(m===6&&old.length===next.length)return "訪問順を変更";
 if(m===13&&removed)return "経路を考え直す";
 if(m===5&&added)return "製品"+A(v)+"の工程 "+next.filter(x=>x===v).length+"/"+d.k;
 if(m===6&&added)return "訪問先"+A(v)+"へ ＋"+d.cost[old.at(-1)??0][v];
 if(m===7&&next.length)return "社員"+A(next[0])+"を指名";
 if(m===8&&ix>=0){let delta=sum(next)-sum(old),cost=a=>sum(a.map((x,i)=>x*d.cost[Math.floor(i/d.k)][i%d.k])),change=cost(next)-cost(old);return delta===0?"配送交換 "+(change>0?"+":"")+change:(delta>0?"+":"")+delta+"個 "+(delta>0?"搬入":"返却");}
 if(m===11&&(added||removed)){let mask=a=>a.reduce((x,i)=>x|d.skills[i],0),count=a=>Array.from({length:d.k},(_,i)=>i).filter(i=>mask(a)>>i&1).length,delta=count(next)-count(old);return (added?"加入":"解除")+" · 技能"+(delta>=0?"+":"")+delta;}
 if(m===13&&added)return "工程"+A(v)+"へ ＋"+(d.edges.find(([u,w])=>u===old.at(-1)&&w===v)?.[2]||0)+"h";
 if(m===14&&(added||removed))return (added?"受注 ＋":"取消 −")+d.jobs[v][2];
 if(m===15&&(added||removed))return (added?"接続 ＋":"解除 −")+d.edges[v][2]+"万円";
 if(m===16){let flow=a=>sum(d.edges.map(([u,v],i)=>v===d.n-1?a[i]:0)),delta=flow(next)-flow(old);return delta?"出口 "+(delta>0?"+":"")+delta+"個":"流量を調整";}
 return "";
}
