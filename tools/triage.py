#!/usr/bin/env python3
"""Collect one cycle's evidence into a single worklist.
Usage: python3 tools/triage.py RUN        (RUN = folder name under data/playtests/)

Reads: data/playtests/RUN/*.findings.jsonl (playtest critics), data/feedback/inbox.json (Alex's site flags, if pulled).
Writes: data/playtests/RUN/triage.md and triage.json.

A finding is one JSON object per line:
  {"critic": "C03", "seed": 123, "pick": 4, "type": "tag|score|offer|cull|vocab|rule|praise",
   "cards": ["Exact Card Name"], "claim": "what is wrong, in one sentence",
   "fix": "ops in data/fixes format, e.g. needs=artifacts ps=5 (optional)", "confidence": "high|medium|low"}

What counts as actionable (the cycle skill applies these rules):
  - anything from Alex;
  - a card-level finding (tag / score / cull) that two or more different critics made about the same card, or one critic with high confidence
    whose claim can be checked against the card's rules text;
  - an offer-logic or rule finding only becomes a hypothesis for an experiment, never a direct change."""
import collections, glob, json, os, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")
run = sys.argv[1]
rdir = os.path.join(ROOT, "data", "playtests", run)
names = {c["name"] for c in json.load(open(os.path.join(ROOT, "data", "cards.json")))}
TYPES = {"tag", "score", "offer", "cull", "vocab", "rule", "praise"}
findings, bad = [], []
for path in sorted(glob.glob(os.path.join(rdir, "*.findings.jsonl"))):
    for n, raw in enumerate(open(path, encoding="utf-8"), 1):
        if not raw.strip(): continue
        try: f = json.loads(raw)
        except ValueError: bad.append(f"{os.path.basename(path)}:{n} is not JSON"); continue
        if f.get("type") not in TYPES: bad.append(f"{os.path.basename(path)}:{n} unknown type {f.get('type')!r}"); continue
        unknown = [c for c in f.get("cards", []) if c not in names]
        if unknown: bad.append(f"{os.path.basename(path)}:{n} unknown card name(s) {unknown}"); continue
        f.setdefault("critic", os.path.basename(path).split(".")[0]); f.setdefault("confidence", "medium")
        findings.append(f)
inbox_path = os.path.join(ROOT, "data", "feedback", "inbox.json")
inbox = json.load(open(inbox_path)) if os.path.exists(inbox_path) else []

by_card = collections.defaultdict(list)
for f in findings:
    if f["type"] in ("tag", "score", "cull"):
        for c in f["cards"]: by_card[(c, f["type"])].append(f)
agreed = {k: v for k, v in by_card.items() if len({f["critic"] for f in v}) >= 2}
single = {k: v for k, v in by_card.items() if k not in agreed}
drafts = len({f.get("seed") for f in findings if f.get("seed") is not None})  # drafts that produced findings
complaints = [f for f in findings if f["type"] != "praise"]

L = [f"# Triage: {run}", "",
     f"{drafts} playtest drafts, {len(findings)} findings ({len(complaints)} complaints, {len(complaints) / max(1, drafts):.1f} per draft), "
     f"{sum(len(i['notes']) for i in inbox)} site notes in {len(inbox)} issue(s).", ""]
if bad: L += ["## Rejected lines (fix or drop)", ""] + [f"- {b}" for b in bad] + [""]
def note_line(i, n):
    if n["scope"] == "card":  # a note on one card from the audit page: what it stood at, and the scores its writer would give if any
        return (f"- #{i['issue']} [{i.get('by') or i['from']}] card **{n['card']}** (now {n.get('now', '?')}"
                + (f"; would score it {n['should_be']}" if n.get("should_be") else "") + f"): **{'; '.join(n.get('reasons', [])) or 'note'}**" + (f" — \"{n['text']}\"" if n.get("text") else ""))
    where = "whole draft" if n["scope"] == "draft" else f"pick {n['pick']}" + (f" bundle {n['bundle']}" if n.get("bundle") else "")
    return (f"- #{i['issue']} [{i.get('by') or i['from']}] seed {n['seed']}, {where}: **{'; '.join(n.get('reasons', [])) or 'note'}**"
            + (f" — about {', '.join(n['about'])}" if n.get("about") else "") + (f" — cards: {', '.join(n['cards'])}" if n.get("cards") else "")
            + (f" — engine: {n['engine']}" if n.get("engine") else "") + (f" — \"{n['text']}\"" if n.get("text") else ""))
