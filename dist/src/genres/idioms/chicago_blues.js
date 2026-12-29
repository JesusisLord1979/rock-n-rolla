// Two- and four-bar harp / guitar exchanges. No doubled lead lines.
export function chicago(spec,roll){
  const swamp=spec.flavor==='swamp',west=spec.flavor==='west_side';
  const vamp=swamp||!west&&roll('vamp')<.27;
  const trade=spec.structure==='simple'||roll('trade')<.57?2:4;
  const soloHandoff=roll('handoff')<.48;
  const quick=roll('quick change')<.44;
  return {
    home:west?'1m7':'1:7',
    chart(key){
      if(west)return '1m7 4m7 1m7 1m7 4m7 4m7 1m7 1m7 b6:7 5:7 1m7 5:7'.split(' ');
      if(vamp&&key!=='solo')return ['1:7'];
      return ['1:7',quick?'4:7':'1:7',...'1:7 1:7 4:7 4:7 1:7 1:7 5:7 4:7 1:7 5:7'.split(' ')];
    },
    play({bar,sec,random,motif,root,body,third,fifth,base,next,off,beats,pulse,hit,bass,comp,lead,at,answer,final}){
      const solo=sec.key==='solo';
      const response=solo&&soloHandoff||Math.floor(bar/trade)%2===1&&!soloHandoff||(!solo&&Math.floor(bar/trade)%2===1);
      const voice=response?(west?'harp':'jazz'):null;
      const guitar=west?!response:response;
      const floor=at(root,guitar?50:60);
      const stop=!swamp&&!west&&!solo&&bar%6===3;
      if(stop)(sec.stopBars??=[]).push(bar);
      pulse(j=>{
        if((stop&&j>=2)||(final&&j>0))return;
        const strong=j%2===0;
        if(strong)hit(j,'kick',swamp?.227:.383);
        if(!strong)hit(j,swamp?'rim':'snare',swamp?.254:.403);
        if(swamp){
          if(strong){bass(j,base+(j===0?0:fifth),1.4,.326);hit(j,'ride',.136);}
          else hit(j+off,'rim',.121);
          if(strong||answer&&j===1)comp(j+off,[base+12,base+19],.36,.16,{muted:true});
        }else{
          hit(j,'ride',strong?.242:.19);
          if(!strong||!west)hit(j+off,'ride',.158);
          const walk=[0,third,7,west?10:9];
          const target=bar%4===3&&j===3&&base!==next?next+Math.sign(base-next):base+walk[j%4];
          bass(j,target,final?beats-.15:.96,j?.313:.356);
          if(west){
            if(!strong||j===0)comp(j+(j?off:0),body,j?.48:1.4,.165);
          }else{
            const dyad=[base+12,base+12+(strong?7:9)];
            comp(j,dyad,final?beats-.2:.57,.192,{muted:!strong,strumMs:6});
            if(!stop&&(!strong||answer))comp(j+off,dyad,.26,.135,{muted:true});
          }
        }
      });
      const call=motif('high')<.42?10:7;
      const play=(t,n,len,bend=0,v=.276)=>lead(t,floor+n,len,v,bend,len>.72?(guitar?.16:.105):0,voice);
      if(final){play(0,0,beats-.24,-.6);return;}
      if(stop){
        play(0,0,.58);play(1,7,.47,-1);play(2+off,call,.9,-1.3);
      }else if(swamp){
        if(!answer){play(0,call,1.55,-.82,.226);play(2+off,3,.66,-.34,.185);}
        else if(bar%4===1)play(off,0,1.7,-.5,.231);
        else if(random()<.55)play(3,5,.69,-.75,.195);
      }else if(guitar&&bar%4===3){
        // One triplet flourish ends the answer rather than filling every gap.
        play(0,call,.91,-1.9);
        const turn=west?[10,7,3]:[7,third,0];
        turn.forEach((n,i)=>play(2+i/3,n,.288,-1.3));
        play(3,0,.94,-.54);
      }else if(west){
        const crest=motif('crest')<.5?12:10;
        if(!answer){play(0,crest,1.61,-1.84);play(2,7,.56,.98);play(2+off,5,.87,-.25);}
        else {play(off,3,1.08,-.35);play(2,0,1.4,-1.23,.235);}
      }else if(!answer){
        play(0,call,.87,-1.14);play(1,5,.46);play(1+off,3,.76,-.72,.243);
        if(solo||motif('tail')>.52)play(3,7,.85,-1.46);
      }else{
        play(off,3,.59,-.68);play(1+off,0,1.14);
        if(solo||random()<.35)play(3,call,.68,-.82,.219);
      }
    }
  };
}
