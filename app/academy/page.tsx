"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { courses, categoryLabels, type CourseCategory } from "./course-data";
import { useLanguage } from "@/app/components/language-provider";

type Filter = "all" | "free" | "premium";

export default function AcademyPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [category, setCategory] = useState<CourseCategory | "all">("all");

  const visibleCourses = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return courses.filter((course) => {
      const matchesText = !term || [
        course.title.en, course.title.si, course.description.en, course.description.si,
        categoryLabels[course.category].en, categoryLabels[course.category].si,
      ].some((value) => value.toLocaleLowerCase().includes(term));
      return matchesText &&
        (filter === "all" || course.access === filter) &&
        (category === "all" || course.category === category);
    });
  }, [query, filter, category]);

  const categories = Array.from(new Set(courses.map((course) => course.category)));
  const copy = {
    eyebrow: si ? "ඔබේ ඉගෙනුම් ගමන" : "YOUR LEARNING JOURNEY",
    title: si ? "Academy" : "Explore the Academy",
    intro: si ? "ඔබේ ඊළඟ දක්ෂතාව සඳහා පාඨමාලාවක් සොයාගන්න. සම්පූර්ණ නොමිලේ Fundamentals පාඨමාලාව හෝ Premium ඉගෙනුම් මඟක් තෝරන්න." : "Find a course for your next skill. Explore the complete free fundamentals course or choose a Premium learning path.",
    search: si ? "පාඨමාලාවක් සොයන්න..." : "Search courses...",
    all: si ? "සියල්ල" : "All courses",
    free: si ? "නොමිලේ පාඨමාලාව" : "Free course",
    premium: si ? "Premium පාඨමාලා" : "Premium courses",
    category: si ? "කාණ්ඩය" : "Category",
    results: si ? "පාඨමාලා" : "courses",
    preview: si ? "නොමිලේ" : "FREE",
    paid: si ? "PREMIUM" : "PREMIUM",
    beginner: si ? "ආධුනික" : "Beginner",
    intermediate: si ? "මධ්‍යම" : "Intermediate",
    advanced: si ? "උසස්" : "Advanced",
    lessons: si ? "පාඩම්" : "lessons",
    view: si ? "පාඨමාලාව බලන්න" : "View course",
    empty: si ? "ගැළපෙන පාඨමාලා හමු වුණේ නැහැ." : "No courses match your search.",
    reset: si ? "පෙරහන් ඉවත් කරන්න" : "Clear filters",
    previewNote: si ? "Computer & Coding Fundamentals පාඨමාලාව පමණක් සම්පූර්ණයෙන් නොමිලේ. අනෙකුත් සියලු පාඨමාලා Premium වේ." : "Only Computer & Coding Fundamentals is fully free. All other courses require Premium access.",
  };

  return (
    <main className="academy-page">
      <section className="academy-hero">
        <div className="academy-container">
          <Link href="/" className="academy-back">← {si ? "මුල් පිටුව" : "Home"}</Link>
          <p className="academy-eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="academy-intro">{copy.intro}</p>
          <div className="academy-search-wrap">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search} aria-label={copy.search} />
            {query && <button type="button" onClick={() => setQuery("")} aria-label={si ? "සෙවීම මකන්න" : "Clear search"}>×</button>}
          </div>
          <div className="academy-filter-row" role="group" aria-label={si ? "ප්‍රවේශ පෙරහන" : "Access filter"}>
            {(["all", "free", "premium"] as const).map((item) => (
              <button key={item} type="button" className={filter === item ? "selected" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item === "all" ? copy.all : item === "free" ? copy.free : copy.premium}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="academy-content academy-container">
        <aside className="academy-sidebar" aria-labelledby="academy-category-heading">
          <h2 id="academy-category-heading">{copy.category}</h2>
          <button type="button" className={category === "all" ? "active" : ""} aria-pressed={category === "all"} onClick={() => setCategory("all")}>{copy.all}</button>
          {categories.map((item) => (
            <button type="button" key={item} className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>
              {categoryLabels[item][language]}
            </button>
          ))}
        </aside>

        <div className="academy-results">
          <div className="academy-results-heading">
            <div>
              <p className="academy-eyebrow">{si ? "පාඨමාලා පුස්තකාලය" : "COURSE LIBRARY"}</p>
              <h2 role="status" aria-live="polite" aria-atomic="true">{visibleCourses.length} {copy.results}</h2>
            </div>
            <span className="academy-preview-note">{copy.previewNote}</span>
          </div>

          {visibleCourses.length ? (
            <div className="academy-grid">
              {visibleCourses.map((course) => (
                <article className="academy-card" key={course.slug}>
                  <div className={`academy-card-art art-${course.category}`}>
                    <span className="academy-card-symbol">{course.category === "web" ? "</>" : course.category === "ai" ? "AI" : course.category === "games" ? "GAME" : course.category === "security" ? "SEC" : course.category === "data" ? "SQL" : course.category === "fundamentals" ? "01" : course.category === "tools" ? "GIT" : course.category === "apps" ? "APP" : course.category === "frontend" ? "UI" : course.category === "backend" ? "API" : course.category === "fullstack" ? "FS" : "{" + " }"}</span>
                    <span className={course.access === "free" ? "academy-access preview" : "academy-access premium"}>{course.access === "free" ? copy.preview : copy.paid}</span>
                  </div>
                  <div className="academy-card-body">
                    <p className="academy-card-category">{categoryLabels[course.category][language]}</p>
                    <h3>{course.title[language]}</h3>
                    <p className="academy-card-description">{course.description[language]}</p>
                    <div className="academy-card-meta">
                      <span>{course.level === "Beginner" ? copy.beginner : course.level === "Intermediate" ? copy.intermediate : copy.advanced}</span>
                      <span>{course.lessons} {copy.lessons}</span>
                      <span>{course.duration}</span>
                    </div>
                    <Link className="academy-card-link" href={`/academy/${course.slug}`}>{copy.view} <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="academy-empty" role="status" aria-live="polite" aria-atomic="true">
              <span aria-hidden="true">⌕</span>
              <p>{copy.empty}</p>
              <button type="button" onClick={() => { setQuery(""); setFilter("all"); setCategory("all"); }}>{copy.reset}</button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
