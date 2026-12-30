// A sentence can span a hand-off. Each row is one bar, each note gives
// beat, semitones from the home key, length in beats and a physical gesture.
// Half beats follow the player's shuffle, even in a dotted-quarter meter.
const reed=[
  [
    [[0,0,.57,'slap'],[1.5,3,.88,'scoop'],[3.5,10,1.79,'fall']],
    [[1.5,7,.57],[2.5,6,.36,'scoop'],[3,5,.7]]
  ],[
    [[.5,3,1.82,'dip'],[3,0,.28,'chug']],
    [[1.5,5,.49],[2,7,1.48,'breath']]
  ],[
    [[0,7,.53,'slap'],[.5,6,.32,'scoop'],[1,5,.88],[2.5,3,2.09,'fall']],
    [[2.5,0,.61,'chug']]
  ],[
    [[1,10,1.71,'scoop'],[3,7,1.94,'breath']],
    []
  ],[
    [[0,0,.28,'chug'],[.5,0,.24,'chug'],[2.5,3,.9,'scoop']],
    [[.5,10,1.02,'dip'],[2,7,.32],[3,5,.82]]
  ],[
    [[.5,7,.32],[1,10,.87,'dip'],[2.5,12,1.72,'breath']],
    [],
    [[1.5,7,.45,'slap'],[2,5,.34],[2.5,3,1.2,'fall']],
    [[.5,0,.42,'chug'],[2,0,1.42,'breath']]
  ]
];
const strings=[
  [
    [[.5,3,.87,'blue3'],[2,5,.36],[2.5,7,2.27,'hold']],
    [[1.5,10,.43],[2,7,.37],[2.5,3,.93,'blue3']]
  ],[
    [[0,3,.66,'blue3'],[1.5,0,.7],[3.5,12,2.56,'hold']],
    []
  ],[
    [[1,7,.37,'slide'],[1.5,10,.33],[2,12,1.12,'hold']],
    [[1.5,15,.67,'blue3'],[2.5,12,1.12]]
  ],[
    [[0,5,1.22,'slide'],[2,3,.78,'blue3']],
    [[.5,0,.37],[1.5,3,.39],[2,7,1.74,'hold']]
  ],[
    [[.5,10,.4,'slide'],[1,12,1.17],[3,15,1.74,'blue3']],
    [[1,12,.86],[2.5,7,.53],[3.5,3,1.09,'blue3']]
  ],[
    [[1.5,3,.7,'blue3'],[3.5,7,2.76,'hold']],
    [],
    [[0,12,.63],[1,10,.42],[1.5,7,1.1,'slide']],
    [[1.5,5,.47],[2,3,.67,'blue3'],[3.5,0,.55]]
  ]
];

// Second position: the home draw is hole 2. Bend the coloured notes of
// the home scale, even over IV and V. Do not transpose the harp every bar.
function drawNote({lead,spec,random},voice,home,t,n,len,gesture){
  const bite=gesture==='slap',chug=gesture==='chug';
  const vib=gesture==='breath'&&len*spec.beatUnit>=2;
  const detail={harpVib:vib};
  const v=vib?.337:chug?.19:bite?.267:.217+random()*.052;
  let bend=0;
  if(chug||bite||gesture==='split'){
    const other=n===7?10:n===0&&bite?3:7;
    detail.dyad=[home+other];
    detail.dyadMs=bite?Math.floor(42+random()*25):Math.round(len*53000/spec.bpm);
  }else if(['scoop','dip','fall'].includes(gesture)&&[3,6,10].includes(n)){
    detail.bendShape=gesture;
    detail.bendMs=gesture==='scoop'&&len>1.25&&spec.bpm<100
      ?Math.round(191+random()*75):Math.round(61+random()*45);
    bend=gesture==='scoop'?-1-random()*(n===3?.87:.38):gesture==='dip'?-.85:-1.23;
  }
  // A sustained phrase ending already has the Hohner player's own vibrato.
  lead(t,home+n,len,v,bend,0,voice,detail);
}

function pluck({lead,random},voice,home,t,n,len,gesture){
  const detail={pick:true};
  let bend=0,v=.215+random()*.058;
  if(gesture==='hold'){
    bend=-2;v=.35;
    Object.assign(detail,{bendShape:'hold',bendMs:Math.round(182+random()*64),rake:true});
  }else if(gesture==='blue3'){
    bend=.35+random()*.15;
    Object.assign(detail,{bendShape:'blue3',bendMs:Math.round(100+random()*66)});
  }else if(gesture==='slide'){
    bend=-1-random()*.9;
    Object.assign(detail,{bendShape:'slide',bendMs:77});
  }
  if(len>.78)detail.vibratoHz=5.8+random()*.7;
  lead(t,home+n,len,v,bend,len>.78?(gesture==='hold'?.201:.106):0,voice,detail);
}

