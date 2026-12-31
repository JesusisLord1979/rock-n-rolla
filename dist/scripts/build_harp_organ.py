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
from scipy.signal import resample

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


def pitch(wave,key):
    """Median fundamental over the recorded sustain, excluding onset and release."""
    size,fft=8192,32768
    rate=44100
    ref=440*2**((key-69)/12)
    center=ref*fft/rate
    low,high=round(center*.92),round(center*1.08)
    taper=np.hanning(size)
    estimates=[]
    for frame in np.lib.stride_tricks.sliding_window_view(wave,size)[::size//2]:
        spec=np.abs(np.fft.rfft(frame*taper,fft))
        k=low+np.argmax(spec[low:high])
        if not low<k<high:continue
        a,b,c=np.log(spec[k-1:k+2]+1e-20)
        offset=.5*(a-c)/(a-2*b+c) if 2*b>a+c else 0
        estimates.append((spec[k],1200*np.log2((k+offset)/center)))
    level,cent=np.array(estimates).T
    voiced=cent[level>.26*level.max()]
    crop=max(1,len(voiced)//8)
    if len(voiced)<6:raise ValueError(f'Missing sustain for {key}')
    return float(np.median(voiced[crop:-crop]))



def harmonica(work,download):
    url='https://raw.githubusercontent.com/sgossner/VCSL/'+NOTES['commit']+'/'
    verify(work/'LICENSE',url+'LICENSE',CC0,download)
    def check(entry):
        verify(work/entry['file'],url+quote(entry['file']),entry['sha256'],download)
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(check,NOTES['files']))
    zones=[]
    calibration=[]
    soft_g4=None
    for articulation,velocity in [('Soft',(1,65)),('Normal',(66,96)),('Vib',(97,127))]:
        sources={}
        for entry in NOTES['files']:
            path=Path(entry['file'])
            if path.parent.name!=articulation:
                continue
            note=path.stem.split('_')[-1]
            # VCSL calls middle C C3. Use the recorded straight G4 for the
            # missing normal attack instead of stretching neighbouring reeds.
            key=12*(int(note[1])+2)+{'C':0,'E':4,'G':7}[note[0]]
            sources[key]=path
        if articulation=='Soft':
            soft_g4=sources[67]
        if articulation=='Normal':
            sources.setdefault(67,soft_g4)
        keys=sorted(sources)
        for i,key in enumerate(keys):
            lo=60 if i==0 else (keys[i-1]+key)//2+1
            hi=96 if i==len(keys)-1 else (key+keys[i+1])//2
            raw=read(work/sources[key])
            cents=pitch(raw,key)
            if abs(cents)>60:raise ValueError(f'Unexpected tuning for {sources[key]}')
            # Lower a sharp voice by spreading the entire take over more
            # frames. Retain the attack, natural vibrato and complete release.
            tuned=resample(raw,round(len(raw)*2**(cents/1200)))
            after=pitch(tuned,key)
            if abs(after)>.6:raise ValueError(f'Calibration failed at {key}: {after}')
            name=f'Hohner-{articulation}-{key}'
            calibration.append(dict(name=name,source=sources[key].name,root=key,
                keys=[lo,hi],velocity=velocity,hz=round(440*2**((key-69)/12),4),
                beforeCents=round(cents,3),afterCents=round(after,3)))
            zones.append(Zone(name,key,(lo,hi),velocity,tuned,
                              release_tc=-4550,sample_rate=44100,quality=6))
    assert len(zones)==30 and len({item['source'] for item in calibration})==29
    report=ROOT/'tests/reports/v026-harp-tuning.json'
    report.write_text(json.dumps(dict(a4Hz=440,zones=calibration),indent=2)+'\n')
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
               harmonica(args.cache,args.download),(60,96)),
          emit('b3_drawbar',FREEPATS,'Roberto / FreePats','2019-07-12','B3 Drawbar',67,16,
               organ(args.cache,args.download),(33,98))]
    from check_harp_pitch import audit
    report=ROOT/'tests/reports/v026-harp-tuning.json'
    result=audit(BASE/'specialist/chicago_harp.sf3',report,pitch)
    report.write_text(json.dumps(result,indent=2)+'\n')
    path=BASE/'manifest.json'
    m=json.loads(path.read_text())
    m['banks']=[b for b in m['banks'] if b['id'] not in {r['id'] for r in rows}]+rows
    path.write_text(json.dumps(m,indent=2,ensure_ascii=False)+'\n')
