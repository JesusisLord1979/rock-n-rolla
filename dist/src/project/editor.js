import {NoteHistory, saveProject, openProject} from './song.ts';
import {rollLayout, tabPositions, paintRoll, clamp, noteName, snapPitch, overview, partColors} from './roll.js';

const $ = id => document.getElementById(id);
const lanes = ['A','B','C','D'];
const node = (tag,text,css='')=>{
  const el=document.createElement(tag);
  el.textContent=text;el.className=css;
  return el;
};
const round = x => +x.toFixed(5);

export function bindScoreEditor({getSong, getTitle, compose, genres, preflight, restore, save, notify, degrees, cue, timeline, ready}) {
  const section = $('scoreSection'), voice = $('scoreVoice'), note = $('scoreNote');
  const roll = $('editRoll'), pitch = $('scorePitch'), velocity = $('scoreVelocity');
  const step=$('scoreStep'), duration=$('scoreDuration'), board=$('takeBoard');
  const status=text=>{$('editStatus').textContent=text;};
  const fail=err=>{status(err.message);notify(err.message);};
  let history, boxes=[], layout, tab=false, drag=null, swipe=null, rendering=false;
  const current=()=>getSong()?.sections[+section.value];
  const notes=()=>current()?.[voice.value]||[];
  const selected=()=>notes()[note.selectedIndex];
  const inScale=midi=>degrees(current()?.key).includes((midi-getSong().tonic+120)%12);
  const lock=midi=>$('scaleLock').checked?snapPitch(midi,getSong().tonic,degrees(current()?.key)):midi;
  const pane=$('rollViewport');
  function controls(){
    $('applyNote').disabled=!selected();
    $('undoNote').disabled=rendering||!history?.canUndo;
    $('redoNote').disabled=rendering||!history?.canRedo;
    $('cueSection').disabled=rendering||!ready();
  }
  function draw(preview=null){
    if(!current())return;
    const events=notes().slice();
    if(preview)events[note.selectedIndex]=preview;
    else layout=rollLayout(current(),voice.value,tab,pane.clientWidth,+$('rollZoom').value);
    const n=events[note.selectedIndex];
    pitch.value=n?.midi??'';
    velocity.value=n?Math.max(1,Math.round(n.velocity*100)):'';
    step.value=n?round(n.step8):'';
    duration.value=n?round(n.duration8):'';
    for(const field of [pitch,velocity,step,duration])field.disabled=!n;
    boxes=paintRoll(roll,layout,current(),events,note.selectedIndex,inScale);
    roll.setAttribute('aria-label',(tab?'Tablature':'Piano roll')+' for '+current().name+', '+voice.selectedOptions[0].text);
    $('viewRoll').setAttribute('aria-pressed',String(!tab));
    $('viewTab').setAttribute('aria-pressed',String(tab));
    $('rollHint').textContent=tab
      ? 'Standard tuning · 21 frets. × marks an out-of-range note. Drag sideways to move an attack or adjust the velocity lane below.'
      : 'Drag a note to change pitch or timing. Drag its right edge to resize. Drag a velocity bar to change dynamics. Blue rows mark scale tones.';
    let readout='Rest';
    if(n) {
      const bar=Math.floor(n.step8/current().eighthsPerBar);
      const chord=current().chordNames?.[bar]??'';
      const details=[noteName(n.midi),'Bar '+(bar+1),chord,'Velocity '+Math.round(n.velocity*100)+'%'];
      if(tab) {
        const pos=tabPositions(events,voice.value)[note.selectedIndex];
        details.push(pos.fret==='×'?'Out of range':(pos.shift?'Shift · ':'')+'String '+(pos.string+1)+' · Fret '+pos.fret);
      }
      readout=details.filter(Boolean).join('  ·  ');
    }
    $('positionReadout').textContent=readout;
    panState();
    controls();
  }
  function panState(){
    $('panLeft').disabled=pane.scrollLeft<1;
    $('panRight').disabled=pane.scrollLeft+pane.clientWidth>=pane.scrollWidth-1;
  }
  pane.onscroll=panState;
  $('panLeft').onclick=()=>{pane.scrollLeft-=layout.unit*current().eighthsPerBar;};
  $('panRight').onclick=()=>{pane.scrollLeft+=layout.unit*current().eighthsPerBar;};
  $('rollZoom').onchange=()=>{
    draw();
    const box=boxes[note.selectedIndex];
    if(box)pane.scrollLeft=box.x-pane.clientWidth*.25;
  };
  function fillNotes(preserve=false) {
    const i=preserve?note.selectedIndex:0;
    note.replaceChildren(...notes().map((n,j)=>new Option((j+1)+' · '+noteName(n.midi),j)));
    note.selectedIndex=clamp(i,0,note.length-1);
    draw();
  }
  function boardSelection(){
    for(const el of board.querySelectorAll('[data-part]'))el.setAttribute('aria-pressed',String(+el.dataset.part===+section.value));
  }
  function drawBoard(song){
    board.style.gridTemplateColumns='62px '+song.sections.map(s=>s.bars+'fr').join(' ');
    board.style.minWidth=(80+song.sections.reduce((n,s)=>n+Math.max(s.bars*13,88),0))+'px';
    const keys=node('div','','laneLabel laneKeys');
    ['Lead','Chords','Bass','Drums'].forEach((key,i)=>{
      const label=node('span',key); label.style.color=partColors[i]; keys.append(label);
    });
    board.replaceChildren(keys);
    let bar=1;
    song.sections.forEach((sec,i)=>{
      const area=node('button','','partRegions');
      area.dataset.part=i;
      area.title=sec.name+' · '+sec.bars+' bars';
      area.append(node('strong',(i+1)+' · '+sec.name),node('small','Bars '+bar+'–'+(bar+sec.bars-1)),overview(sec));
      area.onclick=()=>{section.value=i;section.onchange();};
      board.append(area);bar+=sec.bars;
    });
    lanes.forEach((name,lane)=>{
      board.append(node('div','Take '+name,'laneLabel'));
      song.sections.forEach((sec,i)=>{
        const el=node('button',name);
        el.dataset.lane=lane;el.dataset.slot=i;
        el.setAttribute('aria-label','Use take '+name+' for section '+(i+1)+' '+sec.name);
        el.setAttribute('aria-pressed',String((song.sectionTakes?.[i]??0)===lane));
        el.onclick=e=>{if(e.detail===0)selectTake(i,i,lane);};
        board.append(el);
      });
    });
    boardSelection();
    $('deskInfo').textContent=song.totalBars+' bars  ·  '+song.bpm+' BPM  ·  '+song.meter+'  ·  '+song.sections.length+' sections';
  }
  function refresh(){
    const song=getSong();if(!song)return;
    const changed=history?.song!==song;
    if(changed)history=new NoteHistory(song,compose);
    drag=swipe=null;
    const i=section.selectedIndex;
    section.replaceChildren(...song.sections.map((s,j)=>new Option((j+1)+' · '+s.name,j)));
    section.selectedIndex=changed?0:clamp(i,0,section.length-1);
    if(changed){pane.scrollLeft=0;status('');}
    drawBoard(song);fillNotes(!changed);
  }
  refresh.updateSound=spec=>{
    const currentSong=getSong();
    return currentSong===history?.song?history.replaceSound(spec):{...currentSong,spec};
  };
  refresh.tick=(time,playing)=>{
    const tracks=timeline();
    if(!tracks||!layout)return;
    const now=playing?tracks.findIndex(t=>time>=t.startSec&&time<t.endSec):-1;
    for(const el of board.querySelectorAll('[data-part]'))el.classList.toggle('playing',+el.dataset.part===now);
    const head=$('rollHead');
    head.hidden=now!==+section.value;
    if(!head.hidden){
      const t=tracks[now];
      head.style.left=(layout.left+(time-t.startSec)/(t.endSec-t.startSec)*layout.unit*current().gridEighths)+'px';
    }
    $('cueSection').textContent=playing?'■ Stop':'▶︎ Play section';
    controls();
  };
  let revision=0;
  async function commit(song,message,title){
    const seq=++revision;
    rendering=true;controls();status('Rendering changes…');
    try{
      await restore(song,title);
      if(seq===revision && getSong()===song)status(ready()?message:'Score updated. Audio is unavailable.');
    }catch(err){
      if(seq===revision){refresh();fail(err);}
    }finally{if(seq===revision){rendering=false;controls();}}
  }
  function selectTake(first,last,lane){
    try{
      if(getSong().sections.slice(first,last+1).every((_,i)=>(getSong().sectionTakes?.[first+i]??0)===lane))return;
      section.value=first;
      commit(history.apply({type:'comp',first,last,lane}),'Take '+lanes[lane]+' · '+(first===last?'section '+(first+1):'sections '+(first+1)+'–'+(last+1)));
    }catch(err){fail(err);}
  }
  const clearSwipe=()=>{
    board.querySelectorAll('.swiping').forEach(el=>el.classList.remove('swiping'));swipe=null;
  };
  function markSwipe(){
    for(const el of board.querySelectorAll('[data-lane]'))el.classList.toggle('swiping',
      +el.dataset.lane===swipe.lane && +el.dataset.slot>=Math.min(swipe.first,swipe.last) && +el.dataset.slot<=Math.max(swipe.first,swipe.last));
  }
  board.onpointerdown=e=>{
    const el=e.target.closest('[data-lane]');
    if(!el||e.button!==0||!e.isPrimary)return;
    board.setPointerCapture(e.pointerId);
    swipe={lane:+el.dataset.lane,first:+el.dataset.slot,last:+el.dataset.slot};
    markSwipe();
  };
  board.onpointermove=e=>{
    if(!swipe||!e.isPrimary)return;
    const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-lane]');
    if(!el)return;
    swipe.last=+el.dataset.slot;markSwipe();
  };
  board.onpointercancel=clearSwipe;
  board.onpointerup=e=>{
    if(!swipe||!e.isPrimary)return;
    const {first,last,lane}=swipe;clearSwipe();
    selectTake(Math.min(first,last),Math.max(first,last),lane);
  };
  section.onchange=()=>{boardSelection();pane.scrollLeft=0;fillNotes();};
  voice.onchange=()=>fillNotes();
  note.onchange=()=>{
    draw();
    const box=boxes[note.selectedIndex];
    if(box && (box.x<pane.scrollLeft||box.x+box.w>pane.scrollLeft+pane.clientWidth))pane.scrollLeft=box.x-pane.clientWidth*.35;
  };
  $('viewTab').onclick=()=>{tab=true;draw();};
  $('viewRoll').onclick=()=>{tab=false;draw();};
  $('cueSection').onclick=()=>cue(+section.value);
  $('jumpEditor').onclick=()=>{
    requestAnimationFrame(()=>{ draw(); $('score-editor-title').focus({preventScroll:true}); });
  };
  function apply(n){
    const prev=selected();
    const edit={section:+section.value,voice:voice.value,index:note.selectedIndex,midi:n.midi,velocity:n.velocity};
    if(n.step8!==prev.step8)edit.step8=n.step8;
    if(n.duration8!==prev.duration8)edit.duration8=n.duration8;
    if(n.midi===prev.midi&&n.velocity===prev.velocity&&edit.step8===undefined&&edit.duration8===undefined){draw();return;}
    try{commit(history.apply(edit),noteName(n.midi)+' · Note '+(note.selectedIndex+1)+' updated.');}
    catch(err){draw();fail(err);}
  }
  $('applyNote').onclick=()=>{
    const prev=selected();
    const original=(field,value)=>field.valueAsNumber===round(value)?value:field.valueAsNumber;
    const midi=pitch.valueAsNumber;
    apply({midi:Number.isInteger(midi)&&midi>=0&&midi<=127&&midi!==prev.midi?lock(midi):midi,
      velocity:velocity.valueAsNumber===Math.max(1,Math.round(prev.velocity*100))?prev.velocity:velocity.valueAsNumber/100,
      step8:original(step,prev.step8),duration8:original(duration,prev.duration8)});
  };
  roll.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    const x=e.offsetX,y=e.offsetY,vel=y>layout.bottom;
    const i=boxes.findIndex(b=>x>=b.x && x<=b.x+(vel?10:b.w) && (vel || (y>=b.y && y<=b.y+b.h)));
    if(i<0) {
      if(pane.scrollWidth>pane.clientWidth) {
        drag={mode:'pan',origin:e.clientX,scroll:pane.scrollLeft};
        roll.setPointerCapture(e.pointerId);
      }
      return;
    }
    note.selectedIndex=i;draw();
    const b=boxes[i];
    drag={x,y,mode:vel?'velocity':(!tab && b.w>10 && x>b.x+b.w-6)?'resize':'move',n:selected()};
    roll.setPointerCapture(e.pointerId);
    if(vel)roll.onpointermove(e);
  };
  roll.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    if(drag.mode==='pan'){pane.scrollLeft=drag.scroll+drag.origin-e.clientX;return;}
    const n={...selected()},grid=+$('snapGrid').value;
    const x=Math.round((e.offsetX-drag.x)/layout.unit/grid)*grid;
    const semis=tab?0:Math.round((drag.y-e.offsetY)/layout.cell);
    if(drag.mode==='velocity')n.velocity=clamp(Math.round((layout.height-4-e.offsetY)/46*100),1,100)/100;
    else if(drag.mode==='resize')n.duration8=clamp(n.duration8+x,.04,current().gridEighths-n.step8);
    else{
      if(x)n.step8=clamp(n.step8+x,0,current().gridEighths-n.duration8);
      if(semis)n.midi=lock(clamp(n.midi+semis,0,127));
    }
    drag.n=n;draw(n);
  };
  roll.onpointerup=e=>{if(drag&&e.isPrimary){const n=drag.n;drag=null;if(n)apply(n);}};
  roll.onpointercancel=()=>{drag=null;draw();};
  $('undoNote').onclick=()=>commit(history.undo(),'Edit undone.');
  $('redoNote').onclick=()=>commit(history.redo(),'Edit restored.');
  $('scoreDesk').onkeydown=e=>{
    if(!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=='z'||e.target.matches('input'))return;
    e.preventDefault();$(e.shiftKey?'redoNote':'undoNote').click();
  };
  $('saveProject').onclick=()=>{
    try{save(saveProject(getSong(),getTitle(),compose,history));}catch(err){fail(err);}
  };
  $('openProject').onchange=async e=>{
    const file=e.target.files[0];e.target.value='';
    if(!file)return;
    try{
      if(file.size>8*1024*1024)throw Error('Project exceeds 8 MiB.');
      const project=openProject(await file.text(),compose,genres);
      const checked=preflight?.(project.song);
      if(checked && checked!==project.song)project.song=project.history.replaceSound(checked.spec);
      history=project.history;
      await commit(project.song,'Project loaded.',project.title);
    }catch(err){fail(err);}
  };
  new ResizeObserver(()=>{if(!drag&&current()&&pane.clientWidth)draw();}).observe(pane);
  return refresh;
}
