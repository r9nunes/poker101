---
name: nexo-adoption
description: Adopt NEXO-S in a new or existing software project. Use when the user asks to initialize NEXO, install its project workflow, or map existing project records into NEXO. Do not use just to resume a project that already has a valid NEXO state.
---

# Adopt NEXO-S

Set up the NEXO project records without distributing or relying on the internal NEXO manuals. Follow the workflow below and create only records that belong in the project.

## Classify the project

1. If `nexo/STATE.md` exists, this is an already-managed project; recommend `nexo-session` instead of reinitializing.
2. If there is code or project documentation but no NEXO state, treat it as an existing project.
3. Otherwise, treat it as a new project.
4. If this classification conflicts with what the user said, ask before changing project records.

## New project

1. Ask the user for the goal, initial requirements, constraints, and relevant context. Capture only what is understood; refine later.
2. Create `nexo/STATE.md` and `nexo/REQUIREMENTS.md`. Set method identity to NEXO-S 0.2 and record the package version/platform if available in `nexo/STATE.md`. Record project name, autonomy (`default` or user adjustments), date, active iteration/ticket stages, next step, open questions/blockers, and a map of external project records. The package manifest pins the internal NEXO 0.2 source revision; do not copy the normative documents into the project.
3. Propose a project Definition of Done (DoD): acceptance criteria evidenced or explicitly waived; existing project tests pass; affected artifacts are updated; user documentation is updated when affected. Ask the user to approve or adjust the DoD before treating it as agreed.
4. Create initial feature tickets only for understood work. Give a suggested order in `nexo/BACKLOG.md`; the user decides priority. Do not invent requirements from assumptions.
5. Create `nexo/INBOX.md` for uncategorized ideas and questions.
6. Discuss known milestones with the user and record approved groupings in `nexo/ROADMAP.md`. Features may remain unassigned. Do not assign or remove a feature from a milestone without user approval.
7. Record adoption decisions, unresolved questions, autonomy settings, and the concrete next step in `nexo/STATE.md`.
8. If there is ready work, recommend `nexo-plan-iteration` as the next skill. Stop after reporting what was created and what remains for the user.

## Existing project

1. Inspect existing code and records; map candidate requirements, specifications, tickets, tests, architecture notes, and external tools.
2. Existing records may be reused if they contain equivalent information. Do not move records merely to match a default layout; map deviations in `nexo/STATE.md`.
3. Treat requirements inferred from code as proposals. Get user confirmation before adding them as requirements.
4. Record conflicts between code and records as proposed questions or tickets; do not silently resolve scope conflicts.
5. Create only missing NEXO records, starting with `nexo/STATE.md`. Establish the DoD and user-owned priorities with the user.
6. Create or map the Inbox and roadmap. Define known milestones with the user; do not change existing feature associations or ticket priorities without approval.
7. Record the NEXO-S package identity, maps, unresolved questions, autonomy settings, and a concrete next step in the state. Include the package version/platform, date, current iteration/ticket stages, next step and external-record map; the package manifest records the internal core revision.
8. Recommend the next skill (`nexo-session` for an existing state, otherwise `nexo-plan-iteration` when work is ready) and stop.

## Templates and file content

- Use `nexo/templates/TICKET.md` for ticket structure and `nexo/templates/SPEC.md` only for complex tickets.
- Create `nexo/tickets/` and `nexo/specs/` as needed; do not turn template files into active tickets.
- Keep `nexo/STATE.md` concise: current iteration, ticket stages, next step, questions, blockers, autonomy and external-artifact map.
- Preserve one source of truth. Link to existing project records rather than copying them.

## Authority and safety

- The user owns project goals, backlog priority, Inbox processing, milestone associations, DoD changes, scope changes, and acceptance/waivers specified by NEXO.
- Do not process Inbox entries until the user asks and approves the proposed destinations.
- Do not install dependencies, run deployments, modify external services, or change real data as part of adoption.
- Follow the user's explicit instructions and the project's applicable agent instructions when they are more specific and compatible.

## End of skill

Summarize files created or mapped, user decisions still needed, and the recommended next skill. Recommend only; do not activate it or continue into iteration planning in this turn.
