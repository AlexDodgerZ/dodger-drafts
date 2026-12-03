#!/bin/sh
# Assemble data/cards.json from the test pool + the annotated all-eras pool + its lands.
# Run from the repo root after all data/pool-3k/annotations/b*.txt files are in.
set -e
cd tools
python3 merge_ann.py ../data/pool-3k/new_seeded.json "../data/pool-3k/annotations/b*.txt" /tmp/pool3k_new.json
python3 - <<'PY'
import json
test = json.load(open("../data/test-pool/cards.json"))
for c in test: c.setdefault("era", "2025+"); c.setdefault("src", "test-pool")
new = json.load(open("/tmp/pool3k_new.json"))
lands = json.load(open("../data/pool-3k/lands.json"))
for c in lands: c["src"] = "auto-land"
ids = set(); out = []
for c in test + new + lands:
    if c["id"] in ids: continue
    ids.add(c["id"]); out.append(c)
# Human overrides (data/overrides/*.txt) win over annotator scores.
import glob
by = {c["name"]: c for c in out}
applied = 0
for f in sorted(glob.glob("../data/overrides/*.txt")):
    for raw in open(f):
        line = raw.split("#")[0].strip()
        if not line: continue
        name, scores, needs = [x.strip() for x in line.split("|")]
        if name not in by: print("OVERRIDE: no card named", name); continue
        pu, ps = map(int, scores.split())
        c = by[name]; c["pu"], c["ps"], c["needs"] = pu, ps, needs.split()
        c["reviewed"] = f.split("/")[-1]; applied += 1
print(applied, "human overrides applied")
json.dump(out, open("/tmp/pool3k_all.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(test), "test-pool +", len(new), "new +", len(lands), "lands =", len(out), "cards")
PY
python3 add_facts.py /tmp/pool3k_all.json ../data/cards.json
