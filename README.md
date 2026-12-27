# Product management skills

Claude skills for everyday product management work. They turn rough input into documents you can share, and they mark what is missing instead of making it up.

| Skill | Give it | Get back | Status |
|---|---|---|---|
| [decision-log](skills/decision-log) | Transcripts or notes from Granola, Gemini or similar | A shared log of what was decided, by whom, why, the alternatives and the trade-offs | **Available** |
| prd-generator | Rough notes or a problem statement | A 1-2 page PRD | Coming soon |
| quarterly-okr-outline | Strategy, last quarter's results, constraints | Draft OKRs, with weak key results challenged | Coming soon |
| prioritisation-referee | A backlog with rough estimates | A RICE ranking and the estimates that could change it | Coming soon |
| business-case-builder | Adoption, price and cost inputs | Scenarios, payback and break-even adoption | Coming soon |
| interview-synthesiser | Interview transcripts or notes | Themes backed by exact quotes | Coming soon |
| weekly-cpo-update | The week's metrics and notes | A one-page, metrics-first update | Coming soon |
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

### Tell it how your team works (optional)

Create a file called `pm-context.md` in `~/.claude/` or your working folder, and answer these:

```markdown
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
