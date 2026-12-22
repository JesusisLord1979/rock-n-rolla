// Relative intervals and beat positions ignore transposition, tempo and take timing.
export function fingerprint(song){
 const sets={melody:new Set(),rhythm:new Set(),harmony:new Set(),form:new Set()};
 function windows(key,seq,n){
   for(let i=0;i<=seq.length-n;i++)sets[key].add(seq.slice(i,i+n).join(','));
 }
 for(const s of song.sections){
   const notes=s.leadEvents;
   windows('melody',notes.slice(1).map((e,i)=>e.midi-notes[i].midi),4);
   windows('rhythm',notes.slice(1).map((e,i)=>Math.round(4*(e.step8-notes[i].step8))),5);
   windows('harmony',s.chords.map(c=>c.map(n=>(n-song.tonic+120)%12).join('.')),Math.min(3,s.chords.length));
 }
 windows('form',song.sections.map(s=>s.key+s.bars),Math.min(2,song.sections.length));
 return Object.fromEntries(Object.entries(sets).map(([k,v])=>[k,[...v].sort()]));
}
export function nearest(song,entries){
 const fp=fingerprint(song);
 let best=null;
 for(const entry of entries){
   const breakdown={};let total=0,weight=0;
   for(const [key,w] of Object.entries({melody:55,rhythm:23,harmony:16,form:6})){
     const a=new Set(fp[key]),b=entry.fp[key],size=a.size+b.length;
     if(!size)continue;
     const score=200*b.filter(x=>a.has(x)).length/size;
     breakdown[key]=Math.round(score);total+=w*score;weight+=w;
   }
   const score=Math.round(total/(weight||1));
   if(!best||score>best.score)best={score,breakdown,title:entry.title};
 }
 return best;
}
