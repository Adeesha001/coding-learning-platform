import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
const failures = [];
const checks = [];
function assert(condition, message) {
  if (!condition) failures.push(message);
}
function check(condition, message) {
  assert(condition, message);
  checks.push(message);
}
function loadTypeScript(relativePath, dependencies = {}) {
  const filename = path.join(root, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true
    }
  }).outputText;
  const loadedModule = { exports: {} };
  const localRequire = (request) => {
    if (Object.hasOwn(dependencies, request)) return dependencies[request];
    throw new Error(`Unsupported import "${request}" in ${relativePath}`);
  };
  const execute = vm.runInThisContext(`(function(exports, require, module, __filename, __dirname) { ${output}\n})`, { filename });
  execute(loadedModule.exports, localRequire, loadedModule, filename, path.dirname(filename));
  return loadedModule.exports;
}

const courseModule = loadTypeScript("app/academy/course-data.ts");
const lessonModule = loadTypeScript("app/academy/lesson-data.ts", { "./course-data": courseModule });
const assessmentModule = loadTypeScript("app/academy/final-assessment-data.ts");
const accessPolicy = loadTypeScript("app/academy/access-policy.ts");
const courses = courseModule.courses;
const categoryLabels = courseModule.categoryLabels;
const assessments = assessmentModule.finalAssessmentTasks;

// Category labels are shown in both language modes, so validate every registered label.
for (const [category, labels] of Object.entries(categoryLabels)) {
  for (const language of ["en", "si"]) {
    assert(
      typeof labels?.[language] === "string" && labels[language].trim().length > 0,
      `Missing or blank ${language} category label for ${category}`
    );
  }
}
check(true, "Every course category has a non-empty English and Sinhala label");

check(Array.isArray(courses) && courses.length === 15, "Exactly 15 courses are registered");
const slugs = new Set();
const courseDescriptions = { en: new Set(), si: new Set() };
for (const course of courses) {
  assert(course.slug && !slugs.has(course.slug), `Course slug is missing or duplicated: ${course.slug}`);
  assert(typeof course.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(course.slug), `Course slug is not URL-safe: ${course.slug}`);
  slugs.add(course.slug);
  assert(Object.hasOwn(categoryLabels, course.category), `Unknown category for ${course.slug}`);
  assert(["Beginner", "Intermediate", "Advanced"].includes(course.level), `Invalid level for ${course.slug}`);
  assert(["free", "premium"].includes(course.access), `Invalid access level for ${course.slug}`);
  assert(Number.isInteger(course.lessons) && course.lessons > 0, `Invalid lesson count for ${course.slug}`);
  for (const field of ["title", "description"]) {
    for (const language of ["en", "si"]) assert(typeof course[field]?.[language] === "string" && course[field][language].trim(), `Missing ${language} ${field} for ${course.slug}`);
  }
  for (const language of ["en", "si"]) {
    const description = course.description?.[language]?.trim().replace(/\\s+/g, " ").toLocaleLowerCase() ?? "";
    assert(description.length >= (language === "en" ? 35 : 20), `Course description is too short in ${language} for ${course.slug}`);
    assert(!courseDescriptions[language].has(description), `Repeated ${language} course description in ${course.slug}`);
    courseDescriptions[language].add(description);
  }
  for (const field of ["curriculum"]) {
    for (const language of ["en", "si"]) {
      const items = course[field]?.[language];
      assert(Array.isArray(items) && items.length > 0 && items.every((item) => typeof item === "string" && item.trim()), `Invalid ${language} ${field} for ${course.slug}`);
    }
  }
  assert(course.curriculum.en.length === course.curriculum.si.length, `Curriculum language lengths differ for ${course.slug}`);
}
check(slugs.size === 15, "Course slugs are unique");
check(courses.filter((course) => course.access === "free").length === 1, "Exactly one course is fully free");
check(courses.find((course) => course.access === "free")?.slug === "computer-coding-fundamentals", "Computer & Coding Fundamentals must remain the only free course");
check(courses.filter((course) => course.access === "premium").length === 14, "Exactly 14 courses are Premium");
check(courses.find((course) => course.slug === "computer-coding-fundamentals")?.lessons === 4, "The complete free Fundamentals course must contain exactly four lessons");
check(courses.reduce((total, course) => total + course.lessons, 0) === 111, "The 15-course catalogue must contain exactly 111 lessons");
check(courses.filter((course) => course.access === "premium").reduce((total, course) => total + course.lessons, 0) === 107, "All 107 lessons across the 14 Premium courses must remain Premium");
const expectedLessonCounts = new Map([
  ["computer-coding-fundamentals", 4],
  ["html", 6],
  ["css", 6],
  ["javascript-basics", 8],
  ["python-basics", 8],
  ["sql-basics", 7],
  ["git-github", 6],
  ["advanced-javascript", 9],
  ["react", 9],
  ["node-backend", 8],
  ["full-stack", 8],
  ["ai-app-development", 8],
  ["app-development", 8],
  ["game-development", 8],
  ["cybersecurity", 8]
]);
check(
  courses.every((course) => expectedLessonCounts.get(course.slug) === course.lessons) &&
  expectedLessonCounts.size === courses.length,
  "Every course must retain its individually approved lesson count"
);
assert(courses.find((course) => course.slug === "computer-coding-fundamentals")?.access === "free", "Fundamentals course must remain free");
assert(courses.every((course) => course.slug === "computer-coding-fundamentals" || course.access === "premium"), "All non-fundamentals courses must remain Premium");
check(
  accessPolicy.canAccessLesson("free", 0) && accessPolicy.canAccessLesson("free", 3) &&
  !accessPolicy.canAccessLesson("premium", 0) && !accessPolicy.canAccessLesson("premium", 1),
  "Free courses allow all lessons while Premium courses keep every lesson locked"
);
check(
  accessPolicy.canCompleteLesson("free", 0) && accessPolicy.canCompleteLesson("free", 3) &&
  !accessPolicy.canCompleteLesson("premium", 0) && !accessPolicy.canCompleteLesson("premium", 1),
  "Only free-course lessons can be marked complete"
);

