"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import { programs } from "../data";
import "./program-detail.css";

function FooterSocials() {
  return (
    <div className="odb-footer-socials">
      <a href="https://x.com/urbancode_edutech" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on X">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a href="https://www.facebook.com/profile.php?id=61563183054002" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on Facebook">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
        </svg>
      </a>
      <a href="https://www.instagram.com/urbancode_edutech/" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on Instagram">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
        </svg>
      </a>
      <a href="https://www.linkedin.com/company/urbanc0de" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on LinkedIn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.5 9H4V20h2.5V9zM5.2 4C4.3 4 3.6 4.7 3.6 5.6S4.3 7.2 5.2 7.2 6.8 6.5 6.8 5.6 6.1 4 5.2 4zM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20H11V9h2.4v1.5c.4-.7 1.3-1.8 3.2-1.8 2.3 0 4 1.5 4 4.8V20z" />
        </svg>
      </a>
    </div>
  );
}

export default function ProgramDetailClient({ detail, program }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const modules = detail.modules;
  const active = modules[activeIndex];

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
                  <Link href="/">Home</Link>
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

      <footer className="odb-footer">
        <div className="odb-footer-top">
          <div>
            <Image
              src="/images/home/logo.png"
              alt="Urbancode"
              width={172}
              height={38}
              className="odb-footer-logo"
            />
            <FooterSocials />
          </div>
          <div>
            <p className="odb-footer-tagline">
              We design powerful digital experiences. From responsive websites to intuitive mobile apps, we turn your ideas into products that grow your business.
            </p>
            <Link href="/courses-categories" className="odb-footer-cta">
              Explore Our Services
            </Link>
          </div>
        </div>
        <div className="odb-footer-bottom">
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <p>© 2026 Urbancode. All rights reserved.</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </footer>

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
