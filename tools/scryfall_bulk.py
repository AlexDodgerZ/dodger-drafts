#!/usr/bin/env python3
"""Fetch a Scryfall bulk file (cached) and write a slim card list.
Usage: python3 scryfall_bulk.py [--type oracle_cards] [--out cards.json] [--all-games] [--keep-silver] [--full]
"""
import argparse, gzip, json, os, urllib.request

UA = {"User-Agent": "MTGDraftTools/1.0", "Accept": "application/json"}
CACHE = os.path.expanduser("~/.cache/scryfall")
SKIP_LAYOUTS = {"token", "double_faced_token", "emblem", "art_series", "planar", "scheme", "vanguard", "reversible_card"}
SKIP_SET_TYPES = {"token", "memorabilia", "minigame"}

def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
        return r.read()

def fetch(kind):
    idx = json.loads(get("https://api.scryfall.com/bulk-data"))["data"]
    entry = next(d for d in idx if d["type"] == kind)
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, os.path.basename(entry["jsonl_download_uri"]))
    if not os.path.exists(path):  # filename embeds timestamp, so this is a freshness check
        for f in os.listdir(CACHE):
            if f.startswith(kind.replace("_", "-")):
                os.remove(os.path.join(CACHE, f))
        with open(path, "wb") as fh:
            fh.write(get(entry["jsonl_download_uri"]))
    with gzip.open(path, "rt", encoding="utf-8") as fh:
        return [json.loads(l) for l in fh if l.strip()], entry["updated_at"]

def img(o):
    u = o.get("image_uris") or {}
    return u.get("normal") or u.get("large")

def slim(c):
    faces = c.get("card_faces")
    out = {k: c.get(k) for k in ("name", "oracle_id", "mana_cost", "cmc", "colors", "color_identity", "type_line",
           "oracle_text", "power", "toughness", "loyalty", "keywords", "rarity", "set", "set_name", "set_type",
           "released_at", "layout", "edhrec_rank", "scryfall_uri")}
    out["legal"] = [f for f, v in (c.get("legalities") or {}).items() if v == "legal"]
    out["image"] = img(c) or (img(faces[0]) if faces else None)
    if faces:
        out["faces"] = [{k: f.get(k) for k in ("name", "mana_cost", "type_line", "oracle_text", "power", "toughness", "loyalty", "colors")} | {"image": img(f)} for f in faces]
        if out["colors"] is None:
            out["colors"] = sorted({x for f in faces for x in (f.get("colors") or [])})
    return {k: v for k, v in out.items() if v not in (None, [], "")}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--type", default="oracle_cards")
    ap.add_argument("--out", default="cards.json")
    ap.add_argument("--all-games", action="store_true", help="keep digital-only (Arena/MTGO) cards")
    ap.add_argument("--keep-silver", action="store_true", help="keep Un-/acorn/funny cards")
    ap.add_argument("--full", action="store_true", help="write raw Scryfall objects, no slimming")
    a = ap.parse_args()
    cards, updated = fetch(a.type)
    keep = [c for c in cards
            if c.get("layout") not in SKIP_LAYOUTS and c.get("set_type") not in SKIP_SET_TYPES
            and (a.all_games or "paper" in (c.get("games") or []))
            and (a.keep_silver or c.get("set_type") != "funny")]
    data = keep if a.full else [slim(c) for c in keep]
    with open(a.out, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(cards)} raw -> {len(data)} kept | bulk updated {updated} | wrote {a.out} ({os.path.getsize(a.out)/1e6:.1f} MB)")
