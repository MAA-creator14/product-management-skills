# Worked example

The people, product and figures are made up.

## The transcript

```text
Invoice reminders, 12 March 2030
Invited: Priya (product manager), Tom (director), Sam (engineering), Aisha (support), Leo (design)

[10:02] Me: We need to settle invoice reminders today, because Sam's team starts building on Monday. Customers are chasing late payments by hand.
[10:03] Sam: We've only got room for one channel this quarter. Email is about three weeks. SMS is more like six, because we'd need a new supplier.
[10:05] Aisha: My worry with email is that people ignore it. Customers tell us reminders end up in spam.
[10:06] Sam: SMS is more likely to be seen, but there's a cost per message and we haven't worked out who pays.
[10:08] Me: Okay. I'm going with email only for this quarter. Some people will miss them, and I'd rather accept that and get something live.
[10:09] Tom: Approved from my side.
[10:10] Me: If fewer than one in five reminders lead to payment within seven days, we'll look at SMS again.
[10:12] Them: We should probably drop the PDF attachment too.
[10:12] Me: Maybe. Let's come back to that.
```

An AI summary of this meeting might say: "Decisions: email reminders only, PDF attachment dropped." The second part is wrong.

## The evidence shown to the user

| Item | Status | Exact words | Speaker | Time |
|---|---|---|---|---|
| Email reminders only | Decided | "I'm going with email only for this quarter." | Priya ("Me") | 10:08 |
| Approval of the above | Given | "Approved from my side." | Tom | 10:09 |
| Drop the PDF attachment | Proposed | "We should probably drop the PDF attachment too." | [GAP: speaker, shown as "Them"] | 10:12 |

**Questions**

1. What result do you expect from email reminders, and by when? The meeting set a point for revisiting the decision, but no target.
2. Who suggested dropping the PDF attachment, and who can decide it?

Leo was invited but doesn't appear in the transcript, so he isn't listed as consulted.

## The published page

| ID | Date | Decision | Why, in one line | Responsible | Status |
|---|---|---|---|---|---|
| D-015 | 12 March 2030 | Drop the PDF attachment from reminders | No reason recorded yet | [GAP: owner] | Proposed |
| D-014 | 12 March 2030 | Launch invoice reminders by email only | Quickest to launch, with room for only one channel this quarter | Priya | Decided |

### D-014: Launch invoice reminders by email only

**Status:** Decided | **Date:** 12 March 2030 | **Source:** Invoice reminders meeting, 12 March 2030

**Responsible:** Priya
**Approver:** Tom, 12 March 2030
**Consulted:** Sam (engineering), Aisha (support)

**The problem and why now**
Customers chase late payments by hand. Engineering starts building on Monday and has room for one channel this quarter.

**Alternatives considered**

| Option | For | Against | Outcome |
|---|---|---|---|
| Email only | About three weeks to build | May be ignored or land in spam | **Chosen** |
| SMS | More likely to be seen | About six weeks, a new supplier, and a cost per message that nobody has agreed to cover | Rejected: slower, with unresolved costs |

**Why we chose this**
It gets something live this quarter.

**What we're giving up**
Some customers will miss the emails, and we know reminders can end up in spam. We accept that in return for launching sooner.

**What changes, and for whom**
Engineering builds email reminders from Monday. There will be no SMS reminders this quarter.

**Expected result:** [GAP: target and date, Priya to confirm]
**Revisit if:** Fewer than one in five reminders lead to payment within seven days.

## The CPO version

**Decided**
- Invoice reminders will launch by email only, because it's the quickest way to get something live this quarter. We're accepting that some customers will miss them. (D-014)

Nothing needed from you.
