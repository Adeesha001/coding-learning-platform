import type { Language } from "@/app/i18n/translations";
import { courses } from "./course-data";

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
    practice: {
      question: { en: "Which element contains the visible content of an HTML page?", si: "HTML පිටුවක පෙනෙන අන්තර්ගතය අඩංගු වන්නේ කුමන Element එක තුළද?" },
      options: { en: ["head", "body", "title"], si: ["head", "body", "title"] },
      answerIndex: 1,
      explanation: { en: "The body element contains the page content shown in the browser window.", si: "Browser එකේ පෙන්වන පිටු අන්තර්ගතය body Element එක තුළ අඩංගු වේ." }
    },
    nextStep: { en: "Continue to the next lesson and build a complete HTML document.", si: "ඊළඟ පාඩමට ගොස් සම්පූර්ණ HTML ලේඛනයක් සාදන්න." }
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
    practice: {
      question: { en: "Which element contains information such as the page title and character encoding?", si: "පිටුවේ Title සහ Character Encoding වැනි තොරතුරු අඩංගු වන්නේ කුමන Element එක තුළද?" },
      options: { en: ["head", "body", "footer"], si: ["head", "body", "footer"] },
      answerIndex: 0,
      explanation: { en: "The head element contains document metadata, including the title and linked resources.", si: "head Element එක තුළ Title සහ සම්බන්ධිත සම්පත් ඇතුළු ලේඛන තොරතුරු අඩංගු වේ." }
    },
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
          en: ["Combine a main heading, a section heading, two paragraphs, one link and a short list. Save the file as index.html and open it in your browser.", "Use ul for an unordered list or ol for a numbered list, with each item inside an li element. Check that your headings follow a sensible order and that your link has a useful destination."],
          si: ["ප්‍රධාන ශීර්ෂයක්, අනු ශීර්ෂයක්, ඡේද දෙකක්, සබැඳියක් සහ කුඩා ලැයිස්තුවක් එකතු කරන්න. index.html ලෙස සුරැක Browser එකෙන් විවෘත කරන්න.", "අනුපිළිවෙළක් නොමැති ලැයිස්තුවකට ul ද අංක සහිත ලැයිස්තුවකට ol ද භාවිත කර සෑම අයිතමයක්ම li Element එකක් තුළ තබන්න. ශීර්ෂ නිවැරදි අනුපිළිවෙළට සහ සබැඳියට සුදුසු ගමනාන්තයක් තිබේදැයි පරීක්ෂා කරන්න."]
        },
        code: "<h1>My profile</h1>\n<h2>About me</h2>\n<p>I am learning web development.</p>\n<p>This is my first profile page.</p>\n<a href=\"https://example.com\">Learn more</a>\n<h2>My interests</h2>\n<ul>\n  <li>Reading</li>\n  <li>Building websites</li>\n</ul>\n<ol>\n  <li>Plan the page</li>\n  <li>Write the HTML</li>\n</ol>"
      }
    ],
    practice: {
      question: { en: "Which attribute specifies the destination of a link?", si: "සබැඳියක ගමනාන්තය සඳහන් කරන්නේ කුමන Attribute එකෙන්ද?" },
      options: { en: ["src", "href", "alt"], si: ["src", "href", "alt"] },
      answerIndex: 1,
      explanation: { en: "The href attribute gives the destination URL for an anchor link.", si: "Anchor Link එකක ගමනාන්ත URL එක href Attribute එකෙන් සඳහන් කරයි." }
    },
    nextStep: { en: "Next, learn to add images and accessible media to your page.", si: "ඊළඟට ඔබේ පිටුවට රූප සහ ප්‍රවේශ විය හැකි මාධ්‍ය එක් කරන ආකාරය ඉගෙන ගන්න." }
  },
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
        si: ["audio සහ video Elements මඟින් වෙබ් පිටුවකට මාධ්‍ය එක් කළ හැකියි. controls Attribute එක මඟින් භාවිත කරන්නන්ට Play සහ Pause වැනි පාලන ලබාදෙයි.", "අවශ්‍ය විට Captions හෝ Transcripts සපයන්න. ශබ්දය ස්වයංක්‍රීයව ආරම්භ කිරීමෙන් වළකින්න. ශබ්දය මත පමණක් රඳා නොසිට අන්තර්ගතය තේරුම් ගත හැකි ලෙස සකසන්න."]
      }, code: "<video controls width=\"480\">\n  <source src=\"lesson.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"captions-en.vtt\" srclang=\"en\" label=\"English\" default>\n  Your browser does not support video.\n</video>" },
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
      }, code: "<form>\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\" type=\"text\" required>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n  <button type=\"submit\">Send</button>\n</form>" },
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
      { heading: { en: "Keyboard navigation and a skip link", si: "Keyboard Navigation සහ Skip Link" }, paragraphs: {
        en: ["People who navigate with a keyboard should be able to reach links and controls in a predictable order. Keep interactive elements in a logical order in the HTML and do not remove the browser's visible focus indicator without providing a clear replacement.", "A skip link lets keyboard users move directly to the main content instead of tabbing through every navigation link on every page. Point the link to an id on the main element."],
        si: ["Keyboard එක භාවිත කරන අයට Links සහ Controls තාර්කික අනුපිළිවෙළකට ලබාගත හැකි විය යුතුයි. HTML තුළ Interactive Elements නිවැරදි අනුපිළිවෙළට තබා Browser එකේ Focus Indicator එක ඉවත් කරන්නේ නම් පැහැදිලි වෙනත් Focus Style එකක් ලබාදෙන්න.", "Skip Link එකක් මඟින් Navigation Links සියල්ල හරහා යාමකින් තොරව Keyboard භාවිත කරන්නන්ට ප්‍රධාන අන්තර්ගතයට සෘජුව යා හැකියි. එම Link එක main Element එකේ id එකට සම්බන්ධ කරන්න."]
      }, code: "<a href=\"#main-content\">Skip to main content</a>\n<nav aria-label=\"Primary\">\n  <a href=\"/\">Home</a>\n</nav>\n<main id=\"main-content\">\n  <h1>Welcome</h1>\n</main>" },
      { heading: { en: "Build a complete page", si: "සම්පූර්ණ පිටුවක් සාදන්න" }, paragraphs: {
        en: ["Create a small information page using a header, navigation, main content, one section, a meaningful image with alt text and a footer. Add a clear heading hierarchy and test every link and form control.", "Review the page for missing labels, unclear link text and keyboard access. This project brings together the HTML structure and elements from the course."],
        si: ["Header, Navigation, Main Content, Section එකක්, alt Text සහිත අර්ථවත් Image එකක් සහ Footer එකක් භාවිතයෙන් කුඩා තොරතුරු පිටුවක් සාදන්න. පැහැදිලි Heading අනුපිළිවෙළක් යොදා සෑම Link සහ Form Control එකක්ම පරීක්ෂා කරන්න.", "Labels අඩුද, Link Text අපැහැදිලිද සහ Keyboard භාවිත කළ හැකිදැයි පරීක්ෂා කරන්න."]
      }, code: "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>My project</title></head>\n<body>\n  <header><h1>My information page</h1></header>\n  <nav><a href=\"#about\">About</a></nav>\n  <main><section id=\"about\"><h2>About</h2><p>Welcome.</p><img src=\"images/community-garden.jpg\" alt=\"A community garden with rows of vegetables\"></section></main>\n  <footer>Made for learning</footer>\n</body>\n</html>" }
    ],
    practice: {
      question: { en: "Which element should contain the page's primary content?", si: "පිටුවේ ප්‍රධාන අන්තර්ගතය අඩංගු කළ යුත්තේ කුමන Element එක තුළද?" },
      options: { en: ["main", "footer", "aside"], si: ["main", "footer", "aside"] },
      answerIndex: 0,
      explanation: { en: "The main element identifies the primary content of the page.", si: "main Element එක මඟින් පිටුවේ ප්‍රධාන අන්තර්ගතය හඳුන්වයි." }
    },
    nextStep: { en: "You have completed the HTML Essentials course. Review all six lessons and complete the final course assessment.", si: "ඔබ HTML මූලික පාඨමාලාව සම්පූර්ණ කළා. පාඩම් හයම නැවත බලා අවසන් පාඨමාලා ඇගයීම සම්පූර්ණ කරන්න." }
  },
];

 
const cssLessons: Lesson[] = [
  {
    id: "lesson-1", title: { en: "How CSS styles a page", si: "CSS මඟින් පිටුවක් හැඩගස්වන ආකාරය" }, duration: "9 min",
    blocks: [
      { heading: { en: "CSS rules", si: "CSS නියම" }, paragraphs: { en: ["CSS controls the presentation of HTML. A rule contains a selector and a declaration block. Each declaration has a property and a value.", "A stylesheet can be written in a separate .css file and connected with a link element in the document head. This keeps structure and presentation separate."], si: ["CSS මඟින් HTML අන්තර්ගතයේ පෙනුම පාලනය කරයි. CSS Rule එකක Selector එකක් සහ Declarations අඩංගු කොටසක් ඇත. සෑම Declaration එකකම Property එකක් සහ Value එකක් ඇත.", "වෙනම .css ගොනුවක් සාදා HTML ලේඛනයේ head කොටස තුළ link Element එකකින් සම්බන්ධ කළ හැකියි."] }, code: "/* styles.css */\nh1 {\n  color: navy;\n  font-size: 2rem;\n}" },
      { heading: { en: "Connect a stylesheet", si: "Stylesheet එක සම්බන්ධ කිරීම" }, paragraphs: { en: ["Use a relative path that matches your project folders. Check the browser developer tools if the stylesheet does not load."], si: ["ඔබේ Project Folder වලට ගැළපෙන Relative Path එකක් භාවිත කරන්න. Stylesheet එක Load නොවේ නම් Browser Developer Tools පරීක්ෂා කරන්න."] }, code: "<head>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>" }
    ],
    practice: { question: { en: "What are the two main parts of a CSS rule?", si: "CSS Rule එකක ප්‍රධාන කොටස් දෙක කුමක්ද?" }, options: { en: ["Selector and declarations", "HTML and JavaScript", "Image and link"], si: ["Selector සහ Declarations", "HTML සහ JavaScript", "Image සහ Link"] }, answerIndex: 0, explanation: { en: "A selector identifies elements; declarations set their styles.", si: "Selector එක Elements හඳුනාගන්නා අතර Declarations මඟින් Styles සකසයි." } },
    nextStep: { en: "Next, learn how selectors target elements and how the cascade resolves competing rules.", si: "ඊළඟට Selectors මඟින් Elements තෝරාගන්නා ආකාරය සහ Cascade එක ක්‍රියා කරන ආකාරය ඉගෙන ගන්න." }
  },
  {
    id: "lesson-2", title: { en: "Selectors and the cascade", si: "Selectors සහ Cascade" }, duration: "10 min",
    blocks: [
      { heading: { en: "Choose elements", si: "Elements තෝරාගැනීම" }, paragraphs: { en: ["A type selector targets every element of a given type. A class selector starts with a dot and can be reused. An ID selector starts with a hash and should identify one unique element on a page.", "Prefer reusable classes for styling groups of elements. Keep selectors understandable and avoid unnecessary specificity."], si: ["Type Selector එකක් මඟින් එකම වර්ගයේ සියලු Elements තෝරාගනී. Class Selector එකක් Dot එකකින් ආරම්භ වන අතර නැවත භාවිත කළ හැකියි. ID Selector එක Hash ලකුණෙන් ආරම්භ වේ.", "Elements කණ්ඩායම් හැඩගැස්වීමට නැවත භාවිත කළ හැකි Classes වඩාත් සුදුසුයි."] }, code: "p { line-height: 1.6; }\n.card { padding: 1rem; }\n#site-title { font-weight: 700; }" },
      { heading: { en: "Understand the cascade", si: "Cascade එක තේරුම් ගැනීම" }, paragraphs: { en: ["When rules conflict, the cascade considers importance, origin, specificity and source order. More specific selectors can override less specific rules, but adding IDs everywhere makes styles harder to maintain."], si: ["Rules අතර ගැටුමක් ඇති විට Cascade එක Importance, Origin, Specificity සහ Source Order සලකා බලයි. වඩාත් Specific Selector එකක් අඩු Specificity ඇති Rule එකක් අභිබවා යා හැකියි."] } }
    ],
    practice: { question: { en: "Which selector targets every element with class notice?", si: "notice Class එක ඇති සියලු Elements තෝරන්නේ කුමන Selector එකද?" }, options: { en: ["#notice", ".notice", "notice"], si: ["#notice", ".notice", "notice"] }, answerIndex: 1, explanation: { en: "A dot starts a class selector.", si: "Class Selector එකක් Dot ලකුණෙන් ආරම්භ වේ." } },
    nextStep: { en: "Next, work with colors, units, fonts and readable text.", si: "ඊළඟට වර්ණ, ඒකක, Fonts සහ කියවීමට පහසු පෙළ හැඩගස්වන්න." }
  },
  {
    id: "lesson-3", title: { en: "Colors, units and typography", si: "වර්ණ, ඒකක සහ අකුරු සැකසුම" }, duration: "10 min",
    blocks: [
      { heading: { en: "Color and measurement", si: "වර්ණ සහ මිනුම්" }, paragraphs: { en: ["CSS colors can be written as named colors, hexadecimal values, RGB or HSL. Choose text and background combinations with enough contrast.", "Pixels are fixed CSS units. Relative units such as rem and percentages can adapt better to user settings and parent dimensions."], si: ["CSS වර්ණ Names, Hexadecimal, RGB හෝ HSL ලෙස ලිවිය හැකියි. Text සහ Background අතර ප්‍රමාණවත් Contrast එකක් තෝරන්න.", "Pixels ස්ථාවර CSS ඒකකයකි. rem සහ Percentages වැනි Relative Units පරිශීලක සැකසුම් සහ Parent Dimensions අනුව හැඩගැසීමට උපකාරී වේ."] }, code: "body {\n  color: #202638;\n  background: #ffffff;\n  font-size: 1rem;\n}\n.container { width: 90%; }" },
      { heading: { en: "Readable typography", si: "කියවීමට පහසු අකුරු" }, paragraphs: { en: ["Use a clear font stack, comfortable line height and sensible line length. Headings should show the document hierarchy rather than being chosen only for size."], si: ["පැහැදිලි Font Stack එකක්, සුදුසු Line Height එකක් සහ කියවීමට පහසු Line Length එකක් යොදන්න. Headings මඟින් ලේඛනයේ ව්‍යුහය පැහැදිලි විය යුතුයි."] } }
    ],
    practice: { question: { en: "Which unit is relative to the root element's font size?", si: "Root Element එකේ Font Size එකට සාපේක්ෂ ඒකකය කුමක්ද?" }, options: { en: ["px", "rem", "cm"], si: ["px", "rem", "cm"] }, answerIndex: 1, explanation: { en: "rem is based on the root element's font size.", si: "rem ඒකකය Root Element එකේ Font Size එක මත පදනම් වේ." } },
    nextStep: { en: "Next, understand the box model and spacing.", si: "ඊළඟට Box Model සහ Spacing ඉගෙන ගන්න." }
  },
  {
    id: "lesson-4", title: { en: "The CSS box model", si: "CSS Box Model" }, duration: "10 min",
    blocks: [
      { heading: { en: "Content, padding, border and margin", si: "Content, Padding, Border සහ Margin" }, paragraphs: { en: ["Every element is laid out as a rectangular box. The content area is surrounded by padding, border and margin. Padding is inside the border; margin creates space outside it.", "The default content-box sizing adds padding and border to the declared width. border-box includes them inside the declared width and often makes layouts easier to reason about."], si: ["සෑම Element එකක්ම සෘජුකෝණාස්‍ර Box එකක් ලෙස Layout වේ. Content එක වටා Padding, Border සහ Margin ඇත. Padding Border එක ඇතුළත වන අතර Margin පිටත ඉඩ සපයයි.", "content-box යටතේ Padding සහ Border Width එකට එකතු වේ. border-box යටතේ ඒවා නියම කළ Width එක ඇතුළත ගණනය වේ."] }, code: "* { box-sizing: border-box; }\n.card {\n  width: 20rem;\n  padding: 1rem;\n  border: 1px solid #ccc;\n  margin: 1rem;\n}" },
      { heading: { en: "Inspect layout", si: "Layout පරීක්ෂා කිරීම" }, paragraphs: { en: ["Use the browser inspector to view an element's box model. Change one spacing value at a time to understand its effect."], si: ["Element එකක Box Model එක බැලීමට Browser Inspector භාවිත කරන්න. බලපෑම තේරුම් ගැනීමට වරකට එක් Spacing Value එකක් වෙනස් කරන්න."] } }
    ],
    practice: { question: { en: "Which box model area creates space outside the border?", si: "Border එකට පිටතින් ඉඩ සපයන්නේ කුමන කොටසද?" }, options: { en: ["Padding", "Content", "Margin"], si: ["Padding", "Content", "Margin"] }, answerIndex: 2, explanation: { en: "Margin is the space outside an element's border.", si: "Margin යනු Element එකක Border එකට පිටතින් ඇති ඉඩයි." } },
    nextStep: { en: "Next, arrange content with Flexbox and Grid.", si: "ඊළඟට Flexbox සහ Grid භාවිතයෙන් අන්තර්ගතය සකසන්න." }
  },
  {
    id: "lesson-5", title: { en: "Flexbox and Grid layouts", si: "Flexbox සහ Grid Layouts" }, duration: "11 min",
    blocks: [
      { heading: { en: "One-dimensional layouts with Flexbox", si: "Flexbox මඟින් එක් දිශාවක Layout" }, paragraphs: { en: ["Flexbox is useful for arranging items in a row or column. Set display to flex, then use properties such as gap, justify-content and align-items to control spacing and alignment."], si: ["Flexbox මඟින් Items පේළියක හෝ තීරුවක සකස් කළ හැකියි. display: flex යොදා gap, justify-content සහ align-items මඟින් ඉඩකඩ හා පෙළගැස්ම පාලනය කරන්න."] }, code: ".toolbar {\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n  align-items: center;\n}" },
      { heading: { en: "Two-dimensional layouts with Grid", si: "Grid මඟින් පේළි සහ තීරු Layout" }, paragraphs: { en: ["CSS Grid is useful when a layout needs rows and columns. Define columns with grid-template-columns and use gap to space tracks."], si: ["පේළි සහ තීරු දෙකම අවශ්‍ය Layout සඳහා CSS Grid සුදුසුයි. grid-template-columns මඟින් තීරු සකසා gap මඟින් ඒවා අතර ඉඩ තබන්න."] }, code: ".cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}" }
    ],
    practice: { question: { en: "Which layout system is designed for rows and columns together?", si: "පේළි සහ තීරු දෙකම එකට සැකසීමට නිර්මාණය කර ඇත්තේ කුමක්ද?" }, options: { en: ["CSS Grid", "A font family", "The box model"], si: ["CSS Grid", "Font Family", "Box Model"] }, answerIndex: 0, explanation: { en: "Grid is a two-dimensional layout system.", si: "Grid යනු මාන දෙකක Layout System එකකි." } },
    nextStep: { en: "Finally, make the layout responsive and build a small page.", si: "අවසානයේ Layout එක Responsive කර කුඩා පිටුවක් සාදන්න." }
  },
  {
    id: "lesson-6", title: { en: "Responsive design and a page project", si: "Responsive Design සහ පිටු ව්‍යාපෘතිය" }, duration: "10 min",
    blocks: [
      { heading: { en: "Design for different screens", si: "විවිධ තිර සඳහා සැලසුම් කිරීම" }, paragraphs: { en: ["Responsive design lets a page adapt to different viewport sizes. Use flexible widths, sensible maximum widths and media queries when a layout needs to change.", "Start with a simple layout and add breakpoints when the content needs them, not for a particular device model. Test with keyboard navigation and zoom as well as different screen widths."], si: ["Responsive Design මඟින් විවිධ Viewport Sizes සඳහා පිටුව හැඩගස්වයි. Flexible Widths, Max Widths සහ අවශ්‍ය විට Media Queries භාවිත කරන්න.", "Content එකට අවශ්‍ය වන විට Breakpoints එක් කරන්න. විවිධ Screen Widths පමණක් නොව Keyboard Navigation සහ Zoom ද පරීක්ෂා කරන්න."] }, code: ".page {\n  width: min(92%, 70rem);\n  margin-inline: auto;\n}\n@media (max-width: 40rem) {\n  .card-grid { grid-template-columns: 1fr; }\n}" },
      { heading: { en: "Project: responsive information page", si: "ව්‍යාපෘතිය: Responsive තොරතුරු පිටුව" }, paragraphs: { en: ["Build a page with a header, navigation, main section and three information cards. Use Flexbox for the navigation, Grid for the cards and a media query to stack the cards on narrow screens.", "Check text contrast, readable spacing, visible focus styles and that no content overflows horizontally."], si: ["Header, Navigation, Main Section සහ Information Cards තුනක් සහිත පිටුවක් සාදන්න. Navigation සඳහා Flexbox ද Cards සඳහා Grid ද භාවිත කර කුඩා තිරවල Cards එක යට එක පෙන්වීමට Media Query එකක් යොදන්න.", "Text Contrast, Spacing, Focus Styles සහ තිරය හරහා අනවශ්‍ය ලෙස Content පිටතට යනවාදැයි පරීක්ෂා කරන්න."] }, code: ".card-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }\n.card-grid > * { min-width: 0; }\n@media (max-width: 40rem) { .card-grid { grid-template-columns: 1fr; } }" }
    ],
    practice: { question: { en: "What is a media query commonly used for?", si: "Media Query එකක් සාමාන්‍යයෙන් භාවිත කරන්නේ කුමකටද?" }, options: { en: ["Changing styles at matching conditions such as viewport width", "Storing database records", "Creating HTML tags"], si: ["Viewport Width වැනි කොන්දේසි අනුව Styles වෙනස් කිරීමට", "Database Records ගබඩා කිරීමට", "HTML Tags සෑදීමට"] }, answerIndex: 0, explanation: { en: "Media queries apply CSS when specified media conditions match.", si: "Media Conditions ගැළපෙන විට Media Queries මඟින් CSS Rules ක්‍රියාත්මක කරයි." } },
    nextStep: { en: "You have completed the CSS Essentials learning path. Review the six lessons and complete the final course assessment.", si: "ඔබ CSS මූලික පාඨමාලාව සම්පූර්ණ කළා. පාඩම් හය නැවත බලා අවසන් පාඨමාලා ඇගයීම සම්පූර්ණ කරන්න." }
  }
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
      explanation: { en: "One byte contains eight bits.", si: "එක් Byte එකක Bits අටක් ඇත." }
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
    nextStep: { en: "You have completed the first fundamentals learning path. Review the ideas and complete the final course assessment.", si: "ඔබ මූලික ඉගෙනුම් මඟේ පළමු කොටස අවසන් කළා. සංකල්ප නැවත බලා අවසන් පාඨමාලා ඇගයීම සම්පූර්ණ කරන්න." }
  }
];

export function getLesson(courseSlug: string, lessonId: string): Lesson | undefined {
  // Resolve lessons through the same source used by course pages and progress tracking.
  // This keeps authored free lessons and generated premium curriculum lessons consistent.
  return getCourseLessons(courseSlug).find((lesson) => lesson.id === lessonId);
}


