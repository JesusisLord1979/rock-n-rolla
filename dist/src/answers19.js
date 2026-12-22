// Second player for each garage band. Time and gate lengths use eighth notes.
export function answers19(s,id,r){
  const events=s.compEvents||(s.compEvents=[]);
  if(s.breakOnly)return;
  const intro=s.key==='intro',hook=s.key==='chorus',solo=s.key==='solo';
  const rave=s.key==='rave',bridge=s.key==='bridge',out=s.key==='outro';
  const near=(pc,n)=>pc+12*Math.round((n-pc)/12);
  const drone=near(s.chords[0][0],66)+7;
  const entry=s.muteUntil??0,end=s.stopAt??s.bars*8;
  const guitar=[0,2,6,8,9].includes(id);
  for(let b=0;b<s.bars;b++){
    const at=b*8,odd=b%2===1,turn=b%4===3;
    if(at+8<=entry||at>=end)continue;
    const pc=s.chords[b][0],third=(s.chords[b][1]-pc+12)%12===3?3:4;
    const low=near(pc,48),organ=near(pc,68),reed=near(pc,id===4?58:68);
    const push=(t,p,d,v,muted=false,upstroke=false)=>{
      const step8=at+t,duration8=Math.min(d,end-step8,8-t);
      if(step8<entry||duration8<=0)return;
      const chordMidis=Array.isArray(p)?[...new Set(p)]:[p];
      const strumMs=guitar?Math.round((muted?6:10)+r()*6):1;
      events.push({step8,duration8,chordMidis,velocity:v,strumMs,upstroke,muted});
    };
    // Keep an air gap after each short answering phrase.
    const line=(base,stamps,intervals,v,gate=.79)=>{
      stamps.forEach((t,j)=>{
        const space=(stamps[j+1]??8)-t;
        push(t,base+intervals[j%intervals.length],Math.min(2.65,space*gate),v-(j%2?.009:0));
      });
    };
    const fifth=[low,low+7],open=[low,low+7,low+12,low+12+third];
    if(out){
      if(b===0)push(0,guitar?(id===9?[low+12,low+19,drone]:fifth):id===4||id===5?reed:[organ,organ+7],id===3?5.4:1.55,guitar?.24:.26);
      continue;
    }
    switch(id){
      case 0: { // Second amp. Muted pickup rakes open into fifths.
        const strokes=hook||rave?[0,1,2,3,4,5,6,7]:odd?[0,1,2.5,4,6,7]:[0,2,3,4,5.5,6];
        for(const t of strokes){
          const rake=!hook&&t%2!==0;
          push(t,hook&&t%4===0?[...fifth,low+12]:fifth,rake?.54:t===0&&!odd&&!rave?1.67:.83,rake?.205:.247,rake,rake&&t%1===0);
        }
        break;
      }
      case 1: { // Cheap combo, repeating two-note cell and turnaround.
        const pin=s.hook[0],reply=s.hook.find(x=>x!==pin)??pin+2;
        const notes=turn||solo&&odd?[pin,pin,reply,s.hook[2],s.hook[3],reply,pin]:[pin,pin,reply,pin,reply,pin,reply];
        if(bridge)push(0,[organ,organ+7],7.6,.205);
        else line(organ,solo?[0,.5,1,2,2.5,3,4,5,6,7]:[0,1,2.5,3,4,5.5,7],notes,hook?.25:.236,.72);
        break;
      }
      case 2: // Tom-led verses leave the bass and fuzz unison exposed.
        if(hook||solo||rave){
          for(const t of [0,2,4,5,6])push(t,fifth,t===0?1.7:.82,.234,t===5);
        }else if(odd||bridge){
          push(2,[low+7,low+12],.59,.218,true,true);
          push(6,fifth,turn?1.65:.7,.247);
        }
        break;
      case 3: // Horror score. Hold an upper neighbour, then resolve it.
        if(hook||rave)line(organ,[0,1,2,3,4,6],[7,8,7,third,2,0],.225,.88);
        else if(turn&&!solo)line(organ,[0,2,4,6],[7,6,5,third],.216,.92);
        else{
          push(0,[organ,organ+third,organ+8],3.3,.201);
          push(4,[organ,organ+third,organ+7],3.55,.209);
        }
        break;
      case 4: // Tenor honks low before an upward smear into the octave.
        if(solo||rave){
          if(turn)line(reed,[0,1,1.5,2,3.5,4,5,6],[12,10,7,6,5,3,0,-5],.272);
          else if(odd)line(reed,[0,1,1.5,2,3,4,4.5,5],[7,7,10,12,12,10,11,12],.271,.93);
          else line(reed,[0,1,2,4,5.5,6],[0,0,-5,0,3,4],.274,.82);
        }else if(odd){
          line(reed,hook?[0,1,2,4,5,6]:[2,3,4,4.5,5],[0,0,3,4,7,0],.27,.76);
        }else if(hook)push(0,reed,1.17,.265);
        break;
      case 5: // Amp harp. Guitar keeps alternate bars in the rave.
        if(rave&&!odd)break;
        if(rave||solo){
          if(odd)line(reed,[0,.5,1,2,3,3.5,4,5,6,6.5],[6,7,10,7,6,5,3,0,3,4],.272,.87);
          else line(reed,[0,.5,1,2,4,4.5,5],[3,4,7,10,6,7,7],.265,.94);
        }else if(odd){
          if(turn)line(reed,[1,2,3.5,4,5,6],[10,7,6,5,3,0],.272,.87);
          else line(reed,[3,3.5,4,6],[3,4,7,5],.26,.94);
        }else if(intro&&b===0)line(reed,[0,.5,1],[3,4,7],.26,.94);
        break;
      case 6: { // Low string downbeat, loose open strums, clipped upstrokes.
        const strokes=hook||rave?[0,1,2,3,4,5,6,7]:[0,2,3,4.5,6,7];
        for(const t of strokes){
          const up=t%2!==0;
          const mute=up&&!hook&&(t===3||r()<.52);
          push(t,t===0&&!hook?low:up?open.slice(1):open,mute?.57:t===0&&!hook?1.57:.89,up?.219:.266,mute,up);
        }
        break;
      }
      case 7: // Low smoulder, then sustained and stabbed upper-register replies.
        if(solo||rave){
          if(odd)line(organ,[0,.5,1,2.5,3,4,5,6],[7,8,7,5,third,2,0,7],.252,.9);
          else line(organ,[0,2.5,3,3.5,4,7],[12,10,11,12,12,10],.25,.95);
        }else if(hook){
          for(const t of [0,1.5,3,4,6])push(t,[organ,organ+third,organ+7],t===4?1.3:.72,.225);
        }else{
          push(0,[organ-12,organ-5,organ+third],odd?4.85:7.65,.21);
          if(odd)line(organ,[5,6,7],[7,5,third],.221);
        }
        break;
      case 8: // A second guitar hacks across the chromatic riff.
        for(const t of (hook||rave?[0,1,2,3,4,5,6,7]:[0,1.5,2,4,5,6.5])){
          const slash=turn&&t>=5;
          push(t,slash?[low+1,low+8]:fifth,t%2===0?.77:.45,.24,t%2!==0&&!hook,t%2===1);
        }
        break;
      case 9: { // Banjo. Fixed high string ringing against sliding shapes.
        const home=near(pc,59);
        for(const t of (bridge?[0,2,4,6]:[0,1,2,3,4,5,6,7])){
          const scrape=t%2===1;
          if(scrape)push(t,drone,.58,.228,false,true);
          else push(t,[home,home+7,drone],.72,.26);
          if((solo||rave)&&scrape)push(t+.5,home+(turn?6:7),.35,.226);
        }
        break;
      }
    }
  }
}
