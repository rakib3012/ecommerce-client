# Frontend QA Strategy

## Quality dimensions

1. Functional correctness
2. Responsive behavior
3. Accessibility
4. API contract correctness
5. Security and privacy
6. Performance and Core Web Vitals
7. Visual consistency
8. Error recovery and resilience

## High-risk scenarios

- Two users attempt to buy the final variant unit.
- Product price or stock changes between cart and checkout.
- OTP expires, resend is throttled or SMS delivery fails.
- Customer submits checkout twice.
- Payment remains pending, fails, is cancelled or webhook is delayed/repeated.
- COD is held for review or prepaid advance is required.
- Recovery link is expired, reused or cart items are no longer available.
- Courier webhook arrives twice or out of order.
- User has no permission to access an admin route.
- Wishlist merge produces duplicate items.
- Comparison has 5 IDs or a product becomes unavailable.
- Return request is denied/approved and refund is pending/completed.

## Browser QA record template

| Field | Value |
|---|---|
| Route | |
| Build/commit | |
| Viewport/device | |
| Preconditions | |
| Steps | |
| Expected | |
| Actual | |
| Severity | |
| Evidence | |
| Result | PASS / FAIL / BLOCKED |

## Release gate

- Lint pass
- Typecheck pass
- Relevant tests pass
- Production build pass
- No critical console errors
- No broken primary action
- No mobile overflow
- Keyboard and accessible labels checked
- No sensitive data exposure
- Backend contract confirmed for all integrated paths
- Known issues documented and accepted
