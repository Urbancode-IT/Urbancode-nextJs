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
  const [activeDay, setActiveDay] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const listRef = useRef(null);
  const tabRefs = useRef([]);
  const detailBodyRef = useRef(null);
  const modules = detail.modules;
  const active = modules[activeIndex];
  const days = active.days || [];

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

  useEffect(() => {
    setActiveDay(0);
    detailBodyRef.current?.scrollTo({ top: 0 });
  }, [activeIndex]);

  const goPrev = () => {
    setActiveIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    setActiveIndex((i) => Math.min(modules.length - 1, i + 1));
  };

  const showDay = (index) => {
    setActiveDay(index);
    detailBodyRef.current?.scrollTo({ top: 0 });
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

          <div className={`odb-modules-layout${active.days?.length ? " has-outer-nav" : ""}`}>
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

            {days.length ? (
              <button
                type="button"
                className="odb-outer-arrow odb-outer-arrow--prev"
                onClick={goPrev}
                disabled={activeIndex === 0}
                aria-label="Previous module"
              >
                ←
              </button>
            ) : null}

            <div className="odb-module-detail" role="tabpanel">
              <div className="odb-module-detail-body" ref={detailBodyRef}>
                {days.length ? (
                  <div className="odb-detail-meta">
                    <span className="odb-module-badge">
                      {active.kicker || `Module ${active.id}`}
                    </span>
                    <div className="odb-day-tabs" role="tablist" aria-label="Bootcamp days">
                      {days.map((day, index) => (
                        <button
                          key={day.label}
                          type="button"
                          role="tab"
                          aria-selected={index === activeDay}
                          className={`odb-day-tab${index === activeDay ? " is-active" : ""}`}
                          onClick={() => showDay(index)}
                        >
                          {day.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="odb-module-kicker">
                    {active.kicker || `Module ${active.id}`}
                  </p>
                )}
                <h3>{active.title}</h3>
                {active.subtitle ? <p className="odb-module-sub">{active.subtitle}</p> : null}
                {days.length ? (
                  days.map((day, index) => (
                    <section
                      key={day.label}
                      id={`odb-day-panel-${active.id}-${index}`}
                      role="tabpanel"
                      hidden={index !== activeDay}
                      aria-label={`${active.title} ${day.label}`}
                      className="odb-day-panel"
                    >
                      <h4>{day.title}</h4>
                      {day.summary ? <p className="odb-day-summary">{day.summary}</p> : null}
                      <ol>
                        {day.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ol>
                    </section>
                  ))
                ) : (
                  <ol>
                    {(active.points || []).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ol>
                )}
              </div>
              {days.length ? (
                <div className="odb-module-nav odb-bootcamp-nav">
                  <div className="odb-day-pager" role="group" aria-label="Bootcamp days">
                    <button
                      type="button"
                      className="odb-arrow-btn"
                      onClick={() => showDay(Math.max(0, activeDay - 1))}
                      disabled={activeDay === 0}
                      aria-label="Previous day"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="odb-arrow-btn"
                      onClick={() => showDay(Math.min(days.length - 1, activeDay + 1))}
                      disabled={activeDay === days.length - 1}
                      aria-label="Next day"
                    >
                      →
                    </button>
                  </div>
                </div>
              ) : (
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
              )}
            </div>

            {days.length ? (
              <button
                type="button"
                className="odb-outer-arrow odb-outer-arrow--next"
                onClick={goNext}
                disabled={activeIndex === modules.length - 1}
                aria-label="Next module"
              >
                →
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {detail.faqs?.length ? (
        <section className="odb-faq" aria-labelledby="odb-faq-title">
          <div className="odb-container">
            <h2 id="odb-faq-title">Questions students ask</h2>
            <div className="odb-faq-list">
              {detail.faqs.map((item) => (
                <details key={item.question} className="odb-faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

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
