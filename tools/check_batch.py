#!/usr/bin/env python3
"""Check one annotation file before handing it in.
Usage: python3 tools/check_batch.py ANN.txt SEEDED.json START END
Checks: every index START..END-1 present once, scores 1-10, ps >= pu, a needs tag when ps > pu,
known ops, tags in data/tags-v1.json (proposals with ?: are fine; a ?: tag that is already in the master list counts as a need)."""
import json, sys, os, re
ann_path, seeded_path, start, end = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
vocab = json.load(open(os.path.join(os.path.dirname(__file__), "..", "data", "tags-v1.json")))
IS, ROLES, NEEDS = set(vocab["is"]), set(vocab["roles"]) | {"cheap-creature"}, set(vocab["needs"])
cards = json.load(open(seeded_path))
seen, problems = {}, []
for n, raw in enumerate(open(ann_path), 1):
    line = raw.split("#")[0].strip()
    if not line: continue
    p = line.split()
    try: i, pu, ps = int(p[0]), int(p[1]), int(p[2])
    except (ValueError, IndexError): problems.append(f"line {n}: can't parse '{line}'"); continue
    if i in seen: problems.append(f"index {i} appears twice (lines {seen[i]} and {n})")
    seen[i] = n
    if not (start <= i < end): problems.append(f"line {n}: index {i} outside {start}-{end - 1}"); continue
    if not (1 <= pu <= 10 and 1 <= ps <= 10): problems.append(f"{i}: scores must be 1-10")
    if ps < pu: problems.append(f"{i}: supported {ps} below unsupported {pu}")
    needs = set(cards[i]["tags"]["payoffs"])
    for o in p[3:]:
        if o in ("x", "!low"): continue
        m = re.match(r"^(-e:|-p:|\+|-|e:|p:|r:|\?:)(.+)$", o)
        if not m: problems.append(f"{i}: unknown op '{o}'"); continue
        kind, t = m.groups()
        if kind in ("+", "-") and t not in ROLES: problems.append(f"{i}: role '{t}' not in tag list (use ?:{t} to propose)")
        if kind == "e:" and t not in IS: problems.append(f"{i}: is-tag '{t}' not in tag list (use ?:{t} to propose)")
        if kind in ("r:", "p:") and not (t in NEEDS or t.startswith(("tribe-", "devotion-", "card:", "has:"))): problems.append(f"{i}: need '{t}' not in tag list (use ?:{t} to propose)")
        if kind in ("r:", "p:", "?:"): needs.add(t)
        if kind == "-p:": needs.discard(t)
    if ps > pu and not needs and "x" not in p[3:]: problems.append(f"{i}: supported > unsupported needs an r: tag")
missing = [i for i in range(start, end) if i not in seen]
if missing: problems.append(f"missing indexes: {missing[:30]}{' ...' if len(missing) > 30 else ''}")
print("\n".join(problems) if problems else f"OK: {len(seen)} cards, indexes {start}-{end - 1}")
sys.exit(1 if problems else 0)
