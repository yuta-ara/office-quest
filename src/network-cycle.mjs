// A selected edge lies in a cycle iff its endpoints still connect without that edge.
// Highlight the whole set of choices, not a recommended solution.
export function cycleEdges(edges,chosen){
 const selected=new Set(chosen),cycles=new Set();
 for(const index of selected){const edge=edges[index];if(!edge)continue;const [u,v]=edge,seen=new Set([u]),queue=[u];
  for(let i=0;i<queue.length&&!seen.has(v);i++)for(const j of selected){if(j===index||!edges[j])continue;const [x,y]=edges[j],next=x===queue[i]?y:y===queue[i]?x:null;if(next!==null&&!seen.has(next)){seen.add(next);queue.push(next);}}
  if(seen.has(v))cycles.add(index);
 }
 return cycles;
}
