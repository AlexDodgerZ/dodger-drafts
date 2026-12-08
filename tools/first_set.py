#!/usr/bin/env python3
"""First non-promo paper printing of every card: writes OUT (default /tmp/first.json) {oracle_id: {name, set, date}} and
OUT's sibling sets.json. Used for culls by set (data/culls/lists/) and to find paper cards the pool builder missed.
Usage: python3 tools/first_set.py [OUT.json]     (reads the cached default_cards bulk file; run scryfall_bulk first if absent)"""
import gzip, json, glob, os, sys
out = sys.argv[1] if len(sys.argv) > 1 else "/tmp/first.json"
SKIP = {"token", "memorabilia", "minigame", "promo"}
first, names, sets = {}, {}, {}
f = sorted(glob.glob(os.path.expanduser("~/.cache/scryfall/default-cards-*.jsonl.gz")))[-1]
for l in gzip.open(f, "rt", encoding="utf-8"):
    l = l.strip()
    if not l: continue
    c = json.loads(l)
    sets.setdefault(c["set"], (c.get("set_name"), c.get("released_at"), c.get("set_type")))
    if "paper" not in (c.get("games") or []) or c.get("set_type") in SKIP: continue
    o = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    if not o: continue
    # An English printing in an ordinary set comes first. Box sets and foreign printings are a fallback: the Multiverse Gift
    # Box showed ten Visions cards three months early, and Scryfall dates the Spanish Salvat set before Ravnica.
    k = (c.get("set_type") == "box" or c.get("lang") != "en", c["released_at"], c["set"])
    if o not in first or k < first[o]: first[o] = k
    names[o] = c["name"]
json.dump({o: {"name": names[o], "set": k[2], "date": k[1]} for o, k in first.items()}, open(out, "w"))
json.dump(sets, open(os.path.join(os.path.dirname(out), "sets.json"), "w"))
print(len(first), "cards ->", out)