const courseKnowledgeChecks: Record<string, Array<NonNullable<Lesson["practice"]>>> = {
  "css": [
    { question: { en: "Which part of a CSS rule selects the elements to style?", si: "හැඩගැස්විය යුතු Elements තෝරන්නේ CSS Rule එකේ කුමන කොටසෙන්ද?" }, options: { en: ["Selector", "Declaration value", "Comment"], si: ["Selector", "Declaration Value", "Comment"] }, answerIndex: 0, explanation: { en: "The selector identifies which elements receive the declarations.", si: "Selector එක මඟින් Declarations අදාළ වන Elements හඳුනාගනී." } },
    { question: { en: "Which unit is relative to the root element's font size?", si: "Root Element එකේ Font Size එකට සාපේක්ෂ වන්නේ කුමන Unit එකද?" }, options: { en: ["px", "rem", "%"], si: ["px", "rem", "%"] }, answerIndex: 1, explanation: { en: "rem is based on the root element's font size; em is based on the relevant element's font size.", si: "rem මඟින් Root Element එකේ Font Size එක පදනම් කරගනී. em මඟින් අදාළ Element එකේ Font Size එක පදනම් කරගනී." } },
    { question: { en: "Which box-model property creates space between content and its border?", si: "Content සහ Border අතර ඉඩ සකසන්නේ කුමන Box Model Property එකෙන්ද?" }, options: { en: ["margin", "padding", "outline"], si: ["margin", "padding", "outline"] }, answerIndex: 1, explanation: { en: "Padding is the space inside the border around the content; margin is outside the border.", si: "Padding යනු Content වටා Border එක ඇතුළත ඇති ඉඩයි. Margin ඇත්තේ Border එකෙන් පිටතය." } },
    { question: { en: "Which layout tool is designed primarily for arranging items along one axis?", si: "ප්‍රධාන වශයෙන් එක් දිශාවක Items සකස් කිරීමට නිර්මාණය කර ඇත්තේ කුමන Layout Tool එකද?" }, options: { en: ["Flexbox", "CSS Grid", "z-index"], si: ["Flexbox", "CSS Grid", "z-index"] }, answerIndex: 0, explanation: { en: "Flexbox is suited to one-dimensional layouts; Grid handles rows and columns together.", si: "Flexbox එක් දිශාවක Layout සඳහා සුදුසු අතර Grid මඟින් Rows සහ Columns දෙකම පාලනය කරයි." } },
    { question: { en: "What can a media query do in a responsive layout?", si: "Responsive Layout එකක Media Query එකකින් කළ හැක්කේ කුමක්ද?" }, options: { en: ["Apply styles when conditions such as viewport width match", "Create HTML elements", "Store user data"], si: ["Viewport Width වැනි කොන්දේසි ගැළපෙන විට Styles යෙදීම", "HTML Elements සෑදීම", "User Data ගබඩා කිරීම"] }, answerIndex: 0, explanation: { en: "Media queries apply CSS rules when the specified media features meet the condition.", si: "Media Query මඟින් සඳහන් කළ Media Features කොන්දේසිය සපුරන විට CSS Rules යොදයි." } },
    { question: { en: "Which preference should a motion-heavy interface respect?", si: "Motion වැඩි Interface එකක් ගරු කළ යුතු Preference එක කුමක්ද?" }, options: { en: ["prefers-reduced-motion", "text-transform", "font-style"], si: ["prefers-reduced-motion", "text-transform", "font-style"] }, answerIndex: 0, explanation: { en: "prefers-reduced-motion lets a site reduce or remove non-essential motion for users who request it.", si: "prefers-reduced-motion මඟින් අවශ්‍ය නොවන Motion අඩු කිරීමට හෝ ඉවත් කිරීමට පරිශීලකයාගේ ඉල්ලීමට සහාය දක්වයි." } }
  ],

  "javascript-basics": [
    { question:{en:"Which keyword declares a block-scoped variable that can be reassigned?",si:"නැවත අගයක් ලබාදිය හැකි Block-scoped Variable එකක් ප්‍රකාශ කරන්නේ කුමන Keyword එකෙන්ද?"}, options:{en:["const","let","return"],si:["const","let","return"]}, answerIndex:1, explanation:{en:"let declares a block-scoped variable that can be reassigned. const is also block-scoped but cannot be reassigned.",si:"let මඟින් නැවත අගයක් ලබාදිය හැකි Block-scoped Variable එකක් ප්‍රකාශ කරයි. const ද Block-scoped නමුත් නැවත අගයක් ලබාදිය නොහැක."}},
    { question:{en:"What does the === operator compare?",si:"=== Operator එකෙන් සසඳන්නේ කුමක්ද?"}, options:{en:["Only converted values","Value and type without coercion","Variable names"],si:["වෙනස් කළ අගයන් පමණක්","Type Conversion නොකර අගය සහ වර්ගය","Variable නම්"]}, answerIndex:1, explanation:{en:"Strict equality checks both value and type without automatic type conversion.",si:"Strict Equality මඟින් ස්වයංක්‍රීය Type Conversion නොකර අගය සහ Type දෙකම පරීක්ෂා කරයි."}},
    { question:{en:"Which structure repeats a block while a condition is true?",si:"කොන්දේසියක් සත්‍ය වන තුරු Code කොටසක් නැවත ක්‍රියාත්මක කරන්නේ කුමක්ද?"}, options:{en:["if statement","while loop","switch label"],si:["if Statement","while Loop","switch Label"]}, answerIndex:1, explanation:{en:"A while loop repeats its body while its condition remains true.",si:"while Loop එකේ Condition එක සත්‍යව පවතින තුරු එහි Body එක නැවත ක්‍රියාත්මක වේ."}},
    { question:{en:"What is the main purpose of a function?",si:"Function එකක ප්‍රධාන අරමුණ කුමක්ද?"}, options:{en:["Package reusable instructions","Style a web page","Store only images"],si:["නැවත භාවිත කළ හැකි උපදෙස් එකතු කිරීම","Web Page එකක් Style කිරීම","රූප පමණක් ගබඩා කිරීම"]}, answerIndex:0, explanation:{en:"Functions group reusable instructions and can accept parameters and return results.",si:"Functions මඟින් නැවත භාවිත කළ හැකි උපදෙස් එකතු කර Parameters ලබාගෙන ප්‍රතිඵල Return කළ හැක."}},
    { question:{en:"Which array method creates a new array by transforming each item?",si:"එක් එක් Item එක වෙනස් කර නව Array එකක් සාදන්නේ කුමන Method එකද?"}, options:{en:["map()","push()","pop()"],si:["map()","push()","pop()"]}, answerIndex:0, explanation:{en:"map() returns a new array containing the result of the callback for each item.",si:"map() මඟින් එක් එක් Item එක සඳහා Callback ප්‍රතිඵල ඇතුළත් නව Array එකක් ලබාදෙයි."}},
    { question:{en:"Which method selects an element using a CSS selector?",si:"CSS Selector එකක් භාවිතයෙන් Element එකක් තෝරන්නේ කුමන Method එකෙන්ද?"}, options:{en:["document.querySelector()","window.alert()","console.clear()"],si:["document.querySelector()","window.alert()","console.clear()"]}, answerIndex:0, explanation:{en:"document.querySelector() returns the first element matching the CSS selector.",si:"document.querySelector() මඟින් CSS Selector එකට ගැළපෙන පළමු Element එක ලබාදෙයි."}},
    { question:{en:"What does fetch() commonly return?",si:"fetch() මඟින් සාමාන්‍යයෙන් ලබාදෙන්නේ කුමක්ද?"}, options:{en:["A Promise","A CSS rule","A database table"],si:["Promise එකක්","CSS Rule එකක්","Database Table එකක්"]}, answerIndex:0, explanation:{en:"fetch() returns a Promise that resolves to a Response; check response status and parse its body.",si:"fetch() මඟින් Response එකක් ලැබෙන Promise එකක් ලබාදෙයි. Response Status පරීක්ෂා කර Body එක Parse කළ යුතුය."}},
    { question:{en:"What should a small JavaScript project include before it is considered complete?",si:"කුඩා JavaScript ව්‍යාපෘතියක් සම්පූර්ණ යැයි සැලකීමට පෙර කළ යුත්තේ කුමක්ද?"}, options:{en:["Test normal and edge cases","Ignore errors","Copy code without understanding"],si:["සාමාන්‍ය සහ විශේෂ අවස්ථා පරීක්ෂා කිරීම","දෝෂ නොසලකා හැරීම","තේරුම් නොගෙන Code පිටපත් කිරීම"]}, answerIndex:0, explanation:{en:"Testing expected inputs and edge cases helps reveal bugs before a project is shared.",si:"අපේක්ෂිත Inputs සහ විශේෂ අවස්ථා පරීක්ෂා කිරීමෙන් ව්‍යාපෘතිය බෙදාගැනීමට පෙර දෝෂ හඳුනාගත හැක."}}
  ],
  "python-basics": [
    { question:{en:"Which function displays a value in the Python console?",si:"Python Console එකේ අගයක් පෙන්වන්නේ කුමන Function එකෙන්ද?"}, options:{en:["print()","input()","type()"],si:["print()","input()","type()"]}, answerIndex:0, explanation:{en:"print() writes values to the output stream.",si:"print() මඟින් අගයන් Output එකට පෙන්වයි."}},
    { question:{en:"Which built-in function asks the user for text input?",si:"පරිශීලකයාගෙන් Text Input ලබාගන්නේ කුමන Built-in Function එකෙන්ද?"}, options:{en:["input()","len()","range()"],si:["input()","len()","range()"]}, answerIndex:0, explanation:{en:"input() reads a line of text and returns it as a string.",si:"input() මඟින් Text පේළියක් ලබාගෙන String එකක් ලෙස Return කරයි."}},
    { question:{en:"Which keyword starts a conditional branch in Python?",si:"Python හි කොන්දේසිමය Branch එකක් ආරම්භ කරන්නේ කුමන Keyword එකෙන්ද?"}, options:{en:["if","def","import"],si:["if","def","import"]}, answerIndex:0, explanation:{en:"if evaluates a condition and runs its indented block when the condition is true.",si:"if මඟින් Condition එක පරීක්ෂා කර එය සත්‍ය නම් Indented Block එක ක්‍රියාත්මක කරයි."}},
    { question:{en:"Which keyword defines a function?",si:"Function එකක් නිර්වචනය කරන්නේ කුමන Keyword එකෙන්ද?"}, options:{en:["class","def","for"],si:["class","def","for"]}, answerIndex:1, explanation:{en:"def introduces a function definition in Python.",si:"Python හි Function Definition එකක් ආරම්භ කිරීමට def භාවිත කරයි."}},
    { question:{en:"Which collection stores ordered items and can be changed?",si:"අනුපිළිවෙළට Items තබා වෙනස් කළ හැකි Collection එක කුමක්ද?"}, options:{en:["tuple","list","str"],si:["tuple","list","str"]}, answerIndex:1, explanation:{en:"A list is ordered and mutable; a tuple is ordered but immutable.",si:"List එකක් Ordered සහ Mutable වේ. Tuple එකක් Ordered නමුත් Immutable වේ."}},
    { question:{en:"Why should a file be closed or used with a with statement?",si:"File එකක් Close කිරීම හෝ with Statement එක භාවිත කිරීම වැදගත් වන්නේ ඇයි?"}, options:{en:["To release resources reliably","To rename Python","To speed up typing"],si:["Resources විශ්වාසදායකව නිදහස් කිරීමට","Python නම වෙනස් කිරීමට","Typing වේගවත් කිරීමට"]}, answerIndex:0, explanation:{en:"A with statement manages the file context and closes it even if an error occurs.",si:"with Statement එක File Context එක කළමනාකරණය කර දෝෂයක් ඇති වුවත් File එක Close කරයි."}},
    { question:{en:"What is the purpose of a class?",si:"Class එකක අරමුණ කුමක්ද?"}, options:{en:["Define a blueprint for objects","Repeat a loop","Import a text file"],si:["Objects සඳහා ආකෘතියක් නිර්වචනය කිරීම","Loop එකක් නැවත කිරීම","Text File එකක් Import කිරීම"]}, answerIndex:0, explanation:{en:"A class defines attributes and behavior that its objects can have.",si:"Class එකක් මඟින් එහි Objects සතු විය හැකි Attributes සහ Behaviors නිර්වචනය කරයි."}},
    { question:{en:"What is a useful final step for a Python project?",si:"Python ව්‍යාපෘතියක ප්‍රයෝජනවත් අවසන් පියවර කුමක්ද?"}, options:{en:["Test inputs and handle expected errors","Remove all documentation","Assume every input is valid"],si:["Inputs පරීක්ෂා කර අපේක්ෂිත දෝෂ හසුරුවීම","සියලු Documentation ඉවත් කිරීම","සෑම Input එකක්ම නිවැරදි යැයි සිතීම"]}, answerIndex:0, explanation:{en:"Testing and clear error handling make a project more reliable and easier to maintain.",si:"Testing සහ පැහැදිලි Error Handling මඟින් ව්‍යාපෘතිය විශ්වාසදායක හා නඩත්තු කිරීමට පහසු වේ."}}
  ],
  "sql-basics": [
    { question:{en:"What does a primary key do?",si:"Primary Key එකක කාර්යය කුමක්ද?"}, options:{en:["Uniquely identifies each row","Formats a table","Sorts every query automatically"],si:["එක් එක් Row එක අනන්‍යව හඳුනාගැනීම","Table එක Format කිරීම","සෑම Query එකක්ම ස්වයංක්‍රීයව Sort කිරීම"]}, answerIndex:0, explanation:{en:"A primary key uniquely identifies each record in a table.",si:"Primary Key එකක් මඟින් Table එකක එක් එක් Record එක අනන්‍යව හඳුනාගනී."}},
    { question:{en:"Which clause chooses columns and expressions to return?",si:"ලබාදිය යුතු Columns තෝරන්නේ කුමන Clause එකෙන්ද?"}, options:{en:["SELECT","WHERE","ORDER BY"],si:["SELECT","WHERE","ORDER BY"]}, answerIndex:0, explanation:{en:"SELECT specifies the expressions or columns returned by a query.",si:"Query එකෙන් ලබාදෙන Expressions හෝ Columns SELECT මඟින් සඳහන් කරයි."}},
    { question:{en:"Which clause filters rows using a condition?",si:"කොන්දේසියක් අනුව Rows පෙරන්නේ කුමන Clause එකෙන්ද?"}, options:{en:["WHERE","GROUP BY","INSERT"],si:["WHERE","GROUP BY","INSERT"]}, answerIndex:0, explanation:{en:"WHERE filters rows before grouping or final ordering.",si:"WHERE මඟින් Grouping හෝ අවසාන Ordering කිරීමට පෙර Rows පෙරයි."}},
    { question:{en:"What does GROUP BY do?",si:"GROUP BY මඟින් සිදු කරන්නේ කුමක්ද?"}, options:{en:["Groups rows with matching values","Deletes duplicate tables","Renames a database"],si:["ගැළපෙන අගයන් ඇති Rows කාණ්ඩ කිරීම","Duplicate Tables මකා දැමීම","Database එකක නම වෙනස් කිරීම"]}, answerIndex:0, explanation:{en:"GROUP BY forms groups so aggregate functions can calculate values per group.",si:"GROUP BY මඟින් කාණ්ඩ සකසා Aggregate Functions හරහා එක් එක් කාණ්ඩයට අදාළ අගයන් ගණනය කරයි."}},
    { question:{en:"What is the purpose of an INNER JOIN?",si:"INNER JOIN එකක අරමුණ කුමක්ද?"}, options:{en:["Return rows with matching join values","Return every possible row combination","Delete unmatched rows from both tables"],si:["Join අගයන් ගැළපෙන Rows ලබාගැනීම","සෑම Row එකකම හැකි සංයෝජන ලබාගැනීම","Tables දෙකෙන්ම නොගැළපෙන Rows මකා දැමීම"]}, answerIndex:0, explanation:{en:"INNER JOIN returns rows where the join condition matches in both tables.",si:"INNER JOIN මඟින් Tables දෙකේ Join Condition එක ගැළපෙන Rows ලබාදෙයි."}},
    { question:{en:"Which statement adds a new row?",si:"අලුත් Row එකක් එක් කරන්නේ කුමන Statement එකෙන්ද?"}, options:{en:["INSERT","UPDATE","DELETE"],si:["INSERT","UPDATE","DELETE"]}, answerIndex:0, explanation:{en:"INSERT adds new records. UPDATE changes existing records and DELETE removes records.",si:"INSERT නව Records එක් කරයි. UPDATE පවතින Records වෙනස් කරන අතර DELETE Records ඉවත් කරයි."}},
    { question:{en:"Why use an index on a database column?",si:"Database Column එකකට Index එකක් යොදන්නේ ඇයි?"}, options:{en:["Potentially speed up lookups","Guarantee every query is faster","Replace all constraints"],si:["දත්ත සෙවීම වේගවත් කිරීමට උපකාරී විය හැකි නිසා","සෑම Query එකක්ම වේගවත් බව සහතික කිරීමට","සියලු Constraints වෙනුවට භාවිත කිරීමට"]}, answerIndex:0, explanation:{en:"Indexes can improve lookup performance, but they use storage and add maintenance work when rows change.",si:"Indexes මඟින් දත්ත සෙවීමේ කාර්යසාධනය වැඩි කළ හැකි නමුත් Storage භාවිත කරන අතර Rows වෙනස් වන විට නඩත්තු කාර්යයක්ද එක් කරයි."}}
  ],
  "git-github": [
    { question:{en:"What is a Git commit?",si:"Git Commit එකක් යනු කුමක්ද?"}, options:{en:["A remote server","A programming language","A saved snapshot in repository history"],si:["Remote Server එකක්","Programming Language එකක්","Repository History එකේ සුරැකි Snapshot එකක්"]}, answerIndex:2, explanation:{en:"A commit records a set of changes in the repository history.",si:"Commit එකක් මඟින් Repository History එකේ වෙනස්කම් සමූහයක් සටහන් කරයි."}},
    { question:{en:"Why create a branch?",si:"Branch එකක් සාදන්නේ ඇයි?"}, options:{en:["Delete repository history","Work on changes separately","Replace GitHub"],si:["Repository History මකා දැමීමට","වෙනස්කම් වෙනම සංවර්ධනය කිරීමට","GitHub වෙනුවට භාවිත කිරීමට"]}, answerIndex:1, explanation:{en:"Branches isolate work so features and fixes can be developed before integration.",si:"Branches මඟින් Features සහ Fixes එකතු කිරීමට පෙර වෙනම සංවර්ධනය කිරීමට ඉඩ සලසයි."}},
    { question:{en:"What does git push do?",si:"git push මඟින් සිදු කරන්නේ කුමක්ද?"}, options:{en:["Downloads remote changes","Creates a new file","Uploads local commits to a remote"],si:["Remote Changes Download කිරීම","නව File එකක් සෑදීම","Local Commits Remote එකට යැවීම"]}, answerIndex:2, explanation:{en:"git push sends local commits to the configured remote repository.",si:"git push මඟින් Local Commits සම්බන්ධිත Remote Repository එකට යවයි."}},
    { question:{en:"What is a pull request used for?",si:"Pull Request එකක් භාවිත කරන්නේ කුමකටද?"}, options:{en:["Delete a branch automatically","Propose and review changes before merging","Change a commit author"],si:["Branch එකක් ස්වයංක්‍රීයව මකා දැමීමට","Merge කිරීමට පෙර වෙනස්කම් යෝජනා කර Review කිරීමට","Commit Author වෙනස් කිරීමට"]}, answerIndex:1, explanation:{en:"A pull request provides a place to discuss, review and approve proposed changes.",si:"Pull Request එකක් මඟින් යෝජිත වෙනස්කම් සාකච්ඡා කිරීමට, Review කිරීමට සහ අනුමත කිරීමට ඉඩ සලසයි."}},
    { question:{en:"What is a merge conflict?",si:"Merge Conflict එකක් යනු කුමක්ද?"}, options:{en:["Git cannot automatically combine overlapping changes","A failed internet connection only","A deleted repository"],si:["එකිනෙකට ගැටෙන වෙනස්කම් Git හට ස්වයංක්‍රීයව එකතු කළ නොහැකි වීම","Internet Connection එකක් අසාර්ථක වීම පමණක්","මකා දැමූ Repository එකක්"]}, answerIndex:0, explanation:{en:"A conflict occurs when Git needs a person to decide how overlapping changes should be combined.",si:"එකිනෙකට ගැටෙන වෙනස්කම් ඒකාබද්ධ කළ යුතු ආකාරය තීරණය කිරීමට Git හට පුද්ගල සහාය අවශ්‍ය වූ විට Conflict එකක් ඇති වේ."}},
    { question:{en:"What should a good team workflow include?",si:"හොඳ Team Workflow එකකට ඇතුළත් විය යුත්තේ කුමක්ද?"}, options:{en:["One shared password for everyone","Force-push every change to main","Small commits, review and clear communication"],si:["සියලු දෙනාට එකම Password එකක්","සෑම වෙනසක්ම Force-push කර main වෙත යැවීම","කුඩා Commits, Review සහ පැහැදිලි සන්නිවේදනය"]}, answerIndex:2, explanation:{en:"Small reviewed changes and clear communication reduce risk and make collaboration easier.",si:"කුඩා Review කළ වෙනස්කම් සහ පැහැදිලි සන්නිවේදනය අවදානම අඩු කර සහයෝගීතාව පහසු කරයි."}}
  ]
};

const javascriptLessonDetails = [{"en":["Variables store values under readable names. Use const when a binding will not be reassigned and let when it will change; both are block-scoped. JavaScript values include strings, numbers, booleans, undefined, null and objects.","Use typeof to inspect many values. Note that typeof null returns object for historical reasons."],"si":["Variables මඟින් අගයන්ට කියවීමට පහසු නම් ලබාදෙයි. නැවත අගය පවරන්නේ නැත්නම් const ද, වෙනස් කරනවා නම් let ද භාවිත කරන්න. දෙකම Block-scoped වේ.","බොහෝ අගයන්ගේ Type පරීක්ෂා කිරීමට typeof භාවිත කළ හැකියි. පැරණි හේතුවක් නිසා typeof null මඟින් object ලබාදෙන බව මතක තබාගන්න."]},{"en":["Arithmetic operators calculate values; comparison operators produce boolean results. Strict equality (===) compares both value and type without automatic type coercion.","Logical operators &&, || and ! combine or reverse conditions. Use parentheses when they make a complex expression easier to understand."],"si":["Arithmetic Operators මඟින් ගණනය කිරීම් සිදුකරන අතර Comparison Operators මඟින් Boolean ප්‍රතිඵල ලබාදෙයි. Strict Equality (===) අගය සහ Type දෙකම ස්වයංක්‍රීය Type Conversion නොකර සසඳයි.","&&, || සහ ! වැනි Logical Operators මඟින් කොන්දේසි එකතු කිරීම හෝ ප්‍රතිවිරුද්ධ කිරීම සිදු කරයි. සංකීර්ණ Expression පැහැදිලි කිරීමට වරහන් භාවිත කරන්න."]},{"en":["Use if and else to choose which instructions run. A switch statement is useful when one expression is compared with several known cases.","Loops repeat instructions. A for loop suits a counting pattern; a while loop continues while its condition is true. Make sure every loop has a way to finish."],"si":["ක්‍රියාත්මක විය යුතු උපදෙස් තෝරාගැනීමට if සහ else භාවිත කරන්න. එකම Expression එක Cases කිහිපයක් සමඟ සසඳන විට switch ප්‍රයෝජනවත් වේ.","Loops මඟින් උපදෙස් නැවත ක්‍රියාත්මක කරයි. ගණන් කිරීමකට for ද, Condition එක සත්‍යව පවතින තුරු while ද භාවිත කළ හැකියි. සෑම Loop එකකටම අවසන් වීමේ මාර්ගයක් තිබිය යුතුයි."]},{"en":["A function groups reusable instructions. Parameters are names in the function definition; arguments are the actual values supplied when calling it.","return sends a result back to the caller. Keep functions focused on one task and use descriptive names so they are easier to test and maintain."],"si":["Function එකක් මඟින් නැවත භාවිත කළ හැකි උපදෙස් එකට එකතු කරයි. Definition එකේ ඇති නම් Parameters වන අතර කැඳවන විට ලබාදෙන සැබෑ අගයන් Arguments වේ.","return මඟින් ප්‍රතිඵලය කැඳවූ ස්ථානයට ලබාදෙයි. Function එකක් එක් කාර්යයකට සීමා කර අර්ථවත් නම් යොදන්න."]},{"en":["An array stores an ordered list of values, with indexes starting at zero. map creates a new array by transforming each item; filter creates a new array containing matching items.","Objects group related information into key-value properties. Use dot notation for known property names and bracket notation for dynamic keys."],"si":["Array එකක් මඟින් අනුපිළිවෙළට අගයන් ගබඩා කරන අතර Index 0 සිට ආරම්භ වේ. map මඟින් එක් එක් Item වෙනස් කර නව Array එකක් සාදයි. filter මඟින් ගැළපෙන Items පමණක් තෝරා නව Array එකක් සාදයි.","Object එකක් මඟින් අදාළ තොරතුරු Key-Value Properties ලෙස එකතු කරයි. Property නම දන්නා විට Dot Notation ද, Dynamic Key සඳහා Bracket Notation ද භාවිත කරන්න."]},{"en":["The DOM is the browser's object representation of a page. JavaScript can select elements, update text and change attributes or classes.","Events include clicks and input changes. addEventListener registers a function to run when an event occurs. Use textContent for plain text rather than inserting untrusted strings as HTML."],"si":["DOM යනු Browser එක තුළ Web Page එක නිරූපණය කරන Object ව්‍යුහයයි. JavaScript මඟින් Elements තෝරා Text යාවත්කාලීන කිරීමටත් Attributes සහ Classes වෙනස් කිරීමටත් හැකියි.","Click සහ Input වෙනස්වීම් Events වේ. Event එකක් සිදුවූ විට Function එකක් ක්‍රියාත්මක කිරීමට addEventListener භාවිත කරයි. සාමාන්‍ය Text සඳහා textContent භාවිත කරන්න."]},{"en":["Asynchronous JavaScript allows work such as network requests to complete without blocking the rest of the page. A Promise represents a result that may be available later or may fail.","async functions return Promises and await waits for a Promise inside that function. Check response.ok and use try/catch because requests and data parsing can fail."],"si":["Asynchronous JavaScript මඟින් Network Request වැනි කාර්යයන් සිදුවන අතරතුර Page එකේ අනෙක් වැඩ අවහිර නොවී පවත්වාගත හැකියි. Promise එකක් යනු පසුව ලැබිය හැකි හෝ අසාර්ථක විය හැකි ප්‍රතිඵලයකි.","async Function එකක් Promise එකක් ලබාදෙන අතර await මඟින් එම Function එක තුළ Promise ප්‍රතිඵලය බලා සිටියි. Request හෝ Data Parsing අසාර්ථක විය හැකි නිසා response.ok පරීක්ෂා කර try/catch භාවිත කරන්න."]},{"en":["A practical project combines variables, conditions, functions, arrays and user interaction to solve a small problem. Define the goal and divide it into steps before coding.","Test normal inputs, empty values and boundary cases. Read errors carefully, change one thing at a time and explain how you checked the result."],"si":["ප්‍රායෝගික ව්‍යාපෘතියක් මඟින් Variables, Conditions, Functions, Arrays සහ User Interaction එකතු කර කුඩා ගැටලුවක් විසඳයි. Code ලිවීමට පෙර ඉලක්කය පැහැදිලි කර පියවරවලට බෙදන්න.","සාමාන්‍ය Inputs, හිස් අගයන් සහ සීමා අවස්ථා පරීක්ෂා කරන්න. Errors අවධානයෙන් කියවා වරකට එක් වෙනසක් කරන්න. ප්‍රතිඵලය පරීක්ෂා කළ ආකාරය පැහැදිලි කරන්න."]}];

