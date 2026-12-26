import {APP_VERSION} from '../constants.js';
// Store only listener-entered notes and enough musical context to identify a take.
export function bindFeedback({getSong,getTitle,getTime,getPlayback}) {
  const form=document.getElementById('listenerNotes'), status=document.getElementById('noteStatus');
  const memory=new Map();
  let key;
  const fields=['seconds','rating','part','output','source','markedRate','works','issue','change'];
  const read=()=>Object.fromEntries(fields.map(k=>[k,form.elements.namedItem(k).value]));
  function save(){
    if(!key)return;
    memory.set(key,read());
    try{localStorage.setItem(key,JSON.stringify(read()));status.textContent='Draft saved on this device.';}
    catch{status.textContent='Saved for this tab only. Download notes before leaving.';}
  }
  function refresh(){
    const song=getSong();
    if(!song)return;
    const spec=song.spec;
    const next='rnr/notes/21/'+JSON.stringify([spec.genreId||spec.primaryStyleId,String(song.seed),spec.takeSeed,spec.recording,spec.bpm,spec.library17,spec.mode,spec.key,spec.soundMode,spec.surfVoice,spec.surfChart,spec.routeChords,spec.routeBass,spec.routeDrums,spec.springSend,spec.dwell,spec.tankTone,spec.springMix,spec.cabCapture,spec.neuralAmp?.preset]);
    document.getElementById('feedbackSong').textContent=getTitle()+' · '+(spec.genreId||spec.primaryStyleId).replaceAll('_',' ')+' · Seed '+song.seed;
    if(next===key)return;
    key=next;
    let data=memory.get(key);
    try{data??=JSON.parse(localStorage.getItem(key));}catch{}
    form.reset();
    for(const k of fields)if(typeof data?.[k]==='string')form.elements.namedItem(k).value=data[k];
    status.textContent=data?'Draft restored.':'';
  }
  form.oninput=event=>{
    if(event.target.name==='seconds'){
      form.elements.source.value='';
      form.elements.markedRate.value='';
    }
    save();
  };
  document.getElementById('markMoment').onclick=()=>{
    const {path,rate}=getPlayback();
    form.elements.namedItem('seconds').value=Math.max(0,getTime()).toFixed(1);
    form.elements.source.value=path==='media'?'Native WAV':path==='live'?'Live mixer / section':'';
    form.elements.markedRate.value=rate??'';
    save();
  };
  form.onsubmit=async event=>{
    event.preventDefault();
    const song=getSong();
    if(!song)return;
    const {genreId,primaryStyleId,recording,takeSeed,bpm,library17}=song.spec;
    const notes=read();
    if(![notes.works,notes.issue,notes.change].some(x=>x.trim())){
      status.textContent='Add at least one observation before sharing.';return;
    }
    const text=JSON.stringify({version:APP_VERSION,title:getTitle(),seed:String(song.seed),
      genreId,primaryStyleId,recording,takeSeed,bpm,library17,notes,
      realized:{tonic:song.tonic,scale:song.effDNA.scaleId,chart:song.effDNA.surfChart,
        entrance:song.sections[0].entrance,sourceSeed:song.sourceSeed??String(song.seed)},
      routing:Object.fromEntries(['mode','key','tempoFeel','tempoBand','soundMode','surfVoice','surfChart','routeChords','routeBass','routeDrums','springSend','dwell','tankTone','springMix','cabCapture'].map(k=>[k,song.spec[k]]))},null,2);
    if(event.submitter?.id==='copyNotes'){
      try{await navigator.clipboard.writeText(text);status.textContent='Copied. Paste into a message to the organizer.';}
      catch{status.textContent='Clipboard unavailable. Use Download notes instead.';}
      return;
    }
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));
    link.download='workshop-feedback-'+song.seed+'.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    status.textContent='Send the downloaded file to the organizer.';
  };
  return refresh;
}
