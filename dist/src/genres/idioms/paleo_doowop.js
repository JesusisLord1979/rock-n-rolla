import {chartFor} from '../../arrangement.js';

// The three backing singers share one narrow register. Prefer ordinary triads,
// omit the root on a dominant, and let a seventh move down into the next chord.
// When a transposition requires B natural outside C4–Bb4, choose an extra
// chord tone or a sixth/ninth that keeps the singers close to their last notes.
function closeVoices(chord,previous,split){
  const [r,third,fifth,colour]=chord;
  const minor=(third-r+12)%12===3;
  const dominant=!minor&&(colour-r+12)%12===10;
  const preferred=split?[r,third,(r+9)%12]:
    dominant?[third,fifth,colour]:[r,third,colour??fifth];
  const pool=[...new Set([...preferred,...chord,(r+2)%12,(r+9)%12])]
    .filter(n=>n<11).sort((a,b)=>a-b);
  let best,bestCost=Infinity;
  for(let a=0;a<pool.length-2;a++)for(let b=a+1;b<pool.length-1;b++)for(let c=b+1;c<pool.length;c++){
    const parts=[pool[a],pool[b],pool[c]];
    const notes=parts.map(n=>60+n);
    let cost=parts.filter(n=>!preferred.includes(n)).length*16;
    for(let i=0;i<3;i++){
      if(i && notes[i]-notes[i-1]<2)cost+=20;
      if(previous){
        const steps=Math.abs(notes[i]-previous[i]);
        cost+=steps+Math.max(0,steps-2)*2;
      }
    }
    if(cost<bestCost){best=notes;bestCost=cost;}
  }
  return best;
}

function backbeat({hit,pulse,spec,beats,final,motif},slow,bridge,stop){
  function strike(t,type,vel){
    const detail={targetVelocity:vel};
    if(type==='brush_swish')detail.duration8=.85*spec.beatUnit;
    hit(t,type,vel/240,detail);
  }
  strike(0,'kick',slow?48+Math.floor(6*motif('heel')):60);
  pulse(j=>{
    if((stop||final)&&j>0)return;
    if(j%2)strike(j,slow?'snare':'rim',slow?46+Math.floor(7*motif('tap'+j)):55);
    else if(slow)strike(j,'brush_swish',52+Math.floor(7*motif('stir'+j)));
    if(bridge&&(j===0||j===2))strike(j,'ride',j?43:40);
  });
  if(bridge&&beats>2+2/3)strike(2+2/3,'ride',38);
}

function keys({at,comp,pulse,chord,beats,final,tonic,off},slow,turn,stop,dominant){
  if(final&&slow){
    const base=at(tonic,42);
    comp(0,[0,12,16,21,24].map(n=>base+n),beats-.12,.142,{strumMs:45,laybackMs:0,jitterMs:0});
    return;
  }
  function inversion(notes){
    const [r,third,fifth,seventh]=notes;
    return [r,third,seventh??fifth].map(n=>at(n,54)).sort((a,b)=>a-b);
  }
  const notes=inversion(chord);
  if(stop||final){comp(0,notes,stop?.39:beats-.12,.14);return;}
  pulse(j=>{
    const tones=dominant&&j>=2?inversion(dominant):notes;
    if(!slow){
      if(j%2)comp(j+off,tones,.37,.146);
      return;
    }
    for(let i=0;i<3;i++){
      const t=j+i/3;
      if(t>=beats || (turn&&j===beats-1&&i>0))continue;
      const v=(j%2?44:54)+(i?-3:5);
      comp(t,[tones[i]],.62,v/460,{targetVelocity:v,laybackMs:0,jitterMs:8});
    }
  });
}

