# Cycle fixes

Card-level corrections made by the improvement process, one file per cycle (`cycle-001.txt`, ...).
Files are applied in name order, so a name has to sort where the file belongs in time: a later fix wins. That is why the
trial run is `cycle-000-...`, the outside-the-pool additions `cycle-011b-...`, and the whole-pool audit `cycle-015b-...`
(they were `rescore-trial-001.txt` and `outside-pool-add.txt` until 11 Dec 2026, sorted after every cycle, and overrode it).
Applied on every rebuild by `tools/apply_rules.py`, after agent annotations and before Alex's examples.
They never change a card Alex scored or tagged himself.

```
Card Name | ops | reason (who found it, which seeds)
```

Ops, space-separated: `pu=N` `ps=N` `needs=a,b` `needs+=a` `needs-=a` `is+=a` `is-=a` `roles+=a` `roles-=a` `cull`

A need removed with `needs-=` stays off: the readers' pass and the text rules do not put it back (cycle 006).

Never hand-add a computed tag (`computedIs` in `data/tags-v1.json`): fix the rule in `engine/engine.js` instead.
