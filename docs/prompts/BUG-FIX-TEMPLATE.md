# Bug Fix Prompt Template

```text
Investigate and fix this bug: [DESCRIPTION].

Reproduce first. Inspect related route, component, API response and console/network errors.
Do not guess the root cause and do not refactor unrelated code.

Return:
- reproduction steps;
- confirmed root cause;
- smallest safe fix;
- regression test;
- responsive/accessibility impact;
- commands run and exact outcomes.

If the cause depends on a backend contract, identify the missing evidence instead of inventing a frontend workaround.
```
