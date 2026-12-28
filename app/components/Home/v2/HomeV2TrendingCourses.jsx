"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COURSE_SEO_ROUTES } from "@/lib/seoRoutesData.mjs";
import { getCourseBranchPath } from "@/lib/branchSeo.mjs";
import { useTranslation } from "@/app/components/common/Translation";
import "./HomeV2TrendingCourses.css";

const TOP_COURSE_SLUGS = [
  "generative-ai-training-in-chennai",
  "ai-software-engineering-training-in-chennai",
  "ai-powered-fullstack-training-in-chennai",
  "ai-and-machine-learning-training-in-chennai",
  "data-engineering-with-microsoft-azure-training-in-chennai",
  "data-analytics-training-in-chennai",
  "mern-stack-training-in-chennai",
  "mean-stack-training-in-chennai",
  "python-full-stack-training-in-chennai",
  "java-full-stack-development-training-in-chennai",
  "dotnet-angular-training-in-chennai",
  "aws-devops-training-in-chennai",
  "aws-training-in-chennai",
  "devops-training-in-chennai",
  "ielts-coaching-in-chennai",
  "pte-coaching-in-chennai",
  "duolingo-coaching-in-chennai",
  "automation-testing-training-in-chennai",
  "playwright-training-in-chennai",
  "selenium-training-in-chennai",
  "power-bi-training-in-chennai",
  "sap-abap-training-in-chennai",
  "microsoft-azure-training-in-chennai",
  "data-engineering-with-gcp-training-in-chennai",
  "core-python-training-in-chennai",
  "core-java-training-in-chennai",
  "cybersecurity-training-in-chennai",
  "figma-training-in-chennai",
];

const ENGLISH_PROFICIENCY_ITEMS = [
  {
    seoSlug: "ielts-coaching-in-chennai",
    label: "IELTS Coaching in Chennai",
  },
  {
    seoSlug: "pte-coaching-in-chennai",
    label: "PTE Coaching in Chennai",
  },
  {
    seoSlug: "duolingo-coaching-in-chennai",
    label: "Duolingo Coaching in Chennai",
  },
];

const LABEL_OVERRIDES = {
  "generative-ai-training-in-chennai": "Gen AI Course in Chennai",
  "ai-software-engineering-training-in-chennai": "AI Software Engineering Training in Chennai",
  "ai-powered-fullstack-training-in-chennai": "AI-Powered Full Stack Course in Chennai",
  "ai-and-machine-learning-training-in-chennai": "AI & Machine Learning Course in Chennai",
  "data-engineering-with-microsoft-azure-training-in-chennai": "Data Engineering Course in Chennai",
  "data-analytics-training-in-chennai": "Data Analytics Course in Chennai",
  "mern-stack-training-in-chennai": "MERN Stack Training in Chennai",
  "mean-stack-training-in-chennai": "MEAN Stack Training in Chennai",
  "python-full-stack-training-in-chennai": "Python Full Stack Course in Chennai",
  "java-full-stack-development-training-in-chennai": "Java Full Stack Course in Chennai",
  "dotnet-angular-training-in-chennai": ".NET Angular Training in Chennai",
  "aws-devops-training-in-chennai": "AWS & DevOps Training in Chennai",
  "aws-training-in-chennai": "AWS Training in Chennai",
  "devops-training-in-chennai": "DevOps Training in Chennai",
  "automation-testing-training-in-chennai": "Automation Testing Training in Chennai",
  "playwright-training-in-chennai": "Playwright Training in Chennai",
  "selenium-training-in-chennai": "Selenium Training in Chennai",
  "power-bi-training-in-chennai": "Power BI Training in Chennai",
  "sap-abap-training-in-chennai": "SAP ABAP Training in Chennai",
  "microsoft-azure-training-in-chennai": "Microsoft Azure Training in Chennai",
  "data-engineering-with-gcp-training-in-chennai": "GCP Data Engineering Course in Chennai",
  "core-python-training-in-chennai": "Python Training in Chennai",
  "core-java-training-in-chennai": "Java Training in Chennai",
  "cybersecurity-training-in-chennai": "Cyber Security Course in Chennai",
  "figma-training-in-chennai": "UI UX Design Course in Chennai",
  "ccna-training-in-chennai": "CCNA Course in Chennai",
  "ethical-hacking-training-in-chennai": "Ethical Hacking Course in Chennai",
  "graphic-design-training-in-chennai": "Graphic Design Course in Chennai",
  "spoken-english-training-in-chennai": "Spoken English Classes in Chennai",
  "ielts-general-training-in-chennai": "IELTS General Training in Chennai",
};

