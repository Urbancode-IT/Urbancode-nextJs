/**
 * Languages of the website, and which pages exist in each of them.
 *
 * URLs: English stays where it is (/about-us); translations live under a
 * language prefix (/ta/about-us, /hi/about-us).
 *
 * To translate a page: add its content under lib/i18n/content/, add a route
 * under app/ta (or app/hi), and list its English path in TRANSLATED_PAGES.
 * Course pages already have a route: they need only a content file, an entry in
 * lib/i18n/content/courses/index.mjs, and their path in the list below.
 *
 * Review gate: a page listed as `false` is a draft. On the live site a draft
 * returns 404 and never appears in the language menu, links, sitemap or
 * hreflang. It opens, with noindex, in local development and on Vercel
 * previews. Set it to `true` only after the site owner has approved it.
 */
import { SITE_URL } from "../siteConfig.js";

export const LOCALES = Object.freeze({
  en: { name: "English", short: "EN", ogLocale: "en_IN" },
  ta: { name: "தமிழ்", short: "தமிழ்", ogLocale: "ta_IN" },
  hi: { name: "हिन्दी", short: "हिन्दी", ogLocale: "hi_IN" },
});

/** Course pages with a file in lib/i18n/content/courses/ (both languages). */
const DRAFT_COURSES = [
  "/ai-powered-fullstack-training-in-chennai",
  "/data-analytics-training-in-chennai",
  "/generative-ai-training-in-chennai",
  "/automation-testing-training-in-chennai",
  "/aws-training-in-chennai",
];
const drafts = Object.fromEntries(DRAFT_COURSES.map((path) => [path, false]));

export const TRANSLATED_PAGES = {
  ta: {
    "/": true,
    ...drafts,
  },
  hi: {
    "/": true,
    ...drafts,
  },
};

/** Read once by next.config.mjs, which passes the answer to server and browser. */
export function shouldShowDrafts(env) {
  return (
    env.VERCEL_ENV === "preview" ||
    env.NODE_ENV === "development" ||
    env.SHOW_DRAFT_TRANSLATIONS === "1"
  );
}

const draftsVisible = () => process.env.SHOW_DRAFT_TRANSLATIONS === "1";

export function isPublished(locale, path) {
  return locale === "en" || TRANSLATED_PAGES[locale]?.[path] === true;
}

/** Whether visitors of this deployment can open `path` in `locale`. */
export function hasTranslation(locale, path) {
  if (locale === "en") return true;
  const pages = TRANSLATED_PAGES[locale] || {};
  return Object.hasOwn(pages, path) && (pages[path] || draftsVisible());
}

export function getTranslatedPaths(locale) {
  return Object.keys(TRANSLATED_PAGES[locale]).filter((path) =>
    hasTranslation(locale, path)
  );
}

/** "/ta/about-us" → { locale: "ta", path: "/about-us" } */
export function splitLocale(pathname) {
  const clean = String(pathname || "/").replace(/\/+$/, "") || "/";
  const [, first] = clean.split("/");
  if (!Object.hasOwn(TRANSLATED_PAGES, first)) return { locale: "en", path: clean };
  return { locale: first, path: clean.slice(first.length + 1) || "/" };
}

export function localizedPath(locale, path) {
  if (locale === "en") return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Keeps a link in the visitor's language when the target is translated. */
export function localizeHref(href, locale) {
  if (locale === "en" || typeof href !== "string" || !href.startsWith("/")) return href;
  const [, path, suffix] = href.match(/^([^?#]*)(.*)$/);
  return hasTranslation(locale, path) ? localizedPath(locale, path) + suffix : href;
}

/**
 * Entries for the navbar language menu. A page without a translation yet
 * points to that language's home page. Empty while English is the only choice.
 */
export function getLanguageMenu(pathname) {
  const { path } = splitLocale(pathname);
  const locales = Object.keys(LOCALES).filter((locale) => hasTranslation(locale, "/"));
  if (locales.length < 2) return [];
  return locales.map((locale) => ({
    locale,
    name: LOCALES[locale].name,
    href: localizedPath(locale, hasTranslation(locale, path) ? path : "/"),
  }));
}

/** hreflang map for `alternates.languages`; lists published pages only. */
export function getHreflang(path) {
  const locales = Object.keys(LOCALES).filter((locale) => isPublished(locale, path));
  if (locales.length < 2) return undefined;
  const url = (locale) => `${SITE_URL}${localizedPath(locale, path)}`;
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, url(locale)])),
    "x-default": url("en"),
  };
}

/** Published translations, for the sitemap. */
export function getPublishedLocalizedRoutes() {
  return Object.entries(TRANSLATED_PAGES).flatMap(([locale, pages]) =>
    Object.keys(pages)
      .filter((path) => isPublished(locale, path))
      .map((path) => ({
        path: localizedPath(locale, path),
        sources: [
          path === "/"
            ? `lib/i18n/content/home.${locale}.mjs`
            : `lib/i18n/content/courses${path}.mjs`,
        ],
      }))
  );
}
