"use client";

import { useMemo, useState } from "react";
import MinimalSiteFooter from "@/app/components/footer/MinimalSiteFooter";
import PracticeEnquiryModal from "./PracticeEnquiryModal";
import { practiceCrumbs } from "./practiceLibraryData";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/poppins/400.css";
import "./practice-library.css";

function padNum(n) {
  return String(n).padStart(2, "0");
}

function questionNumber(item, cat, index, categories) {
  if (typeof item === "string") return cat.start + index;
  let offset = 0;
  for (const category of categories) {
    if (category.id === cat.id) return offset + index + 1;
    offset += category.questions.length;
  }
  return index + 1;
}

function questionText(item) {
  return typeof item === "string" ? item : item.text;
}

export default function PracticeLibraryClient({ page }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [formOpen, setFormOpen] = useState(false);

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") return page.categories;
    return page.categories.filter((item) => item.id === activeCategory);
  }, [activeCategory, page.categories]);

  const openLibrary = (categoryId) => {
    setActiveCategory(categoryId || "all");
    const node = document.getElementById("question-library");
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="prac-page" id="top">
      <nav className="prac-crumbs" aria-label="Curriculum sections">
        {practiceCrumbs.map((item) => {
          const current = item.label === page.crumb;
          return (
            <a
              key={item.label}
              href={item.href}
              className={`prac-crumb${current ? " is-current" : ""}`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <section className="prac-hero" aria-label={page.heroTitle}>
        <h1>{page.heroTitle}</h1>
        <p>{page.heroLead}</p>
      </section>

      <section className="prac-coverage" aria-label={page.coverageLabel}>
        <p className="prac-coverage-label">{page.coverageLabel}</p>
        <div className="prac-coverage-grid">
          {page.topics.map((topic) => (
            <article key={topic.n} className="prac-topic">
              <div className="prac-topic-head">
                <span className="prac-topic-num">{topic.n}</span>
                <div>
                  <h2>{topic.title}</h2>
                  <span className="prac-topic-range">{topic.range}</span>
                </div>
              </div>
              <p>{topic.body}</p>
              {topic.action === "view" ? (
                <button type="button" className="prac-topic-link" onClick={() => openLibrary(topic.categoryId)}>
                  View questions ↓
                </button>
              ) : (
                <button type="button" className="prac-topic-link" onClick={() => setFormOpen(true)}>
                  For more →
                </button>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="prac-library" id="question-library" aria-label={page.libraryTitle}>
        <div className="prac-library-head">
          <p>{page.libraryEyebrow}</p>
          <h2>{page.libraryTitle}</h2>
        </div>

        <div className="prac-library-body">
          <aside className="prac-cats">
            <p>Categories</p>
            <div className="prac-cat-list">
              {page.categories.map((cat) => {
                const selected = activeCategory === cat.id || (activeCategory === "all" && cat.id === page.categories[0].id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`prac-cat${selected ? " is-active" : ""}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                    <em>{cat.range}</em>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="prac-questions">
            {visibleCategories.map((cat) => (
              <div key={cat.id} className="prac-block" id={`cat-${cat.id}`}>
                <div className="prac-block-head">
                  <h3>{cat.label}</h3>
                  <span>{cat.badge}</span>
                </div>
                <ol>
                  {cat.questions.map((item, index) => {
                    const num = questionNumber(item, cat, index, page.categories);
                    const last = index === cat.questions.length - 1;
                    return (
                      <li key={num} className={last ? "is-last" : undefined}>
                        <strong>{padNum(num)}</strong>
                        <span>{questionText(item)}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}

            <div className="prac-more">
              <div>
                <p>{page.shownLabel}</p>
                <h3>{page.remainingTitle}</h3>
              </div>
              <button type="button" onClick={() => setFormOpen(true)}>
                {page.remainingCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      <MinimalSiteFooter
        tagline={page.footerTagline}
        cta={page.footerCta}
        exploreHref={page.footerHref}
      />

      <PracticeEnquiryModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        pageTitle={page.heroTitle}
        leadPlace={`College Programs — ${page.heroTitle}`}
      />
    </div>
  );
}
