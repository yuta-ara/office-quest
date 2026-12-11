// Feasible attempts are acknowledged separately from optimal clears. Never use hidden solutions in live feedback before submission.
const maxModes=new Set([4,10,13,14,16]);
const units=["日","部署","費用","点","h","費用","","費用","室","点","万円","台","h","利益","万円","個"];
const tips=[
"承認の順番と待機日数を見直そう。","不仲な組を分けつつ空いている部署にまとめよう。","日ごとの勤務費と連勤制約を比べよう。","予算内で別の備品の組を比べよう。","製品の加工順を入れ替えよう。","訪問順と最後の帰社費用を比べよう。","証言の真偽を再確認しよう。","配送先ごとの単価と残在庫を比べよう。","時間が重ならない会議を同じ部屋にまとめよう。","社員2人の業務を入れ替えた場合の適性を比べよう。","同じ技能を持つ社員の費用を比べよう。","荷物を別の車両へ組み替えよう。","合流前の別の経路を比べよう。","重ならない案件の組み合わせを見直そう。","高い回線を別の回線に置き換えよう。","残り容量と逆流できる経路を探そう。"];
export function attemptSummary(mode,judgment,solution){
 if(!judgment?.valid||solution?.status!=="optimal"||!Number.isFinite(judgment.value)||!Number.isFinite(solution.value))return null;
 const value=judgment.value,target=solution.value,gap=Math.abs(target-value),optimal=gap===0;
 // A zero feasible maximum may have zero achievement; minimization can have zero optimum.
 const ratio=optimal?1:maxModes.has(mode)?Math.max(0,Math.min(1,value/Math.max(1,target))):Math.max(0,Math.min(1,target/Math.max(1,value)));
 return {value,target,gap,optimal,stars:optimal?3:ratio>=.8?2:1,unit:units[mode-1]||"",tip:tips[mode-1]||"",direction:maxModes.has(mode)?"増やす":"減らす"};
}
export function improveAttempt(previous,summary,answer){if(!summary||!Array.isArray(answer))return previous;if(previous&&previous.gap<=summary.gap)return previous;return {...summary,answer:answer.slice()};}
export function canRestore(best,current){return !!best&&Array.isArray(current)&&(best.answer.length!==current.length||best.answer.some((v,i)=>v!==current[i]));}
export function recordMedal(previous,summary){return summary?Math.max(Number(previous)||0,summary.stars):Number(previous)||0;}
