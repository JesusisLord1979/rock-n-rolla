# Specialist SoundFonts for Workshop 0.21

The MIT grant in MODELED-MIT.txt applies to the original recipes, their models, and the resulting sample assets and SoundFont layouts. The underlying guitar recordings retain the FreePats CC0 dedication. Keep these notices with distributed banks.

Two banks, roots_acoustic and heavy_vintage_guitars, use the FreePats Electric Guitar FSBS (direct) samples from the September 11, 2022 release. The only recorded source is the local direct.sf3 file documented in assets/soundfonts/free/direct-README.txt and direct-LICENSE.txt. Its SHA-256 is pinned in both the generator and the manifest. The recipes select the first hard and soft attacks, crop and retune them, then apply instrument-specific processing. The resulting models approximate playing techniques. The underlying recording is an electric guitar. No sampled folk instrument, amplifier capture or commercial machine recording is claimed.

| Bank | Voices and method |
|---|---|
| roots_acoustic | Membrane Banjo couples string attacks to a resonant membrane. Paired Mandolin offsets a detuned second string. Cone Resonator uses a set of narrow cone modes. Slap Upright combines transposed plucks, body resonance and fingerboard impacts. A five-string roll or resonator slide still comes from the score. |
| heavy_vintage_guitars | Damped High Gain uses an oversampled nonlinear drive with a damped envelope. Twelve String uses octave and unison courses. Divider Combo is an original organ model. |
| vintage_drum_machines | Four original kits with a resonant kick, punched attack, gated digital treatment or reduced resolution. Additional percussion keys share related sounds. |
| electronic_bass_synths | Five original sustained bass models with two velocity layers, including ladder, acid and sub timbres. |
| world_brass_keys | Original models for detuned accordion reeds, horn section attacks and swells, and an electronic kit with hand percussion on GM keys. |

All models are computed offline. The shipped bank is Ogg-compressed SF3 and the player uses SpessaSynth. Choose one override in the Specialist SoundFont selector to substitute the lead, bass or drum stem. The default genre render and original reference sessions retain their assigned programs. MIDI export represents the general arrangement and does not install or embed these banks.

## Reproduction

From the Workshop source directory run `python3 -B scripts/build_specialists.py` followed by `node src/genres/audit_banks.mjs` and `node --test tests/unit/specialists.test.js`. The generation recipe imports scripts/build_electronic_banks.py. The release used NumPy 2.3.5, SciPy 1.17.0 and FFmpeg 7.1.5 with libvorbis on Linux x86-64. No network is required. Changing DSP libraries or codecs may change compressed bytes. The script refreshes the manifest and build:pages refreshes the offline cache.
