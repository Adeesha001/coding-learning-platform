"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "@/app/academy/course-data";
import { getCourseLessons } from "@/app/academy/lesson-data";
import { getAssessmentResultHref, readAssessmentAttempts, type AssessmentAttemptSummary } from "@/app/academy/assessment-storage";
import { readLearningProgress, type LearningProgress } from "@/app/academy/progress-storage";
import { getEarnedBadgeIds } from "@/app/academy/achievement-rules";

const progressKey = "clp-learning-progress-v1";
type AssessmentHistory = AssessmentAttemptSummary[];

const dailyGoalOptions = [15, 30, 60, 120];

function readDailyGoal(raw: string | null): number {
  const value = Number(raw);
  return dailyGoalOptions.includes(value) ? value : 30;
}


export default function DashboardPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [progress, setProgress] = useState<LearningProgress>({});
  const [goal, setGoal] = useState(30);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [assessmentHistory, setAssessmentHistory] = useState<AssessmentHistory>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(progressKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(readLearningProgress(raw));
      const historyRaw = window.localStorage.getItem("clp-assessment-history-v1");
      const attemptsRaw = window.localStorage.getItem("clp-assessment-attempts-v1");
      setAssessmentHistory(readAssessmentAttempts(attemptsRaw, historyRaw));
      const savedGoal = window.localStorage.getItem("clp-daily-goal-v1");
      if (savedGoal) {
        setGoal(readDailyGoal(savedGoal));
      }
    } catch {
      setStorageError(true);
    }
    setLoaded(true);
  }, []);

  const validCompletedByCourse = useMemo(() => Object.fromEntries(courses.map((course) => {
    const validIds = new Set(getCourseLessons(course.slug).map((lesson) => lesson.id));
    const savedIds = progress[course.slug] ?? [];
    return [course.slug, new Set(savedIds.filter((lessonId) => validIds.has(lessonId))).size];
  })), [progress]);
  const totalCompleted = courses.filter((course) => course.access === "free").reduce((sum, course) => sum + (validCompletedByCourse[course.slug] ?? 0), 0);
  const freeCourse = courses.find((course) => course.slug === "computer-coding-fundamentals");
  const completedFree = validCompletedByCourse["computer-coding-fundamentals"] ?? 0;
  const fundamentalsLessons = getCourseLessons("computer-coding-fundamentals");
  const totalFree = fundamentalsLessons.length;
  const nextLesson = fundamentalsLessons.find((lesson) => !(progress["computer-coding-fundamentals"] ?? []).includes(lesson.id));
  const resumeHref = nextLesson ? `/academy/computer-coding-fundamentals/learn/${nextLesson.id}` : "/academy/computer-coding-fundamentals";
  const percent = totalFree ? Math.min(100, Math.round((completedFree / totalFree) * 100)) : 0;
  const assessmentEntries = assessmentHistory;
  const averageAssessmentPercent = assessmentEntries.length ? Math.round(assessmentEntries.reduce((sum, item) => sum + item.percent, 0) / assessmentEntries.length) : 0;
  const earnedBadgeIds = new Set(getEarnedBadgeIds(totalCompleted, totalFree, assessmentEntries.length));
  const earnedBadges = [
    { title: si ? "පළමු පියවර" : "First steps", detail: si ? "පළමු පාඩම සම්පූර්ණ කළා" : "Completed your first lesson", earned: earnedBadgeIds.has("first-steps") },
    { title: si ? "ඉගෙනුම් අඛණ්ඩතාව" : "Learning progress", detail: si ? "පාඩම් 5ක් සම්පූර්ණ කළා" : "Completed 5 lessons", earned: earnedBadgeIds.has("learning-progress") },
    { title: si ? "පළමු ඇගයීම" : "First assessment", detail: si ? "අවසන් ඇගයීමක් සම්පූර්ණ කළා" : "Completed a final assessment", earned: earnedBadgeIds.has("first-assessment") },
    { title: si ? "Fundamentals සම්පූර්ණයි" : "Fundamentals complete", detail: si ? "නොමිලේ පාඨමාලාවේ පාඩම් සියල්ල සම්පූර්ණයි" : "Completed every free course lesson", earned: earnedBadgeIds.has("fundamentals-complete") },
  ];

  function updateGoal(value: number) {
    if (!dailyGoalOptions.includes(value)) return;
    setGoal(value);
    try {
      window.localStorage.setItem("clp-daily-goal-v1", String(value));
    } catch {
      // Keep the in-page goal usable when browser storage is unavailable.
    }
  }

  return (
    <main className="academy-page">
      <section className="academy-detail-hero"><div className="academy-container">
        <p className="academy-eyebrow">{si ? "ඔබේ ඉගෙනුම් අවකාශය" : "YOUR LEARNING SPACE"}</p>
        <h1>{si ? "Dashboard" : "Learning Dashboard"}</h1>
        <p className="academy-intro">{si ? "ඔබේ පාඩම් ප්‍රගතිය සහ දෛනික ඉලක්ක මෙතැනින් බලන්න." : "Review your lesson progress and set a daily learning goal."}</p>
      </div></section>
      <section className="academy-container dashboard-grid">
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ පාඩම්" : "LESSONS COMPLETED"}</p><strong>{loaded && !storageError ? totalCompleted : "—"}</strong><p className="academy-detail-copy">{si ? "මෙම Browser එකේ සුරැකි ප්‍රගතිය" : "Progress saved in this browser"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "දෛනික ඉලක්කය" : "DAILY GOAL"}</p><strong>{goal} <small>{si ? "මිනි" : "min"}</small></strong><p className="academy-detail-copy">{si ? "දිනකට ඉගෙනීමට තෝරාගත් කාලය" : "Your selected daily learning time"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "Fundamentals ප්‍රගතිය" : "FUNDAMENTALS PROGRESS"}</p><strong>{loaded && !storageError ? percent + "%" : "—"}</strong>{!storageError && <div className="dashboard-progress" role="progressbar" aria-label={si ? "Fundamentals පාඨමාලා ප්‍රගතිය" : "Fundamentals course progress"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={loaded ? percent : 0} aria-valuetext={loaded ? `${percent}%` : (si ? "දත්ත ලබාගනිමින්" : "Loading progress")}><span style={{ width: (loaded ? percent : 0) + "%" }} /></div>}<p className="academy-detail-copy">{storageError ? (si ? "ප්‍රගතිය ලබාගත නොහැක" : "Progress unavailable") : loaded ? `${completedFree} / ${totalFree} ${si ? "පාඩම්" : "lessons"}` : (si ? "දත්ත ලබාගනිමින්..." : "Loading progress...")}</p></article>
      </section>
      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "ඉගෙනීම ඉදිරියට ගෙනයන්න" : "CONTINUE LEARNING"}</p><h2>{freeCourse?.title[language]}</h2>{!loaded ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "ඔබේ ඊළඟ පාඩම ලබාගනිමින්..." : "Finding your next lesson..."}</p> : storageError ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "ඊළඟ පාඩම ලබාගත නොහැක." : "Next lesson is unavailable."}</p> : <><p className="academy-detail-copy">{nextLesson ? (si ? "ඔබ නතර කළ තැනින් ඉදිරියට යන්න. ඊළඟ පාඩම: " + nextLesson.title.si : "Pick up where you left off. Next lesson: " + nextLesson.title.en) : (si ? "නොමිලේ පාඨමාලාවේ සියලු පාඩම් සම්පූර්ණයි. දැන් නැවත සමාලෝචනය කරන්න හෝ අවසන් ඇගයීමට යන්න." : "You have completed every free lesson. Review the course or continue to the final assessment.")}</p><Link className="academy-primary-button" href={resumeHref}>{nextLesson ? (si ? "ඊළඟ පාඩමට යන්න" : "Resume learning") : (si ? "පාඨමාලාව බලන්න" : "Review course")} →</Link></>}</article>
        <article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "දෛනික ඉගෙනුම් ඉලක්කය" : "DAILY LEARNING GOAL"}</p><h2>{si ? "ඔබට ගැළපෙන කාලය තෝරන්න" : "Choose a realistic goal"}</h2><div className="dashboard-goals">{dailyGoalOptions.map(value => <button type="button" key={value} className={goal === value ? "active" : ""} aria-pressed={goal === value} onClick={() => updateGoal(value)}>{value} {si ? "මිනි" : "min"}</button>)}</div><p className="academy-detail-copy">{si ? "පසුව වෙනස් කළ හැකි පහසු ඉලක්කයක් තෝරන්න." : "Choose a manageable goal. You can change it any time."}</p></article>
      </section>
      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel">
          <p className="academy-eyebrow">{si ? "ජයග්‍රහණ" : "ACHIEVEMENTS"}</p>
          <h2>{si ? "ඔබ ලබාගත් Badges" : "Your badges"}</h2>
          <div className="dashboard-links" role="list" aria-label={si ? "ඔබේ ජයග්‍රහණ ලැයිස්තුව" : "Your achievements list"} aria-busy={!loaded}>{earnedBadges.map((badge) => <div key={badge.title} className="dashboard-badge" role="listitem"><strong>{!loaded ? "—" : badge.earned ? "★" : "☆"} {badge.title}</strong><p className="academy-detail-copy">{badge.detail}</p><span>{!loaded ? (si ? "දත්ත ලබාගනිමින්..." : "Loading...") : badge.earned ? (si ? "ලබාගෙන ඇත" : "Earned") : (si ? "තවම ලබාගෙන නැහැ" : "Not earned yet")}</span></div>)}</div>
        </article>
      </section>
      {storageError && <section className="academy-container" role="alert"><p className="practice-code-note">{si ? "මෙම Browser එකේ සුරැකි දත්ත කියවිය නොහැක. ඔබේ ප්‍රගතිය සහ ප්‍රතිඵල තාවකාලිකව පෙන්විය නොහැක." : "Saved browser data could not be read. Your progress and results are temporarily unavailable."}</p></section>}
      <section className="academy-container dashboard-grid">
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ ඇගයීම්" : "ASSESSMENTS COMPLETED"}</p><strong>{loaded && !storageError ? assessmentEntries.length : "—"}</strong><p className="academy-detail-copy">{si ? "සුරැකි පාඨමාලා ප්‍රතිඵල" : "Saved course results"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සාමාන්‍ය ප්‍රතිශතය" : "AVERAGE SCORE"}</p><strong>{loaded && !storageError && assessmentEntries.length ? averageAssessmentPercent + "%" : "—"}</strong><p className="academy-detail-copy">{si ? "සුරැකි අවසන් ඇගයීම්වල සාමාන්‍යය" : "Average across saved final assessments"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "අවසන් ඇගයීම" : "LATEST ASSESSMENT"}</p><strong>{loaded && !storageError && assessmentEntries.length ? assessmentEntries[0].percent + "%" : "—"}</strong><p className="academy-detail-copy">{si ? "අවසන් වරට සුරැකි ප්‍රතිඵලය" : "Most recently saved result"}</p></article>
      </section>
      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel" aria-busy={!loaded}>
          <p className="academy-eyebrow">{si ? "අවසන් ඇගයීම්" : "FINAL ASSESSMENTS"}</p>
          <h2>{si ? "ඔබේ ප්‍රතිඵල" : "Your results"}</h2>
          {!loaded ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "ප්‍රතිඵල ලබාගනිමින්..." : "Loading your results..."}</p> : storageError ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "ඇගයීම් ප්‍රතිඵල ලබාගත නොහැක." : "Assessment results are unavailable."}</p> : assessmentEntries.length === 0 ? <p className="academy-detail-copy" role="status" aria-live="polite">{si ? "තවම අවසන් ඇගයීමක් සම්පූර්ණ කර නැහැ." : "You have not completed a final assessment yet."}</p> : <div className="dashboard-links" role="list" aria-label={si ? "ඇගයීම් ප්‍රතිඵල ලැයිස්තුව" : "Assessment results list"}>{assessmentEntries.map((item) => { const course = courses.find((entry) => entry.slug === item.courseSlug); return <div role="listitem" key={item.attemptId}><Link aria-label={si ? `${course?.title[language] ?? item.courseSlug} - ලකුණු ${item.score}/${item.total} (${item.percent}%) - ${new Date(item.completedAt).toLocaleDateString("si-LK")} - විස්තර` : `Details for ${course?.title[language] ?? item.courseSlug} - score ${item.score}/${item.total} (${item.percent}%) - ${new Date(item.completedAt).toLocaleDateString("en-US")}`} href={getAssessmentResultHref(item.courseSlug, item.attemptId)}>{course?.title[language] ?? item.courseSlug} · {item.score}/{item.total} ({item.percent}%) · <time dateTime={item.completedAt}>{new Date(item.completedAt).toLocaleDateString(si ? "si-LK" : "en-US")}</time> →</Link></div>; })}</div>}
          <p className="practice-code-note">{si ? "මෙම සාරාංශය මෙම Browser එකේ සුරැකි අවසන් ප්‍රතිඵල මත පදනම් වේ. Cloud Sync තවම සම්බන්ධ කර නැහැ." : "This summary uses final results saved in this browser. Cloud sync is not connected yet."}</p>
        </article>
      </section>
      <section className="academy-container dashboard-content"><article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "ඉක්මන් සබැඳි" : "QUICK LINKS"}</p><nav className="dashboard-links" aria-label={si ? "ඉක්මන් සබැඳි" : "Quick links"}><Link href="/academy">{si ? "සියලු පාඨමාලා" : "All courses"} →</Link><Link href="/notifications">{si ? "දැනුම්දීම්" : "Notifications"} →</Link><Link href="/practice">{si ? "කේතකරණ පුහුණුව" : "Coding practice"} →</Link><Link href="/premium">{si ? "Premium සැලසුම්" : "Premium plans"} →</Link><Link href="/hall-of-achievement">{si ? "ජයග්‍රහණ ශාලාව" : "Hall of Achievement"} →</Link><Link href="/profile">{si ? "ඉගෙනුම් පැතිකඩ" : "Learning profile"} →</Link><Link href="/settings">{si ? "සැකසුම්" : "Settings"} →</Link><Link href="/feedback">{si ? "ප්‍රතිචාර ලබාදෙන්න" : "Send feedback"} →</Link></nav><p className="practice-code-note">{si ? "ප්‍රගතිය දැනට මෙම Browser එකේ පමණක් සුරැකේ. Cloud Sync එකක් තවම සම්බන්ධ කර නැහැ." : "Progress is currently stored only in this browser. Cloud sync is not connected yet."}</p></article></section>
    </main>
  );
}
