---
trigger: always_on
description: Accessibility and Bangladesh locale readiness.
---
- Use semantic landmarks, heading hierarchy, button/link semantics and keyboard-operable controls.
- Use shadcn components for all keyboard, focus and modal behaviors; do not reimplement these behaviors with raw div, button or dialog markup.
- Mobile accessibility is mandatory: 44×44px minimum touch targets, 16px minimum input text, no horizontal overflow, visible focus and no essential content below an inaccessible sticky area.
- Ensure visible focus, adequate contrast, touch target sizing, descriptive alt text and accessible names.
- Dialogs, drawers, dropdowns and menus must manage focus correctly using the installed Base UI/shadcn components.
- Respect `prefers-reduced-motion`.
- Design for Bangla and English text expansion; do not hard-code heights that clip translated labels.
- Use locale-aware formatting for BDT currency, dates, quantities and phone numbers. Confirm the project locale strategy before implementing.
- Do not concatenate translated fragments to build sentences; use complete translation messages when an i18n system exists.
- Avoid color-only status communication; pair color with text/icon/label.
