"""Independent SQL audit. Only standard-library Python is required."""
import csv
import json
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def summarize(rows):
    with sqlite3.connect(":memory:") as db:
        db.execute("""CREATE TABLE review (
            id TEXT PRIMARY KEY, category TEXT NOT NULL,
            initial TEXT NOT NULL CHECK(initial IN ('问题','正常')),
            gold TEXT NOT NULL CHECK(gold IN ('问题','正常','待核验')))""")
        db.executemany("INSERT INTO review VALUES (?,?,?,?)",
                       ((r[0], r[1], r[5], r[6]) for r in rows))
        return db.execute((ROOT / "metrics.sql").read_text(encoding="utf8")).fetchall()


if __name__ == "__main__":
    rows = json.loads((ROOT / "cases.json").read_text(encoding="utf8"))
    out = summarize(rows)
    print(*out, sep="\n")
    with (ROOT / "summary.csv").open("w", newline="", encoding="utf-8-sig") as fp:
        writer = csv.writer(fp)
        writer.writerow(["类别","命中","误判","漏判","放行","待核验","精确率","召回率"])
        writer.writerows(out)
    (ROOT / "cases.js").write_text("const cases = " + json.dumps(
        [r[:7]+[r[8]] for r in rows], ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
