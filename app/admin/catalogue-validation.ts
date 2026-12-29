type BilingualText = { en: string; si: string };
type CatalogueCourse = { slug: string; lessons: number; curriculum: { en: string[]; si: string[] } };
type CataloguePractice = {
  question: BilingualText;
  options: { en: string[]; si: string[] };
  answerIndex: number;
  explanation: BilingualText;
};
type CatalogueLesson = {
  title: BilingualText;
  blocks: Array<{
    heading: BilingualText;
    paragraphs: { en: string[]; si: string[] };
    code?: string;
  }>;
  practice?: CataloguePractice;
};

function isNonEmptyText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function hasBilingualText(value: unknown, minimumEn: number, minimumSi: number): value is BilingualText {
  if (!value || typeof value !== "object") return false;
  const text = value as Partial<BilingualText>;
  return typeof text.en === "string" && text.en.trim().length >= minimumEn &&
    typeof text.si === "string" && text.si.trim().length >= minimumSi;
}

function hasValidParagraphs(value: unknown): value is { en: string[]; si: string[] } {
  if (!value || typeof value !== "object") return false;
  const paragraphs = value as { en?: unknown; si?: unknown };
  return Array.isArray(paragraphs.en) && Array.isArray(paragraphs.si) &&
    paragraphs.en.length > 0 && paragraphs.si.length > 0 &&
    paragraphs.en.every(isNonEmptyText) && paragraphs.si.every(isNonEmptyText);
}

function hasValidPractice(value: unknown): value is CataloguePractice {
  if (!value || typeof value !== "object") return false;
  const practice = value as Partial<CataloguePractice>;
  if (!hasBilingualText(practice.question, 12, 8) ||
      !hasBilingualText(practice.explanation, 20, 12) ||
      !practice.options || typeof practice.options !== "object") return false;

  const options = practice.options as { en?: unknown; si?: unknown };
  if (!Array.isArray(options.en) || !Array.isArray(options.si) ||
      options.en.length < 2 || options.en.length !== options.si.length ||
      !options.en.every(isNonEmptyText) || !options.si.every(isNonEmptyText)) return false;

  const normalizedEn = options.en.map((option) => option.trim().replace(/\s+/g, " ").toLocaleLowerCase());
  const normalizedSi = options.si.map((option) => option.trim().replace(/\s+/g, " ").toLocaleLowerCase());
  return new Set(normalizedEn).size === normalizedEn.length &&
    new Set(normalizedSi).size === normalizedSi.length &&
    Number.isInteger(practice.answerIndex) &&
    (practice.answerIndex as number) >= 0 &&
    (practice.answerIndex as number) < options.en.length;
}

export function countCurriculumMismatches(courses: CatalogueCourse[], getLessons: (slug: string) => CatalogueLesson[]): number {
  return courses.filter((course) => {
    if (!course || !course.curriculum ||
        !Array.isArray(course.curriculum.en) || !Array.isArray(course.curriculum.si) ||
        !course.curriculum.en.every(isNonEmptyText) || !course.curriculum.si.every(isNonEmptyText) ||
        !Number.isInteger(course.lessons) || course.lessons < 1) return true;

    const lessons = getLessons(course.slug);
    if (!Array.isArray(lessons) ||
        course.curriculum.en.length !== course.lessons ||
        course.curriculum.si.length !== course.lessons ||
        lessons.length !== course.lessons) return true;

    return lessons.some((lesson) => {
      if (!lesson || typeof lesson !== "object" ||
          !hasBilingualText(lesson.title, 1, 1) ||
          !Array.isArray(lesson.blocks) || lesson.blocks.length === 0 ||
          !hasValidPractice(lesson.practice)) return true;

      let hasWorkedExample = false;
      let hasSubstantiveEnglish = false;
      let hasSubstantiveSinhala = false;

      for (const block of lesson.blocks) {
        if (!block || typeof block !== "object" ||
            !hasBilingualText(block.heading, 1, 1) ||
            !hasValidParagraphs(block.paragraphs)) return true;

        if (typeof block.code === "string" && block.code.trim().length >= 25) hasWorkedExample = true;
        if (block.paragraphs.en.some((paragraph) => paragraph.trim().length >= 70)) hasSubstantiveEnglish = true;
        if (block.paragraphs.si.some((paragraph) => paragraph.trim().length >= 60)) hasSubstantiveSinhala = true;
      }

      return !hasWorkedExample || !hasSubstantiveEnglish || !hasSubstantiveSinhala;
    });
  }).length;
}
