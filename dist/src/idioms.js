// One reusable figure family per song. Three pulse patterns in sixteenths,
// a voicing, a normal gate as a fraction of the gap, and a featured player.
// Patterns answer each other in pairs. Compound meters have their own pulse.
const figures={
 surf_rock:['Rake and chop','0268ae 246ace 0368ce','surf',.52,'drums'],
 garage_punk_60s:['Organ jabs','0368c 047abe 0268ae','jab',.61,'chords'],
 classic_arena_rock:['Open fifths','06ac 048e 0368b','power',.95,'drums'],
 yacht_rock:['Soft syncopation','039e 057b 068d','shell',.91,'bass'],
 rockabilly:['Alternating thumb','26ae 046ac 069ce','boom',.56,'bass'],
 ragtime:['Stride skips','4c 47ce 24ac','stride',.60,'chords'],
 bebop:['Offbeat shells','27a 49e 169b','shell',.56,'chords'],
 cool_jazz:['Suspended responses','39 06b 5d','shell',.93,'bass'],
 soul_jazz:['Organ punches','036a 269c 047b','jab',.72,'chords'],
 sanctified_gospel:['Choir responses','068c 48be 089c','choir',.98,'chords'],
 urban_gospel:['Piano answers','079e 036ac 049b','shell',.78,'bass'],
 motown_sound:['Backbeat piano','46ce 47ac 24bc','jab',.51,'bass'],
 neo_soul:['Broken voicings','039b 06d 27be','ripple',.88,'chords'],
 p_funk:['Horn punches','037ad 169b 05abe','jab',.39,'bass'],
 bluegrass:['Bass and chop','048c 0468ce 0478c','boom',.51,'chords'],
 appalachian_folk:['Crosspicking','0268ce 0248ac 0468ae','roll',.9,'chords'],
 honky_tonk:['Bass and strum','048ce 0468c 048ac','boom',.66,'chords'],
 bakersfield_country:['Steel answers','269e 047ad 06bc','ripple',.88,'bass'],
 delta_blues:['Thumb and treble','02468ace 0368bd 048ae','boom',.75,'chords'],
 chicago_blues:['Boogie sixths','02468ace 02468ac 0468ace','boogie',.78,'chords'],
 boom_bap:['Sample cuts','059 036a 08b','slice',.55,'drums'],
 g_funk:['Clavinet pops','037ad 049b 36be','octave',.55,'bass'],
 ny_drill:['Broken minor chords','06b 039d 08e','roll',.85,'bass'],
 thrash_metal:['Gallop','0234678abcef 01345789bcdf 02348abc','chug',.64,'drums'],
 punk_77:['Downstrokes','02468ace 02468ac 0268ace','power',.84,'bass'],
 synthpop:['Octave sequence','02468ace 03478bcf 0268ae','octave',.8,'chords'],
 chicago_house:['Offbeat stabs','26ae 267ae 36abe','stab',.5,'drums'],
 zydeco:['Two-step chops','26ae 246ace 268ce','jab',.48,'chords']
};

function pulses(pattern,meter){
 if(meter==='6/8'){
   const opt=['02468a','0369','035689','026a','24689b','046ab'];
   pattern=opt[parseInt(pattern.slice(-2),16)%opt.length];
 }
 return [...pattern].map(n=>parseInt(n,16)/2).filter(t=>meter==='4/4'||t<6);
}
function atLeast(pc,lo){return lo+(pc-lo%12+12)%12;}
function voicing(chord,kind,i,bar){
 const root=atLeast(chord[0],40), body=chord.map(n=>atLeast(n,51)).sort((a,b)=>a-b);
 const notes=chord.map(n=>atLeast(n,root));
 const fifth=notes.find(x=>x===root+7)??notes[2]??notes.at(-1);
 switch(kind){
  case 'surf':return i%3===0?[root,fifth]:body.slice(-2);
  case 'jab':return body.slice(-2);
  case 'power':return [root,fifth,root+12];
  case 'chug':return i%3===0?[root,fifth]:[root];
  case 'stride':return body;
  case 'shell':return chord.length>=4?[atLeast(chord[1],51),atLeast(chord[3],55)].sort((a,b)=>a-b):body;
  case 'boom':return i%2?body:[i%4===0?root:fifth];
  case 'boogie':return [root,i%4===2?root+9:fifth];
  case 'roll':return [body[(i+bar)%body.length]];
  case 'octave':return [root+[12,24,12,19][i%4]];
  case 'ripple':return i%2?[body.at(-1)+12]:body.slice(0,3);
  case 'choir':return i%2?body.concat(body[0]+12):body;
  case 'slice':return i%2?body.slice(0,2):body;
  default:return body;
 }
}

