"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { homeFaqs } from "../../../data/homeFaqs";
import { getBranchAwarePath } from "@/lib/branchSeo.mjs";
import FaqRichText, { faqAnswerPlainText } from "../../common/FaqRichText";
import { useTranslation } from "@/app/components/common/Translation";
import "./HomeV2Faq.css";

const PAGE_SIZE = 3;
const AUTO_MS = 5000;

function chunkFaqs(items, size) {
  const pages = [];
  for (let i = 0; i < items.length; i += size) {
    pages.push(
      items.slice(i, i + size).map((faq, offset) => ({
        ...faq,
        globalIndex: i + offset,
      }))
    );
  }
  return pages;
}

function localizeFaqText(text, branch) {
  const withBranchLinks = text.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (match, label, href) => {
      if (!href.startsWith("/")) return match;
      const branchHref = getBranchAwarePath(href, branch.slug);
      const branchPathname = branchHref.split(/[?#]/, 1)[0];
      const validBranchPaths = new Set([
        `/${branch.slug}`,
        `/courses/${branch.slug}`,
        `/contact-us/${branch.slug}`,
        `/study-abroad/${branch.slug}`,
      ]);
      const safeBranchHref =
        branchPathname.endsWith(`/${branch.slug}`) &&
        !validBranchPaths.has(branchPathname)
          ? `/courses/${branch.slug}${branchHref.slice(branchPathname.length)}`
          : branchHref;
      return `[${label}](${safeBranchHref})`;
    }
  );
  return withBranchLinks
    .replace(
      /Velachery and Pallikaranai,\s*Chennai,\s*Tirunelveli/gi,
      branch.fullName
    )
    .replace(
      /Chennai\s*\(Velachery\s*&\s*Pallikaranai\)\s*and\s*Tirunelveli/gi,
      branch.fullName
    )
    .replace(
      /Chennai\s*\(Velachery\s+and\s+Pallikaranai\)\s*and\s*Tirunelveli/gi,
      branch.fullName
    )
    .replace(/\bChennai\b/gi, branch.fullName);
}

export default function HomeV2Faq({ branch = null }) {
  const { t, messages } = useTranslation();
  const pageIndexRef = useRef(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [paused, setPaused] = useState(false);

  const faqs = useMemo(() => {
    if (messages.faqs) return messages.faqs;
    if (!branch) return homeFaqs;
    return homeFaqs.map((faq, index) => ({
      ...faq,
      question: localizeFaqText(faq.question, branch),
      answer:
        index === 0
          ? `At the ${branch.fullName} branch, Urbancode learners build practical projects, ` +
            "receive Tamil and English mentoring, and get placement assistance, including " +
            "technical mock interviews and hiring guidance. " +
            `[Explore courses at ${branch.fullName}](/courses/${branch.slug}).`
          : localizeFaqText(faq.answer, branch),
    }));
  }, [branch, messages.faqs]);
  const pages = useMemo(() => chunkFaqs(faqs, PAGE_SIZE), [faqs]);
  const maxIndex = Math.max(0, pages.length - 1);
  const canPrev = pageIndex > 0;
  const canNext = pageIndex < maxIndex;

  const scrollToPage = useCallback(
    (next) => {
      const clamped = Math.max(0, Math.min(next, maxIndex));
      pageIndexRef.current = clamped;
      setPageIndex(clamped);
      setOpenIndex(null);
    },
    [maxIndex]
  );

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    pageIndexRef.current = pageIndex;
  }, [pageIndex]);

  useEffect(() => {
    if (maxIndex === 0 || paused || openIndex != null) return undefined;
    const id = window.setInterval(() => {
      const current = pageIndexRef.current;
      scrollToPage(current >= maxIndex ? 0 : current + 1);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [maxIndex, paused, openIndex, scrollToPage]);

  return (
    <section className="home-v2-faq" aria-labelledby="home-v2-faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faqAnswerPlainText(faq.answer),
              },
            })),
          }),
        }}
      />

      <div className="home-v2-faq-inner">
        <div className="home-v2-faq-head">
          <p className="home-v2-faq-eyebrow">{t("FAQ")}</p>
          <h2 id="home-v2-faq-title" className="home-v2-faq-title">
            {t("Frequently asked questions")}
          </h2>
          <p className="home-v2-faq-desc">
            {t("Can't find what you're looking for? Our advisors are happy to help.")}
          </p>
        </div>

        <div
          className="home-v2-faq-panel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
          }}
        >
          <div className="home-v2-faq-viewport">
            <div
              className="home-v2-faq-track"
              role="list"
              aria-live="polite"
              style={{
                transform: `translate3d(-${pageIndex * 100}%, 0, 0)`,
              }}
            >
              {pages.map((page, pageIdx) => (
                <div
                  key={pageIdx}
                  className="home-v2-faq-page"
                  role="group"
                  aria-label={`FAQ section ${pageIdx + 1} of ${pages.length}`}
                >
                  {page.map((faq) => {
                    const isOpen = openIndex === faq.globalIndex;
                    return (
                      <div
                        key={faq.globalIndex}
                        className={`home-v2-faq-item${isOpen ? " is-open" : ""}`}
                        role="listitem"
                      >
                        <button
                          type="button"
                          className="home-v2-faq-trigger"
                          aria-expanded={isOpen}
                          aria-controls={`home-v2-faq-answer-${faq.globalIndex}`}
                          id={`home-v2-faq-question-${faq.globalIndex}`}
                          onClick={() => toggle(faq.globalIndex)}
                        >
                          <span className="home-v2-faq-question">
                            {faq.question}
                          </span>
                          <span className="home-v2-faq-icon" aria-hidden>
                            <span className="home-v2-faq-icon-plus" />
                          </span>
                        </button>
                        <div
                          id={`home-v2-faq-answer-${faq.globalIndex}`}
                          className="home-v2-faq-answer"
                          role="region"
                          aria-labelledby={`home-v2-faq-question-${faq.globalIndex}`}
                        >
                          <div className="home-v2-faq-answer-inner">
                            <FaqRichText text={faq.answer} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="home-v2-faq-nav" aria-label="FAQ navigation">
            <button
              type="button"
              className="home-v2-faq-arrow"
              aria-label="Previous FAQ section"
              disabled={!canPrev}
              onClick={() => scrollToPage(pageIndex - 1)}
            >
              <FiArrowLeft strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className="home-v2-faq-arrow"
              aria-label="Next FAQ section"
              disabled={!canNext}
              onClick={() => scrollToPage(pageIndex + 1)}
            >
              <FiArrowRight strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
