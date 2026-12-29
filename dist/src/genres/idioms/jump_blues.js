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
    play({bar,sec,random,motif,root,third,fifth,base,next,triad,off,beats,pulse,hit,bass,comp,lead,at,answer,final}){
      const shout=sec.key==='chorus',solo=['bridge','solo'].includes(sec.key);
      // The front-line take opens with the repeated reed attack. The
      // pianist gets more space, with a short horn reply every four bars.
      const honk=solo||bar%4===2||!piano&&bar%4===0;
      const pianoTurn=piano&&(bar%4===1||bar%4===3);
      const low=at(root,35);
      const tenth=third===3?10:9;
      const line=answer?[0,third,fifth,tenth]:[0,fifth,tenth,fifth];
      const skip=answer?[fifth,third+2,10,third]:[12,third,10,third];
      const sax=at(root,48),brass=at(root,55);
      pulse(j=>{
        if(final&&j>0)return;
        hit(j,'ride',j%2?.28:.215);
        if(j%2){
          hit(j,'snare',.409);hit(j+off,'ride',.19);
        }else hit(j,'kick',.287);
        // Feather a pickup into the next two-bar phrase and answer the
        // horn shout on the skip beat. West Side stays on its slow backbeat.
        if(!final&&j===3&&answer)hit(j+off,'kick',.206);
        if(!final&&shout&&j===2)hit(j+off,'snare',.168);
        const step=line[j%4];
        const walk=bar%2&&j===3&&base!==next?next+Math.sign(base-next):base+step;
        bass(j,walk,.94,.343);
        const lh=low+step;
        comp(j,j===0?[lh,lh+12]:[lh],.45,piano?.218:.164);
        if(!final)comp(j+off,[low+skip[j%4]],.32,piano?.178:.143);
        if(j===1||j===3||pianoTurn&&j===2||final)
          comp(j+(!answer&&j===3?off:0),triad.map(n=>n+7>67?n:n+12),.39,piano?.235:.177);
      });
      if(final){lead(0,sax+12,beats-.28,.321,-.49,.096);return;}
      if(honk||shout){
        // A bark on a low fifth or flat seventh, then a breath. The last
        // phrase changes to the sustained reed with a wide scoop and shake.
        const lowRoot=at(root,44);
        const note=lowRoot+(motif('honk')<.59?10:7);
        const bark=(t,pitch,accent,bend)=>lead(t,pitch,accent?.48:.28,
          accent?.372:.246,bend,0,'honk');
        if(answer){
          bark(0,note,true,-.87);
          bark(1,note,true,-.39);
          bark(1+off,note,false,-.17);
          if(bar%4===3)lead(2,note+12,1.53,.334,-1.42,.255);
          else bark(2+off,lowRoot+third,true,-.63);
        }else{
          bark(0,note,true,-1.04);
          bark(off,note,false,-.29);
          bark(1,note,true,-.58);
          if(shout||solo)bark(2,note,true,-.37);
          lead(2+off,lowRoot+(motif('break')<.48?12:third),1.17,.315,-.97,.19);
        }
      }else if(!pianoTurn){
        const n=motif('top')<.5?12:9;
        lead(0,sax+third,.47,.274,-.44);
        lead(off,sax+7,.3,.238);
        lead(1,sax+n,.94,.288,-.63,.08);
        if(random()<.55)lead(2+off,sax+7,.73,.247);
      }else{
        // The pianist fills the entire gap with octaves and a crushed third.
        comp(2,[low+26],.135,.18);
        comp(2.14,[low+24+third,low+31],.38,.221);
        comp(2+off,[low+29],.32,.199);
      }
      if(beatHit(answer,shout,solo,bar)){
        lead(2,brass+fifth,.47,shout?.309:.245,0,0,'brassStab');
        lead(3+off,brass+third,.3,.246,0,0,'brassStab');
      }
    }
  };
}
function beatHit(answer,shout,solo,bar){return shout||!solo&&answer||solo&&bar%4===3;}
