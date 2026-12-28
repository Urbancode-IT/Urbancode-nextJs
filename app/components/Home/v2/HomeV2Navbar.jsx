"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiPhoneCall } from "react-icons/fi";
import FloatingWidgets from "../../FloatingWidgets";
import FlightTransition from "../../animations/FlightTransition";
import EnquiryFormModal from "../../common/EnquiryFormModal";
import LanguageMenu from "../../common/LanguageMenu";
import { useTranslation } from "../../common/Translation";
import { useStudyAbroadFlight } from "@/app/hooks/useStudyAbroadFlight";
import {
  getBranchBySlug,
  getBranchAwarePath,
  getBranchSlugFromPath,
} from "@/lib/branchSeo.mjs";
import "./HomeV2Navbar.css";

const ChatbotWidget = dynamic(() => import("../../ChatbotWidget"), { ssr: false });

const NAV_FROST = "blur(15.3px)";

function applyScrolledFrost(el) {
  if (!el) return;
  const useFrost =
    el.classList.contains("is-scrolled") && !el.classList.contains("is-menu-open");
  const value = useFrost ? NAV_FROST : "none";
  el.style.setProperty("backdrop-filter", value);
  el.style.setProperty("-webkit-backdrop-filter", value);
}

function rearmBackdropBlur(el) {
  if (!el) return;
  applyScrolledFrost(el);
  if (!el.classList.contains("is-scrolled") || el.classList.contains("is-menu-open")) return;
  el.style.setProperty("backdrop-filter", "none");
  el.style.setProperty("-webkit-backdrop-filter", "none");
  void el.offsetHeight;
  applyScrolledFrost(el);
}

