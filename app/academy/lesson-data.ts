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
  practice?: {
    question: { en: string; si: string };
    options: { en: string[]; si: string[] };
    answerIndex: number;
    explanation: { en: string; si: string };
  };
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

  {
    id: "lesson-4",
    title: { en: "Images and media", si: "රූප සහ මාධ්‍ය" },
    duration: "10 min",
    blocks: [
      { heading: { en: "Adding images", si: "රූප එක් කිරීම" }, paragraphs: {
        en: ["The img element places an image in a page. Its src attribute points to the image resource and its alt attribute provides a text alternative that communicates the image's purpose.", "Use meaningful alternative text for informative images. Use an empty alt attribute for purely decorative images so assistive technology can skip them."],
        si: ["img Element එක මඟින් පිටුවකට රූපයක් එක් කරයි. src Attribute එක රූප ගොනුව දක්වන අතර alt Attribute එක රූපයේ අර්ථය පැහැදිලි කරන පෙළ විකල්පයක් සපයයි.", "තොරතුරු ලබාදෙන රූප සඳහා අර්ථවත් alt පෙළක් යොදන්න. අලංකාරයට පමණක් ඇති රූප සඳහා හිස් alt Attribute එකක් භාවිත කළ හැකියි."]
      }, code: "<img src=\"images/sunrise.jpg\" alt=\"Sunrise over the sea\">" },
      { heading: { en: "Audio and video", si: "Audio සහ Video" }, paragraphs: {
        en: ["The audio and video elements can embed media in a web page. The controls attribute gives visitors built-in playback controls.", "Provide captions or transcripts when appropriate, and avoid starting sound automatically. Check that media files are optimized and that visitors can understand the content without relying on sound alone."],
        si: ["audio සහ video Elements මඟින් වෙබ් පිටුවකට මාධ්‍ය එක් කළ හැකියි. controls Attribute එක මඟින් භාවිත කරන්නන්ට Play සහ Pause වැනි පාලන ලබාදෙයි.", "අවශ්‍ය විට Captions හෝ Transcripts සපයන්න. ශබ්දය ස්වයංක්‍රීයව ආරම්භ කිරීමෙන් වළකින්න."]
      }, code: "<video controls width=\"480\">\n  <source src=\"lesson.mp4\" type=\"video/mp4\">\n  Your browser does not support video.\n</video>" },
      { heading: { en: "Practice", si: "පුහුණුව" }, paragraphs: {
        en: ["Add one informative image to your profile page and write alt text that explains what the image shows. If you add a video, include controls."],
        si: ["ඔබේ Profile පිටුවට තොරතුරු ලබාදෙන රූපයක් එක් කර එහි පෙන්වන්නේ කුමක්දැයි පැහැදිලි කරන alt පෙළක් ලියන්න. Video එකක් එක් කරන්නේ නම් controls භාවිත කරන්න."]
      } }
    ],
    practice: {
      question: { en: "Which attribute provides a text alternative for an image?", si: "රූපයකට පෙළ විකල්පයක් ලබාදෙන්නේ කුමන Attribute එකද?" },
      options: { en: ["src", "alt", "width"], si: ["src", "alt", "width"] },
      answerIndex: 1,
      explanation: { en: "The alt attribute communicates the image's meaning when it cannot be seen.", si: "රූපය දැකිය නොහැකි අවස්ථාවල එහි අර්ථය ලබාදීමට alt Attribute එක භාවිත වේ." }
    },
    nextStep: { en: "Next, organize structured information with tables and collect input with forms.", si: "ඊළඟට Tables මඟින් තොරතුරු සංවිධානය කර Forms මඟින් Input ලබාගන්නා ආකාරය ඉගෙන ගන්න." }
  },
  {
    id: "lesson-5",
    title: { en: "Tables and forms", si: "වගු සහ පෝරම" },
    duration: "10 min",
    blocks: [
      { heading: { en: "Organizing data in tables", si: "වගු තුළ දත්ත සංවිධානය" }, paragraphs: {
        en: ["Use a table for information that has a meaningful row-and-column relationship, such as a timetable. The table element contains rows, while th identifies header cells and td identifies data cells.", "Use a caption to describe the table. For larger tables, group header, body and footer rows where that improves clarity."],
        si: ["කාලසටහනක් වැනි පේළි සහ තීරු අතර අර්ථවත් සම්බන්ධතාවක් ඇති දත්ත සඳහා Table භාවිත කරන්න. tr මඟින් පේළියක්ද, th මඟින් ශීර්ෂ කොටුවක්ද, td මඟින් දත්ත කොටුවක්ද දක්වයි.", "Table එකේ අරමුණ පැහැදිලි කිරීමට caption එකක් එක් කරන්න."]
      }, code: "<table>\n  <caption>Weekly study plan</caption>\n  <tr><th>Day</th><th>Subject</th></tr>\n  <tr><td>Monday</td><td>Science</td></tr>\n</table>" },
      { heading: { en: "Collecting information with forms", si: "Forms මඟින් තොරතුරු ලබාගැනීම" }, paragraphs: {
        en: ["A form groups controls that collect information. Common controls include input, textarea, select and button. Give each control a clear label so visitors know what information is expected.", "Choose an appropriate input type, such as email for an email address. The required attribute can indicate that a value must be supplied, but server-side validation is still necessary when data is submitted."],
        si: ["Form එකක් යනු තොරතුරු ලබාගැනීමට භාවිත කරන Controls එකතුවකි. input, textarea, select සහ button පොදු Controls වේ. ලබාදිය යුතු තොරතුරු පැහැදිලි කිරීමට සෑම Control එකකටම Label එකක් යොදන්න.", "Email ලිපිනයක් සඳහා email වැනි සුදුසු Input Type එකක් තෝරන්න. required Attribute එකක් තිබුණත් Server පැත්තේ Validation කිරීමද අවශ්‍ය වේ."]
      }, code: "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n  <button type=\"submit\">Send</button>\n</form>" },
      { heading: { en: "Practice", si: "පුහුණුව" }, paragraphs: {
        en: ["Create a small timetable with a caption and header cells. Then create a form with a labelled name field and an email field. Do not collect information you do not need."],
        si: ["Caption සහ Header Cells සහිත කුඩා කාලසටහනක් සාදන්න. ඉන්පසු Label කළ Name Field සහ Email Field සහිත Form එකක් සාදන්න. අවශ්‍ය නොවන තොරතුරු එකතු නොකරන්න."]
      } }
    ],
    practice: {
      question: { en: "Which element is used for a table header cell?", si: "Table එකක ශීර්ෂ කොටුවක් සඳහා භාවිත කරන Element එක කුමක්ද?" },
      options: { en: ["td", "th", "tr"], si: ["td", "th", "tr"] },
      answerIndex: 1,
      explanation: { en: "The th element marks a header cell; td marks an ordinary data cell.", si: "th මඟින් ශීර්ෂ කොටුවක්ද td මඟින් සාමාන්‍ය දත්ත කොටුවක්ද දක්වයි." }
    },
    nextStep: { en: "Next, use semantic elements and accessibility practices to make pages clearer for everyone.", si: "ඊළඟට Semantic Elements සහ Accessibility ක්‍රම භාවිතයෙන් සැමට පැහැදිලි පිටු සාදන්න." }
  },
  {
    id: "lesson-6",
    title: { en: "Semantic HTML, accessibility and a page project", si: "Semantic HTML, ප්‍රවේශතාව සහ පිටු ව්‍යාපෘතිය" },
    duration: "10 min",
    blocks: [
      { heading: { en: "Meaningful page regions", si: "අර්ථවත් පිටු කොටස්" }, paragraphs: {
        en: ["Semantic HTML elements describe the role of a section. Use header for introductory content, nav for important navigation, main for the page's main content, section for a themed group and footer for closing information.", "Semantic elements make page structure easier to understand for browsers, developers and assistive technology. Choose elements for their meaning rather than their default appearance."],
        si: ["Semantic HTML Elements මඟින් පිටුවක කොටසක කාර්යය විස්තර කරයි. ආරම්භක තොරතුරු සඳහා header, Navigation සඳහා nav, ප්‍රධාන අන්තර්ගතය සඳහා main, අදාළ කොටසක් සඳහා section සහ අවසාන තොරතුරු සඳහා footer භාවිත කරන්න.", "මෙම Elements මඟින් Browser, Developers සහ සහායක තාක්ෂණ සඳහා පිටු ව්‍යුහය තේරුම් ගැනීම පහසු කරයි."]
      }, code: "<header><h1>My site</h1></header>\n<nav><a href=\"/\">Home</a></nav>\n<main>\n  <section><h2>About</h2><p>Welcome.</p></section>\n</main>\n<footer>Contact information</footer>" },
      { heading: { en: "Accessible HTML habits", si: "ප්‍රවේශතාවයට උපකාරී HTML පුරුදු" }, paragraphs: {
        en: ["Use headings in a logical order, provide labels for form controls, write useful link text and include text alternatives for meaningful images.", "Make sure interactive controls can be reached and used with a keyboard. Do not communicate important information through color alone."],
        si: ["ශීර්ෂ තාර්කික අනුපිළිවෙළට යොදන්න, Form Controls සඳහා Labels ලබාදෙන්න, අර්ථවත් Link Text ලියන්න සහ තොරතුරු ලබාදෙන රූප සඳහා Text Alternatives එක් කරන්න.", "Keyboard එකෙන් Interactive Controls භාවිත කළ හැකි බව තහවුරු කරන්න. වැදගත් තොරතුරු වර්ණයෙන් පමණක් පෙන්වන්න එපා."]
      } },
      { heading: { en: "Build a complete page", si: "සම්පූර්ණ පිටුවක් සාදන්න" }, paragraphs: {
        en: ["Create a small information page using a header, navigation, main content, one section, a meaningful image with alt text and a footer. Add a clear heading hierarchy and test every link and form control.", "Review the page for missing labels, unclear link text and keyboard access. This project brings together the HTML structure and elements from the course."],
        si: ["Header, Navigation, Main Content, Section එකක්, alt Text සහිත අර්ථවත් Image එකක් සහ Footer එකක් භාවිතයෙන් කුඩා තොරතුරු පිටුවක් සාදන්න. පැහැදිලි Heading අනුපිළිවෙළක් යොදා සෑම Link සහ Form Control එකක්ම පරීක්ෂා කරන්න.", "Labels අඩුද, Link Text අපැහැදිලිද සහ Keyboard භාවිත කළ හැකිදැයි පරීක්ෂා කරන්න."]
      }, code: "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>My project</title></head>\n<body>\n  <header><h1>My information page</h1></header>\n  <nav><a href=\"#about\">About</a></nav>\n  <main><section id=\"about\"><h2>About</h2><p>Welcome.</p></section></main>\n  <footer>Made for learning</footer>\n</body>\n</html>" }
    ],
    practice: {
      question: { en: "Which element should contain the page's primary content?", si: "පිටුවේ ප්‍රධාන අන්තර්ගතය අඩංගු කළ යුත්තේ කුමන Element එක තුළද?" },
      options: { en: ["main", "footer", "aside"], si: ["main", "footer", "aside"] },
      answerIndex: 0,
      explanation: { en: "The main element identifies the primary content of the page.", si: "main Element එක මඟින් පිටුවේ ප්‍රධාන අන්තර්ගතය හඳුන්වයි." }
    },
    nextStep: { en: "You have completed the HTML Essentials course. Review all six lessons and complete the course assessment when it is available.", si: "ඔබ HTML මූලික පාඨමාලාව සම්පූර්ණ කළා. පාඩම් හයම නැවත බලා පාඨමාලා ඇගයීම ලබාගත හැකි විට එය සම්පූර්ණ කරන්න." }
  },
];

