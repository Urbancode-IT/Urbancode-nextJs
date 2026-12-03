"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { University, SquareCheck, SquareMenu, Star } from "lucide-react";
import "./StudyAbroadV2Mbbs.css";

const MBBS_IMAGE =
  "/images/study-abroad/study-abroadv2/study-abroad-services/study-mbbs-abroad.webp";

const FEATURES = [
  {
    title: "Regulatory & Directory Checks",
    desc: "Guidance on checking WHO directories and current NMC Foreign Medical Graduate eligibility rules before you apply. WHO listing alone does not establish Indian practice eligibility.",
    Icon: University,
  },
  {
    title: "Clinical Rotations Overview",
    desc: "Compare university curriculum length, English-medium availability and affiliated teaching hospital rotations.",
    Icon: SquareCheck,
  },
  {
    title: "Documentation & Visa Guidance",
    desc: "Help with NEET qualification checks, university applications, apostille/document checklists and visa filing.",
    Icon: SquareMenu,
  },
  {
    title: "Transparent Cost Planning",
    desc: "Review current university tuition, hostel fees and living budgets upfront; fees vary by country and institution.",
    Icon: Star,
  },
];

const STATS = [
  { end: 6, suffix: "", label: "MBBS Countries Listed" },
  { text: "NEET", label: "Required for India" },
  { end: 6, suffix: "Yrs", label: "Typical Duration" },
  { text: "1:1", label: "Velachery Counselling" },
  { text: "NMC/WHO", label: "Verify Official Rules" },
];

function useCountUp(target, duration = 1600, started = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return undefined;
    let start = 0;
    const step = target / (duration / 16);
    const timer = window.setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        window.clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => window.clearInterval(timer);
  }, [started, target, duration]);

  return count;
}

function StatCard({ end, suffix = "", text, label, started }) {
  const count = useCountUp(end || 0, 1600, started && typeof end === "number");
  return (
    <div className="sa-v2-mbbs-stat">
      <p className="sa-v2-mbbs-stat-value">
        {text ? text : `${count}${suffix}`}
      </p>
      <p className="sa-v2-mbbs-stat-label">{label}</p>
    </div>
  );
}

export default function StudyAbroadV2Mbbs() {
  const statsRef = useRef(null);
  const [statsStarted, setStatsStarted] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="sa-v2-mbbs" aria-labelledby="sa-v2-mbbs-title" id="mbbs">
      <div className="sa-v2-mbbs-inner">
        <div className="sa-v2-mbbs-panel">
          <div className="sa-v2-mbbs-layout">
            <div className="sa-v2-mbbs-copy">
              <h2 id="sa-v2-mbbs-title" className="sa-v2-mbbs-title">
                Study MBBS Abroad
              </h2>
              <p className="sa-v2-mbbs-desc">
                Guidance for Indian students exploring MBBS abroad from our
                Velachery, Chennai desk. Review NEET eligibility, NMC FMGL
                regulations, course duration, internship rules and Indian
                licensing (NExT/FMGE) requirements before applying. Admissions,
                education loans and regulatory approvals are never guaranteed.
              </p>

              <div className="sa-v2-mbbs-features">
                {FEATURES.map(({ title, desc, Icon }) => (
                  <article key={title} className="sa-v2-mbbs-feature">
                    <span className="sa-v2-mbbs-feature-icon" aria-hidden>
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <h3 className="sa-v2-mbbs-feature-title">{title}</h3>
                    <p className="sa-v2-mbbs-feature-desc">{desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right medical team image pinned flush to bottom and extending outside on right */}
          <div className="sa-v2-mbbs-media">
            <Image
              src={MBBS_IMAGE}
              alt="Medical team in teal scrubs"
              fill
              sizes="(max-width: 880px) 90vw, (max-width: 1240px) 55vw, 740px"
              className="sa-v2-mbbs-img"
              priority
            />
          </div>
        </div>

        <div className="sa-v2-mbbs-stats" ref={statsRef}>
          {STATS.map((stat) => (
            <StatCard
              key={stat.label}
              end={stat.end}
              suffix={stat.suffix}
              text={stat.text}
              label={stat.label}
              started={statsStarted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
