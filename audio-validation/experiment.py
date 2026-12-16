"""Compare two validation protocols on precisely the same test examples."""
import csv
import json
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent
SR = 16000
SEED = 42
LABELS = ["背景", "注水", "近满"]
N = 12


def synthesize(rng, pitch, resonance, level):
    """A toy acoustic domain shift, not a physical fluid simulator."""
    t = np.arange(SR) / SR
    white = rng.normal(size=t.size)
    ambient = 0.12 * np.convolve(white, np.ones(6) / 6, mode="same")
    if level == 0:
        return ambient + 0.025 * np.sin(2 * np.pi * resonance * t)
    # One stationary resonance and one fill-dependent resonance per source.
    center = pitch * (1.0 if level == 1 else 1.36) * rng.normal(1, 0.032)
    envelope = 0.6 + 0.25 * np.sin(2 * np.pi * rng.uniform(2, 6) * t)
    freq = np.fft.rfftfreq(len(t), 1 / SR)
    band = np.exp(-0.5 * ((freq - center) / 48) ** 2)
    band += 0.82 * np.exp(-0.5 * ((freq - resonance) / 36) ** 2)
    signal = np.fft.irfft(np.fft.rfft(white) * band)
    return ambient + signal * envelope * rng.uniform(1.45, 2.1)


def features(x):
    power = abs(np.fft.rfft(x * np.hanning(x.size))) ** 2
    bands = power[100:4100].reshape(40, 100).sum(axis=1)
    return np.sqrt(bands / bands.sum())


def dataset():
    rng = np.random.default_rng(SEED)
    rows = []
    for source in range(N):
        pitch = rng.uniform(520, 1380)
        resonance = rng.uniform(2100, 3600)
        for label in range(3):
            for repeat in range(12):
                x = synthesize(rng, pitch, resonance, label)
                if source == 0 and repeat == 0:
                    with wave.open(str(ROOT / f"sample-{label}.wav"), "wb") as wav:
                        wav.setparams((1, 2, SR, 0, "NONE", "none"))
                        wav.writeframes((x.clip(-1, 1) * 24000).astype("<i2").tobytes())
                rows.append((source, label, repeat, features(x)))
    return rows


def split(source, repeats, fold):
    test = (source == fold) & (repeats >= 8)
    # Same 264 training examples by count and class. Substitute one donor group.
    seen = (source != (fold + 1) % N) & (repeats < 8)
    new = (source != fold) & (repeats < 8)
    return seen, new, test


def run():
    rows = dataset()
    src, y, repeat = np.array([r[:3] for r in rows]).T
    x = np.stack([r[3] for r in rows])
    distances = ((x[:, None, :] - x[None, :, :]) ** 2).sum(axis=2)
    output = []
    for fold in range(N):
        seen, new, test = split(src, repeat, fold)
        for method, train in [("seen", seen), ("new", new)]:
            for idx in np.flatnonzero(test):
                neighbors = np.argsort(distances[idx, train])[:5]
                votes = np.bincount(y[train][neighbors], minlength=3)
                output.append([fold + 1, int(repeat[idx]), int(y[idx]), method,
                               int(votes.argmax()), int(votes[2])])
    with (ROOT / "predictions.csv").open("w", newline="") as fp:
        writer = csv.writer(fp)
        writer.writerow(["source", "repeat", "truth", "split", "prediction", "near_votes"])
        writer.writerows(output)
    (ROOT / "predictions.js").write_text("const predictions = " + json.dumps(output) + ";\n")
    for method in ["seen", "new"]:
        group = [r for r in output if r[3] == method]
        print(method, len(group), "correct", sum(r[2] == r[4] for r in group),
              "near hits", sum(r[2] == r[4] == 2 for r in group))


if __name__ == "__main__":
    run()
