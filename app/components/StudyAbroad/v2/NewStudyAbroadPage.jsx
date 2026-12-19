"use client";

import { useEffect } from "react";
import StudyAbroadV2Hero from "./StudyAbroadV2Hero";
import StudyAbroadV2Services from "./StudyAbroadV2Services";
import StudyAbroadV2Destinations from "./StudyAbroadV2Destinations";
import StudyAbroadV2Mbbs from "./StudyAbroadV2Mbbs";
import StudyAbroadV2MbbsCountries from "./StudyAbroadV2MbbsCountries";
import StudyAbroadV2DreamCountry from "./StudyAbroadV2DreamCountry";
import StudyAbroadV2EnglishProficiency from "./StudyAbroadV2EnglishProficiency";
import StudyAbroadV2Stories from "./StudyAbroadV2Stories";
import StudyAbroadV2Consult from "./StudyAbroadV2Consult";
import V2PageReveal from "@/app/components/common/V2PageReveal";
import "./NewStudyAbroadPage.css";

/**
 * Study Abroad V2 page shell.
 * Add sections here one by one (services, destinations, MBBS, etc.).
 */
export default function NewStudyAbroadPage({ branch = null, locationName = null }) {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const hash = window.location.hash?.replace(/^#/, "");
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    const scrollToHash = () => {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
      return false;
    };

    if (scrollToHash()) return undefined;

    const t1 = window.setTimeout(scrollToHash, 150);
    const t2 = window.setTimeout(scrollToHash, 450);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <V2PageReveal className="sa-v2-root">
      <StudyAbroadV2Hero locationName={locationName} />
      <StudyAbroadV2Services />
      <StudyAbroadV2EnglishProficiency />
      <StudyAbroadV2Destinations />
      <StudyAbroadV2Mbbs />
      <StudyAbroadV2MbbsCountries />
      <StudyAbroadV2DreamCountry />
      <StudyAbroadV2Stories />
      <StudyAbroadV2Consult branch={branch} />
    </V2PageReveal>
  );
}
