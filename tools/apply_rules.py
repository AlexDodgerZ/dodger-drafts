#!/usr/bin/env python3
"""Data rules applied on every rebuild, after annotations and score overrides. Usage: apply_rules.py IN.json OUT.json
1. Expensive cards: "needs ramp" is dropped from cards with mana value 5+ whose gap is at most 1
   (the engine reads mana value and adds the ramp bonus itself; the tag stays only on real ramp build-arounds).
2. Cycle fixes (data/fixes/*.txt) from the improvement process; never applied to cards Alex reviewed.
3. Alex's examples (data/examples/*.txt) are applied to their cards and win over everything else."""
import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import examples
src, dst = sys.argv[1], sys.argv[2]
cards = json.load(open(src)); V = examples.vocab()
ROLES, COMPUTED = set(V["roles"]), set(V["computedIs"])

n = 0
for c in cards:
    if c.get("reviewed") or c.get("land"): continue
    needs = c.get("needs", [])
    if "ramp" in needs and c.get("cmc", 0) >= 5 and c["ps"] - c["pu"] <= 1:
        c["needs"] = [t for t in needs if t != "ramp"]
        if not c["needs"]: c["ps"] = c["pu"]
        n += 1
print(f"rule expensive-not-tagged: 'ramp' need dropped from {n} cards")

# 1b. Tokens made for the opponent (Beast Within, Swan Song) are not token makers for your deck. (Cycle 001, critic C04.)
import re as _re
OPP = r"(its|their) (controller|owner) creates|that player creates|(target|each|an) opponent creates"
n = 0
for c in cards:
    if c.get("reviewed") or "tokens" not in c.get("is", []): continue
    t = _re.sub(r"\([^)]*\)", "", c.get("text") or "")
    if _re.search(OPP, t, _re.I) and not _re.search(r"\bcreates?\b", _re.sub(OPP, "", t, flags=_re.I), _re.I):
        c["is"] = [x for x in c["is"] if x != "tokens"]; n += 1
print(f"rule opponent-tokens: 'tokens' dropped from {n} cards that only make tokens for the opponent")

# 1c. A card's unsupported score assumes the deck is already in the card's colors (Alex, 3 Dec 2026, on three-color cards).
# So "multicolor" is not a need a card gets from its own colors; it stays only where the text asks for many colors.
MULTI_TEXT = r"domain|converge|sunburst|multicolored|three or more colors|each color|colors? of mana|five colors|all colors|number of colors|vivid|different colors|any color|gold"
n = m = 0
for c in cards:
    if c.get("reviewed") or "multicolor" not in c.get("needs", []) or _re.search(MULTI_TEXT, c.get("text") or "", _re.I): continue
    c["needs"] = [x for x in c["needs"] if x != "multicolor"]; n += 1
    if not c["needs"] and c.get("ps", 0) > c.get("pu", 0): c["pu"] = c["ps"]; m += 1
print(f"rule own-colors: 'multicolor' dropped from {n} cards that only wanted their own colors; {m} of them now score their supported value flat")

