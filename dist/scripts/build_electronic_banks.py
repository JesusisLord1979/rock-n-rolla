"""Build the Workshop's original drum-machine and bass-synth models as SF3.
Requires Python 3, NumPy, SciPy and FFmpeg with libvorbis; no network or inputs.
The sample assets and this recipe are covered by licenses/soundfonts/MODELED-MIT.txt.
"""
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from pathlib import Path
from struct import pack
import argparse
import hashlib
import json
import subprocess

import numpy as np
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parents[1]
RATE = 24000
TAU = np.pi * 2


@dataclass
class Zone:
    name: str
    root: int
    keys: tuple
    velocities: tuple
    wave: np.ndarray
    loop: tuple = (0, 0)
    choke: int = 0
    release_tc: int | None = None
    sample_rate: int = RATE
    quality: int = 4


def bass(kind, root, hard):
    """Band-limited harmonic spectra with a decaying resonant cutoff."""
    freq = 440 * 2 ** ((root - 69) / 12)
    cycle = round(RATE * 16 / freq)
    start = cycle * max(1, round(RATE * .7 / cycle))
    end = start + cycle * 2
    t = np.arange(end + 512) / RATE
    # Quantize one 16-cycle block to a whole number of samples for a clickless loop.
    angle = TAU * (16 * RATE / cycle) * t
    cutoff = 440 + (1300 + 3100 * hard) * np.exp(-t / (.085 if kind > 1 else .19))
    wave = np.zeros(len(t))
    for harmonic in range(1, min(95, int(.44 * RATE / freq)) + 1):
        if kind in (1, 3) and harmonic % 2 == 0:
            continue
        if kind == 4 and harmonic > 2:
            break
        f = harmonic * freq
        response = 1 / np.sqrt(1 + (f / cutoff) ** 8)
        if kind in (2, 3):
            response += 1.7 * np.exp(-((f-cutoff) / (cutoff*.22))**2)
        a = (1 if harmonic == 1 else .08) if kind == 4 else 1/harmonic
        wave += a * response * np.sin(harmonic * angle + .2 * (harmonic % 3))
    if kind in (2, 3):
        wave = np.tanh(wave * (1.35 + .75 * hard))
    wave *= (1 - np.exp(-t / .002)) * (.75 + .25 * np.exp(-t / .21))
    # Crossfade each matched phase at the end of the integral-cycle loop.
    n = min(480, cycle)
    mix = np.linspace(0, 1, n)
    wave[end-n:end] = wave[end-n:end]*(1-mix)+wave[start-n:start]*mix
    wave[end:] = wave[start:start+len(wave)-end]
    return wave, (start, end)


def drum(kind, voice):
    # Four original voicings: long resonant analog, punch analog, short digital,
    # and a 12-bit, sample-and-hold coloration of the generated drum sounds.
    rng = np.random.default_rng(87217 + kind*137 + voice*19)
    t = np.arange(round(RATE * (1.7 if voice in [36,49,51] else .8))) / RATE
    n = rng.uniform(-1,1,len(t))
    def noise(lo, hi):
        return sosfilt(butter(2, (lo,hi), 'bandpass', fs=RATE, output='sos'), n)
    body = [1.0,.78,.56,.72][kind]
    if voice == 36:
        f = [46,54,64,49][kind]
        phase = TAU * (f*t+(.035*([138,243,261,195][kind]))*(1-np.exp(-t/.035)))
        x = np.sin(phase)*np.exp(-t/(body*.34)) + .52*noise(1400,6800)*np.exp(-t/.005)
    elif voice in (38,37):
        freq = 181 if voice == 38 else 830
        x = (np.sin(TAU*freq*t)+.35*np.sin(TAU*freq*1.53*t))*np.exp(-t/(body*(.07 if voice==38 else .021)))
        x += noise(1050,9200)*np.exp(-t/(body*(.15 if voice==38 else .018)))*(1.65 if voice==38 else .3)
    elif voice == 39:
        env=sum(np.exp(-np.maximum(0,t-d)/length)*(t>=d) for d,length in [(0,.004),(.011,.003),(.020,.004),(.030,.084*body)])
        x=noise(700,6400)*env
    elif voice in (42,44,46,49,51):
        partials = [377,519,713,947,1231,1511] if kind == 0 else [409,577,809,1027,1423,1741]
        metal=sum(np.sign(np.sin(TAU*f*t)) for f in partials)/6
        metal=sosfilt(butter(3,4700,'highpass',fs=RATE,output='sos'),metal)
        decay = {42:.042,44:.051,46:.28,49:.58,51:.39}[voice]*body
        x=(metal*.78+noise(3950,10300)*.45)*np.exp(-t/decay)
        if voice==51:
            x += .31*np.sin(TAU*2630*t)*np.exp(-t/.115)
    elif voice in (45,47,50):
        freq={45:111,47:146,50:190}[voice]*(1+.035*kind)
        x=np.sin(TAU*freq*(t+.016*(1-np.exp(-t/.032))))*np.exp(-t/(.19*body))
        x+=noise(900,5100)*.24*np.exp(-t/.015)
    elif voice in (54,69,70,73):
        x=noise(2400,9700)*np.exp(-t/(.064*body))*(.72+.28*np.cos(TAU*59*t))
    else:
        f=466 if voice==56 else 823
        x=(np.sin(TAU*f*t)+.62*np.sin(TAU*f*1.524*t))*np.exp(-t/(body*.078))
    if kind==2:
        x=np.tanh(x*1.75)*(t<.72)
    if kind==3:
        x=np.repeat(x[::2],2)[:len(t)]
        x=np.round(np.tanh(1.9*x)*2047)/2047
    x*=np.minimum(1,t/.00055)*np.clip((t[-1]-t)/.018,0,1)
    return x


