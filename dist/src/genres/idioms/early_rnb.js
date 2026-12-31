// Keep the left hand on the big beats. The right hand rolls through a close
// inversion in real triplets, even when the eighths in the band swing.
function pocket(ctx,gospel,stop){
  const {sec,bar,at,root,chord,third,fifth,body,base,next,off,beats,pulse,hit,bass,comp,answer,final,motif}=ctx;
  const shout=sec.key==='chorus',pedal=sec.tokens[bar]==='1/5';
  const low=pedal?at(root+7,29):base;
  const upper=[root,root+third,chord[3]??root+fifth].map(n=>at(n,54)).sort((a,b)=>a-b);
  const rising=motif('piano')<.6;
  const key=(t,pitch,len,v)=>comp(t,[pitch],len,v/460,{targetVelocity:v,unswung:true,laybackMs:4,jitterMs:5});
  pulse(j=>{
    if(stop||final){
      if(j)return;
      hit(0,'kick',.37);
      bass(0,low,stop?.45:beats-.2,.33);
      comp(0,body,stop?.48:beats-.18,.218);
      return;
    }
    if(j%2){
      hit(j,'snare',shout?.408:.381,{laybackMs:16,jitterMs:4});
      if(shout)hit(j,'clap',.302,{laybackMs:24,jitterMs:5});
    }else{
      hit(j,'kick',.347);
      const pitch=low+(j&&!pedal?fifth:0);
      bass(j,pitch,1.4,.33);
      key(j,at(pitch,39),gospel?1.14:.74,shout?69:62);
    }
    hit(j,gospel?'ride':'hihat_closed',j%2?.162:.212);
    if(gospel||answer)hit(j+off,gospel?'ride':'hihat_closed',.144);
    if(j===1&&!gospel)hit(j+off,'kick',.252);
    if(j===3)bass(j+off,next+Math.sign(low-next),.29,.229);
    // Leave a breath for the horns at the end of a two-bar sentence.
    if(j===3&&answer&&!gospel)return;
    const lift=(shout?6:0)+(gospel?(j%2?7:1):0)-(sec.key==='bridge'?7:0);
    const order=rising?[0,1,2]:[1,2,0];
    for(let i=0;i<3;i++){
      const tone=order[(i+j%2)%3];
      key(j+i/3,upper[tone],.47,[59,48,54][i]+lift);
    }
  });
}

// A two-beat guitar call. Keep the shape for the second four bars but
// transpose it with the changes. The last pick skates into two strings.
function riff({at,root,third,fifth,lead,off,motif,bar,sec},start){
  const r=at(root,55),dim=fifth===6;
  const ninth=!dim&&(bar%4===1||bar%4===2&&motif('extension')<.5);
  const high=ninth?14:12;
  const inner=ninth?10:9;
  const shell=[r+third,r+inner];
  const count=2+Math.floor(3*motif('length'));
  const climb=motif('direction')<.5;
  const shout=sec.key==='chorus';
  const punch=bar<2||motif('chop')<.38;
  if(punch){
    // On I and IV play 3–6–1. The dominant answers with 3–b7–9.
    lead(start,r+high,.33,shout?.309:.286,0,0,null,{dyad:shell,dyadMs:158});
  }else{
    lead(start,r+(climb?third:12),count===2?.97:.42,.306,climb?-.89:-.55,.072);
  }
  if(count===4)lead(start+off,r+(climb?fifth:inner),.27,.254);
  if(count>=3)lead(start+1,r+(climb?inner:fifth),.39,.29,climb?-.52:0);
  // A third (6–1 or b7–9), or its wider answer in sixths.
  const wide=motif('strings')<.5;
  const pair=wide?(climb?[fifth,12+third]:[third,12]):(climb?[inner,high]:[third,fifth]);
  const bend=-.5-.5*motif('slide');
  lead(start+1+off,r+pair[1],1.2-off,shout?.346:.326,bend,0,null,
    {dyad:[r+pair[0]],dyadMs:225,bendShape:'slide',bendMs:76});
}

function horns({lead,root,at,third,fifth,off,bar,sec,random},start,gospel){
  const r=at(root,50);
  const shout=sec.key==='chorus';
  const swell=bar%4===3&&(bar===3||random()<(gospel?.72:.39));
  if(swell){
    lead(start+off,r+fifth,1.16,.25,0,0,'brassSwell');
    return;
  }
  if(shout||random()<.5)lead(start+off,r+fifth,.29,.24,0,0,'brassStab');
  lead(start+1,r+third,.43,shout?.303:.275,0,0,'brassStab');
  if(shout&&random()<.55)lead(start+1+off,r,.26,.235,0,0,'brassStab');
}

// Two-bar breaths. Anticipate a shared tone on the skip of four, then leave
// the following downbeat to the reed. The last scoop hangs over the return.
function tenor({lead,at,root,third,fifth,tonic,bar,sec,off,beats,motif,answer,last,nextKey,chord},stop){
  const r=at(root,49);
  const sax=(t,pitch,len,v,bend=0,carryBeats=0)=>lead(t,pitch,len,v,bend,len>.8?.115:0,'tenor',
    {bendShape:'scoop',bendMs:112,laybackMs:9,jitterMs:5,carryBeats});
  if(last&&nextKey==='chorus'){
    sax(beats-1,at(tonic+7,60),1,.321,-1.32,.45);
    return;
  }
  if(stop)return;
  if(answer){
    sax(1,r+fifth,.43,.273,-.58);
    if(motif('turn')<.6)sax(1+off,r+third,.29,.243);
    sax(2,r,.86,.296,-.77);
  }else{
    sax(motif('entry')<.5?0:off,r+third,.97,.305,-1.19);
    sax(1+off,r+fifth,.32,.252);
    sax(2,r+(chord[3]!=null?10:9),.68,.285,-.51);
    if(!last){
      const next=sec.chords[bar+1];
      const common=next.find(n=>chord.includes(n))??next[1];
      sax(beats-1+off,at(common,57),1.54-off,.317,-.96);
    }
  }
}

export function early(spec,roll){
  const gospel=spec.flavor==='gospel_club';
  const longStop=roll('hold')<.3;
  return {
    chart(key){
      if(key==='chorus')return ['1','4','4m','1'];
      if(key==='bridge')return '4 4m 1 6:7 2m7 5:7 1 5:7'.split(' ');
      return '1 1:7 4 #4dim 1/5 5:7 4 4m'.split(' ');
    },
    play(ctx){
      const {sec,bar,last,nextKey,beats,final,lead,at,root,third}=ctx;
      const stop=nextKey==='chorus'&&(last||longStop&&bar===sec.bars-2);
      if(stop)(sec.stopBars??=[]).push(bar);
      pocket(ctx,gospel,stop);
      if(final){lead(0,at(root,55)+12,beats-.2,.288,-.75,.129);return;}
      if(sec.key==='bridge'){tenor(ctx,stop);return;}
      if(stop){lead(0,at(root,50)+third,.51,.273,0,0,'brassStab');return;}
      // Two whole bars to the guitarist, two to the section. The stop
      // before the hook replaces the last answer with a single pickup.
      const phase=bar%4;
      if(phase<2){
        const afterSolo=sec.key==='chorus'&&!bar;
        riff(ctx,beats>=4&&(phase||afterSolo)?1:0);
      }else horns(ctx,phase===3&&beats>=4?2:0,gospel);
    }
  };
}
