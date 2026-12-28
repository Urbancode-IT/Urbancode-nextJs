"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { getBranchAwarePath } from "@/lib/branchSeo.mjs";
import { useTranslation } from "@/app/components/common/Translation";
import "./HomeV2GuaranteeSection.css";

const BADGE_ICON =
  "/images/home/homepage-v2/guaranteed-coursesectionicons/guaranteed-sectionicons.webp";

/** Career-focused courses with structured placement assistance. */
const GUARANTEED_COURSES = [
  {
    title: "MERN Stack Development",
    blurb: "MongoDB, Express, React & Node.js with live AI project builds",
    path: "/mern-stack-training-in-chennai",
  },
  {
    title: "MEAN Stack Development",
    blurb: "MongoDB, Express, Angular & Node.js full stack engineering",
    path: "/mean-stack-training-in-chennai",
  },
  {
    title: ".NET Full Stack with Angular",
    blurb: "C# / ASP.NET Core Web API paired with Angular enterprise UIs",
    path: "/dotnet-angular-training-in-chennai",
  },
  {
    title: "Data Analytics",
    blurb: "Advanced Excel, SQL, Power BI, Tableau & Python workflows",
    path: "/data-analytics-training-in-chennai",
  },
  {
    title: "AI & Machine Learning",
    blurb: "Python predictive modelling, deep learning & deployment labs",
    path: "/ai-and-machine-learning-training-in-chennai",
  },
  {
    title: "Automation Testing",
    blurb: "Selenium Java, Playwright, API testing & CI/CD QA frameworks",
    path: "/automation-testing-training-in-chennai",
  },
  {
    title: "AWS & DevOps Engineering",
    blurb: "AWS cloud architecture, Docker, Kubernetes, Terraform & CI/CD",
    path: "/aws-devops-training-in-chennai",
  },
];

const BENEFITS = [
  "100% job guarantee with written eligibility milestones*",
  "Live real-time capstone projects & GitHub portfolio review",
  "1-on-1 technical & HR mock interviews with industry mentors",
  "Dedicated placement drives across Chennai & pan-India hiring partners",
];

const VISIBLE = 4;
const ITEM_H = 76;

