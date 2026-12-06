export type CourseCategory = "fundamentals" | "web" | "programming" | "data" | "tools" | "frontend" | "backend" | "fullstack" | "ai" | "apps" | "games" | "security";
export type Course = {
  slug: string;
  category: CourseCategory;
  level: "Beginner" | "Intermediate" | "Advanced";
  access: "free" | "premium";
  lessons: number;
  duration: string;
  title: { en: string; si: string };
  description: { en: string; si: string };
  preview: { en: string[]; si: string[] };
  curriculum: { en: string[]; si: string[] };
};

export const categoryLabels: Record<CourseCategory, { en: string; si: string }> = {
  fundamentals: { en: "Computer & Coding Fundamentals", si: "පරිගණක හා කේතකරණ මූලික කරුණු" },
  web: { en: "Web Development", si: "වෙබ් සංවර්ධනය" },
  programming: { en: "Programming", si: "ක්‍රමලේඛනය" },
  data: { en: "Data & Databases", si: "දත්ත හා දත්ත සමුදා" },
  tools: { en: "Developer Tools", si: "සංවර්ධක මෙවලම්" },
  frontend: { en: "Frontend Development", si: "ෆ්‍රන්ට්එන්ඩ් සංවර්ධනය" },
  backend: { en: "Backend Development", si: "බැකෙන්ඩ් සංවර්ධනය" },
  fullstack: { en: "Full-Stack Development", si: "ෆුල්-ස්ටැක් සංවර්ධනය" },
  ai: { en: "AI Development", si: "AI සංවර්ධනය" },
  apps: { en: "App Development", si: "යෙදුම් සංවර්ධනය" },
  games: { en: "Game Development", si: "ක්‍රීඩා සංවර්ධනය" },
  security: { en: "Cybersecurity", si: "සයිබර් ආරක්ෂාව" },
};