# 2. Cycle fixes: data/fixes/*.txt, one per line:  Card Name | ops | reason
#    ops (space-separated): pu=N ps=N needs=a,b needs+=a needs-=a is+=a is-=a roles+=a roles-=a cull
#    They never touch a card Alex scored or tagged himself.
import glob
by = {c["name"]: c for c in cards}
fixed = culled = skipped = 0
for path in sorted(glob.glob(os.path.join(examples.ROOT, "data", "fixes", "*.txt"))):
    for raw in open(path, encoding="utf-8"):
        line = raw.split("#")[0].strip()
        if not line: continue
        parts = [x.strip() for x in line.split(" | ")]   # " | " with spaces: a tag such as tribe-rogue|pirate keeps its bar
        c = by.get(parts[0])
        if not c or len(parts) < 2: print(f"FIX {os.path.basename(path)}: can't apply '{line[:60]}'"); continue
        if c.get("reviewed"): skipped += 1; continue
        for op in parts[1].split():
            if op == "cull": c["cull"] = True; culled += 1; continue
            m = __import__("re").match(r"^(pu|ps|supn|needs|is|roles)(\+=|-=|=)(.+)$", op)
            if not m: print(f"FIX {os.path.basename(path)}: unknown op '{op}' on {parts[0]}"); continue
            k, how, v = m.groups()
            if k in ("pu", "ps", "supn"): c[k] = int(v)   # supn: how many suppliers make the card supported (1, 3, 5 or 7)
            else:
                cur = [] if how == "=" else list(c.get(k, []))
                toks = []
                for t in v.split(","):                 # a card: name may hold a comma ("card:Pako,_Arcane_Retriever")
                    if t.startswith("_") and toks and toks[-1].startswith("card:"): toks[-1] += "," + t
                    else: toks.append(t)
                for t in toks:
                    if how == "-=":
                        cur = [x for x in cur if x != t]
                        # A need taken off by hand stays off: the readers' pass and the engine's text rules do not put it back.
                        if k == "needs" and t not in c.setdefault("noneed", []): c["noneed"].append(t)
                    elif t not in cur: cur.append(t)
                c[k] = cur
        c["ps"] = max(c["ps"], c["pu"])
        if not c.get("needs") and c["ps"] > c["pu"]: c["ps"] = c["pu"]
        c["fixed"] = os.path.basename(path)
        fixed += 1
cards = [c for c in cards if not c.get("cull")]
print(f"cycle fixes: {fixed} applied, {culled} culled, {skipped} skipped (card reviewed by Alex)")

# 2b. Culls Alex approved (data/culls/): whole categories and single cards.
import cull_rules
gone = cull_rules.culled(cards)
if gone:
    names = {c["name"] for c, _ in gone}
    cards = [c for c in cards if c["name"] not in names]
    json.dump(sorted([c["name"], why] for c, why in gone), open(os.path.join(examples.ROOT, "data", "culls", "last-culled.json"), "w"), ensure_ascii=False, indent=0)
print(f"approved culls: {len(gone)} cards removed")

# 2c. The needs reading pass (data/needs/read.txt): what a reader says each card looks for, from its text alone.
#     Runs before the examples, and skips cards Alex tagged himself on the next rebuild (they carry "example").
import needs_apply
needs_apply.apply(cards)

by = {c["name"]: c for c in cards}
applied = 0
for ex in examples.parse():
    c = by.get(ex["name"])
    if not c: print("EXAMPLE: no card named", ex["name"]); continue
    c["exPrev"] = {"is": list(c.get("is", [])), "roles": list(c.get("roles", [])), "needs": list(dict.fromkeys(list(c.get("needs", [])) + c.get("rneeds", []) + c.get("rwants", []))), "pu": c["pu"], "ps": c["ps"]}
    for t in ex["is"] or []:
        if t in COMPUTED: continue                # a rule has to produce it; check_examples reports if none does
        key = "roles" if t in ROLES else "is"
        if t not in c.setdefault(key, []): c[key].append(t)
    if ex["needs"] is not None: c["needs"] = list(ex["needs"])
    if "pu" in ex: c["pu"] = ex["pu"]
    if "ps" in ex: c["ps"] = ex["ps"]
    if "support" in ex: c["supn"] = ex["support"]; c["supa"] = 1   # his own number wins over the threshold rule; how many suppliers make it supported, in his words
    if not c["needs"] and c["ps"] > c["pu"]: c["ps"] = c["pu"]
    c["ps"] = max(c["ps"], c["pu"])
    c["example"] = ex["file"]                      # tags are Alex's
    c.pop("rneeds", None); c.pop("rwants", None)   # ... so a reader's opinion is not added to them
    if "pu" in ex or "ps" in ex: c["reviewed"] = "example:" + ex["file"]   # scores are Alex's too
    applied += 1
print(f"{applied} examples applied")
json.dump(cards, open(dst, "w"), ensure_ascii=False, separators=(",", ":"))
