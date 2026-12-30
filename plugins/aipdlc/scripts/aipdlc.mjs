#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import * as C from './core.mjs';
import { handle } from './hooks.mjs';

const [cmd, ...rest] = process.argv.slice(2);
const flags = {}, args = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) { const [k, v] = rest[i].slice(2).split(/=(.*)/s); flags[k] = v ?? (rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true); }
  else args.push(rest[i]);
}
const say = (s) => console.log(s);
const fail = (m) => { throw new C.UserError(m); };
const needRoot = () => C.findRoot() || fail('This project isn\'t set up yet. Use the aipdlc:setup skill, or run: aipdlc init');
const pick = (root, s) => C.resolve(root, s) || fail(`Which item? ${C.items(root).join(', ') || 'None exist yet. Use: aipdlc new feature <name>'}`);
const isStage = (s) => C.GATED.includes(s) || s === 'build';
const REG = process.env.AIPDLC_REGISTRY || path.join(os.homedir(), '.claude/aipdlc/portfolio.json');
const registry = () => { const t = C.read(REG); return t ? JSON.parse(t) : { version: 1, items: [] }; };

const commands = {
  init() {
    const top = C.git(process.cwd(), 'rev-parse', '--show-toplevel') || fail('This folder isn\'t a git repository. Run "git init" first.');
    const dir = path.join(top, '.aipdlc');
    if (fs.existsSync(path.join(dir, 'config.json'))) fail('Already set up.');
    fs.mkdirSync(path.join(dir, 'items'), { recursive: true });
    const checks = {};
    const pkg = JSON.parse(C.read(path.join(top, 'package.json')) || '{}').scripts || {};
    for (const n of ['test', 'typecheck', 'lint', 'build']) if (pkg[n] && !/no test specified/.test(pkg[n])) checks[n] = `npm run ${n}`;
    const def = C.git(top, 'symbolic-ref', '--short', 'refs/remotes/origin/HEAD')?.replace('origin/', '') || ['main', 'master'].find((b) => C.git(top, 'rev-parse', '--verify', b) !== null) || C.branch(top) || 'main';
    fs.writeFileSync(path.join(dir, 'config.json'), JSON.stringify({ ...C.DEFAULTS, defaultBranch: def, checks }, null, 2) + '\n');
    fs.writeFileSync(path.join(dir, '.gitignore'), flags.local ? '*\n' : 'active\nitems/*/change.diff\n');
    for (const f of ['context.md', 'lessons.md']) if (!fs.existsSync(path.join(dir, f))) fs.writeFileSync(path.join(dir, f), f === 'context.md' ? '# Product context\n\n**Users:** <who>\n**Business model:** <how it makes money>\n**Key metrics:** <with current numbers>\n**Constraints:** <deadlines, budget, privacy, tech>\n' : '# Lessons\n\nAdded at the Learn stage. Read at Research and Spec.\n');
    say(`Set up in ${dir}\nMain branch: ${def}\nChecks: ${Object.keys(checks).join(', ') || 'none found, so add at least one to config.json'}\nRecords: ${flags.local ? 'kept on this computer only' : 'saved in git with the project'}`);
  },
  new() {
    const root = needRoot(), [kind, slug] = args;
    if (!['feature', 'fix'].includes(kind) || !C.validSlug(slug)) fail('Use: aipdlc new feature|fix <short-name> --title "..."   (lowercase letters, numbers and dashes)');
    if (C.items(root).includes(slug)) fail(`"${slug}" already exists.`);
    C.append(root, slug, { type: 'created', kind, title: typeof flags.title === 'string' ? flags.title : slug });
    fs.writeFileSync(path.join(root, '.aipdlc/active'), slug);
    commands.status(slug);
  },
  use() { const root = needRoot(); const s = pick(root, args[0]); fs.writeFileSync(path.join(root, '.aipdlc/active'), s); commands.status(s); },
  status(given) {
    const root = needRoot(), st = C.state(root, pick(root, given || args[0]));
    if (flags.json) return say(JSON.stringify({ slug: st.slug, kind: st.kind, next: st.next, closed: st.closed, checkDate: st.checkDate, slices: st.slices, stages: Object.fromEntries(Object.entries(st.stages).map(([k, v]) => [k, { status: v.status, why: v.why }])) }, null, 2));
    say(`${st.title} [${st.slug}, ${st.kind}]`);
    for (const [k, r] of Object.entries(st.stages)) say(`  ${C.LABEL[r.stage]}${r.slice && st.kind === 'feature' ? ` slice ${r.slice}` : ''}: ${r.status}${r.why ? ` (${r.why})` : ''}`);
    say(st.closed ? `Finished: ${st.closed}` : `Next: ${C.LABEL[st.next.stage]}${st.next.slice && st.kind === 'feature' ? ` slice ${st.next.slice}` : ''}`);
  },
  stage() {
    const root = needRoot(), s = args[0], c = C.config(root).stages[s] || {};
    if (!isStage(s)) fail(`Stages: ${C.GATED.join(', ')}, build`);
    say(`Skill: ${c.skill ? `${c.skill} (set by this project; if it isn't installed, say so and use ${C.DEFAULT_SKILL[s] || 'the stage file'})` : C.DEFAULT_SKILL[s] || 'none, follow the stage file'}`);
    for (const e of c.extraSkills || []) say(`Also: ${e.skill}, when ${e.when}`);
  },
  check() {
    const root = needRoot(), stage = args.find(isStage) || fail(`Use: aipdlc check <stage> [item] [--slice n]`);
    const slug = pick(root, args.find((a) => !isStage(a)));
    const r = C.check(root, slug, stage, flags.slice);
    r.problems.forEach((p) => say(`✗ ${p}`)); r.warnings.forEach((w) => say(`! ${w}`));
    if (r.problems.length) { process.exitCode = 1; return; }
    const tag = stage === 'plan' ? `[aipdlc ${slug}/plan]` : `[aipdlc ${slug}/${stage}${r.slice ? `/${r.slice}` : ''}]`;
    say(`✓ Ready for the gate. Tag: ${tag}`);
  },
  run() {
    const root = needRoot(), slug = pick(root, args[0]), checks = C.config(root).checks;
    if (!Object.keys(checks).length) fail('No checks in .aipdlc/config.json.');
    const d = C.dirty(root);
    if (d.length) fail(`Commit first, so results belong to a known version. Uncommitted: ${d.slice(0, 5).join(', ')}`);
    const hash = C.codeHash(root) || fail('Nothing is committed yet.');
    let bad = 0;
    for (const [name, command] of Object.entries(checks)) {
      const t = Date.now(), r = spawnSync(command, { cwd: root, shell: true, encoding: 'utf8', maxBuffer: 64e6 });
      const exit = r.status ?? 1, secs = Math.round((Date.now() - t) / 1000);
      const same = C.codeHash(root) === hash && !C.dirty(root).length;
      C.append(root, slug, { type: 'run', name, command, exit, hash: same ? hash : null, secs });
      say(`${exit ? '✗' : '✓'} ${name} (${secs}s)${same ? '' : ' — it changed files, so commit and run again'}`);
      if (exit) { bad++; say(((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-25).join('\n')); }
    }
    if (bad) process.exitCode = 1;
  },
  note() {
    const root = needRoot(), text = typeof flags.text === 'string' ? flags.text : fail('Use: aipdlc note [item] --text "..."');
    C.append(root, pick(root, args[0]), { type: 'note', text }); say('Noted. This does not approve anything.');
  },
  close() {
    const root = needRoot(), slug = pick(root, args[0]), st = C.state(root, slug);
    if (st.kind !== 'fix') fail('Features finish at Learn, or when the user stops them at a gate.');
    if (!C.isOk(st, 'verify', 1)) fail('This fix isn\'t verified yet.');
    C.append(root, slug, { type: 'closed', reason: 'Fix merged' }); say(`${slug} closed.`);
  },
  migrate() {
    const root = needRoot(), slug = args[0], next = flags.next;
    if (!C.validSlug(slug) || !C.FRONT.concat('build').includes(next)) fail(`Use: aipdlc migrate <item> --next <${C.FRONT.join('|')}|build> --title "..."   (next = the stage it should resume at)`);
    if (C.items(root).includes(slug)) fail(`"${slug}" already exists.`);
    C.append(root, slug, { type: 'created', kind: 'feature', title: typeof flags.title === 'string' ? flags.title : slug });
    for (const s of next === 'build' ? C.FRONT : C.FRONT.slice(0, C.FRONT.indexOf(next))) C.append(root, slug, { type: 'imported', stage: s, from: 'earlier log' });
    fs.writeFileSync(path.join(root, '.aipdlc/active'), slug);
    say(C.state(root, slug).importPending ? `Imported. Ask the user to confirm with the tag [aipdlc ${slug}/import]` : 'Created. Nothing to confirm.');
  },
  import() {
    const root = needRoot(), t = C.read(args[0]) ?? fail(`Can't read ${args[0]}`);
    const slug = t.match(/^\*\*Item:\*\*\s*([a-z0-9-]+)\s*$/m)?.[1], title = t.match(/^\*\*Title:\*\*\s*(.+)$/m)?.[1];
    if (!C.validSlug(slug)) fail('The handoff has no valid "**Item:**" line.');
    if (C.items(root).includes(slug)) fail(`"${slug}" already exists.`);
    const files = [...t.matchAll(/^<!-- aipdlc:file ([a-z]+)\.md (approved|draft) -->\n([\s\S]*?)^<!-- aipdlc:end -->/gm)];
    if (!files.length) fail('The handoff contains no stage files.');
    const by = Object.fromEntries(files.map((f) => [f[1], f]));
    C.append(root, slug, { type: 'created', kind: 'feature', title: title || slug, from: 'chat' });
    let chain = true;
    for (const s of C.FRONT) {
      if (!by[s]) { chain = false; continue; }
      const body = by[s][3];
      fs.writeFileSync(path.join(C.itemDir(root, slug), `${s}.md`), body);
      if (chain && by[s][2] === 'approved' && s !== 'plan') C.append(root, slug, { type: 'imported', stage: s, from: 'chat', hash: C.hashText(body) }); else chain = false;
    }
    fs.writeFileSync(path.join(root, '.aipdlc/active'), slug);
    say(C.state(root, slug).importPending ? `Imported. These approvals were recorded in chat, so ask the user to confirm them with the tag [aipdlc ${slug}/import]` : 'Imported as drafts. Nothing was marked approved.');
  },
  log() { C.renderLog(needRoot()); say('aipdlc-log.md rebuilt.'); },
  register() {
    const root = needRoot(), slug = pick(root, args[0]), r = registry();
    if (!['P1', 'P2', 'P3'].includes(flags.tier) && !flags.status) fail('Use: aipdlc register [item] --tier P1|P2|P3 [--status active|parked|done] [--why "..."]   (the user sets the tier)');
    const cur = r.items.find((x) => x.slug === slug && x.repo === root) || (r.items.push({ slug, repo: root, tier: null, status: 'active' }), r.items.at(-1));
    if (flags.tier) cur.tier = flags.tier; if (flags.status) cur.status = flags.status; if (typeof flags.why === 'string') cur.why = flags.why;
    cur.changed = new Date().toISOString().slice(0, 10);
    fs.mkdirSync(path.dirname(REG), { recursive: true }); fs.writeFileSync(REG, JSON.stringify(r, null, 2) + '\n');
    say(`${slug}: ${cur.tier || 'no tier'}, ${cur.status}`);
  },
  board() {
    const today = Date.now(), rows = [], flagsOut = [], tally = {};
    const reg = registry().items, here = C.findRoot();
    const repos = [...new Set([...reg.map((r) => r.repo), ...(here ? [here] : [])])];
    for (const repo of repos) {
      if (C.findRoot(repo) !== repo) { flagsOut.push(`${repo}: not found or not set up`); continue; }
      const known = new Set();
      for (const slug of C.items(repo)) {
        const st = C.state(repo, slug), r = reg.find((x) => x.slug === slug && x.repo === repo) || {};
        for (const e of st.events) if (e.type === 'gate' && e.stage !== 'import') (tally[e.stage] ||= []).push([e.at, e.decision]);
        known.add(slug);
        const idle = Math.floor((today - Date.parse(st.last)) / 864e5);
        const f = [];
        for (const s of Object.values(st.stages)) if (s.status === 'stale') f.push(`stale: ${C.LABEL[s.stage]}`);
        if (st.next.stage === 'learn' && st.checkDate && Date.parse(st.checkDate) < today) f.push(`Learn overdue since ${st.checkDate}`);
        if (idle > 14 && st.next.stage !== 'done') f.push(`idle ${idle}d`);
        rows.push({ slug, repo: path.basename(repo), tier: r.tier || '–', status: st.next.stage === 'done' ? 'done' : r.status || 'active', next: C.LABEL[st.next.stage] + (st.next.slice && st.kind === 'feature' ? ` s${st.next.slice}` : ''), order: C.GATED.indexOf(st.next.stage === 'build' ? 'verify' : st.next.stage), idle, flags: [...new Set(f)].join(', ') || '–' });
      }
      if (!flags.offline) try {
        const prs = JSON.parse(execFileSync('gh', ['pr', 'list', '--state', 'merged', '--limit', '30', '--json', 'number,title,headRefName,mergedAt'], { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 15000 }));
        const since = C.git(repo, 'log', '--diff-filter=A', '--format=%aI', '--', '.aipdlc/config.json')?.split('\n').at(-1) || new Date(fs.statSync(path.join(repo, '.aipdlc/config.json')).birthtime).toISOString();
        for (const p of prs.filter((x) => Date.parse(x.mergedAt) > Date.parse(since))) {
          const b = p.headRefName.replace(/^(feature|fix)\//, ''), slug = [...known].filter((s) => b === s || b.startsWith(s + '-')).sort((x, y) => y.length - x.length)[0];
          const good = slug && C.events(repo, slug).some((e) => e.stage === 'verify' && (e.type === 'skip' || e.decision === 'approved') && e.at <= p.mergedAt);
          if (!good) flagsOut.push(`${path.basename(repo)} PR #${p.number} "${p.title}" was merged without an approved Verify`);
        }
      } catch { flagsOut.push(`${path.basename(repo)}: couldn't check merged PRs on GitHub`); }
    }
    rows.sort((a, b) => (a.status === 'active' ? 0 : 1) - (b.status === 'active' ? 0 : 1) || a.tier.localeCompare(b.tier) * (a.tier === '–' ? -1 : b.tier === '–' ? -1 : 1) || b.order - a.order || b.idle - a.idle);
    const stats = Object.entries(tally).map(([s, l]) => { l.sort((a, b) => (a[0] < b[0] ? -1 : 1)); let run = 0; for (const x of [...l].reverse()) { if (x[1] !== 'approved') break; run++; } return { stage: C.LABEL[s], total: l.length, changed: l.filter((x) => x[1] !== 'approved').length, run }; });
    if (flags.json) return say(JSON.stringify({ rows, flags: flagsOut, stats }, null, 2));
    say('| Item | Repo | Tier | Status | Next | Idle | Flags |\n|---|---|---|---|---|---|---|');
    rows.forEach((r) => say(`| ${r.slug} | ${r.repo} | ${r.tier} | ${r.status} | ${r.next} | ${r.idle}d | ${r.flags} |`));
    if (flagsOut.length) say(`\nNeeds attention:\n- ${flagsOut.join('\n- ')}`);
    if (stats.length) say(`\nDo gates change anything?\n${stats.map((s) => `- ${s.stage}: ${s.changed} of ${s.total} changed the work${s.run >= 10 ? ` — approved ${s.run} times in a row, so ask whether this gate is still useful` : ''}`).join('\n')}`);
  },
  doctor() {
    const major = Number(process.versions.node.split('.')[0]);
    say(`${major >= 20 ? '✓' : '✗'} Node ${process.versions.node}${major >= 20 ? '' : ' (needs 20.11 or later)'}`);
    const root = C.findRoot(); say(root ? `✓ Set up at ${root}` : '✗ This project isn\'t set up'); if (!root) return;
    const cfg = C.config(root); say(`${Object.keys(cfg.checks).length ? '✓' : '✗'} Checks: ${Object.keys(cfg.checks).join(', ') || 'none'}`);
    for (const s of C.items(root)) { try { C.state(root, s); say(`✓ ${s}`); } catch (e) { say(`✗ ${s}: ${e.message}`); } }
  },
  hook() {
    let i; try { i = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { return; }
    const r = handle(i); if (r) say(JSON.stringify(r));
  },
};
try {
  if (!Object.hasOwn(commands, cmd ?? '')) { say(`aipdlc ${Object.keys(commands).filter((c) => c !== 'hook').join(' | ')}`); process.exitCode = cmd ? 1 : 0; }
  else commands[cmd]();
} catch (e) { if (!(e instanceof C.UserError)) throw e; console.error(e.message); process.exitCode = 1; }
