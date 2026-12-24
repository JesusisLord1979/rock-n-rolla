"""Build the three measured responses from the two credited, pinned source files.

Usage: python3 scripts/build_captures.py DIRECTORY_WITH_INPUTS
See licenses/captures/README.md for sources and tool versions.
"""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import subprocess
import sys
import zipfile

import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "assets" / "captures"
SOURCES = Path(sys.argv[1])
RATE = 44100
manifest = {}


def pinned(name, checksum):
    data = (SOURCES / name).read_bytes()
    if sha256(data).hexdigest() != checksum:
        raise ValueError("Expected pinned upstream bytes in " + name)
    return data


def pack(filename, name, response, frames, fade, author, source, input_digest):
    """Keep onset, fade cropped tail, calibrate pink-weighted passband energy."""
    taps = response[:frames].astype(np.float64)
    if len(taps) != frames or not np.isfinite(taps).all():
        raise ValueError("Invalid impulse response")
    taps[-fade:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fade)))[:, None]
    bins = np.fft.rfftfreq(131072, d=1 / RATE)
    select = (bins >= 95) & (bins <= 5000)
    power = np.abs(np.fft.rfft(taps, n=131072, axis=0)[select]) ** 2
    taps /= np.sqrt(np.average(power.mean(axis=1), weights=1 / bins[select]))
    if np.abs(taps).max() >= 1:
        raise ValueError("Clipped impulse")
    path = DEST / filename
    wavfile.write(path, RATE, np.rint(taps * 32767).astype(np.int16))
    manifest[filename] = dict(
        name=name, gainDb=0, sha256=sha256(path.read_bytes()).hexdigest(),
        sampleRate=RATE, channels=taps.shape[1], frames=frames,
        author=author, source=source, inputSha256=input_digest,
        license="CC-BY-4.0", notice="licenses/captures/README.md"
    )


archive = pinned("AK-SPKRS.zip", "d27f1a52f5dd04f5eebc2e46488f36d7ec59a0f34f7b5a95fd820ab41919e628")
with zipfile.ZipFile(BytesIO(archive)) as z:
    for origin in ("Us", "Uk"):
        member = f"Vintage{origin}/AK-SPKRS_Vin{origin}_002.wav"
        raw = z.read(member)
        rate, array = wavfile.read(BytesIO(raw))
        if rate != RATE or not np.array_equal(array[:, 0], array[:, 1]):
            raise ValueError("Expected dual mono 44.1 kHz cabinets")
        pack(f"vintage-{origin.lower()}.wav", f"Vintage {origin.upper()}", array[:, :1],
             2048, 256, "Kristoffer Ekstrand (Adventure Kid)",
             "https://www.adventurekid.se/wp-content/uploads/AK-SPKRS.zip#" + member,
             sha256(raw).hexdigest())

encoded = pinned("akg.mp3", "c95728e3401f336d4c31bbab89b17b52fc74489ea3b1ba520b564aec4a2d25ef")
pcm = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(SOURCES / "akg.mp3"),
                               "-ar", "48000", "-ac", "2", "-f", "f32le", "-"])
stereo = np.frombuffer(pcm, dtype="<f4").reshape(-1, 2).astype(np.float64)
pack("spring-akg.wav", "AKG R 20E spring", resample_poly(stereo, 147, 160, axis=0),
     110250, 22050, "yks", "https://freesound.org/people/yks/sounds/786481/",
     sha256(encoded).hexdigest())
(DEST / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
