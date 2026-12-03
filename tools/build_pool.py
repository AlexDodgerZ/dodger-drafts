#!/usr/bin/env python3
"""Build an all-eras card pool for annotation.
Usage: python3 build_pool.py OUT_DIR [--seed 7] [--exclude data/cards.json]

Writes OUT_DIR/new_raw.json (cards to annotate, shuffled so every batch mixes eras)
and OUT_DIR/lands.json (multicolor lands, auto-scored, schema v1)."""
import json, random, sys, os, argparse, collections, urllib.request
from scryfall_bulk import fetch, slim, SKIP_LAYOUTS, UA

ERAS = [("1993-2002", "1900", "2003", 450), ("2003-2008", "2003", "2009", 450), ("2009-2014", "2009", "2015", 450),
        ("2015-2020", "2015", "2021", 480), ("2021-2024", "2021", "2025", 470)]
LANDS_PER_ERA = 24
SHARE = {"common": 0.48, "uncommon": 0.32, "rare": 0.15, "mythic": 0.05}
GROUP_W = {"W": 1, "U": 1, "B": 1, "R": 1, "G": 1, "M": 0.7, "C": 0.25, "L": 0.25}
EXTRA_SETS = {"mh1", "mh2", "mh3"}

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--seed", type=int, default=7)
ap.add_argument("--exclude", default=os.path.join(os.path.dirname(__file__), "..", "data", "cards.json"))
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
rng = random.Random(a.seed)
have = {c["id"] for c in json.load(open(a.exclude))}
sets = json.loads(urllib.request.urlopen(urllib.request.Request("https://api.scryfall.com/sets", headers=UA), timeout=60).read())["data"]
keep = {s["code"] for s in sets if not s.get("digital") and (s["set_type"] in ("expansion", "core") or s["code"] in EXTRA_SETS)}
prints, _ = fetch("default_cards")
first = {}
for c in prints:
    if c.get("set") not in keep or c.get("lang") != "en" or c.get("reprint") or c.get("promo") or c.get("variation"): continue
    if c.get("layout") in SKIP_LAYOUTS or "Basic" in c.get("type_line", ""): continue
    o = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    if not o or o in have: continue
    if o not in first or c["released_at"] < first[o]["released_at"]: first[o] = c

def group(c):
    ci = c.get("color_identity") or []
    if "Land" in c.get("type_line", "").split(" // ")[0]: return "L" if len(ci) < 2 else "LM"
    return ci[0] if len(ci) == 1 else ("M" if ci else "C")

picked, lands = [], []
for name, lo, hi, n in ERAS:
    era_cards = [c for c in first.values() if lo <= c["released_at"] < hi]
    share = dict(SHARE)
    if not any(c["rarity"] == "mythic" for c in era_cards): share["rare"] += share.pop("mythic")
    for r, s in share.items():
        want = round(n * s)
        lists = {g: [c for c in era_cards if c["rarity"] == r and group(c) == g] for g in GROUP_W}
        for g in lists: rng.shuffle(lists[g])
        got = 0
        while got < want:
            gs = [g for g in lists if lists[g]]
            if not gs: break
            g = rng.choices(gs, [GROUP_W[x] for x in gs])[0]
            c = lists[g].pop(); c["_era"] = name; picked.append(c); got += 1
    ml = [c for c in era_cards if group(c) == "LM"]
    for c in rng.sample(ml, min(LANDS_PER_ERA, len(ml))): c["_era"] = name; lands.append(c)

rng.shuffle(picked)
new = [slim(c) | {"id": c["oracle_id"] or c["card_faces"][0]["oracle_id"], "era": c["_era"]} for c in picked]
json.dump(new, open(os.path.join(a.out, "new_raw.json"), "w"), ensure_ascii=False, indent=0)

def land_record(c):
    t = c.get("oracle_text") or " // ".join(f.get("oracle_text", "") for f in c.get("card_faces") or [])
    ci = sorted(c["color_identity"])
    tapped = "enters tapped" in t or "enters the battlefield tapped" in t
    pu = 4 if len(ci) >= 3 or not tapped else 3
    ty = c["type_line"]
    img = (c.get("image_uris") or {}).get("normal") or ((c.get("card_faces") or [{}])[0].get("image_uris") or {}).get("normal")
    return {"id": c["oracle_id"], "name": c["name"], "cost": "", "cmc": 0, "colors": ci, "type": ty,
            "subtypes": ty.split(" — ")[1].split(" // ")[0].split() if " — " in ty.split(" // ")[0] else [],
            "rarity": c["rarity"], "set": c["set"], "image": img, "pt": [None, None], "text": t,
            "keywords": c.get("keywords", []), "land": True, "creature": False,
            "pu": pu, "ps": pu, "roles": [], "is": [], "needs": [], "tagv": 1, "era": c["_era"], "note": "auto: multicolor land"}
json.dump([land_record(c) for c in lands], open(os.path.join(a.out, "lands.json"), "w"), ensure_ascii=False, separators=(",", ":"))

print(len(first), "candidate cards;", len(new), "picked to annotate;", len(lands), "multicolor lands")
print("by era:", dict(collections.Counter(c["era"] for c in new)))
print("by rarity:", dict(collections.Counter(c["rarity"] for c in new)))
print("by color group:", dict(collections.Counter(group(c) for c in picked)))
