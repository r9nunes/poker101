---
name: nexo-close-iteration
description: Close an active NEXO-S iteration, record completed and incomplete tickets, update backlog and state, and prepare the next step. Use when the user asks to close an iteration or selected work is ready for disposition. Do not use to implement tickets.
---

# Close a NEXO-S iteration

If no iteration is active, do not create a closure record; recommend `nexo-plan-iteration` when work is ready, or `nexo-session` if the state needs reconciliation.

1. Read `nexo/STATE.md`, `nexo/BACKLOG.md`, `nexo/ITERATIONS.md`, and tickets in the active iteration. Confirm each ticket's status and evidence; if a ticket may be complete but lacks verification, recommend `nexo-ticket` before closure.
2. Record iteration identifier and objective, completed tickets, incomplete tickets and their agreed destinations, blocking bugs added during the iteration, approved scope changes, deviations from backlog priority and relevant decisions in `nexo/ITERATIONS.md`.
3. Re-evaluate every incomplete ticket with a recorded reason and proposed destination: continue in the next iteration, return to backlog, or split into smaller tickets. Do not carry any ticket forward automatically; ask the user to approve a destination when it changes user-owned scope or priority.
4. Update ticket status and `nexo/BACKLOG.md`. Tickets in progress, completed, or cancelled do not remain in the open backlog; preserve the ticket files.
5. Clear the closed iteration from `nexo/STATE.md`, retain unresolved questions and blockers, update the date, and write the next step so another agent can act without this conversation.
6. Closing an iteration does not publish or release software. Do not create a release unless separately requested and authorized.

## End of skill

Report the iteration result, incomplete-ticket destinations, outstanding decisions and the new next step. If more backlog work is ready, recommend `nexo-plan-iteration`; if work awaits a user answer, recommend `nexo-session`. Recommend only and stop.
