// Campaign navigation uses generated IDs, never solver results. Cache per bank to avoid regenerating stages on every home visit.
export function createCampaignIndex(generate){
 const caches=new WeakMap();
 function at(bank,mode,rank,index){
  const entry=bank?.modes?.[mode]?.[rank]?.[index];if(!entry)return null;
  let cache=caches.get(bank);if(!cache){cache=new Map();caches.set(bank,cache);}
  const key=mode+":"+entry[0]+":"+entry[1];if(!cache.has(key))cache.set(key,generate(mode,entry[0],entry[1]).problemId);
  return {mode,rank,index,entry,id:cache.get(key)};
 }
 function find(bank,mode,rank,solved,start=0){const entries=bank?.modes?.[mode]?.[rank]||[];for(let i=start;i<entries.length;i++){const x=at(bank,mode,rank,i);if(x&&!solved[x.id])return x;}return null;}
 function next(bank,mode,rank,solved,after=-1){
  let order=Array.from({length:10},(_,i)=>(rank-1+i)%10+1);
  const forward=find(bank,mode,rank,solved,after+1);if(forward)return forward;
  if(after>=0){const earlier=find(bank,mode,rank,solved);if(earlier)return earlier;}
  for(const l of order.slice(1)){const hit=find(bank,mode,l,solved);if(hit)return hit;}return null;
 }
 function quick(bank,solved){
  const cleared=Array(17).fill(0);
  for(const [id,done] of Object.entries(solved||{})){let mode=Number(id.split("-")[0]);if(done&&mode>=1&&mode<=16)cleared[mode]++;}
  const order=Array.from({length:16},(_,i)=>i+1).sort((a,b)=>cleared[a]-cleared[b]||a-b);
  for(let l=1;l<=10;l++)for(const mode of order){const hit=find(bank,mode,l,solved);if(hit)return hit;}return null;
 }
 return {at,next,quick};
}
