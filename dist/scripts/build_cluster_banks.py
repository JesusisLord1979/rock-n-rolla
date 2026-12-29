"""Convert pinned CC0 instrument recordings to two v0.26 Cluster 1A banks."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
import argparse
import hashlib
import json
import math
import subprocess

import numpy as np
from build_electronic_banks import ROOT, Zone, build
from build_recorded_banks import BASE, NOTICES, validate, verify

SOURCES = json.loads(Path(__file__).with_name('cluster_recordings.json').read_text())
RATE = 44100
BASS = 'dsmolken.double-bass'
DRUMS = 'karoryfer.big-rusty-drums'
LICENSE = 'a2010f343487d3f7618affe54f789f5487602331c0a8d03f49e9a7c547cf0499'
VELOCITIES = {
    BASS: [(1, 58), (59, 93), (94, 127)],
    DRUMS: [(1, 40), (41, 68), (69, 96), (97, 127)]
}
# Correct the two flat stopped notes (cents, measured against A440).
TUNING = {27: (26, 32, 32), 34: (29, 3, 2)}
AUX = {39, 54, 56, 58}


def source_url(name):
    return 'https://raw.githubusercontent.com/sfzinstruments/'+name+'/'+SOURCES[name]['commit']+'/'


def check_source(work, name, download):
    url = source_url(name)
    verify(work/name/'LICENSE', url+'LICENSE', LICENSE, download)
    def check(entry):
        rel = entry['file']
        path = work/name/rel
        verify(path, url+quote(rel), entry['sha256'], download)
        if path.stat().st_size != entry['size']:
            raise ValueError('Source length mismatch: '+rel)

    with ThreadPoolExecutor(4) as pool:
        list(pool.map(check, (e for _, layers in SOURCES[name]['notes'] for e in layers)))


def recording(path, duration, fade, cents=0):
    # All selected mono one-shots are at 44.1 kHz. Correct tuning before
    # encoding. No onset detector for brushes or string attack noise.
    input_rate = round(44100*2**(cents/1200))
    cmd = ['ffmpeg','-loglevel','error','-i',str(path),'-af','asetrate='+str(input_rate),
           *(['-t',str(duration)] if duration else []),'-ac','1','-ar',str(RATE),'-f','f32le','pipe:1']
    x = np.frombuffer(subprocess.check_output(cmd),'<f4').astype(float)
    ramp = round(.0005*RATE)
    x[:ramp] *= np.linspace(0,1,ramp)
    n = min(len(x)//3,round(fade*RATE))
    x[-n:] *= np.cos(np.linspace(0, np.pi/2, n))**2
    return x


def make_zones(work, name):
    notes = SOURCES[name]['notes']
    zones = []
    for i, (root, layers) in enumerate(notes):
        if name == BASS:
            lo = 28 if i==0 else (notes[i-1][0]+root)//2+1
            hi = 67 if i==len(notes)-1 else (notes[i+1][0]+root)//2
            duration, fade, release = None, .02, .30
        else:
            lo = hi = root
            cymbal = root >= 49 and root != 50 or root == 46
            duration, fade, release = (None, .02, 3.2) if cymbal else (None, .02, 1.2)
            if root == 40:
                # Take one short brush motion from a long continuous stir.
                duration, fade, release = .54, .25, .42
        for j, (entry, vel) in enumerate(zip(layers, VELOCITIES[name], strict=True)):
            cents = TUNING.get(root,(0,0,0))[j] if name == BASS else 0
            audio = recording(work/name/entry['file'], duration, fade, cents)
            zones.append(Zone(f'{"Rubner" if name == BASS else "Brush"}-{root}-{j}',
                              root, (lo,hi), vel, audio,
                              choke=int(name==DRUMS and root in (42,44,46)),
                              release_tc=round(1200*math.log2(release)),sample_rate=RATE,quality=6))
    return zones


def emit(work, name, bank_id, label, bank, program, author):
    preset = label, bank, program, make_zones(work, name)
    if name == BASS:
        validate(preset,(28,67))
    else:
        # The GS aux percussion route owns claps, tambourines, cowbells and vibraslap.
        for key in set(range(35,60))-AUX:
            validate(preset,(key,key))
    dest = BASE/'specialist'/(bank_id+'.sf3')
    row = build(bank_id, [preset], dest, comment=author+' / CC0-1.0 / See CLUSTER_1A.md')
    row.update(id=bank_id,path=dest.relative_to(ROOT).as_posix(),name=label,author=author,
               source_upstream='https://github.com/sfzinstruments/'+name,
               commit_or_version=SOURCES[name]['commit'], version='0.26.0',
               sizeBytes=row['size_compressed_bytes'],license='CC0-1.0',
               licenseFile=NOTICES+'CC0-1.0.txt',provenanceFile=NOTICES+'CLUSTER_1A.md')
    print(bank_id,row['sizeBytes'],row['sha256'],flush=True)
    return row


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('workdir',type=Path)
    parser.add_argument('--download',action='store_true',help='Fetch only the pinned single notes and kit hits')
    args=parser.parse_args()
    if hashlib.sha256((ROOT/NOTICES/'CC0-1.0.txt').read_bytes()).hexdigest()!=LICENSE:
        raise ValueError('Local CC0 legal text does not match source licenses')
    for src in SOURCES:
        check_source(args.workdir,src,args.download)
    rows = [emit(args.workdir,BASS,'upright_bass','Upright Bass',66,32,'D. Smolken'),
            emit(args.workdir,DRUMS,'brush_kit','Brush Kit',128,40,'Karoryfer / Big Rusty Drums')]
    manifest=BASE/'manifest.json'
    data=json.loads(manifest.read_text())
    data['banks']=[b for b in data['banks'] if b['id'] not in {r['id'] for r in rows}]+rows
    manifest.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')


if __name__=='__main__':
    main()