export default function HomeV2Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const navRef = useRef(null);
  const pathname = usePathname();
  const branchSlug = getBranchSlugFromPath(pathname);
  const branch = getBranchBySlug(branchSlug);
  const phoneDisplay =
    branch?.slug === "tirunelveli" ? branch.phoneDisplay : "+91 9878798797";
  const phoneHref =
    branch?.slug === "tirunelveli" ? branch.phoneHref : "+919878798797";
  const { locale, t, localHref } = useTranslation();
  const branchHref = (href) => localHref(getBranchAwarePath(href, branchSlug));
  const { isFlying, flightOrigin, navigateToStudyAbroad } = useStudyAbroadFlight();

  const closeMenu = () => setIsOpen(false);

  const handleStudyAbroadClick = (e) => {
    e.preventDefault();
    navigateToStudyAbroad(branchHref("/study-abroad"));
    closeMenu();
  };

  const syncScrollState = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    const scrollTop = Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0
    );
    const shouldScroll = scrollTop > 10;
    const hadScroll = nav.classList.contains("is-scrolled");
    nav.classList.toggle("is-scrolled", shouldScroll);
    setIsScrolled((prev) => (prev === shouldScroll ? prev : shouldScroll));
    applyScrolledFrost(nav);
    if (shouldScroll && !hadScroll) rearmBackdropBlur(nav);
  }, []);

  useEffect(() => {
    syncScrollState();
    document.addEventListener("scroll", syncScrollState, { passive: true, capture: true });
    return () => document.removeEventListener("scroll", syncScrollState, { capture: true });
  }, [syncScrollState]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    nav.classList.toggle("is-scrolled", isScrolled);
    applyScrolledFrost(nav);
  }, [isOpen, isScrolled]);

  useEffect(() => {
    setIsOpen(false);
    const run = () => {
      syncScrollState();
      rearmBackdropBlur(navRef.current);
    };
    run();
    const t1 = window.setTimeout(run, 0);
    const t2 = window.setTimeout(run, 100);
    const t3 = window.setTimeout(run, 350);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [pathname, syncScrollState]);

  /* Figma CLG PROGRAM uses a solid white nav — not the transparent home hero bar */
  const isHomeHero =
    pathname === "/" ||
    pathname === `/${locale}` ||
    pathname === "" ||
    Boolean(branchSlug && pathname === `/${branchSlug}`);

  return (
    <>
      {/* LightningCSS drops backdrop-filter from the stylesheet; keep the trainer-card frost here. */}
      <style>{`
        .home-v2-nav.is-scrolled:not(.is-menu-open) {
          -webkit-backdrop-filter: blur(15.3px);
          backdrop-filter: blur(15.3px);
        }
      `}</style>
      <nav
        ref={navRef}
        lang={locale}
        className={`home-v2-nav${isScrolled ? " is-scrolled" : ""}${isOpen ? " is-menu-open" : ""}${isHomeHero ? " is-home-hero" : ""}`}
      >
        <div className="home-v2-nav-inner">
          <Link href={branchHref("/")} className="home-v2-nav-logo" onClick={closeMenu}>
            <Image
              src="/images/home/logo.png"
              alt="Urbancode"
              width={143}
              height={31}
              priority
            />
          </Link>

          <div className={`home-v2-nav-right${isOpen ? " is-open" : ""}`}>
            <div className="home-v2-nav-links">
              {pathname?.startsWith("/study-abroad") ? (
                <a
                  href="/study-abroad-redirect?type=call"
                  className="home-v2-nav-link home-v2-nav-phone gtm-phone-call"
                  data-gtm-label="header_phone_click"
                  onClick={closeMenu}
                >
                  <FiPhoneCall className="home-v2-nav-phone-icon" aria-hidden="true" />
                  +91 8598095980
                </a>
              ) : (
                <a
                  href={`tel:${phoneHref}`}
                  className="home-v2-nav-link home-v2-nav-phone gtm-phone-call"
                  data-gtm-label="header_phone_click"
                  onClick={closeMenu}
                >
                  <FiPhoneCall className="home-v2-nav-phone-icon" aria-hidden="true" />
                  {phoneDisplay}
                </a>
              )}
              <Link href={branchHref("/courses-categories")} className="home-v2-nav-link" onClick={closeMenu}>
                {t("Courses")}
              </Link>
              <Link
                href={branchHref("/study-abroad")}
                className={`home-v2-nav-study${isFlying ? " is-flying" : ""}`}
                onClick={handleStudyAbroadClick}
              >
                {t("Study Abroad")}
                <span
                  data-flight-origin
                  className={`home-v2-nav-plane-wrap${isFlying ? " is-flying" : ""}`}
                  aria-hidden="true"
                >
                  <Image
                    src="/images/home/homepage-v2/hero-icons/navbar-flight.webp"
                    alt=""
                    width={22}
                    height={22}
                    className="home-v2-nav-plane"
                  />
                </span>
              </Link>
              <Link href={branchHref("/college-programs")} className="home-v2-nav-link" onClick={closeMenu}>
                {t("College Programs")}
              </Link>
              <Link href={branchHref("/compiler")} className="home-v2-nav-link" onClick={closeMenu}>
                {t("Online Compiler")}
              </Link>
              <Link href={branchHref("/software-solutions")} className="home-v2-nav-link" onClick={closeMenu}>
                {t("Software Solutions")}
              </Link>
              <Link href={branchHref("/contact-us")} className="home-v2-nav-link" onClick={closeMenu}>
                {t("Contact Us")}
              </Link>
            </div>

            <button
              type="button"
              className="home-v2-nav-demo"
              onClick={() => {
                closeMenu();
                setDemoOpen(true);
              }}
            >
              <span className="home-v2-nav-demo-shine" aria-hidden="true" />
              <span className="home-v2-nav-demo-label">{t("Book a demo")}</span>
              <span className="home-v2-nav-demo-arrow" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          </div>

          <LanguageMenu />

          <button
            type="button"
            className={`home-v2-nav-burger${isOpen ? " is-active" : ""}`}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {isOpen && (
          <button
            type="button"
            className="home-v2-nav-scrim"
            aria-label="Close menu"
            onClick={closeMenu}
          />
        )}
      </nav>

      <FloatingWidgets />
      <ChatbotWidget />
      <FlightTransition isAnimating={isFlying} origin={flightOrigin} />

      <EnquiryFormModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        isDemoMode={true}
        isSelectMode={true}
        useCourseEnquiryApi={true}
        leadPlace="Home V2 navbar — Book a demo"
        thankYouUrl={
          branchSlug ? `/thankyou/${branchSlug}` : "/thankyou"
        }
        extraOptions={[
          "Python with AI",
          "Full Stack Development",
          "Data Science",
          "Software Testing",
          "Cloud/DevOps",
          "UI/UX Design",
          "Automation",
          "Digital Marketing",
          "Help me choose",
        ]}
      />
    </>
  );
}
