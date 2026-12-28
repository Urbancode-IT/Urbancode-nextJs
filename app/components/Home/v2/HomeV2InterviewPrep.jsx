"use client";

import { useState } from "react";
import Link from "next/link";
import { ALL_INTERVIEW_ENTRIES } from "@/app/data/interviewQuestions";
import { useTranslation } from "@/app/components/common/Translation";
import "./HomeV2InterviewPrep.css";

const INITIAL_VISIBLE_COUNT = 28;

export default function HomeV2InterviewPrep() {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const primaryEntries = ALL_INTERVIEW_ENTRIES.slice(0, INITIAL_VISIBLE_COUNT);
  const extraEntries = ALL_INTERVIEW_ENTRIES.slice(INITIAL_VISIBLE_COUNT);

  const renderLinkItem = (item, idx, isHidden) => (
    <span key={item.href} className="home-v2-ip-item">
      {idx > 0 && (
        <span className="home-v2-ip-sep" aria-hidden="true">
          |
        </span>
      )}
      <Link
        href={item.href}
        className="home-v2-ip-link"
        tabIndex={isHidden ? -1 : undefined}
      >
        {item.linkText}
      </Link>
    </span>
  );

  return (
    <section
      className="home-v2-ip"
      aria-labelledby="home-v2-ip-title"
    >
      <div className="home-v2-ip-inner">
        <p className="home-v2-ip-eyebrow">{t("Practical Interview Preparation")}</p>
        <h2 id="home-v2-ip-title" className="home-v2-ip-title">
          {t("Interview questions &")}{" "}
          <span className="home-v2-ip-accent">{t("Mock prep")}</span>
        </h2>
        <p className="home-v2-ip-sub">
          {t("At Urbancode Edutech, we train learners for real technical and HR interviews practically—live debugging, scenario drills, and 1-on-1 mock panels in Velachery, Pallikaranai, Tirunelveli, and live online.")}
        </p>

        <nav
          className="home-v2-ip-list"
          aria-label="Course interview questions directory"
        >
          {primaryEntries.map((item, idx) => renderLinkItem(item, idx, false))}

          {extraEntries.length > 0 && (
            <span
              className={`home-v2-ip-extra${expanded ? " is-expanded" : ""}`}
              aria-hidden={!expanded}
            >
              {extraEntries.map((item) =>
                renderLinkItem(item, 1, !expanded)
              )}
            </span>
          )}
        </nav>

        <div className="home-v2-ip-actions">
          {extraEntries.length > 0 && (
            <button
              type="button"
              className="home-v2-ip-toggle"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              {t(expanded ? "Read less" : "Read More")}
            </button>
          )}
          <Link href="/interview-questions" className="home-v2-ip-hub-link">
            {t("Browse All 82 Guides")}
          </Link>
        </div>
      </div>
    </section>
  );
}
