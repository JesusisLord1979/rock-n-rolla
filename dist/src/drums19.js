// A drummer's phrase is two measures. Positions are local eighth notes.
// MIDI microtiming is added later by the band performance pass.
const shoes19 = [
 [[0,3,4,5.5],[0,1,4,7]],       // dual fuzz
 [[0,4],[0,3.5,4]],             // dry organ
 [[0,1.5,4,5],[0,3,4,6.5]],    // floor tom
 [[0,2.5,4,5.5],[0,1,4,5.5]],  // surf
 [[0,3,4,7],[0,1.5,4,5]],      // sax
 [[0,4,7],[0,3,5]],            // harp
 [[0,3.5,5],[0,1.5,4,7]],      // tambourine
 [[0,5],[0,3,5.5]],            // half time
 [[0,1,4,5],[0,3,4,5]],        // runaway
 [[0,2,4,6],[0,2,4,6,7]]       // march
];
export function drums19(s,id,r){
 const out=s.drumEvents||(s.drumEvents=[]);
 const start=s.muteUntil??0,limit=Math.min(s.bars*8,s.stopAt??Infinity);
 const opening=s.key==='intro',rush=s.key==='rave';
 const loud=rush||s.key==='solo'||s.key==='chorus';
 const skins={s:'snare',h:'hightom',m:'midtom',l:'lowtom'};
 const pick=bank=>bank[Math.floor(bank.length*r())];
 const fillBank=id===3?['hhmmllss','sshhmmll','hmllhmll']:
   id===9?['ss-sss-s','ss-s-sss']:id===2?['llmmlhml','mlmlssss']:
   ['s-shmlls','ss-s','sshmll','shml','ss-sss','ssmm-l'];
 const signature=pick(fillBank);
 for(let bar=0;bar<s.bars;bar++){
   const base=8*bar,odd=bar%2,final=bar===s.bars-1;
   if(base>=limit||base+8<=start)continue;
   const occupied=new Set();
   function hit(t,type,v){
     const at=base+t,k=t+'/'+type;
     if(t<0||t>=8||at<start||at>=limit||occupied.has(k))return;
     occupied.add(k);
     out.push({step8:at,type,velocity:Math.min(.5,Math.max(.15,v*(.93+.14*r())))});
   }
   function line(type,times,v){
     for(const t of times)hit(t,type,v);
   }
   if(s.key==='outro'&&final){
     hit(0,'kick',.5);hit(0,'snare',.5);hit(0,'crash',.43);continue;
   }
   if(opening&&id===0&&bar===0){
     // Accelerate the pickup then hesitate before the downbeat.
     [0,1,2,2.68,3.34,4,4.5,5,5.47,5.92,6.35,6.76,7.35].forEach((t,i)=>
       hit(t,'snare',.23+i*.017+(i%3===0?.08:0)));
     line('kick',[0,4],.43);continue;
   }
   if(s.breakOnly){
     line('clap',odd?[2,5.5,6]:[2,6],.44);
     for(let t=0;t<8;t++)hit(t,'tambourine',t%2?.32:.205);
     if(bar>=Math.floor(s.bars/2)){
       line('lowtom',[0,1.5,3,4,5],.38);
       if(final)line('snare',[6,6.5,7,7.5],.45);
     }
     continue;
   }
   const next=base+8<limit;
   const fill=limit>=base+8&&((final&&(!opening||id!==1))||
     (bar%4===3&&next&&r()<(loud?.74:.43)))?
       (r()<.55?signature:pick(fillBank)):'';
   const edge=8-fill.length*.5;
   const kicks=rush?[0,2,4,6]:shoes19[id][odd];
   line('kick',kicks,.45);
   if(odd&&loud&&r()<.47)hit(7.5,'kick',.32);
   const back=rush?[1,3,5,7]:id===7&&!loud?[4]:id===9?[0,2,4,6]:[2,6];
   line('snare',back.filter(t=>t<edge),.475);
   if(!odd&&((!bar&&loud)||(rush&&bar%4===0)||(opening&&id===3)))hit(0,'crash',.34);
   if(opening&&id===0&&bar===1)hit(0,'crash',.44);
   if((id===0||id===4||id===8)&&odd&&edge>5)hit(5.5,'snare',.21);
   if(id===1&&odd&&edge>7)hit(7,'rim',.18);
   if(id===3&&odd&&!loud&&edge>6)line('snare',[5,5.5],.31);
   if(id===9)line('snare',[1.5,3,3.5,5.5,7,7.5].filter(t=>t<edge),.255);
   for(let t=0;t<edge;t++){
     const off=t%2===1;
     if(id===2&&!loud){
       hit(t,'lowtom',off?.295:.438);
       if(t===3&&odd)hit(3.5,'midtom',.32);
     }else if(id===9){
       hit(t,off?'lowtom':'pedal_hat',off?.35:.2);
       if(loud&&off)hit(t,'ride',.214);
     }else if(id===7&&!loud){
       if(!off)hit(t,'pedal_hat',.204);
       if(t===3||t===7)hit(t,'lowtom',.295);
     }else if(id===1){
       if(!off||loud)hit(t,'hihat_closed',off?.17:.214);
     }else{
       hit(t,loud||id===3||id===4?'ride':'hihat_closed',off?.17:.248);
       if(id===4&&off&&t%4===3)hit(t,'ride_bell',.193);
     }
     if(id===6||id===5&&loud||rush)hit(t,'tambourine',off?.295:.185);
     else if(id===4&&off)hit(t,'maracas',.248);
     else if(loud&&t%4===2)hit(t,'tambourine',.266);
     if(rush&&off)hit(t+.5,'tambourine',.184);
   }
   for(let j=0;j<fill.length;j++)if(fill[j]!=='-')
     hit(edge+j*.5,skins[fill[j]],.32+.155*j/fill.length);
 }
 out.sort((a,b)=>a.step8-b.step8);
}
