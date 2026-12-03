"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import "./StudyAbroadV2DreamCountry.css";

const DREAM_ASSETS = "/images/study-abroad/study-abroadv2/dream-country";
const FLAG_ASSETS = "/images/study-abroad/study-abroadv2/hero";

const COUNTRIES = [
  {
    id: "australia",
    shortName: "Australia",
    eyebrow: "Study in Australia",
    headline: "Your gateway to innovation and growth",
    btnText: "Talk to our Australia expert",
    flag: `${FLAG_ASSETS}/autralia-flag.webp`,
    bgImage: `${DREAM_ASSETS}/BDC-main.webp`,
    secondaryImage: `${DREAM_ASSETS}/BDC-secondary.webp`,
    highlights: [
      "TEQSA-regulated universities with strong research and coursework programmes.",
      "Eligible degree graduates may apply for Subclass 485 post-study work rights (verify current Home Affairs rules).",
      "Broad postgraduate choice across IT, engineering, health and business.",
      "Student visa holders have work-hour caps during study terms; verify partner rules.",
      "Structured skilled-migration pathways exist separately and are never guaranteed.",
    ],
  },
  {
    id: "usa",
    shortName: "USA",
    eyebrow: "Study in USA",
    headline: "Research universities and flexible degree structures",
    btnText: "Talk to our USA expert",
    flag: `${FLAG_ASSETS}/us-flag.webp`,
    bgImage:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=1200",
    secondaryImage:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=600",
    highlights: [
      "Access research laboratories across accredited public and private U.S. universities.",
      "F-1 students may apply for OPT and STEM OPT extensions subject to USCIS approval.",
      "Explore merit scholarships, graduate assistantships and research funding options.",
      "Flexible undergraduate curricula allowing major declaration after initial coursework.",
      "Campus career centres, internships (CPT) and interdisciplinary study tracks.",
    ],
  },
  {
    id: "uk",
    shortName: "UK",
    eyebrow: "Study in UK",
    headline: "Accelerated degrees in a historic academic hub",
    btnText: "Talk to our UK expert",
    flag: `${FLAG_ASSETS}/uk-flag.webp`,
    bgImage:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1200",
    secondaryImage:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Complete many taught master's programmes in 12 months and bachelor's degrees in 3 years.",
      "Eligible graduates may apply for the UK Graduate Route (verify current GOV.UK rules).",
      "Choose from Russell Group and modern industry-focused UK universities.",
      "Immigration Health Surcharge provides access to NHS healthcare while studying.",
      "Note current GOV.UK restrictions on student dependants for most taught courses.",
    ],
  },
  {
    id: "canada",
    shortName: "Canada",
    eyebrow: "Study in Canada",
    headline: "Co-op education and multicultural campuses",
    btnText: "Talk to our Canada expert",
    flag: `${FLAG_ASSETS}/canada-flag.webp`,
    bgImage:
      "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&q=80&w=1200",
    secondaryImage:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&q=80&w=600",
    highlights: [
      "Co-op diplomas and degrees combine classroom study with paid industry work terms.",
      "Graduates from eligible DLIs may apply for a Post-Graduation Work Permit (check IRCC field rules).",
      "Regular study permit process applies since IRCC discontinued SDS in November 2024.",
      "Safe, multicultural cities with English and French academic options.",
      "Long-term immigration depends on separate IRCC points and eligibility criteria.",
    ],
  },
  {
    id: "ireland",
    shortName: "Ireland",
    eyebrow: "Study in Ireland",
    headline: "English-speaking European tech and research hub",
    btnText: "Talk to our Ireland expert",
    flag: `${FLAG_ASSETS}/ireland-flag.webp`,
    bgImage:
      "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&q=80&w=1200",
    secondaryImage:
      "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?q=80&w=600&auto=format&fit=crop",
    highlights: [
      "Strong European presence of global technology, fintech and pharmaceutical employers.",
      "Honours bachelor's and master's graduates may check eligibility for Stamp 1G stay-back permission.",
      "English-taught degree programmes within the European Union and Eurozone.",
      "One-year master's options across data analytics, cloud computing and business.",
      "Verify IRP registration, part-time work caps and financial proof guidelines.",
    ],
  },
  {
    id: "germany",
    shortName: "Germany",
    eyebrow: "Study in Germany",
    headline: "Engineering strength and public university options",
    btnText: "Talk to our Germany expert",
    flag: `${FLAG_ASSETS}/germany-flag.webp`,
    bgImage:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=1200",
    secondaryImage:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=600",
    highlights: [
      "Many public universities charge low or no tuition fees (verify state/university fees and semester charges).",
      "Strong engineering, automotive, AI and applied science focus across TU and UAS institutions.",
      "Blocked account (Sperrkonto) financial proof required for German student visas.",
      "Eligible graduates may apply for an 18-month job-seeker residence permit.",
      "Growing selection of English-taught master's programmes plus German language value.",
    ],
  },
  {
    id: "france",
    shortName: "France",
    eyebrow: "Study in France",
    headline: "Business schools, engineering and cultural heritage",
    btnText: "Talk to our France expert",
    flag: `${FLAG_ASSETS}/france-flag.webp`,
    bgImage:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200",
    secondaryImage:
      "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&q=80&w=600",
    highlights: [
      "Internationally recognised business schools, Grande Ecoles and engineering institutes.",
      "Differentiated public tuition with Campus France and EEF application procedures.",
      "Eligible master's graduates may explore post-study APS/job-search visa options.",
      "Eligible students may apply for CAF housing assistance based on accommodation rules.",
      "Growing English-taught postgraduate options in management, luxury and technology.",
    ],
  },
  {
    id: "singapore",
    shortName: "Singapore",
    eyebrow: "Study in Singapore",
    headline: "Asian finance, technology and education hub",
    btnText: "Talk to our Singapore expert",
    flag: `${FLAG_ASSETS}/singapore-flag.webp`,
    bgImage:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=1200",
    secondaryImage:
      "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&q=80&w=600",
    highlights: [
      "Study at established public universities or accredited private and branch campuses.",
      "Regional headquarters hub for global finance, logistics and technology firms.",
      "English-medium instruction in a safe city close to India.",
      "Student's Pass required; verify work-rights eligibility before choosing public vs private institutes.",
      "MOE Tuition Grant subsidies carry specific service-bond conditions where applicable.",
    ],
  },
];

