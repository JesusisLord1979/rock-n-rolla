# Rock N Rolla Song Workshop

[Open the Workshop](https://jesusislord1979.github.io/rock-n-rolla/) · [Blind listening room](https://jesusislord1979.github.io/rock-n-rolla/listen/)

**v0.26.0 RC3 · Cluster 1A** continues the v0.19 Basement Circuit codebase. Studio has one picker for the 361 game styles. Session recall and project import still understand older arrangements.

[Cluster 1A session sheet](docs/blueprints/cluster_1a.md) · [SoundFont sources](dist/licenses/soundfonts/recorded/CLUSTER_1A.md)

Choose **Launch Core** to find Chicago Blues, Jump Blues, Early R&B, Doo-Wop and Surf rock. Try 90 for the rolling 12/8 harp vamp, 91 and 93 for the stop-time stomp, 92 for a 12-bar shuffle, 95 for the honking tenor, 99 for guitar and horn replies, and 102 for a ballad in B♭. Switch **Backing oohs** off and on to compare the arrangement behind the melody. The **Feedback** tab opens the 12-clip blind sound check and a separate four-clip Chicago test for groove and pitch. Human identification is pending.

Choose **Surf rock**, leave key and tempo on **Auto**, then press **Generate** for another take. Switch between Slow, Mid-tempo and Fast to hear the lead register, rhythm section and harmony change together. Moving the slider sets the current take. **Lock BPM on Generate** carries that tempo forward. In Recording, compare the spring tank, cabinet and era controls. A finished mix uses the native media player at 48 kHz by default.

Tap the dice beside the song title for a new suggestion based on the year and style. Titles vary independently of the music seed. You can rename the current song without changing the audio.

## Listening

**Feedback** saves timestamped notes for the active song. The listening room has five randomized sessions. Assign a different one to each tester. Each compares eight pairs of unlabeled 30-second clips. Listeners can mark a moment and download or share their JSON response. The site collects no responses. The [facilitator guide](dist/tests/acoustics/README.md) covers scoring.

## Build and verify

The editable project is in [dist/](dist/). GitHub Pages serves [docs/](docs/) from main. The app uses relative paths, local SpessaSynth workers, SoundFonts and recorded impulse responses. Saving for offline use includes the 12 Cluster 1A clips. The older 30-second listening sessions load separately.

Use Node 24 and Chromium. Set CHROME17 if Chromium is installed outside /usr/bin/chromium.

```sh
cd dist
npm ci
npm run build:pages
npm run test:catalog
node tests/catalog_sweep.mjs
npm run test:worker
npm run test:studio
npm run test:22
npm run test:23
npm run test:25
npm run test:26
npm run test:pages
node tests/v019_game_regression.mjs
cd ../docs
sha256sum -c CHECKSUMS.sha256
```

See the [release notes](dist/RELEASE_NOTES.md), [catalog review](dist/GENRE_AUDIT.md) and [game integration example](dist/README.md). The two archived v0.25 acoustic matrices cover all 64,980 style pairs. Listening results, device performance and the browser benchmark have separate acceptance criteria.
