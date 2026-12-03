"use client";

import Link from "next/link";
import { useStudyAbroadFlight } from "@/app/hooks/useStudyAbroadFlight";
import FlightTransition from "../../animations/FlightTransition";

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

export default function HomeV2Hero() {
 const { isFlying, flightOrigin, navigateToStudyAbroad } = useStudyAbroadFlight();

 const handleStudyAbroadCta = (e) => {
 e.preventDefault();
 navigateToStudyAbroad("/study-abroad");
 };

 const handleBannerClick = (e, banner) => {
 if (!banner.useFlight) return;
 e.preventDefault();
 navigateToStudyAbroad(banner.href);
 };

 const renderBanner = (banner, key) => (
 <Link
 key={key}
 href={banner.href}
 className="home-v2-hero-card"
 aria-label={banner.alt}
 onClick={(e) => handleBannerClick(e, banner)}
 >
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img src={banner.src} alt={banner.alt} loading="lazy" />
 </Link>
 );

 return (
 <section className="home-v2-hero">
 <FlightTransition isAnimating={isFlying} origin={flightOrigin} />

 <div className="home-v2-hero-inner">
        <h1 className="home-v2-hero-title">
          <span className="home-v2-hero-line">IT Training Institute &amp; Study Abroad</span>
          <span className="home-v2-hero-line">
            Consultancy in{" "}
            <span className="home-v2-hero-title-accent">Chennai</span>
          </span>
        </h1>

        <p className="home-v2-hero-desc">
          <span className="home-v2-hero-desc-desktop">
            We provide online &amp; offline classes in Chennai (Velachery, Pallikaranai) &amp; Tirunelveli with Tamil &amp; English mentoring — plus Study Abroad consultancy &amp; IELTS coaching in Velachery.
          </span>
          <span className="home-v2-hero-desc-mobile">
            <span className="home-v2-hero-desc-line">
              We provide online &amp; offline IT classes in
            </span>
            <span className="home-v2-hero-desc-line">
              Chennai (Velachery, Pallikaranai) &amp; Tirunelveli
            </span>
            <span className="home-v2-hero-desc-line">
              with Tamil/English mentoring &amp; Study Abroad consultancy.
            </span>
          </span>
        </p>

 <div className="home-v2-hero-actions">
 <Link href="/courses-categories" className="home-v2-hero-btn-primary">
 Explore IT Courses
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
 href="/study-abroad"
 className="home-v2-hero-btn-secondary"
 onClick={handleStudyAbroadCta}
 >
 Plan Study Abroad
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
            <span className="home-v2-hero-rating-label">Google Rating</span>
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
