"use client";

import Link from "next/link";
import { useStudyAbroadFlight } from "@/app/hooks/useStudyAbroadFlight";
import FlightTransition from "../../animations/FlightTransition";
import { getBranchAwarePath } from "@/lib/branchSeo.mjs";
import { useTranslation } from "@/app/components/common/Translation";
import PyramidText from "./PyramidText";

const BANNER_BASE = "/images/home/homepage-v2/small-banners";

/** Home hero scroller - small-banners with course/page links. */
const HERO_BANNERS = [
  {
    id: "software-engineering",
    src: `${BANNER_BASE}/HomeSoftwareEngineeringbanner.webp`,
    alt: "AI Software Engineering training in Chennai",
    href: "/ai-software-engineering-training-in-chennai",
  },
  {
    id: "data-engineering",
    src: `${BANNER_BASE}/homeDEbanner.webp`,
    alt: "Data Engineering with Microsoft Azure training in Chennai",
    href: "/data-engineering-with-microsoft-azure-training-in-chennai",
  },
  {
    id: "sas",
    src: `${BANNER_BASE}/homeSasbanner.webp`,
    alt: "SAS programming training in Chennai at Urbancode",
    href: "/sas-training-in-chennai",
  },
  {
    id: "study-abroad",
    src: `${BANNER_BASE}/homeStudyAbroadbanner.webp`,
    alt: "Study Abroad counselling in Velachery, Chennai",
    href: "/study-abroad",
    useFlight: true,
  },
  {
    id: "ielts",
    src: `${BANNER_BASE}/homeieltsbanner.webp`,
    alt: "IELTS coaching with Urbancode Study Abroad in Velachery",
    href: "/study-abroad#english-proficiency",
    useFlight: true,
  },
];

export default function HomeV2Hero({ branch = null }) {
 const { isFlying, flightOrigin, navigateToStudyAbroad } = useStudyAbroadFlight();
 const { t, messages, localHref } = useTranslation();
 const branchHref = (href) => localHref(getBranchAwarePath(href, branch?.slug));
 const studyAbroadHref = branchHref;

 const handleStudyAbroadCta = (e) => {
 e.preventDefault();
 navigateToStudyAbroad(studyAbroadHref("/study-abroad"));
 };

 const handleBannerClick = (e, banner) => {
 if (!banner.useFlight) return;
 e.preventDefault();
 navigateToStudyAbroad(studyAbroadHref(banner.href));
 };

 const renderBanner = (banner, key) => {
   const alt =
     branch && banner.id === "study-abroad"
       ? `Study Abroad counselling through our Velachery team for ${branch.fullName} learners`
       : branch
         ? banner.alt.replace(/\bChennai\b/gi, branch.fullName)
         : banner.alt;

   return (
     <Link
       key={key}
       href={
         banner.useFlight
           ? studyAbroadHref(banner.href)
           : branchHref(banner.href)
       }
       className="home-v2-hero-card"
       aria-label={alt}
       onClick={(e) => handleBannerClick(e, banner)}
     >
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img src={banner.src} alt={alt} loading="lazy" />
     </Link>
   );
 };

 return (
 <section className="home-v2-hero">
 <FlightTransition isAnimating={isFlying} origin={flightOrigin} />

 <div className="home-v2-hero-inner">
        <h1 className="home-v2-hero-title">
          {messages.heroTitle ? (
            <>
              <span className="home-v2-hero-line">
                <span className="home-v2-hero-title-accent">
                  {messages.heroTitle.place}
                </span>{" "}
                {messages.heroTitle.training}{" "}
              </span>
              <span className="home-v2-hero-line">
                {messages.heroTitle.studyAbroad}
              </span>
            </>
          ) : (
            <>
              <span className="home-v2-hero-line">
                IT Training Institute and Study{" "}
              </span>
              <span className="home-v2-hero-line">
                Abroad Consultancy in{" "}
                <span className="home-v2-hero-title-accent">
                  {branch?.fullName || "Chennai"}
                </span>
              </span>
            </>
          )}
        </h1>

        <PyramidText
          className="home-v2-hero-desc"
          text={
            branch
              ? `Urbancode offers online and offline IT courses in ${branch.fullName} with practical projects, Tamil and English mentoring, and placement support. Study Abroad counselling and English proficiency support are available through our Velachery team.`
              : t("Urbancode offers online and offline IT courses in Chennai and Tirunelveli with practical projects, Tamil and English mentoring, and placement support. Study Abroad counselling and English proficiency support are available through our Velachery team.")
          }
        />

 <div className="home-v2-hero-actions">
 <Link href={branchHref("/courses-categories")} className="home-v2-hero-btn-primary">
 {t("Explore IT Courses")}
 <svg
 width="18"
 height="18"
 viewBox="0 0 24 24"
 fill="none"
 stroke="#fff"
 strokeWidth="1.5"
 strokeLinecap="round"
 strokeLinejoin="round"
 aria-hidden="true"
 >
 <path d="M5 12h14M12 5l7 7-7 7" />
 </svg>
 </Link>
 <Link
 href={studyAbroadHref("/study-abroad")}
 className="home-v2-hero-btn-secondary"
 onClick={handleStudyAbroadCta}
 >
 {t("Plan Study Abroad")}
 </Link>
 </div>

        <a
          href="#google-reviews"
          className="home-v2-hero-rating"
          aria-label="4.8 out of 5 Google Rating"
        >
          <span className="home-v2-hero-rating-tint" aria-hidden="true" />
          <span className="home-v2-hero-rating-shine" aria-hidden="true" />
          <span className="home-v2-hero-rating-icon-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/homepage-v2/google-reviews/google_logo.webp"
              alt="Google"
              className="home-v2-hero-rating-logo"
              width={22}
              height={22}
            />
          </span>
          <span className="home-v2-hero-rating-body">
            <span className="home-v2-hero-rating-score">4.8 / 5</span>
            <span className="home-v2-hero-rating-stars" aria-hidden="true">
              ★★★★★
            </span>
            <span className="home-v2-hero-rating-label">{t("Google Rating")}</span>
          </span>
        </a>
 </div>

 <div className="home-v2-hero-carousel-wrap" aria-label="Featured programs">
 <div className="home-v2-hero-carousel-track">
 {HERO_BANNERS.map((banner) => renderBanner(banner, banner.id))}
 {HERO_BANNERS.map((banner) =>
 renderBanner(banner, `${banner.id}-dup`)
 )}
 </div>
 </div>
 </section>
 );
}
