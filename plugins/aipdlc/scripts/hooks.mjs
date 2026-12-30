// Hook entry point. Reads one event on stdin. Does nothing outside projects that have been set up.
import fs from 'node:fs';
import path from 'node:path';
import * as C from './core.mjs';

const TAG = /\[aipdlc ([a-z0-9-]+)\/([a-z]+)(?:\/([a-z0-9]+))?\]/;
const out = (event, o) => ({ hookSpecificOutput: { hookEventName: event, ...o } });
const deny = (why) => out('PreToolUse', { permissionDecision: 'deny', permissionDecisionReason: `AIPDLC: ${why}` });
const tell = (event, t) => out(event, { additionalContext: t });

export function handle(i) {
  const root = C.findRoot(i.cwd);
  if (!root) return null;
  const ev = i.hook_event_name;
  try {
    if (ev === 'SessionStart') return sessionStart(root);
    if (ev === 'SubagentStop') return review(root, i);
    if (ev === 'PreToolUse') return pre(root, i);
    if (ev === 'PostToolUse') return i.tool_name === 'AskUserQuestion' ? answered(root, i) : planApproved(root, i);
  } catch (e) {
    const m = `the pipeline records couldn't be read (${e.message}). Run "aipdlc doctor" and tell the user.`;
    return ev === 'PreToolUse' ? deny(m) : tell(ev, `AIPDLC: ${m}`);
  }
  return null;
}

function sessionStart(root) {
  const cli = path.resolve(import.meta.dirname, 'aipdlc.mjs');
  const today = new Date().toISOString().slice(0, 10);
  const lines = C.items(root).map((s) => C.state(root, s)).filter((s) => s.next.stage !== 'done')
    .map((s) => `- ${s.slug} (${s.kind}): next is ${C.LABEL[s.next.stage]}${s.next.slice && s.kind === 'feature' ? `, slice ${s.next.slice}` : ''}${s.next.stage === 'learn' && s.checkDate && s.checkDate <= today ? ` — OVERDUE since ${s.checkDate}, tell the user` : ''}`);
  return tell('SessionStart', `This project uses the AIPDLC pipeline. Use the aipdlc:pipeline skill for feature and fix work. Hooks record approvals and block out-of-order work, so never write approvals yourself or work around a block.\nCLI: node "${cli}" <command>\nCurrent item: ${C.resolve(root) || 'none'}\nOpen items:\n${lines.join('\n') || '- none'}`);
}

function parseTag(q) {
  const m = q?.question?.match(TAG);
  return m && { slug: m[1], stage: m[2], extra: m[3] };
}

function pre(root, i) {
  const t = i.tool_input || {};
  if (i.tool_name === 'AskUserQuestion') return preQuestion(root, t);
  if (i.tool_name === 'ExitPlanMode') {
    const m = (t.plan || '').match(TAG);
    if (!m) return null;
    if (m[2] !== 'plan' || !C.items(root).includes(m[1])) return deny(`unknown plan tag ${m[0]}`);
    const r = C.check(root, m[1], 'plan', null, t.plan);
    return r.problems.length ? deny(`the plan isn't ready for approval:\n- ${r.problems.join('\n- ')}`) : null;
  }
  if (['Write', 'Edit', 'MultiEdit', 'NotebookEdit'].includes(i.tool_name)) return preEdit(root, i, t.file_path || t.notebook_path);
  if (i.tool_name === 'Bash' || i.tool_name === 'PowerShell') return preShell(root, t.command || '');
  if (i.tool_name.startsWith('mcp__')) return preMcp(root, i.tool_name, t);
  return null;
}

