# Recorded cabinet and spring responses

These three responses, including the edits below, are offered under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). See [the complete terms](CC-BY-4.0.txt). Credit the creators and retain the source links, license and change notices when redistributing. No creator or manufacturer endorses the Workshop.

## Vintage US and Vintage UK

Kristoffer Ekstrand (Adventure Kid), AK-SPKRS, [Speakers & amps and license](https://www.adventurekid.se/akrt/free-reverb-impulse-responses/). The artist identifies these as cabinet recordings. The names denote the artist's categories. The exact physical amplifier and speaker models are unspecified.

- [Original ZIP](https://www.adventurekid.se/wp-content/uploads/AK-SPKRS.zip) with SHA-256 `d27f1a52f5dd04f5eebc2e46488f36d7ec59a0f34f7b5a95fd820ab41919e628`
- `VintageUs/AK-SPKRS_VinUs_002.wav` becomes `vintage-us.wav`
- `VintageUk/AK-SPKRS_VinUk_002.wav` becomes `vintage-uk.wav`

The Workshop keeps one of the two identical channels, crops to 2048 samples and fades the final 256 samples.

## AKG R 20E spring

[yks](https://freesound.org/people/yks/), [AKG R 20E Reverb EMS Studio 4 Stockholm - 4.5sec](https://freesound.org/people/yks/sounds/786481/). Recorded at Elektronmusikstudion Stockholm in May 2024. The linked Freesound page credits the uploader and specifies CC BY 4.0.

The source used here is the [public high-quality MP3 preview](https://cdn.freesound.org/previews/786/786481_473590-hq.mp3), SHA-256 `c95728e3401f336d4c31bbab89b17b52fc74489ea3b1ba520b564aec4a2d25ef`. The preview uses lossy encoding. The Workshop resamples it from stereo 48 kHz to stereo 44.1 kHz, crops to 2.5 seconds and fades the final half-second. The released file is `spring-akg.wav`.

## Rebuilding

All responses use fixed gain calibration against pink-weighted energy between 95 Hz and 5 kHz, then conversion to 16-bit PCM WAV at 44.1 kHz. See `assets/captures/manifest.json` for individual input and released file digests. Keep browser convolver normalization off.

Save the original ZIP as `AK-SPKRS.zip` and the preview as `akg.mp3` in a separate directory. Run `python3 scripts/build_captures.py /path/to/directory` from the Workshop source folder. The reference toolchain used FFmpeg 7.1.5, NumPy 2.3.5 and SciPy 1.17.0. A warning about a non-data RIFF chunk in the original cabinets is expected. The build reads only the WAV sample data.
