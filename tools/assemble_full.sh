#!/bin/sh
# Assemble data/cards.json from the full-pool annotations + multicolor lands + human overrides,
# then apply data rules and Alex's examples (tools/apply_rules.py) and check the examples (tools/check_examples.mjs).
# Run from the repo root once every index in data/pool-full/new_seeded.json has an annotation line.
set -e
python3 tools/merge_ann.py data/pool-full/new_seeded.json "data/pool-full/annotations/b*.txt" /tmp/full_new.json | grep -v '^WARNING' || true
python3 - <<'PY'
import json, glob
new = json.load(open("/tmp/full_new.json"))
lands = json.load(open("data/pool-full/lands.json"))
# Cards Alex scored by hand were held out of the agent pass; their card records live here.
new += json.load(open("data/overrides/override_cards.json"))
for c in lands: c["src"] = "auto-land"
out, names = [], set()
for c in new + lands:
    if c["name"] in names: continue
    names.add(c["name"]); out.append(c)
by = {c["name"]: c for c in out}; applied = 0
for f in sorted(glob.glob("data/overrides/*.txt")):
    for raw in open(f):
        line = raw.split("#")[0].strip()
        if not line: continue
        name, scores, needs = [x.strip() for x in line.split("|")]
        if name not in by: print("OVERRIDE: no card named", name); continue
        c = by[name]; c["pu"], c["ps"] = map(int, scores.split()); c["needs"] = needs.split()
        c["reviewed"] = f.split("/")[-1]; applied += 1
print(applied, "human overrides;", len(new), "annotated +", len(lands), "lands =", len(out))
json.dump(out, open("/tmp/full_all.json", "w"), ensure_ascii=False, separators=(",", ":"))
PY
python3 tools/apply_rules.py /tmp/full_all.json /tmp/full_ruled.json
cd tools && python3 add_facts.py /tmp/full_ruled.json ../data/cards.json && cd ..
node tools/check_examples.mjs
