"""Extract 4.8-second opening trials from full session_clip.mjs mono masters."""
from pathlib import Path
import array
import math
import sys
import wave

folder=Path(sys.argv[1])
out=Path(__file__).resolve().parents[1]/'chicago'
rate=48000
frames=230400
fade=1440
for code,session in zip('abcd',[92,90,93,91]):
    with wave.open(str(folder/f'{session}.wav')) as source:
        assert (source.getframerate(),source.getnchannels(),source.getsampwidth())==(rate,1,2)
        raw=source.readframes(frames)
        assert len(raw)==2*frames
    mono=array.array('h',raw)
    if sys.byteorder=='big':mono.byteswap()
    for i in range(fade):
        mono[-1-i]=round(mono[-1-i]*(.5-.5*math.cos(math.pi*i/fade)))
    assert 0<max(map(abs,mono))<32767
    if sys.byteorder=='big':mono.byteswap()
    with wave.open(str(out/f'{code}.wav'),'wb') as clip:
        clip.setparams((1,2,rate,frames,'NONE','not compressed'))
        clip.writeframes(mono.tobytes())
    print('Opening verified',session,frames,'frames')
