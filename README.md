# Rock N Rolla Song Workshop

**v0.23.0 RC1 · Pacific Pulse** builds on Spring Coast and the original v0.19 Basement Circuit codebase. [Open the Workshop](https://jesusislord1979.github.io/rock-n-rolla/).

Choose **Studio → Surf Rock** and try Slow, Mid-Tempo and Fast. The bass and drums change with the tempo. **Auto** varies the tempo with the seed across all 361 game styles and 28 Workshop arrangements. Drag the BPM slider to keep a fixed tempo on Generate.

Finished mixes play through the browser's native media player. The Mixer and section auditions use Web Audio. Use **Feedback** to mark a time and save listening notes locally. Bluetooth hardware and full-catalog listening checks are still open.

See the [genre review](dist/GENRE_AUDIT.md) for the retained IDs, year aliases and instrument labels.

## GitHub Pages

In **Settings → Pages**, use **Deploy from a branch**, select **main** and **/docs**, then save. The static directory includes local SoundFonts, the playback worker, the standalone engine, licenses and the opt-in offline installer. The app resolves assets relative to the project URL.

## Rebuild and verify

Use Node.js 24 and Chromium. Set `CHROME17` to the Chromium executable if it is installed outside `/usr/bin/chromium`.

```sh
cd dist
npm ci
npm run build:pages
npm run test:catalog
npm run test:worker
npm run test:23
npm run test:pages
```

To check the deployed files locally, run `sha256sum -c CHECKSUMS.sha256` from the repository's `docs` folder. Serve that folder over HTTP or HTTPS for playback.

See [the Workshop release notes](dist/RELEASE_NOTES.md) for the release candidate's test coverage and remaining release gates.
