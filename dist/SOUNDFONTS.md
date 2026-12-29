# Cluster 1A instrument library

The 24 SF3 banks contain 332 preset addresses in 60,252,482 bytes. The build checks a 100,000,000-byte limit. The v0.25 Direct electric guitar file has the same SHA-256 and full sample lengths. See the [new instrument credits](licenses/soundfonts/recorded/CLUSTER_1A.md) and the [manifest](assets/soundfonts/manifest.json).

| Selection | Bank and program | Sound |
| --- | --- | --- |
| Hohner Special 20 | 66 / 22 | Recorded diatonic harmonica. Soft, normal and vibrato. |
| Tenor Honk | 66 / 66 | Two attack layers complement the sustained FreePats tenor. |
| MTG Alto Sax, MTG Baritone Sax | 66 / 65, 66 / 67 | Two layers for alto and three for baritone. |
| B3 Drawbar | 67 / 16 | FreePats Hammond emulation with independently moving horn and drum. |
| Upright Bass | 66 / 32 | Pizzicato bass, three velocity layers. |
| Brush Kit | 128 / 40 | Four layers per key. Hand percussion uses its own lane. |

# Spring Coast recorded instruments

See [recorded instruments](licenses/soundfonts/recorded/RECORDED.md) and [electric pianos](licenses/soundfonts/recorded/ELECTRIC_PIANOS.md) for the six new SF3 banks. The [manifest](assets/soundfonts/manifest.json) is authoritative for all installed banks.

# Guitar and wind SoundFonts

Use **Lead SoundFont** to change the samples for the lead player. The other three players keep their GeneralUser GS patches. For a fair comparison, hold the seed, take, instrument and recording chain fixed. Start with surface wear off, matching enabled at −14 LUFS and the lead soloed. Then bring the rest of the band back.

| FreePats choice | File size | Mapped MIDI notes | A useful first take |
| --- | ---: | ---: | --- |
| Direct guitar | 12.9 MiB | 35–86 | Try bright clean and an open cabinet for surf. Switch to tube breakup for blues. This is the dry bridge pickup recording. |
| Clean guitar | 0.75 MiB | 35–86 | Try fast repeated notes and short, sharply muted phrases. Start with amp bypass because the samples already include the amp. |
| Jazz guitar | 0.44 MiB | 35–86 | Try a slower melody with space between notes. Start with amp bypass. This is another processed tone from the same Fender. |
| Tenor sax | 3.22 MiB | 43–89 | Compare a series of short bebop notes with a long note at the end of a phrase. The bank includes sustain loops. |
| Clarinet | 0.73 MiB | 45–91 | Try a sparse arrangement with a lower-register phrase, then a bright high answer. The bank's internal preset name is “Instrument.” |

The amp setting is shared by guitar parts. Bypass also affects any backing guitar. On memory-constrained devices, try the compact clean or jazz bank first. The direct bank alone occupies 13 MiB on disk, and decoding, workers and rendered tracks require additional memory.

## What was verified

The five SF3 conversions are in `assets/soundfonts/free/` with simplified filenames. Each exposes one preset at bank 0, program 0. The table reports the key zones stored in the files. A 60-note chromatic probe through the bundled SpessaSynth worker at 44.1 kHz produced finite, audible output from each bank. That check verifies loading and playback. The preferred tone depends on the arrangement, and no listening panel ranked the banks.

## Credits and source files

The sources below publish these banks under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Original readmes and supplied license texts accompany the files. GeneralUser GS is covered separately by its own license.

- [FreePats FSBS electric guitar](https://freepats.zenvoid.org/ElectricGuitar/clean-electric-guitar.html) supplies `direct.sf3` from 2022-09-11 and the compact bridge versions of Clean #1 and Clean #2 Jazz from 2026-08-07 as `clean.sf3` and `jazz.sf3`. The source page also lists larger pre-amped banks.
- [FreePats Tenor Saxophone](https://freepats.zenvoid.org/Reed/saxophone.html) supplies `tenor.sf3`, the full 2020-07-17 version. Roberto assembled the bank using [Versilian Studios' Community Sample Library](https://versilian-studios.com/vcsl/).
- [FreePats Clarinet](https://freepats.zenvoid.org/Reed/clarinet.html) supplies `clarinet.sf3` from 2019-08-18. Kaili Dence played the instrument, Tyler Dence recorded it and Roberto prepared the samples and loops.

For another local bank, extract its **.sf2** file first and use **Import a local lead SoundFont**. Match the lead instrument to the imported bank so the player uses appropriate techniques. The same source pages offer SFZ downloads, which require a different player.
