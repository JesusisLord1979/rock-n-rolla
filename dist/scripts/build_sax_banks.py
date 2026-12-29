"""Build a separate staccato tenor and a two-preset alto/baritone SF3."""
import argparse
import json
import math
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote

import numpy as np
from scipy.io import wavfile
from build_electronic_banks import ROOT, Zone, build
from build_recorded_banks import BASE, NOTICES, verify, validate

SOURCES=json.loads(Path(__file__).with_name('sax_notes.json').read_text())
VCSL='sgossner/VCSL'
MTG='sfzinstruments/MTG.SoloSax'
CC0='a2010f343487d3f7618affe54f789f5487602331c0a8d03f49e9a7c547cf0499'
BY='9ba9550ad48438d0836ddab3da480b3b69ffa0aac7b7878b5a0039e7ab429411'


def check(work,download,source,repo,license_file,digest):
    idx=SOURCES[source]
    url='https://raw.githubusercontent.com/'+repo+'/'+idx['commit']+'/'
    verify(work/license_file,url+'LICENSE',digest,download)
    for part,sha in idx.get('maps',{}).items():
        verify(work/(part+'.txt'),url+'MTG%20Solo%20Saxophones/Data/'+part+'_rr1.txt',sha,download)
    def read(entry):
        verify(work/entry['file'],url+quote(entry['file']),entry['sha256'],download)
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(read,idx['files']))


def tenor(work):
    zones=[]
    for level,velocity in [(1,(1,91)),(2,(92,127))]:
        files={}
        for entry in SOURCES['tenor']['files']:
            file=Path(entry['file'])
            pitch,octave,layer=re.search(r'Main_([A-G]#?)(\d)_vl(\d)',file.name).groups()
            if int(layer)==level:
                key=12*(int(octave)+2)+['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'].index(pitch)
                files[key]=file
        keys=sorted(files)
        for i,key in enumerate(keys):
            lo=44 if not i else (keys[i-1]+key)//2+1
            hi=88 if i==len(keys)-1 else (key+keys[i+1])//2
            rate,samples=wavfile.read(work/files[key])
            assert rate==48000
            x=samples.astype(float)
            if x.ndim==2:
                x=x.mean(axis=1)
            zones.append(Zone(f'Tenor-{level}-{key}',key,(lo,hi),velocity,x,
                              release_tc=-4410,sample_rate=48000,quality=6))
    return zones


def solo(work,kind,layers):
    maps=[]
    for letter,velocity in layers:
        rows=(work/f'{kind}_{letter}.txt').read_text().splitlines()
        for row in rows:
            attr=dict(re.findall(r'(\w+)=([^\s]+)',row))
            name=attr['sample'].replace('$EXT','flac')
            path=work/'MTG Solo Saxophones'/'Samples'/name
            maps.append((path,int(attr['key']),velocity,int(attr.get('tune','0'))))
    def make(entry):
        path,key,velocity,cents=entry
        # Retain the non-looped performance, using kinwie's first-round tuning.
        rate=round(48000*2**(cents/1200))
        cmd=['ffmpeg','-loglevel','error','-i',str(path),'-af',f'asetrate={rate}',
             '-ar','48000','-ac','1','-f','f32le','pipe:1']
        x=np.frombuffer(subprocess.check_output(cmd),'<f4')
        return Zone(f'{kind}-{key}-{velocity[0]}',key,(key,key),velocity,x,
                    release_tc=round(1200*math.log2(.105)),sample_rate=48000,quality=6)
    with ThreadPoolExecutor(3) as pool:
        return list(pool.map(make,maps))


def save(repo,source,name,author,license_name,presets):
    file=BASE/'specialist'/(name+'.sf3')
    row=build(name,presets,file,comment=author+' / '+license_name+' / See CLUSTER_1A.md')
    row.update(id=name,path=file.relative_to(ROOT).as_posix(),name=' / '.join(p[0] for p in presets),
               author=author,source_upstream='https://github.com/'+repo,commit_or_version=SOURCES[source]['commit'],
               version='0.26.0',sizeBytes=row['size_compressed_bytes'],license=license_name,
               licenseFile=NOTICES+license_name+'.txt',provenanceFile=NOTICES+'CLUSTER_1A.md')
    print(name,row['sizeBytes'],row['sha256'],flush=True)
    return row


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('cache',type=Path)
    p.add_argument('--download',action='store_true')
    args=p.parse_args()
    check(args.cache,args.download,'tenor',VCSL,'LICENSE',CC0)
    check(args.cache,args.download,'mtg',MTG,'MTG-LICENSE',BY)
    honk=('Tenor Honk',66,66,tenor(args.cache))
    validate(honk,(44,88))
    single=save(VCSL,'tenor','tenor_honk','Versilian Studios / VCSL','CC0-1.0',[honk])
    alto=('MTG Alto Sax',66,65,solo(args.cache,'alt',[('p',(1,78)),('f',(79,127))]))
    bari=('MTG Baritone Sax',66,67,solo(args.cache,'bar',[('p',(1,54)),('m',(55,94)),('f',(95,127))]))
    validate(alto,(49,81))
    validate(bari,(36,69))
    pair=save(MTG,'mtg','solo_saxes','MTG / kinwie','CC-BY-4.0',[alto,bari])
    path=BASE/'manifest.json'
    data=json.loads(path.read_text())
    data['banks']=[b for b in data['banks'] if b['id'] not in (single['id'],pair['id'])]+[single,pair]
    path.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