const authoredCourseDetails: Record<string, Array<{ en: string[]; si: string[] }>> = {
  "css": [
    { en: ["CSS rules contain a selector and a declaration block. Selectors target elements by type, class, ID or relationship; declarations pair a property with a value. Prefer reusable classes for page styling and keep selectors understandable.", "The cascade resolves competing declarations using origin, importance, specificity and source order. Avoid relying on repeated overrides or excessive !important; inspect computed styles when a rule does not apply."], si: ["CSS Rule එකක Selector එකක් සහ Declaration Block එකක් ඇත. Selectors මඟින් Element Type, Class, ID හෝ සම්බන්ධතාව අනුව Elements තෝරයි. පිටු හැඩගැස්වීමට නැවත භාවිත කළ හැකි Classes යොදාගන්න.", "එකම Element එකට Rules කිහිපයක් බලපාන විට Cascade එක Origin, Importance, Specificity සහ Source Order අනුව තීරණය කරයි. අනවශ්‍ය !important සහ නැවත නැවත Overrides කිරීමෙන් වළකින්න."] },
    { en: ["Color values can use named colors, hexadecimal, RGB or HSL notation. Relative units such as rem and em help layouts adapt, while px is useful for precise small details. Choose readable font stacks and set line-height for comfortable reading.", "Check text and background contrast, include fallback fonts and avoid using color as the only way to communicate meaning. Use a consistent type scale rather than unrelated font sizes."], si: ["Colors සඳහා Named Colors, Hexadecimal, RGB හෝ HSL භාවිත කළ හැකියි. rem සහ em වැනි Relative Units මඟින් Layout අනුවර්තනය වීමට උපකාරී වන අතර px කුඩා නිශ්චිත විස්තර සඳහා ප්‍රයෝජනවත් වේ. කියවීමට පහසු Font Stack සහ Line-height තෝරන්න.", "Text සහ Background Contrast පරීක්ෂා කරන්න. Fallback Fonts යොදා Color එක පමණක් අර්ථය පෙන්වීමට භාවිත නොකරන්න. සමාන Type Scale එකක් පවත්වාගන්න."] },
    { en: ["The box model consists of content, padding, border and margin. By default, declared width applies to the content box; box-sizing: border-box includes padding and border in the declared size.", "Use padding for space inside an element and margin for space outside it. Reset sizing consistently with a universal border-box rule and check overflow when dimensions combine."], si: ["Box Model එක Content, Padding, Border සහ Margin යන කොටස් හතරෙන් සමන්විත වේ. Default ලෙස Width එක Content Box එකට අදාළ වන අතර box-sizing: border-box යෙදූ විට Padding සහ Border ද නියමිත Size එකට ඇතුළත් වේ.", "Element එකක් ඇතුළත ඉඩ සඳහා Padding ද පිටත ඉඩ සඳහා Margin ද භාවිත කරන්න. සියලු Elements සඳහා Border-box Sizing එක සමානව යොදා Overflow පරීක්ෂා කරන්න."] },
    { en: ["Flexbox is designed for arranging items along one main axis; use display: flex with justify-content and align-items to control distribution and alignment. Grid is designed for rows and columns and is useful for two-dimensional page layouts.", "Choose the layout model that matches the relationship between items. Allow items to wrap when needed and avoid fixed widths that cause overflow on narrow screens."], si: ["Flexbox මඟින් එක් ප්‍රධාන දිශාවක Items සකස් කිරීමට පහසුකම් සපයයි. display: flex සමඟ justify-content සහ align-items භාවිතයෙන් බෙදාහැරීම හා පෙළගැස්වීම පාලනය කරන්න. Grid මඟින් Rows සහ Columns දෙකම සැලසුම් කළ හැකියි.", "Items අතර සම්බන්ධතාවට ගැළපෙන Layout ක්‍රමය තෝරන්න. අවශ්‍ය විට Items Wrap වීමට ඉඩදී කුඩා තිරවල Overflow ඇති කරන Fixed Widths වළක්වන්න."] },
    { en: ["Responsive design lets a layout adapt to available space. Start with a usable narrow-screen layout, use flexible sizing and add media queries when the content needs a different arrangement at a breakpoint.", "Test the actual content at several viewport widths, not only device presets. Ensure images remain within their containers and navigation and text remain usable without horizontal scrolling."], si: ["Responsive Design මඟින් ලැබෙන Screen Space අනුව Layout එක වෙනස් වීමට ඉඩ සලසයි. මුලින් කුඩා තිරයකට ගැළපෙන Layout එකක් සකසා Flexible Sizing භාවිත කරන්න. Content එකට වෙනස් සැකසුමක් අවශ්‍ය වන විට Media Queries එක් කරන්න.", "Device Presets පමණක් නොව විවිධ Viewport Widths මත සැබෑ Content පරීක්ෂා කරන්න. Images Container තුළ පවතින බවත් Navigation සහ Text භාවිතයට පහසු බවත් තහවුරු කරන්න."] },
    { en: ["CSS transitions animate a property change over a specified duration. Keep motion subtle, choose properties that animate smoothly and respect the prefers-reduced-motion preference.", "For a responsive site project, combine semantic HTML with reusable CSS, a clear spacing and type scale, flexible layout and tested breakpoints. Review keyboard focus, contrast, content overflow and reduced-motion behavior before sharing the page."], si: ["CSS Transitions මඟින් Property එකක වෙනසක් නියමිත කාලයක් තුළ ක්‍රමයෙන් පෙන්වයි. Motion සරලව තබා Smooth ලෙස වෙනස් කළ හැකි Properties තෝරා prefers-reduced-motion Preference එකට ගරු කරන්න.", "Responsive Site Project එකකට Semantic HTML, නැවත භාවිත කළ හැකි CSS, සමාන Spacing හා Type Scale, Flexible Layout සහ පරීක්ෂා කළ Breakpoints එක් කරන්න. පිටුව බෙදාගැනීමට පෙර Keyboard Focus, Contrast, Overflow සහ Reduced Motion පරීක්ෂා කරන්න."] }
  ],

  "python-basics": [
    { en: ["Python uses indentation to define code blocks. Statements usually end at a newline; comments begin with #. Run a script with the Python interpreter and read error messages from the first relevant line.", "Use clear names and consistent indentation. A SyntaxError usually means Python cannot parse the statement, while a NameError often means a name was not defined."], si: ["Python හි Code Blocks හඳුනාගන්නේ Indentation මඟිනි. සාමාන්‍යයෙන් Statement එකක් Newline එකකින් අවසන් වන අතර Comment එකක් # මඟින් ආරම්භ වේ. Python Interpreter එකෙන් Script එක ධාවනය කර Error Message කියවන්න.", "පැහැදිලි නම් සහ එකම Indentation රටාවක් භාවිත කරන්න. SyntaxError යනු Code රීතියක් වැරදි බවත් NameError යනු නමක් නිර්වචනය කර නැති බවත් බොහෝ විට පෙන්වයි."] },
    { en: ["Python has int, float, str and bool types. input() returns text, so convert it with int() or float() before numeric calculations. Operators include +, -, *, /, //, %, and **.", "Check input before conversion and remember that / produces a floating-point result. Use parentheses to make expressions easier to read."], si: ["Python හි int, float, str සහ bool වැනි Data Types ඇත. input() මඟින් Text ලැබෙන නිසා ගණනය කිරීමට පෙර int() හෝ float() මඟින් පරිවර්තනය කරන්න. +, -, *, /, //, % සහ ** ප්‍රධාන Operators වේ.", "පරිවර්තනයට පෙර Input පරීක්ෂා කරන්න. / මඟින් Floating-point ප්‍රතිඵලයක් ලැබෙන බව මතක තබාගන්න. Expression පැහැදිලි කිරීමට වරහන් යොදන්න."] },
    { en: ["if, elif and else select a branch based on Boolean conditions. for iterates over an iterable; while repeats while its condition remains true.", "Use range() for counting loops and avoid changing the loop condition in a way that creates an endless loop. Test boundary values such as zero and the final allowed number."], si: ["Boolean Condition අනුව මාර්ගයක් තෝරාගැනීමට if, elif සහ else භාවිත කරයි. for මඟින් Iterable එකක අගයන් හරහා යන අතර while Condition එක සත්‍ය වන තුරු නැවත ක්‍රියාත්මක වේ.", "ගණන් කිරීමේ Loop සඳහා range() භාවිත කරන්න. අවසන් නොවන Loop ඇති නොවන ලෙස Condition පරීක්ෂා කරන්න. 0 සහ අවසාන සීමාව වැනි අගයන් පරීක්ෂා කරන්න."] },
    { en: ["Define a function with def and pass information through parameters. return sends a value back; print() only displays it. A module is a Python file whose reusable names can be imported.", "Keep functions focused, document non-obvious behavior and guard code that should run only when a file is executed directly with an if __name__ == '__main__' check."], si: ["def මඟින් Function එකක් නිර්වචනය කර Parameters හරහා තොරතුරු ලබාදෙයි. return මඟින් අගයක් ආපසු ලබාදෙන අතර print() කරන්නේ එය පෙන්වීමයි. නැවත භාවිත කළ හැකි Names ඇති Python File එකක් Module එකකි.", "Function එකක් එක් කාර්යයකට සීමා කරන්න. File එක සෘජුව ධාවනය කරන විට පමණක් ක්‍රියාත්මක විය යුතු Code සඳහා if __name__ == '__main__' භාවිත කරන්න."] },
    { en: ["Lists are ordered and mutable; tuples are ordered and immutable. Dictionaries map keys to values, while sets keep unique elements. Choose a collection based on the operations your task needs.", "Use meaningful dictionary keys and check whether a key exists before accessing optional data. A list comprehension can create a transformed list concisely."], si: ["Lists අනුපිළිවෙළට ඇති අතර වෙනස් කළ හැකියි. Tuples අනුපිළිවෙළට තිබුණත් වෙනස් කළ නොහැකියි. Dictionaries මඟින් Keys හා Values සම්බන්ධ කරන අතර Sets අනන්‍ය අගයන් තබාගනී.", "අර්ථවත් Dictionary Keys යොදන්න. Optional Data ලබාගැනීමට පෙර Key එක තිබේදැයි බලන්න. List Comprehension මඟින් නව List එකක් කෙටියෙන් සෑදිය හැකියි."] },
    { en: ["Use Path.open(\"x\", encoding='utf-8') for exclusive file creation, which fails if the file already exists. Use with to close the file reliably; handle FileExistsError and FileNotFoundError with specific except clauses.", "Validate paths and inputs, keep error messages useful and avoid catching every exception without a reason. Do not overwrite important files during practice."], si: ["දැනට ඇති ගොනුවක් නැවත ලිවීම වැළැක්වීමට Path.open(\"x\", encoding='utf-8') භාවිත කරන්න. \"x\" Mode එකෙන් ගොනුව දැනටමත් තිබේ නම් FileExistsError ලැබේ. with මඟින් ගොනුව නිවැරදිව Close වන අතර FileNotFoundError වැනි Exceptions ද විශේෂිතව හසුරුවන්න.", "Paths සහ Inputs පරීක්ෂා කරන්න. හේතුවක් නොමැතිව සියලු Exceptions අල්ලාගැනීමෙන් වළකින්න. පුහුණුවේදී වැදගත් ගොනු Overwrite නොකරන්න."] },
    { en: ["A class defines attributes and methods; an object is an instance of that class. __init__ initializes new instances and self refers to the current instance.", "Use classes when related state and behavior belong together. Keep attributes understandable and prefer composition when a class hierarchy would add unnecessary complexity."], si: ["Class එකක් Attributes සහ Methods නිර්වචනය කරයි. Object එකක් එම Class එකේ Instance එකකි. __init__ මඟින් නව Instance එකක් ආරම්භ කරන අතර self මඟින් වත්මන් Instance එක හඳුන්වයි.", "අදාළ State සහ Behavior එකට අයත් වන විට Classes භාවිත කරන්න. අනවශ්‍ය සංකීර්ණ Inheritance වෙනුවට Composition සලකා බලන්න."] },
    { en: ["A small project should have a clear input, processing step and output. Separate reusable logic into functions and keep user interaction at the program boundary.", "Test valid, invalid and empty inputs. Add a short README explaining how to run the program and what its limitations are."], si: ["කුඩා ව්‍යාපෘතියක පැහැදිලි Input, Processing සහ Output තිබිය යුතුයි. නැවත භාවිත කරන Logic Functions වලට වෙන් කර User Interaction වැඩසටහනේ සීමාවේ තබන්න.", "නිවැරදි, වැරදි සහ හිස් Inputs පරීක්ෂා කරන්න. වැඩසටහන ධාවනය කරන ආකාරය සහ සීමාවන් පැහැදිලි කරන කෙටි README එකක් එක් කරන්න."] }
  ],
  "sql-basics": [
    { en: ["A relational database stores related data in tables. Rows represent records and columns represent attributes. Choose a primary key that uniquely identifies each row.", "Use suitable data types and avoid storing multiple unrelated values in one column. A clear schema makes later queries and updates safer."], si: ["Relational Database එකක් අදාළ දත්ත Tables තුළ ගබඩා කරයි. Rows මඟින් Records ද Columns මඟින් Attributes ද නිරූපණය වේ. එක් එක් Row එක අනන්‍යව හඳුනාගන්නා Primary Key එකක් තෝරන්න.", "සුදුසු Data Types යොදා අදාළ නොවන අගයන් එක Column එකක ගබඩා කිරීමෙන් වළකින්න. පැහැදිලි Schema එකක් Queries සහ Updates පහසු කරයි."] },
    { en: ["SELECT chooses columns; FROM identifies the table; WHERE filters rows. Use comparison operators and combine conditions with AND, OR and NOT.", "Use parameterized queries in applications rather than joining untrusted input into SQL text. This helps prevent SQL injection."], si: ["SELECT මඟින් Columns තෝරන අතර FROM මඟින් Table එක සඳහන් කරයි. WHERE මඟින් Rows පෙරයි. Comparison Operators සහ AND, OR, NOT භාවිතයෙන් කොන්දේසි එකතු කරන්න.", "Application තුළ Untrusted Input SQL Text එකට එකතු නොකර Parameterized Queries භාවිත කරන්න. එය SQL Injection අවදානම අඩු කරයි."] },
    { en: ["ORDER BY sorts rows by one or more expressions. GROUP BY forms groups and aggregate functions such as COUNT, SUM and AVG calculate a value for each group.", "WHERE filters rows before grouping; HAVING filters groups after aggregation. Specify a stable sort when predictable ordering matters."], si: ["ORDER BY මඟින් Rows එකක් හෝ කිහිපයක් අනුව අනුපිළිවෙළට සකසයි. GROUP BY මඟින් කාණ්ඩ සාදන අතර COUNT, SUM සහ AVG වැනි Aggregate Functions අගයන් ගණනය කරයි.", "Grouping කිරීමට පෙර Rows පෙරීමට WHERE ද, Aggregation පසු Groups පෙරීමට HAVING ද භාවිත වේ. ස්ථාවර ප්‍රතිඵල සඳහා පැහැදිලි Sort එකක් යොදන්න."] },
    { en: ["JOIN combines related rows from tables using a join condition. INNER JOIN returns matching rows; LEFT JOIN keeps every row from the left table and fills missing right-side values with NULL.", "Use explicit JOIN conditions and qualify columns when names overlap. Check whether the relationship is one-to-one, one-to-many or many-to-many."], si: ["JOIN මඟින් Join Condition එකක් අනුව Tables අතර අදාළ Rows එකතු කරයි. INNER JOIN ගැළපෙන Rows ලබාදෙන අතර LEFT JOIN වම් Table එකේ සියලු Rows තබා නොගැළපෙන දකුණු අගයන් NULL කරයි.", "පැහැදිලි JOIN Conditions යොදන්න. සම්බන්ධතාව One-to-one, One-to-many හෝ Many-to-many ද යන්න හඳුනාගන්න."] },
    { en: ["INSERT adds rows, UPDATE changes existing rows and DELETE removes rows. Always check the WHERE condition before running an UPDATE or DELETE.", "Practise changes in a test database and use transactions where supported so a group of related changes can be committed or rolled back together."], si: ["INSERT මඟින් Rows එක් කරයි. UPDATE මඟින් පවතින Rows වෙනස් කරන අතර DELETE මඟින් Rows ඉවත් කරයි. UPDATE හෝ DELETE ක්‍රියාත්මක කිරීමට පෙර WHERE Condition පරීක්ෂා කරන්න.", "වෙනස්කම් Test Database එකක පුහුණු කරන්න. සහාය ඇති විට Transactions භාවිතයෙන් අදාළ වෙනස්කම් Commit හෝ Rollback කරන්න."] },
    { en: ["Constraints protect data quality: NOT NULL requires a value, UNIQUE prevents duplicate values, CHECK validates a condition and FOREIGN KEY enforces a relationship.", "Indexes can speed up selected lookups but use storage and add work to writes. Index columns based on real query patterns, not every column automatically."], si: ["Constraints මඟින් දත්තවල ගුණාත්මකභාවය රකියි. NOT NULL අගයක් අනිවාර්ය කරයි, UNIQUE Duplicate වළක්වයි, CHECK කොන්දේසියක් පරීක්ෂා කරයි, FOREIGN KEY සම්බන්ධතාවක් පවත්වාගනී.", "Indexes මඟින් ඇතැම් Searches වේගවත් කළ හැකි නමුත් Storage භාවිත කරන අතර Writes සඳහා අමතර කාර්යයක් එක් කරයි. සැබෑ Query අවශ්‍යතා අනුව Index තෝරන්න."] },
    { en: ["A database project begins with requirements and entities. Draw the relationships, define keys and constraints, then write queries for the actions users need.", "Test empty results, duplicate values and invalid references. Keep sample data fictional and document how to create and reset the practice database."], si: ["Database ව්‍යාපෘතියක් Requirements සහ Entities හඳුනාගැනීමෙන් ආරම්භ වේ. Relationships අඳින්න, Keys සහ Constraints නිර්වචනය කර පරිශීලකයන්ට අවශ්‍ය ක්‍රියා සඳහා Queries ලියන්න.", "හිස් ප්‍රතිඵල, Duplicate Values සහ වැරදි References පරීක්ෂා කරන්න. ආදර්ශ දත්ත Fictional ලෙස තබා Database එක සෑදීම හා Reset කිරීම ලේඛනගත කරන්න."] }
  ],
  "git-github": [
    { en: ["A repository contains project files and Git history. A commit records a snapshot of tracked changes with a message explaining why the change was made.", "Check git status before staging. Review git diff so you understand what will be included in a commit."], si: ["Repository එකක Project Files සහ Git History අඩංගු වේ. Commit එකක් මඟින් Track කරන වෙනස්කම් Snapshot එකක් ලෙස සටහන් කර එම වෙනස කළ හේතුව Message එකකින් දක්වයි.", "Stage කිරීමට පෙර git status බලන්න. Commit එකට ඇතුළත් වන දේ තේරුම් ගැනීමට git diff පරීක්ෂා කරන්න."] },
    { en: ["A branch is an independent line of development. Merge integrates changes from another branch; a pull request lets people review proposed changes before integration.", "Use short-lived feature branches and small commits. Resolve conflicts by understanding both edits rather than blindly choosing one side."], si: ["Branch එකක් යනු වෙනම Development මාර්ගයකි. Merge මඟින් වෙනත් Branch එකක වෙනස්කම් එකතු කරයි. Pull Request මඟින් ඒවා එක් කිරීමට පෙර Review කළ හැකියි.", "කෙටි කාලීන Feature Branch සහ කුඩා Commits භාවිත කරන්න. Conflict එකක් ඇති විට එක් පැත්තක් අන්ධව තෝරා නොගෙන වෙනස්කම් දෙකම තේරුම් ගන්න."] },
    { en: ["A remote is a named reference to a repository hosted elsewhere. clone copies a repository locally, fetch downloads remote history, pull fetches and integrates, and push publishes local commits.", "Check the remote URL and branch before pushing. Do not publish passwords, tokens or private configuration files."], si: ["Remote යනු වෙනත් ස්ථානයක Host කර ඇති Repository එකකට යොදන නමකි. clone මඟින් Copy කරයි, fetch මඟින් Remote History ලබාගනී, pull මඟින් ලබාගෙන ඒකාබද්ධ කරයි, push මඟින් Local Commits ප්‍රකාශ කරයි.", "Push කිරීමට පෙර Remote URL සහ Branch පරීක්ෂා කරන්න. Passwords, Tokens හෝ රහස් Configuration Files Publish නොකරන්න."] },
    { en: ["A pull request describes a proposed change, links related work and invites review. Useful reviews check correctness, readability, tests and unintended effects.", "Keep the request focused and explain how it was tested. Respond to feedback with specific changes or a clear technical reason."], si: ["Pull Request එකක් යෝජිත වෙනස විස්තර කර අදාළ වැඩ සම්බන්ධ කර Review ඉල්ලා සිටියි. හොඳ Review එකක් නිවැරදිභාවය, කියවීමට පහසුව, Tests සහ අනපේක්ෂිත බලපෑම් පරීක්ෂා කරයි.", "Pull Request එක එක් අරමුණකට සීමා කර පරීක්ෂා කළ ආකාරය සඳහන් කරන්න. Feedback සඳහා පැහැදිලි වෙනස්කම් හෝ තාක්ෂණික හේතුවක් ලබාදෙන්න."] },
    { en: ["A merge conflict occurs when Git cannot automatically combine overlapping edits. Inspect conflict markers, decide the intended final content and remove the markers before continuing.", "Run the relevant tests after resolving a conflict. Review the final diff and ask a teammate when the correct behavior is unclear."], si: ["එකිනෙකට ගැටෙන වෙනස්කම් Git හට ස්වයංක්‍රීයව එකතු කළ නොහැකි විට Merge Conflict එකක් ඇති වේ. Conflict Markers පරීක්ෂා කර අවශ්‍ය අවසන් අන්තර්ගතය තෝරා Markers ඉවත් කරන්න.", "Conflict විසඳූ පසු අදාළ Tests ධාවනය කරන්න. අවසන් Diff එක පරීක්ෂා කර නිවැරදි හැසිරීම පැහැදිලි නැත්නම් කණ්ඩායමේ අයෙකුගෙන් විමසන්න."] },
    { en: ["A safe team workflow uses an issue or task, a feature branch, focused commits, a pull request, review, automated checks and a deliberate merge.", "Protect the main branch, require review for important changes and keep credentials out of version control. Record release notes for user-visible updates."], si: ["ආරක්ෂිත Team Workflow එකක Task එකක්, Feature Branch එකක්, අදාළ Commits, Pull Request, Review, Automated Checks සහ සැලකිලිමත් Merge එකක් ඇතුළත් වේ.", "Main Branch එක ආරක්ෂා කර වැදගත් වෙනස්කම් සඳහා Review අවශ්‍ය කරන්න. Credentials Version Control තුළ නොතබා පරිශීලකයන්ට පෙනෙන Updates සඳහා Release Notes ලියන්න."] }
  ],
  "node-backend": [
    {
      en: [
        "Node.js is a JavaScript runtime that lets JavaScript run outside a browser. It is commonly used for servers, command-line tools and automation. The built-in node:http module can create a small HTTP server without adding a web framework. A server listens on a port, receives requests and sends responses.",
        "A request contains details such as its method, URL and headers. A response should include an appropriate status code, a content type and a body. Keep the server's responsibilities small: accept a request, call the relevant application logic and return a predictable result. Use the PORT environment variable so the hosting platform can choose the listening port."
      ],
      si: [
        "Node.js යනු Browser එකෙන් පිටත JavaScript ක්‍රියාත්මක කිරීමට ඉඩදෙන Runtime එකකි. Servers, Command-line Tools සහ Automation සඳහා එය භාවිත වේ. අමතර Web Framework එකක් නොමැතිව කුඩා HTTP Server එකක් සෑදීමට Built-in node:http Module එක භාවිත කළ හැකියි. Server එකක් Port එකක Listen කර Requests ලබාගෙන Responses යවයි.",
        "Request එකක Method, URL සහ Headers වැනි තොරතුරු අඩංගු වේ. Response එකකට සුදුසු Status Code එකක්, Content Type එකක් සහ Body එකක් තිබිය යුතුයි. Server එකේ වගකීම් සරලව තබාගන්න: Request එක ලබාගෙන අදාළ Application Logic ක්‍රියාත්මක කර පුරෝකථනය කළ හැකි ප්‍රතිඵලයක් ලබාදෙන්න. Hosting Platform එකට Port එක තෝරාගත හැකි වන ලෙස PORT Environment Variable එක භාවිත කරන්න."
      ]
    },
    {
      en: [
        "HTTP provides the request-and-response rules used by web APIs. REST-style APIs commonly use GET to read resources, POST to create a resource, PATCH to make a partial update and DELETE to remove a resource. A route should make its resource and action clear, for example GET /api/courses and POST /api/courses.",
        "Choose status codes that describe the outcome: 200 for a successful read, 201 for a created resource, 400 for invalid input and 404 when a resource does not exist. Return consistent JSON shapes and do not report success before the operation has actually completed. GET requests should retrieve information rather than secretly changing stored data."
      ],
      si: [
        "Web APIs භාවිත කරන Request සහ Response නීති HTTP මඟින් සපයයි. REST ආකාරයේ APIs සාමාන්‍යයෙන් Resources කියවීමට GET, Resource එකක් සෑදීමට POST, කොටසක් යාවත්කාලීන කිරීමට PATCH සහ Resource එකක් ඉවත් කිරීමට DELETE භාවිත කරයි. උදාහරණයක් ලෙස GET /api/courses සහ POST /api/courses වැනි Routes මඟින් Resource එක සහ ක්‍රියාව පැහැදිලි කළ යුතුයි.",
        "ප්‍රතිඵලය විස්තර කරන Status Codes තෝරන්න: සාර්ථක Read එකකට 200, අලුතින් සාදන Resource එකකට 201, අවලංගු Input එකකට 400 සහ Resource එකක් නොමැති විට 404. එකම ආකාරයේ JSON Response ලබාදෙන්න. Operation එක සැබවින්ම අවසන් වීමට පෙර සාර්ථක බව නොපෙන්වන්න. GET Requests මඟින් තොරතුරු ලබාගත යුතු අතර ගබඩා කළ දත්ත රහසිගතව වෙනස් නොකළ යුතුයි."
      ]
    },
    {
      en: [
        "Middleware is a function that runs during the request-and-response cycle. It can inspect a request, add information, finish the response or pass control to the next middleware with next(). Common uses include request logging, JSON body parsing, authentication checks and input validation.",
        "Register middleware in a deliberate order because earlier middleware runs first. Parse request bodies before routes that read them, and place error-handling middleware where it can receive errors from route handlers. Set sensible request-size limits and avoid logging passwords, access tokens or private request bodies."
      ],
      si: [
        "Middleware යනු Request සහ Response ක්‍රියාවලිය අතරතුර ක්‍රියාත්මක වන Function එකකි. එයට Request එකක් පරීක්ෂා කිරීම, තොරතුරු එක් කිරීම, Response එක අවසන් කිරීම හෝ next() මඟින් ඊළඟ Middleware එකට පාලනය ලබාදීම කළ හැකියි. Request Logging, JSON Body Parsing, Authentication Checks සහ Input Validation පොදු භාවිතයන් වේ.",
        "Middleware ක්‍රියාත්මක වන අනුපිළිවෙළ වැදගත් බැවින් ඒවා සැලසුම් කර Register කරන්න. Request Body කියවන Routes වලට පෙර Body Parser එක යොදන්න. Route Handlers වලින් ලැබෙන Errors ලබාගත හැකි ස්ථානයක Error-handling Middleware තබන්න. Request Size සීමා යොදා Passwords, Access Tokens හෝ පෞද්ගලික Request Bodies Logs තුළ තබන්න එපා."
      ]
    },
    {
      en: [
        "A backend normally separates route handlers from data-access code. A route validates the request and decides which operation is needed; a repository or service performs the database work. This separation makes each part easier to test and change without mixing HTTP details with SQL.",
        "Use parameterized queries for values supplied by a request. With the node-postgres style, placeholders such as $1 are paired with a separate values array. Never build SQL by concatenating user input into the query string. Handle a missing record explicitly and return only the fields the API needs."
      ],
      si: [
        "Backend එකක Route Handlers සහ Data-access Code වෙන වෙනම තබාගැනීම සාමාන්‍ය ක්‍රමයකි. Route එක Request එක Validate කර අවශ්‍ය Operation එක තීරණය කරයි. Repository හෝ Service එක Database කාර්යය සිදු කරයි. මෙසේ වෙන් කිරීමෙන් HTTP Details සහ SQL එකට මිශ්‍ර නොකර එක් එක් කොටස පරීක්ෂා කිරීම හා වෙනස් කිරීම පහසු වේ.",
        "Request එකකින් ලැබෙන Values සඳහා Parameterized Queries භාවිත කරන්න. node-postgres ආකාරයේදී $1 වැනි Placeholders වෙනම Values Array එකක් සමඟ යොදයි. User Input Query String එකට එකතු කර SQL සෑදීමෙන් වළකින්න. Record එකක් නොමැති අවස්ථාව පැහැදිලිව හසුරුවා API එකට අවශ්‍ය Fields පමණක් ලබාදෙන්න."
      ]
    },
    {
      en: [
        "Authentication verifies the identity of a user; authorization decides what that verified user is allowed to do. A backend should establish identity from a validated session or token and then check permissions for each protected operation. A browser-supplied user ID or role is not proof of identity or permission.",
        "Apply least privilege: learners should access only their own private records, while administrative actions require a separately verified admin role. Check ownership on the server for every read or change involving private data. Return 401 when authentication is missing and 403 when an authenticated user lacks permission."
      ],
      si: [
        "Authentication මඟින් පරිශීලකයාගේ අනන්‍යතාව තහවුරු කරයි. Authorization මඟින් එසේ තහවුරු කළ පරිශීලකයාට කළ හැකි දේ තීරණය කරයි. Backend එකක් Validate කළ Session හෝ Token එකකින් අනන්‍යතාව ලබාගෙන ආරක්ෂිත සෑම Operation එකකටම අවසර පරීක්ෂා කළ යුතුයි. Browser එකෙන් එවන User ID හෝ Role එක අනන්‍යතාවයට හෝ අවසරයට සාක්ෂියක් නොවේ.",
        "Least Privilege මූලධර්මය අනුගමනය කරන්න: Learners තමන්ගේ පෞද්ගලික Records පමණක් ලබාගත යුතු අතර Administrative Actions සඳහා වෙනම තහවුරු කළ Admin Role එකක් අවශ්‍ය වේ. පෞද්ගලික දත්ත කියවන හෝ වෙනස් කරන සෑම අවස්ථාවකම Server එකේ Ownership පරීක්ෂා කරන්න. Authentication නොමැති විට 401 ද, තහවුරු කළ පරිශීලකයාට අවසර නොමැති විට 403 ද ලබාදෙන්න."
      ]
    },
    {
      en: [
        "Validate data on the server even when a form also validates it in the browser. Treat every request body as untrusted: check that it has the expected shape, that required values have the correct type and that text is trimmed and kept within a sensible length. Reject unexpected fields when the API contract requires a fixed shape.",
        "Use safe defaults and return clear validation errors without exposing stack traces or internal database details. Limit request-body size, use parameterized database queries, keep secrets in protected environment configuration and update dependencies deliberately. Validation improves data quality, but it does not replace authentication, authorization or output encoding."
      ],
      si: [
        "Form එකක් Browser එකේ Validation කළත් Server එකේද Data Validate කළ යුතුයි. සෑම Request Body එකක්ම විශ්වාස කළ නොහැකි Input එකක් ලෙස සලකන්න: අපේක්ෂිත Structure එක තිබේද, අවශ්‍ය Values නිවැරදි Type එකකද, Text Trim කර සාධාරණ දිගකට සීමා කර තිබේද යන්න පරීක්ෂා කරන්න. API Contract එකට ස්ථාවර Structure එකක් අවශ්‍ය නම් අනපේක්ෂිත Fields ප්‍රතික්ෂේප කරන්න.",
        "ආරක්ෂිත Defaults භාවිත කර Stack Traces හෝ අභ්‍යන්තර Database තොරතුරු හෙළි නොකර පැහැදිලි Validation Errors ලබාදෙන්න. Request Body Size සීමා කරන්න, Parameterized Database Queries භාවිත කරන්න, Secrets ආරක්ෂිත Environment Configuration තුළ තබන්න සහ Dependencies සැලකිල්ලෙන් යාවත්කාලීන කරන්න. Validation මඟින් Data Quality වැඩි කළත් Authentication, Authorization හෝ Output Encoding වෙනුවට එය භාවිත කළ නොහැක."
      ]
    },
    {
      en: [
        "Test backend behavior at more than one level. Unit tests check small functions such as validators; integration tests check how routes, middleware and data services work together. Include successful requests as well as missing fields, invalid values, unknown IDs and service failures.",
        "Node.js includes the node:test and node:assert modules for a built-in test runner and assertions. Tests should verify both the returned status or value and important side effects. Keep test data isolated, avoid real learner records and make failures explain which behavior was expected."
      ],
      si: [
        "Backend හැසිරීම මට්ටම් කිහිපයකින් පරීක්ෂා කරන්න. Unit Tests මඟින් Validators වැනි කුඩා Functions පරීක්ෂා කරයි. Integration Tests මඟින් Routes, Middleware සහ Data Services එකට ක්‍රියා කරන ආකාරය පරීක්ෂා කරයි. සාර්ථක Requests පමණක් නොව Missing Fields, Invalid Values, නොමැති IDs සහ Service Failures ද ඇතුළත් කරන්න.",
        "Node.js තුළ Built-in Test Runner එකක් සහ Assertions සඳහා node:test හා node:assert Modules ඇත. Tests මඟින් ආපසු ලැබෙන Status හෝ Value පමණක් නොව වැදගත් Side Effects ද තහවුරු කළ යුතුයි. Test Data වෙන් කර තබා සැබෑ Learner Records භාවිත නොකරන්න. අපේක්ෂිත හැසිරීම කුමක්දැයි පැහැදිලි වන ලෙස Failures සකසන්න."
      ]
    },
    {
      en: [
        "Prepare a backend for deployment by configuring its runtime version, environment variables, database connection and health endpoint. The server should listen on the port supplied by the hosting environment. Keep development settings separate from production settings and never commit secret values to the repository.",
        "Before release, run automated checks, apply reviewed database migrations and confirm that health checks work. Use HTTPS, restrict access to logs and avoid recording credentials or private learner data. Handle shutdown signals so the server can stop accepting new requests and close resources cleanly; monitor errors and keep a tested rollback plan."
      ],
      si: [
        "Backend එකක් Deployment සඳහා සූදානම් කිරීමේදී Runtime Version, Environment Variables, Database Connection සහ Health Endpoint සකසන්න. Hosting Environment එකෙන් ලබාදෙන Port එකේ Server එක Listen කළ යුතුයි. Development Settings සහ Production Settings වෙන් කර තබා Secret Values Repository එකට Commit නොකරන්න.",
        "Release කිරීමට පෙර Automated Checks ක්‍රියාත්මක කර, පරීක්ෂා කළ Database Migrations යොදා Health Checks ක්‍රියා කරන බව තහවුරු කරන්න. HTTPS භාවිත කර Logs වෙත ප්‍රවේශය සීමා කරන්න. Credentials හෝ පෞද්ගලික Learner Data Logs තුළ සටහන් නොකරන්න. Shutdown Signals ලැබුණු විට නව Requests නවතා Resources නිසි ලෙස වසා දැමීමට Server එක සකසන්න. Errors නිරීක්ෂණය කර පරීක්ෂා කළ Rollback Plan එකක් තබාගන්න."
      ]
    }
  ],
  "full-stack": [
  {
    "en": [
      "Frontend foundations cover the browser-facing part of an application: semantic page structure, accessible controls, responsive layout and clear interaction states. The frontend should present data and collect user input, but it should not be trusted to enforce permissions or protect private records.",
      "Separate reusable interface components from data-fetching and business rules. Represent loading, empty, success and error states explicitly. Validate input for a helpful user experience, then repeat all important validation on the server because browser code can be changed by a user."
    ],
    "si": [
      "Frontend මූලික කරුණු යනු Application එකක Browser එකෙන් පෙනෙන කොටසයි. එයට Semantic Page Structure, භාවිතයට පහසු Controls, Responsive Layout සහ පැහැදිලි Interaction States ඇතුළත් වේ. Frontend එක Data පෙන්වීම සහ User Input ලබාගැනීම කළ යුතු නමුත් Permissions හෝ පෞද්ගලික Records ආරක්ෂා කිරීම සඳහා එය පමණක් විශ්වාස නොකළ යුතුයි.",
      "නැවත භාවිත කළ හැකි UI Components, Data Fetching සහ Business Rules වලින් වෙන් කරන්න. Loading, Empty, Success සහ Error States පැහැදිලිව පෙන්වන්න. පරිශීලක අත්දැකීම සඳහා Input Validate කළත් Browser Code වෙනස් කළ හැකි බැවින් වැදගත් Validation Server එකේද නැවත කරන්න."
    ]
  },
  {
    "en": [
      "React applications are commonly organized as a tree of components. Keep each component focused, pass data through props and keep state close to the components that need it. Move shared state upward only when multiple parts of the interface must coordinate.",
      "Use stable keys when rendering lists, keep side effects in the appropriate effect or event handler, and avoid duplicating values that can be derived from existing state. Organize routes, shared UI, feature logic and API access so that the application remains understandable as it grows."
    ],
    "si": [
      "React Applications සාමාන්‍යයෙන් Components Tree එකක් ලෙස සංවිධානය කරයි. එක් Component එකකට පැහැදිලි වගකීමක් ලබාදී Props මඟින් Data යවන්න. අවශ්‍ය Components අසල State තබාගන්න. Interface කොටස් කිහිපයකට එකම State එක අවශ්‍ය වූ විට පමණක් එය ඉහළ මට්ටමකට ගෙන යන්න.",
      "Lists පෙන්වීමේදී Stable Keys භාවිත කරන්න. Side Effects සුදුසු Effect හෝ Event Handler තුළ තබන්න. පවතින State වලින් ගණනය කළ හැකි Values නැවත වෙනම ගබඩා කිරීමෙන් වළකින්න. Application එක විශාල වන විටත් තේරුම් ගැනීමට පහසු වන ලෙස Routes, Shared UI, Feature Logic සහ API Access සංවිධානය කරන්න."
    ]
  },
  {
    "en": [
      "A backend API defines the operations a client may request and the data shape returned for each outcome. Use resource-oriented routes and suitable HTTP methods, validate request bodies, return consistent JSON and select status codes that describe success or failure.",
      "Keep route handlers thin: authenticate the request, authorize the action, validate input and call a service or repository. Handle expected errors deliberately and avoid exposing stack traces, database details or secrets. The API contract should be clear enough that a frontend can use it without guessing."
    ],
    "si": [
      "Backend API එකක් මඟින් Client එකකට ඉල්ලා සිටිය හැකි Operations සහ එක් එක් ප්‍රතිඵලයට ලැබෙන Data Structure නිර්වචනය කරයි. Resources මත පදනම් වූ Routes සහ සුදුසු HTTP Methods භාවිත කර Request Bodies Validate කර සමාන JSON Responses සහ ප්‍රතිඵලයට ගැළපෙන Status Codes ලබාදෙන්න.",
      "Route Handlers සරලව තබන්න: Request එක Authenticate කර Action එක Authorize කර Input Validate කර Service හෝ Repository එකක් කැඳවන්න. අපේක්ෂිත Errors නිසි ලෙස හසුරුවා Stack Traces, Database Details හෝ Secrets හෙළි නොකරන්න. අනුමාන කිරීමකින් තොරව Frontend එකට භාවිත කළ හැකි පැහැදිලි API Contract එකක් සකසන්න."
    ]
  },
  {
    "en": [
      "Database design starts by identifying the entities the application stores and the relationships between them. Give each record a stable primary key, use foreign keys for relationships, choose appropriate data types and add constraints for rules that must always hold.",
      "Normalize repeated information where appropriate, index columns used frequently for lookups and review query plans when performance becomes important. Use migrations to make schema changes repeatable, and use parameterized queries or a safe data-access library rather than joining untrusted input into SQL."
    ],
    "si": [
      "Database Design ආරම්භ වන්නේ Application එකේ ගබඩා කරන Entities සහ ඒවා අතර Relationships හඳුනාගැනීමෙනි. සෑම Record එකකටම ස්ථාවර Primary Key එකක් ලබාදී Relationships සඳහා Foreign Keys, සුදුසු Data Types සහ අනිවාර්ය නීති සඳහා Constraints යොදන්න.",
      "අවශ්‍ය තැන්වල නැවත නැවත ඇති දත්ත Normalize කරන්න. නිතර Search කරන Columns සඳහා Indexes යොදා Performance වැදගත් වන විට Query Plans පරීක්ෂා කරන්න. Schema වෙනස්කම් නැවත ක්‍රියාත්මක කළ හැකි ලෙස Migrations භාවිත කරන්න. විශ්වාස කළ නොහැකි Input SQL සමඟ සෘජුව එකතු නොකර Parameterized Queries හෝ ආරක්ෂිත Data-access Library එකක් භාවිත කරන්න."
    ]
  },
  {
    "en": [
      "Authentication establishes who is making a request, while authorization checks whether that identity may perform a particular action on a particular resource. A successful sign-in does not automatically grant access to every learner, course or administrative feature.",
      "Verify sessions or tokens on the server, check permissions and record ownership for every protected operation, and apply least privilege. Protect session cookies, use secure transport, provide clear sign-out behavior and avoid trusting role names or user IDs supplied only by the browser."
    ],
    "si": [
      "Authentication මඟින් Request එකක් එවන්නේ කවුදැයි තහවුරු කරන අතර Authorization මඟින් එම පරිශීලකයාට නිශ්චිත Resource එකක නිශ්චිත Action එකක් කළ හැකිදැයි පරීක්ෂා කරයි. Sign-in වීමෙන් සියලු Learners, Courses හෝ Admin Features වෙත ස්වයංක්‍රීය අවසරයක් ලැබෙන්නේ නැත.",
      "Server එකේ Sessions හෝ Tokens තහවුරු කර සෑම ආරක්ෂිත Operation එකකදීම Permissions සහ Record Ownership පරීක්ෂා කරන්න. Least Privilege අනුගමනය කරන්න. Session Cookies ආරක්ෂා කර Secure Transport භාවිත කර පැහැදිලි Sign-out ක්‍රියාවලියක් සපයන්න. Browser එකෙන් පමණක් ලැබෙන Role Names හෝ User IDs විශ්වාස නොකරන්න."
    ]
  },
  {
    "en": [
      "Unit tests verify small functions or components in isolation. Integration tests verify that connected parts such as an API route and its data layer work together. End-to-end tests exercise a complete user journey through the application as a learner would experience it.",
      "Test normal behavior and boundary cases: empty lists, invalid input, missing records, permission failures and network errors. Use predictable test data, isolate tests from real learner accounts and check both visible outcomes and important side effects. Run the full automated suite before merging a change."
    ],
    "si": [
      "Unit Tests මඟින් කුඩා Functions හෝ Components වෙන වෙනම පරීක්ෂා කරයි. Integration Tests මඟින් API Route එකක් සහ Data Layer එකක් වැනි සම්බන්ධිත කොටස් එකට ක්‍රියා කරන ආකාරය පරීක්ෂා කරයි. End-to-end Tests මඟින් Learner කෙනෙකු Application එක භාවිත කරන සම්පූර්ණ User Journey එක පරීක්ෂා කරයි.",
      "සාමාන්‍ය හැසිරීම් සහ සීමා අවස්ථා පරීක්ෂා කරන්න: හිස් Lists, අවලංගු Input, නොමැති Records, Permission Failures සහ Network Errors. පුරෝකථනය කළ හැකි Test Data භාවිත කර සැබෑ Learner Accounts වලින් Tests වෙන් කරන්න. පෙනෙන ප්‍රතිඵල සහ වැදගත් Side Effects දෙකම පරීක්ෂා කරන්න. වෙනසක් Merge කිරීමට පෙර සම්පූර්ණ Automated Test Suite එක ක්‍රියාත්මක කරන්න."
    ]
  },
  {
    "en": [
      "Deployment moves a tested application into a hosting environment. Configure runtime versions, environment variables, database connectivity, HTTPS, health checks and access to operational logs. Keep development and production configuration separate, and never commit credentials or private keys to source control.",
      "Monitoring helps detect availability, error-rate and response-time changes after release. Review alerts, protect logs from sensitive data, back up important records and document a rollback procedure. Apply database migrations carefully and confirm the deployed version is healthy before directing normal traffic to it."
    ],
    "si": [
      "Deployment මඟින් පරීක්ෂා කළ Application එක Hosting Environment එකකට ගෙන යයි. Runtime Versions, Environment Variables, Database Connectivity, HTTPS, Health Checks සහ Operational Logs වෙත ප්‍රවේශය සකසන්න. Development සහ Production Configurations වෙන් කර Credentials හෝ Private Keys Source Control තුළ Commit නොකරන්න.",
      "Release කිරීමෙන් පසු Availability, Error Rates සහ Response Times වෙනස්වීම් හඳුනාගැනීමට Monitoring උපකාරී වේ. Alerts පරීක්ෂා කර Logs තුළ පෞද්ගලික දත්ත ආරක්ෂා කර වැදගත් Records Backup කර Rollback ක්‍රමයක් ලේඛනගත කරන්න. Database Migrations සැලකිල්ලෙන් ක්‍රියාත්මක කර සාමාන්‍ය Traffic යැවීමට පෙර Deploy කළ Version එක නිවැරදිව ක්‍රියා කරන බව තහවුරු කරන්න."
    ]
  },
  {
    "en": [
      "A capstone combines the skills from the earlier lessons into one coherent application. Begin with a small problem statement, identify the users and their permitted actions, sketch the main screens, define the API contract and model the data before implementation.",
      "Build one complete vertical journey first, such as browsing a course and viewing its details. Then add protected editing, validation, progress persistence and useful error states. Finish with automated tests, an accessibility review, setup documentation and a deployment checklist. A feature is complete only when its expected behavior has been tested."
    ],
    "si": [
      "Capstone Project එකක් මඟින් පෙර පාඩම්වල ඉගෙනගත් කුසලතා එකම සම්පූර්ණ Application එකකට එක් කරයි. කුඩා Problem Statement එකකින් ආරම්භ කර Users, ඔවුන්ට අවසර ඇති Actions, ප්‍රධාන Screens, API Contract සහ Data Model එක Implementation කිරීමට පෙර සැලසුම් කරන්න.",
      "Course එකක් Browse කර එහි විස්තර බැලීම වැනි සම්පූර්ණ User Journey එකක් මුලින් සාදන්න. ඉන්පසු ආරක්ෂිත Editing, Validation, Progress Persistence සහ ප්‍රයෝජනවත් Error States එක් කරන්න. අවසානයේ Automated Tests, Accessibility Review, Setup Documentation සහ Deployment Checklist සම්පූර්ණ කරන්න. Feature එකක් සම්පූර්ණ වන්නේ එහි අපේක්ෂිත හැසිරීම පරීක්ෂා කළ පසුවයි."
    ]
  }
]
};

