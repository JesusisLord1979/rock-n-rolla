import {APP_VERSION} from '../constants.js';
// DAWproject 1.0. Store WAVs without a second multi-track-sized ZIP allocation.
import {encodeStereoWAV} from '../dsp.js';
const utf8=new TextEncoder();
const crcTable=Uint32Array.from({length:256},(_,i)=>{
  for(let bit=0;bit<8;bit++) i=i&1?(i>>>1)^0xedb88320:i>>>1;
  return i>>>0;
});
function crc32(bytes){
  let crc=0xffffffff;
  for(const byte of bytes) crc=crcTable[(crc^byte)&255]^(crc>>>8);
  return (crc^0xffffffff)>>>0;
}
function header(size,signature){
  const bytes=new Uint8Array(size),data=new DataView(bytes.buffer);
  data.setUint32(0,signature,true);
  return {bytes,u16:(at,n)=>data.setUint16(at,n,true),u32:(at,n)=>data.setUint32(at,n,true)};
}
function storedZip(files){
  let offset=0,centralSize=0;
  const filesData=[],central=[];
  for(const [path,bytes] of files){
    const name=utf8.encode(path),crc=crc32(bytes);
    const local=header(30,0x04034b50),entry=header(46,0x02014b50);
    local.u16(4,20);local.u16(6,0x0800);local.u16(12,33);local.u32(14,crc);
    local.u32(18,bytes.length);local.u32(22,bytes.length);local.u16(26,name.length);
    entry.u16(4,20);entry.bytes.set(local.bytes.subarray(4,28),6);entry.u32(42,offset);
    filesData.push(local.bytes,name,bytes);central.push(entry.bytes,name);
    offset+=30+name.length+bytes.length;centralSize+=46+name.length;
  }
  if(offset+centralSize>0xffffffff)throw Error('Project exceeds ZIP32 size limit.');
  const end=header(22,0x06054b50);
  end.u16(8,files.length);end.u16(10,files.length);end.u32(12,centralSize);end.u32(16,offset);
  return new Blob([...filesData,...central,end.bytes],{type:'application/zip'});
}
const xml=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function exportDawProject(song,performance,bundle,title){
  const parts=['lead','chords','bass','drums'],files=[];
  const duration=bundle.length/bundle.sampleRate;
  const tracks=[],lanes=[];
  for(const part of parts){
    const stem=bundle.stems[part],path='audio/'+part+'.wav';
    if(stem.left.length!==bundle.length||stem.right.length!==bundle.length)throw Error('Stem lengths differ.');
    files.push([path,encodeStereoWAV(stem.left,stem.right,bundle.sampleRate)]);
    tracks.push('<Track id="track_'+part+'" name="'+part+'" contentType="audio"><Channel id="channel_'+part+'" role="regular" audioChannels="2" destination="master"/></Track>');
    lanes.push('<Lanes track="track_'+part+'"><Clips timeUnit="seconds"><Clip time="0" duration="'+duration+'" contentTimeUnit="seconds"><Audio channels="2" sampleRate="'+bundle.sampleRate+'" duration="'+duration+'"><File path="'+path+'" external="false"/></Audio></Clip></Clips></Lanes>');
  }
  tracks.push('<Track id="masterTrack" name="Master"><Channel id="master" role="master" audioChannels="2"/></Track>');
  const [numerator,denominator]=song.meter.split('/').map(Number);
  const markers=performance.sectionTimeline.map(s=>'<Marker name="'+xml(s.name??s.key)+'" time="'+s.startSec+'"/>').join('');
  const tempos=performance.sectionTimeline.map(s=>'<RealPoint value="'+(s.bpm??performance.tempo??song.bpm)+'" interpolation="hold" time="'+s.startSec+'"/>').join('');
  const project='<?xml version="1.0" encoding="UTF-8"?><Project version="1.0"><Application name="Rock N Rolla Song Workshop" version="'+APP_VERSION+'"/><Transport><Tempo id="tempo" value="'+(performance.tempo??song.bpm)+'" unit="bpm"/><TimeSignature numerator="'+numerator+'" denominator="'+denominator+'"/></Transport><Structure>'+tracks.join('')+'</Structure><Arrangement name="'+xml(title)+'"><Lanes timeUnit="seconds">'+lanes.join('')+'</Lanes><Markers timeUnit="seconds">'+markers+'</Markers><TempoAutomation timeUnit="seconds" unit="bpm"><Target parameter="tempo"/>'+tempos+'</TempoAutomation></Arrangement></Project>';
  files.unshift(['project.xml',utf8.encode(project)],['metadata.xml',utf8.encode('<?xml version="1.0" encoding="UTF-8"?><MetaData><Title>'+xml(title)+'</Title></MetaData>')]);
  return storedZip(files);
}
