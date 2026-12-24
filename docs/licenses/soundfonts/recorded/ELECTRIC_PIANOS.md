# Greg Sullivan's E-Pianos

Original instruments and samples by [Greg Sullivan](http://www.sullivang.net/). SFZ conversion, mapping and corrections by kinwie. The [upstream release](https://github.com/sfzinstruments/GregSullivan.E-Pianos/tree/8c3e581acda3594b553948ff0222d4f84a698376) and this Workshop SF3 adaptation are distributed under [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/). Keep the attribution, source link, adaptation notice and [license text](CC-BY-3.0.txt) with copies of this bank. Model names identify sampled instruments.

| Original instrument | Release | SF3 preset | MIDI key range | Velocity layers | Attack zones |
|---|---|---|---|---|---|
| Wurlitzer EP200 Electric Piano | v1.1, 16 May 1999 | 65 / 0 / 4 | 33–96 | 1–37, 38–65, 66–89, 90–127 | 48 |
| Hohner Pianet T (type 2) | v1.3, 24 September 2004 | 65 / 0 / 5 | 29–88 | 1–82, 83–127 | 33 |
| Yamaha CP80 Electric Grand Piano | v1.3, 29 September 2004 | 65 / 0 / 2 | 21–108 | 1–49, 50–81, 82–103, 104–127 | 81 |

The Workshop adaptation preserves SFZ attack-zone boundaries, root keys, sample offsets and tuning. Multiple zones sometimes reference a shared source sample. The mono FLAC recordings are resampled to 24 kHz, capped at eight seconds, faded at the tail, peak-normalized per zone, and encoded as Ogg Vorbis. Dynamic response uses the recorded layers and SoundFont velocity scaling. SFZ regional trims, ARIA controls and Pianet key-up triggers are omitted. Each preset uses a separate fixed release envelope.

## Rebuild

From the Workshop source directory, use Python 3.10+, NumPy, SciPy and FFmpeg with libvorbis.

```sh
python3 scripts/build_electric_pianos.py /tmp/greg-sullivan-pianos.zip --download > /tmp/keys.json
```

The script verifies the [pinned ZIP](https://codeload.github.com/sfzinstruments/GregSullivan.E-Pianos/zip/8c3e581acda3594b553948ff0222d4f84a698376) against SHA-256 `c36a5c9092688b9419d7d3ab330d9b317856c3752c3696bdc7e0b65dd4d79bdf`. Omit `--download` when rebuilding from a local archive. The script writes `assets/soundfonts/specialist/electric_pianos.sf3` and prints its manifest entry for review. The shipped application loads only local assets.