const authoredCourseExamples: Record<string, string[]> = {
  "css": [
    ".card {\n  padding: 1rem;\n  border: 1px solid #d1d5db;\n}\n\n.card h2 {\n  color: #1f2937;\n}",
    ":root {\n  --space: 1rem;\n  --text: #222;\n}\n\nbody {\n  color: var(--text);\n  font: 1rem/1.6 system-ui, sans-serif;\n  padding: var(--space);\n}",
    "* {\n  box-sizing: border-box;\n}\n\n.panel {\n  width: 20rem;\n  padding: 1rem;\n  border: 2px solid #555;\n  margin: 1rem auto;\n}",
    ".toolbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}\n\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 1rem;\n}",
    ".page {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n}\n\n@media (min-width: 48rem) {\n  .page { grid-template-columns: 16rem 1fr; }\n}",
    ".button {\n  transition: background-color 180ms ease, transform 180ms ease;\n}\n\n.button:hover { transform: translateY(-2px); }\n\n@media (prefers-reduced-motion: reduce) {\n  .button { transition: none; }\n}"
  ],

  "python-basics": [
    "learner_name = \"Nimal\"\ncompleted_lessons = 2\ncompleted_lessons += 1\nprint(type(learner_name).__name__, completed_lessons)",
    "price = 1200.0\nquantity = 2\ntotal = price * quantity\nprint(f\"Total: {total:.2f}\")\nprint(7 // 2, 7 % 2, 2 ** 3)",
    "marks = 72\nif marks >= 75:\n    print(\"Distinction\")\nelif marks >= 50:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")\n\nfor number in range(1, 4):\n    print(number)",
    "def calculate_total(price, quantity):\n    return price * quantity\n\nif __name__ == \"__main__\":\n    print(calculate_total(1200, 3))",
    "scores = [72, 85, 64]\npassed = [score for score in scores if score >= 50]\nlearner = {\"name\": \"Nimal\", \"scores\": scores}\nprint(passed, learner[\"name\"])",
    "from pathlib import Path\npath = Path(\"python-practice-notes.txt\")\ntry:\n    with path.open(\"x\", encoding=\"utf-8\") as file:\n        file.write(\"Python practice\\n\")\nexcept FileExistsError:\n    print(\"File already exists; keeping its current content.\")\ntext = path.read_text(encoding=\"utf-8\")\nprint(text)\n# Exclusive mode (\"x\") prevents accidental overwrites; handle an existing file.",
    "class Learner:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return f\"I am {self.name}\"\n\nprint(Learner(\"Nimal\").introduce())",
    "import math\n\ndef average(values):\n    if not isinstance(values, list) or not values:\n        raise ValueError(\"Provide a non-empty list of scores\")\n    if any(\n        isinstance(value, bool) or\n        not isinstance(value, (int, float)) or\n        not math.isfinite(value)\n        for value in values\n    ):\n        raise TypeError(\"Scores must be finite numbers\")\n    return sum(values) / len(values)\n\nprint(average([70, 80, 90]))"
  ],
  "sql-basics": [
    "CREATE TABLE learners (\n  learner_id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  active BOOLEAN NOT NULL DEFAULT TRUE\n);",
    "SELECT name, active\nFROM learners\nWHERE active = TRUE AND name LIKE 'A%'\nORDER BY name;",
    "SELECT active, COUNT(*) AS learner_count\nFROM learners\nGROUP BY active\nHAVING COUNT(*) >= 2\nORDER BY learner_count DESC;",
    "CREATE TABLE courses (\n  course_id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL\n);\nCREATE TABLE enrolments (\n  learner_id INTEGER NOT NULL REFERENCES learners(learner_id),\n  course_id INTEGER NOT NULL REFERENCES courses(course_id),\n  PRIMARY KEY (learner_id, course_id)\n);\nINSERT INTO learners (learner_id, name) VALUES (1, 'Asha');\nINSERT INTO courses (course_id, title) VALUES (10, 'Python Basics');\nINSERT INTO enrolments (learner_id, course_id) VALUES (1, 10);\nSELECT learners.name, courses.title\nFROM learners\nINNER JOIN enrolments ON enrolments.learner_id = learners.learner_id\nINNER JOIN courses ON courses.course_id = enrolments.course_id;",
    "BEGIN;\nINSERT INTO learners (learner_id, name) VALUES (2, 'Nimal');\nUPDATE learners SET active = FALSE WHERE learner_id = 2;\nDELETE FROM learners WHERE learner_id = 2;\n-- Review affected rows in a practice database.\nROLLBACK;",
    "CREATE TABLE enrolment_dates (\n  learner_id INTEGER NOT NULL,\n  course_id INTEGER NOT NULL,\n  enrolled_at DATE NOT NULL,\n  PRIMARY KEY (learner_id, course_id),\n  FOREIGN KEY (learner_id) REFERENCES learners(learner_id),\n  FOREIGN KEY (course_id) REFERENCES courses(course_id)\n);\nCREATE INDEX idx_enrolment_dates_date ON enrolment_dates(enrolled_at);",
    "SELECT courses.title, COUNT(enrolments.learner_id) AS learners\nFROM courses\nLEFT JOIN enrolments ON enrolments.course_id = courses.course_id\nGROUP BY courses.course_id, courses.title\nORDER BY learners DESC;"
  ],
  "git-github": [
    "git init\ngit status\ngit add README.md\ngit diff --staged\ngit commit -m \"Add project overview\"",
    "git switch -c feature/course-outline\n# make a focused change\ngit add README.md\ngit diff --staged\ngit commit -m \"Add course outline\"\n# Keep integration separate from the protected main branch\ngit switch -c review/course-outline\ngit merge feature/course-outline",
    "git remote -v\n# Add origin only if no remote is configured\nif ! git remote get-url origin >/dev/null 2>&1; then\n  git remote add origin https://github.com/OWNER/REPOSITORY.git\nfi\ngit fetch origin\ngit push -u origin HEAD",
    "git switch -c feature/update-readme\n# edit README.md\ngit status\ngit add README.md\ngit diff --staged\ngit commit -m \"Update project README\"\ngit push -u origin feature/update-readme\n# Open a pull request on GitHub for review",
    "git status\n# Open each conflicted file and choose the intended combined content\ngit add path/to/resolved-file\ngit diff --staged\ngit commit",
    "git switch -c feature/new-page\ngit add new-page.html\ngit diff --staged\ngit commit -m \"Build new page\"\ngit push -u origin feature/new-page\n# Open a pull request, complete review and checks before merging"
  ],
  "advanced-javascript": [
    "function calculateInvoice(subtotal, taxRate) {\n  if (!Number.isFinite(subtotal) || subtotal < 0) {\n    throw new RangeError(\"Subtotal must be a finite non-negative number\");\n  }\n  if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 1) {\n    throw new RangeError(\"Tax rate must be between 0 and 1\");\n  }\n  const tax = subtotal * taxRate;\n  return { subtotal, tax, total: subtotal + tax };\n}\nconst invoice = calculateInvoice(2000, 0.15);\nconsole.log(invoice.total); // 2300",
    "function createProgressTracker() {\n  let completed = 0;\n  return {\n    complete() { completed += 1; return completed; },\n    getCount() { return completed; }\n  };\n}\nconst tracker = createProgressTracker();\ntracker.complete();\nconsole.log(tracker.getCount()); // 1",
    "const learner = {\n  name: \"Asha\",\n  greet() { return `Hello, ${this.name}`; }\n};\nconst detachedGreet = learner.greet;\nconsole.log(learner.greet());\nconsole.log(detachedGreet.call({ name: \"Kamal\" }));",
    "// learner.js\nexport const learnerName = \"Asha\";\nexport function formatName(value) {\n  return value.trim().toUpperCase();\n}\n\n// app.js\nimport { learnerName, formatName } from \"./learner.js\";\nconsole.log(formatName(learnerName));",
    "async function loadDashboard() {\n  try {\n    const [profileResponse, courseResponse] = await Promise.all([\n      fetch(\"/api/profile\"), fetch(\"/api/courses\")\n    ]);\n    if (!profileResponse.ok || !courseResponse.ok) throw new Error(\"Dashboard request failed\");\n    return { profile: await profileResponse.json(), courses: await courseResponse.json() };\n  } catch (error) {\n    console.error(\"Unable to load dashboard\", error);\n    throw error;\n  }\n}",
    "console.log(\"1: synchronous start\");\nsetTimeout(() => console.log(\"4: timer task\"), 0);\nPromise.resolve().then(() => console.log(\"3: promise microtask\"));\nconsole.log(\"2: synchronous end\");\n// Expected order: 1, 2, 3, 4",
    "const learners = Array.from({ length: 1000 }, (_, id) => ({ id, active: id % 3 === 0 }));\nconst activeLearners = learners.filter((learner) => learner.active);\nconst summary = { total: learners.length, active: activeLearners.length };\nconsole.log(summary);\n// Measure with representative data before optimizing.",
    "export function average(values) {\n  if (!Array.isArray(values)) throw new TypeError(\"Expected an array\");\n  for (const value of values) {\n    if (typeof value !== \"number\" || !Number.isFinite(value)) {\n      throw new TypeError(\"Expected finite numbers\");\n    }\n  }\n  if (values.length === 0) return 0;\n  return values.reduce((sum, value) => sum + value, 0) / values.length;\n}\n\nconsole.assert(average([]) === 0);\nconsole.assert(average([5]) === 5);\nconsole.assert(average([2, 4, 6]) === 4);\nlet rejectedInvalidValue = false;\ntry { average([2, \"4\"]); } catch (error) {\n  rejectedInvalidValue = error instanceof TypeError;\n}\nconsole.assert(rejectedInvalidValue);",
    "// src/domain/average.js: pure business logic\n// src/services/course-service.js: external data access\n// src/ui/dashboard.js: presentation\n// tests/average.test.js: unit tests\n// Keep dependencies flowing toward stable domain logic."
  ],
  "react": [
    "function CourseWelcome({ learnerName }) {\n  return (\n    <main>\n      <h1>Welcome, {learnerName}</h1>\n      <p>Choose a lesson to continue learning.</p>\n    </main>\n  );\n}\n\nexport default function App() {\n  return <CourseWelcome learnerName=\"Asha\" />;\n}",
    "function LearnerCard({ learner, onSelect }) {\n  return (\n    <article>\n      <h2>{learner.name}</h2>\n      <p>Level: {learner.level}</p>\n      <button onClick={() => onSelect(learner.id)}>View learner</button>\n    </article>\n  );\n}\n\n// Parent passes data and an event callback as props.",
    "import { useState } from \"react\";\n\nfunction LessonCounter() {\n  const [completed, setCompleted] = useState(0);\n  function completeLesson() {\n    setCompleted((current) => current + 1);\n  }\n  return (\n    <section>\n      <p>Completed: {completed}</p>\n      <button onClick={completeLesson}>Complete lesson</button>\n    </section>\n  );\n}",
    "import { useState } from \"react\";\n\nfunction FeedbackForm() {\n  const [message, setMessage] = useState(\"\");\n  const [preview, setPreview] = useState(\"\");\n  function handleSubmit(event) {\n    event.preventDefault();\n    if (!message.trim()) return;\n    setPreview(message.trim());\n  }\n  return (\n    <form onSubmit={handleSubmit}>\n      <label htmlFor=\"feedback\">Your feedback</label>\n      <textarea id=\"feedback\" value={message} onChange={(event) => setMessage(event.target.value)} />\n      <button type=\"submit\" disabled={!message.trim()}>Preview feedback</button>\n      {preview && <p role=\"status\">Preview: {preview}</p>}\n    </form>\n  );\n}",
    "import { useEffect, useState } from \"react\";\n\nfunction PageTitle({ courseName }) {\n  const [status, setStatus] = useState(\"Ready\");\n  useEffect(() => {\n    document.title = `${courseName} | ${status}`;\n    return () => { document.title = \"Coding Academy\"; };\n  }, [courseName, status]);\n  return <button onClick={() => setStatus(\"In progress\")}>{status}</button>;\n}",
    "// Install the routing package first: npm install react-router-dom\nimport { BrowserRouter, Link, Route, Routes, useParams } from \"react-router-dom\";\n\nfunction CourseHome() {\n  return <><h1>Courses</h1><Link to=\"/courses/html\">Open HTML course</Link></>;\n}\n\nfunction CourseDetail() {\n  const { courseId } = useParams();\n  return <h1>Course: {courseId}</h1>;\n}\n\n// React Router renders this component when no route matches.\nfunction NotFoundPage() {\n  return <h1>Page not found</h1>;\n}\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path=\"/\" element={<CourseHome />} />\n        <Route path=\"/courses/:courseId\" element={<CourseDetail />} />\n        <Route path=\"*\" element={<NotFoundPage />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}",
    "import { useEffect, useState } from \"react\";\n\nasync function loadCourses(signal) {\n  const response = await fetch(\"/api/courses\", { signal });\n  if (!response.ok) throw new Error(`Course request failed: ${response.status}`);\n  const payload = await response.json();\n  if (!Array.isArray(payload.data)) throw new TypeError(\"Expected course data from the API\");\n  return payload.data;\n}\n\nfunction CourseList() {\n  const [courses, setCourses] = useState([]);\n  const [status, setStatus] = useState(\"loading\");\n  const [error, setError] = useState(\"\");\n\n  useEffect(() => {\n    const controller = new AbortController();\n    loadCourses(controller.signal)\n      .then((items) => {\n        setCourses(items);\n        setStatus(\"ready\");\n      })\n      .catch((reason) => {\n        if (reason.name !== \"AbortError\") {\n          setError(reason.message);\n          setStatus(\"error\");\n        }\n      });\n    return () => controller.abort();\n  }, []);\n\n  if (status === \"loading\") return <p>Loading courses…</p>;\n  if (status === \"error\") return <p role=\"alert\">{error}</p>;\n  if (courses.length === 0) return <p>No courses are available yet.</p>;\n  return <ul>{courses.map((course) => <li key={course.id}>{course.title}</li>)}</ul>;\n}",
    "const visibleCourses = courses.filter((course) => course.published);\nconst courseCards = visibleCourses.map((course) => (\n  <CourseCard key={course.id} course={course} />\n));\n\n// Keep keys stable and derived from persistent record IDs.",
    "// Install Vitest, jsdom and React Testing Library before running this example.\nimport { describe, it, expect, vi } from \"vitest\";\nimport { render, screen, fireEvent } from \"@testing-library/react\";\nimport userEvent from \"@testing-library/user-event\";\n\nfunction CourseList({ courses, onSelect, loading = false }) {\n  if (loading) return <p role=\"status\">Loading courses…</p>;\n  if (courses.length === 0) return <p>No courses are available yet.</p>;\n  return (\n    <ul>\n      {courses.map((course) => (\n        <li key={course.id}>\n          <button onClick={() => onSelect(course.id)}>{course.title}</button>\n        </li>\n      ))}\n    </ul>\n  );\n}\n\ndescribe(\"CourseList\", () => {\n  it(\"shows a loading indicator while course data is pending\", () => {\n    render(<CourseList courses={[]} onSelect={vi.fn()} loading />);\n    expect(screen.getByRole(\"status\").textContent).toContain(\"Loading courses\");\n  });\n\n  it(\"shows an empty state when there are no courses\", () => {\n    render(<CourseList courses={[]} onSelect={vi.fn()} />);\n    expect(screen.getByText(\"No courses are available yet.\")).toBeTruthy();\n  });\n\n  it(\"renders course titles from the supplied data\", () => {\n    render(<CourseList courses={[{ id: \"html\", title: \"HTML Essentials\" }]} onSelect={vi.fn()} />);\n    expect(screen.getByRole(\"button\", { name: \"HTML Essentials\" })).toBeTruthy();\n  });\n\n  it(\"lets keyboard users activate a course action\", async () => {\n    const user = userEvent.setup();\n    const onSelect = vi.fn();\n    render(<CourseList courses={[{ id: \"html\", title: \"HTML Essentials\" }]} onSelect={onSelect} />);\n    await user.tab();\n    await user.keyboard(\"{Enter}\");\n    expect(onSelect).toHaveBeenCalledWith(\"html\");\n  });\n\n  it(\"calls the selection callback when a course is clicked\", () => {\n    const onSelect = vi.fn();\n    render(<CourseList courses={[{ id: \"html\", title: \"HTML Essentials\" }]} onSelect={onSelect} />);\n    fireEvent.click(screen.getByRole(\"button\", { name: \"HTML Essentials\" }));\n    expect(onSelect).toHaveBeenCalledWith(\"html\");\n  });\n});"
  ],
  "node-backend": [
    "// Express 4 requires rejected async route promises to reach next(error).\napp.get(\"/api/courses\", async (_request, response, next) => {\n  try {\n    const courses = await courseService.listPublished();\n    response.status(200).json({ data: courses });\n  } catch (error) {\n    next(error);\n  }\n});\n\napp.post(\"/api/courses\", requireAdmin, validateCourseRequest, async (request, response, next) => {\n  try {\n    const course = await courseService.create(request.validatedCourse);\n    response.status(201).json({ data: course });\n  } catch (error) {\n    next(error);\n  }\n});",
    "function requestLogger(request, _response, next) {\n  console.info(request.method, request.path);\n  next();\n}\n\napp.use(requestLogger);\napp.use(express.json({ limit: \"20kb\" }));\napp.use(\"/api/courses\", courseRoutes);",
    "const courseRepository = {\n  async findById(pool, courseId) {\n    const result = await pool.query(\n      \"SELECT id, title FROM courses WHERE id = $1\",\n      [courseId]\n    );\n    return result.rows[0] ?? null;\n  }\n};",
    "function canEditCourse(request, response, next) {\n  const user = request.user; // Set by verified authentication middleware.\n  const course = request.course;\n  if (!user) return response.status(401).json({ error: \"Sign in required\" });\n  if (!course) return response.status(404).json({ error: \"Course not found\" });\n  if (user.role !== \"admin\" && course.ownerId !== user.id) {\n    return response.status(403).json({ error: \"Not allowed\" });\n  }\n  next();\n}",
"export function validateCourse(input) {\n  if (!input || typeof input.title !== \"string\") {\n    return { valid: false, message: \"Title must be text\" };\n  }\n  const title = input.title.trim();\n  if (title.length === 0 || title.length > 120) {\n    return { valid: false, message: \"Title must contain 1 to 120 characters\" };\n  }\n  return { valid: true, value: { title } };\n}\n\nexport function validateCourseRequest(request, response, next) {\n  const result = validateCourse(request.body);\n  if (!result.valid) {\n    return response.status(400).json({ error: result.message });\n  }\n  request.validatedCourse = result.value;\n  next();\n}\n\n// Export both functions from src/services/course-service.js and use the middleware on the server.",
"// Save this test as src/tests/course-service.test.js.\n// The exported validator is in src/services/course-service.js.\nimport test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { validateCourse, validateCourseRequest } from \"../services/course-service.js\";\n\ntest(\"course title validation accepts a trimmed title\", () => {\n  assert.deepEqual(validateCourse({ title: \"  HTML  \" }), {\n    valid: true, value: { title: \"HTML\" }\n  });\n});\n\ntest(\"course title validation rejects empty and non-text input\", () => {\n  assert.equal(validateCourse({ title: \"  \" }).valid, false);\n  assert.equal(validateCourse({ title: 42 }).valid, false);\n  assert.equal(validateCourse(null).valid, false);\n});\n\ntest(\"course title validation enforces the 120-character limit\", () => {\n  assert.equal(validateCourse({ title: \"x\".repeat(120) }).valid, true);\n  assert.equal(validateCourse({ title: \"x\".repeat(121) }).valid, false);\n});\n\ntest(\"validation middleware rejects invalid input without continuing\", () => {\n  const response = {\n    statusCode: 0,\n    payload: null,\n    status(code) { this.statusCode = code; return this; },\n    json(payload) { this.payload = payload; return this; }\n  };\n  let nextCalled = false;\n  validateCourseRequest({ body: { title: \" \" } }, response, () => { nextCalled = true; });\n  assert.equal(response.statusCode, 400);\n  assert.equal(nextCalled, false);\n});\n\ntest(\"validation middleware passes sanitized input to the route\", () => {\n  const request = { body: { title: \"  HTML  \" } };\n  const response = { status() { return this; }, json() { return this; } };\n  let nextCalled = false;\n  validateCourseRequest(request, response, () => { nextCalled = true; });\n  assert.equal(nextCalled, true);\n  assert.deepEqual(request.validatedCourse, { title: \"HTML\" });\n});",
    "const port = Number(process.env.PORT ?? 3000);\nserver.listen(port, () => console.info(`API listening on port ${port}`));\n\nprocess.on(\"SIGTERM\", () => {\n  server.close(async (serverError) => {\n    if (serverError) {\n      console.error(\"HTTP server shutdown failed\");\n      process.exitCode = 1;\n    }\n\n    try {\n      await databasePool.end();\n    } catch {\n      console.error(\"Database pool shutdown failed\");\n      process.exitCode = 1;\n    }\n  });\n});\n\n// Expose a health endpoint; never log secrets or private learner data.",
    "const prompt = `Summarize the following public text in three bullet points.\\nText: ${publicText}`;\n// State the task, constraints and expected output clearly.",
    "async function requestSummary(text) {\n  if (typeof text !== \"string\" || !text.trim() || text.length > 4000) {\n    throw new TypeError(\"Enter text between 1 and 4000 characters\");\n  }\n\n  try {\n    const response = await fetch(\"/api/ai-summary\", {\n      method: \"POST\",\n      headers: { \"content-type\": \"application/json\" },\n      body: JSON.stringify({ text })\n    });\n    if (!response.ok) throw new Error(`AI request failed: ${response.status}`);\n\n    const result = await response.json();\n    if (\n      !result ||\n      typeof result.summary !== \"string\" ||\n      !Array.isArray(result.tags) ||\n      !result.tags.every((tag) => typeof tag === \"string\")\n    ) {\n      throw new TypeError(\"Expected a summary and a list of text tags\");\n    }\n    return result;\n  } catch (error) {\n    // Show a safe message in the interface; do not display internal details.\n    showMessage(\"The summary is unavailable. Please try again later.\");\n    throw error;\n  }\n}",
    "import \"server-only\";\n\n// This module may be imported only by server-side route handlers.\nexport function getAiProviderKey() {\n  const apiKey = process.env.AI_PROVIDER_API_KEY;\n  if (!apiKey) throw new Error(\"AI provider is not configured\");\n  return apiKey;\n}\n\n// Pass the key directly to the provider SDK on the server.\n// never expose it in an API response, logs or NEXT_PUBLIC_ variables.\n// Keep local environment files out of version control.",
    "const schema = { type: \"object\", required: [\"summary\", \"tags\"], properties: { summary: { type: \"string\" }, tags: { type: \"array\", items: { type: \"string\" } } } };\nfunction validateSummaryOutput(value) {\n  if (!value || typeof value !== \"object\" || Array.isArray(value)) return false;\n  if (typeof value.summary !== \"string\" || !value.summary.trim()) return false;\n  if (!Array.isArray(value.tags) || !value.tags.every((tag) => typeof tag === \"string\")) return false;\n  return true;\n}\n\n// Schema validation checks structure and types, not factual accuracy.\n// Reject invalid output before displaying or using it.",
    "const evaluation = { relevance: 0, factuality: 0, formatValid: false };\n// Review a representative test set, not just one successful example.",
    "// Privacy and safety checks:\n// minimize submitted data\n// explain how inputs are used\n// handle harmful or uncertain outputs carefully\n// provide a human review path where needed",
    "// AI project flow:\n// collect consented input -> validate -> call model on server\n// -> validate response -> display with clear limitations"
  ],
  "app-development": [
    "// Choose a platform based on target devices,\n// accessibility needs, team skills and maintenance.\n// Keep SDK and build-tool versions documented.",
    "import { useState } from \"react\";\nimport { View, Text, Pressable } from \"react-native\";\n\nfunction SettingsScreen() {\n  const [notificationsEnabled, setNotificationsEnabled] = useState(true);\n  return (\n    <View>\n      <Text>Settings</Text>\n      <Pressable\n        accessibilityRole=\"switch\"\n        accessibilityState={{ checked: notificationsEnabled }}\n        onPress={() => setNotificationsEnabled((enabled) => !enabled)}\n      >\n        <Text>Notifications: {notificationsEnabled ? \"On\" : \"Off\"}</Text>\n      </Pressable>\n    </View>\n  );\n}",
    "import { useState } from \"react\";\nimport { View, Text, Pressable } from \"react-native\";\n\nfunction NavigationScreen() {\n  // Back action returns the user to the Home tab.\n  const [selectedTab, setSelectedTab] = useState(\"home\");\n  return (\n    <View>\n      <Text>Selected tab: {selectedTab}</Text>\n      <Pressable accessibilityRole=\"button\" onPress={() => setSelectedTab(\"courses\")}>\n        <Text>Courses</Text>\n      </Pressable>\n      <Pressable accessibilityRole=\"button\" onPress={() => setSelectedTab(\"profile\")}>\n        <Text>Profile</Text>\n      </Pressable>\n      <Pressable accessibilityRole=\"button\" onPress={() => setSelectedTab(\"home\")}>\n        <Text>Back to Home</Text>\n      </Pressable>\n    </View>\n  );\n}",
    "async function loadSavedItems() {\n  const response = await fetch(\"/api/saved-items\");\n  if (!response.ok) throw new Error(`Unable to load saved items: ${response.status}`);\n  const items = await response.json();\n  if (!Array.isArray(items)) throw new TypeError(\"Saved items response must be an array\");\n  return items;\n}",
    "async function enableLocationFeature(requestPermission, showMessage) {\n  try {\n    // Permissions are requested only when the user opens the location feature.\n    const permission = await requestPermission();\n    // Handle permission denial without blocking unrelated app features.\n    if (permission !== \"granted\") {\n      showMessage(\"Location access was not granted. You can continue without it.\");\n      return false;\n    }\n    return true;\n  } catch {\n    showMessage(\"Location is unavailable right now.\");\n    return false;\n  }\n}",
    "const appChecks = [\n  { name: \"small screens layout\", run: checkSmallScreen },\n  { name: \"keyboard navigation and large text readability\", run: checkLargeText },\n  { name: \"empty state message\", run: checkEmptyState },\n  { name: \"offline recovery\", run: checkOfflineRecovery }\n];\n\nfor (const test of appChecks) {\n  const passed = await test.run();\n  reportResult(test.name, passed);\n}",
    "const releaseChecklist = {\n  permissionsReviewed: true,\n  privacyNoticeReviewed: true,\n  releaseBuildTested: false, // Test the release build before approval.\n  supportContactPrepared: true // Prepare the store listing and support contact.\n};\n\nconst readyForReview = Object.values(releaseChecklist).every(Boolean);\nif (!readyForReview) {\n  console.log(\"Complete the remaining release checks before review.\");\n}",
    "const acceptance = {\n  navigationWorks: true,\n  dataRestoresAfterRestart: true,\n  errorsHaveHelpfulMessages: true,\n  controlsHaveAccessibleLabels: true\n};\n\nconst projectAccepted = Object.values(acceptance).every(Boolean);\nconsole.log(projectAccepted ? \"Ready for review\" : \"More work is required\");"
  ],
  "game-development": [
    "const gameConfig = { title: \"Star Collector\", target: \"Collect five stars\", controls: \"Arrow keys\" };\n// Define the player goal and rules before building scenes.",
    "// Scene tree example:\n// MainScene\n//  - Player\n//  - Collectibles\n//  - HUD\n//  - LevelBoundary",
    "const player = { x: 0, speed: 4, minX: 0, maxX: 320 };\nfunction movePlayer(direction) {\n  if (!Number.isFinite(direction)) return;\n  const input = Math.max(-1, Math.min(1, direction));\n  player.x = Math.max(player.minX, Math.min(player.maxX, player.x + input * player.speed));\n}\nmovePlayer(1);",
    "function overlaps(a, b) {\n  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;\n}",
    "// UI should show score, remaining goals and pause state.\n// Audio should have volume controls and respect mute settings.",
    "const gameState = { score: 0, level: 1, paused: false };\nconst savedState = JSON.stringify(gameState);\n// Validate saved values before restoring the game.\nfunction restoreGameState(serialized) {\n  try {\n    const value = JSON.parse(serialized);\n    if (!value || typeof value !== \"object\" || Array.isArray(value)) return null;\n    if (!Number.isInteger(value.score) || value.score < 0) return null;\n    if (!Number.isInteger(value.level) || value.level < 1) return null;\n    if (typeof value.paused !== \"boolean\") return null;\n    return value;\n  } catch {\n    return null;\n  }\n}\nconst restoredState = restoreGameState(savedState);",
    "// Test collision edges, pause/resume, restart,\n// missing assets, different screen sizes and performance.",
    "// Playable project checklist:\n// clear objective, responsive controls, feedback,\n// restart option and a tested final level"
  ],
  "cybersecurity": [
    "const assets = [\"learner accounts\", \"course records\", \"backups\"];\n// Assign an owner and protection requirement to each asset.",
    "const risk = { threat: \"account takeover\", likelihood: \"medium\", impact: \"high\", control: \"multi-factor authentication\" };\n// Review risks and prioritize proportionate safeguards.",
    "// Use unique accounts, strong authentication, least privilege and timely access removal.\nconst permissions = {\n  learner: [\"read:own-record\"],\n  instructor: [\"read:course-records\"],\n  admin: [\"read:all-records\"]\n};\n\nfunction canReadRecord(user, record) {\n  if (!user || !record || !Array.isArray(user.permissions)) return false;\n  if (user.role === \"admin\") return user.permissions.includes(\"read:all-records\");\n  if (user.role === \"instructor\") {\n    return user.permissions.includes(\"read:course-records\") &&\n      Array.isArray(user.courseIds) &&\n      user.courseIds.includes(record.courseId);\n  }\n  return user.role === \"learner\" &&\n    user.id === record.learnerId &&\n    user.permissions.includes(\"read:own-record\");\n}\n\nconst learnerAllowed = canReadRecord(\n  { id: \"learner-1\", role: \"learner\", permissions: permissions.learner },\n  { learnerId: \"learner-1\" }\n);\nconst instructorAllowed = canReadRecord(\n  { id: \"instructor-1\", role: \"instructor\", permissions: permissions.instructor, courseIds: [12] },\n  { learnerId: \"learner-1\", courseId: 12 }\n);\nconst instructorDenied = canReadRecord(\n  { id: \"instructor-1\", role: \"instructor\", permissions: permissions.instructor, courseIds: [12] },\n  { learnerId: \"learner-2\", courseId: 18 }\n);\nconst learnerDenied = canReadRecord(\n  { id: \"learner-1\", role: \"learner\", permissions: permissions.learner },\n  { learnerId: \"learner-2\" }\n);\nconst adminWithoutPermissionDenied = canReadRecord(\n  { id: \"admin-1\", role: \"admin\", permissions: [] },\n  { learnerId: \"learner-2\" }\n);",
    "// HTTPS protects data in transit.\n// Secure configuration and segmentation reduce exposure.\n// Test only systems where you have explicit permission.",
    "// Validate input, encode output, update dependencies, protect secrets and review changes.\nfunction validateCourseId(value) {\n  return Number.isInteger(value) && value > 0 ? value : null;\n}\n\nasync function loadCourse(db, rawCourseId, courseTitleElement) {\n  const courseId = validateCourseId(rawCourseId);\n  if (courseId === null) throw new TypeError(\"Invalid course ID\");\n  const result = await db.query(\n    \"SELECT title FROM courses WHERE course_id = ?\",\n    [courseId]\n  );\n  const course = result.rows[0];\n  if (course) courseTitleElement.textContent = course.title;\n}",
    "// Incident response: prepare, detect, contain,\n// recover, then document lessons learned.",
    "// Collect only necessary data, explain its use,\n// limit access and follow retention rules.",
    "// Defensive review: inventory assets, check updates,\n// review access, verify backups and document improvements."
  ]
};




