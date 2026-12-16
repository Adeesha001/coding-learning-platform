"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "../../../course-data";
import { getCourseLessons, getLesson } from "../../../lesson-data";
import { canAccessLesson, canCompleteLesson, isPremiumPreviewLesson } from "../../../access-policy";

const progressKey = "clp-learning-progress-v1";

type Progress = Record<string, string[]>;

function readProgress(raw: string | null): Progress {
  if (!raw) return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {};
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  const source = parsed as Record<string, unknown>;
  return Object.fromEntries(courses.map((course) => {
    const validIds = new Set(getCourseLessons(course.slug).map((item) => item.id));
    const value = source[course.slug];
    const ids = Array.isArray(value) ? value.filter((id): id is string => typeof id === "string" && validIds.has(id) && canCompleteLesson(course.access, getCourseLessons(course.slug).findIndex((item) => item.id === id))) : [];
    return [course.slug, [...new Set(ids)]];
  }));
}

function LessonContent() {
  const params = useParams<{ courseSlug: string; lessonId: string }>();
  const { language } = useLanguage();
  const si = language === "si";
  const course = courses.find((item) => item.slug === params.courseSlug);
  const lesson = getLesson(params.courseSlug, params.lessonId);
  const lessons = getCourseLessons(params.courseSlug);
  const lessonIndex = lessons.findIndex((item) => item.id === params.lessonId);
  const isPremiumPreview = course ? isPremiumPreviewLesson(course.access, lessonIndex) : false;
  const [completed, setCompleted] = useState(false);
  const [savedProgress, setSavedProgress] = useState(false);
  const [practiceAnswer, setPracticeAnswer] = useState<number | null>(null);
  const [practiceChecked, setPracticeChecked] = useState(false);

  useEffect(() => {
    // Reset the lesson knowledge check when navigating to another lesson.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPracticeAnswer(null);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPracticeChecked(false);
  }, [params.courseSlug, params.lessonId]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(progressKey);
      const progress = readProgress(stored);
      // Restore the saved lesson state from browser storage after the page mounts.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompleted(Boolean(progress[params.courseSlug]?.includes(params.lessonId)));
      setSavedProgress(true);
    } catch {
      setSavedProgress(false);
    }
  }, [params.courseSlug, params.lessonId]);

  if (!course || !lesson || !canAccessLesson(course.access, lessonIndex)) {
    return (
      <main className="academy-page">
        <div className="academy-container academy-not-found">
          <p className="academy-eyebrow">LESSON</p>
          <h1>{si ? "මෙම පාඩම ලබාගත නොහැක" : "Lesson unavailable"}</h1>
          <p className="academy-detail-copy">{si ? "මෙම පාඩම නොමැති විය හැකිය, නැතිනම් එය Premium අන්තර්ගතයක් විය හැකිය." : "This lesson may not exist or may be part of Premium content."}</p>
          <Link className="academy-primary-button" href="/academy">{si ? "Academy වෙත යන්න" : "Back to Academy"}</Link>
        </div>
      </main>
    );
  }

  const currentIndex = lessonIndex;
  const nextLesson = course.access === "free" ? lessons[currentIndex + 1] : undefined;

  function markComplete() {
    try {
      const stored = window.localStorage.getItem(progressKey);
      const progress = readProgress(stored);
      const current = progress[params.courseSlug] ?? [];
      if (!current.includes(params.lessonId)) {
        progress[params.courseSlug] = [...current, params.lessonId];
        window.localStorage.setItem(progressKey, JSON.stringify(progress));
      }
      setCompleted(true);
      setSavedProgress(true);
    } catch {
      setSavedProgress(false);
    }
  }

  return (
    <main className="academy-page">
      <section className="academy-detail-hero">
        <div className="academy-container">
          <Link href={`/academy/${course.slug}`} className="academy-back">← {si ? "පාඨමාලාවට ආපසු" : "Back to course"}</Link>
          <p className="academy-eyebrow">{isPremiumPreview ? (si ? "නොමිලේ පෙරදසුන් පාඩම" : "FREE PREVIEW LESSON") : (si ? "නොමිලේ පාඩම්" : "FREE COURSE LESSON")}</p>
          <h1 className="lesson-page-title">{lesson.title[language]}</h1>
          <p className="academy-intro">{course.title[language]} · {lesson.duration}</p>
          {isPremiumPreview ? (
            <p className="lesson-progress-label">{si ? "Premium පාඨමාලාවේ පළමු පාඩමේ පෙරදසුන" : "Preview of lesson 1 in this Premium course"}</p>
          ) : (
            <>
              <div className="lesson-progress-track" aria-label={si ? "පාඩම් ප්‍රගතිය" : "Lesson progress"}>
                <span style={{ width: `${((currentIndex + 1) / lessons.length) * 100}%` }} />
              </div>
              <p className="lesson-progress-label">{si ? `පාඩම ${currentIndex + 1} / ${lessons.length}` : `Lesson ${currentIndex + 1} of ${lessons.length}`}</p>
            </>
          )}
        </div>
      </section>

      <section className="academy-container lesson-layout">
        <article className="lesson-content">
          {lesson.blocks.map((block, index) => (
            <section className="academy-detail-panel lesson-block" key={block.heading.en}>
              <p className="academy-eyebrow">{si ? `කොටස ${index + 1}` : `SECTION ${index + 1}`}</p>
              <h2>{block.heading[language]}</h2>
              {block.paragraphs[language].map((paragraph) => <p className="academy-detail-copy" key={paragraph}>{paragraph}</p>)}
              {block.code && <pre className="lesson-code"><code>{block.code}</code></pre>}
              {block.note && <div className="lesson-note">{block.note[language]}</div>}
            </section>
          ))}
          {lesson.practice && (
            <section className="academy-detail-panel lesson-block lesson-practice-check">
              <p className="academy-eyebrow">{si ? "දැනුම පරීක්ෂාව" : "KNOWLEDGE CHECK"}</p>
              <h2>{si ? "ඔබට තේරුණාද?" : "Check your understanding"}</h2>
              <p className="academy-detail-copy">{lesson.practice.question[language]}</p>
              <div className="lesson-practice-options">
                {lesson.practice.options[language].map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    className={practiceAnswer === index ? "lesson-practice-option selected" : "lesson-practice-option"}
                    aria-pressed={practiceAnswer === index}
                    onClick={() => { setPracticeAnswer(index); setPracticeChecked(false); }}
                  >
                    <span>{String.fromCharCode(65 + index)}.</span> {option}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="academy-primary-button"
                disabled={practiceAnswer === null}
                onClick={() => setPracticeChecked(true)}
              >
                {si ? "පිළිතුර පරීක්ෂා කරන්න" : "Check answer"}
              </button>
              {practiceChecked && (
                <div className={practiceAnswer === lesson.practice.answerIndex ? "lesson-note success" : "lesson-note"} role="status">
                  <strong>{practiceAnswer === lesson.practice.answerIndex ? (si ? "නිවැරදියි!" : "Correct!") : (si ? "නැවත උත්සාහ කරන්න." : "Not quite. Try again.")}</strong>
                  <p>{lesson.practice.explanation[language]}</p>
                </div>
              )}
            </section>
          )}
          {canCompleteLesson(course.access, currentIndex) && <div className="lesson-completion">
            <div>
              <h2>{completed ? (si ? "පාඩම සම්පූර්ණයි" : "Lesson completed") : (si ? "පාඩම අවසන් කළාද?" : "Finished this lesson?")}</h2>
              <p>{si ? "ඔබේ ඉගෙනුම් ප්‍රගතිය මෙම උපාංගයේ සුරැකේ." : "Your learning progress is saved on this device."}</p>
            </div>
            <button type="button" className="academy-primary-button" onClick={markComplete} disabled={completed || Boolean(lesson.practice && (!practiceChecked || practiceAnswer !== lesson.practice.answerIndex))}>
              {completed ? (si ? "සම්පූර්ණයි ✓" : "Completed ✓") : lesson.practice && (!practiceChecked || practiceAnswer !== lesson.practice.answerIndex) ? (si ? "දැනුම පරීක්ෂාව නිවැරදිව සම්පූර්ණ කරන්න" : "Pass the knowledge check to continue") : (si ? "සම්පූර්ණ කළ ලෙස සලකුණු කරන්න" : "Mark as complete")}
            </button>
          </div>}
          {isPremiumPreview && <section className="academy-detail-panel"><p className="academy-eyebrow">{si ? "PREMIUM" : "PREMIUM"}</p><h2>{si ? "මෙය නොමිලේ පෙරදසුන් පාඩමකි" : "You are viewing the free preview"}</h2><p className="academy-detail-copy">{si ? "ඉතිරි පාඩම් සහ සම්පූර්ණ පුහුණුව සඳහා Premium ප්‍රවේශය අවශ්‍යයි." : "Premium access is required for the remaining lessons and full learning activities."}</p><Link className="academy-primary-button" href={`/academy/${course.slug}`}>{si ? "පාඨමාලාවට ආපසු" : "Back to course"} →</Link></section>}
          {!savedProgress && !isPremiumPreview && <p className="lesson-storage-warning">{si ? "මෙම Browser එකේ ප්‍රගතිය සුරැකීමට නොහැකි විය." : "Progress could not be saved in this browser."}</p>}
          {canCompleteLesson(course.access, currentIndex) && <div className="lesson-navigation">
            <Link href={nextLesson ? `/academy/${course.slug}/learn/${nextLesson.id}` : `/academy/${course.slug}`} className="academy-primary-button">
              {nextLesson ? (si ? "ඊළඟ පාඩම" : "Next lesson") : (si ? "පාඨමාලාව අවසන්" : "Finish course")} →
            </Link>
          </div>}
        </article>
        <aside className="lesson-sidebar">
          <p className="academy-eyebrow">{si ? "පාඩම් ලැයිස්තුව" : "LESSONS"}</p>
          <h2>{course.title[language]}</h2>
          {lessons.map((item, index) => {
            const lockedPreviewItem = course.access === "premium" && index > 0;
            if (lockedPreviewItem) {
              return (
                <div key={item.id} className="lesson-side-link locked" aria-disabled="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.title[language]}</span>
                  <span aria-label={si ? "Premium පාඩම" : "Premium lesson"}>🔒</span>
                </div>
              );
            }
            return (
              <Link key={item.id} href={`/academy/${course.slug}/learn/${item.id}`} className={item.id === lesson.id ? "lesson-side-link active" : "lesson-side-link"}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{item.title[language]}</span>
              </Link>
            );
          })}
        </aside>
      </section>
    </main>
  );
}


export default function LessonPage() {
  return (
    <Suspense fallback={<main className="academy-page"><div className="academy-container academy-not-found"><p className="academy-eyebrow">LESSON</p><h1>Loading lesson…</h1></div></main>}>
      <LessonContent />
    </Suspense>
  );
}
