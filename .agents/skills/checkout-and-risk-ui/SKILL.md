---
name: checkout-and-risk-ui
description: >-
  Guidance for building secure fashion and apparel checkout, OTP, cash-on-delivery risk, payment and recovery user interfaces.
---

# Skill — Checkout, OTP, COD Risk & Recovery UI

## Domain guardrails
The backend is the authority for totals, stock, delivery, OTP validity, risk score/band, reason codes, COD eligibility, advance fee and payment status. Frontend only collects input, renders returned decisions and guides the customer.

## Phone-first checkout
- Guest checkout remains available; account creation is optional.
- Collect phone first, then name, district, area/thana and address; email optional unless contract requires it.
- Preserve form values after recoverable errors without unsafe persistence.
- Show server-calculated subtotal, discount, delivery charge and payable total before final submit.
- Do not create order or reserve stock merely because contact details were typed.

## OTP UI
- States: idle, requesting, sent, verifying, verified, expired, rate-limited, failed.
- Resend countdown uses server expiry/retry response where available; do not invent retry limits.
- Do not reveal account existence.
- Never log/store raw OTP; do not put it in URL, analytics, localStorage or query key.
- Keep keyboard/autofill accessible; provide clear retry/support route.

## Risk UI
- Render only API-provided band and approved reason summary.
- Low/Medium/High are operational classifications, not labels of a person.
- Low: standard COD only when API says eligible.
- Medium: explain next step (OTP/operator confirmation/advance fee) from response.
- High: prepaid-only or manual review as response dictates.
- Do not calculate risk score or expose thresholds/internal signals.
- If courier history unavailable, show unavailable; do not fabricate.
- Operator override requires permission and reason; show success only after server confirmation.

## Advance delivery fee
- Display exact server amount, currency, payment channel, refundable/non-refundable status and conditions.
- Do not infer refundability or calculate amount.
- Payment success comes from verified backend state.

## Abandoned checkout
- Capture only after valid phone/email and explicit consent.
- Debounce at most one capture request per session per 3 seconds.
- Debounce is a network optimization, not consent or authorization.
- Do not lock inventory.
- Recovery token is single-use, default expiry seven days; keep it out of logs/analytics.
- Resume cart/non-sensitive details then revalidate stock, price, delivery and payment before order.
- Recovery messages require consent and opt-out.

## Test matrix
- OTP expiry, retry, rate limit, wrong code, verified.
- COD eligible/ineligible; each risk band; unavailable courier history.
- Advance fee with policy disclosure; failed/pending/success payment.
- Checkout validation errors preserve safe form values.
- Abandoned capture debounce, consent false, duplicate upsert, expired/single-use recovery.
- Insufficient stock and changed price on resume.