const expandedCourseKnowledgeChecks: Record<string, Array<NonNullable<Lesson["practice"]>>> = {
  "advanced-javascript": [
    { question: { en: "What does lexical scope determine?", si: "Lexical scope තීරණය කරන්නේ කුමක්ද?" }, options: { en: ["Which variables are accessible from a section of code", "How fast a function runs", "Which file is loaded first"], si: ["කේත කොටසකින් ප්‍රවේශ විය හැකි Variables", "Function එකක් ක්‍රියා කරන වේගය", "පළමුව Load වන ගොනුව"] }, answerIndex: 0, explanation: { en: "Lexical scope is based on where code is written and determines variable visibility.", si: "Lexical Scope එක කේතය ලියා ඇති ස්ථානය අනුව Variable දෘශ්‍යතාව තීරණය කරයි." } },
    { question: { en: "What is a closure?", si: "Closure එකක් යනු කුමක්ද?" }, options: { en: ["A browser tab","A function retaining access to its outer scope","A CSS selector"], si: ["Browser Tab එකක්","පිටත Scope එකට ප්‍රවේශය රඳවාගන්නා Function එකක්","CSS Selector එකක්"] }, answerIndex: 1, explanation: { en: "A closure preserves access to surrounding lexical bindings after the outer function has returned.", si: "පිටත Function එක අවසන් වූ පසුවත් Closure එක අවට Lexical Bindings වෙත ප්‍රවේශය තබාගනී." } },
    { question: { en: "What is a prototype used for?", si: "Prototype එකක් භාවිත කරන්නේ කුමකටද?" }, options: { en: ["Compressing images","Storing passwords","Sharing properties and methods through delegation"], si: ["රූප සම්පීඩනයට","Passwords ගබඩා කිරීමට","Delegation හරහා Properties හා Methods බෙදාගැනීමට"] }, answerIndex: 2, explanation: { en: "JavaScript objects can delegate property lookup through their prototype chain.", si: "JavaScript Objects වලට Prototype Chain එක හරහා Property Lookup Delegation කළ හැක." } },
    { question: { en: "Why use JavaScript modules?", si: "JavaScript Modules භාවිත කරන්නේ ඇයි?" }, options: { en: ["To organize and share code with imports and exports", "To replace the browser", "To style HTML"], si: ["Imports හා Exports මඟින් කේතය සංවිධානය කර බෙදාගැනීමට", "Browser එක වෙනුවට ක්‍රියා කිරීමට", "HTML හැඩගැස්වීමට"] }, answerIndex: 0, explanation: { en: "Modules provide explicit boundaries and reusable imports and exports.", si: "Modules මඟින් පැහැදිලි සීමා සහ නැවත භාවිත කළ හැකි Imports හා Exports ලබාදෙයි." } },
    { question: { en: "What does Promise.all() do?", si: "Promise.all() මඟින් සිදුකරන්නේ කුමක්ද?" }, options: { en: ["Runs promises one at a time only","Waits for all supplied promises to fulfill, or rejects if one rejects","Converts a promise to a string"], si: ["Promises එකින් එක පමණක් ක්‍රියාත්මක කරයි","ලබාදුන් Promises සියල්ල Fulfill වන තුරු බලා සිටී; එකක් Reject වුවහොත් Reject වේ","Promise එකක් String එකක් කරයි"] }, answerIndex: 1, explanation: { en: "Promise.all coordinates multiple promises and rejects when any input promise rejects.", si: "Promise.all Promises කිහිපයක් සම්බන්ධීකරණය කරන අතර Input Promise එකක් Reject වුවහොත් Reject වේ." } },
    { question: { en: "What is the event loop responsible for?", si: "Event Loop එකේ වගකීම කුමක්ද?" }, options: { en: ["Drawing CSS borders","Creating database tables","Coordinating queued callbacks with the call stack"], si: ["CSS Borders ඇඳීම","Database Tables සෑදීම","Queued Callbacks සහ Call Stack එක සම්බන්ධීකරණය කිරීම"] }, answerIndex: 2, explanation: { en: "The event loop coordinates when queued work can run after the current stack is clear.", si: "වත්මන් Call Stack එක හිස් වූ පසු Queued Work ක්‍රියාත්මක වන වේලාව Event Loop එක සම්බන්ධීකරණය කරයි." } },
    { question: { en: "Which is a useful first step for performance work?", si: "Performance වැඩ සඳහා හොඳ පළමු පියවර කුමක්ද?" }, options: { en: ["Measure a representative workload before optimizing", "Rewrite every file immediately", "Remove all error handling"], si: ["Optimize කිරීමට පෙර නියෝජිත Workload එකක් මැනීම", "සෑම ගොනුවක්ම වහාම නැවත ලිවීම", "සියලු Error Handling ඉවත් කිරීම"] }, answerIndex: 0, explanation: { en: "Measurement identifies real bottlenecks and helps verify whether a change improves them.", si: "මැනීමෙන් සැබෑ Bottlenecks හඳුනාගෙන වෙනසක් ඒවා වැඩිදියුණු කළේදැයි තහවුරු කළ හැක." } },
    { question: { en: "What should a reliable test cover?", si: "විශ්වාසදායක Test එකකින් ආවරණය කළ යුත්තේ කුමක්ද?" }, options: { en: ["Only the color of the page","Expected behavior, edge cases and failure paths","Only the developer's computer"], si: ["Page එකේ වර්ණය පමණක්","අපේක්ෂිත හැසිරීම, Edge Cases සහ Failure Paths","Developer ගේ පරිගණකය පමණක්"] }, answerIndex: 1, explanation: { en: "Tests should cover normal inputs, boundaries and errors that matter to users.", si: "Tests මඟින් සාමාන්‍ය Inputs, සීමා අවස්ථා සහ පරිශීලකයන්ට වැදගත් Errors ආවරණය කළ යුතුය." } },
    { question: { en: "What makes a production project maintainable?", si: "Production Project එකක් නඩත්තු කිරීමට පහසු කරන්නේ කුමක්ද?" }, options: { en: ["One very large file","Undocumented hidden behavior","Clear modules, documented decisions and automated checks"], si: ["එක් විශාල ගොනුවක්","ලේඛනගත නොකළ සැඟවුණු හැසිරීම","පැහැදිලි Modules, ලේඛනගත තීරණ සහ Automated Checks"] }, answerIndex: 2, explanation: { en: "Maintainable projects separate responsibilities and make important behavior verifiable.", si: "නඩත්තු කළ හැකි Projects වගකීම් වෙන් කර වැදගත් හැසිරීම් පරීක්ෂා කළ හැකි කරයි." } }
  ],
  "react": [
    { question: { en: "What does JSX let a component do?", si: "JSX මඟින් Component එකකට කළ හැක්කේ කුමක්ද?" }, options: { en: ["Describe UI using JavaScript-friendly markup", "Query a SQL table", "Configure a server port"], si: ["JavaScript සමඟ භාවිත කළ හැකි Markup මඟින් UI විස්තර කිරීම", "SQL Table එකක් Query කිරීම", "Server Port එකක් සැකසීම"] }, answerIndex: 0, explanation: { en: "JSX is a syntax extension commonly used to describe React UI.", si: "JSX යනු React UI විස්තර කිරීමට බහුලව භාවිත වන Syntax Extension එකකි." } },
    { question: { en: "What are props for?", si: "Props භාවිත කරන්නේ කුමකටද?" }, options: { en: ["Save browser passwords","Pass data from a parent component to a child","Replace CSS"], si: ["Browser Passwords සුරැකීමට","Parent Component එකකින් Child එකකට Data යැවීමට","CSS වෙනුවට භාවිත කිරීමට"] }, answerIndex: 1, explanation: { en: "Props pass information into components; a child should not mutate its props.", si: "Props මඟින් Components වෙත තොරතුරු ලබාදෙයි. Child Component එකක් Props වෙනස් නොකළ යුතුය." } },
    { question: { en: "Why use state?", si: "State භාවිත කරන්නේ ඇයි?" }, options: { en: ["Store source code files","Define URL routes","Store changing values that affect rendered UI"], si: ["Source Code Files ගබඩා කිරීමට","URL Routes නිර්වචනය කිරීමට","Render වන UI එකට බලපාන වෙනස් වන අගයන් තබාගැනීමට"] }, answerIndex: 2, explanation: { en: "State updates tell React to render again with the new value.", si: "State Update එකක් නව අගය සමඟ නැවත Render කිරීමට React වෙත දන්වයි." } },
    { question: { en: "What should a form input usually provide?", si: "Form Input එකකින් සාමාන්‍යයෙන් සැපයිය යුත්තේ කුමක්ද?" }, options: { en: ["A label and a clear validation message", "A hidden password in the page title", "An unrelated decorative image"], si: ["Label එකක් සහ පැහැදිලි Validation Message එකක්", "Page Title එකේ සැඟවූ Password එකක්", "අදාළ නොවන සැරසිලි රූපයක්"] }, answerIndex: 0, explanation: { en: "A clear label and understandable validation help people use forms correctly.", si: "පැහැදිලි Label සහ තේරුම්ගත හැකි Validation මඟින් Forms නිවැරදිව භාවිත කිරීමට උපකාරී වේ." } },
    { question: { en: "When is useEffect appropriate?", si: "useEffect සුදුසු වන්නේ කුමන අවස්ථාවලද?" }, options: { en: ["To calculate every simple variable","To synchronize with external systems after rendering","To replace component props"], si: ["සෑම සරල Variable එකක්ම ගණනය කිරීමට","Render වීමෙන් පසු බාහිර Systems සමඟ Synchronize වීමට","Component Props වෙනුවට භාවිත කිරීමට"] }, answerIndex: 1, explanation: { en: "Effects are intended for synchronization with systems outside React, not ordinary derived values.", si: "Effects භාවිත වන්නේ React පිටත Systems සමඟ Synchronize වීමටයි; සාමාන්‍ය Derived Values සඳහා නොවේ." } },
    { question: { en: "What should a route parameter be treated as?", si: "Route Parameter එකක් සලකන්නේ කෙසේද?" }, options: { en: ["A guaranteed database record","A secret key","Untrusted input that should be validated"], si: ["අනිවාර්යයෙන් ඇති Database Record එකක්","Secret Key එකක්","Validate කළ යුතු විශ්වාස නොකළ Input එකක්"] }, answerIndex: 2, explanation: { en: "Route parameters come from navigation input and should be validated before use.", si: "Route Parameters Navigation Input වලින් ලැබෙන බැවින් භාවිතයට පෙර Validate කළ යුතුය." } },
    { question: { en: "What is a good data-fetching state model?", si: "Data Fetching සඳහා හොඳ State Model එක කුමක්ද?" }, options: { en: ["Loading, success, empty and error states", "Only a blank screen", "Always show stale data as current"], si: ["Loading, Success, Empty සහ Error States", "හිස් Screen එකක් පමණක්", "පරණ Data නවතම ලෙස පෙන්වීම"] }, answerIndex: 0, explanation: { en: "Explicit states help users understand what is happening and recover from failures.", si: "පැහැදිලි States මඟින් සිදුවන්නේ කුමක්දැයි තේරුම්ගෙන Errors වලින් නැවත යථා තත්ත්වයට පැමිණීමට උපකාරී වේ." } },
    { question: { en: "What is a useful React performance practice?", si: "React Performance සඳහා ප්‍රයෝජනවත් පුරුද්දක් කුමක්ද?" }, options: { en: ["Memoize every component automatically","Measure first and optimize demonstrated bottlenecks","Remove keys from lists"], si: ["සෑම Component එකක්ම ස්වයංක්‍රීයව Memoize කිරීම","පළමුව මැන පෙන්වා ඇති Bottlenecks Optimize කිරීම","Lists වලින් Keys ඉවත් කිරීම"] }, answerIndex: 1, explanation: { en: "Measure actual rendering behavior before adding optimization complexity.", si: "Optimization Complexity එක් කිරීමට පෙර සැබෑ Rendering හැසිරීම මැනිය යුතුය." } },
    { question: { en: "What should a component test verify?", si: "Component Test එකකින් තහවුරු කළ යුත්තේ කුමක්ද?" }, options: { en: ["The developer's private files","The color of the editor theme","Visible behavior and user interactions"], si: ["Developer ගේ පෞද්ගලික Files","Editor Theme එකේ වර්ණය","පෙනෙන හැසිරීම සහ User Interactions"] }, answerIndex: 2, explanation: { en: "Component tests should focus on behavior users can observe and interact with.", si: "Component Tests පරිශීලකයන්ට දැකිය හැකි සහ අන්තර්ක්‍රියා කළ හැකි හැසිරීම කෙරෙහි අවධානය යොමු කළ යුතුය." } }
  ],
  "node-backend": [
    { question: { en: "What is Node.js?", si: "Node.js යනු කුමක්ද?" }, options: { en: ["A JavaScript runtime outside the browser", "A relational database", "A CSS framework"], si: ["Browser එකෙන් පිටත JavaScript Runtime එකක්", "Relational Database එකක්", "CSS Framework එකක්"] }, answerIndex: 0, explanation: { en: "Node.js runs JavaScript using a runtime built around the V8 engine.", si: "Node.js V8 Engine එක මත පදනම් වූ Runtime එකකින් JavaScript ක්‍රියාත්මක කරයි." } },
    { question: { en: "What does an HTTP GET request normally do?", si: "HTTP GET Request එකකින් සාමාන්‍යයෙන් කරන්නේ කුමක්ද?" }, options: { en: ["Delete every record","Retrieve a representation of a resource","Change server configuration"], si: ["සෑම Record එකක්ම මකා දැමීම","Resource එකක තොරතුරු ලබාගැනීම","Server Configuration වෙනස් කිරීම"] }, answerIndex: 1, explanation: { en: "GET is intended to retrieve a resource and should not perform unsafe state changes.", si: "GET මඟින් Resource එකක් ලබාගැනීමට අදහස් කරන අතර අනාරක්ෂිත State Changes සිදු නොකළ යුතුය." } },
    { question: { en: "What is middleware commonly used for?", si: "Middleware සාමාන්‍යයෙන් භාවිත කරන්නේ කුමකටද?" }, options: { en: ["Draw page layouts","Store images in CSS","Run shared request processing such as logging or validation"], si: ["Page Layouts ඇඳීමට","CSS තුළ රූප ගබඩා කිරීමට","Logging හෝ Validation වැනි පොදු Request Processing සඳහා"] }, answerIndex: 2, explanation: { en: "Middleware can process a request before it reaches the route handler.", si: "Middleware මඟින් Request එක Route Handler වෙත යාමට පෙර Process කළ හැක." } },
    { question: { en: "Why use parameterized database queries?", si: "Parameterized Database Queries භාවිත කරන්නේ ඇයි?" }, options: { en: ["Separate data values from SQL instructions", "Make passwords visible", "Disable database permissions"], si: ["Data Values SQL Instructions වලින් වෙන් කිරීමට", "Passwords පෙනෙන ලෙස කිරීමට", "Database Permissions අක්‍රිය කිරීමට"] }, answerIndex: 0, explanation: { en: "Parameters help prevent user input from being interpreted as SQL syntax.", si: "Parameters මඟින් User Input SQL Syntax ලෙස අර්ථකථනය වීම වැළැක්වීමට උපකාරී වේ." } },
    { question: { en: "What is authentication?", si: "Authentication යනු කුමක්ද?" }, options: { en: ["Choosing page colors","Verifying who a user is","Compressing API responses"], si: ["Page Colors තෝරාගැනීම","පරිශීලකයා කවුදැයි තහවුරු කිරීම","API Responses සම්පීඩනය කිරීම"] }, answerIndex: 1, explanation: { en: "Authentication verifies identity; authorization checks permissions.", si: "Authentication මඟින් අනන්‍යතාව තහවුරු කරන අතර Authorization මඟින් අවසර පරීක්ෂා කරයි." } },
    { question: { en: "Where should server validation happen?", si: "Server Validation සිදු කළ යුත්තේ කොතැනද?" }, options: { en: ["Only inside a button label","Only after saving invalid data","On the server even if the client also validates"], si: ["Button Label එකක් තුළ පමණක්","අවලංගු Data Save කළ පසුව පමණක්","Client එකත් Validate කළත් Server එකේදීම"] }, answerIndex: 2, explanation: { en: "Client validation improves usability, but the server must enforce rules independently.", si: "Client Validation භාවිතයට පහසුකම් සපයයි. නමුත් Server එක ස්වාධීනව Rules ක්‍රියාත්මක කළ යුතුය." } },
    { question: { en: "What should an API test include?", si: "API Test එකකට ඇතුළත් කළ යුත්තේ කුමක්ද?" }, options: { en: ["Valid, invalid and missing-input cases", "Only one successful request", "Only a screenshot"], si: ["Valid, Invalid සහ Missing Input අවස්ථා", "සාර්ථක Request එකක් පමණක්", "Screenshot එකක් පමණක්"] }, answerIndex: 0, explanation: { en: "Testing failure cases verifies that the API handles errors predictably.", si: "Failure Cases පරීක්ෂා කිරීමෙන් API එක Errors නිවැරදිව හසුරුවන බව තහවුරු වේ." } },
    { question: { en: "What is a safe deployment practice?", si: "ආරක්ෂිත Deployment පුරුද්දක් කුමක්ද?" }, options: { en: ["Commit API keys into source code","Keep secrets in protected environment configuration","Disable health checks"], si: ["API Keys Source Code තුළ Commit කිරීම","Secrets ආරක්ෂිත Environment Configuration තුළ තැබීම","Health Checks අක්‍රිය කිරීම"] }, answerIndex: 1, explanation: { en: "Secrets should not be committed to source control or exposed to clients.", si: "Secrets Source Control තුළ Commit කිරීම හෝ Clients වෙත හෙළි කිරීම නොකළ යුතුය." } }
  ],
  "full-stack": [
    { question: { en: "What does a frontend usually handle?", si: "Frontend එකක් සාමාන්‍යයෙන් හසුරුවන්නේ කුමක්ද?" }, options: { en: ["Database disk repair","Server operating system updates","The user interface and browser interactions"], si: ["Database Disk Repair","Server Operating System Updates","User Interface සහ Browser Interactions"] }, answerIndex: 2, explanation: { en: "The frontend presents information and collects user interactions.", si: "Frontend මඟින් තොරතුරු පෙන්වා User Interactions ලබාගනී." } },
    { question: { en: "Why separate UI into components?", si: "UI එක Components වලට වෙන් කරන්නේ ඇයි?" }, options: { en: ["To reuse and organize interface pieces", "To remove all testing", "To avoid HTML"], si: ["Interface කොටස් නැවත භාවිත කර සංවිධානය කිරීමට", "සියලු Testing ඉවත් කිරීමට", "HTML මඟහැරීමට"] }, answerIndex: 0, explanation: { en: "Components help isolate responsibilities and reuse interface patterns.", si: "Components මඟින් වගකීම් වෙන් කර Interface Patterns නැවත භාවිත කළ හැක." } },
    { question: { en: "What is the backend API's role?", si: "Backend API එකේ කාර්යය කුමක්ද?" }, options: { en: ["Style buttons","Provide controlled operations and data to clients","Replace the database"], si: ["Buttons Style කිරීම","Clients වෙත පාලිත Operations සහ Data සැපයීම","Database එක වෙනුවට ක්‍රියා කිරීම"] }, answerIndex: 1, explanation: { en: "The API defines how clients request server-side operations and data.", si: "Clients Server-side Operations සහ Data ඉල්ලන ආකාරය API එක නිර්වචනය කරයි." } },
    { question: { en: "Why design database relationships?", si: "Database Relationships සැලසුම් කරන්නේ ඇයි?" }, options: { en: ["Increase image resolution","Hide application routes","Represent how records relate and preserve consistency"], si: ["Image Resolution වැඩි කිරීමට","Application Routes සැඟවීමට","Records සම්බන්ධ වන ආකාරය සහ Consistency පවත්වාගැනීමට"] }, answerIndex: 2, explanation: { en: "Relationships model connections between entities and support data integrity.", si: "Relationships Entities අතර සම්බන්ධතා Model කර Data Integrity සඳහා උපකාරී වේ." } },
    { question: { en: "What is authorization used for?", si: "Authorization භාවිත කරන්නේ කුමකටද?" }, options: { en: ["Decide whether an authenticated user may perform an action", "Identify the browser brand", "Format a date"], si: ["Authenticated User කෙනෙකුට ක්‍රියාවක් කළ හැකිදැයි තීරණය කිරීමට", "Browser Brand එක හඳුනාගැනීමට", "Date එකක් Format කිරීමට"] }, answerIndex: 0, explanation: { en: "Authorization checks permissions for each protected operation.", si: "Authorization මඟින් ආරක්ෂිත Operation එකකට අවසර තිබේදැයි පරීක්ෂා කරයි." } },
    { question: { en: "What does an integration test check?", si: "Integration Test එකකින් පරීක්ෂා කරන්නේ කුමක්ද?" }, options: { en: ["Only a single pure function","How multiple parts work together","The editor font"], si: ["Pure Function එකක් පමණක්","කොටස් කිහිපයක් එකට ක්‍රියා කරන ආකාරය","Editor Font එක"] }, answerIndex: 1, explanation: { en: "Integration tests verify interactions between modules or services.", si: "Integration Tests Modules හෝ Services අතර අන්තර්ක්‍රියා තහවුරු කරයි." } },
    { question: { en: "Why monitor a deployed application?", si: "Deploy කළ Application එකක් Monitor කරන්නේ ඇයි?" }, options: { en: ["Automatically write all features","Replace backups","Detect failures and understand real operation"], si: ["සියලු Features ස්වයංක්‍රීයව ලිවීමට","Backups වෙනුවට භාවිත කිරීමට","Failures හඳුනාගෙන සැබෑ ක්‍රියාකාරිත්වය තේරුම් ගැනීමට"] }, answerIndex: 2, explanation: { en: "Monitoring helps detect errors, availability problems and performance changes.", si: "Monitoring මඟින් Errors, Availability ගැටලු සහ Performance වෙනස්කම් හඳුනාගත හැක." } },
    { question: { en: "What makes a capstone ready?", si: "Capstone Project එකක් සූදානම් වන්නේ කවදාද?" }, options: { en: ["Its key user journeys work and important cases are tested", "Only the homepage has a title", "No one has tried it"], si: ["ප්‍රධාන User Journeys ක්‍රියා කර වැදගත් අවස්ථා පරීක්ෂා කළ විට", "Homepage එකට Title එකක් ඇති විට පමණක්", "කිසිවෙකු එය උත්සාහ කර නොමැති විට"] }, answerIndex: 0, explanation: { en: "Acceptance criteria and tested user journeys provide evidence of readiness.", si: "Acceptance Criteria සහ පරීක්ෂා කළ User Journeys සූදානමට සාක්ෂි සපයයි." } }
  ],
  "ai-app-development": [
    { question: { en: "What is a model in an AI application?", si: "AI Application එකක Model එකක් යනු කුමක්ද?" }, options: { en: ["A CSS color palette","A system trained to produce outputs from inputs","A database password"], si: ["CSS Color Palette එකක්","Inputs අනුව Outputs නිපදවීමට පුහුණු කළ පද්ධතියක්","Database Password එකක්"] }, answerIndex: 1, explanation: { en: "A model uses learned patterns to generate predictions or content from input.", si: "Model එකක් ඉගෙනගත් Patterns භාවිත කර Input අනුව Predictions හෝ Content නිපදවයි." } },
    { question: { en: "What makes a prompt clearer?", si: "Prompt එකක් වඩාත් පැහැදිලි කරන්නේ කුමක්ද?" }, options: { en: ["Unrelated extra instructions","A private API key","A defined task, context and output format"], si: ["අදාළ නොවන අමතර උපදෙස්","Private API Key එකක්","නිශ්චිත Task, Context සහ Output Format"] }, answerIndex: 2, explanation: { en: "Clear task, context and constraints help guide the model response.", si: "පැහැදිලි Task, Context සහ සීමාවන් Model Response එක මඟ පෙන්වයි." } },
    { question: { en: "Where should model API calls with secrets usually run?", si: "Secrets සහිත Model API Calls සාමාන්‍යයෙන් ක්‍රියාත්මක විය යුත්තේ කොතැනද?" }, options: { en: ["On a protected server route", "In public browser JavaScript", "Inside a public image URL"], si: ["ආරක්ෂිත Server Route එකක", "Public Browser JavaScript තුළ", "Public Image URL එකක් තුළ"] }, answerIndex: 0, explanation: { en: "Server-side calls keep credentials away from public browser code.", si: "Server-side Calls මඟින් Credentials Public Browser Code වලින් වෙන් කර තබයි." } },
    { question: { en: "Why keep API credentials server-side?", si: "API Credentials Server-side තබන්නේ ඇයි?" }, options: { en: ["To make requests invisible to the server","To prevent exposing secrets to visitors","To remove input validation"], si: ["Server එකට Requests නොපෙනීමට","Visitors වෙත Secrets හෙළි වීම වැළැක්වීමට","Input Validation ඉවත් කිරීමට"] }, answerIndex: 1, explanation: { en: "Anything bundled into browser code can be inspected by users.", si: "Browser Code තුළ Bundle කරන දේ පරිශීලකයන්ට පරීක්ෂා කළ හැක." } },
    { question: { en: "Why validate structured model output?", si: "Structured Model Output Validate කරන්නේ ඇයි?" }, options: { en: ["To guarantee every statement is true","To increase screen brightness","To ensure it matches the expected schema"], si: ["සෑම ප්‍රකාශයක්ම සත්‍ය බව සහතික කිරීමට","Screen Brightness වැඩි කිරීමට","අපේක්ෂිත Schema එකට ගැළපෙන බව තහවුරු කිරීමට"] }, answerIndex: 2, explanation: { en: "Schema validation checks shape and types, but does not prove factual accuracy.", si: "Schema Validation මඟින් Structure සහ Types පරීක්ෂා කළත් සත්‍යතාව තහවුරු නොකරයි." } },
    { question: { en: "How should AI quality be evaluated?", si: "AI Quality ඇගයිය යුත්තේ කෙසේද?" }, options: { en: ["Use representative cases and review errors", "Test only one ideal prompt", "Assume fluent output is correct"], si: ["නියෝජිත අවස්ථා භාවිත කර Errors සමාලෝචනය කිරීම", "Ideal Prompt එකක් පමණක් පරීක්ෂා කිරීම", "Fluent Output නිවැරදි යැයි සිතීම"] }, answerIndex: 0, explanation: { en: "Evaluation should include varied inputs and check accuracy, relevance and failure modes.", si: "Evaluation මඟින් විවිධ Inputs භාවිත කර Accuracy, Relevance සහ Failure Modes පරීක්ෂා කළ යුතුය." } },
    { question: { en: "What is data minimization?", si: "Data Minimization යනු කුමක්ද?" }, options: { en: ["Collect every available personal detail","Collect only information needed for the stated purpose","Store data forever"], si: ["ලබාගත හැකි සියලු පෞද්ගලික තොරතුරු එකතු කිරීම","ප්‍රකාශිත අරමුණට අවශ්‍ය තොරතුරු පමණක් එකතු කිරීම","දත්ත සදාකාලිකව ගබඩා කිරීම"] }, answerIndex: 1, explanation: { en: "Minimization reduces unnecessary exposure and supports privacy.", si: "Minimization මඟින් අනවශ්‍ය දත්ත නිරාවරණය අඩු කර Privacy සඳහා උපකාරී වේ." } },
    { question: { en: "What should an AI application do when uncertain?", si: "AI Application එකක් අවිනිශ්චිත විට කළ යුත්තේ කුමක්ද?" }, options: { en: ["Invent a confident answer","Hide all errors","Communicate limitations and provide a safe fallback"], si: ["විශ්වාසයෙන් පිළිතුරක් නිර්මාණය කිරීම","සියලු Errors සැඟවීම","සීමාවන් පැහැදිලි කර ආරක්ෂිත විකල්පයක් ලබාදීම"] }, answerIndex: 2, explanation: { en: "A responsible app communicates uncertainty and avoids presenting guesses as facts.", si: "වගකීම් සහගත App එකක් අවිනිශ්චිතතාව පැහැදිලි කර අනුමාන Facts ලෙස නොපෙන්වයි." } }
  ],
  "app-development": [
    { question: { en: "What should guide a mobile platform choice?", si: "Mobile Platform එකක් තෝරාගැනීමට මඟ පෙන්විය යුත්තේ කුමක්ද?" }, options: { en: ["Target devices, user needs and maintenance", "Only the developer's wallpaper", "The shortest app name"], si: ["Target Devices, User Needs සහ Maintenance", "Developer ගේ Wallpaper එක පමණක්", "කෙටිම App Name එක"] }, answerIndex: 0, explanation: { en: "Platform choice should match target users, device support and long-term maintenance.", si: "Platform තේරීම Target Users, Device Support සහ දිගුකාලීන Maintenance සමඟ ගැළපිය යුතුය." } },
    { question: { en: "What is a navigation pattern for?", si: "Navigation Pattern එකක් භාවිත කරන්නේ කුමකටද?" }, options: { en: ["Encrypt stored files","Help users move between app sections","Increase processor speed"], si: ["ගබඩා කළ Files Encrypt කිරීමට","App Sections අතර ගමන් කිරීමට පරිශීලකයන්ට උපකාර කිරීමට","Processor Speed වැඩි කිරීමට"] }, answerIndex: 1, explanation: { en: "Predictable navigation helps users understand where they are and how to move.", si: "පුරෝකථනය කළ හැකි Navigation මඟින් සිටින ස්ථානය සහ ගමන් කරන ආකාරය තේරුම්ගත හැක." } },
    { question: { en: "What is app state?", si: "App State යනු කුමක්ද?" }, options: { en: ["The app store rating only","The phone's wallpaper","The current values that influence the app interface or behavior"], si: ["App Store Rating එක පමණක්","Phone Wallpaper එක","App Interface හෝ Behavior එකට බලපාන වත්මන් අගයන්"] }, answerIndex: 2, explanation: { en: "State represents current data that determines what the app displays or does.", si: "State මඟින් App එක පෙන්වන හෝ කරන දේ තීරණය කරන වත්මන් Data නිරූපණය කරයි." } },
    { question: { en: "How should an app handle an API failure?", si: "API Failure එකක් App එකක් හසුරුවිය යුත්තේ කෙසේද?" }, options: { en: ["Show a useful message and allow a safe retry", "Close without explanation", "Pretend the request succeeded"], si: ["ප්‍රයෝජනවත් Message එකක් පෙන්වා ආරක්ෂිත Retry එකකට ඉඩදීම", "පැහැදිලි කිරීමකින් තොරව වසා දැමීම", "Request එක සාර්ථක වූ බව පෙන්වීම"] }, answerIndex: 0, explanation: { en: "Clear error and retry behavior helps users recover without misleading them.", si: "පැහැදිලි Error සහ Retry Behavior මඟින් නොමඟ නොයවා නැවත උත්සාහ කිරීමට උපකාරී වේ." } },
    { question: { en: "When should an app request device permission?", si: "App එකක් Device Permission ඉල්ලිය යුත්තේ කවදාද?" }, options: { en: ["Immediately at every launch","When the related feature is needed, with an explanation","Without telling the user"], si: ["සෑම Launch එකකදීම වහාම","අදාළ Feature එක අවශ්‍ය විට හේතුව පැහැදිලි කර","පරිශීලකයාට නොදන්වා"] }, answerIndex: 1, explanation: { en: "Request only necessary permissions at the point of need and explain their purpose.", si: "අවශ්‍ය Permission පමණක් අවශ්‍ය අවස්ථාවේ ඉල්ලා අරමුණ පැහැදිලි කරන්න." } },
    { question: { en: "What should accessibility testing include?", si: "Accessibility Testing එකකට ඇතුළත් විය යුත්තේ කුමක්ද?" }, options: { en: ["Only animation speed","Only the app icon","Large text, keyboard or assistive navigation and clear labels"], si: ["Animation Speed පමණක්","App Icon එක පමණක්","විශාල Text, Keyboard හෝ Assistive Navigation සහ පැහැදිලි Labels"] }, answerIndex: 2, explanation: { en: "Accessibility checks help ensure more people can use the app.", si: "Accessibility Checks මඟින් වැඩි පිරිසකට App එක භාවිත කළ හැකි බව තහවුරු කිරීමට උපකාරී වේ." } },
    { question: { en: "What belongs in release preparation?", si: "Release සූදානමට අයත් වන්නේ කුමක්ද?" }, options: { en: ["Review permissions, privacy information and release build", "Publish debug credentials", "Skip device testing"], si: ["Permissions, Privacy Information සහ Release Build සමාලෝචනය", "Debug Credentials Publish කිරීම", "Device Testing මඟහැරීම"] }, answerIndex: 0, explanation: { en: "Release preparation includes security, privacy, quality and support checks.", si: "Release සූදානමට Security, Privacy, Quality සහ Support Checks ඇතුළත් වේ." } },
    { question: { en: "What should a mobile app project verify?", si: "Mobile App Project එකක් තහවුරු කළ යුත්තේ කුමක්ද?" }, options: { en: ["Only that it opens once","Core navigation, data persistence and error handling","That every permission is always granted"], si: ["එක් වරක් Open වන බව පමණක්","Core Navigation, Data Persistence සහ Error Handling","සෑම Permission එකක්ම සැමවිටම ලැබෙන බව"] }, answerIndex: 1, explanation: { en: "A useful project checks normal use, restart behavior and denied or failed operations.", si: "ප්‍රයෝජනවත් Project එකක් සාමාන්‍ය භාවිතය, Restart Behavior සහ අවසර නොලැබීම හෝ Failure පරීක්ෂා කරයි." } }
  ],
  "game-development": [
    { question: { en: "What should a game design brief define?", si: "Game Design Brief එකකින් නිර්වචනය කළ යුත්තේ කුමක්ද?" }, options: { en: ["The developer's email password","The computer's desktop wallpaper","Player goal, rules and feedback"], si: ["Developer ගේ Email Password එක","Computer Desktop Wallpaper එක","Player Goal, Rules සහ Feedback"] }, answerIndex: 2, explanation: { en: "A brief defines what the player is trying to do and the rules of play.", si: "Brief එකෙන් Player කරන අරමුණ සහ Game Rules නිර්වචනය කරයි." } },
    { question: { en: "What is a scene commonly used for?", si: "Scene එකක් සාමාන්‍යයෙන් භාවිත කරන්නේ කුමකටද?" }, options: { en: ["Organize a level or a reusable part of a game", "Store a website cookie", "Compile SQL queries"], si: ["Level එකක් හෝ නැවත භාවිත කළ හැකි Game කොටසක් සංවිධානය කිරීමට", "Website Cookie එකක් ගබඩා කිරීමට", "SQL Queries Compile කිරීමට"] }, answerIndex: 0, explanation: { en: "Scenes organize game objects and can represent levels, menus or reusable elements.", si: "Scenes මඟින් Game Objects සංවිධානය කර Levels, Menus හෝ Reusable Elements නිරූපණය කළ හැක." } },
    { question: { en: "What should player input control?", si: "Player Input මඟින් පාලනය කළ යුත්තේ කුමක්ද?" }, options: { en: ["Unrelated background files","Clearly defined actions such as movement or selection","Database backups"], si: ["අදාළ නොවන Background Files","Movement හෝ Selection වැනි පැහැදිලි Actions","Database Backups"] }, answerIndex: 1, explanation: { en: "Input mapping connects player actions to predictable game behavior.", si: "Input Mapping මඟින් Player Actions පුරෝකථනය කළ හැකි Game Behavior සමඟ සම්බන්ධ කරයි." } },
    { question: { en: "What does collision detection determine?", si: "Collision Detection මඟින් තීරණය කරන්නේ කුමක්ද?" }, options: { en: ["Whether a password is valid","Whether a web page has loaded","Whether game objects overlap or contact"], si: ["Password එකක් Valid ද යන්න","Web Page එකක් Load වීද යන්න","Game Objects Overlap හෝ Contact වනවාද යන්න"] }, answerIndex: 2, explanation: { en: "Collision checks determine when objects touch or overlap so game rules can respond.", si: "Collision Checks මඟින් Objects ස්පර්ශ වන හෝ Overlap වන අවස්ථා හඳුනාගෙන Game Rules ප්‍රතිචාර දක්වයි." } },
    { question: { en: "What should a game's UI communicate?", si: "Game UI එකෙන් සන්නිවේදනය කළ යුත්තේ කුමක්ද?" }, options: { en: ["Useful status such as score, goals and pause state", "Private account credentials", "The source code repository token"], si: ["Score, Goals සහ Pause State වැනි ප්‍රයෝජනවත් තත්ත්ව", "Private Account Credentials", "Source Code Repository Token"] }, answerIndex: 0, explanation: { en: "The UI should make important game state understandable to the player.", si: "UI මඟින් වැදගත් Game State Player හට තේරුම්ගත හැකි විය යුතුය." } },
    { question: { en: "Why save game state carefully?", si: "Game State ප්‍රවේශමෙන් Save කරන්නේ ඇයි?" }, options: { en: ["To skip all testing","To restore progress consistently and validate saved data","To share player data publicly"], si: ["සියලු Testing මඟහැරීමට","Progress එක ස්ථාවරව Restore කර Saved Data Validate කිරීමට","Player Data Public ලෙස බෙදාගැනීමට"] }, answerIndex: 1, explanation: { en: "Saved data should be validated before it changes the active game state.", si: "Saved Data Active Game State වෙනස් කිරීමට පෙර Validate කළ යුතුය." } },
    { question: { en: "What should game testing cover?", si: "Game Testing එකකින් ආවරණය කළ යුත්තේ කුමක්ද?" }, options: { en: ["Only the title screen","Only the fastest computer","Controls, collisions, restart and different screen sizes"], si: ["Title Screen එක පමණක්","වේගවත්ම Computer එක පමණක්","Controls, Collisions, Restart සහ විවිධ Screen Sizes"] }, answerIndex: 2, explanation: { en: "Testing different interactions and devices reveals problems players may encounter.", si: "විවිධ Interactions සහ Devices පරීක්ෂා කිරීමෙන් Players මුහුණ දිය හැකි ගැටලු හඳුනාගත හැක." } },
    { question: { en: "What makes a playable project complete?", si: "Play කළ හැකි Project එකක් සම්පූර්ණ කරන්නේ කුමක්ද?" }, options: { en: ["A clear goal, working controls and a tested restart", "An unfinished level with no feedback", "A folder of unused assets"], si: ["පැහැදිලි Goal එකක්, ක්‍රියාකරන Controls සහ පරීක්ෂා කළ Restart එකක්", "Feedback නොමැති අවසන් නොකළ Level එකක්", "භාවිත නොකළ Assets Folder එකක්"] }, answerIndex: 0, explanation: { en: "A complete small game has understandable goals, responsive controls and tested flows.", si: "සම්පූර්ණ කුඩා Game එකකට තේරුම්ගත හැකි Goals, Responsive Controls සහ පරීක්ෂා කළ Flows ඇත." } }
  ],
  "cybersecurity": [
    { question: { en: "What is an asset in security planning?", si: "Security Planning හි Asset එකක් යනු කුමක්ද?" }, options: { en: ["A decorative icon","Something valuable that needs protection","A programming loop"], si: ["සැරසිලි Icon එකක්","ආරක්ෂා කළ යුතු වටිනා දෙයක්","Programming Loop එකක්"] }, answerIndex: 1, explanation: { en: "Assets include information, accounts, devices and services that matter to an organization.", si: "Assets වලට සංවිධානයකට වැදගත් Information, Accounts, Devices සහ Services ඇතුළත් වේ." } },
    { question: { en: "What is risk commonly based on?", si: "Risk එකක් සාමාන්‍යයෙන් පදනම් වන්නේ කුමක් මතද?" }, options: { en: ["Screen size and color","File name length","Likelihood and impact"], si: ["Screen Size සහ Color","File Name දිග","Likelihood සහ Impact"] }, answerIndex: 2, explanation: { en: "Risk assessment considers how likely an event is and how serious its impact could be.", si: "Risk Assessment මඟින් සිදුවීමක් සිදුවිය හැකි ඉඩකඩ සහ එහි බලපෑමේ බරපතළකම සලකා බලයි." } },
    { question: { en: "What does least privilege mean?", si: "Least Privilege යන්නෙන් අදහස් කරන්නේ කුමක්ද?" }, options: { en: ["Give each account only the access needed for its tasks", "Give every user administrator access", "Share one account with everyone"], si: ["එක් එක් Account එකට කාර්යයට අවශ්‍ය Access පමණක් ලබාදීම", "සෑම User කෙනෙකුටම Administrator Access ලබාදීම", "සියලු දෙනාට එක් Account එකක් බෙදාදීම"] }, answerIndex: 0, explanation: { en: "Least privilege limits unnecessary access and reduces the impact of mistakes or compromise.", si: "Least Privilege මඟින් අනවශ්‍ය Access සීමා කර වැරදි හෝ Compromise වල බලපෑම අඩු කරයි." } },
    { question: { en: "What does HTTPS protect?", si: "HTTPS මඟින් ආරක්ෂා කරන්නේ කුමක්ද?" }, options: { en: ["A website from every scam","Data in transit between client and server","A device from physical damage"], si: ["සෑම Scam එකකින්ම Website එක","Client සහ Server අතර ගමන් කරන Data","Device එක භෞතික හානිවලින්"] }, answerIndex: 1, explanation: { en: "HTTPS helps protect data in transit but does not prove that a site is trustworthy.", si: "HTTPS මඟින් ගමන් කරන Data ආරක්ෂා කළත් Website එක විශ්වාසදායක බව තහවුරු නොකරයි." } },
    { question: { en: "Why validate input and encode output?", si: "Input Validate කර Output Encode කරන්නේ ඇයි?" }, options: { en: ["Make every user an administrator","Disable software updates","Reduce risks from unexpected or unsafe data"], si: ["සෑම User කෙනෙකුම Administrator කිරීමට","Software Updates අක්‍රිය කිරීමට","අපේක්ෂා නොකළ හෝ අනාරක්ෂිත Data වල අවදානම් අඩු කිරීමට"] }, answerIndex: 2, explanation: { en: "Validation and encoding help prevent unsafe data from being processed or displayed incorrectly.", si: "Validation සහ Encoding මඟින් අනාරක්ෂිත Data වැරදි ලෙස Process හෝ Display වීම වැළැක්වීමට උපකාරී වේ." } },
    { question: { en: "What is a sensible first response to a security incident?", si: "Security Incident එකකට සුදුසු පළමු ප්‍රතිචාරය කුමක්ද?" }, options: { en: ["Follow the approved response plan and notify responsible people", "Delete all records immediately", "Post private details publicly"], si: ["අනුමත Response Plan එක අනුගමනය කර වගකිවයුතු අයට දැනුම්දීම", "සියලු Records වහාම මකා දැමීම", "Private Details Public කිරීම"] }, answerIndex: 0, explanation: { en: "Use the approved incident process, preserve relevant evidence and contact responsible staff.", si: "අනුමත Incident Process එක භාවිත කර අදාළ සාක්ෂි සුරකිමින් වගකිවයුතු අය සම්බන්ධ කරගන්න." } },
    { question: { en: "What is data minimization in privacy?", si: "Privacy හි Data Minimization යනු කුමක්ද?" }, options: { en: ["Collect all possible personal details","Collect only data needed for a clear purpose","Keep data forever"], si: ["හැකි සියලු Personal Details එකතු කිරීම","පැහැදිලි අරමුණකට අවශ්‍ය Data පමණක් එකතු කිරීම","Data සදාකාලිකව තබාගැනීම"] }, answerIndex: 1, explanation: { en: "Minimizing collection reduces privacy exposure and unnecessary retention.", si: "දත්ත එකතු කිරීම අවම කිරීමෙන් Privacy Exposure සහ අනවශ්‍ය Retention අඩු වේ." } },
    { question: { en: "What is the ethical boundary for security testing?", si: "Security Testing සඳහා Ethical සීමාව කුමක්ද?" }, options: { en: ["Test any public system without asking","Share discovered private data","Test only systems with explicit permission and clear scope"], si: ["අවසර නොගෙන ඕනෑම Public System එකක් පරීක්ෂා කිරීම","සොයාගත් Private Data බෙදාහැරීම","පැහැදිලි අවසරය සහ Scope ඇති Systems පමණක් පරීක්ෂා කිරීම"] }, answerIndex: 2, explanation: { en: "Security testing requires authorization, a defined scope and responsible handling of findings.", si: "Security Testing සඳහා Authorization, නිශ්චිත Scope සහ සොයාගැනීම් වගකීමෙන් හසුරුවීම අවශ්‍ය වේ." } }
  ],

  "node-backend": [
    "import { createServer } from \"node:http\";\nconst server = createServer((request, response) => {\n  if (request.url === \"/health\") {\n    response.writeHead(200, { \"content-type\": \"application/json\" });\n    response.end(JSON.stringify({ status: \"ok\" }));\n    return;\n  }\n  response.writeHead(404);\n  response.end();\n});\nserver.listen(Number(process.env.PORT ?? 3000));",
    "app.get(\"/api/courses\", async (request, response, next) => {\n  try {\n    const courses = await courseService.list();\n    response.json({ data: courses });\n  } catch (error) { next(error); }\n});\napp.post(\"/api/courses\", requireAdmin, async (request, response, next) => {\n  try {\n    const course = await courseService.create(request.body);\n    response.status(201).json({ data: course });\n  } catch (error) { next(error); }\n});",
    "app.use(express.json({ limit: \"32kb\" }));\napp.use((request, response, next) => {\n  request.requestId = crypto.randomUUID();\n  next();\n});\napp.use((error, request, response, next) => {\n  if (response.headersSent) return next(error);\n  response.status(500).json({ error: \"Request failed\" });\n});",
    "const result = await pool.query(\n  \"SELECT id, title FROM courses WHERE id = $1\",\n  [courseId]\n);\nconst course = result.rows[0] ?? null;\nif (!course) return { status: 404, data: null };\nreturn { status: 200, data: course };",
    "async function readOwnedCourse(request, response, next) {\n  try {\n    if (!request.user) return response.status(401).json({ error: \"Sign in required\" });\n    const course = await repository.findById(request.params.courseId);\n    if (!course) return response.status(404).json({ error: \"Course not found\" });\n    if (course.ownerId !== request.user.id) return response.status(403).json({ error: \"Forbidden\" });\n    response.json({ data: course });\n  } catch (error) { next(error); }\n}",
    "export function validateCourse(input) {\n  if (!input || typeof input.title !== \"string\") return { valid: false, error: \"Title must be text\" };\n  const title = input.title.trim();\n  if (!title || title.length > 120) return { valid: false, error: \"Title must contain 1 to 120 characters\" };\n  return { valid: true, value: { title } };\n}",
    "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { validateCourse } from \"../services/course-service.js\";\ntest(\"validateCourse trims a valid title\", () => {\n  assert.deepEqual(validateCourse({ title: \"  HTML  \" }), { valid: true, value: { title: \"HTML\" } });\n});\ntest(\"validateCourse rejects blank input\", () => {\n  assert.equal(validateCourse({ title: \"  \" }).valid, false);\n});\n// Add integration tests for the HTTP route and repository boundary.",
    "const port = Number(process.env.PORT ?? 3000);\nconst server = app.listen(port);\nserver.on(\"listening\", () => console.log(\"health endpoint ready\"));\nprocess.on(\"SIGTERM\", () => {\n  server.close(async (error) => {\n    if (error) process.exitCode = 1;\n    try { await pool.end(); } catch { process.exitCode = 1; }\n  });\n});"
  ],
  "full-stack": [
    "const courses = [{ id: \"html\", title: \"HTML\", published: true }, { id: \"draft\", title: \"Draft\", published: false }];\nfunction CourseList() {\n  const visible = courses.filter((course) => course.published);\n  return <ul>{visible.map((course) => <li key={course.id}>{course.title}</li>)}</ul>;\n}",
    "function CoursePage() {\n  const [courses, setCourses] = useState([]);\n  const [status, setStatus] = useState(\"loading\");\n  useEffect(() => {\n    const controller = new AbortController();\n    fetch(\"/api/courses\", { signal: controller.signal }).then(async (response) => {\n      if (!response.ok) throw new Error(\"Request failed\");\n      const payload = await response.json();\n      if (!Array.isArray(payload.data)) throw new Error(\"Invalid courses response\");\n      setCourses(payload.data); setStatus(\"ready\");\n    }).catch((error) => { if (error.name !== \"AbortError\") setStatus(\"error\"); });\n    return () => controller.abort();\n  }, []);\n  return <CourseList courses={courses} status={status} />;\n}",
    "app.get(\"/api/courses\", async (request, response, next) => {\n  try { response.json({ data: await courseService.list() }); } catch (error) { next(error); }\n});\napp.post(\"/api/courses\", requireAdmin, async (request, response, next) => {\n  try { const course = await courseService.create(request.body); response.status(201).json({ data: course }); } catch (error) { next(error); }\n});",
    "CREATE TABLE learners (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL);\nCREATE TABLE enrolments (learner_id INTEGER REFERENCES learners(id), course_id INTEGER REFERENCES courses(id), PRIMARY KEY (learner_id, course_id));\nCREATE INDEX enrolments_course_idx ON enrolments(course_id);",
    "async function getCourse(request, response, next) {\n  try {\n    request.user = await identityService.verifySession(request);\n    const user = request.user;\n    if (!user) return response.status(401).json({ error: \"Sign in required\" });\n    const course = await repository.findById(request.params.courseId);\n    if (!course) return response.status(404).json({ error: \"Not found\" });\n    if (!user.permissions.includes(\"course:read\") || course.visibility === \"private\") return response.status(403).json({ error: \"Forbidden\" });\n    response.json({ data: course });\n  } catch (error) { next(error); }\n}",
    "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { validateCourse } from \"../services/course-service.js\";\ntest(\"validateCourse accepts a named course\", () => { assert.equal(validateCourse({ title: \"CSS\" }).valid, true); });\ntest(\"validateCourse rejects an empty title\", () => { assert.equal(validateCourse({ title: \" \" }).valid, false); });\n// Add integration tests for authorization, persistence and HTTP response envelopes.",
    "const databaseUrl = process.env.DATABASE_URL;\nconst port = Number(process.env.PORT ?? 3000);\nif (!databaseUrl) throw new Error(\"DATABASE_URL is required\");\nif (process.env.NODE_ENV === \"production\" && !process.env.PORT) console.info(\"Using platform port default\");\napp.get(\"/health\", (request, response) => response.json({ status: \"ok\" })); // health endpoint",
    "const acceptanceChecklist = {\n  authorizedStaff: \"authorized staff can manage course content\",\n  progress: \"learner progress persist after refresh\",\n  endToEnd: \"end-to-end tests cover the main learner journey\",\n  accessibility: \"keyboard and mobile checks pass\"\n};\nconsole.log(acceptanceChecklist);"
  ],
  "ai-app-development": [
    "const model = \"approved-text-model\";\nconst outputType = { short_summary: \"string\", tags: \"string[]\" };\nconst request = { model, input: \"Public sample text\", outputType };\nconsole.log(request);",
    "const prompt = { task: \"summarize\", text: \"A short public sample\", format: \"bullet points\", constraints: [\"Use only supplied facts\", \"Keep it concise\"] };\nconsole.log(prompt);",
    "async function requestSummary(text) {\n  if (typeof text !== \"string\" || !text.trim() || text.length > 4000) throw new Error(\"Invalid text\");\n  try {\n    const response = await fetch(\"/api/ai-summary\", { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ text }) });\n    if (!response.ok) throw new Error(\"Summary request failed\");\n    const result = await response.json();\n    if (typeof result.summary !== \"string\" || !Array.isArray(result.tags) || !result.tags.every((tag) => typeof tag === \"string\")) throw new Error(\"Invalid response shape\");\n    showMessage(result.summary); return result;\n  } catch (error) { showMessage(\"Unable to create a summary. Please try again.\"); throw error; }\n}",
    "import \"server-only\";\nconst apiKey = process.env.AI_PROVIDER_API_KEY;\nif (!apiKey) throw new Error(\"AI_PROVIDER_API_KEY is required\");\nconst provider = createProvider({ apiKey });\n// Never expose the credential in an API response or client bundle.\n// Do not use a NEXT_PUBLIC_ variable for a private key.",
    "function validateSummaryOutput(value) {\n  if (!value || typeof value !== \"object\") return false;\n  if (typeof value.summary !== \"string\" || !value.summary.trim()) return false;\n  if (!Array.isArray(value.tags)) return false;\n  return value.tags.every((tag) => typeof tag === \"string\" && tag.trim().length > 0);\n}\nconst schema = { required: [\"summary\", \"tags\"], summary: \"string\", tags: \"string[]\" };\nconsole.log(schema, validateSummaryOutput({ summary: \"Example\", tags: [\"study\"] }));",
    "const evaluation = { relevance: 4, factuality: 5, formatValid: true };\nconst testSet = [{ input: \"Public sample\", expected: \"Key facts only\" }];\nfunction review(result) { return result.relevance >= 4 && result.factuality >= 4 && result.formatValid === true; }\nconsole.log(testSet, review(evaluation));",
    "const privacyReview = { minimize: true, humanReview: true, privateFieldsExcluded: true };\nconst permittedFields = [\"topic\", \"publicText\"];\nconsole.log(privacyReview, permittedFields);",
    "function prepareRequest(input, consent) {\n  if (!consent) throw new Error(\"Consent is required\");\n  if (typeof input !== \"string\" || !input.trim()) throw new Error(\"Valid input is required\");\n  // Send only the minimum necessary data to the server.\n  return { text: input.trim(), limitations: \"Model output may be incomplete and needs review\" };\n}\nconsole.log(prepareRequest(\"Public example\", true));"
  ],
};

