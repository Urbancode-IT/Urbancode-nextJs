"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import "./StudyAbroadV2MbbsCountries.css";

const MBBS_COUNTRY_ASSETS = "/images/study-abroad/study-abroadv2/mbbs-country";
const FLAG_ASSETS = "/images/study-abroad/study-abroadv2/hero";
const GAP = 14;
const MOBILE_MQ = "(max-width: 900px)";

const COUNTRIES = [
  {
    id: "russia",
    name: "Russia",
    desc: "Established public medical universities with English-medium tracks at selected institutions. Check current NMC FMGL compliance and internship terms.",
    image: `${MBBS_COUNTRY_ASSETS}/russia-mbbs.png`,
    flag: `${FLAG_ASSETS}/russia-flag.webp`,
  },
  {
    id: "georgia",
    name: "Georgia",
    desc: "European-credit medical programmes offered in English at select universities; verify duration, clinical internship rules and NMC eligibility.",
    image: `${MBBS_COUNTRY_ASSETS}/georgia-mbbs.jpg`,
    flag: `${FLAG_ASSETS}/georgia-flag.webp`,
  },
  {
    id: "romania",
    name: "Romania",
    desc: "EU-member medical universities offering English-taught MD tracks with higher entry competition; verify licensing rules and living costs.",
    image: `${MBBS_COUNTRY_ASSETS}/romania-mbbs.png`,
    flag: `${FLAG_ASSETS}/romania-flag.webp`,
  },
  {
    id: "ukraine",
    name: "Ukraine",
    desc: "Review current Government of India travel advisories, campus operational status and NMC compliance carefully before considering applications.",
    image: `${MBBS_COUNTRY_ASSETS}/ukraine-mbbs.png`,
    flag: `${FLAG_ASSETS}/ukraine-flag.webp`,
  },
  {
    id: "kyrgyzstan",
    name: "Kyrgyzstan",
    desc: "Lower-cost medical universities with English-medium cohorts; check individual university accreditation, hospital rotations and NMC FMGL rules.",
    image: `${MBBS_COUNTRY_ASSETS}/Kyrgyzstan-mbbs.png`,
    flag: `${FLAG_ASSETS}/kyrgyzstan-flag.webp`,
  },
  {
    id: "philippines",
    name: "Philippines",
    desc: "BS + MD pathway in an English-speaking setting; verify total programme length and current NMC eligibility guidelines for Indian students.",
    image: `${MBBS_COUNTRY_ASSETS}/philippines-mbbs.png`,
    flag: `${FLAG_ASSETS}/philippines-flag.webp`,
  },
];

export default function StudyAbroadV2MbbsCountries() {
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const timerRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [isCarousel, setIsCarousel] = useState(false);
  const [paused, setPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCountry, setActiveCountry] = useState("MBBS Abroad");

  const maxIndex = COUNTRIES.length - 1;
  const canPrev = index > 0;
  const canNext = index < maxIndex;

  const scrollToIndex = useCallback((next) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".sa-v2-mbbs-country-card");
    if (!card) return;
    const step = card.offsetWidth + GAP;
    const clamped = Math.max(0, Math.min(next, maxIndex));
    indexRef.current = clamped;
    setIndex(clamped);
    el.scrollTo({ left: clamped * step, behavior: "smooth" });
  }, [maxIndex]);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const sync = () => {
      setIsCarousel(mq.matches);
      if (!mq.matches) {
        indexRef.current = 0;
        setIndex(0);
        trackRef.current?.scrollTo({ left: 0 });
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    if (!isCarousel || paused) return undefined;
    timerRef.current = window.setInterval(() => {
      const current = indexRef.current;
      scrollToIndex(current >= maxIndex ? 0 : current + 1);
    }, 4000);
    return () => window.clearInterval(timerRef.current);
  }, [isCarousel, paused, maxIndex, scrollToIndex]);

  const openDetails = (name) => {
    setActiveCountry(name);
    setModalOpen(true);
  };

  return (
    <section
      className="sa-v2-mbbs-countries"
      aria-labelledby="sa-v2-mbbs-countries-title"
      id="mbbs-countries"
    >
      <div className="sa-v2-mbbs-countries-inner">
        <div className="sa-v2-mbbs-countries-head-row">
          <div className="sa-v2-mbbs-countries-head">
            <h2
              id="sa-v2-mbbs-countries-title"
              className="sa-v2-mbbs-countries-title"
            >
              Top countries for MBBS abroad
            </h2>
            <p className="sa-v2-mbbs-countries-desc">
              Medical university recognition, NMC FMGL regulations, NEET rules
              and government travel advisories change regularly. Always confirm
              eligibility with official NMC and Indian embassy sources before
              applying.
            </p>
          </div>

          <div
            className="sa-v2-mbbs-countries-nav"
            hidden={!isCarousel}
            aria-hidden={!isCarousel}
          >
            <button
              type="button"
              className="sa-v2-mbbs-countries-arrow"
              aria-label="Previous MBBS country"
              disabled={!canPrev}
              onClick={() => scrollToIndex(index - 1)}
            >
              <FiArrowLeft />
            </button>
            <button
              type="button"
              className="sa-v2-mbbs-countries-arrow"
              aria-label="Next MBBS country"
              disabled={!canNext}
              onClick={() => scrollToIndex(index + 1)}
            >
              <FiArrowRight />
            </button>
          </div>
        </div>

        <div
          className="sa-v2-mbbs-countries-viewport"
          onMouseEnter={() => isCarousel && setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => isCarousel && setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div
            className={`sa-v2-mbbs-countries-grid${isCarousel ? " is-carousel" : ""}`}
            ref={trackRef}
            style={{ "--mbbs-c-gap": `${GAP}px` }}
          >
            {COUNTRIES.map((c) => (
              <article key={c.id} className="sa-v2-mbbs-country-card">
                <Image
                  src={c.image}
                  alt={`${c.name} medical campus`}
                  fill
                  sizes="(max-width: 900px) 90vw, 400px"
                  className="sa-v2-mbbs-country-bg-img"
                />
                <span className="sa-v2-mbbs-country-overlay" aria-hidden="true" />

                {/* Round flag top-right */}
                <div className="sa-v2-mbbs-country-flag">
                  <Image
                    src={c.flag}
                    alt={`${c.name} flag`}
                    fill
                    className="sa-v2-mbbs-country-flag-img"
                  />
                </div>

                {/* Glassmorphic info box */}
                <div className="sa-v2-mbbs-country-glass">
                  <h3 className="sa-v2-mbbs-country-name">{c.name}</h3>
                  <p className="sa-v2-mbbs-country-desc">{c.desc}</p>
                  <div className="sa-v2-mbbs-country-tags">
                    <div className="sa-v2-mbbs-country-tags-row">
                      <span className="sa-v2-mbbs-country-tag">English-medium options</span>
                      <span className="sa-v2-mbbs-country-tag">Eligibility check</span>
                    </div>
                    <div className="sa-v2-mbbs-country-tags-row sa-v2-mbbs-country-bottom-row">
                      <span className="sa-v2-mbbs-country-tag">Visa support</span>
                      <button
                        type="button"
                        className="sa-v2-mbbs-country-explore"
                        onClick={() => openDetails(c.name)}
                        aria-label={`Explore MBBS in ${c.name}`}
                      >
                        <span>Explore now</span>
                        <FiArrowUpRight className="sa-v2-mbbs-country-explore-icon" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <EnquiryFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        courseName={`MBBS in ${activeCountry}`}
        leadPlace={`Study Abroad V2 MBBS countries — ${activeCountry}`}
      />
    </section>
  );
}
