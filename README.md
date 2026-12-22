# Rock N Rolla Song Workshop

The v0.20 architecture preview builds on v0.19.0 Basement Circuit. Open **Genre blueprints** under **Studio sessions** to search the 361 game genres by name or ID. Studio Sessions 01–89 are available from the session menu.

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

See [the Workshop release notes](dist/RELEASE_NOTES.md) for the preview's test coverage and remaining release gates.
