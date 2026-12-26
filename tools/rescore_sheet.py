#!/usr/bin/env python3
"""Build a comparison sheet for re-scoring cards without anchoring on their current scores.
Usage: python3 tools/rescore_sheet.py NAMES.txt [OUT.md]     (NAMES.txt: one exact card name per line)

For each card: its rules text, then reference cards of the same kind and similar mana value with trusted scores
(Alex's own scores and examples first, then a spread of agent-scored peers). The card's current scores are NOT shown;
they are written to OUT.key.json so the caller can compare afterwards."""
import json, os, random, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")
cards = json.load(open(os.path.join(ROOT, "data", "cards.json")))
by = {c["name"]: c for c in cards}
names = [l.strip() for l in open(sys.argv[1], encoding="utf-8") if l.strip() and not l.startswith("#")]
out = sys.argv[2] if len(sys.argv) > 2 else "rescore.md"
rnd = random.Random(7)
kind = lambda c: "land" if c.get("land") else "creature" if c.get("creature") else "spell" if any(t in c["type"] for t in ("Instant", "Sorcery")) else "permanent"
line = lambda c: f"{c['name']} {c.get('cost', '')} — {c['type']}" + (f" — {c['pt'][0]}/{c['pt'][1]}" if c.get("pt") and c["pt"][0] is not None else "") + f" [{c['rarity']}]"
text = lambda c: (c.get("text") or "(no rules text)").replace("\n", " / ")
L, key, missing = ["# Re-score sheet", "", "Place each card on the 1-10 scale by comparing it with its reference cards. Give unsupported and supported scores and the needs that justify any gap.", ""], {}, []
inq = set(names)
for n in names:
    c = by.get(n)
    if not c: missing.append(n); continue
    key[n] = {"pu": c["pu"], "ps": c["ps"], "needs": c.get("needs", []), "reviewed": c.get("reviewed")}
    # A card on the sheet is never a reference for another one: its score would no longer be hidden (nine panelists, cycle 026).
    peers = [x for x in cards if x is not c and x["name"] not in inq and kind(x) == kind(c) and abs(x.get("cmc", 0) - c.get("cmc", 0)) <= 1 and not x.get("land")]
    trusted = [x for x in peers if x.get("reviewed")]
    rnd.shuffle(trusted)
    refs = trusted[:3]
    # a spread of agent-scored peers: one per score level where possible, same colors preferred
    rest = [x for x in peers if not x.get("reviewed")]
    rnd.shuffle(rest)
    rest.sort(key=lambda x: 0 if set(x.get("colors", [])) & set(c.get("colors", [])) else 1)
    seen = {x["pu"] for x in refs}
    for x in rest:
        if len(refs) >= 7: break
        if x["pu"] not in seen and 2 <= x["pu"] <= 9: refs.append(x); seen.add(x["pu"])
    L += [f"## {line(c)}", "", text(c), "", "Reference cards:"]
    for x in sorted(refs, key=lambda x: -x["pu"]):
        L.append(f"- **{x['pu']}{'→' + str(x['ps']) if x['ps'] > x['pu'] else ''}** {'(Alex) ' if x.get('reviewed') else ''}{line(x)}: {text(x)[:150]}")
    L.append("")
open(out, "w", encoding="utf-8").write("\n".join(L))
json.dump(key, open(os.path.splitext(out)[0] + ".key.json", "w"), ensure_ascii=False, indent=1)
print(f"{len(key)} cards -> {out}" + (f"; not found: {missing}" if missing else ""))
