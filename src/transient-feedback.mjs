// One transient message at a time; stale callbacks can never hide newer actions.
export function transientFeedback(node,{schedule=setTimeout,cancel=clearTimeout,reduced=()=>false}={}){
 let timer=null,revision=0;
 return function show(message){
  const current=++revision;
  if(timer!==null){cancel(timer);timer=null;}
  try{node.getAnimations?.().forEach(x=>x.cancel());}catch{}
  node.textContent=message;node.hidden=!message;
  if(!message)return;
  if(!reduced())try{node.animate?.([{transform:"translateY(5px)",opacity:0},{transform:"translateY(0)",opacity:1},{opacity:1,offset:.8},{opacity:0}],{duration:1650,easing:"ease-out"});}catch{}
  timer=schedule(()=>{if(current===revision){node.hidden=true;timer=null;}},1650);
 };
}
