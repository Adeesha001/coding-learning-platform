"use client";

import Link from "next/link";
import { useLanguage } from "@/app/components/language-provider";

export default function AiTutorPage() {
  const { language } = useLanguage();
  const si = language === "si";
  return <main className="academy-page"><section className="academy-detail-hero"><div className="academy-container"><Link href="/" className="academy-back">← {si?"මුල් පිටුව":"Home"}</Link><p className="academy-eyebrow">LEARNING SUPPORT</p><h1>{si?"AI ගුරුවරයා":"AI Tutor"}</h1><p className="academy-intro">{si?"සංකල්ප තේරුම් ගැනීමට, කේත දෝෂ හඳුනාගැනීමට සහ ඉඟි ලබාගැනීමට සැලසුම් කරන සහායකය.":"A learning assistant designed to explain concepts, help understand code errors and provide guided hints."}</p></div></section><section className="academy-container dashboard-content"><article className="academy-detail-panel"><p className="academy-eyebrow">{si?"සැලසුම් කර ඇති හැකියාවන්":"PLANNED CAPABILITIES"}</p><h2>{si?"ඔබට ලැබීමට නියමිත සහාය":"What the tutor will help with"}</h2><ul className="academy-topic-list"><li>✓ {si?"පාඩම් අනුව පැහැදිලි කිරීම්":"Course-aware explanations"}</li><li>✓ {si?"කේත දෝෂ තේරුම් ගැනීම":"Code error explanations"}</li><li>✓ {si?"පියවරෙන් පියවර ඉඟි":"Step-by-step hints"}</li><li>✓ {si?"ව්‍යාපෘති සැලසුම් සහ සමාලෝචනය":"Project planning and review"}</li></ul></article><article className="academy-detail-panel"><span className="academy-access premium">{si?"තවම සම්බන්ධ කර නැත":"NOT CONNECTED"}</span><h2>{si?"AI සේවාව සූදානම් වෙමින් පවතී":"AI service is not connected yet"}</h2><p className="academy-detail-copy">{si?"සැබෑ AI පිළිතුරු ලබාදීමට ආරක්ෂිත Server-side API සහ API Key එකක් අවශ්‍යයි. ඒවා සම්බන්ධ කරන තුරු මෙහි AI ක්‍රියාත්මක නොවේ.":"Live AI responses require a secure server-side API integration and a protected API key. The tutor is not active until that integration is configured."}</p><Link href="/academy" className="academy-primary-button">{si?"පාඨමාලා බලන්න":"Explore courses"} →</Link></article></section></main>;
}
