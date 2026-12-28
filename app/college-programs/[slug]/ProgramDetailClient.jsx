"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import MinimalSiteFooter from "@/app/components/footer/MinimalSiteFooter";
import { programs } from "../data";
import "./program-detail.css";

export default function ProgramDetailClient({ detail, program }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const listRef = useRef(null);
  const tabRefs = useRef([]);
  const modules = detail.modules;
  const active = modules[activeIndex];

  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[activeIndex];
    if (!list || !tab) return;

    const listRect = list.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();

    if (tabRect.top < listRect.top) {
      list.scrollTo({
        top: list.scrollTop - (listRect.top - tabRect.top) - 8,
        behavior: "smooth",
      });
    } else if (tabRect.bottom > listRect.bottom) {
      list.scrollTo({
        top: list.scrollTop + (tabRect.bottom - listRect.bottom) + 8,
        behavior: "smooth",
      });
    }
  }, [activeIndex]);

  const goPrev = () => {
    setActiveIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    setActiveIndex((i) => Math.min(modules.length - 1, i + 1));
  };

  const enquiryOptions = programs.map((p) => p.title).concat("College Programs — Help me choose");

  const themeStyle = {
    "--odb-lavender": detail.heroTint || "#e9e2ff",
    "--odb-purple": detail.accent || "#7c5cff",
    "--odb-purple-deep": detail.accentDeep || "#6d4dff",
    "--odb-tab": detail.tabColor || detail.accent || "#8b74f0",
    "--odb-tab-from": detail.tabFrom || detail.accent || "#6b3fa8",
    "--odb-tab-to": detail.tabTo || detail.tabColor || "#b9a1db",
  };

  return (
    <div className="odb-page" style={themeStyle}>
      <section className="odb-hero-wrap">
        <div className="odb-container">
          <div className="odb-hero">
            <div className="odb-hero-top">
              <div className="odb-hero-copy">
                <p className="odb-breadcrumb">
                  <Link href="/college-programs" className="odb-breadcrumb-back">
                    <span aria-hidden="true">←</span>
                    College Programs
                  </Link>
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
              </div>

              <div className="odb-hero-media">
                <Image
                  src={detail.image}
                  alt={detail.imageAlt || detail.title}
                  width={1000}
                  height={667}
                  sizes="1000px"
                  quality={90}
                  className="odb-hero-img"
                  priority
                  unoptimized
                />
              </div>
            </div>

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
        </div>
      </section>

      <section className="odb-modules">
        <div className="odb-container">
          <div className="odb-modules-head">
            <h2>{detail.modulesIntro.title}</h2>
            <p>{detail.modulesIntro.subtitle}</p>
          </div>

          <div className="odb-modules-layout">
            <div
              ref={listRef}
              className="odb-module-list"
              role="tablist"
              aria-label="Program modules"
            >
              {modules.map((mod, index) => (
                <button
                  key={mod.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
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
              <div className="odb-module-detail-body">
                <p className="odb-module-kicker">
                  {active.kicker || `Module ${active.id}`}
                </p>
                <h3>{active.title}</h3>
                {active.subtitle ? <p className="odb-module-sub">{active.subtitle}</p> : null}
                <ol>
                  {active.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ol>
              </div>
              <div className="odb-module-nav">
                <button type="button" onClick={goPrev} disabled={activeIndex === 0}>
                  {detail.prevLabel || "← Previous"}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={activeIndex === modules.length - 1}
                >
                  {detail.nextLabel || "Next module →"}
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

      <MinimalSiteFooter
        tagline={detail.footer || detail.seoDescription || detail.subtitle}
        cta="Explore Other Programs"
        exploreHref="/college-programs"
      />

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
