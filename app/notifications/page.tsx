"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "@/app/academy/course-data";
import { getCourseLessons } from "@/app/academy/lesson-data";
import { getAssessmentResultHref, readAssessmentAttempts } from "@/app/academy/assessment-storage";
import { readLearningProgress } from "@/app/academy/progress-storage";
import { getEarnedBadgeIds } from "@/app/academy/achievement-rules";
import { mergeReadNotificationIds, readKnownNotificationIds } from "./notification-storage";

type Assessment = {
  courseSlug: string;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
  attemptId: string;
};
type Notice = {
  id: string;
  title: string;
  detail: string;
  date?: string;
  href: string;
  category: "courseUpdates" | "achievements";
};

const READ_KEY = "clp-notification-read-v1";

export default function NotificationsPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [notices, setNotices] = useState<Notice[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const progressRaw = window.localStorage.getItem("clp-learning-progress-v1");
      // Use the same validated progress reader as Dashboard and Profile.
      // A damaged progress record must not hide other notifications.
      const progress = readLearningProgress(progressRaw);
      const historyRaw = window.localStorage.getItem("clp-assessment-history-v1");
      const attemptsRaw = window.localStorage.getItem("clp-assessment-attempts-v1");
      let attempts: Assessment[] = [];
      try {
        attempts = readAssessmentAttempts(attemptsRaw, historyRaw) as Assessment[];
      } catch {
        // Keep progress and achievement notices available if assessment data is invalid.
      }
      const savedRead = window.localStorage.getItem(READ_KEY);
      const preferencesRaw = window.localStorage.getItem("clp-notification-preferences-v1");
      let preferences: Record<string, boolean> = {};
      try {
        const parsedPreferences: unknown = preferencesRaw ? JSON.parse(preferencesRaw) : {};
        if (parsedPreferences && typeof parsedPreferences === "object" && !Array.isArray(parsedPreferences)) {
          preferences = Object.fromEntries(
            Object.entries(parsedPreferences as Record<string, unknown>)
              .filter(([key, value]) => (key === "courseUpdates" || key === "achievements") && typeof value === "boolean")
          ) as Record<string, boolean>;
        }
      } catch {
        // Invalid preferences fall back to showing all notification categories.
      }
      const completed = courses.filter((course) => course.access === "free").reduce((sum, course) => {
        const validIds = new Set(getCourseLessons(course.slug).map((lesson) => lesson.id));
        return sum + new Set((progress[course.slug] ?? []).filter((id) => validIds.has(id))).size;
      }, 0);
      const totalFreeLessons = courses.filter((course) => course.access === "free").reduce(
        (sum, course) => sum + getCourseLessons(course.slug).length,
        0
      );
      const earnedBadgeIds = new Set(getEarnedBadgeIds(completed, totalFreeLessons, attempts.length));

      const next: Notice[] = [];
      if (completed > 0) {
        next.push({
          id: "learning-progress",
          title: si ? "ඔබේ ඉගෙනීම ඉදිරියට යනවා" : "Your learning is moving forward",
          detail: si ? "ඔබ පාඩම් " + completed + "ක් සම්පූර්ණ කර තිබෙනවා." : "You have completed " + completed + " lesson" + (completed === 1 ? "" : "s") + ".",
          href: "/dashboard",
          category: "courseUpdates",
        });
      }

      attempts.forEach((item) => {
        const course = courses.find((entry) => entry.slug === item.courseSlug);
        next.push({
          id: "assessment-" + item.attemptId,
          title: si ? "අවසන් ඇගයීම සම්පූර්ණයි" : "Final assessment completed",
          detail: (course?.title[language] ?? item.courseSlug) + " · " + item.score + "/" + item.total + " (" + item.percent + "%)",
          date: item.completedAt,
          href: getAssessmentResultHref(item.courseSlug, item.attemptId),
          category: "courseUpdates",
        });
      });

      const earned = [
        { id: "badge-first-lesson", badgeId: "first-steps", title: si ? "පළමු පියවර Badge එක ලබාගත්තා" : "You earned the First Steps badge", detail: si ? "ඔබේ පළමු පාඩම සම්පූර්ණ කිරීම වෙනුවෙන්." : "For completing your first lesson." },
        { id: "badge-five-lessons", badgeId: "learning-progress", title: si ? "ඉගෙනුම් ප්‍රගති Badge එක ලබාගත්තා" : "You earned the Learning Progress badge", detail: si ? "පාඩම් පහක් සම්පූර්ණ කිරීම වෙනුවෙන්." : "For completing five lessons." },
        { id: "badge-first-assessment", badgeId: "first-assessment", title: si ? "පළමු ඇගයීම Badge එක ලබාගත්තා" : "You earned the First Assessment badge", detail: si ? "අවසන් ඇගයීමක් සම්පූර්ණ කිරීම වෙනුවෙන්." : "For completing a final assessment." },
        { id: "badge-fundamentals-complete", badgeId: "fundamentals-complete", title: si ? "Fundamentals පාඨමාලාව සම්පූර්ණ කළා" : "You completed the Fundamentals course", detail: si ? "නොමිලේ පාඨමාලාවේ සියලු පාඩම් සම්පූර්ණ කිරීම වෙනුවෙන්." : "For completing every lesson in the free Fundamentals course." },
      ];
      earned.filter((item) => earnedBadgeIds.has(item.badgeId as ReturnType<typeof getEarnedBadgeIds>[number])).forEach((item) => next.push({
        id: item.id,
        title: item.title,
        detail: item.detail,
        href: "/dashboard",
        category: "achievements",
      }));

      const validNoticeIds = next.map((notice) => notice.id);
      const visibleNotices = next.filter((notice) => preferences[notice.category] !== false);
      setNotices(visibleNotices);
      setReadIds(readKnownNotificationIds(savedRead, validNoticeIds));
    } catch {
      setNotices([]);
      setReadIds([]);
    }
    setLoaded(true);
  }, [si, language]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const unreadCount = useMemo(() => notices.filter((notice) => !readIds.includes(notice.id)).length, [notices, readIds]);

  function markRead(id: string) {
    const next = readIds.includes(id) ? readIds : [...readIds, id];
    try {
      window.localStorage.setItem(READ_KEY, JSON.stringify(next));
      setReadIds(next);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  function markAllRead() {
    const allIds = mergeReadNotificationIds(readIds, notices.map((notice) => notice.id));
    try {
      window.localStorage.setItem(READ_KEY, JSON.stringify(allIds));
      setReadIds(allIds);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <main className="academy-page">
      <section className="academy-detail-hero"><div className="academy-container">
        <Link href="/dashboard" className="academy-back">← {si ? "Dashboard වෙත" : "Back to dashboard"}</Link>
        <p className="academy-eyebrow">{si ? "ඔබේ යාවත්කාලීන" : "YOUR UPDATES"}</p>
        <h1>{si ? "දැනුම්දීම්" : "Notifications"}</h1>
        <p className="academy-intro">{si ? "ඔබේ පාඩම් ප්‍රගතිය, ඇගයීම් සහ ජයග්‍රහණ පිළිබඳ යාවත්කාලීන මෙතැනින් බලන්න." : "Keep track of your lesson progress, assessment results and achievements."}</p>
      </div></section>
      <section className="academy-container notification-section" aria-busy={!loaded}>
        {storageError && <p className="practice-code-note" role="alert">{si ? "කියවූ තත්ත්වය Browser එකේ සුරැකීමට නොහැකි වුණා. Storage සැකසුම් පරීක්ෂා කර නැවත උත්සාහ කරන්න." : "Read status could not be saved in this browser. Check browser storage settings and try again."}</p>}
        <div className="notification-heading">
          <div><p className="academy-eyebrow">{si ? "දැනුම්දීම් මධ්‍යස්ථානය" : "NOTIFICATION CENTRE"}</p><h2>{loaded ? (si ? "නොකියවූ " + unreadCount : unreadCount + " unread") : "—"}</h2></div>
          <button type="button" className="academy-primary-button notification-mark-all" onClick={markAllRead} disabled={!loaded || unreadCount === 0}>{si ? "සියල්ල කියවූ ලෙස සලකුණු කරන්න" : "Mark all as read"}</button>
        </div>
        {!loaded ? <article className="academy-detail-panel"><p role="status" aria-live="polite">{si ? "දැනුම්දීම් ලබාගනිමින්..." : "Loading notifications..."}</p></article> :
          notices.length === 0 ? <article className="academy-detail-panel notification-empty"><h2>{si ? "දැනුම්දීම් තවම නැහැ" : "You’re all caught up"}</h2><p className="academy-detail-copy">{si ? "පාඩමක් සම්පූර්ණ කළාම හෝ ඇගයීමක් කළාම මෙතැන යාවත්කාලීන පෙන්වයි." : "Updates will appear here as you complete lessons and assessments."}</p><Link className="academy-primary-button" href="/academy">{si ? "පාඨමාලා බලන්න" : "Explore courses"} →</Link></article> :
          <div className="notification-list">{notices.map((notice) => {
            const isRead = readIds.includes(notice.id);
            return <article className={"academy-detail-panel notification-item" + (isRead ? " is-read" : " is-unread")} key={notice.id} aria-labelledby={"notification-title-" + notice.id}>
              <div className="notification-item-top"><span className="notification-dot" role="img" aria-label={isRead ? (si ? "කියවා ඇත" : "Read") : (si ? "නොකියවූ" : "Unread")} />{!isRead && <span className="notification-new">{si ? "අලුත්" : "NEW"}</span>}</div>
              <h2 id={"notification-title-" + notice.id}>{notice.title}</h2><p className="academy-detail-copy">{notice.detail}</p>
              {notice.date && <p className="notification-date"><time dateTime={notice.date}>{new Date(notice.date).toLocaleString(si ? "si-LK" : "en-US")}</time></p>}
              <div className="notification-actions"><Link href={notice.href} onClick={() => markRead(notice.id)}>{si ? "විස්තර බලන්න" : "View details"} →</Link>{!isRead && <button type="button" onClick={() => markRead(notice.id)}>{si ? "කියවූ ලෙස සලකුණු කරන්න" : "Mark as read"}</button>}</div>
            </article>;
          })}</div>}
        <p className="practice-code-note">{si ? "මෙම දැනුම්දීම් දැනට මෙම Browser එකේ සුරැකි ඉගෙනුම් දත්ත මත පදනම් වේ. Server හෝ Push Notifications තවම සම්බන්ධ කර නැහැ." : "These updates are generated from learning data saved in this browser. Server and push notifications are not connected yet."}</p>
      </section>
    </main>
  );
}
