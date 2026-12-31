# Recorded bass and brushes · Cluster 1A

Both instruments are dedicated to the public domain under [CC0 1.0](CC0-1.0.txt).
The two upstream LICENSE files and that local legal text share SHA-256
`a2010f343487d3f7618affe54f789f5487602331c0a8d03f49e9a7c547cf0499`.

* [1958 Otto Rubner double bass](https://github.com/sfzinstruments/dsmolken.double-bass/tree/c2985eb647109d2a8f30a70071e3e163339d7396), played and mapped by D. Smolken. The upright_bass SF3 uses 30 individual pizzicato recordings, ten roots and three velocity layers across E1–G4. Two stopped notes received intonation corrections. MSB 66, program 32.
* [Big Rusty Drums](https://github.com/sfzinstruments/karoryfer.big-rusty-drums/tree/f07ce00df34a46b6b08375be56fe116cf15782bc), Karoryfer. The brush_kit SF3 maps 84 hits in four velocity layers to 21 kit keys, including soft kick, brushed snare, stir, rim, hats, toms and cymbals. Percussion bank 128, program 40.

The build uses only isolated recordings. It keeps the native 44.1 kHz rate, uses a single stroke from each continuous brush stir, and encodes the mono zones with Vorbis quality 6. The 48 kHz renderer handles sample-rate conversion. The exact input paths, source versions and per-recording SHA-256 digests are in `scripts/cluster_recordings.json`. From the Workshop directory, run `python3 scripts/build_cluster_banks.py /path/to/cache --download` with ffmpeg, Python, NumPy and SciPy. Remove the download flag to rebuild from a verified local cache.

## Reeds and tonewheel organ

* [Hohner Special 20 in C](https://github.com/sgossner/VCSL/tree/7f9e4b50cf48d03092cbcb8091c77bc67cd81409/Aerophones/Free%20Aerophones/Harmonica-Hohner-Special20-C) from Versilian Studios' VCSL. Its [license](https://github.com/sgossner/VCSL/blob/7f9e4b50cf48d03092cbcb8091c77bc67cd81409/LICENSE) matches the local CC0 legal text. All 29 sustain notes are included at 44.1 kHz. Soft, normal and vibrato cover velocities 1–65, 66–96 and 97–127. The bank uses 30 zones. The Normal G4 zone uses the straight Soft G4 take because the archive has no Normal G4. Each complete take is resampled to A=440 using the measured median fundamental. The calibrated bank retains the vibrato and full releases. MSB 66, program 22. See scripts/hohner_notes.json for source hashes and tests/reports/v026-harp-tuning.json for original and decoded measurements.
* [Drawbar Organ Emulation](https://freepats.zenvoid.org/Organ/electric-organ.html#DrawbarOrganEmulation) by Roberto for FreePats, July 12, 2019. The [original SFZ archive](https://freepats.zenvoid.org/Organ/DrawbarOrganEmulation/DrawbarOrganEmulation-SFZ-20190712.tar.xz) includes a CC0 dedication in readme.txt. The 16 looped notes were rendered from setBfree software, a Hammond emulation. No plugin code is included. The Workshop models the rotating horn and drum after SF3 playback. MSB 67, program 16.

Rebuild both banks with `python3 scripts/build_harp_organ.py /path/to/cache --download`. The script checks the source digests and the upstream dedications before conversion.

## Saxophones

* **Tenor Honk** contains the 40 original staccato tenor attacks from [Versilian Studios' VCSL](https://github.com/sgossner/VCSL/tree/7f9e4b50cf48d03092cbcb8091c77bc67cd81409/Aerophones/Reed%20Aerophones/Tenor%20Saxophone/Staccato), provided under the [CC0 dedication](CC0-1.0.txt). These two layers complement the existing [sustained tenor](../../../assets/soundfonts/free/tenor-readme.txt). MSB 66, program 66.
* **MTG Alto Sax and MTG Baritone Sax** use isolated notes by the Music Technology Group (MTG), Universitat Pompeu Fabra. Source packs on Freesound include [20251](https://freesound.org/people/MTG/packs/20251/), [20239](https://freesound.org/people/MTG/packs/20239/), [20247](https://freesound.org/people/MTG/packs/20247/) and [20253](https://freesound.org/people/MTG/packs/20253/). Sample edits, FLAC conversion and SFZ mapping by kinwie for [MTG Solo Saxophones](https://github.com/sfzinstruments/MTG.SoloSax/tree/b494d256549b3d088fdec176ce82867f8a1f58b2). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with [full legal text](CC-BY-4.0.txt). The Workshop uses the first mapped non-looped take, applies its tuning offsets, normalizes peaks, redistributes velocity layers and converts the notes to local Ogg Vorbis SF3. Two lower baritone keys use the adjacent note as mapped upstream. MSB 66, programs 65 and 67.

All three presets use 48 kHz samples. `scripts/sax_notes.json` pins the source files, versions and hashes. Rebuild with `python3 scripts/build_sax_banks.py /path/to/cache --download`.
