// The band chooses a practical concert key and an entrance independently of
// the melody, tempo and individual takes. Key classes are C=0 through B=11.
import {draw} from '../tempo.js';
import {families} from './archetypes/families.js';

const pools={
  guitar:[4,9,2,7,0,11],open:[7,2,9,0,4,5],horn:[10,5,3,0,8,7],
  piano:[0,5,10,7,3,2],dark:[4,2,0,6,9,11],soul:[5,8,10,3,0,7],
  dance:[5,7,0,2,9,10,3],pop:[0,2,4,5,7,9,10]
};
// Lead pickup, drum pickup, full band, featured bass. A keyboard or horn
// substitutes for the guitar pickup when the front voice is not a guitar.
const entrances={
  recital:[72,0,28,0],combo:[34,14,42,10],porch:[64,6,28,2],
  band:[35,18,37,10],coast:[35,21,32,12],rush:[24,28,45,3],
  groove:[17,23,45,15],floor:[15,38,34,13],ballad:[57,7,31,5]
};
const groups={
  jump_blues:['horn','combo'],early_rnb_club:['soul','band'],paleo_doowop:['soul','ballad'],
  piano_rag:['piano','recital'],jazz_combo:['horn','combo'],jazz_modal:['horn','combo'],
  blues_acoustic:['open','porch'],blues_electric:['guitar','band'],bluegrass:['open','porch'],
  folk:['open','porch'],country:['open','band'],twang:['guitar','band'],rockabilly:['guitar','band'],
  gospel:['soul','ballad'],gospel_modern:['soul','groove'],garage:['guitar','rush'],
  surf:['guitar','coast'],rock:['guitar','band'],psych:['dark','ballad'],punk:['guitar','rush'],
  post_punk:['dark','groove'],indie:['open','band'],metal:['dark','rush'],
  soul:['soul','combo'],rnb:['soul','ballad'],funk:['soul','groove'],disco:['dance','floor'],
  boom_bap:['dance','groove'],g_funk:['dark','groove'],trap:['dark','floor'],drill:['dark','floor'],
  electro:['dance','floor'],breaks:['dance','floor'],house:['dance','floor'],techno:['dark','floor'],
  synth_pop:['pop','floor'],pop:['pop','ballad'],world:['horn','band']
};
const source=new Map();
for(const [name,[style]] of Object.entries(families)){
  if(!groups[name])throw Error('Missing entrance and key pool for '+name);
  if(!source.has(style))source.set(style,name);
}
export function familyOf(spec){return source.get(spec.primaryStyleId)??'pop';}
export function autoKey(spec,seed,family=familyOf(spec)){
  const pool=pools[groups[family][0]];
  return pool[Math.floor(draw(spec.genreId??spec.primaryStyleId,seed,'tonic')*pool.length)];
}
export function openPlan(plan){
  return plan.key==='intro'?{...plan,texture:'full'}:plan;
}
export function playEntrance(sec,spec,seed,family=familyOf(spec)){
  if(sec.key!=='intro'||sec.spotlight||sec.breakOnly)return;
  const id=spec.genreId??spec.primaryStyleId;
  const weights=entrances[family==='surf'&&spec.tempoBand==='slow'?'ballad':groups[family][1]];
  const first=sec.eighthsPerBar;
  const has=events=>events.some(e=>e.step8<first);
  const intimate=['singer_songwriter_folk','singer_songwriter_rock'].includes(id);
  const allowed=[has(sec.leadEvents),!intimate&&has(sec.drumEvents),true,!intimate&&has(sec.bassEvents)];
  let roll=draw(id,seed,'opening')*weights.reduce((total,w,i)=>total+(allowed[i]?w:0),0);
  const choice=weights.findIndex((weight,i)=>allowed[i]&&(roll-=weight)<0);
  const guitar=spec.genreId!=='singer_songwriter_rock'&&['surf','garage','rock','indie','punk','post_punk','psych','metal','twang','folk','country','blues_acoustic','blues_electric','rockabilly'].includes(family);
  const type=[guitar?'guitar_pickup':'lead_pickup','drum_pickup','full_band','bass_hook'][choice];
  sec.entrance=type;
  const downbeat=events=>{
    const e=events[0];
    if(e && e.step8>0 && e.step8<first)e.step8=0;
  };
  if(type==='full_band'){
    downbeat(sec.leadEvents);
    downbeat(sec.drumEvents);
    if(!has(sec.leadEvents)&&!has(sec.drumEvents))downbeat(sec.compEvents);
    return;
  }
  const bars=choice===0 && sec.bars>2 && draw(id,seed,'pickup length')<.28?2:1;
  const end=first*bars;
  const keep=['leadEvents','drumEvents','', 'bassEvents'][choice];
  for(const field of ['leadEvents','compEvents','bassEvents','drumEvents']){
    if(field!==keep)sec[field]=sec[field].filter(e=>e.step8>=end);
  }
  downbeat(sec[keep]);
  if(choice===1){
    const drums=sec.drumEvents.filter(e=>e.step8>=end);
    const surf=family==='surf';
    const types=surf?['floortom','midtom','snare','floortom']:['snare','snare','midtom','lowtom'];
    drums.push({step8:0,type:'kick',velocity:.34});
    for(let j=0;j<4;j++)drums.push({step8:first-2+j*.5,type:types[j],velocity:.21+.045*j});
    sec.drumEvents=drums.sort((a,b)=>a.step8-b.step8);
  }
  for(const field of ['leadEvents','bassEvents']){
    const head=sec[field][0];
    if(head){head.prevMidi=head.midi;head.legato=false;}
  }
}
