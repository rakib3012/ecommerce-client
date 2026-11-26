---
name: visual-qa
description: Perform browser-based visual, responsive, accessibility and interaction QA on implemented frontend routes.
---
# Visual QA

1. Identify routes and acceptance criteria under test.
2. Start the app using the existing documented script; do not guess commands.
3. Inspect at 360px, 390px, tablet and desktop viewport widths.
4. Treat 360×800 and 390×844 as mandatory. Verify one-column mobile flow, full-width controls, 44–48px touch targets and no horizontal overflow.
4. Check layout overflow, alignment, typography, spacing, image crops, loading shifts and sticky elements.
5. Test navigation, forms, buttons, dialogs, menus, variant selection, cart actions and error recovery.
6. Check keyboard-only navigation, visible focus, labels, dialog focus and reduced-motion behavior.
7. Inspect console errors, failed requests and hydration warnings.
8. Compare against supplied design references if present; do not invent a Figma reference.
9. Record reproducible issues with route, viewport, steps, expected/actual result and severity in `docs/reports/VISUAL-QA.md`.
10. Do not mark visual QA passed if the browser was unavailable; state the limitation.
