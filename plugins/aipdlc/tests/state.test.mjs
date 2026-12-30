import { test } from 'node:test'; import assert from 'node:assert/strict';
import { project, GOOD, CARD } from './helpers.mjs';
const next = (p, s = 'csv') => { const n = p.status(s).next; return n.slice ? `${n.stage}/${n.slice}` : n.stage; };

test('walks a two-slice feature from research to learn', () => {
  const p = project(); p.cli('new', 'feature', 'csv');
  assert.equal(next(p), 'research'); p.toPlan('csv'); assert.equal(next(p), 'build/1');
  p.git('switch', '-qc', 'feature/csv'); p.write('app.js', '2'); p.proven('csv', 1, 'AC-1');
  assert.equal(next(p), 'verify/1'); p.gate('csv', 'verify', 'Approve', 1); assert.equal(next(p), 'release/1');
  p.commit(); assert.equal(next(p), 'release/1', 'committing the records must not undo the approval');
  p.git('switch', '-q', 'main'); p.git('merge', '-q', '--no-ff', '-m', 'm', 'feature/csv');
  p.gate('csv', 'release', 'Approve', 1); assert.equal(next(p), 'build/2');
  p.commit(); p.git('switch', '-qc', 'feature/csv-2'); p.write('app.js', '3'); p.proven('csv', 2, 'AC-2');
  assert.equal(p.status('csv').stages['verify/1'].status, 'approved');
  p.gate('csv', 'verify', 'Approve', 2); p.gate('csv', 'release', 'Approve', 2); assert.equal(next(p), 'learn');
  p.gate('csv', 'learn'); assert.equal(next(p), 'done');
});
test('decision notes never move the stage (v1 bug)', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.toPlan('csv');
  p.cli('note', 'csv', '--text', 'Plan/Spec: bought the domain'); assert.equal(next(p), 'build/1');
});
test('editing the spec after approval reopens it and everything after', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.toPlan('csv');
  p.item('csv', 'spec.md', GOOD.spec + '- AC-3: extra\n'); assert.equal(next(p), 'spec');
  p.item('csv', 'spec.md', GOOD.spec); assert.equal(next(p), 'build/1');
  p.gate('csv', 'spec'); assert.equal(p.status('csv').stages.plan.status, 'stale'); assert.equal(next(p), 'prototype');
});
test('changing code after Verify reopens Verify', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.toPlan('csv'); p.git('switch', '-qc', 'feature/csv');
  p.write('app.js', '2'); p.proven('csv', 1, 'AC-1'); p.gate('csv', 'verify', 'Approve', 1);
  p.write('app.js', 'sneaky'); p.commit(); assert.equal(p.status('csv').stages['verify/1'].status, 'stale'); assert.equal(next(p), 'build/1');
});
test('request changes keeps the gate open; revise sends work back; stop ends it', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.gate('csv', 'research', 'Request changes'); assert.equal(next(p), 'research');
  for (const s of ['research', 'problem', 'direction', 'spec']) p.gate('csv', s);
  p.item('csv', 'prototype.md', GOOD.prototype); p.item('csv', 'gate-prototype.md', CARD);
  p.answer('csv/prototype', 'Revise spec', ['Approve', 'Revise spec', 'Stop']); assert.equal(next(p), 'spec');
  p.gate('csv', 'spec'); p.gate('csv', 'prototype', 'Stop'); assert.equal(next(p), 'done');
});
test('two items in one repo keep separate state', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.gate('csv', 'research'); p.cli('new', 'feature', 'pdf');
  assert.equal(next(p, 'pdf'), 'research'); assert.equal(next(p, 'csv'), 'problem');
  p.git('switch', '-qc', 'feature/csv'); assert.match(p.cli('status').out, /\[csv/);
});
test('stage checks catch thin or dishonest work', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); const bad = (stage, file, text, re) => { p.item('csv', file, text); assert.match(p.cli('check', stage, 'csv').out, re); };
  bad('research', 'research.md', 'hi', /Findings/); p.gate('csv', 'research'); p.gate('csv', 'problem');
  bad('direction', 'direction.md', '## Direction A\n**How it works:** x', /at least 3/); p.gate('csv', 'direction');
  bad('spec', 'spec.md', GOOD.spec.replace('8 of 10 correct', 'users like it'), /needs a number/);
  bad('spec', 'spec.md', GOOD.spec.replace('**Success metric:** users', '**Success metric:** <metric>'), /Success metric/); p.gate('csv', 'spec');
  bad('prototype', 'prototype.md', GOOD.prototype.replace('8 of 10', '5 of 10'), /bar can't move/); p.gate('csv', 'prototype');
  assert.throws(() => p.plan('csv', GOOD.plan.replace('(AC-2)', '')), /No slice covers AC-2/);
});
test('fix route is short but refuses sensitive areas', () => {
  const p = project(); p.cli('new', 'fix', 'typo'); p.commit(); p.git('switch', '-qc', 'fix/typo'); p.write('app.js', '9'); p.proven('typo', 1, 'AC-1');
  assert.equal(next(p, 'typo'), 'verify/1'); p.write('lib/auth.js', 'x'); p.proven('typo', 1, 'AC-1');
  assert.match(p.cli('check', 'verify', 'typo').out, /must be a full item/);
  p.git('rm', '-q', 'lib/auth.js'); p.proven('typo', 1, 'AC-1'); p.gate('typo', 'verify', 'Approve', 1); p.cli('close', 'typo'); assert.equal(next(p, 'typo'), 'done');
});
test('verify needs passing checks, a review of this version, and evidence per criterion', () => {
  const p = project(); p.cli('new', 'feature', 'csv'); p.toPlan('csv'); p.git('switch', '-qc', 'feature/csv'); p.write('app.js', '2');
  p.item('csv', 'verify-1.md', '| AC-1 | Met | |\n'); p.item('csv', 'gate-verify-1.md', CARD);
  const o = p.cli('check', 'verify', 'csv').out; for (const r of [/Commit or remove/, /hasn't been run/, /reviewer agent/, /AC-1 needs a row/]) assert.match(o, r);
  p.proven('csv', 1, 'AC-1'); p.item('csv', 'verify-1.md', '| AC-1 | Not met | broken on phone |\n'); p.review(2);
  const w = p.cli('check', 'verify', 'csv'); assert.equal(w.code, 0); assert.match(w.out, /AC-1: Not met/); assert.match(w.out, /2 blocking/);
});
test('chat handoff imports as unconfirmed; earlier log text is preserved', () => {
  const p = project(); p.write('aipdlc-log.md', '# Old log\n\n## 2026 old entry\n');
  const f = (s) => `<!-- aipdlc:file ${s}.md approved -->\n${GOOD[s]}<!-- aipdlc:end -->\n`;
  p.write('h.md', `**Item:** csv\n**Title:** CSV\n${f('research')}${f('problem')}`); p.cli('import', 'h.md');
  assert.equal(next(p), 'import'); p.answer('csv/import'); assert.equal(next(p), 'direction'); assert.match(p.read('aipdlc-log.md'), /2026 old entry/);
  p.cli('migrate', 'old', '--next', 'build'); assert.equal(next(p, 'old'), 'import'); p.answer('old/import'); assert.equal(next(p, 'old'), 'build/1');
});
test('board ranks by tier, flags overdue Learn; extra skills need only config', () => {
  const p = project(); p.cli('new', 'feature', 'aaa'); p.cli('new', 'feature', 'bbb'); p.cli('register', 'bbb', '--tier', 'P1');
  const b = JSON.parse(p.run(['board', '--json', '--offline']).stdout); assert.equal(b.rows[0].slug, 'bbb');
  const c = JSON.parse(p.read('.aipdlc/config.json')); c.stages = { spec: { skill: 'acme:prd' }, research: { extraSkills: [{ skill: 'pricing', when: 'price matters' }] } }; p.write('.aipdlc/config.json', JSON.stringify(c));
  assert.match(p.cli('stage', 'spec').out, /acme:prd.*aipdlc:spec/); assert.match(p.cli('stage', 'research').out, /pricing, when price matters/);
});
