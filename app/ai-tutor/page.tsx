"use client";

import Link from "next/link";
import { useLanguage } from "@/app/components/language-provider";

export default function AiTutorPage() {
  const { language } = useLanguage();
  const si = language === "si";

  return (
    <main className="academy-page">
      <section className="academy-detail-hero">
        <div className="academy-container">
          <Link href="/" className="academy-back">← {si ? "මුල් පිටුව" : "Home"}</Link>
          <p className="academy-eyebrow">PREMIUM LEARNING SUPPORT</p>
          <h1>{si ? "AI ගුරුවරයා" : "AI Tutor"}</h1>
          <p className="academy-intro">
            {si
              ? "AI Tutor පහසුකම Premium සාමාජිකයන් සඳහා පමණක් වෙන් කර ඇත."
              : "The AI Tutor is a Premium-only learning feature."}
          </p>
        </div>
      </section>

      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel">
          <span className="academy-access premium">{si ? "PREMIUM පමණයි" : "PREMIUM ONLY"}</span>
          <h2>{si ? "Premium සාමාජිකත්වය අවශ්‍යයි" : "Premium membership required"}</h2>
          <p className="academy-detail-copy">
            {si
              ? "AI Tutor භාවිත කිරීමට Premium සාමාජිකත්වය අවශ්‍ය වේ. නොමිලේ ගිණුම් සඳහා මෙම පහසුකම ලබා නොදේ."
              : "A Premium membership is required to use the AI Tutor. This feature is not available to free accounts."}
          </p>
          <Link href="/premium" className="academy-primary-button">
            {si ? "Premium ගැන දැනගන්න" : "Explore Premium"} →
          </Link>
        </article>

        <article className="academy-detail-panel">
          <p className="academy-eyebrow">{si ? "සේවා තත්ත්වය" : "SERVICE STATUS"}</p>
          <h2>{si ? "AI සේවාව තවම සම්බන්ධ කර නැත" : "AI service is not connected yet"}</h2>
          <p className="academy-detail-copy">
            {si
              ? "සැබෑ AI පිළිතුරු සක්‍රිය කිරීමට ආරක්ෂිත Server-side API සම්බන්ධතාවක් සහ සාමාජිකත්වය Server-side පරීක්ෂා කිරීමක් අවශ්‍යයි. ඒවා සකස් කරන තුරු AI Tutor ක්‍රියාත්මක නොවේ."
              : "Live AI responses require a secure server-side API integration and server-side Premium entitlement checks. The tutor will remain inactive until those systems are configured."}
          </p>
          <Link href="/academy" className="academy-primary-button">
            {si ? "පාඨමාලා බලන්න" : "Explore courses"} →
          </Link>
        </article>
      </section>
    </main>
  );
}
