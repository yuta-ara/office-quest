import {engine} from './engine.mjs';
import {puzzleHint} from './hints.mjs';
import {baseline} from './baseline.mjs';
import {estimateChallenge} from './challenge.mjs';
(function application(){
const $=id=>document.getElementById(id), E=engine, modes=E.names;
let bank, originalBank, distinctBank, p,s,a=[],history=[],hintLevel=0;
const alphabet=i=>String.fromCharCode(65+i), labels=(prefix,n)=>E.range(n).map(i=>prefix+alphabet(i));
function el(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x;}
function add(parent,tag,text,cls){const x=el(tag,text,cls);parent.append(x);return x;}
function options(select,arr){select.replaceChildren();for(const [v,t] of arr){let o=el("option",t);o.value=v;select.append(o);}}
function table(parent,heads,rows){let wrap=add(parent,"div",undefined,"scroll"),t=add(wrap,"table"),tr=add(t,"tr");for(let h of heads)add(tr,"th",String(h));for(let row of rows){let tr=add(t,"tr");for(let x of row)add(tr,"td",String(x));}}
function para(parent,t){add(parent,"p",t);}
function title(parent,t){add(parent,"h3",t);}
function btn(parent,text,fn,active=false){let b=add(parent,"button",text,active?"selected":undefined);b.type="button";b.onclick=fn;return b;}
function state(newA){history.push(a.slice());a=newA;renderControls();showAnswer();feedback("入力を更新しました。");}
function edit(i,v){history.push(a.slice());a[i]=v;showAnswer();feedback("入力を更新しました。");}
function feedback(t,cls=""){let f=$("feedback");f.textContent=t;f.className=cls;}
function nlabel(i){if(i===-1)return "待機";if(p.mode===1)return i===0?"自席":i===p.d.n-1?"社長":"承認者"+alphabet(i-1);if(p.mode===6)return i===0?"本社":"訪問先"+alphabet(i-1);if(p.mode===13||p.mode===15||p.mode===16)return "拠点"+alphabet(i);return alphabet(i);}
function graph(parent,edges,n,directed=false){
 const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 320 240");svg.setAttribute("role","img");svg.setAttribute("aria-label","接続関係の図。直後の表にも記載。");parent.append(svg);
 let pts=E.range(n).map(i=>[160+108*Math.cos(2*Math.PI*i/n-Math.PI/2),120+89*Math.sin(2*Math.PI*i/n-Math.PI/2)]);
 function shape(tag,attrs,txt){let z=document.createElementNS(NS,tag);for(let [k,v] of Object.entries(attrs))z.setAttribute(k,v);if(txt!==undefined)z.textContent=txt;svg.append(z);}
 for(let [u,v,w] of edges){let [x,y]=pts[u],[x2,y2]=pts[v],dx=x2-x,dy=y2-y,len=Math.hypot(dx,dy);if(directed){x2-=dx/len*15;y2-=dy/len*15;}shape("line",{x1:x,y1:y,x2,y2,stroke:"#a4b6a9","stroke-width":1.6});if(directed){let ux=dx/len,uy=dy/len;shape("polygon",{points:[`${x2},${y2}`,`${x2-8*ux+4*uy},${y2-8*uy-4*ux}`,`${x2-8*ux-4*uy},${y2-8*uy+4*ux}`].join(" "),fill:"#607c6b"});}if(w!==undefined){shape("rect",{x:(x+x2)/2-9,y:(y+y2)/2-8,width:18,height:16,rx:4,fill:"#fff"});shape("text",{x:(x+x2)/2,y:(y+y2)/2+4,"text-anchor":"middle","font-size":10,fill:"#17382e"},w);}}
 pts.forEach(([x,y],i)=>{shape("circle",{cx:x,cy:y,r:15,fill:i===0?"#22664c":"#e4eee6",stroke:"#22664c"});shape("text",{x,y:y+4,"text-anchor":"middle","font-size":11,"font-weight":700,fill:i===0?"white":"#17382e"},alphabet(i));});
}
function renderProblem(){
 const d=p.d,n=d.n,k=d.k,mode=p.mode,b=$("data"),r=$("rules");b.replaceChildren();r.replaceChildren();$("name").textContent=modes[mode-1];$("objective").textContent=E.titles[mode-1];$("id").textContent=p.problemId;
 const N=i=>nlabel(i), pairsText=arr=>arr.map(([i,j])=>alphabet(i)+"・"+alphabet(j)).join("、")||"なし", bits=m=>E.range(n).filter(i=>m>>i&1).map(N).join("・")||"なし";
 switch(mode){
 case 1:
 para(r,"自席から開始。全員の承認を得て社長に到着する最短日数を求めます。移動先で条件を満たせば自動承認。待機1日でも現在地の条件を再評価します。未承認のまま社長に行くと無効。期限 "+d.deadline+"日。取消はその人物の新規承認時のみ。");
 graph(b,d.edges,n);table(b,["場所","必要承認","承認日","取り消す承認"],E.range(n).slice(1).map(i=>[alphabet(i)+" "+N(i),bits(d.prereq[i]),d.parity[i]<0?"毎日":d.parity[i]?"奇数日":"偶数日",bits(d.revoke[i])]));table(b,["経路（双方向）","日数"],d.edges.map(([i,j,w])=>[alphabet(i)+" ↔ "+alphabet(j),w]));break;
 case 2:para(r,"不仲な組は同じ部署に配属不可。1部署最大"+d.capacity+"人。全員配属し、使用部署数を最小化。");graph(b,d.edges,n);para(b,"不仲な組： "+pairsText(d.edges));break;
 case 3:para(r,"各日2人を配置。同一人物の重複不可。連続勤務は最大"+d.maxRun+"日。不仲な組："+pairsText(d.bad)+"。全日の勤務費を最小化。");table(b,["日",...labels("",n)],d.cost.map((row,t)=>[t+1,...row.map((c,i)=>d.avail[t][i]?c:"休")]));break;
 case 4:para(r,"予算 "+d.budget+"万円。商品は各1個。成果点を最大化。排他："+pairsText(d.conflicts));table(b,["備品","費用(万円)","成果点"],d.costs.map((c,i)=>[alphabet(i),c,d.values[i]]));if(d.bonuses.length)table(b,["同時購入","追加成果"],d.bonuses.map(([i,j,w])=>[alphabet(i)+"＋"+alphabet(j),w]));break;
 case 5:para(r,"製品ごとの加工順を守り、同時に1設備で1工程だけ処理。製品ボタンを押すとその製品の次工程を最早の空き時刻に割当。全製品完了までの時間を最小化。");table(b,["製品",...E.range(k).map(i=>"工程"+(i+1))],d.jobs.map((j,i)=>[alphabet(i),...j.map(([m,t])=>"設備"+alphabet(m)+" / "+t+"h")]));break;
 case 6:para(r,"本社発・全訪問先を1回ずつ訪問・本社に帰着。表は出発地→到着地の費用。順序制約："+(d.before.map(([i,j])=>alphabet(i)+"→"+alphabet(j)).join("、")||"なし"));table(b,["出発＼到着",...labels("",n)],d.cost.map((row,i)=>[alphabet(i)+" "+N(i),...row]));break;
 case 7:para(r,"犯人は1人。以下の証言のうち真実はちょうど "+d.truth+"件。各証言は犯人が誰かによって真偽が決まる。");table(b,["証言","内容"],d.statements.map((z,i)=>[i+1+" / 社員"+alphabet(z.speaker),"犯人は "+z.set.map(alphabet).join("・")+" のいずれか"+(z.neg?"ではない":"である")]));break;
 case 8:para(r,"全拠点の需要を過不足なく満たす。各仕入先の供給上限を守り、費用を最小化。");table(b,["仕入先","供給上限",...E.range(k).map(i=>"拠点"+alphabet(i)+"単価")],d.cost.map((row,i)=>[alphabet(i),d.cap[i],...row]));para(b,"需要："+d.demand.map((v,i)=>alphabet(i)+"="+v).join("、"));break;
 case 9:para(r,"全会議を配置。時間が重複する会議は同室不可（終了と次の開始が同じなら可）。部屋の定員を守り、使用室数を最小化。");table(b,["会議","開始","終了","人数"],d.meetings.map((v,i)=>[alphabet(i),...v]));para(b,"部屋定員："+d.rooms.map((v,i)=>alphabet(i)+"="+v+"人").join("、"));break;
 case 10:para(r,"社員全員に互いに異なる業務を1つ割当。適性点の合計を最大化。「不可」は割当禁止。");table(b,["社員＼業務",...labels("",n)],d.weights.map((v,i)=>[alphabet(i),...v.map(x=>x<0?"不可":x)]));break;
 case 11:para(r,"全"+k+"技能を最低1人がカバーするよう架空社員を選び、人件費を最小化。");table(b,["社員","技能","費用"],d.skills.map((m,i)=>[alphabet(i),E.range(k).filter(j=>m>>j&1).map(j=>"技能"+alphabet(j)).join("、"),d.costs[i]]));break;
 case 12:para(r,"各トラック容量 "+d.capacity+"。荷物を分割せず全て積み、使用台数を最小化（1次元積載）。");table(b,["荷物","容量"],d.sizes.map((v,i)=>[alphabet(i),v]));break;
 case 13:para(r,"工程Aから最終工程"+alphabet(n-1)+"へ至る依存経路のうち、合計時間が最長のものがクリティカルパスです。矢印は依存工程の時間。");graph(b,d.edges,n,true);table(b,["工程","時間"],d.edges.map(([i,j,w])=>[alphabet(i)+" → "+alphabet(j),w]));break;
 case 14:para(r,"同時に1案件だけ受注可能。終了と次の開始が同時刻なら可。利益合計を最大化。");table(b,["案件","開始","終了","利益"],d.jobs.map((v,i)=>[alphabet(i),...v]));break;
 case 15:para(r,"全拠点が相互接続できるよう回線をちょうど "+(n-1)+"本選択。費用を最小化。");graph(b,d.edges,n);table(b,["回線","接続","費用"],d.edges.map(([i,j,w],t)=>[t+1,alphabet(i)+" ↔ "+alphabet(j),w]));break;
 case 16:para(r,"Aから最終拠点"+alphabet(n-1)+"へ流す量を最大化。各工程の容量以下、中間拠点の流入量＝流出量。");graph(b,d.edges,n,true);table(b,["工程","容量"],d.edges.map(([i,j,w])=>[alphabet(i)+" → "+alphabet(j),w]));break;
 }
 let diff=s.status==="optimal"?estimateChallenge(p,s,E,baseline):null;$("metrics").textContent="探索状態 "+s.status+" ／ 探索回数 "+s.visited+" ／ 推定チャレンジ "+(diff?diff.score+"/100（人間の実測ではありません）":"評価対象外");$("raw").textContent=JSON.stringify({problem:p,difficulty:diff},null,2);
}
function initial(){let d=p.d,m=p.mode;if([2,9,10,12].includes(m))return Array(d.n).fill(-1);if(m===3)return Array(d.days*2).fill(-1);if(m===8)return Array(d.n*d.k).fill(0);if(m===16)return Array(d.edges.length).fill(0);if(m===13)return [0];return [];}
function format(a){let m=p.mode;if([8,16].includes(m))return a.join(" / ");if(m===15)return a.map(i=>"回線"+(i+1)).join("、");if([2,3,9,10,12].includes(m))return a.map(i=>i<0?"未選択":alphabet(i)).join(" / ");if(m===1)return a.map(nlabel).join(" → ");return a.map(alphabet).join([5,6,13].includes(m)?" → ":"、");}
function showAnswer(){$("answer").textContent="現在の解答： "+(format(a)||"未入力");}
function renderControls(){
 let b=$("controls"),d=p.d,n=d.n,k=d.k,m=p.mode;b.replaceChildren();let grid=add(b,"div",undefined,"choices");
 if([4,11,14,15].includes(m)){let count=m===15?d.edges.length:n;for(let i=0;i<count;i++){let on=a.includes(i);btn(grid,(m===15?"回線"+(i+1):alphabet(i))+(on?" ✓":""),()=>state(on?a.filter(x=>x!==i):[...a,i]),on);}return;}
 if([2,3,9,10,12].includes(m)){let len=m===3?d.days*2:n,count=m===9?k:n;for(let i=0;i<len;i++){let label=add(grid,"label",m===3?(Math.floor(i/2)+1)+"日目 "+(i%2+1)+"人目":alphabet(i));let sel=add(label,"select");options(sel,[[-1,"未選択"],...E.range(count).map(j=>[j,alphabet(j)])]);sel.value=a[i];sel.onchange=()=>edit(i,Number(sel.value));}return;}
 if([8,16].includes(m)){for(let i=0;i<a.length;i++){let [u,v,c]=m===16?d.edges[i]:[Math.floor(i/k),i%k,d.demand[i%k]];let l=add(grid,"label",alphabet(u)+" → "+alphabet(v)),input=add(l,"input");input.type="number";input.min=0;input.max=c;input.step=1;input.value=a[i];input.onchange=()=>edit(i,input.value===""?-1:Number(input.value));}return;}
 if(m===7){for(let i=0;i<n;i++)btn(grid,"社員"+alphabet(i),()=>state([i]),a[0]===i);return;}
 if(m===1){let pos=0,day=0,mask=0;for(let v of a){if(v===-1)day++;else{let e=d.edges.find(([x,y])=>x===pos&&y===v||y===pos&&x===v);day+=e?e[2]:0;pos=v;}if(pos>0&&!(mask>>pos&1)&&(mask&d.prereq[pos])===d.prereq[pos]&&(d.parity[pos]<0||day%2===d.parity[pos]))mask=(mask&~d.revoke[pos])|(1<<pos);}
 let status=add(b,"p","現在地 "+alphabet(pos)+" "+nlabel(pos)+" / "+day+"日 / 承認 "+E.range(n).slice(1).filter(i=>mask>>i&1).map(i=>alphabet(i)).join("・"),"muted");b.prepend(status);if(pos!==n-1&&day<d.deadline){for(let [x,y,c] of d.edges.filter(e=>e[0]===pos||e[1]===pos)){let j=x===pos?y:x;btn(grid,alphabet(j)+"へ +"+c+"日",()=>state([...a,j]));}btn(grid,"待機 +1日",()=>state([...a,-1]));}return;}
 if(m===5){for(let i=0;i<n;i++){let count=a.filter(x=>x===i).length;let b=btn(grid,"製品"+alphabet(i)+" "+count+"/"+k,()=>state([...a,i]));b.disabled=count>=k;}return;}
 if(m===6){for(let i=1;i<n;i++){let b=btn(grid,alphabet(i)+" "+nlabel(i),()=>state([...a,i]));b.disabled=a.includes(i);}return;}
 if(m===13){let last=a.at(-1);for(let [u,v,w] of d.edges.filter(e=>e[0]===last))btn(grid,alphabet(v)+"へ +"+w+"h",()=>state([...a,v]));}
}
function load(seed){try{let mode=Number($("mode").value),level=Number($("level").value);p=E.generate(mode,level,seed);s=E.solve(p,250000);a=initial();history=[];hintLevel=0;$("seed").value=seed;renderProblem();renderControls();showAnswer();feedback(s.status==="optimal"?"解答を入力してください。":"このシードは採用不可："+s.status,s.status==="optimal"?"":"bad");$("submit").disabled=s.status!=="optimal";$("hint").disabled=s.status!=="optimal";$("solution").disabled=s.status!=="optimal";}catch(err){feedback("生成エラー："+err.message,"bad");}}
function populateStages(){let list=bank.modes[$("mode").value]?.[$("level").value]||[];options($("stage"),list.map((seed,i)=>[seed,(i+1)+" / "+list.length+"（seed "+seed+"）"]));$("next").disabled=!list.length;if(list.length)load(list[0]);else feedback("収録問題なし","bad");}
async function start(){options($("mode"),modes.map((m,i)=>[i+1,(i+1)+". "+m]));options($("level"),E.range(10).map(i=>[i+1,"Lv."+ (i+1)]));try{let responses=await Promise.all([fetch("./data/seed-bank.json"),fetch("./data/distinct-bank.json")]);if(responses.some(r=>!r.ok))throw Error("問題バンクを取得できません");[originalBank,distinctBank]=await Promise.all(responses.map(r=>r.json()));if([originalBank,distinctBank].some(x=>x.version!==E.version))throw Error("version mismatch");options($("bankmode"),[["distinct","重複削減バンク（推奨）"],["original","全候補バンク（比較用）"]]);function selectBank(){bank=$("bankmode").value==="original"?originalBank:distinctBank;let total=Object.values(bank.modes).flatMap(Object.values).reduce((sum,x)=>sum+x.length,0);$("bankstatus").textContent=total.toLocaleString()+"件の問題シード";populateStages();}$("bankmode").onchange=selectBank;selectBank();}catch(err){$("bankstatus").textContent="問題バンク取得失敗";feedback(err.message,"bad");return;}
 $("mode").onchange=populateStages;$("level").onchange=populateStages;$("stage").onchange=()=>load(Number($("stage").value));$("load").onclick=()=>{let v=$("seed").value; if(v===""){feedback("シードを入力してください","bad");return;}load(Number(v));};$("next").onclick=()=>{let st=$("stage");if(st.options.length){st.selectedIndex=(st.selectedIndex+1)%st.options.length;load(Number(st.value));}};
 $("undo").onclick=()=>{if(history.length){a=history.pop();renderControls();showAnswer();feedback("1手戻しました。");}};$("reset").onclick=()=>{a=initial();history=[];hintLevel=0;renderControls();showAnswer();feedback("リセットしました。");};$("submit").onclick=()=>{let j=E.judge(p,a,s);feedback(!j.valid?"条件違反または未入力。ルールを確認してください。":j.optimal?"最適解達成！ 目的関数値："+j.value:"実行可能解です。目的関数値："+j.value+" ／ 最適値との差："+Math.abs(j.value-s.value),j.optimal?"ok":j.valid?"":"bad");};$("hint").onclick=()=>{hintLevel=Math.min(5,hintLevel+1);let h=puzzleHint(p,s,hintLevel,a);feedback(h?"ヒント "+hintLevel+"/5："+h.text+(h.answer?" "+format(h.answer):""):"ヒントなし");};$("solution").onclick=()=>feedback("最適値："+s.value+" ／ 一例："+format(s.answer));
 try{let r=await fetch("./reports/bank-audit.json");if(!r.ok)throw Error(r.status);let j=await r.json();$("audit").textContent=JSON.stringify(j,null,2);}catch(err){$("audit").textContent="監査情報取得不可："+err.message;}
}
start();
})();
