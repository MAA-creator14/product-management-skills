# Views for different audiences

Every view comes from the same log. Keep the IDs, link to the page, and don't add facts that aren't in the entries. Shorten the reasoning if you need to, but don't make it sound more certain than it was.

Include entries marked Proposed or Open only in their own section, never among the decisions.

## What good sounds like

**Before:** "We're going with email reminders."

**After:** "We're launching reminders by email only, because we can only build one channel this quarter. Some customers will miss them. We'll look at SMS again if fewer than one in five lead to payment within seven days."

The second version gives the reason, the cost and what would change our minds. Every view below should do the same, at a length that suits the reader. If the log doesn't hold one of the three, ask for it and don't fill it in yourself.

## Team

They need to know what changes for them, and enough reasoning to make good choices by themselves.

```markdown
# Decisions: <period>

## <Decision> (D-<number>)
**Why:** <reason>
**What we turned down:** <options, with the main reason for each>
**What we're giving up:** <trade-off>
**What changes for you:** <effect>

## Still open
- <question>, <who can settle it>
```

## Director of product

They need to judge the quality of the decisions and spot conflicts with other teams.

```markdown
# Decision update: <period>

| Decision | Why | Main trade-off | Responsible | Revisit if |
|---|---|---|---|---|

**Awaiting approval:** <decision, approver, date needed>
**Open or at risk:** <what is stuck, and what would help>
**Changed since last time:** <decisions superseded, and why>
```

## CPO

They need only the major decisions and anything that requires them. Aim for five lines or fewer.

```markdown
**Decided**
- <decision>, because <reason>. We're accepting <trade-off>. (D-<number>)

**Needs you**
- <decision>: we recommend <option> by <date>

Full reasoning: <link to the log>
```

If nothing needs the CPO, write "Nothing needed from you". Leave out decisions they would not expect to hear about.

## Check before sharing

Can this audience open the page you're linking to? Is any entry sensitive for them? If you're unsure, ask the user. Draft the update only, and let the user send it.
