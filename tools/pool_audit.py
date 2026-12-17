#!/usr/bin/env python3
"""Whole-pool score audit: auditors read every card with the mtg-design-principles skill and score it blind.
Alex, 11 Dec 2026: "have a set of agent auditors use the /mtg-design-principles skill to evaluate the supported +
unsupported scores of every card in the pool, rescoring whenever possible".

  python3 tools/pool_audit.py sheets RUN [--size 100] [--sample N] [--seed S] [--only FILE]
      data/rescore/RUN/sheets/B001.md ...: cards with rules text and what they look for; no scores anywhere.
      data/rescore/RUN/key.json: what each sheet line is and what it scores today (never shown to an auditor).
      --sample N: a pilot of N random cards plus Alex's own scored cards that the scoring guide does not name.
      --only FILE: an aimed audit of the cards named in FILE (one name a line), with Alex's own gapped cards as checks.
  python3 tools/pool_audit.py second RUN A_DIR
      data/rescore/RUN/sheets2/C001.md ...: the cards where the first auditor and today's scores differ, for a second auditor.
  python3 tools/pool_audit.py compare RUN DIR [DIR ...]
      How each set of answers sits against today's scores, against Alex's hidden scores, and against each other.
  python3 tools/pool_audit.py third RUN A_DIR --tilt
      Sheets D001... in RUN/sheets3/ for cards that ask for something, have two equal scores, and that one auditor
      left so. Their answers go in B_DIR beside the second read; apply --tilt then opens the gap where the new
      auditor names a reason for one.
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
# has:creature+not:human was on the sheets of pool-002 as what mutate cards look for; nearly every creature meets it, so
# it is no reason for a gap and started threads any creature continued (critic C02, cycle 017).
ok_need = lambda t: (t in vocab["needs"] or t.startswith(("tribe-", "devotion-", "card:", "has:"))) and t != "has:creature+not:human"
alias = lambda t: vocab.get("aliases", {}).get(t, t)
guide = open(P("docs", "scoring-guide.md"), encoding="utf-8").read()
kind = lambda c: "land" if c.get("land") else "creature" if c.get("creature") else "spell" if any(t in c["type"].split(" // ")[0] for t in ("Instant", "Sorcery")) else "permanent"
head = lambda c: f"{c['name']} {c.get('cost', '')} — {c['type']}" + (f" — {c['pt'][0]}/{c['pt'][1]}" if c.get("pt") and c["pt"][0] is not None else "") + f" [{c['rarity']}]"
text = lambda c: (c.get("text") or "(no rules text)").replace("\n", " / ")
ENG = json.load(open(P("data", ".needs-engine.json"))) if os.path.exists(P("data", ".needs-engine.json")) else None
def looks_for(c):
    # With `node tools/needs_export.mjs` run first, the line is what the engine asks for after its text rules (what the
    # audit page shows), joined needs spelled out: has:goblin|goblin_token+sacrifice = Goblin cards ... to sacrifice.
    if ENG and c["name"] in ENG:
        e = ENG[c["name"]]; w = lambda t: t + (" = " + e["words"][t] if t in e["words"] and ("|" in t or t.count("+") > 1 or "token" in t) else "")
        return ", ".join([w(t) for t in e["gap"]] + [f"({w(t)})" for t in e["want"]]) or "-"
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
    size, sample, seed, only = int(opt("--size", 100)), opt("--sample"), int(opt("--seed", 1)), opt("--only")
    run = args[0]
    pool = [c for c in cards]
    if only:
        # An aimed audit: the cards named in a file (tools/rescore_queue.py --gaps writes one), with Alex's own scored
        # cards that the guide does not name mixed in unmarked, as the check on the auditors.
        names = {l.split("|")[0].strip() for l in open(only, encoding="utf-8") if l.strip() and not l.startswith("#")}
        pool = [c for c in pool if c["name"] in names or (c.get("reviewed") and c["name"].split(" // ")[0] not in guide and c.get("ps", 0) > c.get("pu", 0))]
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

elif cmd in ("second", "third", "compare", "apply"):
    out_path = opt("--out"); size = int(opt("--size", 100)); TILT = "--tilt" in args
    if TILT: args.remove("--tilt")
    WIDE = "--wide" in args
    if WIDE: args.remove("--wide")
    run, dirs = args[0], args[1:]
    keyfull = json.load(open(P("data", "rescore", run, "key.json")))
    key = {cid: v["name"] for cid, v in keyfull.items()}
    cur = {v["name"]: v for v in keyfull.values()}
    k2p = P("data", "rescore", run, "key2.json")
    key2 = json.load(open(k2p)) if os.path.exists(k2p) else {}
    k3p = P("data", "rescore", run, "key3.json")
    if os.path.exists(k3p) and cmd != "third": key2 = {**key2, **json.load(open(k3p))}
    sets = []
    for d in dirs:
        ans, bad = read_answers(d, {**key, **key2})
        sets.append(ans)
        missing = [n for n in cur if n not in ans] if d == dirs[0] else []
        print(f"{d}: {len(ans)} cards read" + (f", {len(bad)} lines unreadable" if bad else "") + (f", {len(missing)} cards unanswered" if missing else ""))
        for b in bad[:12]: print("   ", b)
    A = sets[0]
    differs = lambda n: n in A and not cur[n]["reviewed"] and (A[n][0] != cur[n]["pu"] or A[n][1] != cur[n]["ps"])
    # With --tilt an uncommon, rare or mythic comes down only when two auditors say two or more lower, so a first read of
    # exactly one lower with the same gap cannot change anything: it needs no second read.
    moot = lambda n: TILT and n in by and by[n]["rarity"] in ("uncommon", "rare", "mythic") and A[n][0] == cur[n]["pu"] - 1 and A[n][1] - A[n][0] == cur[n]["ps"] - cur[n]["pu"]

    if cmd == "second":
        chosen = [by[n] for n in cur if differs(n) and n in by and not moot(n)]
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

    elif cmd == "third":
        # Cards that ask for something and have two equal scores, where one read left them so: the first auditor agreed
        # with today's score, or (with --tilt) said one lower and flat, which changes nothing. Alex, 15 Dec 2026: "if a
        # card has needs it should not have the same two scores". A second auditor reads them, and the gap opens when
        # that one names a reason for it (the same tie-break as every other card with --tilt).
        asks = lambda n: bool(ENG and ENG.get(n, {}).get("gap"))
        chosen = [by[n] for n in cur if n in by and n in A and not cur[n]["reviewed"] and not by[n].get("land") and asks(n) and cur[n]["pu"] == cur[n]["ps"]
                  and ((A[n][0] == cur[n]["pu"] and A[n][1] == cur[n]["ps"]) or moot(n))]
        chosen.sort(key=lambda c: hashlib.md5(("3" + c["name"]).encode()).hexdigest())
        json.dump(write_sheets(run, "sheets3", "D", chosen, size), open(k3p, "w"), ensure_ascii=False, indent=0)
        print(f"{len(chosen)} cards with a need and two equal scores that one auditor left so -> data/rescore/{run}/sheets3/ ({-(-len(chosen) // size)} sheets)")

    else:  # apply
        B = sets[1] if len(sets) > 1 else {}
        lines, confirmed, waiting, tally = [], [], [], collections.Counter()
        # Support level (docs/card-evaluation.md, section 5): an auditor writes n=1, 3, 5 or 7 at the head of `why` for a
        # card with a gap. It is written to the card (supn=) when the auditors who read it agree.
        LV = lambda v: (lambda m: int(m.group(1)) if m and int(m.group(1)) in (1, 3, 5, 7) else None)(re.search(r"\bn\s*=\s*(\d)\b", v[3] or ""))
        levels = {}
        for n, k in cur.items():
            if n not in A or k["reviewed"]: continue
            la, lb = LV(A[n]), (LV(B[n]) if n in B else None)
            if la and lb: tally["support level: two auditors " + ("agree" if la == lb else "differ (not written)")] += 1
            if la and (lb is None or la == lb) and (A[n][1] > A[n][0] or (n in B and B[n][1] > B[n][0])): levels[n] = la
        for n, k in cur.items():
            if n not in A: tally["unanswered"] += 1; continue
            a = A[n]
            if k["reviewed"]: tally["Alex's own (left alone)"] += 1; confirmed.append(f"{n} | {a[0]} {a[1]} | Alex's own score stands; the auditor, not knowing it, said {a[0]}/{a[1]}: {a[3]}"); continue
            if a[0] == k["pu"] and a[1] == k["ps"] and not (TILT and n in B): tally["confirmed by the first auditor"] += 1; confirmed.append(f"{n} | {a[0]} {a[1]} | {a[3]}"); continue
            if n not in B and moot(n): tally["kept: one auditor a point lower, which does not bring an uncommon, rare or mythic down"] += 1; confirmed.append(f"{n} | {k['pu']} {k['ps']} | one auditor said {a[0]}/{a[1]}; an uncommon, rare or mythic comes down only when two auditors say two or more lower. {a[3]}"); continue
            if n not in B: tally["waiting for a second auditor"] += 1; waiting.append(n); continue
            b = B[n]
            pu = int(statistics.median([k["pu"], a[0], b[0]])); ps = max(pu, int(statistics.median([k["ps"], a[1], b[1]])))
            if TILT:
                # Second audit (Alex, 15 Dec 2026: "downshifting commons when appropriate and upshifting uncommons, rares, and
                # mythics"; "if a card has needs it should not have the same two scores"). The median still decides, with two
                # tie-breaks: an uncommon, rare or mythic goes up one step when one auditor says higher and the other does not
                # say lower, and comes down only when both say two or more lower; and the gap of a card that asks for
                # something opens the same way. Commons move only on the median. Measured on the pilot (230 cards, three
                # pairs of auditors): commons 3.26 to 2.9, uncommons 3.52 to 3.7, rares 3.80 to 4.2, all 3.68 to 3.75-3.84.
                def up(cur, x, y):
                    lo, hi = min(x, y), max(x, y); m = int(statistics.median([cur, x, y]))
                    return max(m, min(hi, max(lo, cur) + 1)) if lo >= cur and hi > cur else m
                if by[n]["rarity"] in ("uncommon", "rare", "mythic"):
                    pu = up(k["pu"], a[0], b[0])
                    # ...and comes down only when both auditors put it two or more lower: a plain overrating, not a tie.
                    if pu < k["pu"] and max(a[0], b[0]) > k["pu"] - 2: pu = k["pu"]
                asks = bool(a[2] or b[2] or (ENG and (ENG.get(n, {}).get("gap") or ENG.get(n, {}).get("want"))))
                gaps = (k["ps"] - k["pu"], a[1] - a[0], b[1] - b[0])
                gap = up(*gaps) if asks else int(statistics.median(gaps))
                # The supported score does not pass the highest supported vote: when the tie-break keeps an uncommon's
                # unsupported score above both auditors', the wider gap they gave does not stack on top of it. But a gap
                # the votes opened stays at least one point wide, so the card does not end with two equal scores.
                ps = min(10, max(pu + (1 if gap > 0 else 0), min(pu + max(0, gap), max(k["ps"], a[1], b[1]))))
                # --wide (Alex, 17 Dec 2026, asked whether one auditor's wider gap should stand when the other does not
                # narrow it by more than a point: "I think that makes sense personally"). In the first gap audit 366 cards
                # had two auditors within a point of each other on a wider gap than the card ended with, nearly always by
                # putting the unsupported score one lower (Forging the Anchor 2/4, both said 1/4), and the rule that an
                # uncommon, rare or mythic comes down only on two votes of two or more kept the old number. With --wide
                # the pair of the auditor who gave the wider gap is taken as written.
                if WIDE and asks:
                    ga, gb = a[1] - a[0], b[1] - b[0]; hi, lo = max(ga, gb), min(ga, gb)
                    if hi > ps - pu and lo >= hi - 1:
                        w = a if (ga > gb or (ga == gb and abs(a[0] - k["pu"]) <= abs(b[0] - k["pu"]))) else b
                        pu, ps = w[0], w[1]; tally["gap: one auditor's wider gap stands (the other within a point)"] += 1
            votes = f"{a[0]}/{a[1]} {b[0]}/{b[1]}"
            why = (a if (a[0], a[1]) == (pu, ps) or (b[0], b[1]) != (pu, ps) else b)[3]   # the reason of an auditor who gave the final numbers
            if pu == k["pu"] and ps == k["ps"]:
                tally["kept: the second auditor sided with today's score"] += 1
                confirmed.append(f"{n} | {pu} {ps} | two auditors said {votes}; with the old score as the third vote it stays. {(b if (b[0], b[1]) == (pu, ps) else a)[3]}"); continue
            ops = [f"pu={pu}", f"ps={ps}"]
            if ps > pu:
                named = collections.Counter(t for v in (a[2], b[2], k["needs"]) for t in set(v) if ok_need(t))
                needs = [t for t, c in named.items() if c >= 2] or [t for t in dict.fromkeys(a[2] + b[2]) if ok_need(t)] or [t for t in by[n].get("rneeds", [])]
                # A need the auditors named that the needs list lacks but the engine already asks this card for by its own
                # text rules (tapper, graveyard-ability) is the reason for the gap: the build closes a gap on a card with
                # no need written on it, so it is written. Failing that, what the engine reads the gap from.
                eng = [t for t in (ENG.get(n, {}).get("gap", []) + ENG.get(n, {}).get("want", []) if ENG else []) if t not in ("fixing", "ramp", "creatures", "has:creature+not:human")]
                if not needs and eng:
                    needs = [t for t in dict.fromkeys(a[2] + b[2]) if t in eng] or eng[:2]
                    tally["gap kept on a need the engine reads from the card's text"] += 1
                if not needs: tally["gap dropped: no need named for it"] += 1; ps = pu; ops = [f"pu={pu}", f"ps={ps}"]
                else: ops.append("needs=" + ",".join(needs))
                if pu == k["pu"] and ps == k["ps"]: confirmed.append(f"{n} | {pu} {ps} | two auditors said {votes}; no need could be named for a gap. {why}"); continue
            tally["re-scored"] += 1
            if abs(pu - k["pu"]) >= 2 or abs(ps - k["ps"]) >= 2: tally["  of those, by 2 or more"] += 1
            if n in levels and ps > pu: ops.append(f"supn={levels.pop(n)}")
            lines.append(f"{n} | {' '.join(ops)} | audit: {votes} (was {k['pu']}/{k['ps']}); {why.replace(' | ', ' / ').replace('#', 'no. ')}")
        # Cards whose scores stand but whose support level the auditors gave: the level alone is written.
        for n, lv in levels.items():
            if cur[n]["ps"] > cur[n]["pu"]: lines.append(f"{n} | supn={lv} | audit: support level {lv} ({ {1: 'fetches what it needs', 3: 'needs one at a time', 5: 'counts them', 7: 'needs a steady flow'}[lv] }); scores stand"); tally["support level written, scores unchanged"] += 1
        for t, c in tally.items(): print(f"  {c:6d}  {t}")
        d = P("data", "rescore", run)
        as_of = os.path.splitext(os.path.basename(out_path))[0] if out_path else ""
        open(os.path.join(d, "confirmed.txt"), "w", encoding="utf-8").write("# Cards the pool audit left as they were, with the auditor's reason. Card | pu ps | why\n" + (f"# as of: {as_of}\n" if as_of else "") + "\n".join(confirmed) + "\n")
        if out_path:
            open(P(out_path) if not os.path.isabs(out_path) else out_path, "w", encoding="utf-8").write(
                f"# Pool audit {run}: every card read blind by auditors using the mtg-design-principles skill (docs/pool-audit-brief.md).\n"
                "# Each score is the median of three votes: the old score and two auditors" + (" (with --tilt: uncommons, rares and mythics go up a step, and a gap opens on a card with needs, when one auditor says so and the other does not say the opposite)" if TILT else "") + ". Card | ops | audit: votes (was old); the auditor's reason\n" + "\n".join(lines) + "\n")
            print(f"{len(lines)} fix lines -> {out_path}; {len(confirmed)} reasons -> data/rescore/{run}/confirmed.txt")
else:
    print(__doc__)
