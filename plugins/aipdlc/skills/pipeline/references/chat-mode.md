# Chat mode

For Claude chat and anywhere else without the script and hooks. You can do Research, Problem, Direction, Spec and Prototype here, plus the Learn write-up. Plan, Build, Verify and Release need Claude Code.

**Tell the user once, at the start:** gates here are a conversation, not enforced. They'll confirm these approvals again in Claude Code.

1. Work through the stages using the same stage guides and skills. Keep each stage's document in the conversation or an artifact.
2. At each gate, show the card from [gates.md](gates.md), offer numbered options, then **stop and wait**. Only a clear choice counts as approval.
3. If the user comes back later, ask for the handoff file instead of guessing where they were.
4. When they want to stop or build, create one file from [the handoff template](../templates/handoff.md). Mark a stage `approved` only if the user approved it in this conversation.

In Claude Code, set up the project, save the file there and run `aipdlc import <file>`. Then ask one question ending with the tag it prints, with options `Approve` and `Request changes`. List what's being confirmed.
