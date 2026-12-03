"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import { FaArrowRight } from "react-icons/fa";
import "./InterviewPage.css";

const PRACTICAL_PILLARS = [
  {
    title: "Live Debugging & Edge-Case Drills",
    desc: "Instead of memorizing textbook definitions, learners debug actual code bugs, SQL traps, and architecture failures inside timed classroom labs.",
  },
  {
    title: "Real Project Walkthroughs",
    desc: "Practise explaining trade-offs, database indexes, API security, and deployment workflows directly from your GitHub portfolio.",
  },
  {
    title: "1-on-1 Mock Technical Panels",
    desc: "Working software engineers conduct realistic mock interviews in Tamil and English with detailed feedback on weak spots.",
  },
  {
    title: "ATS Resume & Hiring Preparation",
    desc: "Structured resume reviews, HR negotiation coaching, and interview readiness checks before attending recruiter drives.",
  },
];

export default function InterviewHubClient({ entries = [] }) {
  const [query, setQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.shortLabel.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q)
    );
  }, [entries, query]);

  return (
    <main className="iq-root">
      <section className="iq-hero">
        <div className="iq-container">
          <nav className="iq-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Interview Questions &amp; Practical Prep</span>
          </nav>

          <h1 className="iq-title">
            IT &amp; Career Interview Questions — Practical Preparation Guides
          </h1>
          <p className="iq-subtitle">
            Explore 820+ real, uncommon, scenario-driven interview questions across 82 courses at Urbancode Edutech. At Urbancode, we train students for technical and HR interviews practically—helping learners in Velachery, Pallikaranai, Tirunelveli, and live online crack tough follow-up rounds confidently.
          </p>

          <div className="iq-actions">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="iq-btn-primary"
            >
              Book Free Mock Interview &amp; Demo <FaArrowRight />
            </button>
            <Link href="/courses-categories" className="iq-btn-secondary">
              Explore All Courses
            </Link>
          </div>
        </div>
      </section>

      <section className="iq-section iq-section-soft">
        <div className="iq-container">
          <div className="iq-sec-head">
            <p className="iq-sec-eyebrow">How Urbancode Trains You</p>
            <h2 className="iq-sec-title">We Train for Interviews Practically</h2>
            <p className="iq-sec-desc">
              Recruiters filter candidates out using edge cases, debugging traps, and production trade-offs that textbook notes skip. Every batch at Urbancode weaves practical interview drills into daily hands-on sessions.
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

      <section className="iq-section">
        <div className="iq-container">
          <div className="iq-sec-head">
            <p className="iq-sec-eyebrow">All 82 Courses</p>
            <h2 className="iq-sec-title">Browse Course-Specific Interview Guides</h2>
          </div>

          <div className="iq-search-wrap">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search course (e.g. Generative AI, MERN, Playwright, SAP, Medical Coding...)"
              className="iq-search-input"
              aria-label="Search interview question guides"
            />
          </div>

          <div className="iq-hub-grid">
            {filtered.map((item) => (
              <Link href={item.href} key={item.slug} className="iq-hub-card">
                <div>
                  <span className="iq-hub-tag">{item.categoryName}</span>
                  <h3 className="iq-hub-title">{item.linkText}</h3>
                  <p className="iq-hub-meta">
                    {item.questions.length} Unique Practical Scenario Q&amp;As
                  </p>
                </div>
                <span className="iq-hub-cta">
                  Read Questions &amp; Answers <FaArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="iq-cta-section">
        <div className="iq-cta-card">
          <h2 className="iq-cta-title">Want Hands-On Mock Interview Feedback?</h2>
          <p className="iq-cta-desc">
            Join a live practical demo session and speak with our Chennai &amp; Tirunelveli mentors about mock interview preparation, project portfolios, and batch schedules.
          </p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="iq-btn-primary"
          >
            Book Free Demo &amp; Counselling <FaArrowRight />
          </button>
        </div>
      </section>

      <EnquiryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        courseName="Help me choose my course"
        isSelectMode={true}
        leadPlace="Interview Questions Hub"
      />
    </main>
  );
}
