#!/usr/bin/env python3
"""Pick a stratified subset of new cards from recent expansions.
Usage: python3 build_subset.py OUT.json [N=500] [SEED=1]"""
import json, random, sys, collections
from scryfall_bulk import fetch, slim, SKIP_LAYOUTS
SETS = ["dft","tdm","fin","eoe","spm","tla","ecl","tmt","sos","msh","hob","fra","trk"]
BOOSTER_FLAGGED = {"dft","tdm","fin","eoe","spm","tla","ecl"}
RARITY_SHARE = {"common": 0.48, "uncommon": 0.32, "rare": 0.15, "mythic": 0.05}
out, N, seed = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 500, int(sys.argv[3]) if len(sys.argv) > 3 else 1
rng = random.Random(seed)
prints, _ = fetch("default_cards")
first = {}
for c in prints:
    if c.get("set") not in SETS or c.get("lang") != "en" or c.get("reprint") or c.get("promo") or c.get("variation"): continue
    if not c.get("booster") and c["set"] in BOOSTER_FLAGGED: continue
    if c.get("frame_effects") and ("showcase" in c["frame_effects"] or "extendedart" in c["frame_effects"]): continue
    if c.get("layout") in SKIP_LAYOUTS or "Basic" in c.get("type_line", ""): continue
    o = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    if o and (o not in first or c["released_at"] < first[o]["released_at"]): first[o] = c
def cgroup(c):
    ci = c.get("color_identity") or []
    if "Land" in c.get("type_line", "") and not c.get("colors"): return "L"
    return ci[0] if len(ci) == 1 else ("M" if ci else "C")
buckets = collections.defaultdict(list)
for c in first.values(): buckets[(c["set"], c["rarity"], cgroup(c))].append(c)
pick = []
per_set = N / len(SETS)
for s in SETS:
    for r, share in RARITY_SHARE.items():
        want = round(per_set * share)
        lists = {g: rng.sample(buckets[(s, r, g)], len(buckets[(s, r, g)])) for g in "WUBRGMCL"}
        W = {"W": 1, "U": 1, "B": 1, "R": 1, "G": 1, "M": 0.7, "C": 0.25, "L": 0.25}
        pool = []
        while len(pool) < want:
            gs = [g for g in lists if lists[g]]
            if not gs: break
            g = rng.choices(gs, [W[x] for x in gs])[0]
            pool.append(lists[g].pop())
        pick += pool
chosen = {c["oracle_id"] for c in pick}
rest = [c for c in first.values() if c["oracle_id"] not in chosen and c["rarity"] == "common"]
pick += rng.sample(rest, max(0, N - len(pick)))
pick = pick[:N]
data = [slim(c) | {"id": c["oracle_id"]} for c in pick]
json.dump(data, open(out, "w"), ensure_ascii=False, indent=0)
print(len(first), "new booster cards in window ->", len(data), "picked")
print(collections.Counter(c["rarity"] for c in data)); print(collections.Counter(cgroup(c) for c in pick)); print(collections.Counter(c["set"] for c in data))
