import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const read = (file) => fs.readFileSync(path.join(process.cwd(), file), "utf8");
const schema = read("database/schema.sql");
const databaseGuide = read("database/README.md");
const adminPage = read("app/admin/page.tsx");

assert.match(schema, /account_role TEXT NOT NULL DEFAULT 'student' CHECK \(account_role IN \('student','admin'\)\)/,
  "database roles must be constrained to student/admin");
assert.match(schema, /account_status TEXT NOT NULL DEFAULT 'active' CHECK \(account_status IN \('active','suspended','pending'\)\)/,
  "database account statuses must be constrained");
assert.match(schema, /CREATE TABLE IF NOT EXISTS audit_logs/i,
  "the database foundation must retain an audit log table");
assert.match(schema, /UNIQUE\(course_id, id\)/i,
  "lessons must expose the composite key needed for course-consistent quiz links");
assert.match(schema, /CONSTRAINT quizzes_lesson_matches_course[\s\S]*?FOREIGN KEY \(course_id, lesson_id\)[\s\S]*?REFERENCES lessons\(course_id, id\)/i,
  "a quiz lesson must belong to the same course as the quiz");
assert.match(schema, /jsonb_typeof\(options\) = 'array' AND jsonb_array_length\(options\) >= 2/i,
  "quiz questions must contain at least two structured options");
assert.match(schema, /answer_key TEXT NOT NULL CHECK \(char_length\(btrim\(answer_key\)\) > 0\)/i,
  "quiz questions must have a non-empty answer key");
assert.match(schema, /CHECK \(position > 0\)/i,
  "quiz question positions must be positive");
assert.match(schema, /answers JSONB NOT NULL DEFAULT '\{\}'::jsonb CHECK \(jsonb_typeof\(answers\) = 'object'\)/i,
  "assessment submissions must use a JSON object shape");


assert.match(schema, /CREATE TABLE IF NOT EXISTS feedback_entries/i,
  "the future feedback inbox must have a database table");
assert.match(schema, /category TEXT NOT NULL CHECK \(category IN \('suggestion','issue','content','other'\)\)/,
  "feedback categories must be allow-listed");
assert.match(schema, /char_length\(btrim\(message\)\) BETWEEN 1 AND 1200/i,
  "feedback messages must be trimmed and length-limited");
assert.match(schema, /status TEXT NOT NULL DEFAULT 'new' CHECK \(status IN \('new','reviewed','resolved','archived'\)\)/,
  "feedback workflow states must be constrained");
assert.match(schema, /idx_feedback_status_created/i,
  "the future feedback inbox must have a status/date index");
assert.match(databaseGuide, /Feedback submissions are still stored only in the current browser/i,
  "documentation must not imply that the feedback inbox is live");

assert.match(schema, /actor_user_id UUID REFERENCES users\(id\) ON DELETE SET NULL/,
  "audit events must retain a nullable actor reference");
assert.match(databaseGuide, /server derives the application user ID and role from the database/i,
  "the auth contract must derive roles from verified server-side identity");
assert.match(databaseGuide, /Admin routes and mutations must enforce authorization on the server/i,
  "the database guide must require server-side authorization");
const apiContract = read("database/API_CONTRACT.md");
const securityGuide = read("database/SECURITY.md");
assert.match(apiContract, /POST \/api\/me\/feedback/i,
  "the future API contract must include learner feedback submission");
assert.match(apiContract, /GET \/api\/admin\/feedback/i,
  "the future API contract must include a protected admin feedback inbox");
assert.match(apiContract, /GET \/api\/admin\/assessments/i,
  "the future API contract must include read-only assessment review");
assert.match(apiContract, /GET \/api\/admin\/audit-logs/i,
  "the future API contract must include a restricted audit viewer");
assert.match(apiContract, /paginated with a bounded page size/i,
  "admin lists must be paginated and bounded");
