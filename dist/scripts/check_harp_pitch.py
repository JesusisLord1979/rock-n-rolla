"""Check every packed Hohner sample against its A440 reference. Requires ffmpeg."""
import json
import struct
import subprocess
import numpy as np


def audit(bank, report, pitch):
    data=bank.read_bytes()
    summary=json.loads(report.read_text())
    sample_start=data.index(b'smpl')+8
    directory=data.rindex(b'shdr')
    assert struct.unpack_from('<I',data,directory+4)[0]==46*(len(summary['zones'])+1)
    for i,row in enumerate(summary['zones']):
        name,start,end,_,_,rate,key,fine,_,kind=struct.unpack_from('<20sIIIIIBbHH',data,directory+8+46*i)
        assert name.rstrip(b'\0').decode()==row['name']
        assert key==row['root'] and rate==44100 and fine==0 and kind==17
        stream=data[sample_start+start:sample_start+end]
        assert stream.startswith(b'OggS')
        raw=subprocess.run(['ffmpeg','-v','error','-threads','1','-i','pipe:0',
            '-f','f32le','pipe:1'],input=stream,check=True,stdout=subprocess.PIPE).stdout
        audio=np.frombuffer(raw,dtype='<f4')
        assert np.isfinite(audio).all()
        error=pitch(audio,key)
        if abs(error)>.6:
            raise ValueError(f"{row['name']} is {error:.2f} cents off after Vorbis decoding")
        row['decodedCents']=round(error,3)
    print(len(summary['zones']),'zones, largest absolute median deviation in cents',
          max(abs(z['decodedCents']) for z in summary['zones']))
    return summary


if __name__=='__main__':
    from build_harp_organ import ROOT, BASE, pitch
    report=ROOT/'tests/reports/v026-harp-tuning.json'
    result=audit(BASE/'specialist/chicago_harp.sf3',report,pitch)
    report.write_text(json.dumps(result,indent=2)+'\n')
