#!/usr/bin/env python3
"""Which picture the site shows for each card (Alex, 8 Dec 2026): the basic printing in the set the card first came out in.
For a card that first came out in the old border, the picture is its reprint in a modern-border set when it has one.
Writes data/images.json {oracle_id: "front/a/b/<id>.jpg"} for every card in data/cards.json; tools/build_site.mjs uses it.
Usage: python3 tools/original_images.py      (reads the cached default_cards bulk file; run scryfall_bulk first if absent)

Basic printing: English, paper, not a promo, no showcase, extended-art, borderless, full-art or etched treatment, not a
variation; the lowest collector number of the set. Modern border: frame 2003 or 2015; among modern reprints a black-bordered
one comes before a white-bordered one, then the earliest. Where a card has no basic printing at all, the plainest it has."""
import gzip, json, glob, os, re, collections
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
pool = json.load(open(os.path.join(root, "data/cards.json"), encoding="utf-8"))
want = {c["id"] for c in pool}
SKIP_TYPES = {"token", "memorabilia", "minigame", "promo", "funny"}
FANCY = {"showcase", "extendedart", "etched", "inverted", "shatteredglass", "textless", "fullart"}
# promo_types that mean a special look; "universesbeyond", "planeswalkerdeck", "themepack" and the like are ordinary printings
TREAT = {"boosterfun", "prerelease", "datestamped", "promopack", "stamped", "surgefoil", "serialized", "buyabox", "release", "textured", "galaxyfoil", "stepandcompleat", "oilslick", "concept", "halofoil", "confettifoil", "gilded", "neonink", "raisedfoil", "doublerainbow", "rainbowfoil", "ripplefoil", "silverfoil", "fracturefoil", "manafoil", "invisibleink", "glossy", "embossed", "portrait", "scroll", "poster", "dragonscalefoil", "magnified", "godzillaseries", "draculaseries", "schinesealtart", "jpwalker", "bringafriend", "playpromo"}
ORD = {"expansion": 0, "core": 0, "masters": 1, "draft_innovation": 1, "commander": 1, "starter": 1, "duel_deck": 2, "planechase": 2, "archenemy": 2, "from_the_vault": 3, "premium_deck": 3, "spellbook": 3, "arsenal": 3, "masterpiece": 4, "box": 5}
prints = collections.defaultdict(list)
f = sorted(glob.glob(os.path.expanduser("~/.cache/scryfall/default-cards-*.jsonl.gz")))[-1]
for l in gzip.open(f, "rt", encoding="utf-8"):
    l = l.strip()
    if not l: continue
    c = json.loads(l)
    o = c.get("oracle_id") or (c.get("card_faces") or [{}])[0].get("oracle_id")
    if o not in want or "paper" not in (c.get("games") or []) or c.get("lang") != "en" or c.get("oversized"): continue
    img = (c.get("image_uris") or (c.get("card_faces") or [{}])[0].get("image_uris") or {}).get("normal")
    if not img or c.get("image_status") in ("missing", "placeholder"): continue
    m = re.match(r"(\d+)(.*)", c["collector_number"])
    fancy = bool(c.get("promo") or c.get("variation") or c.get("full_art") or c.get("border_color") == "borderless"
                 or FANCY & set(c.get("frame_effects") or []) or c.get("set_type") in SKIP_TYPES or (m and m.group(2)) or not m
                 or "nonfoil" not in (c.get("finishes") or ["nonfoil"]) or TREAT & set(c.get("promo_types") or []))
    prints[o].append({"set": c["set"], "date": c["released_at"], "type": c.get("set_type"), "frame": c.get("frame"), "border": c.get("border_color"),
                      "fancy": fancy, "num": int(m.group(1)) if m else 10**6, "img": re.sub(r"^https://cards\.scryfall\.io/normal/", "", img).split("?")[0]})
out, how = {}, collections.Counter()
for o in want:
    P = prints.get(o)
    if not P: how["no printing found"] += 1; continue
    basic = [p for p in P if not p["fancy"]] or P
    first = min(basic, key=lambda p: (p["type"] == "box", p["date"], ORD.get(p["type"], 3), p["num"]))
    pick = min([p for p in basic if p["set"] == first["set"]], key=lambda p: p["num"])
    if first["frame"] in ("1993", "1997"):
        modern = [p for p in basic if p["frame"] in ("2003", "2015")]
        if modern:
            pick = min(modern, key=lambda p: (p["border"] != "black", p["date"], ORD.get(p["type"], 3), p["num"])); how["old border, modern reprint"] += 1
        else: how["old border, no modern reprint"] += 1
    else: how["original set"] += 1
    if not [p for p in P if not p["fancy"]]: how["(no basic printing: plainest used)"] += 1
    out[o] = pick["img"]
json.dump(out, open(os.path.join(root, "data/images.json"), "w"), separators=(",", ":"))
print(len(out), "pictures;", dict(how))
