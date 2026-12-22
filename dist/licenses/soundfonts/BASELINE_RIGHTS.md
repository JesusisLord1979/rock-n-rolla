# Basement Circuit SoundFont rights

This review covers the seven SF3 files shipped in the SHA-256-verified v0.19.0 baseline. It distinguishes permission to share a bank in an application or a source archive from permission to distribute recordings made with it.

| Asset | Evidence included in v0.19.0 | Distribution assessment |
| --- | --- | --- |
| `direct.sf3` | `assets/soundfonts/free/direct-README.txt`, version 2022-09-11 | FreePats explicitly dedicates the bank to CC0-1.0. The dedication covers copies in applications and source archives. |
| `clean.sf3` | `assets/soundfonts/free/clean-README.txt`, version 2026-08-07 | FreePats explicitly dedicates the processed guitar bank to CC0-1.0. Both uses are covered. |
| `jazz.sf3` | `assets/soundfonts/free/jazz-README.txt`, version 2026-08-07 | FreePats explicitly dedicates this processed guitar bank to CC0-1.0. Both uses are covered. |
| `tenor.sf3` | `assets/soundfonts/free/tenor-readme.txt`, version 2020-07-17 | The readme identifies the Versilian CC0 original samples, Roberto's edits and the CC0 dedication of the resulting bank. Both uses are covered. |
| `clarinet.sf3` | `assets/soundfonts/free/clarinet-readme.txt`, version 2019-08-18 | The readme credits performer Kaili Dence, engineer Tyler Dence and editor Roberto and explicitly dedicates the sound bank to CC0-1.0. Both uses are covered. |
| `GeneralUser-GS.sf3` | `licenses/GeneralUser-GS-LICENSE.txt`, GeneralUser GS 2.0.3, license 2.0 | The author expressly invites use and modification in software projects and hosting a local bank copy. The same license documents uncertainty about some original samples, including for commercial software. This supports bundling the complete baseline bank with its notice but leaves individual sample provenance unresolved. |
| `Workshop.sf3` | The bank's INFO comment, `tests/make_bank.py`, `START_HERE.md` and the package-level ISC declaration | The bank identifies its samples as original Rock N Rolla synthesis, and the included generator creates those sounds without recorded inputs. The package declares ISC. The baseline has no separate bank-specific grant or complete project ISC notice identifying the rightsholder. Explicit confirmation from the project owner would resolve standalone instrument redistribution under the plan's per-asset documentation standard. |

The complete CC0 legal code is included in `assets/soundfonts/free/direct-LICENSE.txt`, with identical copies alongside clean and jazz. Preserve the recording and adaptation notices when packaging the files. GeneralUser's terms are separate from CC0. The SpessaSynth software license applies to the rendering code.
