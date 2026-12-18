# Batch 4 — Data Migration Plan

Status: design only. No provider is connected and no data has been migrated.

## Source of truth today

- Course catalogue: `app/academy/course-data.ts`.
- Lesson content: `app/academy/lesson-data.ts`.
- Learning progress and notification state: browser-local storage in the current client experience.
- Feedback history: browser-local storage only; the new `feedback_entries` table is a future server-side design and is not connected.
- Assessment and achievement experience: current application code and browser-local state; inspect each feature's exact storage key and data shape before writing a migration adapter.

## Verified course catalogue snapshot

The current course data file contains 15 courses:

- 1 fully free course: `computer-coding-fundamentals`.
- 14 Premium courses: `html`, `css`, `javascript-basics`, `python-basics`, `sql-basics`, `git-github`, `advanced-javascript`, `react`, `node-backend`, `full-stack`, `ai-app-development`, `app-development`, `game-development`, `cybersecurity`.
- Product access rule: the free Fundamentals course remains fully accessible; all lessons in the other 14 courses are Premium-only, including Lesson 1. No course or lesson previews are allowed.
- Do not add courses, change access tiers, or introduce preview exceptions as part of migration.

## Migration principles

1. Treat the TypeScript data files as the authoritative content source until a reviewed migration is approved.
2. Use stable slugs and lesson positions as import keys. Do not rely on newly generated UUIDs to match records across repeated imports.
3. Import in a transaction and make the import repeatable (upsert by stable unique keys).
4. Preserve both Sinhala and English titles, descriptions, lesson content and curriculum order. Do not create preview exceptions during import.
5. Store structured lesson blocks as JSONB only after validating their shape. Preserve code samples as text without rewriting them.
6. Keep quiz answer keys and grading logic out of learner-facing API payloads.
7. Keep unpublished/draft records unavailable to anonymous learners.
8. Do not import browser-local progress until a verified user identity exists and the learner explicitly chooses to associate that browser's progress with the account.
9. Never upload real student data, email addresses or browser storage dumps to a test database.
10. Do not automatically upload existing browser-local feedback. Any future feedback migration requires explicit user choice, message validation and removal of unrelated sensitive details.
11. Record import version, timestamp, source commit and row counts; verify counts before and after every import.

## Suggested migration order

1. Create a private development database only after provider terms and account ownership are reviewed by an authorized adult.
2. Apply schema as a numbered, version-controlled migration; do not run the current foundation schema against production.
3. Import course categories and courses.
4. Import lessons and their bilingual structured content.
5. Import quizzes and questions into protected tables; verify answer keys are never exposed by public reads.
6. Import achievements and challenge definitions.
7. Add authentication and server-side identity mapping.
8. Build a one-time, opt-in browser-progress import after account sign-in, with schema validation, duplicate handling and a preview/confirmation step. This data-import confirmation is not a lesson preview or a course-access exception.
9. Verify access rules, bilingual content, lesson ordering and counts before any app read path switches to the database.

## Required validation

- Exactly 15 courses: 1 free and 14 Premium.
- Every lesson in the free Fundamentals course remains accessible.
- Every lesson in all 14 Premium courses, including Lesson 1, remains locked without a verified server-side Premium entitlement.
- No Premium course or lesson preview is exposed to non-entitled visitors.
- Every imported lesson belongs to the correct course and preserves its order.
- Sinhala and English fields are both present and retain their source text.
- Re-running an import does not create duplicate courses, lessons, quizzes or achievements.
- No user progress is associated with an account without explicit user confirmation.
- No answer key, admin field, payment data or private user record is returned in public content responses.

## Rollback

Keep the TypeScript catalogue and lesson files available as the fallback until the database-backed experience has passed review. A failed import must roll back as one transaction. Do not delete or rewrite the existing browser-local progress format during the initial rollout.
