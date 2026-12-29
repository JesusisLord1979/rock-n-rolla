"""Rebuild the two CC0 SF3 banks from verified, individual instrument notes."""
import argparse
import io
import json
import re
import tarfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote

import numpy as np
from scipy.io import wavfile

from build_electronic_banks import ROOT, Zone, build
from build_recorded_banks import BASE, NOTICES, validate, verify

VCSL='https://github.com/sgossner/VCSL'
FREEPATS='https://freepats.zenvoid.org/Organ/DrawbarOrganEmulation/DrawbarOrganEmulation-SFZ-20190712.tar.xz'
ARCHIVE='e2da18b0a4d13be7020037e18e4a719387433357e7603d0773990e794dcf5d0f'
CC0='a2010f343487d3f7618affe54f789f5487602331c0a8d03f49e9a7c547cf0499'
NOTES=json.loads(Path(__file__).with_name('hohner_notes.json').read_text())


def read(source):
    rate,x=wavfile.read(source)
    if rate!=44100 or x.ndim!=1:
        raise ValueError('Expected a 44.1 kHz mono recording')
    return x.astype(float)


def harmonica(work,download):
    url='https://raw.githubusercontent.com/sgossner/VCSL/'+NOTES['commit']+'/'
    verify(work/'LICENSE',url+'LICENSE',CC0,download)
    def check(entry):
        verify(work/entry['file'],url+quote(entry['file']),entry['sha256'],download)
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(check,NOTES['files']))
    zones=[]
    for articulation,velocity in [('Soft',(1,65)),('Normal',(66,96)),('Vib',(97,127))]:
        sources={}
        for entry in NOTES['files']:
            path=Path(entry['file'])
            if path.parent.name!=articulation:
                continue
            note=path.stem.split('_')[-1]
            # VCSL calls middle C C3. Normal lacks G3. Interpolate between
            # its two neighbours instead of duplicating a velocity layer.
            key=12*(int(note[1])+2)+{'C':0,'E':4,'G':7}[note[0]]
            sources[key]=path
        keys=sorted(sources)
        for i,key in enumerate(keys):
            lo=55 if i==0 else (keys[i-1]+key)//2+1
            hi=96 if i==len(keys)-1 else (key+keys[i+1])//2
            zones.append(Zone(f'Hohner-{articulation}-{key}',key,(lo,hi),velocity,read(work/sources[key]),
                              release_tc=-4550,sample_rate=44100,quality=6))
    assert len(zones)==29
    return zones


def organ(work,download):
    # Read the licensed, already sampled CC0 notes, never the synthesizer.
    verify(work/'fp',FREEPATS,ARCHIVE,download)
    zones=[]
    with tarfile.open(work/'fp','r:xz') as a:
        def get(name):
            return a.extractfile('DrawbarOrganEmulation-SFZ-20190712/'+name).read()
        assert b'Creative Commons CC0' in get('readme.txt')
        for region in get('DrawbarOrganEmulation-20190712.sfz').decode().split('<region>')[1:]:
            fields=dict(re.findall(r'(\w+)=([^\s]+)',region))
            lo,hi,key,start,end=[int(fields[k]) for k in ('lokey','hikey','pitch_keycenter','loop_start','loop_end')]
            wave=read(io.BytesIO(get(fields['sample'])))
            assert 0<start<end<len(wave)
            zones.append(Zone('Drawbar-'+str(key),key,(lo,hi),(1,127),wave,(start,end+1),
                              release_tc=-4080,sample_rate=44100,quality=6))
    assert len(zones)==16
    return zones


def emit(name,source,author,rev,label,msb,program,zones,limits):
    preset=label,msb,program,zones
    validate(preset,limits)
    dest=BASE/'specialist'/(name+'.sf3')
    row=build(name,[preset],dest,comment=author+' / CC0-1.0 / See CLUSTER_1A.md')
    row.update(id=name,path=dest.relative_to(ROOT).as_posix(),name=label,author=author,
               source_upstream=source,commit_or_version=rev,version='0.26.0',
               sizeBytes=row['size_compressed_bytes'],license='CC0-1.0',
               licenseFile=NOTICES+'CC0-1.0.txt',provenanceFile=NOTICES+'CLUSTER_1A.md')
    print(name,row['sizeBytes'],row['sha256'],flush=True)
    return row


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('cache',type=Path)
    parser.add_argument('--download',action='store_true')
    args=parser.parse_args()
    rows=[emit('chicago_harp',VCSL,'Versilian Studios / VCSL',NOTES['commit'],'Hohner Special 20',66,22,
               harmonica(args.cache,args.download),(55,96)),
          emit('b3_drawbar',FREEPATS,'Roberto / FreePats','2019-07-12','B3 Drawbar',67,16,
               organ(args.cache,args.download),(33,98))]
    path=BASE/'manifest.json'
    m=json.loads(path.read_text())
    m['banks']=[b for b in m['banks'] if b['id'] not in {r['id'] for r in rows}]+rows
    path.write_text(json.dumps(m,indent=2,ensure_ascii=False)+'\n')
