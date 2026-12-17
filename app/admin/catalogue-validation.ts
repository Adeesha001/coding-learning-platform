type BilingualText = { en: string; si: string };
type CatalogueCourse = { slug: string; lessons: number; curriculum: { en: string[]; si: string[] } };
type CatalogueLesson = { title: BilingualText; blocks: Array<{ heading: BilingualText; paragraphs: { en: string[]; si: string[] } }> };

export function countCurriculumMismatches(courses: CatalogueCourse[], getLessons: (slug: string) => CatalogueLesson[]): number {
  return courses.filter((course) => {
    const lessons = getLessons(course.slug);
    return course.curriculum.en.length !== course.lessons ||
      course.curriculum.si.length !== course.lessons ||
      lessons.length !== course.lessons ||
      lessons.some((lesson) =>
        !lesson.title.en.trim() || !lesson.title.si.trim() ||
        lesson.blocks.length === 0 ||
        lesson.blocks.some((block) =>
          !block.heading.en.trim() || !block.heading.si.trim() ||
          block.paragraphs.en.length === 0 || block.paragraphs.si.length === 0 ||
          block.paragraphs.en.some((paragraph) => !paragraph.trim()) ||
          block.paragraphs.si.some((paragraph) => !paragraph.trim())
        )
      );
  }).length;
}
