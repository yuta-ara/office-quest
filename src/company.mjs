export const YEAR=12;
const clamp=(x)=>Math.max(0,Math.min(100,x));
const catalog=[
[1,"判子リレー","社長まで稟議を回せ。",25,96,12,-3,"trust"],
[2,"犬猿の仲","あの二人を同じ部署にするな。",35,108,6,10,"people"],
[3,"欠員だらけの勤務表","有休は取らせろ。人件費は増やすな。",32,108,5,11,"people"],
[4,"経費削減の無茶振り","予算はこれだけ。成果は倍にしろ。",45,132,5,-4,"cash"],
[5,"絶対に遅らせるな","明日までに出荷だ。設備は増やせない。",58,165,10,-10,"cash"],
[6,"得意先の巡回","全部回って帰社しろ。交通費は節約な。",30,104,8,-3,"cash"],
[7,"消えた稟議書","証言がバラバラだ。真相を突き止めろ。",18,88,15,3,"trust"],
[8,"仕入先の値上げ","欠品するな。仕入れは安く済ませろ。",48,142,5,-3,"cash"],
[9,"会議室争奪戦","会議は減らさん。部屋だけ節約しろ。",24,92,7,9,"people"],
[10,"適材適所という建前","全員に得意な仕事を割り当てろ。",36,114,8,8,"people"],
[11,"人手不足の再編","必要な技能は残せ。人件費は減らせ。",32,126,3,-8,"cash"],
[12,"トラックが足りない","積み残すな。余分な車は出すな。",47,143,7,-5,"cash"],
[13,"炎上案件の救出","納期を決めている工程を突き止めろ。",34,105,14,3,"trust"],
[14,"無理な受注ノルマ","利益を増やせ。重複契約はするな。",52,174,7,-11,"cash"],
[15,"拠点をつなげ","全拠点を接続しろ。余分な回線は切れ。",46,139,9,1,"trust"],
[16,"生産ラインの詰まり","流量を増やせ。途中で物を消すな。",56,166,8,-8,"cash"]];
export const jobs=Object.fromEntries(catalog.map(([mode,title,quote,cost,reward,trust,morale,kind])=>[mode,{mode,title,quote,cost,reward,trust,morale,kind}]));
const schedule=[[4,2],[5,3],[14,7],[8,9],[6,10],[12,11],[16,1],[15,13],[14,3],[5,7],[8,10],[16,13]];
export function newCompany(seed=1){return {schema:1,seed:seed>>>0,month:1,cash:180,trust:42,morale:58,equipment:0,training:0,invested:false,pending:null,history:[],status:"running"};}
export function companyRank(s){return s.trust>=85?"役員":s.trust>=70?"部長":s.trust>=55?"課長":"主任";}
export function overhead(s){return Math.max(38,58-5*s.equipment)+Math.max(0,Math.ceil((45-s.morale)/5))*3;}
const hash=(seed,month,mode)=>{let x=(seed^Math.imul(month,2654435761)^Math.imul(mode,1597334677))>>>0;x=Math.imul(x^(x>>>16),2246822507)>>>0;return (x^(x>>>13))>>>0;};
export function offers(s,bank){if(s.status!=="running"||s.pending)return [];let pair=schedule[s.month-1].slice(),crisis="";
 if(s.trust<30){pair[1]=7;crisis="信用低下：監査案件が発生";}else if(s.morale<35){pair[1]=3;crisis="士気低下：欠員が発生";}if(s.cash<80){pair[0]=6;crisis="資金不足：低コスト案件へ";}if(pair[0]===pair[1])pair[1]=s.trust<30?13:2;if(s.cash<30){pair=[7,1];crisis="緊急：少額の案件で資金を確保";}
 return pair.map(mode=>{const j=jobs[mode],rank=s.month<=2?1:s.month<=5?2:s.month<=8?3:4,list=bank?.modes?.[mode]?.[rank]||[];if(!list.length)return null;
 const slot=hash(s.seed,s.month,mode)%(s.month<=2?Math.min(3,list.length):list.length),entry=list[slot],cost=Math.max(10,j.cost-(j.kind==="cash"?s.equipment*7:s.training*3)),reward=j.reward+Math.floor((s.trust-42)/8)*3+(s.month>6?10:0),morale=j.morale+(j.morale<0?s.training*3:0);
 return {...j,id:s.month+":"+mode+":"+entry.join(":"),rank,entry:entry.slice(),cost,reward,morale,overhead:overhead(s),crisis,available:s.cash>=cost};}).filter(Boolean);}