function preQuestion(root, t) {
  const qs = t.questions || [];
  const tags = qs.map(parseTag);
  if (!tags.some(Boolean)) return null;
  if (qs.length > 1) return deny('ask one gate at a time, with no other questions alongside it.');
  if (t.answers && Object.keys(t.answers).length) return deny('a gate question can\'t arrive already answered. Only the user answers gates.');
  const { slug, stage, extra } = tags[0], q = qs[0];
  if (!C.items(root).includes(slug)) return deny(`no item called "${slug}".`);
  if (q.multiSelect) return deny('a gate must allow one answer only.');
  if (stage === 'skip') return C.GATED.includes(extra) ? null : deny(`can't skip "${extra}".`);
  const labels = (q.options || []).map((o) => o.label);
  if (labels.some((l) => /recommend/i.test(l))) return deny('don\'t mark any gate option as recommended.');
  if (!labels.some((l) => /^approve\b/i.test(l))) return deny('a gate needs an option starting with "Approve".');
  if (!labels.some((l) => /^(request changes|revise)\b/i.test(l))) return deny('a gate needs a "Request changes" option.');
  if (stage === 'import') return C.state(root, slug).importPending ? null : deny('there are no imported approvals waiting.');
  if (stage === 'plan') return deny('the plan gate is plan mode. Put the tag in the plan and use ExitPlanMode.');
  const r = C.check(root, slug, stage, extra);
  if (['verify', 'release'].includes(stage) && !extra) return deny(`add the slice number: [aipdlc ${slug}/${stage}/${r.slice || 1}]`);
  return r.problems.length ? deny(`this gate can't open yet:\n- ${r.problems.join('\n- ')}`) : null;
}

function answered(root, i) {
  const q = i.tool_input?.questions?.[0];
  const tag = parseTag(q);
  if (!tag || !C.items(root).includes(tag.slug)) return null;
  const answer = String((i.tool_response?.answers || {})[q.question] ?? '').trim();
  const { slug, stage, extra } = tag;
  if (!answer) return tell('PostToolUse', 'AIPDLC: no answer was given, so nothing was recorded. The gate is still open.');
  const proposed = q.question.replace(TAG, '').trim();
  const listed = (q.options || []).some((o) => o.label === answer);
  if (stage === 'skip') {
    // Skipping must be typed by the human, so that it's never a one-click default.
    const m = answer.match(/^skip\b[:\s-]*(.{3,})$/is);
    if (listed || !m) return tell('PostToolUse', 'AIPDLC: not skipped. To skip, the user has to choose Other and type "skip: <reason>".');
    const slice = ['verify', 'release'].includes(extra) ? C.state(root, slug).next.slice || 1 : undefined;
    C.append(root, slug, { type: 'skip', stage: extra, slice, reason: m[1].trim(), source: 'user answer' });
    return tell('PostToolUse', `AIPDLC: ${C.LABEL[extra]} skipped, reason recorded.`);
  }
  const slice = ['verify', 'release'].includes(stage) ? Number(extra) : undefined;
  const e = { type: 'gate', stage, slice, proposed, choice: answer, source: 'user answer', session: i.session_id };
  const notes = i.tool_response?.annotations?.[q.question]?.notes;
  if (notes) e.choice += ` (${notes})`;
  // Only a listed option can approve. Typed text is always treated as feedback.
  if (listed && /^approve\b/i.test(answer)) e.decision = 'approved';
  else if (listed && /^(reject|stop)\b/i.test(answer)) e.decision = 'rejected';
  else {
    e.decision = 'changes';
    const back = listed && answer.match(/^revise (\w+)/i)?.[1].toLowerCase();
    if (back && C.FRONT.includes(back)) e.reopen = back;
  }
  if (e.decision === 'approved' && stage !== 'import') {
    const r = C.check(root, slug, stage, extra);
    if (r.problems.length) return tell('PostToolUse', `AIPDLC: approval NOT recorded, because the work changed while the question was open:\n- ${r.problems.join('\n- ')}`);
    if (r.warnings.length) e.warnings = r.warnings;
    if (stage === 'verify') { e.hash = C.codeHash(root); e.commit = C.git(root, 'rev-parse', 'HEAD'); }
    else e.hash = C.hashText(C.read(path.join(C.itemDir(root, slug), C.artefact(stage, slice))));
  }
  C.append(root, slug, e);
  if (stage === 'learn' && e.decision === 'approved') C.append(root, slug, { type: 'closed', reason: `Learn: ${answer}` });
  const n = C.state(root, slug).next;
  const msg = { approved: 'approved', changes: 'changes requested. Make them, then open the gate again', rejected: 'stopped' }[e.decision];
  return tell('PostToolUse', `AIPDLC recorded: ${slug} ${C.LABEL[stage]} ${msg}. Next: ${C.LABEL[n.stage]}${n.slice ? ` (slice ${n.slice})` : ''}.`);
}

