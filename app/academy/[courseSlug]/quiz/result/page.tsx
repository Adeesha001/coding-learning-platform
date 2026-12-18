"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "@/app/academy/course-data";

type SavedQuestion = {
  question: { en: string; si: string };
  options: { en: string; si: string }[];
  correctIndex: number;
  selectedIndex: number;
  explanation: { en: string; si: string };
};
type SavedResult = {
  attemptId?: string;
  courseSlug: string;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
  questions: SavedQuestion[];
};

function isLocalizedText(value: unknown): value is { en: string; si: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.en === "string" && item.en.trim().length > 0 && typeof item.si === "string" && item.si.trim().length > 0;
}

function isSavedQuestion(value: unknown): value is SavedQuestion {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  if (!isLocalizedText(item.question) || !isLocalizedText(item.explanation) || !Array.isArray(item.options)) return false;
  if (item.options.length < 2 || !item.options.every(isLocalizedText)) return false;
  return Number.isInteger(item.correctIndex) && Number.isInteger(item.selectedIndex) &&
    (item.correctIndex as number) >= 0 && (item.correctIndex as number) < item.options.length &&
    (item.selectedIndex as number) >= 0 && (item.selectedIndex as number) < item.options.length;
}

function isSavedResult(value: unknown, courseSlug: string): value is SavedResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  if ((item.attemptId !== undefined && (typeof item.attemptId !== "string" || !item.attemptId.trim())) || item.courseSlug !== courseSlug || !Array.isArray(item.questions) || item.questions.length === 0 ||
      !item.questions.every(isSavedQuestion) || typeof item.completedAt !== "string" ||
      Number.isNaN(Date.parse(item.completedAt))) return false;
  if (!Number.isInteger(item.score) || !Number.isInteger(item.total) ||
      item.total !== item.questions.length || (item.score as number) < 0 ||
      (item.score as number) > (item.total as number)) return false;
  const calculatedScore = item.questions.filter((question) => question.selectedIndex === question.correctIndex).length;
  return item.score === calculatedScore && item.percent === Math.round(calculatedScore / (item.total as number) * 100);
}

function AssessmentResultContent() {
  const params = useParams<{ courseSlug: string }>();
  const searchParams = useSearchParams();
  const attemptId = searchParams.get("attempt");
  const { language } = useLanguage();
  const si = language === "si";
  const [result, setResult] = useState<SavedResult | null>(null);
  const [loaded, setLoaded] = useState(false);
  const course = courses.find((item) => item.slug === params.courseSlug);

  useEffect(() => {
    try {
      const attemptsRaw = window.localStorage.getItem("clp-assessment-attempts-v1");
      const parsedAttempts: unknown = attemptsRaw ? JSON.parse(attemptsRaw) : [];
      const attempts = Array.isArray(parsedAttempts) ? parsedAttempts.filter((item) => isSavedResult(item, params.courseSlug) && typeof item.attemptId === "string" && item.attemptId.trim().length > 0) : [];
      const matchingAttempts = attempts;
      const selectedAttempt = attemptId
        ? matchingAttempts.find((item) => item.attemptId === attemptId)
        : matchingAttempts.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))[0];
      const raw = window.localStorage.getItem("clp-assessment-history-v1");
      const parsedHistory: unknown = raw ? JSON.parse(raw) : {};
      const history = parsedHistory && typeof parsedHistory === "object" && !Array.isArray(parsedHistory) ? parsedHistory as Record<string, unknown> : {};
      const legacyCandidate = history[params.courseSlug];
      const legacyResult: SavedResult | null = isSavedResult(legacyCandidate, params.courseSlug) ? legacyCandidate : null;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResult(attemptId ? selectedAttempt ?? (attemptId === "legacy-" + params.courseSlug ? legacyResult : null) : selectedAttempt ?? legacyResult);
    } catch {
      // Keep the empty state if browser storage is unavailable or invalid.
    }
      setLoaded(true);
  }, [params.courseSlug, attemptId]);

  if (!course) return <main className="academy-page"><div className="academy-container academy-not-found"><h1>{si ? "පාඨමාලාව හමු වුණේ නැහැ" : "Course not found"}</h1><Link className="academy-primary-button" href="/academy">Academy</Link></div></main>;
  if (!loaded) return <main className="academy-page"><div className="academy-container academy-not-found"><h1>{si ? "ප්‍රතිඵල ලබාගනිමින්..." : "Loading result..."}</h1></div></main>;
  if (!result) return <main className="academy-page"><div className="academy-container academy-not-found"><h1>{si ? "මෙම ඇගයීමේ ප්‍රතිඵලයක් හමු වුණේ නැහැ" : "No saved result found"}</h1><Link className="academy-primary-button" href={"/academy/" + course.slug + "/quiz"}>{si ? "ඇගයීමට යන්න" : "Open assessment"}</Link></div></main>;

  return <main className="academy-page">
    <section className="academy-detail-hero"><div className="academy-container">
      <Link href="/dashboard" className="academy-back">← {si ? "Dashboard වෙත" : "Back to dashboard"}</Link>
      <p className="academy-eyebrow">{si ? "අවසන් ඇගයීමේ ප්‍රතිඵලය" : "FINAL ASSESSMENT RESULT"}</p>
      <h1 className="lesson-page-title">{course.title[language]}</h1>
      <p className="academy-intro">{si ? "ඔබේ අවසන් ඇගයීමේ ප්‍රතිඵලය මෙන්න." : "Here is your saved assessment result."}</p>
    </div></section>
    <section className="academy-container dashboard-grid">
      <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "ලකුණු" : "SCORE"}</p><strong>{result.score}/{result.total}</strong></article>
      <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "ප්‍රතිශතය" : "PERCENTAGE"}</p><strong>{result.percent}%</strong></article>
      <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ දිනය" : "COMPLETED"}</p><strong>{new Date(result.completedAt).toLocaleDateString(language === "si" ? "si-LK" : "en-US")}</strong></article>
    </section>
    <section className="academy-container dashboard-content"><div className="quiz-list">
      <h2>{si ? "පිළිතුරු සමාලෝචනය" : "Answer review"}</h2>
      {result.questions.map((item, index) => <article className="academy-detail-panel quiz-question" key={index}>
        <p className="academy-eyebrow">{si ? "ප්‍රශ්නය" : "QUESTION"} {index + 1}</p>
        <h2>{item.question[language]}</h2>
        <p>{si ? "ඔබේ පිළිතුර" : "Your answer"}: {item.options[item.selectedIndex]?.[language] ?? "—"}</p>
        <p>{si ? "නිවැරදි පිළිතුර" : "Correct answer"}: {item.options[item.correctIndex]?.[language]}</p>
        <p className="quiz-explanation">{item.explanation[language]}</p>
      </article>)}
      <div className="dashboard-links"><Link className="academy-primary-button" href={"/academy/" + course.slug + "/quiz"}>{si ? "නැවත ඇගයීමට උත්සාහ කරන්න" : "Retake assessment"}</Link><Link href="/dashboard">Dashboard →</Link></div>
    </div></section>
  </main>;
}


export default function AssessmentResultPage() {
  return <Suspense fallback={<main className="academy-page"><div className="academy-container academy-not-found"><h1>Loading result…</h1></div></main>}><AssessmentResultContent /></Suspense>;
}
