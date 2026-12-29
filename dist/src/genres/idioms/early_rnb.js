// The altered fourth resolves upward. The keyboard holds tonic over the
// fifth while the bass sustains the dominant, then the band cuts for the hook.
export function early(spec,roll){
  const gospel=spec.flavor==='gospel_club';
  const longStop=roll('hold')<.3;
  return {
    chart(key){
      if(key==='chorus')return ['1','4','4m','1'];
      if(key==='bridge')return '4 4m 1 6:7 2m7 5:7 1 5:7'.split(' ');
      return '1 1:7 4 #4dim 1/5 5:7 4 4m'.split(' ');
    },
    play({bar,sec,random,motif,root,third,fifth,base,next,body,off,beats,pulse,hit,bass,comp,lead,at,answer,last,final,nextKey}){
      const anticipation=nextKey==='chorus'&&(last||longStop&&bar===sec.bars-2);
      const shout=sec.key==='chorus';
      const pedal=sec.tokens[bar]==='1/5';
      const low=pedal?at(root+7,29):base;
      const sting=at(root,55),brass=at(root,48);
      if(anticipation)(sec.stopBars??=[]).push(bar);
      pulse(j=>{
        if((anticipation||final)&&j>0)return;
        if(j%2===1)hit(j,'snare',shout?.398:.367);
        if(j%2===0)hit(j,'kick',.347);
        if(!anticipation&&!final){
          hit(j,gospel?'ride':'hihat_closed',j%2?.162:.212);
          if(gospel||answer)hit(j+off,gospel?'ride':'hihat_closed',.144);
          if(j===1&&!gospel)hit(j+off,'kick',.252);
        }
        if(j%2===0)bass(j,low+(j&&!pedal?fifth:0),final?beats-.2:anticipation?.45:1.4,.33);
        if(!anticipation&&!final&&j===3)bass(j+off,next+Math.sign(low-next),.29,.229);
        if(anticipation||final){comp(j,body,anticipation?.54:beats-.18,.218);return;}
        if(gospel){
          comp(j,body,1/2,j%2?.141:.178);
          if(j%2===0)comp(j+off,body.slice(-2),.26,.127);
        }else if(j%2||j===0)comp(j+(j?off:0),body,.34,.202);
      });
      if(final){lead(0,sting,beats-.2,.288,-1.15,.129);return;}
      if(anticipation){
        lead(0,brass+third,.51,.273,0,0,'brassStab');
        if(last)lead(beats-1,sting+7,.83,.301,-1.73,.077);
        return;
      }
      const peak=motif('peak')<.44?10:12;
      if(!answer||shout){
        // The call resolves before the off-beat brass response.
        lead(0,sting+third,.79,.275,-.54);
        lead(1,sting+fifth,.43,.284,-.4);
        lead(1+off,sting+peak,.96,.313,-1.84,.165);
        lead(3,brass+third,.46,.273,0,0,'brassStab');
        if(shout)lead(3+off,brass+fifth,.3,.224,0,0,'brassStab');
      }else{
        lead(0,brass+fifth,gospel?.9:.46,.238,0,0,gospel?'brassSwell':'brassStab');
        if(!gospel)lead(off,brass+third,.3,.21,0,0,'brassStab');
        lead(1+off,sting+fifth,.57,.284,-1.16);
        lead(2+off,sting+third,.29,.239,random()<.5?-.65:.35);
        lead(3,sting,.86,.277,-1.47,.143);
      }
    }
  };
}
