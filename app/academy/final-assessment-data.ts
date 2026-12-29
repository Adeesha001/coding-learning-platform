export type FinalAssessmentTask = {
  title: { en: string; si: string };
  brief: { en: string; si: string };
  deliverable: { en: string; si: string };
  criteria: { en: string[]; si: string[] };
};

export const finalAssessmentTasks: Record<string, FinalAssessmentTask> = {
  "computer-coding-fundamentals": {
    title: { en: "Plan a simple student record system", si: "සරල ශිෂ්‍ය වාර්තා පද්ධතියක් සැලසුම් කරන්න" },
    brief: { en: "Design a small system that records a student's name and three subject marks, calculates the total and average, and decides whether the student has passed. State the pass threshold you choose and apply it consistently.", si: "ශිෂ්‍යයෙකුගේ නම සහ විෂය ලකුණු තුනක් සටහන් කර මුළු ලකුණු හා සාමාන්‍යය ගණනය කර සමත්ද යන්න තීරණය කරන කුඩා පද්ධතියක් සැලසුම් කරන්න. සමත් වීම සඳහා ඔබ තෝරාගන්නා අවම ලකුණු සීමාව සඳහන් කර එය එකසේ භාවිත කරන්න." },
    deliverable: { en: "Submit an algorithm or flowchart, identify the inputs, processing and outputs, and show one sample result.", si: "Algorithm එකක් හෝ Flowchart එකක් ඉදිරිපත් කර Input, Processing, Output හඳුනාගෙන එක් ආදර්ශ ප්‍රතිඵලයක් පෙන්වන්න." },
    criteria: { en: ["Inputs and outputs are clearly identified", "Steps are in a logical order", "The total and average are calculated correctly", "The pass condition is explained", "A sample test is included"], si: ["Input සහ Output පැහැදිලිව හඳුනාගෙන ඇත", "පියවර තාර්කික අනුපිළිවෙළකට ඇත", "මුළු ලකුණු හා සාමාන්‍යය නිවැරදිව ගණනය කරයි", "සමත් වීමේ කොන්දේසිය පැහැදිලි කරයි", "ආදර්ශ පරීක්ෂණයක් ඇතුළත්ය"] }
  },
  html: {
    title: { en: "Build a semantic profile page", si: "Semantic Profile වෙබ් පිටුවක් සාදන්න" },
    brief: { en: "Create a one-page profile for an imaginary club or community group using meaningful HTML structure.", si: "අර්ථවත් HTML ව්‍යුහයක් භාවිත කර මනඃකල්පිත සමාජයක හෝ කණ්ඩායමක එක් පිටුවක Profile එකක් සාදන්න." },
    deliverable: { en: "Provide the HTML file with a page title, header, navigation, main content, sections, a list, a useful link and a footer.", si: "Page Title, Header, Navigation, Main Content, Sections, List එකක්, ප්‍රයෝජනවත් Link එකක් සහ Footer එකක් සහිත HTML ගොනුව ඉදිරිපත් කරන්න." },
    criteria: { en: ["Uses semantic page landmarks", "Has a logical heading hierarchy", "Links have meaningful text", "Images, if used, have suitable alt text", "HTML structure is valid and readable"], si: ["Semantic Page Landmarks භාවිත කරයි", "Heading අනුපිළිවෙළ තාර්කිකය", "Links සඳහා අර්ථවත් Text ඇත", "Images භාවිත කරන්නේ නම් සුදුසු Alt Text ඇත", "HTML ව්‍යුහය නිවැරදි හා කියවීමට පහසුය"] }
  },
  css: {
    title: { en: "Design a responsive information card", si: "Responsive Information Card එකක් සැලසුම් කරන්න" },
    brief: { en: "Style a profile or event card that remains readable on a narrow phone screen and a wide desktop screen.", si: "කුඩා Phone Screen එකකත් විශාල Desktop Screen එකකත් කියවීමට පහසු Profile හෝ Event Card එකක් Style කරන්න." },
    deliverable: { en: "Submit the HTML and CSS, including spacing, typography, borders, hover or focus states and one responsive media query.", si: "Spacing, Typography, Borders, Hover හෝ Focus States සහ Responsive Media Query එකක් සහිත HTML හා CSS ඉදිරිපත් කරන්න." },
    criteria: { en: ["Uses reusable class selectors", "Text and contrast remain readable", "Spacing and alignment are consistent", "Keyboard focus is visible", "Layout adapts at a smaller viewport"], si: ["නැවත භාවිත කළ හැකි Class Selectors භාවිත කරයි", "Text සහ Contrast පැහැදිලිය", "Spacing හා Alignment එකසේ පවතී", "Keyboard Focus පෙනේ", "කුඩා Screen එකකට Layout එක හැඩගැසේ"] }
  },
  "javascript-basics": {
    title: { en: "Create a marks calculator", si: "ලකුණු ගණකයක් සාදන්න" },
    brief: { en: "Write a JavaScript program that accepts three marks, validates the values, calculates the average and returns a grade using clear conditions.", si: "ලකුණු තුනක් ලබාගෙන අගයන් පරීක්ෂා කර සාමාන්‍යය ගණනය කර පැහැදිලි කොන්දේසි භාවිතයෙන් Grade එක ලබාදෙන JavaScript Program එකක් ලියන්න." },
    deliverable: { en: "Submit the source code and test cases for valid marks, a boundary value and invalid input.", si: "Source Code එක සහ නිවැරදි ලකුණු, සීමා අගයක් හා වැරදි Input සඳහා Test Cases ඉදිරිපත් කරන්න." },
    criteria: { en: ["Uses variables with suitable names", "Validates input ranges", "Calculates the average correctly", "Uses clear selection logic", "Tests normal and edge cases"], si: ["සුදුසු නම් සහිත Variables භාවිත කරයි", "Input සීමා පරීක්ෂා කරයි", "සාමාන්‍යය නිවැරදිව ගණනය කරයි", "පැහැදිලි Selection Logic භාවිත කරයි", "සාමාන්‍ය හා විශේෂ අවස්ථා පරීක්ෂා කරයි"] }
  },
  "python-basics": {
    title: { en: "Build a command-line expense summary", si: "Command-line වියදම් සාරාංශයක් සාදන්න" },
    brief: { en: "Create a Python program that collects a few expense amounts, stores them in a list, and reports the total, average and largest expense.", si: "වියදම් කිහිපයක් ලබාගෙන List එකක ගබඩා කර මුළු වියදම, සාමාන්‍යය සහ වැඩිම වියදම පෙන්වන Python Program එකක් සාදන්න." },
    deliverable: { en: "Submit the Python file and a short sample run showing at least four entries.", si: "අවම වශයෙන් අගයන් හතරක් ඇතුළත් Sample Run එකක් සමඟ Python ගොනුව ඉදිරිපත් කරන්න." },
    criteria: { en: ["Uses input and numeric conversion safely", "Stores multiple values in a list", "Uses a loop to process entries", "Calculates summary values correctly", "Handles empty or invalid input clearly"], si: ["Input සහ Numeric Conversion නිවැරදිව භාවිත කරයි", "අගයන් කිහිපයක් List එකක ගබඩා කරයි", "Entries සැකසීමට Loop එකක් භාවිත කරයි", "සාරාංශ අගයන් නිවැරදිව ගණනය කරයි", "හිස් හෝ වැරදි Input පැහැදිලිව හසුරුවයි"] }
  },
  "sql-basics": {
    title: { en: "Design a small library database", si: "කුඩා පුස්තකාල Database එකක් සැලසුම් කරන්න" },
    brief: { en: "Design a database for books and members. Include suitable columns, primary keys and a relationship, then write queries to list books and filter available items.", si: "පොත් සහ සාමාජිකයන් සඳහා Database එකක් සැලසුම් කරන්න. සුදුසු Columns, Primary Keys සහ Relationship එකක් ඇතුළත් කර පොත් පෙන්වීමට හා ලබාගත හැකි පොත් Filter කිරීමට Queries ලියන්න." },
    deliverable: { en: "Submit the table definitions, a small sample dataset and at least four SELECT queries.", si: "Table Definitions, කුඩා Sample Dataset එකක් සහ අවම වශයෙන් SELECT Queries හතරක් ඉදිරිපත් කරන්න." },
    criteria: { en: ["Tables and columns match the data", "Primary and foreign keys are appropriate", "Queries select only required fields", "Filtering and sorting are correct", "Sample data demonstrates the relationship"], si: ["Tables හා Columns දත්තවලට ගැළපේ", "Primary හා Foreign Keys සුදුසුය", "අවශ්‍ය Fields පමණක් Select කරයි", "Filtering හා Sorting නිවැරදිය", "Sample Data මඟින් Relationship පෙන්වයි"] }
  },
  "git-github": {
    title: { en: "Create a documented project repository", si: "ලේඛනගත Project Repository එකක් සාදන්න" },
    brief: { en: "Create a repository for a small project. Use a meaningful commit history and a separate branch for one improvement before integrating it.", si: "කුඩා Project එකක් සඳහා Repository එකක් සාදන්න. අර්ථවත් Commit History එකක් භාවිත කර එක් වැඩිදියුණු කිරීමක් සඳහා වෙනම Branch එකක් සාදා පසුව එය ඒකාබද්ධ කරන්න." },
    deliverable: { en: "Provide the repository link, README, branch and commit history, and a short note describing how the change was integrated.", si: "Repository Link එක, README, Branch සහ Commit History එක හා වෙනස ඒකාබද්ධ කළ ආකාරය පිළිබඳ කෙටි සටහනක් ලබාදෙන්න." },
    criteria: { en: ["README explains purpose and setup", "Commits describe focused changes", "Branch is used for the improvement", "Integration is completed without losing work", "No secrets or private credentials are committed"], si: ["README මඟින් අරමුණ හා Setup පැහැදිලි කරයි", "Commits මඟින් නිශ්චිත වෙනස්කම් විස්තර කරයි", "වැඩිදියුණු කිරීම සඳහා Branch එකක් භාවිත කරයි", "වැඩ අහිමි නොකර Integration සිදු කරයි", "Secrets හෝ Private Credentials Commit කර නැත"] }
  },
  "advanced-javascript": {
    title: { en: "Build an asynchronous data dashboard", si: "Asynchronous Data Dashboard එකක් සාදන්න" },
    brief: { en: "Create a small dashboard that loads sample data asynchronously, transforms it and displays loading, success and error states.", si: "Sample Data Asynchronously ලබාගෙන එය වෙනස් කර Loading, Success සහ Error States පෙන්වන කුඩා Dashboard එකක් සාදන්න." },
    deliverable: { en: "Submit the code and explain the use of promises or async/await, modules and error handling.", si: "Code එක ඉදිරිපත් කර Promises හෝ async/await, Modules සහ Error Handling භාවිතය පැහැදිලි කරන්න." },
    criteria: { en: ["Async flow is understandable", "Errors are handled without silent failure", "Functions have clear responsibilities", "Data transformation is correct", "Code is separated into sensible modules"], si: ["Async Flow එක තේරුම්ගත හැකිය", "Errors නිහඬව අසාර්ථක නොවී හසුරුවයි", "Functions වල වගකීම් පැහැදිලිය", "Data Transformation නිවැරදිය", "Code සුදුසු Modules වලට වෙන් කර ඇත"] }
  },
  react: {
    title: { en: "Create a searchable course catalogue", si: "සෙවිය හැකි Course Catalogue එකක් සාදන්න" },
    brief: { en: "Build a React interface that lists courses, filters them by a search field and category, and shows a useful empty state.", si: "Courses පෙන්වා Search Field සහ Category අනුව Filter කර ප්‍රතිඵල නොමැති විට පැහැදිලි පණිවිඩයක් පෙන්වන React Interface එකක් සාදන්න." },
    deliverable: { en: "Submit the component structure and code, showing props, state, event handling and list keys.", si: "Props, State, Event Handling සහ List Keys පෙන්වන Component Structure එක හා Code එක ඉදිරිපත් කරන්න." },
    criteria: { en: ["Components have clear responsibilities", "State updates correctly from user input", "Filtering is accurate", "Lists use stable keys", "Empty and normal states are accessible"], si: ["Components වල වගකීම් පැහැදිලිය", "User Input අනුව State නිවැරදිව වෙනස් වේ", "Filtering නිවැරදිය", "Lists සඳහා Stable Keys භාවිත කරයි", "Empty සහ සාමාන්‍ය States පහසුවෙන් භාවිත කළ හැකිය"] }
  },
  "node-backend": {
    title: { en: "Design a secure notes API", si: "ආරක්ෂිත Notes API එකක් සැලසුම් කරන්න" },
    brief: { en: "Plan a REST API for creating, listing, updating and deleting notes. Define routes, validation, error responses and authentication requirements.", si: "Notes Create, List, Update සහ Delete කිරීමට REST API එකක් සැලසුම් කරන්න. Routes, Validation, Error Responses සහ Authentication අවශ්‍යතා නිර්වචනය කරන්න." },
    deliverable: { en: "Submit an API route table, example request/response bodies and a short security checklist. Do not include real credentials.", si: "API Route Table එකක්, Request/Response ආදර්ශ සහ කෙටි Security Checklist එකක් ඉදිරිපත් කරන්න. සැබෑ Credentials ඇතුළත් නොකරන්න." },
    criteria: { en: ["HTTP methods and status codes are appropriate", "Inputs are validated", "Authentication and authorization are distinguished", "Errors do not expose sensitive details", "Secrets are kept outside source code"], si: ["HTTP Methods හා Status Codes සුදුසුය", "Inputs Validate කරයි", "Authentication හා Authorization වෙන්කර හඳුනාගනී", "Errors මඟින් සංවේදී විස්තර හෙළි නොකරයි", "Secrets Source Code එකෙන් පිටත තබයි"] }
  },
  "full-stack": {
    title: { en: "Plan a complete event booking application", si: "සම්පූර්ණ Event Booking යෙදුමක් සැලසුම් කරන්න" },
    brief: { en: "Design a full-stack event booking app with a frontend, API and database. Map the user journey from browsing an event to receiving a booking confirmation.", si: "Frontend, API සහ Database සහිත Full-Stack Event Booking App එකක් සැලසුම් කරන්න. Event එකක් සෙවීමේ සිට Booking Confirmation ලැබීම දක්වා User Journey එක සකස් කරන්න." },
    deliverable: { en: "Submit an architecture diagram, key database tables, API routes and a description of validation, access control and testing.", si: "Architecture Diagram එකක්, ප්‍රධාන Database Tables, API Routes සහ Validation, Access Control හා Testing විස්තරයක් ඉදිරිපත් කරන්න." },
    criteria: { en: ["Frontend, backend and database responsibilities are clear", "Data relationships support the workflow", "API routes match user actions", "Access control protects booking data", "Testing covers the main journey and failure cases"], si: ["Frontend, Backend හා Database වගකීම් පැහැදිලිය", "Data Relationships මඟින් ක්‍රියාවලිය සහාය දක්වයි", "API Routes User Actions වලට ගැළපේ", "Access Control Booking Data ආරක්ෂා කරයි", "Testing මඟින් ප්‍රධාන ක්‍රියාවලිය හා දෝෂ අවස්ථා ආවරණය කරයි"] }
  },
  "ai-app-development": {
    title: { en: "Design a responsible AI study helper", si: "වගකීම් සහගත AI Study Helper එකක් සැලසුම් කරන්න" },
    brief: { en: "Design an AI study helper that answers questions from teacher-approved notes. Include a clear scope, source-grounding approach, privacy safeguards and a way to report uncertain answers.", si: "ගුරුවරයා අනුමත කළ Notes මත පදනම්ව පිළිතුරු දෙන AI Study Helper එකක් සැලසුම් කරන්න. සීමාව, මූලාශ්‍ර තහවුරු කිරීම, Privacy ආරක්ෂණ සහ අවිනිශ්චිත පිළිතුරු වාර්තා කිරීමේ ක්‍රමයක් ඇතුළත් කරන්න." },
    deliverable: { en: "Submit a system diagram, sample prompt, API flow and evaluation plan. Keep API keys on the server and use sample data only.", si: "System Diagram එකක්, Sample Prompt එකක්, API Flow එකක් සහ Evaluation Plan එකක් ඉදිරිපත් කරන්න. API Keys Server එකේ තබා Sample Data පමණක් භාවිත කරන්න." },
    criteria: { en: ["The app states its limits clearly", "Answers are grounded in supplied notes", "Private data and API keys are protected", "Uncertain or unsupported answers are handled safely", "Evaluation checks accuracy and harmful failure modes"], si: ["යෙදුමේ සීමාවන් පැහැදිලිය", "පිළිතුරු ලබාදුන් Notes මත පදනම් වේ", "Private Data හා API Keys ආරක්ෂා කරයි", "අවිනිශ්චිත හෝ සහාය නොමැති පිළිතුරු ආරක්ෂිතව හසුරුවයි", "Evaluation මඟින් නිවැරදිභාවය හා හානිකර දෝෂ පරීක්ෂා කරයි"] }
  },
  "app-development": {
    title: { en: "Prototype a daily planner app", si: "Daily Planner App එකක Prototype එකක් සාදන්න" },
    brief: { en: "Plan a mobile app that lets a user add tasks, mark them complete and review tasks for a selected day. Include empty, loading and error states.", si: "Tasks එකතු කිරීමට, සම්පූර්ණ ලෙස සලකුණු කිරීමට සහ තෝරාගත් දිනයේ Tasks බැලීමට හැකි Mobile App එකක් සැලසුම් කරන්න. Empty, Loading සහ Error States ඇතුළත් කරන්න." },
    deliverable: { en: "Submit screen sketches, navigation flow, data model and a test checklist covering accessibility and different screen sizes.", si: "Screen Sketches, Navigation Flow, Data Model සහ Accessibility හා විවිධ Screen Sizes ආවරණය කරන Test Checklist එකක් ඉදිරිපත් කරන්න." },
    criteria: { en: ["Screens support the main task flow", "Navigation is consistent", "Task state is represented clearly", "Accessibility is considered", "Small and large screens are considered"], si: ["Screens මඟින් ප්‍රධාන Task Flow එකට සහාය දක්වයි", "Navigation එක සමාන රටාවක පවතී", "Task State පැහැදිලිය", "Accessibility සලකා ඇත", "කුඩා හා විශාල Screens සලකා ඇත"] }
  },
  "game-development": {
    title: { en: "Design a small 2D collecting game", si: "කුඩා 2D Collecting Game එකක් සැලසුම් කරන්න" },
    brief: { en: "Create a simple 2D game concept where a player collects items, avoids obstacles and reaches a goal. Define the game loop, controls, collision rules and win/lose states.", si: "Player කෙනෙකු Items එකතු කර Obstacles මඟහැර Goal එකකට ළඟාවන සරල 2D Game Concept එකක් සාදන්න. Game Loop, Controls, Collision Rules සහ Win/Lose States නිර්වචනය කරන්න." },
    deliverable: { en: "Submit a playable prototype or scene plan, a control map and test cases for collisions, scoring and restart.", si: "Playable Prototype එකක් හෝ Scene Plan එකක්, Control Map එකක් සහ Collisions, Scoring හා Restart සඳහා Test Cases ඉදිරිපත් කරන්න." },
    criteria: { en: ["Game objective and rules are clear", "Input and movement are consistent", "Collisions produce expected outcomes", "Score and game states update correctly", "Testing includes edge cases and restart"], si: ["Game Objective හා Rules පැහැදිලිය", "Input හා Movement එකසේ ක්‍රියා කරයි", "Collisions අපේක්ෂිත ප්‍රතිඵල ලබාදෙයි", "Score හා Game States නිවැරදිව වෙනස් වේ", "Testing මඟින් විශේෂ අවස්ථා හා Restart ආවරණය කරයි"] }
  },
  cybersecurity: {
    title: { en: "Prepare a defensive security review", si: "ආරක්ෂක Security Review එකක් සකස් කරන්න" },
    brief: { en: "Review a fictional small club website from a defensive perspective. Identify important assets, likely risks, protective controls, backup needs and an incident communication plan. Do not test or access real systems.", si: "මනඃකල්පිත කුඩා සමාජයක Website එකක් ආරක්ෂක දෘෂ්ටිකෝණයකින් සමාලෝචනය කරන්න. වැදගත් Assets, ඇතිවිය හැකි අවදානම්, ආරක්ෂක පාලන, Backup අවශ්‍යතා සහ Incident Communication Plan එක හඳුනාගන්න. සැබෑ Systems පරීක්ෂා කිරීම හෝ ඒවාට පිවිසීම නොකරන්න." },
    deliverable: { en: "Submit a risk table with likelihood and impact, recommended defensive controls, a backup checklist and a simple incident response outline.", si: "Likelihood හා Impact සහිත Risk Table එකක්, නිර්දේශිත ආරක්ෂක පාලන, Backup Checklist එකක් සහ සරල Incident Response Outline එකක් ඉදිරිපත් කරන්න." },
    criteria: { en: ["Assets and risks are relevant", "Likelihood and impact are explained", "Controls reduce identified risks", "Backups and recovery are considered", "The plan respects privacy, authorization and responsible practice"], si: ["Assets හා Risks අදාළ වේ", "Likelihood හා Impact පැහැදිලි කරයි", "Controls මඟින් හඳුනාගත් Risks අඩු කරයි", "Backups හා Recovery සලකා ඇත", "Privacy, Authorization හා වගකීම් සහගත ක්‍රම රකියි"] }
  }
};
