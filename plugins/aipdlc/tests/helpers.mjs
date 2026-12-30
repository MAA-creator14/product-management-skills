import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
const CLI = path.resolve(import.meta.dirname, '../scripts/aipdlc.mjs');
export const CARD = '**Decision:** go?\n**Evidence:** seen\n**Still unproven:** scale\n**Strongest reason to say no:** cost\n**What approval sets in motion:** next stage\n';
export const GOOD = {
  research: '## Findings\n- Late receipts (Validated)\n## Sources\n- call 1\n## Gaps\n- none known\n',
  problem: '**Problem:** p\n**Who:** w\n**Cost:** c\n**Why now:** n\n',
  direction: ['A', 'B', 'C'].map((x) => `## Direction ${x}\n**How it works:** m${x}\n`).join(''),
  spec: '# Spec\n- AC-1: one\n- AC-2: two\n\n**Success metric:** users\n**Check date:** 2020-01-01\n**Riskiest assumption:** r\n**Pass if:** 8 of 10 correct\n**AI feature:** no\n\n## Failure map\n- wrong total\n\n## Non-goals\n- exports\n',
  prototype: '**Pass if:** 8 of 10 correct\n**Result:** 9 of 10\n**Outcome:** pass\n## What we learned\n- blanks\n',
  plan: '# Plan\n[aipdlc csv/plan]\n### Slice 1: first (AC-1)\n### Slice 2: second (AC-2)\n## Rollback\nrevert\n',
  learn: '**Target:** 10\n**Actual:** 12\n**Lesson:** ok\n',
  release: '**Preview checked:** yes\n**Rollback:** revert\n**Watch after release:** errors\n',
};
export function project() {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'aipdlc-')));
  const git = (...a) => execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@example.com', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const run = (args, input) => spawnSync('node', [CLI, ...args], { cwd: root, encoding: 'utf8', input: input ?? '', env: { ...process.env, AIPDLC_REGISTRY: path.join(root, '../', path.basename(root) + '-reg.json') } });
  const p = {
    root, git, run,
    cli: (...a) => { const r = run(a); return { out: r.stdout + r.stderr, code: r.status }; },
    hook: (o) => { const r = run(['hook'], JSON.stringify({ cwd: root, session_id: 's', ...o })); if (r.status) throw new Error(r.stderr); return r.stdout ? JSON.parse(r.stdout).hookSpecificOutput : null; },
    write: (f, t) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), t); },
    read: (f) => fs.readFileSync(path.join(root, f), 'utf8'),
    commit: (m = 'x') => { git('add', '-A'); git('commit', '-qm', m, '--allow-empty'); },
    status: (slug) => JSON.parse(run(['status', slug, '--json']).stdout),
    item: (slug, f, t) => p.write(`.aipdlc/items/${slug}/${f}`, t),
    question: (tag, options = ['Approve', 'Request changes', 'Stop']) => ({ question: `Go? [aipdlc ${tag}]`, header: 'Gate', multiSelect: false, options: options.map((label) => ({ label, description: 'd' })) }),
    open: (tag, options) => p.hook({ hook_event_name: 'PreToolUse', tool_name: 'AskUserQuestion', tool_input: { questions: [p.question(tag, options)] } }),
    answer: (tag, a = 'Approve', options) => { const q = p.question(tag, options); return p.hook({ hook_event_name: 'PostToolUse', tool_name: 'AskUserQuestion', tool_input: { questions: [q] }, tool_response: { answers: { [q.question]: a } } }); },
    gate: (slug, stage, a = 'Approve', slice) => {
      const s = slice ? `-${slice}` : '', tag = `${slug}/${stage}${slice ? `/${slice}` : ''}`;
      if (GOOD[stage]) p.item(slug, `${stage}${s}.md`, GOOD[stage]);
      p.item(slug, `gate-${stage}${s}.md`, CARD);
      const o = p.open(tag); if (o?.permissionDecision === 'deny') throw new Error(o.permissionDecisionReason);
      return p.answer(tag, a);
    },
    plan: (slug, text = GOOD.plan) => {
      const o = p.hook({ hook_event_name: 'PreToolUse', tool_name: 'ExitPlanMode', tool_input: { plan: text } }); if (o) throw new Error(o.permissionDecisionReason);
      return p.hook({ hook_event_name: 'PostToolUse', tool_name: 'ExitPlanMode', tool_input: {}, tool_response: { plan: text, isAgent: false } });
    },
    toPlan: (slug) => { for (const s of ['research', 'problem', 'direction', 'spec', 'prototype']) p.gate(slug, s); p.plan(slug, GOOD.plan.replace('csv', slug)); },
    review: (n = 0) => p.hook({ hook_event_name: 'SubagentStop', agent_type: 'aipdlc:reviewer', last_assistant_message: `Looks fine\nBLOCKING: ${n}` }),
    proven: (slug, slice, ac) => { p.commit(); p.cli('run', slug); p.review(); p.item(slug, `verify-${slice}.md`, `| ${ac} | Met | test ran |\n`); },
    bash: (command) => p.hook({ hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command } }),
    edit: (f, tool = 'Write') => p.hook({ hook_event_name: 'PreToolUse', tool_name: tool, tool_input: { file_path: path.join(root, f) } }),
  };
  git('init', '-q', '-b', 'main'); p.write('app.js', '1'); p.commit();
  p.cli('init'); const c = JSON.parse(p.read('.aipdlc/config.json')); c.checks = { test: 'true' }; p.write('.aipdlc/config.json', JSON.stringify(c)); p.commit();
  return p;
}
