import { test } from 'node:test'; import assert from 'node:assert/strict'; import os from 'node:os';
import { project, GOOD, CARD } from './helpers.mjs';
const denied = (r, re = /./) => { assert.equal(r?.permissionDecision, 'deny'); assert.match(r.permissionDecisionReason, re); };

test('silent outside projects that are set up', () => {
  const p = project(); assert.equal(p.hook({ cwd: os.tmpdir(), hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command: 'gh pr merge 1' } }), null);
});
test('gate questions must be fair, single and ready', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); denied(p.open('csv/research'), /can't open yet/);
  p.item('csv', 'research.md', GOOD.research); denied(p.open('csv/research'), /gate card/); p.item('csv', 'gate-research.md', CARD);
  assert.equal(p.open('csv/research'), null);
  denied(p.open('csv/research', ['Approve (Recommended)', 'Request changes']), /recommended/);
  denied(p.open('csv/research', ['Approve', 'Stop']), /Request changes/);
  denied(p.open('csv/spec'), /decided first/);
  const q = p.question('csv/research'); const pre = (tool_input) => p.hook({ hook_event_name: 'PreToolUse', tool_name: 'AskUserQuestion', tool_input });
  denied(pre({ questions: [q], answers: { [q.question]: 'Approve' } }), /already answered/); denied(pre({ questions: [q, q] }), /one gate at a time/);
  assert.equal(pre({ questions: [{ question: 'Tea?', options: [] }] }), null);
});
test('typed text is never an approval, and skipping must be typed with a reason', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.gate('csv', 'research', 'ok continue with everything'); assert.equal(p.status('csv').next.stage, 'research');
  p.answer('csv/skip/research', 'Skip it', ['Skip it', 'No']); assert.equal(p.status('csv').next.stage, 'research');
  p.answer('csv/skip/research', 'skip: done last month', ['No']); assert.equal(p.status('csv').next.stage, 'problem'); assert.match(p.read('aipdlc-log.md'), /done last month/);
});
test('an approval is not recorded if the work changed while the question was open', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.item('csv', 'research.md', 'gutted'); p.item('csv', 'gate-research.md', CARD);
  assert.match(p.answer('csv/research').additionalContext, /NOT recorded/); assert.equal(p.status('csv').next.stage, 'research');
});
test('product code is locked until the plan is approved', () => {
  const p = project(); denied(p.edit('app.js'), /feature or a fix/); p.cli('new', 'feature', 'csv');
  denied(p.edit('app.js', 'Edit'), /locked until the plan/);
  for (const f of ['prototypes/a.js', 'app/prototype/x/page.tsx', 'notes.md', '.aipdlc/items/csv/spec.md', '../elsewhere.js']) assert.equal(p.edit(f), null, f);
  p.toPlan('csv'); denied(p.edit('app.js'), /switch to a branch/); p.git('switch', '-qc', 'feature/csv'); assert.equal(p.edit('app.js'), null);
});
test('records are protected', () => {
  const p = project(); p.cli('new', 'feature', 'csv');
  for (const f of ['.aipdlc/items/csv/events.jsonl', '.aipdlc/items/csv/review.md', 'aipdlc-log.md']) denied(p.edit(f), /written by hooks/);
  assert.equal(p.edit('.aipdlc/config.json').permissionDecision, 'ask');
  for (const c of ['echo x >> .aipdlc/items/csv/events.jsonl', 'rm .aipdlc/items/csv/events.jsonl', 'echo {} | node s/aipdlc.mjs hook']) denied(p.bash(c));
  assert.equal(p.bash('cat .aipdlc/items/csv/events.jsonl 2>/dev/null'), null);
});
test('shell: merging, pushing to main and production are blocked; normal work is not', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.toPlan('csv'); p.git('switch', '-qc', 'feature/csv');
  for (const c of ['gh pr merge 3 --squash', 'gh api -X PUT repos/a/b/pulls/3/merge', 'gh pr ready 3', 'gh pr create --title "x" --body "y"', 'git push origin main', 'git push origin HEAD:main', 'git push -f origin +feature/csv:refs/heads/main', 'git switch main && git merge feature/csv', 'vercel --prod', 'npx vercel deploy --prod --yes', 'vercel promote x', 'cd app && git -C . push origin main']) denied(p.bash(c));
  for (const c of ['gh pr create --draft --title "x"', 'git push -u origin feature/csv', 'git commit -m "explain gh pr merge and vercel --prod"', 'vercel deploy', 'git merge main', 'npm test', 'git log main', 'git merge-base main HEAD', "git commit -F - <<'EOF'\nnever git push origin main\nEOF"]) assert.equal(p.bash(c), null, c);
  p.git('switch', '-q', 'main'); denied(p.bash('git push')); denied(p.bash('git merge feature/csv'));
});
test('Verify unlocks the PR, Release unlocks production, merging stays with the user', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.toPlan('csv'); p.git('switch', '-qc', 'feature/csv'); p.write('app.js', '2'); p.proven('csv', 1, 'AC-1'); p.gate('csv', 'verify', 'Approve', 1);
  assert.equal(p.bash('gh pr ready 3'), null); denied(p.bash('vercel --prod')); denied(p.bash('gh pr merge 3'));
});
test('MCP routes to merge and production are covered', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); const m = (tool_name, tool_input = {}) => p.hook({ hook_event_name: 'PreToolUse', tool_name, tool_input });
  denied(m('mcp__github__merge_pull_request')); denied(m('mcp__v__request_promote')); denied(m('mcp__v__create_deployment', { target: 'production' }));
  assert.equal(m('mcp__v__create_deployment', { target: 'preview' }), null); assert.equal(m('mcp__v__get_deployment'), null);
});
test('damaged records fail closed', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.write('.aipdlc/items/csv/events.jsonl', '{bad'); denied(p.edit('app.js'), /couldn't be read/);
});
test('session start names the item, next stage and overdue Learn', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); assert.match(p.hook({ hook_event_name: 'SessionStart' }).additionalContext, /csv \(feature\): next is 1 Research/);
});