export default function StudyAbroadV2DreamCountry() {
  const [activeId, setActiveId] = useState("australia");
  const [modalOpen, setModalOpen] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const tabRefs = useRef({});
  const tabsContainerRef = useRef(null);
  const isFirstRender = useRef(true);
  const active = COUNTRIES.find((c) => c.id === activeId) || COUNTRIES[0];

  const selectCountry = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setAnimKey((k) => k + 1);
  };

  useEffect(() => {
    // Skip on initial mount so the window does not scroll down from the hero section
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const el = tabRefs.current[activeId];
    const container = tabsContainerRef.current;
    if (!el || !container) return;

    // Scroll only the tabs bar horizontally, never touching the window scroll position
    const targetLeft =
      el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeId]);

  return (
    <section
      className="sa-v2-dream"
      aria-labelledby="sa-v2-dream-title"
      id="dream-country"
    >
      <div className="sa-v2-dream-inner">
        <div className="sa-v2-dream-head">
          <h2 id="sa-v2-dream-title" className="sa-v2-dream-title">
            Benefits of your dream country
          </h2>
          <p className="sa-v2-dream-desc">
            Compare academic structures, post-study work rules and visa
            considerations across destinations with Velachery counselling
            guidance.
          </p>
        </div>

        <div className="sa-v2-dream-card">
          <div className="sa-v2-dream-card-bg-stack" aria-hidden="true">
            {COUNTRIES.map((c) => (
              <Image
                key={`bg-${c.id}`}
                src={c.bgImage}
                alt=""
                fill
                sizes="(max-width: 1240px) 100vw, 1240px"
                className={`sa-v2-dream-card-bg${
                  c.id === activeId ? " is-active" : ""
                }`}
                unoptimized={c.bgImage.startsWith("http")}
                priority={c.id === "australia"}
              />
            ))}
          </div>
          <span className="sa-v2-dream-card-shade" aria-hidden="true" />

          <div className="sa-v2-dream-card-content">
            <div
              ref={tabsContainerRef}
              className="sa-v2-dream-tabs"
              role="tablist"
              aria-label="Dream country"
            >
              {COUNTRIES.map((c) => {
                const isActive = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    ref={(node) => {
                      tabRefs.current[c.id] = node;
                    }}
                    className={`sa-v2-dream-tab${isActive ? " is-active" : ""}`}
                    onClick={() => selectCountry(c.id)}
                  >
                    <Image
                      src={c.flag}
                      alt=""
                      width={24}
                      height={24}
                      className="sa-v2-dream-tab-flag"
                    />
                    <span>{c.shortName}</span>
                  </button>
                );
              })}
            </div>

            <div key={animKey} className="sa-v2-dream-panel">
              <p className="sa-v2-dream-eyebrow">{active.eyebrow}</p>
              <h3 className="sa-v2-dream-headline">{active.headline}</h3>

              <ul className="sa-v2-dream-points">
                {active.highlights.map((text, idx) => (
                  <li
                    key={text}
                    className="sa-v2-dream-point"
                    style={{ "--sa-dream-i": idx }}
                  >
                    <span className="sa-v2-dream-tick" aria-hidden="true">
                      ✓
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="sa-v2-dream-cta"
                onClick={() => setModalOpen(true)}
              >
                {active.btnText}
              </button>
            </div>

            <div className="sa-v2-dream-secondary" aria-hidden="true">
              <div className="sa-v2-dream-secondary-glass" />
              <div className="sa-v2-dream-secondary-frame">
                {COUNTRIES.map((c) => (
                  <Image
                    key={`sec-${c.id}`}
                    src={c.secondaryImage}
                    alt=""
                    fill
                    sizes="240px"
                    className={`sa-v2-dream-secondary-img${
                      c.id === activeId ? " is-active" : ""
                    }`}
                    unoptimized={c.secondaryImage.startsWith("http")}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <EnquiryFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        courseName={`Study in ${active.shortName}`}
        leadPlace={`Study Abroad V2 dream country — ${active.shortName}`}
      />
    </section>
  );
}
