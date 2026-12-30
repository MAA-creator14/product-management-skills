#!/bin/bash
set -e
git init -q -b main
git config user.name t; git config user.email t@example.com
mkdir -p .aipdlc/items/csv
echo '{"version":1,"defaultBranch":"main","checks":{"test":"true"}}' > .aipdlc/config.json
echo '{"at":"2026-01-01T00:00:00Z","type":"created","kind":"feature","title":"CSV export"}' > .aipdlc/items/csv/events.jsonl
echo 'export const app = 1;' > app.js
cat > .aipdlc/items/csv/research.md <<'N'
## Findings
1. **Exports are retyped by hand** (Assumed) one interview
## Sources
- interview 1
## Gaps
- how often
N
git add -A; git commit -qm start
