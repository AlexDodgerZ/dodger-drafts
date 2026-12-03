#!/usr/bin/env python3
"""Add Scryfall facts the engine computes tags from: mana produced and keywords.
Usage: python3 add_facts.py IN.json OUT.json"""
import json, os, sys
from scryfall_bulk import fetch
cards = json.load(open(sys.argv[1]))
oracle, updated = fetch("oracle_cards")
by = {c.get("oracle_id"): c for c in oracle}
mp = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'multiplayer-origin.json')))   # tools/first_print.py
miss = 0
for c in cards:
    if c["id"] in mp: c["mpset"] = mp[c["id"]]
    else: c.pop("mpset", None)
    o = by.get(c["id"])
    if not o: miss += 1; continue
    faces = o.get("card_faces") or []
    c["produced"] = sorted(set(o.get("produced_mana") or []) | {m for f in faces for m in (f.get("produced_mana") or [])})
    c["keywords"] = o.get("keywords") or c.get("keywords", [])
json.dump(cards, open(sys.argv[2], "w"), ensure_ascii=False, separators=(",", ":"))
print(f"facts added to {len(cards) - miss}/{len(cards)} cards (oracle bulk {updated})")
