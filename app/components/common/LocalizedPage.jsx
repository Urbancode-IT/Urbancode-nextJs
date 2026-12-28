import { notFound } from "next/navigation";
import NewHomePage from "@/app/components/Home/v2/NewHomePage";
import { TranslationProvider } from "@/app/components/common/Translation";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import {
  LOCALES,
  getHreflang,
  hasTranslation,
  isPublished,
  localizedPath,
} from "@/lib/i18n/locales.mjs";
import homeTa from "@/lib/i18n/content/home.ta.mjs";
import homeHi from "@/lib/i18n/content/home.hi.mjs";

const HOME = { ta: homeTa, hi: homeHi };

function getMetadata(locale, path, { title, description }) {
  const url = `${SITE_URL}${localizedPath(locale, path)}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: getHreflang(path) },
    ...(isPublished(locale, path) ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description,
      url,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
      locale: LOCALES[locale].ogLocale,
      type: "website",
    },
  };
}

export function getLocalizedHomeMetadata(locale) {
  return hasTranslation(locale, "/") ? getMetadata(locale, "/", HOME[locale]) : {};
}

export function LocalizedHomePage({ locale }) {
  if (!hasTranslation(locale, "/")) notFound();
  return (
    <TranslationProvider messages={HOME[locale]}>
      <NewHomePage />
    </TranslationProvider>
  );
}
