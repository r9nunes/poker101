---
name: nexo-router
description: Route a software-work request in a project that adopts NEXO-S when the next workflow is unclear, the request spans multiple workflow areas, or the user asks which workflow to use. Use only when no specialist skill clearly matches; do not use for unrelated tasks.
---

# Route NEXO-S work

Use this skill only to identify the relevant NEXO-S workflow. The project state and the user's current request determine the route.

## Route

1. Confirm the request concerns a project adopting NEXO-S. If not, stop and let the relevant project or general workflow handle it.
2. If `nexo/STATE.md` does not exist, recommend `nexo-adoption`.
3. If the user asks to adopt, initialize, or map NEXO in a project, recommend `nexo-adoption`, even when some NEXO files already exist.
4. If the project is managed and the user asks to continue, resume, or handle an ambiguous next step, read `nexo/STATE.md` and recommend `nexo-session`.
5. If the user asks to choose or prepare the next iteration, recommend `nexo-plan-iteration`.
6. If the request concerns one or more selected tickets, their specification, checks, implementation, bug, or validation, recommend `nexo-ticket`.
7. If the user asks to close an iteration or record its outcome, recommend `nexo-close-iteration`.
8. For an explicit request matching a specialist skill, prefer that specialist rather than routing through this skill.

## Boundaries

- Do not perform the routed workflow here.
- Do not read the full project documentation by default. Read only the state if needed to choose a route.
- Do not start the recommended skill in the same turn. State its exact name, why it fits, and stop.
- If the request spans several workflows, recommend the first one supported by the state and briefly list the likely follow-up. Do not execute the sequence.
- The user may choose another route or ask to skip it.

## Output

Give a brief route recommendation in the user's language:

- `Próxima skill: <name>`
- one sentence explaining the match;
- if useful, one likely follow-up skill.

If the user needs to decide a priority, approve scope, triage Inbox items, change a milestone, approve a complex specification, alter the DoD, or grant a bounded exception, say that the specialist skill will request that decision at the relevant point. Do not make the decision on the user's behalf.
