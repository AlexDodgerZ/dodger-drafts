#!/usr/bin/env python3
"""Whole-pool score audit: auditors read every card with the mtg-design-principles skill and score it blind.
Alex, 11 Dec 2026: "have a set of agent auditors use the /mtg-design-principles skill to evaluate the supported +
unsupported scores of every card in the pool, rescoring whenever possible".

  python3 tools/pool_audit.py sheets RUN [--size 100] [--sample N] [--seed S]
      data/rescore/RUN/sheets/B001.md ...: cards with rules text and what they look for; no scores anywhere.
      data/rescore/RUN/key.json: what each sheet line is and what it scores today (never shown to an auditor).
      --sample N: a pilot of N random cards plus Alex's own scored cards that the scoring guide does not name.
  python3 tools/pool_audit.py second RUN A_DIR
      data/rescore/RUN/sheets2/C001.md ...: the cards where the first auditor and today's scores differ, for a second auditor.
  python3 tools/pool_audit.py compare RUN DIR [DIR ...]
      How each set of answers sits against today's scores, against Alex's hidden scores, and against each other.
  python3 tools/pool_audit.py apply RUN A_DIR [B_DIR] --out data/fixes/pool-audit-NNN.txt
      Three votes a card: today's score, the first auditor, the second auditor. Each score becomes the median.
      A card the first auditor agreed with is confirmed and gets no second vote. Alex's own scores never change.
      Writes fix lines (applied on the next rebuild by tools/apply_rules.py) and RUN/confirmed.txt (the auditor's
      reason for every card left as it was: shown on the audit page).

Answer files: DIR/B001.txt, one line per card:   ID | pu ps | need, need | why
"""
import collections, hashlib, json, os, random, re, statistics, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")
P = lambda *a: os.path.join(ROOT, *a)
args = sys.argv[1:]
def opt(name, d=None):
    if name in args:
        i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
    return d

cards = json.load(open(P("data", "cards.json")))
by = {c["name"]: c for c in cards}
vocab = json.load(open(P("data", "tags-v1.json")))
ok_need = lambda t: t in vocab["needs"] or t.startswith(("tribe-", "devotion-", "card:", "has:"))
alias = lambda t: vocab.get("aliases", {}).get(t, t)
guide = open(P("docs", "scoring-guide.md"), encoding="utf-8").read()
kind = lambda c: "land" if c.get("land") else "creature" if c.get("creature") else "spell" if any(t in c["type"].split(" // ")[0] for t in ("Instant", "Sorcery")) else "permanent"
head = lambda c: f"{c['name']} {c.get('cost', '')} — {c['type']}" + (f" — {c['pt'][0]}/{c['pt'][1]}" if c.get("pt") and c["pt"][0] is not None else "") + f" [{c['rarity']}]"
text = lambda c: (c.get("text") or "(no rules text)").replace("\n", " / ")
def looks_for(c):
    hard = list(dict.fromkeys(list(c.get("needs", [])) + list(c.get("rneeds", []))))
    soft = [t for t in c.get("rwants", []) if t not in hard]
    return ", ".join(hard + [f"({t})" for t in soft]) or "-"

def write_sheets(run, sub, prefix, chosen, size):
    d = P("data", "rescore", run, sub); os.makedirs(d, exist_ok=True)
    key = {}
    for n in range(0, len(chosen), size):
        sid = f"{prefix}{n // size + 1:03d}"
        L = [f"# Sheet {sid}", "", "One answer line per card:  ID | unsupported supported | need, need | why", ""]
        for k, c in enumerate(chosen[n:n + size], 1):
            cid = f"{sid}-{k:03d}"
            key[cid] = c["name"]
            L += [f"## {cid} · {head(c)}", text(c), f"looks for: {looks_for(c)}", ""]
        open(os.path.join(d, sid + ".md"), "w", encoding="utf-8").write("\n".join(L))
    return key

def read_answers(d, key):
    """{card name: (pu, ps, [needs], why)} from every answer file in d; lines it cannot read are reported."""
    out, bad = {}, []
    for f in sorted(os.listdir(d)):
        if not f.endswith(".txt"): continue
        for n, raw in enumerate(open(os.path.join(d, f), encoding="utf-8"), 1):
            line = raw.strip()
            if not line or line.startswith("#"): continue
            p = [x.strip() for x in line.split(" | ")]
            if len(p) < 2: p = [x.strip() for x in line.split("|")]
            m = re.match(r"^(\d+)\D+(\d+)$", p[1]) if len(p) > 1 else None
            name = key.get(p[0])
            if not name or not m: bad.append(f"{f}:{n} {line[:70]}"); continue
            pu, ps = int(m.group(1)), int(m.group(2))
            if not (1 <= pu <= 10 and 1 <= ps <= 10) or ps < pu: bad.append(f"{f}:{n} scores out of order: {line[:70]}"); continue
            needs = []
            for t in (p[2] if len(p) > 2 else "").split(","):
                t = t.strip()
                if not t or t == "-": continue
                if t.startswith("_") and needs and needs[-1].startswith("card:"): needs[-1] += "," + t   # a card name with a comma in it
                else: needs.append(alias(t))
            out[name] = (pu, ps, needs, " | ".join(p[3:]).strip() if len(p) > 3 else "")
    return out, bad

