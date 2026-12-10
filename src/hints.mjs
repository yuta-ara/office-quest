// Five-stage hints. Stage 4 is explicitly a reference path, not a conditional optimality claim.
export function puzzleHint(p,s,step,current=[]){
 if(s.status!=="optimal")return null;
 const d=p.d,n=d.n,k=d.k,m=p.mode,A=i=>String.fromCharCode(65+i),S=a=>a.reduce((x,y)=>x+y,0);
 const advice=[
 ["移動前に承認条件と曜日を確認。社長は全員の承認が揃ってから。","承認を取り消す人物がいる場合、その人の後に取消対象を再訪する必要がある。"],
 ["不仲の多い社員から考えると、配置候補を減らしやすい。","互いに全員不仲の集団は全員別部署。定員から必要部署数の下限も求められる。"],
 ["休みの社員を先に除外し、各日に働ける組を確認。","前日までの連続勤務と今後の選択肢を考慮し、日ごとの最安だけで決めない。"],
 ["費用対効果だけでなく、予算の残りと同時購入条件に注目。","高価な1品と、安い複数品の組合せを比較。排他条件と追加成果を含める。"],
 ["同じ設備は一度に1工程だけ。各製品の工程順を守る。","空き設備があっても、後の工程の競合を減らす順序が有利なことがある。"],
 ["近い訪問先だけでなく、最後に本社へ戻る費用も確認。","先行条件を満たす候補を残し、順番を入れ替えたときの総費用を比較。"],
 ["犯人を1人ずつ仮定し、その場合に真になる証言数を数える。","証言の否定表現に注意。真実数が指定値と一致する候補だけ残す。"],
 ["供給上限と各拠点の需要を別々に確認。","単価が安い仕入先を使い切ると、別の拠点で高い調達を強いられることがある。"],
 ["定員不足の部屋を候補から除外。終了時刻と開始時刻が同じなら同室可。","重複会議の同時開催数は必要室数の下限。大部屋が必要な会議を先に考える。"],
 ["担当できる業務が少ない社員から考える。","1人の最高点ではなく、他の社員との入替えによる合計点の差を見る。"],
 ["各技能を持つ社員の組合せに注目。","新しく確保できる技能と費用を比較。技能が重複しても成果は増えない。"],
 ["大きい荷物から考える。全荷物容量÷車両容量の切上げが下限。","空き容量の組合せに注目。小さい荷物は後から隙間を埋められる。"],
 ["最も時間が長い依存経路が全体完了時間を決める。","各拠点までの最長時間を順番に記録し、複数経路が合流したら最大値を取る。"],
 ["利益だけでなく、同時に選べる案件の組合せを考える。","終了時刻順に考え、案件を採用する場合と見送る場合の最善値を比較。"],
 ["全拠点を結ぶにはちょうど拠点数−1本。閉路は不要。","安い回線から選び、すでに接続済みの拠点同士を結ぶ回線は避ける。"],
 ["各工程の容量と、中間拠点の流入・流出の一致を確認。","始点と終点を分ける境界の容量合計は最大流の上限になる。"]
 ][m-1];
 if(step<=2)return {text:advice[Math.max(0,step-1)],answer:null};
 let detail="";
 switch(m){
 case 1:detail="模範経路は"+s.answer.length+"行動、合計"+s.value+"日。待機も1行動として数える。";break;
 case 2:{let clique=1;for(let b=1;b<1<<n;b++){let v=Array.from({length:n},(_,i)=>i).filter(i=>b>>i&1);if(v.every((i,t)=>v.slice(t+1).every(j=>d.edges.some(([x,y])=>x===i&&y===j))))clique=Math.max(clique,v.length);}detail="必要部署数は少なくとも"+Math.max(clique,Math.ceil(n/d.capacity))+"。";break;}
 case 3:detail="各日で可能な最安の組を足した値は下限。ただし連勤制約で同時に実現できないことがある。";break;
 case 4:detail="最適な成果は"+s.value+"点。合計予算"+d.budget+"万円を超えない組合せを探そう。";break;
 case 5:detail="設備別の総加工時間の最大値は"+Math.max(...Array.from({length:d.machines},(_,i)=>S(d.jobs.flat().filter(x=>x[0]===i).map(x=>x[1]))))+"h。これより短くはできない。";break;
 case 6:detail="最適な巡回費用は"+s.value+"。帰着費用まで含めて比較しよう。";break;
 case 7:detail="例えば社員Aを犯人と仮定すると、真の証言は"+d.statements.filter(x=>x.set.includes(0)!==x.neg).length+"件。指定の"+d.truth+"件と比較しよう。";break;
 case 8:detail="総需要は"+S(d.demand)+"。全供給上限の合計は"+S(d.cap)+"。拠点別に不足しないことも必要。";break;
 case 9:{let times=d.meetings.map(x=>x[0]);detail="同時開催数の最大は"+Math.max(...times.map(t=>d.meetings.filter(([a,b])=>a<=t&&t<b).length))+"。少なくともこの室数が必要。";break;}
 case 10:detail="各社員の行の最大点を足すと上限"+S(d.weights.map(row=>Math.max(...row)))+"点。ただし業務重複は禁止。";break;
 case 11:detail="全"+k+"技能を確保できる最小費用は"+s.value+"。技能を新たにカバーする社員を選ぼう。";break;
 case 12:detail="容量だけから必要台数は少なくとも"+Math.ceil(S(d.sizes)/d.capacity)+"台。";break;
 case 13:detail="最長依存時間は"+s.value+"h。各合流地点で最長の到達時間を選ぶ。";break;
 case 14:detail="最大利益は"+s.value+"。同じ時間帯に重なる案件は同時に選べない。";break;
 case 15:detail="回線は"+(n-1)+"本、最小費用は"+s.value+"。すべての拠点がつながっているか確認。";break;
 case 16:{let cut=Infinity,set=[];for(let b=1;b<(1<<n);b+=2){if(b>>(n-1)&1)continue;let c=S(d.edges.filter(([u,v])=>(b>>u&1)&&!(b>>v&1)).map(x=>x[2]));if(c<cut){cut=c;set=Array.from({length:n},(_,i)=>i).filter(i=>b>>i&1);}}detail="拠点集合 "+set.map(A).join("・")+" から外に出る容量は"+cut+"。これが最大流の上限。";break;}
 }
 if(step===3)return {text:detail,answer:null};
 if(step===4){
  if([1,5,6,13].includes(m)){let prefix=current.every((v,i)=>v===s.answer[i]);if(prefix&&current.length<s.answer.length)return {text:"現在の入力は模範解の途中です。次の一手の例：",answer:[s.answer[current.length]]};return {text:"現在の入力に続けられる最適手は未計算。以下は最初から解く場合の一手。",answer:s.answer.slice(m===13?1:0,m===13?2:1)};}
  if([2,3,8,9,10,12,16].includes(m)){let i=current.findIndex((v,i)=>v!==s.answer[i]);if(i<0)i=0;return {text:"模範解の入力欄"+(i+1)+"番目は "+(m===8||m===16?String(s.answer[i]):A(s.answer[i]))+"。別の最適解もあり得る。",answer:null};}
  return {text:m===7?"唯一の犯人候補：":"最適な選択肢の一例の先頭：",answer:s.answer.slice(0,1)};
 }
 return {text:"最適値 "+s.value+"。制約を守る最適解の一例（他の最適解も正解）。",answer:s.answer};
}
