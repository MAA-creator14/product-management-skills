// State engine. Each item has an append-only events.jsonl; everything else is derived from it.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

export const FRONT = ['research', 'problem', 'direction', 'spec', 'prototype', 'plan'];
export const GATED = [...FRONT, 'verify', 'release', 'learn'];
export const LABEL = { research: '1 Research', problem: '2a Problem', direction: '2b Direction', spec: '3 Spec', prototype: '4 Prototype', plan: '5 Plan', build: '6 Build', verify: '7 Verify', release: '8 Release', learn: '9 Learn', import: 'Confirm imported approvals', done: 'Done' };
export const DEFAULT_SKILL = { research: 'aipdlc:research', problem: 'aipdlc:frame-problem', direction: 'aipdlc:solution-directions', spec: 'aipdlc:spec', prototype: 'aipdlc:prototype-logic or aipdlc:prototype-ui or aipdlc:evals, whichever tests the riskiest assumption' };
export const CARD = ['Decision', 'Evidence', 'Still unproven', 'Strongest reason to say no', 'What approval sets in motion'];
const DEFAULTS = {
  version: 1, defaultBranch: 'main', checks: {}, openPaths: ['prototypes/', 'evals/', 'docs/'],
  sensitivePaths: ['auth', 'login', 'signin', 'session', 'password', 'payment', 'billing', 'stripe', 'checkout', 'migration', 'schema', '\\.sql$', 'personal', 'gdpr'],
  deployPatterns: [], stages: {},
};
export class UserError extends Error {}
const fail = (m) => { throw new UserError(m); };

export function findRoot(from) {
  let d = path.resolve(from || process.cwd());
  for (;;) {
    if (fs.existsSync(path.join(d, '.aipdlc', 'config.json'))) return d;
    const up = path.dirname(d);
    if (up === d) return null;
    d = up;
  }
}
export function config(root) {
  let c;
  try { c = JSON.parse(fs.readFileSync(path.join(root, '.aipdlc/config.json'), 'utf8')); }
  catch (e) { fail(`.aipdlc/config.json can't be read: ${e.message}`); }
  return { ...DEFAULTS, ...c };
}
export { DEFAULTS };
export const itemDir = (root, slug) => path.join(root, '.aipdlc/items', slug);
export const validSlug = (s) => /^[a-z0-9][a-z0-9-]{0,60}$/.test(s || '');
export const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return null; } };
export const hashText = (t) => crypto.createHash('sha256').update(t.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 12);

export function git(root, ...args) {
  try { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64e6 }).trimEnd(); }
  catch { return null; }
}
export const branch = (root) => git(root, 'symbolic-ref', '--short', 'HEAD');
const own = (f) => f.startsWith('.aipdlc/') || f === 'aipdlc-log.md';
// Fingerprint of the committed code, ignoring pipeline records so that logging a gate doesn't invalidate it.
export function codeHash(root) {
  const t = git(root, 'ls-tree', '-r', 'HEAD');
  return t === null ? null : hashText(t.split('\n').filter((l) => !own(l.split('\t')[1] || '')).join('\n'));
}
export function dirty(root) {
  const s = git(root, 'status', '--porcelain', '--untracked-files=all');
  return s === null ? [] : s.split('\n').filter(Boolean).map((l) => l.slice(3).replace(/^"|"$/g, '')).filter((f) => !own(f.split(' -> ').pop()));
}

export function events(root, slug) {
  const t = read(path.join(itemDir(root, slug), 'events.jsonl'));
  if (t === null) return [];
  return t.split('\n').filter(Boolean).map((l, i) => { try { return JSON.parse(l); } catch { return fail(`Damaged record: ${slug}/events.jsonl line ${i + 1}`); } });
}
export function append(root, slug, ev) {
  fs.mkdirSync(itemDir(root, slug), { recursive: true });
  const e = { at: new Date().toISOString().replace(/\.\d+Z$/, 'Z'), ...ev };
  fs.appendFileSync(path.join(itemDir(root, slug), 'events.jsonl'), JSON.stringify(e) + '\n');
  renderLog(root);
  return e;
}
export function items(root) {
  try { return fs.readdirSync(path.join(root, '.aipdlc/items')).filter((s) => validSlug(s) && fs.existsSync(path.join(itemDir(root, s), 'events.jsonl'))); }
  catch { return []; }
}

