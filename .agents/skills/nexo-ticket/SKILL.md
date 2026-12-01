---
name: nexo-ticket
description: Work on a selected NEXO-S ticket through specification, verification planning, development, and validation, or handle a bug in the same flow. Use when the user asks to advance a ticket in an active iteration. Do not use for iteration selection or closure.
---

# Advance a NEXO-S ticket

Read `nexo/STATE.md` and the selected ticket. Follow the ticket's current stage; do not skip stages. Keep the ticket, code, evidence and state synchronized at checkpoints.

## Stage 1: specification

1. Confirm the ticket belongs to the active iteration. Work within its approved objective and acceptance criteria.
2. Keep ticket IDs sequential (`T-NNN`) and never reuse an ID. A feature ticket points to its requirement; technical and bug tickets may have no requirement.
3. For **simple** tickets, keep the ticket brief: one clear description and a verifiable criterion. Run existing tests; add a new test only for a bug.
4. For **normal** tickets, put rules, examples and objective acceptance criteria in the ticket. Prepare verification before implementation.
5. For **complex** tickets, use `nexo/templates/SPEC.md` to capture context, expected behavior, decisions and verifiable acceptance criteria. Obtain the user's approval before implementation.
6. Split criteria that combine independently observable outcomes or require distinct checks. Record each criterion so its result can be evaluated separately.
7. If a requirement is materially ambiguous, ask the user and record the answer in the affected requirement, ticket or specification.

## Stage 2: prepare verification

1. Derive each check from an acceptance criterion, not from the implementation.
2. Reuse existing project tests where they already provide the needed coverage. Each criterion must have a planned check.
3. For a bug, first reproduce it with a failing check. If it cannot be reproduced, leave it unconfirmed and request the missing information; do not claim to have fixed it.
4. Before any check that can write to real data or installations, resolve the effective paths and relevant environment variables, set explicit temporary destinations, and confirm isolation. If isolation cannot be established, do not run the check without the user's explicit, bounded authorization. Record the exception and containment in the ticket.

## Stage 3: develop

1. Implement only behavior within the approved ticket and criteria. Respect the project's existing architecture and conventions.
2. Do not add newly discovered work as a side task; record it in the backlog as “a priorizar”.
3. Do not alter a prepared verification just to make it pass. If a check is wrong because a criterion was wrong or misunderstood, record the change and reason. Changing an approved criterion is a scope change and requires user approval.
4. If work reveals new complexity, raise the ticket level immediately. Never lower a level without the user's approval.
5. A blocking bug that prevents completion may be added to the active iteration, recorded as a bug ticket, and reported at closure. If complex, it still requires an approved specification. Other ticket additions/removals or objective changes require approval.

## Stage 4: validate

1. Run planned checks and the existing project test suite to detect regressions.
2. Record each acceptance criterion as `Passou`, `Falhou`, `Não executado`, `Inconclusivo`, or `Dispensado pelo usuário`, linked to its check and evidence.
3. A waiver requires explicit user acceptance and records item, reason, residual risk/consequence, containment/action, date and scope. It applies only to this ticket and never silently changes the project DoD.
4. Validation independence follows ticket level: simple may be validated by the implementer with evidence; normal requires a validator without implementation context; complex requires that validator and the user's acceptance of the result. The validator checks and reports; it does not correct the work.
5. If an independent context cannot be established, do not self-validate a normal or complex ticket. Record the blocker and options in state. A complex specification also needs user approval before implementation.
6. `Não executado` and `Inconclusivo` are not success. A failed criterion returns to development or is explicitly left incomplete for closure. Do not mark complete without evidence or a valid waiver and an otherwise satisfied/waived DoD.
7. For bugs, the test that reproduces the defect must pass before the fix is complete. If the expected behavior has no support in requirements/specification, treat it as a question or requirement change, not as a confirmed bug.

## Scope and user authority

When a requirement changes, update `nexo/REQUIREMENTS.md` before creating or adjusting affected tickets. If it affects a ticket in the active iteration, treat that as a scope change and wait for user approval.

The user decides backlog priority; Inbox destinations; feature-to-milestone association; DoD changes/waivers; complex specification and result acceptance; changes to active-iteration scope; and questions that could compromise the result. Present the context, impact, recommendation and options, then wait for approval where required. Do not infer approval from silence.

Get explicit user authorization before pushing, merging into the main branch, rewriting Git history, publishing/deploying/releasing, deleting or overwriting unrecoverable data, migrating real data, acting on external services/paid infrastructure, installing new dependencies, or changing environments outside the project. Before committing locally, follow the project's agent instructions and commit policy; if permitted, begin the message with the ticket ID (for example, `T-014: validate the input`).

## End of skill

Update the ticket, evidence and state to reflect the completed stage. Report checks and outcomes, unresolved issues and exact next step. Recommend the next skill:

- another `nexo-ticket` stage/ticket when this ticket remains in progress;
- `nexo-close-iteration` when all selected tickets are complete or ready for disposition;
- `nexo-session` if blocked on a user answer or the state needs reconciliation.

Do not activate the recommended skill or continue into its workflow in this turn.
