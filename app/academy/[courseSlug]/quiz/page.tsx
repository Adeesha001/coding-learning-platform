"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import { useLanguage } from "@/app/components/language-provider";
import { courses } from "../../course-data";

const questions = [
  { q: { en: "What does HTML stand for?", si: "HTML යන්නෙහි සම්පූර්ණ නම කුමක්ද?" }, options: [{en:"HyperText Markup Language",si:"HyperText Markup Language"},{en:"High Transfer Machine Language",si:"High Transfer Machine Language"},{en:"Home Tool Markup Language",si:"Home Tool Markup Language"}], answer: 0, explain: {en:"HTML means HyperText Markup Language. It describes the structure and meaning of web content.",si:"HTML යනු HyperText Markup Language යන්නයි. එය වෙබ් අන්තර්ගතයේ ව්‍යුහය සහ අර්ථය විස්තර කරයි."} },
  { q: { en: "Which element creates the main visible page content?", si: "පිටුවේ පෙනෙන ප්‍රධාන අන්තර්ගතය අඩංගු වන්නේ කුමන Element එක තුළද?" }, options: [{en:"head",si:"head"},{en:"body",si:"body"},{en:"title",si:"title"}], answer: 1, explain: {en:"The body element contains the content displayed in the page.",si:"body Element එක තුළ පිටුවේ පෙන්වන අන්තර්ගතය අඩංගු වේ."} },
  { q: { en: "Which tag is used for a paragraph?", si: "ඡේදයක් සඳහා භාවිත කරන Tag එක කුමක්ද?" }, options: [{en:"<h1>",si:"<h1>"},{en:"<p>",si:"<p>"},{en:"<a>",si:"<a>"}], answer: 1, explain: {en:"The p element represents a paragraph.",si:"p Element එක ඡේදයක් නිරූපණය කරයි."} },
  { q: { en: "Which attribute specifies a link destination?", si: "Link එකක ගමනාන්තය සඳහන් කරන Attribute එක කුමක්ද?" }, options: [{en:"src",si:"src"},{en:"alt",si:"alt"},{en:"href",si:"href"}], answer: 2, explain: {en:"The href attribute on an a element specifies the link destination.",si:"a Element එකේ href Attribute එක මඟින් Link ගමනාන්තය සඳහන් කරයි."} },
  { q: { en: "How many HTML heading levels are available?", si: "HTML තුළ Heading මට්ටම් කීයක් තිබේද?" }, options: [{en:"Three",si:"තුනයි"},{en:"Six",si:"හයයි"},{en:"Eight",si:"අටයි"}], answer: 1, explain: {en:"HTML provides six heading levels, from h1 to h6.",si:"HTML තුළ h1 සිට h6 දක්වා Heading මට්ටම් හයක් ඇත."} },
];

function QuizContent() {
  const params = useParams<{courseSlug:string}>();
  const { language } = useLanguage();
  const si = language === "si";
  const course = courses.find((item) => item.slug === params.courseSlug);
  const [answers, setAnswers] = useState<Record<number,number>>({});
  const [submitted, setSubmitted] = useState(false);
  if (!course || course.slug !== "html" || course.access !== "preview") return <main className="academy-page"><div className="academy-container academy-not-found"><h1>{si ? "Quiz එක ලබාගත නොහැක" : "Quiz unavailable"}</h1><Link className="academy-primary-button" href="/academy">Academy</Link></div></main>;
  const score = questions.reduce((sum,item,index)=>sum+(answers[index]===item.answer?1:0),0);
  return <main className="academy-page"><section className="academy-detail-hero"><div className="academy-container"><Link href="/academy/html" className="academy-back">← {si?"පාඨමාලාවට ආපසු":"Back to course"}</Link><p className="academy-eyebrow">HTML · {si?"පුහුණු පරීක්ෂණය":"PRACTICE QUIZ"}</p><h1 className="lesson-page-title">{si?"ඔබේ දැනුම පරීක්ෂා කරමු":"Check your understanding"}</h1><p className="academy-intro">{si?"පාඩම් තුනේ මූලික කරුණු පිළිබඳ ප්‍රශ්න පහක්.":"Five questions based on the three preview lessons."}</p></div></section><section className="academy-container quiz-layout"><div className="quiz-list">{questions.map((item,index)=><article className="academy-detail-panel quiz-question" key={index}><p className="academy-eyebrow">{si?`ප්‍රශ්නය ${index+1} / ${questions.length}`:`QUESTION ${index+1} / ${questions.length}`}</p><h2>{item.q[language]}</h2><div className="quiz-options">{item.options.map((option,optionIndex)=><label className={submitted&&optionIndex===item.answer?"quiz-option correct":submitted&&answers[index]===optionIndex?"quiz-option incorrect":"quiz-option"} key={optionIndex}><input type="radio" name={`question-${index}`} checked={answers[index]===optionIndex} disabled={submitted} onChange={()=>setAnswers(prev=>({...prev,[index]:optionIndex}))}/><span>{option[language]}</span></label>)}</div>{submitted&&<p className="quiz-explanation">{item.explain[language]}</p>}</article>)}</div><aside className="academy-enrol-card quiz-score-card"><p className="academy-eyebrow">{si?"ඔබේ ප්‍රතිඵලය":"YOUR RESULT"}</p>{submitted?<><h2>{score} / {questions.length}</h2><p>{si?`ඔබ ප්‍රශ්න ${questions.length} න් ${score} කට නිවැරදිව පිළිතුරු දුන්නා.`:`You answered ${score} out of ${questions.length} correctly.`}</p><button className="academy-primary-button" onClick={()=>{setAnswers({});setSubmitted(false)}}>{si?"නැවත උත්සාහ කරන්න":"Try again"}</button></>:<><h2>{Object.keys(answers).length} / {questions.length}</h2><p>{si?"සියලු ප්‍රශ්නවලට පිළිතුරු දී ප්‍රතිඵලය බලන්න.":"Answer every question, then submit to see your result."}</p><button className="academy-primary-button" disabled={Object.keys(answers).length!==questions.length} onClick={()=>setSubmitted(true)}>{si?"පිළිතුරු පරීක්ෂා කරන්න":"Check answers"}</button></>}</aside></section></main>;
}

export default function QuizPage(){return <Suspense fallback={<main className="academy-page"><div className="academy-container academy-not-found"><h1>Loading quiz…</h1></div></main>}><QuizContent/></Suspense>}
