"use client";

import Link from "next/link";
import { courses } from "@/app/academy/course-data";
import { useLanguage } from "@/app/components/language-provider";

export default function AdminDashboardPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const freeCourses = courses.filter((course) => course.access === "free").length;
  const premiumCourses = courses.filter((course) => course.access === "premium").length;

  const sections = [
    { title: si ? "පාඨමාලා පුස්තකාලය" : "Course library", description: si ? "පාඨමාලා සහ ඒවායේ අන්තර්ගතය පරීක්ෂා කරන්න." : "Review the published course catalogue and learning paths.", href: "/academy", action: si ? "පාඨමාලා බලන්න" : "View courses", tag: si ? "අන්තර්ගතය" : "CONTENT" },
    { title: si ? "ඇගයීම්" : "Assessments", description: si ? "පාඨමාලා අවසාන ඇගයීම් පරීක්ෂා කරන්න." : "Review course assessment entry points and results flow.", href: "/academy", action: si ? "Academy වෙත" : "Open academy", tag: si ? "ඉගෙනීම" : "LEARNING" },
    { title: si ? "දැනුම්දීම්" : "Notifications", description: si ? "දැනුම්දීම් අත්දැකීම පරීක්ෂා කරන්න." : "Preview the learner notification experience.", href: "/notifications", action: si ? "දැනුම්දීම් බලන්න" : "View notifications", tag: si ? "සන්නිවේදනය" : "COMMUNICATION" },
    { title: si ? "ශිෂ්‍ය අත්දැකීම" : "Student experience", description: si ? "Dashboard සහ ශිෂ්‍ය ප්‍රගති තිරය බලන්න." : "Review the learner dashboard and achievement experience.", href: "/dashboard", action: si ? "Dashboard බලන්න" : "View dashboard", tag: si ? "ශිෂ්‍යයන්" : "STUDENTS" },
    { title: si ? "සැකසුම්" : "Platform settings", description: si ? "දැනුම්දීම් සැකසුම් අත්දැකීම බලන්න." : "Review the current notification preference controls.", href: "/settings", action: si ? "සැකසුම් බලන්න" : "View settings", tag: si ? "පද්ධතිය" : "PLATFORM" },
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
          <p className="academy-detail-copy">{si ? "පරිශීලක පිවිසුම්, භූමිකා මත පදනම් වූ අවසර සහ ආරක්ෂිත Backend එක සකස් කරන තුරු මෙම පිටුව කියවීමට පමණක් සීමා වේ. සැබෑ ශිෂ්‍ය දත්ත හෝ පරිපාලන වෙනස්කම් මෙහි නොමැත." : "This page is read-only until secure authentication, role-based authorization and backend services are implemented. It does not expose real student records or privileged controls."}</p>
        </article>

        <div className="admin-stat-grid">
          <article className="academy-detail-panel admin-stat"><span>{si ? "මුළු පාඨමාලා" : "TOTAL COURSES"}</span><strong>{courses.length}</strong><small>{si ? "පාඨමාලා දත්ත ගොනුවෙන්" : "From the course catalogue"}</small></article>
          <article className="academy-detail-panel admin-stat"><span>{si ? "නොමිලේ" : "FREE COURSES"}</span><strong>{freeCourses}</strong><small>{si ? "නොමිලේ ප්‍රවේශය" : "Free access"}</small></article>
          <article className="academy-detail-panel admin-stat"><span>{si ? "Premium" : "PREMIUM COURSES"}</span><strong>{premiumCourses}</strong><small>{si ? "Premium ප්‍රවේශය" : "Premium access"}</small></article>
          <article className="academy-detail-panel admin-stat"><span>{si ? "ශිෂ්‍ය වාර්තා" : "STUDENT RECORDS"}</span><strong>—</strong><small>{si ? "Backend සම්බන්ධ වූ පසු" : "Available after backend setup"}</small></article>
        </div>

        <div className="admin-section-heading"><div><p className="academy-eyebrow">{si ? "පද්ධති අංශ" : "PLATFORM AREAS"}</p><h2>{si ? "කළමනාකරණ අවකාශ" : "Management workspace"}</h2></div><span>{si ? "කියවීමට පමණයි" : "READ ONLY"}</span></div>
        <div className="admin-module-grid">{sections.map((section) => <article className="academy-detail-panel admin-module" key={section.title}>
          <span className="admin-module-tag">{section.tag}</span><h3>{section.title}</h3><p className="academy-detail-copy">{section.description}</p><Link href={section.href}>{section.action} →</Link>
        </article>)}</div>

        <article className="academy-detail-panel admin-roadmap">
          <p className="academy-eyebrow">{si ? "ඊළඟ සංවර්ධන අදියර" : "UPCOMING DEVELOPMENT"}</p>
          <h2>{si ? "සැබෑ Admin පහසුකම් සඳහා අවශ්‍ය පදනම" : "Foundation required for live admin tools"}</h2>
          <ul>
            <li>{si ? "ආරක්ෂිත Admin Authentication" : "Secure administrator authentication"}</li>
            <li>{si ? "Role-based access control සහ Server-side authorization" : "Role-based access control and server-side authorization"}</li>
            <li>{si ? "Database මත පදනම් වූ ශිෂ්‍ය සහ පාඨමාලා දත්ත" : "Database-backed student and course records"}</li>
            <li>{si ? "Audit logs සහ ආරක්ෂිත කළමනාකරණ ක්‍රියාකාරකම්" : "Audit logs and protected management actions"}</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
