// Room schedule marks are scaled to the same visible time axis for every room.
export function roomSlots(meetings,answer,room,selected=-1){
 const end=Math.max(1,...meetings.map(m=>m[1]));
 const segment=i=>({index:i,left:meetings[i][0]/end*100,width:(meetings[i][1]-meetings[i][0])/end*100});
 const occupied=answer.flatMap((v,i)=>v===room?[segment(i)]:[]);
 const preview=selected>=0&&meetings[selected]&&answer[selected]!==room?segment(selected):null;
 return {end,occupied,preview};
}