function formatCourseLabel(course, locationName) {
  if (LABEL_OVERRIDES[course.seoSlug]) {
    return LABEL_OVERRIDES[course.seoSlug].replace(
      /\bin Chennai\b/g,
      `in ${locationName}`
    );
  }
  const cleanName = course.displayName.trim();
  if (/for kids$/i.test(cleanName)) {
    return `${cleanName} in ${locationName}`;
  }
  if (/training$/i.test(cleanName)) {
    return `${cleanName} in ${locationName}`;
  }
  return `${cleanName} Training in ${locationName}`;
}

const INITIAL_VISIBLE_COUNT = 28;

export default function HomeV2TrendingCourses({ branch = null }) {
  const { t, messages, localHref } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const locationName = branch?.fullName || "Chennai";

  const orderedCourses = useMemo(() => {
    const bySlug = new Map();

    const englishProficiencyItems =
      !branch || branch.services.studyAbroad
        ? ENGLISH_PROFICIENCY_ITEMS
        : [];
    for (const item of englishProficiencyItems) {
      bySlug.set(item.seoSlug, {
        href: `/${item.seoSlug}`,
        label: item.label.replace(
          /\bin Chennai\b/g,
          `in ${locationName}`
        ),
      });
    }

    for (const course of COURSE_SEO_ROUTES) {
      if (!bySlug.has(course.seoSlug)) {
        bySlug.set(course.seoSlug, {
          href:
            (branch &&
              getCourseBranchPath(course.seoSlug, branch.slug)) ||
            `/${course.seoSlug}`,
          label: formatCourseLabel(course, locationName),
        });
      }
    }

    const result = [];
    const used = new Set();

    for (const slug of TOP_COURSE_SLUGS) {
      const entry = bySlug.get(slug);
      if (entry && !used.has(slug)) {
        result.push(entry);
        used.add(slug);
      }
    }

    for (const [slug, entry] of bySlug.entries()) {
      if (!used.has(slug)) {
        result.push(entry);
        used.add(slug);
      }
    }

    return result;
  }, [branch, locationName]);

  // "MERN Stack Training in Chennai" → "MERN Stack பயிற்சி"
  const courseLabel = (label) =>
    messages.courseLabel
      ? messages.courseLabel.replace(
          "{course}",
          label.replace(/ (?:Training|Course|Classes|Coaching)? ?in [^]*$/, "")
        )
      : label;

  const primaryCourses = orderedCourses.slice(0, INITIAL_VISIBLE_COUNT);
  const extraCourses = orderedCourses.slice(INITIAL_VISIBLE_COUNT);

  const renderLinkItem = (item, idx, isHidden) => (
    <span key={item.href} className="home-v2-tc-item">
      {idx > 0 && (
        <span className="home-v2-tc-sep" aria-hidden="true">
          |
        </span>
      )}
      <Link
        href={localHref(item.href)}
        className="home-v2-tc-link"
        tabIndex={isHidden ? -1 : undefined}
      >
        {courseLabel(item.label)}
      </Link>
    </span>
  );

  return (
    <section
      className="home-v2-tc"
      aria-labelledby="home-v2-tc-title"
    >
      <div className="home-v2-tc-inner">
        <h2 id="home-v2-tc-title" className="home-v2-tc-title">
          {t(`Popular courses in ${locationName}`)}
        </h2>

        <nav
          className="home-v2-tc-list"
          aria-label={t(`Popular courses in ${locationName}`)}
        >
          {primaryCourses.map((item, idx) => renderLinkItem(item, idx, false))}

          {extraCourses.length > 0 && (
            <span
              className={`home-v2-tc-extra${expanded ? " is-expanded" : ""}`}
              aria-hidden={!expanded}
            >
              {extraCourses.map((item) =>
                renderLinkItem(item, 1, !expanded)
              )}
            </span>
          )}
        </nav>

        {extraCourses.length > 0 && (
          <div className="home-v2-tc-toggle-wrap">
            <button
              type="button"
              className="home-v2-tc-toggle"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              {t(expanded ? "Read less" : "Read More")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
