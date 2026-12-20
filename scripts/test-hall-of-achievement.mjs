import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/hall-of-achievement/page.tsx"), "utf8");

assert.match(page, /useLanguage\(\)/, "achievement hall must use the shared language preference");
assert.match(page, /Hall of Achievement/, "English page title must be present");
assert.match(page, /ජයග්‍රහණ ශාලාව/, "Sinhala page title must be present");
assert.match(page, /Monthly Winners/, "English monthly recognition category must be present");
assert.match(page, /මාසික ජයග්‍රාහකයින්/, "Sinhala monthly recognition category must be present");
assert.match(page, /All-Time Leaders/, "English all-time category must be present");
assert.match(page, /සර්වකාලීන නායකයින්/, "Sinhala all-time category must be present");
assert.match(page, /Course Champions/, "English course category must be present");
assert.match(page, /පාඨමාලා ශූරයින්/, "Sinhala course category must be present");
assert.match(page, /Special Awards/, "English awards category must be present");
assert.match(page, /විශේෂ සම්මාන/, "Sinhala awards category must be present");
assert.match(page, /No verified learner results have been published yet\./, "page must not imply unverified winners exist");
assert.match(page, /තහවුරු කළ ප්‍රතිඵල සහිත ඉගෙනුම්කරුවන් තවම ප්‍රකාශයට පත් කර නැත\./, "Sinhala empty state must disclose the absence of verified results");
assert.match(page, /Public display names and profiles will require learner consent\./, "public learner details must require consent");
assert.match(page, /පොදු නාම සහ Profile පෙන්වන්නේ පරිශීලක අවසරය සහිතව පමණි\./, "Sinhala consent notice must be present");
assert.match(page, /sections\.map\(/, "recognition categories must render from the shared bilingual category list");
assert.match(page, /<h1>/, "page must have a primary heading");
assert.match(page, /<h2>/, "each recognition category must have a section heading");

console.log("Hall of Achievement tests passed: bilingual categories, honest empty states, learner consent and heading structure.");
