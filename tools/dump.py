import json, sys
cards = json.load(open(sys.argv[3] if len(sys.argv) > 3 else "data/test-pool/subset_seeded.json"))
a, b = int(sys.argv[1]), int(sys.argv[2])
for i, c in enumerate(cards[a:b], a):
    t = " // ".join(f"{f.get('name')}: {f.get('mana_cost','')} {f.get('type_line','')} {f.get('power','')+'/'+f.get('toughness','') if f.get('power') else ''} {f.get('oracle_text','')}" for f in c["faces"]) if c.get("faces") else f"{c.get('mana_cost','')} {c['type_line']} {c.get('power','')+'/'+c.get('toughness','') if c.get('power') else ''} {c.get('oracle_text','')}"
    t = t.replace("\n", " | ")
    g = c["tags"]; s = ",".join(g["roles"]) + (" E:" + ",".join(g["enables"]) if g["enables"] else "") + (" P:" + ",".join(g["payoffs"]) if g["payoffs"] else "")
    print(f"{i}|{c['rarity'][0]}|{c.get('set','')} {c.get('released_at','')[:4]}|{c['name']}|{t} [{s}]")
