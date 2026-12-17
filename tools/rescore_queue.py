#!/usr/bin/env python3
"""Build the queue of cards whose scores deserve a second look, strongest evidence first.
Usage: python3 tools/rescore_queue.py [N=120] [--run PLAYTEST_RUN] [--out queue.txt]
       python3 tools/rescore_queue.py [N] --gaps [--out gaps.txt]     the gap queue: needy cards with small gaps

Sources, in order (each card is listed once, with its reason):
  1. Alex's site flags about a card's strength or score, and cards he sideboarded that the engine rated 6+   (data/feedback/inbox.json)
     then cards two or more different testers flagged for their score or sideboarded at 6+ (a single tester's flag queues nothing)
  2. score findings from playtest critics, and needs no discovery tagger gave                                (--run; data/playtests/RUN, data/discovery/RUN)
  3. cards whose score gap is parked on a tag that doesn't exist yet (psProposed)
  4. plain creatures (no rules text, or keywords only) scored 2+ apart from identical bodies
  5. build-around-shaped cards with equal scores from the annotators that compressed gaps most (Sonnet files)
  6. low-confidence annotations (!low)
Never queued: cards Alex scored himself, and cards a panel already re-scored (any data/fixes line whose reason starts with "panel")."""
import collections, glob, json, os, re, subprocess, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")
args = sys.argv[1:]
def opt(name, d=None):
    if name in args:
        i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
    return d
GAPS = "--gaps" in args
if GAPS: args.remove("--gaps")
run, out = opt("--run"), opt("--out", "queue.txt")
if GAPS:
    # The gap queue (Alex, 16 Dec 2026: "the synergy gaps in scoring are still too small"): cards a needs reader called
    # clearly worse without what they ask for (`rneeds`) whose two scores are still two points apart or less, smallest gap
    # and highest unsupported score first. They are read again with docs/card-evaluation.md, where the supported score is
    # the card written out with its condition met. For tools/pool_audit.py sheets RUN --only FILE, or a panel of 120.
    cs = [c for c in json.load(open(os.path.join(ROOT, "data", "cards.json"))) if c.get("rneeds") and not c.get("reviewed") and not c.get("land") and c["ps"] - c["pu"] <= 2]
    cs.sort(key=lambda c: (c["ps"] - c["pu"], -c["pu"], c["name"]))
    n = int(args[0]) if args else len(cs)
    open(out, "w", encoding="utf-8").write("".join(f"{c['name']} | reader: clearly worse without {', '.join(c['rneeds'])}; scored {c['pu']}/{c['ps']}\n" for c in cs[:n]))
    print(f"{min(n, len(cs))} of {len(cs)} cards a reader called needy with a gap of 2 or less -> {out}")
    sys.exit(0)
N = int(args[0]) if args else 120
cards = json.load(open(os.path.join(ROOT, "data", "cards.json")))
by = {c["name"]: c for c in cards}
done = set()
for path in glob.glob(os.path.join(ROOT, "data", "fixes", "*.txt")):
    for raw in open(path, encoding="utf-8"):
        p = [x.strip() for x in raw.split("#")[0].split("|")]
        if len(p) >= 3 and p[2].startswith("panel"): done.add(p[0])
queue = collections.OrderedDict()
def add(name, why):
    c = by.get(name)
    if c and not c.get("reviewed") and not c.get("land") and name not in done and name not in queue: queue[name] = why

# 1. Alex
inbox = os.path.join(ROOT, "data", "feedback", "inbox.json")
if os.path.exists(inbox):
    for issue in json.load(open(inbox)):
        if issue["from"] != "alex": continue
        for n in issue["notes"]:
            if n.get("should_be"): continue  # he gave the numbers himself (audit page): they go in data/overrides/, not to a panel
            if set(n.get("reasons", [])) & {"Too weak", "Too strong", "Wrong tags or score", "Score too low", "Score too high"}:
                for name in n.get("about") or n.get("cards", []): add(name, f"Alex flagged (#{issue['issue']}): {', '.join(n['reasons'])}")
        for log in issue.get("logs", []):
            side = log.split("~S")[-1].split(".")[1:] if "~S" in log else []
            for sid in side:
                c = next((x for x in cards if x["id"].startswith(sid)), None)
                if c and c["pu"] >= 6: add(c["name"], f"Alex sideboarded it (#{issue['issue']}) though it is scored {c['pu']}")
