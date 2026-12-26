---
title: "The Code Was Never the Asset"
description: "Code records what software does, not what it was supposed to do or why. Keeping that second record was too much work for most teams. AI changes the cost."
pubDate: 2026-12-25
tags: ["ai", "requirements", "documentation", "software-design"]
ogImage: /og/the-code-was-never-the-asset.png
---

Years ago I was on a team that could find the bugs in its product and could
not safely fix them. We had the code. We did not have anything that told us
what the code was supposed to do, or why it had been written that way. That
second record is the part of software worth protecting: the use cases, the
requirements, and the reasons behind the decisions.

Most teams stopped keeping that record, and they had a good reason: keeping it
accurate took more effort than it seemed to return. In my experience AI can
now do much of that work, and I think that makes the old discipline practical
again.

## The Short Version

- **The asset is the recorded intent.** Code tells you what the software does.
  It cannot tell you whether that is what anyone wanted.
- **The record failed because of maintenance.** Writing requirements once was
  affordable. Keeping them true through years of changes was not.
- **AI lowers that cost.** It can draft the record while the work is fresh,
  update it with each change, and look for requirements that contradict each
  other.
- **What to do:** keep the requirements next to the code, change both in the
  same commit, and have a person decide every conflict.
- **It takes two roles.** The developer and the product owner maintain the
  record together. Questions that come up while updating it can expose gaps
  before the code is written.

If you lead a team that has been told to adopt AI, this is what I would
change besides speed. Generating code faster without a record gets you more
code that nobody can explain.

