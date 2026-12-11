import {missions,missionObjective} from './mission-objective.mjs';
import {introductoryTarget} from './intro-curation.mjs';
// Actual customer acceptance and mathematical optimum are independent. Never disclose arrangement.
export function deliveryContract(p,s,rank,practice=false){
 const base=missionObjective(p,s,true),direction=missions[p.mode-1][4];
 if(base.target===null)return {...base,threshold:null,optimal:null,direction,unit:""};
 const optimal=base.target,rate=practice?100:rank<=3?80:rank<=7?90:95;
 let threshold=direction==="max"?Math.ceil(optimal*rate/100):Math.floor(optimal*100/rate);
 // Don't accept a shortcut that makes the actual puzzle meaningless.
 if(!practice){const d=p.d||{},sum=a=>a.reduce((x,y)=>x+y,0);
  if([2,9,12].includes(p.mode)&&Number.isFinite(d.n)&&optimal<d.n)threshold=Math.min(threshold,d.n-1);
  if(p.mode===1&&Number.isFinite(d.deadline))threshold=Math.min(threshold,d.deadline);
  if(p.mode===5&&d.jobs){const serial=sum(d.jobs.flat().map(x=>x[1]));if(optimal<serial)threshold=Math.min(threshold,serial-1);}
  if(p.mode===11&&d.costs){const all=sum(d.costs);if(optimal<all)threshold=Math.min(threshold,all-1);}
  if(p.mode===4&&d.costs&&d.values){const one=Math.max(0,...d.values.filter((_,i)=>d.costs[i]<=d.budget));if(one<optimal)threshold=Math.max(threshold,one+1);}
  if(p.mode===14&&d.jobs){const one=Math.max(0,...d.jobs.map(x=>x[2]));if(one<optimal)threshold=Math.max(threshold,one+1);}
  if(p.mode===13&&d.edges){const direct=Math.max(0,...d.edges.filter(([u,v])=>u===0&&v===d.n-1).map(x=>x[2]));if(direct<optimal)threshold=Math.max(threshold,direct+1);}
  if(p.mode===16&&d.edges){const widest=Array(d.n).fill(0);widest[0]=Infinity;for(let i=0;i<d.n;i++)for(const [u,v,w] of d.edges)if(u===i)widest[v]=Math.max(widest[v],Math.min(widest[u],w));if(widest[d.n-1]<optimal)threshold=Math.max(threshold,widest[d.n-1]+1);}
 }
 if(!practice&&Number(rank)===1){const tuned=introductoryTarget(p);if(Number.isFinite(tuned))threshold=direction==="max"?Math.min(optimal,Math.max(threshold,tuned)):Math.max(optimal,Math.min(threshold,tuned));}
 const [action,condition,metric,unit]=missions[p.mode-1];
 return {action,goal:condition+" / "+metric+" "+threshold+unit+(direction==="max"?"以上":"以下"),threshold,optimal,direction,unit};
}
export function deliveryStatus(contract,j){
 if(!j?.valid||!Number.isFinite(j.value))return {accepted:false,perfect:false,gap:null};
 if(contract.direction==="deduction")return {accepted:!!j.optimal,perfect:!!j.optimal,gap:null};
 if(!Number.isFinite(contract.threshold))return {accepted:false,perfect:false,gap:null};
 const gap=Math.max(0,contract.direction==="max"?contract.threshold-j.value:j.value-contract.threshold);
 return {accepted:gap===0,perfect:!!j.optimal,gap};
}
export const completionActions=["稟議を提出","配属を確定","勤務表を提出","購入を確定","製造計画を提出","訪問を完了","犯人を指名","配送を確定","会議室を予約","配属を確定","チームを確定","出荷する","工程を報告","受注を確定","接続を確定","流量を確定"];
export function completedStages(solved,accepted){
 const result=Object.create(null);
 for(const src of [accepted,solved])for(const [id,done] of Object.entries(src||{}))if(done===true)result[id]=true;
 return result;
}