for (const course of courses) {
  const lessons = lessonModule.getCourseLessons(course.slug);
  assert(Array.isArray(lessons), `Lessons are not an array for ${course.slug}`);
  assert(lessons.length === course.lessons, `Lesson count mismatch for ${course.slug}: expected ${course.lessons}, received ${lessons.length}`);
  assert(course.curriculum.en.length === lessons.length, `English curriculum count mismatch for ${course.slug}`);
  assert(course.curriculum.si.length === lessons.length, `Sinhala curriculum count mismatch for ${course.slug}`);
  const answerPositionGroups = new Map();
  for (const lesson of lessons) {
    const practice = lesson.practice;
    if (!practice || !Array.isArray(practice.options?.en) || !Number.isInteger(practice.answerIndex)) continue;
    const optionCount = practice.options.en.length;
    if (optionCount < 2 || practice.answerIndex < 0 || practice.answerIndex >= optionCount) continue;
    const counts = answerPositionGroups.get(optionCount) ?? Array(optionCount).fill(0);
    counts[practice.answerIndex] += 1;
    answerPositionGroups.set(optionCount, counts);
  }
  for (const [optionCount, counts] of answerPositionGroups) {
    assert(
      Math.max(...counts) - Math.min(...counts) <= 1,
      `Correct-answer positions should be balanced for ${course.slug} with ${optionCount} options`
    );
  }
  for (const [index, lesson] of lessons.entries()) {
    if (!["html", "css", "computer-coding-fundamentals"].includes(course.slug)) {
      assert(lesson.title?.en === course.curriculum.en[index], `English lesson title does not match curriculum topic in ${course.slug}/lesson-${index + 1}`);
      assert(lesson.title?.si === course.curriculum.si[index], `Sinhala lesson title does not match curriculum topic in ${course.slug}/lesson-${index + 1}`);
    }
    const initialPractice = lesson.practice;
    assert(initialPractice && Array.isArray(initialPractice.options?.en) && Array.isArray(initialPractice.options?.si), `Missing bilingual practice options in ${course.slug}/lesson-${index + 1}`);
    if (initialPractice && Array.isArray(initialPractice.options?.en) && Array.isArray(initialPractice.options?.si)) {
      assert(initialPractice.options.en.length >= 2 && initialPractice.options.en.length === initialPractice.options.si.length, `Invalid practice option count in ${course.slug}/lesson-${index + 1}`);
      assert(Number.isInteger(initialPractice.answerIndex) && initialPractice.answerIndex >= 0 && initialPractice.answerIndex < initialPractice.options.en.length, `Invalid practice answer index in ${course.slug}/lesson-${index + 1}`);
      assert(initialPractice.question?.en && initialPractice.question?.si && initialPractice.explanation?.en && initialPractice.explanation?.si, `Incomplete bilingual practice text in ${course.slug}/lesson-${index + 1}`);
      assert(!initialPractice.question.en.startsWith("What is the best way to consolidate your understanding of "), `Generic fallback knowledge check found in ${course.slug}/lesson-${index + 1}`);
    }
    const firstBlockEnglish = lesson.blocks?.[0]?.paragraphs?.en ?? [];
    const firstBlockSinhala = lesson.blocks?.[0]?.paragraphs?.si ?? [];
    assert(
      !firstBlockEnglish.some((paragraph) => paragraph.startsWith(`${lesson.title.en} is one part of the ${course.title.en} learning path.`)),
      `Generic fallback lesson explanation found in ${course.slug}/lesson-${index + 1}`
    );
    assert(
      !firstBlockSinhala.some((paragraph) => paragraph.startsWith(`${lesson.title.si} යනු ${course.title.si} ඉගෙනුම් මාර්ගයේ එක් කොටසකි.`)),
      `Generic fallback Sinhala lesson explanation found in ${course.slug}/lesson-${index + 1}`
    );
    assert(
      firstBlockEnglish.some((paragraph) => paragraph.trim().length >= 70),
      `Opening lesson section needs substantive English teaching content in ${course.slug}/lesson-${index + 1}`
    );
    assert(
      firstBlockSinhala.some((paragraph) => paragraph.trim().length >= 60),
      `Opening lesson section needs substantive Sinhala teaching content in ${course.slug}/lesson-${index + 1}`
    );
    const exampleCode = (lesson.blocks ?? []).map((block) => block.code ?? "").join("\n");
    assert(
      !exampleCode.includes("function describeTopic(value)") &&
      !exampleCode.includes("SELECT name, created_at\nFROM learners") &&
      !exampleCode.includes("/* Keep structure, presentation and behavior understandable */"),
      `Generic fallback code example found in ${course.slug}/lesson-${index + 1}`
    );
  }
  const lessonIds = new Set();
  const lessonTitles = { en: new Set(), si: new Set() };
  const practiceQuestions = { en: new Set(), si: new Set() };
  const lessonExamples = [];
  let lessonMinutes = 0;
  for (const [lessonIndex, lesson] of lessons.entries()) {
    assert(lesson.id && !lessonIds.has(lesson.id), `Missing or duplicate lesson id in ${course.slug}: ${lesson.id}`);
    assert(typeof lesson.id === "string" && /^lesson-[1-9][0-9]*$/.test(lesson.id), `Lesson id is not route-safe in ${course.slug}: ${lesson.id}`);
    assert(lesson.id === `lesson-${lessonIndex + 1}`, `Lesson IDs must be sequential and match curriculum order in ${course.slug}: expected lesson-${lessonIndex + 1}, received ${lesson.id}`);
    lessonIds.add(lesson.id);
    for (const language of ["en", "si"]) {
      const normalizedTitle = lesson.title?.[language]?.trim().replace(/\s+/g, " ").toLocaleLowerCase() ?? "";
      assert(normalizedTitle && !lessonTitles[language].has(normalizedTitle), `Missing or repeated ${language} lesson title in ${course.slug}/${lesson.id}`);
      lessonTitles[language].add(normalizedTitle);
      const normalizedQuestion = lesson.practice?.question?.[language]?.trim().replace(/\s+/g, " ").toLocaleLowerCase() ?? "";
      if (normalizedQuestion) {
        assert(!practiceQuestions[language].has(normalizedQuestion), `Repeated ${language} knowledge-check question in ${course.slug}/${lesson.id}`);
        practiceQuestions[language].add(normalizedQuestion);
      }
    }
    const durationMatch = typeof lesson.duration === "string" ? lesson.duration.match(/^([0-9]+) min$/) : null;
    assert(durationMatch, `Invalid lesson duration in ${course.slug}/${lesson.id}`);
    if (durationMatch) lessonMinutes += Number(durationMatch[1]);
    if (lessonIndex === lessons.length - 1) {
      const courseDurationMatch = typeof course.duration === "string" ? course.duration.match(/^([0-9]+) min$/) : null;
      assert(courseDurationMatch, `Invalid course duration in ${course.slug}`);
      if (courseDurationMatch) {
        assert(Number(courseDurationMatch[1]) === lessonMinutes, `Course duration mismatch in ${course.slug}: declared ${course.duration}, lesson total ${lessonMinutes} min`);
      }
    }
    for (const language of ["en", "si"]) {
      assert(typeof lesson.title?.[language] === "string" && lesson.title[language].trim(), `Missing ${language} lesson title in ${course.slug}/${lesson.id}`);
      assert(typeof lesson.nextStep?.[language] === "string" && lesson.nextStep[language].trim(), `Missing ${language} next step in ${course.slug}/${lesson.id}`);
    }
    assert(Array.isArray(lesson.blocks) && lesson.blocks.length > 0, `No content blocks in ${course.slug}/${lesson.id}`);
    const openingText = lesson.blocks[0]?.paragraphs?.en?.[0] ?? "";
    assert(
      !openingText.startsWith(" is one part of the ") &&
      !openingText.includes("learning path. Start by identifying the problem this topic helps solve"),
      `Generic fallback lesson introduction found in ${course.slug}/${lesson.id}; add topic-specific authored content`
    );
    // Shared practice guidance is intentional; topic-specific introductions are checked above.
    const codeExample = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
    assert(codeExample.length >= 25, `Worked example is too short in ${course.slug}/${lesson.id}`);
    assert(
      ![
        "function describeTopic(value)",
        "SELECT name, created_at",
        "Keep structure, presentation and behavior understandable",
        "1. Define the goal",
        "const request = {"
      ].some((placeholder) => codeExample.includes(placeholder)),
      `Generic placeholder code example found in ${course.slug}/${lesson.id}`
    );
    lessonExamples.push(codeExample.trim());
    assert(lesson.practice, `Missing knowledge-check practice in ${course.slug}/${lesson.id}`);
    if (lesson.practice) {
      assert(
        !lesson.practice.question?.en?.includes("What is the best way to consolidate your understanding of") &&
        !lesson.practice.question?.si?.includes("පිළිබඳ අවබෝධය තහවුරු කරගැනීමට වඩාත් සුදුසු ක්‍රමය"),
        `Generic fallback knowledge-check question found in ${course.slug}/${lesson.id}; add a topic-specific bilingual question`
      );
    }
    for (const block of lesson.blocks) {
      for (const language of ["en", "si"]) {
        assert(typeof block.heading?.[language] === "string" && block.heading[language].trim(), `Missing ${language} block heading in ${course.slug}/${lesson.id}`);
        assert(Array.isArray(block.paragraphs?.[language]) && block.paragraphs[language].length > 0 && block.paragraphs[language].every((p) => typeof p === "string" && p.trim()), `Invalid ${language} paragraphs in ${course.slug}/${lesson.id}`);
      }
      assert(block.paragraphs.en.length === block.paragraphs.si.length, `Paragraph translation counts differ in ${course.slug}/${lesson.id}`);
    }
    const allEnglishLessonParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.en);
    const allSinhalaLessonParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.si);
    assert(
      allEnglishLessonParagraphs.some((paragraph) => paragraph.trim().length >= 70),
      `Lesson needs at least one substantive English explanation in ${course.slug}/${lesson.id}`
    );
    assert(
      allSinhalaLessonParagraphs.some((paragraph) => paragraph.trim().length >= 60),
      `Lesson needs at least one substantive Sinhala explanation in ${course.slug}/${lesson.id}`
    );
    if (lesson.practice) {
      const practice = lesson.practice;
      assert(typeof practice.question?.en === "string" && practice.question.en.trim(), `Missing English practice question in ${course.slug}/${lesson.id}`);
      assert(typeof practice.question?.si === "string" && practice.question.si.trim(), `Missing Sinhala practice question in ${course.slug}/${lesson.id}`);
      assert((practice.question?.en?.trim().length ?? 0) >= 12, `English knowledge-check question is too short in ${course.slug}/${lesson.id}`);
      assert((practice.question?.si?.trim().length ?? 0) >= 8, `Sinhala knowledge-check question is too short in ${course.slug}/${lesson.id}`);
      assert(typeof practice.explanation?.en === "string" && practice.explanation.en.trim().length >= 20, `English knowledge-check explanation is missing or too short in ${course.slug}/${lesson.id}`);
      assert(typeof practice.explanation?.si === "string" && practice.explanation.si.trim().length >= 12, `Sinhala knowledge-check explanation is missing or too short in ${course.slug}/${lesson.id}`);
      const hasEnglishOptions = Array.isArray(practice.options?.en);
      const hasSinhalaOptions = Array.isArray(practice.options?.si);
      assert(hasEnglishOptions && practice.options.en.length >= 2, `Insufficient English options in ${course.slug}/${lesson.id}`);
      assert(hasSinhalaOptions, `Missing Sinhala practice options in ${course.slug}/${lesson.id}`);
      if (hasEnglishOptions && hasSinhalaOptions) {
        assert(practice.options.si.length === practice.options.en.length, `Practice option translations differ in ${course.slug}/${lesson.id}`);
        assert(Number.isInteger(practice.answerIndex) && practice.answerIndex >= 0 && practice.answerIndex < practice.options.en.length, `Invalid answer index in ${course.slug}/${lesson.id}`);
        assert(practice.options.en.every((option) => typeof option === "string" && option.trim()), `Invalid English practice option in ${course.slug}/${lesson.id}`);
        assert(practice.options.si.every((option) => typeof option === "string" && option.trim()), `Invalid Sinhala practice option in ${course.slug}/${lesson.id}`);
        const normalizeOption = (option) => option.trim().replace(/\s+/g, " ").toLocaleLowerCase();
        const uniqueEnglishOptions = new Set(practice.options.en.map(normalizeOption));
        const uniqueSinhalaOptions = new Set(practice.options.si.map(normalizeOption));
        assert(uniqueEnglishOptions.size === practice.options.en.length, `Repeated English practice option in ${course.slug}/${lesson.id}`);
        assert(uniqueSinhalaOptions.size === practice.options.si.length, `Repeated Sinhala practice option in ${course.slug}/${lesson.id}`);
      }
      assert(typeof practice.explanation?.en === "string" && practice.explanation.en.trim(), `Missing English explanation in ${course.slug}/${lesson.id}`);
      assert(typeof practice.explanation?.si === "string" && practice.explanation.si.trim(), `Missing Sinhala explanation in ${course.slug}/${lesson.id}`);
    }
  }
  const finalNextStep = lessons.at(-1)?.nextStep;
  assert(
    typeof finalNextStep?.en === "string" && finalNextStep.en.toLowerCase().includes("final course assessment") &&
    typeof finalNextStep?.si === "string" && finalNextStep.si.includes("අවසන් පාඨමාලා ඇගයීම"),
    `Final lesson must direct learners to the final assessment in both languages for ${course.slug}`
  );
  assert(new Set(lessonExamples).size === lessons.length, `Worked code examples must be unique across lessons in ${course.slug}`);
  const courseMinutes = typeof course.duration === "string" ? course.duration.match(/^([0-9]+) min$/) : null;
  assert(courseMinutes, `Invalid course duration for ${course.slug}`);
  if (courseMinutes) assert(lessonMinutes === Number(courseMinutes[1]), `Course duration mismatch for ${course.slug}: lessons total ${lessonMinutes} min, course declares ${courseMinutes[1]} min`);
}
// Python Basics has a dedicated eight-lesson sequence. Guard its worked examples
// against accidental replacement with generic snippets or a mismatched topic.
const pythonLessons = lessonModule.getCourseLessons("python-basics");
const pythonExampleRequirements = [
  ["learner_name", "completed_lessons"],
  ["//", "%", "**"],
  ["if marks", "for number"],
  ["def calculate_total", "return price"],
  ["scores =", "learner ="],
  ["pathlib", "read_text"],
  ["class Learner", "self.name"],
  ["def average", "ValueError"]
];
assert(pythonLessons.length === pythonExampleRequirements.length, "Python Basics must retain its eight-topic lesson sequence");
for (const [index, lesson] of pythonLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const required = pythonExampleRequirements[index] ?? [];
  for (const concept of required) {
    const normalizedExample = example.toLowerCase();
    assert(
      normalizedExample.includes(concept.toLowerCase()),
      `Python Basics lesson ${index + 1} is missing its expected worked-example concept: ${concept}`
    );
  }
  assert(
    lesson.blocks.some((block) => block.paragraphs.en.some((paragraph) => paragraph.length >= 80)) &&
    lesson.blocks.some((block) => block.paragraphs.si.some((paragraph) => paragraph.length >= 80)),
    `Python Basics lesson ${index + 1} needs substantial English and Sinhala explanations`
  );
}
check(true, "Python Basics examples and bilingual explanations match all eight curriculum topics");
// SQL Basics must keep one practical query example aligned with each of its
// seven lessons. These checks catch generic snippets and missing SQL concepts.
const sqlLessons = lessonModule.getCourseLessons("sql-basics");
const sqlExampleRequirements = [
  ["CREATE TABLE", "PRIMARY KEY", "NOT NULL"],
  ["SELECT", "FROM learners", "WHERE"],
  ["GROUP BY", "HAVING", "COUNT("],
  ["CREATE TABLE courses", "INNER JOIN", "ON enrolments"],
  ["BEGIN;", "INSERT INTO", "UPDATE", "DELETE FROM", "ROLLBACK;"],
  ["FOREIGN KEY", "REFERENCES", "CREATE INDEX"],
  ["LEFT JOIN", "COUNT(", "GROUP BY"]
];
assert(sqlLessons.length === sqlExampleRequirements.length, "SQL Basics must retain its seven-topic lesson sequence");
for (const [index, lesson] of sqlLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalizedExample = example.toLowerCase();
  for (const concept of sqlExampleRequirements[index] ?? []) {
    assert(
      normalizedExample.includes(concept.toLowerCase()),
      `SQL Basics lesson ${index + 1} is missing its expected query concept: ${concept}`
    );
  }
  const englishParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhalaParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(
    englishParagraphs.some((paragraph) => paragraph.length >= 80) &&
    sinhalaParagraphs.some((paragraph) => paragraph.length >= 80),
    `SQL Basics lesson ${index + 1} needs substantial English and Sinhala explanations`
  );
}
const sqlSelectLesson = sqlLessons[1];
const sqlSelectText = sqlSelectLesson.blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(sqlSelectText.includes("parameterized queries") && sqlSelectText.includes("sql injection"), "SQL filtering lesson must teach parameterized queries and SQL injection prevention");
const sqlJoinExample = sqlLessons[3].blocks.map((block) => block.code ?? "").join("\\n");
const sqlTransactionExample = sqlLessons[4].blocks.map((block) => block.code ?? "").join("\\n");
const sqlIndexExample = sqlLessons[5].blocks.map((block) => block.code ?? "").join("\\n");
assert(
  /INSERT INTO learners \(learner_id, name\) VALUES \(1,/.test(sqlJoinExample) &&
  /INSERT INTO enrolments \(learner_id, course_id\) VALUES \(1,/.test(sqlJoinExample),
  "SQL JOIN lesson must create the learner referenced by its enrolment example"
);
assert(
  /INSERT INTO learners \(learner_id, name\) VALUES \(2,/.test(sqlTransactionExample) &&
  /WHERE learner_id = 2/.test(sqlTransactionExample),
  "SQL transaction lesson must use a different learner ID from the JOIN example"
);
assert(
  /CREATE TABLE enrolment_dates/.test(sqlIndexExample) &&
  /CREATE INDEX idx_enrolment_dates_date ON enrolment_dates/.test(sqlIndexExample),
  "SQL index lesson must use its own table name and matching index"
);
check(true, "SQL Basics queries, topic alignment and bilingual explanations match all seven lessons");
 
// Git & GitHub examples are checked against the six lesson topics so that
// command snippets remain useful, safe and aligned with the explanations.
const gitLessons = lessonModule.getCourseLessons("git-github");
const gitExampleRequirements = [
  ["git init", "git status", "git add", "git commit"],
  ["git switch -c", "git merge"],
  ["git remote -v", "git fetch", "git push"],
  ["pull request", "git push"],
  ["git status", "git diff --staged", "git add"],
  ["git switch -c", "git push", "review"]
];
assert(gitLessons.length === gitExampleRequirements.length, "Git & GitHub must retain its six-topic lesson sequence");
for (const [index, lesson] of gitLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalizedExample = example.toLowerCase();
  for (const concept of gitExampleRequirements[index] ?? []) {
    assert(
      normalizedExample.includes(concept.toLowerCase()),
      `Git & GitHub lesson ${index + 1} is missing its expected workflow concept: ${concept}`
    );
  }
  const englishParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhalaParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(
    englishParagraphs.some((paragraph) => paragraph.length >= 80) &&
    sinhalaParagraphs.some((paragraph) => paragraph.length >= 80),
    `Git & GitHub lesson ${index + 1} needs substantial English and Sinhala explanations`
  );
}
const gitRemoteExample = gitLessons[2].blocks.map((block) => block.code ?? "").join("\n");
assert(gitRemoteExample.includes("git push -u origin HEAD"), "Git remote lesson must push the current branch without assuming a branch name");
assert(gitRemoteExample.includes("Add origin only if no remote is configured"), "Git remote lesson must explain when to add the origin remote");
assert(gitRemoteExample.includes("git remote get-url origin") && gitRemoteExample.includes("if ! git remote get-url origin") && gitRemoteExample.includes("fi"), "Git remote lesson must check for an existing origin before adding it");
const gitRemoteText = gitLessons[2].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(gitRemoteText.includes("passwords") && gitRemoteText.includes("tokens"), "Git remote lesson must warn against publishing credentials");
assert(gitLessons[4].blocks.map((block) => block.code ?? "").join("\n").includes("git add path/to/resolved-file"), "Git conflict lesson must stage the file that was actually resolved");
assert(gitLessons[5].blocks.map((block) => block.code ?? "").join("\n").toLowerCase().includes("open a pull request"), "Git team workflow lesson must include pull-request review before merging");
const gitConflictText = gitLessons[4].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(gitConflictText.includes("conflict") && gitConflictText.includes("tests"), "Git conflict lesson must explain review and testing after resolution");
check(true, "Git & GitHub commands, workflows and bilingual explanations match all six lessons");

// Advanced JavaScript keeps its nine lessons aligned with the deeper language
// concepts in the curriculum. Verify executable examples and bilingual depth.
const advancedJsLessons = lessonModule.getCourseLessons("advanced-javascript");
const advancedJsExampleRequirements = [
  ["calculateInvoice", "taxRate", "total", "Number.isFinite", "RangeError", "subtotal < 0", "taxRate > 1"],
  ["createProgressTracker", "completed", "getCount"],
  ["detachedGreet", ".call(", "this.name"],
  ["export const", "export function", "import {"],
  ["Promise.all", "async function", "catch (error)"],
  ["setTimeout", "Promise.resolve", "microtask"],
  ["filter(", "activeLearners", "Measure"],
  ["TypeError", "Number.isFinite", "rejectedInvalidValue", "console.assert", "average("],
  ["src/domain/", "src/services/", "tests/"]
];
assert(advancedJsLessons.length === advancedJsExampleRequirements.length, "Advanced JavaScript must retain its nine-topic lesson sequence");
for (const [index, lesson] of advancedJsLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalizedExample = example.toLowerCase();
  for (const concept of advancedJsExampleRequirements[index] ?? []) {
    assert(
      normalizedExample.includes(concept.toLowerCase()),
      `Advanced JavaScript lesson ${index + 1} is missing its expected worked-example concept: ${concept}`
    );
  }
  const englishParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhalaParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(
    englishParagraphs.some((paragraph) => paragraph.length >= 100) &&
    sinhalaParagraphs.some((paragraph) => paragraph.length >= 100),
    `Advanced JavaScript lesson ${index + 1} needs substantial English and Sinhala explanations`
  );
}
const advancedAsyncText = advancedJsLessons[4].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(advancedAsyncText.includes("promise.all") && advancedAsyncText.includes("rejected"), "Advanced JavaScript async lesson must explain Promise.all and rejected operations");
const advancedMemoryText = advancedJsLessons[6].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(advancedMemoryText.includes("references") && advancedMemoryText.includes("measure"), "Advanced JavaScript memory lesson must explain retained references and measurement");
check(true, "Advanced JavaScript examples and bilingual explanations match all nine curriculum topics");

// React course examples must teach component composition, props, state,
// accessible forms, effects, routing, resilient data loading, lists and tests.
const reactLessons = lessonModule.getCourseLessons("react");
const reactExampleRequirements = [
  ["function CourseWelcome", "learnerName", "return ("],
  ["function LearnerCard", "onSelect", "learner.id"],
  ["useState", "setCompleted", "current + 1"],
  ["htmlFor=", "onSubmit", "event.preventDefault"],
  ["useEffect", "document.title", "return () =>"],
  ["React Router", "courseId", "NotFoundPage"],
  ["AbortController", "controller.signal", "controller.abort()", "AbortError", "useEffect", "response.ok", "Array.isArray"],
  ["filter(", "map(", "key={course.id}"],
  ["empty state", "loading indicator", "keyboard users"]
];
assert(reactLessons.length === reactExampleRequirements.length, "React must retain its nine-topic lesson sequence");
for (const [index, lesson] of reactLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalizedExample = example.toLowerCase();
  for (const concept of reactExampleRequirements[index] ?? []) {
    assert(
      normalizedExample.includes(concept.toLowerCase()),
      `React lesson ${index + 1} is missing its expected worked-example concept: ${concept}`
    );
  }
  const englishParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhalaParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(
    englishParagraphs.some((paragraph) => paragraph.length >= 100) &&
    sinhalaParagraphs.some((paragraph) => paragraph.length >= 100),
    `React lesson ${index + 1} needs substantial English and Sinhala explanations`
  );
}
const reactFormsText = reactLessons[2].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(reactFormsText.includes("controlled") && reactFormsText.includes("validation"), "React forms lesson must explain controlled fields and validation");
const reactHooksText = reactLessons[3].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(reactHooksText.includes("cleanup") && reactHooksText.includes("dependencies"), "React Hooks lesson must explain effect cleanup and dependencies");
const reactRoutingText = reactLessons[4].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(reactRoutingText.includes("server-verified authorization"), "React routing lesson must distinguish UI routing from server authorization");
check(true, "React examples and bilingual explanations match all nine curriculum topics");

// Node.js Backend Development needs topic-specific server examples, secure
// request handling, database access, authorization, tests and deployment checks.
const nodeBackendLessons = lessonModule.getCourseLessons("node-backend");
const nodeBackendExampleRequirements = [
  ["createServer", "node:http", "/health", "writeHead", "listen"],
  ["app.get", "app.post", "response.status(201)", "status(201).json"],
  ["app.use", "next()", "express.json", "limit"],
  ["pool.query", "where id = $1", "[courseid]"],
  ["request.user", "ownerid", "403", "401", "if (!course)", "404"],
  ["typeof input.title", "trim()", "120", "valid: false"],
  ["node:test", "node:assert/strict", "test(", "assert."],
  ["process.env.port", "sigterm", "server.close", "health"]
];
assert(nodeBackendLessons.length === nodeBackendExampleRequirements.length, "Node.js Backend Development must retain its eight-topic lesson sequence");
for (const [index, lesson] of nodeBackendLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalizedExample = example.toLowerCase();
  for (const concept of nodeBackendExampleRequirements[index] ?? []) {
    assert(
      normalizedExample.includes(concept.toLowerCase()),
      `Node.js Backend lesson ${index + 1} is missing its expected worked-example concept: ${concept}`
    );
  }
  const englishParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhalaParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(
    englishParagraphs.some((paragraph) => paragraph.length >= 120) &&
    sinhalaParagraphs.some((paragraph) => paragraph.length >= 120),
    `Node.js Backend lesson ${index + 1} needs substantial English and Sinhala explanations`
  );
}
const nodeHttpText = nodeBackendLessons[1].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(nodeHttpText.includes("status code") && nodeHttpText.includes("get requests"), "Node.js HTTP lesson must explain status codes and safe GET behavior");
const nodeMiddlewareText = nodeBackendLessons[2].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(nodeMiddlewareText.includes("request-size limits") && nodeMiddlewareText.includes("access tokens"), "Node.js middleware lesson must explain request limits and sensitive-log protection");
const nodeDatabaseText = nodeBackendLessons[3].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(nodeDatabaseText.includes("parameterized queries") && nodeDatabaseText.includes("concatenating user input"), "Node.js database lesson must teach parameterized queries");
const nodeAuthText = nodeBackendLessons[4].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(nodeAuthText.includes("browser-supplied") && nodeAuthText.includes("least privilege"), "Node.js authentication lesson must reject client-supplied identity and explain least privilege");
const nodeValidationText = nodeBackendLessons[5].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(nodeValidationText.includes("stack traces") && nodeValidationText.includes("output encoding"), "Node.js validation lesson must explain safe errors and output encoding");
const nodeTestingText = nodeBackendLessons[6].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(nodeTestingText.includes("unit tests") && nodeTestingText.includes("integration tests"), "Node.js testing lesson must distinguish unit and integration tests");
const nodeDeployText = nodeBackendLessons[7].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(nodeDeployText.includes("shutdown signals") && nodeDeployText.includes("rollback plan"), "Node.js deployment lesson must explain graceful shutdown and rollback");
check(true, "Node.js Backend examples, bilingual explanations and secure API practices match all eight lessons");

// Full-Stack course quality: each curriculum topic must have substantive
// bilingual teaching notes and a topic-specific worked example.
const fullStackLessons = lessonModule.getCourseLessons("full-stack");
const fullStackExampleRequirements = [
  ["CourseList", "courses.filter", "published", "key="],
  ["useEffect", "AbortController", "fetch", "setStatus"],
  ["app.get", "app.post", "response.status(201)", "next(error)"],
  ["CREATE TABLE learners", "CREATE TABLE courses", "REFERENCES learners", "PRIMARY KEY", "CREATE INDEX"],
  ["request.user", "401", "403", "404", "next(error)", "catch (error)"],
  ["node:test", "node:assert/strict", "validateCourse", "integration tests"],
  ["process.env.database_url", "process.env.port", "NODE_ENV", "health endpoint"],
  ["acceptance checklist", "authorized staff", "progress persist", "end-to-end tests"]
];
assert(fullStackLessons.length === 8, "Full-Stack Development must contain eight lessons");
for (const [index, lesson] of fullStackLessons.entries()) {
  const paragraphs = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhalaParagraphs = lesson.blocks.flatMap((block) => block.paragraphs.si);
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalized = example.toLowerCase();
  for (const concept of fullStackExampleRequirements[index]) {
    assert(normalized.includes(concept.toLowerCase()), `Full-Stack lesson ${index + 1} is missing example concept: ${concept}`);
  }
  assert(paragraphs.length >= 4 && paragraphs.every((paragraph) => paragraph.length >= 90), `Full-Stack lesson ${index + 1} needs substantive English explanations`);
  assert(sinhalaParagraphs.length >= 4 && sinhalaParagraphs.every((paragraph) => paragraph.length >= 70), `Full-Stack lesson ${index + 1} needs substantive Sinhala explanations`);
  assert(lesson.practice, `Full-Stack lesson ${index + 1} needs its bilingual knowledge check`);
}
const fullStackAuthorizationExample = fullStackLessons[4].blocks.map((block) => block.code ?? "").filter(Boolean).join("\n").toLowerCase();
assert(fullStackAuthorizationExample.indexOf("if (!user)") < fullStackAuthorizationExample.indexOf("findbyid("), "Full-Stack authorization example must verify identity before loading a protected course");
const fullStackSecurity = fullStackLessons[4].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(fullStackSecurity.includes("least privilege") && fullStackSecurity.includes("browser"), "Full-Stack security lesson must explain least privilege and distrust of browser-supplied identity");
const fullStackDatabase = fullStackLessons[3].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(fullStackDatabase.includes("parameterized queries") && fullStackDatabase.includes("migrations"), "Full-Stack database lesson must explain safe queries and migrations");
check(true, "Full-Stack examples, bilingual teaching notes and topic-specific quality checks match all eight lessons");
const fullStackApiClientExample = fullStackLessons[1].blocks.map((block) => block.code ?? "").join(" ");
assert(/const payload = await response\.json\(\)/.test(fullStackApiClientExample) && /Array\.isArray\(payload\.data\)/.test(fullStackApiClientExample) && /setCourses\(payload\.data\)/.test(fullStackApiClientExample), "Full-Stack API client must validate and read the data array from the backend response envelope");
check(true, "Full-Stack API client validates the backend response envelope before updating course state");







// Core programming and developer-workflow courses also require examples that
// match each lesson topic, rather than relying only on generic generated snippets.
const coreCourseExampleRequirements = {
  "javascript-basics": [
    ["const learnerName", "let completedLessons", "typeof"],
    ["price", "quantity", "hasDiscount", "&&"],
    ["if (marks", "else", "for (let count"],
    ["function calculateTotal", "return price * quantity"],
    ["learners.map", "learner.name"],
    ["querySelector", "addEventListener", "textContent"],
    ["async function", "await fetch", "response.ok", "catch"],
    ["filter(", "toLowerCase", "includes("]
  ],
  "python-basics": [
    ["learner_name", "completed_lessons", "print(type("],
    ["price", "quantity", "//", "%", "**"],
    ["if marks", "elif", "for number in range"],
    ["def calculate_total", "return price * quantity"],
    ["scores", "passed = [score", "learner = {"],
    ["from pathlib import path", "path.open", "file.write", "read_text"],
    ["class learner", "__init__", "introduce"],
    ["raise valueerror", "sum(values)", "len(values)"]
  ],
  "sql-basics": [
    ["create table learners", "primary key", "not null"],
    ["select name", "where active", "order by"],
    ["group by", "count(*)", "having"],
    ["references learners", "inner join", "insert into"],
    ["begin;", "rollback;", "delete from"],
    ["foreign key", "create index", "primary key"],
    ["left join", "count(enrolments", "group by"]
  ],
  "git-github": [
    ["git init", "git status", "git commit"],
    ["git switch -c", "git merge"],
    ["git remote add origin", "git fetch", "git push"],
    ["git push", "pull request", "feature/update-readme"],
    ["git diff --staged", "git add", "git commit"],
    ["git switch -c", "git push", "pull request", "review", "checks"]
  ],
  "advanced-javascript": [
    ["calculateinvoice", "taxrate", "subtotal + tax"],
    ["createprogresstracker", "getcount", "completed += 1"],
    ["detachedgreet.call", "this.name", "greet()"],
    ["export function", "import {", "formatname"],
    ["promise.all", "response.ok", "catch"],
    ["settimeout", "promise.resolve", "microtask"],
    ["array.from", "filter(", "activelearners"],
    ["array.isarray", "typeerror", "console.assert"],
    ["domain logic", "services", "unit tests"]
  ]
};
for (const [courseSlug, requirements] of Object.entries(coreCourseExampleRequirements)) {
  const lessons = lessonModule.getCourseLessons(courseSlug);
  assert(lessons.length === requirements.length, `${courseSlug} must retain its expected lesson sequence`);
  for (const [index, lesson] of lessons.entries()) {
    const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\\n").toLowerCase();
    for (const concept of requirements[index] ?? []) {
      assert(example.includes(concept.toLowerCase()), `${courseSlug} lesson ${index + 1} is missing its topic-specific example concept: ${concept}`);
    }
    const english = lesson.blocks.flatMap((block) => block.paragraphs.en);
    const sinhala = lesson.blocks.flatMap((block) => block.paragraphs.si);
    assert(english.some((paragraph) => paragraph.length >= 70), `${courseSlug} lesson ${index + 1} needs a substantive English explanation`);
    assert(sinhala.some((paragraph) => paragraph.length >= 60), `${courseSlug} lesson ${index + 1} needs a substantive Sinhala explanation`);
    assert(lesson.practice?.question?.en && lesson.practice?.question?.si && lesson.practice?.explanation?.en && lesson.practice?.explanation?.si, `${courseSlug} lesson ${index + 1} needs a bilingual knowledge check`);
  }
}
check(true, "JavaScript, Python, SQL, Git/GitHub and Advanced JavaScript lessons have topic-specific worked examples and bilingual checks");

// HTML and CSS retain practical examples aligned with their published lesson topics.
const htmlLessons = lessonModule.getCourseLessons("html");
const htmlExampleRequirements = [
  ["<p>", "<h1>", "<!doctype html>", "<body>"],
  ["<meta charset=", "<title>", "<h1>"],
  ["<h1>", "<h2>", "<a href="],
  ["<img", "alt=", "<video", "controls"],
  ["<table>", "<caption>", "<form>", "<label"],
  ["<main", "aria-"]
];
assert(htmlLessons.length === htmlExampleRequirements.length, "HTML Essentials must retain its six-topic lesson sequence");
for (const [index, lesson] of htmlLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  for (const concept of htmlExampleRequirements[index] ?? []) {
    assert(example.toLowerCase().includes(concept.toLowerCase()), `HTML lesson ${index + 1} is missing its expected example concept: ${concept}`);
  }
  const english = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhala = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(english.some((paragraph) => paragraph.length >= 70), `HTML lesson ${index + 1} needs a substantive English explanation`);
  assert(sinhala.some((paragraph) => paragraph.length >= 60), `HTML lesson ${index + 1} needs a substantive Sinhala explanation`);
}
const htmlMediaText = htmlLessons[3].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(htmlMediaText.includes("alt attribute") && htmlMediaText.includes("captions"), "HTML media lesson must teach alternative text and accessible media");
const htmlAccessibilityText = htmlLessons[5].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(htmlAccessibilityText.includes("keyboard") && htmlAccessibilityText.includes("text alternatives"), "HTML accessibility lesson must explain keyboard navigation and image text alternatives");
const htmlFormsText = htmlLessons[4].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(htmlFormsText.includes("server-side validation") && htmlFormsText.includes("label"), "HTML forms lesson must teach labels and server-side validation");
const htmlFormsExample = htmlLessons[4].blocks.map((block) => block.code ?? "").join("\\n");
assert(htmlFormsExample.includes('for="name"') && htmlFormsExample.includes('id="name"') && htmlFormsExample.includes('for="email"') && htmlFormsExample.includes('id="email"'), "HTML forms example must demonstrate matching labels for both name and email fields");
check(true, "HTML Essentials examples and bilingual explanations match all six curriculum topics");

const cssLessons = lessonModule.getCourseLessons("css");
const cssExampleRequirements = [
  ["h1", "color:", "font-size:"],
  ["p", ".card", "#site-title"],
  ["#202638", "background:", "font-size:", "width:"],
  ["box-sizing: border-box", "padding:", "border:", "margin:"],
  ["display: flex", "justify-content:", "display: grid", "grid-template-columns:"],
  ["@media", "max-width:", "grid-template-columns: 1fr"]
];
assert(cssLessons.length === cssExampleRequirements.length, "CSS Essentials must retain its six-topic lesson sequence");
for (const [index, lesson] of cssLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalized = example.toLowerCase();
  for (const concept of cssExampleRequirements[index] ?? []) {
    assert(normalized.includes(concept.toLowerCase()), `CSS lesson ${index + 1} is missing its expected example concept: ${concept}`);
  }
  const english = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhala = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(english.some((paragraph) => paragraph.length >= 70), `CSS lesson ${index + 1} needs a substantive English explanation`);
  assert(sinhala.some((paragraph) => paragraph.length >= 60), `CSS lesson ${index + 1} needs a substantive Sinhala explanation`);
}
const cssContrastText = cssLessons[2].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(cssContrastText.includes("contrast") && cssContrastText.includes("relative units"), "CSS typography lesson must explain contrast and relative units");
const cssResponsiveText = cssLessons[5].blocks.flatMap((block) => block.paragraphs.en).join(" ").toLowerCase();
assert(cssResponsiveText.includes("keyboard navigation") && cssResponsiveText.includes("zoom"), "CSS responsive lesson must include keyboard and zoom checks");
const cssResponsiveExample = cssLessons[5].blocks.map((block) => block.code ?? "").join("\n");
assert(
  /\.card-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/i.test(cssResponsiveExample) &&
  /\.card-grid\s*>\s*\*\s*\{[^}]*min-width:\s*0/i.test(cssResponsiveExample) &&
  /@media\s*\(max-width:\s*40rem\)\s*\{[\s\S]*?\.card-grid\s*\{[^}]*grid-template-columns:\s*1fr;/i.test(cssResponsiveExample),
  "CSS responsive examples must use a shrink-safe grid, prevent child overflow and keep the same selector inside the media query"
);
check(true, "CSS Essentials examples and bilingual explanations match all six curriculum topics");

const fundamentalsLessons = lessonModule.getCourseLessons("computer-coding-fundamentals");
const fundamentalsExampleRequirements = [
  ["input:", "process:", "output:"],
  ["documents/", "notes.txt", "project/", "pictures/"],
  ["binary:", "bits:", "storage:", "1 byte"],
  ["read number a", "read number b", "calculate a + b", "display the answer"]
];
assert(fundamentalsLessons.length === fundamentalsExampleRequirements.length, "Computer & Coding Fundamentals must retain its four-topic lesson sequence");
for (const [index, lesson] of fundamentalsLessons.entries()) {
  const example = lesson.blocks.map((block) => block.code ?? "").filter(Boolean).join("\n");
  const normalized = example.toLowerCase();
  for (const concept of fundamentalsExampleRequirements[index] ?? []) {
    assert(normalized.includes(concept.toLowerCase()), `Fundamentals lesson ${index + 1} is missing its expected example concept: ${concept}`);
  }
  const english = lesson.blocks.flatMap((block) => block.paragraphs.en);
  const sinhala = lesson.blocks.flatMap((block) => block.paragraphs.si);
  assert(english.some((paragraph) => paragraph.length >= 70), `Fundamentals lesson ${index + 1} needs a substantive English explanation`);
  assert(sinhala.some((paragraph) => paragraph.length >= 60), `Fundamentals lesson ${index + 1} needs a substantive Sinhala explanation`);
}
check(true, "Computer & Coding Fundamentals examples and bilingual explanations match all four curriculum topics");

check(true, "Lesson content, bilingual fields, worked examples, knowledge checks and duration totals inspected");

// Every lesson contributes one course-specific assessment question. This guards
// against a course silently losing assessment coverage when lesson data changes.
for (const course of courses) {
  const lessons = lessonModule.getCourseLessons(course.slug);
  const questionCount = lessons.filter((lesson) => lesson.practice).length;
  assert(questionCount === course.lessons, `Assessment question coverage mismatch for ${course.slug}: expected ${course.lessons}, received ${questionCount}`);
  for (const lesson of lessons) {
    const practice = lesson.practice;
    if (!practice) continue;
    if (!Array.isArray(practice.options?.en) || !Array.isArray(practice.options?.si)) {
      assert(false, `Assessment options are missing or malformed for ${course.slug}/${lesson.id}`);
      continue;
    }
    assert(practice.options.en.length === practice.options.si.length, `Assessment option language mismatch for ${course.slug}/${lesson.id}`);
    assert(practice.options.en.length >= 2 && practice.options.en.every((option) => typeof option === "string" && option.trim()), `Assessment options are incomplete for ${course.slug}/${lesson.id}`);
    assert(practice.options.si.every((option) => typeof option === "string" && option.trim()), `Sinhala assessment options are incomplete for ${course.slug}/${lesson.id}`);
  }
}
check(true, "Every course has one valid bilingual assessment question per lesson");

const assessmentSlugs = Object.keys(assessments).sort();
const courseSlugs = courses.map((course) => course.slug).sort();
assert(JSON.stringify(assessmentSlugs) === JSON.stringify(courseSlugs), "Final assessments must cover every course exactly once");
for (const course of courses) {
  const task = assessments[course.slug];
  assert(task, `Missing final assessment for ${course.slug}`);
  for (const field of ["title", "brief", "deliverable"]) {
    for (const language of ["en", "si"]) assert(typeof task?.[field]?.[language] === "string" && task[field][language].trim(), `Missing ${language} assessment ${field} for ${course.slug}`);
  }
  assert(Array.isArray(task?.criteria?.en) && task.criteria.en.length === 5, `Exactly five English assessment criteria are required for ${course.slug}`);
  assert(Array.isArray(task?.criteria?.si) && task.criteria.si.length === task.criteria.en.length, `Assessment criteria translations differ for ${course.slug}`);
  assert(task.criteria.en.every((item) => typeof item === "string" && item.trim()), `Invalid English assessment criterion for ${course.slug}`);
  assert(task.criteria.si.every((item) => typeof item === "string" && item.trim()), `Invalid Sinhala assessment criterion for ${course.slug}`);
  for (const language of ["en", "si"]) {
    const criteria = task.criteria[language];
    assert(new Set(criteria).size === criteria.length, `Duplicate ${language} assessment criteria for ${course.slug}`);
    assert(criteria.every((item) => item.trim().length >= 12), `Assessment criteria need meaningful detail in ${language} for ${course.slug}`);
    assert(task.brief[language].trim().length >= 80, `Assessment brief needs substantive ${language} detail for ${course.slug}`);
    assert(task.deliverable[language].trim().length >= 60, `Assessment deliverable needs substantive ${language} detail for ${course.slug}`);
  }
  assert(task.criteria.en.every((item, index) => item !== task.criteria.si[index]), `Assessment criteria must be independently localized for ${course.slug}`);
}
check(true, "Bilingual final assessments cover all 15 courses with substantive, distinct criteria and instructions");


// Add topic-specific coverage for the four remaining generated technical courses.
// These checks ensure a lesson cannot pass merely because generic bilingual text
// and a generic code block exist: its example must reflect its curriculum topic.
const additionalCourseExampleRequirements = {
  "ai-app-development": [
    ["outputtype", "short_summary", "model"],
    ["summarize", "bullet points", "constraints"],
    ["fetch(", "/api/ai-summary", "response.json"],
    ["ai_provider_api_key", "server-only", "never expose"],
    ["required:", "summary", "tags", "validate"],
    ["relevance", "factuality", "formatvalid", "test set"],
    ["privacy", "minimize", "human review"],
    ["consent", "validate", "server", "limitations"]
  ],
  "app-development": [
    ["target devices", "accessibility", "sdk"],
    ["settingsscreen", "settings", "notifications"],
    ["selectedtab", "usestate", "back action"],
    ["loadsaveditems", "fetch(", "response.ok", "array.isarray", "saved items response"],
    ["permissions", "denial", "feature"],
    ["small screens", "keyboard", "offline"],
    ["release build", "privacy", "store listing"],
    ["navigation", "restart", "accessible"]
  ],
  "game-development": [
    ["gameconfig", "star collector", "controls"],
    ["mainscene", "player", "collectibles", "hud"],
    ["moveplayer", "speed", "direction", "number.isfinite", "minx", "maxx", "math.max"],
    ["overlaps", "left", "right", "top", "bottom"],
    ["score", "pause", "volume"],
    ["gamestate", "json.stringify", "json.parse", "number.isinteger", "typeof value.paused", "catch"],
    ["collision", "restart", "screen sizes"],
    ["objective", "responsive controls", "restart"]
  ],
  "cybersecurity": [
    ["assets", "learner accounts", "backups"],
    ["threat", "likelihood", "impact", "control"],
    ["unique accounts", "least privilege", "access removal"],
    ["https", "secure configuration", "permission"],
    ["validate input", "encode output", "protect secrets"],
    ["prepare", "detect", "contain", "recover"],
    ["necessary data", "explain", "retention"],
    ["inventory assets", "updates", "backups"]
  ]
};
for (const [courseSlug, requirements] of Object.entries(additionalCourseExampleRequirements)) {
  const lessons = lessonModule.getCourseLessons(courseSlug);
  const course = courses.find((item) => item.slug === courseSlug);
  assert(course && lessons.length === requirements.length, `${courseSlug} must retain its expected lesson sequence`);
  for (const [index, lesson] of lessons.entries()) {
    const example = lesson.blocks.map((item) => item.code ?? "").filter(Boolean).join("\n");
    const normalizedExample = example.toLowerCase();
    for (const concept of requirements[index] ?? []) {
      assert(
        normalizedExample.includes(concept.toLowerCase()),
        `${courseSlug} lesson ${index + 1} is missing its topic-specific example concept: ${concept}`
      );
    }
    const english = lesson.blocks.flatMap((item) => item.paragraphs.en);
    const sinhala = lesson.blocks.flatMap((item) => item.paragraphs.si);
    assert(
      english.some((paragraph) => paragraph.length >= 70),
      `${courseSlug} lesson ${index + 1} needs a substantive English explanation`
    );
    assert(
      sinhala.some((paragraph) => paragraph.length >= 60),
      `${courseSlug} lesson ${index + 1} needs a substantive Sinhala explanation`
    );
    assert(
      lesson.practice?.question?.en && lesson.practice?.question?.si &&
      lesson.practice?.explanation?.en && lesson.practice?.explanation?.si,
      `${courseSlug} lesson ${index + 1} needs a bilingual topic knowledge check`
    );
  }
}
check(true, "AI App, App Development, Game Development and Cybersecurity lessons have topic-specific examples and bilingual knowledge checks");

const appDevelopmentLessons = lessonModule.getCourseLessons("app-development");
const settingsToggleExample = appDevelopmentLessons[1].blocks.map((block) => block.code ?? "").join("\\n");
assert(
  settingsToggleExample.includes('accessibilityRole="switch"') &&
  settingsToggleExample.includes("accessibilityState={{ checked: notificationsEnabled }}") &&
  settingsToggleExample.includes("setNotificationsEnabled((enabled) => !enabled)"),
  "App settings toggle must expose its switch state to assistive technology and update predictably"
);
const appNavigationExample = appDevelopmentLessons[2].blocks.map((block) => block.code ?? "").join("\\n");
assert(
  (appNavigationExample.match(/accessibilityRole="button"/g) ?? []).length >= 3 &&
  appNavigationExample.includes('setSelectedTab("home")'),
  "App navigation controls must use accessible button roles and provide a Home return action"
);
check(true, "App settings and navigation examples include accessible interaction semantics");


const gameLessons = lessonModule.getCourseLessons("game-development");
const movementExample = gameLessons[2].blocks.map((block) => block.code ?? "").join("\\n");
assert(
  movementExample.includes("if (!Number.isFinite(direction)) return;") &&
  movementExample.includes("Math.max(-1, Math.min(1, direction))") &&
  movementExample.includes("Math.max(player.minX, Math.min(player.maxX"),
  "Game movement lesson must reject non-finite input, clamp direction and keep the player inside bounds"
);
const gameRestoreExample = gameLessons[5].blocks.map((block) => block.code ?? "").join("\\n");
assert(
  gameRestoreExample.includes("try {") &&
  gameRestoreExample.includes("JSON.parse(serialized)") &&
  gameRestoreExample.includes("Array.isArray(value)") &&
  gameRestoreExample.includes("Number.isInteger(value.score)") &&
  gameRestoreExample.includes("Number.isInteger(value.level)") &&
  gameRestoreExample.includes('typeof value.paused !== "boolean"') &&
  gameRestoreExample.includes("catch {") &&
  gameRestoreExample.includes("return null;"),
  "Game save-state lesson must safely parse and validate restored state before use"
);
check(true, "Game movement and saved-state examples validate untrusted values and boundary conditions");

const cybersecurityLessons = lessonModule.getCourseLessons("cybersecurity");
const accessControlExample = cybersecurityLessons[2].blocks.map((block) => block.code ?? "").join("\\n");
assert(
  accessControlExample.includes("function canReadRecord(user, record)") &&
  accessControlExample.includes('user.role === "admin"') &&
  accessControlExample.includes("user.id === record.learnerId") &&
  accessControlExample.includes('user.role === "instructor"') &&
  accessControlExample.includes('user.permissions.includes("read:course-records")') &&
  accessControlExample.includes("user.courseIds.includes(record.courseId)") &&
  accessControlExample.includes("const instructorDenied = canReadRecord(") &&
  accessControlExample.includes("const learnerDenied = canReadRecord(") &&
  accessControlExample.includes("const adminWithoutPermissionDenied = canReadRecord(") &&
  accessControlExample.includes("return false"),
  "Cybersecurity access-control lesson must demonstrate least-privilege checks and deny by default"
);
const secureDevelopmentExample = cybersecurityLessons[4].blocks.map((block) => block.code ?? "").join("\\n");
assert(
  secureDevelopmentExample.includes("function validateCourseId(value)") &&
  secureDevelopmentExample.includes("WHERE course_id = ?") &&
  secureDevelopmentExample.includes("[courseId]") &&
  secureDevelopmentExample.includes("courseTitleElement.textContent") &&
  !secureDevelopmentExample.includes("innerHTML"),
  "Cybersecurity secure-development lesson must validate input, parameterize database access and render text safely"
);
check(true, "Cybersecurity access control and secure data-handling examples are validated");

const reactApiClientExample = lessonModule.getCourseLessons("react")[6].blocks.map((block) => block.code ?? "").join(" ");
assert(/const payload = await response\.json\(\)/.test(reactApiClientExample) && /Array\.isArray\(payload\.data\)/.test(reactApiClientExample) && /return payload\.data/.test(reactApiClientExample), "React API client must validate and return the data array from the backend response envelope");
check(true, "React API client follows the shared backend response envelope");

const assessmentTopicRequirements = {
  html: ["semantic profile page", "header", "navigation", "main content", "alt text"],
  css: ["responsive information card", "media query", "keyboard focus", "contrast", "narrow phone"],
  react: ["searchable course catalogue", "search field", "category", "props", "state"],
  "computer-coding-fundamentals": ["student record", "three subject marks", "total", "average", "flowchart"],
  "node-backend": ["notes api", "routes", "validation", "authentication", "security checklist"],
  "full-stack": ["event booking", "frontend", "api", "database", "user journey"],
  "javascript-basics": ["marks calculator", "three marks", "average", "validates input", "edge cases"],
  "python-basics": ["expense summary", "list", "total", "average", "largest expense"],
  "sql-basics": ["library database", "books", "members", "primary keys", "select queries"],
  "git-github": ["repository", "commit history", "separate branch", "readme", "no secrets"],
  "advanced-javascript": ["asynchronous data dashboard", "async/await", "modules", "error handling"],
  "ai-app-development": ["teacher-approved notes", "source-grounding", "privacy", "uncertain answers", "api keys"],
  "app-development": ["mobile app", "add tasks", "selected day", "loading", "accessibility"],
  "game-development": ["2d game", "collects items", "obstacles", "collision", "win/lose"],
  "cybersecurity": ["defensive", "assets", "risks", "protective controls", "do not test or access real systems"]
};
const assessmentTopicSlugs = Object.keys(assessmentTopicRequirements).sort();
assert(
  JSON.stringify(assessmentTopicSlugs) === JSON.stringify(courseSlugs),
  "Every course must have explicit topic-specific final assessment validation"
);
for (const [courseSlug, concepts] of Object.entries(assessmentTopicRequirements)) {
  const task = assessments[courseSlug];
  const assessmentText = [task.title.en, task.brief.en, task.deliverable.en, ...task.criteria.en].join(" ").toLowerCase();
  for (const concept of concepts) {
    assert(
      assessmentText.includes(concept.toLowerCase()),
      `${courseSlug} final assessment is missing its course-specific objective: ${concept}`
    );
  }
  const sinhalaAssessmentText = [task.title.si, task.brief.si, task.deliverable.si, ...task.criteria.si].join(" ").toLowerCase();
  assert(
    sinhalaAssessmentText.length >= 180,
    `${courseSlug} final assessment needs substantive Sinhala instructions and criteria`
  );
}
check(true, "HTML, CSS, React, Fundamentals, core programming, developer workflow, Node.js, Full-Stack, AI App, App Development, Game Development and Cybersecurity final assessments match their course outcomes in both languages");


// The HTML media lesson teaches captions, so its worked video example must
// demonstrate a captions track rather than relying on prose alone.
const htmlMediaLesson = lessonModule.getCourseLessons("html").find((lesson) => lesson.id === "lesson-4");
const htmlMediaExample = htmlMediaLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  /<track\s+kind="captions"/i.test(htmlMediaExample) &&
  /srclang="en"/i.test(htmlMediaExample) &&
  /label="English"/i.test(htmlMediaExample),
  "HTML media lesson must demonstrate a labelled captions track with a language"
);
check(true, "HTML media example demonstrates a language-labelled captions track");

// The JavaScript DOM example should verify both queried elements before use.
const javascriptDomLesson = lessonModule.getCourseLessons("javascript-basics").find((lesson) => lesson.id === "lesson-6");
const javascriptDomExample = javascriptDomLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  /if\s*\(button\s*&&\s*message\)/.test(javascriptDomExample) &&
  /button\.addEventListener\("click"/.test(javascriptDomExample) &&
  /message\.textContent\s*=/.test(javascriptDomExample),
  "JavaScript DOM lesson must guard both queried elements before registering the click handler"
);
check(true, "JavaScript DOM example guards missing elements before use");

const javascriptProjectLesson = lessonModule.getCourseLessons("javascript-basics").find((lesson) => lesson.id === "lesson-8");
const javascriptProjectExample = javascriptProjectLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  /const normalizedQuery = query\.trim\(\)\.toLowerCase\(\)/.test(javascriptProjectExample) &&
  /if\s*\(!normalizedQuery\)\s*return\s*\[\]/.test(javascriptProjectExample) &&
  /includes\(normalizedQuery\)/.test(javascriptProjectExample),
  "JavaScript project search must normalize input and handle an empty query"
);

// Teach branch integration without using the protected main branch in the example.
const gitBranchLesson = lessonModule.getCourseLessons("git-github").find((lesson) => lesson.id === "lesson-2");
const gitBranchExample = gitBranchLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  /git\s+add\s+README\.md/.test(gitBranchExample) &&
  /git\s+switch\s+-c\s+review\/course-outline/.test(gitBranchExample) &&
  /git\s+merge\s+feature\/course-outline/.test(gitBranchExample) &&
  !/git\s+switch\s+main/.test(gitBranchExample),
  "Git branch lesson must stage a specific file and demonstrate integration on a separate review branch"
);
check(true, "Git branch example avoids direct integration into the protected main branch");
const gitPullRequestLessonExample = lessonModule.getCourseLessons("git-github").find((lesson) => lesson.id === "lesson-4")?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  /git\s+add\s+README\.md/.test(gitPullRequestLessonExample) &&
  /git\s+diff\s+--staged/.test(gitPullRequestLessonExample) &&
  /git\s+commit\s+-m/.test(gitPullRequestLessonExample) &&
  /git\s+push\s+-u\s+origin\s+feature\/update-readme/.test(gitPullRequestLessonExample),
  "Git pull request lesson must demonstrate staging, reviewing, committing and pushing the feature branch"
);
check(true, "Git pull request example demonstrates a complete reviewed feature-branch preparation workflow");
const gitTeamWorkflowLesson = lessonModule.getCourseLessons("git-github").find((lesson) => lesson.id === "lesson-6");
const gitTeamWorkflowExample = gitTeamWorkflowLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  /git\s+add\s+new-page\.html/.test(gitTeamWorkflowExample) &&
  /git\s+diff\s+--staged/.test(gitTeamWorkflowExample) &&
  !/git\s+add\s+\./.test(gitTeamWorkflowExample),
  "Git team workflow lesson must stage the intended file explicitly and review the staged diff"
);
check(true, "Git team workflow example uses explicit staging and a staged-diff review");

 
// The AI app lesson must handle HTTP errors and validate the response shape
// before reading model-generated summary and tag fields.
const aiApiLesson = lessonModule.getCourseLessons("ai-app-development").find((lesson) => lesson.id === "lesson-3");
const aiApiExample = aiApiLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  /if\s*\(!response\.ok\)/.test(aiApiExample) &&
  /typeof\s+result\.summary\s*!==\s*"string"/.test(aiApiExample) &&
  /Array\.isArray\(result\.tags\)/.test(aiApiExample),
  "AI app API lesson must check HTTP status and validate summary and tags before use"
);
check(true, "AI app API example checks HTTP status and validates the response shape");
const aiApiSafety = aiApiExample.toLowerCase();
assert(
  aiApiSafety.includes("text.trim()") &&
  aiApiSafety.includes("text.length > 4000") &&
  aiApiSafety.includes("try {") &&
  aiApiSafety.includes("catch (error)") &&
  aiApiSafety.includes("result.tags.every") &&
  aiApiSafety.includes("showmessage"),
  "AI app API client must bound input, handle request failures and validate every tag"
);
const aiKeyLesson = lessonModule.getCourseLessons("ai-app-development").find((lesson) => lesson.id === "lesson-4");
const aiKeyExample = aiKeyLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  aiKeyExample.includes('import "server-only"') &&
  aiKeyExample.includes("process.env.AI_PROVIDER_API_KEY") &&
  aiKeyExample.includes("if (!apiKey)") &&
  aiKeyExample.toLowerCase().includes("never expose it in an api response") &&
  aiKeyExample.includes("NEXT_PUBLIC_"),
  "AI app key lesson must demonstrate server-only secret retrieval and prevent client exposure"
);
check(true, "AI App API and secret-handling examples include bounded input, error handling and server-only credentials");