cmd = args.pop(0) if args else ""
if cmd == "sheets":
    size, sample, seed = int(opt("--size", 100)), opt("--sample"), int(opt("--seed", 1))
    run = args[0]
    pool = [c for c in cards]
    if sample:
        rnd = random.Random(seed)
        # Alex's own scores are the measure. The ones the guide names are anchors every auditor has read; the rest go in unmarked.
        checks = [c for c in pool if c.get("reviewed") and c["name"].split(" // ")[0] not in guide]
        rest = [c for c in pool if not c.get("reviewed")]
        pool = rnd.sample(rest, int(sample)) + checks
        rnd.shuffle(pool)
    else:
        # Like next to like, so near-identical cards are read together: kind, then color, then mana value.
        pool.sort(key=lambda c: (["creature", "spell", "permanent", "land"].index(kind(c)), "".join(c.get("colors", [])) or "~", c.get("cmc", 0), c["name"]))
    key = write_sheets(run, "sheets", "B", pool, size)
    full = {cid: {"name": n, "pu": by[n]["pu"], "ps": by[n]["ps"], "needs": by[n].get("needs", []), "reviewed": by[n].get("reviewed")} for cid, n in key.items()}
    json.dump(full, open(P("data", "rescore", run, "key.json"), "w"), ensure_ascii=False, indent=0)
    # The needs an auditor may name under a gap, in a few lines instead of the whole tag file.
    L = ["# Needs you can name under a gap", "", "A tag from this list, or: tribe-<type> (tribe-elf, tribe-rogue|pirate, tribe-any), devotion-<W|U|B|R|G>, card:Card_Name, has:<type>+mv<=N (has:artifact+mv<=1, has:creature+pow>=4).", ""]
    L += [f"- `{t}`: {d}" for t, d in vocab["needs"].items() if not t.startswith("devotion-")]
    open(P("data", "rescore", run, "needs.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
    print(f"{len(key)} cards in {-(-len(key) // size)} sheets -> data/rescore/{run}/sheets/")

elif cmd in ("second", "compare", "apply"):
    out_path = opt("--out"); size = int(opt("--size", 100))
    run, dirs = args[0], args[1:]
    keyfull = json.load(open(P("data", "rescore", run, "key.json")))
    key = {cid: v["name"] for cid, v in keyfull.items()}
    cur = {v["name"]: v for v in keyfull.values()}
    k2p = P("data", "rescore", run, "key2.json")
    key2 = json.load(open(k2p)) if os.path.exists(k2p) else {}
    sets = []
    for d in dirs:
        ans, bad = read_answers(d, {**key, **key2})
        sets.append(ans)
        missing = [n for n in cur if n not in ans] if d == dirs[0] else []
        print(f"{d}: {len(ans)} cards read" + (f", {len(bad)} lines unreadable" if bad else "") + (f", {len(missing)} cards unanswered" if missing else ""))
        for b in bad[:12]: print("   ", b)
    A = sets[0]
    differs = lambda n: n in A and not cur[n]["reviewed"] and (A[n][0] != cur[n]["pu"] or A[n][1] != cur[n]["ps"])

    if cmd == "second":
        chosen = [by[n] for n in cur if differs(n) and n in by]
        chosen.sort(key=lambda c: hashlib.md5(c["name"].encode()).hexdigest())   # a different order and different neighbours from the first read
        json.dump(write_sheets(run, "sheets2", "C", chosen, size), open(k2p, "w"), ensure_ascii=False, indent=0)
        print(f"{len(chosen)} cards the first auditor scored differently -> data/rescore/{run}/sheets2/ ({-(-len(chosen) // size)} sheets)")

    elif cmd == "compare":
        def stats(pairs, label):
            if not pairs: return
            du = [a[0] - b[0] for a, b in pairs]; ds = [a[1] - b[1] for a, b in pairs]
            same = sum(1 for x, y in zip(du, ds) if x == 0 and y == 0)
            w1 = sum(1 for x, y in zip(du, ds) if abs(x) <= 1 and abs(y) <= 1)
            print(f"  {label}: n={len(pairs)}  both scores the same {same / len(pairs):.0%}, both within 1 {w1 / len(pairs):.0%};"
                  f"  alone: off by {statistics.mean(map(abs, du)):.2f} on average (bias {statistics.mean(du):+.2f});  supported: {statistics.mean(map(abs, ds)):.2f} ({statistics.mean(ds):+.2f})")
        for d, ans in zip(dirs, sets):
            print(d)
            stats([(ans[n][:2], (cur[n]["pu"], cur[n]["ps"])) for n in ans if n in cur and not cur[n]["reviewed"]], "against today's scores")
            stats([(ans[n][:2], (cur[n]["pu"], cur[n]["ps"])) for n in ans if n in cur and cur[n]["reviewed"]], "against Alex's own scores (hidden in the sheet)")
            gaps = sum(1 for n in ans if ans[n][1] > ans[n][0]); print(f"  gives a gap on {gaps / max(1, len(ans)):.0%} of cards (today {sum(1 for n in ans if n in cur and cur[n]['ps'] > cur[n]['pu']) / max(1, len(ans)):.0%});"
                  f" gap with no usable need: {sum(1 for n in ans if ans[n][1] > ans[n][0] and not any(ok_need(t) for t in ans[n][2]))}")
            for n in ans:
                if n in cur and cur[n]["reviewed"]: print(f"     Alex {cur[n]['pu']}/{cur[n]['ps']}  auditor {ans[n][0]}/{ans[n][1]}  {n}")
        for i in range(len(sets)):
            for j in range(i + 1, len(sets)):
                print(f"{dirs[i]} against {dirs[j]}"); stats([(sets[i][n][:2], sets[j][n][:2]) for n in sets[i] if n in sets[j]], "one against the other")

    else:  # apply
        B = sets[1] if len(sets) > 1 else {}
        lines, confirmed, waiting, tally = [], [], [], collections.Counter()
        for n, k in cur.items():
            if n not in A: tally["unanswered"] += 1; continue
            a = A[n]
            if k["reviewed"]: tally["Alex's own (left alone)"] += 1; confirmed.append(f"{n} | {a[0]} {a[1]} | Alex's own score stands; the auditor, not knowing it, said {a[0]}/{a[1]}: {a[3]}"); continue
            if a[0] == k["pu"] and a[1] == k["ps"]: tally["confirmed by the first auditor"] += 1; confirmed.append(f"{n} | {a[0]} {a[1]} | {a[3]}"); continue
            if n not in B: tally["waiting for a second auditor"] += 1; waiting.append(n); continue
            b = B[n]
            pu = int(statistics.median([k["pu"], a[0], b[0]])); ps = max(pu, int(statistics.median([k["ps"], a[1], b[1]])))
            votes = f"{a[0]}/{a[1]} {b[0]}/{b[1]}"
            why = (a if (a[0], a[1]) == (pu, ps) or (b[0], b[1]) != (pu, ps) else b)[3]   # the reason of an auditor who gave the final numbers
            if pu == k["pu"] and ps == k["ps"]:
                tally["kept: the second auditor sided with today's score"] += 1
                confirmed.append(f"{n} | {pu} {ps} | two auditors said {votes}; the median with the old score is the old score. {(b if (b[0], b[1]) == (pu, ps) else a)[3]}"); continue
            ops = [f"pu={pu}", f"ps={ps}"]
            if ps > pu:
                named = collections.Counter(t for v in (a[2], b[2], k["needs"]) for t in set(v) if ok_need(t))
                needs = [t for t, c in named.items() if c >= 2] or [t for t in dict.fromkeys(a[2] + b[2]) if ok_need(t)] or [t for t in by[n].get("rneeds", [])]
                if not needs: tally["gap dropped: no need named for it"] += 1; ps = pu; ops = [f"pu={pu}", f"ps={ps}"]
                else: ops.append("needs=" + ",".join(needs))
                if pu == k["pu"] and ps == k["ps"]: confirmed.append(f"{n} | {pu} {ps} | two auditors said {votes}; no need could be named for a gap. {why}"); continue
            tally["re-scored"] += 1
            if abs(pu - k["pu"]) >= 2 or abs(ps - k["ps"]) >= 2: tally["  of those, by 2 or more"] += 1
            lines.append(f"{n} | {' '.join(ops)} | audit: {votes} (was {k['pu']}/{k['ps']}); {why.replace(' | ', ' / ').replace('#', 'no. ')}")
        for t, c in tally.items(): print(f"  {c:6d}  {t}")
        d = P("data", "rescore", run)
        as_of = os.path.splitext(os.path.basename(out_path))[0] if out_path else ""
        open(os.path.join(d, "confirmed.txt"), "w", encoding="utf-8").write("# Cards the pool audit left as they were, with the auditor's reason. Card | pu ps | why\n" + (f"# as of: {as_of}\n" if as_of else "") + "\n".join(confirmed) + "\n")
        if out_path:
            open(P(out_path) if not os.path.isabs(out_path) else out_path, "w", encoding="utf-8").write(
                f"# Pool audit {run}: every card read blind by auditors using the mtg-design-principles skill (docs/pool-audit-brief.md).\n"
                "# Each score is the median of three votes: the old score and two auditors. Card | ops | audit: votes (was old); the auditor's reason\n" + "\n".join(lines) + "\n")
            print(f"{len(lines)} fix lines -> {out_path}; {len(confirmed)} reasons -> data/rescore/{run}/confirmed.txt")
else:
    print(__doc__)
