"""Reproduce measurements on the MP4 files, plus a separate phase simulation."""
import csv
import json
import subprocess
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent
SCENES = ["静态对照", "背景替换", "镜头推进", "增加道具", "短时遮挡", "光照变化"]
TARGETS = ["相机和杯子保持静止", "背景换成浅绿色", "镜头向前推进",
           "在杯子左侧增加一个苹果", "纸片遮住图案后移开", "灯光逐渐变暗"]
RATES = [0, 1, 2, 4, 5, 10, 20]


def decode(path):
    command = ["ffmpeg", "-v", "error", "-threads", "2", "-i", str(path),
               "-vf", "crop=90:100:266:138", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]
    raw = subprocess.check_output(command)
    if len(raw) != 100 * 100 * 90 * 3:
        raise ValueError(f"Expected 100 frames from {path.name}")
    frames = np.frombuffer(raw, np.uint8).reshape(100, 100, 90, 3).astype(np.int16)
    red, green, blue = frames.transpose(3, 0, 1, 2)
    white = ((red > 151) & (green > 151) & (blue > 151) &
             (abs(red - blue) < 24) & (abs(red - green) < 24))
    paper = (red > 190) & (red - blue > 72) & (green > 135)
    # M = missing, S = visible star, O = occlusion takes precedence.
    return "".join(np.where(paper.sum((1, 2)) > 100, "O",
                            np.where(white.sum((1, 2)) > 450, "S", "M")))


def sample(rate):
    return [0, 99] if rate == 0 else list(range(0, 100, 20 // rate))


def judge(signal, indices):
    selected = "".join(signal[i] for i in indices)
    if "M" in selected:
        return "图案缺失"
    return "待复核" if selected.endswith("O") else "正常"


def phase_sweep(length, rate):
    """Every legal start time equally likely on a five second, 20 fps grid."""
    if not 1 <= length <= 100:
        raise ValueError("duration out of range")
    trials = 101 - length
    hits = sum(any(start <= i < start + length for i in sample(rate))
               for start in range(trials))
    return hits, trials


def run():
    result = []
    for group, letter in enumerate("ABCDEF"):
        for n in range(1, 4):
            key = f"{letter}{n:02d}"
            signal = decode(ROOT / "clips" / f"{key}.mp4")
            truth = "图案缺失" if n == 2 else "待复核" if key == "E03" else "正常"
            result.append(dict(id=key, scene=SCENES[group], task=TARGETS[group],
                               instruction=n != 3, truth=truth, signal=signal,
                               checks={str(r): judge(signal, sample(r)) for r in RATES}))
    (ROOT / "signals.js").write_text("const clips = " + json.dumps(
        result, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    with (ROOT / "results.csv").open("w", encoding="utf-8-sig", newline="") as fp:
        writer = csv.writer(fp)
        writer.writerow(["样本", "场景", "图案预设", "指令预设", "首尾"] +
                        [f"{r} fps" for r in RATES[1:]])
        for row in result:
            writer.writerow([row["id"], row["scene"], row["truth"], row["instruction"],
                             *row["checks"].values()])
    for r in RATES:
        tp = sum(x["truth"] == x["checks"][str(r)] == "图案缺失" for x in result)
        print(r, "detected", tp, " / 6 | 100 ms sweep", phase_sweep(2, r))


if __name__ == "__main__":
    run()
