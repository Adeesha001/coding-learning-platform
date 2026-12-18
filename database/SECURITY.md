# Database Security and Access-Control Checklist

This document is a design checklist. It does not mean database security policies are deployed or active.

Current schema status: no table currently has Row Level Security (RLS) enabled and no RLS policies are deployed. The application has no live database connection. The current CI check explicitly asserts this non-production state; it does not treat the absence of RLS policies as proof of security. Before connecting any Data API or real learner data, add and test deny-by-default policies for every exposed table.

## Non-negotiable rules

1. Never expose a database service-role key, provider secret, payment secret, or privileged credential in browser code, public environment variables, Git history, screenshots, or client bundles.
2. Never trust a browser-supplied user ID, account role, payment-success flag, course entitlement, or assessment score as authorization evidence.
3. Resolve the signed-in identity on the server using the chosen provider's verified session/token, then load the application role and account status from the database.
4. Keep administrator mutations disabled until server-side role checks and audit logging are implemented and tested.
5. Premium access is granted only from a verified server-side entitlement. Hiding a button or changing local storage is not access control.
6. Keep quiz answer keys and private assessment material server-only. A learner-facing query must never return `quiz_questions.answer_key`.
7. Validate ownership for every learner-owned row. A user must not read or modify another user's progress, attempts, notes, bookmarks, submissions, projects, notifications, payments, entitlements or feedback.
8. Do not store passwords, card numbers, CVV values, raw access tokens, or payment-provider secrets in application tables.
9. Feedback must not collect IP addresses or user-agent strings. Keep messages length-limited and do not request passwords or unrelated sensitive details.

## Required authorization matrix

| Data | Learner access | Admin access | Server-only restrictions |
| --- | --- | --- | --- |
| Published courses and lessons | Read published content | Read; future edits only through protected admin API | Draft content is not public |
| Quiz questions | Read safe prompt/options | Read through protected admin tools | Answer keys and grading logic never sent to learner clients |
| Lesson progress and quiz attempts | Read/write own records | Read only when an authorized admin feature is implemented | Score calculation and ownership validation happen server-side |
| Notes, bookmarks, projects | Read/write own records | No default access | Enforce row ownership |
| Notifications/preferences | Read own; update own preferences | No default access | Server creates trusted system notices |
| Feedback entries | Submit and read own entries | Review through protected, audited endpoints | Derive user ID from verified session; never trust client identity |
| Users and roles | Read limited own profile fields | Protected server-side management only | Role/status changes cannot be self-service |
| Payments/subscriptions/entitlements | Read limited own payment history | Protected finance/admin workflow only | Creation, verification, refunds and revocation are server-only |
| Audit logs | No direct access | Restricted audit viewer | Append-only server writes |

## Supabase-specific implementation gate

If Supabase is selected and an authorized adult has completed account and terms review:

- Enable Row Level Security (RLS) on every table exposed through the Data API before connecting the app.
- Start with deny-by-default policies; add explicit policies only for the required operations.
- Use `auth.uid()` only after validating the authenticated session and map it to the application user record.
- Keep `quiz_questions.answer_key`, admin-only fields, payment verification, entitlements and audit-log writes behind trusted server-side code.
- Do not rely on user-editable JWT metadata for administrator privileges.
- Keep the service-role key in server-only secrets; it bypasses RLS and must never be sent to the browser.
- Test cross-user reads/writes, anonymous access, role escalation, draft content, answer-key exposure and premium bypass before launch.

## Required tests before connecting real learner data

- Anonymous requests cannot read private learner data.
- Learner A cannot read or change Learner B's records by substituting IDs.
- A learner cannot grant themselves an admin role.
- A learner cannot mark a payment as verified or create an entitlement.
- Duplicate payment webhook events cannot grant duplicate entitlements.
- Invalid signatures, wrong amounts/currencies and mismatched users are rejected.
- Quiz answer keys are not present in learner-facing API responses.
- Suspended accounts cannot use protected learner or admin operations.
- Admin endpoints reject requests without a verified admin role, even when called directly without the UI.
- Admin student lists are paginated and expose only the minimum support fields; no auth subjects, tokens, payment details or private notes.
- Admin assessment lists are read-only and omit raw answer submissions and answer keys.
- Learners cannot read another learner's feedback; unauthorized users cannot list or update feedback status.
- Feedback status changes produce an audit event.

Until these controls exist and pass tests, keep the database disconnected from real student accounts and keep admin/payment operations disabled.