export const courses: Course[] = [
  {
    slug: "computer-coding-fundamentals", category: "fundamentals", level: "Beginner", access: "free", lessons: 4, duration: "49 min",
    title: { en: "Computer & Coding Fundamentals", si: "පරිගණක හා කේතකරණ මූලික කරුණු" },
    description: { en: "Understand how computers work and what programming is before writing your first lines of code.", si: "පළමු කේත පේළි ලිවීමට පෙර පරිගණක ක්‍රියා කරන ආකාරය සහ ක්‍රමලේඛනය යනු කුමක්දැයි හඳුනාගන්න." },
    preview: { en: ["How computers process information", "What is a programming language?", "Your first simple algorithm"], si: ["පරිගණක තොරතුරු සකසන ආකාරය", "ක්‍රමලේඛන භාෂාවක් යනු කුමක්ද?", "ඔබේ පළමු සරල ඇල්ගොරිතමය"] },
    curriculum: { en: ["Computer systems, input and output, hardware and software", "Operating systems, files, folders and safe file habits", "Bits, bytes, binary data, internet and web safety", "Algorithms, sequence, selection, repetition and problem solving"], si: ["පරිගණක පද්ධති, ආදානය හා ප්‍රතිදානය, Hardware සහ Software", "මෙහෙයුම් පද්ධති, ගොනු, ෆෝල්ඩර් සහ ආරක්ෂිත ගොනු පුරුදු", "Bits, Bytes, ද්විමය දත්ත, Internet සහ Web ආරක්ෂාව", "Algorithms, අනුපිළිවෙළ, තේරීම, පුනරාවර්තනය සහ ගැටලු විසඳීම"] },
  },
  {
    slug: "html", category: "web", level: "Beginner", access: "premium", lessons: 6, duration: "55 min",
    title: { en: "HTML Essentials", si: "HTML මූලික කරුණු" },
    description: { en: "Explore the structure behind web pages and create a small sample page.", si: "වෙබ් පිටුවක ව්‍යුහය හඳුනාගෙන කුඩා ආදර්ශ පිටුවක් සාදන්න." },
    preview: { en: ["HTML document structure", "Text, links, images and media", "Tables, forms and semantic HTML", "Accessible page project"], si: ["HTML ලේඛන ව්‍යුහය", "පෙළ, සබැඳි, රූප සහ මාධ්‍ය", "වගු, පෝරම සහ Semantic HTML", "ප්‍රවේශ විය හැකි පිටු ව්‍යාපෘතිය"] },
    curriculum: { en: ["HTML document structure", "Text, links and lists", "Images and media", "Tables and forms", "Semantic HTML", "Accessibility and a complete page project"], si: ["HTML ලේඛන ව්‍යුහය", "පෙළ, සබැඳි හා ලැයිස්තු", "රූප හා මාධ්‍ය", "වගු හා පෝරම", "අර්ථවත් HTML", "ප්‍රවේශතාව සහ සම්පූර්ණ පිටු ව්‍යාපෘතිය"] },
  },
  {
    slug: "css", category: "web", level: "Beginner", access: "premium", lessons: 6, duration: "60 min",
    title: { en: "CSS Essentials", si: "CSS මූලික කරුණු" },
    description: { en: "See how styles transform plain HTML into readable, attractive layouts.", si: "සරල HTML පිටුවක් CSS මඟින් හැඩගස්වන ආකාරය ඉගෙන ගන්න." },
    preview: { en: ["Selectors and the cascade", "Colors, units and typography", "Box model, Flexbox and Grid", "Responsive design project"], si: ["Selectors සහ Cascade", "වර්ණ, ඒකක සහ අකුරු සැකසුම", "Box Model, Flexbox සහ Grid", "Responsive Design ව්‍යාපෘතිය"] },
    curriculum: { en: ["Selectors and the cascade", "Colors, units and typography", "Box model", "Flexbox and Grid", "Responsive design", "Transitions and a responsive website project"], si: ["තේරීම් හා කැස්කේඩ්", "වර්ණ, ඒකක හා අකුරු සැකසුම", "Box Model", "Flexbox හා Grid", "ප්‍රතිචාරාත්මක සැලසුම", "සංක්‍රාන්ති සහ ප්‍රතිචාරාත්මක වෙබ් ව්‍යාපෘතිය"] },
  },
  {
    slug: "javascript-basics", category: "programming", level: "Beginner", access: "premium", lessons: 3, duration: "30 min",
    title: { en: "JavaScript Basics", si: "JavaScript මූලික කරුණු" },
    description: { en: "Discover how JavaScript adds logic and interaction to websites.", si: "JavaScript මඟින් වෙබ් අඩවිවලට තර්කනය හා අන්තර්ක්‍රියා එක් කරන ආකාරය දැනගන්න." },
    preview: { en: ["What JavaScript is used for", "Variables in a tiny example", "Make a button respond"], si: ["JavaScript භාවිත කරන අවස්ථා", "කුඩා උදාහරණයක විචල්‍ය", "බොත්තමකට ප්‍රතිචාරයක් එක් කිරීම"] },
    curriculum: { en: ["Variables and data types", "Operators and expressions", "Conditions and loops", "Functions", "Arrays and objects", "DOM and events", "Async JavaScript and APIs", "Practical projects"], si: ["විචල්‍ය හා දත්ත වර්ග", "ක්‍රියාකාරක හා ප්‍රකාශන", "කොන්දේසි හා ලූප", "ශ්‍රිත", "අරා හා වස්තු", "DOM හා සිදුවීම්", "Async JavaScript හා APIs", "ප්‍රායෝගික ව්‍යාපෘති"] },
  },
  {
    slug: "python-basics", category: "programming", level: "Beginner", access: "premium", lessons: 3, duration: "30 min",
    title: { en: "Python Basics", si: "Python මූලික කරුණු" },
    description: { en: "Get a first look at Python syntax and the building blocks of a program.", si: "Python කේත රීති සහ වැඩසටහනක මූලික කොටස් හඳුනාගන්න." },
    preview: { en: ["Where Python is used", "Your first print statement", "Simple values and variables"], si: ["Python භාවිත කරන ක්ෂේත්‍ර", "ඔබේ පළමු print ප්‍රකාශය", "සරල අගයන් හා විචල්‍ය"] },
    curriculum: { en: ["Syntax and variables", "Data types and operators", "Conditions and loops", "Functions and modules", "Collections", "Files and errors", "Object-oriented foundations", "Practical projects"], si: ["කේත රීති හා විචල්‍ය", "දත්ත වර්ග හා ක්‍රියාකාරක", "කොන්දේසි හා ලූප", "ශ්‍රිත හා මොඩියුල", "දත්ත එකතු", "ගොනු හා දෝෂ", "වස්තු-නැඹුරු මූලික කරුණු", "ප්‍රායෝගික ව්‍යාපෘති"] },
  },
  {
    slug: "sql-basics", category: "data", level: "Beginner", access: "premium", lessons: 2, duration: "20 min",
    title: { en: "SQL Basics", si: "SQL මූලික කරුණු" },
    description: { en: "Learn what databases store and preview simple ways to query data.", si: "දත්ත සමුදායක ගබඩා කරන දේ සහ දත්ත විමසන සරල ක්‍රම හඳුනාගන්න." },
    preview: { en: ["What is a database?", "Read data with SELECT"], si: ["දත්ත සමුදායක් යනු කුමක්ද?", "SELECT මඟින් දත්ත කියවීම"] },
    curriculum: { en: ["Tables and relationships", "SELECT and filtering", "Sorting and grouping", "Joins", "Insert, update and delete", "Constraints and indexes", "Database project"], si: ["වගු හා සම්බන්ධතා", "SELECT හා පෙරීම", "අනුපිළිවෙළ හා කාණ්ඩ කිරීම", "Joins", "දත්ත එක් කිරීම, යාවත්කාලීන කිරීම හා මකා දැමීම", "සීමා හා Indexes", "දත්ත සමුදා ව්‍යාපෘතිය"] },
  },
  {
    slug: "git-github", category: "tools", level: "Beginner", access: "premium", lessons: 2, duration: "18 min",
    title: { en: "Git & GitHub", si: "Git සහ GitHub" },
    description: { en: "Understand version control and how developers collaborate on code.", si: "Version Control සහ සංවර්ධකයන් කේතය සමඟ එක්ව වැඩ කරන ආකාරය දැනගන්න." },
    preview: { en: ["Why version control matters", "A first look at commits"], si: ["Version Control වැදගත් වන්නේ ඇයි?", "Commits පිළිබඳ පළමු හැඳින්වීම"] },
    curriculum: { en: ["Repositories and commits", "Branches and merges", "Remote repositories", "Pull requests and collaboration", "Resolving conflicts", "A team workflow project"], si: ["Repositories හා Commits", "Branches හා Merges", "Remote Repositories", "Pull Requests හා සහයෝගීතාව", "ගැටුම් විසඳීම", "කණ්ඩායම් වැඩ ප්‍රවාහ ව්‍යාපෘතිය"] },
  },
  {
    slug: "advanced-javascript", category: "programming", level: "Advanced", access: "premium", lessons: 24, duration: "4–6 weeks",
    title: { en: "Advanced JavaScript", si: "උසස් JavaScript" },
    description: { en: "Build strong JavaScript skills with deeper language concepts and production-ready projects.", si: "ගැඹුරු භාෂා සංකල්ප සහ සැබෑ භාවිත ව්‍යාපෘති සමඟ JavaScript දක්ෂතා වර්ධනය කරගන්න." },
    preview: { en: ["Course overview", "A sample advanced concept"], si: ["පාඨමාලා හැඳින්වීම", "උසස් සංකල්පයක ආදර්ශයක්"] },
    curriculum: { en: ["Execution context and scope", "Closures and prototypes", "The this keyword", "Modules and tooling", "Promises and async patterns", "Event loop", "Memory and performance", "Testing and architecture", "Production projects"], si: ["Execution Context හා Scope", "Closures හා Prototypes", "this Keyword", "Modules හා මෙවලම්", "Promises හා Async රටා", "Event Loop", "Memory හා කාර්යසාධනය", "Testing හා Architecture", "සැබෑ භාවිත ව්‍යාපෘති"] },
  },
  {
    slug: "react", category: "frontend", level: "Intermediate", access: "premium", lessons: 28, duration: "4–6 weeks",
    title: { en: "React Development", si: "React සංවර්ධනය" },
    description: { en: "Create interactive user interfaces with components, state and modern React patterns.", si: "Components, State සහ නවීන React ක්‍රම භාවිතයෙන් අන්තර්ක්‍රියාකාරී පරිශීලක අතුරුමුහුණත් සාදන්න." },
    preview: { en: ["Why React?", "A component preview"], si: ["React භාවිත කරන්නේ ඇයි?", "Component පෙරදසුන"] },
    curriculum: { en: ["JSX and components", "Props and state", "Events and forms", "Hooks", "Routing", "Data fetching", "Performance", "Testing", "Complete React project"], si: ["JSX හා Components", "Props හා State", "Events හා Forms", "Hooks", "Routing", "දත්ත ලබාගැනීම", "කාර්යසාධනය", "Testing", "සම්පූර්ණ React ව්‍යාපෘතිය"] },
  },
  {
    slug: "node-backend", category: "backend", level: "Intermediate", access: "premium", lessons: 30, duration: "5–7 weeks",
    title: { en: "Node.js & Backend Development", si: "Node.js හා Backend සංවර්ධනය" },
    description: { en: "Learn server-side development, APIs, databases and secure backend patterns.", si: "Server-side සංවර්ධනය, APIs, දත්ත සමුදා සහ ආරක්ෂිත Backend ක්‍රම ඉගෙන ගන්න." },
    preview: { en: ["What happens on a server?", "API request preview"], si: ["Server එකක සිදුවන්නේ කුමක්ද?", "API Request පෙරදසුන"] },
    curriculum: { en: ["Node.js runtime", "HTTP and REST APIs", "Routing and middleware", "Database integration", "Authentication concepts", "Validation and security", "Testing and deployment", "Backend project"], si: ["Node.js Runtime", "HTTP හා REST APIs", "Routing හා Middleware", "දත්ත සමුදා සම්බන්ධ කිරීම", "Authentication සංකල්ප", "Validation හා ආරක්ෂාව", "Testing හා Deployment", "Backend ව්‍යාපෘතිය"] },
  },
  {
    slug: "full-stack", category: "fullstack", level: "Advanced", access: "premium", lessons: 48, duration: "8–12 weeks",
    title: { en: "Full-Stack Web Development", si: "Full-Stack වෙබ් සංවර්ධනය" },
    description: { en: "Connect frontend, backend and databases to build and deploy complete web applications.", si: "Frontend, Backend හා දත්ත සමුදා සම්බන්ධ කර සම්පූර්ණ වෙබ් යෙදුම් සාදා ප්‍රකාශයට පත් කරන්න." },
    preview: { en: ["How full-stack apps fit together", "Project roadmap"], si: ["Full-Stack යෙදුමක කොටස් එකට ක්‍රියා කරන ආකාරය", "ව්‍යාපෘති සැලැස්ම"] },
    curriculum: { en: ["Frontend foundations", "React application architecture", "Backend APIs", "Database design", "Authentication and authorization", "Testing", "Deployment and monitoring", "Capstone application"], si: ["Frontend මූලික කරුණු", "React යෙදුම් Architecture", "Backend APIs", "Database Design", "Authentication හා Authorization", "Testing", "Deployment හා Monitoring", "අවසන් ප්‍රධාන යෙදුම"] },
  },
  {
    slug: "ai-app-development", category: "ai", level: "Advanced", access: "premium", lessons: 26, duration: "5–7 weeks",
    title: { en: "AI App Development", si: "AI යෙදුම් සංවර්ධනය" },
    description: { en: "Understand how to integrate AI models into useful, responsible applications.", si: "AI Models ප්‍රයෝජනවත් හා වගකීම් සහගත යෙදුම්වලට සම්බන්ධ කරන ආකාරය ඉගෙන ගන්න." },
    preview: { en: ["How AI-powered apps work", "A safe API integration overview"], si: ["AI යෙදුම් ක්‍රියා කරන ආකාරය", "ආරක්ෂිත API සම්බන්ධ කිරීමේ හැඳින්වීම"] },
    curriculum: { en: ["AI and model fundamentals", "Prompt design", "Working with model APIs", "Server-side key security", "Structured outputs", "Evaluation and reliability", "Privacy and safety", "AI application project"], si: ["AI හා Model මූලික කරුණු", "Prompt සැලසුම", "Model APIs සමඟ වැඩ කිරීම", "Server-side Key ආරක්ෂාව", "Structured Outputs", "Evaluation හා විශ්වසනීයත්වය", "පෞද්ගලිකත්වය හා ආරක්ෂාව", "AI යෙදුම් ව්‍යාපෘතිය"] },
  },
  {
    slug: "app-development", category: "apps", level: "Intermediate", access: "premium", lessons: 32, duration: "6–8 weeks",
    title: { en: "App Development", si: "App සංවර්ධනය" },
    description: { en: "Plan, build, test and prepare mobile applications for release.", si: "Mobile Apps සැලසුම් කර, සාදා, පරීක්ෂා කර නිකුත් කිරීමට සූදානම් කරන්න." },
    preview: { en: ["Mobile app development paths", "An app screen walkthrough"], si: ["Mobile App සංවර්ධන මාර්ග", "App Screen එකක හැඳින්වීම"] },
    curriculum: { en: ["App platforms and tooling", "UI and navigation", "State and data", "APIs and storage", "Device features", "Testing and accessibility", "Release preparation", "Mobile app project"], si: ["App Platforms හා මෙවලම්", "UI හා Navigation", "State හා Data", "APIs හා Storage", "Device Features", "Testing හා Accessibility", "Release සූදානම", "Mobile App ව්‍යාපෘතිය"] },
  },
  {
    slug: "game-development", category: "games", level: "Intermediate", access: "premium", lessons: 34, duration: "6–8 weeks",
    title: { en: "Game Development", si: "Game සංවර්ධනය" },
    description: { en: "Explore game loops, input, physics, scenes and the process of building a playable game.", si: "Game Loops, Input, Physics හා Scenes හඳුනාගෙන ක්‍රීඩා කළ හැකි Game එකක් සාදන්න." },
    preview: { en: ["How a game loop works", "A small game design sample"], si: ["Game Loop එකක් ක්‍රියා කරන ආකාරය", "කුඩා Game Design ආදර්ශයක්"] },
    curriculum: { en: ["Game design foundations", "Scenes and assets", "Input and movement", "Physics and collisions", "UI and audio", "Game state and saving", "Optimization and testing", "Playable game project"], si: ["Game Design මූලික කරුණු", "Scenes හා Assets", "Input හා Movement", "Physics හා Collisions", "UI හා Audio", "Game State හා Saving", "Optimization හා Testing", "ක්‍රීඩා කළ හැකි Game ව්‍යාපෘතිය"] },
  },
  {
    slug: "cybersecurity", category: "security", level: "Advanced", access: "premium", lessons: 30, duration: "5–7 weeks",
    title: { en: "Cybersecurity Foundations", si: "Cybersecurity මූලික කරුණු" },
    description: { en: "Learn defensive security principles, risk awareness and responsible security practices.", si: "ආරක්ෂක මූලධර්ම, අවදානම් හඳුනාගැනීම සහ වගකීම් සහගත ආරක්ෂක ක්‍රම ඉගෙන ගන්න." },
    preview: { en: ["What cybersecurity protects", "Security principles overview"], si: ["Cybersecurity මඟින් ආරක්ෂා කරන්නේ කුමක්ද?", "ආරක්ෂක මූලධර්ම හැඳින්වීම"] },
    curriculum: { en: ["Security fundamentals", "Threats and risk management", "Identity and access", "Network and web security concepts", "Secure development", "Incident response", "Privacy and ethics", "Defensive security project"], si: ["ආරක්ෂක මූලික කරුණු", "තර්ජන හා අවදානම් කළමනාකරණය", "අනන්‍යතාව හා ප්‍රවේශය", "Network හා Web ආරක්ෂක සංකල්ප", "ආරක්ෂිත සංවර්ධනය", "සිදුවීම් ප්‍රතිචාර", "පෞද්ගලිකත්වය හා ආචාරධර්ම", "ආරක්ෂක ව්‍යාපෘතිය"] },
  },
];
