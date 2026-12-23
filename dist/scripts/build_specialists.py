"""Rebuild five compact SF3 banks locally. See licenses/soundfonts/SPECIALISTS.md."""
from pathlib import Path
from functools import lru_cache
from struct import unpack_from
import hashlib
import json
import subprocess

import numpy as np
from scipy.signal import butter, iirpeak, lfilter, resample_poly, sosfilt

from build_electronic_banks import (Zone, ROOT, RATE, TAU, bass_presets,
                                    drum_presets, drum, build)

SOURCES = ROOT / 'assets/soundfonts'
DEST = SOURCES / 'specialist'
DI = SOURCES / 'free/direct.sf3'
VERSION = '0.21.0'
CREDIT = 'FreePats FSBS direct (2022-09-11, CC0) with Workshop models (MIT). See SPECIALISTS.md.'


@lru_cache(None)
def di_notes():
    # Only decode the pinned, locally shipped FreePats recording. Its SF3
    # shdr start/end offsets are bytes relative to the first Ogg stream.
    raw = DI.read_bytes()
    if hashlib.sha256(raw).hexdigest() != 'b850573ebfea1b9bdefd836151836c91df7a5de9fceaaa6f98d1963fe4ca5487':
        raise ValueError('Unexpected FSBS DI revision')
    samples = raw.index(b'smpl') + 8
    table = raw.rindex(b'shdr')
    count = unpack_from('<I', raw, table + 4)[0] // 46 - 1
    found = {}
    for idx in range(count):
        name, start, end, _, _, _, key = unpack_from('<20sIIIIIB', raw, table + 8 + idx * 46)
        name = name.split(b'\0')[0]
        if name.endswith(b'_01'):
            found[key, b'soft' not in name] = raw[samples+start:samples+end]
    return found


@lru_cache(None)
def picked(key, hard):
    notes = di_notes()
    near = min((k for k, v in notes if v == hard), key=lambda k: abs(k-key))
    wav = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-t', '4',
                          '-ac', '1', '-ar', str(RATE), '-f', 'f32le', 'pipe:1'],
                         input=notes[near, hard], stdout=subprocess.PIPE, check=True)
    x = np.frombuffer(wav.stdout, '<f4').astype(float)
    onset = max(0, np.argmax(abs(x) > np.max(abs(x)) * .045) - 24)
    x = x[onset:] / np.max(abs(x))
    pos = np.arange(RATE*3) * 2**((key-near)/12)
    return np.interp(pos, np.arange(len(x)), x, right=0.)


def freq(key):
    return 440*2**((key-69)/12)


def band(x, lo, hi):
    return sosfilt(butter(2, (lo,hi), 'bandpass', fs=RATE, output='sos'), x)


def modes(x, poles):
    # Body resonances driven by the picked waveform.
    return sum(gain*lfilter(*iirpeak(f, q, fs=RATE), x) for f, q, gain in poles)


