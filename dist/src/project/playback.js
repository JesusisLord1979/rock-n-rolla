import {encodeStereoWAV} from '../dsp.js';

// Finished masters can play through the platform media pipeline without
// connecting a media element to an AudioContext. Only a live mix or a
// bounded section audition needs sample-accurate Web Audio scheduling.
export function createPlayback(onEnd,onPause){
  let media,url,master,context,live;
  let token=0,path='idle',until=Infinity;

  function position(){
    if(path==='media')return media.currentTime;
    if(path==='live')return Math.max(0,context.currentTime-live.anchor);
    return 0;
  }
  function retire(node,fade=0){
    if(!node)return;
    const now=context.currentTime;
    node.source.onended=null;
    if(fade){
      node.gain.gain.cancelScheduledValues(now);
      node.gain.gain.setValueAtTime(node.gain.gain.value,now);
      node.gain.gain.linearRampToValueAtTime(0,now+fade);
    }
    node.source.stop(now+fade);
    const cleanup=()=>{node.source.disconnect();node.gain.disconnect();};
    if(fade)setTimeout(cleanup,80);else cleanup();
  }
  function stop(){
    ++token;
    path='idle';
    if(media){
      media.onpause=media.onended=media.onerror=null;
      media.pause();
    }
    retire(live);live=null;
  }
  function release(){
    stop();
    clearMedia();
  }
  function clearMedia(){
    if(media){
      media.removeAttribute('src');
      media.load();
      URL.revokeObjectURL(url);
      media=url=master=null;
    }
  }
  function prepareLive(){
    if(!context){
      const Context=window.AudioContext||window.webkitAudioContext;
      context=new Context({latencyHint:'playback'});
    }
    return context.state==='running'?Promise.resolve():context.resume();
  }
  async function native(masterPCM,offset){
    if(master!==masterPCM){
      release();
      const wav=encodeStereoWAV(masterPCM.left,masterPCM.right,masterPCM.sampleRate);
      media=new Audio();
      url=URL.createObjectURL(new Blob([wav],{type:'audio/wav'}));
      media.src=url;
      master=masterPCM;
    }
    const id=++token;
    path='media';
    media.onended=()=>{if(id===token)onEnd();};
    media.onpause=()=>{
      if(id===token && media.paused && !media.ended)onPause();
    };
    media.onerror=()=>{if(id===token)onEnd('The device could not play the rendered WAV.');};
    media.currentTime=offset;
    try{await media.play();}
    catch(error){if(id===token)throw error;}
    return id===token;
  }
  async function audition(pcm,offset,end,replace=false){
    const id=++token;
    await prepareLive();
    if(id!==token)return false;
    // Render any necessary sample rate conversion off the playback thread.
    let buffer=context.createBuffer(2,pcm.left.length,pcm.sampleRate);
    buffer.copyToChannel(pcm.left,0);buffer.copyToChannel(pcm.right,1);
    if(context.sampleRate!==pcm.sampleRate){
      const offline=new OfflineAudioContext(2,Math.ceil(buffer.duration*context.sampleRate),context.sampleRate);
      const input=offline.createBufferSource();
      input.buffer=buffer;input.connect(offline.destination);input.start();
      buffer=await offline.startRendering();
      if(id!==token)return false;
    }
    const from=replace?position():offset;
    if(from>=Math.min(end,buffer.duration)){onEnd();return false;}
    const source=context.createBufferSource(),gain=context.createGain();
    source.buffer=buffer;
    source.connect(gain).connect(context.destination);
    const now=context.currentTime;
    if(live){
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(1,now+.02);
      retire(live,.02);
    }
    if(path==='media'){
      media.onpause=media.onended=media.onerror=null;
      media.pause();
    }
    clearMedia();
    path='live';
    live={source,gain,anchor:now-from};
    source.onended=()=>{if(live?.source===source)onEnd();};
    if(Number.isFinite(end))source.start(now,from,end-from);
    else source.start(now,from);
    return true;
  }
  function play(pcm,offset,end=Infinity,mixer=false){
    stop();
    until=end;
    return mixer||Number.isFinite(end)?audition(pcm,offset,end):native(pcm,offset);
  }
  return {play,stop,release,position,prepareLive,
    remix:pcm=>audition(pcm,0,until,true),get path(){return path;}};
}
