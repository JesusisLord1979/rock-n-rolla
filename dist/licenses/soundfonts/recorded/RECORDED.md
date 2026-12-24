# Workshop recorded instruments · v0.22

These five compact banks contain individual recordings. They do not include
songs or synthesized substitutes. Retain the notices in this directory when
redistributing the banks.

| Bank | Patch (MSB, LSB, program) | Recordings and source |
|---|---|---|
| archtop_mic | Archtop Acoustic (65, 0, 25) | [Shinyguitar](https://github.com/sfzinstruments/karoryfer.shinyguitar/tree/57243cca85277dbcc120ce17c6178032f93c80f3) by D. Smolken, Karoryfer Lecolds, 2015 and 2018. Acoustic microphone channel of an archtop guitar. 17 roots with four recorded velocity layers each, one take per layer. CC0. |
| upright_kw | Living Room Piano (65, 0, 0) | [Upright Piano KW](https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html#UprightKW), FreePats 2022-02-21. Kawai upright recorded by Gonzalo and Roberto. 33 roots with two recorded velocity layers each. CC0. |
| classical_acoustic | Spanish Acoustic (65, 0, 24) | [Spanish classical guitar](https://freepats.zenvoid.org/Guitar/acoustic-guitar.html), FreePats 2019-06-18. Nylon-string instrument recorded by Roberto, one recorded layer. CC0. |
| electric_yr | Finger Electric (65, 0, 33) and Pick Electric (65, 0, 34) | [Bass Guitar YR](https://freepats.zenvoid.org/ElectricGuitar/clean-electric-bass.html#BassYR), FreePats 2019-09-30. Yamaha RBX played by Andrea Biasior and edited by Roberto. Separate finger and pick articulations with one recorded layer each. CC0. |
| muldjord_kit | Muldjord Acoustic (128, 0, 0) | [MuldjordKit 3.0](https://www.drumgizmo.org/wiki/doku.php?id=kits:muldjordkit) by Lars Muldjord, [stereo FreePats adaptation](https://freepats.zenvoid.org/Percussion/acoustic-drum-kit.html#MuldjordKit) by Roberto 2020-10-18. Five recorded dynamic layers per mapped key. CC BY 4.0. |

## Rights and attribution

The archtop, upright, nylon guitar and electric bass recordings are
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
The included CC0-1.0.txt is common to all four source distributions.
Shinyguitar.txt, UprightPianoKW.txt, SpanishClassicalGuitar.txt and BassYR.txt
are the supplied source notices. Both bass archives contain the same notice.

For material using the acoustic drum samples give credit, preserve licensing
and note adaptations. Suggested text follows.

> Acoustic drums from MuldjordKit 3.0 by Lars Muldjord, stereo adaptation by
> Roberto for FreePats. Source https://freepats.zenvoid.org/Percussion/acoustic-drum-kit.html#MuldjordKit
> under CC BY 4.0 https://creativecommons.org/licenses/by/4.0/.
> Workshop selected and remapped hits, mixed to mono, trimmed, normalized,
> resampled and encoded them as a compact SF3.

See MuldjordKit.txt and CC-BY-4.0.txt. Attribution does not imply endorsement.

## Adaptation notes

Workshop folds stereo material to mono and resamples to 24 kHz. The SF3 writer
uses Ogg Vorbis quality 4. Per-sample peak normalization lets the player's
velocity response control level while the original recordings supply changes
in attack and tone. Decay tails have short end fades and duration caps from
2.8 seconds for drums to 7.5 seconds for piano. There are no repeated sustain
loops. The archtop uses only the first take at each dynamic level. The electric
bass banks transpose the top sample to cover higher notes.

The kit maps keys 35–59. Kick, snare, closed/open hats, four toms, rides,
bell, crashes and China use their corresponding sources. Slots without
dedicated hits use related acoustic articulations. In particular, 37, 39 and
58 use alternate snare hits, 44 uses closed hat, 54 uses open hat and 56 uses
ride bell. These mappings are documented approximations.

## Rebuild

From the source directory, use Python 3.12 with NumPy 2.3.5, SciPy 1.17.0,
py7zr 1.1.0 and FFmpeg 7.1.5 with libvorbis. Run the following command with a
fresh working directory outside the app. The initial download needs curl and
about 650 MB of temporary storage.

    python3 scripts/build_recorded_banks.py /tmp/workshop-recordings --download

Omit --download for rebuilds with the same cached inputs. The script pins
every FreePats source archive by SHA-256 and each archtop source file by commit
and SHA-256 (scripts/archtop_source_sha256.json). It checks every mapped key
and velocity, writes the banks and refreshes the manifest. Run the build
audit with the command below.

    node src/genres/audit_banks.mjs
