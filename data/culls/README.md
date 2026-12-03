# Culls

Cards removed from the pool, always by Alex's decision. Applied on every rebuild by `tools/apply_rules.py`;
deleting a line here brings the cards back on the next rebuild.

- `approved.txt`: one approved category per line: `category-id | date | what Alex said`. Categories are defined in `tools/cull_rules.py`.
- `cards.txt`: single cards: `Card Name | reason` (for example a card Alex flagged "Shouldn't be in the card pool").
- `keep.txt`: card names that must never be culled, whatever a category says.

`python3 tools/cull_report.py` shows what each category would remove.