const aiStructuredLesson = lessonModule.getCourseLessons("ai-app-development").find((lesson) => lesson.id === "lesson-5");
const aiStructuredExample = aiStructuredLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  aiStructuredExample.includes("function validateSummaryOutput(value)") &&
  /typeof\s+value\.summary\s*!==\s*"string"/.test(aiStructuredExample) &&
  /Array\.isArray\(value\.tags\)/.test(aiStructuredExample) &&
  aiStructuredExample.includes("value.tags.every"),
  "AI structured-output lesson must demonstrate executable summary and tag validation"
);
check(true, "AI structured-output example rejects invalid object, summary and tag values");


 
// The mobile app example must stop on a failed HTTP response before parsing it.
const mobileApiLesson = lessonModule.getCourseLessons("app-development").find((lesson) => lesson.id === "lesson-4");
const mobileApiExample = mobileApiLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  /if\s*\(!response\.ok\)/.test(mobileApiExample) &&
  /const\s+items\s*=\s*await\s+response\.json\(\)/.test(mobileApiExample) &&
  /Array\.isArray\(items\)/.test(mobileApiExample) &&
  /return\s+items/.test(mobileApiExample),
  "Mobile app API lesson must check HTTP status, parse the response and validate the saved-items array"
);
check(true, "Mobile app API example checks HTTP status and validates the response data shape");

