#!/usr/bin/env python3
"""Cull categories: rules that SUGGEST cards for removal. Nothing is removed by a category on its own: tools/cull_batch.py turns
the suggestions into a list Alex reviews in a spreadsheet, and only the cards he does not spare are culled (data/culls/cards.txt).
Add a category by adding a function here. score_based marks categories that rest on a card's score (worth less while scores are still being refined)."""
import json, os, re
ROOT = os.path.join(os.path.dirname(__file__), "..")
COLOR = r"(white|blue|black|red|green)"
BASIC = r"(plains|islands?|swamps?|mountains?|forests?)"
body = lambda c: re.sub(r"\([^)]*\)", "", c.get("text") or "")

def color_hoser(c):
    """Noncreature cards whose whole effect depends on the opponent playing one color or basic land type."""
    t = body(c).lower()
    if c.get("creature") or c["pu"] > 2: return False
    # The card's main effect, its first sentence ("this spell can't be countered" aside), is aimed at the opponent's cards of
    # one color or land type. Not your own cards of that color (a cost: "sacrifice a blue permanent"), not a rider on a general
    # effect ("and 1 additional damage to each blue creature"), not a color you choose (narrowed after batch 006, cycle 008:
    # Flare of Duplication, Abjure, Horror of Horrors, Tropical Storm, Kaervek's Hex, Ember Gale, Psychic Allergy, Desolation).
    first = next((x for x in re.split(r"[.\n/]", t) if x.strip() and "can't be countered" not in x), "")
    hits = re.search(rf"\b(destroy|counter|exile|damage to|sacrifices|tap)\b[^.]*\b{COLOR}( or {COLOR})? (creatures?|permanents?|spells?|sources?)\b", first) \
        or re.search(rf"\b(destroy|damage to)\b[^.]*\b{BASIC}\b(?! card)", first) or "circle of protection" in c["name"].lower() or re.search(r"^rune of protection", c["name"].lower())
    return bool(hits) and not re.search(r"you control|from your (hand|graveyard)|choose one|gets? \+|additional|as an additional cost|rather than pay|choose a color", t)

def sturdy(c):
    """A cheap body with a big back end: Alex spared these in batch 007 (16 of 154: Aegis Turtle 0/5 for one, Grizzled Leotau
    1/5 for two, Kami of Old Stone 1/7 for four). Toughness two or more above the mana value with some power, or four above."""
    try: p, t = int(c["pt"][0]), int(c["pt"][1])
    except Exception: return False
    mv = c.get("cmc") or 0
    return (t >= mv + 2 and p >= 1) or t >= mv + 4

MULTI = [  # (what it is, pattern) - mechanics and wording that only make sense with several opponents
    ("goad", r"\bgoad(s|ed)?\b"), ("voting", r"\bvotes?\b|council's dilemma|will of the council|secret council"), ("monarch", r"\bmonarch\b"),
    ("assist", r"\bassist\b"), ("encore", r"\bencore\b"), ("demonstrate", r"\bdemonstrate\b"), ("opponents' land count", r"unless your opponents control \w+ or more lands"), ("planeswalking", r"\bplaneswalk\b(?!er)|planar di(?:e|ce)"),  # Alex, 11 Dec 2026
     # Alex, flags #6 and #7, cycle 016
                                          # Alex, 10 Dec 2026: "remove cards that have the mechanics Assist and Encore"
    ("myriad", r"\bmyriad\b"), ("melee", r"\bmelee\b"), ("undaunted", r"\bundaunted\b"), ("tempting offer", r"tempting offer"), ("join forces", r"join forces"),
    ("commander", r"\bcommanders?\b|command zone|lieutenant"),
    ("needs more than one opponent", r"two or more opponents|three or more opponents|more than one opponent"),   # Alex flagged Nemesis Phoenix (issue #2)
    ("team play", r"\byour team\b|\bteammates?\b"),
    ("initiative", r"\btakes? the initiative\b|\bhave the initiative\b"),                                    # monarch-style, from Commander Legends (critic C04, cycle 003)                                                           # Battlebond (critic C02, cycle 002)
]
# Wording that scales with the number of opponents is fine one-on-one in ordinary sets (Alex: tentpole sets print plenty of it).
# It only counts for cards first printed in a multiplayer product: c["mpset"], from tools/first_print.py.
SCALES = r"for each opponent|number of opponents|each opponent who|for each player|each other player|an opponent other than|a player other than"
def multiplayer(c):
    """Cards built around several opponents, voting, goad, the monarch or a commander, whatever their score."""
    t = re.sub(r"can be your commander|partner with [^\n]*", "", body(c), flags=re.I)   # legal-as-commander text is not a multiplayer mechanic
    hit = next((name for name, pat in MULTI if re.search(pat, t, re.I)), None)
    if not hit and c.get("mpset") and re.search(SCALES, t, re.I): hit = f"scales with the number of opponents, from a multiplayer product ({c['mpset'].upper()})"
    return hit

# id: (title, test, score_based). test returns a truthy reason (or True) when the card belongs.
# Every category only suggests. Alex reviews each batch in a spreadsheet; nothing is culled automatically, score-based or not.
def commander_only(c):
    """Alex, 3 Dec 2026: cut Partner (unless it names its partner), Friends forever, Choose a Background, Doctor's companion,
    and generally anything with "commander" in its reminder text. "Partner with X" cards stay: they are offered with X."""
    t = c.get("text") or ""; kw = {k.lower() for k in (c.get("keywords") or [])}
    if "partner with" in kw: return None
    if "partner" in kw: return "Partner"
    if "friends" in kw or re.search(r"friends forever", t, re.I): return "Friends forever"
    if "choose a background" in kw or "Background" in (c.get("type") or ""): return "Background"
    if "doctor's companion" in kw: return "Doctor's companion"
    if re.search(r"\([^)]*\bcommander", t, re.I): return "commander in reminder text"
    if re.search(r"can be your commander", t, re.I): return "can be your commander"
    return None

