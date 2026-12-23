# Acoustic release checks

Run from the Workshop root after building the two runtime bundles. The runner uses the game-callable engine, the bundled SpessaSynth worker, actual local SF3 presets, four isolated stems, the playing rig and the era master. The same initial seed applies to all genres. Each subsequent take advances the seed by the same fixed increment. Complete takes accumulate until each style has at least 100 performed bars. Only one performance and its stems are needed at a time.

```sh
node --test tests/acoustics/features.test.mjs
node tests/run_distinctiveness_matrix.mjs --expect src/genres/canonical.json --cache ../matrix-cache --output tests/reports/catalog-matrix.json --clips ../audition-clips
node tests/acoustics/render_budget.mjs tests/reports/render-budget.json
```

The expected roster can contain IDs, catalog entries with an ID, or the game's [ID, name] rows. Comparison uses IDs, including for styles with identical display names. A development run can select a shorter sample, for example `--styles bebop,delta_blues --bars 1`. Each selected genre still renders at least one entire performance. `--legacy` selects the original 28 v0.19 composer styles. Release roster verification requires the compiled genre DNA engine. A cache key includes the bank manifest, bundled code, analysis code, sample rate, seed and bar minimum. Delete the optional cache to repeat synthesis from scratch.

Each active track must resolve to its exact address and report its expected preset after rendering. The WAV analysis uses the musical region of the stereo master, omitting release tails from song character metrics. Finite-value and clipping checks scan the entire master and every stem, including tails. Every mastered take must measure within ±0.5 LU of −14 integrated LUFS using the Workshop's BS.1770 meter.

- **Spectral character** comes from both stereo channels, using 2,048-sample Hann windows at 50% overlap throughout the song. The features are the power-weighted spectral centroid in Hz and the fractions of energy below 250 Hz, from 250 to 2,500 Hz, and above 2,500 Hz.
- **Rhythm** uses performed MIDI note-on ticks. Simultaneous attacks count once. The features are attacks per musical second and Shannon entropy of positive inter-onset intervals in 10 ms bins.
- **Pitch** uses Shannon entropy of pitch-class counts across performed melodic notes, including chord and bass voices.
- **Drum balance** uses stereo drum RMS divided by the RMS of the summed melodic stems before the master bus. A silent percussion part has ratio zero.

Each feature is standardized across the selected cohort using its population mean and standard deviation. Features constant across the cohort contribute zero. Each of the four feature groups contributes its mean squared standardized difference. The square root of the sum of those four contributions is the pair distance. Every pair below 0.28 fails. Changing the cohort changes the normalization, so release reports record the compared rows, raw features, normalization and all pairs. Render timings in different runs depend on hardware and load.

## Listening panel

```sh
node tests/acoustics/audition.mjs prepare tests/reports/catalog-matrix.json ../audition-clips ../listening-panel
node tests/acoustics/audition.mjs score ../listening-panel/evaluator-key.json response-1.json response-2.json response-3.json response-4.json response-5.json
```

Give each of five listeners a different session HTML file and the accompanying audio folder. They can open it directly from disk, listen to two unlabeled 30-second excerpts, choose the genre heard in A and download their responses. The facilitator keeps the separate answer key. Trial order, clip order and option order are randomized independently for each session. The scorer requires a valid complete response from every session and a pooled accuracy of at least 85%. Session IDs prevent duplicate submissions from being counted twice. The facilitator records who performed each session. To run a designated set of sibling pairs, give `prepare` a fourth argument naming a JSON array of [firstGenreId, secondGenreId] pairs.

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
