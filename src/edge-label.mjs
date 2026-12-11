// Visible edge-label layout: deterministic, no puzzle answers or hidden costs.
export function placeEdgeLabel(x,y,ux,uy,width,nodes,placed){
 const candidates=[[0,0],[16,0],[-16,0],[28,0],[-28,0],[0,13],[0,-13],[16,13],[-16,13],[16,-13],[-16,-13],[40,0],[-40,0]];
 let best=null;
 for(const [along,normal] of candidates){
  const cx=Math.max(width/2+3,Math.min(337-width/2,x+ux*along+uy*normal));
  const cy=Math.max(11,Math.min(235,y+uy*along-ux*normal));
  const box={x:cx,y:cy,w:width,h:16};
  let score=Math.hypot(cx-x,cy-y);
  for(const q of placed){const ow=Math.max(0,(box.w+q.w)/2+3-Math.abs(cx-q.x)),oh=Math.max(0,19-Math.abs(cy-q.y));score+=ow*oh*8;}
  for(const [nx,ny] of nodes){let dx=Math.max(0,Math.abs(cx-nx)-width/2),dy=Math.max(0,Math.abs(cy-ny)-8);if(dx*dx+dy*dy<23*23)score+=100+(23-Math.hypot(dx,dy))*20;}
  if(!best||score<best.score)best={...box,score};
 }
 return best;
}
