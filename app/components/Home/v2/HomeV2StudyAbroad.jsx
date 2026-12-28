"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HiOutlineGlobeAlt,
  HiOutlineBookOpen,
  HiOutlineTrophy,
} from "react-icons/hi2";
import EnquiryFormModal from "../../common/EnquiryFormModal";
import { useTranslation } from "@/app/components/common/Translation";
import "./HomeV2StudyAbroad.css";

const HERO_IMAGE =
  "/images/home/homepage-v2/study-abroad-home/study-abroad-home-image.webp";

const FEATURES = [
  {
    title: "Study Abroad Counselling",
    desc: "University shortlisting, application assistance, documentation, scholarship info and visa guidance at our Velachery branch.",
    Icon: HiOutlineGlobeAlt,
  },
  {
    title: "IELTS Training",
    desc: "Structured coaching across Listening, Reading, Writing and Speaking with mock test feedback.",
    Icon: HiOutlineBookOpen,
  },
  {
    title: "PTE Training",
    desc: "Computer-based English test preparation across speaking, writing, reading and listening.",
    Icon: HiOutlineTrophy,
  },
];

export default function HomeV2StudyAbroad({ branch = null }) {
  const { t, localHref } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const description = !branch
    ? "Separate from our IT training programmes, Study Abroad consultancy and counselling operate exclusively at our Velachery, Chennai branch. Scholarship availability depends on university eligibility, and admissions or visa approvals are never guaranteed."
    : branch.services.studyAbroad
      ? "Separate from our IT training programmes, Study Abroad consultancy and counselling operate at our Velachery branch. Scholarship availability depends on university eligibility, and admissions or visa approvals are never guaranteed."
      : `Separate from our IT training programmes, Study Abroad consultancy and counselling operate through our Velachery team. ${branch.fullName} learners can connect with overseas counsellors online. Scholarship availability depends on university eligibility, and admissions or visa approvals are never guaranteed.`;

  return (
    <section className="home-v2-sa" aria-label="Study abroad">
      <div className="home-v2-sa-inner">
        <div className="home-v2-sa-media">
          <Image
            src={HERO_IMAGE}
            alt="Study abroad destinations collage"
            fill
            sizes="(max-width: 900px) 100vw, 580px"
            className="home-v2-sa-img"
            priority={false}
          />

          <div className="home-v2-sa-glass">
            <span className="home-v2-sa-glass-icon" aria-hidden="true">
              <HiOutlineGlobeAlt />
            </span>
            <div className="home-v2-sa-glass-text">
              <p className="home-v2-sa-glass-title">
                UK · Canada · Australia · USA
              </p>
              <p className="home-v2-sa-glass-sub">{t("Popular study destinations")}</p>
            </div>
          </div>
        </div>

        <div className="home-v2-sa-content">
          <p className="home-v2-sa-eyebrow">{t("Study abroad consultancy")}</p>
          <h2 className="home-v2-sa-title">
            {t("Study abroad consultancy & IELTS | PTE coaching")}
          </h2>
          <p className="home-v2-sa-desc">
            {t(description)}
          </p>

          <ul className="home-v2-sa-features">
            {FEATURES.map(({ title, desc, Icon }) => (
              <li key={title} className="home-v2-sa-feature">
                <span className="home-v2-sa-feature-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div className="home-v2-sa-feature-body">
                  <h3 className="home-v2-sa-feature-title">{t(title)}</h3>
                  <p className="home-v2-sa-feature-desc">{t(desc)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="home-v2-sa-actions">
            <button
              type="button"
              className="home-v2-sa-btn home-v2-sa-btn-primary"
              onClick={() => setIsOpen(true)}
            >
              {t("Book Free Counselling")}
            </button>
            <Link
              href={localHref("/study-abroad#english-proficiency")}
              className="home-v2-sa-btn home-v2-sa-btn-secondary"
            >
              {t("Explore IELTS & PTE")}
            </Link>
          </div>
        </div>
      </div>

      <EnquiryFormModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        isDemoMode={true}
        isSelectMode={true}
        customTitle={t("Book a One on One Session")}
        leadPlace="Home V2  -  Study Abroad Book Free Counselling"
        useExternalCourses={false}
        extraOptions={[
          "Study in UK",
          "Study in USA",
          "Study in Canada",
          "Study in Australia",
          "Study in Germany",
          "Study in Ireland",
          "Study in New Zealand",
          "Study in Dubai",
          "Help me choose",
        ]}
      />
    </section>
  );
}
