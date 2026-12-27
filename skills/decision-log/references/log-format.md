# Decision log format

Entries follow the order of S.P.A.D.E. (Setting, People, Alternatives, Decide, Explain), a decision-making framework created by Gokul Rajaram and Jeff Kolovson at Square. This log records decisions after they are made. It does not run the full S.P.A.D.E. process.

## Status

| Status | Use when |
|---|---|
| Decided | One person with the authority to decide made a clear commitment, and any approval needed was given explicitly |
| Awaiting approval | The decision is made, but a named approver hasn't said yes |
| Proposed | Someone suggested or leaned towards it, or it isn't clear that they had the authority |
| Open | A question or disagreement was left unresolved |
| Superseded | A later entry replaces it |

Wording alone proves nothing. "We'll go with email" is a decision from the person who owns the choice, and a proposal from anyone else. "Let's probably", "I think" and "maybe" are proposals. If you can't tell who had the authority, use Proposed and ask.

An action is not a decision. "Sam will check the pricing" belongs in the team's task tool.

## People

- **Responsible:** one named person who made the decision and owns the result. Others may carry out the work.
- **Approver:** the person who approved it, with the date, or "None needed". Many decisions don't need one, so don't seek an approver just to fill the field.
- **Consulted:** people whose input shaped the decision, whether they were in the meeting or not. Attending without giving input doesn't count.

## Page layout

```markdown
# Decision log

**Covers:** <product area> | **Maintained by:** <name> | **Last updated:** <date>

| ID | Date | Decision | Why, in one line | Responsible | Status |
|---|---|---|---|---|---|

## Entries

### D-<number>: <the decision as a full statement>

**Status:** <status> | **Date:** <date decided> | **Source:** <meeting name and date>

**Responsible:** <one name>
**Approver:** <name and date, or "None needed">
**Consulted:** <names or teams, or "Nobody recorded">

**The problem and why now**
<what forced the decision, and the deadline if there was one>

**Alternatives considered**
| Option | For | Against | Outcome |
|---|---|---|---|
| <option> | | | **Chosen** |
| <option> | | | Rejected: <main reason> |

**Why we chose this**
<the reasoning given at the time>

**What we're giving up**
<the costs and objections accepted, without naming who raised them>

**What changes, and for whom**
<teams, customers or plans affected>

**Expected result:** <what should happen, and by when>
**Revisit if:** <a condition or date someone can check>
**What happened:** <added at review>
**Replaces / replaced by:** <ID, or leave this line out>
```

## Rules

- Put the newest entries first. Never reuse an ID.
- Proposals and open questions get an ID too, and keep it when they are decided. Only fill in the fields that are known.
- When a proposal is decided, update its status and complete the entry. Once decided, the content stays as it is.
- Write titles that make sense a year later. "Launch in market A before market B" is better than "Launch order".
- Write for someone who wasn't there. Expand abbreviations and leave out in-jokes and personal remarks.
- Keep the reasons people gave at the time. Don't improve them with hindsight.
