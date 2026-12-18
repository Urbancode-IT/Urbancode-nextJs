"use client";

import Link from "next/link";
import MinimalSiteFooter from "@/app/components/footer/MinimalSiteFooter";
import { practiceCrumbs } from "./practiceLibraryData";
import {
  completionCriteria,
  outcomesFooter,
  outcomesHero,
  placementModel,
} from "./studentOutcomesData";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/poppins/400.css";
import "./student-outcomes.css";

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

      <MinimalSiteFooter
        tagline={outcomesFooter.tagline}
        cta={outcomesFooter.cta}
        exploreHref={outcomesFooter.href}
      />
    </div>
  );
}
