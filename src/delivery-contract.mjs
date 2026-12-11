import {missions,missionObjective} from './mission-objective.mjs';
// Actual customer acceptance and mathematical optimum are independent. Never disclose arrangement.
export function deliveryContract(p,s,rank,practice=false){
 const base=missionObjective(p,s,true),direction=missions[p.mode-1][4];
 if(base.target===null)return {...base,threshold:null,optimal:null,direction,unit:""};
 const optimal=base.target,rate=practice?100:rank<=3?80:rank<=7?90:95;
 const threshold=direction==="max"?Math.ceil(optimal*rate/100):Math.floor(optimal*100/rate);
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
export function completedStages(solved,accepted){
 const result=Object.create(null);
 for(const src of [accepted,solved])for(const [id,done] of Object.entries(src||{}))if(done===true)result[id]=true;
 return result;
}
