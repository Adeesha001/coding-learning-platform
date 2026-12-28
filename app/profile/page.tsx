"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "@/app/academy/course-data";
import { getCourseLessons } from "@/app/academy/lesson-data";
import { getAssessmentResultHref, readAssessmentAttempts, type AssessmentAttemptSummary } from "@/app/academy/assessment-storage";
import { readLearningProgress, type LearningProgress } from "@/app/academy/progress-storage";

export default function ProfilePage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [progress, setProgress] = useState<LearningProgress>({});
  const [assessments, setAssessments] = useState<AssessmentAttemptSummary[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const rawProgress = window.localStorage.getItem("clp-learning-progress-v1");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(readLearningProgress(rawProgress));

      const rawHistory = window.localStorage.getItem("clp-assessment-history-v1");
      const rawAttempts = window.localStorage.getItem("clp-assessment-attempts-v1");
      setAssessments(readAssessmentAttempts(rawAttempts, rawHistory));
    } catch {
      setStorageError(true);
    }
      setLoaded(true);
  }, []);

  const activities = useMemo(() => courses.filter((course) => course.access === "free").flatMap((course) => {
    const lessons = getCourseLessons(course.slug);
    const completed = new Set(progress[course.slug] ?? []);
    return lessons.filter((lesson) => completed.has(lesson.id)).map((lesson) => ({
      id: course.slug + "-" + lesson.id,
      courseTitle: course.title[language],
      lessonTitle: lesson.title[language],
      href: "/academy/" + course.slug + "/learn/" + lesson.id,
    }));
  }), [progress, language]);
  const totalFreeLessons = courses.filter((course) => course.access === "free").reduce((sum, course) => sum + getCourseLessons(course.slug).length, 0);
  const premiumCourseCount = courses.filter((course) => course.access === "premium").length;
  const completionPercent = totalFreeLessons ? Math.min(100, Math.round((activities.length / totalFreeLessons) * 100)) : 0;

  return (
    <main className="academy-page">
      <section className="academy-detail-hero"><div className="academy-container">
        <Link href="/dashboard" className="academy-back">← {si ? "Dashboard වෙත" : "Back to dashboard"}</Link>
        <p className="academy-eyebrow">{si ? "ශිෂ්‍ය අවකාශය" : "STUDENT SPACE"}</p>
        <h1>{si ? "ඉගෙනුම් පැතිකඩ" : "Learning Profile"}</h1>
        <p className="academy-intro">{si ? "මෙම Browser එකේ සුරැකි ඔබේ පාඩම් සහ ඇගයීම් ප්‍රගතිය මෙතැනින් බලන්න." : "Review the lesson progress and assessment results saved in this browser."}</p>
      </div></section>
      {storageError && <section className="academy-container" role="alert"><p className="practice-code-note">{si ? "මෙම Browser එකේ සුරැකි දත්ත කියවිය නොහැක. ඔබේ ඉගෙනුම් ප්‍රගතිය සහ ඇගයීම් තාවකාලිකව පෙන්විය නොහැක." : "Saved browser data could not be read. Your learning progress and assessments are temporarily unavailable."}</p></section>}
      <section className="academy-container dashboard-grid">
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ පාඩම්" : "LESSONS COMPLETED"}</p><strong>{loaded && !storageError ? activities.length : "—"}</strong><p className="academy-detail-copy">{si ? "නොමිලේ පාඨමාලාවේ පාඩම් " + totalFreeLessons + " න්" : "Out of " + totalFreeLessons + " free-course lessons"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ ඇගයීම්" : "ASSESSMENTS"}</p><strong>{loaded && !storageError ? assessments.length : "—"}</strong><p className="academy-detail-copy">{si ? "සුරැකි පාඨමාලා ප්‍රතිඵල" : "Saved course results"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "පාඨමාලා" : "COURSES"}</p><strong>{courses.length}</strong><p className="academy-detail-copy">{si ? "නොමිලේ පාඨමාලාව 1ක් සහ Premium පාඨමාලා " + premiumCourseCount + "ක්" : "1 free course and " + premiumCourseCount + " Premium courses"}</p></article>
      </section>
      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel" aria-busy={!loaded}>
          <p className="academy-eyebrow">{si ? "ඉගෙනුම් ක්‍රියාකාරකම්" : "LEARNING ACTIVITY"}</p>
          <h2>{si ? "සම්පූර්ණ කළ පාඩම්" : "Completed lessons"}</h2>
          <p className="academy-detail-copy" role="status" aria-live="polite">{storageError ? (si ? "දත්ත ලබාගත නොහැක" : "Progress unavailable") : loaded ? `${activities.length} / ${totalFreeLessons} ${si ? "පාඩම්" : "lessons"} · ${completionPercent}%` : (si ? "දත්ත ලබාගනිමින්..." : "Loading progress...")}</p>
          {!storageError && <div className="dashboard-progress" role="progressbar" aria-label={si ? "සම්පූර්ණ කළ පාඩම් ප්‍රගතිය" : "Completed lesson progress"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={loaded ? completionPercent : 0} aria-valuetext={loaded ? `${completionPercent}%` : (si ? "දත්ත ලබාගනිමින්" : "Loading progress")}>
            <span style={{ width: (loaded ? completionPercent : 0) + "%" }} />
          </div>}
          {!loaded ? null : storageError ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "පාඩම් ලැයිස්තුව ලබාගත නොහැක." : "Completed lessons are unavailable."}</p> : activities.length === 0 ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "තවම පාඩමක් සම්පූර්ණ කර නැහැ." : "No completed lessons yet."}</p> : <div className="dashboard-activity-list" role="list" aria-label={si ? "සම්පූර්ණ කළ පාඩම් ලැයිස්තුව" : "Completed lessons list"}>{activities.map((item) => <div className="dashboard-activity-item" role="listitem" key={item.id}><span className="dashboard-activity-check">✓</span><div><strong>{item.lessonTitle}</strong><p className="academy-detail-copy">{item.courseTitle}</p></div><Link href={item.href} aria-label={si ? item.lessonTitle + " - නැවත බලන්න" : "Review " + item.lessonTitle}>{si ? "නැවත බලන්න" : "Review"} →</Link></div>)}</div>}
          <p className="practice-code-note">{si ? "පාඩම් සම්පූර්ණ කළ දිනයන් දැනට ගබඩා නොකරන නිසා ඒවා දිනය අනුව නොපෙන්වයි." : "Lesson completion dates are not currently stored, so lesson activity is not shown as a dated timeline."}</p>
        </article>
        <article className="academy-detail-panel" aria-busy={!loaded}>
          <p className="academy-eyebrow">{si ? "ඇගයීම් ඉතිහාසය" : "ASSESSMENT HISTORY"}</p>
          <h2>{si ? "අවසන් ඇගයීම්" : "Final assessments"}</h2>
          {!loaded ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "දත්ත ලබාගනිමින්..." : "Loading your results..."}</p> : storageError ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "ඇගයීම් ප්‍රතිඵල ලබාගත නොහැක." : "Assessment results are unavailable."}</p> : assessments.length === 0 ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "තවම ප්‍රතිඵල නැහැ." : "No assessment results saved yet."}</p> : <div className="dashboard-activity-list" role="list" aria-label={si ? "ඇගයීම් ප්‍රතිඵල ලැයිස්තුව" : "Assessment results list"}>{assessments.map((item) => { const course = courses.find((entry) => entry.slug === item.courseSlug); return <div className="dashboard-activity-item" role="listitem" key={item.attemptId}><span className="dashboard-activity-score">{item.percent}%</span><div><strong>{course?.title[language] ?? item.courseSlug}</strong><p className="academy-detail-copy">{item.score}/{item.total} · <time dateTime={item.completedAt}>{new Date(item.completedAt).toLocaleString(si ? "si-LK" : "en-US")}</time></p></div><Link href={getAssessmentResultHref(item.courseSlug, item.attemptId)} aria-label={si ? `${course?.title[language] ?? item.courseSlug} - ලකුණු ${item.score}/${item.total} (${item.percent}%) - ${new Date(item.completedAt).toLocaleDateString("si-LK")} - විස්තර` : `Details for ${course?.title[language] ?? item.courseSlug} - score ${item.score}/${item.total} (${item.percent}%) - ${new Date(item.completedAt).toLocaleDateString("en-US")}`}>{si ? "විස්තර" : "Details"} →</Link></div>; })}</div>}
        </article>
      </section>
      <section className="academy-container dashboard-content"><article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "දත්ත සහ පෞද්ගලිකත්වය" : "DATA & PRIVACY"}</p><h2>{si ? "ඔබේ දත්ත පාලනය" : "Your data stays local"}</h2><p className="academy-detail-copy">{si ? "මෙම පැතිකඩ Browser Local Storage භාවිත කරයි. ගිණුමක්, Cloud Sync එකක් හෝ වෙනත් පරිශීලකයන්ට පෙනෙන පොදු පැතිකඩක් තවම සම්බන්ධ කර නැහැ." : "This profile uses browser Local Storage. Accounts, cloud sync and public student profiles are not connected."}</p><nav className="dashboard-links" aria-label={si ? "පැතිකඩ සබැඳි" : "Profile links"}><Link href="/settings">{si ? "සැකසුම්" : "Settings"} →</Link><Link href="/academy">{si ? "පාඨමාලා" : "Explore courses"} →</Link></nav></article></section>
    </main>
  );
}
