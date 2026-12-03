#!/usr/bin/env python3
"""Which cards were first printed in a multiplayer product (Commander decks, Conspiracy, Commander Legends, Battlebond,
Planechase, Archenemy, Game Night). Writes data/multiplayer-origin.json {oracle_id: set code}; add_facts.py copies it onto
cards as `mpset`. Rerun when new sets come out:  python3 tools/first_print.py"""
import json, os
from scryfall_bulk import fetch
MP_TYPES = {"commander", "planechase", "archenemy", "vanguard"}
MP_SETS = {"cns", "cn2", "bbd", "cmr", "clb", "cmm", "mbc", "gnt", "gn2", "gn3"}   # multiplayer sets Scryfall files under other set types
SKIP = {"token", "memorabilia", "minigame", "promo"}                                # promos can predate the real first printing
cards, updated = fetch("default_cards")
first = {}
for c in cards:
    if "paper" not in (c.get("games") or []) or c.get("set_type") in SKIP: continue
    o = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    k = (c["released_at"], c["set"])
    if o and (o not in first or k < first[o][0]): first[o] = (k, c["set_type"])
out = {o: k[1] for o, (k, st) in first.items() if st in MP_TYPES or k[1] in MP_SETS}
path = os.path.join(os.path.dirname(__file__), "..", "data", "multiplayer-origin.json")
json.dump(out, open(path, "w"), separators=(",", ":"), sort_keys=True)
print(f"{len(out)} of {len(first)} cards first printed in a multiplayer product (bulk {updated})")
