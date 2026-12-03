"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import "./StudyAbroadV2EnglishProficiency.css";

const IMG_BASE = "/images/study-abroad/study-abroadv2/english-proficiency";

const COURSES = [
  {
    id: "ielts",
    label: "IELTS",
    labelColor: "#6B3B9D",
    labelBorder: "#BEA7D6",
    gradient:
      "linear-gradient(144.55deg, rgba(221, 186, 255, 0.81) -2.68%, rgba(132, 112, 153, 0.81) 120.67%)",
    btnGradient: "linear-gradient(180deg, #FFFFFF 28.41%, #DEC2FC 132.95%)",
    title: "IELTS preparation (Band scale 0–9)",
    desc: "Structured practice for Academic or General Training across Listening, Reading, Writing and Speaking at our Velachery desk.",
    image: `${IMG_BASE}/Ielts.webp`,
    imageAlt: "IELTS exam preparation students",
  },
  {
    id: "pte",
    label: "PTE",
    labelColor: "#437414",
    labelBorder: "#B4DC8F",
    gradient:
      "linear-gradient(144.55deg, rgba(220, 255, 186, 0.81) -2.68%, rgba(81, 156, 7, 0.81) 120.67%)",
    btnGradient: "linear-gradient(180deg, #FFFFFF 28.41%, #B3DC8D 132.95%)",
    title: "PTE Academic prep (Score scale 10–90)",
    desc: "Computer-based training across Speaking & Writing, Reading and Listening for university and migration pathways.",
    image: `${IMG_BASE}/PTE.webp`,
    imageAlt: "PTE Core mock test classroom",
  },
  {
    id: "duolingo",
    label: "DUOLINGO",
    labelColor: "#914F13",
    labelBorder: "#EEBF92",
    gradient:
      "linear-gradient(144.55deg, rgba(255, 221, 186, 0.81) -2.68%, rgba(217, 135, 51, 0.81) 120.67%)",
    btnGradient: "linear-gradient(180deg, #FFFFFF 28.41%, #F0C49A 132.95%)",
    title: "Duolingo English Test (Score scale 10–160)",
    desc: "Preparation for the 1-hour online adaptive test covering Literacy, Comprehension, Conversation and Production.",
    image: `${IMG_BASE}/Dualingo.webp`,
    imageAlt: "Interactive Duolingo language learning",
  },
];

export default function StudyAbroadV2EnglishProficiency() {
  return (
    <section
      className="sa-v2-ep"
      aria-labelledby="sa-v2-ep-title"
      id="english-proficiency"
    >
      {/* Top curved boundary spanning full width */}
      <div className="sa-v2-ep-curve sa-v2-ep-curve-top" aria-hidden="true">
        <svg viewBox="0 0 1440 56" fill="none" preserveAspectRatio="none">
          <path d="M0,56 C480,0 960,0 1440,56 L1440,0 L0,0 Z" fill="#ffffff" />
        </svg>
      </div>

      <div className="sa-v2-ep-inner">
        {/* Header row: title left, desc aligned over Duolingo column */}
        <div className="sa-v2-ep-head">
          <h2 id="sa-v2-ep-title" className="sa-v2-ep-title">
            Master your English<br className="sa-v2-ep-title-br" /> proficiency
          </h2>
          <p className="sa-v2-ep-desc">
            Compare IELTS, PTE Academic and Duolingo formats with small batches,
            mock practice and Study Abroad counselling in Velachery, Chennai.
            Target scores are never guaranteed.
          </p>
        </div>

        {/* Cards grid */}
        <div className="sa-v2-ep-grid">
          {COURSES.map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}-coaching-in-chennai`}
              className="sa-v2-ep-card"
              style={{ background: c.gradient }}
              aria-label={`Learn more about ${c.label} preparation`}
            >
              {/* Arrow button badge — absolute top-right */}
              <span
                className="sa-v2-ep-card-btn"
                style={{ background: c.btnGradient }}
                aria-hidden="true"
              >
                <FiArrowUpRight className="sa-v2-ep-card-btn-icon" />
              </span>

              {/* Top row: label pill only */}
              <div className="sa-v2-ep-card-top">
                <span
                  className="sa-v2-ep-card-label"
                  style={{
                    color: c.labelColor,
                    borderColor: c.labelBorder,
                  }}
                >
                  {c.label}
                </span>
              </div>

              {/* Text content */}
              <h3 className="sa-v2-ep-card-title">{c.title}</h3>
              <p className="sa-v2-ep-card-text">{c.desc}</p>

              {/* Course image: gap on left, bleeds right */}
              <div className="sa-v2-ep-card-img-wrap">
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 403px"
                  className="sa-v2-ep-card-img"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom curved boundary spanning full width */}
      <div className="sa-v2-ep-curve sa-v2-ep-curve-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 56" fill="none" preserveAspectRatio="none">
          <path d="M0,56 C480,0 960,0 1440,56 L1440,56 L0,56 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