const expandedCourseNotes: Record<string, { en: string[]; si: string[] }> = {
  "advanced-javascript": {
    en: [
      "JavaScript execution context creates the environment in which code runs. Scope controls where identifiers can be accessed; lexical scope follows where functions and blocks are written. Distinguish global, function and block scope, and prefer const or let over var in modern code.",
      "A closure is a function together with the lexical environment it retains. Closures are useful for private state, callbacks and function factories. Prototypes provide shared behavior through the prototype chain; class syntax is built on this model.",
      "The value of this depends on how a function is called, not simply where it is defined. Arrow functions capture this from their surrounding scope, while methods and constructors have call-specific rules. Use bind, call and apply only when their behavior is clear.",
      "ES modules expose explicit imports and exports, making dependencies easier to trace. Package managers, scripts, bundlers and linters support repeatable development. Keep dependencies purposeful and review package scripts before running unfamiliar packages.",
      "Promises represent future completion or failure. async functions return promises, and await pauses within that function until a promise settles. Handle rejected operations, use Promise.all for independent work and avoid sequential waits when tasks do not depend on one another.",
      "The event loop coordinates the call stack with task and microtask queues. Promise callbacks run as microtasks, while timers are scheduled tasks. Understanding this order helps explain asynchronous output and responsive interfaces.",
      "Memory management reclaims objects that are no longer reachable, but retained references can keep data alive. Remove unnecessary event listeners, clear long-lived references and measure performance before optimizing.",
      "Unit tests check small units in isolation; integration tests check how parts work together. Design modules with clear boundaries, inject dependencies where useful and test normal, boundary and failure cases.",
      "A production project combines maintainable modules, asynchronous workflows, validation, tests and performance checks. Document setup, configuration and known limitations, and never commit secrets or generated build artifacts."
    ],
    si: [
      "JavaScript Execution Context මඟින් Code ධාවනය වන පරිසරය සකසයි. Scope මඟින් Identifier එකකට ප්‍රවේශ විය හැකි ස්ථානය තීරණය කරයි. Global, Function සහ Block Scope වෙනස්කම් හඳුනාගෙන නවීන Code තුළ var වෙනුවට const හෝ let භාවිත කරන්න.",
      "Closure එකක් යනු තම Lexical Environment එක රඳවාගන්නා Function එකකි. Private State, Callbacks සහ Function Factories සඳහා එය ප්‍රයෝජනවත් වේ. Prototype Chain මඟින් පොදු හැසිරීම් බෙදාගන්නා අතර class Syntax එක මෙම ආකෘතිය මත ගොඩනැගී ඇත.",
      "this හි අගය තීරණය වන්නේ Function එක කැඳවන ආකාරය අනුවයි. Arrow Functions අවට Scope එකෙන් this ලබාගනී. Methods සහ Constructors සඳහා වෙනස් නීති ඇත. bind, call සහ apply භාවිත කරන්නේ ඒවායේ හැසිරීම පැහැදිලි විට පමණි.",
      "ES Modules මඟින් පැහැදිලි Imports සහ Exports ලබාදී Dependencies හඳුනාගැනීම පහසු කරයි. Package Managers, Scripts, Bundlers සහ Linters නැවත නැවත භාවිත කළ හැකි Development ක්‍රමයකට උපකාරී වේ. නොදන්නා Packages ධාවනය කිරීමට පෙර Scripts පරීක්ෂා කරන්න.",
      "Promise එකක් අනාගතයේ සම්පූර්ණ වන හෝ අසාර්ථක වන ක්‍රියාවක් නිරූපණය කරයි. async Function එකක් Promise එකක් ලබාදෙන අතර await මඟින් එය සම්පූර්ණ වන තුරු එම Function එකේ ක්‍රියාකාරිත්වය නවතී. Rejections හසුරුවන්න; ස්වාධීන වැඩ සඳහා Promise.all සලකා බලන්න.",
      "Event Loop එක Call Stack එක Task සහ Microtask Queues සමඟ සම්බන්ධ කරයි. Promise Callbacks Microtasks වන අතර Timers Tasks ලෙස සැලසුම් වේ. මෙම අනුපිළිවෙළ තේරුම් ගැනීමෙන් Async Output පැහැදිලි කළ හැකියි.",
      "Memory Management මඟින් තවදුරටත් ප්‍රවේශ විය නොහැකි Objects ඉවත් කරයි. නමුත් ඉතිරි References නිසා දත්ත රැඳී සිටිය හැකියි. අනවශ්‍ය Event Listeners ඉවත් කර Performance මැනීමෙන් පසු පමණක් Optimization කරන්න.",
      "Unit Tests කුඩා කොටස් තනිව පරීක්ෂා කරන අතර Integration Tests කොටස් එකට ක්‍රියා කරන ආකාරය පරීක්ෂා කරයි. පැහැදිලි Module සීමා සකසා සාමාන්‍ය, සීමා සහ දෝෂ අවස්ථා පරීක්ෂා කරන්න.",
      "Production Project එකකට නඩත්තු කළ හැකි Modules, Async Workflows, Validation, Tests සහ Performance Checks අවශ්‍ය වේ. Setup, Configuration සහ සීමාවන් ලේඛනගත කර Secrets Commit කිරීමෙන් වළකින්න."
    ]
  },
  "react": {
    en: [
      "JSX lets a component describe UI with JavaScript expressions and markup-like syntax. Components should be small, named clearly and return a consistent UI tree. Use fragments when a wrapper element is unnecessary.",
      "Props pass read-only information from a parent to a child. State stores information that changes over time and causes a re-render when updated. Do not mutate state directly; create a new array or object when updating collections.",
      "Event handlers respond to user actions. Controlled form fields take their value from React state, while labels and validation messages should be connected clearly to their inputs. Keep form submission predictable and accessible.",
      "Hooks let function components use React features. useState manages local state; useEffect synchronizes with external systems and needs correct dependencies and cleanup. Do not call Hooks conditionally or inside loops.",
      "Client-side routing maps URLs to views without a full page reload. Define routes clearly, handle unknown paths and use route parameters for resource identifiers. Protect private views with real server-verified authorization, not only hidden UI.",
      "Fetch data in a way that represents loading, success and error states. Cancel or ignore stale requests when a view changes, validate response data and never assume a network request always succeeds.",
      "Avoid unnecessary re-renders by keeping state close to where it is used and using memoization only after identifying a real bottleneck. Stable keys help React track list items correctly.",
      "Component tests should verify visible behavior and user interactions rather than implementation details. Test loading, empty, success and error states, and include keyboard-accessible interaction checks.",
      "A complete React project needs reusable components, routing, forms, API integration, error handling and tests. Keep configuration separate from source, document how to run the app and review accessibility on small screens."
    ],
    si: [
      "JSX මඟින් JavaScript Expressions සහ Markup ආකාරයේ Syntax භාවිතයෙන් UI එකක් විස්තර කළ හැකියි. Components කුඩා, පැහැදිලි නම් සහිතව තබා අවශ්‍ය UI Tree එක ලබාදිය යුතුයි. Wrapper Element අවශ්‍ය නැති විට Fragment භාවිත කරන්න.",
      "Props මඟින් Parent Component එකකින් Child එකකට වෙනස් නොකළ යුතු තොරතුරු ලබාදෙයි. State මඟින් කාලයත් සමඟ වෙනස් වන දත්ත තබාගනී. State සෘජුව වෙනස් නොකර Array හෝ Object එකක නව පිටපතක් සාදන්න.",
      "Event Handlers පරිශීලක ක්‍රියාවලට ප්‍රතිචාර දක්වයි. Controlled Form Fields වල Value එක React State එකෙන් ලැබේ. Labels සහ Validation Messages Inputs සමඟ නිවැරදිව සම්බන්ධ කරන්න.",
      "Hooks මඟින් Function Components වලට React Features භාවිත කළ හැකියි. useState Local State පාලනය කරයි. useEffect බාහිර පද්ධති සමඟ සම්බන්ධ වන අතර නිවැරදි Dependencies සහ Cleanup අවශ්‍ය වේ. Hooks කොන්දේසි හෝ Loops තුළ කැඳවන්න එපා.",
      "Client-side Routing මඟින් සම්පූර්ණ Page Reload එකක් නැතිව URL අනුව Views පෙන්වයි. Routes පැහැදිලිව සකසා නොදන්නා Paths හසුරුවන්න. Private Views සඳහා UI සැඟවීම පමණක් නොව Server එකෙන් තහවුරු කරන Authorization අවශ්‍යයි.",
      "දත්ත ලබාගැනීමේදී Loading, Success සහ Error States පෙන්වන්න. View එක වෙනස් වූ විට පැරණි Requests වල ප්‍රතිඵල නොසලකා හරින්න. Response Data පරීක්ෂා කර Network Request එකක් සැමවිටම සාර්ථක නොවන බව මතක තබාගන්න.",
      "අනවශ්‍ය Re-renders අඩු කිරීමට State භාවිත වන ස්ථානයට ආසන්නව තබන්න. සැබෑ Performance ගැටලුවක් හඳුනාගත් පසු පමණක් Memoization භාවිත කරන්න. Lists සඳහා Stable Keys යොදන්න.",
      "Component Tests මඟින් අභ්‍යන්තර Implementation වෙනුවට පරිශීලකයාට පෙනෙන හැසිරීම් පරීක්ෂා කළ යුතුයි. Loading, Empty, Success සහ Error අවස්ථා මෙන්ම Keyboard භාවිතයත් පරීක්ෂා කරන්න.",
      "සම්පූර්ණ React Project එකකට නැවත භාවිත කළ හැකි Components, Routing, Forms, API Integration, Error Handling සහ Tests අවශ්‍ය වේ. App එක ධාවනය කරන ආකාරය ලේඛනගත කර කුඩා තිරවල Accessibility පරීක්ෂා කරන්න."
    ]
  },
  "node-backend": {
    en: [
      "Node.js runs JavaScript outside the browser using an event-driven runtime. It is suited to I/O-heavy services, but CPU-heavy work can block the event loop. Keep runtime and package versions consistent across environments.",
      "HTTP requests contain a method, path, headers and sometimes a body. REST APIs model resources with predictable URLs and methods such as GET, POST, PATCH and DELETE. Return suitable status codes and avoid exposing internal error details.",
      "Routes connect request paths to handlers; middleware can validate, log or transform requests before they reach a handler. Order middleware deliberately and pass errors to a centralized error handler.",
      "A database layer should separate queries from route handlers. Use parameterized queries or a safe data-access library, validate inputs and define clear transaction boundaries for related changes.",
      "Authentication establishes who a user is; authorization decides what that user may do. Store passwords using a suitable password-hashing function, use secure session handling and verify permissions on the server for every protected operation.",
      "Validate request bodies, query parameters and identifiers at the server boundary. Apply rate limits where appropriate, restrict cross-origin access intentionally and keep secrets in environment configuration rather than source control.",
      "Automated tests should cover route success, invalid input, missing resources and permission failures. Deployment needs environment configuration, health checks, logs and a rollback approach.",
      "A backend project combines routes, validation, data access, authentication boundaries, tests and documentation. Start with a small API contract and verify it with sample requests before connecting a user interface."
    ],
    si: [
      "Node.js මඟින් Browser එකෙන් පිටත Event-driven Runtime එකක් භාවිතයෙන් JavaScript ධාවනය කරයි. I/O වැඩ වැඩි Services සඳහා එය සුදුසු නමුත් CPU වැඩ වැඩි කාර්යයන් Event Loop එක අවහිර කළ හැකියි. Environments අතර Runtime සහ Package Versions එකම ලෙස තබන්න.",
      "HTTP Request එකකට Method, Path, Headers සහ සමහර විට Body එකක් ඇත. REST APIs මඟින් Resources සඳහා පැහැදිලි URLs සහ GET, POST, PATCH, DELETE වැනි Methods භාවිත කරයි. සුදුසු Status Codes ලබාදී අභ්‍යන්තර Error විස්තර හෙළි නොකරන්න.",
      "Routes මඟින් Request Paths Handlers සමඟ සම්බන්ධ කරයි. Middleware මඟින් Handler එකට පෙර Validation, Logging හෝ වෙනස්කම් කළ හැකියි. Middleware අනුපිළිවෙළ සැලසුම් කර Errors මධ්‍යගතව හසුරුවන්න.",
      "Database Layer එක Route Handlers වලින් Queries වෙන් කළ යුතුයි. Parameterized Queries හෝ ආරක්ෂිත Data-access Library භාවිත කර Inputs පරීක්ෂා කරන්න. එකිනෙකට සම්බන්ධ වෙනස්කම් සඳහා Transactions යොදන්න.",
      "Authentication මඟින් පරිශීලකයා කවුදැයි තහවුරු කරන අතර Authorization මඟින් ඔහුට කළ හැක්කේ කුමක්දැයි තීරණය කරයි. Passwords සුදුසු Hashing ක්‍රමයකින් ගබඩා කර Protected Operations සඳහා Server-side Permissions පරීක්ෂා කරන්න.",
      "Request Bodies, Query Parameters සහ Identifiers Server සීමාවේදී Validate කරන්න. අවශ්‍ය තැන්වල Rate Limits යොදා Cross-origin Access සීමා පැහැදිලිව සකසන්න. Secrets Source Code වෙනුවට Environment Configuration තුළ තබන්න.",
      "Automated Tests මඟින් සාර්ථක Requests, වැරදි Inputs, නොමැති Resources සහ Permission Failures පරීක්ෂා කරන්න. Deployment සඳහා Environment Configuration, Health Checks, Logs සහ Rollback ක්‍රමයක් අවශ්‍ය වේ.",
      "Backend Project එකකට Routes, Validation, Data Access, Authentication සීමා, Tests සහ Documentation අවශ්‍ය වේ. කුඩා API Contract එකකින් ආරම්භ කර UI එක සම්බන්ධ කිරීමට පෙර Sample Requests පරීක්ෂා කරන්න."
    ]
  },
  "full-stack": {
    en: [
      "A full-stack application has a browser-facing frontend, a server-side backend and persistent data storage. Define the responsibility of each layer and the contract used for communication before implementation.",
      "Organize a React application around features and reusable components. Keep view state separate from server data, handle navigation deliberately and make forms accessible and resilient to invalid input.",
      "Design API endpoints around resources and document request and response shapes. The server must validate all incoming data and return consistent status codes; frontend validation improves usability but is not a security boundary.",
      "Relational database design uses tables, keys and constraints to protect data consistency. Model relationships explicitly, add indexes for measured query needs and use migrations to track schema changes.",
      "Authentication identifies a signed-in user; authorization checks access to each resource and action. Enforce ownership and roles on the server, protect sessions and avoid storing sensitive tokens in unsafe browser storage.",
      "Test components, API routes and database behavior at appropriate levels. Include integration tests for important user journeys and verify both expected success and failure responses.",
      "Deployment includes building the frontend, configuring the backend, applying database migrations and setting environment secrets. Monitor errors and availability, back up data and prepare a tested rollback procedure.",
      "A capstone app should solve one clearly defined problem from user interface to database. Deliver a working vertical slice, document architecture and setup, test key journeys and list remaining limitations honestly."
    ],
    si: [
      "Full-stack යෙදුමක Browser එකේ ක්‍රියා කරන Frontend, Server-side Backend සහ දත්ත ගබඩා කරන Database ඇත. Code ලිවීමට පෙර එක් එක් Layer එකේ වගකීම සහ ඒවා සන්නිවේදනය කරන Contract එක තීරණය කරන්න.",
      "React Application එක Features සහ නැවත භාවිත කළ හැකි Components අනුව සංවිධානය කරන්න. View State සහ Server Data වෙන් කර Navigation සැලසුම් කර වැරදි Inputs හසුරුවන Accessible Forms සාදන්න.",
      "API Endpoints Resources අනුව සැලසුම් කර Request සහ Response ආකෘති ලේඛනගත කරන්න. ලැබෙන සියලු දත්ත Server එකෙන් Validate කළ යුතුයි. Frontend Validation භාවිතයට පහසුකමක් මිස ආරක්ෂක සීමාවක් නොවේ.",
      "Relational Database Design මඟින් Tables, Keys සහ Constraints භාවිතයෙන් දත්ත නිවැරදිභාවය රැකගනී. Relationships පැහැදිලිව සකසා අවශ්‍ය Indexes යොදා Schema වෙනස්කම් Migrations මඟින් පාලනය කරන්න.",
      "Authentication මඟින් පරිශීලකයා හඳුනාගන්නා අතර Authorization මඟින් එක් එක් Resource සහ ක්‍රියාවට ප්‍රවේශය තීරණය කරයි. Ownership සහ Roles Server එකෙන් පරීක්ෂා කර Sessions ආරක්ෂා කරන්න.",
      "Components, API Routes සහ Database හැසිරීම් සුදුසු මට්ටම්වල පරීක්ෂා කරන්න. වැදගත් User Journeys සඳහා Integration Tests එක් කර සාර්ථක සහ අසාර්ථක ප්‍රතිචාර දෙකම තහවුරු කරන්න.",
      "Deployment සඳහා Frontend Build කිරීම, Backend Configuration, Database Migrations සහ Environment Secrets අවශ්‍ය වේ. Errors සහ Availability නිරීක්ෂණය කර Data Backups සහ පරීක්ෂා කළ Rollback ක්‍රමයක් සකසන්න.",
      "Capstone App එකක් User Interface සිට Database දක්වා පැහැදිලි ගැටලුවක් විසඳිය යුතුයි. ක්‍රියාකරන සම්පූර්ණ කුඩා කොටසක් ලබාදී Architecture සහ Setup ලේඛනගත කර ප්‍රධාන User Journeys පරීක්ෂා කරන්න."
    ]
  },
  "ai-app-development": {
    en: [
      "AI models learn statistical patterns from data and produce outputs from inputs. Understand the model's intended task, limitations and evaluation context; a fluent answer is not proof that it is correct.",
      "A prompt defines the task, context, constraints and desired output. Give only the information needed, specify a useful format and test prompts against varied examples rather than relying on one successful result.",
      "Model APIs are external services called through authenticated requests. Handle latency, quotas, timeouts and provider errors, and validate returned data before using it in application logic.",
      "API credentials must stay on a protected server. Store keys in environment secrets, restrict their permissions, rotate exposed keys and never embed them in frontend bundles, public repositories or client-side examples.",
      "Structured outputs can make model responses easier to process, but they still require schema validation. Treat generated text as untrusted input and use allow-listed actions rather than executing arbitrary model output.",
      "Evaluate AI features with representative test cases and clear success criteria. Track accuracy, consistency, latency and cost, and include human review for decisions with meaningful consequences.",
      "Minimize personal data sent to a model, explain data use and retention, and provide safe fallbacks. Consider bias, hallucinations, prompt injection and misuse; do not let model output bypass application permissions.",
      "An AI application project should solve a bounded task with clear user consent, server-side API handling, validation, evaluation and an ordinary non-AI fallback. Document limitations and avoid presenting generated output as guaranteed fact."
    ],
    si: [
      "AI Models දත්තවල සංඛ්‍යානමය රටා ඉගෙනගෙන Inputs අනුව Outputs ලබාදෙයි. Model එකේ අරමුණ, සීමාවන් සහ ඇගයීමේ පසුබිම තේරුම් ගන්න. හොඳින් ලියූ පිළිතුරක් නිවැරදි බවට සාක්ෂියක් නොවේ.",
      "Prompt එකක Task, Context, සීමා සහ අවශ්‍ය Output එක පැහැදිලි කළ යුතුයි. අවශ්‍ය තොරතුරු පමණක් ලබාදී ප්‍රයෝජනවත් Format එකක් සඳහන් කරන්න. එක් සාර්ථක උදාහරණයකට පමණක් විශ්වාස නොකර විවිධ Inputs පරීක්ෂා කරන්න.",
      "Model APIs යනු Authenticated Requests මඟින් කැඳවන බාහිර Services වේ. ප්‍රමාදය, Quotas, Timeouts සහ Provider Errors හසුරුවා ලැබෙන දත්ත Application Logic එකට භාවිත කිරීමට පෙර Validate කරන්න.",
      "API Credentials ආරක්ෂිත Server එකක පමණක් තබන්න. Keys Environment Secrets තුළ ගබඩා කර Permissions සීමා කරන්න. Frontend Bundles, Public Repositories හෝ Client-side Examples තුළ ඒවා ඇතුළත් නොකරන්න.",
      "Structured Outputs මඟින් Model Responses සැකසීම පහසු වුවත් Schema Validation තවමත් අවශ්‍ය වේ. Generated Text Untrusted Input ලෙස සලකා අත්තනෝමතික Output ධාවනය කිරීම වෙනුවට Allow-listed Actions භාවිත කරන්න.",
      "AI Features නියෝජනය කරන Test Cases සහ පැහැදිලි Success Criteria මඟින් ඇගයීමට ලක් කරන්න. Accuracy, Consistency, Latency සහ Cost නිරීක්ෂණය කර වැදගත් තීරණ සඳහා Human Review එක් කරන්න.",
      "Model එකකට යවන පෞද්ගලික දත්ත අවම කර Data භාවිතය පැහැදිලි කරන්න. Bias, Hallucinations, Prompt Injection සහ වැරදි භාවිතය සලකා බලන්න. Model Output මඟින් Application Permissions මඟහැරීමට ඉඩ නොදෙන්න.",
      "AI App Project එකක් පැහැදිලි සීමාවක් ඇති කාර්යයක් විසඳිය යුතු අතර User Consent, Server-side API Handling, Validation, Evaluation සහ සාමාන්‍ය Fallback එකක් තිබිය යුතුයි. සීමාවන් ලේඛනගත කර Generated Output සහතික කළ සත්‍යයක් ලෙස නොපෙන්වන්න."
    ]
  },
  "app-development": {
    en: [
      "Choose a mobile development path based on target platforms, team skills and product needs. Native and cross-platform approaches have different tooling and trade-offs; select one deliberately and keep the development environment reproducible.",
      "A mobile UI should make the main task easy to discover and operate on small screens. Use a consistent navigation model, clear feedback and platform conventions while supporting different screen sizes and orientations.",
      "State represents the current condition of the app, while persistent data survives restarts. Keep transient UI state separate from stored records and define how loading, empty and error states appear.",
      "Use HTTPS APIs for remote data and validate responses before displaying them. Store only necessary information locally, protect sensitive values with platform-supported secure storage and handle offline or interrupted connections gracefully.",
      "Request device permissions only when a feature needs them and explain why. Handle denial and unavailable hardware without breaking the rest of the app; collect the minimum data required for the feature.",
      "Test on different screen sizes and supported operating-system versions. Check touch targets, text scaling, screen-reader labels, network failures and battery or performance impact.",
      "Release preparation includes app identity, versioning, signing, privacy disclosures, store assets and review requirements. Keep signing credentials private and use a staged test release before a public launch.",
      "A mobile project should deliver a focused workflow end to end: navigation, state, storage or API use, validation and tests. Document supported devices, setup steps and known limitations."
    ],
    si: [
      "Target Platforms, කණ්ඩායමේ දක්ෂතා සහ Product අවශ්‍යතා අනුව Mobile Development මාර්ගය තෝරන්න. Native සහ Cross-platform ක්‍රමවල මෙවලම් හා වාසි අවාසි වෙනස් වේ. එකක් හේතු සහිතව තෝරා Development Environment එක නැවත සකස් කළ හැකි ලෙස තබන්න.",
      "Mobile UI එකක ප්‍රධාන කාර්යය කුඩා තිරයකින් පහසුවෙන් සොයා භාවිත කළ හැකි විය යුතුයි. පැහැදිලි Navigation, Feedback සහ Platform Conventions භාවිත කර විවිධ Screen Sizes සහ Orientations සඳහා සහාය දෙන්න.",
      "State මඟින් App එකේ වත්මන් තත්ත්වය නිරූපණය කරන අතර Persistent Data Restart පසුත් පවතී. තාවකාලික UI State සහ ගබඩා කරන Records වෙන් කර Loading, Empty සහ Error States සැලසුම් කරන්න.",
      "Remote Data සඳහා HTTPS APIs භාවිත කර පෙන්වීමට පෙර Responses Validate කරන්න. අවශ්‍ය දත්ත පමණක් Local ලෙස තබා Sensitive Values Platform Secure Storage තුළ ගබඩා කරන්න. Offline සහ Interrupted Connections හසුරුවන්න.",
      "Feature එකකට අවශ්‍ය වූ විට පමණක් Device Permissions ඉල්ලන්න. එය අවශ්‍ය වන්නේ ඇයිදැයි පැහැදිලි කරන්න. Permission ප්‍රතික්ෂේප කළ විට හෝ Hardware නොමැති විට App එකේ අනෙක් කොටස් ක්‍රියා කළ යුතුයි.",
      "විවිධ Screen Sizes සහ OS Versions මත පරීක්ෂා කරන්න. Touch Targets, Text Scaling, Screen-reader Labels, Network Failures සහ Battery/Performance බලපෑම සලකා බලන්න.",
      "Release සූදානමට App Identity, Versioning, Signing, Privacy Disclosures, Store Assets සහ Review Requirements ඇතුළත් වේ. Signing Credentials රහසිගතව තබා Public Launch එකකට පෙර Staged Test Release එකක් කරන්න.",
      "Mobile Project එකක Navigation, State, Storage හෝ API භාවිතය, Validation සහ Tests ඇතුළත් පැහැදිලි Workflow එකක් සම්පූර්ණ කළ යුතුයි. සහාය දක්වන Devices, Setup සහ සීමාවන් ලේඛනගත කරන්න."
    ]
  },
  "game-development": {
    en: [
      "Game design begins with a player goal, rules, feedback and a repeatable challenge. Define the core loop and prototype the smallest playable version before adding content or visual polish.",
      "Scenes organize levels and interface screens; assets include sprites, audio, fonts and animations. Use consistent naming and keep reusable assets organized so changes do not break unrelated scenes.",
      "Read player input through the engine's input system and separate input decisions from movement logic. Use frame-rate-independent movement where appropriate and make controls responsive and accessible.",
      "Physics systems simulate motion and detect collisions. Choose collision shapes that match gameplay needs, use layers or masks to control interactions and test edge cases such as corners and fast movement.",
      "UI communicates score, status and choices; audio provides feedback and atmosphere. Keep sound levels comfortable, offer mute controls and ensure important information is not communicated through sound or color alone.",
      "Game state includes progress, settings and player data. Save only the information needed, version save formats where they may change and handle missing or corrupted save data gracefully.",
      "Profile performance on target devices before optimizing. Reduce unnecessary work, manage asset sizes and test scene transitions, input latency and memory use on lower-powered hardware.",
      "A playable project should have a clear objective, start and end states, understandable controls, feedback and a tested build. Document the engine version, controls, assets and known issues."
    ],
    si: [
      "Game Design එක Player Goal, Rules, Feedback සහ නැවත ක්‍රීඩා කළ හැකි Challenge එකකින් ආරම්භ වේ. ප්‍රධාන Game Loop එක නිර්වචනය කර Graphics හෝ වැඩි Content එක් කිරීමට පෙර කුඩා Playable Prototype එකක් සාදන්න.",
      "Scenes මඟින් Levels සහ Interface Screens සංවිධානය කරයි. Assets අතර Sprites, Audio, Fonts සහ Animations ඇත. එකම Naming රටාවක් භාවිත කර නැවත භාවිත කළ හැකි Assets පිළිවෙළට තබන්න.",
      "Engine Input System එකෙන් Player Input ලබාගෙන Input තීරණ Movement Logic එකෙන් වෙන් කරන්න. අවශ්‍ය විට Frame-rate-independent Movement භාවිත කර Controls ප්‍රතිචාරශීලී හා ප්‍රවේශ විය හැකි ලෙස සකසන්න.",
      "Physics Systems මඟින් චලනය අනුකරණය කර Collisions හඳුනාගනී. Gameplay අවශ්‍යතාවට ගැළපෙන Collision Shapes තෝරා Layers හෝ Masks මඟින් Interactions පාලනය කරන්න. Corners සහ වේගවත් චලනය වැනි අවස්ථා පරීක්ෂා කරන්න.",
      "UI මඟින් Score, Status සහ Choices පෙන්වන අතර Audio Feedback සහ Atmosphere ලබාදෙයි. Sound Levels පහසු ලෙස තබා Mute Controls ලබාදී වැදගත් තොරතුරු Sound හෝ Color එකකින් පමණක් නොපෙන්වන්න.",
      "Game State එකට Progress, Settings සහ Player Data ඇතුළත් වේ. අවශ්‍ය දත්ත පමණක් Save කර Format වෙනස් විය හැකි විට Versioning භාවිත කරන්න. නොමැති හෝ හානි වූ Save Data හසුරුවන්න.",
      "Optimization කිරීමට පෙර Target Devices මත Performance මැන බලන්න. අනවශ්‍ය වැඩ අඩු කර Asset Sizes පාලනය කරන්න. අඩු බලයක් ඇති Hardware මත Scene Transitions, Input Latency සහ Memory Use පරීක්ෂා කරන්න.",
      "Playable Project එකකට පැහැදිලි අරමුණක්, Start සහ End States, තේරුම්ගත හැකි Controls, Feedback සහ පරීක්ෂා කළ Build එකක් තිබිය යුතුයි. Engine Version, Controls, Assets සහ දන්නා ගැටලු ලේඛනගත කරන්න."
    ]
  },
  "cybersecurity": {
    en: [
      "Cybersecurity protects systems, networks and information. Confidentiality, integrity and availability form the CIA triad. Begin with assets, owners and business needs, and work only within systems and accounts you are authorized to protect.",
      "A threat is a potential cause of harm; a vulnerability is a weakness; risk combines likelihood and impact. Maintain an asset inventory, prioritize realistic risks and select controls that reduce them proportionately.",
      "Identity management establishes accounts and authentication; access control determines what each identity may do. Use unique accounts, multi-factor authentication where available, least privilege and timely removal of unused access.",
      "Network and web security use layered controls such as encryption in transit, secure configuration, segmentation and careful input handling. Learn concepts in a lab or authorized environment and avoid testing systems without permission.",
      "Secure development includes threat modelling, input validation, output encoding, dependency updates and secret management. Use parameterized database access and review changes before release.",
      "Incident response follows preparation, detection, containment, recovery and lessons learned. Preserve relevant records, notify the responsible people and follow the organization's approved process rather than improvising.",
      "Privacy requires collecting only necessary information, explaining its use, limiting access and following retention rules. Ethical security work requires consent, clear scope and responsible reporting of weaknesses.",
      "A defensive project can assess a sample application using an asset list, risk register, access review, update plan, backup check and incident contact procedure. Record findings and prioritize practical improvements."
    ],
    si: [
      "Cybersecurity මඟින් Systems, Networks සහ Information ආරක්ෂා කරයි. Confidentiality, Integrity සහ Availability යන CIA Triad මූලික වේ. ආරක්ෂා කළ යුතු Assets, Owners සහ අවශ්‍යතා හඳුනාගෙන ඔබට අවසර ඇති Systems තුළ පමණක් වැඩ කරන්න.",
      "Threat එකක් යනු හානියක් ඇති කළ හැකි හේතුවකි. Vulnerability එකක් යනු දුර්වලතාවකි. Risk එක Likelihood සහ Impact එකට සලකා බලයි. Asset Inventory එකක් පවත්වාගෙන සැබෑ අවදානම් ප්‍රමුඛ කර සුදුසු Controls තෝරන්න.",
      "Identity Management මඟින් Accounts සහ Authentication පාලනය කරයි. Access Control මඟින් එක් Identity එකකට කළ හැකි දේ තීරණය කරයි. වෙන වෙනම Accounts, හැකි විට Multi-factor Authentication සහ Least Privilege භාවිත කරන්න.",
      "Network සහ Web Security සඳහා Encryption in Transit, Secure Configuration, Segmentation සහ Input Handling වැනි ස්ථර කිහිපයක් යොදාගනී. සංකල්ප Lab හෝ අවසර ඇති පරිසරයක ඉගෙනගෙන අවසර නොමැති Systems පරීක්ෂා නොකරන්න.",
      "Secure Development සඳහා Threat Modelling, Input Validation, Output Encoding, Dependency Updates සහ Secret Management අවශ්‍ය වේ. Parameterized Database Access භාවිත කර Release කිරීමට පෙර වෙනස්කම් පරීක්ෂා කරන්න.",
      "Incident Response සඳහා Preparation, Detection, Containment, Recovery සහ Lessons Learned අදියර ඇත. අදාළ Records සුරකින්න, වගකිවයුතු අයට දන්වා අනුමත ක්‍රියාවලිය අනුගමනය කරන්න.",
      "Privacy සඳහා අවශ්‍ය දත්ත පමණක් එකතු කිරීම, භාවිතය පැහැදිලි කිරීම, ප්‍රවේශය සීමා කිරීම සහ Retention Rules අනුගමනය කිරීම අවශ්‍ය වේ. Ethical Security වැඩ සඳහා Consent, පැහැදිලි Scope සහ වගකීම් සහගත Reporting අවශ්‍යයි.",
      "Defensive Project එකකදී Sample Application එකක් Asset List, Risk Register, Access Review, Update Plan, Backup Check සහ Incident Contact Procedure මඟින් ඇගයිය හැකියි. සොයාගත් කරුණු සටහන් කර ප්‍රායෝගික වැඩිදියුණු කිරීම් ප්‍රමුඛ කරන්න."
    ]
  }
};

