# Coding Academy

A bilingual (Sinhala / English), responsive coding-learning platform built with Next.js, React and TypeScript.

## Product rules

- Responsive mobile and desktop experience.
- Sinhala and English interface.
- 15 planned learning courses.
- Computer & Coding Fundamentals is fully free.
- The free access model for the fundamentals path keeps the first lesson preview rule where applicable to other free-preview areas; the second free course is Coding Fundamentals as defined by the project catalogue.
- All remaining courses are Premium.
- No certificates.
- Converter Toolkit remains a separate project.
- Course and lesson content currently lives in local TypeScript data, with a migration path to PostgreSQL and server APIs.

## Development status

- Course catalogue, lesson flows, assessments and browser-local progress.
- Assessment results, student dashboard and achievement preview.
- Local notifications centre and notification preferences.
- Read-only Admin Dashboard preview; privileged admin operations are intentionally unavailable until authentication and authorization exist.
- PostgreSQL foundation schema and integration plan in `database/`.
- No live authentication provider, database connection, payment checkout or payment verification is configured.
- Premium checkout must remain unavailable until a suitable provider and secure server-side verification are implemented.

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

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Branch and release policy

Current development branch: `development/academy-foundation`.

Continue development on this branch. Do not merge to `main` or publicly launch unless the project owner explicitly approves that step.