This is a proposal built on my own experience. I have not measured how well AI
maintains requirements, and the [limits](#limits) are listed below.

## Bugs We Could Find but Not Fix

The product was one that other companies built on. My team had cleaned up the
front end, but the layer beneath it still had bugs. The product people who
knew the requirements had left, and so had the developers who wrote that
layer.

Finding the bugs was not the hard part. We could trace a wrong result to the
line that caused it. Then we had to answer a different question: was this
wrong, or did someone do it on purpose?

Nobody could say. We also had a commitment to backward compatibility, so any
fix that changed behavior could break a customer who had come to rely on it.
[Hyrum's Law](https://www.hyrumslaw.com/) describes this: with enough users,
somebody will depend on every behavior they can observe, whatever you
promised. When nothing is written down, you cannot even point to what you
promised.

We had the skill to fix those bugs, but we were missing the intent. Whether
something is a bug or a feature depends on what the software was meant to do,
and the code does not contain that. It shows the decision that was
made, but not the options that were rejected, the constraint that forced it,
or who depends on the result.

With a maintained record, "is this a bug?" becomes a comparison. The behavior
matches what was written, or it doesn't, or nobody ever wrote it down. The
third answer is still useful, because now you know which question to ask.

## Why We Gave Up on the Record

Only one company in my career made the effort to record its requirements and
keep them current. It was good. Everywhere else, the code was the
documentation.

I don't blame those teams. Waterfall and agile both understood that software
has to match a need. Each one lost track of it in a different way:

| Approach | What it got right | What went wrong |
|---|---|---|
| **Waterfall** | Wrote the need down | Couldn't keep the document true as things changed |
| **Agile** | Kept checking the need with stakeholders | Rarely kept what it learned in one place |
| **What I propose** | Learns the need in steps, like agile, and writes it down, like waterfall | Depends on AI for the upkeep, and on people for the decisions |

Agile did not say documentation was worthless. The
[Agile Manifesto](https://agilemanifesto.org/) values working software over
comprehensive documentation, and says plainly that there is value in both. The
demo with stakeholders was how you learned what they needed. But that only
works when the demo happens and the right people are in the room, and what they
confirm often stays in their heads.

A bank account is a useful comparison. Stories are the transactions, and
nobody keeps the balance. Each story records one change to the system, then it
is closed and archived. To learn what the system should do today, you would
have to replay every story in order and work out which ones replaced which.
Nobody does that, so the code becomes the only running total, and it leaves
out the reasons.

Keeping the balance by hand meant checking every new requirement against all
the old ones. Two paragraphs can contradict each other in different words,
fifty pages apart. I struggle to catch that when I read, and I doubt I'm
alone. Deciding it was not worth the effort was a reasonable call.

## What AI Changes

Code has had tools for comparing versions for a long time. The `diff` utility
[shipped with Unix in 1974](https://en.wikipedia.org/wiki/Diff). It works on
prose too, but only by comparing lines. It can show you that a sentence
changed. It cannot tell you that two sentences disagree.

A language model can be asked that second question. Here is a made-up example:

> **Existing requirement:** An order is locked once it has been submitted.
>
> **New story:** Customers can correct their shipping address until the
> package leaves the warehouse.

The two share almost no words, so a text search would not connect them. They
still conflict, because the new story edits an order the old requirement says
is locked. That is the comparison I want made each time a story comes in,
before the code is written.

AI also changes how the record gets written in the first place. Getting
requirements out of people's heads was always hard, and for me, writing them
up afterward was the part that got skipped. Now I talk through a problem with
an AI, push back, and correct it, and what is left at the end is documentation
I would not have bothered to write on my own.

The notes for this post were kept that way. I talked, and the AI recorded.
When a later idea contradicted an earlier one, the correction was written down
next to it. The AI also helped me draft the post from those notes.

## How It Works Day to Day

The record lives beside the code, as plain text in the same repository. It is
organized by what the product does and not by which sprint built it.

1. **A new idea arrives with its intent.** The product owner brings the use
   cases, the requirements, and the user roles.
2. **AI drafts the update before the coding starts.** It adds the new
   requirements to the record, checks them against the old ones, and lists the
   conflicts and the questions nobody has answered.
3. **People answer the list.** For a conflict, either the change is intended,
   and the old requirement is marked as replaced with the reason, or it is a
   mistake, and you caught it before a customer did.
4. **The record and the code change in the same commit.** Anything learned
   while coding goes in too. A reviewer sees the change in behavior and the
   change in intent together. If only one of them moved, that is worth a
   question.

The third step is the one I would protect. An AI that quietly picks a winner
has made a product decision, and nobody will know it was made. The same goes
for reasons: AI can describe what it built, but it can only guess at a reason
nobody told it.

The upkeep should also not depend on anyone remembering it. "I'll document it
later" usually means it won't happen. Make it a standing instruction to the
AI, kept in the repository and reviewed like everything else.

### The Developer and the Product Owner

Keeping the record next to the code usually means keeping it in Git, which
makes the developer one of its users. The product owner is the other. If only
developers maintain it, it becomes one more technical document, and the person
who knows the need never sees what was written down.

However complete a new idea looks when it reaches a developer, there are
usually questions it didn't address. Can every role do this? What happens to
the orders already in progress? Today those questions tend to come up in the
middle of coding, when it is tempting to pick a reasonable answer and keep
going. Updating the record first gives them a chance to come up before there
is any code to change.

Whenever a question comes up, the answer belongs to the product owner, and
sometimes to other stakeholders. It takes a conversation, and the answer goes
into the record with its reason. So the record does more than capture the why.
It can also show you the gaps sooner.

### How This Relates to Behavior-Driven Development

If this sounds like Behavior-Driven Development (BDD), it is related. BDD also
starts from agreed behavior, and
[one of its goals](https://cucumber.io/docs/bdd/) is documentation that is
automatically checked against the system. The difference is the artifact. BDD
centers on examples that run as tests. I am describing the plain-language
record that comes before them, including the reasons and the decisions that
were later replaced. A team that already practices BDD has a head start.

## The Same Idea in One Line

Comments work the same way at a smaller scale. A comment that says *what* the
code does was always something you could work out by reading, and AI can now
explain it on request. A comment that says *why* holds something that is not
in the code at all.

I have an example from my own
[frontend framework benchmark](/blog/frontend-framework-comparison-2026-11/),
which builds the same application in nine frameworks. Its main screen is a
paged table, and each framework needs to know what to do with the rows when
the page changes. It can reuse each row by its position, or it can tie each row
to its record and build new rows for new records.

In the React version, that one decision changed twice in a week:

| Version | Rows tied to | The argument for it | Reason in the code? |
|---|---|---|---|
| Original | Position | Not recorded | No |
| November 6 | Record | Leftover state from one record can't show up on the next | No |
| November 10 | Position | Every record is replaced on a page change, so updating rows is cheaper than rebuilding them | **Yes** |

[React's documentation](https://react.dev/learn/rendering-lists#why-does-react-need-keys) warns against
using the position. Without a reason beside it, a deliberate choice looks
exactly like a mistake, and the next person or AI to read it may "fix" it. All
nine apps now carry this comment:

> Rows are reused by position, not keyed: a page change replaces every
> record, so updating the existing rows is cheaper than unmounting and
> remounting all of them.

The comment does not make the choice right forever. It tells you when to
revisit it: if a page change ever stops replacing every record, the reason is
gone. The project's
[public changelog](https://github.com/arobinson/FrontEndComparison/blob/main/REFRESH-CHANGELOG.md)
keeps the larger history. The November 6 decision is still there, crossed out,
with a pointer to the one that replaced it and why.

## Limits

- **No measurements**: I have not tested how many conflicts AI finds, how many
  it misses, or how often it reports one that isn't real. Treat its list as a
  place to start reviewing, not as proof that there are no conflicts.
- **A record can be wrong**: AI can write a confident reason that nobody gave
  it. A made-up reason is worse than a missing one, because people will trust
  it. Someone who knows the answer has to review it.
- **It doesn't replace talking to people**: The record can raise a question,
  but it still needs a product owner with time to answer. It also cannot tell
  you that you asked the wrong person.
- **Old systems are harder**: AI can describe what existing code does, but if
  the people who knew the reasons are gone, the reasons may be gone too. I
  would start with whatever you change next.
- **Writing it down is not enough**: My nine benchmark apps were built to one
  shared spec, and [every one of them had drifted from
  it](/blog/frontend-framework-comparison-2026-11/). I only found out after
  building a tool that compared them at every step.

## Conclusion

The code matters. It is what runs, and it has to be good. But code can be
rewritten, and in my experience AI makes that cheaper. No rewrite can recover
a reason that nobody recorded.

So the next time you change a feature, write down what it should do and why,
next to the code, in the same commit. Let AI do the drafting and the
cross-checking. Take the open questions to your product owner, and keep the
decisions with people. That record is what my
team was missing years ago. We had all of the code, and it was not enough.

Once you have it, there is a second question to ask: do your tests check what
the software is supposed to do, or only what the code already does?
