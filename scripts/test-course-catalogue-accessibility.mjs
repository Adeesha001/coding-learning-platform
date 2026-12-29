import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/academy/page.tsx"), "utf8");

assert.match(page, /useLanguage\(\)/, "course catalogue must use the shared language preference");
assert.match(page, /aria-label=\{copy\.search\}/, "course search must have a localized accessible name");
assert.match(page, /role="group" aria-label=\{si \? "ප්‍රවේශ පෙරහන" : "Access filter"\}/, "access filters must be grouped and named in both languages");
assert.match(page, /aria-pressed=\{filter === item\}/, "access filter buttons must expose their selected state");
assert.match(page, /aria-labelledby="academy-category-heading"/, "category filter region must be labelled by its heading");
assert.match(page, /id="academy-category-heading"/, "category filter heading must have a stable label target");
assert.match(page, /aria-pressed=\{category === item\}/, "category filter buttons must expose their selected state");
assert.match(page, /<h2 role="status" aria-live="polite" aria-atomic="true">\{visibleCourses\.length\} \{copy\.results\}<\/h2>/, "updated course result count must be announced politely");
assert.match(page, /No courses match your search\./, "English empty-search message must be present");
assert.match(page, /<div className="academy-empty" role="status" aria-live="polite" aria-atomic="true">/, "empty course search results must be announced politely as one atomic status");
assert.match(page, /ගැළපෙන පාඨමාලා හමු වුණේ නැහැ\./, "Sinhala empty-search message must be present");
assert.match(page, /setQuery\("".*setFilter\("all"\).*setCategory\("all"\)/, "clear filters must reset search, access and category filters");
assert.match(page, /import \{ courses, categoryLabels, type CourseCategory \} from "\.\/course-data"/, "catalogue must render the canonical 15-course catalogue data");
assert.match(page, /courses\.filter\(\(course\) =>/, "search and filters must operate on the canonical course collection");
assert.match(page, /course\.access === "free" \? copy\.preview : copy\.paid/, "each course card must show its access tier from the canonical access field");
assert.match(page, /preview: si \? "නොමිලේ" : "FREE"/, "free course access label must be clear in Sinhala and English");
assert.match(page, /paid: si \? "PREMIUM" : "PREMIUM"/, "Premium course access label must be clear in Sinhala and English");
assert.match(page, /href=\{`\/academy\/\$\{course\.slug\}`\}/, "each course card must link to its matching course detail page");
assert.match(page, /Only Computer & Coding Fundamentals is fully free\./, "catalogue must explain the approved free-course rule");
assert.match(page, /අනෙකුත් සියලු පාඨමාලා Premium වේ\./, "Sinhala catalogue must explain that other courses are Premium");

const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");
assert.match(styles, /\.academy-search-wrap button \{ display: grid; width: 44px; min-width: 44px; min-height: 44px;/, "search clear control must provide a comfortable touch target");
assert.match(styles, /\.academy-search-wrap button,\s*\.academy-filter-row button,\s*\.academy-sidebar button\s*\{\s*min-height: 44px;/, "all Academy search and filter controls must provide comfortable touch targets");
assert.match(styles, /\.academy-sidebar button \{ display: block; min-height: 44px;/, "category filters must provide comfortable touch targets");
assert.match(styles, /@media \(max-width: 680px\) \{[\s\S]*?\.academy-sidebar \{ display: flex; overflow-x: auto;/, "mobile category filters must remain horizontally scrollable instead of overflowing the page");
assert.match(styles, /@media \(max-width: 680px\) \{[\s\S]*?\.academy-grid \{ grid-template-columns: 1fr;/, "course cards must use a single column on narrow screens");

console.log("Course catalogue accessibility tests passed: bilingual search, named filters, selected states, live result count, empty state, touch targets and mobile layout.");
