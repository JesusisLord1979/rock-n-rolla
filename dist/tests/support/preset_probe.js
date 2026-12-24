// Isolated velocity calibration fixture from the v0.21 specialist tests.
export function probe(role,pitch) {
  const tracks={};
  for(const [key,channel] of [['lead',0],['chords',1],['bass',2],['drums',9]]){
    const events=[
      {tick:0,order:2,type:'cc',channel,controller:0,value:0},
      {tick:0,order:3,type:'cc',channel,controller:32,value:0},
      {tick:0,order:4,type:'program',channel,program:0}
    ];
    for(const [tick,velocity] of [[0,68],[480,102]]){
      events.push({tick,order:30,type:'noteOn',channel,pitch,velocity},
        {tick:tick+390,order:20,type:'noteOff',channel,pitch,velocity:0});
    }
    tracks[key]={name:role,channel,events,patch:{},noteCount:2};
  }
  return {tracks,ppq:480,tempo:120,endTick:960,meterNum:4,meterDenPow:2};
}
