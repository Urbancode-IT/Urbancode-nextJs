"use client";

import Image from "next/image";
import Link from "next/link";
import { practiceCrumbs } from "./practiceLibraryData";
import {
  completionCriteria,
  outcomesHero,
  placementModel,
} from "./studentOutcomesData";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/poppins/400.css";
import "./student-outcomes.css";

function FooterSocials() {
  return (
    <div className="out-footer-socials">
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

function padNum(n) {
  return String(n).padStart(2, "0");
}

export default function StudentOutcomesClient() {
  return (
    <div className="out-page" id="top">
      <nav className="out-crumbs" aria-label="Curriculum sections">
        {practiceCrumbs.map((item) => {
          const current = item.label === "Student Outcomes";
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`out-crumb${current ? " is-current" : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <section className="out-hero" aria-label={outcomesHero.title}>
        <h1>
          Student Outcomes &amp; Completion
          <br />
          Criteria
        </h1>
        <p>{outcomesHero.lead}</p>
      </section>

      <section className="out-criteria" aria-label={completionCriteria.title}>
        <div className="out-criteria-copy">
          <span>{completionCriteria.index}</span>
          <h2>{completionCriteria.title}</h2>
          <p>{completionCriteria.lead}</p>
        </div>
        <ol className="out-criteria-list">
          {completionCriteria.items.map((item, index) => (
            <li key={item}>
              <strong>{padNum(index + 1)}</strong>
              <p>{item}</p>
              <span className="out-check" aria-hidden="true">
                ✓
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="out-model" aria-label={placementModel.title}>
        <div className="out-model-copy">
          <span>{placementModel.index}</span>
          <h2>
            Placement-Ready
            <br />
            Model
          </h2>
        </div>
        <ol className="out-model-list">
          {placementModel.steps.map((step, index) => (
            <li key={step}>
              <div>
                <span>{padNum(index + 1)}</span>
                <strong>{step}</strong>
              </div>
              {index < placementModel.steps.length - 1 ? <em aria-hidden="true">→</em> : null}
            </li>
          ))}
        </ol>
      </section>

      <footer className="out-footer">
        <div className="out-footer-top">
          <div>
            <Image
              src="/images/home/logo.png"
              alt="Urbancode"
              width={172}
              height={38}
              className="out-footer-logo"
            />
            <FooterSocials />
          </div>
          <div>
            <p className="out-footer-tagline">
              We design powerful digital experiences. From responsive websites to intuitive mobile apps, we turn your ideas into products that grow your business.
            </p>
            <Link href="/courses-categories" className="out-footer-cta">
              Explore Our Services
            </Link>
          </div>
        </div>
        <div className="out-footer-bottom">
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <p>© 2026 Urbancode. All rights reserved.</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
