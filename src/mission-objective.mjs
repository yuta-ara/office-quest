// Level 1 is a target puzzle: show the score to reach, never the arrangement.
// Other levels retain open-ended optimization. Deduction never reveals the culprit.
export const missions=[
 ["ハンコを集めて社長へ","全員の承認","日数","日","min"],
 ["社員を部署に分けよう","全員配属・不仲NG","部署数","部署","min"],
 ["社員を勤務枠に入れよう","全枠を埋める","勤務費","","min"],
 ["備品をかごに入れよう","予算以内","成果","点","max"],
 ["製品を選んで加工しよう","全製品を完成","所要時間","h","min"],
 ["地図の訪問先を選ぼう","全訪問・本社に戻る","移動費","","min"],
 ["証言を読んで犯人を指名","真実の件数を合わせる","","","deduction"],
 ["仕入先から拠点へ配送","必要数を全て届ける","調達費","","min"],
 ["会議を空き部屋に入れよう","全会議・重複NG","使用室","室","min"],
 ["社員を仕事に割り当てよう","全員配属・1人1業務","適性","点","max"],
 ["社員を選んでチーム作り","全技能をそろえる","人件費","万円","min"],
 ["荷物をトラックに積もう","全荷物・容量以内","車両数","台","min"],
 ["矢印で最後までつなごう","開始から終了へ","経路時間","h","max"],
 ["時間が重ならない案件を選ぶ","時間の重複NG","利益","","max"],
 ["拠点を回線でつなごう","全拠点をつなぐ","接続費","万円","min"],
 ["入口から出口へ流そう","途中の流量差ゼロ","流量","個","max"]
];
export function missionObjective(p,s,showTarget){
 const [action,condition,metric,unit,direction]=missions[p.mode-1];
 if(direction==="deduction")return {action,goal:"真実の証言 "+p.d.truth+"件",target:null};
 const target=showTarget&&s?.status==="optimal"&&Number.isFinite(s.value)?s.value:null;
 const label=direction==="max"?"以上":"以下";
 return {action,goal:target===null?condition+"・"+metric+(direction==="max"?"最大":"最小"):condition+" / "+metric+" "+target+unit+label,target};
}
export function goalStatus(p,s,value,showTarget){
 const {target}=missionObjective(p,s,showTarget);
 if(target===null||!Number.isFinite(value))return null;
 const gap=Math.abs(target-value);
 return gap===0?"目標達成！ 判定しよう":"あと "+gap+missions[p.mode-1][3]+" "+(missions[p.mode-1][4]==="max"?"増やす":"減らす");
}
