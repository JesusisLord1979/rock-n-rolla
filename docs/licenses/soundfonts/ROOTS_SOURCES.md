# Wave 1 roots SoundFont audit

The checked v0.19.0 GeneralUser GS bank exposes Banjo at 0/0/105, Mandolin at 16/0/25, and Acoustic Bass at 0/0/32 (MSB/LSB/program). Its two Slap Bass presets at 0/0/36 and 0/0/37 are GM electric bass voices. The original seven-bank inventory has no named dobro or upright slap articulation. A preset named Banjo alone does not document a five-string instrument. A new roots bank requires source samples and permission to redistribute the recorded material as an instrument.

| Target | Source checked | Evidence still needed |
| --- | --- | --- |
| Five-string banjo | [Flame Studios Kay 5 String Banjo](https://github.com/sfzinstruments/FlameStudios.Kay5StringBanjo) | The repository inventory labels the license `NOASSERTION`. Verify the sample terms before including this instrument. |
| Mandolin | [Terkelsen Mandolin](https://github.com/sfzinstruments/Terkelsen.Mandolin) | The repository inventory has no license classification. Look for the original recording notice and scope. |
| Dobro | [Versilian Community Sample Library](https://github.com/sgossner/VCSL/tree/c1ea7bcc3c7309650ab0da9d15c9cd1fbc4a4c7e) | The upstream tree contains a strumstick and folk harp. It has no dobro, banjo, or mandolin recording. A resonator guitar source is still required. |
| Upright slap bass | [Karoryfer Meatbass](https://github.com/sfzinstruments/karoryfer.meatbass) | The repository inventory identifies CC0-1.0. Check the original dedication, individual sample paths and the recorded slap articulation before packaging. |

SFZ Instruments also lists [Ganjo](https://github.com/sfzinstruments/ganjo) as CC0-1.0. The source description identifies it as a guitar banjo. The requested five-string drone-string playing vocabulary needs separate recording evidence. No third-party recording from the candidates above is included in this release.