// Thumb alternates chord root and fifth. Treble answers move independently
// across the beat, including pinches, with a higher thumb register on banjo.
function fingerpick(chord,bar,w,compound,banjo,variant,strength,start){
 const pitches=chord.map(n=>atLeast(n,banjo?62:56)).sort((a,b)=>a-b);
 const root=atLeast(chord[0],banjo?50:40);
 const fifth=atLeast(chord.find(n=>n===(root+7)%12)??chord.at(-1),root);
 const events=[];
 function add(t,pitch,finger,velocity,len){
   if(t>=w)return;
   events.push({step8:start+t,chordMidis:[pitch],duration8:Math.min(w-t,len),
     velocity:velocity*strength,strumMs:1,upstroke:false,finger});
 }
 for(let t=0,i=0;t<w;t+=compound?3:2,i++)
   add(t,i%2?fifth:root,'thumb',i===0?.255:.216,banjo?.75:1.22);
 const answers=compound?[[0,2,4,5],[1,3,5],[0,1,2,4]]:[[0,3,5,7],[1,3,4,7],[0,1,3,5,6]];
 const line=answers[variant];
 line.forEach((t,i)=>{
   const upper=(i+bar+variant)%2;
   add(t,upper?pitches.at(-1):pitches[0],upper?'middle':'index',t%2?.205:.175,Math.min(1.6,(line[i+1]??w)-t));
 });
 return events;
}

const byStep=(a,b)=>a.step8-b.step8;
function breakPart(sec,role,seed,skill){
 const w=sec.eighthsPerBar,bars=sec.bars>=8&&seed%3===0?4:sec.bars>=4?2:1;
 const start8=Math.floor((sec.bars-bars)/2)*w, duration8=w*bars,end=start8+duration8;
 const inside=e=>e.step8>=start8&&e.step8<end;
 if(!sec.leadEvents.some(e=>!inside(e)))return;
 sec.spotlight={role,start8,duration8};
 sec.name+=' · '+({drums:'Drum solo',chords:'Comping break',bass:'Bass break'})[role];
 for(const field of ['leadEvents','compEvents','bassEvents','drumEvents']){
   const keep=field===({drums:'drumEvents',chords:'compEvents',bass:'bassEvents'})[role];
   // Bass and chord features retain percussion. During a drum solo all three
   // pitched parts stop. Clip each ringing note before the player drops out.
   if(keep||field==='drumEvents')continue;
   sec[field]=sec[field].filter(e=>!inside(e));
   for(const e of sec[field])if(e.step8<start8)e.duration8=Math.min(e.duration8,start8-e.step8);
 }
 const first=sec.leadEvents.find(e=>e.step8>=end);
 if(first){first.legato=false;first.prevMidi=first.midi;}
 if(role!=='drums'){
   for(const e of role==='chords'?sec.compEvents:sec.bassEvents)if(inside(e))e.velocity*=1.22;
   return;
 }
 sec.drumEvents=sec.drumEvents.filter(e=>!inside(e));
 const voices=['snare','hightom','midtom','lowtom'];
 const responses=['00112233','30312021','01023012','22001133'];
 const push=(step8,type,velocity)=>sec.drumEvents.push({step8,type,velocity});
 for(let b=0;b<bars;b++){
   const phrase=responses[(seed+b)%responses.length];
   for(let j=0;j<w;j++){
     const t=start8+b*w+j,accent=j%3===0||j===w-1,last=b===bars-1;
     if(j===0||j===w/2||(!last&&j===w-1))push(t,'kick',.39);
     const voice=last&&j>=w-3?voices[4+j-w]:voices[Number(phrase[j])];
     if(!accent&&!last&&(seed+b+j)%5===0)continue;
     push(t,voice,accent?.42:.3);
     if((last||skill>55||j%2===0)&&(!accent||last||j===0))
       push(t+.5,voice,j===w-1?.36:.205);
   }
 }
 if(end<sec.gridEighths&&!sec.drumEvents.some(e=>e.step8===end&&e.type==='crash'))push(end,'crash',.37);
 sec.drumEvents.sort(byStep);
}

