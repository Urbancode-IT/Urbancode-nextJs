"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiCheck, FiChevronDown, FiGlobe } from "react-icons/fi";
import { LOCALES, getLanguageMenu, splitLocale } from "@/lib/i18n/locales.mjs";
import "./LanguageMenu.css";

/** Navbar language switcher: English, தமிழ், हिन्दी. */
export default function LanguageMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const languages = getLanguageMenu(pathname);
  const { locale } = splitLocale(pathname);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!languages.length) return null;

  return (
    <div className="lang-menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="lang-menu-button"
        aria-expanded={open}
        aria-label={`Language: ${LOCALES[locale].name}`}
        onClick={() => setOpen((value) => !value)}
      >
        <FiGlobe aria-hidden="true" />
        {LOCALES[locale].short}
        <FiChevronDown aria-hidden="true" className="lang-menu-chevron" />
      </button>
      {open && (
        <ul className="lang-menu-list">
          {languages.map((language) => (
            <li key={language.locale}>
              <Link
                href={language.href}
                lang={language.locale}
                hrefLang={language.locale}
                aria-current={language.locale === locale ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {language.name}
                {language.locale === locale && <FiCheck aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
