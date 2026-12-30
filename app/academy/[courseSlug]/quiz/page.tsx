"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "../../course-data";
import { getCourseLessons } from "../../lesson-data";
import { finalAssessmentTasks } from "../../final-assessment-data";
import { buildAssessmentSavePayload, persistAssessmentSavePayload } from "../../assessment-storage";
import { readLearningProgress } from "../../progress-storage";

const questions = [
  { q: { en: "Which statement best describes a computer?", si: "පරිගණකයක් වඩාත් නිවැරදිව විස්තර කරන්නේ කුමක්ද?" }, options: [{en:"A device that only stores files",si:"ගොනු පමණක් ගබඩා කරන උපකරණයක්"},{en:"A device that accepts data, processes it and produces output",si:"දත්ත ලබාගෙන සකසා ප්‍රතිදානය ලබාදෙන උපකරණයක්"},{en:"A device that works without instructions",si:"උපදෙස් නොමැතිව ක්‍රියා කරන උපකරණයක්"}], answer: 1, explain: {en:"A computer accepts input, processes data according to instructions, stores information and produces output.",si:"පරිගණකයක් Input ලබාගෙන උපදෙස් අනුව දත්ත සකසා, තොරතුරු ගබඩා කර Output ලබාදෙයි."} },
  { q: { en: "Which of these is hardware?", si: "මේවායින් Hardware එකක් වන්නේ කුමක්ද?" }, options: [{en:"Web browser",si:"වෙබ් ගවේෂකය"},{en:"Operating system",si:"මෙහෙයුම් පද්ධතිය"},{en:"Keyboard",si:"යතුරු පුවරුව"}], answer: 2, explain: {en:"A keyboard is a physical component. Browsers and operating systems are software.",si:"Keyboard එක භෞතික කොටසකි. Browser සහ Operating System Software වේ."} },
  { q: { en: "What is the main role of an operating system?", si: "Operating System එකක ප්‍රධාන කාර්යය කුමක්ද?" }, options: [{en:"Manage hardware and provide services to applications",si:"Hardware කළමනාකරණය කර Applications සඳහා සේවා සැපයීම"},{en:"Only create pictures",si:"පින්තූර පමණක් නිර්මාණය කිරීම"},{en:"Replace every application",si:"සෑම Application එකක්ම වෙනුවට ක්‍රියා කිරීම"}], answer: 0, explain: {en:"An operating system manages resources such as memory, files, devices and running applications.",si:"Operating System එක Memory, Files, Devices සහ ක්‍රියාත්මක වන Applications කළමනාකරණය කරයි."} },
  { q: { en: "How many bits are in one byte?", si: "Byte එකක Bits කීයක් තිබේද?" }, options: [{en:"4",si:"4"},{en:"8",si:"8"},{en:"16",si:"16"}], answer: 1, explain: {en:"One byte contains eight bits.",si:"Byte එකක Bits අටක් ඇත."} },
  { q: { en: "What is an algorithm?", si: "Algorithm එකක් යනු කුමක්ද?" }, options: [{en:"A computer brand",si:"පරිගණක වෙළඳ නාමයක්"},{en:"A type of storage device",si:"ගබඩා උපකරණ වර්ගයක්"},{en:"A clear, ordered set of steps to solve a problem",si:"ගැටලුවක් විසඳීමට පැහැදිලි අනුපිළිවෙළකට ඇති පියවර සමූහයක්"}], answer: 2, explain: {en:"An algorithm is a finite, ordered set of clear steps for completing a task or solving a problem.",si:"Algorithm එකක් යනු කාර්යයක් ඉටු කිරීමට හෝ ගැටලුවක් විසඳීමට ඇති සීමිත පැහැදිලි පියවර සමූහයකි."} },
  { q: { en: "Which is an example of selection in an algorithm?", si: "Algorithm එකක Selection සඳහා උදාහරණයක් කුමක්ද?" }, options: [{en:"Choose a result based on whether a condition is true",si:"කොන්දේසියක් සත්‍යද යන්න අනුව ප්‍රතිඵලයක් තෝරාගැනීම"},{en:"Repeat the same step forever",si:"එකම පියවර සදාකාලිකව නැවත කිරීම"},{en:"Store a file in a folder",si:"ගොනුවක් Folder එකක ගබඩා කිරීම"}], answer: 0, explain: {en:"Selection chooses a path based on a condition, such as IF and ELSE.",si:"Selection මඟින් IF සහ ELSE වැනි කොන්දේසි අනුව මාර්ගයක් තෝරාගනී."} },
  { q: { en: "Which file extension is commonly used for a PDF document?", si: "PDF ලේඛනයක් සඳහා සාමාන්‍යයෙන් භාවිත කරන File Extension එක කුමක්ද?" }, options: [{en:".jpg",si:".jpg"},{en:".pdf",si:".pdf"},{en:".mp3",si:".mp3"}], answer: 1, explain: {en:"The .pdf extension is commonly used for Portable Document Format files.",si:".pdf Extension එක Portable Document Format ගොනු සඳහා භාවිත වේ."} },
  { q: { en: "What does HTTPS help provide?", si: "HTTPS මඟින් ලබාදීමට උපකාරී වන්නේ කුමක්ද?" }, options: [{en:"Protection for data sent between a browser and server",si:"Browser සහ Server අතර යවන දත්ත සඳහා ආරක්ෂාව"},{en:"Unlimited internet speed",si:"සීමාවක් නැති Internet වේගය"},{en:"Automatic removal of every virus",si:"සෑම Virus එකක්ම ස්වයංක්‍රීයව ඉවත් කිරීම"}], answer: 0, explain: {en:"HTTPS helps protect data in transit. It does not guarantee that every website is trustworthy.",si:"HTTPS මඟින් ගමන් කරන දත්ත ආරක්ෂා කිරීමට උපකාරී වේ. එයින් සෑම Website එකක්ම විශ්වාසදායක බව සහතික නොවේ."} },
  { q: { en: "What does repetition mean in an algorithm?", si: "Algorithm එකක Repetition යන්නෙන් අදහස් කරන්නේ කුමක්ද?" }, options: [{en:"Choosing one path once",si:"එක් මාර්ගයක් එක් වරක් තෝරාගැනීම"},{en:"Repeating steps for a condition or set number of times",si:"කොන්දේසියක් හෝ නියමිත වාර ගණනක් අනුව පියවර නැවත කිරීම"},{en:"Renaming a file",si:"ගොනුවක නම වෙනස් කිරීම"}], answer: 1, explain: {en:"Repetition runs a set of steps again while a condition holds or for a defined number of times.",si:"Repetition මඟින් කොන්දේසියක් පවතින තුරු හෝ නියමිත වාර ගණනක් පියවර නැවත සිදු කරයි."} },
  { q: { en: "Which is the safest response to an unexpected message asking for your password?", si: "Password එක ඉල්ලන අනපේක්ෂිත පණිවිඩයකට වඩාත් ආරක්ෂිත ප්‍රතිචාරය කුමක්ද?" }, options: [{en:"Send the password quickly",si:"ඉක්මනින් Password එක යැවීම"},{en:"Share it only if the message has a logo",si:"Logo එකක් තිබේ නම් පමණක් යැවීම"},{en:"Do not share it and verify through an official channel",si:"එය ලබා නොදී නිල මාර්ගයකින් තහවුරු කිරීම"}], answer: 2, explain: {en:"Never share passwords in response to unexpected messages. Verify requests using a trusted official channel.",si:"අනපේක්ෂිත පණිවිඩවලට Password ලබා නොදෙන්න. විශ්වාසදායක නිල මාර්ගයකින් ඉල්ලීම තහවුරු කරන්න."} },
];

