// Hand-screened openings prioritize genuine decisions at beginner scale, not the easiest baseline.
export const introductoryStages={"1":[[1,314],[1,799],[2,814]],"2":[[1,100],[1,235],[1,410]],"3":[[4,461],[1,249],[4,979]],"4":[[2,607],[1,756],[2,517]],"5":[[1,175],[1,309],[2,182]],"6":[[2,345],[1,2],[2,553]],"7":[[2,80],[2,165],[2,59]],"8":[[2,925],[3,952],[4,703]],"9":[[2,174],[1,283],[1,114]],"10":[[1,22],[2,822],[2,890]],"11":[[1,31],[2,155],[2,382]],"12":[[2,883],[1,380],[2,595]],"13":[[2,682],[1,652],[1,353]],"14":[[2,541],[1,216],[1,364]],"15":[[1,14],[1,386],[1,357]],"16":[[1,57],[1,69],[1,185]]};
export function curateIntro(bank){
 for(const [m,wanted] of Object.entries(introductoryStages)){
  const stages=bank?.modes?.[m]?.[1];if(!Array.isArray(stages))continue;
  const key=x=>x.join(":"),order=new Map(wanted.map((x,i)=>[key(x),i]));
  stages.sort((a,b)=>(order.get(key(a))??wanted.length)-(order.get(key(b))??wanted.length));
 }
 return bank;
}

// Targets selected after observing 60 legal-strategy samples per opening; not human difficulty ratings.
const curatedTargets={1:[5,6,5],2:[3,3,3],3:[34,33,30],4:[45,25,29],5:[11,12,14],6:[54,34,55],7:[null,null,null],8:[30,57,45],9:[2,2,2],10:[23,20,24],11:[13,17,23],12:[4,4,4],13:[12,12,16],14:[47,35,40],15:[38,40,43],16:[14,12,12]};
export function introductoryTarget(p){const i=introductoryStages[p.mode]?.findIndex(([l,s])=>l===p.requestedLevel&&s===p.seed)??-1;return i<0?null:curatedTargets[p.mode][i];}
