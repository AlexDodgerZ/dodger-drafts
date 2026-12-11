# Pool audit 001 (11 Dec 2026)

Report: `docs/cycles/pool-audit-001.md`. Tool: `tools/pool_audit.py`.

- `key.json`, `key2.json`: sheet line to card name (and, in `key.json`, the scores the card had before the audit).
- `a/`: the first auditor's answers for every card. `b/`: the second auditor's, for the cards where the first differed from the old score.
- `b-noguide/`: answers from two second-read agents whose read of the scoring guide was blocked; run again, not used.
- `confirmed.txt`: the auditor's reason for every card the audit left as it was (shown on the audit page).
- `needs.md`, `auditor.md`: what each auditor was given besides `docs/pool-audit-brief.md`. The skill path in `auditor.md` is the session's own.
- The sheets themselves are not kept (`tools/pool_audit.py sheets` rebuilds them from `data/cards.json`, in a different order once scores have changed).
