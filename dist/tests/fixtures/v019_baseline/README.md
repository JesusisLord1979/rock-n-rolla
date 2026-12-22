# Basement Circuit reference sessions

These are full-length renders of the original 29 Studio Sessions from the v0.19.0 deployment. The reference build is identified by the SHA-256 of its 190-entry `CHECKSUMS.sha256` file. The capture checks all 190 files before opening the application.

Each `.json.gz` holds the entire serialized score, including its effective DNA, session parameters, section notes, and player identities. Each `.flac` holds the stereo PCM of the Workshop's 16-bit WAV export at the default 44,100 Hz. During capture the test compares the WAV export with the playback master, encodes it to FLAC, and compares every decoded PCM byte with the export. `manifest.json` also records separate SHA-256 digests of the unquantized Float32 channels. These detect DSP changes below the 16-bit export resolution.

From the package root, run `python tests/v019_regression.py` after building the candidate. It starts a loopback server, cues all 29 sessions in headless Chromium, and compares every score and master with the manifest. It requires Python with Playwright and Chromium (`CHROME17` can specify its executable). The manifest records the Chromium version used for the reference. Use that version when reproducing exact floating-point results.

To reproduce a capture in a fresh directory, run `python tests/v019_regression.py --capture --root /path/to/original/v019 --fixtures /path/to/new/fixtures`. Capture also requires FFmpeg with FLAC support. Verification only reads the existing fixtures.

The standalone game check runs with `node tests/v019_game_regression.mjs`. It loads the built ESM engine and bundled worker, reads the SoundFonts locally, regenerates each song from its recorded spec and seed, and checks the instrument mapping, WAV and unquantized PCM against the browser captures. To repeat one session, pass its fixture name, for example `node tests/v019_game_regression.mjs session_08`.
