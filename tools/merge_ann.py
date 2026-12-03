#!/usr/bin/env python3
"""Merge seeded cards with reviewed annotations into the engine card DB (schema v1).
Usage: python3 merge_ann.py SEEDED.json ANN_DIR_OR_GLOB OUT.json [TAGS.json]

Annotation lines: <index> <pu> <ps> [ops]   (see docs/scoring-guide.md, section 7)
Output keeps only judgment data plus Scryfall facts; computed tags are derived by the engine.
"""
import json, sys, glob, os, re, collections

COMPUTED_IS = {"spells": r"Instant|Sorcery", "artifacts": r"Artifact", "enchantments": r"Enchantment",
               "equipment": r"Equipment", "vehicles": r"Vehicle"}
COMPUTED_ROLES = {"cheap-creature"}

def load_ann(d):
    ann = {}
    files = sorted(glob.glob(d)) if "*" in d else sorted(glob.glob(os.path.join(d, "*.txt")))
    for f in files:
        for raw in open(f):
            line, _, comment = raw.partition("#")
            line = line.strip()
            if not line: continue
            p = line.split()
            ann[int(p[0])] = (int(p[1]), int(p[2]), p[3:], comment.strip(), os.path.basename(f))
    return ann

def main():
    seeded, ann_dir, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
    tags_path = sys.argv[4] if len(sys.argv) > 4 else os.path.join(os.path.dirname(__file__), "..", "data", "tags-v1.json")
    vocab = json.load(open(tags_path))
    allowed_is, allowed_roles, allowed_needs = set(vocab["is"]), set(vocab["roles"]) | COMPUTED_ROLES, set(vocab["needs"])
    cards = json.load(open(seeded))
    ann = load_ann(ann_dir)
    errors, warnings = [], []
    missing = [i for i in range(len(cards)) if i not in ann]
    if missing:
        msg = f"missing annotations for {len(missing)} indexes, e.g. {missing[:20]}"
        (warnings if os.environ.get("PARTIAL") else errors).append(msg)
    out = []
    for i, c in enumerate(cards):
        if i not in ann: continue
        pu, ps, ops, comment, src = ann[i]
        where = f"{src}:{i} {c['name']}"
        if "x" in ops: continue
        roles, en, pay = set(c["tags"]["roles"]), set(c["tags"]["enables"]), set(c["tags"]["payoffs"])
        req, proposed, low = set(), [], False
        for o in ops:
            if o == "!low": low = True
            elif o.startswith("?:"):
                t = {"face-down": "morph", "party": "tribe-cleric|rogue|warrior|wizard", "dungeon": "venture", "infect": "poison", "surveil": "scry"}.get(o[2:], o[2:])
                if t in allowed_needs or t.startswith("tribe-"):  # proposal since promoted to the master list: use it, and the would-be ps from the comment
                    req.add(t)
                    m = re.search(r"ps (?:would be |~|about |≈)?(\d+)", comment)
                    if m and ps == pu: ps = max(ps, min(10, int(m.group(1))))
                else: proposed.append(t)
            elif o.startswith("+"): roles.add(o[1:])
            elif o.startswith("-e:"): en.discard(o[3:])
            elif o.startswith("-p:"): pay.discard(o[3:])
            elif o.startswith("-"): roles.discard(o[1:])
            elif o.startswith("e:"): en.add(o[2:])
            elif o.startswith("p:"): pay.add(o[2:])
            elif o.startswith("r:"): req.add(o[2:])
            else: errors.append(f"{where}: unknown op {o}")
        needs = req | pay
        ps_proposed = None
        if proposed and not needs and ps > pu:  # gap rests on a tag not yet in the master list: park it until promoted
            ps_proposed, ps = ps, pu
        ty = c["type_line"]
        # Drop is-tags the engine computes from the type line; keep judgment ones (e.g. Treasure makers -> artifacts).
        is_tags = {t for t in en if not (t in COMPUTED_IS and re.search(COMPUTED_IS[t], ty))}
        roles -= COMPUTED_ROLES
        # Validation
        if not (1 <= pu <= 10 and 1 <= ps <= 10): errors.append(f"{where}: scores out of range {pu} {ps}")
        if ps < pu: errors.append(f"{where}: supported {ps} below unsupported {pu}")
        if ps > pu and not needs: errors.append(f"{where}: supported > unsupported but no needs tag")
        for t in is_tags - allowed_is: warnings.append(f"{where}: is-tag '{t}' not in tag list")
        for t in roles - allowed_roles: warnings.append(f"{where}: role '{t}' not in tag list")
        for t in needs:
            if not (t in allowed_needs or t.startswith(("tribe-", "devotion-", "card:", "has:")) or t == "snow"): warnings.append(f"{where}: need '{t}' not in tag list")
        faces = c.get("faces") or [c]
        card = {
            "id": c["id"], "name": c["name"], "cost": c.get("mana_cost") or faces[0].get("mana_cost", ""),
            "cmc": c.get("cmc", 0), "colors": sorted(c.get("color_identity") or []), "type": ty,
            "subtypes": ty.split(" — ")[1].split(" // ")[0].split() if " — " in ty.split(" // ")[0] else [],
            "rarity": c["rarity"], "set": c["set"], "image": c.get("image"),
            "pt": [c.get("power") or faces[0].get("power"), c.get("toughness") or faces[0].get("toughness")],
            "text": " // ".join(f.get("oracle_text", "") for f in faces),
            "keywords": c.get("keywords", []),
            "land": "Land" in ty.split(" // ")[0] and "Creature" not in ty, "creature": "Creature" in ty.split(" // ")[0],
            "pu": pu, "ps": ps, "roles": sorted(roles), "is": sorted(is_tags), "needs": sorted(needs), "tagv": vocab["version"],
        }
        if c.get("era"): card["era"] = c["era"]
        card["src"] = src
        if proposed: card["proposed"] = proposed
        if ps_proposed: card["psProposed"] = ps_proposed
        if low: card["low"] = True
        if comment: card["note"] = comment
        out.append(card)
    for w in warnings: print("WARNING", w)
    for e in errors: print("ERROR", e)
    json.dump(out, open(out_path, "w"), ensure_ascii=False, separators=(",", ":"))
    print(f"{len(out)} cards written; {len(cards) - len(out)} dropped; {len(errors)} errors, {len(warnings)} warnings")
    print("pu histogram", sorted(collections.Counter(c["pu"] for c in out).items()))
    if errors: sys.exit(1)

if __name__ == "__main__":
    main()