def digital_wording(c):
    """Actions only a digital client can do: conjure, seek, perpetually. Nothing in a paper pool can carry them out (critic C06, cycle 003)."""
    t = re.sub(r"^[^\n—]*—", "", body(c), flags=re.M)          # an ability word such as "Seek out —" or "Conjure Elemental —" is not the action
    m = re.search(r"\bconjures?\b|\bseeks? (a|an|two|three|x)\b|\bperpetually\b|\bintensity\b|\bspellbook\b", t, re.I)
    return m.group(0).lower() if m else None

def alex_kinds(c):
    """Kinds of card Alex cut one of on 17 Dec 2026 (issues #12 and #14), suggested so he can review the rest of each kind:
    "'opponent chosen at random' is always going to be the same player" (Indoraptor), "'Amount of mana spent to cast it' is
    a commander mechanic when the card doesn't have {X} in its mana cost" (Marath), and "the shadow hate almost never is
    relevant" (Faceless Devourer)."""
    t = body(c)
    if re.search(r"\b(an )?opponent chosen at random\b|\bchoose an opponent at random\b", t, re.I): return "opponent chosen at random"
    # Its own cost only: "the amount of mana spent to cast that spell" about another spell works anywhere (Manaform Hellkite),
    # and a card with a second way to be cast (flashback, prototype, kicker) has its own reason to count.
    own = re.search(r"\b(when you cast this spell|when (this creature|[^.\n]{0,30}) enters|enters with)[^.\n]*\bamount of mana spent to cast (it|this spell|this creature)\b", t, re.I) \
        or re.search(r"\bwhere X is the amount of mana spent to cast (this spell|this creature|" + re.escape(c["name"].split(",")[0]) + r")\b", t, re.I)
    if own and "{X}" not in (c.get("cost") or "") and not re.search(r"\bflashback|\bprototype|\bkicker|\bmultikicker|\boverload|\bbuyback|\bescape|\bjump-start|\bimpending|\bwarp\b|\bplot\b|\bbestow|\bevoke|\bemerge|\bfreerunning|\bspectacle|\bmadness|\bdisturb|\bsneak\b", t, re.I): return "counts mana spent to cast it, with no X in its cost"
    if re.search(r"\bcreatures? with shadow\b", t, re.I) and not re.search(r"\b(has|have|gains?|gain) shadow\b|^Shadow\b", t, re.I | re.M): return "only matters against shadow"
    return None

def suggested(c):
    """Single cards a critic or Alex's own draft pointed at: data/culls/suggested.txt, one `Card | reason` per line."""
    return {p[0]: (p[1] if len(p) > 1 else "suggested") for p in read_list("suggested.txt")}.get(c["name"])

CATEGORIES = {
    "digital-wording": ("Conjure, seek, perpetually: actions only a digital client can carry out (any score)", digital_wording, False),
    "suggested": ("Single cards a playtest critic thought nobody would play", suggested, True),
    "multiplayer": ("Built around several opponents, voting, goad, the monarch or a commander (any score)", multiplayer, False),
    "commander-only": ("Partner, Friends forever, Background, Doctor's companion, or commander in the reminder text (any score)", commander_only, False),
    "alex-kinds": ("More of three kinds Alex cut one of: an opponent chosen at random, mana spent to cast it with no X, shadow hate (any score)", alex_kinds, False),
    "color-hoser": ("Weak noncreature cards that only work against one color or basic land type", color_hoser, True),
    "score-1-no-upside": ("Scored 1 with no supported score above it", lambda c: c["pu"] == 1 and c["ps"] == 1 and not c.get("land"), True),
    "vanilla-below-rate": ("Creatures with no rules text scored 2 or lower", lambda c: c.get("creature") and not body(c).strip() and c["pu"] <= 2 and c["ps"] <= 2 and not sturdy(c), True),
    "low-confidence-weak": ("Cards the annotators were unsure about and scored 2 or lower", lambda c: bool(c.get("low")) and c["ps"] <= 2, True),
}
ACTIVE = dict(CATEGORIES)

def read_list(name):
    path = os.path.join(ROOT, "data", "culls", name)
    if not os.path.exists(path): return []
    return [[x.strip() for x in l.split("#")[0].split("|")] for l in open(path, encoding="utf-8") if l.split("#")[0].strip()]

def protected(c, keep):
    return bool(c.get("reviewed") or c.get("example") or c["name"] in keep)

def culled(cards):
    """(card, reason) for every card removed by an approved category or an approved single card."""
    keep = {p[0] for p in read_list("keep.txt")}
    approved = []   # whole-category approvals are no longer used: Alex reviews each batch card by card
    single = {p[0]: (p[1] if len(p) > 1 else "approved") for p in read_list("cards.txt")}
    out = []
    for c in cards:
        # A card Alex cut by name himself ("Alex, ..." as the reason) goes even if he scored or spared it earlier:
        # the protection exists to stop suggestions overriding him, not to stop him.
        if c["name"] in single and single[c["name"]].startswith("Alex"): out.append((c, "card: " + single[c["name"]])); continue
        if protected(c, keep): continue
        if c["name"] in single: out.append((c, "card: " + single[c["name"]])); continue
        for cat in approved:
            if CATEGORIES[cat][1](c): out.append((c, "category: " + cat)); break
    return out
