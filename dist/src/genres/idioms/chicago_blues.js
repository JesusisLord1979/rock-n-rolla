import {speak,turnPiano} from './chicago_phrases.js';

const changes='1:7 1:7 1:7 1:7 4:7 4:7 1:7 1:7 5:7 4:7 1:7 5:7'.split(' ');
const vamp=['1:7'];

// Keep the low line on a playable string, folding the low seventh up when
// the player would otherwise need to go below the open sixth string.
function train({sec,bar,root,at,hit,pulse,bass,comp,random,off,beats,final}){
  const low=at(root,40),upright=at(root,30);
  const figure=[0,0,3,0,random()<.42?5:7,3,0,-2];
  pulse(j=>{
    if(final&&j>0)return;
    const back=j%2;
    hit(j,back?'snare':'kick',back?.375:.36,{laybackMs:back?15:5,jitterMs:3});
    if(!back)bass(j,upright,final?beats-.16:1.44,.34);
    if(final){comp(0,[low,low+7],beats-.23,.199);return;}
    const metal=sec.key==='solo'?'ride':'hihat_closed';
    hit(j,metal,back?.228:.19,{laybackMs:6});
    hit(j+off,metal,.144,{laybackMs:10});
    if(back)bass(j+off,upright+(j===1?-2:3),.29,.225);
    for(const [k,t] of [j,j+off].entries()){
      const degree=figure[(j*2+k)%8];
      const pitch=at(low+degree,40);
      const accent=k&&back&&bar%4>=2&&random()<.28;
      comp(t,accent?[pitch,low+12,low+19]:[pitch],k?.29:.55,k?.147:.19,
        {strumMs:accent?7:1,muted:!!k,upstroke:!!k,
          ...(degree===3?{curl:.28}:{}),laybackMs:2,jitterMs:3});
    }
  });
}

// The rhythm section takes the first half of the measure. Leave the
// second half silent under the answer, including on the turnaround.
function stomp({sec,bar,root,at,hit,comp,bass,beats,off,final,motif}){
  const low=at(root,40),upright=at(root,28);
  const long=bar%2===0;
  const phrase=long?[[0,0],[off,3],[1,5],[1+off,3]]:
    motif('pickup')<.5?[[0,0],[1,-2],[1+off,0]]:[[0,-2],[off,0]];
  (sec.stopBars??=[]).push(bar);
  hit(0,'kick',.427,{targetVelocity:109});
  if(final){
    bass(0,upright,1.5,.354);
    comp(0,[low,low+7],1.46,.215);
    return;
  }
  hit(1,'snare',.417,{targetVelocity:108,laybackMs:17});
  if(bar%4===0)hit(0,'ride',.128);
  for(const [t,n] of phrase){
    const length=t===0?.36:.213;
    const lock={laybackMs:6,jitterMs:1.5,muted:true};
    bass(t,at(upright+n,28),length,.344,{...lock,targetVelocity:t?91:108});
    comp(t,[at(low+n,40)],length,.212,{...lock,targetVelocity:t?83:102});
  }
  // A dry unaccompanied backbeat near the end of the singer's breath.
  if(long&&beats>=4&&bar%4!==2)hit(3,'snare',.358,{laybackMs:17});
}

// Sixths are part of the rhythm figure. No ninth voicing or moving
// chromatic line underneath the change to IV or V.
function bounce({bar,root,at,hit,comp,bass,pulse,off,beats,sec,final}){
  const low=at(root,40),upright=at(root,28);
  const line=[0,4,7,9,10,9,7,4];
  const stop=!final&&(bar===0||bar===10);
  if(stop)(sec.stopBars??=[]).push(bar);
  pulse(j=>{
    if((stop&&j>=2)||(final&&j>0))return;
    const back=j%2===1;
    hit(j,back?'snare':'kick',back?.412:.35,{laybackMs:back?8:0});
    hit(j,sec.key==='solo'?'ride':'hihat_closed',back?.218:.152);
    if(!final)hit(j+off,'hihat_closed',.137);
    for(const [i,t] of [j,j+off].entries()){
      if(final&&i)continue;
      bass(t,upright+line[(2*j+i)%8],final?beats-.3:i?.32:.5,i?.248:.335);
      const interval=back?9:7;
      comp(t,[low,low+interval],final?beats-.3:i?.26:.43,i?.139:.196,
        {muted:!final&&!!i,upstroke:!!i,strumMs:5});
    }
  });
}

const rhythm={smokestack:train,spoonful:stomp,darlin:bounce};
export function chicago(spec,roll){
  const style=spec.flavor;
  return {
    home:'1:7',
    ...(style==='spoonful'?{bars:[8,8,8]}:{}),
    chart:()=>style==='darlin'?changes:vamp,
    play(ctx){
      rhythm[style](ctx);
      speak(ctx,style);
      if(!ctx.final&&ctx.spec.soundMode!=='base'){
        if(style==='darlin'&&ctx.bar>=10)turnPiano(ctx,false);
        if(style==='spoonful'&&ctx.bar%4===3&&roll('keys/'+ctx.sec.index)<.63)turnPiano(ctx,true);
      }
    }
  };
}
