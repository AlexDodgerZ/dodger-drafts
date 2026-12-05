#!/usr/bin/env python3
"""Append new multicolor lands from the subset's sets to a merged card DB (schema v1; fixing is computed).
Usage: python3 add_lands.py IN.json OUT.json"""
import json, sys, re
from scryfall_bulk import fetch
SETS = {"dft","tdm","fin","eoe","spm","tla","ecl","tmt","sos","msh","hob","fra","trk"}
cards = json.load(open(sys.argv[1])); have = {c["id"] for c in cards}
prints, _ = fetch("default_cards")
first = {}
for c in prints:
    if c.get("set") not in SETS or c.get("lang") != "en" or c.get("reprint") or c.get("promo") or c.get("variation"): continue
    ty = c.get("type_line", "")
    if not ty.startswith("Land") and "Land" not in ty.split(" // ")[0]: continue
    if "Basic" in ty or len(c.get("color_identity") or []) < 2: continue
    o = c["oracle_id"]
    if o in have: continue
    if o not in first or c["released_at"] < first[o]["released_at"]: first[o] = c
added = []
for c in first.values():
    t = c.get("oracle_text", "")
    ci = sorted(c["color_identity"])
    pu = 4 if len(ci) >= 3 or "enters tapped" not in t else 3
    if "becomes a" in t and "creature" in t: pu = 5  # a land that turns into a creature is a threat as well as a dual (critic C01, cycle 008)
    added.append({"id": c["oracle_id"], "name": c["name"], "cost": "", "cmc": 0, "colors": ci, "type": c["type_line"],
        "subtypes": c["type_line"].split(" — ")[1].split(" // ")[0].split() if " — " in c["type_line"] else [], "rarity": c["rarity"], "set": c["set"],
        "image": (c.get("image_uris") or {}).get("normal") or ((c.get("card_faces") or [{}])[0].get("image_uris") or {}).get("normal"),
        "pt": [None, None], "text": t, "keywords": c.get("keywords", []), "land": True, "creature": False,
        "pu": pu, "ps": pu, "roles": [], "is": [], "needs": [], "tagv": 1, "note": "auto: multicolor land"})
json.dump(cards + added, open(sys.argv[2], "w"), ensure_ascii=False, separators=(",", ":"))
print(len(added), "multicolor lands added:", ", ".join(sorted(a["name"] + " " + "".join(a["colors"]) for a in added)))