function upright(ctx,slow,turn,feature,stop,split){
  const {bass,at,root,tonic,beats,off,pulse,bar,sec,last,nextKey,final,third,fifth}=ctx;
  const pitch=n=>at(n,39);
  const pluck=(t,m,len,v)=>bass(t,m,len,v/290,{targetVelocity:v});
  const base=pitch(root);
  // In the bounce the low voice takes over after the stop on four
  // and sets up the bridge on eight. Keep the little climb in E2–C3.
  if(!slow&&!final&&sec.key!=='bridge'&&beats>=4&&(bar+1)%4===0){
    (sec.bassPickups??=[]).push(bar);
    const floor=Math.max(40,Math.min(44,base));
    pluck(0,base,stop?.57:1.4,85);
    [2,2+off,3,3+off].forEach((t,i)=>pluck(t,floor+[0,2,4,4][i],i===3?.31:.37,[81,73,79,68][i]));
    return;
  }
  if(final||stop){pluck(0,base,stop?.57:beats-.08,85);return;}
  if(feature){
    (sec.bassBreaks??=[]).push(bar);
    pulse(j=>pluck(j,pitch(root+[0,third,fifth,9][j%4]),.94,84-j*3));
    if(beats>=4)pluck(3+off,pitch(root+10),.32,68);
    return;
  }
  if(!slow){
    const walk=[0,third,fifth,third];
    pulse(j=>pluck(j,pitch(root+walk[j%4]),.87,j===0?89:80));
    return;
  }
  // The time left by the short backing-vowel release exposes the last two
  // pickups. The bridge moves to IV, so descend by half steps into that bass.
  const intoBridge=last && nextKey==='bridge';
  if(turn&&beats===4){
    (sec.bassBreaks??=[]).push(bar);
    const steps=intoBridge?[0,2,0,-1]:[0,0,2,4,4];
    const time=intoBridge?[0,2,2+off,3+off]:[0,2,2+off,3,3+off];
    steps.forEach((interval,i)=>{
      const t=time[i];
      const m=interval===-1&&base===39?50:base+interval;
      pluck(t,m>53?m-12:m,i===0?1.82:(time[i+1]??4)-t-.026,[87,80,75,77,67][i]);
    });
    return;
  }
  pluck(0,base,Math.min(1.82,beats-.15),88);
  const bassFifth=base+fifth>53?base+fifth-12:base+fifth;
  if(beats>2)pluck(2,split?pitch(tonic+7):bassFifth,Math.min(1.45,beats-2),80);
  const target=pitch(last?(intoBridge?tonic+5:tonic):sec.chords[bar+1][0]);
  if(beats>=3)pluck(beats-1+off,target+(target>base&&target>39?-1:1),.32,70);
}

