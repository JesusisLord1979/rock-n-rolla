"""Repack Steven Atkinson's MIT v0.4.0 Deluxe Reverb weights for the NAM JSON reader."""
from pathlib import Path
from hashlib import sha256
from io import BytesIO
import json
import numpy as np
import sys

folder = Path(sys.argv[1])


def source(name, checksum):
    data = (folder / name).read_bytes()
    if sha256(data).hexdigest() != checksum:
        raise ValueError(f"Unexpected upstream file {name}")
    return data


model = json.loads(source("config.json", "263ae163444e3bb7595e6052309d0639c149cfce024bc520e3ecbe5001339a7c"))
weights = np.load(BytesIO(source("weights.npy", "df0155458186f87c1db51d80d96e0afb0124abd3e67bca7cf45637a604841983")), allow_pickle=False)
if weights.shape != (12073,) or not np.isfinite(weights).all():
    raise ValueError("Expected mono 3x24 model")
# The original v0.4.0 files omit a rate. Use 48 kHz for playback. Float32 round-trips with nine digits.
model.update(version="0.5.4", sample_rate=48000, metadata={
    "name": "Deluxe Reverb (vibrato)", "modeled_by": "Steven Atkinson",
    "license": "MIT", "source": "sdatkinson/NeuralAmpModelerPlugin 698c4e2f8ebb20da65229d3ebdcbd54efb4e6561 Models/deluxe_reverb_vibrato"
}, weights=[float(format(x, ".9g")) for x in weights])
if not np.array_equal(np.asarray(model["weights"], dtype=np.float32), weights):
    raise ValueError("Precision loss")
target = Path(__file__).resolve().parents[1] / "assets" / "nam" / "deluxe.nam"
target.write_text(json.dumps(model, separators=(",", ":")) + "\n")
