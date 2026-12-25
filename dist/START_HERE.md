# Song Workshop 0.23.0 RC1 · Pacific Pulse

Serve this directory over HTTP on localhost or HTTPS. The built application includes its own assets. For local use, run `python3 -m http.server 8080 --bind 127.0.0.1` here and open http://127.0.0.1:8080/. To keep a copy in this browser, click Save offline.

Choose Surf Rock in Studio. Pick a sound and harmony, then compare Slow, Mid-Tempo and Fast. Set Tempo feel to Auto for variety or move the slider to lock BPM. Find Deep Drip under Recording. Mark moments in Feedback and download your notes. See [release notes](RELEASE_NOTES.md) for details.

## Historical setup notes

# Song Workshop 0.21.0 RC1 · Studio Takes

Open Studio to generate and play. Find all 89 sessions in Presets. Use Feedback for listening notes. See RELEASE_NOTES.md for the listening panel and current limitations.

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

# Rock N Rolla • Song Workshop 0.18.1 Compact

This compact build uses SF3 SoundFonts. All seven banks and their presets are included. Longer samples use lossy Vorbis compression at their original sample rates. Small samples remain PCM. The original full build is unchanged.

Unzip the whole package. Start a local server in the folder containing index.html with `python3 -m http.server 8080 --bind 127.0.0.1` (Windows can use `py -m http.server 8080 --bind 127.0.0.1`). Open http://127.0.0.1:8080/ in a modern desktop browser. Keep the same address, port and browser to retain the band catalog. If you used localhost previously, continue using http://localhost:8080/. Opening the HTML directly can block the worker and SoundFonts.

## 0.18.1 • Garage guitar

In Studio sessions, load 07 Cheap Red Plastic. Garage fuzz depth sets the blend between the first clipping stage and the rectified second stage. Try First stage only, 45%, 84% (default) and 100%. To hear the direct sample with the room, select Single-coil clean and Bypass. The earlier Distorted electric sample remains available with other amp choices. The GeneralUser GS preset for the combo organ is named Rock Organ.

The automatic and Fuzz settings in 1960s garage route the germanium guitar to GeneralUser GS program 27. Only electric guitar leads reach the new pedal. The harp, sax and organ arrangements keep their featured instruments. Choose Fuzz lead to pair the pedal with organ accompaniment. Specialist banks remain manual overrides. The pedal uses 4× processing, a 246 Hz input high-pass, envelope gate, asymmetric clipping, partial rectification, DC removal and a 1.37 kHz mid peak. The default cabinet rolls off at 3.8 kHz. This is an original effect inspired by two-transistor fuzz, not a measured circuit model.

The studio applies the mono spring after the instrument effects to the lead and accompanying organ separately. Era processing can still place each mono stem in stereo. MIDI exports contain the clean notes and omit the pedal and room. The worker's shared room function intentionally skips this effect so it runs once, after the pedal. Other genres using the same room ID stay unchanged.

Run node tests/garage181.mjs to check program routing, the organ reference with echo and spring, matched notes at different depths and audio levels. The -1 test uses the same rendered take with the pedal bypassed. Set CHROME17 to a Chromium executable and run python tests/browser181.py with Playwright installed to verify the controls.

## Version 0.18.0 • Shared swing and new arrangements

Select a song and press **Load and play session**. These twelve settings reproduce the scores in the companion album. Use a new seed to generate another performance and score. For garage and ragtime, **Arrangement character** chooses a specific sound or lets the seed decide. This resets instrument overrides, meter and form. Choose General arranger for the earlier approach.

- 01–03. Listen for separate piano bass and chord attacks under the syncopated melody. The brisk, concert and minor-key rags have different tempos and returns. The score groups two short 2/4 measures into each 4/4 bar. In A Letter from Sedalia, the final D strain starts around 2:11.
- 04–07. A blues verse gives way to a shorter pop hook. Compare the space after the harmonica phrases, the organ riff, the tenor attacks and the driven guitar. The bridge in Cheap Red Plastic starts around 1:25.
- 08–10. Compare the upright slap and 112 ms guitar echo with Bakersfield's 87 ms echo and train beat. Honky-tonk keeps its steel-style slides and uses 99 ms. A second guitar voice on MIDI channel 5 lets a neighboring string sustain independently.
- 11–12. The Chicago shuffle places the offbeat two thirds through the beat. Zydeco uses a root-fifth push, short button phrases, expression swells and alternating scrapes. The rubboard uses GM 69, 70, 73 and 74. The slap click and rubboard are percussion approximations.

All styles use the same swing calculation for lead, bass, chords and drums. Genre-specific swing amounts and small player offsets remain. In the five featured rhythm styles, coincident accents also share their timing offsets. Guitar articulation uses sample attacks and changes in level in place of synthesized taps, noise and squeaks. Driven guitar uses 2× oversampling and filtered speaker models. These are approximations without measured cabinet impulses. MIDI exports omit the workshop audio effects. Songs are instrumental.

## Verification