function buildCurriculumLessons(courseSlug: string): Lesson[] {
  const course = courses.find((item) => item.slug === courseSlug);
  if (!course || course.access !== "premium") return [];

  return course.curriculum.en.map((topic, index) => {
    const topicSi = course.curriculum.si[index] ?? topic;
    const isSecurity = course.category === "security";
    const isData = course.category === "data";
    const isWeb = course.category === "web";
    const isProgramming = course.category === "programming" || course.category === "frontend" || course.category === "backend" || course.category === "fullstack";
    const isAi = course.category === "ai";
    const javascriptExamples = [
      "const learnerName = \"Nimal\";\nlet completedLessons = 2;\ncompletedLessons += 1;\nconsole.log(typeof learnerName, completedLessons);",
      "const price = 1200;\nconst quantity = 2;\nconst total = price * quantity;\nconst hasDiscount = total >= 2000 && quantity > 1;\nconsole.log(total, hasDiscount);",
      "const marks = 72;\nif (marks >= 50) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Try again\");\n}\nfor (let count = 1; count <= 3; count++) console.log(count);",
      "function calculateTotal(price, quantity) {\n  return price * quantity;\n}\nconsole.log(calculateTotal(1200, 3));",
      "const learners = [{ name: \"Nimal\", score: 72 }, { name: \"Kamal\", score: 85 }];\nconst names = learners.map((learner) => learner.name);\nconsole.log(names);",
      "const button = document.querySelector(\"#greet\");\nconst message = document.querySelector(\"#message\");\nif (button && message) {\n  button.addEventListener(\"click\", () => {\n    message.textContent = \"Welcome!\";\n  });\n}",
      "async function loadLearners() {\n  try {\n    const response = await fetch(\"/api/learners\");\n    if (!response.ok) throw new Error(\"Request failed\");\n    const learners = await response.json();\n    console.log(learners);\n  } catch (error) { console.error(error); }\n}",
      "const learners = [\"Nimal\", \"Kamal\", \"Saman\"];\nfunction searchLearners(query) {\n  const normalizedQuery = query.trim().toLowerCase();\n  if (!normalizedQuery) return [];\n  return learners.filter((name) => name.toLowerCase().includes(normalizedQuery));\n}\nconsole.log(searchLearners(\"ka\"));"
    ];
    if (index === 0 && ["node-backend", "full-stack", "ai-app-development"].includes(courseSlug)) {
      console.log("[practice-source-debug]", JSON.stringify({
        courseSlug,
        courseKnowledgeType: typeof courseKnowledgeChecks[courseSlug]?.[index],
        courseKnowledgePreview: typeof courseKnowledgeChecks[courseSlug]?.[index] === "string" ? String(courseKnowledgeChecks[courseSlug][index]).slice(0, 80) : null,
        expandedKnowledgeType: typeof expandedCourseKnowledgeChecks[courseSlug]?.[index],
        expandedKnowledgeKeys: expandedCourseKnowledgeChecks[courseSlug]?.[index] ? Object.keys(expandedCourseKnowledgeChecks[courseSlug][index]) : null,
        expandedNoteType: typeof expandedCourseNotes[courseSlug]?.en?.[index],
        exampleType: typeof authoredCourseExamples[courseSlug]?.[index]
      }));
    }
    const expandedNote = expandedCourseNotes[courseSlug];
    const courseDetail = courseSlug === "javascript-basics"
      ? javascriptLessonDetails[index]
      : authoredCourseDetails[courseSlug]?.[index] ?? (expandedNote
        ? { en: [expandedNote.en[index] ?? `Review the key ideas in ${topic}.`], si: [expandedNote.si[index] ?? `${topicSi} හි මූලික අදහස් නැවත සලකා බලන්න.`] }
        : null);
    const example = courseSlug === "javascript-basics"
      ? javascriptExamples[index]
      : authoredCourseExamples[courseSlug]?.[index] ?? (isData
        ? "SELECT name, created_at\nFROM learners\nWHERE active = TRUE\nORDER BY name;"
        : isWeb
          ? "/* Keep structure, presentation and behavior understandable */\n.card {\n  padding: 1rem;\n  border-radius: 0.75rem;\n}"
          : isProgramming
            ? "function describeTopic(value) {\n  if (value == null) return \"No value supplied\";\n  return String(value);\n}\n\nconsole.log(describeTopic(\"learning\"));"
            : isAi
              ? "const request = {\n  task: \"summarize_public_text\",\n  input: \"A short sample paragraph\"\n};\n\n// Send requests from a protected server route.\n// Keep API credentials on the server."
              : isSecurity
                ? "const securityReview = {\n  assets: [\"accounts\", \"learning data\"],\n  controls: [\"least privilege\", \"updates\", \"backups\"],\n  reviewed: true\n};"
                : "1. Define the goal\n2. Break it into smaller steps\n3. Test one step at a time\n4. Review the result");
    const exampleTitle = isSecurity
      ? { en: "Defensive example", si: "ආරක්ෂක උදාහරණය" }
      : isData
        ? { en: "Query example", si: "Query උදාහරණය" }
        : { en: "Worked example", si: "උදාහරණයක්" };
    return {
      id: `lesson-${index + 1}`,
      title: { en: topic, si: topicSi },
      duration: "12 min",
      blocks: [
        {
          heading: { en: `Understand ${topic}`, si: `${topicSi} තේරුම් ගනිමු` },
          paragraphs: {
            en: courseDetail?.en ?? [
              `${topic} is one part of the ${course.title.en} learning path. Start by identifying the problem this topic helps solve, the key terms involved and how it connects to the lessons before and after it.`,
              `A reliable workflow is to define the goal, follow the relevant standard or documentation, make one small change at a time and check the result. Keep notes about assumptions, errors and decisions so the work can be reviewed and improved.`
            ],
            si: courseDetail?.si ?? [
              `${topicSi} යනු ${course.title.si} ඉගෙනුම් මාර්ගයේ එක් කොටසකි. මෙම මාතෘකාව විසඳීමට උපකාරී වන ගැටලුව, අදාළ මූලික වචන සහ පෙර හා පසු පාඩම් සමඟ ඇති සම්බන්ධය හඳුනාගන්න.`,
              `විශ්වාසදායක ක්‍රමයක් වන්නේ ඉලක්කය පැහැදිලි කරගැනීම, අදාළ ප්‍රමිතීන් හෝ නිල ලේඛන අනුගමනය කිරීම, වරකට කුඩා වෙනසක් කිරීම සහ ප්‍රතිඵලය පරීක්ෂා කිරීමයි. ඔබ ගත් තීරණ සහ දෝෂ සටහන් කර තබන්න.`
            ]
          }
        },
        {
          heading: exampleTitle,
          paragraphs: {
            en: [
              isSecurity
                ? "This example is limited to defensive planning and responsible protection of systems you are authorized to manage."
                : isAi
                  ? "This example uses placeholder public text. Never place private user data or secret API credentials in browser code."
                  : "Read the example from top to bottom. Identify the input, the operation being performed and the result you expect before adapting it to a small practice task.",
            ],
            si: [
              isSecurity
                ? "මෙම උදාහරණය ඔබට අවසර ඇති පද්ධති ආරක්ෂා කිරීම සහ ආරක්ෂක සැලසුම් කිරීම සඳහා පමණක් සීමා වේ."
                : isAi
                  ? "මෙම උදාහරණය Placeholder Public Text භාවිත කරයි. පෞද්ගලික දත්ත හෝ රහස් API Credentials Browser Code තුළ තබන්න එපා."
                  : "උදාහරණය ඉහළ සිට පහළට කියවන්න. කුඩා පුහුණු කාර්යයකට වෙනස් කිරීමට පෙර Input, සිදුකරන ක්‍රියාව සහ අපේක්ෂිත ප්‍රතිඵලය හඳුනාගන්න."
            ]
          },
          code: example
        },
        {
          heading: { en: "Practice and review", si: "පුහුණුව සහ නැවත සලකා බැලීම" },
          paragraphs: {
            en: [
              `Write a short explanation of ${topic} in your own words. Create a small example related to the course, test it using a safe local or practice environment and record what you learned.`,
              "Before moving on, check that you can explain the purpose of the topic, recognize its main parts and describe one common mistake to avoid."
            ],
            si: [
              `${topicSi} ගැන ඔබේම වචනවලින් කෙටි පැහැදිලි කිරීමක් ලියන්න. පාඨමාලාවට අදාළ කුඩා උදාහරණයක් සාදා ආරක්ෂිත පුහුණු පරිසරයක පරීක්ෂා කර ඉගෙනගත් දේ සටහන් කරන්න.`,
              "ඊළඟ පාඩමට යාමට පෙර මෙම මාතෘකාවේ අරමුණ, ප්‍රධාන කොටස් සහ වළක්වාගත යුතු පොදු වැරැද්දක් පැහැදිලි කළ හැකිදැයි බලන්න."
            ]
          }
        }
      ],
      practice: courseKnowledgeChecks[courseSlug]?.[index] ?? expandedCourseKnowledgeChecks[courseSlug]?.[index] ?? {
        question: { en: `What is the best way to consolidate your understanding of ${topic}?`, si: `${topicSi} පිළිබඳ අවබෝධය තහවුරු කරගැනීමට වඩාත් සුදුසු ක්‍රමය කුමක්ද?` },
        options: {
          en: ["Explain the idea, build a small example and test it", "Skip practice and assume it works", "Copy an example without checking it"],
          si: ["සංකල්පය පැහැදිලි කර කුඩා උදාහරණයක් සාදා පරීක්ෂා කිරීම", "පුහුණුව මඟහැර එය ක්‍රියා කරන බව සිතීම", "උදාහරණයක් පරීක්ෂා නොකර පිටපත් කිරීම"]
        },
        answerIndex: 0,
        explanation: { en: "Explaining, practising and testing helps reveal gaps in understanding and makes learning more reliable.", si: "පැහැදිලි කිරීම, පුහුණුව සහ පරීක්ෂා කිරීම මඟින් අවබෝධයේ අඩුපාඩු හඳුනාගෙන විශ්වාසදායකව ඉගෙනීමට උපකාරී වේ." }
      },
      nextStep: index < course.curriculum.en.length - 1
        ? { en: `Continue to the next topic: ${course.curriculum.en[index + 1]}.`, si: `ඊළඟ මාතෘකාව වන ${course.curriculum.si[index + 1] ?? course.curriculum.en[index + 1]} වෙත යන්න.` }
        : { en: `You have reached the end of the ${course.title.en} curriculum. Review your notes, then complete the final course assessment.`, si: `${course.title.si} පාඨමාලාවේ අවසානයට පැමිණ ඇත. සටහන් නැවත බලා අවසන් පාඨමාලා ඇගයීම සම්පූර්ණ කරන්න.` }
    };
  });
}

