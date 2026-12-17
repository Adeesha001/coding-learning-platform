"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";

const categories = ["courseUpdates", "goalReminders", "streaks", "achievements", "challenges", "system"];
const labels = {
  en: ["Course updates", "Goal reminders", "Learning streaks", "Achievements", "Challenges", "System and security"],
  si: ["පාඨමාලා යාවත්කාලීන", "ඉලක්ක මතක් කිරීම්", "අඛණ්ඩ ඉගෙනුම් දින", "ජයග්‍රහණ", "අභියෝග", "පද්ධති සහ ආරක්ෂාව"],
};

export default function SettingsPage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("clp-notification-preferences-v1");
      const parsed: unknown = saved ? JSON.parse(saved) : null;
      const source = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {};
            // eslint-disable-next-line react-hooks/set-state-in-effect
      setEnabled(Object.fromEntries(categories.map(key => [key, typeof source[key] === "boolean" ? source[key] : true])));
    } catch {
      // Keep defaults when saved preferences are invalid or unavailable.
            // eslint-disable-next-line react-hooks/set-state-in-effect
      setStorageError(true);
            // eslint-disable-next-line react-hooks/set-state-in-effect
      setEnabled(Object.fromEntries(categories.map(key => [key, true])));
    }
        // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoaded(true);
  }, []);

  function toggle(key: string, value: boolean) {
    const next = { ...enabled, [key]: value };
    try {
      window.localStorage.setItem("clp-notification-preferences-v1", JSON.stringify(next));
      setEnabled(next);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <main className="academy-page">
      <section className="academy-detail-hero"><div className="academy-container"><Link href="/dashboard" className="academy-back">← {si ? "Dashboard වෙත" : "Back to dashboard"}</Link><p className="academy-eyebrow">PREFERENCES</p><h1>{si ? "සැකසුම්" : "Settings"}</h1><p className="academy-intro">{si ? "ඔබට ලැබිය යුතු දැනුම්දීම් වර්ග තෝරන්න." : "Choose which notification categories you want enabled."}</p></div></section>
      <section className="academy-container"><article className="academy-detail-panel settings-panel"><p className="academy-eyebrow">{si ? "දැනුම්දීම්" : "NOTIFICATIONS"}</p><h2>{si ? "දැනුම්දීම් පාලනය" : "Notification preferences"}</h2>
        {categories.map((key, index) => <label className="settings-row" key={key}><span>{labels[language][index]}</span><input type="checkbox" checked={Boolean(enabled[key])} disabled={!loaded} onChange={event => toggle(key, event.target.checked)} /></label>)}
        {storageError && <p role="alert" className="practice-code-note">{si ? "සැකසුම් Browser එකේ සුරැකීමට නොහැකි වුණා. Storage ඉඩ සහ සැකසුම් පරීක්ෂා කරන්න." : "Settings could not be saved in this browser. Check browser storage availability and settings."}</p>}
        <p className="practice-code-note">{si ? "මෙම සැකසුම් දැනට මෙම Browser එකේ පමණක් සුරැකේ. Push හෝ Email දැනුම්දීම් සේවාව තවම සම්බන්ධ කර නැහැ." : "These preferences are currently stored in this browser only. Push and email delivery are not connected yet."}</p>
      </article></section>
    </main>
  );
}
