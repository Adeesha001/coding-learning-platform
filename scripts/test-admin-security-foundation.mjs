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
assert.match(schema, /actor_user_id UUID REFERENCES users\(id\) ON DELETE SET NULL/,
  "audit events must retain a nullable actor reference");
assert.match(databaseGuide, /server derives the application user ID and role from the database/i,
  "the auth contract must derive roles from verified server-side identity");
assert.match(databaseGuide, /Admin routes and mutations must enforce authorization on the server/i,
  "the database guide must require server-side authorization");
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

console.log(`Admin security foundation tests passed: role/status constraints, audit-log foundation, server-side authorization contract, read-only disclosure, and ${enabledTables.length} RLS-enabled tables with policies.`);
