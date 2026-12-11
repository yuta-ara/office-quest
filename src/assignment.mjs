// One-to-one staffing: direct swaps are legal if both assignments are allowed.
// If the moving employee was unassigned, do not silently displace an existing worker.
export function assignmentMove(weights,answer,i,j){
 if(!Number.isInteger(i)||!Number.isInteger(j)||!weights[i]||j<0||j>=weights[i].length)return null;
 const current=answer[i],occupant=answer.findIndex((v,t)=>v===j&&t!==i),next=answer.slice();
 if(current===j){next[i]=-1;return next;}if(weights[i][j]<0)return null;
 if(occupant>=0){if(current<0||weights[occupant][current]<0)return null;next[occupant]=current;}next[i]=j;return next;
}
export function assignmentPreview(weights,answer,i,j){
 if(answer[i]===j)return "配置解除";
 if(weights[i][j]<0)return "配属不可";
 const occupant=answer.findIndex((v,t)=>v===j&&t!==i),next=assignmentMove(weights,answer,i,j);
 if(!next)return occupant>=0?"空き業務を先に確保":"配属不可";
 const score=a=>a.reduce((sum,v,k)=>sum+(v<0?0:weights[k][v]),0),delta=score(next)-score(answer);
 const change=(delta>=0?"+":"")+delta+"点";
 return occupant>=0?"入替 "+change:weights[i][j]+"点 / 差 "+change;
}
