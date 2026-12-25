import {surfRhythm} from './surf_rhythm.js';
import {lockPocket} from "./pocket.js";
import {arrangeIdioms} from "./idioms.js";
// Player identity follows the musician. The song and the take have separate seeds.
import {performRhythm} from "./rhythm.js";
const limit=(v,a,b)=>Math.max(a,Math.min(b,v));
function stream(label){
 let x=2166136261;
 for(const c of label)x=Math.imul(x^c.charCodeAt(0),16777619);
 return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296};
}
export function lineup(spec){
 const group=spec.bandId||"House band";
 return Object.fromEntries(['lead','chords','bass','drums'].map(role=>{
   const p=spec.players?.[role]||{}, id=String(p.id||group+'/'+role);
   const r=stream('player/'+id);
   return [role,{id,skill:limit(Number(p.skill??spec.performance??78),0,100),
     activity:limit(p.activity??r(),0,1),touch:limit(p.touch??r(),0,1),pocket:r()*2-1,signature:r()}];
 }));
}
// Contour choices in semitones, occupancy, preferred register, offbeat bias and note length.
// Fingerprints are weighted tendencies, never a mandatory transcribed riff.
const idioms={
 surf_rock:['cascade twist pedal',.70,2,.01,.94],
 garage_punk_60s:['shout blues jab',.53,-2,.08,.76],
 classic_arena_rock:['anthem soar blues',.47,2,.01,1.04],
 yacht_rock:['arc turn float',.45,1,.13,1],
 rockabilly:['bounce twist blues',.59,0,.15,.76],
 ragtime:['bounce turn skip',.69,5,.21,.72],
 bebop:['line turn skip',.79,2,.17,.94],
 cool_jazz:['float arc turn',.42,1,.12,1.06],
 soul_jazz:['blues line bounce',.61,0,.16,.92],
 sanctified_gospel:['soar blues anthem',.55,2,.08,1.05],
 urban_gospel:['float turn arc',.44,1,.13,1.06],
 motown_sound:['shout bounce soar',.52,2,.15,.82],
 neo_soul:['arc float blues',.39,0,.21,1.05],
 p_funk:['jab pedal skip',.54,-3,.25,.55],
 bluegrass:['skip twist bounce',.76,3,0,.90],
 appalachian_folk:['arc skip float',.47,0,0,1],
 honky_tonk:['float soar twist',.39,3,.02,1.08],
 bakersfield_country:['twist bounce skip',.64,1,.06,.79],
 delta_blues:['blues pedal cascade',.38,-3,.13,1.04],
 chicago_blues:['blues twist shout',.49,1,.17,.94],
 boom_bap:['sample jab float',.34,-2,.2,.73],
 g_funk:['soar float cascade',.36,0,.17,1.08],
 ny_drill:['dark sample pedal',.32,3,.04,.85],
 thrash_metal:['dark pedal cascade',.80,-5,.02,.66],
 punk_77:['shout jab anthem',.66,-1,-.05,.80],
 synthpop:['anthem skip arc',.55,2,.10,.95],
 chicago_house:['pedal jab sample',.43,1,.26,.64],
 zydeco:['bounce turn twist',.62,1,.16,.86]
};
const contours={
 cascade:[7,5,4,2,0,-2,-4,0], twist:[0,4,7,5,4,2,4,0],pedal:[0,0,7,0,5,0,3,0],
 shout:[0,0,0,3,3,5,3,0],blues:[0,3,5,6,7,5,3,0],jab:[0,0,-2,0,5,0,-3,0],
 anthem:[0,5,7,7,5,9,7,5],soar:[0,7,9,12,9,7,5,4],arc:[0,2,4,7,5,4,2,0],
 turn:[0,2,-1,0,4,2,0,-3],float:[5,4,2,0,2,-3,0,4],bounce:[0,7,4,7,0,4,5,7],
 skip:[0,4,2,7,4,9,5,4],line:[0,3,7,10,9,7,5,4],sample:[0,0,-5,-2,0,0,-5,3],dark:[0,1,0,-5,0,1,3,1]
};
export function leadDesign(spec,style,seed){
 const p=lineup(spec).lead;
 const [family,density,shift,offbeat,gate]=idioms[style];
 const choices=family.split(' ');
 const r=stream(style+'/'+seed+'/'+(spec.melodyVariation||0));
 const pick=()=>choices[Math.floor(r()*choices.length)];
 const signature=choices[Math.floor(p.signature*choices.length)];
 const cards=new Set((spec.cards||[]).map(c=>String(c.type||c).toLowerCase()));
 const writing=limit(spec.songwriting??70,0,100)/100;
 const details=limit(spec.complexity??50,0,100)/100;
 const reuse=limit((spec.catchiness??55)/100*.52+writing*.22+(cards.has('hook') ? .32:0),0,.97);
 const main=r()<.33?signature:pick();
 const shape=r(), direction=shape<.25?-1:1;
 const base=contours[main].map(n=>direction*n);
 const palette=[base,base,contours[pick()],contours[signature],contours[pick()].slice().reverse()];
 return {density:density+.16*(p.activity-.5)+.23*(details-.5),shift,offbeat,gate,palette,reuse,
   hook:cards.has('hook'),riff:cards.has('riff'),solo:cards.has('solo'),details,writing,signature};
}
function expression(song,profiles,design){
 const {spec,effDNA}=song;
 const mode=spec.take||'studio',live=mode==='live',demo=mode==='rehearsal';
 const electronic=/drill|house|synthpop|boom_bap|g_funk/.test(effDNA.primaryStyle.id);
 for(const sec of song.sections){
   const w=sec.eighthsPerBar;
   for(const [role,field] of Object.entries({lead:'leadEvents',chords:'compEvents',bass:'bassEvents',drums:'drumEvents'})){
     const p=profiles[role], rough=1-p.skill/100;
     const tight=electronic&&(role==='drums'||role==='bass') ? .16:1;
     const looseness=(demo?1.65:live?1.27:.78)*tight;
     const events=sec[field];
     let prev;
     const seed=[p.id,song.seed,spec.takeSeed||0,mode,role].join(':');
     const local=stream(seed+'/'+sec.seed), motif=stream(seed+'/refrain');
     const compKeys=/grand|rhodes|piano|organ|pad|clavinet/.test(effDNA.comp);
     for(const e of events){
       const r=sec.key==='chorus'&&e.step8<w?motif:local;
       const bar=Math.floor(e.step8/w), accent=e.step8%w===0;
       const phrase=Math.sin(Math.PI*(e.step8%(w*2))/(w*2));
       const hit=(role==='drums'&&e.type==='snare')?3:0;
       const delta=(p.pocket*7+hit+(r()-.5)*(6+rough*29)+(live?-2:0))*looseness;
       const looseKit=sec.calls&&role==='drums'&&['snare','lowtom','midtom','hightom','tambourine'].includes(e.type);
       e.offsetMs=+(e.step8===0?Math.max(0,delta):delta+(looseKit?(r()-.58)*23:0)).toFixed(2);
       const strength=(.91+p.touch*.16)*(1+(r()-.5)*(.08+rough*.24)+(accent ? .055:0)+.07*(phrase-.5));
       // The modern catalog shapes every final part together after arranging.
       if(!(spec.genreDNA&&spec.blueprintVersion>=24))e.velocity=+limit(e.velocity*strength*(live?1.055:demo ? .96:1),.015,.95).toFixed(5);
       const last=song.spec.structure!=='simple'&&sec.index===song.sections.length-1&&bar===sec.bars-1;
       if(role==='lead'){
         e.legato=!!(e.legato&&/guitar|steel|slide|whistle|harmonica|fuzz/.test(effDNA.lead)&&r()<.38);
         e.slide=!last&&(!prev||e.step8-prev.step8>1.5||r()<.32);
         e.pick=!last&&(sec.key==='solo'||r()<.54+.39*p.activity);
         if(!last)e.gateFactor=limit(design.gate*(.96+r()*.08)*(live ? .97:1),.48,1.1);
         prev=e;
       }else if(role==='chords'){
         e.strumMs=compKeys?1:Math.round(limit(e.strumMs*(.72+p.touch*.54+r()*.19),4,24));
         if(!last&&compKeys&&/organ|pad/.test(effDNA.comp))e.duration8=Math.min(w-e.step8%w,e.duration8*1.08);
         if(sec.tempo19)e.duration8=Math.min(e.duration8,sec.stopAt-e.step8);
         for(const stop of sec.stops||[])if(e.step8<stop.from)e.duration8=Math.min(e.duration8,stop.from-e.step8);
       }
     }
   }
 }
}
export function performBand(song,scales){
 const profiles=lineup(song.spec), design=leadDesign(song.spec,song.effDNA.primaryStyle.id,song.seed);
 song.players=profiles;
 if(song.study){expression(song,profiles,design);return song;}
 performRhythm(song,profiles);
 if(song.spec.interplay && song.spec.interplay!=='classic'){
   for(const sec of song.sections){
     const w=sec.eighthsPerBar;
     const mode=song.spec.interplay==='auto'?['reply','lock','space'][Math.floor(profiles.chords.signature*3+song.seed+sec.index)%3]:song.spec.interplay;
     sec.interplay=mode;
     const kicks=sec.drumEvents.filter(e=>e.type==='kick');
     for(const e of sec.bassEvents){
       if(kicks.some(k=>k.step8===e.step8))e.velocity*=mode==='lock'?1.27:1.09;
     }
     for(const e of sec.compEvents){
       const busy=sec.leadEvents.some(l=>l.step8<=e.step8&&l.step8+l.duration8>e.step8);
       if(mode==='lock'){
         if(kicks.some(k=>k.step8===e.step8))e.velocity*=1.2;
         else e.duration8*=.65;
       }else if(busy){e.velocity*=mode==='space'?.56:.82;e.duration8*=.74;}
       else e.velocity*=1.16;
     }
     if(mode==='reply'&&sec.compEvents.length){
       for(let bar=1;bar<sec.bars-1;bar+=2){
         const end=(bar+1)*w,at=end-1.5;
         if(sec.leadEvents.some(e=>e.step8<end&&e.step8>=at))continue;
         if(sec.compEvents.some(e=>e.step8<end&&e.step8>=at))continue;
         for(const e of sec.compEvents)if(e.step8<at&&e.step8+e.duration8>at)e.duration8=at-e.step8;
         const last=sec.leadEvents.filter(e=>e.step8<at).at(-1);
         if(!last)continue;
         const tones=sec.chords[bar].map(pc=>48+pc).sort((a,b)=>Math.abs(a-last.midi)-Math.abs(b-last.midi));
         for(let i=0;i<2;i++)sec.compEvents.push({...sec.compEvents[0],step8:at+i*.75,duration8:.55,velocity:.17,chordMidis:[tones[i%tones.length]],answer:true});
       }
       sec.compEvents.sort((a,b)=>a.step8-b.step8);
     }
   }
 }
 arrangeIdioms(song,profiles,stream);
 lockPocket(song);
 if(scales)surfRhythm(song,profiles,stream,scales);
 expression(song,profiles,design);
 // Keep one human offset per shared attack in locked grooves.
 if(song.lockedPocket)for(const sec of song.sections){
   const timing=new Map();
   for(const field of ['drumEvents','bassEvents','compEvents','leadEvents'])for(const e of sec[field]){
     if(!timing.has(e.step8))timing.set(e.step8,e.offsetMs);
     e.offsetMs=timing.get(e.step8);
   }
 }
 return song;
}
