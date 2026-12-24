# Rock N Rolla Song Workshop

**v0.22.0 RC1 · Spring Coast** continues the v0.19 Basement Circuit and v0.21 Studio Takes releases. Open Studio, find Surf Rock and try the electric, Wurlitzer and acoustic settings. Surf harmony offers a driving major pedal with a borrowed bridge and a slower Mixolydian return. The controls transpose with the selected key.

Recording adds independent instrument banks, a recorded spring and cabinets, and an optional Deluxe Reverb capture. Use Feedback to save time-stamped listening notes locally or export them as JSON. The focused checks passed. Full-song certification and panel listening are pending.

## GitHub Pages

In **Settings → Pages**, use **Deploy from a branch**, select **main** and **/docs**, then save. The static directory includes local SoundFonts, the playback worker, the standalone engine, licenses and the opt-in offline installer. The app resolves assets relative to the project URL.

## Rebuild and verify

Use Node.js 24 and Chromium. Set `CHROME17` to the Chromium executable if it is installed outside `/usr/bin/chromium`.

```sh
cd dist
npm ci
npm run build:pages
npm run test:22
```

To check the deployed files locally, run `sha256sum -c CHECKSUMS.sha256` from the repository's `docs` folder. Serve that folder over HTTP or HTTPS for playback.

See [the Workshop release notes](dist/RELEASE_NOTES.md) for the release candidate's test coverage and remaining release gates.
