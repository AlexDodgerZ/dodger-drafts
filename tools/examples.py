#!/usr/bin/env python3
"""Parse data/examples/*.txt (Alex's tagging examples). Usage as a script: python3 tools/examples.py  -> JSON on stdout."""
import glob, json, os, re, sys
ROOT = os.path.join(os.path.dirname(__file__), "..")

def vocab():
    return json.load(open(os.path.join(ROOT, "data", "tags-v1.json")))

def tags(value, aliases):
    v = value.strip()
    if v == "?": return None                      # undecided: not applied, not checked
    if v in ("", "-", "none", "None"): return []
    return [aliases.get(t.strip().lower().replace(" ", "_") if ":" in t else t.strip().lower(), t.strip() if ":" in t else t.strip().lower()) for t in v.split(",") if t.strip()]

def parse(paths=None):
    al = vocab().get("aliases", {})
    out = []
    for path in paths or sorted(glob.glob(os.path.join(ROOT, "data", "examples", "*.txt"))):
        cur, field = None, None
        for raw in open(path, encoding="utf-8"):
            line = raw.rstrip("\n")
            if line.startswith("#"): continue
            if line.startswith("== "):
                cur = {"name": line[3:].strip(), "is": None, "needs": None, "split": "teach", "why": "", "file": os.path.basename(path)}
                out.append(cur); field = None; continue
            if cur is None or not line.strip(): continue
            m = re.match(r"^(is|needs|pu|ps|support|split|why):\s*(.*)$", line)
            if m:
                field, val = m.groups()
                if field in ("is", "needs"): cur[field] = tags(val, al)
                elif field in ("pu", "ps", "support"): cur[field] = int(val)
                else: cur[field] = val.strip()
            elif field == "why": cur["why"] += " " + line.strip()
    return out

if __name__ == "__main__":
    json.dump(parse(), sys.stdout, ensure_ascii=False, indent=1)
