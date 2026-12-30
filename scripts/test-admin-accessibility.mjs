import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/admin/page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.match(page, /useLanguage\(\)/, "admin preview must use the shared language preference");
assert.match(page, /<main className="academy-page admin-page">/, "admin preview must have a main landmark");
assert.match(page, /This is not an operational admin system yet/, "English must disclose that admin is not operational");
assert.match(page, /මෙය තවම ක්‍රියාකාරී Admin පද්ධතියක් නොවේ/, "Sinhala must disclose that admin is not operational");
assert.match(page, /read-only workspace/i, "admin page must remain read-only");
assert.match(page, /const totalLessons = courses\.reduce/, "admin overview must calculate lesson totals from the live course lesson data");
assert.match(page, /TOTAL LESSONS/, "English admin overview must display the total lesson count");
assert.match(page, /මුළු පාඩම්/, "Sinhala admin overview must display the total lesson count");
assert.match(page, /aria-labelledby="admin-course-library-heading"/, "course library region must be associated with its heading");
assert.match(page, /id="admin-course-library-heading"/, "course library heading must have a stable label target");
assert.match(page, /<label className="admin-search-label">[\s\S]*?<span>\{si \? "පාඨමාලා සොයන්න" : "Search courses"\}<\/span>[\s\S]*?<input/, "search input must have an accessible wrapping label");
assert.match(page, /<label className="admin-filter-label">[\s\S]*?<span>\{si \? "ප්‍රවේශ වර්ගය" : "Access type"\}<\/span>[\s\S]*?<select/, "access filter must have an accessible wrapping label");
assert.match(page, /className="admin-result-count" role="status" aria-live="polite" aria-atomic="true"/, "updated result count must be announced politely");
assert.match(page, /role="region" aria-label=\{si \? "පෙරහනට ගැළපෙන පාඨමාලා" : "Filtered course results"\}/, "filtered course results must have a localized accessible region");
assert.doesNotMatch(page, /admin-course-list"[^>]*aria-live/, "the full course list must not be redundantly announced after the result count");
assert.match(page, /No matching courses found\./, "English empty state must be present");
assert.match(page, /ගැළපෙන පාඨමාලා හමු නොවීය\./, "Sinhala empty state must be present");
assert.match(page, /All areas remain read-only until secure authentication, role-based authorization and backend services are implemented\./, "admin page must disclose missing secure backend");
assert.match(page, /No student records are available to display\./, "admin page must not invent student records");
assert.match(page, /Learner assessment history currently remains in the local browser only\./, "assessment storage limitation must be clear");

assert.match(styles, /\.admin-search-label input:focus-visible[\s\S]*?outline: 2px solid/, "admin search must have a visible keyboard focus indicator");
assert.match(styles, /\.admin-course-link:focus-visible[\s\S]*?outline: 2px solid/, "course links must have a visible keyboard focus indicator");
assert.ok(styles.includes("@media(max-width:620px)") && styles.includes(".admin-course-row{grid-template-columns:minmax(0,1fr) auto;"), "course rows must adapt to narrow screens");
assert.ok(styles.includes("@media (prefers-reduced-motion: reduce)") && styles.includes(".admin-content *,"), "admin preview must respect reduced-motion preferences");

console.log("Admin accessibility tests passed: bilingual labels, named course library, live result count, non-redundant result announcements, keyboard focus, responsive rows and reduced-motion support.");
