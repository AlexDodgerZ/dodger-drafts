#!/usr/bin/env python3
"""Seed v0 tags for a card list from Scryfall oracle tags + text rules.
Usage: python3 seed_tags.py IN.json OUT.json"""
import json, re, sys
from scryfall_bulk import fetch
cards = json.load(open(sys.argv[1]))
tags, _ = fetch("oracle_tags")
byid = {t["id"]: t for t in tags}; slug = {t["slug"]: t for t in tags}
memo = {}
def roll(i):
    if i in memo: return memo[i]
    memo[i] = set(); t = byid[i]; s = {x["oracle_id"] for x in t["taggings"]}
    for c in t["child_ids"]:
        if c in byid: s |= roll(c)
    memo[i] = s; return s
OTAG_ROLE = {"removal": "removal", "burn": "burn", "counterspell": "counterspell", "card-advantage": "card-advantage",
             "ramp": "ramp", "combat-trick": "combat-trick", "sweeper": "sweeper", "evasion": "evasion", "tutor": "tutor",
             "recursion": "recursion"}
otag = {role: roll(slug[s]["id"]) for s, role in OTAG_ROLE.items() if s in slug}
def text(c): return " // ".join(f.get("oracle_text", "") for f in c["faces"]) if c.get("faces") else c.get("oracle_text", "")
def tline(c): return c.get("type_line", "")
R = lambda p, t: re.search(p, t, re.I)
for c in cards:
    t, ty = text(c), tline(c)
    roles, en, pay = set(), set(), set()
    for role, s in otag.items():
        if c["id"] in s: roles.add(role)
    if "Creature" in ty and c.get("cmc", 0) <= 2: roles.add("cheap-creature")
    if R(r"add (one mana of any color|\{[WUBRG]\} or \{[WUBRG]\})|search your library for a basic land", t) or ("Land" in ty and len(set(re.findall(r"\{([WUBRG])\}", t))) >= 2): roles.add("fixing")
    if R(r"you gain \d+ life|gain life|lifelink", t): en.add("lifegain")
    if R(r"whenever you gain life", t): pay.add("lifegain")
    if R(r"create[^.]*token", t): en.add("tokens")
    if R(r"for each (creature )?token|whenever (a|one or more) (creature )?tokens?", t): pay.add("tokens")
    if R(r"\+1/\+1 counter", t): en.add("counters")
    if R(r"with (a|one or more) \+1/\+1 counters?|for each \+1/\+1 counter|whenever[^.]*counters? (is|are) put", t): pay.add("counters")
    if R(r"\bmill|surveil|discard", t): en.add("graveyard")
    if R(r"from your graveyard|cards? in your graveyard|\bflashback|\bescape|\bdelirium|threshold", t): pay.add("graveyard")
    if "Artifact" in ty: en.add("artifacts")
    if R(r"artifacts? you control|whenever[^.]*artifact|\baffinity|\bimprovise", t): pay.add("artifacts")
    if "Enchantment" in ty: en.add("enchantments")
    if R(r"enchantments? you control|whenever[^.]*enchantment|\bconstellation", t): pay.add("enchantments")
    if "Instant" in ty or "Sorcery" in ty: en.add("spells")
    if R(r"\bprowess|noncreature spell|instant or sorcery spell|instant and sorcery", t): pay.add("spells")
    if R(r"sacrifice (a|another|an)", t): pay.add("sacrifice")
    if R(r"whenever[^.]*(dies|you sacrifice)", t): pay.add("sacrifice")
    if R(r"\blandfall|whenever a land[^.]*enters", t): pay.add("landfall")
    if "Vehicle" in ty: en.add("vehicles")
    if R(r"\bcrew", t) and "Vehicle" not in ty: pay.add("vehicles")
    if R(r"\bcrews?\b|\bsaddles?", t) and "Creature" in ty and "Vehicle" not in ty: pay.add("vehicles")
    if "Equipment" in ty: en.add("equipment")
    if R(r"\bsnow\b", t): pay.add("snow")
    if "Snow" in ty: en.add("snow")
    c["tags"] = {"roles": sorted(roles), "enables": sorted(en), "payoffs": sorted(pay)}
json.dump(cards, open(sys.argv[2], "w"), ensure_ascii=False, indent=0)
import collections
print(collections.Counter(r for c in cards for r in c["tags"]["roles"]).most_common())
print("enables", collections.Counter(r for c in cards for r in c["tags"]["enables"]).most_common())
print("payoffs", collections.Counter(r for c in cards for r in c["tags"]["payoffs"]).most_common())