assert.match(apiContract, /authentication provider subjects, tokens/i,
  "student lists must exclude authentication secrets and identifiers");
assert.match(apiContract, /Never return raw answer submissions, answer keys/i,
  "assessment review must not expose answer submissions or answer keys");
assert.match(schema, /idx_attempts_quiz_submitted/i,
  "assessment result queries must have a quiz/time index");
assert.match(schema, /idx_users_created_at/i,
  "student lists must have a chronological index");
assert.match(schema, /idx_audit_logs_created/i,
  "audit log review must have a chronological index");
assert.match(securityGuide, /no table currently has Row Level Security \(RLS\) enabled/i,
  "security documentation must disclose the current no-RLS state");

assert.match(securityGuide, /Learners cannot read another learner's feedback/i,
  "feedback ownership and admin authorization must be documented");
assert.match(databaseGuide, /row-level data ownership policies before enabling account-specific APIs/i,
  "the database guide must require data ownership policies before APIs");
assert.match(adminPage, /This is not an operational admin system yet/i,
  "the UI must disclose that the admin page is not operational");
assert.match(adminPage, /read-only workspace/i,
  "the admin page must remain explicitly read-only");
assert.match(adminPage, /Server-side authorization/i,
  "the admin roadmap must retain server-side authorization");
assert.match(adminPage, /Admin tools not implemented yet/i,
  "the admin page must disclose unavailable management tools");
assert.match(adminPage, /Student accounts/i,
  "the admin preview must include a student accounts status panel");
assert.match(adminPage, /No student records are available to display/i,
  "the student preview must not invent student records");
assert.match(adminPage, /Learner assessment history currently remains in the local browser only/i,
  "the assessment preview must disclose browser-local storage");
assert.match(adminPage, /Answer keys and learner answer submissions are not displayed here/i,
  "the assessment preview must not expose answer keys or submissions");
assert.match(adminPage, /The feedback form does not send submissions to an admin server inbox yet/i,
  "the feedback preview must disclose the missing server inbox");

// The current admin route is intentionally a catalogue-only preview. It must
// not start reading private learner data or expose mutation controls before
// verified server-side authentication and authorization exist.
for (const unsafePattern of [
  /localStorage|sessionStorage/i,
  /\\bfetch\\s*\\(/i,
  /onSubmit|onClick/i,
  /<form\\b|<button\\b/i,
]) {
  assert.doesNotMatch(adminPage, unsafePattern,
    `the read-only admin preview must not contain unsafe data access or mutation surface: ${unsafePattern}`);
}

for (const label of [
  "Student account search and management — not available",
  "Feedback review — no server inbox",
  "Assessment result administration — not available",
  "Badge administration — not available",
  "Audit log viewer — schema table only, no viewer",
]) {
  assert.ok(adminPage.includes(label), `missing admin capability status: ${label}`);
}

const enabledTables = [...schema.matchAll(/ALTER TABLE\s+(?:public\.)?([a-z_][a-z0-9_]*)\s+ENABLE ROW LEVEL SECURITY/gi)]
  .map((match) => match[1].toLowerCase());
const policiesByTable = new Map();
for (const match of schema.matchAll(/CREATE POLICY\s+[a-z_][a-z0-9_]*\s+ON\s+(?:public\.)?([a-z_][a-z0-9_]*)/gi)) {
  const table = match[1].toLowerCase();
  policiesByTable.set(table, (policiesByTable.get(table) || 0) + 1);
}
for (const table of enabledTables) {
  assert.ok((policiesByTable.get(table) || 0) > 0,
    `RLS is enabled on ${table} but no policy is defined for it`);
}
assert.equal(enabledTables.length, 0,
  "the current schema is a disconnected foundation and must not imply RLS is deployed");

console.log(`Admin security foundation tests passed: role/status constraints, audit-log foundation, server-side authorization contract, read-only disclosure, and explicit confirmation that RLS is not yet enabled in this disconnected schema.`);
