import {encodeStereoWAV} from '../dsp.js';

// Keep the same media element throughout the session. Starting the preload
// at mix completion usually makes Play synchronous with the user's tap.
export function createPlayback(onEnd,onPause){
  const media=document.getElementById('masterPlayer');
  let url,master,context,live,cancelWait;
  let token=0,path='idle',until=Infinity;
  function position(){
    if(path==='media')return media.currentTime;
    if(path==='live')return Math.max(0,context.currentTime-live.anchor);
    return 0;
  }
  function safe(action){
    try{action();}catch(error){if(error.name!=='InvalidStateError'&&error.name!=='InvalidAccessError')throw error;}
  }
  function retire(node,fade=0){
    if(!node||node.retired)return;
    node.retired=true;
    const now=context.currentTime;
    node.source.onended=null;
    if(fade){
      node.gain.gain.cancelScheduledValues(now);
      node.gain.gain.setValueAtTime(node.gain.gain.value,now);
      node.gain.gain.linearRampToValueAtTime(0,now+fade);
    }
    const cleanup=()=>{
      safe(()=>node.source.disconnect());
      safe(()=>node.gain.disconnect());
    };
    try{safe(()=>node.source.stop(now+fade));}
    finally{if(fade)setTimeout(cleanup,80);else cleanup();}
  }
  function stop(){
    ++token;
    cancelWait?.();
    path='idle';
    media.onpause=media.onended=media.onerror=null;
    media.pause();
    retire(live);live=null;
  }
  function clearMedia(){
    if(!url)return;
    media.removeAttribute('src');
    media.load();
    URL.revokeObjectURL(url);
    url=master=null;
  }
  function release(){stop();clearMedia();}
  function prime(pcm){
    if(master===pcm&&url&&!media.error)return;
    clearMedia();
    const wav=encodeStereoWAV(pcm.left,pcm.right,pcm.sampleRate);
    url=URL.createObjectURL(new Blob([wav],{type:'audio/wav'}));
    master=pcm;
    media.src=url;
    media.load();
  }
  function prepareLive(){
    if(!context||context.state==='closed'){
      const Context=window.AudioContext||window.webkitAudioContext;
      context=new Context({latencyHint:'playback'});
    }
    // Call resume before yielding the gesture, even when a render is pending.
    return context.state==='running'?Promise.resolve():context.resume();
  }
  function waitReady(){
    return new Promise((resolve,reject)=>{
      const done=error=>{
        media.removeEventListener('canplay',ready);
        media.removeEventListener('error',fail);
        clearTimeout(timer);
        cancelWait=null;
        if(error)reject(error);else resolve();
      };
      const ready=()=>done(),fail=()=>done(Error('The rendered WAV could not be buffered. Tap Play to retry.'));
      const timer=setTimeout(fail,15000);
      cancelWait=ready;
      media.addEventListener('canplay',ready);
      media.addEventListener('error',fail);
      if(media.error)fail();
      else if(media.readyState>=3)ready();
    });
  }
  async function native(pcm,offset){
    prime(pcm);
    const id=++token;
    path='media';
    if(media.readyState<3)await waitReady();
    if(id!==token)return false;
    if(Math.abs(media.currentTime-offset)>.002)media.currentTime=offset;
    media.onended=()=>{if(id===token)onEnd();};
    media.onpause=()=>{if(id===token && media.paused && !media.ended)onPause();};
    media.onerror=()=>{if(id===token)onEnd('The device could not play the rendered WAV.');};
    try{await media.play();}
    catch(error){
      if(id!==token)return false;
      if(error.name==='NotAllowedError'&&context?.state==='running')return audition(pcm,offset,until);
      throw error;
    }
    return id===token;
  }
  async function audition(pcm,offset,end,replace=false){
    const id=++token;
    await prepareLive();
    if(id!==token)return false;
    // The device context handles non-native rates. Never bounce a second
    // full-length OfflineAudioContext while changing a fader.
    const buffer=context.createBuffer(2,pcm.left.length,pcm.sampleRate);
    buffer.copyToChannel(pcm.left,0);buffer.copyToChannel(pcm.right,1);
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
  return {play,stop,release,prime,position,prepareLive,
    remix:pcm=>audition(pcm,0,until,true),get path(){return path;}};
}
