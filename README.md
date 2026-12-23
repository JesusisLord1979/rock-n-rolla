# Rock N Rolla Song Workshop

**v0.21.0 RC1 · Studio Takes** builds on v0.19.0 Basement Circuit. Start with Generate and Play in Studio. Search 361 game styles, load sessions 01–89 in Presets, shape the sound in Recording and combine takes in Editor. Feedback saves listening notes locally for sharing.

The listening panel and render-speed target are open. Final layout and feedback browser checks were deferred for this push.

## GitHub Pages

In **Settings → Pages**, use **Deploy from a branch**, select **main** and **/docs**, then save. The static directory includes local SoundFonts, the playback worker, the standalone engine, licenses and the opt-in offline installer. The app resolves assets relative to the project URL.

## Rebuild and verify

Use Node.js 24 and Chromium. Set `CHROME17` to the Chromium executable if it is installed outside `/usr/bin/chromium`.

```sh
cd dist
npm ci
npm run build:pages
npm run test:catalog
npm run test:pages
```

To check the deployed files locally, run `sha256sum -c CHECKSUMS.sha256` from the repository's `docs` folder. Serve that folder over HTTP or HTTPS for playback.

See [the Workshop release notes](dist/RELEASE_NOTES.md) for the release candidate's test coverage and remaining release gates.
