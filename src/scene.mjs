// Original vector props and direct token-to-target interaction.
import {roomSlots} from "./room-slots.mjs";
function sceneArt(parent,kind,index=0){
 const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 64 64");svg.setAttribute("class","object-art");svg.setAttribute("aria-hidden","true");parent.append(svg);
 const palette=["#208e78","#497eb3","#c08a3d","#9a73ad","#d16959"],c=palette[index%palette.length];
 const draw=(tag,attrs)=>{let e=document.createElementNS(ns,tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);};
 const rect=(x,y,w,h,fill,rx=4)=>draw("rect",{x,y,width:w,height:h,rx,fill,stroke:"#243c4a","stroke-width":1.6});
 const circle=(cx,cy,r,fill)=>draw("circle",{cx,cy,r,fill,stroke:"#243c4a","stroke-width":1.5});
 const path=(d,fill)=>draw("path",{d,fill,stroke:"#243c4a","stroke-width":1.6,"stroke-linejoin":"round"});
 draw("ellipse",{cx:32,cy:56,rx:24,ry:5,fill:"#1e394220"});
 switch(kind){

 case "company":{
  path("M5 46 L29 59 L60 42 L36 29 Z","#91c3ad");
  path("M12 18 L33 7 L52 18 L52 43 L33 54 L12 43 Z","#d6e8dc");
  path("M12 18 L33 29 L52 18 L33 7 Z","#f5fff7");
  path("M33 29 V54 L52 43 V18 Z","#6ea68c");
  for(let y=26;y<42;y+=8){path("M16 "+y+" l5 3 v5 l-5 -3 Z","#5e96a8");path("M24 "+(y+4)+" l5 3 v5 l-5 -3 Z","#5e96a8");}
  for(let y=28;y<43;y+=8){path("M38 "+y+" l5 -3 v5 l-5 3 Z","#e5f7e9");path("M45 "+(y-4)+" l4 -2 v5 l-4 2 Z","#e5f7e9");}
  circle(53,10,8,"#f0c77e");path("M49 10 l3 3 l5 -6","none");
  path("M8 49 L14 46 L20 50 L14 53 Z","#f6c96e");break;}
 case "stamp":rect(11,11,37,45,"#f7f2df");for(let i=0;i<3;i++)rect(17,17+i*7,22,2,"#b2bdba",1);circle(40,43,10,"#eaa899");path("M35 43 l3 3 6 -6","none");rect(43,7,12,19,"#aa704d");rect(39,24,20,8,"#cb8b64");break;
 case "team":for(let i=0;i<3;i++){circle(16+i*16,20+i%2*6,7,"#f0c9a7");path("M"+(6+i*16)+" 48 q1 -16 10 -16 q9 0 10 16 Z",["#83b9ce","#d7a576","#8eb79a"][i]);}path("M8 54 H56","none");break;
 case "calendar":rect(7,13,50,44,"#fff");rect(7,13,50,13,c);rect(15,8,5,13,"#536779");rect(44,8,5,13,"#536779");for(let i=0;i<12;i++)rect(13+i%4*10,30+Math.floor(i/4)*8,7,5,i===5?"#229b78":"#dce6e7",1);break;
 case "calculator":rect(7,7,32,48,"#426678");rect(12,12,22,11,"#b6e2c8");for(let i=0;i<9;i++)rect(12+i%3*7,28+Math.floor(i/3)*7,5,5,"#e0ebe8",1);circle(45,44,12,"#f0c76d");path("M40 44 H50 M40 40 L45 44 L50 40 M45 44 V51","none");break;
 case "route":path("M7 16 L22 9 L41 17 L57 10 L57 47 L41 54 L22 46 L7 53 Z","#dcebdc");path("M22 9 V46 M41 17 V54","none");path("M13 41 Q24 20 35 35 T51 22","none");circle(13,41,4,"#458ca3");circle(51,22,6,"#e6a564");break;
 case "clue":rect(12,6,35,48,"#eee5d4");for(let i=0;i<3;i++)rect(18,13+i*8,22,3,"#a4b1bc",1);circle(39,36,15,"#d5f2ee");circle(39,36,10,"#f7ffff");path("M48 47 L58 57 L62 53 L51 42 Z","#527885");break;
 case "warehouse":path("M5 26 L32 8 L59 26 V54 H5 Z","#bcccd5");rect(12,30,40,24,"#586e7e");for(let i=0;i<3;i++)rect(15+i*12,40,10,12,["#dca76a","#f1c98e","#c59258"][i],1);rect(24,31,11,8,"#eec68a",1);break;
 case "meeting":path("M8 34 L32 20 L56 34 L32 48 Z","#b27e55");for(let i=0;i<4;i++){let x=[13,50,13,50][i],y=[14,14,46,46][i];circle(x,y,6,"#e7bd9b");rect(x-6,y+6,12,9,i%2?c:"#83a9b8",2);}path("M27 26 L38 31 L31 37 L20 31 Z","#fff");break;
 case "assignment":rect(8,7,48,48,"#eaf1f2");for(let i=0;i<3;i++){circle(18,18+13*i,5,["#f1be92","#caa278","#e4c1ab"][i]);rect(36,14+i*13,13,8,["#99c1a8","#8aafcf","#d6b17f"][i],2);path("M24 "+(18+13*i)+" H34 l-3 -3 m3 3 l-3 3","none");}break;
 case "skills":path("M32 5 L55 17 V40 L32 58 L9 40 V17 Z","#dfece6");for(let i=0;i<3;i++){circle(20+i*12,29+(i%2)*9,8,["#e0bb75","#86b8c8","#8bbfa5"][i]);path("M"+(16+i*12)+" "+(29+(i%2)*9)+" l3 3 l5 -6","none");}break;
 case "critical":{const pts=[[10,30],[27,12],[27,48],[49,30]];path("M10 30 L27 12 L49 30 M10 30 L27 48 L49 30","none");pts.forEach(([x,y],i)=>circle(x,y,7,i===1?"#dce7e2":"#e4b669"));break;}
 case "contract":rect(10,5,37,51,"#fff");rect(17,13,24,4,c,1);for(let i=0;i<3;i++)rect(17,23+i*6,21,2,"#b6c0c5",1);path("M20 44 q4 -7 7 0 t8 -1","none");path("M39 39 L54 13 L59 16 L44 42 L37 45 Z","#eac16a");break;
 case "network":{const pts=[[32,10],[10,29],[54,29],[19,49],[45,49]];path("M32 10 L10 29 L19 49 L45 49 L54 29 Z M10 29 H54 M32 10 L19 49","none");pts.forEach(([x,y],i)=>{rect(x-6,y-7,12,14,i===0?"#e9c379":"#a7cdbf",2);circle(x,y-2,1.5,"#466e65");});break;}
 case "flow":path("M6 16 H26 V25 H42 V13 H57 V50 H42 V39 H26 V48 H6 Z","#abc7d1");path("M10 32 H49 L44 27 M49 32 L44 37","none");circle(20,32,6,"#e6b872");circle(42,32,6,"#78bfa8");break;
 case "person":{let skin=["#f4c9a0","#e6b38a","#f7d5b6","#d6a27a"][index%4],hair=["#344753","#4e4039","#6d6255","#263e43"][index%4];circle(20,22,3,skin);circle(44,22,3,skin);circle(32,20,12,skin);path(["M20 20 Q17 4 32 5 Q47 5 44 20 L39 15 L25 15 Z","M19 18 Q17 6 30 5 L44 8 L47 19 L35 14 L24 19 Z","M20 18 Q18 7 31 5 Q45 5 45 19 L40 17 L32 11 L24 18 Z","M20 19 Q14 3 31 4 Q49 3 44 19 L39 12 L28 16 Z"][index%4],hair);path("M10 53 Q11 34 26 33 L38 33 Q53 34 54 53 Z",c);path("M26 34 L32 43 L38 34 Z","#fff");path("M30 39 L34 39 L35 48 L32 52 L29 48 Z","#435968");circle(28,21,1.2,"#243c4a");circle(36,21,1.2,"#243c4a");if(index%4===1){path("M24 17 H31 V24 H24 Z M33 17 H40 V24 H33 Z M31 20 H33","none");}path(index%3===0?"M29 26 Q32 29 35 26":index%3===1?"M29 27 H35":"M29 28 Q32 25 35 28","none");rect(42,40,6,8,"#e6ece4",1);break;}
 case "box":path("M8 23 L32 10 L56 23 L56 48 L32 59 L8 48 Z","#d9a35c");path("M8 23 L32 35 L56 23 L32 10 Z","#f3cd8b");path("M32 35 L32 59 L56 48 L56 23 Z","#be8748");path("M21 17 L44 29 L44 39 L38 42 L38 32 L15 20 Z","#f6e5ba");break;
 case "truck":rect(4,17,38,31,c);path("M42 29 H51 L60 40 V48 H42 Z","#dbe7ed");rect(46,32,7,8,"#91c4dc",2);circle(15,49,6,"#405260");circle(49,49,6,"#405260");break;
 case "room":path("M5 36 L32 20 L59 36 L32 54 Z","#d9e5d9");path("M5 36 V17 L32 3 V20 Z","#c2d8cc");path("M32 3 L59 17 V36 L32 20 Z","#e1ede7");path("M18 31 L32 23 L46 31 L32 40 Z","#b98b5c");path("M18 31 V38 L32 46 V40 Z","#95704e");path("M32 40 V46 L46 38 V31 Z","#805e42");path("M22 22 L32 17 L43 23 L33 29 Z","#e8f5f1");rect(9,21,6,9,c,1);rect(50,21,6,9,c,1);break;
 case "machine":rect(5,16,54,37,"#b6cdd2");rect(10,22,35,23,c);circle(27,33,9,"#eaf5f1");circle(27,33,3,"#334d59");rect(48,22,7,20,"#466578",2);circle(51.5,26,1.4,"#9ce6ae");circle(51.5,32,1.4,"#e3bc64");rect(11,7,17,9,"#f2c96c");rect(8,49,48,7,"#5c7684",2);for(let i=0;i<4;i++)circle(14+i*12,52,2,"#dce5e5");break;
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
 const shelf=make("div","object-shelf",null,root),dock=make("div","destination-grid",null,root);shelf.setAttribute("aria-label","操作する対象");dock.setAttribute("aria-label","配置先");
 const cards=[],targets=[];let caption=null;
 const meetings=style==="meeting"?items.map(item=>item.time):null;
 function paintRoom(b,j){const track=b.querySelector(".room-time-strip");if(!track||!meetings)return;track.replaceChildren();const layout=roomSlots(meetings,answer,j,selected);const colors=["#238a70","#527cb0","#ae793a","#8c64a6","#b85a54"];for(const slot of layout.occupied){const mark=make("span","room-time-mark",null,track);mark.style.left=slot.left+"%";mark.style.width=slot.width+"%";mark.style.background=colors[slot.index%colors.length];}if(layout.preview){const ghost=make("span","room-time-preview"+(allowed(selected,j)?"":" blocked"),null,track);ghost.style.left=layout.preview.left+"%";ghost.style.width=layout.preview.width+"%";}track.setAttribute("aria-hidden","true");}

 function pick(i){selected=selected===i?-1:i;refresh();}
 function place(j){if(selected<0)return;if(!allowed(selected,j)){const info=targets[j]?.querySelector(".target-detail");caption.textContent=info?.textContent||"ここには配置できません";return;}onPlace(selected,answer[selected]===j?-1:j);}
 function refresh(){if(caption)caption.textContent=selected<0?title+"（タップ / ドラッグ）":items[selected].label+" → 配置先を選ぶ";cards.forEach((b,i)=>{b.className="object-token"+(selected===i?" picked":"")+(answer[i]>=0?" assigned":"");b.setAttribute("aria-pressed",String(selected===i));});targets.forEach((b,j)=>{b.className="destination"+(selected>=0?(allowed(selected,j)?" available":" blocked"):"")+(answer.includes(j)?" occupied":"");b.setAttribute("aria-disabled",String(selected<0||!allowed(selected,j)));const info=b.querySelector(".target-detail");if(info)info.textContent=selected>=0?(config.detail?config.detail(selected,j):allowed(selected,j)?"配置OK":"配置不可"):"";paintRoom(b,j);});}
 items.forEach((item,i)=>{let b=make("button","object-token",null,shelf);b.type="button";b.setAttribute("aria-label",item.label);b.dataset.item=String(i);sceneArt(b,item.kind||"person",i);make("strong","object-label",item.label,b);if(item.sub)make("span","object-sub",item.sub,b);if(answer[i]>=0)make("span","assigned-tag","→ "+destinations[answer[i]].label,b);b.onclick=()=>{if(!suppressClick)pick(i);suppressClick=false;};cards.push(b);
 // Touch and pen dragging with pointer capture. Taps still use the accessible click path.
 b.onpointerdown=e=>{suppressClick=false;if(e.pointerType==="mouse"||e.isPrimary===false)return;pointer={id:e.pointerId,i,x:e.clientX,y:e.clientY,moved:false,ghost:null};try{b.setPointerCapture?.(e.pointerId);}catch{}};
 b.onpointermove=e=>{if(!pointer||pointer.id!==e.pointerId)return;let q=pointer;if(!q.moved&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<9)return;if(!q.moved){q.moved=true;selected=i;refresh();q.ghost=b.cloneNode(true);q.ghost.className="object-token drag-ghost";q.ghost.setAttribute("aria-hidden","true");root.append(q.ghost);}q.ghost.style.left=e.clientX+"px";q.ghost.style.top=e.clientY+"px";let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-destination]");targets.forEach(t=>t.classList.toggle("hover-target",t===dest&&allowed(i,Number(t.dataset.destination))));};
 function finish(e,cancel=false){if(!pointer||pointer.id!==e.pointerId)return;let q=pointer;pointer=null;if(q.moved){suppressClick=true;q.ghost?.remove();targets.forEach(t=>t.classList.remove("hover-target"));if(!cancel){let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-destination]");if(dest&&targets.includes(dest)){let j=Number(dest.dataset.destination);if(allowed(i,j)){place(j);}else{const message=config.detail?.(i,j)||"配置不可";selected=-1;refresh();caption.textContent=message;try{b.releasePointerCapture?.(e.pointerId);}catch{}return;}}}selected=-1;refresh();}try{b.releasePointerCapture?.(e.pointerId);}catch{}}
 b.onpointerup=e=>finish(e);b.onpointercancel=e=>finish(e,true);b.onlostpointercapture=e=>finish(e,true);
 b.draggable=true;b.ondragstart=e=>{drag=i;selected=i;refresh();e.dataTransfer?.setData("text/plain",String(i));};b.ondragend=()=>{drag=null;selected=-1;refresh();};
 });
 caption=make("div","place-caption",title,root);caption.setAttribute("role","status");root.append(dock);
 destinations.forEach((dest,j)=>{let b=make("button","destination",null,dock);b.type="button";b.dataset.destination=String(j);b.setAttribute("aria-label",dest.label);sceneArt(b,dest.kind||"room",j);make("strong","destination-label",dest.label,b);if(dest.sub)make("span","object-sub",dest.sub,b);if(meetings)make("span","room-time-strip",null,b);if(Number.isFinite(dest.fill)){let track=make("div","load-meter segmented-meter",null,b);answer.forEach((v,i)=>{if(v===j){let seg=make("span","load-segment",items[i].short||"",track);seg.style.width=(items[i].size/dest.capacity*100)+"%";seg.style.background=["#14866b","#567eae","#b67835","#9172ae","#bb5e57"][i%5];}});}make("span","target-detail","",b);let chips=make("div","occupants",null,b);answer.forEach((v,i)=>{if(v===j){let chip=make("span","occupant",null,chips);sceneArt(chip,items[i].kind||"person",i);make("span","occupant-label",items[i].short||items[i].label,chip);}});b.onclick=()=>place(j);b.ondragover=e=>{if(drag!==null&&allowed(drag,j))e.preventDefault();};b.ondrop=e=>{e.preventDefault();if(drag!==null){selected=drag;place(j);drag=null;}};targets.push(b);});
 refresh();
}

// An employee is reusable: the player assigns actual people to day slots.
function shiftScene(parent,{employees,days,answer,availability,allowed,cost,reason,onPlace}){
 const make=(tag,cls,text,par)=>{const x=document.createElement(tag);x.className=cls;if(text!=null)x.textContent=text;par.append(x);return x;};
 const root=make("div","shift-scene",null,parent),shelf=make("div","shift-people",null,root);
 const caption=make("div","place-caption","社員を選んで勤務枠へ",root),calendar=make("div","shift-calendar",null,root);
 caption.setAttribute("role","status");
 let selected=-1,pointer=null,drag=-1,suppress=false;const people=[],slots=[];
 const A=i=>String.fromCharCode(65+i);
 function refresh(){caption.textContent=selected<0?"社員を選んで勤務枠へ":"社員 "+A(selected)+" → 空き勤務枠";people.forEach((b,j)=>{b.className="object-token"+(selected===j?" picked":"");b.setAttribute("aria-pressed",String(selected===j));});slots.forEach((b,i)=>{b.className="shift-slot"+(answer[i]>=0?" filled":"")+(selected>=0?(allowed(i,selected)?" available":" blocked"):"");b.setAttribute("aria-disabled",String(selected<0||!allowed(i,selected)));const note=b.querySelector(".shift-cost");if(note)note.textContent=selected<0?(answer[i]>=0?cost(i,answer[i])+"費用":"空き"):allowed(i,selected)?(answer[i]===selected?"勤務解除":cost(i,selected)+"費用"):(reason?.(i,selected)||"不可");});}
 function place(i){if(selected<0)return;if(allowed(i,selected))onPlace(i,answer[i]===selected?-1:selected);else caption.textContent=reason?.(i,selected)||"この勤務枠は配置不可";}
 employees.forEach((_,j)=>{let b=make("button","object-token",null,shelf);b.type="button";b.dataset.employee=String(j);b.setAttribute("aria-label","社員 "+A(j));sceneArt(b,"person",j);make("strong","object-label","社員 "+A(j),b);make("span","object-sub",answer.filter(v=>v===j).length+"枠",b);if(availability){const strip=make("span","shift-availability",null,b);strip.setAttribute("aria-label","勤務可能日 "+availability.flatMap((day,i)=>day[j]?[i+1]:[]).join("・"));availability.forEach((day,i)=>{const mark=make("i",day[j]?"open":"closed",day[j]?String(i+1):"×",strip);mark.setAttribute("aria-hidden","true");});}people.push(b);
 b.onclick=()=>{if(!suppress){selected=selected===j?-1:j;refresh();}suppress=false;};
 b.onpointerdown=e=>{suppress=false;if(e.pointerType==="mouse"||e.isPrimary===false)return;pointer={id:e.pointerId,j,x:e.clientX,y:e.clientY,moved:false,ghost:null};try{b.setPointerCapture(e.pointerId);}catch{}};
 b.onpointermove=e=>{if(!pointer||pointer.id!==e.pointerId)return;if(!pointer.moved&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)<9)return;if(!pointer.moved){pointer.moved=true;selected=j;refresh();pointer.ghost=b.cloneNode(true);pointer.ghost.className="object-token drag-ghost";pointer.ghost.setAttribute("aria-hidden","true");root.append(pointer.ghost);}pointer.ghost.style.left=e.clientX+"px";pointer.ghost.style.top=e.clientY+"px";const target=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-slot]");slots.forEach((t,i)=>t.classList.toggle("hover-target",t===target&&allowed(i,j)));};
 function finish(e,cancel=false){if(!pointer||pointer.id!==e.pointerId)return;const q=pointer;pointer=null;if(q.moved){suppress=true;q.ghost?.remove();slots.forEach(t=>t.classList.remove("hover-target"));if(!cancel){const target=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-slot]");if(target&&slots.includes(target)){let i=Number(target.dataset.slot);if(allowed(i,j)){selected=j;place(i);}else{const message=reason?.(i,j)||"配置不可";selected=-1;refresh();caption.textContent=message;try{b.releasePointerCapture?.(e.pointerId);}catch{}return;}}}selected=-1;refresh();}try{b.releasePointerCapture(e.pointerId);}catch{}}
 b.onpointerup=e=>finish(e);b.onpointercancel=e=>finish(e,true);b.onlostpointercapture=e=>finish(e,true);b.draggable=true;b.ondragstart=e=>{drag=j;selected=j;refresh();e.dataTransfer?.setData("text/plain",String(j));};b.ondragend=()=>{drag=-1;selected=-1;refresh();};
 });
 for(let day=0;day<days;day++){let row=make("div","shift-day",null,calendar);make("strong","shift-day-label",(day+1)+"日",row);for(let slot=0;slot<2;slot++){let i=day*2+slot,j=answer[i],b=make("button","shift-slot",null,row);b.type="button";b.dataset.slot=String(i);b.setAttribute("aria-label",(day+1)+"日 "+(slot+1)+"枠"+(j>=0?" 社員 "+A(j):" 空き"));if(j>=0)sceneArt(b,"person",j);else make("span","shift-empty","＋",b);make("strong","shift-worker",j>=0?"社員 "+A(j):"勤務枠 "+(slot+1),b);make("span","shift-cost","",b);b.onclick=()=>{if(selected<0&&j>=0){selected=j;refresh();}else place(i);};b.ondragover=e=>{if(drag>=0&&allowed(i,drag))e.preventDefault();};b.ondrop=e=>{e.preventDefault();if(drag>=0){selected=drag;place(i);drag=-1;}};slots.push(b);}}
 refresh();
}
export {sceneArt,placementScene,shiftScene};

