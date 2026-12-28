"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { getBranchAwarePath } from "@/lib/branchSeo.mjs";
import { useTranslation } from "@/app/components/common/Translation";
import "./HomeV2AiCourses.css";

const ICONS = "/images/home/homepage-v2/AI-powered-icons";
const T = "/images/home/tools";

/** AI courses carousel  -  Figma glowing cards, fluid scale, color tool icons. */
const COURSES = [
  {
    id: 1,
    title: "AI-Powered Full Stack",
    desc: "Master HTML, CSS, JavaScript, React, Node.js and MongoDB paired with AI coding workflows and placement support in Chennai.",
    level: "Beginner",
    duration: "3 months",
    theme: "orange",
    icon: `${ICONS}/AIPoweredFullstackcardicon.webp`,
    tools: [
      { name: "React", src: `${T}/react.svg` },
      { name: "Node.js", src: `${T}/nodejs.svg` },
      { name: "MongoDB", src: `${T}/mongodb.svg` },
      { name: "OpenAI", src: `${T}/openai-color.svg` },
    ],
    link: "/ai-powered-fullstack-training-in-chennai",
  },
  {
    id: 2,
    title: "AI Software Engineering",
    desc: "Comprehensive software engineering training covering full stack apps, REST APIs, AWS deployment and React Native mobile builds.",
    level: "Intermediate",
    duration: "6 months",
    theme: "blue",
    icon: `${ICONS}/AISoftwareEngineeringcardicon.webp`,
    tools: [
      { name: "React", src: `${T}/react.svg` },
      { name: "Node.js", src: `${T}/nodejs.svg` },
      { name: "MongoDB", src: `${T}/mongodb.svg` },
      { name: "AWS", src: `${T}/aws.svg` },
    ],
    link: "/ai-software-engineering-training-in-chennai",
  },
  {
    id: 3,
    title: "AI & Machine Learning",
    desc: "Go from Python foundations and statistics to supervised ML, deep learning models and real portfolio projects.",
    level: "Intermediate",
    duration: "3 months",
    theme: "purple",
    icon: `${ICONS}/AiMlcardicon.webp`,
    tools: [
      { name: "Python", src: `${T}/python.svg` },
      { name: "TensorFlow", src: `${T}/tensorflow.svg` },
      { name: "PyTorch", src: `${T}/pytorch.svg` },
      { name: "OpenAI", src: `${T}/openai-color.svg` },
    ],
    link: "/ai-and-machine-learning-training-in-chennai",
  },
  {
    id: 4,
    title: "Microsoft Power Automate",
    desc: "Automate approval workflows, Teams alerts and Microsoft 365 connectors with hands-on business automation labs.",
    level: "Beginner",
    duration: "1.5 months",
    theme: "cyan",
    icon: `${ICONS}/PowerAutomateicon.webp`,
    tools: [
      { name: "Power Automate", src: `${T}/power-automate.svg` },
      { name: "SharePoint", src: `${T}/sharepoint-color.svg` },
      { name: "Excel", src: "/images/home/excel_logo.svg" },
      { name: "Microsoft", src: `${T}/microsoft-color.svg` },
    ],
    link: "/microsoft-power-automate-training-in-chennai",
  },
  {
    id: 5,
    title: "Data Analytics with Azure",
    desc: "Combine SQL, Python, Power BI dashboards and Azure Data Factory pipelines for Chennai cloud analytics careers.",
    level: "Beginner",
    duration: "3 months",
    theme: "pink",
    icon: `${ICONS}/DTwithAzurecardicon.webp`,
    tools: [
      { name: "Python", src: `${T}/python.svg` },
      { name: "Power BI", src: `${T}/power-bi.svg` },
      { name: "Azure", src: `${T}/azure.svg` },
      { name: "Excel", src: "/images/home/excel_logo.svg" },
    ],
    link: "/data-analyst-with-microsoft-azure-training-in-chennai",
  },
  {
    id: 6,
    title: "Generative AI",
    desc: "Build prompt engineering systems, LLMs, LangChain agents, vector databases and production RAG applications in Chennai.",
    level: "Intermediate",
    duration: "3 months",
    theme: "green",
    icon: `${ICONS}/GenAIcardicon.webp`,
    tools: [
      { name: "OpenAI", src: `${T}/openai-color.svg` },
      { name: "Python", src: `${T}/python.svg` },
      { name: "Claude", src: `${T}/claude-color.svg` },
      { name: "Gemini", src: `${T}/gemini-color.svg` },
    ],
    link: "/generative-ai-training-in-chennai",
  },
  {
    id: 7,
    title: "Data Engineering (Azure)",
    desc: "Architect scalable ETL pipelines and lakehouses using SQL, Python, Azure Data Factory, Synapse, Spark and Databricks.",
    level: "Intermediate",
    duration: "3 months",
    theme: "gold",
    icon: `${ICONS}/DEwithAzurecardicon.webp`,
    tools: [
      { name: "Azure", src: `${T}/azure.svg` },
      { name: "Python", src: `${T}/python.svg` },
      { name: "Spark", src: `${T}/spark.svg` },
      { name: "Databricks", src: `${T}/databricks-color.svg` },
    ],
    link: "/data-engineering-with-microsoft-azure-training-in-chennai",
  },
];

const GAP_DESKTOP = 24;
/** Target card width  -  actual width fills the track so only whole cards show. */
const CARD_WIDTH_TARGET = 300;

