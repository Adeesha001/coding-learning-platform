# Batch 4 — API Architecture Contract

Status: planned contract only. These endpoints are not implemented or live.

## Design rules

- Use Next.js server-side route handlers or server actions for private data operations.
- Authenticate every private request using a verified server session.
- Resolve the current user on the server; ignore client-supplied user IDs and roles.
- Validate request bodies and return only fields required by the current screen.
- Apply ownership checks to every learner-owned record.
- Apply server-side role checks to every admin operation.
- Keep provider secrets, answer keys, payment verification and entitlement writes server-only.
- Return consistent JSON errors without leaking stack traces, SQL, secrets or private record existence.
- Rate-limit authentication, assessment submission and other abuse-sensitive endpoints.
- Use pagination and bounded request sizes for list endpoints.

## Product access rules

- Computer & Coding Fundamentals is the only free course; every lesson in it is accessible.
- All other 14 courses are Premium-only. Every lesson is locked without a verified server-side Premium entitlement, including Lesson 1.
- Do not expose lesson previews, preview metadata, or preview exceptions for Premium courses.
- The browser must never grant access by changing local storage, query parameters or client-supplied membership flags.

## Planned public content reads

| Method and path | Purpose | Access |
| --- | --- | --- |
| GET /api/courses | Published course catalogue and access metadata | Public; never includes private course content |
| GET /api/courses/:courseSlug | Course overview and curriculum metadata | Public; lesson bodies remain protected by course access |
| GET /api/courses/:courseSlug/lessons/:lessonSlug | Lesson content | Public only for the fully free Fundamentals course; otherwise verified Premium entitlement required |
| GET /api/health | Minimal service availability signal | Public; no environment or infrastructure details |

## Planned learner endpoints

| Method and path | Purpose | Required server checks |
| --- | --- | --- |
| GET /api/me | Current learner profile | Verified session; return limited profile fields |
| PATCH /api/me | Update allowed profile preferences | Verified session; allow-list fields only |
| GET /api/me/progress | Read own lesson progress | Verified session and current user ownership |
| PUT /api/me/progress/:lessonId | Save own lesson progress | Verified session, valid lesson and ownership |
| GET /api/me/assessments | Read own assessment history | Verified session and ownership |
| POST /api/quizzes/:quizId/attempts | Submit quiz answers | Verified session; server-side grading; never accept client score |
| GET /api/me/notifications | Read own notifications | Verified session and ownership |
| PATCH /api/me/notifications/:notificationId | Mark own notification read | Verified session and ownership |
| GET /api/me/entitlements | Read safe summary of own access | Verified session; server-derived entitlement state |
| POST /api/me/feedback | Submit feedback | Verified session; derive user ID on server; allow-listed category; trimmed message 1–1200 characters |

## Planned administrator endpoints

Examples only; keep unavailable until authentication and authorization are fully implemented:

- GET /api/admin/overview
- GET /api/admin/courses
- POST /api/admin/courses
- PATCH /api/admin/courses/:courseId
- GET /api/admin/users — paginated student list; optional allow-listed search by display name/email and account-status filter
- PATCH /api/admin/users/:userId — restricted account-status action only; role changes are not supported through this endpoint
- GET /api/admin/feedback
- PATCH /api/admin/feedback/:feedbackId — update allowed workflow status only
- GET /api/admin/assessments — read-only, paginated result review with minimum necessary learner fields
- GET /api/admin/audit-logs — restricted, paginated, read-only access

Every admin request must verify the current user's role from trusted server-side data, check account status, validate the requested operation and write an audit event. Do not use a browser-side role flag or merely hide the Admin link. Admin list endpoints must be paginated with a bounded page size and stable ordering; never return an unbounded student, feedback, assessment or audit-log collection.

The student list may return only the minimum fields needed for account support: application user ID, display name, email address, account status, preferred language and account creation date. Never return authentication provider subjects, tokens, password data, learning goals, payment details or private learning notes in the list.

Assessment review is read-only. It may return attempt ID, learner display name, course/quiz label, score and submission timestamp. Never return raw answer submissions, answer keys, private explanations or unnecessary profile data in the admin list. Score values must have been calculated by trusted server-side grading code, not accepted from a client request.

## Feedback handling rules

- The current feedback form remains browser-local; the planned database table is not connected.
- Future submissions must require a verified account and must never accept a client-supplied user ID.
- Do not collect IP addresses, user-agent strings, passwords or unrelated sensitive personal details.
- Learners may read only their own submissions. Only authorized administrators may review or change workflow status.
- Feedback status changes must create an audit event. Do not expose administrator review data to other learners.

## Payment endpoints

Do not add checkout or payment routes yet. When a compliant provider and authorized merchant setup are available, payment creation and webhook processing must be designed separately. Only a verified provider webhook may change payment state or grant/revoke entitlements.

## Error response shape

Use a stable, non-sensitive shape such as:

```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Please sign in to continue."
  }
}
```

Expected status families: 400 invalid input, 401 unauthenticated, 403 forbidden or insufficient access, 404 unavailable resource, 409 conflict, 429 rate limited, 500 generic server error.

## Implementation gates

1. Select and approve provider/account arrangements.
2. Add server-only database and authentication modules.
3. Implement session verification and current-user resolution.
4. Implement public course reads with strict free-course/Premium entitlement enforcement and no Premium previews.
5. Implement learner-owned progress and assessment APIs.
6. Add RLS/database policies and cross-user isolation tests.
7. Add admin APIs only after role enforcement and audit logging tests pass.
8. Keep payments disabled until provider compliance and server-side verification are ready.
