"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "@/app/academy/course-data";
import { getCourseLessons } from "@/app/academy/lesson-data";

type Progress = Record<string, string[]>;
type Assessment = { courseSlug: string; score: number; total: number; percent: number; completedAt: string };

export default function ProfilePage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [progress, setProgress] = useState<Progress>({});
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const rawProgress = window.localStorage.getItem("clp-learning-progress-v1");
      const parsedProgress: unknown = rawProgress ? JSON.parse(rawProgress) : {};
      if (parsedProgress && typeof parsedProgress === "object" && !Array.isArray(parsedProgress)) {
        const source = parsedProgress as Record<string, unknown>;
        const safeProgress = Object.fromEntries(courses.map((course) => {
          const validIds = new Set(getCourseLessons(course.slug).map((lesson) => lesson.id));
          const saved = source[course.slug];
          const ids = Array.isArray(saved) ? saved.filter((id): id is string => typeof id === "string" && validIds.has(id)) : [];
          return [course.slug, [...new Set(ids)]];
        }));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setProgress(safeProgress);
      }

      const rawHistory = window.localStorage.getItem("clp-assessment-history-v1");
      const parsedHistory: unknown = rawHistory ? JSON.parse(rawHistory) : {};
      if (parsedHistory && typeof parsedHistory === "object" && !Array.isArray(parsedHistory)) {
        const source = parsedHistory as Record<string, unknown>;
        const safeResults = Object.entries(source).flatMap(([slug, value]) => {
          if (!courses.some((course) => course.slug === slug) || !value || typeof value !== "object" || Array.isArray(value)) return [];
          const item = value as Record<string, unknown>;
          if (item.courseSlug !== slug || typeof item.score !== "number" || !Number.isInteger(item.score) || typeof item.total !== "number" || !Number.isInteger(item.total) || item.total <= 0 || item.score < 0 || item.score > item.total || typeof item.percent !== "number" || item.percent !== Math.round(item.score / item.total * 100) || typeof item.completedAt !== "string" || Number.isNaN(Date.parse(item.completedAt))) return [];
          return [{ courseSlug: slug, score: item.score, total: item.total, percent: item.percent, completedAt: item.completedAt } as Assessment];
        }).sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAssessments(safeResults);
      }
    } catch {
      // Keep the profile available with empty local data.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true);
  }, []);

  const activities = useMemo(() => courses.flatMap((course) => {
    const lessons = getCourseLessons(course.slug);
    const completed = new Set(progress[course.slug] ?? []);
    return lessons.filter((lesson) => completed.has(lesson.id)).map((lesson) => ({
      id: course.slug + "-" + lesson.id,
      courseTitle: course.title[language],
      lessonTitle: lesson.title[language],
      href: "/academy/" + course.slug + "/learn/" + lesson.id,
    }));
  }), [progress, language]);
  const totalLessons = courses.reduce((sum, course) => sum + getCourseLessons(course.slug).length, 0);
  const premiumPreviewCount = courses.filter((course) => course.access === "premium").length;

  return (
    <main className="academy-page">
      <section className="academy-detail-hero"><div className="academy-container">
        <Link href="/dashboard" className="academy-back">← {si ? "Dashboard වෙත" : "Back to dashboard"}</Link>
        <p className="academy-eyebrow">{si ? "ශිෂ්‍ය අවකාශය" : "STUDENT SPACE"}</p>
        <h1>{si ? "ඉගෙනුම් පැතිකඩ" : "Learning Profile"}</h1>
        <p className="academy-intro">{si ? "මෙම Browser එකේ සුරැකි ඔබේ පාඩම් සහ ඇගයීම් ප්‍රගතිය මෙතැනින් බලන්න." : "Review the lesson progress and assessment results saved in this browser."}</p>
      </div></section>
      <section className="academy-container dashboard-grid">
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ පාඩම්" : "LESSONS COMPLETED"}</p><strong>{loaded ? activities.length : "—"}</strong><p className="academy-detail-copy">{si ? "පාඩම් " + totalLessons + " න්" : "Out of " + totalLessons + " available lessons"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ ඇගයීම්" : "ASSESSMENTS"}</p><strong>{loaded ? assessments.length : "—"}</strong><p className="academy-detail-copy">{si ? "සුරැකි පාඨමාලා ප්‍රතිඵල" : "Saved course results"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "පාඨමාලා" : "COURSES"}</p><strong>{courses.length}</strong><p className="academy-detail-copy">{si ? "නොමිලේ පාඨමාලාව 1ක් සහ Premium පාඨමාලා " + premiumPreviewCount + "ක්" : "1 free course and " + premiumPreviewCount + " Premium courses"}</p></article>
      </section>
      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel">
          <p className="academy-eyebrow">{si ? "ඉගෙනුම් ක්‍රියාකාරකම්" : "LEARNING ACTIVITY"}</p>
          <h2>{si ? "සම්පූර්ණ කළ පාඩම්" : "Completed lessons"}</h2>
          {!loaded ? <p className="academy-detail-copy">{si ? "දත්ත ලබාගනිමින්..." : "Loading your activity..."}</p> : activities.length === 0 ? <p className="academy-detail-copy">{si ? "තවම පාඩමක් සම්පූර්ණ කර නැහැ." : "No completed lessons yet."}</p> : <div className="dashboard-activity-list">{activities.map((item) => <div className="dashboard-activity-item" key={item.id}><span className="dashboard-activity-check">✓</span><div><strong>{item.lessonTitle}</strong><p className="academy-detail-copy">{item.courseTitle}</p></div><Link href={item.href}>{si ? "නැවත බලන්න" : "Review"} →</Link></div>)}</div>}
          <p className="practice-code-note">{si ? "පාඩම් සම්පූර්ණ කළ දිනයන් දැනට ගබඩා නොකරන නිසා ඒවා දිනය අනුව නොපෙන්වයි." : "Lesson completion dates are not currently stored, so lesson activity is not shown as a dated timeline."}</p>
        </article>
        <article className="academy-detail-panel">
          <p className="academy-eyebrow">{si ? "ඇගයීම් ඉතිහාසය" : "ASSESSMENT HISTORY"}</p>
          <h2>{si ? "අවසන් ඇගයීම්" : "Final assessments"}</h2>
          {!loaded ? <p className="academy-detail-copy">{si ? "දත්ත ලබාගනිමින්..." : "Loading your results..."}</p> : assessments.length === 0 ? <p className="academy-detail-copy">{si ? "තවම ප්‍රතිඵල නැහැ." : "No assessment results saved yet."}</p> : <div className="dashboard-activity-list">{assessments.map((item) => { const course = courses.find((entry) => entry.slug === item.courseSlug); return <div className="dashboard-activity-item" key={item.courseSlug}><span className="dashboard-activity-score">{item.percent}%</span><div><strong>{course?.title[language] ?? item.courseSlug}</strong><p className="academy-detail-copy">{item.score}/{item.total} · {new Date(item.completedAt).toLocaleString(si ? "si-LK" : "en-US")}</p></div><Link href={"/academy/" + item.courseSlug + "/quiz/result"}>{si ? "විස්තර" : "Details"} →</Link></div>; })}</div>}
        </article>
      </section>
      <section className="academy-container dashboard-content"><article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "දත්ත සහ පෞද්ගලිකත්වය" : "DATA & PRIVACY"}</p><h2>{si ? "ඔබේ දත්ත පාලනය" : "Your data stays local"}</h2><p className="academy-detail-copy">{si ? "මෙම පැතිකඩ Browser Local Storage භාවිත කරයි. ගිණුමක්, Cloud Sync එකක් හෝ වෙනත් පරිශීලකයන්ට පෙනෙන පොදු පැතිකඩක් තවම සම්බන්ධ කර නැහැ." : "This profile uses browser Local Storage. Accounts, cloud sync and public student profiles are not connected."}</p><div className="dashboard-links"><Link href="/settings">{si ? "සැකසුම්" : "Settings"} →</Link><Link href="/academy">{si ? "පාඨමාලා" : "Explore courses"} →</Link></div></article></section>
    </main>
  );
}
