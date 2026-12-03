#!/usr/bin/env python3
"""Cull batches: a list of suggested culls for Alex to review in a spreadsheet, and applying his decisions.

  python3 tools/cull_batch.py make NAME [category ...]     -> data/culls/batches/NAME.csv  (default: every active category)
  python3 tools/cull_batch.py apply NAME [EDITED.csv]       -> spared cards to data/culls/keep.txt, the rest to data/culls/cards.txt

The CSV has a first column "Spare": anything Alex types there (x, yes, keep, a note) spares that card. Rows he deletes are
also spared, since only rows still present and unmarked are culled. Cards already culled, spared, or scored/tagged by Alex are never listed."""
import csv, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import cull_rules as R
cmd, name = sys.argv[1], sys.argv[2]
bdir = os.path.join(R.ROOT, "data", "culls", "batches")
path = os.path.join(bdir, name + ".csv")
COLS = ["Spare", "Card", "Why suggested", "Score", "Rarity", "Mana cost", "Type", "Rules text"]

if cmd == "make":
    cats = sys.argv[3:] or list(R.ACTIVE)
    cards = json.load(open(os.path.join(R.ROOT, "data", "cards.json")))
    keep = {p[0] for p in R.read_list("keep.txt")}; gone = {p[0] for p in R.read_list("cards.txt")}
    rows = []
    for c in cards:
        if R.protected(c, keep) or c["name"] in gone: continue
        for cid in cats:
            why = R.CATEGORIES[cid][1](c)
            if why:
                rows.append(["", c["name"], cid + (f": {why}" if isinstance(why, str) else ""), f"{c['pu']}" + (f"→{c['ps']}" if c["ps"] > c["pu"] else ""),
                             c["rarity"], c.get("cost", ""), c["type"], (c.get("text") or "").replace("\n", " / ")]); break
    rows.sort(key=lambda r: (-int(r[3].split("→")[-1]), r[1]))     # strongest first: those are the ones most worth sparing
    os.makedirs(bdir, exist_ok=True)
    with open(path, "w", newline="", encoding="utf-8") as fh: w = csv.writer(fh); w.writerow(COLS); w.writerows(rows)
    by = {}
    for r in rows: by[r[2].split(":")[0]] = by.get(r[2].split(":")[0], 0) + 1
    print(f"{len(rows)} suggested culls -> data/culls/batches/{name}.csv  {by}")
elif cmd == "apply":
    edited = sys.argv[3] if len(sys.argv) > 3 else path
    listed = {r["Card"] for r in csv.DictReader(open(path, encoding="utf-8"))}
    rows = list(csv.DictReader(open(edited, encoding="utf-8-sig")))
    col = lambda r, k: next((v for kk, v in r.items() if kk and kk.strip().lower() == k), "") or ""
    present = {col(r, "card").strip(): col(r, "spare").strip() for r in rows if col(r, "card").strip()}
    unknown = [n for n in present if n not in listed]
    spare = sorted(n for n in listed if n not in present or present[n])
    cull = sorted(n for n in listed if n in present and not present[n])
    keep = {p[0] for p in R.read_list("keep.txt")}; gone = {p[0] for p in R.read_list("cards.txt")}
    with open(os.path.join(R.ROOT, "data", "culls", "keep.txt"), "a", encoding="utf-8") as fh:
        for n in spare:
            if n not in keep: fh.write(f"{n} | spared by Alex in batch {name}\n")
    with open(os.path.join(R.ROOT, "data", "culls", "cards.txt"), "a", encoding="utf-8") as fh:
        for n in cull:
            if n not in gone: fh.write(f"{n} | batch {name}\n")
    print(f"batch {name}: {len(cull)} cards culled, {len(spare)} spared" + (f"; {len(unknown)} rows not from this batch ignored: {unknown[:5]}" if unknown else ""))
    print("Rebuild with sh tools/assemble_full.sh to take effect.")
