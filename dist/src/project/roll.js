// Standard tuning, shown high string first. Keep adjacent notes in one
// hand position where possible. A shift changes position after the prior note.
export const strings = {leadEvents:[64,59,55,50,45,40],bassEvents:[43,38,33,28]};
export const noteName = midi => ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][midi % 12] + (Math.floor(midi/12)-1);
export const clamp = (x,min,max) => Math.max(min,Math.min(max,x));

export function tabPositions(events, voice) {
  const tuning = strings[voice];
  let position = 3, previous = 0;
  return events.map(event=>{
    const choices = tuning.map((open,string)=>({string,fret:event.midi-open}))
      .filter(({fret})=>fret>=0 && fret<=21);
    if (!choices.length) return {string:tuning.length,fret:'×'};
    const cost = ({string,fret}) => (fret===0 ? .35 : Math.abs(fret-position)) + Math.abs(string-previous)*.45;
    const choice = choices.sort((a,b)=>cost(a)-cost(b))[0];
    choice.shift = choice.fret!==0 && Math.abs(choice.fret-position)>5;
    previous = choice.string;
    if (choice.fret) position = choice.fret;
    return choice;
  });
}

export function snapPitch(midi, tonic, degrees) {
  if (!degrees?.length) return midi;
  for(let d=0;d<=12;d++) {
    for(const n of [midi+d,midi-d]) {
      if(n>=0 && n<=127 && degrees.includes((n-tonic+120)%12)) return n;
    }
  }
  return midi;
}

export function rollLayout(sec,voice,tab,viewportWidth,zoom=1) {
  const events = sec[voice];
  const min = Math.min(...events.map(n=>n.midi),events[0]?.midi??60)-2;
  const max = Math.max(...events.map(n=>n.midi),events[0]?.midi??60)+2;
  const tuning = strings[voice];
  const rows = tab ? tuning.length+1 : Math.max(12,max-min+1);
  const cell = tab ? 25 : clamp(220/rows,10,20);
  const top=27, left=42, bottom=top+rows*cell;
  const width=Math.round(Math.max(viewportWidth,left+Math.ceil(sec.gridEighths*21)+6)*zoom);
  return {top,left,bottom,width,height:bottom+58,cell,rows,max,tuning,unit:(width-left-6)/sec.gridEighths,tab,voice};
}

export function paintRoll(canvas,layout,sec,events,selected,activeScale) {
  const {top,left,bottom,width,height,cell,rows,max,tuning,tab,unit,voice}=layout;
  const dpr=Math.min(2,window.devicePixelRatio||1), ctx=canvas.getContext('2d');
  canvas.width=width*dpr;canvas.height=height*dpr;
  canvas.style.height=height+'px';canvas.parentElement.style.width=width+'px';
  ctx.scale(dpr,dpr);
  const rect=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
  const label=(text,x,y,fill='#9eb3ca',align='left')=>{
    ctx.fillStyle=fill;ctx.textAlign=align;ctx.fillText(text,x,y);
  };
  ctx.font='11px ui-monospace, monospace';ctx.textBaseline='middle';
  rect('#091522',0,0,width,height);
  for(let row=0;row<rows;row++){
    const pitch=max-row,y=top+row*cell;
    if(tab) {
      const playable=row<tuning.length;
      if(playable)rect('#496077',left,y+cell/2,width-left,1);
      label(playable?noteName(tuning[row]):'Out',7,y+cell/2,playable?'#b4c6da':'#e6ac79');
    }else{
      const inScale=activeScale(pitch);
      rect(inScale?'#162c3d':'#111e2e',left,y,width-left,cell-1);
      if (cell>13 || pitch%12===0 || pitch===events[selected]?.midi)
        label(noteName(pitch),6,y+cell/2,pitch===events[selected]?.midi?'#ffcf82':inScale?'#a5ccdc':'#65768e');
    }
  }
  const perBar=sec.gridEighths/sec.bars;
  for(let bar=0;bar<sec.bars;bar++) {
    const x=left+bar*unit*perBar;
    rect('#405570',x,top,1,height-top);
    label(String(bar+1),x+4,13);
    label(sec.chordNames?.[bar]??'',x+27,13,'#95dacd');
    for(let beat=1;beat<perBar;beat++) rect(beat%2?'#253246':'#324254',x+unit*beat,top,1,height-top);
  }
  rect('#415874',0,bottom,width,1);
  label('VEL',7,bottom+15);
  const positions=tab?tabPositions(events,voice):null;
  const boxes=events.map((event,i)=>{
    const x=left+event.step8*unit;
    const y=top+(tab?positions[i].string:max-event.midi)*cell;
    const w=Math.max(tab?20:5,event.duration8*unit-1);
    const h=cell-2;
    const v=Math.max(2,Math.min(event.velocity,1)*46);
    return {x,y,w,h,v};
  });
  // Selected notes paint last, keeping overlapping attacks operable.
  const order=events.map((_,i)=>i).filter(i=>i!==selected);
  if(events[selected])order.push(selected);
  order.forEach(i=>{
    const {x,y,w,h,v}=boxes[i],event=events[i];
    const color=i===selected?'#ffcc81':voice==='leadEvents'?'#68dcca':'#92baff';
    rect(color,x,y,w,h);
    if(tab)label(String(positions[i].fret),x+10,y+h/2,'#0b1e2f','center');
    else if(w>28 && h>=11)label(noteName(event.midi),x+3,y+h/2,'#102436');
    if(!tab && i===selected && w>10)rect('#7c5015',x+w-4,y+2,2,h-4);
    rect(color,x,height-4-v,Math.min(8,w),v);
  });
  if(!events.length)label('This part rests here. Choose another part or section.',left+10,top+30);
  return boxes;
}

export const partColors=['#68dcca','#c9a8fc','#91baff','#efbc7c'];
export function overview(sec){
  const canvas=document.createElement('canvas');
  canvas.width=450;canvas.height=128;
  const ctx=canvas.getContext('2d');
  ['leadEvents','compEvents','bassEvents','drumEvents'].forEach((field,lane)=>{
    const events=sec[field], pitches=events.map(e=>e.midi??e.chordMidis?.[0]??(e.type==='kick'?36:e.type==='snare'?40:44));
    const min=Math.min(...pitches),range=Math.max(1,Math.max(...pitches)-min);
    ctx.fillStyle='#081829';ctx.fillRect(0,lane*32,450,30);
    ctx.fillStyle=partColors[lane];
    events.forEach((e,i)=>{
      const y=lane*32+23-20*(pitches[i]-min)/range;
      ctx.globalAlpha=clamp(e.velocity*3,.55,1);
      ctx.fillRect(450*e.step8/sec.gridEighths,y,Math.max(4,(e.duration8??.25)*450/sec.gridEighths-1),5);
    });
    ctx.globalAlpha=1;
  });
  canvas.setAttribute('aria-hidden','true');
  return canvas;
}
