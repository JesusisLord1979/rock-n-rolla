import {NoteHistory, saveProject, openProject} from './song.ts';

const byId = id => document.getElementById(id);
const noteName = midi => ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][midi % 12] + (Math.floor(midi/12)-1);

export function bindScoreEditor({getSong, getTitle, compose, genres, restore, save, notify}) {
  const section = byId('scoreSection'), voice = byId('scoreVoice'), note = byId('scoreNote');
  const roll = byId('editRoll'), pitch = byId('scorePitch'), velocity = byId('scoreVelocity');
  let history, boxes = [];
  const notes = () => getSong()?.sections[+section.value]?.[voice.value] || [];
  function draw() {
    const events = notes();
    const selected = events[note.selectedIndex];
    if (selected) { pitch.value = selected.midi; velocity.value = Math.round(selected.velocity * 100); }
    byId('applyNote').disabled = !selected;
    byId('undoNote').disabled = !history?.canUndo;
    byId('redoNote').disabled = !history?.canRedo;
    const ctx = roll.getContext('2d'), w = roll.width, h = roll.height;
    ctx.fillStyle = '#0b1421'; ctx.fillRect(0,0,w,h); boxes = [];
    if (!events.length) return;
    const sec = getSong().sections[+section.value];
    const min = Math.min(...events.map(n=>n.midi))-1;
    const max = Math.max(...events.map(n=>n.midi))+1;
    const cell = h / (max-min+1);
    for (let n=min; n<=max; n++) {
      if ([1,3,6,8,10].includes(n%12)) {ctx.fillStyle='#132032';ctx.fillRect(0,(max-n)*cell,w,cell);}
    }
    for (let i=0;i<sec.bars;i++) {ctx.fillStyle='#42526a';ctx.fillRect(i*w/sec.bars,0,1,h);}
    events.forEach((n,i)=>{
      const x = n.step8*w/sec.gridEighths, y = (max-n.midi)*cell;
      const width = Math.max(3,n.duration8*w/sec.gridEighths-1);
      boxes.push({x,y,width,height:cell});
      ctx.fillStyle = i===note.selectedIndex?'#ffbf65':'#5ac9b8';
      ctx.fillRect(x,y,width,Math.max(2,cell-1));
    });
    roll.setAttribute('aria-label', 'Piano roll for '+sec.name+', '+voice.selectedOptions[0].text);
  }
  function fillNotes(preserve=false) {
    const i = preserve ? note.selectedIndex : 0;
    note.replaceChildren(...notes().map((n,j)=>new Option((j+1)+' · '+noteName(n.midi)+' · '+n.step8+' eighths',j)));
    note.selectedIndex = Math.min(Math.max(i,0),note.length-1);
    draw();
  }
  function refresh() {
    const song = getSong(); if (!song) return;
    if (history?.song !== song) history = new NoteHistory(song);
    const i = section.selectedIndex;
    section.replaceChildren(...song.sections.map((s,j)=>new Option((j+1)+' · '+s.name,j)));
    section.selectedIndex = Math.max(0,Math.min(i,section.length-1));
    fillNotes(true);
  }
  section.onchange = voice.onchange = () => fillNotes();
  note.onchange = draw;
  roll.onclick = e => {
    const rect = roll.getBoundingClientRect();
    const x = (e.clientX-rect.left)*roll.width/rect.width, y = (e.clientY-rect.top)*roll.height/rect.height;
    const i = boxes.findIndex(b=>x>=b.x && x<=b.x+b.width && y>=b.y && y<=b.y+b.height);
    if (i>=0) {note.selectedIndex=i;draw();}
  };
  byId('applyNote').onclick = async () => {
    try {
      const updated = history.apply({section:+section.value,voice:voice.value,index:note.selectedIndex,
        midi:pitch.valueAsNumber,velocity:velocity.valueAsNumber/100});
      await restore(updated);
    } catch (e) {notify(e.message);}
  };
  byId('undoNote').onclick = () => restore(history.undo());
  byId('redoNote').onclick = () => restore(history.redo());
  byId('saveProject').onclick = () => {
    try {save(saveProject(getSong(),getTitle(),compose));} catch (e) {notify(e.message);}
  };
  byId('openProject').onchange = async e => {
    const file = e.target.files[0]; e.target.value='';
    if (!file) return;
    try {
      if (file.size>8*1024*1024) throw Error('Project exceeds 8 MiB.');
      const project = openProject(await file.text(),compose,genres);
      await restore(project.song,project.title);
    } catch(err) {notify(err.message);}
  };
  return refresh;
}
