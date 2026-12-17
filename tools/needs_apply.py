#!/usr/bin/env python3
"""The needs reading pass on a card list: data/needs/read.txt -> each card's `rneeds` and `rwants`.

What a reader, going by the rules text alone, says a card looks for (tools/needs_pass.mjs, docs/needs-brief.md).
`rneeds`: the card is clearly worse without it (it should not be offered alone). `rwants`: fine alone, but the text points at it.
Neither touches the card's scores or the needs its gap rests on. Tags the engine cannot match are dropped here and listed in
data/needs/ideas.json by the merge step. Alex's own examples are never touched.

Called by tools/apply_rules.py on every rebuild; also runs alone:  needs_apply.py IN.json OUT.json"""
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")
# A joined need: terms joined with +; a term is a word (type, creature type, keyword, color, tag, x_token), alternatives
# joined with |, optionally "not:" in front, or a comparison on mv, pow or tou (engine/engine.js, parseHas).
_W = r"(not:)?[a-z][a-z0-9_'-]*(\|[a-z][a-z0-9_'-]*)*"
HAS = re.compile(r"^has:(" + _W + r"|(mv|pow|tou)(<=|>=|=)\d+)(\+(" + _W + r"|(mv|pow|tou)(<=|>=|=)\d+))*$")
NOT_WANTS = {"lands", "cheap-creature", "fixing"}   # facts about a card, not things a card looks for (noncreature and evasion left this list on 17 Dec 2026: both are needs the engine matches, and 249 readings of "noncreature" were being dropped, leaving those cards asking for instants and sorceries only)

def read_lines(path):
    out = {}
    if not os.path.exists(path): return out
    for l in open(path, encoding="utf-8"):
        if not l.strip() or l.startswith("#"): continue
        p = [x.strip() for x in l.rstrip("\n").split(" | ")]
        if len(p) < 3 or not p[1].lower().startswith("need:") or not p[2].lower().startswith("want:"): continue
        def lst(s):
            out = []
            for t in s.split(":", 1)[1].split(","):
                t = t.strip()
                if not t or t == "-": continue
                if t.startswith("_") and out and out[-1].startswith("card:"): out[-1] += "," + t   # a card name with a comma in it
                else: out.append(t)
            return out
        lv = next((x.split(":", 1)[1].strip() for x in p[3:] if x.lower().startswith("n:")), "")
        out[p[0]] = (lst(p[1]), lst(p[2]), int(lv) if lv in ("1", "3", "5", "7") else None)
    return out

# Ideas readers wrote after a question mark that a tag now covers (the tag steward adds a line when it adopts one).
IDEAS = [(r"\baura", "auras"), (r"\barcane\b", "tribe-arcane"), (r"cycl", "cycling"), (r"treasure", "treasure"), (r"defender", "defender"),
         (r"multicolou?red creature", "has:creature+gold"), (r"multicolou?red|\bgold\b", "gold"),
         (r"many creature types|different (creature )?types", None),   # wants variety, the opposite of a tribe
         (r"shar(e|ing|ed) (a |one )?(creature )?types?|of one (creature )?type|same (creature )?type|creature-type payoff", "tribe-any"),
         # Adopted in cycle 006 (tag steward): new tags, and ideas an existing tag or a has: condition already says.
         (r"colorless (creature|spell|permanent|card)", "colorless"), (r"untap", "untap"), (r"instants? and flash|instant-speed|flash (card|creature|spell)", "flash"),
         (r"exhaust", "has:card+exhaust"), (r"activated abilit", "activated-ability"), (r"\bdice\b|\bd20\b|die roll", "dice"),
         (r"empty(ing)? (your )?hand|hellbent", "discard"), (r"energy", "energy"),
         (r"card types in (your )?graveyard|lands? (cards? )?in (your )?graveyard", "mill"),
         (r"high mana value|mana value 5 or (more|greater)", "has:card+mv>=5"), (r"mana value 4 or (more|greater)", "has:card+mv>=4"),
         (r"\brooms?\b", "has:room"), (r"\bbattles?\b", "has:battle"), (r"\bsagas?\b", "has:saga"),
         (r"(deathtouch|trample|haste|vigilance|menace|lifelink|reach|flash|hexproof|indestructible) creatures?|creatures? with (deathtouch|trample|haste|vigilance|menace|lifelink|reach|flash|hexproof|indestructible)$", lambda m: "has:creature+" + (m.group(1) or m.group(2)).lower()),
         (r"(first|double) strike", lambda m: "has:creature+" + m.group(1).lower() + "_strike"),
         (r"\b(white|blue|black|red|green) creatures?$", lambda m: "has:creature+" + m.group(1).lower()),
         (r"snow lands?", "has:land+snow"), (r"counters? (put |placed )?on (this|it)\b|ways to put counters on (this|it)", "counter-giver"),
         (r"noncreature spells?", "noncreature"),
         (r"\b(white|blue|black|red|green) (creature|spell|permanent|card)s?$", lambda m: "devotion-" + {"white": "W", "blue": "U", "black": "B", "red": "R", "green": "G"}[m.group(1).lower()])]
