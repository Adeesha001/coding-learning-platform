"use client";

import Link from "next/link";
import { getTranslations } from "@/app/i18n/translations";
import { useLanguage } from "./language-provider";

type IconName = "code" | "chart" | "spark" | "shield" | "arrow";

function Icon({ name }: { name: IconName }) {
  const sharedProps = {
    "aria-hidden": true as const,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "code":
      return (
        <svg {...sharedProps}>
          <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" />
        </svg>
      );
    case "chart":
      return (
        <svg {...sharedProps}>
          <path d="M4 19V5m0 14h16" />
          <path d="m7 15 4-4 3 2 5-6" />
          <path d="M16 7h3v3" />
        </svg>
      );
    case "spark":
      return (
        <svg {...sharedProps}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...sharedProps}>
          <path d="M12 3 19 6v5c0 4.7-3 8-7 10-4-2-7-5.3-7-10V6l7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...sharedProps}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );
  }
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

export default function HomePage() {
  const { language, setLanguage } = useLanguage();
  const t = getTranslations(language);

  return (
    <main id="home">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="#home" aria-label="Coding Learning Platform home">
            <BrandMark />
            <span>Coding Learning Platform</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="nav-link active" href="#home">
              {t.nav.home}
            </a>
            <Link className="nav-link" href="/academy">
              {t.nav.academy}
            </Link>
            <Link className="nav-link" href="/practice">
              {t.nav.practice}
            </Link>
            <Link className="nav-link" href="/ai-tutor">
              {t.nav.aiTutor}
            </Link>
            <Link className="nav-link" href="/premium">
              {t.nav.premium}
            </Link>
            <Link className="nav-link" href="/dashboard">
              {t.nav.dashboard}
            </Link>
          </nav>

          <div className="language-switch" role="group" aria-label={t.language}>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => setLanguage("si")}
              aria-pressed={language === "si"}
            >
              සිං
            </button>
          </div>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a className="nav-link active" href="#home">
            {t.nav.home}
          </a>
          <Link className="nav-link" href="/academy">
            {t.nav.academy}
          </Link>
          <Link className="nav-link" href="/practice">
            {t.nav.practice}
          </Link>
          <Link className="nav-link" href="/ai-tutor">
            {t.nav.aiTutor}
          </Link>
          <Link className="nav-link" href="/premium">
            {t.nav.premium}
          </Link>
          <Link className="nav-link" href="/dashboard">
            {t.nav.dashboard}
          </Link>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-inner content-width">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {t.heroEyebrow}
            </span>
            <h1>
              {t.heroTitle}
              <br />
              <span>{t.heroTitleAccent}</span>
            </h1>
            <p className="hero-description">{t.heroDescription}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#free-courses">
                {t.getStarted}
                <Icon name="arrow" />
              </a>
              <Link className="button button-secondary" href="/academy">
                {t.exploreAcademy}
              </Link>
            </div>
            <p className="hero-note">
              <span aria-hidden="true">✦</span>
              {t.heroNote}
            </p>
          </div>

          <div className="editor-wrap" aria-label={t.codeLabel}>
            <div className="editor-card">
              <div className="editor-topbar">
                <div className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span className="editor-filename">{t.codeLabel}</span>
                <span className="editor-status">
                  <span />
                  PY
                </span>
              </div>
              <div className="editor-content">
                <div className="editor-line">
                  <span className="line-number">1</span>
                  <span className="syntax-comment">{t.codeComment}</span>
                </div>
                <div className="editor-line">
                  <span className="line-number">2</span>
                  <span>
                    <span className="syntax-purple">{t.codePrint}</span>
                    <span className="syntax-muted">(</span>
                    <span className="syntax-green">&quot;{t.codeMessage}&quot;</span>
                    <span className="syntax-muted">)</span>
                  </span>
                </div>
              </div>
              <div className="editor-output">
                <span className="output-icon" aria-hidden="true">
                  ✓
                </span>
                <span>{t.codeSuccess}</span>
                <span className="output-caret" aria-hidden="true">
                  _
                </span>
              </div>
            </div>
            <div className="floating-chip">
              <span className="chip-check" aria-hidden="true">
                ✓
              </span>
              <span>
                <b>01</b>
                <small>{t.courseLevelBeginner}</small>
              </span>
            </div>
            <div className="hero-orbit orbit-one" aria-hidden="true">
              &lt;/&gt;
            </div>
            <div className="hero-orbit orbit-two" aria-hidden="true">
              {"{ }"}
            </div>
          </div>
        </div>
        <div className="hero-bottom-line" aria-hidden="true" />
      </section>

      <section className="features-section section-space" id="features">
        <div className="content-width">
          <div className="section-heading">
            <span className="eyebrow">{t.learningPath}</span>
            <h2>
              {t.learningPathTitle} <span>{t.learningPathAccent}</span>
            </h2>
            <p>{t.learningPathDescription}</p>
          </div>
          <div className="feature-grid">
            {t.features.map((feature, index) => (
              <article className="feature-card" key={feature.title}>
                <div className={`feature-icon feature-icon-${index + 1}`}>
                  <Icon name={feature.icon as IconName} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-index">0{index + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="courses-section section-space" id="free-courses">
        <div className="content-width">
          <div className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">{t.freeEyebrow}</span>
              <h2>
                {t.freeTitle} <span>{t.freeAccent}</span>
              </h2>
              <p>{t.freeDescription}</p>
            </div>
            <span className="preview-badge">
              <span />
              {t.freeBadge}
            </span>
          </div>

          <div className="course-grid">
            {t.courses.slice(0, 1).map((course) => (
              <article className="course-card" key={course.title}>
                <div className={`course-art course-art-${course.visual}`}>
                  <div className="course-art-topline">
                    <span>{course.category}</span>
                    <span className="art-dot" />
                  </div>
                  {course.visual === "python" ? (
                    <div className="art-code">
                      <span>
                        <i>01</i> <b>def</b> learn():
                      </span>
                      <span>
                        <i>02</i> &nbsp; <em>print</em>(&quot;hello&quot;)
                      </span>
                      <span>
                        <i>03</i> &nbsp; <strong>return</strong> growth
                      </span>
                    </div>
                  ) : course.visual === "web" ? (
                    <div className="web-art-window">
                      <div className="web-art-bar">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="web-art-page">
                        <span />
                        <b />
                        <i />
                      </div>
                    </div>
                  ) : (
                    <div className="js-art-mark">
                      <span>JS</span>
                      <i />
                      <i />
                    </div>
                  )}
                  <span className="course-art-watermark" aria-hidden="true">
                    {course.visual === "python"
                      ? "Py"
                      : course.visual === "web"
                        ? "</>"
                        : "JS"}
                  </span>
                </div>
                <div className="course-body">
                  <div className="course-meta">
                    <span>{t.courseLevelBeginner}</span>
                    <span>{course.lessons} {t.courseLessons}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div className="course-footer">
                    <span className="course-duration">
                      <span aria-hidden="true">◷</span>
                      {course.duration}
                    </span>
                    <Link href="/academy/computer-coding-fundamentals" aria-label={`${t.courseStart}: ${course.title}`}>
                      {t.courseStart}
                      <Icon name="arrow" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-section section-space" id="premium">
        <div className="content-width">
          <div className="premium-panel">
            <div className="premium-copy">
              <span className="eyebrow">{t.premiumEyebrow}</span>
              <h2>
                {t.premiumTitle}
                <br />
                <span>{t.premiumAccent}</span>
              </h2>
              <p>{t.premiumDescription}</p>
              <ul>
                {t.premiumIncluded.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a className="button button-primary" href="/premium">
                {t.premiumCta}
                <Icon name="arrow" />
              </a>
            </div>
            <div className="premium-visual" aria-hidden="true">
              <div className="premium-glow" />
              <div className="premium-tiles">
                <div className="premium-tile tile-one">
                  <span className="tile-symbol">&lt;/&gt;</span>
                  <span />
                  <i />
                </div>
                <div className="premium-tile tile-two">
                  <span className="tile-symbol">✦</span>
                  <span />
                  <i />
                </div>
                <div className="premium-tile tile-three">
                  <span className="tile-symbol">{"{ }"}</span>
                  <span />
                  <i />
                </div>
                <div className="premium-ring ring-one" />
                <div className="premium-ring ring-two" />
              </div>
            </div>
          </div>

          <div className="premium-cta" id="premium-cta">
            <div className="cta-mark" aria-hidden="true">
              <BrandMark />
            </div>
            <div className="cta-copy">
              <span className="eyebrow">{t.premiumLabel}</span>
              <h3>{t.premiumCardTitle}</h3>
              <p>{t.premiumCardDescription}</p>
            </div>
            <a className="button button-light" href="#free-courses">
              {t.premiumCardCta}
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="content-width footer-inner">
          <div className="footer-brand">
            <Link className="brand" href="#home">
              <BrandMark />
              <span>Coding Learning Platform</span>
            </Link>
            <p>{t.footerTagline}</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#home">{t.footerAbout}</a>
            <a href="#home">{t.footerContact}</a>
            <a href="#home">{t.footerHelp}</a>
            <a href="#home">{t.footerTerms}</a>
            <a href="#home">{t.footerPrivacy}</a>
          </nav>
          <p className="footer-copyright">{t.footerCopyright}</p>
        </div>
      </footer>
    </main>
  );
}
