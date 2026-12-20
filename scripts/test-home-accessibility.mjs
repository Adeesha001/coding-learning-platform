import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/components/home-page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.match(page, /<main id="home">/, "home page must expose a main landmark with a stable home target");
assert.match(page, /<header className="site-header">/, "home page must include its site header");
assert.match(page, /<nav className="desktop-nav" aria-label="Main navigation">/, "desktop navigation must have an accessible name");
assert.match(page, /<nav className="mobile-nav" aria-label="Mobile navigation">/, "mobile navigation must have an accessible name");
assert.match(page, /<nav className="footer-links" aria-label="Footer navigation">/, "footer navigation must have an accessible name");
assert.match(page, /<div className="language-switch" role="group" aria-label=\{t\.language\}>/, "language controls must be grouped and named");
assert.match(page, /aria-pressed=\{language === "en"\}/, "English language control must expose its selected state");
assert.match(page, /aria-pressed=\{language === "si"\}/, "Sinhala language control must expose its selected state");
assert.match(page, /<h1>/, "home page must provide a primary heading");
assert.match(page, /t\.courses\.slice\(0, 1\)/, "home page must show only the approved free course card");
assert.match(page, /\/academy\/computer-coding-fundamentals/, "free course card must link to Computer and Coding Fundamentals");
assert.match(page, /aria-label=\{\`\$\{t\.courseStart\}: \$\{course\.title\}\`\}/, "free course link must include the course title in its accessible name");
assert.match(page, /aria-hidden="true"/, "decorative artwork must be hidden from assistive technology");

assert.match(styles, /@media \(max-width: 780px\)[\s\S]*?\.desktop-nav \{\s*display: none;/, "desktop navigation must collapse on smaller screens");
assert.match(styles, /\.mobile-nav \{\s*display: flex;\s*overflow-x: auto;/, "mobile navigation must remain horizontally scrollable");
assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/, "site styles must respect reduced-motion preferences");

console.log("Home accessibility tests passed: landmarks, named navigation, bilingual language state, free-course entry point and responsive navigation.");
