import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const premium = fs.readFileSync(path.join(process.cwd(), "app/premium/page.tsx"), "utf8");
const tutor = fs.readFileSync(path.join(process.cwd(), "app/ai-tutor/page.tsx"), "utf8");

assert.match(premium, /<main className="academy-page">[\s\S]*?<h1>\{si \? "Premium සාමාජිකත්වය" : "Premium Membership"\}<\/h1>/,
  "Premium page must expose a clear bilingual page heading");
assert.match(premium, /සියලු Premium පාඨමාලා සහ පාඩම්/,
  "Premium benefits must include all Premium courses and lessons in Sinhala");
assert.match(premium, /All Premium courses and lessons/,
  "Premium benefits must include all Premium courses and lessons in English");
assert.match(premium, /AI Tutor පහසුකම \(AI සේවාව සම්බන්ධ කළ පසු\)/,
  "Premium page must disclose that AI Tutor depends on a future AI service connection");
assert.match(premium, /AI Tutor access reserved for Premium members \(once the AI service is connected\)/,
  "English Premium copy must keep AI Tutor Premium-only and disclose its inactive status");
assert.match(premium, /No payment is collected on this page/,
  "Premium page must not imply that checkout or payments are active");
assert.match(premium, /server-side payment verification are configured/i,
  "Premium activation must remain dependent on server-side payment verification");

assert.match(tutor, /AI Tutor පහසුකම Premium සාමාජිකයන් සඳහා පමණක් වෙන් කර ඇත/,
  "AI Tutor page must state the Premium-only rule in Sinhala");
assert.match(tutor, /The AI Tutor is a Premium-only learning feature/,
  "AI Tutor page must state the Premium-only rule in English");
assert.match(tutor, /AI සේවාව තවම සම්බන්ධ කර නැත/,
  "Sinhala AI Tutor page must disclose that the AI service is not connected");
assert.match(tutor, /AI service is not connected yet/,
  "English AI Tutor page must disclose that the AI service is not connected");
assert.match(tutor, /secure server-side API integration and server-side Premium entitlement checks/,
  "AI Tutor must remain inactive until secure API and server-side entitlement checks exist");
assert.match(tutor, /href="\/premium"/,
  "AI Tutor page must provide a path to Premium information");

console.log("Premium and AI Tutor safeguards passed: bilingual Premium-only messaging, inactive-service disclosure, and payment/API readiness notices.");