function QuizContent() {
  const params = useParams<{courseSlug:string}>();
  const router = useRouter();
  const { language } = useLanguage();
  const si = language === "si";
  const course = courses.find((item) => item.slug === params.courseSlug);
  const assessmentQuestionCount = course
    ? course.slug === "computer-coding-fundamentals"
      ? questions.length
      : getCourseLessons(course.slug).filter((lesson) => Boolean(lesson.practice)).length
    : 0;
  const [answers, setAnswers] = useState<Record<number,number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [storageError, setStorageError] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [progressCourseSlug, setProgressCourseSlug] = useState<string | null>(null);
  const [progressLoadError, setProgressLoadError] = useState(false);
  const [progressRetry, setProgressRetry] = useState(0);
  useEffect(() => {
    try {
      const p = window.localStorage.getItem("clp-learning-progress-v1");
      // Use the same validated progress reader as Dashboard and Profile.
      const completed = readLearningProgress(p)[params.courseSlug] ?? [];
      const r = window.localStorage.getItem("clp-course-assessments-v1");
      const parsedResults: unknown = r ? JSON.parse(r) : {};
      const results = parsedResults && typeof parsedResults === "object" && !Array.isArray(parsedResults)
        ? (parsedResults as Record<string, unknown>)[params.courseSlug]
        : null;
      // Restore only known lesson IDs and a valid score.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCompletedLessons(completed);
      setProgressCourseSlug(params.courseSlug);
      setBestScore(typeof results === "number" && Number.isInteger(results) && results >= 0 && results <= assessmentQuestionCount ? results : null);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgressLoadError(false);
    } catch {
      setCompletedLessons([]);
      setProgressCourseSlug(params.courseSlug);
      setBestScore(null);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgressLoadError(true);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgressLoaded(true);
  }, [params.courseSlug, assessmentQuestionCount, progressRetry]);
  const progressReady = progressLoaded && progressCourseSlug === params.courseSlug;
  if (!course) return <main className="academy-page"><div className="academy-container academy-not-found"><h1>{si ? "පාඨමාලාව හමු වුණේ නැහැ" : "Course not found"}</h1><Link className="academy-primary-button" href="/academy">Academy</Link></div></main>;
  const courseLessons = getCourseLessons(course.slug);
  // Build each course assessment from its own lesson knowledge checks.
  // Fundamentals keeps its separately authored 10-question assessment.
  const assessmentQuestions = course.slug === "computer-coding-fundamentals"
    ? questions
    : courseLessons.flatMap((lesson) => lesson.practice ? [{
        q: lesson.practice.question,
        options: lesson.practice.options.en.map((en, index) => ({
          en,
          si: lesson.practice?.options.si[index] ?? en
        })),
        answer: lesson.practice.answerIndex,
        explain: lesson.practice.explanation
      }] : []);
  const score = assessmentQuestions.reduce((sum,item,index)=>sum+(answers[index]===item.answer?1:0),0);
  if (course.access === "premium") return <main className="academy-page"><section className="academy-detail-hero"><div className="academy-container"><Link href={"/academy/" + course.slug} className="academy-back">← {si ? "පාඨමාලාවට ආපසු" : "Back to course"}</Link><p className="academy-eyebrow">PREMIUM · {si ? "අවසන් ඇගයීම" : "FINAL ASSESSMENT"}</p><h1 className="lesson-page-title">{si ? "අවසන් පරීක්ෂණය Premium තුළ ඇත" : "Final assessment is part of Premium"}</h1><p className="academy-intro">{si ? "මෙම පාඨමාලාව සඳහා පාඩම්වල දැනුම් පරීක්ෂණ මත පදනම් වූ ඇගයීම් ප්‍රශ්න සකස් කර ඇත. ඒවාට පිවිසීමට Premium ප්‍රවේශය අවශ්‍ය වේ." : "A course-specific assessment question set is prepared from this course’s lesson checks. Premium access is required to take it."}</p><Link className="academy-primary-button" href="/#premium">{si ? "Premium විස්තර" : "Explore Premium"} →</Link></div></section></main>;
  if (assessmentQuestions.length === 0) return <main className="academy-page"><div className="academy-container academy-not-found"><h1>{si ? "ඇගයීම් ප්‍රශ්න තවම සූදානම් නැහැ" : "Assessment questions are not available yet"}</h1><Link className="academy-primary-button" href={"/academy/" + course.slug}>{si ? "පාඨමාලාවට ආපසු" : "Back to course"}</Link></div></main>;
  if (!progressReady || progressLoadError) return <main className="academy-page"><section className="academy-detail-hero"><div className="academy-container"><Link href={"/academy/" + course.slug} className="academy-back">← {si ? "පාඨමාලාවට ආපසු" : "Back to course"}</Link><h1 className="lesson-page-title" role="status" aria-live="polite">{!progressReady ? (si ? "පාඩම් ප්‍රගතිය පරීක්ෂා කරමින්..." : "Checking lesson progress...") : (si ? "පාඩම් ප්‍රගතිය ලබාගත නොහැකියි" : "Lesson progress is unavailable")}</h1><p className="academy-intro">{!progressReady ? (si ? "අවසන් පරීක්ෂණයට පිවිසීමට පෙර සුරැකි ප්‍රගතිය තහවුරු කරමින්..." : "Verifying saved progress before opening the assessment...") : (si ? "ප්‍රගතිය තහවුරු නොකර අවසන් පරීක්ෂණය විවෘත කළ නොහැකියි. නැවත උත්සාහ කරන්න." : "The assessment stays locked until saved progress can be verified. Please retry.")}</p>{progressReady && progressLoadError && <button type="button" className="academy-primary-button" onClick={() => { setProgressLoaded(false); setProgressRetry((attempt) => attempt + 1); }}>{si ? "නැවත උත්සාහ කරන්න" : "Retry progress loading"}</button>}</div></section></main>;
  const validLessonIds = new Set(courseLessons.map((lesson) => lesson.id));
  const completedCount = new Set(completedLessons.filter((lessonId) => validLessonIds.has(lessonId))).size;
  const allLessonsComplete = courseLessons.length > 0 && completedCount === courseLessons.length;
  if (!allLessonsComplete) return <main className="academy-page"><section className="academy-detail-hero"><div className="academy-container"><Link href={"/academy/" + course.slug} className="academy-back">← {si ? "පාඨමාලාවට ආපසු" : "Back to course"}</Link><p className="academy-eyebrow">FUNDAMENTALS</p><h1 className="lesson-page-title">{si ? "අවසන් පරීක්ෂණය තවම Lock" : "Final assessment is locked"}</h1><p className="academy-intro">{si ? "අවසන් පරීක්ෂණයට පෙර පාඩම් හතරම සම්පූර්ණ කරන්න. දැනට " + completedCount + " / " + course.lessons + " යි." : "Complete all " + course.lessons + " lessons before taking the final assessment. Progress: " + completedCount + " / " + course.lessons + "."}</p>{storageError && <p role="alert" className="practice-code-note">{si ? "පාඩම් ප්‍රගතිය කියවීමට නොහැකි වුණා. Browser Storage සැකසුම් පරීක්ෂා කර නැවත උත්සාහ කරන්න." : "Lesson progress could not be read. Check browser storage settings and try again."}</p>}<Link className="academy-primary-button" href={"/academy/" + course.slug}>{si ? "පාඩම් වෙත යන්න" : "Go to lessons"} →</Link></div></section></main>;
  return <main className="academy-page"><section className="academy-detail-hero"><div className="academy-container"><Link href={"/academy/" + course.slug} className="academy-back">← {si?"පාඨමාලාවට ආපසු":"Back to course"}</Link><p className="academy-eyebrow">{course.title.en.toUpperCase()} · {si?"අවසන් පරීක්ෂණය":"COURSE QUIZ"}</p><h1 className="lesson-page-title">{si?"ඔබේ දැනුම පරීක්ෂා කරමු":"Check your understanding"}</h1><p className="academy-intro">{si?course.title.si + " පාඨමාලාවේ පාඩම් මත පදනම් වූ අවසන් ප්‍රශ්නාවලියකි.":"Final assessment based on the lessons in " + course.title.en + "."}</p></div></section><section className="academy-container quiz-layout"><div className="quiz-list"><article className="academy-detail-panel quiz-question"><p className="academy-eyebrow">{si ? "ප්‍රායෝගික අවසන් ව්‍යාපෘතිය" : "PRACTICAL CAPSTONE"}</p><h2>{finalAssessmentTasks[course.slug]?.title[language]}</h2><p>{finalAssessmentTasks[course.slug]?.brief[language]}</p><p className="practice-code-note">{si ? "මෙය ඔබ විසින්ම කර බැලිය යුතු ව්‍යාපෘති කාර්යයකි. ගොනු ඉදිරිපත් කිරීම හෝ මෙම නිර්ණායක ස්වයංක්‍රීයව ලකුණු කිරීම මෙහි සම්බන්ධ කර නැත. පහත ප්‍රශ්නාවලියේ ලකුණු පමණක් ස්වයංක්‍රීයව ගණනය වේ." : "This is a self-directed project task. File submission and automatic grading against these criteria are not connected. Only the quiz below is automatically scored."}</p><p><strong>{si ? "ඉදිරිපත් කළ යුතු දේ" : "DELIVERABLE"}</strong></p><p>{finalAssessmentTasks[course.slug]?.deliverable[language]}</p><p><strong>{si ? "ඇගයීම් නිර්ණායක" : "ASSESSMENT CRITERIA"}</strong></p><ul>{finalAssessmentTasks[course.slug]?.criteria[language].map((criterion) => <li key={criterion}>{criterion}</li>)}</ul></article>{assessmentQuestions.map((item,index)=><article className="academy-detail-panel quiz-question" key={index} aria-labelledby={"quiz-question-" + index}><p className="academy-eyebrow">{si?`ප්‍රශ්නය ${index+1} / ${assessmentQuestions.length}`:`QUESTION ${index+1} / ${assessmentQuestions.length}`}</p><h2 id={"quiz-question-" + index}>{item.q[language]}</h2><div className="quiz-options">{item.options.map((option,optionIndex)=><label className={submitted&&optionIndex===item.answer?"quiz-option correct":submitted&&answers[index]===optionIndex?"quiz-option incorrect":"quiz-option"} key={optionIndex}><input type="radio" name={`question-${index}`} checked={answers[index]===optionIndex} disabled={submitted} onChange={()=>setAnswers(prev=>({...prev,[index]:optionIndex}))}/><span>{option[language]}</span></label>)}</div>{submitted&&<p className="quiz-explanation">{item.explain[language]}</p>}</article>)}</div><aside className="academy-enrol-card quiz-score-card"><p className="academy-eyebrow">{si?"ඔබේ ප්‍රතිඵලය":"YOUR RESULT"}</p>{bestScore !== null && <p>{si ? "හොඳම ලකුණ: " + bestScore + " / " + assessmentQuestions.length : "Best score: " + bestScore + " / " + assessmentQuestions.length}</p>}{storageError && <p role="alert" className="practice-code-note">{si ? "ප්‍රතිඵලය සුරැකීමට නොහැකි වුණා. Browser Storage ඉඩ සහ සැකසුම් පරීක්ෂා කර නැවත උත්සාහ කරන්න." : "Your result could not be saved. Check browser storage availability and try again."}</p>}{submitted?<><h2>{score} / {assessmentQuestions.length}</h2><p>{si?`ඔබ ප්‍රශ්න ${assessmentQuestions.length} න් ${score} කට නිවැරදිව පිළිතුරු දුන්නා.`:`You answered ${score} out of ${assessmentQuestions.length} correctly.`}</p><button className="academy-primary-button" onClick={()=>{setAnswers({});setSubmitted(false)}}>{si?"නැවත උත්සාහ කරන්න":"Try again"}</button></>:<><h2>{Object.keys(answers).length} / {assessmentQuestions.length}</h2><p role="status" aria-live="polite" aria-atomic="true">{si ? `ප්‍රශ්න ${Object.keys(answers).length} න් ${assessmentQuestions.length} කට පිළිතුරු ලබාදී ඇත. සියලු ප්‍රශ්නවලට පිළිතුරු දී ප්‍රතිඵලය බලන්න.` : `${Object.keys(answers).length} of ${assessmentQuestions.length} questions answered. Answer every question, then submit to see your result.`}</p><button className="academy-primary-button" disabled={Object.keys(answers).length!==assessmentQuestions.length} onClick={()=>{setStorageError(false);try{const completedAt=new Date().toISOString();const attemptId=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);const attempt={attemptId,courseSlug:params.courseSlug,score,total:assessmentQuestions.length,percent:Math.round(score/assessmentQuestions.length*100),completedAt,questions:assessmentQuestions.map((item,index)=>({question:item.q,options:item.options,correctIndex:item.answer,selectedIndex:answers[index],explanation:item.explain}))};const payload=buildAssessmentSavePayload(attempt,window.localStorage.getItem("clp-assessment-attempts-v1"),window.localStorage.getItem("clp-assessment-history-v1"),window.localStorage.getItem("clp-course-assessments-v1"));persistAssessmentSavePayload(window.localStorage,payload);setBestScore(payload.bestScore);setSubmitted(true);router.push("/academy/"+params.courseSlug+"/quiz/result?attempt="+encodeURIComponent(attemptId));}catch{setStorageError(true);setSubmitted(true);}}}>{si?"පිළිතුරු පරීක්ෂා කරන්න":"Check answers"}</button></>}</aside></section></main>;
}

export default function QuizPage(){
  const { language } = useLanguage();
  const si = language === "si";
  return <Suspense fallback={<main className="academy-page" aria-busy="true"><div className="academy-container academy-not-found"><h1 role="status" aria-live="polite">{si ? "ප්‍රශ්නාවලිය ලබාගනිමින්..." : "Loading quiz..."}</h1></div></main>}><QuizContent/></Suspense>;
}
