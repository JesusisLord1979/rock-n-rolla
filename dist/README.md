# Rock N Rolla — Song Workshop v0.26.0 RC3 · Cluster 1A

Choose **Launch Core** to focus on five styles. In **Sessions**, try 90 for the rolling 12/8 harp vamp, 91 and 93 for stop-time, 92 for a 12-bar bounce, 95 for a honking tenor, 99 for an electric guitar through the Deluxe, and 102 for a brushed ballad. See the [one-page band sheet](blueprints/cluster_1a.md).

Use **Feedback → Compare four Chicago openings** to listen to the shuffled 4.8-second excerpts. Rate the groove and pitch before revealing the takes. Both listening forms work from the locally cached Workshop. The Chicago sessions use original arrangements and the requested session names.

Session 102 gives the clean electric melody eight bars to introduce the tune. The tenor takes the next eight alone over piano, bass and brushes. The three backing parts return with the guitar for a four-bar tag. Use **Melody** and **Backing oohs** in Doo-Wop to try a different lead or hear the band without that harmony. The backing parts use filtered GeneralUser GS Voice Oohs.

In **Recording**, use the lead or chord SoundFont menu to select Hohner Special 20, B3 Drawbar, MTG Alto Sax, Tenor sax, Tenor Honk or MTG Baritone Sax. The B3 is a modeled bank with a rotary speaker. The original guitar recordings are unchanged.

Select a style, then press **Generate** and **Play**. Automatic key and tempo follow the song seed. The slider changes this take. To keep an exact BPM on subsequent songs, check **Lock BPM on Generate** or choose **Manual BPM**. An explicit key stays fixed. Archived projects reopen with the arrangement generation they were saved with.

Tap the dice beside the song title for a new suggestion based on the year and style. Titles vary independently of the music seed. You can rename the current song without changing the audio.

Try **Surf rock** with the three tempo bands. Slow takes use a singing register and longer releases. A mid-tempo take can use minor harmony or a bright stomp. A fast take brings in tom accents and tighter guitar picking. The **Surf harmony** selector also has the major-pedal chart with a borrowed bridge and the Mixolydian chart with a plagal return.

The native player preloads the rendered master at 48 kHz by default. Choose 44.1 or 22.05 kHz in Recording to lower memory and processing requirements. Live mixing and section cues use the device audio context. All exports use the current score and its performed timing.

See the [release notes](RELEASE_NOTES.md), [genre audit](GENRE_AUDIT.md) and [listening guide](tests/acoustics/README.md). For Pages, run `npm run build:pages` and use the repository's `docs/` folder from main.

Offline-capable procedural music workstation powered by **SpessaSynth** (`spessasynth_core@4.4.16`) and the local **GeneralUser GS v2.0.3** SoundFont bank by S. Christian Collins, plus specialist banks described in SOUNDFONTS.md.

## iPhone downloads

The main ZIP includes the source, runtime, all 24 SoundFonts and the new short listening test. The second ZIP contains the older 30-second listening sessions. To use that older panel, move its `listen` folder into the main Workshop folder next to `listen26`. Both archives open independently. Each ZIP has a checksum list for its own contents. The 29 historical FLAC comparisons remain in Git and are needed only for the original bitwise regression tests.

## Quick Launch (Local Origin)

Because browsers restrict Web Workers and `fetch()` calls over bare `file://` URLs, serve this folder from any local static HTTP server:

```bash
# Option 1: Python 3 (built into macOS/Linux)
python3 -m http.server 8080

# Option 2: Node.js
npx serve -l 8080 .
```

Then open `http://localhost:8080/index.html` in a modern desktop or mobile browser. No internet connection is required — all styles (`dist/styles.css`), scripts (`dist/app.bundle.js`, `dist/spessa_worker.bundle.js`), and the SoundFont (`assets/soundfonts/GeneralUser-GS.sf3`) are packaged locally.

> **Note on `file://` and iPhone HTML Runner:** Bare `file://` launches and third-party iPhone HTML Runner wrappers were **not** tested and are expected to block `new Worker()` / `fetch()` requests due to browser origin policies. Use a local HTTP server or packaged app origin.

