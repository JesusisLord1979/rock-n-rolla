"""Package Greg Sullivan's recorded electric pianos. See licenses/soundfonts/recorded/ELECTRIC_PIANOS.md."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
import math
from pathlib import Path
import re
import struct
import tempfile
from zipfile import ZipFile

from build_electronic_banks import ROOT, RATE, Zone, build
from build_recorded_banks import recording, validate, verify

REVISION = '8c3e581acda3594b553948ff0222d4f84a698376'
SOURCE = 'https://codeload.github.com/sfzinstruments/GregSullivan.E-Pianos/zip/' + REVISION
SHA = 'c36a5c9092688b9419d7d3ab330d9b317856c3752c3696bdc7e0b65dd4d79bdf'
NOTICES = 'licenses/soundfonts/recorded/'
NAME = 'electric_pianos'
PRESETS = [
    ('Wurlitzer EP200', 'Wurlitzer EP200', 4, (33, 96), .38),
    ('Pianet T', 'Pianet T', 5, (29, 88), .25),
    ('CP80', 'CP80 Grand', 2, (21, 108), .58),
]


def attacks(sfz):
    # The second Pianet master consists of key-up samples. SF3 has no
    # release trigger, so keep the attack layers only.
    for group in sfz.read_text().split('<group>')[1:]:
        metadata, *regions = group.split('<master>')[0].split('<region>')
        for region in regions:
            yield dict(re.findall(r'(\w+)=(\S+)', metadata + region))


def preset(source, folder, label, program, bounds, release):
    sfz = source / folder / (folder + '.sfz')
    mapping = list(attacks(sfz))

    def load(row):
        path = sfz.parent / 'Samples' / row['sample'].replace('$EXT', 'flac')
        audio = recording(path, 8.0)
        offset = round(int(row.get('offset', 0)) * RATE / 44100)
        return Zone(f"EP{program}-{row['lovel']}-{row['lokey']}", int(row['pitch_keycenter']),
                    (int(row['lokey']), int(row['hikey'])), (int(row['lovel']), int(row['hivel'])),
                    audio[offset:], release_tc=round(1200 * math.log2(release)))

    with ThreadPoolExecutor(max_workers=3) as pool:
        value = (label, 65, program, list(pool.map(load, mapping)))
    validate(value, bounds)
    return value, [int(r.get('tune', 0)) for r in mapping]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path, help='Pinned upstream ZIP')
    parser.add_argument('--download', action='store_true', help='Download the archive if absent')
    args = parser.parse_args()
    verify(args.archive, SOURCE, SHA, args.download)
    with tempfile.TemporaryDirectory() as directory:
        with ZipFile(args.archive) as archive:
            archive.extractall(directory)
        source = Path(directory) / ('GregSullivan.E-Pianos-' + REVISION)
        if (source / 'LICENSE').read_bytes() != (ROOT / NOTICES / 'CC-BY-3.0.txt').read_bytes():
            raise ValueError('Mismatched electric piano license')
        presets, tuning = zip(*(preset(source, *p) for p in PRESETS))

    dest = ROOT / 'assets/soundfonts/specialist' / (NAME + '.sf3')
    row = build(NAME, presets, dest, comment="Greg Sullivan's E-Pianos / kinwie / CC BY 3.0 / SF3 adaptation. See ELECTRIC_PIANOS.md.")
    # SF3 shdr contains a signed pitch correction in cents, byte 41 of each
    # 46-byte header. Keep the original SFZ fine tuning without resynthesis.
    data = bytearray(dest.read_bytes())
    cents = [v for group in tuning for v in group]
    shdr = data.rindex(b'shdr')
    if struct.unpack_from('<I', data, shdr + 4)[0] != 46 * (len(cents) + 1):
        raise ValueError('Unexpected sample header count')
    for i, correction in enumerate(cents):
        struct.pack_into('<b', data, shdr + 8 + 46 * i + 41, correction)
    dest.write_bytes(data)
    row.update(id=NAME, path=dest.relative_to(ROOT).as_posix(), name="Greg Sullivan's E-Pianos",
               author='Greg Sullivan / SFZ mapping by kinwie', source_upstream=SOURCE,
               commit_or_version=REVISION, version='0.22.0', sizeBytes=len(data),
               sha256=sha256(data).hexdigest(), license='CC-BY-3.0',
               licenseFile=NOTICES+'CC-BY-3.0.txt', provenanceFile=NOTICES+'ELECTRIC_PIANOS.md')
    print(json.dumps(row, indent=2))


if __name__ == '__main__':
    main()
