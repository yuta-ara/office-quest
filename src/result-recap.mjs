const sum=a=>a.reduce((x,y)=>x+y,0),A=i=>String.fromCharCode(65+i),R=n=>Array.from({length:n},(_,i)=>i);
export function resultRecap(p,a,value){
 const {mode:m,d}=p,n=d.n,k=d.k,distinct=new Set(a.filter(v=>v>=0)).size;
 switch(m){
 case 1:return [["承認",n-1+" / "+(n-1)],["行動",a.length+"回"],["経過",value+"日"]];
 case 2:return [["配属",n+"人"],["使用部署",distinct+"部署"],["不仲", "0組"]];
 case 3:return [["勤務",d.days*2+"枠"],["勤務費",value],["休み違反","0件"]];
 case 4:return [["購入",a.length+"品"],["予算残り",d.budget-sum(a.map(i=>d.costs[i]))+"万円"],["成果",value+"点"]];
 case 5:return [["完了",n*k+"工程"],["使用設備",d.machines+"台"],["最終時刻",value+"h"]];
 case 6:return [["訪問",n-1+" / "+(n-1)],["帰着","本社"],["総費用",value]];
 case 7:return [["指名","社員"+A(a[0])],["真の証言",d.statements.filter(z=>z.set.includes(a[0])!==z.neg).length+"件"],["条件",d.truth+"件"]];
 case 8:return [["配送",sum(a)+"個"],["需要",sum(d.demand)+"個"],["調達費",value]];
 case 9:return [["会議",n+"件"],["使用室",distinct+"室"],["時間衝突","0件"]];
 case 10:return [["配属",n+"人"],["使用業務",distinct+"件"],["適性",value+"点"]];
 case 11:return [["チーム",a.length+"人"],["技能",k+" / "+k],["人件費",value+"万円"]];
 case 12:return [["荷物",n+"個"],["使用車両",distinct+"台"],["総積載",sum(d.sizes)]];
 case 13:return [["開始","A"],["終了",A(a.at(-1))],["最長時間",value+"h"]];
 case 14:return [["受注",a.length+"件"],["時間衝突","0件"],["利益",value]];
 case 15:return [["接続拠点",n+" / "+n],["回線",a.length+"本"],["費用",value+"万円"]];
 case 16:return [["入口",-sum(d.edges.map(([u,v],i)=>v===0?a[i]:u===0?-a[i]:0))+"個"],["中間収支","均衡"],["出口",value+"個"]];
 default:return [];
 }
}
export function modeProgress(solved,medals,trained){
 const rows=Array.from({length:16},(_,i)=>({mode:i+1,clears:0,partial:0,trained:!!trained?.[i+1]}));
 for(const [id,value] of Object.entries(solved||{})){let m=Number(id.split("-")[0]);if(value&&Number.isInteger(m)&&m>=1&&m<=16)rows[m-1].clears++;}
 for(const [id,value] of Object.entries(medals||{})){let m=Number(id.split("-")[0]);if(!solved?.[id]&&value>0&&Number.isInteger(m)&&m>=1&&m<=16)rows[m-1].partial++;}
 return rows;
}
