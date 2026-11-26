# Review Prompt Template

```text
Review the current git diff as a senior frontend reviewer.

Check:
- PRD alignment and scope;
- type safety and architecture;
- Server/Client Component boundaries;
- TanStack Query and Zustand ownership;
- API contract correctness;
- stock/price/payment/risk authority;
- auth, permissions, privacy and cache safety;
- accessibility and responsive UI;
- loading/error/empty states;
- tests and performance.

Do not modify files during review. Return findings ordered Critical, High, Medium, Low with file/line references and a final APPROVE / REQUEST CHANGES / BLOCKED verdict.
```
