#!/usr/bin/env python3
"""Turn a re-score panel's answers into fix lines.
Usage: python3 tools/rescore_apply.py KEY.json PANEL1.txt PANEL2.txt PANEL3.txt [--out data/fixes/cycle-NNN.txt] [--why queue.why.json]

KEY.json is written by tools/rescore_sheet.py (current scores). Each panel file has one line per card:  Card Name | pu ps | need, need
Rules: a score changes when the panel's median differs from the current score by 2 or more, or by 1 when every panelist gave the same number.
Needs kept are those two or more panelists named. A card the panel splits on by 3 or more is reported as contested and left alone.
When the two scores end equal and two or more panelists gave a gap, both scores take the panel's medians (a gap is not closed by rounding).
Fix lines are appended to --out (or printed)."""
import collections, json, os, statistics, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")
args = sys.argv[1:]
def opt(name, d=None):
    if name in args:
        i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
    return d
out, why_path = opt("--out"), opt("--why")
key = json.load(open(args[0])); files = args[1:]
why = json.load(open(why_path)) if why_path else {}
vocab = json.load(open(os.path.join(ROOT, "data", "tags-v1.json")))
ok_need = lambda t: t in vocab["needs"] or t.startswith(("tribe-", "devotion-", "card:", "has:"))
votes, wanted = collections.defaultdict(list), collections.defaultdict(list)
for f in files:
    for n, raw in enumerate(open(f, encoding="utf-8"), 1):
        line = raw.split("#")[0].strip()
        if not line or line.startswith(("==", "Card Name")): continue
        p = [x.strip() for x in line.strip("|").split("|")]
        try: pu, ps = map(int, p[1].replace("→", " ").replace("->", " ").replace("/", " ").split()[:2])
        except (ValueError, IndexError): print(f"{os.path.basename(f)}:{n} unreadable: {line[:70]}"); continue
        if p[0] not in key: print(f"{os.path.basename(f)}:{n} card not on the sheet: {p[0]}"); continue
        raw_needs = []
        for t in (p[2] if len(p) > 2 else "").split(","):
            t = t.strip()
            if not t or t in ("-", "none"): continue
            # a card: name may hold a comma: "card:Pako,_Arcane_Retriever" or "card:Pako, Arcane_Retriever"
            if raw_needs and raw_needs[-1].startswith("card:") and (t.startswith("_") or not any(ch in t for ch in ":-") and t[:1].isupper()): raw_needs[-1] += ",_" + t.lstrip("_").replace(" ", "_")
            else: raw_needs.append(t)
        needs = []
        for t in raw_needs:
            if t.startswith("?"): wanted[p[0]].append(t.lstrip("?: ").lower()); continue      # a need no tag covers yet
            if not t.startswith(("card:", "has:")): t = t.lower()
            if t.startswith("devotion-"): t = "devotion-" + t[9:].upper()
            needs.append(vocab.get("aliases", {}).get(t, t))
        votes[p[0]].append((pu, max(pu, ps), needs))
lines, contested, same, thin = [], [], 0, 0
for name, cur in key.items():
    v = votes.get(name, [])
    if len(v) < 3: thin += 1; continue
    if cur.get("reviewed"): continue
    pus, pss = [x[0] for x in v], [x[1] for x in v]
    if max(pus) - min(pus) >= 3 or max(pss) - min(pss) >= 3:
        contested.append(f"{name}: panel {' '.join(f'{a}/{b}' for a, b, _ in v)} (now {cur['pu']}/{cur['ps']})"); continue
    def decide(vals, now):
        med = round(statistics.median(vals))
        return med if abs(med - now) >= 2 or (abs(med - now) == 1 and len(set(vals)) == 1) else now
    pu, ps = decide(pus, cur["pu"]), decide(pss, cur["ps"])
    ps = max(ps, pu)
    # Moving one score and not the other can close a gap the panel gave (cycle 026: votes of 6/7, 6/8, 6/7 on a card at 5/6
    # came out 6/6). When the two scores end equal and two or more panelists gave a gap, both scores take the panel's medians.
    if ps == pu and sum(1 for a, b_, _ in v if b_ > a) >= 2:
        mu, ms = round(statistics.median(pus)), round(statistics.median(pss))
        if ms > mu: pu, ps = mu, ms
    cnt = collections.Counter(t for _, _, ns in v for t in set(ns))
    needs = [t for t, k in cnt.items() if k >= 2 and ok_need(t)]
    if ps > pu and not needs: needs = [t for t in cur.get("needs", [])] or []
    if ps > pu and not needs: ps = pu          # a gap nobody could name a reason for is not a gap
    if (pu, ps) == (cur["pu"], cur["ps"]) and (set(needs) == set(cur.get("needs", [])) or ps == pu): same += 1; continue
    ops = [f"pu={pu}", f"ps={ps}"] + ([f"needs={','.join(sorted(needs))}"] if ps > pu or needs else [])
    reason = f"panel: {' '.join(f'{a}/{b}' for a, b, _ in v)} (was {cur['pu']}/{cur['ps']})" + (f"; queued because: {why[name][:400].replace(' | ', ' / ').replace('#', 'no. ')}" if name in why else "")
    lines.append(f"{name} | {' '.join(ops)} | {reason}")
text = "".join(l + "\n" for l in lines)
if out:
    with open(out, "a", encoding="utf-8") as fh: fh.write(text)
else: print(text, end="")
print(f"{len(lines)} cards change, {same} confirmed as they are, {len(contested)} contested, {thin} skipped (fewer than 3 votes)" + (f" -> appended to {out}" if out else ""))
for c in contested: print("  contested:", c)
for name, w in wanted.items():
    if len(w) >= 2: print(f"  gap waits on a missing tag: {name} wants {', '.join(sorted(set(w)))} (send to the tag steward)")