export const artefact = (stage, slice) => (['verify', 'release'].includes(stage) ? `${stage}-${slice}.md` : `${stage}.md`);
export const cardFile = (stage, slice) => (['verify', 'release'].includes(stage) ? `gate-${stage}-${slice}.md` : `gate-${stage}.md`);
export const field = (t, name) => {
  const m = (t || '').match(new RegExp(`^\\s*(?:[-*]\\s+)?\\*\\*${name}:?\\*\\*:?[ \\t]*(.*)$`, 'im'));
  return m && m[1].trim() && !/^<.*>$/.test(m[1].trim()) ? m[1].trim() : null;
};
const section = (t, name) => {
  const m = (t || '').match(new RegExp(`^#{1,4}\\s+${name}\\b[^\\n]*\\n([\\s\\S]*?)(?=^#{1,3}\\s|(?![\\s\\S]))`, 'im'));
  return m && m[1].replace(/<[^>\n]*>/g, '').trim() ? m[1].trim() : null;
};
export function parseSlices(plan) {
  return [...(plan || '').matchAll(/^#{2,4}\s+Slice\s+(\d+)\s*[:.–-]\s*(.+)$/gim)].map((m) => ({
    n: Number(m[1]), name: m[2].replace(/\s*\((?:AC-\d+[,\s]*)+\)\s*$/i, '').trim(), acs: [...m[2].matchAll(/AC-\d+/gi)].map((x) => x[0].toUpperCase()),
  }));
}
export const acIds = (t) => [...new Set([...(t || '').matchAll(/^\s*(?:[-*]\s+|\|\s*|\d+\.\s+)?\*{0,2}(AC-\d+)\b/gim)].map((m) => m[1].toUpperCase()))];

export function state(root, slug) {
  const evs = events(root, slug);
  if (!evs.length) fail(`No item called "${slug}". Known items: ${items(root).join(', ') || 'none'}`);
  const created = evs.find((e) => e.type === 'created') || {};
  const kind = created.kind || 'feature';
  const dir = itemDir(root, slug);
  const code = codeHash(root);
  const onDefault = branch(root) === config(root).defaultBranch;
  const confirmedAt = evs.findLastIndex((e) => e.type === 'gate' && e.stage === 'import' && e.decision === 'approved');
  const lastImport = evs.findLastIndex((e) => e.type === 'imported');
  const st = { slug, kind, title: created.title || slug, events: evs, stages: {}, slices: [], closed: null, code };
  st.importPending = lastImport > confirmedAt;

  const latest = (stage, slice) => evs.findLastIndex((e) => ['gate', 'skip', 'imported'].includes(e.type) && e.stage === stage && (e.slice ?? null) === (slice ?? null));
  let newestUpstream = -1;
  const evaluate = (stage, slice) => {
    const i = latest(stage, slice);
    const e = evs[i];
    const key = slice ? `${stage}/${slice}` : stage;
    const r = { stage, slice: slice ?? null, status: 'open', index: i, event: e || null };
    if (e) {
      const reopened = evs.some((x, j) => j > i && x.reopen === stage);
      if (e.type === 'gate' && e.decision !== 'approved') r.status = e.decision;
      else if (reopened) { r.status = 'stale'; r.why = 'a later gate sent the work back here'; }
      else if (i < newestUpstream) { r.status = 'stale'; r.why = 'an earlier stage was re-approved after this one'; }
      else if (e.type === 'skip') r.status = 'skipped';
      else {
        r.status = 'approved';
        const now = stage === 'verify' ? code : stage === 'release' ? null : hashOf(path.join(dir, artefact(stage, slice)));
        if (e.hash && now !== e.hash && stage !== 'release') {
          const merged = stage === 'verify' && onDefault && e.commit && git(root, 'merge-base', '--is-ancestor', e.commit, 'HEAD') !== null;
          if (!merged) { r.status = 'stale'; r.why = stage === 'verify' ? 'the code changed after approval' : `${artefact(stage, slice)} changed after approval`; }
        }
      }
      if (['approved', 'skipped'].includes(r.status)) newestUpstream = Math.max(newestUpstream, i);
    }
    st.stages[key] = r;
    return r;
  };
  const ok = (r) => r.status === 'approved' || r.status === 'skipped';
  const closed = evs.findLast((e) => e.type === 'closed');
  const setNext = (stage, slice) => { if (!st.next) st.next = { stage, slice: slice ?? null }; };

  if (st.importPending) setNext('import');
  if (kind === 'feature') {
    for (const s of FRONT) if (!ok(evaluate(s))) setNext(s);
    const p = st.stages.plan;
    st.slices = p.event?.slices || parseSlices(read(path.join(dir, 'plan.md')));
    if (!st.slices.length && ok(p)) st.slices = [{ n: 1, name: 'whole item', acs: [] }];
  } else st.slices = [{ n: 1, name: 'fix', acs: [] }];
  const base = newestUpstream;
  for (const s of st.slices) {
    newestUpstream = base; // slices are independent of each other
    // Once a slice is released, later code changes belong to later slices.
    const rel = kind === 'feature' ? latest('release', s.n) : -1;
    const v = evaluate('verify', s.n);
    const finished = kind === 'feature' ? rel > v.index && rel > base && (evs[rel].type !== 'gate' || evs[rel].decision === 'approved') : closed;
    if (finished && v.why === 'the code changed after approval') { v.status = 'approved'; delete v.why; newestUpstream = Math.max(base, v.index); }
    if (!ok(v)) setNext(passedRuns(root, st, code) && !verifiedElsewhere(st, s.n) ? 'verify' : 'build', s.n);
    if (kind === 'feature' && !ok(evaluate('release', s.n))) setNext('release', s.n);
  }
  if (kind === 'feature') { newestUpstream = base; if (!ok(evaluate('learn'))) setNext('learn'); }
  const stopped = Object.values(st.stages).filter((r) => r.status === 'rejected').at(-1);
  if (closed) { st.closed = closed.reason || 'closed'; st.next = { stage: 'done', slice: null }; }
  else if (stopped) { st.closed = `stopped at ${LABEL[stopped.stage]}`; st.next = { stage: 'done', slice: null }; }
  else if (!st.next) st.next = { stage: 'done', slice: null };
  const spec = read(path.join(dir, 'spec.md'));
  st.checkDate = field(spec, 'Check date')?.match(/\d{4}-\d{2}-\d{2}/)?.[0] || null;
  st.last = evs.at(-1).at;
  return st;
}
const hashOf = (f) => { const t = read(f); return t === null ? null : hashText(t); };
export const isOk = (st, stage, slice) => ['approved', 'skipped'].includes(st.stages[slice ? `${stage}/${slice}` : stage]?.status);
// The slice, if any, whose approved Verify already covered exactly this code.
const verifiedElsewhere = (st, n) => st.events.find((e) => e.type === 'gate' && e.stage === 'verify' && e.decision === 'approved' && e.slice !== n && e.hash === st.code)?.slice;
export function passedRuns(root, st, code) {
  const names = Object.keys(config(root).checks);
  return names.length > 0 && names.every((n) => { const r = st.events.findLast((e) => e.type === 'run' && e.name === n); return r && r.exit === 0 && r.hash === code; });
}

