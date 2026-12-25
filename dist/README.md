# Rock N Rolla — Song Workshop v0.23 Pacific Pulse RC1

In Studio, choose Surf Rock and compare the three Tempo feel settings with a single seed. Generate with Auto for a different tempo, or drag the slider to lock BPM. Finished WAV mixes use the platform media player. Section cues and active mixing use Web Audio.

See the [release notes](RELEASE_NOTES.md) for the new rhythms, recording fixes, tests and remaining listening checks. The [genre audit](GENRE_AUDIT.md) covers all 361 game IDs.

For GitHub Pages, run `npm run build:pages` and publish the repository's `docs/` directory from `main`. Run `npm run test:pages` to check the resulting project URL and offline installation.
See RELEASE_NOTES.md for the new controls, test results and game integration notes.

Offline-capable procedural music workstation powered by **SpessaSynth** (`spessasynth_core@4.4.16`) and the local **GeneralUser GS v2.0.3** SoundFont bank by S. Christian Collins, plus specialist banks described in SOUNDFONTS.md.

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
npm install
npm run build
```

Build outputs in `dist/`:
- `dist/styles.css` — Compiled local Tailwind CSS (zero CDN / remote font dependencies)
- `dist/spessa_worker.bundle.js` — Bundled Web Worker containing `spessasynth_core` offline renderer
- `dist/app.bundle.js` — Song Workshop UI & transport controller
- `dist/rnr_engine.esm.js` — Standalone DOM-free ES module for future Rock N Rolla game integration

## Running Verification Tests

```bash
# Node acceptance suite (parity, all 28 styles + blend + 3/4 & 6/8, independent MIDI parser, WAV remix parity, residual synth scan)
npm run test:unit

# Real headless Chromium offline acceptance suite (requires Chromium at /usr/bin/chromium)
npm run test:browser
```

## Standalone Game Integration API (No DOM Required)

Future Rock N Rolla game code can import `dist/rnr_engine.esm.js` (or `src/engine.js`) directly without mounting Workshop UI controls:

```js
import {
  createSpessaAudioEngine,
  composeFullSong,
  mixAndMasterStems,
  encodeStereoWAV
} from "./dist/rnr_engine.esm.js";

const engine = createSpessaAudioEngine({
  workerUrl: "dist/spessa_worker.bundle.js",
  manifestUrl: "assets/soundfonts/manifest.json"
});

const song = composeFullSong(musicSpec, seed);
const perf = engine.buildPerformance(song);
const stemBundle = await engine.renderPerformance(perf, { sampleRate: 22050, releaseSec: 2.0 });
const master = mixAndMasterStems(stemBundle, { normalizeLufs: true });
engine.dispose();
```

## Replacing the SoundFont Bank

Update `assets/soundfonts/manifest.json` with a new bank entry (`id`, `path`, `sha256`) and set `activeBankId`. No engine code changes are required.

## Credits & Licenses

- **SpessaSynth (`spessasynth_core@4.4.16`)**: Apache-2.0 — see `licenses/spessasynth_core-LICENSE.txt`
- **GeneralUser GS v2.0.3** by S. Christian Collins: GeneralUser GS License v2.0 — see `licenses/GeneralUser-GS-LICENSE.txt`
