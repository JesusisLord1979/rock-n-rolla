"""Package RC3 from the repository, with a second independent ZIP for legacy listening."""
import argparse
import hashlib
import subprocess
import zipfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
TITLE='Song_Workshop_v026_RC3'
LIMIT=99_900_000


def digest(data):
    return hashlib.sha256(data).hexdigest()


def listing(hashes):
    return ''.join(f'{hashes[name]}  ./{name}\n' for name in sorted(hashes)).encode()


def bundle(out,name,files,hashes):
    path=out/(name+'.zip')
    def record(archive,relative,data):
        z=zipfile.ZipInfo(name+'/'+relative,(2026,1,1,0,0,0))
        z.external_attr=0o100644<<16
        archive.writestr(z,data,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    selected={s:hashes[s] for s in files}
    with zipfile.ZipFile(path,'w',allowZip64=False) as archive:
        for s in sorted(selected):
            record(archive,s,(ROOT/s).read_bytes())
        record(archive,'CHECKSUMS.sha256',listing(selected))
    assert path.stat().st_size<LIMIT,path
    with zipfile.ZipFile(path) as archive:
        assert len(archive.namelist())==len(selected)+1
        assert archive.read(name+'/CHECKSUMS.sha256')==listing(selected)
        for s,h in selected.items():
            assert digest(archive.read(name+'/'+s))==h,s
    print(path.name,len(selected),'checked files',path.stat().st_size,'bytes')
    return digest(path.read_bytes())


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output',type=Path)
    args=parser.parse_args()
    out=args.output.resolve()
    if out.is_relative_to(ROOT):
        raise ValueError('Use an output directory outside the source folder')
    out.mkdir(exist_ok=True,parents=True)
    result=subprocess.check_output(['git','ls-files','-coz','--exclude-standard','--','.'],cwd=ROOT)
    files=[n for n in result.decode().split('\0') if n and n!='CHECKSUMS.sha256']
    hashes={n:digest((ROOT/n).read_bytes()) for n in files}
    (ROOT/'CHECKSUMS.sha256').write_bytes(listing(hashes))
    flacs={n for n in files if n.lower().endswith('.flac')}
    assert len(flacs)==29 and all(n.startswith('tests/fixtures/v019_baseline/') for n in flacs)
    older={n for n in files if n.startswith('listen/')}
    main_files=set(files)-flacs-older
    assert len([n for n in main_files if n.startswith('listen26/audio/')])==12
    assert len([n for n in main_files if n.endswith('.sf3')])==24
    releases={}
    for title,selection in [(TITLE,main_files),(TITLE+'_Listening',older)]:
        releases[title+'.zip']=bundle(out,title,selection,hashes)
    (out/(TITLE+'.sha256')).write_bytes(listing(releases))
    print(listing(releases).decode(),end='')


if __name__=='__main__':
    main()
