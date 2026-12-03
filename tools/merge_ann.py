#!/usr/bin/env python3
"""Merge seeded cards with reviewed annotations into the engine card DB.
Usage: python3 merge_ann.py SEEDED.json ANN_DIR OUT.json"""
import json, sys, glob, re, collections
cards = json.load(open(sys.argv[1]))
ann = {}
for f in sorted(glob.glob(sys.argv[2] + "/*.txt")):
    for line in open(f):
        line = line.split("#")[0].strip()
        if not line: continue
        p = line.split(); ann[int(p[0])] = (int(p[1]), int(p[2]), p[3:])
missing = [i for i in range(len(cards)) if i not in ann]
assert not missing, f"missing annotations: {missing[:20]}"
out = []
for i, c in enumerate(cards):
    pu, ps, ops = ann[i]
    if "x" in ops: continue
    roles, en, pay = set(c["tags"]["roles"]), set(c["tags"]["enables"]), set(c["tags"]["payoffs"])
    req = set()
    for o in ops:
        if o.startswith("+"): roles.add(o[1:])
        elif o.startswith("-e:"): en.discard(o[3:])
        elif o.startswith("-p:"): pay.discard(o[3:])
        elif o.startswith("-"): roles.discard(o[1:])
        elif o.startswith("e:"): en.add(o[2:])
        elif o.startswith("p:"): pay.add(o[2:])
        elif o.startswith("r:"): req.add(o[2:])
    if ps > pu and not req: req = set(pay)
    if ps > pu and not req: print("WARNING no requirement:", i, c["name"])
    ty = c["type_line"]
    types = ty.split(" — ")[1].split() if " — " in ty.split(" // ")[0] else []
    faces = c.get("faces") or [c]
    out.append({
        "id": c["id"], "name": c["name"], "cost": c.get("mana_cost") or faces[0].get("mana_cost", ""),
        "cmc": c.get("cmc", 0), "colors": sorted(c.get("color_identity") or []), "type": ty,
        "subtypes": types, "rarity": c["rarity"], "set": c["set"], "image": c.get("image"),
        "pt": [c.get("power") or faces[0].get("power"), c.get("toughness") or faces[0].get("toughness")],
        "text": " // ".join(f.get("oracle_text", "") for f in faces),
        "pu": pu, "ps": ps, "roles": sorted(roles), "enables": sorted(en), "payoffs": sorted(pay), "requires": sorted(req),
        "land": "Land" in ty and "Creature" not in ty, "creature": "Creature" in ty.split(" // ")[0],
    })
json.dump(out, open(sys.argv[3], "w"), ensure_ascii=False, separators=(",", ":"))
print(len(out), "cards written;", len(cards) - len(out), "unplayable dropped")
print("mean pu %.2f ps %.2f" % (sum(c["pu"] for c in out) / len(out), sum(c["ps"] for c in out) / len(out)))
print("pu histogram", sorted(collections.Counter(c["pu"] for c in out).items()))
print("synergy cards (ps-pu>=2):", sum(1 for c in out if c["ps"] - c["pu"] >= 2))
print("requires", collections.Counter(r for c in out for r in c["requires"]).most_common())
print("by rarity mean pu", {r: round(sum(c["pu"] for c in out if c["rarity"] == r) / max(1, sum(1 for c in out if c["rarity"] == r)), 2) for r in ["common", "uncommon", "rare", "mythic"]})
