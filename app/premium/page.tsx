"use client";

import Link from "next/link";
import { useLanguage } from "@/app/components/language-provider";

export default function PremiumPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const features = si
    ? ["සියලු Premium පාඨමාලා සහ පාඩම්", "සම්පූර්ණ ප්‍රායෝගික අභියෝග හා ව්‍යාපෘති", "අවසන් පරීක්ෂණ සහ ඉගෙනුම් මාර්ග", "Premium සාමාජිකයන් සඳහා පමණක් AI Tutor පහසුකම (AI සේවාව සම්බන්ධ කළ පසු)"]
    : ["All Premium courses and lessons", "Complete practical challenges and projects", "Final assessments and structured learning paths", "AI Tutor access reserved for Premium members (once the AI service is connected)"];

  return (
    <main className="academy-page">
      <section className="academy-detail-hero">
        <div className="academy-container">
          <Link href="/" className="academy-back">← {si ? "මුල් පිටුව" : "Home"}</Link>
          <p className="academy-eyebrow">COMPLETE LEARNING</p>
          <h1>{si ? "Premium සාමාජිකත්වය" : "Premium Membership"}</h1>
          <p className="academy-intro">
            {si
              ? "ඔබේ දක්ෂතා ගැඹුරින් වර්ධනය කරගැනීමට සම්පූර්ණ පාඨමාලා සහ ප්‍රායෝගික ඉගෙනුම් මඟක්."
              : "Unlock complete courses and a structured path to build practical skills."}
          </p>
        </div>
      </section>
      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel">
          <p className="academy-eyebrow">{si ? "ඇතුළත් පහසුකම්" : "WHAT'S INCLUDED"}</p>
          <h2>{si ? "සම්පූර්ණ ඉගෙනුම් අත්දැකීම" : "The complete learning experience"}</h2>
          <ul className="academy-topic-list">
            {features.map(item => <li key={item}>✓ {item}</li>)}
          </ul>
        </article>
        <article className="academy-detail-panel">
          <span className="academy-access premium">{si ? "ගෙවීම් සකස් කරමින්" : "PAYMENTS NOT CONFIGURED"}</span>
          <h2>{si ? "මිල සහ ගෙවීම් ඉක්මනින්" : "Pricing and checkout are not available yet"}</h2>
          <p className="academy-detail-copy">
            {si
              ? "ගෙවීම් සේවා සපයන්නෙකු, නීතිමය වෙළඳ ගිණුමක් සහ Server-side Payment Verification සකස් කරන තුරු ගෙවීම් හෝ Premium සක්‍රිය කිරීම සිදු නොවේ."
              : "Checkout cannot be enabled until a payment provider, compliant merchant account and server-side payment verification are configured. No payment is collected on this page."}
          </p>
          <Link href="/academy" className="academy-primary-button">{si ? "පාඨමාලා ගවේෂණය කරන්න" : "Explore courses"} →</Link>
        </article>
      </section>
    </main>
  );
}
