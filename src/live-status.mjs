import {engine as E} from './engine.mjs';
import {explainSubmission} from './feedback.mjs';
export function liveStatus(p,a){
 const d=p.d,m=p.mode,assigned=a.filter(v=>v>=0).length;
 if(m===7)return {kind:"neutral",text:a.length?"指名済み":"容疑者を選ぶ"};
 if([2,9,10,12].includes(m)&&assigned<d.n)return {kind:"pending",text:(d.n-assigned)+"件 未配置"};
 if(m===3&&assigned<d.days*2)return {kind:"pending",text:(d.days*2-assigned)+"枠 空き"};
 if(m===5&&a.length<d.n*d.k)return {kind:"pending",text:(d.n*d.k-a.length)+"工程 残り"};
 if(m===6&&a.length<d.n-1)return {kind:"pending",text:(d.n-1-a.length)+"拠点 未訪問"};
 if(m===13&&a.at(-1)!==d.n-1)return {kind:"pending",text:"最終工程へ"};
 if(m===15&&a.length<d.n-1)return {kind:"pending",text:"あと "+(d.n-1-a.length)+"回線"};
 if(m===8){const need=d.demand.reduce((x,y)=>x+y,0),sent=a.reduce((x,y)=>x+y,0);if(sent<need)return {kind:"pending",text:"あと "+(need-sent)+"個"};}
 if(m===1){let pos=0;for(const v of a)if(v>=0)pos=v;if(pos!==d.n-1)return {kind:"pending",text:"社長の席を目指す"};}
 if(!a.length||m===16&&a.every(v=>v===0)||m===8&&a.every(v=>v===0))return {kind:"neutral",text:"まず操作しよう"};
 return E.evaluate(p,a)===null?{kind:"pending",text:explainSubmission(p,a)}:{kind:"ready",text:"条件OK · 判定可能"};
}
