# AI PDLC

An AI product development lifecycle for product managers who build with Claude. It takes a feature from research to measured results. Claude does the work, you make the decisions, and scripts check that neither gets skipped.

> **Status: early.** See [Where it works](#where-it-works) for what has been tested.

## Why

Instructions alone don't hold. In an earlier version of this pipeline, which was only a prompt, some work was merged before anything had been verified. This version adds three things:

- **Your answers are recorded by a hook,** not written up by Claude.
- **A gate can't open until the work is there.** For example, a spec needs numbered criteria and a pass mark.
- **Claude is blocked from merging, pushing to your main branch, or going live** before you've approved it.

## Install

You need [Claude Code](https://code.claude.com), git, and Node 20.11 or later.

```
/plugin marketplace add MAA-creator14/product-management-skills
/plugin install aipdlc@product-management-skills
```

Start a new session in your project, then:

```
/aipdlc:setup
/aipdlc:pipeline I want to add CSV export
```

## The stages

| Stage | You decide |
|---|---|
| 1 Research | Is this enough evidence? |
| 2a Problem | Is this the right problem? |
| 2b Direction | Which of at least three approaches? |
| 3 Spec | Is this the right thing, and the right pass mark? |
| 4 Prototype | Did the riskiest assumption pass? |
| 5 Plan | Is this approach and order right? |
| 6 Build | *Nothing yet* |
| 7 Verify | Is this safe to merge? |
| 8 Release | Should it go live? |
| 9 Learn | Did it work? Keep, change or stop? |

Stages 6 to 8 repeat for each slice of the plan. **Fixes** that add no new behaviour go straight to Verify, unless they touch sign-in, payments, personal data or the database.

Every gate shows the evidence, what's still unproven, and the strongest reason to say no. Typing "looks good" isn't an approval, because you have to choose Approve. To skip a stage, type `skip: <your reason>`, and the reason is logged.

## Skills

Each one also works without the pipeline.

| Skill | Use it for |
|---|---|
| `pipeline` | Running a feature or fix through the stages |
| `portfolio` | One board across all your projects |
| `setup` | Adding this to a project |
| `research` | Findings from interviews, data and the market |
| `frame-problem` | One clear problem statement |
| `solution-directions` | Three or more bets that break the problem at different points |
| `spec` | PRD, user stories and acceptance criteria |
| `evals` | Testing whether an AI feature is good enough |
| `prototype-logic` | Trying to break your product rules before you build them |
| `prototype-ui` | Testing a design with real people, using a rough prototype and a session kit |

You can swap in your own, such as your company's PRD format. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Where it works

| Where | What you get | Tested |
|---|---|---|
| Claude Code, terminal | Everything | Yes |
| Claude Code, desktop Code tab | Expected to match the terminal | Not yet |
| Claude Code on the web | Unknown | Not yet |
| Cowork | Unknown | Not yet |
| Claude chat | Stages 1 to 4 and Learn as a guided conversation. **Nothing is enforced.** A handoff file carries the work into Claude Code. | Not yet |

## What it can't do

- **It can't stop you pressing Merge on GitHub.** The board will show that it happened. Turn on GitHub's required checks if your plan has them.
- **It isn't a security boundary.** It stops mistakes and shortcuts. A determined agent with shell access could find a way round.
- **It only works where it's installed.** Someone else working on the repo without the plugin isn't covered.
- **It needs Node.** Without it the hooks can't run, so nothing is enforced.

## Your data

Records are files in your project's `.aipdlc` folder. The plugin has no analytics and sends your records nowhere. **If your repo is public, your research and decisions are too,** unless you choose "this computer only" at setup. The board uses your GitHub login to list merged pull requests.

## Licence

MIT
