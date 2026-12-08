#!/usr/bin/env python3
"""Build the full card pool for annotation: every playable paper card on Scryfall.
Usage: python3 build_full_pool.py OUT_DIR [--seed 11] [--skip data/overrides]

Writes OUT_DIR/new_raw.json (cards to annotate, shuffled so batches mix eras and colors),
OUT_DIR/lands.json (multicolor lands, auto-scored, schema v1), and prints counts.
Cards named in override files are left out of annotation (human scores win anyway)."""
import json, random, os, glob, argparse, collections
from scryfall_bulk import fetch, slim, SKIP_LAYOUTS, SKIP_SET_TYPES

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--seed", type=int, default=11)
ap.add_argument("--skip", default=os.path.join(os.path.dirname(__file__), "..", "data", "overrides"))
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
rng = random.Random(a.seed)

skip_names = set()
for f in glob.glob(os.path.join(a.skip, "*.txt")):
    for raw in open(f):
        line = raw.split("#")[0].strip()
        if line: skip_names.add(line.split("|")[0].strip())

# First printing date per card, for era reporting.
prints, _ = fetch("default_cards")
first = {}
# Scryfall's one-per-card file sometimes shows an online-only or collector printing of a card that also exists in ordinary
# paper sets (about 1,050 old cards: Black Lotus, Capsize, the dual lands). Those were dropped by the checks below until
# 8 Dec 2026. Keep the best ordinary paper printing of every card and use it when the shown one fails the checks.
RANK = {"expansion": 5, "core": 5, "masters": 4, "draft_innovation": 4, "commander": 3, "starter": 3, "duel_deck": 3, "from_the_vault": 2, "box": 1, "promo": 0}
paper = {}
for p in prints:
    o = p.get("oracle_id") or (p.get("card_faces") or [{}])[0].get("oracle_id")
    if o and p.get("released_at") and (o not in first or p["released_at"] < first[o]): first[o] = p["released_at"]
    if not o or p.get("layout") in SKIP_LAYOUTS or p.get("set_type") in SKIP_SET_TYPES or p.get("set_type") == "funny": continue
    if "paper" not in (p.get("games") or []) or p.get("lang") != "en" or p.get("oversized"): continue
    k = (RANK.get(p.get("set_type"), 2), p.get("border_color") == "black", not p.get("full_art"), p["released_at"])
    if o not in paper or k > paper[o][0]: paper[o] = (k, p)
del prints

oracle, updated = fetch("oracle_cards")
def era(d):
    return "1993-2002" if d < "2003" else "2003-2008" if d < "2009" else "2009-2014" if d < "2015" else "2015-2020" if d < "2021" else "2021-2024" if d < "2025" else "2025+"
cards, lands = [], []
for c in oracle:
    o0 = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    if (c.get("set_type") in SKIP_SET_TYPES or "paper" not in (c.get("games") or [])) and o0 in paper: c = paper[o0][1]
    if c.get("layout") in SKIP_LAYOUTS or c.get("set_type") in SKIP_SET_TYPES or c.get("set_type") == "funny": continue
    if "paper" not in (c.get("games") or []): continue
    ty = c.get("type_line", "")
    if "Basic" in ty and "Land" in ty: continue
    o = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    if not o: continue
    e = era(first.get(o, c.get("released_at", "2026")))
    if "Land" in ty.split(" // ")[0] and len(c.get("color_identity") or []) >= 2:
        lands.append((c, o, e)); continue
    if c["name"] in skip_names: continue
    cards.append(slim(c) | {"id": o, "era": e})

rng.shuffle(cards)
json.dump(cards, open(os.path.join(a.out, "new_raw.json"), "w"), ensure_ascii=False, indent=0)

def land_record(c, o, e):
    t = c.get("oracle_text") or " // ".join(f.get("oracle_text", "") for f in c.get("card_faces") or [])
    ci = sorted(c["color_identity"])
    tapped = "enters tapped" in t or "enters the battlefield tapped" in t
    pu = 4 if len(ci) >= 3 or not tapped else 3
    ty = c["type_line"]
    img = (c.get("image_uris") or {}).get("normal") or ((c.get("card_faces") or [{}])[0].get("image_uris") or {}).get("normal")
    return {"id": o, "name": c["name"], "cost": "", "cmc": 0, "colors": ci, "type": ty,
            "subtypes": ty.split(" — ")[1].split(" // ")[0].split() if " — " in ty.split(" // ")[0] else [],
            "rarity": c["rarity"], "set": c["set"], "image": img, "pt": [None, None], "text": t,
            "keywords": c.get("keywords", []), "land": True, "creature": False,
            "pu": pu, "ps": pu, "roles": [], "is": [], "needs": [], "tagv": 1, "era": e, "note": "auto: multicolor land", "src": "auto-land"}
json.dump([land_record(*x) for x in lands], open(os.path.join(a.out, "lands.json"), "w"), ensure_ascii=False, separators=(",", ":"))

print(f"oracle bulk {updated}: {len(cards)} cards to annotate, {len(lands)} multicolor lands auto-scored, {len(skip_names)} skipped (human overrides)")
print("by era:", dict(sorted(collections.Counter(c["era"] for c in cards).items())))
print("by rarity:", dict(collections.Counter(c["rarity"] for c in cards)))
print("batches of 100:", (len(cards) + 99) // 100)
