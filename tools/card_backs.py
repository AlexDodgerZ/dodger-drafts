#!/usr/bin/env python3
"""Which cards have a picture on their back (Alex, 18 Dec 2026: "for a DFC, could we display the front and back side by side?").
Transforming and modal double-faced cards do; split, adventure, flip and meld cards are one picture. Nothing in data/cards.json
says which is which, so this reads Scryfall's oracle-cards bulk file and writes data/backs.json, a sorted list of the ids of
pool cards whose second face has its own image. tools/build_site.mjs marks those cards `back: 1`; the site shows the back as
the same picture path with "back/" in place of "front/".

Usage: python3 tools/card_backs.py /path/to/oracle-cards.jsonl.gz
  The file is listed at https://api.scryfall.com/bulk-data (type oracle_cards, jsonl_download_uri). Run again when cards join the pool."""
import gzip, json, os, sys, collections
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
want = {c["id"].split("_")[0] for c in json.load(open(os.path.join(root, "data/cards.json"), encoding="utf-8"))}
backs, seen, layouts = set(), set(), collections.Counter()
for line in gzip.open(sys.argv[1], "rt", encoding="utf-8"):
    line = line.strip()
    if not line: continue
    c = json.loads(line)
    o = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    if o not in want: continue
    seen.add(o)
    faces = c.get("card_faces") or []
    if len(faces) > 1 and faces[1].get("image_uris"): backs.add(o); layouts[c.get("layout")] += 1
json.dump(sorted(backs), open(os.path.join(root, "data/backs.json"), "w"), indent=0)
print(f"{len(backs)} of {len(want)} pool cards have a pictured back ({', '.join(f'{k} {v}' for k, v in layouts.most_common())}); {len(want - seen)} pool cards not found in the file")
