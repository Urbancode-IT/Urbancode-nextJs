"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { splitLocale } from "@/lib/i18n/locales.mjs";
import HomeV2Navbar from "@/app/components/Home/v2/HomeV2Navbar";
import Footer from "@/app/components/footer/Footer";

const HIDE_NAV_AND_FOOTER = ["/english-intake", "/english-proficiency"];
const HIDE_FOOTER_ONLY = ["/software-solutions"];

export default function ConditionalLayout({ children }) {
  const pathname = usePathname();
  const { locale } = splitLocale(pathname);

  // The root layout is shared by every language, so it always renders lang="en".
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const hideAll = HIDE_NAV_AND_FOOTER.some((route) => pathname.startsWith(route));
  const hideFooter =
    hideAll ||
    HIDE_FOOTER_ONLY.some((route) => pathname.startsWith(route)) ||
    pathname === "/college-programs" ||
    Boolean(pathname?.startsWith("/college-programs/"));

  return (
    <>
      {!hideAll && <HomeV2Navbar />}
      <main lang={locale}>{children}</main>
      {!hideFooter && <Footer />}
    </>
  );
}
