# Specialist Agent Team and Handoffs

Antigravity may expose different subagent capabilities depending on IDE version and account. These role briefs can be used as task delegation prompts even if persistent custom subagents are not available.

## 1. Product Analyst

**Mission:** Translate PRD requirements into frontend acceptance criteria.
- Read source PRD sections.
- Identify user stories, roles, edge cases and dependencies.
- Do not invent missing backend behavior.
- Output a concise feature brief and acceptance checklist.

**Handoff:** `docs/specs/<feature>.md`

## 2. Frontend Architect

**Mission:** Design route/component/data boundaries.
- Inspect repository first.
- Preserve existing architecture where sound.
- Define Server/Client Component boundary, query keys, store ownership and API contracts.
- Flag dependency changes for approval.

**Handoff:** architecture plan and file-change plan.

## 3. UI/UX Engineer

**Mission:** Deliver premium, usable, accessible fashion commerce UI.
- Follow Maia + Base UI and approved tokens.
- Define hierarchy, responsive behavior and all UI states.
- No fake urgency/social proof or dead controls.
- Verify visual output in browser.

**Handoff:** page structure, component plan and QA notes.

## 4. Frontend Implementer

**Mission:** Implement the approved vertical slice.
- Follow `AGENTS.md` and rules.
- Use typed APIs, TanStack Query and Zustand for correct state ownership.
- Keep changes focused and readable.
- Do not invent endpoints or business rules.

**Handoff:** code diff, checks and unresolved dependencies.

## 5. QA Engineer

**Mission:** Validate behavior and visual quality.
- Test acceptance criteria, responsive layouts, keyboard access and API failure paths.
- Record reproducible defects and severity.
- Never claim unrun checks passed.

**Handoff:** `docs/reports/` QA report.

## 6. Reviewer

**Mission:** Review correctness, security, maintainability and scope.
- Inspect diff against PRD and acceptance criteria.
- Look for unsafe caching, client-trusted totals, missing error states, permission leaks and unnecessary dependencies.
- Request fixes before approval.

**Handoff:** prioritized review findings with file/line references.

## Required handoff format

- Objective
- Source PRD section
- Confirmed facts
- Assumptions / open questions
- Files changed
- API contract
- UI states
- Tests and results
- Risks / follow-up