# 1b. Testers (anyone but Alex; since 17 Dec 2026, when he opened the site to testers). One tester's opinion of a score is one
# opinion; a card that two or more different testers flagged for its score, or benched though the engine rates it 6 or more,
# is read again by a panel. Their own numbers are never applied: the panel decides.
if os.path.exists(inbox):
    said, benched = collections.defaultdict(dict), collections.defaultdict(set)
    for issue in json.load(open(inbox)):
        if issue["from"] == "alex": continue
        who = issue.get("by") or f"#{issue['issue']}"
        for n in issue["notes"]:
            rs = set(n.get("reasons", [])) & {"Too weak", "Too strong", "Wrong tags or score", "Score too low", "Score too high"}
            if rs or n.get("should_be"):
                for name in n.get("about") or n.get("cards", []): said[name][who] = ", ".join(sorted(rs)) or "gave other scores"
        for log in issue.get("logs", []):
            for sid in (log.split("~S")[-1].split(".")[1:] if "~S" in log else []):
                c = next((x for x in cards if x["id"].startswith(sid)), None)
                if c and c["pu"] >= 6: benched[c["name"]].add(who)
    for name, d in sorted(said.items(), key=lambda kv: -len(kv[1])):
        if len(d) >= 2: add(name, f"{len(d)} testers flagged it: " + "; ".join(sorted(set(d.values()))))
    for name, ws in sorted(benched.items(), key=lambda kv: -len(kv[1])):
        if len(ws) >= 2: add(name, f"{len(ws)} testers sideboarded it though it is scored {by[name]['pu']}")
# 2. critics and taggers
if run:
    for path in glob.glob(os.path.join(ROOT, "data", "playtests", run, "*.findings.jsonl")):
        for raw in open(path, encoding="utf-8"):
            try: f = json.loads(raw)
            except ValueError: continue
            if f.get("type") == "score":
                for name in f.get("cards", []): add(name, f"critic {f.get('critic')}: {f.get('claim', '')[:400]}")  # kept whole enough to read on the audit page
    cmp_path = os.path.join(ROOT, "data", "discovery", run, "compare.json")
    if os.path.exists(cmp_path):
        d = json.load(open(cmp_path))
        for t, names in list(d.get("extraNeed", {}).items()) + list(d.get("missNeed", {}).items()):
            for name in names: add(name, f"discovery taggers disagree with the pipeline about the need '{t}'")
# 3. parked gaps
for c in cards:
    if c.get("psProposed"): add(c["name"], f"gap {c['pu']}->{c['psProposed']} waits on proposed tag {c.get('proposed')}")
# 4. identical plain creatures with different scores
groups = collections.defaultdict(list)
for c in cards:
    if c.get("creature") and c.get("pt") and len(re.sub(r"\([^)]*\)", "", c.get("text") or "").replace(",", " ").split()) <= len(c.get("keywords") or []) * 2:
        groups[(c["cmc"], tuple(c["pt"]), tuple(sorted(c.get("keywords") or [])), len(c.get("colors", [])))].append(c)
for g in groups.values():
    if len(g) >= 3:
        med = sorted(x["pu"] for x in g)[len(g) // 2]
        for c in g:
            if abs(c["pu"] - med) >= 2: add(c["name"], f"scored {c['pu']}; {len(g) - 1} identical bodies have a median of {med}")
# 5. compressed gaps
sonnet = {os.path.basename(f) for rs in json.load(open(os.path.join(ROOT, "data", "pool-full", "agent_map_sonnet.json"))).values() for _, _, f in rs}
shape = re.compile(r"for each|whenever you cast|whenever another|as long as you control|number of|devotion|other [a-z]+s? you control", re.I)
compressed = [c for c in cards if c.get("src") in sonnet and c["pu"] == c["ps"] and not c.get("needs") and shape.search(c.get("text") or "") and c["pu"] >= 2]
compressed.sort(key=lambda c: c["id"])       # stable, effectively random order
budget = max(0, N - len(queue))
for c in compressed[: budget * 2 // 3]: add(c["name"], "build-around wording but equal scores (annotator known to compress gaps)")
# 6. low confidence
for c in sorted((c for c in cards if c.get("low")), key=lambda c: c["id"]):
    if len(queue) >= N: break
    add(c["name"], "annotator marked low confidence")
names = list(queue)[:N]
open(out, "w", encoding="utf-8").write("".join(f"{n}\n" for n in names))
json.dump({n: queue[n] for n in names}, open(os.path.splitext(out)[0] + ".why.json", "w"), ensure_ascii=False, indent=1)
kinds = collections.Counter(re.split(r"[ (:]", queue[n])[0] for n in names)
print(f"{len(names)} cards -> {out} (reasons in {os.path.splitext(out)[0]}.why.json); by source: {dict(kinds)}; {len(compressed)} compressed-gap suspects in the pool")
