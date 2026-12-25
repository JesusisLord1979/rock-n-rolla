// A pocket is written before the existing player-expression pass. Coordinates
// are eighths, so the editor, MIDI, printed mix and retakes share one score.
import {sectionMode} from './modal.js';
const pc=n=>(n%12+12)%12;
const nearBass=root=>28+pc(root-4);
const toms=['hightom','midtom','floortom'];
const bounce=[0,7,9,7],turn=[0,4,7,9,10,9,7,4];

function approach(root,next,scale,tonic){
  const distance=pc(next-root+6)-6;
  if(!distance)return [root,root];
  const direction=Math.sign(distance);
  const ladder=[];
  for(let n=root+distance-direction;ladder.length<2;n-=direction){
    if(scale.includes(pc(n-tonic)))ladder.unshift(n);
  }
  return ladder.map(n=>n<28?n+12:n);
}
export function surfRhythm(song,profiles,random,scales){
  const {spec,sections,effDNA:dna,tonic}=song;
  if(!spec.tempoBand || (spec.genreId||spec.primaryStyleId)!=='surf_rock' ||
     spec.blendStyleId&&spec.blendRole==='rhythm'||(spec.meter||'4/4')!=='4/4')return;
  const fast=spec.tempoBand==='fast',slow=spec.tempoBand==='slow';
  const feelSeed=[song.seed,spec.grooveVariation||0,profiles.drums.id,profiles.bass.id].join('/');
  const heartbeat=random(feelSeed+'/kick')()>.4;
  sections.forEach((sec,index)=>{
    if(sec.breakOnly)return;
    sec.surfPocket=spec.tempoBand;
    const feature=sec.spotlight;
    const soloHits=feature?.role==='drums'?sec.drumEvents.filter(e=>
      e.step8>=feature.start8 && e.step8<feature.start8+feature.duration8 &&
      (e.type!=='kick'||e.step8%4===0) && e.type!=='crash'):null;
    const kit=sec.drumEvents=[],bass=sec.bassEvents=[];
    const lift=sec.key==='chorus'||sec.key==='solo';
    const scale=(scales[sectionMode(dna,sec.key)]||scales.mixolydian).degrees;
    const roll=random(feelSeed+'/'+sec.seed);
    for(let bar=0;bar<sec.bars;bar++){
      const start=8*bar,chord=sec.chords[bar],root=nearBass(chord[0]);
      const next=sec.chords[bar+1]?.[0]??sections[index+1]?.chords[0][0]??chord[0];
      const transition=bar===sec.bars-1 && index<sections.length-1;
      const end=bar===sec.bars-1 && index===sections.length-1 && spec.structure!=='simple';
      const hit=(pos,type,v)=>kit.push({step8:start+pos,type,velocity:v*(.77+.23*sec.energy)});
      const pluck=(pos,midi,duration8,velocity)=>bass.push({step8:start+pos,midi,duration8,velocity,legato:false});
      if(feature && start>=feature.start8 && start<feature.start8+feature.duration8){
        if(soloHits){
          kit.push(...soloHits.filter(e=>e.step8>=start && e.step8<start+8));
          continue;
        }
      }
      if(!bar && (lift||(!slow&&index>0)))hit(0,'crash',.29);
      hit(0,'kick',.4);
      if(end){pluck(0,root,slow?4:2,.33);continue;}
      if(!slow&&heartbeat)hit(3,'kick',.3);
      hit(4,'kick',.365);
      hit(2,'snare',slow?.235:.36);
      hit(6,'snare',slow?.25:.37);
      const fill=transition&&!slow;
      const limit=fill?6:8;
      for(let pos=0;pos<limit;pos+=slow?2:1){
        const type=lift?'ride':pos%4===3?'midtom':'floortom';
        hit(pos,type,(pos%2?.16:.245)*(slow?.72:1));
        if(fast&&!lift&&pos%4===3&&roll()<.6)hit(pos+.5,'hightom',.17);
      }
      if(fill){
        // A short hand-off from the backbeat to the next downbeat.
        const snareFirst=roll()>.5;
        for(let n=0;n<3;n++)hit(6.5+n*.5,n===0&&snareFirst?'snare':toms[n],.23+n*.045);
      }
      if(feature?.role==='chords' && start>=feature.start8 && start<feature.start8+feature.duration8)continue;
      if(spec.blueprintVersion>=24){
        const fifth=chord[2]==null?7:pc(chord[2]-root);
        const change=next!==chord[0] && (transition||bar%4===3);
        const walk=change&&roll()<.58?approach(root,next,scale,tonic):null;
        if(slow){
          pluck(0,root,3.62,.295);
          pluck(4,root,walk?1.72:3.3,.254);
          if(walk){pluck(6,walk[0],.85,.221);pluck(7,walk[1],.77,.213);}
        }else if(fast){
          for(let i=0;i<8;i++){
            const n=walk&&i>=6?walk[i-6]:i===7?root+fifth:root;
            pluck(i,n,.77,i%2?.234:.304);
          }
        }else{
          const dark=dna.surfChart==='noir';
          const bounce=!dark && roll()<.66;
          for(let i=0;i<(walk?3:4);i++)
            pluck(i*2,root+(i%2&&bounce?fifth:0),dark?1.3:1.56,i%2?.225:.301);
          if(walk){pluck(6,walk[0],.87,.23);pluck(7,walk[1],.78,.218);}
        }
      }else if(fast){
        const walk=approach(root,next,scale,tonic);
        for(let i=0;i<8;i++)pluck(i,i<6?root:walk[i-6],.85,i%2?.255:.32);
      }else if(slow){
        for(const pos of [0,4]){
          pluck(pos,root,2.9,.31);
          pluck(pos+3,root,.78,.21);
        }
      }else{
        const degrees=(lift||bar%4===3)&&roll()<.78?turn:bounce;
        const stride=8/degrees.length;
        degrees.forEach((d,i)=>{
          // Use the actual chord third/fifth when the user chooses a minor mode.
          const interval=d===4&&chord[1]!=null?pc(chord[1]-root):
            d===7&&chord[2]!=null?pc(chord[2]-root):d;
          pluck(i*stride,root+interval,stride*.83,i%2?.24:.31);
        });
      }
    }
    kit.sort((a,b)=>a.step8-b.step8);
  });
}
