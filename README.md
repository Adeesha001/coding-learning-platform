# Coding Academy

A bilingual (Sinhala / English), responsive coding-learning platform built with Next.js, React and TypeScript.

## Product rules

- Responsive mobile and desktop experience.
- Sinhala and English interface.
- 15 planned learning courses.
- Computer & Coding Fundamentals is the only fully free course; every lesson in that course is free.
- All other 14 courses are Premium and fully locked, including Lesson 1. There are no course or lesson previews.

- No certificates.
- Converter Toolkit remains a separate project.
- Course and lesson content currently lives in local TypeScript data, with a migration path to PostgreSQL and server APIs.

## Development status

- Course catalogue, lesson flows, assessments and browser-local progress.
- Assessment results, student dashboard and achievement preview.
- Local notifications centre and notification preferences.
- Read-only Admin Dashboard preview; privileged admin operations are intentionally unavailable until authentication and authorization exist.
- Hall of Achievement currently shows recognition categories only; there is no public learner leaderboard or published student profile data. Any future public recognition must use verified results and learner consent.
- PostgreSQL foundation schema and integration plan in `database/`.
- Assessment results and attempt history are stored in the learner's browser only; they are not synced across devices or accounts.
- The free Fundamentals assessment uses its authored multiple-choice question set. Premium course assessment questions are derived from their lesson knowledge checks and remain behind the Premium access screen.
- Capstone briefs and criteria are learning guidance only: project-file submission, rubric-based grading and instructor review workflows are not connected.
- No live authentication provider, database connection, payment checkout or payment verification is configured.
- Premium checkout must remain unavailable until a suitable provider and secure server-side verification are implemented.
- Premium access restrictions are currently enforced by the client-side learning-flow policy only. Because lesson content is bundled in the app, this is not secure content protection; before launch, move protected lesson content behind authenticated server-side entitlement checks.

## Database foundation

See [database/README.md](database/README.md) for the schema coverage, authentication integration contract, premium entitlement rules and safe implementation sequence.

The SQL in `database/schema.sql` is a development foundation only. Select and configure a provider, review the migration, and test it in a private development database before applying it anywhere.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

Run the complete local quality gate with one command:

```bash
npm run check
```

This runs ESLint, TypeScript checking, bilingual course/lesson/final-assessment data validation, assessment-storage regression tests, and a production build. Individual checks are also available:

```bash
npm run lint
npx tsc --noEmit
npm run validate:academy-data
npm run test:assessment-storage
npm run build
```

The Academy data validator checks the 15-course access model, shared free/Premium lesson-access policy, bilingual catalogue fields, lesson counts, worked examples, knowledge checks, Sinhala/English paragraph parity, duration totals, and bilingual final assessments.

## Branch and release policy

Current development branch: `development/academy-foundation`.

Continue development on this branch. Do not merge to `main` or publicly launch unless the project owner explicitly approves that step.

### Assessment storage regression tests

Run `npm run test:assessment-storage` to verify assessment-attempt parsing, legacy result compatibility, invalid-record filtering, duplicate attempt handling, and newest-first ordering. The same command runs in the Academy quality-check workflow.
