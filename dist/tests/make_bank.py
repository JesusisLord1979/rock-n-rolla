"""Generate Workshop.sf2. All PCM synthesized here. No sampled recordings required.
From the workshop root run python tests/make_bank.py (Python 3, NumPy, SciPy).
"""
from pathlib import Path
import math
from struct import pack
import numpy as np
from scipy.signal import butter, sosfilt

SR = 32000
TAU = 2 * np.pi
# Zero-based program IDs, sampled every minor third.
PRESETS = [(25, 'Workshop Steel', 40, 88), (27, 'Workshop Single Coil', 40, 91),
           (66, 'Workshop Tenor', 44, 80), (73, 'Workshop Flute', 59, 95)]

def bandnoise(rng, n, lo, hi):
    x = sosfilt(butter(2, (lo, hi), 'bandpass', fs=SR, output='sos'), rng.normal(size=n))
    return x/np.std(x)

def strings(f, hard, single, rng):
    t = np.arange(round(SR*(3.5 if single else 3.0)))/SR
    # A brief sharp attack relaxes towards pitch. Upper partials fall away faster.
    theta = TAU*f*(t+(.00029 if hard else .00012)*(1-np.exp(-t/.042)))
    pick = (.135 if single else .195) + rng.uniform(-.014,.014) - .03*hard
    pickup = .097 + .018*np.log2(f/165)
    x = np.zeros_like(t)
    for k in range(1, min(60, int(11000/f)+1)):
        freq = f*k
        pos = math.sin(k*np.pi*pick)/(k**(1.55 if single else 1.41))
        if single:
            pos *= math.sin(k*np.pi*pickup)/(pickup*math.pi)
            body = (.78+.36*np.exp(-((freq-2600)/920)**2))/(1+(freq/4600)**4)
        else:
            body = .68+sum(g*np.exp(-((freq-c)/w)**2) for c,w,g in
                       [(106,20,.6),(205,45,1.0),(395,75,.52),(750,145,.36),(2250,720,.32)])
        a = pos * body * np.exp(-(freq/(6500 if hard else 3600))**1.65)
        stretch = np.sqrt(1+(k*k-1)*.000021)
        ph = theta*k*stretch+rng.normal(0,.1)
        # Twin transverse string modes, slightly separated and differently damped.
        decay = (1.08 if single else 1.74)+freq/2850+k**1.22*.17
        x += a*np.exp(-decay*t)*(.83*np.cos(ph)+.17*np.cos(ph+TAU*t*freq*.0017+.26))
    x /= np.max(abs(x))
    x += (.128 if hard else .066)*bandnoise(rng,len(t),1420,6400)*np.exp(-t/.0062)
    x += .030*bandnoise(rng,len(t),200,1090)*np.exp(-t/.024)
    if single:
        x = np.tanh(1.45*x)
    x *= (1-np.exp(-t/.00083))*np.clip((t[-1]-t)/.16,0,1)
    return x, 10, len(t)-10, 0

def winds(f, hard, flute, rng):
    # Crossfade a sustained portion over an integral cycle count. At the end
    # the waveform continues with the samples immediately after the overlap.
    start, fade = int(SR*.38), int(SR*.082)
    length = round(round(f*.83)*SR/f)
    end = start+length
    t = np.arange(end+48)/SR
    breath = bandnoise(rng,len(t),1250 if flute else 590,7400 if flute else 4300)
    flutter = bandnoise(rng,len(t),3,14)
    theta = TAU*f*np.cumsum(1+.00077*flutter-.022*np.exp(-t/.022))/SR
    attack = .024 if flute else .015
    x = np.zeros_like(t)
    for k in range(1,min(32, int(9600/f)+1)):
        freq = f*k
        if flute:
            a = [1,.42 if hard else .21,.163,.048,.039,.018,.008][k-1] if k<=7 else .004
            a *= np.exp(-(freq/5900)**2)
        else:
            # Reed harmonics shaped by two broad bore resonances and lip filtering.
            a = (1.0 if k==1 else .76/k**.83)
            a *= .68+1.14*np.exp(-((freq-710)/365)**2)+1.35*np.exp(-((freq-1750)/730)**2)
            a *= np.exp(-(freq/(4700 if hard else 2860))**1.5)
        x += a*np.sin(theta*k+.24*np.sin(k*2.3)+.032*k*flutter)*(1-np.exp(-t/(attack*(1+.09*k))))
    x /= np.max(abs(x))
    x *= 1+.02*flutter
    x += breath*(.038 if flute else .021)*(.65+3*np.exp(-t/.042))*(1-np.exp(-t/.006))
    u = np.linspace(0,1,fade)
    x[end-fade:end] = x[end-fade:end]*(1-u)+x[start-fade:start]*u
    x[end:] = x[start:start+48]
    return x, start, end, 1