export function resolve(root, given) {
  if (given) { if (!items(root).includes(given)) fail(`No item called "${given}". Known items: ${items(root).join(', ') || 'none'}`); return given; }
  const all = items(root);
  const b = branch(root)?.match(/^(?:feature|fix)\/(.+)$/)?.[1];
  if (b) { const hit = all.filter((s) => b === s || b.startsWith(s + '-')).sort((x, y) => y.length - x.length)[0]; if (hit) return hit; }
  const act = read(path.join(root, '.aipdlc/active'))?.trim();
  if (act && all.includes(act)) return act;
  const open = all.filter((s) => state(root, s).next.stage !== 'done');
  return open.length === 1 ? open[0] : null;
}

// What must exist before a gate may be put to the human. Returns { problems, warnings }.
export function check(root, slug, stage, slice, planText) {
  const problems = [], warnings = [];
  const need = (c, m) => { if (!c) problems.push(m); };
  const st = state(root, slug), dir = itemDir(root, slug), cfg = config(root);
  if (!GATED.includes(stage)) return { problems: [`"${stage}" has no gate. Gated stages: ${GATED.join(', ')}`], warnings };
  if (['verify', 'release'].includes(stage)) {
    slice = Number(slice || st.next.slice || 1);
    need(st.slices.some((s) => s.n === slice), `Slice ${slice} isn't in the approved plan`);
  } else slice = null;
  const order = [...FRONT, 'verify', 'release', 'learn'];
  const n = st.next.stage === 'build' ? 'verify' : st.next.stage;
  if (st.closed) problems.push(`This item is finished: ${st.closed}`);
  else if (n === 'import') problems.push('Imported approvals need confirming first');
  else if (n !== stage && order.indexOf(stage) > order.indexOf(n) && !(stage === 'release' && isOk(st, 'verify', slice))) problems.push(`${LABEL[n]} has to be decided first`);
  if (stage === 'verify' && st.kind === 'feature') need(isOk(st, 'plan'), 'The plan is not approved, or changed since');
  const file = artefact(stage, slice);
  const t = stage === 'plan' && planText !== undefined ? planText : read(path.join(dir, file));
  if (t === null) { problems.push(`Missing .aipdlc/items/${slug}/${file}`); return { problems, warnings, slice }; }
  const spec = read(path.join(dir, 'spec.md'));
  if (stage === 'research') {
    const marks = (t.match(/\b(validated|assumed)\b/gi) || []).length;
    need(section(t, 'Findings'), 'Needs a "Findings" section');
    need(marks > 0, 'Mark each finding Validated or Assumed');
    need(section(t, 'Sources'), 'Needs a "Sources" section, even if it says what could not be found');
    need(section(t, 'Gaps'), 'Needs a "Gaps" section');
  }
  if (stage === 'problem') for (const f of ['Problem', 'Who', 'Cost', 'Why now']) need(field(t, f), `Needs a filled-in "**${f}:**" line`);
  if (stage === 'direction') {
    const d = [...t.matchAll(/^#{2,3}\s+Direction\s+[A-Z0-9]+/gim)].length;
    need(d >= 3, `Needs at least 3 directions, found ${d}`);
    need((t.match(/^\s*(?:[-*]\s+)?\*\*How it works:?\*\*:?[ \t]*\S/gim) || []).length >= d, 'Every direction needs a "**How it works:**" line');
  }
  if (stage === 'spec') {
    need(acIds(t).length > 0, 'Needs numbered acceptance criteria, such as "- AC-1: ..."');
    for (const f of ['Success metric', 'Riskiest assumption', 'Pass if', 'AI feature']) need(field(t, f), `Needs a filled-in "**${f}:**" line`);
    need(/\d/.test(field(t, 'Pass if') || ''), '"Pass if" needs a number, agreed before testing');
    need(/^\d{4}-\d{2}-\d{2}/.test(field(t, 'Check date') || ''), 'Needs "**Check date:** YYYY-MM-DD"');
    need(section(t, 'Non-goals'), 'Needs a "Non-goals" section');
    need(section(t, 'Failure map'), 'Needs a "Failure map" section');
  }
  if (stage === 'prototype') {
    for (const f of ['Pass if', 'Result', 'Outcome']) need(field(t, f), `Needs a filled-in "**${f}:**" line`);
    if (spec && field(t, 'Pass if')) need(hashText(field(t, 'Pass if')) === hashText(field(spec, 'Pass if') || ''), '"Pass if" differs from the approved spec. The bar can\'t move after testing.');
    need(section(t, 'What we learned'), 'Needs a "What we learned" section');
  }
  if (stage === 'plan') {
    const sl = parseSlices(t);
    need(sl.length > 0, 'List the slices as "### Slice 1: name (AC-1, AC-2)"');
    need(section(t, 'Rollback'), 'Needs a "Rollback" section');
    const covered = new Set(sl.flatMap((s) => s.acs));
    const missing = acIds(spec).filter((a) => !covered.has(a));
    need(!missing.length, `No slice covers ${missing.join(', ')}`);
  }
  if (stage === 'verify') {
    need(st.code, 'Nothing is committed yet');
    const dup = verifiedElsewhere(st, slice);
    need(!dup, `No new code since slice ${dup} was verified`);
    const d = dirty(root);
    need(!d.length, `Commit or remove these first: ${d.slice(0, 5).join(', ')}${d.length > 5 ? ` and ${d.length - 5} more` : ''}`);
    need(Object.keys(cfg.checks).length, 'No checks are set in .aipdlc/config.json, such as "checks": {"test": "npm test"}');
    for (const name of Object.keys(cfg.checks)) {
      const r = st.events.findLast((e) => e.type === 'run' && e.name === name);
      need(r && r.hash === st.code, `"${name}" hasn't been run on this version. Use: aipdlc run`);
      if (r && r.hash === st.code) need(r.exit === 0, `"${name}" is failing`);
    }
    if (/^yes/i.test(field(spec, 'AI feature') || '') && st.kind === 'feature') need(cfg.checks.eval, 'This is an AI feature, so config needs an "eval" check that fails below the agreed threshold');
    const rv = st.events.findLast((e) => e.type === 'review');
    need(rv && rv.hash === st.code, 'The reviewer agent hasn\'t reviewed this version');
    if (rv && rv.hash === st.code) { need(rv.blocking !== null, 'The review didn\'t end with a "BLOCKING: <number>" line, so run it again'); if (rv.blocking) warnings.push(`${rv.blocking} blocking review finding(s) still open`); }
    const rows = Object.fromEntries(t.split('\n').map((l) => l.match(/^\s*(?:[-*]\s+|\|\s*)\*{0,2}(AC-\d+)\*{0,2}\s*[|:]\s*(Met|Not met|Not checked)\s*[|:]\s*(.*?)\s*\|?\s*$/i)).filter(Boolean).map((m) => [m[1].toUpperCase(), m]));
    const planned = st.slices.find((s) => s.n === slice)?.acs || [];
    const want = planned.length ? planned : st.kind === 'fix' ? ['AC-1'] : acIds(spec);
    for (const a of want) {
      need(rows[a] && rows[a][3], `${a} needs a row: | ${a} | Met, Not met or Not checked | evidence |`);
      if (rows[a] && !/^met$/i.test(rows[a][2])) warnings.push(`${a}: ${rows[a][2]}`);
    }
    if (st.kind === 'fix') {
      const base = git(root, 'merge-base', 'HEAD', cfg.defaultBranch) || git(root, 'merge-base', 'HEAD', `origin/${cfg.defaultBranch}`);
      const files = base ? (git(root, 'diff', '--name-only', base, 'HEAD') || '').split('\n').filter((f) => f && !own(f)) : [];
      need(files.length, `No changes found compared with ${cfg.defaultBranch}`);
      const hot = files.filter((f) => cfg.sensitivePaths.some((p) => new RegExp(p, 'i').test(f)));
      need(!hot.length, `Touches a sensitive area (${hot.slice(0, 3).join(', ')}), so this must be a full item, not a fix`);
    }
  }
  if (stage === 'release') for (const f of ['Preview checked', 'Rollback', 'Watch after release']) need(field(t, f), `Needs a filled-in "**${f}:**" line`);
  if (stage === 'learn') {
    for (const f of ['Target', 'Actual', 'Lesson']) need(field(t, f), `Needs a filled-in "**${f}:**" line`);
    if (st.checkDate && st.checkDate > new Date().toISOString().slice(0, 10)) warnings.push(`The agreed check date is ${st.checkDate}, which hasn't arrived`);
  }
  if (stage !== 'plan') {
    const c = read(path.join(dir, cardFile(stage, slice)));
    if (c === null) problems.push(`Missing gate card .aipdlc/items/${slug}/${cardFile(stage, slice)}`);
    else for (const h of CARD) need(field(c, h), `Gate card needs a filled-in "**${h}:**" line`);
  }
  return { problems, warnings, slice };
}

const MARK = '<!-- aipdlc v2: everything below is generated from .aipdlc/items. Do not edit. -->';
export function renderLog(root) {
  const f = path.join(root, 'aipdlc-log.md');
  const legacy = (read(f) ?? '# AIPDLC log\n').split(MARK)[0].trimEnd();
  const NAMES = { approved: 'Approved', changes: 'Changes requested', rejected: 'Rejected' };
  const out = [];
  for (const slug of items(root)) for (const e of events(root, slug)) {
    const head = (s) => `## ${e.at} — Item: ${slug} — Stage: ${s}${e.slice ? ` (slice ${e.slice})` : ''}`;
    if (e.type === 'gate') out.push([e.at, `${head(LABEL[e.stage])}\n**Proposed:** ${e.proposed || '—'}\n**Decision:** ${NAMES[e.decision]}${e.choice && !/^approve$/i.test(e.choice) ? ` — "${e.choice}"` : ''}\n**Recorded by:** ${e.source}${e.warnings?.length ? `\n**Known gaps:** ${e.warnings.join('; ')}` : ''}`]);
    if (e.type === 'skip') out.push([e.at, `${head(LABEL[e.stage])}\n**Decision:** Skipped by the human\n**Reason:** ${e.reason}`]);
    if (e.type === 'note') out.push([e.at, `${head('Decision note')}\n**Notes:** ${e.text}`]);
    if (e.type === 'closed') out.push([e.at, `${head('Closed')}\n**Notes:** ${e.reason}`]);
  }
  out.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  fs.writeFileSync(f, `${legacy}\n\n${MARK}\n${out.map((o) => `\n${o[1]}\n`).join('')}`);
}
