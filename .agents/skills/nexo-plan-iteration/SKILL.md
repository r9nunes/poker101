---
name: nexo-plan-iteration
description: Plan the next NEXO-S iteration from the project's requirements and prioritized backlog. Use when a managed project has no active iteration and work is ready to select, or the user asks to plan an iteration. Do not use to implement a selected ticket or close an iteration.
---

# Plan a NEXO-S iteration

## Read and prepare

1. Read `nexo/STATE.md`, `nexo/REQUIREMENTS.md`, `nexo/BACKLOG.md`, and only the tickets needed to select work. Consult `nexo/ROADMAP.md` for grouping context; roadmap milestones do not set ticket priority.
2. Confirm no iteration is active. If one is active, recommend `nexo-session` or `nexo-close-iteration` according to the state.
3. Clarify unresolved requirements before selecting a ticket when the ambiguity could make the result incompatible with the user's intent.

## Select the iteration

1. Set one iteration objective that fits in one sentence. Exclude tickets that do not serve it.
2. Select ready tickets in the user's backlog order, adjusted for dependencies. Explain and record any deviation.
3. A feature ticket must point to an understood requirement. Do not select tickets marked “a priorizar” until the user gives them a priority.
4. Assign every selected ticket a level:
   - **Complex:** architecture change, breaking compatibility/data migration, external or hard-to-reverse effect, or materially ambiguous requirement.
   - **Simple:** localized, unambiguous behavior and no new decision.
   - **Normal:** everything else; additive model/interface changes are normal by default.
5. Include at most one complex ticket. Prefer a smaller iteration if uncertain.
6. The agent may choose the objective and select tickets following the backlog rules; the user owns backlog priority and scope. Do not alter the objective or add/remove a ticket from an already active iteration without approval.
7. Assign the next sequential iteration ID (`I-NN`; never reuse one). Record the objective, tickets, level and current step in `nexo/STATE.md`; set selected ticket status and update the backlog.

## Keep continuous work bounded

- Do not triage the Inbox unless the user asks. Present proposed destinations and wait for approval before processing.
- Do not associate or disassociate features with milestones without user approval.
- Do not change the project DoD without user approval.
- A newly discovered item may be recorded in the backlog as “a priorizar”; do not implement it in passing.

## End of skill

Tell the user the iteration objective, selected tickets and levels, plus any dependency or deviation. Recommend `nexo-ticket` for the first selected ticket and stop. Do not begin specification or implementation in this turn.
