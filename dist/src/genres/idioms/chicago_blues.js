import {speak} from './chicago_phrases.js';

// The rhythm player frets the low line under a stationary high tonic.
// In the last chorus, squeeze the fifth in before the final band hit.
function turnaround({comp,base,tonic,at,bar,off,sec,third,beats,random},ascending){
  const floor=at(tonic,40),pedal=floor+24;
  if(bar===10){
    const walk=ascending?[12,14,16,17]:[12,10,9,8];
    walk.forEach((n,j)=>comp(j,[floor+n,pedal],j===3?.49:.8,.182,{strumMs:5}));
    if(sec.tokens[11]!=='5:7')comp(3+off,[floor+(ascending?19:7),pedal],.3,.186);
  }else{
    const bass=base+12;
    comp(0,[floor+(ascending?19:7),pedal],1.29,.204,{strumMs:8});
    comp(1+off,[bass+third,bass+10,bass+14],.49,.21,{upstroke:true,slideFrom:-1,slideMs:68});
    if(random()<.61)comp(beats-1,[bass,bass+7],.49,.16,{muted:true});
  }
}

function backing(data,plan){
  const {bar,root,tonic,at,body,third,fifth,base,next,off,beats,pulse,hit,bass,comp,final,random}=data;
  const {stop,west,swamp,vamp,solo,roll}=plan;
  const turn=!west&&!swamp&&!vamp&&bar>=10&&beats>=4&&!final;
  const rise=roll('turnaround/'+data.sec.index)<.36;
  const reach=bar%4===2||random()<.46;
  const shell=!swamp&&!west&&root!==tonic&&(bar===4||bar===8||random()<.63);
  // A little more space under the soloist, even at the same tempo.
  const bright=solo?.165:.196;
  pulse(j=>{
    if(stop&&j>=2||final&&j>0)return;
    const down=j%2===0;
    if(down)hit(j,'kick',swamp?.227:west?.327:.382);
    else hit(j,swamp?'rim':'snare',swamp?.233:west?.342:.416);
    if(final){
      bass(j,base,beats-.2,.338);
      comp(j,west?body:[base+12,base+19,base+24],beats-.19,.202,{strumMs:17});
      return;
    }
    if(stop){
      bass(j,base+(j?fifth:0),.47,.358);
      comp(j,[base+12,base+19],.42,.231,{muted:true,strumMs:7});
      return;
    }
    if(swamp){
      if(down){
        bass(j,base+(j?fifth:0),1.52,.325);
        hit(j,'ride',.138);
        comp(j+off,[base+12,base+19],.38,.162,{muted:true,upstroke:true});
      }else if(random()<.42)hit(j+off,'rim',.119);
      return;
    }
    hit(j,'ride',down?.231:.192);
    if(!down||!west&&random()<.51)hit(j+off,'ride',.146);
    const walk=[0,third,fifth,west?10:9];
    const move=bar%4===3&&j===3&&base!==next;
    const target=move?next+Math.sign(base-next):base+walk[j%4];
    bass(j,target,down?.98:.84,down?.343:.292);
    if(west){
      // Wide, slow piano answers. Keep the minor third clear below the
      // guitarist, then bring the keys forward during the guitar's rest.
      if(j===0)comp(j,body,bar%4===0?2.36:1.63,.149,{strumMs:18});
      else if(j===2)comp(j+off,body.slice(1),1.13,.137,{strumMs:4});
      if(bar===5&&j===3)comp(j+off,[at(root+third,61)],.27,.182);
    }else if(!turn){
      const low=base+12;
      if(shell&&j===0){
        comp(j,[low+third,low+10,low+14],.78,.216,{strumMs:7,slideFrom:-1,slideMs:76});
        return;
      }
      const top=down?(reach&&j===2?10:7):9;
      const dyad=[low,low+top];
      comp(j,dyad,down?.68:.44,down?bright:.154,{muted:!down,strumMs:6});
      if(!down&&random()<(solo?.31:.65))comp(j+off,dyad,.25,.132,{muted:true,upstroke:true});
    }
  });
  if(turn)turnaround(data,rise);
}

export function chicago(spec,roll){
  const swamp=spec.flavor==='swamp',west=spec.flavor==='west_side';
  const drone=swamp||!west&&roll('vamp')<.27;
  const trade=spec.structure==='simple'||roll('trade')<.57?2:4;
  const soloHandoff=roll('handoff')<.48;
  const quick=roll('quick change')<.44;
  return {
    home:west?'1m7':'1:7',
    chart(key){
      if(west)return '1m7 4m7 1m7 1m7 4m7 4m7 1m7 1m7 b6:7 5:7 1m7 5:7'.split(' ');
      if(drone&&key!=='solo')return ['1:7'];
      return ['1:7',quick?'4:7':'1:7',...'1:7 1:7 4:7 4:7 1:7 1:7 5:7 4:7 1:7 5:7'.split(' ')];
    },
    play(data){
      const {sec,bar,final}=data;
      const solo=sec.key==='solo',handoff=solo&&soloHandoff;
      const response=!final&&(handoff||Math.floor(bar/trade)%2===1);
      const stop=!final&&!swamp&&!west&&!solo&&(bar===3||bar===9&&roll('stop/'+sec.index)<.48);
      if(stop)(sec.stopBars??=[]).push(bar);
      const plan={solo,west,swamp,vamp:drone&&!solo,roll,trade,handoff,response,stop};
      backing(data,plan);
      speak(data,plan);
    }
  };
}
