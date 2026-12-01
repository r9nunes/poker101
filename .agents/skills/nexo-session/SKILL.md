---
name: nexo-session
description: Start or resume work in a project already managed with NEXO-S. Use at the beginning of a session when `nexo/STATE.md` exists, or when the user asks to resume NEXO work or reconcile records with the code. Do not use to initialize a project without NEXO state.
---

# Start or resume a NEXO-S session

The state is the entry point. Reconcile only when the defined conditions show a divergence; do not rebuild the backlog on every session.

## Start

1. Read `nexo/STATE.md` first. Follow its map to locate any records stored elsewhere.
2. Check that each ticket marked in progress exists and matches its recorded status; pending questions and blockers remain unresolved; the recorded next step is concrete; mapped external tools and paths needed for validation still exist.
3. When Git is used, inspect commits after the last state update for ticket work not reflected in the state.
4. If the records and project agree, resume from the next step. Read only the artifacts needed for that step.
5. If the classification or state contradicts the user's account, ask before continuing on the disputed point.

## Reconcile only when needed

Reconcile if the session check finds divergence, the user asks, or there is evidence of work outside NEXO (for example, untracked ticket work or incoherent edited records).

1. Compare the state, backlog, tickets, relevant requirements and code; with Git, include commits since the last state update.
2. Correct a record when the fact is directly verifiable. Mark a ticket complete only after its verification evidence is recorded.
3. Turn code changes without a ticket into backlog tickets. If behavior has no requirement, record a question rather than guessing.
4. If records and code conflict and available evidence cannot establish which is correct, record a question for the user.
5. Update affected records and the state in the same work step. There is no separate reconciliation report.
6. New tickets go to the backlog, except a blocking bug may follow the blocking-bug path in `nexo-ticket`. Adding other tickets to an active iteration is a scope change and requires approval.

## User-requested project maintenance

- Process Inbox entries only when the user asks. First recommend one or more destinations and wait for approval; after processing, put the details in their destination records and leave references in the Inbox. A discarded entry is also marked processed, with a decision reference when available.
- The user owns ticket priority and feature-to-milestone assignments. Record a requested change only after the user decides/approves it.
- Record requirement changes in `nexo/REQUIREMENTS.md` before creating or adjusting tickets. If the change affects an active ticket's scope or acceptance criteria, get user approval before advancing that work.

## Checkpoints and interruption

At a checkpoint, record decisions in the affected requirement, ticket or specification; update changed state fields; write a concrete next action that another agent can perform without the conversation. Before pausing or handing off, record partial work and what remains. A checkpoint does not itself require a commit.

When waiting for the user, record the question and continue only with independent work. Silence is not approval. Do not advance work that depends on the answer.

## End of skill

Report whether the project was coherent or reconciled, the point resumed, and any question/blocker. Recommend the next skill based on the state:

- `nexo-plan-iteration` if no iteration is active and the next step is planning;
- `nexo-ticket` if a ticket is at a ticket-level stage;
- `nexo-close-iteration` if the iteration is ready to close.

Recommend only; stop. Do not start the next skill in the same turn.