def idea(t):
    if not t.startswith("?"): return t
    for pat, tag in IDEAS:
        m = re.search(pat, t, re.I)
        if m: return (tag(m) if callable(tag) else tag) or t
    return t

# data/needs/idea-map.txt: each idea, as written, and what it means (one or more expressions) or "-" (cannot be said yet).
# It is checked before the pattern table above, so an idea a pattern bends toward a near tag can be put right by a line.
def load_map(root=ROOT):
    m = {}
    p = os.path.join(root, "data", "needs", "idea-map.txt")
    if not os.path.exists(p): return m
    for l in open(p, encoding="utf-8"):
        l = l.split("#")[0].strip()
        if "=>" not in l: continue
        k, v = (x.strip() for x in l.split("=>", 1))
        m[k.lower()] = [] if v == "-" else [x.strip() for x in v.split(",") if x.strip()]
    return m
_MAP = None
def resolve(t, root=ROOT):
    """A tag or an idea -> the list of expressions it stands for ([] = known, cannot be said; None = an idea nobody has looked at)."""
    global _MAP
    if _MAP is None: _MAP = load_map(root)
    if not t.startswith("?"): return [t]
    k = t[1:].strip().lower()
    if k in _MAP: return _MAP[k]
    r = idea(t)
    return None if r.startswith("?") else [r]

def apply(cards, root=ROOT):
    V = json.load(open(os.path.join(root, "data", "tags-v1.json")))
    known = set(V["needs"]) | set(V["is"]) | set(V["roles"]) | set(V.get("computedIs", []))
    alias = V.get("aliases", {})
    names = {c["name"].split(" // ")[0].replace(" ", "_") for c in cards}
    subtypes = {s.lower() for c in cards for s in c.get("subtypes") or []}
    def ok(t):
        if t in NOT_WANTS or t.startswith("?"): return False
        if t.startswith("tribe-"): return all(k in subtypes or k == "any" for k in t[6:].split("|"))
        if t.startswith("card:"): return t[5:] in names
        if t.startswith("has:"): return bool(HAS.match(t))
        if re.match(r"^devotion-[WUBRG]$", t): return True
        return t in known
    read = read_lines(os.path.join(root, "data", "needs", "read.txt"))
    n = tags = dropped = 0
    for c in cards:
        c.pop("rneeds", None); c.pop("rwants", None)
        if c["name"] not in read or c.get("example"): continue
        need, want = ([alias.get(x, x) for t in l for x in (resolve(t, root) or [t])] for l in read[c["name"]][:2])
        if read[c["name"]][2] and not c.get("supn"): c["supn"] = read[c["name"]][2]   # the reader's support level; a fix (applied before this) or an example of Alex's (after) wins
        own = "card:" + c["name"].split(" // ")[0].replace(" ", "_")
        off = set(c.get("noneed") or [])   # needs a cycle fix took off this card by hand
        good = lambda l: [t for t in dict.fromkeys(l) if ok(t) and t != own and t not in off]
        gn, gw = good(need), [t for t in good(want) if t not in need]
        dropped += len(need) + len(want) - len(gn) - len(gw)
        if gn: c["rneeds"] = gn
        if gw: c["rwants"] = gw
        if gn or gw: n += 1; tags += len(gn) + len(gw)
    print(f"needs reading pass: {len(read)} cards read, {n} carry a need or want from it ({tags} tags; {dropped} dropped as not matchable)")
    return cards

if __name__ == "__main__" and len(sys.argv) > 1 and sys.argv[1] == "--ideas":
    # Every idea in data/needs/ideas.json and what it resolves to, as JSON (for tools/need_check.mjs).
    d = json.load(open(os.path.join(ROOT, "data", "needs", "ideas.json")))["ideas"]
    print(json.dumps({k: {"cards": v, "to": resolve("?" + k)} for k, v in d.items()}, ensure_ascii=False))
    sys.exit(0)
if __name__ == "__main__":
    cards = json.load(open(sys.argv[1]))
    json.dump(apply(cards), open(sys.argv[2], "w"), ensure_ascii=False, separators=(",", ":"))
