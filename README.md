# Product management skills

Claude skills for everyday product management work. They turn rough input into documents you can share, and they mark what is missing instead of making it up.

| Skill | Give it | Get back | Status |
|---|---|---|---|
| [decision-log](skills/decision-log) | Transcripts or notes from Granola, Gemini or similar | A shared log of what was decided, by whom, why, the alternatives and the trade-offs | **Available** |
| [leadership-update](skills/leadership-update) | Your goals, metrics and notes | A short update for your manager or CPO on progress, gaps and what you need | **Available** |
| [prd-generator](skills/prd-generator) | A rough outline, or what you learned in discovery | A PRD with a story map, or a one-page discovery brief if it's too early | **Available** |
| quarterly-okr-outline | Strategy, last quarter's results, constraints | Draft OKRs, with weak key results challenged | Coming soon |
| prioritisation-referee | A backlog with rough estimates | A RICE ranking and the estimates that could change it | Coming soon |
| business-case-builder | Adoption, price and cost inputs | Scenarios, payback and break-even adoption | Coming soon |
| interview-synthesiser | Interview transcripts or notes | Themes backed by exact quotes | Coming soon |
| prd-to-jira | A PRD | Epics and stories with acceptance criteria | Coming soon |

## Decision log

Three months after launch, someone senior asks why you didn't build SMS. You remember it was a good reason. You can't remember the reason.

This skill finds the decisions in your meeting transcripts and records the reasoning behind them, so you can communicate a decision and refer back to it whenever you need to.

- **New here?** Follow the [guide](docs/decision-log-guide.md) and try it on one meeting.
- **Want to see the result first?** Read the [worked example](skills/decision-log/references/example.md).

Things to ask:

- "What did we decide in this meeting? Here's the transcript."
- "Do my weekly decision sweep from these transcripts."
- "Write up this week's decisions for my CPO."
- "Which of our decisions need revisiting?"

It can publish to Confluence if you have that connection, but only after you approve the entries. Otherwise you get text to paste.

## Leadership update

You shipped three things this month. Your CPO reads your update and replies: "Great, but are we going to hit the number?"

This skill builds your update around that question. For each goal it covers where you are, what changed, the gap, what you're doing about it and what you need. It works for one product, or for several products and markets.

Read the [worked example](skills/leadership-update/references/example.md) to see the same difficult month written for a manager and for a CPO.

Things to ask:

- "Write my weekly update for my manager from these notes."
- "Turn my last four weekly updates into one for my CPO."
- "Write a portfolio update across my three markets."

## PRD generator

You have half a page of notes, a keen stakeholder and a launch date. What you don't have is any idea why customers have the problem.

This skill checks your evidence before it writes anything. If you know enough, you get a PRD in two parts: "Should we do this?", then "How will we build and launch it?", with a story map to split the work into releases. If you don't, you get a one-page plan for what to find out first.

See one idea go from [rough outline to discovery brief](skills/prd-generator/references/example-discovery.md), then to a [finished PRD](skills/prd-generator/references/example-prd.md).

Things to ask:

- "Turn this rough outline into a PRD."
- "Here's what we learned in discovery. Is it ready for a PRD?"
- "Part 1 is approved. Write Part 2."
- "Review my PRD. What would engineering push back on?"

Story mapping comes from Jeff Patton.

**Using the AI PDLC plugin below?** It has its own `spec` skill. Use that if you're building with Claude Code, and this one if you need to win agreement from other people first. A PRD from this skill has the sections the plugin's spec check looks for.

## AI PDLC (plugin, early version)

Takes a feature from research to measured results, with your approval at each gate. It's a plugin because it includes automatic checks as well as skills, so copying the `skills/` folder won't install it. In Claude Code:

```
/plugin marketplace add MAA-creator14/product-management-skills
/plugin install aipdlc@product-management-skills
```

So far it has only been tested in the Claude Code terminal, and not yet on a full real project. [Read more](plugins/aipdlc).

## Tell the skills how your team works (optional)

Create a file called `pm-context.md` in `~/.claude/` or your working folder, and answer these:

```markdown
- My goals, with targets and where we should be by when:
- Which goals are product goals, and which are market goals:
- The early signals for each goal, and why they matter:
- Who reads my updates, how often, and what they usually ask:
- Where the decision log lives:
- Who can see it:
- Who can decide what, and which decisions need an approver:
- Where sensitive decisions go:
```

**Keep that file private.** Don't add it to this repo, or to any other public one.

## Install

### Claude Code

```bash
git clone https://github.com/MAA-creator14/product-management-skills.git
mkdir -p ~/.claude/skills
cp -r product-management-skills/skills/* ~/.claude/skills/
```

This installs every available skill, and replaces the files of any you already have with the same name. Start a new session afterwards.

### Claude app

Zip the `skills/decision-log` folder and upload it where you manage your skills, if your plan and organisation allow it.

## Adding a skill

1. Create a folder in `skills/`, named in lowercase with hyphens, such as `skills/prd-generator`.
2. Put the workflow in a file called `SKILL.md`. Start it with a name that matches the folder, and a description of when to use the skill.
3. Put templates, guidance and examples in `references/`, and any calculations that must be exact in `scripts/`.
4. In the table above, link the skill's name to its folder and change its status to **Available**.
5. If people need help getting started, add a guide in `docs/`.

Please don't include company data, customer data or real transcripts in skills, issues or pull requests.

## Licence

[MIT](LICENSE)
