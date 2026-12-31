<!-- Example, part B: the PRD written after discovery. Made-up company, people and figures. It continues from example-discovery.md.

The findings the user came back with:
- Checked: 1,400 of 4,000 monthly tickets are about claim status (average, January to March)
- Sorted 200 of them with AI, and read 30 to check it. 124 only wanted the status, 48 wanted to challenge a decision or a delay, 28 were something else
- Checked 50 open claims. Status right in 45. The 5 wrong ones were all waiting for a document
- Interviewed 10 customers who called. 8 had opened the app first
- 70% of claims are made in the app or on the website
- Options: leave it, status emails (2 weeks, but can't show a live status), tracker (about 6 weeks, 2 engineers)
- The two engineers would otherwise be working on renewal reminders, which would move from May to July
- Support will need to hire one more person if tickets don't fall by the end of September
- Dana drives it, Marta approves. Staff 6 May, half of customers 13 May, everyone 10 June, check 10 September
-->

# PRD: Claims tracker

**Driver:** Dana | **Approver:** Marta | **Last updated:** 1 April 2030
**Part 1:** Approved by Marta, 28 March 2030 | **Part 2:** Draft

# Part 1: Should we do this?

**Decision needed:** Marta to approve two engineers for about six weeks to build slice 1.

**In short:** Customers with an open claim can't see what is happening, so they contact support. We propose showing the status in the app and on the website. We expect about 280 fewer tickets a month, half of the original target, because a tracker can't help everyone who calls.

## Problem
After making a claim, customers can't tell whether anything is happening or whether they need to act. Most look in the app, find nothing and contact support. This makes up 35% of all support tickets.

## Evidence
- F1: 1,400 of 4,000 monthly tickets are about claim status (Validated: support data, January to March)
- F2: 62% of those customers only want to know the status (Validated: 124 of 200 tickets, sorted by AI and checked by hand)
- F3: The status in our systems is right for 90% of claims. The wrong ones were all waiting for a document (Validated: 45 of 50 claims checked)
- F4: Customers look in the app before calling (Validated: 8 of 10 interviewed)
- F5: 70% of claims are made in the app or on the website (Validated: claims data)

**Evidence against:** 24% of these customers want to challenge a decision or a delay (48 of 200). A tracker won't stop those calls, and showing a rejection without a reason could cause more.

**Cost of waiting:** support will need to hire one more person if tickets don't fall by the end of September.

## Goal and success
**Goal this supports:** [GAP: company goal, Dana]
**Success metric:** claim status tickets fall from 1,400 to 1,120 a month
**Check date:** 2030-09-10
**Must not get worse:** complaints about a wrong claim status. [GAP: today's number, support lead]
**Would make us stop:** no clear drop in tickets after four weeks with half of customers

**Is that realistic?** 1,400 tickets x 62% who only want the status x 70% who claimed online = about 600 we can reach. [ASSUMPTION: people who claim by phone and online call equally often.] The original target of 40% meant 560 fewer, or nearly all of them. We propose 20%, which is 280 fewer, or just under half.

## Options
| Option | For | Against | Outcome |
|---|---|---|---|
| Do nothing | No cost now | Support needs to hire by the end of September | Rejected: the problem is large and measured |
| Status emails | Two weeks to build. Could reach phone customers too | Out of date once read. Can't show a live status | Rejected for now: customers look in the app first (F4) |
| Tracker | Answers the question where customers already look | About six weeks for two engineers | **Recommended** |

**What we're giving up:** Customers who claim by phone get nothing from slice 1. Emails would have been live a month sooner.

**What we won't do instead:** renewal reminders, which would move from May to July.

## Riskiest assumptions
**Riskiest assumption:** A5: customers who see their status understand it, trust it and don't call
**Pass if:** at least 8 of 10 customers can say what is happening with their claim, and what happens next, using a prototype and no help

- A6: Customers will notice the tracker. We'll measure how many with an open claim view it in the first week.

## Non-goals
- **Claims made by phone.** 30% of claims, and they need a different way in. Look again after slice 1.
- **Challenging a decision in the app.** We'll explain how to do it, but the process stays the same.
- **Faster claims.** This shows progress. It doesn't speed it up.

# Part 2: How will we build and launch it?

## Story map

| Slice | Find my claim | See where it stands | Do what's needed |
|---|---|---|---|
| **1. Customers don't need to call for a status** | Open it from the home screen (AC-1) | See the status, including a rejection and its reason (AC-2, AC-3) | See which document is missing and how to send it (AC-4) |
| **2. Customers know when to expect an answer** | Get an alert when something changes (AC-8) | See the expected decision date (AC-9) | Upload the document in the app (AC-10) |

**Slice 1**
- **Outcome:** customers can answer "what's happening with my claim?" by themselves
- **Should move:** claim status tickets
- **Tests:** A5 and A6

**Slice 2**
- **Outcome:** customers stop checking and calling "just in case"
- **Should move:** repeat tickets about the same claim. [GAP: today's number]
- **Tests:** whether a date reassures people or creates new complaints when it's missed

Slice 2 will be reviewed once slice 1 has been judged.

## Acceptance criteria

### Slice 1: Customers don't need to call for a status (AC-1, AC-2, AC-3, AC-4)
- AC-1: A customer with an open claim made in the app or on the website can open it from the home screen (F4, F5)
- AC-2: The claim shows its current status in plain words, and the date it last changed (F2)
- AC-3: A rejected claim shows the reason and how to challenge the decision (evidence against)
- AC-4: If we're waiting for a document, the claim says which one and how to send it (F3)

### Slice 2: Customers know when to expect an answer (AC-8, AC-9, AC-10)
- AC-8: The customer gets an alert when the status changes, unless they have turned alerts off (A6)
- AC-9: The claim shows an expected decision date, or says that there isn't one yet (A5)
- AC-10: The customer can upload a missing document and see that we've received it (F3)

### Applies to every slice
- AC-5: If the status can't be loaded, the customer sees a message saying so. An old status is never shown as current (F3)
- AC-6: Customers can't open anyone else's claim [ASSUMPTION: people acting for a customer aren't covered yet]
- AC-7: Every step can be completed with a screen reader

## Failure map
| How it could go wrong | Who is harmed | How we'd notice | Covered by |
|---|---|---|---|
| Someone sees another customer's claim | The customer whose data is shown | Security test before release, and access logs | AC-6 |
| "In progress" is shown while we're waiting for the customer | Customers who miss a deadline | Weekly check of 50 claims against the claims team's records | AC-4 |
| A rejection arrives with no explanation | Customers in a stressful situation | Complaints and calls about rejected claims | AC-3 |
| Nobody finds the tracker | Everyone still calling | Share of customers with an open claim who view it | AC-1 |

## Dependencies
- Claims team: fix how "waiting for a document" is recorded, before 6 May (F3)
- Legal and compliance: review the wording for rejections and challenges, before 6 May
- [GAP: how the app gets the status from the claims system, engineering]

## Data and privacy
Shows claim status, decision reasons and document names to the policyholder only. Rejection reasons may include health details, so compliance needs to review them.

**AI feature:** no

## Release and go-to-market

| Date | Stage of slice 1 | Who gets it | Move on if |
|---|---|---|---|
| 6 May 2030 | Staff | Staff, with test claims | No wrong status and no access problems |
| 13 May 2030 | Half | Half of customers with an online claim, chosen at random | After four weeks, they raise about 30% fewer status tickets per open claim than the other half |
| 10 June 2030 | Everyone | All customers with an online claim | Checked on 10 September |

**Why half?** Online claims bring in about 980 status tickets a month, so each half should raise about 490. That's enough to see a 30% drop. A 10% group would raise about 98, which makes a real drop hard to tell from chance.

**Why 30%?** 280 fewer tickets out of 980 is 29%.

- **"Claim received" email** links to the tracker for customers who have it, from 13 May. It should help half of them view it in the first week [ASSUMPTION: target to agree]
- **Support** gets a one-page guide by 6 May, so they can point callers to the tracker
- **Phone hold message** mentions the tracker from 10 June

**Rollback:** switch the tracker off for everyone and remove the email link. No claim data changes.

## Designs
[GAP: designs for slice 1]

## Open questions
- Can someone acting for a customer see the claim? Legal, before 6 May
- What do phone customers get in the meantime? Marta, by 10 June
