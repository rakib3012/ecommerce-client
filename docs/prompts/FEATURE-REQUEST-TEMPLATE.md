# Feature Request Prompt Template

```text
Implement this single feature: [FEATURE NAME].

Source:
- PRD section: [SECTION]
- Frontend scope: [P0/P1/P2]
- Route(s): [ROUTES]

First inspect the current code and relevant docs. Do not assume the API contract.
Use the implement-feature skill.

Before coding, return:
1. Confirmed requirements and acceptance criteria.
2. API contract required and whether it is available.
3. Components/routes/state ownership.
4. Loading, empty, error, success, disabled and unauthorized states.
5. Responsive and accessibility plan.
6. Files expected to change.
7. Risks and questions.

Wait for approval if API/business rules are unknown or a dependency change is needed.
After approval, implement a focused vertical slice, run checks and visually verify the affected route.
Do not refactor unrelated code.
```