export function investments(s){if(s.status!=="running"||s.pending||s.invested)return [];return [{id:"equipment",title:"設備投資",cost:60,detail:"毎月固定費 −5・収益案件原価 −7",enabled:s.equipment<3&&s.cash>=90},{id:"training",title:"社員研修",cost:45,detail:"士気 +9・負荷と人事原価を軽減",enabled:s.training<3&&s.cash>=75},{id:"rest",title:"休日を確保",cost:25,detail:"士気 +15・信用 +2",enabled:s.cash>=55&&s.morale<90}];}
export function invest(s,id){const o=investments(s).find(x=>x.id===id&&x.enabled);if(!o)return null;const n={...s,cash:s.cash-o.cost,invested:true};if(id==="equipment")n.equipment++;if(id==="training"){n.training++;n.morale=clamp(n.morale+9);}if(id==="rest"){n.morale=clamp(n.morale+15);n.trust=clamp(n.trust+2);}return n;}
export function takeJob(s,id,bank){const job=offers(s,bank).find(x=>x.id===id&&x.available);return job?{...s,pending:{job,answer:null,moves:0}}:null;}
export function savePlan(s,answer,moves=0){if(!s.pending||!Array.isArray(answer)||!answer.every(Number.isInteger))return s;return {...s,pending:{...s.pending,answer:answer.slice(),moves:Math.max(0,Math.floor(moves)||0)}};}
export function outcome(s,grade){const j=s.pending?.job;if(!j)return null;const type=grade?.perfect?"perfect":grade?.accepted?"success":grade?.valid?"late":"cancel";
 const quality=Number.isFinite(grade?.quality)?Math.max(0,Math.min(1,grade.quality)):1;const ratio=type==="perfect"?1.2:type==="success"?0.85+0.15*quality:type==="late"?0.35+0.22*quality:0;
 const income=Math.floor(j.reward*ratio),cost=type==="cancel"?Math.ceil(j.cost*.25):j.cost,trust=type==="perfect"?j.trust+5:type==="success"?j.trust:type==="late"?-5:-11,morale=type==="perfect"?j.morale+3:type==="success"?j.morale:type==="late"?j.morale-5:-7;
 return {id:j.id,month:s.month,title:j.title,mode:j.mode,type,income,cost,overhead:j.overhead,cash:income-cost-j.overhead,trust:clamp(s.trust+trust)-s.trust,morale:clamp(s.morale+morale)-s.morale};}
export function settle(s,id,grade){if(s.status!=="running"||s.pending?.job.id!==id)return null;const r=outcome(s,grade);if(!r)return null;const n={...s,cash:s.cash+r.cash,trust:s.trust+r.trust,morale:s.morale+r.morale,history:[...s.history,r],month:s.month+1,pending:null,invested:false};if(n.cash<0||n.trust===0||n.morale===0)n.status="failed";else if(n.month>YEAR)n.status=n.cash>=850&&n.trust>=80&&n.morale>=45?"won":"survived";else if(n.cash<18)n.status="failed";return n;}
export function loadCompany(storage){try{const s=JSON.parse(storage.getItem("oq-company-v1")||"null");if(s?.schema===1&&Number.isInteger(s.month)&&s.month>=1&&s.month<=13&&Array.isArray(s.history)&&s.history.length===s.month-1&&["running","won","survived","failed"].includes(s.status)&&[s.cash,s.trust,s.morale,s.seed,s.equipment,s.training].every(Number.isFinite)&&(!s.pending||s.pending.job?.id&&Array.isArray(s.pending.job.entry)))return s;}catch{}return null;}
export const signed=n=>(n>0?"+":"")+n;
