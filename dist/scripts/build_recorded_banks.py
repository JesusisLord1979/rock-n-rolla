"""Build the Workshop's v0.22 recorded-instrument banks. See RECORDED.md."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import argparse
import hashlib
import json
import math
import re
import subprocess
import numpy as np
from build_electronic_banks import ROOT, RATE, Zone, build

BASE = ROOT / 'assets/soundfonts'
NOTICES = 'licenses/soundfonts/recorded/'
COMMIT = '57243cca85277dbcc120ce17c6178032f93c80f3'
ARCHTOP = 'https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/' + COMMIT + '/'
FREE = 'https://freepats.zenvoid.org/'
BASS = 'https://github.com/freepats/electric-bass-YR/releases/download/2019-09-30/'
SOURCES = {
    'UprightPianoKW': (FREE+'Piano/UprightPianoKW/UprightPianoKW-SFZ+FLAC-20220221.7z',
                       '3a66da3b25a2fd9499d90bcf09f1aee4431825796e249361b48af59b1201e703'),
    'SpanishClassicalGuitar': (FREE+'Guitar/SpanishClassicalGuitar/SpanishClassicalGuitar-SFZ+FLAC-20190618.7z',
                              '903916921a21662d2237ade7f0e98e55de93cb7b86da219e4e10f4ad385b8f5e'),
    'FingerBassYR': (BASS+'FingerBassYR-SFZ+FLAC-20190930.7z',
                     '36f87ec9eb086ef25050312522aacf71213c582f46989e0c5a12681304596587'),
    'PickedBassYR': (BASS+'PickedBassYR-SFZ+FLAC-20190930.7z',
                     'aa7650fc206a7ed83ecafa36a24572e1f4ea041938182b981bf111b99e1b8e85'),
    'MuldjordKit': ('https://github.com/freepats/muldjordkit/releases/download/2020-10-18/MuldjordKit-SFZ+FLAC-20201018.7z',
                    '89261006296a9a4d93dfda2c1c5a3925215e24329f408c2c8bc1bcf6ea123c8f')
}


def verify(path, url, expected, download):
    if download and not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(['curl','-fSLs','--retry','2',url,'-o',str(path)],check=True)
    if hashlib.sha256(path.read_bytes()).hexdigest() != expected:
        raise ValueError('Source checksum mismatch: ' + str(path))


def extract(directory, download):
    import py7zr
    inputs=directory/'inputs'
    for url,sha in SOURCES.values():
        archive=directory/url.rsplit('/',1)[1]
        verify(archive,url,sha,download)
        with py7zr.SevenZipFile(archive) as z:
            z.extractall(path=inputs)
    hashes=json.loads(Path(__file__).with_name('archtop_source_sha256.json').read_text())
    def check_mic(note):
        folder='Samples/' if note.startswith('acoustic/') else 'Programs/' if note.endswith('.sfz') else ''
        verify(inputs/'Shinyguitar'/note, ARCHTOP+folder+note, hashes[note],download)
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(check_mic, hashes))
    return inputs


def regions(file):
    # The six checksum-pinned SFZ maps use only explicit region/group keys,
    # pitches and velocity bounds. Select one recorded take from each RR set.
    def attrs(text):
        return dict(re.findall(r'(\w+)=(\S+)',text))
    for group in file.read_text().split('<group>')[1:]:
        metadata,*notes=group.split('<region>')
        for note in notes:
            r={**attrs(metadata),**attrs(note)}
            if float(r.get('lorand',0)): continue
            root=int(r.get('pitch_keycenter',r.get('key',60)))
            keys=(int(r.get('lokey',root)),int(r.get('hikey',root)))
            velocities=(max(1,int(r.get('lovel',1))),int(r.get('hivel',127)))
            yield file.parent/r['sample'].replace('\\','/'), root, keys, velocities


def recording(path, maximum):
    cmd=['ffmpeg','-loglevel','error','-i',str(path),'-t',str(maximum),
         '-ac','1','-ar',str(RATE),'-f','f32le','pipe:1']
    data=subprocess.run(cmd,stdout=subprocess.PIPE,check=True).stdout
    samples=np.frombuffer(data,'<f4').astype(float)
    # Retain room sound. Short fade at the end of any capped tail.
    n=min(len(samples)//4, int(.120*RATE))
    samples[-n:]*=np.linspace(1,0,n)
    return samples


def melodic(file, label, program, duration, release, bounds):
    zones=[]
    for path,root,keys,vel in regions(file):
        if not path.is_file(): raise FileNotFoundError(path)
        if keys[0] > bounds[1] or keys[1] < bounds[0]: continue
        lo,hi=keys
        if hi>=bounds[1] or path.parent.name in ('finger','pick') and hi>=45:
            hi=bounds[1]
        zones.append(Zone(f'P{program}-{root}-{vel[0]}',root,(max(lo,bounds[0]),hi),vel,
                          recording(path,duration),release_tc=round(1200*math.log2(release))))
    return label,65,program,zones


def drums(file):
    # Map the original kit layout to the Workshop GM note numbers. Alternate
    # hits cover the remaining GM slots. No unrelated samples mixed in.
    gm=['KdrumL','KdrumR','SnareRest1','Snare1','SnareRest2','Snare2','Tom4',
        'HihatClosed','Tom4','HihatClosed','Tom3','HihatOpen','Tom2','Tom2',
        'CrashL','Tom1','RideL','China','RideRBell','HihatOpen','CrashR',
        'RideRBell','CrashR','SnareRest2','RideR']
    kit={}
    for path,_,_,vel in regions(file):
        kit.setdefault(path.parent.name,[]).append((vel,path))
    zones=[]
    for key,name in enumerate(gm,35):
        layers=kit[name]
        centers=[round((len(layers)-1)*i/4) for i in range(5)]
        for i,(lo,hi) in enumerate([(1,32),(33,55),(56,79),(80,104),(105,127)]):
            path=layers[centers[i]][1]
            choke=int(key in (42,44,46))
            cymbal=name.startswith(('Crash','Ride','China'))
            release=3.5 if cymbal else 1.5
            zones.append(Zone(f'Kit-{key}-{i}',key,(key,key),(lo,hi),recording(path,5 if cymbal else 2.8),
                             choke=choke,release_tc=round(1200*math.log2(release))))
    return 'Muldjord Acoustic',128,0,zones


def validate(preset,bounds):
    label,_,_,zones=preset
    for k in range(bounds[0],bounds[1]+1):
        layers=sorted(z.velocities for z in zones if z.keys[0]<=k<=z.keys[1])
        velocity=1
        for lo,hi in layers:
            if lo!=velocity: raise ValueError((label,k,layers))
            velocity=hi+1
        if velocity!=128: raise ValueError((label,k,layers))


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('workdir', type=Path)
    parser.add_argument('--download', action='store_true',help='Fetch missing source archives and individual samples')
    args=parser.parse_args()
    directory=extract(args.workdir,args.download)
    files={name:next(directory.glob(name+'*/*.sfz')) for name in [*SOURCES,'Shinyguitar']}
    manifest=BASE/'manifest.json'
    data=json.loads(manifest.read_text())
    def emit(name,author,source,revision,presets,bounds,by=False):
        for preset in presets: validate(preset,bounds)
        dest=BASE/'specialist'/(name+'.sf3')
        license='CC-BY-4.0' if by else 'CC0-1.0'
        row=build(name,presets,dest,comment=author+' / '+license+' / Workshop SF3 adaptation. See RECORDED.md.')
        row.update(id=name,path=dest.relative_to(ROOT).as_posix(),name=presets[0][0] if len(presets)==1 else 'Electric Bass YR',
                   author=author,source_upstream=source,commit_or_version=revision,
                   version='0.22.0',sizeBytes=row['size_compressed_bytes'],license=license,
                   licenseFile=NOTICES+license+'.txt',provenanceFile=NOTICES+'RECORDED.md')
        data['banks']=[b for b in data['banks'] if b['id']!=name]+[row]
        print(name,row['sizeBytes'],row['sha256'],flush=True)
    emit('archtop_mic','D. Smolken / Karoryfer Lecolds',
         'https://github.com/sfzinstruments/karoryfer.shinyguitar/tree/'+COMMIT,COMMIT,
         [melodic(files['Shinyguitar'],'Archtop Acoustic',25,5.8,.75,(37,84))],(37,84))
    emit('upright_kw','Gonzalo and Roberto / FreePats',SOURCES['UprightPianoKW'][0],'2022-02-21',
         [melodic(files['UprightPianoKW'],'Living Room Piano',0,7.5,.65,(21,108))],(21,108))
    emit('classical_acoustic','Roberto / FreePats',SOURCES['SpanishClassicalGuitar'][0],'2019-06-18',
         [melodic(files['SpanishClassicalGuitar'],'Spanish Acoustic',24,5.8,.85,(40,84))],(40,84))
    emit('electric_yr','Andrea Biasior and Roberto / FreePats',
         FREE+'ElectricGuitar/clean-electric-bass.html#BassYR','2019-09-30',
         [melodic(files['FingerBassYR'],'Finger Electric',33,5,.38,(28,60)),
          melodic(files['PickedBassYR'],'Pick Electric',34,5,.27,(28,60))],(28,60))
    emit('muldjord_kit','Lars Muldjord and Roberto / FreePats',SOURCES['MuldjordKit'][0],'2020-10-18',
         [drums(files['MuldjordKit'])],(35,59),True)
    manifest.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')


if __name__=='__main__':
    main()