def strings(kind, key, hard):
    x = picked(key, hard)
    rng = np.random.default_rng(key * 128 + hard + kind * 401)
    t = np.arange(len(x))/RATE
    f = freq(key)
    nail = band(rng.normal(0, 1, len(t)), 1700, 8200)*np.exp(-t/.005)
    if kind == 0:
        # Bright pluck coupled to an inharmonic membrane and bridge.
        skin = [(451,14,2.),(720,12,1.45),(929,16,1.2),(1240,7,1.8),(2800,5,2.5)]
        pick = x + (.18+.1*hard)*nail
        y = (.32*band(pick,245,8300)+modes(pick,skin))*np.exp(-t/.39)
        y += .38*np.sin(TAU*f*t)*np.exp(-t/.29)
    elif kind == 1 or kind == 5:
        # The lower four courses on a twelve-string guitar use octave pairs.
        octave = kind == 5 and key < 59
        pair = picked(key + (12 if octave else 0), hard)
        other = np.interp((t-.0045)*1.0035, t, pair, left=0., right=0.)
        y = x + (.69 if octave else .89)*other + .07*nail
        y = band(y,140 if kind==1 else 85,9300)
        if kind == 1:
            y += modes(y, [(495,9,1.35),(970,8,1.05),(2900,3,1.1)])
            y *= np.exp(-t/.73)
        else:
            y = np.tanh(y * 1.55)*np.exp(-t/2.5)
    elif kind == 2:
        cone = [(282,11,2.),(510,13,1.9),(930,10,1.6),(1720,11,2.2),(3260,6,1.4)]
        y = np.tanh(x*.75 + modes(x+.045*nail,cone))*np.exp(-t/1.95)
    elif kind == 3:
        click = nail + np.roll(nail, int(.017*RATE))*.51
        y = .9*np.sin(TAU*f*(t+.00034*(1-np.exp(-t/.014))))*np.exp(-t/.65)
        y += band(x,27,565)*np.exp(-t/.38)
        y += (.12+.27*hard)*(click+modes(click,[(154,6,5),(318,6,3)]))
    elif kind == 4:
        # Dampen the string, clip with oversampling, then shape the cabinet.
        drive = band(x,78,4150)*np.exp(-t/.097)
        y = resample_poly(np.tanh((10+6*hard)*resample_poly(drive,3,1)),1,3)
        y = band(y,68,3800) * np.exp(-t/.19)
        y += modes(y,[(106,2,1.1),(1710,2,.5)])
    else:
        raise ValueError(kind)
    return y*np.minimum(1,t/.0012)*np.minimum(1,(t[-1]-t)/.11)


def wind(kind, key, hard):
    # Organ dividers share a fundamental. Reeds and brass center around
    # detuned oscillations, with separate attacks and a transient pitch scoop.
    t = np.arange(2*RATE)/RATE
    f = freq(key)
    rng = np.random.default_rng(kind*413+key*3+hard)
    if kind == 6:
        phase = TAU*f*(t+.00014*np.sin(TAU*5.75*t))
        y = sum(a*np.sin(k*phase) for k,a in [(1,1),(2,.6),(3,.38),(4,.31),(5,.22),(8,.1)])
        y += rng.normal(size=len(t))*.07*np.exp(-t/.003)
        attack = .0015
    elif kind == 7:
        y = np.zeros_like(t)
        for n in (1,1.006):
            phase = TAU*(f*n*t+.015*np.sin(TAU*5*t))
            y += sum(np.sin(k*phase+.21*k) / k**.87 for k in range(1,min(21,int(9900/f))))
        y += rng.normal(size=len(t))*.012
        attack = .025
    else:
        y = np.zeros_like(t)
        for detune, delay in [(.996, .003), (1., 0.), (1.004, .010)]:
            u = np.maximum(0,t-delay)
            phase = TAU*f*detune*(u-.0011*(1-np.exp(-u/.026)))
            for h in range(1,min(35,int(10400/f))):
                formant = .24+np.exp(-.5*((h*f-1180)/760)**2)
                y += formant*np.sin(h*phase+np.pi/3)*h**(-.65+.2*hard)
        y *= (1-np.exp(-t/(.22 if kind==9 else .009)))
        if kind==8:
            y *= np.exp(-t/.26)
        attack = .008
    return y*(1-np.exp(-t/attack))*np.minimum(1,(t[-1]-t)/.1)


def pitched(kind, keys):
    zones = []
    for i,k in enumerate(keys):
        lo = 0 if i==0 else (k+keys[i-1])//2+1
        hi = 127 if i==len(keys)-1 else (k+keys[i+1])//2
        for hard,vel in enumerate([(1,78),(79,127)]):
            x = (strings if kind<6 else wind)(kind,k,hard)
            loop = (0,0)
            if kind in (6,7,9):
                # Equal-power tail crossfade ends precisely at the loop start.
                start,end,n = RATE,round(RATE*1.8),round(RATE*.14)
                a = np.linspace(0,np.pi/2,n)
                x[end-n:end] = x[end-n:end]*np.cos(a)+x[start-n:start]*np.sin(a)
                x[end:] = x[start:start+len(x)-end]
                loop = (start,end)
            zones.append(Zone(f'W{kind}-{k}-{hard}',k,(lo,hi),vel,x,loop))
    return zones


