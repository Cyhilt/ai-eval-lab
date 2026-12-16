"""Offline acceptance tests for data, metrics and bundled assets."""
import csv
import json
import sqlite3
import sys
import unittest
from pathlib import Path

import numpy as np

ROOT = Path(__file__).parent
for folder in ["audio-validation", "frame-audit", "search-review"]:
    sys.path.insert(0, str(ROOT / folder))

import audit
import evaluate
import experiment


def records(name):
    with (ROOT / name).open(encoding="utf-8-sig", newline="") as fp:
        return list(csv.DictReader(fp))


class FrameTests(unittest.TestCase):
    def test_reports(self):
        data = records("frame-audit/results.csv")
        self.assertEqual(len(data), 18)
        self.assertEqual(sum(row["首尾"] == "图案缺失" for row in data), 1)
        for row in data:
            self.assertEqual(row["4 fps"], row["图案预设"])
            self.assertTrue((ROOT / "frame-audit/clips" / (row["样本"]+".mp4")).exists())

    def test_occlusion(self):
        self.assertEqual(evaluate.judge("SOS", [0, 1]), "待复核")
        self.assertEqual(evaluate.judge("SOS", [0, 1, 2]), "正常")
        self.assertEqual(evaluate.judge("SOM", [0, 2]), "图案缺失")

    def test_phase(self):
        self.assertEqual(evaluate.phase_sweep(2, 4), (39, 99))
        self.assertEqual(evaluate.phase_sweep(2, 10), (99, 99))
        with self.assertRaises(ValueError):
            evaluate.phase_sweep(0, 1)


class SearchTests(unittest.TestCase):
    def setUp(self):
        self.rows = json.loads((ROOT / "search-review/cases.json").read_text(encoding="utf8"))

    def test_counts(self):
        self.assertEqual(audit.summarize(self.rows)[-1], ("全部",6,2,3,4,3,.75,.6667))

    def test_unresolved(self):
        pending = [r for r in self.rows if r[6] == "待核验"]
        self.assertEqual(audit.summarize(pending)[-1][-2:], (None,None))

    def test_duplicate(self):
        with self.assertRaises(sqlite3.IntegrityError):
            audit.summarize(self.rows + self.rows[:1])


class AudioTests(unittest.TestCase):
    def test_split(self):
        src = np.repeat(np.arange(12), 36)
        rep = np.tile(np.arange(12), 36)
        for k in range(12):
            seen, new, test = experiment.split(src, rep, k)
            self.assertEqual([int(mask.sum()) for mask in (seen,new,test)], [264,264,12])
            self.assertFalse((seen & test).any() or (new & test).any())
            self.assertNotIn(k, src[new])
            self.assertIn(k, src[seen])

    def test_paired_scores(self):
        rows = records("audio-validation/predictions.csv")
        def by_method(method):
            return {(r["source"],r["repeat"],r["truth"]):r["prediction"]
                    for r in rows if r["split"]==method}
        a,b = by_method("seen"),by_method("new")
        self.assertEqual(a.keys(),b.keys())
        self.assertEqual(len(a),144)
        self.assertEqual([sum(r[2]==v for r,v in d.items()) for d in (a,b)], [141,107])


if __name__=="__main__":
    unittest.main()