// The mobile settings lesson must demonstrate a real stateful and accessible
// switch instead of a decorative pressable or console-only action.
const mobileSettingsLesson = lessonModule.getCourseLessons("app-development").find((lesson) => lesson.id === "lesson-2");
const mobileSettingsExample = mobileSettingsLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  mobileSettingsExample.includes("useState(true)") &&
  /accessibilityRole="switch"/.test(mobileSettingsExample) &&
  /accessibilityState=\{\{\s*checked:\s*notificationsEnabled\s*\}\}/.test(mobileSettingsExample) &&
  /setNotificationsEnabled\(\(enabled\) => !enabled\)/.test(mobileSettingsExample) &&
  mobileSettingsExample.includes('notificationsEnabled ? "On" : "Off"') &&
  !mobileSettingsExample.includes("console.log"),
  "Mobile settings lesson must demonstrate a stateful accessible notifications switch"
);
check(true, "Mobile settings example exposes accessible state and a working toggle");

const mobilePermissionLesson = lessonModule.getCourseLessons("app-development").find((lesson) => lesson.id === "lesson-5");
const mobilePermissionExample = mobilePermissionLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  mobilePermissionExample.includes("await requestPermission()") &&
  mobilePermissionExample.includes('permission !== "granted"') &&
  mobilePermissionExample.includes("return false;") &&
  mobilePermissionExample.includes("catch {"),
  "Mobile permissions lesson must request access at feature use and handle denial or failure"
);
const mobileTestingLesson = lessonModule.getCourseLessons("app-development").find((lesson) => lesson.id === "lesson-6");
const mobileTestingExample = mobileTestingLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  mobileTestingExample.includes("checkSmallScreen") &&
  mobileTestingExample.includes("checkLargeText") &&
  mobileTestingExample.includes("checkEmptyState") &&
  mobileTestingExample.includes("checkOfflineRecovery"),
  "Mobile testing lesson must cover screen size, large text, empty states and offline recovery"
);
const mobileReleaseLesson = lessonModule.getCourseLessons("app-development").find((lesson) => lesson.id === "lesson-7");
const mobileReleaseExample = mobileReleaseLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  mobileReleaseExample.includes("permissionsReviewed") &&
  mobileReleaseExample.includes("privacyNoticeReviewed") &&
  mobileReleaseExample.includes("releaseBuildTested") &&
  mobileReleaseExample.includes("Object.values(releaseChecklist).every(Boolean)"),
  "Mobile release lesson must track explicit readiness checks without claiming completion"
);
const mobileAcceptanceLesson = lessonModule.getCourseLessons("app-development").find((lesson) => lesson.id === "lesson-8");
const mobileAcceptanceExample = mobileAcceptanceLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  mobileAcceptanceExample.includes("navigationWorks") &&
  mobileAcceptanceExample.includes("dataRestoresAfterRestart") &&
  mobileAcceptanceExample.includes("errorsHaveHelpfulMessages") &&
  mobileAcceptanceExample.includes("controlsHaveAccessibleLabels"),
  "Mobile app acceptance lesson must verify navigation, persistence, errors and accessibility"
);
check(true, "App Development permission, testing, release checklist and acceptance examples are covered");