function planApproved(root, i) {
  const plan = i.tool_response?.plan || i.tool_input?.plan || '';
  const m = plan.match(TAG);
  if (!m || m[2] !== 'plan' || !C.items(root).includes(m[1]) || i.tool_response?.isAgent) return null;
  const r = C.check(root, m[1], 'plan', null, plan);
  if (r.problems.length) return tell('PostToolUse', `AIPDLC: plan approval NOT recorded:\n- ${r.problems.join('\n- ')}`);
  fs.writeFileSync(path.join(C.itemDir(root, m[1]), 'plan.md'), plan);
  const slices = C.parseSlices(plan);
  C.append(root, m[1], { type: 'gate', stage: 'plan', decision: 'approved', choice: 'Approve', proposed: `Plan with ${slices.length} slice(s): ${slices.map((s) => s.name).join('; ')}`, hash: C.hashText(plan), slices, source: 'plan mode', session: i.session_id });
  return tell('PostToolUse', `AIPDLC recorded: plan approved and saved to .aipdlc/items/${m[1]}/plan.md. Next: Build slice 1 on branch feature/${m[1]}.`);
}

function review(root, i) {
  if (!/(^|:)reviewer$/.test(i.agent_type || '')) return null;
  const text = i.last_assistant_message || '';
  const slug = text.match(/^ITEM:\s*([a-z0-9-]+)/im)?.[1] || C.resolve(root);
  if (!slug || !C.items(root).includes(slug) || !text) return null;
  const b = text.match(/^\W*BLOCKING:\W*(\d+)/im);
  fs.writeFileSync(path.join(C.itemDir(root, slug), 'review.md'), text);
  C.append(root, slug, { type: 'review', hash: C.dirty(root).length ? null : C.codeHash(root), blocking: b ? Number(b[1]) : null, source: 'reviewer agent' });
  return null;
}

