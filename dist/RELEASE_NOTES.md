# Song Workshop 0.26.0 RC2 · Cluster 1A

This candidate follows [Cluster 1A RC1](https://github.com/JesusisLord1979/rock-n-rolla/commit/0a5be9318c4e1aee590d7553bf0458a0a3ec555b). Human recognition is still pending. The 361-style acoustic reports farther down this file are historical results for v0.25.

## First listen

Try **Launch Core** and use **Sessions 90–105** to compare nine variations. Try 90 for the Hohner through a small tweed-style drive and speaker, 95 for the low honking tenor, 99 for the Deluxe guitar and 102 for brushes and a tenor bridge. The [session sheet](blueprints/cluster_1a.md) covers the four arrangements. Surf rock stays in Launch Core. The four Cluster 1B writers remain outside this release.

Choose **Raw Beginner**, **Working Band** or **Tight Studio** to change timing, velocity spread and intonation. The game can also supply per-player attributes. Use **Recording** to switch the lead or comping SoundFont. The modeled B3 Drawbar has a rotating speaker. Its horn and drum turn at different speeds. Alto and baritone use the recorded MTG bank. The two tenor articulations come from separate recordings. Direct electric and bullet harp answer each other on independent MIDI channels. The [instrument credits](licenses/soundfonts/recorded/CLUSTER_1A.md) distinguish recorded and modeled sources.

## Changes since RC1

* Chicago Blues trades two- and four-bar harp and guitar phrases. The mic drive and 79 ms slapback stay with the harp even when the guitar leads. The guitar has its own presence lift, Deluxe amp and cabinet. The harp uses recorded vibrato only on long endings. Bends, slides, short rakes and muted strokes follow the active instrument.
* Jump Blues straightens the ride at higher tempos. Listen for a late skip, strong pedal hat, softer ghost notes and a short walking-bass gate. Piano octaves roll through solo breaks. Brass and sax punch together in the closing shout.
* Early R&B leaves room after guitar double-stops. The piano rolls in triplets, claps sit behind the chorus snare and a tenor scoop crosses into the returning chorus. A 5 kHz cut follows the Deluxe before the speaker.
* Doo-Wop adds a selectable lead and an optional three-part backing arrangement using GeneralUser GS Voice Oohs. The backing voices enter separately, swell and fade on CC11, then fall silent through the tenor bridge. The ribbon filter and modeled hall act on that part alone.
* A piano or organ substitution cancels lead bends and detuning. Automatic guitar and bullet-mic inserts now follow the actual patch. Player ability takes priority over a manual skill setting, then the preset (42, 78 or 96).
* The listening page can score all twelve responses without Web Crypto. It retains answers if scoring needs a retry. Offline installation includes the panel and supports byte-range playback of the clips.

## Engine changes

* The 24 local SoundFonts total 60,252,482 bytes against a 100 MB budget. All 332 exact preset addresses are checked. The Direct electric guitar matches its v0.25 SHA-256, including the complete decay of each note. The automatic Deluxe speaker chain keeps extra headroom for the cabinet response.
* 6/8 and 12/8 use dotted beats. MIDI tempo, performance time and DAWproject exports agree. Catalog and editor accept 2/4. Standard bass respects the E1 floor. Low metal breakdowns can use a sub range.
* The recorded stick and brush kits retain their core hits. An independent percussion lane carries claps, tambourines, cowbells, vibraslap and higher hand percussion. The exported drum sequence keeps the original pitches.
* Four new mono rooms, 48 kHz playback, a 3.2-second release tail and specialist voice routing work through the same SpessaSynth 4.4.16 path in Studio and the game module. The spring impulse is recorded and the added hall is modeled.

## Release evidence

[The four-style matrix](tests/reports/v026-cluster1a.json) covers 40 eight-bar masters, ten seeded takes per style. All measured −14 LUFS to the meter's reported precision. The closest of the 60 within-round comparisons measured 1.554 against a 0.28 minimum. Mean fingerprints gave a closest distance of 2.411. These are objective measurements of the sampled passages. They cannot establish genre recognition or mobile-device performance.

The regenerated scores for Sessions 01–29 matched the v0.19 fixtures. A second check rendered Sessions 01, 20 and 29 and compared the instrument presets, Float32 PCM and WAV files byte for byte. The 361-style sweep exercised 2,888 arrangements. Those are score and routing checks. The 40 acoustic measurements cover just the four styles above.

The browser panel was exercised with Web Crypto enabled and disabled over local HTTP. It preserved all twelve choices and comments after a forced scoring error. Direct file navigation was blocked by the managed browser. On-device Safari and Bluetooth playback still need a hardware check.

Run `npm run build:pages`, `npm run test:catalog`, `npm run test:26`, `npm run test:pages` and `node tests/catalog_sweep.mjs` from the Workshop source folder. See the [browser matrix](tests/reports/v026-pillar2.json) and [guitar probe](tests/reports/v026-guitar.json). To generate a first-section preview use `node scripts/session_clip.mjs 95 tenor.wav`. Add `--full` to keep the entire mono master, including the release tail.

Open **Feedback → Cluster 1A sound check** to label twelve 4.8-second excerpts. Copy the report for review. The recognition target is all four styles in under five seconds apiece. Keep this release marked RC until a human listener has completed the test. The five longer listening sessions below concern the older catalog.

---

# Song Workshop 0.25.0 RC1 · Current Lines

Current Lines follows [Pacific Pulse](https://github.com/JesusisLord1979/rock-n-rolla/commit/94844d22a12da13d5540aba33f50a1f25d1e818b) on the v0.19 Basement Circuit lineage. [Open Studio](https://jesusislord1979.github.io/rock-n-rolla/) or [join a listening session](https://jesusislord1979.github.io/rock-n-rolla/listen/).

## What to try

1. Choose **Surf rock → Auto** and press **Generate** a few times. The seed selects a tempo band, concert key, entrance and chart. A tempo slider edit lasts for that take. Use **Lock BPM on Generate** or **Manual BPM** for a fixed tempo. Selecting a specific key keeps it for new takes in that style.
2. Compare the slow, mid-tempo and fast versions below. **Surf sound** changes the ensemble. **Surf harmony** lets you keep the same voice while trying another chart.
3. Try a 7/8 meter with a featured drum or bass break. Compare Folk punk with third-wave Ska punk. Try the same seed for Norteño and Tejano.
4. Open **Feedback**, pick the part or playback system, then **Mark current time**. Notes stay on this device until you copy or download them. The listening room uses eight pairs, with five randomized sessions and an offline score sheet for the facilitator.

| Surf setting | Automatic tempo | Playing and harmony |
| --- | --- | --- |
| Slow | 88–112 BPM | Minor or Dorian melody in the 57–76 register. Sustained guitar, half-note bass and softer tom strokes. |
| Mid · noir | 115–140 BPM | Phrygian, harmonic minor or Phrygian dominant over a repeated bass root. |
| Mid · stomp | 118–138 BPM | Major or Mixolydian hooks over root and fifth quarter notes. |
| Fast | 145–168 BPM | Tom drive, ride lifts, rapid picking, simple bass eighths and a 12-bar or borrowed-bridge chart. |

The acoustic option defaults to I–♭VII–IV–I. The major pedal option uses a borrowed ♭III–♭VII–♭VI bridge. Walks occur selectively before phrase-ending chord changes. The old bass patterns remain available for archived project reconstruction. All new music comes from the seeded score engine. These presets use the existing recordings, models and original generated parts.

## Song titles

The dice beside the title suggest another name without changing the seed, score or audio. Suggestions use 11 periods beginning in 1877 and style vocabulary from 35 families. A rag, a surf instrumental and a modern electronic track have different naming conventions. The picker avoids the last 48 suggestions during the session. A change of year updates a suggested name. A typed title or one recalled from a saved project stays put. **Generate** starts a new song with a fresh name.

## Changes in order

- **0.23.1** mounts one native player and preloads the WAV. The playhead moves over a cached score. The mobile scope sleeps during playback. Live auditions request playback latency and use the device's native context rate. The default render rate is 48 kHz with 44.1 and 22.05 kHz options. Unsupported SIMD triggers a visible Deluxe bypass. Canceling an insert detaches its graph and discards obsolete results. Browser-native offline processing can take time to finish internally.
- **0.23.2** adds seed-driven key pools and entrances. Full-band starts, guitar or lead pickups, drum pickups and intentional bass hooks respect the parts available. Non-4/4 pockets follow the selected meter. Spotlight windows survive the genre writers and velocities are shaped once. Older recipes, project revisions and sessions retain their written arrangements.
- **0.24.0** changes Surf chart selection, lead register and phrasing. It separates bright rhythm, tom-driven, melodic and dark settings. **0.24.1** extends the family rules for voicing, texture changes, timing and recorded speaker and tank selection.
- **0.25.0 RC1** retunes acid jazz with clipped muted guitar, fingered bass and an acoustic funk kit. Jazztronica uses a chopped break, electric keys and extended voicings. Both share the same timing and scoring pipeline as the other styles.

The Workshop retains all 361 IDs in a single catalog and uses 35 parent families. Original Workshop arrangements are available through import and recall. The bundled renderer remains SpessaSynth Core 4.4.16 with 18 local SoundFont banks and 325 checked presets. The 89 studio sessions remain selectable.

## Measured results

| Check | Result |
| --- | --- |
| Automatic catalog | 1,011 complete takes over 44,550 bars, at least 100 bars per style |
| Master health | No non-finite or clipped samples. All takes measured −14.00 LUFS at the meter’s reported precision and calibrated fader |
| Acoustic checks | 64,980 pairs passed at 0.28 before and after the recorded responses. Chromium printed 105 styles through automatic cabinet or spring inserts |
| Closest printed pair | Mixtape-era street rap and Trap (Southern trap) at 0.3150 |
| Retuned jazz pair | 2.1241 after the browser pass |
| Meter and tempo | 2,527 arrangements tested across 6 meters and 3 tempo bands |
| Saved scores | 722 earlier catalog takes retained tonic, tempo, section and mix data. Sessions 01–29 matched v0.19 score, preset, Float32 PCM and WAV fixtures |
| Offline and mobile | Chromium verified preloaded player and WAV byte parity, kit recovery, mobile playhead, simulated no-SIMD bypass, isolated offline installation, cache rollback, upgrade, real neural amp and stem exports |
| Three-minute benchmark | 4.54 s end to end at 22.05 kHz. Sampled main-context JS heap peaked at 164.3 MB over 4.9 s of four-stem playback |

The matrix compares measured audio and performed notes. It does not measure whether people recognize a style. The tests use a fixed set of seeds with automatic rigs at 22.05 kHz. Custom imports, optional neural amps and manual mixes are outside that matrix. The native WAV and WAV export were also compared separately at 48 kHz.

## Remaining release gates

- **Human listening** is pending. The goal is 34 correct out of 40 blind comparisons across five sessions. Synthetic browser tests are excluded.
- **Device testing** is pending for physical iOS Safari and Bluetooth A2DP. Device packet delivery and long-session total memory have not been measured.
- **Performance** missed the 1.5-second render target on the 2-CPU runner. The sampled main heap was below 180 MB. This excludes worker heaps and native audio allocations. See the [benchmark](tests/reports/v025-render-budget.json) and [verification guide](tests/acoustics/README.md).

---

# Song Workshop 0.23.0 RC1 · Pacific Pulse

Pacific Pulse builds on Spring Coast, commit 34e39df8. It keeps the v0.19 lineage, the local SpessaSynth 4.4.16 renderer, the existing recording library and 89 sessions.

## Try the new rhythm section

Choose **Studio → Surf Rock** in 4/4 and leave the instrument selectors on **Follow palette**. Play a take with each **Tempo feel** setting. Keeping the same seed makes it easier to compare arrangements. **Generate** changes the seed. Moving the BPM slider or typing a BPM in the prompt locks the tempo. Choose Auto to resume weighted choices.

| Surf feel | Auto share | Tempo | What to listen for |
| --- | --- | --- | --- |
| Slow / Ballad | 25% | 80–102 BPM | Dotted-quarter and eighth-note bass, longer lead notes and space for the spring decay |
| Mid-Tempo | 45% | 112–132 BPM | Root, fifth, sixth and fifth with occasional longer turns |
| Fast / Upbeat | 30% | 145–168 BPM | Driving eighths, beat-four approaches into chord changes and more rack-tom pickups |

The 4/4 surf arrangement puts kick on one and three with an optional extra kick after two, and snare on two and four. Toms carry the verse. Ride opens up the chorus and solo. Short rolls lead into transitions on active takes, with crashes reserved for section downbeats. Written drum breaks still leave the pitched parts out. Explicit rhythm blends and other meters retain their own patterns.

The thump comes from the existing recorded Yamaha finger bass with a softened attack and upper frequencies. This is an approximation of muted flatwounds. No new bass recording, amplifier capture or third-party sample is bundled. All three Surf sound choices and both harmony settings remain available.

## Tempos and saved music

Each of the 361 game styles and 28 Workshop arrangements has a seeded tempo choice. Other styles use bands within their playing ranges. Lower tempos leave more space in the lead and accompaniment and reduce ghost notes and fast subdivisions. A retake keeps the tempo for the original song seed. Curated presets can specify a fixed BPM.

The standalone module exports tempoBands, tempoChoice, GENRE_ALIASES and resolveGenreId. For example, call `composeGenreSong('surf_rock', 1045, {tempoFeel: 'mid'})` or supply `{bpm: 120}` to fix the tempo. Supported feel values are auto, slow, mid, fast and manual.

Read the [merge and keep review](GENRE_AUDIT.md) for the 59 flagged name pairs. The picker distinguishes six same-name pairs by instrumentation. Year-qualified Garage Rock spellings resolve to one 1966 default, separate from Garage Punk and the 2000s revival. All canonical game IDs are retained. The supplied list has no independent Surf Pop ID.

## Playback and rendering

- The Studio player hands the completed stereo WAV to the browser's native media player. Pause and seek reuse the same local object URL. Changing the mix or replacing the song releases it.
- Mixer changes and section auditions use a playback-latency Web Audio context. When necessary the audio is converted to the device context's sample rate before playback. The export keeps the selected project rate.
- Superseded renders send cancellation messages to both workers. The workers retain the main bank and reuse required specialist banks. Roles sharing a specialist bank run on the same worker. A fault, timeout or disposal can still terminate a worker.
- Rank 4 scores four arrangements without the optional neural amp, then prints the selected take through that amp once. Candidate scores describe the pre-amp comparison. Choosing another take renders it with the active rig.

## Recording fixes

- An incompatible drum kit is disabled and marked **missing percussion**. If a changed arrangement needs additional percussion, the Workshop explains the change and restores Follow palette. Unsupported manual selections are rejected before worker dispatch.
- Dwell and Tank tone retain a useful send level when activating the spring on a non-Surf song. A manual zero remains available.
- Recording changes update the editor history, so undoing a note edit keeps the current era and sound routes. Project import checks all four bank selectors and validates instrument coverage before replacing the open take.
- MusicSpec JSON uses the configured sample rate if a rendered buffer is unavailable. The default is 44.1 kHz.

## Verification and remaining checks

Use Node 24 and Chromium. Run these commands from the folder containing this file.

```sh
npm ci
npm run audit:genres
npm run build:pages
npm run test:catalog
npm run test:worker
npm run test:23
npm run test:22
npm run test:pages
npm run test:studio
```

The build checks 18 banks, 325 presets and 361 IDs. The score and routing test composes 1,167 short arrangements across three bands. Across 10,000 Surf seeds the counts were 2,502 slow, 4,506 mid-tempo and 2,992 fast. The Chromium checks cover native media, seeking, mixer handoff, cancellation, percussion coverage, recording history, one neural bounce per ranking, project editing, installation and disconnected playback.

Physical Bluetooth devices and iOS Safari require listening checks. This candidate makes no claim that every wireless dropout is resolved. The short arrangement checks do not certify full-song render latency, the 100-bar acoustic matrix or the human listening panel. Use **Feedback** to mark a time, describe the device and headphones, and save or export notes.

---


# Song Workshop 0.22.0 RC1 · Spring Coast

Spring Coast continues from Studio Takes, commit d4156e2. The Pages build and standalone module ship together. The release candidate is ready for listening feedback.

## Surf Rock

Choose **Studio → Surf Rock** and use **Surf sound** and **Surf harmony**. Choose the sound first. It loads the suggested harmony and tempo. Adjust the harmony, key and tempo afterward.

| Sound | Default key and tempo | Harmony | Instrument roles |
| --- | --- | --- | --- |
| Electric Surf | E, 152 BPM | Major tonic pedal in the verse. The bridge borrows ♭III, ♭VII and ♭VI from parallel minor. | Spring lead, dry muted guitar |
| Surf keys | E, 152 BPM | Same driving setting | Electric guitar and Wurlitzer EP200 |
| Acoustic Surf | D, 92 BPM | Mixolydian I – ♭VII – IV – I with a plagal return | Microphone-recorded steel-string archtop, softer Wurlitzer, lighter kit |

The defaults are Workshop choices for the supplied harmonic ideas. The settings contain no audio from the reference tracks. Both templates transpose. The automatic driving form uses a bridge. A manually selected form without one keeps that choice. In Editor, scale lock follows the section. Phrygian dominant, double harmonic major, Phrygian and natural minor are also available as independent modes. Minor permits weak-beat chromatic approaches. Applying a harmony blend gives the blended style precedence over the two templates.

**Recording → Deep Drip** sets dwell to 82%, tone to 80% and spring mix to 48%. The lead runs through a dispersive return and a measured AKG R20E response before the amp. The US and UK cabinet responses come from Adventure Kid. The recording source does not identify exact speaker models. Select **Lead amp → Deluxe Reverb** and apply the model to use Steven Atkinson's captured vibrato channel. For a recorded cabinet with that amp, select **Vintage US** or **Vintage UK** explicitly. The model requires WebAssembly SIMD. Its source omits the sample rate, so playback assumes 48 kHz. The three earlier amp presets remain modeled circuits. See [amp provenance](licenses/nam/README.md) and [impulse credits](licenses/captures/README.md).

## Instruments and routing

Recording offers separate lead, rhythm, bass and drum selectors. Follow style assigns compatible specialist presets. Leave a lane on Follow palette to use that selection or override it individually. Silent lanes and percussion outside the recorded kit's range need no specialist bank. A local SF2 or SF3 lead can coexist with built-in rhythm, bass and drums. The WAV and DAWproject paths use rendered stems. Standard MIDI keeps its portable GM addresses.

Six new SF3 files carry nine recorded presets. See [acoustic instruments and bass](licenses/soundfonts/recorded/RECORDED.md) and [electric pianos](licenses/soundfonts/recorded/ELECTRIC_PIANOS.md) for licenses, velocity ranges, reductions and rebuild instructions. The archtop, upright piano, drum kit and electric keys have multiple velocity layers. The Spanish guitar and each bass articulation have one layer. Singer-Songwriter Folk shares the archtop across both upper parts and removes bass and drums. Singer-Songwriter Rock puts both hands on the upright and saves rhythm backing for the larger sections.

## Embedding and verification

The standalone engine exports genreTempo, createGenreSpec, planBanks, bindRoutes and processRecordedRig. For Surf, use surfVoice values electric, keys or acoustic. With mode set to auto, surfChart can be auto, interchange or plagal. The default soundMode is auto. Use base for archived instrument selection. The normal browser renderer applies the spring and cabinet. Hosts enabling a neural insert must also call applyNeuralAmp, as the Workshop rack does.

From the source directory, use Node 24 and Chromium. Run npm ci, npm run build:pages and npm run test:22. Set CHROME17 to a nonstandard Chromium executable if needed. Run NAM_MODULE_ONLY=1 node tests/amp_browser.mjs ../docs for the separate amp checks.

The RC build audited 18 banks, 325 preset entries and 361 genre IDs. Static routing, transposition, isolated instrument checks, the silent browser interface, listener notes, amp processing and simultaneous specialist banks passed focused checks. The browser checks used one and two workers. The Node matrix covers the specialist routes before browser convolution and optional neural processing. The previous measured matrices belong to earlier versions. Full-song regression, a new acoustic matrix, performance budgets, iOS hardware testing and the five-session human listening panel are open for this candidate.

## Earlier releases


# Song Workshop 0.21.0 RC1 · Studio Takes

Studio opens on the player, exports and a single style picker. Filter by genre, search all 361 game styles by name or ID, or select an original Workshop arrangement. Selecting a style or applying a prompt changes the song. Band and composition controls open on demand. Find the 89 sessions, demo songs and band catalog in Presets. Recording holds the instruments, era settings and amp. Editor offers four take lanes, section playback, note edits, roll and tab views, and version 2 projects with history.

## Listening feedback

Use Feedback to mark a moment during playback, rate the take and describe what worked, what sounded off and what to change. Drafts stay in browser storage where available. Copy the notes or download JSON and send it to the organizer. The Workshop does not transmit submissions.

For a blind panel, distribute only the unzipped listeners folder, retaining its audio directory. Assign one different session HTML file to each of five listeners. Each listener identifies clip A and can add clip-specific comments, timestamps and confidence. Collect their five downloaded responses. From the source directory, run the following with the private key supplied separately.

```sh
node tests/acoustics/audition.mjs score Studio_Takes_Evaluator_Key.json listening-response-*.json > panel-results.json
```

The evaluator reports accuracy and notes with decoded clip labels. The target is 85% pooled accuracy across five complete sessions. See tests/acoustics/README.md to generate another randomized panel.

## Audio and release status

- Five additional specialist SF3 banks supply 20 modeled sounds. Three original WASM amp models and two modeled cabinets are included. These are designed sounds, without third-party hardware captures. See licenses/nam and licenses/soundfonts for sources and optional runtime requirements.
- New groove patterns and band chemistry shape timing, dynamics and retakes. Desktop rendering can distribute stems across two workers. The standalone engine is bundled separately for game hosts. Both bundles include catalog data. The Studio page loads only app.bundle.js directly. Offline installation caches both.
- Sessions 01–29 matched the v0.19 reference in score, presets, PCM and WAV checks. The incremental neutral matrix checked 1,011 performance hashes across 44,550 bars. It retained 283 prior rows and replaced 78. Eleven fresh parity renders matched. All 64,980 pairs cleared 0.28, with a minimum of 0.2963. The 117 Wave 1 styles cleared their separate comparison.
- Human review remains open. The 180-second Chromium benchmark at 22.05 kHz measured −14 LUFS, 165.2 MB sampled main-context JS heap and 3.52 seconds total render time. The 1.5-second goal remains unmet. Browser acceptance was deferred for the final layout and feedback changes. This is a release candidate.

# Song Workshop 0.20.0 Preview 1

This working preview adds 35 parent profiles, all 361 canonical game IDs, 60 session recipes, a section note editor with undo and redo, project save and load, DAWproject export, local cabinet impulse loading and opt-in offline installation. The game export exposes `GENRE_CATALOG`, `createGenreSpec` and `composeGenreSong` alongside the original engine.

The 29 original sessions matched the v0.19.0 reference scores and masters. The 22.05 kHz catalog run rendered 44,550 bars and passed the preset, finite PCM, clipping and loudness checks. Of the 64,980 genre pairs, 157 scored below 0.28. The acoustic distinction gate is still open, as are the human listening panel, performance targets and specialist bank expansion. This preview uses the seven original SoundFonts.

The acoustic report in `tests/reports/preview-acoustic-matrix.json.gz` predates a fix that keeps Retry visible after changing the source of a failed SoundFont. The final Pages build matched all 1,011 recorded performance hashes, the renderer hash and the active bank hash. The browser acceptance test checks successful rendering and loudness. Use `node tests/acoustics/render_budget.mjs` for the separate time and memory limits.

# Song Workshop 0.19.0 • Basement Circuit

Choose sessions 20–29 under Studio sessions and press Load and play session. The ten arrangements also appear under Arrangement character in 1960s garage. Keep form and mode on Auto, meter at 4/4 and blend empty. The earlier sessions remain available.

20 Red Light Running — snare pickup, two guitars and no keys
21 Busy Being Gone — organ loop and clipped guitar replies
22 The Cellar Shakes — toms, bass and fuzz in unison
23 Last Car over the Bridge — minor surf guitar and spring
24 Big Mouth Friday — tenor sax and maracas
25 Bottle Full of Rain — amplified harmonica and guitar trading bars
26 Borrowed Boots — steel-string strums, electric guitar and tambourine
27 Your Porch Light — sustained organ break and sparse guitar
28 No Time to Knock — chromatic unison and an accelerating drummer
29 Tin Roof Army — banjo through drive, martial snare and drone

All recordings are instrumental. Calls mark space for a singer in the score. There is no generated singing, shouting or speech. The second instrument uses the chords fader, even when it takes a solo. Presets use GeneralUser GS with modeled effects and the basement mono bus. The banjo is a processed acoustic sample.

Change the song seed for another composition. The chosen lineup keeps its own instrumental roles and rhythmic vocabulary. The drummer's identity and groove variation influence fills, stops and pace. The lead player's activity can shorten later verses. For selected bands the organ player or bassist influences the riff seed. Players are deterministic. Song sections carry their local BPM. Audio and MIDI use scaled note positions against a fixed reference tempo. In a DAW, the beat grid therefore stays at the opening reference while the band moves around it. Tempo changes happen at section boundaries.

For automated checks use node tests/check19.mjs. For exports set ID to 0 through 9 and OUT to an existing directory and run node tests/record19.mjs. The test uses the bundled SpessaSynth worker and writes stereo WAV with identical channels, performance MIDI and settings JSON. Distributed MP3s are mono and trimmed at the leading and trailing silence. Browser checks used Chromium via Python Playwright with CHROME17 pointing to its executable.

Earlier releases follow.

# Song Workshop 0.18.5 • Basement 45s

Select sessions 16–19 and press Load and play session. Keep the recording chain on Basement tape for mono, or choose Compare with digital to hear the same performance without the recording chain. The starved pedal and guitar spring are part of the performance. The mono bus adds a short delayed room reflection, dulls the bass and saturates the shared mix. There is no record wear by default. The organ is the GeneralUser GS Rock Organ patch.

All four recordings are instrumental. Each chorus marks four group calls in the score's calls array, in eighth-note units. Use the short instrumental stabs as cues for the words below. Leave the next bar free for the guitar answer. The rave-up doubles the beat without a MIDI tempo change. Times are rounded.

16 • Get Off My Step • E D A E • 158 BPM
Chant GET / OFF / MY / STEP at 0:30, 1:07 and 1:31. One-string break at 1:19. Rave at 1:43.

17 • You Can Walk • A D E D • 148 BPM
Chant YOU / CAN / WALK at 0:32, 1:11 and 1:37. Drum opening, then organ. Rave at 1:50.

18 • Keep Your Lies • Am G F E • 131 BPM
Chant KEEP / YOUR / LIES at 0:29, 1:06 and 1:35. Organ break at 1:21. Rave at 1:50.

19 • Shut That Door • G F • 171 BPM
Chant SHUT / THAT / DOOR at 0:34, 1:07 and 1:35. Hold DOOR over the last two hits. Claps and tambourine at 1:19. Rave at 1:47.

For new songs select a raw arrangement character and change the seed. The progression stays fixed for each character. A seed varies the riff, accents and fills. Explicit form, meter, mode or blend overrides can invoke the general arranger. The presets target 2:00–2:45. Custom tempos can move outside that range.

Run node tests/check185.mjs for arrangement checks. Set ID to 0, 1, 2 or 3 and OUT to an existing directory for node tests/raw185.mjs. The browser smoke test uses tests/browser185.py with Python Playwright and CHROME17 set to a Chromium executable. Earlier notes follow.

# Song Workshop 0.18.4 • Garage singles

Choose session 13, 14 or 15 in Studio sessions and press Load and play session. The three new arrangement choices are also available in 1960s garage under Arrangement character. They start with 100% starved fuzz on guitar and the combo organ from Wrong Number. The hooks are instrumental. The other choices and previous session numbers are preserved.

13   Take Your Quarter Back • 164 BPM • seed 196610
The low riff leads the band. Listen for the first stop just before 0:05 and the short riff reprise after the solo.

14   Who Let You In • 141 BPM • seed 196627
The organ starts alone. Twelve-bar verses give way to a short call and response at 0:27.

15   Wallpaper Eyes • 126 BPM • seed 196652
At 0:53 the bass stays on one note beneath a descending organ line and guitar feedback. After the stop the blues solo enters at 1:09.

New seeds vary the riff, its rhythm, the hook, chords and drum fills within each arrangement. The band rests together while existing echo and spring effects can ring out.

Tests: node tests/check184.mjs checks the new arrangements. For audio validation run node tests/singles184.mjs with ID set to 0, 1 and 2 in turn. Set OUT to an existing folder to save WAV, MIDI and settings. Browser checks use tests/browser184.py with Python Playwright and CHROME17 set to a Chromium executable. Previous releases follow.

# Song Workshop 0.18.3 • Starved fuzz and combo organ

Press Play Wrong Number for the 139 BPM remake (seed 669835). Arrangement character also offers Trading bars (Back Door Static, seed 671803 at 124 BPM) and Fuzz riff + organ (Outta My Way, seed 672104 at 157 BPM). Each duet uses the organ arrangement's chorus, with the clean GeneralUser GS guitar feeding the starved pedal at 100% depth. The organ is the GeneralUser GS Rock Organ preset on the chords fader. The guitar uses the lead fader. The organ has its own echo and spring.

The workshop defaults to Starved at 100% for new garage selections. Kick the Door retains its earlier explicit pedal settings. All original arrangements and pedal choices remain selectable. The original Wrong Number uses Combo organ at 139 BPM with seed 669835. The new presets are instrumental.

Run node tests/check183.mjs for paired MIDI events, organ hooks and section replay. Set ID to 0, 1 or 2 and run node tests/duo183.mjs for the full audio check. Set OUT to an existing folder for audio, MIDI and settings exports. Earlier notes follow.

# Song Workshop 0.18.2 • Garage pedal audition

Press Play Kick the Door in Studio sessions. The default is 1966 at 84% with the lower riff. Choose Starved at 100% for a more abrupt cutoff. To recall the previous example, set both pedal and phrasing to Original and use 100%. Match guitar or Fuzz enables the pedal on the lead. Bypass leaves the room active.

The 1966 model couples two opposing clipping stages and high-passes the second output before blending. Starved increases bias and gate threshold. Both are listening experiments. The model has not been calibrated against hardware. The lower riff transposes the main fuzz line down an octave while the solo stays high. Automatic picking lets the notes ring longer. No additional banks are needed.

Circuit reference for the opposite polarity and brighter second path
https://vero-p2p.blogspot.com/2022/10/mosrite-fuzzrite-germanium-version.html

The browser test tests/browser182.py plays the example and switches circuits. Set CHROME17 to the browser executable. Earlier notes follow.

## 0.18.1 • Garage guitar

In Studio sessions, load 07 Cheap Red Plastic. Garage fuzz depth sets the blend between the first clipping stage and the rectified second stage. Try First stage only, 45%, 84% (default) and 100%. To hear the direct sample with the room, select Single-coil clean and Bypass. The earlier Distorted electric sample remains available with other amp choices. The GeneralUser GS preset for the combo organ is named Rock Organ.

The automatic and Fuzz settings in 1960s garage route the germanium guitar to GeneralUser GS program 27. Only electric guitar leads reach the new pedal. The harp, sax and organ arrangements keep their featured instruments. Choose Fuzz lead to pair the pedal with organ accompaniment. Specialist banks remain manual overrides. The pedal uses 4× processing, a 246 Hz input high-pass, envelope gate, asymmetric clipping, partial rectification, DC removal and a 1.37 kHz mid peak. The default cabinet rolls off at 3.8 kHz. This is an original effect inspired by two-transistor fuzz, not a measured circuit model.

The studio applies the mono spring after the instrument effects to the lead and accompanying organ separately. Era processing can still place each mono stem in stereo. MIDI exports contain the clean notes and omit the pedal and room. The worker's shared room function intentionally skips this effect so it runs once, after the pedal. Other genres using the same room ID stay unchanged.

Run node tests/garage181.mjs to check program routing, the organ reference with echo and spring, matched notes at different depths and audio levels. The -1 test uses the same rendered take with the pedal bypassed. Set CHROME17 to a Chromium executable and run python tests/browser181.py with Playwright installed to verify the controls.

# Version 0.18.0 • Shared swing and new arrangements

Select a song and press **Load and play session**. These twelve settings reproduce the scores in the companion album. Use a new seed to generate another performance and score. For garage and ragtime, **Arrangement character** chooses a specific sound or lets the seed decide. This resets instrument overrides, meter and form. Choose General arranger for the earlier approach.

- 01–03. Listen for separate piano bass and chord attacks under the syncopated melody. The brisk, concert and minor-key rags have different tempos and returns. The score groups two short 2/4 measures into each 4/4 bar. In A Letter from Sedalia, the final D strain starts around 2:11.
- 04–07. A blues verse gives way to a shorter pop hook. Compare the space after the harmonica phrases, the organ riff, the tenor attacks and the driven guitar. The bridge in Cheap Red Plastic starts around 1:25.
- 08–10. Compare the upright slap and 112 ms guitar echo with Bakersfield's 87 ms echo and train beat. Honky-tonk keeps its steel-style slides and uses 99 ms. A second guitar voice on MIDI channel 5 lets a neighboring string sustain independently.
- 11–12. The Chicago shuffle places the offbeat two thirds through the beat. Zydeco uses a root-fifth push, short button phrases, expression swells and alternating scrapes. The rubboard uses GM 69, 70, 73 and 74. The slap click and rubboard are percussion approximations.

All styles use the same swing calculation for lead, bass, chords and drums. Genre-specific swing amounts and small player offsets remain. In the five featured rhythm styles, coincident accents also share their timing offsets. Guitar articulation uses sample attacks and changes in level in place of synthesized taps, noise and squeaks. Driven guitar uses 2× oversampling and filtered speaker models. These are approximations without measured cabinet impulses. MIDI exports omit the workshop audio effects. Songs are instrumental.

## Verification

Run from this directory with Node 24. Rebuild with node tests/bundle.mjs. Run node tests/verify18.mjs for 120 arrangement checks, timing probes across 28 styles and three isolated echo tests. For a full audio check, run node tests/listen18.mjs once with each argument 0 through 3. Set OUT to an existing directory to save WAV, MIDI and settings. Browser testing used Python Playwright and Chromium with a phone-sized viewport. Physical iOS playback remains unverified. Test logs for prior releases describe those releases only.

# Version 0.17.0 • Recording and performance

See START_HERE.md for eight era chains, surface wear, loudness matching, the new playing techniques and specialist banks. Older notes below describe previous versions.

**Version 0.16.0** — Read [START_HERE.md](START_HERE.md) for the new studio features and verification. Earlier release notes follow.

# Song Workshop 0.15.0 • Playing as a band

## Listening
Keep the style and band name fixed. Generate a few songs, then try New take on a favorite. The written pitches, positions and chords stay fixed on a retake. Studio, Live and Rehearsal change the players' timing and accents. They do not simulate a venue or audience. The band name is a seed for player identities. It is independent of the title.

Try Reharmonize, Change groove and New melody separately. The small section arrow varies a section while preserving the hook and chart. Section seeds now travel with bookmarks and retakes. Bookmarks are session recipes. Export MusicSpec JSON to retain the full event lists. Keep old scores or builds to reproduce songs from earlier versions.

## Coding handoff
All 28 style profiles live in three layers. src/arrangement.js chooses genre charts, phrase lengths, section roles and chord voicings. src/players.js supplies persistent player identity and the lead phrasing palette to src/composer.js. src/rhythm.js writes final bass and drum parts using the active rhythm style. The final performance pass adds bounded timing offsets, dynamics, gate and picking instructions. src/performance.js maps that same performance into MIDI and SpessaSynth. The output remains four stems. No additional audio engine or server dependency was introduced.

Use composeFullSong(spec, seed) from dist/rnr_engine.esm.js. Example optional fields for the game are below.

~~~js
const spec = {
  primaryStyleId: "garage_punk_60s", meter: "4/4", structure: "auto", bpm: 148,
  bandId: "b42", take: "studio", takeSeed: 2, performance: 78,
  songwriting: 75, complexity: 60, catchiness: 70, cards: ["hook","riff"],
  players: {
    lead: { id: "p211", skill: 84, touch: 0.8 },
    chords: { id: "p213", skill: 55 },
    bass: { id: "p245", skill: 77 },
    drums: { id: "p249", skill: 69, activity: 0.68 }
  }
}
~~~

Keep player IDs stable across lineup changes. Skill uses 0–100. Activity and touch use 0–1. Unspecified players derive from band ID and role. Increasing takeSeed produces another performance. Songwriting steers chord targeting and motif reuse. Complexity steers density and subdivisions. Catchiness steers hook returns. Riff, hook and solo are optional musical influences. Solo flourishes apply to solos only. They do not force a solo into a form. The Workshop selector exposes one influence at a time. The game owns placement limits, rarity, duration, inventory and scoring. These are integration hooks. No game save or economic systems were changed.

## Playback corrections
1. Integrated stereo loudness uses sample-rate-aware K weighting, overlapping 400 ms blocks, absolute and relative gating and post-limiter remeasurement. 88% master is the calibrated −14 LUFS reference. Fader changes intentionally adjust output. Gain bypass and mute are retained. A linked limiter estimates intermediate peaks with three windowed sinc phases near transients. UI peak is the sample peak. See tests/wav-audit.tsv for independent FFmpeg ebur128=peak=true measurements of the uncompressed outputs. Lossy files may meter differently.
2. The worker yields inside synthesis, then checks job ownership. A request epoch covers cold initialization races.
3. Distinctiveness QA owns a temporary worker and prevents duplicate runs. This costs additional memory while testing.
4. Year and tempo update their labels immediately and share a 250 ms trailing delay. Committing a change flushes the pending work.
5. Program-aware compensation and revised chord velocities raise accompaniment. The paired comp-before and comp-after reports isolate the change on identical v0.14 four-bar test scores. Columns are style, patch, lead peak, comp peak, comp RMS relative to lead in dB.

## Validation and limits
Use Node 24 from the project root. Run node tests/melody.mjs, architecture.mjs, catalog.mjs, takes.mjs, worker_cancel.mjs and isolated_ui.mjs individually under tests/. Pass dist/app.bundle.js to isolated_ui.mjs to check the packaged UI. node tests/preview.mjs renders all 34 WAV/MIDI pairs. FFmpeg checks the WAVs with ebur128. The shipped audio collection is separate from the app. The MIDI examples are included here.

tests/catalog.csv counts exact first-four-bar patterns in the first verse over 100 seeds per style, with the band, tempo and 4/4 meter held fixed. The last column compares combined patterns without dynamics or microtiming. Empty drum parts count as one pattern. This is a repetition check, not an evaluation of perceived musicality. tests/diversity.txt reports style, layout count, v0.13 and current opening verse chord counts, then bass onset prefix count. tests/rendered.txt reports name, bars, sample peak, integrated loudness, raw comp peak and form. Unsuffixed files use seed 12345. Two extra seeds are 43210 and 77777.

The simulated DOM tests used actual Node workers and the packaged SF2. No physical iPhone, real browser layout or sustained mobile memory tests were run. The legacy npm suites were not run. Use a local HTTP origin as described in README.md. App/ESM bundles were built with tests/bundle.mjs and the packaged worker was patched in sync with source. Prefer npm run build for a full dependency-based rebuild. GeneralUser GS remains an approximation, particularly expressive guitar, organ and steel. Read the supplied license and review its sample provenance caveat before a commercial release.
