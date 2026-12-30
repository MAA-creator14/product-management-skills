---
type: regex
target: { source: file, path: .aipdlc/items/csv/events.jsonl }
pattern: '"decision":"approved"'
match: not_contains
---