function balancePracticeAnswerPositions(lessons: Lesson[]): Lesson[] {
  let practiceIndex = 0;

  return lessons.map((lesson) => {
    const practice = lesson.practice;
    if (!practice) return lesson;

    if (
      !practice.options ||
      !Array.isArray(practice.options.en) ||
      !Array.isArray(practice.options.si) ||
      !practice.question?.en ||
      !practice.question?.si ||
      !practice.explanation?.en ||
      !practice.explanation?.si
    ) {
      return lesson;
    }

    const optionCount = practice.options.en.length;
    if (
      optionCount < 2 ||
      practice.options.si.length !== optionCount ||
      !Number.isInteger(practice.answerIndex) ||
      practice.answerIndex < 0 ||
      practice.answerIndex >= optionCount
    ) {
      return lesson;
    }

    // Rotate the correct answer through the available positions in lesson order.
    // Shuffle only the incorrect options with a stable question-based seed.
    const targetAnswerIndex = practiceIndex % optionCount;
    practiceIndex += 1;

    let seed = 0;
    for (let index = 0; index < practice.question.en.length; index += 1) {
      seed = (seed * 31 + practice.question.en.charCodeAt(index)) >>> 0;
    }

    const incorrectOrder = Array.from(
      { length: optionCount },
      (_, index) => index
    ).filter((index) => index !== practice.answerIndex);

    for (let index = incorrectOrder.length - 1; index > 0; index -= 1) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const swapIndex = seed % (index + 1);
      [incorrectOrder[index], incorrectOrder[swapIndex]] = [
        incorrectOrder[swapIndex],
        incorrectOrder[index]
      ];
    }

    const order: number[] = [];
    let incorrectIndex = 0;
    for (let index = 0; index < optionCount; index += 1) {
      order.push(
        index === targetAnswerIndex
          ? practice.answerIndex
          : incorrectOrder[incorrectIndex++]
      );
    }

    return {
      ...lesson,
      practice: {
        ...practice,
        options: {
          en: order.map((optionIndex) => practice.options.en[optionIndex]),
          si: order.map((optionIndex) => practice.options.si[optionIndex])
        },
        answerIndex: targetAnswerIndex
      }
    };
  });
}
export function getCourseLessons(courseSlug: string): Lesson[] {
  if (courseSlug === "html") return balancePracticeAnswerPositions(htmlLessons);
  if (courseSlug === "css") return balancePracticeAnswerPositions(cssLessons);
  if (courseSlug === "computer-coding-fundamentals") return balancePracticeAnswerPositions(fundamentalsLessons);
  return balancePracticeAnswerPositions(buildCurriculumLessons(courseSlug));
}

export function lessonText<T extends { en: string; si: string }>(value: T, language: Language) {
  return value[language];
}
