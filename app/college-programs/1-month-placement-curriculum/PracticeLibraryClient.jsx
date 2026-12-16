"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PracticeEnquiryModal from "./PracticeEnquiryModal";
import { practiceCrumbs } from "./practiceLibraryData";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/poppins/400.css";
import "./practice-library.css";

function FooterSocials() {
  return (
    <div className="prac-footer-socials">
      <a href="https://x.com/urbancode_edutech" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on X">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a href="https://www.facebook.com/profile.php?id=61563183054002" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on Facebook">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
        </svg>
      </a>
      <a href="https://www.instagram.com/urbancode_edutech/" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on Instagram">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
        </svg>
      </a>
      <a href="https://www.linkedin.com/company/urbanc0de" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on LinkedIn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.5 9H4V20h2.5V9zM5.2 4C4.3 4 3.6 4.7 3.6 5.6S4.3 7.2 5.2 7.2 6.8 6.5 6.8 5.6 6.1 4 5.2 4zM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20H11V9h2.4v1.5c.4-.7 1.3-1.8 3.2-1.8 2.3 0 4 1.5 4 4.8V20z" />
        </svg>
      </a>
    </div>
  );
}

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

      <footer className="prac-footer">
        <div className="prac-footer-top">
          <div>
            <Image
              src="/images/home/logo.png"
              alt="Urbancode"
              width={172}
              height={38}
              className="prac-footer-logo"
            />
            <FooterSocials />
          </div>
          <div>
            <p className="prac-footer-tagline">
              We design powerful digital experiences. From responsive websites to intuitive mobile apps, we turn your ideas into products that grow your business.
            </p>
            <Link href="/courses-categories" className="prac-footer-cta">
              Explore Our Services
            </Link>
          </div>
        </div>
        <div className="prac-footer-bottom">
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <p>© 2026 Urbancode. All rights reserved.</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </footer>

      <PracticeEnquiryModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        pageTitle={page.heroTitle}
        leadPlace={`College Programs — ${page.heroTitle}`}
      />
    </div>
  );
}