## Editable Source & Rebuild Instructions

```bash
npm ci
npm run build:pages
```

Build outputs in `dist/`:
- `dist/styles.css` — Compiled local Tailwind CSS (zero CDN / remote font dependencies)
- `dist/spessa_worker.bundle.js` — Bundled Web Worker containing `spessasynth_core` offline renderer
- `dist/app.bundle.js` — Song Workshop UI & transport controller
- `dist/rnr_engine.esm.js` — Standalone DOM-free ES module for future Rock N Rolla game integration

## Running Verification Tests

```bash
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
```

## Game integration

Pass `library17` for lead and `routeChords` for harmony. The new sound IDs are `harp`, `b3`, `alto`, `honk`, `bari`, `brushKit` and `uprightBass`. `tenor` retains the original sustained tenor. For automatic Jump Blues articulation, leave the lead in Auto and select `flavor: 'honk'`. Chicago uses `south_side`, `swamp` or `west_side`. The three `tightness` settings use 42 for `raw`, 78 for `working` and 96 for `tight`. Use `performance` for an exact value from 0 to 100. A musician's technical ability has first priority. For Doo-Wop, set `topVoice` to `clean`, `jazz`, `clarinet` or `auto` and `backingVoices` to `false` to mute the trio. A saved song from a previous catalog retains its original blueprint version.

```js
const jump = composeGenreSong('jump_blues', 9512, {flavor:'honk', tightness:'working'});
const dooWop = composeGenreSong('doo_wop', 1035, {flavor:'ballad', topVoice:'clean', backingVoices:true});
const organ = composeGenreSong('soul_jazz', 4262, {library17:'b3', routeChords:'livingPiano'});
```

After rendering a Cluster 1A score, inspect `bundle.actualPresets` and `bundle.laneInserts`. For example, in Sessions 91–93 the Deluxe runs on `direct` and the bullet mic runs on `lead`. Session 90 leaves out the answering lead guitar. The mix still exposes the same four stem faders. In Doo-Wop the filtered backing part follows the chords fader. MIDI exports keep the reply channels and their expression curves. Audio effects require the Workshop rendering chain.

## Standalone game API

Rock N Rolla game code can import `dist/rnr_engine.esm.js` (or `src/engine.js`) directly without mounting Workshop UI controls:

```js
import {
  createSpessaAudioEngine,
  composeGenreSong,
  mixAndMasterStems,
  encodeStereoWAV
} from "./dist/rnr_engine.esm.js";

const engine = createSpessaAudioEngine({
  workerUrl: "dist/spessa_worker.bundle.js",
  manifestUrl: "assets/soundfonts/manifest.json"
});

await engine.initBank();
const song = composeGenreSong('surf_rock', 12345, {
  tempoFeel: 'auto', key: 'auto', bandChemistry: 82, performance: 86
});
const perf = engine.buildPerformance(song);
const stemBundle = await engine.renderPerformance(perf, { sampleRate: 48000, releaseSec: 3.2 });
const master = mixAndMasterStems(stemBundle, { normalizeLufs: true, matchLevel: true });
const wav = encodeStereoWAV(master.left, master.right, master.sampleRate);
engine.dispose();
```

The compositional API runs without a DOM. The worker renderer needs a browser origin with the asset paths shown above. Keep the engine instance alive for retakes and dispose of it on teardown. Map the musician's Technical Ability to `performance` and pass `creativeFlair`, `stageEnergy`, `chemicalStability`, `fatigue` and `morale` as 0–100 values.

## Replacing the SoundFont Bank

Keep the registered bank and preset addresses intact for existing projects. A replacement needs a local licensed asset, matching preset map, provenance and SHA-256 in `assets/soundfonts/manifest.json`. Run `node src/genres/audit_banks.mjs` and regenerate the audio reports after changes.

## Credits & Licenses

- **SpessaSynth (`spessasynth_core@4.4.16`)**: Apache-2.0 — see `licenses/spessasynth_core-LICENSE.txt`
- **GeneralUser GS v2.0.3** by S. Christian Collins: GeneralUser GS License v2.0 — see `licenses/GeneralUser-GS-LICENSE.txt`
