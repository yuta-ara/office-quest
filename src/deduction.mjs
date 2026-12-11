// The notebook evaluates only hypotheses the player explicitly wrote.
export function compatibleSuspects(data,notes){
 return Array.from({length:data.n},(_,i)=>i).filter(i=>data.statements.every((z,j)=>{const mark=notes[j]||0;if(mark!==1&&mark!==2)return true;return (z.set.includes(i)!==z.neg)===(mark===1);}));
}