def latin():
    # Keep a complete GM kit beneath congas, bongos, claves and bells.
    zones = next(drum_presets())[3]
    zones = [z for z in zones if z.keys[1]<60]
    for key in range(60,82):
        if key<=68 or key in (75,76,77):
            f = {60:403,61:315,62:296,63:233,64:181,65:346,66:267,
                 67:641,68:494,75:2450,76:983,77:712}[key]
            t = np.arange(RATE//2)/RATE
            decay = .026 if key in (62,75,76,77) else .107
            phi = TAU*f*(t+.0015*(1-np.exp(-t/.01)))
            wave = (np.sin(phi)+.39*np.sin(phi*1.594))*np.exp(-t/decay)
            wave += .23*np.random.default_rng(key).normal(size=len(t))*np.exp(-t/.004)
            wave *= np.minimum(1,t/.0009)*np.minimum(1,(t[-1]-t)/.02)
        else:
            wave = drum(1,69 if key in (69,70,73,74,78,79) else 56)
        zones.append(Zone('Latin-'+str(key),key,(key,key),(1,127),wave))
    return zones


def roots():
    return [('Membrane Banjo',64,105,pitched(0,[50,55,59,64,69,74,80])),
            ('Paired Mandolin',64,25,pitched(1,[55,59,64,69,74,80,85])),
            ('Cone Resonator',64,26,pitched(2,[38,43,48,52,57,62,67,72,77])),
            ('Slap Upright',64,32,pitched(3,[28,33,38,43,48,53,58]))]


def guitars():
    return [('Damped High Gain',64,30,pitched(4,[33,38,43,48,53,58,63,68,73])),
            ('Twelve String',64,27,pitched(5,[40,45,50,55,59,64,69,74,80])),
            ('Divider Combo',64,18,pitched(6,[41,47,53,59,65,71,77,83]))]


def ensemble():
    return [('Double Reed Box',64,21,pitched(7,[43,48,53,58,63,68,73,78,83])),
            ('Brass Stab',64,61,pitched(8,[43,48,53,58,63,68,73,78])),
            ('Brass Swell',64,62,pitched(9,[43,48,53,58,63,68,73,78])),
            ('Latin Hand Kit',128,29,latin())]


def main():
    DEST.mkdir(exist_ok=True)
    manifest = SOURCES / 'manifest.json'
    data = json.loads(manifest.read_text())
    recipes = {'roots_acoustic':roots, 'heavy_vintage_guitars':guitars,
               'world_brass_keys':ensemble, 'electronic_bass_synths':bass_presets,
               'vintage_drum_machines':drum_presets}
    data['banks'] = [b for b in data['banks'] if b['id'] not in recipes]
    for name, recipe in recipes.items():
        dest = DEST / (name+'.sf3')
        uses_di = recipe in (roots,guitars)
        row = build(name,list(recipe()),dest,**({'comment':CREDIT} if uses_di else {}))
        row.update(id=name, name=name.replace('_',' ').title(), version=VERSION,
                   author='Rock N Rolla Workshop', path=dest.relative_to(ROOT).as_posix(),
                   sizeBytes=row['size_compressed_bytes'], commit_or_version=VERSION,
                   source_upstream='scripts/build_specialists.py',
                   license='MIT AND CC0-1.0' if uses_di else 'MIT',
                   licenseFile='licenses/soundfonts/MODELED-MIT.txt',
                   provenanceFile='licenses/soundfonts/SPECIALISTS.md')
        if uses_di:
            row.update(sourceBank='direct', sourceLicenseFile='assets/soundfonts/free/direct-LICENSE.txt')
        print(name,row['sizeBytes'],row['sha256'],flush=True)
        data['banks'].append(row)
    manifest.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')


if __name__ == '__main__':
    main()
