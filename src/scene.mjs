// Original vector props and direct token-to-target interaction.
function sceneArt(parent,kind,index=0){
 const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 64 64");svg.setAttribute("class","object-art");svg.setAttribute("aria-hidden","true");parent.append(svg);
 const palette=["#208e78","#497eb3","#c08a3d","#9a73ad","#d16959"],c=palette[index%palette.length];
 const draw=(tag,attrs)=>{let e=document.createElementNS(ns,tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);};
 const rect=(x,y,w,h,fill,rx=4)=>draw("rect",{x,y,width:w,height:h,rx,fill,stroke:"#243c4a","stroke-width":1.6});
 const circle=(cx,cy,r,fill)=>draw("circle",{cx,cy,r,fill,stroke:"#243c4a","stroke-width":1.5});
 const path=(d,fill)=>draw("path",{d,fill,stroke:"#243c4a","stroke-width":1.6,"stroke-linejoin":"round"});
 draw("ellipse",{cx:32,cy:56,rx:24,ry:5,fill:"#1e394220"});
 switch(kind){
 case "person":circle(32,20,12,["#f4c9a0","#e6b38a","#f7d5b6","#d6a27a"][index%4]);path("M20 20 Q17 4 32 5 Q47 5 44 20 L39 15 L25 15 Z", "#344753");path("M10 53 Q11 34 26 33 L38 33 Q53 34 54 53 Z",c);path("M26 34 L32 43 L38 34 Z","#fff");circle(28,21,1.2,"#243c4a");circle(36,21,1.2,"#243c4a");path(index%3===0?"M29 26 Q32 29 35 26":index%3===1?"M29 27 H35":"M29 28 Q32 25 35 28","none");break;
 case "box":path("M8 23 L32 10 L56 23 L56 48 L32 59 L8 48 Z","#d9a35c");path("M8 23 L32 35 L56 23 L32 10 Z","#f3cd8b");path("M32 35 L32 59 L56 48 L56 23 Z","#be8748");path("M21 17 L44 29 L44 39 L38 42 L38 32 L15 20 Z","#f6e5ba");break;
 case "truck":rect(4,17,38,31,c);path("M42 29 H51 L60 40 V48 H42 Z","#dbe7ed");rect(46,32,7,8,"#91c4dc",2);circle(15,49,6,"#405260");circle(49,49,6,"#405260");break;
 case "room":rect(7,9,50,45,"#e0e9e8");rect(15,17,34,26,c);rect(20,22,24,15,"#fff");rect(27,45,10,9,"#d4a270");break;
 case "machine":rect(7,17,50,36,"#c7d9dc");rect(13,23,38,22,c);circle(32,34,9,"#eaf5f1");circle(32,34,3,"#334d59");rect(13,9,14,9,"#f2c96c");break;
 case "document":rect(13,5,38,50,"#fff");rect(20,13,24,6,c,2);for(let i=0;i<3;i++)rect(20,25+i*7,22,2,"#a5b6be",1);circle(43,46,9,"#ed9b80");break;
 case "computer":rect(5,9,54,35,"#405c70");rect(10,14,44,25,"#a9dfd5");rect(26,44,12,7,"#627b89");rect(17,51,30,4,"#405c70");break;
 case "printer":rect(15,4,34,28,"#fff");rect(6,23,52,26,"#a7bcc9");rect(14,36,36,8,"#405c70");rect(18,42,28,15,"#fff");break;
 case "phone":rect(19,4,26,54,"#405c70",6);rect(23,10,18,38,"#aedfd4",3);circle(32,53,2,"#fff");break;
 case "server":for(let i=0;i<3;i++){rect(9,8+i*15,46,13,"#506e81");circle(17,14+i*15,2,"#8fe0ae");rect(27,12+i*15,20,4,"#a8bdc8",1);}break;
 default:rect(10,12,44,41,c);rect(17,20,30,7,"#fff");rect(17,34,22,5,"#fff");
 }
 return svg;
}
function placementScene(parent,config){
 const {items,destinations,answer,onPlace,allowed,title="配置先",style="people"}=config;
 const make=(tag,cls,text,par)=>{const x=document.createElement(tag);x.className=cls;if(text!=null)x.textContent=text;par.append(x);return x;};
 let selected=-1,drag=null,pointer=null,suppressClick=false;const root=make("div","placement-scene "+style,null,parent);
 const shelf=make("div","object-shelf",null,root),dock=make("div","destination-grid",null,root);
 const cards=[],targets=[];let caption=null;
 function pick(i){selected=selected===i?-1:i;refresh();}
 function place(j){if(selected<0||!allowed(selected,j))return;onPlace(selected,answer[selected]===j?-1:j);}
 function refresh(){if(caption)caption.textContent=selected<0?title:items[selected].label+" → 配置先を選ぶ";cards.forEach((b,i)=>{b.className="object-token"+(selected===i?" picked":"")+(answer[i]>=0?" assigned":"");b.setAttribute("aria-pressed",String(selected===i));});targets.forEach((b,j)=>{b.className="destination"+(selected>=0?(allowed(selected,j)?" available":" blocked"):"");b.setAttribute("aria-disabled",String(selected<0||!allowed(selected,j)));const info=b.querySelector(".target-detail");if(info)info.textContent=selected>=0&&config.detail?config.detail(selected,j):"";});}
 items.forEach((item,i)=>{let b=make("button","object-token",null,shelf);b.type="button";b.setAttribute("aria-label",item.label);b.dataset.item=String(i);sceneArt(b,item.kind||"person",i);make("strong","object-label",item.label,b);if(item.sub)make("span","object-sub",item.sub,b);if(answer[i]>=0)make("span","assigned-tag","→ "+destinations[answer[i]].label,b);b.onclick=()=>{if(!suppressClick)pick(i);suppressClick=false;};cards.push(b);
 // Touch and pen dragging with pointer capture. Taps still use the accessible click path.
 b.onpointerdown=e=>{suppressClick=false;if(e.pointerType==="mouse"||e.isPrimary===false)return;pointer={id:e.pointerId,i,x:e.clientX,y:e.clientY,moved:false,ghost:null};b.setPointerCapture?.(e.pointerId);};
 b.onpointermove=e=>{if(!pointer||pointer.id!==e.pointerId)return;let q=pointer;if(!q.moved&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<9)return;if(!q.moved){q.moved=true;selected=i;refresh();q.ghost=b.cloneNode(true);q.ghost.className="object-token drag-ghost";q.ghost.setAttribute("aria-hidden","true");root.append(q.ghost);}q.ghost.style.left=e.clientX+"px";q.ghost.style.top=e.clientY+"px";let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-destination]");targets.forEach(t=>t.classList.toggle("hover-target",t===dest&&allowed(i,Number(t.dataset.destination))));};
 function finish(e,cancel=false){if(!pointer||pointer.id!==e.pointerId)return;let q=pointer;pointer=null;if(q.moved){suppressClick=true;q.ghost?.remove();targets.forEach(t=>t.classList.remove("hover-target"));if(!cancel){let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-destination]");if(dest&&targets.includes(dest)&&allowed(i,Number(dest.dataset.destination)))place(Number(dest.dataset.destination));}selected=-1;refresh();}try{b.releasePointerCapture?.(e.pointerId);}catch{}}
 b.onpointerup=e=>finish(e);b.onpointercancel=e=>finish(e,true);b.onlostpointercapture=e=>finish(e,true);
 b.draggable=true;b.ondragstart=e=>{drag=i;selected=i;refresh();e.dataTransfer?.setData("text/plain",String(i));};b.ondragend=()=>{drag=null;selected=-1;refresh();};
 });
 caption=make("div","place-caption",title,root);caption.setAttribute("role","status");root.append(dock);
 destinations.forEach((dest,j)=>{let b=make("button","destination",null,dock);b.type="button";b.dataset.destination=String(j);b.setAttribute("aria-label",dest.label);sceneArt(b,dest.kind||"room",j);make("strong","destination-label",dest.label,b);if(dest.sub)make("span","object-sub",dest.sub,b);if(Number.isFinite(dest.fill)){let track=make("div","load-meter",null,b),fill=make("div","load-fill",null,track);fill.style.width=Math.min(100,dest.fill*100)+"%";}make("span","target-detail","",b);let chips=make("div","occupants",null,b);answer.forEach((v,i)=>{if(v===j)make("span","occupant",items[i].short||items[i].label,chips);});b.onclick=()=>place(j);b.ondragover=e=>{if(drag!==null&&allowed(drag,j))e.preventDefault();};b.ondrop=e=>{e.preventDefault();if(drag!==null){selected=drag;place(j);drag=null;}};targets.push(b);});
 refresh();
}
export {sceneArt,placementScene};
