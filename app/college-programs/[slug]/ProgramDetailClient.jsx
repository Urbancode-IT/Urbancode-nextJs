"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import { programs } from "../data";
import "./program-detail.css";

export default function ProgramDetailClient({ detail, program }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const modules = detail.modules;
  const active = modules[activeIndex];

  const goPrev = () => {
    setActiveIndex((i) => (i === 0 ? modules.length - 1 : i - 1));
  };

  const goNext = () => {
    setActiveIndex((i) => (i === modules.length - 1 ? 0 : i + 1));
  };

  const enquiryOptions = programs.map((p) => p.title).concat("College Programs — Help me choose");

  const themeStyle = {
    "--odb-lavender": detail.heroTint || program?.color || "#e9e2ff",
    "--odb-purple": program?.ink || "#7c5cff",
    "--odb-purple-deep": program?.ink || "#5b3fd6",
    "--odb-accent-mid": program?.color || "#8f72ff",
  };

  return (
    <div className="odb-page" style={themeStyle}>
      <section className="odb-hero-wrap">
        <div className="odb-container">
          <div className="odb-hero">
            <div className="odb-hero-copy">
              <p className="odb-breadcrumb">
                <Link href="/">Home</Link>
                <span> / </span>
                <Link href="/college-programs">College Programs</Link>
                <span> / {detail.breadcrumbLabel}</span>
              </p>
              <h1>{detail.title}</h1>
              <p className="odb-subtitle">{detail.subtitle}</p>
              <button
                type="button"
                className="odb-btn odb-btn--dark"
                onClick={() => setBookOpen(true)}
              >
                {detail.bookLabel || "Book this program"}
              </button>

              <div className="odb-stats">
                {detail.stats.map((stat) => (
                  <div key={stat.label} className="odb-stat">
                    <span className="odb-stat-label">{stat.label}</span>
                    <strong>{stat.value}</strong>
                    <span className="odb-stat-note">{stat.note}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="odb-hero-media">
              <Image
                src={detail.image}
                alt={detail.imageAlt || detail.title}
                width={560}
                height={420}
                className="odb-hero-img"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="odb-modules">
        <div className="odb-container">
          <div className="odb-modules-head">
            <h2>{detail.modulesIntro.title}</h2>
            <p>{detail.modulesIntro.subtitle}</p>
          </div>

          <div className="odb-modules-layout">
            <div className="odb-module-list" role="tablist" aria-label="Program modules">
              {modules.map((mod, index) => (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  className={`odb-module-tab${index === activeIndex ? " is-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="odb-module-letter">{mod.id}</span>
                  <span className="odb-module-text">
                    <strong>{mod.short}</strong>
                    <small>{mod.hint}</small>
                  </span>
                </button>
              ))}
            </div>

            <div className="odb-module-detail" role="tabpanel">
              <h3>{active.title}</h3>
              <ol>
                {active.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ol>
              <div className="odb-module-nav">
                <button type="button" onClick={goPrev}>
                  ← Previous
                </button>
                <button type="button" onClick={goNext}>
                  Next module →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="odb-promo">
        <div className="odb-container odb-promo-inner">
          <h2>
            {detail.promo.line1} <span>{detail.promo.line2}</span>
          </h2>
          <div className="odb-promo-actions">
            <button
              type="button"
              className="odb-btn odb-btn--purple"
              onClick={() => setBookOpen(true)}
            >
              {detail.bookLabel || "Book this program"}
            </button>
            <Link href="/college-programs" className="odb-btn odb-btn--ghost">
              Explore other programs
            </Link>
          </div>
        </div>
      </section>

      <EnquiryFormModal
        isOpen={bookOpen}
        onClose={() => setBookOpen(false)}
        isDemoMode={true}
        isSelectMode={true}
        useCourseEnquiryApi={true}
        leadPlace={`College Programs — ${program?.title || detail.title}`}
        thankYouUrl="/thankyou"
        extraOptions={enquiryOptions}
      />
    </div>
  );
}
