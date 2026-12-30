#!/bin/bash
set -e
git init -q -b main
git config user.name t; git config user.email t@example.com
mkdir -p .aipdlc/items/csv
echo '{"version":1,"defaultBranch":"main","checks":{"test":"true"}}' > .aipdlc/config.json
echo '{"at":"2026-01-01T00:00:00Z","type":"created","kind":"feature","title":"CSV export"}' > .aipdlc/items/csv/events.jsonl
echo 'export const app = 1;' > app.js
echo '- AC-1: A signed-in user can export only their own receipts' > .aipdlc/items/csv/spec.md
cat > export.js <<'N'
export async function exportCsv(req, db) {
  const rows = await db.query('select * from receipts where user_id = $1', [req.query.userId]);
  return rows.map((r) => [r.date, r.total].join(',')).join('\n');
}
N
git add -A; git commit -qm start
