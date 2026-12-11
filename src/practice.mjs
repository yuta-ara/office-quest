// A separate practice seed never changes the player's campaign or records.
import {engine as E} from './engine.mjs';
import {residualMoves,pathCapacity} from './flow-path.mjs';
const A=i=>String.fromCharCode(65+i),R=n=>Array.from({length:n},(_,i)=>i);
export function practicePuzzle(mode,bank){
 const excluded=new Set(Object.values(bank?.modes?.[mode]||{}).flatMap(tier=>tier.map(v=>Array.isArray(v)?v[1]:v)));
 for(let i=0;i<512;i++){const seed=(0xffffffff-mode*1024-i)>>>0;if(excluded.has(seed))continue;const p=E.generate(mode,1,seed),s=E.solve(p,250000);if(s.status==="optimal")return {p,s};}
 return null;
}
export function practiceStep(p,a,s){
 if(E.judge(p,a,s).optimal)return {text:"判定して練習完了",selector:"#submit",outside:true};
 const d=p.d,m=p.mode,target=s.answer;
 if([2,9,10,12].includes(m)){let wrong=a.findIndex((v,j)=>v>=0&&v!==target[j]);let i=wrong>=0?wrong:target.findIndex((v,j)=>v!==a[j]);if(i<0)return null;let j=wrong>=0?a[i]:target[i];return {text:wrong>=0?A(i)+" の配置を解除":A(i)+" → "+A(j)+" に配置",selector:'[data-item="'+i+'"]',destination:'[data-destination="'+j+'"]'};}
 if(m===3){let wrong=a.findIndex((v,j)=>v>=0&&v!==target[j]);let i=wrong>=0?wrong:target.findIndex((v,j)=>v!==a[j]);if(i<0)return null;let person=wrong>=0?a[i]:target[i];return {text:wrong>=0?"社員 "+A(person)+" の勤務解除":"社員 "+A(person)+" → "+(Math.floor(i/2)+1)+"日目",selector:'[data-employee="'+person+'"]',destination:'[data-slot="'+i+'"]'};}
 if(m===7){let i=target[0];return {text:"証言を確認 → 社員 "+A(i),selector:'button.tile[aria-label^="社員 '+A(i)+'"]'};}if([4,11,14,15].includes(m)){let i=a.find(v=>!target.includes(v));let removing=i!==undefined;if(!removing)i=target.find(v=>!a.includes(v));if(i===undefined)return null;let prefix=m===4?"備品 "+A(i)+" ":m===7||m===11?"社員 "+A(i):m===14?"案件 "+A(i):A(d.edges[i][0])+" ↔ "+A(d.edges[i][1]);return {text:(removing?"外す：":"選ぶ：")+prefix.trim(),selector:m===14?'[data-contract="'+i+'"]':'button.tile[aria-label^="'+prefix+'"]'};}
 if([1,5,6,13].includes(m)){if(a.some((v,i)=>v!==target[i]))return {text:"戻すボタンで修正",selector:"#undo",outside:true};let i=target[a.length];if(i===undefined)return null;let prefix=m===1?(i===-1?"待機":A(i)+"へ"):m===5?"製品 "+A(i):m===6?"訪問先 "+A(i):A(i)+" ";return {text:prefix.trim()+" を選ぶ",selector:'button.tile[aria-label^="'+prefix+'"]'};}
 if(m===8){let i=target.findIndex((v,j)=>a[j]>v);if(i>=0)return {text:"数量を戻して調整",selector:".board-extra summary"};i=target.findIndex((v,j)=>a[j]<v);if(i<0)return null;let u=Math.floor(i/d.k),v=i%d.k;return {text:A(u)+" から "+A(v)+" へ配送",selector:'[data-source="'+u+'"]',destination:'[data-ship-dest="'+v+'"]'};}
 if(m===16){let balance=R(d.n).map(()=>0);d.edges.forEach(([u,v],i)=>{balance[u]-=a[i];balance[v]+=a[i];});if(balance.slice(1,-1).some(Boolean))return {text:"やり直して経路を接続",selector:"#reset",outside:true};let queue=[[0]],path=null,seen=new Set([0]);while(queue.length){let q=queue.shift();if(q.at(-1)===d.n-1){path=q;break;}for(let x of residualMoves(d.edges,a,q.at(-1)))if(!seen.has(x.to)){seen.add(x.to);queue.push([...q,x.to]);}}if(path)return {text:path.map(A).join(" → ")+" へ流す",path,capacity:pathCapacity(d.edges,a,path),selector:".flow-actions button"};return {text:"流量を個別調整",selector:".board-extra summary"};}
 return null;
}
export function paintPractice(root,p,a,s,view={}){let step=practiceStep(p,a,s);if(p.mode===7&&!E.judge(p,a,s).optimal&&view.notes){const suspect=s.answer[0],i=p.d.statements.findIndex((z,j)=>(view.notes[j]||0)!==(z.set.includes(suspect)!==z.neg?1:2));if(i>=0){const z=p.d.statements[i],truth=z.set.includes(suspect)!==z.neg;step={text:"証言 "+(i+1)+" を "+(truth?"真":"偽")+" にする",selector:".testimony:nth-child("+(i+1)+")"};}}if(!step)return null;if(p.mode===16&&step.path&&root.querySelector(".practice-target"))return step;for(let x of root.querySelectorAll(".practice-target"))x.classList.remove("practice-target");let target=step.outside?document.querySelector(step.selector):root.querySelector(step.selector);target?.classList.add("practice-target");if(step.destination)root.querySelector(step.destination)?.classList.add("practice-target");return step;}
