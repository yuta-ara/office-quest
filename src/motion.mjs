// Render-only feedback; state commits immediately, animation never intercepts input.
export function moveDescriptor(mode,old,next,p){
 const i=next.findIndex((v,j)=>v!==old[j]),v=next[i];
 if(i<0)return null;
 if([2,9,10,12].includes(mode)&&v>=0)return {from:'[data-item="'+i+'"]',to:'[data-destination="'+v+'"]'};
 if(mode===3&&v>=0)return {from:'[data-employee="'+v+'"]',to:'[data-slot="'+i+'"]'};
 if(mode===4&&next.length>old.length)return {from:'[data-shop-item="'+v+'"]',to:"[data-shop-basket]"};if(mode===11&&next.length>old.length)return {from:'[data-staff-item="'+v+'"]',to:"[data-staff-team]"};if(mode===15&&next.length>old.length){const [u,w]=p.d.edges[v];return {from:'[data-map-node="'+u+'"]',to:'[data-map-node="'+w+'"]',map:true};}if(mode===5&&next.length===old.length+1){let op=p.d.jobs[v]?.[old.filter(x=>x===v).length];if(op)return {from:'[data-factory-product="'+v+'"]',to:'[data-factory-machine="'+op[0]+'"]'};}if(mode===8&&v>old[i])return {from:'[data-source="'+Math.floor(i/p.d.k)+'"]',to:'[data-ship-dest="'+(i%p.d.k)+'"]'};
 if([1,6,13].includes(mode)&&next.length===old.length+1&&v>=0){const prev=old.filter(x=>x>=0).at(-1)??0;return {from:'[data-map-node="'+prev+'"]',to:'[data-map-node="'+v+'"]',map:true};}
 return null;
}
export function captureMove(root,p,old,next){
 try{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return null;const desc=moveDescriptor(p.mode,old,next,p);if(!desc)return null;const from=root.querySelector(desc.from),to=root.querySelector(desc.to);if(!from||!to)return null;const box=from.getBoundingClientRect(),end=to.getBoundingClientRect(),clip=root.closest(".play-scroll")?.getBoundingClientRect();if(clip&&[box,end].some(r=>r.top<clip.top||r.bottom>clip.bottom))return null;if(box.width<1||end.width<1)return null;return {desc,box,art:from.querySelector("svg")?.cloneNode(true)||null};}catch{return null;}
}
export function animateMove(root,capture){
 if(!capture)return;try{let {desc,box,art}=capture,to=root.querySelector(desc.to);if(!to)return;let end=to.getBoundingClientRect(),size=Math.min(44,box.width,box.height),ghost=document.createElement("div");if(size<12)return;ghost.className="move-ghost";ghost.setAttribute("aria-hidden","true");ghost.style.width=ghost.style.height=size+"px";ghost.style.left=box.left+box.width/2-size/2+"px";ghost.style.top=box.top+box.height/2-size/2+"px";if(art)ghost.append(art);else ghost.textContent="●";document.body.append(ghost);const dx=end.left+end.width/2-(box.left+box.width/2),dy=end.top+end.height/2-(box.top+box.height/2);let anim=ghost.animate([{transform:"translate(0,0) scale(.95)",opacity:.95},{transform:"translate("+dx*.55+"px,"+(dy*.55-14)+"px) scale(1.12)",opacity:1},{transform:"translate("+dx+"px,"+dy+"px) scale(.65)",opacity:0}],{duration:280,easing:"ease-out"});anim.finished.then(()=>ghost.remove(),()=>ghost.remove());to.animate?.([{filter:"brightness(1.15)"},{filter:"brightness(1)"}],{duration:300});}catch{}
}
