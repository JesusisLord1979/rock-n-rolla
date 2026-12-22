# Rock N Rolla • Song Workshop 0.16.0

Unzip the whole package. In the folder containing index.html, run `python3 -m http.server 8080` (Windows can use `py -m http.server 8080`). Open http://localhost:8080/ in a modern browser. Keep using the same address, browser and port for catalog memory. Opening index.html directly can block the worker and SoundFont.

## Three listening experiments

1. Choose Delta Resonator Slide Blues. In Instruments & recording switch between Acoustic horn, Electric 78 and Digital stereo. Leave the seed alone. Follow year uses horn before 1925, electric disc through 1948, mono tape through 1958, twin-track through 1968, multitrack through 1987, then digital. These are simplified game defaults. Manual overrides allow experimental combinations. Analog treatments model bandwidth, soft overload, noise, pitch drift and stereo width. Older disc settings add crackle. Digital keeps the source mix at the workshop's 22.05 kHz sample rate.
2. Choose surf, set both guitar parts to Single-coil clean and compare the four amps. Set a fixed cabinet to isolate amp changes. Bypass skips both. Fretboard chooses chord positions on adjacent strings in standard tuning, favors short shifts and limits fretted stretch. Dense chords may drop tones. It doesn't model each finger or lead hand. Guitar types are sample-based approximations. Try swapping the rhythm chair for a tine piano, pad or organ. There are still four tracks. There is no shop or purchase inventory in this standalone workshop.
3. Name your band and click Remember song on finished ideas. The catalog stores titles, seeds and musical fingerprints in local browser storage. It cannot restore recordings. Keep the JSON and WAV exports. A storage failure falls back to the session. Find a fresh song keeps your controls and compares 24 seeds against this track and the catalog. Four-candidate ranking uses the stronger of the previous session check and the band match. It still weighs other musical qualities. A warning at 88% allows intentional reprises.

## Band and production

Answer the lead adds short chord-tone responses in available spaces or under held notes. Follow the kick reinforces coincident attacks. Leave space reduces chord intensity under the melody. Automatic mode varies these by band, section and seed. Original take and Original voicings retain the previous playing options.

The GeneralUser GS bank is bundled. The optional SF2 selector routes the lead through a separate worker and keeps backing parts on the original bank. Choose a lead type matching the imported instrument before selecting its preset. Imported banks are local to the page. They need additional memory. MIDI uses the base instrument mapping and excludes audio processing. JSON identifies the extra preset. Use master WAV for the rendered result. Separate stems are pre-master and will not sum to a nonlinear processed master.

## Integration

Use dist/rnr_engine.esm.js. Pass leadGear, rhythmGear, amp, cab, recording, fingering and interplay on MusicSpec. The select values in index.html are the accepted IDs. A game inventory can map equipped items into those fields. Set recording and amp to auto, fingering to fretted and interplay to auto for the new defaults. Unspecified engine options retain legacy behavior. The engine applies processRig after worker rendering. mixAndMasterStems applies the recording profile. Direct worker callers should call processRig(bundle, performance) once before mixing. Use fingerprint(song) and nearest(song, [{title, fp}]) with your own save data for a persistent game catalog.

## Verification

Tests use the prebuilt synth worker. Run node tests/studio.mjs, node tests/variety16.mjs, node tests/catalog16.mjs, node tests/takes.mjs and node tests/isolated_ui.mjs dist/app.bundle.js. The 16 complete renders passed PCM validation with no reported clipping or nonfinite samples. The 28-style comparison checked retakes and 672 alternative seeds. These checks measure signal and scores, not human judgments of originality. The browser test is supplied for Playwright with Chromium and the server on port 8160. Chromium was unavailable during this build. The simulated UI tests use an in-memory storage fixture and the bundled SF2 as a second bank. Physical iPhone playback and outside sample banks remain unverified. Earlier version notes and MIDI examples are retained for reference.
