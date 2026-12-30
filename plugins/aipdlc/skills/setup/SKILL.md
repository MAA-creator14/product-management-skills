---
name: setup
description: Set up the AI PDLC in a project, move an existing aipdlc-log.md over, or fix a broken setup. Use when the user says "set up the AIPDLC", "add the pipeline to this project", "migrate my AIPDLC log", or when a pipeline command says the project isn't set up.
---

# Set up the AI PDLC

The script is `node "${CLAUDE_PLUGIN_ROOT}/scripts/aipdlc.mjs"`, written below as `aipdlc`.

1. **Check the basics.** Run `aipdlc doctor`. It needs Node 20.11 or later and a git repository. If Node is missing, stop: hooks can't run, so nothing would be enforced.
2. **Ask where records should live.** They include product decisions and research, so check whether the repo is public first.
   - In git: `aipdlc init`. Shared, backed up, and visible to anyone who can see the repo.
   - This computer only: `aipdlc init --local`. Private, but not backed up. In this case, also offer to add `aipdlc-log.md` to `.gitignore`.
3. **Confirm the checks** in `.aipdlc/config.json`. Each one must fail when something is wrong. With no tests at all, say so plainly and offer to add a first one.
4. **Fill in `.aipdlc/context.md`** from the README, existing docs and a few questions. One page at most.
5. **Look at merging and releases.** Tell the user:
   - whether merging to the main branch goes live automatically
   - whether GitHub can require checks before merging. If it can, offer to turn that on, and only do it after a yes. Private repos may need a paid plan.
   - that hooks can't stop them pressing Merge on GitHub
6. **Existing `aipdlc-log.md`?** Leave its text alone, since new entries go below it. For each unfinished item, read the log and suggest where to resume, but **ask the user to confirm the stage**. Then run `aipdlc migrate <item> --next <stage> --title "..."` and follow what it prints. Finished items don't need moving.
7. **Commit** the setup if the user agrees, and suggest starting a new session so everything loads.

## Settings

| Setting | Meaning |
|---|---|
| `checks` | Commands that must pass before Verify. AI features need one called `eval`. |
| `openPaths` | Folders that can be edited before the plan is approved |
| `sensitivePaths` | File name patterns that turn a fix into a feature |
| `deployPatterns` | Extra commands that count as going live |
| `stages.<stage>.skill` | Use a different skill for this stage |
| `stages.<stage>.extraSkills` | Extra skills, as `{"skill": "...", "when": "..."}` |
