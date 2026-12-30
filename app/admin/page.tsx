"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { categoryLabels, courses } from "@/app/academy/course-data";
import { getCourseLessons } from "@/app/academy/lesson-data";
import { useLanguage } from "@/app/components/language-provider";
import { countCurriculumMismatches } from "./catalogue-validation";

type AccessFilter = "all" | "free" | "premium";

export default function AdminDashboardPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [search, setSearch] = useState("");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("all");

  const freeCourses = courses.filter((course) => course.access === "free").length;
  const premiumCourses = courses.filter((course) => course.access === "premium").length;
  const totalLessons = courses.reduce((total, course) => total + getCourseLessons(course.slug).length, 0);
  const curriculumMismatches = countCurriculumMismatches(courses, getCourseLessons);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return courses.filter((course) => {
      const matchesAccess = accessFilter === "all" || course.access === accessFilter;
      const searchable = [
        course.title.en,
        course.title.si,
        course.slug,
        categoryLabels[course.category].en,
        categoryLabels[course.category].si,
      ].join(" ").toLocaleLowerCase();
      return matchesAccess && (!query || searchable.includes(query));
    });
  }, [accessFilter, search]);

  const sections = [
    { title: si ? "ඇගයීම්" : "Assessments", description: si ? "පාඨමාලා අවසාන ඇගයීම් පරීක්ෂා කරන්න." : "Review course assessment entry points and results flow.", href: "/academy", action: si ? "Academy වෙත" : "Open academy", tag: si ? "ඉගෙනීම" : "LEARNING" },
    { title: si ? "දැනුම්දීම්" : "Notifications", description: si ? "දැනුම්දීම් අත්දැකීම පරීක්ෂා කරන්න." : "Preview the learner notification experience.", href: "/notifications", action: si ? "දැනුම්දීම් බලන්න" : "View notifications", tag: si ? "සන්නිවේදනය" : "COMMUNICATION" },
    { title: si ? "ශිෂ්‍ය අත්දැකීම" : "Student experience", description: si ? "Dashboard සහ ශිෂ්‍ය ප්‍රගති තිරය බලන්න." : "Review the learner dashboard and achievement experience.", href: "/dashboard", action: si ? "Dashboard බලන්න" : "View dashboard", tag: si ? "ශිෂ්‍යයන්" : "STUDENTS" },
    { title: si ? "සැකසුම්" : "Platform settings", description: si ? "දැනුම්දීම් සැකසුම් අත්දැකීම බලන්න." : "Review the current notification preference controls.", href: "/settings", action: si ? "සැකසුම් බලන්න" : "View settings", tag: si ? "පද්ධතිය" : "PLATFORM" },
    { title: si ? "ප්‍රතිචාර" : "Feedback", description: si ? "ප්‍රතිචාර පෝරමයේ දේශීය පෙරදසුන පරීක්ෂා කරන්න." : "Review the local feedback form preview; submissions are not sent to an admin server.", href: "/feedback", action: si ? "පෝරමය බලන්න" : "Open feedback", tag: si ? "ප්‍රතිචාර" : "FEEDBACK" },
    { title: si ? "ජයග්‍රහණ ශාලාව" : "Hall of Achievement", description: si ? "ජයග්‍රහණ සහ Badges පිළිබඳ ශිෂ්‍ය දර්ශනය බලන්න." : "Preview the public-facing achievements experience.", href: "/hall-of-achievement", action: si ? "බලන්න" : "Preview", tag: si ? "ජයග්‍රහණ" : "ACHIEVEMENTS" },
  ];

  return (
    <main className="academy-page admin-page">
      <section className="academy-detail-hero"><div className="academy-container">
        <Link href="/dashboard" className="academy-back">← {si ? "ශිෂ්‍ය Dashboard" : "Student dashboard"}</Link>
        <p className="academy-eyebrow">CODING ACADEMY · {si ? "පරිපාලන පෙරදසුන" : "ADMIN PREVIEW"}</p>
        <h1>{si ? "පරිපාලන Dashboard" : "Admin Dashboard"}</h1>
        <p className="academy-intro">{si ? "Coding Academy පද්ධතියේ ව්‍යුහය සහ දැනට ඇති කළමනාකරණ අංශ පරීක්ෂා කරන්න." : "A read-only workspace to review the platform structure and current management areas."}</p>
      </div></section>

      <section className="academy-container admin-content">
        <article className="academy-detail-panel admin-preview-notice">
          <span className="admin-notice-label">{si ? "සංවර්ධන පෙරදසුන" : "DEVELOPMENT PREVIEW"}</span>
          <h2>{si ? "මෙය තවම ක්‍රියාකාරී Admin පද්ධතියක් නොවේ" : "This is not an operational admin system yet"}</h2>
          <p className="academy-detail-copy">{si ? "මෙම පිටුවේ දත්ත දැනට ඇති පාඨමාලා ගොනුවෙන් පමණක් පෙන්වයි. පරිශීලක පිවිසුම්, භූමිකා මත පදනම් වූ අවසර සහ ආරක්ෂිත Backend එක සකස් කරන තුරු සියලු අංශ කියවීමට පමණක් සීමා වේ." : "This page displays the current local course catalogue only. All areas remain read-only until secure authentication, role-based authorization and backend services are implemented."}</p>
        </article>

        <div className="admin-stat-grid">
          <article className="academy-detail-panel admin-stat"><span>{si ? "මුළු පාඨමාලා" : "TOTAL COURSES"}</span><strong>{courses.length}</strong><small>{si ? "පාඨමාලා දත්ත ගොනුවෙන්" : "From the course catalogue"}</small></article>
          <article className="academy-detail-panel admin-stat"><span>{si ? "නොමිලේ" : "FREE COURSES"}</span><strong>{freeCourses}</strong><small>{si ? "නොමිලේ ප්‍රවේශය" : "Free access"}</small></article>
          <article className="academy-detail-panel admin-stat"><span>{si ? "Premium" : "PREMIUM COURSES"}</span><strong>{premiumCourses}</strong><small>{si ? "Premium ප්‍රවේශය" : "Premium access"}</small></article>
          <article className="academy-detail-panel admin-stat"><span>{si ? "මුළු පාඩම්" : "TOTAL LESSONS"}</span><strong>{totalLessons}</strong><small>{si ? "පාඨමාලා 15 පුරා ඇති පාඩම්" : "Across all 15 courses"}</small></article>
          <article className="academy-detail-panel admin-stat"><span>{si ? "පාඩම් ගුණාත්මකභාවය" : "LESSON QUALITY CHECK"}</span><strong>{curriculumMismatches === 0 ? (si ? "හරි" : "OK") : curriculumMismatches}</strong><small>{si ? "විෂයමාලාව, උදාහරණ සහ දැනුම් පරීක්ෂණ" : "Curriculum, code examples and knowledge checks"}</small></article>
        </div>

        <section className="academy-detail-panel admin-course-library" aria-labelledby="admin-course-library-heading">
          <div className="admin-section-heading"><div><p className="academy-eyebrow">{si ? "පාඨමාලා කළමනාකරණ පෙරදසුන" : "COURSE MANAGEMENT PREVIEW"}</p><h2 id="admin-course-library-heading">{si ? "පාඨමාලා පුස්තකාලය" : "Course library"}</h2></div><span>{si ? "කියවීමට පමණයි" : "READ ONLY"}</span></div>
          <div className="admin-course-tools">
            <label className="admin-search-label">
              <span>{si ? "පාඨමාලා සොයන්න" : "Search courses"}</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={si ? "නම හෝ කාණ්ඩය..." : "Name, slug or category..."} />
            </label>
            <label className="admin-filter-label">
              <span>{si ? "ප්‍රවේශ වර්ගය" : "Access type"}</span>
              <select value={accessFilter} onChange={(event) => setAccessFilter(event.target.value as AccessFilter)}>
                <option value="all">{si ? "සියල්ල" : "All courses"}</option>
                <option value="free">{si ? "නොමිලේ" : "Free"}</option>
                <option value="premium">Premium</option>
              </select>
            </label>
          </div>
          <p className="admin-result-count" role="status" aria-live="polite" aria-atomic="true">{si ? "පෙන්වන පාඨමාලා" : "Courses shown"}: {filteredCourses.length} / {courses.length}</p>
          <div className="admin-course-list" role="region" aria-label={si ? "පෙරහනට ගැළපෙන පාඨමාලා" : "Filtered course results"}>
            {filteredCourses.map((course) => (
              <article className="admin-course-row" key={course.slug}>
                <div className="admin-course-main">
                  <h3>{si ? course.title.si : course.title.en}</h3>
                  <p>{categoryLabels[course.category][si ? "si" : "en"]} · {course.level} · {course.duration}</p>
                  <code>{course.slug}</code>
                </div>
                <div className="admin-course-meta">
                  <span className={course.access === "free" ? "admin-access-free" : "admin-access-premium"}>{course.access === "free" ? (si ? "නොමිලේ" : "FREE") : "PREMIUM"}</span>
                  <strong>{course.lessons} {si ? "පාඩම්" : "lessons"}</strong>
                  <small>{course.access === "premium" ? (si ? "Premium ප්‍රවේශය අවශ්‍යයි" : "Premium access required") : (si ? "සම්පූර්ණ ප්‍රවේශය" : "Full course access")}</small>
                </div>
                <Link href={`/academy/${course.slug}`} className="admin-course-link">{si ? "බලන්න" : "View"} →</Link>
              </article>
            ))}
            {filteredCourses.length === 0 && <p className="admin-no-results">{si ? "ගැළපෙන පාඨමාලා හමු නොවීය." : "No matching courses found."}</p>}
          </div>
        </section>

        <div className="admin-section-heading"><div><p className="academy-eyebrow">{si ? "පද්ධති අංශ" : "PLATFORM AREAS"}</p><h2>{si ? "කළමනාකරණ අවකාශ" : "Management workspace"}</h2></div><span>{si ? "කියවීමට පමණයි" : "READ ONLY"}</span></div>
        <div className="admin-module-grid">{sections.map((section) => <article className="academy-detail-panel admin-module" key={section.title}>
          <span className="admin-module-tag">{section.tag}</span><h3>{section.title}</h3><p className="academy-detail-copy">{section.description}</p><Link href={section.href}>{section.action} →</Link>
        </article>)}</div>

        <div className="admin-section-heading">
          <div>
            <p className="academy-eyebrow">{si ? "දත්ත කළමනාකරණ පෙරදසුන" : "DATA MANAGEMENT PREVIEW"}</p>
            <h2>{si ? "ශිෂ්‍ය සහ ඇගයීම්" : "Students and assessments"}</h2>
          </div>
          <span>{si ? "දත්ත සම්බන්ධ කර නැත" : "NO LIVE DATA"}</span>
        </div>

        <div className="admin-module-grid">
          <article className="academy-detail-panel admin-module">
            <span className="admin-module-tag">{si ? "ශිෂ්‍ය කළමනාකරණය" : "STUDENT MANAGEMENT"}</span>
            <h3>{si ? "ශිෂ්‍ය ගිණුම්" : "Student accounts"}</h3>
            <p className="academy-detail-copy">{si ? "සැබෑ ශිෂ්‍ය ගිණුම් තවම Database එකකට සම්බන්ධ කර නැත." : "Real student accounts are not connected to a database yet."}</p>
            <p className="practice-code-note">{si ? "දැනට පෙන්විය හැකි ශිෂ්‍ය වාර්තා නොමැත. සෙවීම, තත්ත්ව වෙනස් කිරීම සහ ගිණුම් කළමනාකරණය අක්‍රියයි." : "No student records are available to display. Search, status changes and account management are unavailable."}</p>
            <strong>{si ? "දත්ත මූලාශ්‍රය: සම්බන්ධ කර නැත" : "Data source: not connected"}</strong>
          </article>

          <article className="academy-detail-panel admin-module">
            <span className="admin-module-tag">{si ? "ඇගයීම් ප්‍රතිඵල" : "ASSESSMENT RESULTS"}</span>
            <h3>{si ? "ප්‍රතිඵල සමාලෝචනය" : "Results review"}</h3>
            <p className="academy-detail-copy">{si ? "ශිෂ්‍ය ප්‍රතිඵල දැනට Browser එකේ දේශීයව පමණක් පවතී." : "Learner assessment history currently remains in the local browser only."}</p>
            <p className="practice-code-note">{si ? "සැබෑ ප්‍රතිඵල ලැයිස්තුවක් හෝ Admin කියවීමේ API එකක් නොමැත. Answer Keys සහ ශිෂ්‍ය පිළිතුරු මෙහි පෙන්වන්නේ නැත." : "There is no live results list or admin read API. Answer keys and learner answer submissions are not displayed here."}</p>
            <strong>{si ? "දත්ත මූලාශ්‍රය: දේශීය Browser ගබඩාව" : "Data source: browser-local storage"}</strong>
          </article>

          <article className="academy-detail-panel admin-module">
            <span className="admin-module-tag">{si ? "ප්‍රතිචාර Inbox" : "FEEDBACK INBOX"}</span>
            <h3>{si ? "ශිෂ්‍ය ප්‍රතිචාර" : "Learner feedback"}</h3>
            <p className="academy-detail-copy">{si ? "ප්‍රතිචාර පෝරමය තවම Admin Server Inbox එකකට යවන්නේ නැත." : "The feedback form does not send submissions to an admin server inbox yet."}</p>
            <p className="practice-code-note">{si ? "ප්‍රතිචාර පරීක්ෂා කිරීම හෝ තත්ත්වය වෙනස් කිරීම තවම ලබාගත නොහැක." : "Reviewing feedback or changing its status is not available yet."}</p>
            <strong>{si ? "දත්ත මූලාශ්‍රය: Server Inbox නැත" : "Data source: no server inbox"}</strong>
          </article>
        </div>

        <article className="academy-detail-panel admin-roadmap">
          <p className="academy-eyebrow">{si ? "ඊළඟ සංවර්ධන අදියර" : "UPCOMING DEVELOPMENT"}</p>
          <h2>{si ? "සැබෑ Admin පහසුකම් සඳහා අවශ්‍ය පදනම" : "Foundation required for live admin tools"}</h2>
          <ul>
            <li>{si ? "ආරක්ෂිත Admin Authentication" : "Secure administrator authentication"}</li>
            <li>{si ? "Role-based access control සහ Server-side authorization" : "Role-based access control and server-side authorization"}</li>
            <li>{si ? "Database මත පදනම් වූ ශිෂ්‍ය සහ පාඨමාලා දත්ත" : "Database-backed student and course records"}</li>
            <li>{si ? "Audit logs සහ ආරක්ෂිත කළමනාකරණ ක්‍රියාකාරකම්" : "Audit logs and protected management actions"}</li>
          </ul>
          <h3>{si ? "තවම ක්‍රියාත්මක කර නොමැති Admin මෙවලම්" : "Admin tools not implemented yet"}</h3>
          <p className="practice-code-note">{si ? "පහත පහසුකම් දැනට ක්‍රියාත්මක නොවේ. මේවාට අදාළ දත්ත හෝ ක්‍රියාකාරකම් මෙහි අනුමාන කර පෙන්වන්නේ නැහැ." : "The following tools are not operational. This preview does not invent student records or management actions."}</p>
          <ul>
            <li>{si ? "ශිෂ්‍ය ගිණුම් සෙවීම සහ කළමනාකරණය — තවම නැහැ" : "Student account search and management — not available"}</li>
            <li>{si ? "ලැබුණු ප්‍රතිචාර පරීක්ෂා කිරීම — Server Inbox එකක් නැහැ" : "Feedback review — no server inbox"}</li>
            <li>{si ? "ඇගයීම් ප්‍රතිඵල පරිපාලනය — තවම නැහැ" : "Assessment result administration — not available"}</li>
            <li>{si ? "Badges පරිපාලනය — තවම නැහැ" : "Badge administration — not available"}</li>
            <li>{si ? "Audit Log පරීක්ෂා කිරීම — දත්ත වගුව පමණයි, viewer එකක් නැහැ" : "Audit log viewer — schema table only, no viewer"}</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
