// Original phrases use chord-relative degrees throughout. On the dominant,
// avoid a tonic-based seventh rubbing against the chord's major third.
function voice(ctx,guitar){
  const {at,root,lead,random}=ctx;
  return (t,n,len,shape='',accent=false)=>{
    const anchor=guitar?53:60;
    let pitch=at(root+n,anchor);
    if(n>=7&&pitch+12<=(guitar?75:79))pitch+=12;
    const strength=accent?.322:.242+random()*.031;
    const detail={pick:guitar};
    let amount=0;
    if(guitar){
      if(shape==='blue3'){
        amount=.25+.1*random();
        Object.assign(detail,{bendShape:'blue3',bendMs:91});
      }
      if(shape==='slide'){
        amount=-.48-.25*random();
        Object.assign(detail,{bendShape:'slide',bendMs:78,rake:accent});
      }
    }else{
      detail.harpVib=len>=1.36;
      if(shape==='scoop'&&pitch>60){
        amount=-.35-.15*random();
        Object.assign(detail,{bendShape:'scoop',bendMs:66+Math.floor(44*random())});
      }
      detail.laybackMs=9;
    }
    lead(t,pitch,len,strength,amount,guitar&&len>.55?.08:0,guitar?'direct':null,detail);
  };
}

function whistle(ctx){
  const {bar,off,beats,random,sec}=ctx;
  const part=bar%4;
  if(part>=2)return;
  const harp=voice(ctx,false);
  const lifted=sec.key==='solo';
  if(part===0){
    const call=random()<.54?10:7;
    harp(0,call,1.8+random()*.45,call===10?'scoop':'',true);
    if(lifted||random()<.49)harp(2+off,5,.49);
    if(beats>=4)harp(3+off,10,1.47,'scoop',true);
  }else{
    const start=1+off;
    harp(start,3,.49,'scoop');
    if(lifted)harp(2+off,5,.31);
    harp(lifted?3:2+off,random()<.48?0:7,lifted?.87:1.21,'',true);
  }
}

function silenceAnswer(ctx){
  const {bar,off,beats,random}=ctx;
  const guitar=bar%2===1;
  const play=voice(ctx,guitar);
  const start=beats>=4?2:Math.max(0,beats-1);
  if(guitar){
    if(bar%4===1){
      play(start,3,.29,'blue3',true);
      play(start+off,5,.26);
      play(start+1,3,.27,'blue3');
      play(start+1+off,0,.41);
    }else{
      play(start+off,10,.37,'slide',true);
      play(start+1,0,.67);
    }
  }else if(bar%4===0){
    play(start,10,.65,'scoop',true);
    play(start+1,random()<.63?0:7,.82);
  }else{
    play(start+off,3,1.42,'scoop',true);
  }
}

function trading(ctx){
  const {bar,sec,off,random,third}=ctx;
  const guitar=!!(bar%2),play=voice(ctx,guitar);
  const start=sec.stopBars?.includes(bar)?2:random()<.26?off:0;
  const allowed=sec.tokens[bar]==='4:7'?[0,7]:sec.tokens[bar]==='5:7'?[0,7,10]:[0,7,10,3];
  const color=allowed.length===2?7:allowed.at(-1);
  const line=random()<.5?[color,7,0]:[0,color,7];
  if(start===0&&line[0]===line[1])line[0]=0;
  play(start,line[0],.39,guitar?'slide':line[0]===10||line[0]===3?'scoop':'',true);
  play(start+off,line[1],.28,line[1]===3?(guitar?'blue3':'scoop'):'');
  play(start+1,line[2],.71,'',true);
  if(start<1&&random()<.67){
    const ending=allowed.length===4&&guitar?third:allowed[0];
    play(3+off,ending,.31,guitar?'slide':'');
  }
}

export function speak(ctx,style){
  if(ctx.final)return;
  if(style==='smokestack')whistle(ctx);
  else if(style==='spoonful')silenceAnswer(ctx);
  else trading(ctx);
}

export function turnPiano({lead,root,at,beats},quiet){
  const low=at(root,54);
  const steps=quiet?4:6;
  for(let i=0;i<steps;i++){
    const t=quiet?1+i*.23:Math.max(0,beats-2)+i/3;
    const n=quiet?[7,12][i%2]:[4,7,12,10,7,4][i];
    lead(t,low+n,quiet?.21:.29,quiet?.107:.158,0,0,'livingPiano',
      {unswung:true,laybackMs:5,jitterMs:2});
  }
}