export function arrangeIdioms(song,profiles,stream){
 const {spec,sections,effDNA}=song;
 const flavor=spec.arrangementFlavor||'classic';
 const manual=spec.technique==='travis';
 if(flavor==='classic'&&!manual)return;
 const style=effDNA.primaryStyle.id;
 const [label,patterns,kind,gate,feature]=figures[style];
 const options=patterns.split(' ');
 const gear=spec.rhythmGear||effDNA.comp;
 const banjo=gear==='banjo_5string_mylar';
 const canPick=banjo||/guitar|jaguar|acoustic_plucked|muted|nylon|steel|slide|metal/.test(gear);
 const roll=stream([song.seed,style,profiles.chords.id,spec.grooveVariation||0,'figure'].join('/'));
 const pattern=Math.floor(3*roll()),variant=Math.floor(3*roll());
 const usePick=canPick&&(manual||(spec.technique==='auto'&&flavor!=='classic'&&
   (/appalachian|delta_blues/.test(style)||(/bluegrass|rockabilly|honky/.test(style)&&roll()<.58))));
 if(flavor==='classic'&&!usePick)return;
 const seekBreak=flavor==='break'||(flavor==='auto'&&roll()<(style==='surf_rock'?.72:.29));
 const candidates=sections.filter(s=>s.bars>=4&&s.index!==sections.length-1);
 const selected=candidates.find(s=>s.key==='solo')||candidates[Math.floor(candidates.length/2)]||sections.find(s=>s.bars>=4);
 for(const sec of sections){
   const w=sec.eighthsPerBar,final=sec.index===sections.length-1;
   const variation=stream(sec.seed+'/'+profiles.chords.id+'/answer');
   const answer=(pattern+1+Math.floor(variation()*2))%3;
   sec.arrangementFlavor=flavor;
   sec.figure=usePick?'Travis picking':label;
   const comp=[];
   for(let bar=0;bar<sec.bars;bar++){
     const start=bar*w,notes=sec.chords[bar];
     const original=sec.compEvents.filter(e=>e.step8>=start&&e.step8<start+w);
     const quiet=bar<sec.bars/2&&['pickup','build','breakdown'].includes(sec.texture);
     const ending=final&&bar===sec.bars-1;
     const preserve=quiet||ending||(!usePick&&flavor!=='drive'&&flavor!=='sparse'&&
       (bar%4===2||original.some(e=>e.answer)));
     if(preserve){comp.push(...original);continue;}
     const strength=(.68+.32*sec.energy)*(sec.texture==='spotlight'?.85:1);
     if(usePick){
       comp.push(...fingerpick(notes,bar,w,song.meter==='6/8',banjo,bar%4===3?answer:variant,strength,start));
       continue;
     }
     const choice=(bar%4===3||bar%2===1&&sec.texture==='lift')?answer:pattern;
     let times=pulses(options[choice],song.meter);
     if(flavor==='drive'){
       const extra=sec.drumEvents.filter(e=>e.type==='kick'&&e.step8>=start&&e.step8<start+w).map(e=>e.step8-start);
       times=[...new Set([...times,...extra,0,w/2])].sort((a,b)=>a-b);
     }else if(flavor==='sparse'){
       times=times.filter((t,i)=>!i||i===times.length-1&&bar%2);
     }
     times.forEach((t,i)=>{
       const gap=(times[i+1]??w)-t;
       const short=['jab','stab','stride','slice','surf'].includes(kind);
       const duration8=Math.min(short?.82:w,gap*gate);
       const velocity=(i===0?.225:.188)*strength*(t%2===0?1.07:1);
       comp.push({step8:start+t,duration8,chordMidis:voicing(notes,kind,i,bar),
         strumMs:canPick?(gap<1?5:10):1,upstroke:style!=='punk_77'&&!!(t%2),velocity});
     });
   }
   sec.compEvents=comp.sort(byStep);
   if(seekBreak&&selected===sec){
     const role=feature==='drums'&&effDNA.drums==='zero_kit_solo'?'chords':feature;
     breakPart(sec,role,Math.floor(variation()*4294967296),profiles.drums.skill);
   }
 }
}
