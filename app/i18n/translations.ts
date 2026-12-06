export type Language = "en" | "si";

const translations = {
  en: {
    nav: {
      home: "Home",
      academy: "Academy",
      practice: "Practice",
      aiTutor: "AI Tutor",
      premium: "Premium",
      dashboard: "Dashboard",
    },
    language: "Language",
    heroEyebrow: "YOUR NEXT CHAPTER STARTS HERE",
    heroTitle: "Build skills that",
    heroTitleAccent: "build your future.",
    heroDescription:
      "Learn to code with clear, practical lessons made for the way you learn. Start for free, find your rhythm, and grow into the developer you want to be.",
    getStarted: "Get Started",
    exploreAcademy: "Explore Academy",
    heroNote: "A welcoming place to start. No experience needed.",
    codeLabel: "your-first-program.py",
    codeComment: "# Your journey starts with one line",
    codePrint: "print",
    codeMessage: "Hello, future developer!",
    codeSuccess: "You just ran your first program",
    learningPath: "YOUR LEARNING PATH",
    learningPathTitle: "A little progress,",
    learningPathAccent: "every day.",
    learningPathDescription:
      "A clear path from your first line of code to skills you can put to work.",
    features: [
      {
        icon: "code",
        title: "Learn by doing",
        description:
          "Build real understanding with practical, bite-sized coding lessons.",
      },
      {
        icon: "chart",
        title: "Progress at your pace",
        description:
          "Follow a guided path and celebrate every step forward.",
      },
      {
        icon: "spark",
        title: "Made for every beginner",
        description:
          "Friendly explanations make new concepts feel approachable.",
      },
      {
        icon: "shield",
        title: "Start free, grow further",
        description:
          "Explore honest course previews, then unlock the complete learning experience with Premium.",
      },
    ],
    freeEyebrow: "A GREAT PLACE TO BEGIN",
    freeTitle: "Start learning,",
    freeAccent: "free.",
    freeDescription:
      "Start with our complete Computer & Coding Fundamentals course, available free.",
    freeBadge: "FREE COURSE",
    courseLevelBeginner: "Beginner",
    courseLessons: "lessons",
    courseStart: "Start learning",
    courses: [
      {
        category: "FUNDAMENTALS",
        title: "Computer & Coding Fundamentals",
        description:
          "Understand computers, software, algorithms and the foundations of coding.",
        lessons: "3",
        duration: "12 min",
        visual: "python",
      },
      {
        category: "WEB DEVELOPMENT",
        title: "HTML & CSS Essentials",
        description:
          "Discover how the building blocks of the web come together.",
        lessons: "3",
        duration: "15 min",
        visual: "web",
      },
      {
        category: "JAVASCRIPT",
        title: "JavaScript First Steps",
        description:
          "Add interaction to your web pages with approachable JavaScript basics.",
        lessons: "2",
        duration: "10 min",
        visual: "js",
      },
    ],
    premiumEyebrow: "GO FURTHER WITH PREMIUM",
    premiumTitle: "Complete courses.",
    premiumAccent: "Confident progress.",
    premiumDescription:
      "Previews help you explore. Premium gives you the complete courses, every lesson, and a structured path to keep growing.",
    premiumIncluded: [
      "Full access to complete courses",
      "Every lesson in each learning path",
      "A clear structure from beginner to beyond",
    ],
    premiumCta: "Discover Premium",
    premiumLabel: "THE FULL LEARNING EXPERIENCE",
    premiumCardTitle: "Your next skill is closer than you think.",
    premiumCardDescription:
      "Take the next step when you’re ready. Explore what complete learning with Premium looks like.",
    premiumCardCta: "Explore Premium",
    footerTagline: "Build skills. Create what’s next.",
    footerAbout: "About",
    footerContact: "Contact",
    footerHelp: "Help",
    footerTerms: "Terms",
    footerPrivacy: "Privacy",
    footerCopyright: "© 2025 Coding Learning Platform. All rights reserved.",
  },
  si: {
    nav: {
      home: "මුල් පිටුව",
      academy: "ඇකඩමිය",
      practice: "පුහුණුව",
      aiTutor: "AI ගුරුවරයා",
      premium: "ප්‍රිමියම්",
      dashboard: "පුවරුව",
    },
    language: "භාෂාව",
    heroEyebrow: "ඔබේ මීළඟ පියවර මෙතැනින්",
    heroTitle: "ඔබේ අනාගතය ගොඩනඟන",
    heroTitleAccent: "දක්ෂතා වර්ධනය කරගන්න.",
    heroDescription:
      "ඔබට ගැළපෙන පැහැදිලි, ප්‍රායෝගික පාඩම් සමඟ කේතකරණය ඉගෙන ගන්න. නොමිලේ ආරම්භ කර, ඔබේ වේගයෙන් ඉදිරියට යන්න.",
    getStarted: "ආරම්භ කරන්න",
    exploreAcademy: "ඇකඩමිය බලන්න",
    heroNote: "ආරම්භ කිරීමට හිතකර තැනක්. පෙර අත්දැකීම් අවශ්‍ය නැහැ.",
    codeLabel: "ඔබේ-පළමු-වැඩසටහන.py",
    codeComment: "# ඔබේ ගමන එක් පේළියකින් ඇරඹේ",
    codePrint: "මුද්‍රණය",
    codeMessage: "ආයුබෝවන්, අනාගත සංවර්ධකයා!",
    codeSuccess: "ඔබේ පළමු වැඩසටහන ක්‍රියාත්මක කළා",
    learningPath: "ඔබේ ඉගෙනුම් මඟ",
    learningPathTitle: "සෑම දිනකම",
    learningPathAccent: "කුඩා ප්‍රගතියක්.",
    learningPathDescription:
      "ඔබේ පළමු කේත පේළියේ සිට ප්‍රයෝජනවත් දක්ෂතා දක්වා පැහැදිලි මඟක්.",
    features: [
      {
        icon: "code",
        title: "කරමින් ඉගෙන ගන්න",
        description:
          "ප්‍රායෝගික, කෙටි පාඩම් හරහා කේතකරණය සැබෑවටම තේරුම් ගන්න.",
      },
      {
        icon: "chart",
        title: "ඔබේ වේගයෙන් ඉදිරියට යන්න",
        description:
          "මඟපෙන්වන ඉගෙනුම් මඟක් අනුගමනය කර සෑම පියවරක්ම සමරන්න.",
      },
      {
        icon: "spark",
        title: "සෑම ආධුනිකයෙකුටම ගැළපේ",
        description:
          "හිතවත් පැහැදිලි කිරීම් සමඟ අලුත් සංකල්ප පහසුවෙන් තේරුම් ගන්න.",
      },
      {
        icon: "shield",
        title: "නොමිලේ අරඹා ඉදිරියට යන්න",
        description:
          "පාඨමාලා පෙරදසුන් බලන්න. සම්පූර්ණ ඉගෙනුම් අත්දැකීම සඳහා ප්‍රිමියම් තෝරන්න.",
      },
    ],
    freeEyebrow: "ආරම්භ කිරීමට හොඳ තැනක්",
    freeTitle: "නොමිලේ",
    freeAccent: "ඉගෙනීම අරඹන්න.",
    freeDescription:
      "ඊළඟ පියවර තෝරා ගැනීමට පෙර, Computer & Coding Fundamentals සම්පූර්ණ පාඨමාලාව නොමිලේ ඉගෙනගන්න.",
    freeBadge: "නොමිලේ පාඨමාලාව",
    courseLevelBeginner: "ආධුනික",
    courseLessons: "පාඩම්",
    courseStart: "ඉගෙනීම අරඹන්න",
    courses: [
      {
        category: "මූලික කරුණු",
        title: "පරිගණක හා කේතකරණ මූලික කරුණු",
        description:
          "පරිගණක, මෘදුකාංග, ඇල්ගොරිතම සහ කේතකරණයේ මූලික කරුණු හඳුනාගන්න.",
        lessons: "3",
        duration: "මිනිත්තු 12",
        visual: "python",
      },
      {
        category: "වෙබ් සංවර්ධනය",
        title: "HTML සහ CSS මූලික කරුණු",
        description:
          "වෙබයේ මූලික කොටස් එකට ක්‍රියා කරන ආකාරය හඳුනාගන්න.",
        lessons: "3",
        duration: "මිනිත්තු 15",
        visual: "web",
      },
      {
        category: "ජාවාස්ක්‍රිප්ට්",
        title: "ජාවාස්ක්‍රිප්ට් මූලික පියවර",
        description:
          "සරල ජාවාස්ක්‍රිප්ට් මූලික කරුණු සමඟ ඔබේ වෙබ් පිටුවලට ක්‍රියාකාරීත්වය එක් කරන්න.",
        lessons: "2",
        duration: "මිනිත්තු 10",
        visual: "js",
      },
    ],
    premiumEyebrow: "ප්‍රිමියම් සමඟ තවත් ඉදිරියට",
    premiumTitle: "සම්පූර්ණ පාඨමාලා.",
    premiumAccent: "විශ්වාසයෙන් ඉදිරියට.",
    premiumDescription:
      "පෙරදසුන් ඔබට ගවේෂණයට උපකාරී වේ. ප්‍රිමියම් සමඟ සම්පූර්ණ පාඨමාලා සහ අඛණ්ඩව වර්ධනය වීමට පැහැදිලි මඟක් ලැබේ.",
    premiumIncluded: [
      "සම්පූර්ණ පාඨමාලා සඳහා ප්‍රවේශය",
      "සෑම ඉගෙනුම් මඟකම සියලු පාඩම්",
      "ආධුනික මට්ටමේ සිට ඉදිරියට පැහැදිලි සැලැස්මක්",
    ],
    premiumCta: "ප්‍රිමියම් ගැන දැනගන්න",
    premiumLabel: "සම්පූර්ණ ඉගෙනුම් අත්දැකීම",
    premiumCardTitle: "ඔබේ මීළඟ දක්ෂතාව ඔබ සිතනවාට වඩා ළඟයි.",
    premiumCardDescription:
      "සූදානම් වූ විට මීළඟ පියවර ගන්න. ප්‍රිමියම් සමඟ සම්පූර්ණ ඉගෙනීම ගැන දැනගන්න.",
    premiumCardCta: "ප්‍රිමියම් බලන්න",
    footerTagline: "දක්ෂතා ගොඩනඟන්න. අලුත් දේ නිර්මාණය කරන්න.",
    footerAbout: "අප ගැන",
    footerContact: "අමතන්න",
    footerHelp: "උදව්",
    footerTerms: "නියමයන්",
    footerPrivacy: "පෞද්ගලිකත්වය",
    footerCopyright: "© 2025 Coding Learning Platform. සියලු හිමිකම් ඇවිරිණි.",
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly Widen<Item>[]
    : T extends object
      ? { [Key in keyof T]: Widen<T[Key]> }
      : T;

export type HomeTranslations = Widen<(typeof translations)["en"]>;

export function getTranslations(language: Language): HomeTranslations {
  return translations[language];
}
