#!/usr/bin/env python3
"""What each cull category would remove, with samples chosen to expose mistakes.
Usage: python3 tools/cull_report.py [OUT.md]
For every category not yet approved: the count, the five highest-scored cards it would remove (the likeliest mistakes),
and five at random. Approved categories and single cards are listed with their current counts."""
import json, os, random, sys
sys.path.insert(0, os.path.dirname(__file__))
import cull_rules as R
cards = json.load(open(os.path.join(R.ROOT, "data", "cards.json")))
keep = {p[0] for p in R.read_list("keep.txt")}
approved = {p[0]: p for p in R.read_list("approved.txt")}
rnd = random.Random(11)
show = lambda c: f"  - {c['name']} ({c['pu']}{'→' + str(c['ps']) if c['ps'] > c['pu'] else ''}) {c.get('cost', '')} {c['type']}: {(c.get('text') or '(no text)').replace(chr(10), ' / ')[:170]}"
L = ["# Cull report", "", f"{len(cards)} cards in the pool now. Categories only suggest. Alex reviews each batch as a spreadsheet (tools/cull_batch.py); nothing is culled automatically.", ""]
total = 0
for cid, (title, fn, score_based) in R.CATEGORIES.items():
    hits = [c for c in cards if fn(c) and not R.protected(c, keep)]
    state = "rests on scores" if score_based else "does not depend on scores"
    L += [f"## `{cid}`: {len(hits)} cards [{state}]", "", title + ".", ""]
    if not hits: L.append(""); continue
    total += len(hits)
    L += ["Highest-scored cards it would remove:"] + [show(c) for c in sorted(hits, key=lambda c: (-c["ps"], -c["pu"], c["name"]))[:5]]
    L += ["Five at random:"] + [show(c) for c in rnd.sample(hits, min(5, len(hits)))] + [""]
singles = R.read_list("cards.txt")
L += [f"## Single cards approved for removal: {len(singles)}", ""] + [f"- {p[0]}" + (f" ({p[1]})" if len(p) > 1 else "") for p in singles]
out = sys.argv[1] if len(sys.argv) > 1 else None
text = "\n".join(L) + "\n"
if out: open(out, "w", encoding="utf-8").write(text)
else: print(text)
print(f"{total} cards suggested by active categories", file=sys.stderr)
