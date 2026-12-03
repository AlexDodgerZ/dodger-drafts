# Site feedback

`python3 tools/feedback.py` pulls GitHub issues titled `[flag] ...` (filed from the draft site's Feedback panel)
into `inbox.json` (not committed). `processed.json` lists issue numbers a cycle has already acted on.
Decode a draft log from an issue with `node tools/playtest.mjs log "v1...."`.
