# Cycle fixes

Card-level corrections made by the improvement process, one file per cycle (`cycle-001.txt`, ...).
Applied on every rebuild by `tools/apply_rules.py`, after agent annotations and before Alex's examples.
They never change a card Alex scored or tagged himself.

```
Card Name | ops | reason (who found it, which seeds)
```

Ops, space-separated: `pu=N` `ps=N` `needs=a,b` `needs+=a` `needs-=a` `is+=a` `is-=a` `roles+=a` `roles-=a` `cull`

A need removed with `needs-=` stays off: the readers' pass and the text rules do not put it back (cycle 006).

Never hand-add a computed tag (`computedIs` in `data/tags-v1.json`): fix the rule in `engine/engine.js` instead.
