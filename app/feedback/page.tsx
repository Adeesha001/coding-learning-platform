"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";

type FeedbackEntry = {
  id: string;
  category: string;
  message: string;
  createdAt: string;
};

const STORAGE_KEY = "clp-feedback-v1";

export default function FeedbackPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [category, setCategory] = useState("suggestion");
  const [message, setMessage] = useState("");
  const [entries, setEntries] = useState<FeedbackEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [storageError, setStorageError] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        setEntries(parsed.filter((item): item is FeedbackEntry =>
          Boolean(item) && typeof item === "object" &&
          typeof item.id === "string" &&
          typeof item.category === "string" &&
          typeof item.message === "string" &&
          typeof item.createdAt === "string"
        ));
      }
    } catch {
      setStorageError(true);
    }
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || trimmed.length > 1200) return;
    const entry: FeedbackEntry = {
      id: Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9),
      category,
      message: trimmed,
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...entries];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setEntries(next);
      setMessage("");
      setSaved(true);
      setStorageError(false);
    } catch {
      setStorageError(true);
      setSaved(false);
    }
  }

  const categoryLabel = (value: string) => ({
    suggestion: si ? "යෝජනාවක්" : "Suggestion",
    issue: si ? "දෝෂයක් වාර්තා කිරීම" : "Report an issue",
    content: si ? "පාඩම් අන්තර්ගතය" : "Lesson content",
    other: si ? "වෙනත්" : "Other",
  }[value] ?? value);

  return (
    <main className="academy-page">
      <section className="academy-detail-hero"><div className="academy-container">
        <Link href="/dashboard" className="academy-back">← {si ? "Dashboard වෙත" : "Back to dashboard"}</Link>
        <p className="academy-eyebrow">CODING ACADEMY · FEEDBACK</p>
        <h1>{si ? "ඔබේ අදහස් අපට කියන්න" : "Share your feedback"}</h1>
        <p className="academy-intro">{si ? "පාඨමාලා සහ වෙබ් අඩවිය තවදුරටත් වැඩිදියුණු කිරීමට ඔබේ අදහස් භාවිත කරමු." : "Help us improve the lessons and the learning experience."}</p>
      </div></section>
      <section className="academy-container feedback-layout">
        <article className="academy-detail-panel">
          <p className="academy-eyebrow">{si ? "ප්‍රතිචාර පෝරමය" : "FEEDBACK FORM"}</p>
          <h2>{si ? "ඔබට දැනුම් දීමට අවශ්‍ය දේ" : "What would you like us to know?"}</h2>
          <form className="feedback-form" onSubmit={submitFeedback}>
            <label>
              <span>{si ? "ප්‍රතිචාර වර්ගය" : "Feedback type"}</span>
              <select value={category} onChange={(event) => { setCategory(event.target.value); setSaved(false); }}>
                <option value="suggestion">{categoryLabel("suggestion")}</option>
                <option value="issue">{categoryLabel("issue")}</option>
                <option value="content">{categoryLabel("content")}</option>
                <option value="other">{categoryLabel("other")}</option>
              </select>
            </label>
            <label>
              <span>{si ? "ඔබේ අදහස" : "Your feedback"}</span>
              <textarea value={message} onChange={(event) => { setMessage(event.target.value); setSaved(false); }} rows={6} maxLength={1200} required placeholder={si ? "ඔබේ අදහස මෙහි ලියන්න..." : "Write your suggestion or describe the issue..."} />
            </label>
            <p className="feedback-character-count">{message.length}/1200</p>
            <button className="academy-primary-button" type="submit" disabled={!loaded || !message.trim() || message.trim().length > 1200}>{si ? "ප්‍රතිචාරය සුරකින්න" : "Save feedback"}</button>
          </form>
          {saved && <p className="feedback-status" role="status">{si ? "ඔබේ ප්‍රතිචාරය මෙම Browser එකේ සුරැකුණා." : "Your feedback has been saved in this browser."}</p>}
          {storageError && <p className="practice-code-note" role="alert">{si ? "Browser Storage භාවිත කළ නොහැකි නිසා ප්‍රතිචාරය සුරැකීමට නොහැකි වුණා." : "Feedback could not be saved because browser storage is unavailable."}</p>}
          <p className="practice-code-note">{si ? "සටහන: මෙය දැනට දේශීය පෙරදසුනකි. ප්‍රතිචාර Server එකකට හෝ Admin කෙනෙකුට යැවීම තවම සම්බන්ධ කර නැහැ. මුරපද හෝ පෞද්ගලික තොරතුරු ඇතුළත් නොකරන්න." : "Note: This is a local preview. Feedback is not sent to a server or administrator yet. Do not include passwords or sensitive personal information."}</p>
        </article>
        <article className="academy-detail-panel feedback-history">
          <p className="academy-eyebrow">{si ? "ඔබේ ප්‍රතිචාර" : "YOUR FEEDBACK"}</p>
          <h2>{si ? "මෙම Browser එකේ සුරැකි දේ" : "Saved on this browser"}</h2>
          {!loaded ? <p className="academy-detail-copy">{si ? "ලබාගනිමින්..." : "Loading..."}</p> : entries.length === 0 ? <p className="academy-detail-copy">{si ? "තවම ප්‍රතිචාර සුරැකී නැහැ." : "You have not saved any feedback yet."}</p> : <div className="feedback-entry-list">{entries.map((entry) => <article className="feedback-entry" key={entry.id}><strong>{categoryLabel(entry.category)}</strong><p>{entry.message}</p><small>{new Date(entry.createdAt).toLocaleString(si ? "si-LK" : "en-US")}</small></article>)}</div>}
        </article>
      </section>
    </main>
  );
}