// The Python file lesson should demonstrate exclusive creation so practice
// does not silently replace an existing file.
const pythonFileLesson = lessonModule.getCourseLessons("python-basics").find((lesson) => lesson.id === "lesson-6");
const pythonFileExample = pythonFileLesson?.blocks.map((block) => block.code ?? "").join("\\n") ?? "";
assert(
  pythonFileExample.includes('path.open("x", encoding="utf-8")') &&
  pythonFileExample.includes("file.write(") &&
  !pythonFileExample.includes("path.write_text("),
  "Python file lesson must use exclusive file creation rather than silently overwriting an existing file"
);
check(true, "Python file example avoids silently overwriting an existing practice file");

 
// Python's final two lessons should demonstrate object construction and
// defensive handling of reusable functions, not only generic code snippets.
const pythonClassLesson = lessonModule.getCourseLessons("python-basics").find((lesson) => lesson.id === "lesson-7");
const pythonClassExample = pythonClassLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  /class\s+Learner\s*:/.test(pythonClassExample) &&
  /def\s+__init__\s*\(/.test(pythonClassExample) &&
  /self\.name\s*=/.test(pythonClassExample) &&
  /def\s+introduce\s*\(/.test(pythonClassExample) &&
  /Learner\(["']Nimal["']\)\.introduce\(\)/.test(pythonClassExample),
  "Python class lesson must demonstrate initialization, instance state, a method and object use"
);
check(true, "Python class example demonstrates object initialization and method use");

const pythonTestingLesson = lessonModule.getCourseLessons("python-basics").find((lesson) => lesson.id === "lesson-8");
const pythonTestingExample = pythonTestingLesson?.blocks.map((block) => block.code ?? "").join("\n") ?? "";
assert(
  /def\s+average\s*\(values\)/.test(pythonTestingExample) &&
  /not\s+values\s*:/.test(pythonTestingExample) &&
  /raise\s+ValueError/.test(pythonTestingExample) &&
  /average\(\[70,\s*80,\s*90\]\)/.test(pythonTestingExample),
  "Python final lesson must demonstrate a reusable function, empty-input validation and a representative call"
);
check(true, "Python final example validates empty input before calculating an average");
assert(
  pythonTestingExample.includes("import math") &&
  pythonTestingExample.includes("isinstance(values, list)") &&
  pythonTestingExample.includes("isinstance(value, bool)") &&
  pythonTestingExample.includes("not isinstance(value, (int, float))") &&
  pythonTestingExample.includes("math.isfinite(value)") &&
  /raise TypeError/.test(pythonTestingExample),
  "Python average example must reject non-numeric, boolean and non-finite values before calculation"
);
check(true, "Python average example validates numeric inputs and rejects non-finite values");


if (failures.length) {
  console.error(`Academy data validation failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Academy data validation passed: ${checks.length} groups of checks, ${courses.length} courses, ${courses.reduce((sum, course) => sum + course.lessons, 0)} declared lessons, and ${assessmentSlugs.length} final assessments.`);
}