def chunk(tag, data):
    return tag.encode()+pack('<I',len(data))+data+b'\0'*(len(data)%2)

def make_list(tag,*items):
    return chunk('LIST',tag.encode()+b''.join(items))

def generate():
    info = make_list('INFO',chunk('ifil',pack('<HH',2,1)),chunk('isng',b'EMU8000\0'),
                    chunk('INAM',b'Workshop Strings and Winds\0\0'),
                    chunk('ICMT',b'Original synthetic multisamples. Rock N Rolla.\0\0'))
    tags = 'phdr pbag pmod pgen inst ibag imod igen shdr'.split()
    pd = {k:bytearray() for k in tags}
    pcm = bytearray()
    for i,(program,name,low,high) in enumerate(PRESETS):
        pd['phdr'] += pack('<20sHHHIII',name.encode(),program,0,i,0,0,0)
        pd['pbag'] += pack('<HH',i,0)
        pd['pgen'] += pack('<HH',41,i)
        pd['inst'] += pack('<20sH',name.encode(),len(pd['ibag'])//4)
        for key in range(low,high+1,3):
            for hard in (0,1):
                rng = np.random.default_rng(program*1000+key*2+hard)
                freq = 440*2**((key-69)/12)
                if program in (25,27):
                    x,ls,le,loop = strings(freq, hard, program==27, rng)
                else:
                    x,ls,le,loop = winds(freq, hard, program==73, rng)
                x = x/np.max(abs(x))*(.83 if hard else .74)
                assert np.isfinite(x).all() and 8 <= ls < le <= len(x)-8
                ix, offset = len(pd['shdr'])//46, len(pcm)//2
                pcm += np.rint(x*32767).astype('<i2').tobytes()+bytes(46*2)
                sample = f'W{program}-{key}-{hard}'.encode()
                pd['shdr'] += pack('<20sIIIIIBbHH',sample,offset,offset+len(x),offset+ls,offset+le,SR,key,0,0,1)
                pd['ibag'] += pack('<HH',len(pd['igen'])//4,0)
                pd['igen'] += pack('<HBB',43,0 if key==low else key-1,127 if key==high else key+1)
                pd['igen'] += pack('<HBB',44,77 if hard else 1,127 if hard else 76)
                pd['igen'] += pack('<Hh',38,-3250 if loop else -2610)
                pd['igen'] += pack('<HHHH',54,loop,53,ix)
    n = len(PRESETS)
    pd['phdr'] += pack('<20sHHHIII',b'EOP',0,0,n,0,0,0)
    pd['pbag'] += pack('<HH',n,0)
    pd['inst'] += pack('<20sH',b'EOI',len(pd['ibag'])//4)
    pd['ibag'] += pack('<HH',len(pd['igen'])//4,0)
    for kind in ('p','i'):
        pd[kind+'mod'] += bytes(10)
        pd[kind+'gen'] += bytes(4)
    print(len(pd['shdr'])//46,'multisamples')
    pd['shdr'] += b'EOS'+bytes(43)
    raw = chunk('RIFF',b'sfbk'+info+make_list('sdta',chunk('smpl',pcm))
                +make_list('pdta',*[chunk(k,pd[k]) for k in tags]))
    Path('assets/soundfonts/Workshop.sf2').write_bytes(raw)

if __name__=='__main__':
    generate()