def chunk(tag,data):
    return tag.encode()+pack('<I',len(data))+data+bytes(len(data)%2)


def group(name,*items):
    return chunk('LIST',name.encode()+b''.join(items))


def encode(zone):
    peak = np.max(np.abs(zone.wave))
    if not np.isfinite(peak) or peak<1e-6:
        raise ValueError('Silent or invalid model: '+zone.name)
    pcm=np.rint(zone.wave/peak*23500).astype('<i2').tobytes()
    # FFmpeg bitexact disables per-process random Ogg serial numbers and encoder timestamps.
    args=['ffmpeg','-hide_banner','-loglevel','error','-f','s16le','-ar',str(zone.sample_rate),'-ac','1','-i','pipe:0',
          '-c:a','libvorbis','-q:a',str(zone.quality),'-threads','1','-fflags','+bitexact','-flags:a','+bitexact','-f','ogg','pipe:1']
    return subprocess.run(args,input=pcm,stdout=subprocess.PIPE,check=True).stdout


def build(name,presets,dest, comment='Original procedural Workshop instruments. MIT. No third-party recordings.'):
    tags='phdr pbag pmod pgen inst ibag imod igen shdr'.split()
    pd={tag:bytearray() for tag in tags}
    payload=bytearray()
    info=group('INFO',chunk('ifil',pack('<HH',3,0)),chunk('isng',b'EMU8000\0'),chunk('INAM',name.encode()+b'\0'),
               chunk('ICMT',comment.encode()+b'\0'))
    for i,(label,msb,program,zones) in enumerate(presets):
        if len(label.encode()) > 19:
            raise ValueError('Overlong preset name: '+label)
        pd['phdr']+=pack('<20sHHHIII',label.encode(),program,msb,i,0,0,0)
        pd['pbag']+=pack('<HH',i,0)
        pd['pgen']+=pack('<HH',41,i)
        pd['inst']+=pack('<20sH',label.encode(),len(pd['ibag'])//4)
        with ThreadPoolExecutor(max_workers=3) as pool:
            for z,ogg in zip(zones,pool.map(encode,zones)):
                start=len(payload)
                payload.extend(ogg)
                idx=len(pd['shdr'])//46
                pd['shdr']+=pack('<20sIIIIIBbHH',z.name.encode(),start,len(payload),*z.loop,z.sample_rate,z.root,0,0,17)
                pd['ibag']+=pack('<HH',len(pd['igen'])//4,0)
                pd['igen']+=pack('<HBBHBB',43,*z.keys,44,*z.velocities)
                pd['igen']+=pack('<Hh',38,z.release_tc if z.release_tc is not None else (-3000 if z.loop[1] else -1500))
                if z.choke:
                    pd['igen']+=pack('<HH',57,z.choke)
                pd['igen']+=pack('<HHHH',54,int(bool(z.loop[1])),53,idx)
    n=len(presets)
    pd['phdr']+=pack('<20sHHHIII',b'EOP',0,0,n,0,0,0)
    pd['pbag']+=pack('<HH',n,0)
    pd['inst']+=pack('<20sH',b'EOI',len(pd['ibag'])//4)
    pd['ibag']+=pack('<HH',len(pd['igen'])//4,0)
    for k in ['i','p']:
        pd[k+'mod']+=bytes(10)
        pd[k+'gen']+=bytes(4)
    pd['shdr']+=b'EOS'+bytes(43)
    raw=chunk('RIFF',b'sfbk'+info+group('sdta',chunk('smpl',payload))+group('pdta',*[chunk(tag,pd[tag]) for tag in tags]))
    dest.write_bytes(raw)
    return {'bank_id':name,'filename':dest.name,'size_compressed_bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),
            'instruments':[{'name':label,'msb':msb,'lsb':0,'patch':program} for label,msb,program,_ in presets]}


def bass_presets():
    labels=['Ladder Saw','Ladder Pulse','Acid Saw','Acid Pulse','Sine Sub']
    for k,label in enumerate(labels):
        zones=[]
        for key in [24,36,48,60,72]:
            for hard in [0,1]:
                wave,loop=bass(k,key,hard)
                zones.append(Zone(f'B{k}-{key}-{hard}',key,(0 if key==24 else key-5,127 if key==72 else key+6),
                                  (77,127) if hard else (1,76),wave,loop))
        yield label,64,38+k,zones


def drum_presets():
    # Every GM percussion key from 35–81 has an assigned source; the kit
    # groups neighboring articulations so the core workshop MIDI also travels.
    voices=[(35,36,36),(37,37,37),(38,38,38),(39,39,39),(40,40,38),(41,41,45),
            (42,42,42),(43,43,45),(44,44,44),(45,45,45),(46,46,46),(47,48,47),
            (49,49,49),(50,50,50),(51,53,51),(54,54,54),(55,55,49),(56,56,56),
            (57,57,49),(58,58,56),(59,59,51),(60,68,50),(69,70,69),(71,74,73),(75,81,76)]
    for k,label in enumerate(['Resonant Analog','Punch Analog','Dry Digital','12-bit Chopped']):
        zones=[Zone(f'D{k}-{lo}',v,(lo,hi),(1,127),drum(k,v),choke=int(v in (42,44,46))) for lo,hi,v in voices]
        yield label,128,[25,26,27,28][k],zones


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--out',type=Path,default=ROOT/'assets/soundfonts/specialist')
    args=cli.parse_args()
    args.out.mkdir(parents=True,exist_ok=True)
    for name,presets in [('electronic_bass_synths',bass_presets),('vintage_drum_machines',drum_presets)]:
        print(json.dumps(build(name,list(presets()),args.out/(name+'.sf3'))),flush=True)
