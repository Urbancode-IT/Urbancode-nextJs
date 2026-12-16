"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  allocationTables,
  crumbLinks,
  curriculumHero,
  curriculumIntro,
  curriculumStats,
  learnSlides,
  mockRounds,
  practiceRoutine,
  studentOutcomesPath,
  weekPlans,
} from "./curriculumData";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/poppins/400.css";
import "./curriculum.css";

function FooterSocials() {
  return (
    <div className="cur-footer-socials">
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

export default function CurriculumClient() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState(null);
  const [slideDir, setSlideDir] = useState(1);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const [pillMotion, setPillMotion] = useState(false);
  const [weekIndex, setWeekIndex] = useState(0);
  const tabsRef = useRef(null);
  const week = weekPlans[weekIndex];

  const selectSlide = (next, dir) => {
    if (next === slideIndex) return;
    setLeavingIndex(slideIndex);
    setSlideDir(dir);
    setSlideIndex(next);
  };

  const goSlide = (dir) => {
    selectSlide((slideIndex + dir + learnSlides.length) % learnSlides.length, dir);
  };

  useLayoutEffect(() => {
    const root = tabsRef.current;
    if (!root) return undefined;
    const placePill = () => {
      const button = root.querySelectorAll("button")[slideIndex];
      if (!button) return;
      setPill({ x: button.offsetLeft, w: button.offsetWidth });
    };
    placePill();
    const frame = window.requestAnimationFrame(() => setPillMotion(true));
    window.addEventListener("resize", placePill);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", placePill);
    };
  }, [slideIndex]);

  useEffect(() => {
    if (leavingIndex === null) return undefined;
    const timer = window.setTimeout(() => setLeavingIndex(null), 900);
    return () => window.clearTimeout(timer);
  }, [leavingIndex, slideIndex]);

  return (
    <div className="cur-page" id="top">
      <nav className="cur-crumbs" aria-label="Curriculum sections">
        {crumbLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`cur-crumb${item.current ? " is-current" : ""}`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <section className="cur-hero" aria-label="Curriculum hero">
        <Image
          src="/images/college-programs/curriculum/hero.jpg"
          alt="Student working on placement training"
          fill
          priority
          className="cur-hero-img"
          sizes="(max-width: 1440px) 100vw, 1368px"
          quality={90}
        />
        <div className="cur-hero-overlay" />
        <div className="cur-hero-copy">
          <div className="cur-hero-tags">
            {curriculumHero.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <h1>{curriculumHero.title}</h1>
          <div className="cur-hero-bottom">
            <p>{curriculumHero.subtitle}</p>
            <div className="cur-hero-chips">
              {curriculumHero.chips.map((chip) => (
                <a key={chip.label} href={chip.href}>
                  {chip.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="cur-body">
        <section className="cur-intro">
          <p>
            <span>{curriculumIntro.lead}</span> {curriculumIntro.rest}
          </p>
        </section>

        <section className="cur-stats-row">
          <div className="cur-stat-photos">
            <div className="cur-stat-photo cur-stat-photo--sm">
              <Image
                src="/images/college-programs/curriculum/laptop.jpg"
                alt="Student coding"
                fill
                sizes="112px"
                quality={90}
              />
            </div>
            <div className="cur-stat-photo cur-stat-photo--lg">
              <Image
                src="/images/college-programs/curriculum/students.jpg"
                alt="Students practising"
                fill
                sizes="176px"
                quality={90}
              />
            </div>
          </div>
          <div className="cur-stats">
            {curriculumStats.map((stat) => (
              <div key={stat.label} className="cur-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          className={`cur-learn ${slideDir > 0 ? "is-forward" : "is-back"}`}
          aria-label="Learning process"
        >
          <div className="cur-learn-copy">
            <div
              className={`cur-learn-tabs${pill.w ? " is-ready" : ""}${pillMotion ? " is-animated" : ""}`}
              role="tablist"
              aria-label="Learn practise perform"
              ref={tabsRef}
            >
              <span
                className="cur-learn-pill"
                aria-hidden="true"
                style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
              />
              {learnSlides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={index === slideIndex}
                  className={index === slideIndex ? "is-active" : ""}
                  onClick={() => selectSlide(index, index > slideIndex ? 1 : -1)}
                >
                  {item.tab}
                </button>
              ))}
            </div>
            <div className="cur-learn-stage">
              {learnSlides.map((item, index) => (
                <div
                  key={item.id}
                  className={`cur-learn-panel${index === slideIndex ? " is-active" : ""}${index === leavingIndex ? " is-leaving" : ""}`}
                  aria-hidden={index !== slideIndex}
                >
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <div className="cur-learn-nav">
              <button type="button" className="cur-learn-prev" onClick={() => goSlide(-1)} aria-label="Previous">
                ←
              </button>
              <button type="button" className="cur-learn-next" onClick={() => goSlide(1)} aria-label="Next">
                →
              </button>
              <div className="cur-learn-dots" aria-hidden="true">
                {learnSlides.map((item, index) => (
                  <span key={item.id} className={index === slideIndex ? "is-active" : ""} />
                ))}
              </div>
            </div>
          </div>
          <div className="cur-learn-media">
            {learnSlides.map((item, index) => (
              <div
                key={item.id}
                className={`cur-learn-frame${index === slideIndex ? " is-active" : ""}${index === leavingIndex ? " is-leaving" : ""}`}
                aria-hidden={index !== slideIndex}
              >
                <div className="cur-learn-main">
                  <Image
                    src={item.main}
                    alt={item.mainAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 496px"
                    quality={90}
                    priority
                  />
                </div>
                <div className="cur-learn-side">
                  <Image src={item.side} alt={item.sideAlt} fill sizes="174px" quality={90} priority />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cur-structure">
          <div className="cur-structure-head">
            <h2>
              Program Structure &amp;
              <br />
              Allocation
            </h2>
            <p>
              Recommended schedule: 4 hours/day × 30 days. Training combines concept explanation, guided practice, independent problem solving, assessments and interview preparation.
            </p>
          </div>

          <div className="cur-structure-cards">
            <article className="cur-routine">
              <div className="cur-routine-photo">
                <Image
                  src="/images/college-programs/curriculum/laptop.jpg"
                  alt="Daily coding practice"
                  fill
                  sizes="328px"
                  quality={90}
                />
              </div>
              <div className="cur-routine-copy">
                <span className="cur-pill">Daily Practice Routine</span>
                <ul>
                  {practiceRoutine.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      <span>{item.flow}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="cur-photo-card">
              <Image
                src="/images/college-programs/curriculum/students.jpg"
                alt="Classroom delivery"
                fill
                sizes="274px"
                quality={90}
              />
              <span className="cur-card-tag">Delivery</span>
              <p>classroom or lab sessions, 4 hours per day for 30 days</p>
            </article>

            <article className="cur-photo-card">
              <Image
                src="/images/college-programs/curriculum/hero.jpg"
                alt="Individual practice"
                fill
                sizes="274px"
                quality={90}
              />
              <span className="cur-card-tag">Mode of practice</span>
              <p>individual problem solving with trainer review</p>
            </article>
          </div>
        </section>

        <section className="cur-tables">
          {allocationTables.map((table) => (
            <div key={table.id} className="cur-table" id={table.id}>
              <p className="cur-table-kicker">{table.label}</p>
              <p className="cur-table-num">100</p>
              <p className="cur-table-unit">{table.unit}</p>
              <ul>
                {table.rows.map(([name, count]) => (
                  <li key={name}>
                    <span>{name}</span>
                    <strong>{count}</strong>
                  </li>
                ))}
              </ul>
              <div className="cur-table-total">
                <span>Total</span>
                <strong>100</strong>
              </div>
            </div>
          ))}
        </section>

        <section className="cur-schedule" id="schedule">
          <h2>
            30-Day schedule at a
            <br />
            glance
          </h2>
          <div className="cur-schedule-grid">
            <div className="cur-weeks">
              {weekPlans.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`cur-week${index === weekIndex ? " is-active" : ""}`}
                  onClick={() => setWeekIndex(index)}
                >
                  {index === weekIndex ? <span className="cur-week-dash" aria-hidden="true" /> : null}
                  <strong>{item.title}</strong>
                  <small>{item.days}</small>
                </button>
              ))}
              <p>
                The week-wise split is indicative. Trainers may re-balance days based on the batch&apos;s starting level, provided all 300 items and the final mock placement are completed within the 30-day program.
              </p>
            </div>
            <div className="cur-week-detail">
              <div className="cur-week-photo">
                <Image
                  src="/images/college-programs/curriculum/hero.jpg"
                  alt={`${week.title} practice`}
                  fill
                  sizes="272px"
                  quality={90}
                />
                <div className="cur-week-badge">
                  <strong>{week.title}</strong>
                  <span>{week.days}</span>
                </div>
              </div>
              <dl>
                <div>
                  <dt>Coding Focus</dt>
                  <dd>{week.coding}</dd>
                </div>
                <div>
                  <dt>Aptitude Focus</dt>
                  <dd>{week.aptitude}</dd>
                </div>
                <div>
                  <dt>Technical Focus</dt>
                  <dd>{week.technical}</dd>
                </div>
                <div>
                  <dt>Assessment</dt>
                  <dd>{week.assessment}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="cur-mock">
          <div className="cur-mock-head">
            <div>
              <span className="cur-mock-badge">Mock Placement</span>
              <h2>
                Final mock placement-Round
                <br />
                structure
              </h2>
            </div>
            <p>
              Each round is followed by individual feedback covering what went well, what was missed and the specific subtopics to revise before the actual campus drive.
            </p>
          </div>
          <ol className="cur-mock-rounds">
            {mockRounds.map((round, index) => (
              <li key={round.n}>
                <span className={`cur-mock-num${index === mockRounds.length - 1 ? " is-last" : ""}`}>
                  {round.n}
                </span>
                <article>
                  <strong>{round.time}</strong>
                  <h3>{round.title}</h3>
                  <em>What is evaluated</em>
                  <p>{round.detail}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="cur-outcomes" id="outcomes">
          <div className="cur-outcomes-photo">
            <Image
              src="/images/college-programs/curriculum/students.jpg"
              alt="Students completing the program"
              fill
              sizes="(max-width: 900px) 100vw, 658px"
              quality={90}
            />
            <span>300 curated items</span>
          </div>
          <div className="cur-outcomes-panel">
            <span className="cur-outcomes-tag">Student Outcomes</span>
            <h2>Student Outcomes &amp; Completion Criteria</h2>
            <p>A student is considered placement-ready on completing all six criteria below.</p>
            <div className="cur-outcomes-foot">
              <div>
                <strong>PLACEMENT-READY MODEL</strong>
                <span>Concept → Practice → Timed Test → Debug → Explain → Interview → Improve</span>
              </div>
              <div className="cur-outcomes-actions">
                <a href={studentOutcomesPath} className="cur-outcomes-btn">
                  View Outcomes
                </a>
                <a href={studentOutcomesPath} className="cur-outcomes-arrow" aria-label="View outcomes">
                  ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="cur-footer">
        <div className="cur-footer-top">
          <div>
            <Image
              src="/images/home/logo.png"
              alt="Urbancode"
              width={172}
              height={38}
              className="cur-footer-logo"
            />
            <FooterSocials />
          </div>
          <div>
            <p className="cur-footer-tagline">
              We design powerful digital experiences. From responsive websites to intuitive mobile apps, we turn your ideas into products that grow your business.
            </p>
            <Link href="/courses-categories" className="cur-footer-cta">
              Explore Our Services
            </Link>
          </div>
        </div>
        <div className="cur-footer-bottom">
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <p>© 2026 Urbancode. All rights reserved.</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
