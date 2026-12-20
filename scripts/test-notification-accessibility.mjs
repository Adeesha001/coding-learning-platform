import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/notifications/page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.match(page, /const \[storageError, setStorageError\] = useState\(false\)/,
  "notification centre must track read-state persistence failures");
assert.ok(page.includes('notification-section" aria-busy={!loaded}'),
  "notification centre must expose its loading state");
assert.ok(page.includes('role="status" aria-live="polite">{si ? "දැනුම්දීම් ලබාගනිමින්..." : "Loading notifications..."}</p>'),
  "notification loading text must be announced politely in both languages");
assert.ok(page.includes('notification-dot" role="img" aria-label={isRead ? (si ? "කියවා ඇත" : "Read") : (si ? "නොකියවූ" : "Unread")}'),
  "read and unread indicators must expose a localized accessible name");
assert.match(page, /aria-labelledby=\{"notification-title-" \+ notice\.id\}/,
  "each notification card must be associated with its own title");
assert.ok(page.includes('<h2 id={"notification-title-" + notice.id}>{notice.title}</h2>'),
  "each notification title must expose the identifier used by its card");
assert.match(page, /<time dateTime=\{notice\.date\}>/,
  "notification dates must expose machine-readable timestamps");

assert.match(page, /role="alert"/,
  "notification storage failures must be announced to assistive technology");
assert.match(page, /si \? "කියවූ තත්ත්වය Browser එකේ සුරැකීමට නොහැකි වුණා\.[^"]+" : "Read status could not be saved in this browser\.[^"]+"/,
  "notification storage failure feedback must be bilingual");
const markRead = page.slice(page.indexOf("  function markRead("), page.indexOf("  function markAllRead("));
assert.ok(markRead.indexOf("window.localStorage.setItem") < markRead.indexOf("setReadIds(next)"),
  "a notice must only appear read after its updated state is persisted");
assert.match(markRead, /catch \{\s*setStorageError\(true\);\s*\}/,
  "failed single-notice persistence must preserve current read state and report an error");
const markAllRead = page.slice(page.indexOf("  function markAllRead("), page.indexOf("\n\n  return ("));
assert.ok(markAllRead.indexOf("window.localStorage.setItem") < markAllRead.indexOf("setReadIds(allIds)"),
  "mark-all must only update read state after successful persistence");
assert.match(markAllRead, /catch \{\s*setStorageError\(true\);\s*\}/,
  "failed mark-all persistence must report an error");
assert.match(page, /setStorageError\(false\)/,
  "successful persistence must clear the previous storage error");

assert.match(styles, /\.notification-actions a,\.notification-actions button \{ display:inline-flex; align-items:center; min-height:40px;/,
  "notification actions must provide touch-friendly target height");
assert.match(styles, /\.notification-actions a:focus-visible,\s*\.notification-actions button:focus-visible/,
  "notification actions must expose a visible keyboard focus style");
assert.match(styles, /@media\(max-width:560px\)\{\.notification-heading\{align-items:flex-start;flex-direction:column\}\.notification-mark-all\{width:100%\}\.notification-item\{padding:18px\}\}/,
  "notification heading and cards must adapt to narrow mobile viewports");

console.log("Notification accessibility tests passed: persistence-first read state and bilingual loading/read-state announcements.");
