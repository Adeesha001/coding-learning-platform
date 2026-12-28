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

export function countCurriculumMismatches(courses: CatalogueCourse[], getLessons: (slug: string) => CatalogueLesson[]): number {
  return courses.filter((course) => {
    const lessons = getLessons(course.slug);
    return course.curriculum.en.length !== course.lessons ||
      course.curriculum.si.length !== course.lessons ||
      lessons.length !== course.lessons ||
      lessons.some((lesson) =>
        !lesson.title.en.trim() || !lesson.title.si.trim() ||
        lesson.blocks.length === 0 ||
        !lesson.blocks.some((block) => typeof block.code === "string" && block.code.trim().length >= 25) ||
        !lesson.practice ||
        !lesson.blocks.some((block) => block.paragraphs.en.some((paragraph) => paragraph.trim().length >= 70)) ||
        !lesson.blocks.some((block) => block.paragraphs.si.some((paragraph) => paragraph.trim().length >= 60)) ||
        lesson.blocks.some((block) =>
          !block.heading.en.trim() || !block.heading.si.trim() ||
          block.paragraphs.en.length === 0 || block.paragraphs.si.length === 0 ||
          block.paragraphs.en.some((paragraph) => !paragraph.trim()) ||
          block.paragraphs.si.some((paragraph) => !paragraph.trim())
        ) ||
        (lesson.practice !== undefined && (
          typeof lesson.practice.question?.en !== "string" ||
          lesson.practice.question.en.trim().length < 12 ||
          typeof lesson.practice.question?.si !== "string" ||
          lesson.practice.question.si.trim().length < 8 ||
          typeof lesson.practice.explanation?.en !== "string" ||
          lesson.practice.explanation.en.trim().length < 20 ||
          typeof lesson.practice.explanation?.si !== "string" ||
          lesson.practice.explanation.si.trim().length < 12 ||
          lesson.practice.options.en.length < 2 ||
          lesson.practice.options.en.length !== lesson.practice.options.si.length ||
          lesson.practice.options.en.some((option) => typeof option !== "string" || !option.trim()) ||
          lesson.practice.options.si.some((option) => typeof option !== "string" || !option.trim()) ||
          new Set(lesson.practice.options.en.map((option) => option.trim().replace(/\s+/g, " ").toLocaleLowerCase())).size !== lesson.practice.options.en.length ||
          new Set(lesson.practice.options.si.map((option) => option.trim().replace(/\s+/g, " ").toLocaleLowerCase())).size !== lesson.practice.options.si.length ||
          !Number.isInteger(lesson.practice.answerIndex) ||
          lesson.practice.answerIndex < 0 ||
          lesson.practice.answerIndex >= lesson.practice.options.en.length
        ))
      );
  }).length;
}
