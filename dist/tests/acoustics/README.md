# Cluster 1A listening and acoustic checks

Build Pages and use `node tests/acoustics/cluster1a.mjs` to compare the current build to the 12 stored WAVs. Each of 10 rounds renders an eight-bar opening for each of the four styles. The report records the lead, reply inserts, actual SoundFont presets, loudness, peak and four acoustic features. The separation threshold is 0.28. Use `--update` to replace the panel and report with the same seeds after an intentional change, or `--fresh` for another set of 40 takes. Rebuild Pages afterward to update the offline cache and published clips.

For blind listening, open `listen26/index.html` from the Workshop server. Each listener hears three 4.8-second openings per style in shuffled order. Choose the closest style while the clip plays and add a short observation about a part, timing or room detail. At the end, copy the report with the choices, correct answers, times and notes. A listener's result is separate from the browser smoke test, which makes scripted choices.

For labeled examples, `node scripts/session_clip.mjs 102 ballad.wav --full` writes the entire 48 kHz mono mix with its original tail. Omit `--full` for a first-section excerpt. Sessions 90, 95, 99 and 102 cover all four styles.

# Current Lines acoustic checks

Run from the Workshop project root with Node 24 and Chromium. The command sequence below writes new data outside the source directory. The full pass renders many hours of music and needs roughly 1.5 GB of temporary space. Keep the cache and clips together so an interrupted run can resume.

```sh
npm run build:pages
node tests/catalog_sweep.mjs
node --test tests/acoustics/features.test.mjs
mkdir -p ../qa
npm run audit:audio -- --cache ../qa/cache --clips ../qa/clips --output ../qa/console.json
node tests/acoustics/captured.mjs --source ../qa/console.json --cache ../qa/captures --output ../qa/printed.json
node tests/acoustics/render_budget.mjs ../qa/render-budget.json
```

The first pass uses the game engine, SpessaSynth worker, actual local SF3 presets, isolated stems, playing rig and era master. It checks every canonical ID. Seed 12345 starts each style. Subsequent takes advance the seed by the same fixed increment. Complete performances accumulate until the style reaches at least 100 bars.

The second pass reconstructs every take in headless Chromium. It compares the serialized performance SHA-256 against the first pass before accepting a row. Whenever a recorded spring or cabinet is active it prints the stems again through the actual browser path, checks the presets and PCM again, and replaces the features and 30-second clip. Unaffected scores keep their first-pass measurements. Optional neural models, personal SoundFonts and custom IRs stay off for both passes. Both reports use 22,050 Hz, the same musical window and a two-second tail. The reports in `tests/reports/v025-*.json.gz` retain independent normalization and pair distances.

A matrix failure exits nonzero and still writes the measured evidence. Resolve flagged pairs musically and repeat the run. The cache fingerprints include executable code, manifests, analysis, scores, and the current browser for the impulse stage. Declarative style rows can reuse a recording only when the corresponding performance is unchanged. Pass a fresh cache path to repeat every render. The optional `--warm --cache DIR` mode on captured.mjs pre-renders browser effects. It issues no pass or fail decision until run with a source report.

The expected roster can contain IDs, catalog entries with an ID, or the game's [ID, name] rows. Comparison uses IDs, including for styles with identical display names. A development run can select a shorter sample, for example `--styles bebop,delta_blues --bars 1`. Each selected genre still renders at least one entire performance. `--legacy` selects the original 28 v0.19 composer styles. Release roster verification requires the compiled genre DNA engine.

Each active track must resolve to its exact address and report its expected preset after rendering. The WAV analysis uses the musical region of the stereo master, omitting release tails from song character metrics. Finite-value and clipping checks scan the entire master and every stem, including tails. Every mastered take must measure within ±0.5 LU of −14 integrated LUFS using the Workshop's BS.1770 meter.

- **Spectral character** comes from both stereo channels, using 2,048-sample Hann windows at 50% overlap throughout the song. The features are the power-weighted spectral centroid in Hz and the fractions of energy below 250 Hz, from 250 to 2,500 Hz, and above 2,500 Hz.
- **Rhythm** uses performed MIDI note-on ticks. Simultaneous attacks count once. The features are attacks per musical second and Shannon entropy of positive inter-onset intervals in 10 ms bins.
- **Pitch** uses Shannon entropy of pitch-class counts across performed melodic notes, including chord and bass voices.
- **Drum balance** uses stereo drum RMS divided by the RMS of the summed melodic stems before the master bus. A silent percussion part has ratio zero.

Each feature is standardized across the selected cohort using its population mean and standard deviation. Features constant across the cohort contribute zero. Each of the four feature groups contributes its mean squared standardized difference. The square root of the sum of those four contributions is the pair distance. Every pair below 0.28 fails. Changing the cohort changes the normalization, so release reports record the compared rows, raw features, normalization and all pairs. Render timings in different runs depend on hardware and load.