const PROTECTED = /(^|\/)\.aipdlc\/items\/[^/]+\/(events\.jsonl|review\.md)$/;
function real(p) { // resolve symlinks for the part of the path that exists
  let d = p; const rest = [];
  while (!fs.existsSync(d) && path.dirname(d) !== d) { rest.unshift(path.basename(d)); d = path.dirname(d); }
  return path.join(fs.realpathSync(d), ...rest);
}
function preEdit(root, i, file) {
  if (!file) return null;
  const rel = path.relative(real(root), real(path.resolve(i.cwd, file))).split(path.sep).join('/');
  if (rel.startsWith('../') || path.isAbsolute(rel)) return null;
  if (PROTECTED.test(rel) || rel === 'aipdlc-log.md') return deny(`${rel} is written by hooks only. For a decision that isn't a gate, use "aipdlc note".`);
  if (rel === '.aipdlc/config.json') return out('PreToolUse', { permissionDecision: 'ask', permissionDecisionReason: 'AIPDLC: this changes the pipeline\'s own rules or checks.' });
  const cfg = C.config(root);
  if (rel.startsWith('.aipdlc/') || rel.startsWith('.claude/') || /\.(md|mdx|txt)$/i.test(rel) || rel === '.gitignore' || cfg.openPaths.some((p) => rel.startsWith(p)) || /(^|\/)prototypes?\//.test(rel)) return null;
  const slug = C.resolve(root);
  if (!slug) return deny('no current item, so product code is locked. Ask the user whether this is a feature or a fix, then use "aipdlc new" (or "aipdlc use" to pick an existing one).');
  const st = C.state(root, slug);
  if (st.next.stage === 'done') return deny(`"${slug}" is finished. Start a new feature or fix.`);
  if (st.importPending) return deny(`the imported approvals for "${slug}" need confirming first.`);
  if (st.kind === 'feature' && !C.isOk(st, 'plan')) return deny(`product code is locked until the plan for "${slug}" is approved. Next: ${C.LABEL[st.next.stage]}. Prototypes can go in ${cfg.openPaths[0] || 'prototypes/'}.`);
  if (C.branch(root) === cfg.defaultBranch) return deny(`switch to a branch first: git switch -c ${st.kind}/${slug}`);
  return null;
}

// Drop text that only looks like a command: heredoc bodies and message/title/body arguments.
export function scrub(cmd) {
  return cmd
    .replace(/<<-?\s*(['"]?)(\w+)\1([^\n]*)\n[\s\S]*?\n\s*\2(?=\s|$)/g, ' $3 ')
    .replace(/(\s)(-m|-am|--message|--title|--body|-t|-b)(\s+|=)("(?:[^"\\]|\\.)*"|'[^']*')/g, '$1$2 X');
}
function preShell(root, raw) {
  const c = scrub(raw), cfg = C.config(root), def = cfg.defaultBranch;
  if (/aipdlc(\.mjs)?["']?\s+hook\b/.test(c)) return deny('hooks are run by Claude Code, not by hand.');
  if (/events\.jsonl|aipdlc-log\.md|items\/[^\s]*review\.md/.test(c) && (/[^2&]>|\btee\b|\bsed\s+-i|\brm\b|\bmv\b|\bcp\b|\btruncate\b|\b(node|python3?|perl|ruby)\s+-/.test(c) || /git\s+(checkout|restore)\b/.test(c))) return deny('approval records can\'t be changed from the shell.');
  if (/\bgh\s+pr\s+merge\b/.test(c) || /\bgh\s+api\b.*\/merges?\b/s.test(c)) return deny('merging is the user\'s action. Give them the PR link.');
  const slug = C.resolve(root);
  const st = slug && C.state(root, slug);
  const slice = st && (st.next.slice || st.slices.at(-1)?.n || 1);
  const verified = st && C.isOk(st, 'verify', slice);
  const released = st && (st.kind === 'fix' ? verified : verified && C.isOk(st, 'release', slice));
  const where = slug ? `"${slug}"` : 'any item';
  if (/\bgh\s+pr\s+ready\b(?!.*--undo)/.test(c) && !verified) return deny(`the PR stays a draft until the user approves Verify for ${where}.`);
  const mk = c.match(/\bgh\s+pr\s+create\b[^|;&]*/);
  if (mk && !/\s(--draft|-d)\b/.test(mk[0]) && !verified) return deny(`open the PR with --draft. If drafts aren't available on this repo, wait until Verify is approved for ${where}.`);
  const on = C.branch(root) === def;
  const push = c.match(/\bgit\b[^|;&]*\bpush\b([^|;&]*)/);
  if (push) {
    const refs = push[1].trim().split(/\s+/).filter((a) => a && !a.startsWith('-'));
    const target = refs.slice(1);
    if (target.some((r) => r.replace(/^\+/, '').split(':').pop().replace('refs/heads/', '') === def || (r === 'HEAD' && on)) || (!target.length && on) || /--(all|mirror)\b/.test(push[1])) return deny(`pushing to ${def} skips review. Push a branch and open a draft PR.`);
  }
  if (/\bgit\b[^|;&]*\bmerge\b(?!-)/.test(c) && !/--abort/.test(c) && (on || new RegExp(`git\\s+(switch|checkout)\\s+${def}\\b`).test(c))) return deny(`merging into ${def} is the user's action.`);
  const deploy = [/\b(vercel|vc)\b[^|;&]*\s--prod\b/, /\b(vercel|vc)\b[^|;&]*--target[= ]production/, /\b(vercel|vc)\s+(promote|rollback)\b/, /\bnetlify\s+deploy\b[^|;&]*(\s--prod\b|\s-p\b)/, /\b(fly|flyctl)\s+deploy\b/, /\bfirebase\s+deploy\b/, ...cfg.deployPatterns.map((p) => new RegExp(p))];
  if (deploy.some((r) => r.test(c)) && !released) return deny(`production is locked until the user approves Release for ${where}. Preview deploys are fine.`);
  return null;
}
function preMcp(root, name, t) {
  if (/merge_pull_request|merge_pr\b/i.test(name)) return deny('merging is the user\'s action. Give them the PR link.');
  if (!/(create_deployment|request_promote|promote_|request_rollback|(start|approve|complete)_rolling_release)/i.test(name)) return null;
  if (/create_deployment/i.test(name) && !/"production"/.test(JSON.stringify(t))) return null;
  const slug = C.resolve(root), st = slug && C.state(root, slug);
  const slice = st && (st.next.slice || st.slices.at(-1)?.n || 1);
  if (st && C.isOk(st, 'verify', slice) && (st.kind === 'fix' || C.isOk(st, 'release', slice))) return null;
  return deny('production is locked until the user approves Release.');
}
