# Database, Authentication and Premium Access Foundation

This folder contains the provider-neutral PostgreSQL schema for Coding Academy.

## Current implementation status

- The application still uses local TypeScript course/lesson data and browser-local learning progress.
- No live database connection or authentication provider is configured.
- No login, password storage, checkout, or payment collection is active.
- Feedback submissions are still stored only in the current browser; the feedback table is a future schema foundation, not a live inbox.
- Premium access must remain locked until a trusted server verifies an entitlement.
- The SQL schema is a design/migration foundation. Do not run it against a production database yet.

## What the schema covers

- Learner profiles and external authentication identity mapping.
- Student/admin account roles and account status.
- Courses, lessons, quizzes and quiz attempts. Quiz-to-lesson relationships are constrained so a quiz cannot point to a lesson from a different course. Quiz question options must be JSON arrays with at least two entries, answer keys cannot be blank, question positions must be positive, and submitted answers must use a JSON object.
- Lesson progress, challenge submissions and saved projects.
- Notifications, preferences, bookmarks, notes and achievements.
- Future feedback inbox entries with bounded messages and workflow status.
- Subscriptions, payment records, idempotent payment webhook event references.
- Time-bounded plan/course entitlements and audit logs.

## Provider evaluation (December 2026)

The current project needs managed PostgreSQL plus authentication.

| Candidate | Relevant free-tier details | Project decision |
| --- | --- | --- |
| Supabase | PostgreSQL, integrated Auth and Storage; Free tier currently lists 500 MB database per project and 50,000 monthly active users. Free projects may pause after one week of inactivity. | Preferred technical candidate, pending guardian/legal account review and explicit project-owner approval. |
| Neon | PostgreSQL; its October 2026 announcement lists 1 GB storage per Free project. | Do not use for this project: its published platform terms state that people aged 16 or younger may not use Neon. |

References:
- Supabase pricing: https://supabase.com/pricing
- Supabase Terms: https://supabase.com/terms
- Supabase Privacy Policy: https://supabase.com/privacy
- Neon Free plan update: https://neon.com/blog/neon-free-plan-1-gb-per-project
- Neon Terms: https://d7umqicpi7263.cloudfront.net/eula/ETeCDF9JpM27sHwVLg5xdCTWvMfSD6N0ibw9OxKWt80

Supabase is a technical recommendation only, not an account-creation decision. A parent/guardian or other legally authorized adult must review the current terms and manage any required provider account and billing. Do not create an account, connect credentials, enable billing, or store real learner data until that review and explicit approval are complete.

## Authentication integration contract

Choose an established authentication provider before implementing sign-in. The provider must support secure sessions, email verification, account recovery and server-side identity verification.

1. The provider authenticates the person and issues a verified identity subject.
2. A server-side callback validates the provider session/token.
3. The application maps the verified provider + subject pair to `users.auth_provider` and `users.auth_subject`.
4. The server derives the application user ID and role from the database. Never accept a user ID or admin role supplied by the browser as proof of identity.
5. Admin routes and mutations must enforce authorization on the server for every request. Hiding admin links in the UI is not access control.
6. Passwords, access tokens, service keys and provider secrets must never be committed to Git or exposed in client-side code.

## Premium access and payment verification contract

The browser must never activate Premium by setting local storage, changing a URL, or sending a success flag.

1. The server creates a pending payment record using a provider checkout reference.
2. The payment provider sends a signed server-to-server webhook.
3. The server verifies the webhook signature and checks the provider transaction reference, amount, currency, intended user and expected plan.
4. The server stores the provider event reference in `payment_webhook_events`; the unique provider/event constraint prevents duplicate processing.
5. Only after successful verification does a server-side database transaction mark the payment verified and create or update the corresponding subscription and `user_entitlements` record.
6. Refunds, cancellations and expirations must revoke or expire entitlements server-side.
7. Never store card numbers, CVV values, passwords, raw provider secrets or payment credentials in this database.

## Recommended implementation sequence

1. Select a managed PostgreSQL and authentication provider after reviewing its age requirements, regional availability, privacy terms, security features and pricing.
2. Create a private development database and keep production separate.
3. Review and apply `schema.sql` as a versioned migration in development only.
4. Add server-only environment variables through the hosting provider's secret manager. Keep `.env* ` files out of Git.
5. Implement verified auth callbacks and database access through server-only modules.
6. Add server-side role checks and row-level data ownership policies before enabling account-specific APIs.
7. Connect learning progress and assessment history with migration-safe syncing from the existing browser-local format.
8. Implement payment-provider integration only after a suitable merchant account, guardian/authorized-adult oversight where required, and provider compliance checks are in place.
9. Test duplicate webhooks, invalid signatures, wrong amounts/currencies, expired subscriptions, refunds and unauthorized access before any release.

## Important product constraints

- Keep Computer & Coding Fundamentals as the only fully free course, with all of its lessons accessible.
- Keep all 14 other courses fully Premium-locked, including Lesson 1; do not add course or lesson previews.
- Do not add certificates.
- Keep Converter Toolkit as a separate project.
- Preserve Sinhala and English support.
- Do not merge this development branch into `main` or publicly launch the platform as part of this work.
