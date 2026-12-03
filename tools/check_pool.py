#!/usr/bin/env python3
"""Consistency report for an annotated pool.
Usage: python3 tools/check_pool.py MERGED.json CAL_DIR CAL_KEY.json AGENT_MAP.json OUT.md
AGENT_MAP maps annotation file names (b00.txt) to annotator ids (A1)."""
import json, sys, re, glob, os, statistics, collections
merged, cal_dir, key_path, map_path, out = sys.argv[1:6]
cards = json.load(open(merged)); key = json.load(open(key_path)); amap = json.load(open(map_path))
L = []
def h(t): L.append("\n## " + t + "\n")
L.append("# Annotation consistency report\n")
L.append(f"{len(cards)} annotated cards.\n")

h("Calibration: agreement with reference scores")
L.append("| Annotator | Cards | Mean abs. error (pu) | Bias (pu) | Within 1 (pu) | Mean abs. error (ps) | Bias (ps) |\n| --- | --- | --- | --- | --- | --- | --- |")
cal_rows = []
for f in sorted(glob.glob(os.path.join(cal_dir, "cal-*.txt"))):
    a = os.path.basename(f)[4:-4]
    got = {}
    for raw in open(f):
        p = raw.split("#")[0].split()
        if len(p) >= 3: got[int(p[0])] = (int(p[1]), int(p[2]))
    d_pu = [got[k["i"]][0] - k["pu"] for k in key if k["i"] in got]
    d_ps = [got[k["i"]][1] - k["ps"] for k in key if k["i"] in got]
    if not d_pu: continue
    cal_rows.append((a, d_pu))
    L.append(f"| {a} | {len(d_pu)} | {statistics.mean(map(abs, d_pu)):.2f} | {statistics.mean(d_pu):+.2f} | {100 * sum(abs(x) <= 1 for x in d_pu) / len(d_pu):.0f}% | {statistics.mean(map(abs, d_ps)):.2f} | {statistics.mean(d_ps):+.2f} |")
# per-card disagreement on calibration
if cal_rows:
    L.append("\nCalibration cards where annotators disagreed most with the reference (mean difference):\n")
    per = collections.defaultdict(list)
    for f in sorted(glob.glob(os.path.join(cal_dir, "cal-*.txt"))):
        for raw in open(f):
            p = raw.split("#")[0].split()
            if len(p) >= 3: per[int(p[0])].append(int(p[1]))
    worst = sorted(key, key=lambda k: -abs(statistics.mean(per[k["i"]]) - k["pu"]) if per[k["i"]] else 0)[:6]
    for k in worst:
        if per[k["i"]]: L.append(f"- {k['name']}: reference {k['pu']}, annotators {sorted(per[k['i']])}")

h("Average unsupported score by era and rarity")
by = collections.defaultdict(list)
for c in cards: by[(c.get("era", "?"), c["rarity"])].append(c["pu"])
eras = sorted({e for e, _ in by})
L.append("| Era | Common | Uncommon | Rare | Mythic |\n| --- | --- | --- | --- | --- |")
for e in eras:
    L.append(f"| {e} | " + " | ".join(f"{statistics.mean(by[(e, r)]):.2f} (n={len(by[(e, r)])})" if by[(e, r)] else "—" for r in ["common", "uncommon", "rare", "mythic"]) + " |")

h("Average unsupported score by annotator")
bya = collections.defaultdict(list)
for c in cards: bya[amap.get(c.get("src", ""), "?")].append(c)
L.append("| Annotator | Cards | Mean pu | Mean pu (commons) | Share with ps > pu | !low | Proposed tags |\n| --- | --- | --- | --- | --- | --- | --- |")
for a in sorted(bya):
    g = bya[a]; com = [c["pu"] for c in g if c["rarity"] == "common"]
    L.append(f"| {a} | {len(g)} | {statistics.mean(c['pu'] for c in g):.2f} | {statistics.mean(com) if com else 0:.2f} | {100 * sum(c['ps'] > c['pu'] for c in g) / len(g):.0f}% | {sum(1 for c in g if c.get('low'))} | {sum(len(c.get('proposed', [])) for c in g)} |")

h("Similar cards with different scores")
def strip(t): return re.sub(r"\([^)]*\)", "", t or "").strip()
groups = collections.defaultdict(list)
for c in cards:
    if c.get("land"): continue
    t = strip(c["text"])
    if len(t) > 40: continue
    main = "creature" if c["creature"] else c["type"].split(" — ")[0]
    groups[(c["cmc"], main, tuple(c["pt"]), tuple(sorted(c.get("keywords", []))))].append(c)
bad = [(k, g) for k, g in groups.items() if len(g) > 1 and max(c["pu"] for c in g) - min(c["pu"] for c in g) > 1]
L.append(f"{len(bad)} groups of near-identical simple cards (same mana value, type, P/T, keywords, little text) differ by more than 1.\n")
for k, g in bad[:25]:
    L.append(f"- MV {k[0]} {k[1]} {'/'.join(str(x) for x in k[2]) if k[2][0] else ''} {','.join(k[3])}: " + "; ".join(f"{c['name']} ({c.get('era','?')}) {c['pu']}" for c in g))

h("Proposed tags")
prop = collections.Counter(t for c in cards for t in c.get("proposed", []))
for t, n in prop.most_common(): L.append(f"- `{t}` × {n}: " + ", ".join(c["name"] for c in cards if t in c.get("proposed", []))[:300])

h("Low-confidence cards")
for c in [c for c in cards if c.get("low")][:80]: L.append(f"- {c['name']} ({c.get('era','?')}, {c['rarity']}) {c['pu']}/{c['ps']}" + (f" — {c['note']}" if c.get("note") else ""))
open(out, "w").write("\n".join(L) + "\n")
print("report written:", out)