export default function HomeV2GuaranteeSection({
  attentionMode = false,
  branch = null,
}) {
  const { t, localHref } = useTranslation();
  const locationName = branch?.fullName || "Chennai";
  const benefits = branch
    ? BENEFITS.map((item) =>
        item.replace(/\bChennai\b/g, locationName)
      )
    : BENEFITS;
  const branchHref = (path) => localHref(getBranchAwarePath(path, branch?.slug));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const listRef = useRef(null);
  const total = GUARANTEED_COURSES.length;
  const featured = GUARANTEED_COURSES[active];

  /** Scroll only inside the list container  -  never the page. */
  const scrollListToIndex = (index, behavior = "smooth") => {
    const viewport = listRef.current;
    if (!viewport) return;
    const maxScroll = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
    const top = Math.min(Math.max(0, index * ITEM_H), maxScroll);
    viewport.scrollTo({ top, behavior });
  };

  const goTo = (index, { scroll = true } = {}) => {
    const next = ((index % total) + total) % total;
    setActive(next);
    setAnimKey((k) => k + 1);
    if (scroll) scrollListToIndex(next);
  };

  // Keep wheel scroll locked to the list (block page scroll chaining)
  useEffect(() => {
    const viewport = listRef.current;
    if (!viewport) return undefined;

    const onWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!attentionMode) setPaused(true);
      viewport.scrollTop += e.deltaY;

      const idx = Math.min(
        total - 1,
        Math.max(0, Math.round(viewport.scrollTop / ITEM_H))
      );
      setActive((prev) => {
        if (prev === idx) return prev;
        setAnimKey((k) => k + 1);
        return idx;
      });
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [attentionMode, total]);

  // Normal auto-rotate (paused during Deepavali attention showcase / manual use)
  useEffect(() => {
    if (attentionMode || paused || total <= 1) return undefined;
    const id = window.setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % total;
        setAnimKey((k) => k + 1);
        scrollListToIndex(next);
        return next;
      });
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused, total, attentionMode]);

  // Deepavali gift: bring each guaranteed course to the front one by one
  useEffect(() => {
    if (!attentionMode || total <= 1) return undefined;

    setActive(0);
    setAnimKey((k) => k + 1);
    scrollListToIndex(0, "auto");

    let stepIdx = 0;
    const id = window.setInterval(() => {
      stepIdx = (stepIdx + 1) % total;
      setActive(stepIdx);
      setAnimKey((k) => k + 1);
      scrollListToIndex(stepIdx);
    }, 1600);

    return () => window.clearInterval(id);
  }, [attentionMode, total]);

  return (
    <section
      id="home-v2-guarantee"
      className={`home-v2-guarantee${attentionMode ? " is-attention" : ""}`}
      aria-label={t(`100% Job guaranteed courses in ${locationName}`)}
    >
      <div className="home-v2-guarantee-card">
        <div className="home-v2-guarantee-left">
          <span className="home-v2-guarantee-badge">
            <Image
              src={BADGE_ICON}
              alt=""
              width={16}
              height={16}
              className="home-v2-guarantee-badge-icon"
              aria-hidden="true"
            />
            {t("100% Job Guarantee*")}
          </span>

          <h2 className="home-v2-guarantee-title">
            {t(`100% Job guaranteed courses in ${locationName}`)}
          </h2>

          <p className="home-v2-guarantee-desc">
            {t("Accelerate into high-demand IT roles with structured hands-on training, real project portfolios, mock interviews and 100% job guarantee career support at Velachery, Pallikaranai, Tirunelveli or live online.")}
          </p>

          <ul className="home-v2-guarantee-points">
            {benefits.map((item) => (
              <li key={item} className="home-v2-guarantee-point">
                <span className="home-v2-guarantee-check" aria-hidden="true">
                  <FiCheck />
                </span>
                {t(item)}
              </li>
            ))}
          </ul>

          <Link href={branchHref("/courses-categories")} className="home-v2-guarantee-cta">
            {t("Explore Job Guaranteed Courses")}
          </Link>

          <p className="home-v2-guarantee-terms">
            {t("*100% job guarantee applies to eligible learners completing attendance, project reviews and assessment criteria.")}
          </p>
        </div>

        <div
          className="home-v2-guarantee-right"
          onMouseEnter={() => {
            if (!attentionMode) setPaused(true);
          }}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => {
            if (!attentionMode) setPaused(true);
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
          }}
        >
          <div className="home-v2-guarantee-right-head">
            <div>
              <p className="home-v2-guarantee-eligible">{t("100% job guarantee tracks")}</p>
              <p className="home-v2-guarantee-offers">
                {t(`${locationName} classroom & live online`)}
              </p>
              <p className="home-v2-guarantee-eligible-sub">
                {t("Structured curriculum + project portfolio + interview drives")}
              </p>
            </div>
            <span className="home-v2-guarantee-count">{t(`${total} programs`)}</span>
          </div>

          <Link
            href={branchHref(featured.path)}
            className="home-v2-guarantee-spotlight"
            aria-label={`Explore ${featured.title}`}
          >
            <div key={animKey} className="home-v2-guarantee-spotlight-inner">
              <span className="home-v2-guarantee-spotlight-num" aria-hidden>
                {String(active + 1).padStart(2, "0")}
              </span>
              <div className="home-v2-guarantee-spotlight-body">
                <span className="home-v2-guarantee-spotlight-kicker">
                  {t("100% job guarantee track")}
                </span>
                <span className="home-v2-guarantee-spotlight-title">
                  {featured.title}
                </span>
                <span className="home-v2-guarantee-spotlight-blurb">
                  {t(featured.blurb)}
                </span>
              </div>
              <span className="home-v2-guarantee-spotlight-cta">
                {t("Explore")}
                <FiArrowRight aria-hidden />
              </span>
            </div>
          </Link>

          <div
            ref={listRef}
            className="home-v2-guarantee-list-viewport"
            style={{ height: VISIBLE * ITEM_H }}
            onTouchStart={() => {
              if (!attentionMode) setPaused(true);
            }}
          >
            <ul className="home-v2-guarantee-list">
              {GUARANTEED_COURSES.map((course, i) => (
                <li key={course.path} className="home-v2-guarantee-item">
                  <Link
                    href={branchHref(course.path)}
                    className={`home-v2-guarantee-link${
                      i === active ? " is-active" : ""
                    }`}
                    onMouseEnter={() => {
                      if (!attentionMode) goTo(i, { scroll: false });
                    }}
                    onFocus={() => {
                      if (!attentionMode) goTo(i, { scroll: false });
                    }}
                    onClick={() => {
                      if (!attentionMode) setPaused(true);
                    }}
                    aria-current={i === active ? "true" : undefined}
                  >
                    <span className="home-v2-guarantee-link-text">
                      <span className="home-v2-guarantee-num">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="home-v2-guarantee-name">
                        {course.title}
                      </span>
                    </span>
                    <span className="home-v2-guarantee-arrow" aria-hidden="true">
                      <FiArrowRight />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