## Listening panel

The public [listening room](https://jesusislord1979.github.io/rock-n-rolla/listen/) serves eight pairs, including the retuned jazz pair, Surf, two metal styles and a regional Latin comparison. Each listener receives one of five different session numbers. Give them only the listener page or folder. Keep the score sheet with the facilitator.

1. Ask testers to use a comfortable volume and play both clips before identifying A. The two options each appear once in the pair.
2. **Mark time** records the clip and position. Listeners can describe what worked, what sounded off, and a specific change. Notes are stored locally. At the end each listener sends their downloaded JSON file to the facilitator.
3. In the facilitator package, open **evaluate.html**, select all five files together and download the scores and notes. It checks panel IDs, duplicate sessions, missing answers and invalid labels. The required score is 34 of 40 choices across five complete sessions. The tool cannot verify that five different people participated.
4. If a phone cannot open a local page, use the public session URL in Safari and share the response with the facilitator. There are no uploads to the Workshop.

To recover the private score sheet for the exact published sessions from a checkout, use a new output directory.

```sh
node tests/acoustics/audition.mjs restore tests/reports/v025-acoustic-matrix.json.gz listen ../facilitator
```

The pairing is blinded for normal listening. Public source and measurement data make it possible to reconstruct answers, so keep the evaluation tools away from participants. For a fresh listening round, generate new randomized file names, pair order, A/B assignments and answer order. Keep the corresponding score sheet with this round.

```sh
node tests/acoustics/audition.mjs prepare ../qa/printed.json ../qa/clips ../new-panel tests/acoustics/v025-pairs.json ../qa/captures
node tests/acoustics/panel_browser.mjs ../new-panel
node tests/acoustics/audition.mjs score ../new-panel/evaluator-key.json response-1.json response-2.json response-3.json response-4.json response-5.json
```

The browser smoke test submits synthetic files in an isolated context to exercise the handoff. It does not create listening evidence. For the physical-device check, play the same song through the Workshop and a downloaded WAV on the same Bluetooth output. Record the phone, OS, browser, output device, sample rate and any dropout time. Repeat with the screen locked, while seeking and after switching to the live mixer. Keep these results separate from genre identification.

## Render budget

The Chromium benchmark times composition through final mastering for a 180-second piece after local bank initialization. It starts four synchronized audio buffers and samples main-context JS heap usage during playback. Limits are 1,500 ms and 180,000,000 bytes. The report includes the actual render time, playback duration, heap sample, browser version and CPU. Separate profiling is required for worker heaps, native audio allocations, sustained playback and physical iOS Safari.

## Studio Takes incremental checks

The two v021 matrix reports in tests/reports are incremental. They use the neutral catalog defaults without player, amp or specialist overrides. Of 361 rows, 283 come from the preview matrix and 78 from subsequent render runs. Each row's sourceIndex points to the input report, engine and renderer hashes in sources. Report hashes refer to decompressed JSON bytes. The verified object identifies the build used to regenerate all 1,011 performances. The check verifies the SHA-256 of each performance and every 30-second clip, plus the bank hashes. An independent render of eleven styles spanning all six waves matched the saved clip hashes, full acoustic features, preset names and take metrics exactly. Elapsed times are excluded from the comparison. The compressed parity report is stored alongside the matrices.

The all-style check found zero distances under 0.28 among 64,980 pairs. Its nearest pair measured 0.296315. Wave 1 had 6,786 pairs among 117 styles and a minimum distance of 0.326189 after separate normalization. These results cover 44,550 performed bars of measured evidence. They carry a certified flag of false. A fresh full-build render, a successful human panel and the separate browser and performance gates are required for release sign-off.

To check an incremental change during development, keep the original WAV directory and the new renders. Pass source reports in chronological order. The last input for each style replaces earlier measurements. The check fails on stale performance hashes, missing audio, mismatched parity or a distance below 0.28. Use the full-catalog command above to reproduce results from a clean checkout without earlier WAVs.

```sh
node tests/run_distinctiveness_matrix.mjs --styles bebop,country_blues,hard_bop,appalachian_folk,acid_rock,thrash_metal,neo_soul,brooklyn_drill_ny_drill,juke_chicago,future_house_u_s_acts,pop --clips ../parity-clips --output ../parity.json
node tests/acoustics/recheck.mjs --clips ../previous-clips --clips ../revised-clips --parity ../parity.json --output ../check ../previous.json ../revised.json
```

For the Studio Takes panel, use tests/acoustics/v021-pairs.json as the final argument to the prepare command. This covers six curated comparisons plus the closest same-parent pair in each wave according to the full matrix. Each participant hears twelve pairs in randomized order. At least 51 correct responses across all five complete sessions are required. Keep the evaluator key separate and use it only with its matching packet. A new prepare run randomizes assignments and generates a different key.
