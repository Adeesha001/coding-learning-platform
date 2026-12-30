"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "@/app/academy/course-data";
import { findAssessmentAttempt, readAssessmentResultDetails, type SavedAssessmentResult } from "@/app/academy/assessment-storage";

type SavedResult = SavedAssessmentResult;

function AssessmentResultContent() {
  const params = useParams<{ courseSlug: string }>();
  const searchParams = useSearchParams();
  const attemptId = searchParams.get("attempt");
  const { language } = useLanguage();
  const si = language === "si";
  const [result, setResult] = useState<SavedResult | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const course = courses.find((item) => item.slug === params.courseSlug);

  // Browser-storage hydration intentionally initializes client state after mount.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const attemptsRaw = window.localStorage.getItem("clp-assessment-attempts-v1");
      const historyRaw = window.localStorage.getItem("clp-assessment-history-v1");
      const attempts = readAssessmentResultDetails(attemptsRaw, historyRaw)
        .filter((item) => item.courseSlug === params.courseSlug);
      const selectedAttempt = findAssessmentAttempt(attempts, attemptId);
      setResult(selectedAttempt ?? null);
    } catch {
      // Distinguish unavailable browser storage from a genuinely missing attempt.
      setStorageError(true);
    }
    setLoaded(true);
  }, [params.courseSlug, attemptId]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!course) return <main className="academy-page"><div className="academy-container academy-not-found"><h1>{si ? "පාඨමාලාව හමු වුණේ නැහැ" : "Course not found"}</h1><Link className="academy-primary-button" href="/academy">Academy</Link></div></main>;
  if (!loaded) return <main className="academy-page" aria-busy="true"><div className="academy-container academy-not-found"><h1 role="status" aria-live="polite">{si ? "ප්‍රතිඵල ලබාගනිමින්..." : "Loading result..."}</h1></div></main>;
  if (!result) return <main className="academy-page"><div className="academy-container academy-not-found">
    <h1>{storageError
      ? (si ? "ප්‍රතිඵල කියවීමට නොහැකි වුණා" : "Unable to read saved results")
      : (si ? "මෙම ඇගයීමේ ප්‍රතිඵලයක් හමු වුණේ නැහැ" : "No saved result found")}</h1>
    {storageError && <p role="alert" className="practice-code-note">{si
      ? "Browser Storage වෙත පිවිසීමට නොහැකි වුණා. Browser සැකසුම් පරීක්ෂා කර නැවත උත්සාහ කරන්න."
      : "Browser storage is unavailable. Check your browser settings and try again."}</p>}
    <div className="dashboard-links">
      <Link className="academy-primary-button" href={"/academy/" + course.slug + "/quiz"}>{si ? "ඇගයීමට යන්න" : "Open assessment"}</Link>
      <Link href="/dashboard">{si ? "Dashboard වෙත ආපසු" : "Back to dashboard"} →</Link>
    </div>
  </div></main>;

  return <main className="academy-page">
    <section className="academy-detail-hero"><div className="academy-container">
      <Link href="/dashboard" className="academy-back">← {si ? "Dashboard වෙත" : "Back to dashboard"}</Link>
      <p className="academy-eyebrow">{si ? "අවසන් ඇගයීමේ ප්‍රතිඵලය" : "FINAL ASSESSMENT RESULT"}</p>
      <h1 className="lesson-page-title">{course.title[language]}</h1>
      <p className="academy-intro">{si ? "ඔබේ අවසන් ඇගයීමේ ප්‍රතිඵලය මෙන්න." : "Here is your saved assessment result."}</p>
    </div></section>
    <section className="academy-container dashboard-grid">
      <article className="academy-detail-panel dashboard-stat"><h2 className="academy-eyebrow">{si ? "ලකුණු" : "SCORE"}</h2><strong>{result.score}/{result.total}</strong></article>
      <article className="academy-detail-panel dashboard-stat"><h2 className="academy-eyebrow">{si ? "ප්‍රතිශතය" : "PERCENTAGE"}</h2><strong>{result.percent}%</strong><div className="dashboard-progress" role="progressbar" aria-label={si ? "ඇගයීමේ ප්‍රතිශතය" : "Assessment percentage"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={result.percent} aria-valuetext={result.percent + "%"}><span style={{ width: result.percent + "%" }} /></div></article>
      <article className="academy-detail-panel dashboard-stat"><h2 className="academy-eyebrow">{si ? "සම්පූර්ණ කළ දිනය" : "COMPLETED"}</h2><strong><time dateTime={result.completedAt}>{new Date(result.completedAt).toLocaleDateString(language === "si" ? "si-LK" : "en-US")}</time></strong></article>
    </section>
    <section className="academy-container dashboard-content assessment-answer-review" aria-labelledby="assessment-answer-review-title"><div className="quiz-list">
      <h2 id="assessment-answer-review-title">{si ? "පිළිතුරු සමාලෝචනය" : "Answer review"}</h2>
      {result.questions.map((item, index) => <article className="academy-detail-panel quiz-question" key={index} aria-labelledby={"assessment-question-" + index}>
        <p className="academy-eyebrow">{si ? "ප්‍රශ්නය" : "QUESTION"} {index + 1}</p>
        <h2 id={"assessment-question-" + index}>{item.question[language]}</h2>
        <p role="status" className={item.selectedIndex === item.correctIndex ? "quiz-result-status is-correct" : "quiz-result-status is-incorrect"}>{item.selectedIndex === item.correctIndex ? (si ? "නිවැරදියි" : "Correct") : (si ? "වැරදියි" : "Incorrect")}</p>
        <p>{si ? "ඔබේ පිළිතුර" : "Your answer"}: {item.options[item.selectedIndex]?.[language] ?? "—"}</p>
        <p>{si ? "නිවැරදි පිළිතුර" : "Correct answer"}: {item.options[item.correctIndex]?.[language]}</p>
        <p className="quiz-explanation">{item.explanation[language]}</p>
      </article>)}
      <div className="dashboard-links"><Link className="academy-primary-button" href={"/academy/" + course.slug + "/quiz"}>{si ? "නැවත ඇගයීමට උත්සාහ කරන්න" : "Retake assessment"}</Link><Link href="/dashboard">Dashboard →</Link></div>
    </div></section>
  </main>;
}


export default function AssessmentResultPage() {
  const { language } = useLanguage();
  const si = language === "si";
  return <Suspense fallback={<main className="academy-page" aria-busy="true"><div className="academy-container academy-not-found"><h1 role="status" aria-live="polite">{si ? "ප්‍රතිඵල ලබාගනිමින්..." : "Loading result..."}</h1></div></main>}><AssessmentResultContent /></Suspense>;
}
