"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { courses, categoryLabels } from "../course-data";
import { getCourseLessons } from "../lesson-data";
import { useLanguage } from "@/app/components/language-provider";
import { readLearningProgress } from "../progress-storage";

function CourseDetailContent() {
  const params = useParams<{ courseSlug: string }>();
  const { language } = useLanguage();
  const si = language === "si";
  const course = courses.find((item) => item.slug === params.courseSlug);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [progressError, setProgressError] = useState(false);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("clp-learning-progress-v1");
      const completed = readLearningProgress(raw)[params.courseSlug] ?? [];
      // Restore only known lesson IDs for this course.
      // This effect synchronizes browser storage after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedLessons(completed);
      setProgressError(false);
    } catch {
      // Keep the UI in a safe empty state when browser storage is unavailable.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedLessons([]);
      setProgressError(true);
    }
    // The saved progress has now been read, including the safe empty fallback.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgressLoaded(true);
  }, [params.courseSlug, course?.access]);

  if (!course) {
    return (
      <main className="academy-page">
        <div className="academy-container academy-not-found">
          <p className="academy-eyebrow">{si ? "පාඨමාලාව" : "COURSE"}</p>
          <h1>{si ? "පාඨමාලාව හමු වුණේ නැහැ" : "Course not found"}</h1>
          <Link className="academy-primary-button" href="/academy">{si ? "Academy වෙත ආපසු" : "Back to Academy"}</Link>
        </div>
      </main>
    );
  }

  const title = course.title[language];
  const premium = course.access === "premium";
  const free = course.access === "free";
  const level = course.level === "Beginner" ? (si ? "ආධුනික" : "Beginner") : course.level === "Intermediate" ? (si ? "මධ්‍යම" : "Intermediate") : (si ? "උසස්" : "Advanced");
  const courseLessons = getCourseLessons(course.slug);
  const validCompleted = courseLessons.filter((lesson) => completedLessons.includes(lesson.id)).length;
  const progressPercent = courseLessons.length ? Math.round((validCompleted / courseLessons.length) * 100) : 0;
  const nextLesson = courseLessons.find((lesson) => !completedLessons.includes(lesson.id)) ?? courseLessons[0];

  return (
    <main className="academy-page">
      <section className="academy-detail-hero">
        <div className="academy-container">
          <Link href="/academy" className="academy-back">← {si ? "සියලු පාඨමාලා" : "All courses"}</Link>
          <p className="academy-eyebrow">{categoryLabels[course.category][language]}</p>
          <div className="academy-detail-heading">
            <div>
              <span className={premium ? "academy-access premium" : "academy-access preview"}>{premium ? "PREMIUM" : (si ? "සම්පූර්ණයෙන් නොමිලේ" : "FULLY FREE")}</span>
              <h1>{title}</h1>
              <p className="academy-intro">{course.description[language]}</p>
              <div className="academy-detail-meta"><span>{level}</span><span>{course.lessons} {si ? "පාඩම්" : "lessons"}</span><span>{course.duration}</span></div>
            </div>
            <div className={`academy-detail-art art-${course.category}`} aria-hidden="true"><span>{course.category === "web" ? "</>" : course.category === "ai" ? "AI" : course.category === "games" ? "GAME" : course.category === "security" ? "SEC" : course.category === "data" ? "SQL" : course.category === "tools" ? "GIT" : "{" + " }"}</span></div>
          </div>
        </div>
      </section>

      <section className="academy-container academy-detail-content">
        <div className="academy-detail-main">
          {course.slug === "computer-coding-fundamentals" && free && (
            <section className="academy-detail-panel lesson-start-panel" aria-busy={!progressLoaded}>
              <p className="academy-eyebrow">{si ? "ආරම්භ කරන්න" : "START LEARNING"}</p>
              <h2>{!progressLoaded ? (si ? "ප්‍රගතිය ලබාගනිමින්..." : "Loading your progress...") : progressError ? (si ? "සුරැකි ප්‍රගතිය ලබාගත නොහැකියි" : "Saved progress is unavailable") : validCompleted === courseLessons.length ? (si ? "පාඩම් සියල්ල සම්පූර්ණයි" : "All lessons completed") : (si ? "ඔබේ ඉගෙනීම ඉදිරියට ගෙනයන්න" : "Continue your learning")}</h2>
              <p className="academy-detail-copy" role={!progressLoaded ? "status" : progressError ? "alert" : undefined} aria-live={!progressLoaded ? "polite" : undefined}>{!progressLoaded ? (si ? "ඔබේ සුරැකි පාඩම් ප්‍රගතිය පරීක්ෂා කරමින්..." : "Checking your saved lesson progress...") : progressError ? (si ? "Browser Storage වෙතින් ප්‍රගතිය කියවීමට නොහැකි වුණා. මෙයින් පාඩම් සම්පූර්ණ කර නැති බව අදහස් නොවේ. නැවත උත්සාහ කරන්න." : "Saved progress could not be read from browser storage. This does not mean your lessons are incomplete. Please try again.") : si ? "සම්පූර්ණ කළ පාඩම් " + validCompleted + " / " + courseLessons.length + " · " + progressPercent + "%" : validCompleted + " of " + courseLessons.length + " lessons completed · " + progressPercent + "%"}</p>
              {!progressError && <div className="dashboard-progress" role="progressbar" aria-label={si ? "පාඨමාලා ප්‍රගතිය" : "Course progress"} aria-busy={!progressLoaded} aria-valuenow={progressLoaded ? progressPercent : 0} aria-valuemin={0} aria-valuemax={100} aria-valuetext={progressLoaded ? (si ? `${progressPercent}% සම්පූර්ණයි` : `${progressPercent}% complete`) : (si ? "දත්ත ලබාගනිමින්" : "Loading progress")}><span style={{ width: (progressLoaded ? progressPercent : 0) + "%" }} /></div>}
              {progressLoaded && !progressError && <Link href={"/academy/" + course.slug + "/learn/" + (nextLesson?.id ?? "lesson-1")} className="academy-primary-button">{validCompleted === courseLessons.length ? (si ? "නැවත පාඩම් බලන්න" : "Review lessons") : (si ? "ඊළඟ පාඩමට යන්න" : "Continue learning")} →</Link>}
              {progressLoaded && !progressError && <Link href={"/academy/" + course.slug + "/quiz"} className="academy-secondary-link">{validCompleted === courseLessons.length ? (si ? "අවසන් පරීක්ෂණය ආරම්භ කරන්න" : "Start final assessment") : (si ? "පාඩම් සම්පූර්ණ කළ පසු අවසන් පරීක්ෂණය විවෘත වේ" : "Final assessment unlocks after all lessons")} →</Link>}
              <Link href="/practice" className="academy-secondary-link">{si ? "Coding Practice වෙත යන්න" : "Open Coding Practice"} →</Link>
            </section>
          )}
          {free && (
            <section className="academy-detail-panel">
              <p className="academy-eyebrow">{si ? "පාඨමාලා අන්තර්ගතය" : "COURSE CONTENT"}</p>
              <h2>{si ? "ඔබ ඉගෙනගන්නා දේ" : "What you’ll learn"}</h2>
              <p className="academy-detail-copy">{si ? "මෙම නොමිලේ පාඨමාලාවේ සම්පූර්ණ විෂය අන්තර්ගතය මෙහි දැක්වේ." : "This is the complete curriculum for the free course."}</p>
              <ul className="academy-topic-list">
                {course.curriculum[language].map((topic) => <li key={topic}><span>✓</span>{topic}</li>)}
              </ul>
            </section>
          )}
          <section className="academy-detail-panel">
            <p className="academy-eyebrow">{si ? "විෂය නිර්දේශය" : "CURRICULUM"}</p>
            <h2>{si ? "සම්පූර්ණ පාඨමාලා මාර්ගය" : "Full learning path"}</h2>
            <p className="academy-detail-copy">{free ? (si ? "මෙම පාඨමාලාවේ සියලුම මාතෘකා නොමිලේ ලබාදේ." : "All topics in this course are available for free.") : (si ? "පහත දැක්වෙන්නේ Premium පාඨමාලාවේ ප්‍රධාන මාතෘකා ලැයිස්තුවයි." : "The following is an overview of the Premium course topics.")}</p>
            <ol className="academy-curriculum-list">
              {course.curriculum[language].map((topic, index) => <li key={topic}><span>{String(index + 1).padStart(2, "0")}</span>{topic}{premium && <b role="img" aria-label={si ? "අගුළු දැමූ Premium පාඩම් මාතෘකාව" : "Locked Premium lesson topic"}>🔒</b>}</li>)}
            </ol>
          </section>
        </div>

        {premium ? <aside className="academy-enrol-card">
          <span className="academy-access premium">{si ? "සම්පූර්ණ ඉගෙනුම" : "COMPLETE LEARNING"}</span>
          <h2>{si ? "සම්පූර්ණ පාඨමාලාවට පිවිසෙන්න" : "Unlock the complete course"}</h2>
          <p>{si ? "සියලු පාඩම්, ප්‍රායෝගික පුහුණුව, අභියෝග, ව්‍යාපෘති සහ අවසාන පරීක්ෂණය Premium තුළ ඇතුළත් වේ." : "Premium includes every lesson, practical exercises, challenges, projects and a final assessment."}</p>
          <ul>
            <li>✓ {si ? "සම්පූර්ණ පාඩම්" : "Complete lessons"}</li>
            <li>✓ {si ? "ප්‍රායෝගික පුහුණුව" : "Hands-on practice"}</li>
            <li>✓ {si ? "ව්‍යාපෘති හා පරීක්ෂණ" : "Projects and assessments"}</li>
          </ul>

          <Link href="/#premium" className="academy-primary-button">{si ? "Premium ගැන දැනගන්න" : "Explore Premium"} →</Link>
          <Link href="/academy" className="academy-secondary-link">{si ? "වෙනත් පාඨමාලා බලන්න" : "Browse other courses"}</Link>
        </aside> : <aside className="academy-enrol-card"><span className="academy-access preview">{si ? "නොමිලේ" : "FREE"}</span><h2>{si ? "සම්පූර්ණ පාඨමාලාව නොමිලේ" : "The complete course is free"}</h2><p>{si ? "Computer & Coding Fundamentals හි සම්පූර්ණ අන්තර්ගතය නොමිලේ ලබාගත හැකියි." : "The complete Computer & Coding Fundamentals course is free."}</p><Link href="/academy" className="academy-primary-button">{si ? "පාඨමාලා බලන්න" : "Browse courses"} →</Link></aside>}
      </section>
    </main>
  );
}


export default function CourseDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="academy-page">
          <div className="academy-container academy-not-found">
            <p className="academy-eyebrow">ACADEMY</p>
            <h1>Loading course…</h1>
          </div>
        </main>
      }
    >
      <CourseDetailContent />
    </Suspense>
  );
}
