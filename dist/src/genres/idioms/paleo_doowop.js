// Leave the middle register open. Long upper lines and a melodic upright
// bass frame an intentionally quiet piano, even on the faster takes.
export function doo(spec,roll){
  const slow=spec.flavor==='ballad';
  const ii=roll('change')<.5;
  return {
    chart(key,index){
      if(key==='bridge')return '4 2m 5m7 1:7 4 4m 2:7 5:7'.split(' ');
      return ['1','6m',ii?'2m':'4','5:7','1','6m',index%2?'2m':'4','5:7'];
    },
    play({bar,sec,motif,random,root,base,next,third,fifth,triad,off,beats,pulse,hit,bass,comp,lead,at,answer,last,final}){
      const bridge=sec.key==='bridge';
      const feature=!bridge&&!final&&bar===sec.bars-2&&(sec.index===1||!slow);
      const stop=!slow&&!bridge&&!final&&!feature&&bar%8===3;
      if(stop)(sec.stopBars??=[]).push(bar);
      if(feature){
        (sec.bassBreaks??=[]).push(bar);
        pulse(j=>bass(j,base+[0,third,fifth,third][j%4],.9,.359));
        if(!slow)bass(beats-1+off,next+1,.32,.278);
        return;
      }
      pulse(j=>{
        if((stop||final)&&j>0)return;
        const strong=j%2===0;
        if(j===0)hit(j,'kick',slow?.12:.183);
        if(!strong)hit(j,slow?'snare':'rim',slow?.137:.206);
        if(slow&&strong)hit(j,'brush_swish',.149);
        if(!slow&&strong||slow&&bridge&&j===2)hit(j,'ride',.125);
        if(slow){
          if(strong)bass(j,base+(j?fifth:0),final?beats-.16:1.83,.346);
          if(answer&&j===3&&!final)bass(3,next+Math.sign(base-next),.84,.266);
        }else{
          const walk=[0,third,fifth,third];
          const note=j===3&&next!==base?next+Math.sign(base-next):base+walk[j%4];
          bass(j,note,stop?.46:final?beats-.1:.8,.348);
        }
        if(stop||final){comp(j,triad,stop?.43:beats-.21,.135);return;}
        if(slow&&strong){
          comp(j,[triad[0]],.76,.139);
          comp(j+1/3,[triad[1]],.57,.12);
          comp(j+2/3,[triad[2]],.61,.119);
        }else if(!strong&&(!slow||answer))comp(j+(slow?0:off),triad,slow?.68:.34,slow?.111:.145);
      });
      // Choose an inversion close to the singer's tessitura. The tenor
      // alone takes the bridge, an octave below the treble instrument.
      const bassline=bridge?49:63;
      const notes=sec.chords[bar].map(n=>at(n,bassline)).sort((a,b)=>a-b);
      const voice=bridge?'tenor':null;
      const crest=notes[motif('arc')<.33?1:2],landing=notes[answer?0:1];
      const sing=(t,m,len,v,cry)=>lead(t,m,len,v,cry?-1-motif('scoop')*.83:0,len>.88?.092:0,voice);
      if(final){sing(0,at(root,62),beats-.11,.225,true);return;}
      if(bridge){
        sing(0,notes[1],1.38,.21,true);
        sing(1+off,crest,.54,.203,false);
        sing(2,notes[answer?0:2],1.84,.238,false);
      }else if(slow){
        sing(0,answer?notes[1]:crest,answer?1.84:2.47,.231,true);
        if(answer)sing(2,notes[2],.86,.188,false);
        if(!last||random()<.5)sing(3,landing,.92,.202,false);
      }else{
        sing(0,landing,.82,.243,true);
        if(stop){sing(2+off,crest,.94,.24,true);return;}
        sing(1+off,crest,.42,.203,false);
        sing(2,notes[1],answer?.88:1.54,.231,false);
        if(answer)sing(3,landing,.95,.207,false);
      }
    }
  };
}
