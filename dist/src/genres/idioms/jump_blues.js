// Left hand doubles only the first attack of each pulse. The right hand and
// the brass section answer around the tenor instead of playing a block pad.
export function jump(spec,roll){
  const piano=spec.flavor==='boogie';
  const aaba=roll('form')<.42;
  return {
    home:'1:6',
    ...(aaba?{keys:['verse','verse','bridge','verse','solo','chorus'],bars:[8,8,8,8,8,8]}:{}),
    chart(key){
      if(key==='bridge')return '3:7 3:7 6:7 6:7 2:7 2:7 5:7 5:7'.split(' ');
      if(aaba)return '1:6 6:7 2m7 5:7 4:7 b5dim 1:6 5:7'.split(' ');
      return ['1:7',roll('quick')<.4?'4:7':'1:7',...'1:7 1:7 4:7 4:7 1:6 6:7 2m7 5:7 1:6 5:7'.split(' ')];
    },
    play({bar,sec,random,motif,root,third,fifth,base,next,off,beats,pulse,hit,bass,comp,lead,at,answer,final}){
      const shout=sec.key==='chorus',solo=['bridge','solo'].includes(sec.key);
      // The front-line take opens with the syncopated reed hook. The
      // pianist gets more space, with a short horn reply every four bars.
      const honk=solo||bar%4===2||!piano&&bar%4===0;
      const pianoTurn=piano&&(bar%4===1||bar%4===3);
      const low=at(root,35);
      const sixth=third===3?8:9;
      const line=answer?[0,third,fifth,sixth]:[0,fifth,sixth,fifth];
      const skip=answer?[fifth,third+2,10,third]:[12,third,10,third];
      const sax=at(root,48),brass=at(root,55);
      const punches=shout&&bar>=sec.bars-4&&!final;
      const pianoSolo=solo&&(piano?bar%4===1:bar%4===3);
      const shell=[third,sec.tokens[bar].endsWith(':6')?sixth:10,14]
        .map(n=>at(root+n,55)).sort((x,y)=>x-y);
      const stab=t=>comp(t,shell,.31,.19,{targetVelocity:(piano?84:69)+(shout?6:0),strumMs:4});
      pulse(j=>{
        if(final&&j>0)return;
        const back=j%2===1;
        const lift=shout?4:0;
        const ride=back?86+lift:64+lift;
        hit(j,'ride',.24,{targetVelocity:ride,jitterMs:2});
        if(back){
          hit(j,'pedal_hat',.26,{targetVelocity:86+lift});
          hit(j,'snare',.409,{targetVelocity:108+lift+Math.floor(random()*4)});
          if(!final){
            hit(j+off,'ride',.19,{targetVelocity:Math.round(ride*.75),pocketMs:11,jitterMs:1.5});
            if(random()<(answer?.68:.38))
              hit(j+off,'snare',.16,{targetVelocity:41,ghost:true,pocketMs:7});
          }
        }else hit(j,'kick',.287);
        if(!final&&j===3&&answer)hit(j+off,'kick',.206);
        const step=line[j%4];
        const turn=j===3&&answer&&base!==next;
        const pop=!turn&&back&&random()<(shout?.34:.16);
        const walk=turn?next+Math.sign(base-next):base+step+(pop?12:0);
        const pickup=back&&j+off<beats&&random()<(answer?.36:.19);
        bass(j,walk,final?beats-.28:pickup?.47:.76+.08*random(),.33,
          {targetVelocity:pop?110:back?98:87,jitterMs:1.5});
        if(pickup)bass(j+off,j===3?next+1:base+step,.14,.15,
          {targetVelocity:50,muted:true});
        const lh=low+step,hand={laybackMs:5.5,jitterMs:1};
        comp(j,j===0?[lh,lh+12]:[lh],.45,piano?.218:.164,hand);
        if(!final&&!(pianoSolo&&j>=2))
          comp(j+off,[low+skip[j%4]],.31,piano?.178:.143,hand);
        if(final)comp(0,shell,beats-.23,.18,{strumMs:9});
        else if((j===1&&(answer||shout||piano))||(j===3&&!pianoSolo&&!pianoTurn))stab(j===1?j+off:j);
      });
      if(pianoSolo&&!final){
        // A rolled right-hand octave answers the previous sax line. Keep
        // the pianist's left hand on the pulse under the flutter.
        const top=at(root+fifth,59);
        for(let k=0;k<8;k++)comp(2+k/4,[top+(k%2)*12],.21,.18,
          {unswung:true,targetVelocity:(k%2?84:75)-k});
        lead(0,sax+third,.66,.244,-.57);
        lead(1,sax+7,.52,.282,-.64);
        return;
      }
      if(punches){
        // Keep reed and brass together on the anticipations, then leave
        // air before the next shout. The last bar resolves separately.
        const riff=answer?[[off,fifth],[1+off,third],[3,0]]:[[1+off,third],[3,fifth]];
        for(const [t,n] of riff){
          if(t>=beats)continue;
          const note=at(root+n,53);
          lead(t,note,.35,.319,-.51,0,'honk',{pocketMs:4,bendMs:68});
          lead(t,note,.35,.238,0,0,'brassStab',{pocketMs:4});
        }
        return;
      }
      if(final){lead(0,sax+12,beats-.28,.321,-.49,.15,null,{bendMs:81});return;}
      if(honk||shout||bar===0){
        // The front line states a short hook, then answers on the sustained
        // tenor. Leave a longer gap for the pianist in the boogie take.
        const lowRoot=at(root,44);
        const fall=motif('honk')<.5;
        const pitches=fall?[7,10,7]:[3,4,7,9];
        const times=fall?[0,1,1+off]:[0,off,1,1+off];
        pitches.forEach((degree,i)=>{
          const strong=times[i]%1===0;
          lead(times[i],lowRoot+degree,strong?.45:.28,strong?.355:.261,
            strong?-.61:-.42,0,'honk',{bendMs:strong?82:66});
        });
        if(!piano||solo||shout||!bar){
          lead(2+off,lowRoot+(answer?10:12),1.21,.315,-.57,.16,null,{bendMs:88});
        }
        if(!bar&&!solo&&!shout){
          lead(2,brass+fifth,.38,.228,0,0,'brassStab');
          lead(3+off,brass+third,.27,.219,0,0,'brassStab');
        }
      }else if(!pianoTurn){
        const n=motif('top')<.5?12:9;
        lead(0,sax+third,.47,.274,-.44);
        lead(off,sax+7,.3,.238);
        lead(1,sax+n,.94,.288,-.63,.14);
        if(random()<.55)lead(2+off,sax+7,.73,.247);
      }else{
        // The pianist fills the entire gap with octaves and a crushed third.
        comp(2,[low+26],.135,.18);
        comp(2.14,[low+24+third,low+31],.38,.221);
        comp(2+off,[low+29],.32,.199);
      }
      if(!shout&&!solo&&bar%4===0&&random()<.45)
        lead(2+off,brass+third,1.22,.166,0,0,'brassSwell');
      if(beatHit(answer,shout,solo,bar)){
        lead(2,brass+fifth,.47,shout?.309:.245,0,0,'brassStab');
        lead(3+off,brass+third,.3,.246,0,0,'brassStab');
      }
    }
  };
}
function beatHit(answer,shout,solo,bar){return shout||!solo&&answer||solo&&bar%4===3;}
