# Lead amp and speaker cabinet

## Supplied DSP

Glass combo, Copper drive and Iron stack are original, analytically parameterized two-cell LSTMs. Their circuits emphasize different amounts of asymmetric clipping, feedback and low-frequency contour. Two original speaker responses use resonant filters and delayed baffle reflections. These are designed sounds. No third-party hardware captures, recordings, IRs or weights ship here.

The original Workshop files `src/project/amp.ts`, `src/project/amp_rack.js`, `scripts/lead_lstm.wat`, `assets/nam/lead-lstm.wasm`, `lstm.js`, `lead-worklet.js` and `bounce.js` use WORKSHOP-MIT.txt. The mono inference kernel runs at the model rate. It accepts one hidden layer, 1–32 cells, one input and one output, with the standard NAM IFGO layout. The render worker accepts the Workshop's 22.05 and 44.1 kHz stems and 48 kHz host audio. Its resampler converts to the model rate and back. Live AudioWorklet hosts must create a context at the model rate. No cross-origin isolation or shared memory is required.

Build from the Workshop source directory with WABT 1.0.37. The compiler is only needed to edit the kernel.

```sh
npx --package=wabt@1.0.37 wat2wasm scripts/lead_lstm.wat -o assets/nam/lead-lstm.wasm
node --test tests/unit/lead_lstm.test.mjs
node tests/amp_browser.mjs
```

The compiled module SHA-256 is `6b93137c14757d283f3839843fc3d2dca90a288f9b94c0a31407838b7f5d230a`.

## Optional A2 and WaveNet compatibility

Only the JavaScript adapter is bundled for this option. Its upstream is [TONE3000 neural-amp-modeler-wasm](https://github.com/tone-3000/nam-wasm), MIT, from [npm 4.1.0](https://registry.npmjs.org/neural-amp-modeler-wasm/-/neural-amp-modeler-wasm-4.1.0.tgz), archive SHA-256 `2582ef2f89f372a5c36d5ce2c5e241be25a8320b68f416837e7482066009fae9`. `assets/nam/index.js` is the upstream distribution entry point. Its worklet was split into `engine.js` (Emscripten loader) and `nam-worklet.js` (AudioWorklet) at the module boundary for reuse in the bounce worker. See TONE3000-MIT.txt.

For an additional runtime, users can select `package/dist/nam-engine.wasm` from that archive under **Lead amp → Enable A2, WaveNet and multilayer models**. Only an exact SHA-256 match to `1b287eda16341998b39c17c060080c7d4c4a9cbdcbbab5c767b61581e5e626d1` is accepted. The optional binary is kept in memory for the session. Project files cannot supply an executable. Imported model weights are retained in saved projects. Only import captures whose terms permit the intended use.

That optional binary includes [NeuralAmpModelerCore](https://github.com/sdatkinson/NeuralAmpModelerCore/tree/v0.6.1) (MIT), the [A2 engine](https://github.com/tone-3000/nam-a2-engine) (MIT), nlohmann/json (MIT) and [Eigen](https://gitlab.com/libeigen/eigen/-/tree/bc3b39870ecb690a623a3f49149a358b95c5781d) headers (MPL-2.0). Review those terms before redistributing any external binary. The optional engine and all third-party model files are excluded from this distribution. The Workshop does not download them.

For authorized local compatibility tests, set NAM_RUNTIME and NAM_TEST_FILE to the verified binary and a small mono A2 capture before running the browser test. Built-in tests require neither file.
