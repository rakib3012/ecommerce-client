---
trigger: glob
globs: "**/*{form,checkout,address,auth,otp}*.{ts,tsx}"
description: Forms, validation, checkout and customer input safety.
---
- Use the repository's existing form and validation approach. Do not add a form library without approval.
- Use shadcn/ui `Form`, `Field`, `Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `Switch`, `Button` and related generated components for form controls whenever available.
- Do not hand-style raw form fields or create custom input, checkbox, select, label or validation components. Compose with shadcn components and their existing variants.
- On mobile, use one-column layouts, full-width shadcn controls, 44–48px control heights and visible labels. Preserve keyboard and input modes for phone, email and numeric fields.
- Validate and normalize user input at the UI boundary for usability, but backend validation remains authoritative.
- Associate labels, descriptions and errors with inputs; announce validation errors accessibly.
- Preserve user-entered values after recoverable API/network errors.
- Never log OTP, passwords, access tokens, full payment data or sensitive address details.
- OTP UI must support expiry, resend cooldown, attempt feedback and accessible error states without revealing security internals.
- Checkout must support guest users and phone-first flow.
- Display server-calculated subtotal, discount, delivery charge and payable total; never trust client-calculated totals for order creation.
- A risk hold or COD restriction must use neutral copy and explain the next available action without revealing internal risk rules.
- Do not submit an order from a client-side success state alone.
