/**
 * Languages of the website, and which pages exist in each of them.
 *
 * URLs: English stays where it is (/about-us); translations live under a
 * language prefix (/ta/about-us, /hi/about-us).
 *
 * To translate a page: add its content under lib/i18n/content/, add a route
 * under app/ta (or app/hi), and list its English path in TRANSLATED_PAGES.
 * Course pages already have a route: they need only a content file, an entry in
 * lib/i18n/content/courses/index.mjs, and their name in COURSE_PAGES. To take one
 * back to draft, set its path to `false` after `...coursePages`.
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

/** Courses with a file in lib/i18n/content/courses/ (both languages). */
const COURSE_PAGES = [
  "advanced-java",
  "advanced-python-kids",
  "advanced-python",
  "ai-and-machine-learning",
  "ai-and-ml-kids",
  "ai-powered-fullstack",
  "ai-software-engineering",
  "angular",
  "automation-testing",
  "aws-devops",
  "aws",
  "c-and-cpp-programming",
  "c-programming-kids",
  "canva",
  "ccna",
  "core-java",
  "core-python",
  "corporate-communication",
  "cpp-programming-kids",
  "cybersecurity",
  "data-analyst-with-microsoft-azure",
  "data-analytics",
  "data-engineering-with-gcp",
  "data-engineering-with-microsoft-azure",
  "data-structures-and-algorithms",
  "devops",
  "dotnet-angular",
  "english-language",
  "ethical-hacking",
  "figma",
  "generative-ai",
  "google-cloud",
  "graphic-design",
  "graphic-designing-kids",
  "html-and-css",
  "ielts-general",
  "java-for-software-testing",
  "java-full-stack-development",
  "jenkins",
  "junior-web-development-kids",
  "kubernetes",
  "linkedin-marketing-and-personal-branding",
  "mean-stack",
  "medical-billing",
  "medical-coding",
  "mern-stack",
  "meta-campaigns",
  "microsoft-azure",
  "microsoft-power-automate",
  "microsoft-sharepoint",
  "mongodb-database",
  "mssql-database",
  "mulesoft",
  "mysql-database",
  "nextjs-development",
  "photoshop",
  "playwright",
  "postgresql-database",
  "power-bi",
  "python-core-kids",
  "python-for-data-analytics",
  "python-full-stack",
  "r-programming",
  "react-native-app-development",
  "react-native",
  "reactjs",
  "salesforce-administrator",
  "salesforce-developer",
  "sap-abap",
  "sas",
  "selenium",
  "seo",
  "snowflake",
  "social-media-management",
  "software-ag-webmethods",
  "spoken-english",
  "sql-for-kids",
  "tableau",
  "terraform",
  "typescript",
];
const coursePages = Object.fromEntries(
  COURSE_PAGES.map((course) => [`/${course}-training-in-chennai`, true])
);

export const TRANSLATED_PAGES = {
  ta: {
    "/": true,
    ...coursePages,
  },
  hi: {
    "/": true,
    ...coursePages,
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

const BRANCH_COURSE = /-training-in-(velachery|pallikaranai|tirunelveli)$/;

/**
 * Entries for the navbar language menu. A page without a translation yet
 * points to that language's home page, and a branch course page (…-in-velachery)
 * to the course's own page. Empty while English is the only choice.
 */
export function getLanguageMenu(pathname) {
  const { path } = splitLocale(pathname);
  const locales = Object.keys(LOCALES).filter((locale) => hasTranslation(locale, "/"));
  if (locales.length < 2) return [];
  const mainCourse = path.replace(BRANCH_COURSE, "-training-in-chennai");
  return locales.map((locale) => ({
    locale,
    name: LOCALES[locale].name,
    href: localizedPath(
      locale,
      [path, mainCourse].find((target) => hasTranslation(locale, target)) || "/"
    ),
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
