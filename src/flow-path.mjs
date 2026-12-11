export function residualMoves(edges,answer,node){
 return edges.flatMap(([u,v,cap],i)=>u===node&&answer[i]<cap?[{to:v,edge:i,sign:1,room:cap-answer[i]}]:v===node&&answer[i]>0?[{to:u,edge:i,sign:-1,room:answer[i]}]:[]);
}
export function augmentPath(edges,answer,path,amount){
 if(!Array.isArray(path)||path.length<2||new Set(path).size!==path.length||!Number.isInteger(amount)||amount<1)return null;
 const next=answer.slice();
 for(let j=1;j<path.length;j++){const move=residualMoves(edges,next,path[j-1]).find(x=>x.to===path[j]);if(!move||amount>move.room)return null;next[move.edge]+=amount*move.sign;}
 return next;
}
export function pathCapacity(edges,answer,path){
 if(!Array.isArray(path)||path.length<2||new Set(path).size!==path.length)return 0;
 let cap=Infinity;for(let j=1;j<path.length;j++){const m=residualMoves(edges,answer,path[j-1]).find(x=>x.to===path[j]);if(!m)return 0;cap=Math.min(cap,m.room);}return cap;
}