export function speak(barData,plan){
  const {bar,sec,spec,at,tonic,off,beats,lead,final,random}=barData;
  const {west,swamp,stop,solo,response,trade,roll,handoff}=plan;
  const guitar=west?!response:response;
  const voice=response?(west?'harp':'direct'):null;
  const root=at(tonic,guitar?(west?57:50):55);
  const beat=t=>t%1===.5?t-.5+off:t;
  // A tied note by the other player has the floor until it releases.
  const previous=sec.leadEvents.at(-1);
  const handoffBeat=previous&&(previous.responseVoice??null)!==voice
    ?(previous.step8+previous.duration8-bar*sec.eighthsPerBar)/spec.beatUnit:0;
  function play(t,n,len,gesture){
    if(beat(t)>=beats||beat(t)<handoffBeat)return;
    (guitar?pluck:drawNote)(barData,voice,root,beat(t),n,len,gesture);
  }
  if(final){
    const start=Math.max(0,handoffBeat);
    play(start,guitar?12:0,beats-start-.18,guitar?'slide':'breath');
    return;
  }

  // A short answer in the back half of the stop, with the next chord
  // anticipated on the last offbeat. Leave the other players' accent bare.
  if(stop){
    play(0,0,.53,guitar?null:'slap');
    play(1,7,.47);
    play(2.5,3,.81,guitar?'blue3':'scoop');
    play(3.5,guitar?7:10,1.56,guitar?'hold':'fall');
    return;
  }
  // Let the amp ring across the measure before the piano answers.
  if(west&&guitar&&bar===0){
    play(0,3,.91,'blue3');
    const climb=random()<.5&&root<=64;
    if(climb)play(2.5,10,.48,'slide');
    play(3.5,climb?19:12,2.56,'hold');
    return;
  }
  if(west&&guitar&&(bar===1||bar===8)){
    // Minor IV or dominant V. The piano underneath stays in tune.
    const low=at(barData.root,48);
    const start=bar===1?2:0;
    lead(start,low+14,.62,.205,-1,0,voice,{bendShape:'slide',bendMs:75,
      dyad:[low+barData.third,low+10],dyadMs:Math.round(.56*60000/spec.bpm)});
    if(bar===8)play(3.5,12,2.47,'hold');
    return;
  }
  // Allow an entire measure of breath once the new chord has sounded.
  if(bar===5&&!solo)return;
  if(!guitar&&bar===4&&barData.root===(tonic+5)%12&&random()<.63){
    play(1.5,3,.78,'split');
    play(3.5,10,1.73,'fall');
    return;
  }
  if(swamp&&!guitar&&bar%4===0){
    play(bar===0||random()<.54?.5:0,0,.31,'chug');
    if(random()<.56)play(1.5,0,.32,'chug');
    const colour=random();
    if(colour<.39)play(2.5,3,1.75,'dip');
    else if(colour<.64)play(3,10,1.65,'fall');
    else play(2.5,7,1.87,'breath');
    return;
  }
  if(swamp&&guitar&&bar%2===0){
    play(random()<.73?1.5:.5,3,.76,'blue3');
    if(random()<.56)play(3.5,7,1.26,'slide');
    return;
  }
  // The last beat of the second sentence goes back to the harp, except
  // during a full guitar solo. Alternate the adjacent draw reeds in time.
  if((bar===7&&!handoff||bar===3&&!guitar&&random()<.5)&&beats>=4){
    if(!swamp)play(.5,guitar?3:7,.84,guitar?'blue3':'slap');
    const count=random()<.5?4:6,span=count===4?1:2;
    const pair=random()<.5?[7,10]:[3,5];
    for(let i=0;i<count;i++){
      lead(4-span+i*span/count,at(tonic,55)+pair[i%2],.92*span/count,i%2?.196:.253,0,0,west?'harp':null,{unswung:true});
    }
    return;
  }
  // A glide through a triplet, then a low release before the band turns.
  if(guitar&&bar%4===3&&beats>=4&&(!swamp||solo&&random()<.34)){
    const arrival=random()<.5?7:12;
    play(.5,arrival,1.21,'hold');
    const notes=arrival===7?[7,5,3]:[12,10,7];
    notes.forEach((n,i)=>lead(2+i/3,root+n,.302,.226,-1.21,0,voice,
      {bendShape:'slide',bendMs:66,pick:i===0,unswung:true}));
    play(3,0,.83);return;
  }
  const pool=guitar?strings:reed;
  const lane=(i)=>roll('phrase/'+sec.index+'/'+i+'/'+(guitar?'guitar':'harp'));
  const block=Math.floor(bar/4);
  // Use two complete sentences on a four-bar trade, or a single longer
  // thought. A later verse varies the response to the opening idea.
  const long=(trade===4||handoff)&&lane('long'+block)<.48;
  const start=Math.floor(lane('opening')*5),stride=1+Math.floor(lane('order')*4);
  const index=long?pool.length-1:(start+Math.floor(bar/2)*stride)%5;
  const row=pool[index][bar%(long?4:2)];
  for(const [t,n,len,gesture] of row){
    if(swamp&&row.length>1&&t>=2&&gesture!=='breath')continue;
    if((sec.stopBars?.includes(bar-1)||west&&bar===9)&&t<1.5)continue;
    play(t,n,len,gesture);
  }
}
