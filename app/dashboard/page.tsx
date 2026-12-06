"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "@/app/academy/course-data";
import { getCourseLessons } from "@/app/academy/lesson-data";

const progressKey = "clp-learning-progress-v1";
type Progress = Record<string, string[]>;

export default function DashboardPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [progress, setProgress] = useState<Progress>({});
  const [goal, setGoal] = useState(30);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(progressKey);
      if (raw) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setProgress(JSON.parse(raw) as Progress);
      }
      const savedGoal = window.localStorage.getItem("clp-daily-goal-v1");
      if (savedGoal) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setGoal(Number(savedGoal));
      }
    } catch {
      // Ignore invalid local browser data and keep safe defaults.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true);
  }, []);

  const validCompletedByCourse = useMemo(() => Object.fromEntries(courses.map((course) => {
    const validIds = new Set(getCourseLessons(course.slug).map((lesson) => lesson.id));
    const savedIds = progress[course.slug] ?? [];
    return [course.slug, new Set(savedIds.filter((lessonId) => validIds.has(lessonId))).size];
  })), [progress]);
  const totalCompleted = Object.values(validCompletedByCourse).reduce((sum, count) => sum + count, 0);
  const freeCourse = courses.find((course) => course.slug === "computer-coding-fundamentals");
  const completedFree = validCompletedByCourse["computer-coding-fundamentals"] ?? 0;
  const fundamentalsLessons = getCourseLessons("computer-coding-fundamentals");
  const totalFree = fundamentalsLessons.length;
  const nextLesson = fundamentalsLessons.find((lesson) => !(progress["computer-coding-fundamentals"] ?? []).includes(lesson.id));
  const resumeHref = nextLesson ? `/academy/computer-coding-fundamentals/learn/${nextLesson.id}` : "/academy/computer-coding-fundamentals";
  const percent = totalFree ? Math.min(100, Math.round((completedFree / totalFree) * 100)) : 0;

  function updateGoal(value: number) {
    setGoal(value);
    window.localStorage.setItem("clp-daily-goal-v1", String(value));
  }

  return (
    <main className="academy-page">
      <section className="academy-detail-hero"><div className="academy-container">
        <p className="academy-eyebrow">{si ? "ඔබේ ඉගෙනුම් අවකාශය" : "YOUR LEARNING SPACE"}</p>
        <h1>{si ? "Dashboard" : "Learning Dashboard"}</h1>
        <p className="academy-intro">{si ? "ඔබේ පාඩම් ප්‍රගතිය සහ දෛනික ඉලක්ක මෙතැනින් බලන්න." : "Review your lesson progress and set a daily learning goal."}</p>
      </div></section>
      <section className="academy-container dashboard-grid">
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "සම්පූර්ණ කළ පාඩම්" : "LESSONS COMPLETED"}</p><strong>{loaded ? totalCompleted : "—"}</strong><p className="academy-detail-copy">{si ? "මෙම Browser එකේ සුරැකි ප්‍රගතිය" : "Progress saved in this browser"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "දෛනික ඉලක්කය" : "DAILY GOAL"}</p><strong>{goal} <small>{si ? "මිනි" : "min"}</small></strong><p className="academy-detail-copy">{si ? "දිනකට ඉගෙනීමට තෝරාගත් කාලය" : "Your selected daily learning time"}</p></article>
        <article className="academy-detail-panel dashboard-stat"><p className="academy-eyebrow">{si ? "Fundamentals ප්‍රගතිය" : "FUNDAMENTALS PROGRESS"}</p><strong>{loaded ? percent : 0}%</strong><div className="dashboard-progress"><span style={{ width: percent + "%" }} /></div><p className="academy-detail-copy">{completedFree} / {totalFree} {si ? "පාඩම්" : "lessons"}</p></article>
      </section>
      <section className="academy-container dashboard-content">
        <article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "ඉගෙනීම ඉදිරියට ගෙනයන්න" : "CONTINUE LEARNING"}</p><h2>{freeCourse?.title[language]}</h2><p className="academy-detail-copy">{si ? "සම්පූර්ණ නොමිලේ පාඨමාලාව ඉදිරියට කරගෙන යන්න." : "Continue the complete free fundamentals course."}</p><Link className="academy-primary-button" href="/academy/computer-coding-fundamentals">{si ? "පාඨමාලාවට යන්න" : "Open course"} →</Link></article>
        <article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "දෛනික ඉගෙනුම් ඉලක්කය" : "DAILY LEARNING GOAL"}</p><h2>{si ? "ඔබට ගැළපෙන කාලය තෝරන්න" : "Choose a realistic goal"}</h2><div className="dashboard-goals">{[15,30,60,120].map(value => <button type="button" key={value} className={goal === value ? "active" : ""} onClick={() => updateGoal(value)}>{value} {si ? "මිනි" : "min"}</button>)}</div><p className="academy-detail-copy">{si ? "පසුව වෙනස් කළ හැකි පහසු ඉලක්කයක් තෝරන්න." : "Choose a manageable goal. You can change it any time."}</p></article>
      </section>
      <section className="academy-container dashboard-content"><article className="academy-detail-panel"><p className="academy-eyebrow">{si ? "ඉක්මන් සබැඳි" : "QUICK LINKS"}</p><div className="dashboard-links"><Link href="/academy">{si ? "සියලු පාඨමාලා" : "All courses"} →</Link><Link href="/practice">{si ? "කේතකරණ පුහුණුව" : "Coding practice"} →</Link><Link href="/premium">{si ? "Premium සැලසුම්" : "Premium plans"} →</Link><Link href="/hall-of-achievement">{si ? "ජයග්‍රහණ ශාලාව" : "Hall of Achievement"} →</Link><Link href="/settings">{si ? "සැකසුම්" : "Settings"} →</Link></div><p className="practice-code-note">{si ? "ප්‍රගතිය දැනට මෙම Browser එකේ පමණක් සුරැකේ. Cloud Sync එකක් තවම සම්බන්ධ කර නැහැ." : "Progress is currently stored only in this browser. Cloud sync is not connected yet."}</p></article></section>
    </main>
  );
}
