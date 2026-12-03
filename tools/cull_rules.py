#!/usr/bin/env python3
"""Cull categories: named groups of cards that could be removed from the pool. A category only takes effect once Alex
approves it (a line in data/culls/approved.txt). Add a category by adding a function here; keep each one narrow enough
that its samples can be judged at a glance."""
import json, os, re
ROOT = os.path.join(os.path.dirname(__file__), "..")
COLOR = r"(white|blue|black|red|green)"
BASIC = r"(plains|islands?|swamps?|mountains?|forests?)"
body = lambda c: re.sub(r"\([^)]*\)", "", c.get("text") or "")

def color_hoser(c):
    """Noncreature cards whose whole effect depends on the opponent playing one color or basic land type."""
    t = body(c).lower()
    if c.get("creature") or c["pu"] > 2: return False
    # an effect aimed at the opponent's cards of one color or land type (not your own cards of that color, not a pump with a rider)
    hits = re.search(rf"\b(destroy|counter|exile|damage to|sacrifices?|tap)\b[^.]*\b{COLOR}( or {COLOR})? (creatures?|permanents?|spells?|sources?)\b", t) \
        or re.search(rf"\b(destroy|damage to)\b[^.]*\b{BASIC}\b(?! card)", t) or "circle of protection" in c["name"].lower() or re.search(r"^rune of protection", c["name"].lower())
    return bool(hits) and not re.search(r"you control|from your (hand|graveyard)|choose one|gets? \+", t)

CATEGORIES = {
    "score-1-no-upside": ("Scored 1 with no supported score above it (the annotators' floor: does next to nothing in this format)",
                          lambda c: c["pu"] == 1 and c["ps"] == 1 and not c.get("land")),
    "color-hoser": ("Weak noncreature cards that only work against one color or basic land type", color_hoser),
    "vanilla-below-rate": ("Creatures with no rules text scored 2 or lower",
                           lambda c: c.get("creature") and not body(c).strip() and c["pu"] <= 2 and c["ps"] <= 2),
    "multiplayer-leftover": ("Weak cards built around several opponents, voting, goad or the monarch",
                             lambda c: c["ps"] <= 2 and bool(re.search(r"each opponent|your opponents|for each opponent|\bgoad|\bvote|council's dilemma|will of the council|\bmonarch\b", body(c), re.I))),
    "low-confidence-weak": ("Cards the annotators were unsure about and scored 2 or lower",
                            lambda c: bool(c.get("low")) and c["ps"] <= 2),
}

def read_list(name):
    path = os.path.join(ROOT, "data", "culls", name)
    if not os.path.exists(path): return []
    return [[x.strip() for x in l.split("#")[0].split("|")] for l in open(path, encoding="utf-8") if l.split("#")[0].strip()]

def protected(c, keep):
    return bool(c.get("reviewed") or c.get("example") or c["name"] in keep)

def culled(cards):
    """(card, reason) for every card removed by an approved category or an approved single card."""
    keep = {p[0] for p in read_list("keep.txt")}
    approved = [p[0] for p in read_list("approved.txt") if p[0] in CATEGORIES]
    single = {p[0]: (p[1] if len(p) > 1 else "approved") for p in read_list("cards.txt")}
    out = []
    for c in cards:
        if protected(c, keep): continue
        if c["name"] in single: out.append((c, "card: " + single[c["name"]])); continue
        for cat in approved:
            if CATEGORIES[cat][1](c): out.append((c, "category: " + cat)); break
    return out