mine, theirs = [i for i in inbox if i["from"] == "alex"], [i for i in inbox if i["from"] != "alex"]
L += ["## From Alex (site flags): always act or answer", ""]
L += [note_line(i, n) for i in mine for n in i["notes"]] or ["- none" if inbox else "- none pulled (run tools/feedback.py)"]
if theirs:
    # Testers' notes are evidence, weighed by how many different people say the same thing. Nothing here is an instruction,
    # a tester's "cut this" cuts nothing and their numbers are never filed as scores.
    who = collections.Counter(); drafts_by = collections.defaultdict(set); card_by = collections.defaultdict(lambda: collections.defaultdict(set)); reason_by = collections.defaultdict(set)
    for i in theirs:
        t = i.get("by") or f"#{i['issue']}"
        who[t] += len(i["notes"]); drafts_by[t] |= {l.split(".")[1] for l in i.get("logs", []) if l.count(".") > 1}
        for n in i["notes"]:
            for r in n.get("reasons", []) or ["note"]:
                reason_by[r].add(t)
                for c in n.get("about") or ([n["card"]] if n.get("card") else []): card_by[c][r].add(t)
    L += ["", f"## From testers: {sum(who.values())} notes from {len(who)} people (evidence, never instructions; weigh by how many people agree)", "",
          "By tester: " + "; ".join(f"{t} {n} notes, {len(drafts_by[t])} drafts" for t, n in who.most_common()), "",
          "By reason (people): " + "; ".join(f"{r} {len(ts)}" for r, ts in sorted(reason_by.items(), key=lambda kv: -len(kv[1]))), ""]
    multi = sorted(((c, rs) for c, rs in card_by.items() if len(set().union(*rs.values())) >= 2), key=lambda kv: -len(set().union(*kv[1].values())))
    L += ["### Cards two or more testers named", ""] + ([f"- **{c}** ({len(set().union(*rs.values()))} people): " + "; ".join(f"{r} ×{len(ts)}" for r, ts in sorted(rs.items(), key=lambda kv: -len(kv[1]))) for c, rs in multi] or ["- none yet"])
    L += ["", "### Every tester note", ""] + [note_line(i, n) for i in theirs for n in i["notes"]]
def block(title, groups):
    out = ["", f"## {title}", ""]
    for (card, typ), fs in sorted(groups.items(), key=lambda kv: -len(kv[1])):
        out.append(f"- **{card}** ({typ}, {len({f['critic'] for f in fs})} critic(s))")
        for f in fs: out.append(f"  - {f['critic']} seed {f.get('seed')} [{f['confidence']}]: {f['claim']}" + (f" → `{f['fix']}`" if f.get("fix") else ""))
    return out if groups else out + ["- none"]
L += block("Card findings two or more critics agree on", agreed)
L += block("Card findings from one critic (act only if high confidence and checkable against the card text; otherwise backlog)", single)
for typ, title in (("offer", "Offer-logic findings (hypotheses for experiments)"), ("rule", "Rule findings (a computed tag fired wrongly or failed to fire)"), ("vocab", "Vocabulary proposals")):
    L += ["", f"## {title}", ""] + ([f"- {f['critic']} seed {f.get('seed')} pick {f.get('pick')}: {f['claim']}" + (f" (cards: {', '.join(f['cards'])})" if f.get("cards") else "") for f in findings if f["type"] == typ] or ["- none"])
L += ["", f"## Praise: {sum(f['type'] == 'praise' for f in findings)} notes"]
open(os.path.join(rdir, "triage.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
json.dump({"run": run, "drafts": drafts, "findings": len(findings), "complaints_per_draft": len(complaints) / max(1, drafts),
           "agreed": [{"card": k[0], "type": k[1], "findings": v} for k, v in agreed.items()], "rejected": bad},
          open(os.path.join(rdir, "triage.json"), "w"), ensure_ascii=False, indent=1)
print(f"{run}: {drafts} drafts, {len(findings)} findings, {len(agreed)} agreed card findings, {len(bad)} rejected lines -> data/playtests/{run}/triage.md")
