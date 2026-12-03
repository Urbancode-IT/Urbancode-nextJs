"use client";

import { useState } from "react";
import Link from "next/link";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import { FaArrowRight } from "react-icons/fa";
import "./InterviewPage.css";

function renderFormattedText(text = "") {
  const str = String(text || "");
  const tokens = str.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={idx} className="iq-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

const PRACTICAL_PILLARS = [
  {
    title: "Live Debugging & Trap Scenarios",
    desc: "Trainers walk through edge-case failures, optimization pitfalls, and live troubleshooting instead of slide-only theory.",
  },
  {
    title: "Real Project Architecture Reviews",
    desc: "Learn to explain design trade-offs, performance metrics, and real project workflows confidently to senior interviewers.",
  },
  {
    title: "1-on-1 Mock Technical & HR Panels",
    desc: "Practise technical and behavioral interviews in Tamil & English with actionable feedback on technical depth and clarity.",
  },
  {
    title: "Resume, Portfolio & Recruiter Prep",
    desc: "Align your GitHub/capstone portfolio, ATS resume keywords, and interview storytelling with hiring manager expectations.",
  },
];

export default function InterviewDetailClient({ entry, related = [] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="iq-root">
      {/* Hero */}
      <section className="iq-hero">
        <div className="iq-container">
          <nav className="iq-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/interview-questions">Interview Questions</Link>
            <span>/</span>
            <span>{entry.title}</span>
          </nav>

          <h1 className="iq-title">
            {entry.title} Interview Questions &amp; Practical Preparation Guide
          </h1>
          <p className="iq-subtitle">
            Go beyond textbook definitions with {entry.questions.length} uncommon, scenario-based {entry.title} interview questions frequently asked to filter real practitioners. At Urbancode Edutech, we train learners for interviews practically—through live debugging labs, project walkthroughs, and 1-on-1 mock panels in Velachery, Pallikaranai, Tirunelveli, and live online.
          </p>

          <div className="iq-actions">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="iq-btn-primary"
            >
              Book Free Mock Interview &amp; Demo <FaArrowRight />
            </button>
            <Link href={entry.coursePath} className="iq-btn-secondary">
              Explore {entry.title} Course
            </Link>
          </div>
        </div>
      </section>

      {/* How Urbancode Trains Practically */}
      <section className="iq-section iq-section-soft">
        <div className="iq-container">
          <div className="iq-sec-head">
            <p className="iq-sec-eyebrow">Practical Interview Readiness</p>
            <h2 className="iq-sec-title">
              How Urbancode Trains You Practically for {entry.title} Interviews
            </h2>
            <p className="iq-sec-desc">
              Technical panels rarely reject candidates over basic definitions—they test edge cases, production mistakes, and how you diagnose real issues. Every {entry.title} batch integrates practical interview preparation into hands-on training.
            </p>
          </div>

          <div className="iq-pillars-grid">
            {PRACTICAL_PILLARS.map((pillar, i) => (
              <div className="iq-pillar-card" key={pillar.title}>
                <span className="iq-pillar-num">0{i + 1}</span>
                <h3 className="iq-pillar-title">{pillar.title}</h3>
                <p className="iq-pillar-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Unique Interview Q&As */}
      <section className="iq-section">
        <div className="iq-container">
          <div className="iq-sec-head">
            <p className="iq-sec-eyebrow">Real Scenario Questions</p>
            <h2 className="iq-sec-title">
              Top {entry.questions.length} {entry.title} Interview Questions &amp; Detailed Answers
            </h2>
            <p className="iq-sec-desc">
              Review each edge-case scenario carefully and practise explaining the root cause and fix in your own words during mock interviews.
            </p>
          </div>

          <div className="iq-qa-stack">
            {entry.questions.map((item, idx) => (
              <article className="iq-qa-card" key={idx}>
                <div className="iq-qa-head">
                  <span className="iq-qa-num">Q{idx + 1}</span>
                  <h3 className="iq-qa-question">
                    {renderFormattedText(item.q)}
                  </h3>
                </div>
                <p className="iq-qa-answer">{renderFormattedText(item.a)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Interview Prep Guides */}
      {related.length > 0 && (
        <section className="iq-section iq-section-soft">
          <div className="iq-container">
            <div className="iq-sec-head">
              <p className="iq-sec-eyebrow">Keep Practising</p>
              <h2 className="iq-sec-title">Related Interview Question Guides</h2>
            </div>

            <div className="iq-hub-grid">
              {related.map((rel) => (
                <Link href={rel.href} key={rel.slug} className="iq-hub-card">
                  <div>
                    <span className="iq-hub-tag">{rel.categoryName}</span>
                    <h3 className="iq-hub-title">{rel.linkText}</h3>
                    <p className="iq-hub-meta">
                      {rel.questions.length} Practical Scenario Questions
                    </p>
                  </div>
                  <span className="iq-hub-cta">
                    View Guide <FaArrowRight />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Lead Banner */}
      <section className="iq-cta-section">
        <div className="iq-cta-card">
          <h2 className="iq-cta-title">
            Practise {entry.title} With Live Mentors &amp; Mock Interviews
          </h2>
          <p className="iq-cta-desc">
            Attend a free demo session in Velachery, Pallikaranai, Tirunelveli or live online. Review the complete{" "}
            <Link href={entry.coursePath} style={{ color: "#4ade80", textDecoration: "underline" }}>
              {entry.title} course curriculum
            </Link>{" "}
            or browse{" "}
            <Link href={entry.categoryPath} style={{ color: "#4ade80", textDecoration: "underline" }}>
              related programs in Chennai
            </Link>
            .
          </p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="iq-btn-primary"
          >
            Book Free Demo &amp; Mock Interview <FaArrowRight />
          </button>
        </div>
      </section>

      <EnquiryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        courseName={entry.title}
        isSelectMode={false}
        leadPlace={`Interview Guide — ${entry.title}`}
      />
    </main>
  );
}