Run from this directory with Node 24. Rebuild with node tests/bundle.mjs. Run node tests/verify18.mjs for 120 arrangement checks, timing probes across 28 styles and three isolated echo tests. For a full audio check, run node tests/listen18.mjs once with each argument 0 through 3. Set OUT to an existing directory to save WAV, MIDI and settings. Browser testing used Python Playwright and Chromium with a phone-sized viewport. Physical iOS playback remains unverified. Test logs for prior releases describe those releases only.

## Three things to listen for

1. **Surf.** Choose Try a surf drum break. Play from just before the break jumps to the lead-in. The seed 12345 arrangement drops the pitched instruments around 0:14. Listen for the drummer's tom pattern, the guitar's short attacks and the spring tail. Under Lead SoundFont, try Direct guitar with Bright clean, then Tube breakup. The Direct bank occupies about 13 MiB compressed. Playback needs additional memory. On a smaller device use Clean guitar and Bypass, or stay with GeneralUser GS. Use 22.05 kHz if memory is tight. 
2. **A recording comparison.** Set Master level to Compare at −14 LUFS. Keep surface wear off. Change the recording chain during the same performance and use Compare with digital to switch back and forth. The master takes time to recalculate on long songs. Changing the year through the wider song controls can also change the score. For an isolated comparison, use Recording chain. Enable surface wear separately to add media texture. The original v0.16 processing option retains its original baked-in media noise.
3. **Phrasing.** Try tenor sax in bebop and clarinet in cool jazz. On a song with a rhythm guitar, choose Travis rhythm, then switch Rhythm instrument to Five-string banjo. The alternating thumb changes the part itself. New take varies the players. Change groove or change the song seed to hear another rhythmic idea.

## Production choices

These are creative models. Follow year uses the following boundaries. Instruments remain freely selectable for cross-era experiments.

| Years | Recording chain | Main audible choices |
| --- | --- | --- |
| 1877–1924 | Horn | Mono, steep midrange band, horn resonance, mechanical clipping, short boxy reflections and pitch drift |
| 1925–48 | Early tube | Mono, warm low mids, asymmetric saturation, slow compression and a short room |
| 1949–58 | Tube hi-fi | Mono, broader response, softer peaks, bass bloom and a dark chamber |
| 1959–66 | Early stereo | Hard-separated parts, centered rhythm and opposite reverb returns |
| 1967–79 | Classic analog | Rounded transients, transformer and tape color, tight drums and a longer plate |
| 1980–94 | Glassy stereo | Bright shelf, modulated stereo delay, hall and gated drum return |
| 1995–2009 | Loudness war | Smiley EQ, bass-triggered pumping, clipped peaks and a −8.2 LUFS target |
| 2010 onward | Hyper-compressed | Three bands of upward and downward compression, mono low band, excitation, kick ducking, clipped and limited master with a −6.55 LUFS target |

Turn playback volume down before switching to the last two with Era loudness enabled. At the standard master position, Compare at −14 LUFS attenuates the loud versions after compression. The digital reference bypasses the era chain. Instrument effects such as surf spring remain in the performance. The low-memory setting limits output bandwidth to roughly 11 kHz.

## What the simulation represents

The four stems are lead, rhythm, bass and drums. Drum gates and sidechains estimate hits from the mixed kit. The lead carries the melodic part in place of a sung vocal. String position and attack decisions inform monophonic MIDI bends, legato transitions and synthesized contact and feedback sounds. Chord fingering uses a separate fretboard search. Banjo Travis is a stylized adaptation. For bank sources, preset ranges and credits see SOUNDFONTS.md. Workshop.sf2 adds four original modeled instruments generated offline by tests/make_bank.py. They are synthesized. The five FreePats instruments use recorded samples.

Only the lead uses a specialist bank. Selecting one sets the corresponding lead instrument. Changing Lead instrument returns to GeneralUser GS. Local file overrides must be reselected after a reload. Master WAV includes the complete production. Individual WAV stems come before era mastering. MIDI retains note performance and standard patch mappings. Save MusicSpec JSON for the score and settings. The band catalog retains fingerprints, not full audio.

## For the game

Pass eraMode true, recording auto, technique auto, arrangementFlavor auto, fingering fretted, interplay auto, amp auto, surface false and matchLevel as desired to composeFullSong. Option values in index.html are the IDs. Render at 44100 Hz with 3.2 seconds of release. The regular engine applies processRig once. For a specialist lead use a second engine instance with bankPath(id), use specialistPerformance to isolate that part and replace only the lead stem before mixing. See tests/sessions17.mjs for an executable example. Match settings can also go directly to mixAndMasterStems. Legacy engine calls without the new flags retain their prior paths.

## Checks

The bundled build uses the existing SpessaSynth worker. Run node tests/bundle.mjs to regenerate the main JS and ESM files. Tests include idioms17.mjs, eras17.mjs, bank17.mjs, freebanks17.mjs, guitar17.mjs, eraWorker17.mjs and sessions17.mjs. Run from the workshop root. With Playwright and Chromium installed, python tests/browser17.py runs a narrow-viewport test using a local server on port 8170. The optional CHROME17 environment variable selects an executable. Physical iPhone playback was not tested. Older fixtures and listening examples are retained for regression comparisons.