function getGap(width) {
  if (width < 640) return 12;
  if (width < 1024) return 16;
  return GAP_DESKTOP;
}

export default function HomeV2AiCourses({ branch = null }) {
  const { t, localHref } = useTranslation();
  const locationName = branch?.fullName || "Chennai";
  const courses = branch
    ? COURSES.map((course) => ({
        ...course,
        desc: course.desc.replace(/\bChennai\b/g, locationName),
      }))
    : COURSES;
  const trackRef = useRef(null);
  const timerRef = useRef(null);
  const indexRef = useRef(0);
  const gapRef = useRef(GAP_DESKTOP);
  const visibleRef = useRef(4);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(4);
  const [gap, setGap] = useState(GAP_DESKTOP);
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH_TARGET);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, COURSES.length - visible);
  const canPrev = index > 0;
  const canNext = index < maxIndex;

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width <= 0) return;

    const nextGap = getGap(width);
    gapRef.current = nextGap;

    let nextVisible;
    let nextCardW;

    if (width < 640) {
      nextVisible = 1;
      nextCardW = width;
    } else {
      // Only as many full target-width cards as fit  -  then stretch to fill exactly.
      nextVisible = Math.max(
        1,
        Math.floor((width + nextGap) / (CARD_WIDTH_TARGET + nextGap))
      );
      nextVisible = Math.min(nextVisible, COURSES.length);
      nextCardW = (width - (nextVisible - 1) * nextGap) / nextVisible;
    }

    visibleRef.current = nextVisible;
    setVisible(nextVisible);
    setGap(nextGap);
    setCardWidth(nextCardW);
    setIndex((prev) => {
      const max = Math.max(0, COURSES.length - nextVisible);
      const next = Math.min(prev, max);
      indexRef.current = next;
      el.scrollTo({ left: next * (nextCardW + nextGap), behavior: "auto" });
      return next;
    });
  }, []);

  const scrollToIndex = useCallback((next) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".home-v2-ai-card");
    if (!card) return;
    const step = card.offsetWidth + gapRef.current;
    const max = Math.max(0, COURSES.length - visibleRef.current);
    const clamped = Math.max(0, Math.min(next, max));
    indexRef.current = clamped;
    setIndex(clamped);
    el.scrollTo({ left: clamped * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    const ro =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    ro?.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    if (paused) return undefined;
    timerRef.current = window.setInterval(() => {
      const current = indexRef.current;
      const max = Math.max(0, COURSES.length - visible);
      scrollToIndex(current >= max ? 0 : current + 1);
    }, 4000);
    return () => window.clearInterval(timerRef.current);
  }, [paused, visible, scrollToIndex]);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  return (
    <section className="home-v2-ai" aria-label="AI-powered courses">
      <div className="home-v2-ai-shell">
        <div className="home-v2-ai-inner">
          <div className="home-v2-ai-head-row">
            <div className="home-v2-ai-head">
              <p className="home-v2-ai-eyebrow">
                {t(`AI-powered courses in ${locationName}`)}
              </p>
              <h2 className="home-v2-ai-title">
                {t("Job-ready AI & software training for modern tech careers")}
              </h2>
            </div>
          </div>

          <div className="home-v2-ai-subrow">
            <p className="home-v2-ai-desc">
              {t("Master Generative AI, Azure Data Engineering, AI-Powered Full Stack and Machine Learning through live projects, GitHub portfolios and placement support in Velachery, Pallikaranai, Tirunelveli and live online.")}
            </p>

            <div className="home-v2-ai-nav">
              <button
                type="button"
                className="home-v2-ai-arrow"
                aria-label="Previous course"
                disabled={!canPrev}
                onClick={() => scrollToIndex(index - 1)}
              >
                <FiArrowLeft />
              </button>
              <button
                type="button"
                className="home-v2-ai-arrow"
                aria-label="Next course"
                disabled={!canNext}
                onClick={() => scrollToIndex(index + 1)}
              >
                <FiArrowRight />
              </button>
            </div>
          </div>

          <div
            className="home-v2-ai-viewport"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            <div
              className="home-v2-ai-track"
              ref={trackRef}
              data-visible={visible}
              style={{
                "--ai-gap": `${gap}px`,
                "--ai-visible": visible,
                "--ai-card-w": `${cardWidth}px`,
              }}
            >
              {courses.map((course) => (
                <Link
                  key={course.id}
                  href={localHref(getBranchAwarePath(course.link, branch?.slug))}
                  className={`home-v2-ai-card home-v2-ai-card--${course.theme}`}
                  aria-label={`View ${course.title} course`}
                >
                  <span className="home-v2-ai-card-glow" aria-hidden="true" />

                  <span className="home-v2-ai-card-icon" aria-hidden="true">
                    <Image
                      src={course.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="home-v2-ai-card-icon-img"
                    />
                  </span>

                  <div className="home-v2-ai-card-copy">
                    <h3 className="home-v2-ai-card-title">{course.title}</h3>
                    <p className="home-v2-ai-card-desc">{t(course.desc)}</p>
                  </div>

                  <div className="home-v2-ai-card-foot">
                    <p className="home-v2-ai-meta">
                      {t(course.level)} · {t(course.duration)}
                    </p>
                    <ul className="home-v2-ai-tools">
                      {course.tools.map((tool) => (
                        <li key={tool.name} className="home-v2-ai-tool">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={tool.src} alt={tool.name} loading="lazy" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