const fundamentalsLessons: Lesson[] = [
  {
    id: "lesson-1",
    title: { en: "What is a computer?", si: "පරිගණකයක් යනු කුමක්ද?" },
    duration: "10 min",
    blocks: [
      { heading: { en: "A computer processes information", si: "පරිගණකයක් තොරතුරු සකසයි" }, paragraphs: {
        en: ["A computer is an electronic device that accepts data, processes it according to instructions, stores information and produces output.", "A simple way to remember this is Input → Process → Output. For example, when you add two numbers using a calculator app, the numbers are input, the calculation is processing and the answer is output."],
        si: ["පරිගණකයක් යනු දත්ත ලබාගෙන, උපදෙස් අනුව ඒවා සකසා, තොරතුරු ගබඩා කර ප්‍රතිදානයක් ලබාදෙන ඉලෙක්ට්‍රොනික උපකරණයකි.", "මෙය මතක තබාගැනීමට Input → Process → Output යන රටාව භාවිත කළ හැකියි. Calculator එකකින් සංඛ්‍යා දෙකක් එකතු කරන විට සංඛ්‍යා Input වේ, ගණනය කිරීම Process වේ, පිළිතුර Output වේ."]
      }, code: "Input:  12 and 8\nProcess: 12 + 8\nOutput: 20" },
      { heading: { en: "Hardware and software", si: "Hardware සහ Software" }, paragraphs: {
        en: ["Hardware means the physical parts you can touch, such as the keyboard, screen, processor, memory and storage.", "Software means the programs and instructions that tell hardware what to do. An operating system and a web browser are examples of software."],
        si: ["Hardware යනු Keyboard, Screen, Processor, Memory සහ Storage වැනි අතින් ස්පර්ශ කළ හැකි භෞතික කොටස් වේ.", "Software යනු Hardware එකට කළ යුතු දේ පවසන වැඩසටහන් සහ උපදෙස් වේ. Operating System එකක් සහ Web Browser එකක් Software සඳහා උදාහරණ වේ."]
      } },
      { heading: { en: "Check your understanding", si: "ඔබේ අවබෝධය පරීක්ෂා කරන්න" }, paragraphs: {
        en: ["Think of three hardware devices you use and name one software application on each. Explain the difference between data and information in your own words."],
        si: ["ඔබ භාවිත කරන Hardware උපකරණ තුනක් සහ ඒවායේ භාවිත කරන Software එකක් බැගින් නම් කරන්න. Data සහ Information අතර වෙනස ඔබේ වචනවලින් පැහැදිලි කරන්න."]
      } }
    ],
    practice: {
      question: { en: "Which sequence best describes what a computer does?", si: "පරිගණකයක් කරන කාර්යය නිවැරදිව දැක්වෙන්නේ කුමන අනුපිළිවෙළෙන්ද?" },
      options: { en: ["Output → Input → Process", "Input → Process → Output", "Process → Output → Input"], si: ["ප්‍රතිදානය → ආදානය → සැකසීම", "ආදානය → සැකසීම → ප්‍රතිදානය", "සැකසීම → ප්‍රතිදානය → ආදානය"] },
      answerIndex: 1,
      explanation: { en: "A computer receives input, processes it using instructions and produces output.", si: "පරිගණකය මුලින් දත්ත ලබාගෙන, උපදෙස් අනුව සකසා, අවසානයේ ප්‍රතිදානය ලබාදෙයි." }
    },
    nextStep: { en: "Next, learn how operating systems, files and folders help organize your work.", si: "ඊළඟට Operating Systems, Files සහ Folders මඟින් ඔබේ වැඩ සංවිධානය කරන ආකාරය ඉගෙන ගන්න." }
  },
  {
    id: "lesson-2",
    title: { en: "Operating systems, files and folders", si: "මෙහෙයුම් පද්ධති, ගොනු සහ ෆෝල්ඩර්" },
    duration: "12 min",
    blocks: [
      { heading: { en: "The operating system", si: "Operating System එක" }, paragraphs: {
        en: ["An operating system manages computer hardware and provides services that applications use. Examples include Windows, macOS, Linux, Android and iOS.", "It helps manage memory, files, devices, running applications and user accounts."],
        si: ["Operating System එක පරිගණකයේ Hardware පාලනය කරමින් Applications භාවිත කරන සේවා සපයයි. Windows, macOS, Linux, Android සහ iOS උදාහරණ වේ.", "එය Memory, Files, Devices, ක්‍රියාත්මක වන Applications සහ User Accounts කළමනාකරණයට උපකාරී වේ."]
      } },
      { heading: { en: "Files and folders", si: "Files සහ Folders" }, paragraphs: {
        en: ["A file stores information, such as a document, image, video or program. A folder helps group related files and other folders.", "File names often include an extension such as .txt, .jpg or .pdf. The extension gives a clue about the file type, but the application and file contents matter too."],
        si: ["File එකක Document, Image, Video හෝ Program වැනි තොරතුරු ගබඩා වේ. එකිනෙකට අදාළ Files සහ වෙනත් Folders එකට සංවිධානය කිරීමට Folder භාවිත කරයි.", "File නාමවල .txt, .jpg හෝ .pdf වැනි Extension තිබිය හැකියි. එය File වර්ගය ගැන ඉඟියක් ලබාදෙයි."]
      }, code: "Documents/\n  notes.txt\n  project/\n    index.html\nPictures/\n  photo.jpg" },
      { heading: { en: "Good file habits", si: "හොඳ File පුරුදු" }, paragraphs: {
        en: ["Use clear names, keep related work together and maintain backups of important files. Do not open unexpected attachments or files from sources you do not trust."],
        si: ["පැහැදිලි නම් භාවිත කරන්න, අදාළ වැඩ එකට තබන්න, වැදගත් Files වල Backup තබාගන්න. විශ්වාස නොකරන මූලාශ්‍රවලින් ලැබෙන අනපේක්ෂිත Attachments විවෘත නොකරන්න."]
      } }
    ],
    practice: {
      question: { en: "Which statement about folders is correct?", si: "Folders පිළිබඳ නිවැරදි ප්‍රකාශය කුමක්ද?" },
      options: { en: ["A folder groups related files", "A folder is always an image", "A folder replaces the operating system"], si: ["Folder එකක් අදාළ Files එකට සංවිධානය කරයි", "Folder එකක් සැමවිටම Image එකකි", "Folder එකක් Operating System එක වෙනුවට භාවිත වේ"] },
      answerIndex: 0,
      explanation: { en: "Folders organize files and can contain other folders.", si: "Folders මඟින් Files සංවිධානය කරන අතර වෙනත් Folders ද අඩංගු කළ හැකියි." }
    },
    nextStep: { en: "Next, discover how computers represent information using binary data.", si: "ඊළඟට පරිගණක Binary Data භාවිතයෙන් තොරතුරු නිරූපණය කරන ආකාරය දැනගන්න." }
  },
  {
    id: "lesson-3",
    title: { en: "Data, binary and the internet", si: "දත්ත, ද්විමය ක්‍රමය සහ අන්තර්ජාලය" },
    duration: "12 min",
    blocks: [
      { heading: { en: "Bits and bytes", si: "Bits සහ Bytes" }, paragraphs: {
        en: ["Computers represent information using two basic states, commonly written as 0 and 1. A binary digit is called a bit. Eight bits make one byte.", "Text, pictures, sound and video are stored as data using defined digital representations."],
        si: ["පරිගණක තොරතුරු නිරූපණය කිරීමට සාමාන්‍යයෙන් 0 සහ 1 ලෙස ලියන මූලික තත්ත්ව දෙකක් භාවිත කරයි. Binary Digit එකක් Bit ලෙස හැඳින්වේ. Bits අටක් Byte එකක් වේ.", "Text, Pictures, Sound සහ Video ඩිජිටල් දත්ත ලෙස ගබඩා කරයි."]
      }, code: "Binary:  0 1 0 1 1 0 0 1\nBits:    8\nStorage: 1 byte" },
      { heading: { en: "The internet and the web", si: "Internet සහ Web" }, paragraphs: {
        en: ["The internet is a global network of connected networks and devices. The World Wide Web is a service that uses the internet to access linked pages and resources.", "A browser requests web resources from servers. A URL identifies a resource address, and HTTPS helps protect data while it travels between the browser and server."],
        si: ["Internet යනු එකිනෙකට සම්බන්ධ ජාල සහ උපකරණවල ගෝලීය ජාලයකි. World Wide Web යනු Internet භාවිතයෙන් සම්බන්ධිත Web Pages සහ Resources ලබාගන්නා සේවාවකි.", "Browser එකක් Server එකකින් Web Resources ඉල්ලයි. URL එකක් Resource ලිපිනය හඳුන්වයි. HTTPS මඟින් Browser සහ Server අතර ගමන් කරන දත්ත ආරක්ෂා කිරීමට උපකාරී වේ."]
      } },
      { heading: { en: "Use the internet thoughtfully", si: "Internet වගකීමෙන් භාවිත කරන්න" }, paragraphs: {
        en: ["Check the source of information, use strong unique passwords and keep software updated. Never share passwords or private information in response to unexpected messages."],
        si: ["තොරතුරුවල මූලාශ්‍ර පරීක්ෂා කරන්න, ශක්තිමත් වෙනස් Password භාවිත කරන්න සහ Software යාවත්කාලීනව තබන්න. අනපේක්ෂිත පණිවිඩවලට Password හෝ පෞද්ගලික තොරතුරු ලබා නොදෙන්න."]
      } }
    ],
    practice: {
      question: { en: "How many bits are in one byte?", si: "එක් Byte එකක Bits කීයක් තිබේද?" },
      options: { en: ["2", "8", "16"], si: ["2", "8", "16"] },
      answerIndex: 1,
      explanation: { en: "One byte contains eight bits. HTTPS also helps protect data in transit.", si: "එක් Byte එකක Bits අටක් ඇත. HTTPS මඟින් ගමන් කරන දත්ත ආරක්ෂා කිරීමටද උපකාරී වේ." }
    },
    nextStep: { en: "Next, learn how algorithms describe clear steps for solving problems.", si: "ඊළඟට ගැටලු විසඳීමට පැහැදිලි පියවර විස්තර කරන Algorithms ඉගෙන ගන්න." }
  },
  {
    id: "lesson-4",
    title: { en: "Algorithms and problem solving", si: "ඇල්ගොරිතම සහ ගැටලු විසඳීම" },
    duration: "15 min",
    blocks: [
      { heading: { en: "What is an algorithm?", si: "Algorithm එකක් යනු කුමක්ද?" }, paragraphs: {
        en: ["An algorithm is a finite, ordered set of clear steps for completing a task or solving a problem. Everyday instructions, such as a recipe, can be described as an algorithm.", "A useful algorithm has a clear start, well-defined steps and an outcome. Steps should be precise enough that another person can follow them."],
        si: ["Algorithm එකක් යනු කාර්යයක් ඉටු කිරීමට හෝ ගැටලුවක් විසඳීමට භාවිත කරන සීමිත, අනුපිළිවෙළට සකස් කළ පැහැදිලි පියවර සමූහයකි. ආහාර වට්ටෝරුවක් වැනි දෛනික උපදෙස් Algorithm එකක් ලෙස විස්තර කළ හැකියි.", "හොඳ Algorithm එකකට ආරම්භයක්, පැහැදිලි පියවර සහ ප්‍රතිඵලයක් තිබිය යුතුයි."]
      }, code: "1. Start\n2. Read number A\n3. Read number B\n4. Calculate A + B\n5. Display the answer\n6. Stop" },
      { heading: { en: "Sequence, selection and repetition", si: "අනුපිළිවෙළ, තේරීම සහ පුනරාවර්තනය" }, paragraphs: {
        en: ["Sequence means performing steps in order. Selection means choosing a path based on a condition. Repetition means repeating steps while a condition is true or for a defined number of times.", "These three ideas appear in many programs and help break a large problem into smaller steps."],
        si: ["Sequence යනු පියවර අනුපිළිවෙළට සිදු කිරීමයි. Selection යනු කොන්දේසියක් අනුව මාර්ගයක් තෝරාගැනීමයි. Repetition යනු කොන්දේසියක් සත්‍ය වන තුරු හෝ නියමිත වාර ගණනක් පියවර නැවත කිරීමයි.", "මෙම අදහස් බොහෝ වැඩසටහන්වල භාවිත වේ."]
      }, code: "IF score >= 50\n  DISPLAY \"Pass\"\nELSE\n  DISPLAY \"Try again\"" },
      { heading: { en: "Practice breaking down a problem", si: "ගැටලුවක් කුඩා කොටස්වලට බෙදන්න" }, paragraphs: {
        en: ["Describe an algorithm for finding the larger of two numbers. Identify the inputs, the comparison step and the output. Then write the steps in plain language before trying to code them."],
        si: ["සංඛ්‍යා දෙකකින් විශාල සංඛ්‍යාව සොයාගැනීමට Algorithm එකක් ලියන්න. Inputs, සංසන්දනය කරන පියවර සහ Output හඳුනාගන්න. Code කිරීමට පෙර සරල භාෂාවෙන් පියවර ලියන්න."]
      } }
    ],
    practice: {
      question: { en: "Which programming idea repeats steps?", si: "පියවර නැවත නැවත සිදු කිරීම හඳුන්වන්නේ කුමන සංකල්පයෙන්ද?" },
      options: { en: ["Sequence", "Selection", "Repetition"], si: ["Sequence", "Selection", "Repetition"] },
      answerIndex: 2,
      explanation: { en: "Repetition runs steps again for a set number of times or while a condition holds.", si: "Repetition මඟින් නියමිත වාර ගණනක් හෝ කොන්දේසියක් සත්‍ය වන තුරු පියවර නැවත සිදු කරයි." }
    },
    nextStep: { en: "You have completed the first fundamentals learning path. Review the ideas and try the course quiz.", si: "ඔබ මූලික ඉගෙනුම් මඟේ පළමු කොටස අවසන් කළා. සංකල්ප නැවත බලලා පාඨමාලා Quiz එක කරන්න." }
  }
];

export function getLesson(courseSlug: string, lessonId: string): Lesson | undefined {
  const lessons = courseSlug === "html" ? htmlLessons : courseSlug === "computer-coding-fundamentals" ? fundamentalsLessons : [];
  return lessons.find((lesson) => lesson.id === lessonId);
}

export function getCourseLessons(courseSlug: string): Lesson[] {
  if (courseSlug === "html") return htmlLessons;
  if (courseSlug === "computer-coding-fundamentals") return fundamentalsLessons;
  return [];
}

export function lessonText<T extends { en: string; si: string }>(value: T, language: Language) {
  return value[language];
}
