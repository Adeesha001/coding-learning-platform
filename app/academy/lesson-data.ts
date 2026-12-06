import type { Language } from "@/app/i18n/translations";

export type LessonBlock = {
  heading: { en: string; si: string };
  paragraphs: { en: string[]; si: string[] };
  code?: string;
  note?: { en: string; si: string };
};

export type Lesson = {
  id: string;
  title: { en: string; si: string };
  duration: string;
  blocks: LessonBlock[];
  nextStep: { en: string; si: string };
};

const htmlLessons: Lesson[] = [
  {
    id: "lesson-1",
    title: { en: "How a web page is structured", si: "වෙබ් පිටුවක ව්‍යුහය" },
    duration: "8 min",
    blocks: [
      {
        heading: { en: "What is HTML?", si: "HTML යනු කුමක්ද?" },
        paragraphs: {
          en: ["HTML stands for HyperText Markup Language. It describes the meaning and structure of content on a web page.", "A browser reads HTML elements and uses them to display headings, paragraphs, links, images and other content."],
          si: ["HTML යනු HyperText Markup Language යන්නයි. වෙබ් පිටුවක අන්තර්ගතයේ අර්ථය සහ ව්‍යුහය විස්තර කිරීමට එය භාවිත වේ.", "Browser එක HTML Elements කියවා ශීර්ෂ, ඡේද, සබැඳි, රූප සහ වෙනත් අන්තර්ගත පෙන්වයි."]
        }
      },
      {
        heading: { en: "Elements and tags", si: "Elements සහ Tags" },
        paragraphs: {
          en: ["Most HTML elements use an opening tag, content and a closing tag. The tags tell the browser what the content represents.", "For example, a paragraph uses the p element. Some elements, such as img, do not wrap text content."],
          si: ["බොහෝ HTML Elements සඳහා ආරම්භක Tag එකක්, අන්තර්ගතය සහ අවසාන Tag එකක් ඇත. අන්තර්ගතයෙන් නිරූපණය වන්නේ කුමක්දැයි Browser එකට Tags මඟින් දන්වයි.", "උදාහරණයක් ලෙස ඡේදයක් සඳහා p Element එක භාවිත කරයි. img වැනි Elements තුළ පෙළ අන්තර්ගතයක් වට කරන්නේ නැත."]
        },
        code: "<p>This is a paragraph.</p>\n<h1>This is a heading</h1>"
      },
      {
        heading: { en: "A simple page", si: "සරල වෙබ් පිටුවක්" },
        paragraphs: {
          en: ["A complete HTML document normally includes a doctype, an html element, a head section for page information and a body section for visible content.", "Keep your structure clear and use elements according to their meaning."],
          si: ["සම්පූර්ණ HTML ලේඛනයක සාමාන්‍යයෙන් doctype එකක්, html Element එකක්, පිටුවේ තොරතුරු සඳහා head කොටසක් සහ පෙනෙන අන්තර්ගතය සඳහා body කොටසක් ඇත.", "ව්‍යුහය පැහැදිලිව තබාගෙන අර්ථයට ගැළපෙන Elements භාවිත කරන්න."]
        },
        code: "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <title>My first page</title>\n  </head>\n  <body>\n    <h1>Hello, web!</h1>\n    <p>My first page.</p>\n  </body>\n</html>"
      }
    ],
    nextStep: { en: "Next, explore the basic HTML document structure and create your own small page.", si: "ඊළඟට HTML ලේඛනයක මූලික ව්‍යුහය අධ්‍යයනය කර ඔබේ කුඩා පිටුව සාදන්න." }
  },
  {
    id: "lesson-2",
    title: { en: "Your first HTML document", si: "ඔබේ පළමු HTML ලේඛනය" },
    duration: "9 min",
    blocks: [
      {
        heading: { en: "The document declaration", si: "ලේඛන ප්‍රකාශය" },
        paragraphs: {
          en: ["The doctype declaration tells the browser to use modern HTML standards. It is placed at the very beginning of the document.", "The html element contains the whole page. The lang attribute helps browsers and assistive technology identify the page language."],
          si: ["doctype ප්‍රකාශය මඟින් නවීන HTML ප්‍රමිතීන් භාවිත කරන ලෙස Browser එකට දන්වයි. එය ලේඛනයේ ආරම්භයේම තබයි.", "html Element එක තුළ මුළු පිටුවම අඩංගු වේ. lang Attribute එක මඟින් පිටුවේ භාෂාව හඳුනාගැනීමට Browser සහ සහායක තාක්ෂණවලට උපකාරී වේ."]
        },
        code: "<!doctype html>\n<html lang=\"si\">\n</html>"
      },
      {
        heading: { en: "Head and body", si: "Head සහ Body" },
        paragraphs: {
          en: ["The head contains information about the document, such as its title and character encoding. Most of this information is not displayed as page content.", "The body contains the content people see and interact with."],
          si: ["head කොටස තුළ පිටුවේ Title සහ අක්ෂර Encoding වැනි ලේඛන තොරතුරු අඩංගු වේ. මේවා බොහෝවිට පිටුවේ අන්තර්ගතය ලෙස පෙන්වන්නේ නැත.", "body කොටස තුළ පරිශීලකයන් දකින සහ භාවිත කරන අන්තර්ගතය අඩංගු වේ."]
        },
        code: "<head>\n  <meta charset=\"UTF-8\">\n  <title>My website</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n</body>"
      },
      {
        heading: { en: "Put the pieces together", si: "කොටස් එකට සම්බන්ධ කරමු" },
        paragraphs: {
          en: ["Create a file named index.html and add the document structure shown below. Open the file in a browser to view the result.", "The title appears in the browser tab, while the heading and paragraph appear in the page."],
          si: ["index.html නමින් ගොනුවක් සාදා පහත ව්‍යුහය එයට එක් කරන්න. ප්‍රතිඵලය බැලීමට එම ගොනුව Browser එකකින් විවෘත කරන්න.", "Title එක Browser Tab එකේ පෙන්වන අතර Heading සහ Paragraph පිටුව තුළ පෙන්වයි."]
        },
        code: "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My website</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n  <p>I am learning HTML.</p>\n</body>\n</html>"
      }
    ],
    nextStep: { en: "Continue by adding headings, paragraphs and links to your page.", si: "ඔබේ පිටුවට ශීර්ෂ, ඡේද සහ සබැඳි එක් කරමින් ඉදිරියට යන්න." }
  },
  {
    id: "lesson-3",
    title: { en: "Headings, paragraphs and links", si: "ශීර්ෂ, ඡේද සහ සබැඳි" },
    duration: "8 min",
    blocks: [
      {
        heading: { en: "Headings create a hierarchy", si: "ශීර්ෂ මඟින් අනුපිළිවෙළක් සකසයි" },
        paragraphs: {
          en: ["HTML provides six heading levels, from h1 to h6. Use them to organize sections, not simply to make text look bigger.", "A page should normally have one clear main heading, followed by headings for its sections."],
          si: ["HTML තුළ h1 සිට h6 දක්වා ශීර්ෂ මට්ටම් හයක් ඇත. පෙළ විශාල කිරීමට පමණක් නොව කොටස් සංවිධානය කිරීමට ඒවා භාවිත කරන්න.", "පිටුවක ප්‍රධාන ශීර්ෂයක් සහ ඉන්පසු අදාළ කොටස් සඳහා ශීර්ෂ තිබීම සුදුසුය."]
        },
        code: "<h1>My website</h1>\n<h2>About me</h2>\n<h3>My interests</h3>"
      },
      {
        heading: { en: "Paragraphs and links", si: "ඡේද සහ සබැඳි" },
        paragraphs: {
          en: ["Use the p element for paragraphs. Use the a element to create a link. Its href attribute specifies the destination.", "Link text should clearly describe where the link goes. This helps everyone understand the purpose of the link."],
          si: ["ඡේද සඳහා p Element එක භාවිත කරන්න. සබැඳියක් සෑදීමට a Element එක භාවිත කරයි. එහි href Attribute එකෙන් ගමනාන්තය සඳහන් කරයි.", "සබැඳියේ පෙළ එය ගෙනයන ස්ථානය පැහැදිලි කළ යුතුය."]
        },
        code: "<p>I am learning to build websites.</p>\n<a href=\"https://example.com\">Visit an example site</a>"
      },
      {
        heading: { en: "Try a small profile page", si: "කුඩා Profile පිටුවක් සාදන්න" },
        paragraphs: {
          en: ["Combine a main heading, a section heading, two paragraphs and one link. Save the file as index.html and open it in your browser.", "Check that your headings follow a sensible order and that your link has a useful destination."],
          si: ["ප්‍රධාන ශීර්ෂයක්, අනු ශීර්ෂයක්, ඡේද දෙකක් සහ සබැඳියක් එකතු කරන්න. index.html ලෙස සුරැක Browser එකෙන් විවෘත කරන්න.", "ශීර්ෂ නිවැරදි අනුපිළිවෙළට තිබේද සහ සබැඳියට සුදුසු ගමනාන්තයක් තිබේදැයි පරීක්ෂා කරන්න."]
        },
        code: "<h1>My profile</h1>\n<h2>About me</h2>\n<p>I am learning web development.</p>\n<p>This is my first profile page.</p>\n<a href=\"https://example.com\">Learn more</a>"
      }
    ],
    nextStep: { en: "You have completed the HTML preview. Explore the next course or continue when the full learning path is available.", si: "ඔබ HTML පෙරදසුන සම්පූර්ණ කළා. ඊළඟ පාඨමාලාව බලන්න, නැතිනම් සම්පූර්ණ ඉගෙනුම් මඟ ලබාදෙන විට ඉදිරියට යන්න." }
  }
];

export function getLesson(courseSlug: string, lessonId: string): Lesson | undefined {
  if (courseSlug !== "html") return undefined;
  return htmlLessons.find((lesson) => lesson.id === lessonId);
}

export function getCourseLessons(courseSlug: string): Lesson[] {
  return courseSlug === "html" ? htmlLessons : [];
}

export function lessonText<T extends { en: string; si: string }>(value: T, language: Language) {
  return value[language];
}
