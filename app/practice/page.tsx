"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/app/components/language-provider";
import { parsePracticeDrafts, parsePracticeProgress, serializePracticeDrafts, serializePracticeProgress, PRACTICE_DRAFT_MAX_LENGTH } from "./draft-storage";
import { validatePracticeCode } from "./challenge-validation";

const practiceProgressKey = "clp-practice-completed-v1";
const practiceDraftsKey = "clp-practice-drafts-v1";

const challenges = [
  {
    id: "profile",
    file: "html" as const,
    title: { en: "Build a profile snippet", si: "Profile කොටසක් සාදන්න" },
    description: { en: "Create a main heading, a paragraph introducing yourself, and a link to a website.", si: "ප්‍රධාන ශීර්ෂයක්, ඔබව හඳුන්වාදෙන ඡේදයක් සහ වෙබ් අඩවියකට සබැඳියක් සාදන්න." },
    starter: "<!-- Add your profile below -->\n",
    hint: { en: "Use an h1 element, a p element, and an a element with an href attribute.", si: "h1 Element එකක්, p Element එකක් සහ href Attribute එකක් සහිත a Element එකක් භාවිත කරන්න." },
    checks: [/<h1\b[^>]*>/i, /<p\b[^>]*>/i, /<a\b(?=[^>]*\bhref\s*=\s*["'][^"']+["'])[^>]*>/i],
    success: { en: "Great work! Your code contains the required HTML elements.", si: "නියමයි! අවශ්‍ය HTML Elements ඔබේ කේතයේ තිබෙනවා." },
    retry: { en: "Some required elements are missing. Read the hint and try again.", si: "අවශ්‍ය Elements කිහිපයක් අඩුයි. Hint එක කියවා නැවත උත්සාහ කරන්න." },
  },
  {
    id: "list",
    file: "html" as const,
    title: { en: "Create a learning list", si: "ඉගෙනුම් ලැයිස්තුවක් සාදන්න" },
    description: { en: "Create a heading and an unordered list with at least one list item.", si: "ශීර්ෂයක් සහ අවම වශයෙන් එක් අයිතමයක් සහිත unordered list එකක් සාදන්න." },
    starter: "<!-- Create your list -->\n",
    hint: { en: "Use h2, ul, and li elements.", si: "h2, ul සහ li Elements භාවිත කරන්න." },
    checks: [/<h2\b[^>]*>/i, /<ul\b[^>]*>/i, /<li\b[^>]*>/i],
    success: { en: "Nice! Your heading and list elements are present.", si: "හොඳයි! ඔබේ Heading සහ List Elements තිබෙනවා." },
    retry: { en: "Check that your code includes h2, ul, and li elements.", si: "ඔබේ කේතයේ h2, ul සහ li Elements තිබේදැයි බලන්න." },
  },
  {
    id: "image",
    file: "html" as const,
    title: { en: "Add an accessible image", si: "පින්තූරයක් එක් කරන්න" },
    description: { en: "Add an image element with a source and alternative text.", si: "Source එකක් සහ විකල්ප පෙළක් සහිත image Element එකක් එක් කරන්න." },
    starter: "<!-- Add an image -->\n",
    hint: { en: "Use an img element with src and alt attributes.", si: "src සහ alt Attributes සහිත img Element එකක් භාවිත කරන්න." },
    checks: [/<img\b(?=[^>]*\bsrc\s*=\s*["'][^"']+["'])(?=[^>]*\balt\s*=\s*["'][^"']*["'])[^>]*>/i],
    success: { en: "Well done! Your image includes source and alternative text attributes.", si: "හොඳයි! ඔබේ Image එකේ Source සහ Alternative Text Attributes තිබෙනවා." },
    retry: { en: "The img element needs both src and alt attributes.", si: "img Element එකට src සහ alt Attributes දෙකම අවශ්‍යයි." },
  },
  {
    id: "style",
    file: "css" as const,
    title: { en: "Style a content card", si: "Content Card එකක් හැඩගන්වන්න" },
    description: { en: "Add a background, spacing and rounded corners to a content card.", si: "Content Card එකකට Background, ඉඩකඩ සහ වටකුරු කොන් එක් කරන්න." },
    starter: ".card {\n  /* Add your styles */\n}\n",
    hint: { en: "Try background-color or background-image, plus padding and border-radius declarations.", si: "background-color හෝ background-image, padding සහ border-radius නියමයන් භාවිත කරන්න." },
    checks: [/\.card\s*\{[^}]*\b(?:background(?:-color)?|background-image)\s*:/i, /\.card\s*\{[^}]*\bpadding\s*:/i, /\.card\s*\{[^}]*\bborder-radius\s*:/i],
    success: { en: "Great! Your CSS includes the requested visual properties.", si: "නියමයි! අවශ්‍ය CSS සැකසුම් ඔබ එක් කර තිබෙනවා." },
    retry: { en: "Add a background, padding and border-radius to the card rule.", si: "Card Rule එකට Background, Padding සහ Border Radius එක් කරන්න." },
  },
  {
    id: "script",
    file: "js" as const,
    title: { en: "Write a small function", si: "කුඩා Function එකක් ලියන්න" },
    description: { en: "Write a function that receives a name and returns a greeting message.", si: "නමක් ලබාගෙන සුබපැතුම් පණිවිඩයක් ආපසු ලබාදෙන Function එකක් ලියන්න." },
    starter: "// Write your function below\n",
    hint: { en: "Use the function keyword, a parameter and return.", si: "function Keyword එකක්, Parameter එකක් සහ return භාවිත කරන්න." },
    checks: [/\bfunction\s+[A-Za-z_$][\w$]*\s*\(\s*[A-Za-z_$][\w$]*\s*\)/, /\breturn\s+[^;\n]+/i],
    success: { en: "Nice! The expected function structure is present. This is a text check, not code execution.", si: "හොඳයි! අවශ්‍ය Function ව්‍යුහය තිබෙනවා. මෙය පෙළ පරීක්ෂාවක් පමණයි; Code Execution එකක් නොවේ." },
    retry: { en: "Check that your function has a parameter and a return statement.", si: "Function එකේ Parameter එකක් සහ return Statement එකක් තිබේදැයි බලන්න." },
  },
  {
    id: "condition",
    file: "js" as const,
    title: { en: "Create a simple condition", si: "සරල කොන්දේසියක් ලියන්න" },
    description: { en: "Write an if statement that checks whether a score is at least 50.", si: "ලකුණු 50 හෝ ඊට වැඩිදැයි පරීක්ෂා කරන if Statement එකක් ලියන්න." },
    starter: "const score = 65;\n// Write your if statement\n",
    hint: { en: "Use if (score >= 50) and include a block with braces.", si: "if (score >= 50) සහ Curly Braces සහිත Block එකක් භාවිත කරන්න." },
    checks: [/\bif\s*\(\s*score\s*>=\s*50\s*\)\s*\{/i],
    success: { en: "Good! Your code contains the expected condition structure; it has not been executed.", si: "හොඳයි! අවශ්‍ය Condition ව්‍යුහය තිබෙනවා. කේතය ක්‍රියාත්මක කර නැහැ." },
    retry: { en: "Check the condition, comparison operator and code block.", si: "Condition එක, Comparison Operator එක සහ Code Block එක පරීක්ෂා කරන්න." },
  },
  {
    id: "responsive",
    file: "css" as const,
    title: { en: "Add a responsive layout rule", si: "Responsive Layout Rule එකක් එක් කරන්න" },
    description: { en: "Use a media query to change a card layout on narrow screens.", si: "කුඩා Screen වල Card Layout එක වෙනස් කිරීමට Media Query එකක් භාවිත කරන්න." },
    starter: ".cards { display: grid; }\n/* Add a media query */\n",
    hint: { en: "Use @media and a max-width condition, then update the .cards rule.", si: "@media සහ max-width Condition එකක් භාවිත කර .cards Rule එක වෙනස් කරන්න." },
    checks: [/@media\s*\([^)]*max-width\s*:[^)]*\)\s*\{[\s\S]*?\.cards\s*\{/i],
    success: { en: "Great! Your stylesheet contains a responsive media query rule.", si: "නියමයි! ඔබේ Stylesheet එකේ Responsive Media Query එකක් තිබෙනවා." },
    retry: { en: "Add a media query with max-width and a .cards rule inside it.", si: "max-width සහ එහි .cards Rule එකක් සහිත Media Query එකක් එක් කරන්න." },
  },
];

export default function PracticePage() {
  const { language } = useLanguage();
  const si = language === "si";
  const [selectedId, setSelectedId] = useState(challenges[0].id);
  const [files, setFiles] = useState({ html: challenges[0].starter, css: "body { font-family: Arial, sans-serif; }", js: "// JavaScript practice area\n" });
  const [activeFile, setActiveFile] = useState<"html" | "css" | "js">("html");
  const [challengeDrafts, setChallengeDrafts] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<"success" | "error" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(practiceDraftsKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChallengeDrafts(parsePracticeDrafts(stored, challenges.map((challenge) => challenge.id)));
    } catch {
      // Ignore malformed or unavailable draft storage.
    }
  }, []);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(practiceProgressKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedIds(parsePracticeProgress(stored, challenges.map((challenge) => challenge.id)));
    } catch {
      // Keep the empty in-memory progress when browser storage is unavailable.
    }
  }, []);
  const selected = useMemo(() => challenges.find((item) => item.id === selectedId) ?? challenges[0], [selectedId]);
  const code = activeFile === selected.file ? (challengeDrafts[selected.id] ?? selected.starter) : files[activeFile];

  function chooseChallenge(id: string) {
    const next = challenges.find((item) => item.id === id) ?? challenges[0];
    setSelectedId(id);
    setActiveFile(next.file);
    setFeedback(null);
    setShowHint(false);
    setShowPreview(true);
  }

  const previewHtml = selected.file === "html" ? code : files.html;
  const previewCss = selected.file === "css" ? code : files.css;
  const previewDocument = "<!doctype html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width, initial-scale=1'><meta http-equiv='Content-Security-Policy' content=\"default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:\"><style>body{font-family:system-ui,sans-serif;padding:16px;color:#172033;line-height:1.6}img{max-width:100%}a{color:#245fce}</style><style>" + previewCss + "</style></head><body>" + previewHtml + "</body></html>";

  function checkCode() {
    setActiveFile(selected.file);
    const source = challengeDrafts[selected.id] ?? selected.starter;
    const passed = validatePracticeCode(source, selected.file, selected.checks);
    setFeedback(passed ? "success" : "error");
    if (passed) {
      setCompletedIds((previous) => {
        const next = previous.includes(selected.id) ? previous : [...previous, selected.id];
        try { window.localStorage.setItem(practiceProgressKey, serializePracticeProgress(next, challenges.map((challenge) => challenge.id))); } catch { /* Keep the current session usable if storage is unavailable. */ }
        return next;
      });
    }
  }

  return (
    <main className="practice-page">
      <section className="practice-hero">
        <div className="practice-container">
          <Link href="/" className="academy-back">← {si ? "මුල් පිටුව" : "Home"}</Link>
          <p className="academy-eyebrow">STAGE 5 · PRACTICE</p>
          <h1>{si ? "කේතකරණ පුහුණුව" : "Coding Practice"}</h1>
          <p>{si ? "කුඩා අභියෝග විසඳමින් ඔබේ දැනුම භාවිතයෙන් පරීක්ෂා කරන්න. මෙය Practice Workspace එකේ පළමු ආරක්ෂිත පදනමයි." : "Apply what you learn through small coding challenges. This is the first safe foundation of the Practice Workspace."}</p>
        </div>
      </section>
      <section className="practice-container practice-workspace">
        <aside className="practice-panel">
          <p className="academy-eyebrow">{si ? "කේතකරණ අභියෝග" : "CODE CHALLENGES"}</p>
          <h2>{si ? "අභියෝග තෝරන්න" : "Choose a challenge"}</h2>
          <p className="practice-muted">{si ? "ඔබට කැමති අභියෝගයක් තෝරා කේතය ලියන්න." : "Select a task and write your code in the editor."}</p>
          <p className="practice-progress-count" aria-live="polite" aria-atomic="true">{si ? `සම්පූර්ණ කළ අභියෝග: ${completedIds.length} / ${challenges.length}` : `Completed challenges: ${completedIds.length} / ${challenges.length}`}</p>
          {challenges.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={selectedId === item.id} className={selectedId === item.id ? "practice-challenge active" : "practice-challenge"} onClick={() => chooseChallenge(item.id)}>
              <strong>{String(index + 1).padStart(2, "0")} · {item.title[language]}</strong>
              <small>{completedIds.includes(item.id) ? (si ? "✓ සම්පූර්ණයි · " : "✓ Completed · ") : ""}{si ? `ආධුනික · ${item.file.toUpperCase()}` : `Beginner · ${item.file.toUpperCase()}`}</small>
            </button>
          ))}
        </aside>
        <div className="practice-panel">
          <div className="practice-toolbar">
            <div>
              <p className="academy-eyebrow">{si ? "ඔබේ කාර්යය" : "YOUR TASK"}</p>
              <h2>{selected.title[language]}</h2>
            </div>
            <span className="academy-access preview">{selected.file.toUpperCase()}</span>
          </div>
          <p className="practice-muted">{selected.description[language]}</p>
          <div className="practice-file-tabs" role="tablist" aria-label={si ? "කේත ගොනු" : "Code files"}>
            {(["html", "css", "js"] as const).map((file) => <button key={file} type="button" role="tab" aria-selected={activeFile === file} className={activeFile === file ? "active" : ""} onClick={() => setActiveFile(file)}>{file.toUpperCase()}</button>)}
          </div>
          <label className="practice-muted" htmlFor="practice-code">{si ? `${activeFile.toUpperCase()} කේතය` : `Your ${activeFile.toUpperCase()} code`}</label>
          <textarea id="practice-code" className="practice-editor" maxLength={PRACTICE_DRAFT_MAX_LENGTH} spellCheck={false} value={code} onChange={(event) => { if (activeFile === selected.file) { setChallengeDrafts((previous) => { const next = { ...previous, [selected.id]: event.target.value }; try { window.localStorage.setItem(practiceDraftsKey, serializePracticeDrafts(next, challenges.map((challenge) => challenge.id))); } catch { /* Keep editing available when storage is unavailable. */ } return next; }); } else { setFiles((previous) => ({ ...previous, [activeFile]: event.target.value })); } setFeedback(null); }} />
          <section className="practice-preview">
            <div className="practice-toolbar">
              <div><p className="academy-eyebrow">{si ? "සජීවී ප්‍රතිඵලය" : "LIVE PREVIEW"}</p><h2>{si ? "ඔබේ වෙබ් පිටුව" : "Your web page"}</h2></div>
              <button type="button" className="practice-preview-toggle" aria-expanded={showPreview} aria-controls="practice-preview-panel" onClick={() => setShowPreview((value) => !value)}>{showPreview ? (si ? "සඟවන්න" : "Hide preview") : (si ? "පෙන්වන්න" : "Show preview")}</button>
            </div>
            <div id="practice-preview-panel">
              {showPreview && <iframe title={si ? "කේතයේ පෙරදසුන" : "Code preview"} className="practice-preview-frame" sandbox="" referrerPolicy="no-referrer" srcDoc={previewDocument} />}
            </div>
          </section>
          <div className="practice-actions">
            <button className="primary" type="button" onClick={checkCode}>{si ? `${selected.file.toUpperCase()} කේතය පරීක්ෂා කරන්න` : `Check ${selected.file.toUpperCase()}`}</button>
            <button type="button" onClick={() => setShowHint((value) => !value)}>{showHint ? (si ? "Hint සඟවන්න" : "Hide hint") : (si ? "Hint එකක් බලන්න" : "Show hint")}</button>
            <button type="button" onClick={() => { setChallengeDrafts((previous) => { const next = { ...previous, [selected.id]: selected.starter }; try { window.localStorage.setItem(practiceDraftsKey, serializePracticeDrafts(next, challenges.map((challenge) => challenge.id))); } catch { /* Keep reset available when storage is unavailable. */ } return next; }); setActiveFile(selected.file); setFeedback(null); }}>{si ? "Reset" : "Reset"}</button>
          </div>
          {showHint && <div className="practice-feedback">{selected.hint[language]}</div>}
          {feedback && <div className={feedback === "success" ? "practice-feedback success" : "practice-feedback error"} role="status">{feedback === "success" ? selected.success[language] : selected.retry[language]}</div>}
          <p className="practice-code-note">{si ? "සටහන: දැනට මෙහි කේතය ආරක්ෂිතව මූලික නීති අනුව පරීක්ෂා කරනවා. CSS පෙරදසුනට එක් වේ. ආරක්ෂිත වෙන්කළ Code Runner එකක් සම්බන්ධ කර නැති නිසා JavaScript ක්‍රියාත්මක නොවේ." : "Note: Code is currently checked against simple safe rules. CSS is included in the preview. JavaScript is kept separate and is not executed because a secure isolated runner is not connected yet."}</p>
        </div>
      </section>
    </main>
  );
}