// The upper line sings in two-bar sentences. Late pickups lean into a
// shared pitch over the next downbeat, leaving the backing answer in space.
function sing(ctx,slow,bridge,stop,turn,dominant,arc){
  const {spec,lead,bar,sec,chord,motif,at,beats,last,final,off}=ctx;
  const voice=bridge?'tenor':null;
  const top=spec.library17 && spec.library17!=='auto'?spec.library17:spec.topVoice;
  const [low,high]=bridge?[55,68]:top==='clean'?[55,65]:top==='jazz'?[55,67]:[62,75];
  const tones=notes=>notes.map(n=>at(n,low)).filter(n=>n<=high).sort((a,b)=>a-b);
  const pool=tones(chord);
  const highNote=pool.at(-1),lowNote=pool[0],middle=pool[Math.floor(pool.length/2)];
  const reprise=bar>=4;
  const apex=(motif('flight'+reprise)<.46 || bridge)?highNote:middle;
  const opening=arc>.5?middle:lowNote;
  const atHome=at(chord[0],low);
  function note(t,m,len,v,cry=false,grace=false){
    const bend=cry?-.4-.45*motif('breath'+bar+'/'+t):0;
    lead(t,m,len,v,bend,0,voice,{
      ...(cry?{bendShape:'scoop',bendMs:bridge?150:145}:{}),
      breathSwell:bridge&&!grace,modulate:!grace,laybackMs:bridge?25:28,jitterMs:6,grace
    });
  }
  function grace(t,target){
    const neighbour=target-2<low?target+2:target-2;
    note(t,neighbour,slow?.099:.135,.158,false,true);
  }
  if(final){
    const home=atHome<=high?atHome:opening;
    note(0,home,beats-.14,.227,true);
    return;
  }
  if(stop){note(0,opening,.52,.238,true);return;}
  const odd=bar%2===1;
  if(bridge&&beats>=4){
    // Inhale on the last beat of the long call. Every other call anticipates
    // the next harmony, allowing a second, longer breath before the reply.
    if(!odd){
      note(0,opening,1.24,.241,true);
      grace(1+off-.16,apex);
      note(1+off,apex,1.08,.224);
      if(bar%4===2&&!last){
        const target=tones(sec.chords[bar+1])[0];
        note(3+off,target,1.12,.212);
      }
    }else{
      const entry=bar%4===3?2:1;
      note(entry,middle,1.15,.239,true);
      if(entry===1)note(2+off,lowNote,.84,.22);
    }
    return;
  }
  if(!odd){
    // Answer the opening's short, low call with a higher sustained phrase.
    // A bridge solo leans into the third or seventh ahead of the return.
    const held=reprise && bar%4===0 && beats>=4;
    const long=bridge||motif('hold'+bar)<.4;
    const entry=held||bar%4?apex:opening;
    const delay=bar%4===2 && !dominant && motif('space'+bar)<.5?off:0;
    note(delay,entry,held?2+off:long?1.55:.89,held?.27:.255,true);
    if(!held&&beats>=3){
      const answer=dominant?tones(dominant).at(-1):bar%4===0?apex:lowNote;
      const t=bridge&&!delay?1+off:2;
      if(!reprise||bridge)grace(t-.15,answer);
      note(t,answer,.78,.216);
    }
    if(!last&&beats>=3&&!dominant){
      const next=tones(sec.chords[bar+1]);
      const common=next.filter(n=>pool.includes(n));
      const choices=common.length?common:next;
      const carry=choices[Math.floor(motif('carry'+bar)*choices.length)];
      note(beats-1+(held?1/3:off),carry,slow?1.29:1.16,.228);
    }
  }else{
    const t=beats>2?reprise?1:1+off:1;
    const target=reprise?middle:apex;
    if(bridge||bar%4===1)grace(t-.16,target);
    note(t,target,turn?.85:reprise?1.7:1.16,.233,bridge);
    if(!turn&&beats>=4&&(!reprise||bridge)){
      const late=motif('response')<.5?lowNote:middle;
      note(3,late,last?.65:.91,.206,true);
    }
  }
}

export function doo(spec,roll){
  const slow=spec.flavor==='ballad';
  const arc=roll('melody');
  let previous;
  return {
    home:slow?'1:6':'1',
    ...(!slow?{keys:['verse','verse','bridge','verse'],bars:[8,8,8,8]}:{}),
    chart(key){
      if(key==='bridge')return '4 4m 1 1:7 4 4m 2:7 5:7'.split(' ');
      if(key==='outro')return '1 6m 4 1:6'.split(' ');
      return '1 6m 4 5:7 1 6m 2m7 5:7'.split(' ');
    },
    play(ctx){
      const {bar,sec,final,tonic,beats,oohs,chord}=ctx;
      const bridge=sec.key==='bridge',tag=sec.key==='outro';
      if(slow&&tag)sec.name='Tag';
      const feature=!slow&&!bridge&&!final&&bar===5;
      const turn=slow&&!final&&(bar+1)%4===0;
      const stop=!slow&&!bridge&&!final&&bar%8===3;
      const split=slow&&tag&&bar===2&&beats>=4;
      if(feature){upright(ctx,slow,turn,true,false,false);return;}
      if(stop)(sec.stopBars??=[]).push(bar);
      // The penultimate bar changes on beat three. Hold the three common
      // pitches of IV6 and V9 while the piano and upright make the change.
      let dominant=null;
      if(split){
        const next=chartFor({tokens:['5:7']},tonic);
        dominant=next.chords[0];
        sec.chordNames[bar]+=' / '+next.chordNames[0];
      }
      if(!stop&&(sec.key==='verse'||tag)){
        const start=final?1/3:1;
        const len=Math.min(beats-start,final?3.55:turn?2.15:2.85);
        previous=closeVoices(chord,previous,split);
        if(len>0)oohs(start,previous,len,final);
      }
      backbeat(ctx,slow,bridge,stop);
      upright(ctx,slow,turn,false,stop,split);
      keys(ctx,slow,turn,stop,dominant);
      sing(ctx,slow,bridge,stop,turn,dominant,arc);
    }
  };
}
