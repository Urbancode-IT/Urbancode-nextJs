import { notFound } from "next/navigation";
import NewHomePage from "@/app/components/Home/v2/NewHomePage";
import CoursePage from "@/app/components/CourseLayout/CoursePage";
import { TranslationProvider } from "@/app/components/common/Translation";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import {
  LOCALES,
  getHreflang,
  getTranslatedPaths,
  hasTranslation,
  isPublished,
  localizedPath,
} from "@/lib/i18n/locales.mjs";
import { getCourseRouteBySeoSlug } from "@/lib/courseSlugs";
import COURSES from "@/lib/i18n/content/courses/index.mjs";
import COURSE_LAYOUT from "@/lib/i18n/content/courseLayout.mjs";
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

export function getLocalizedCourseParams(locale) {
  return getTranslatedPaths(locale)
    .map((path) => path.slice(1))
    .filter((slug) => COURSES[slug])
    .map((slug) => ({ slug }));
}

export function getLocalizedCourseMetadata(locale, slug) {
  const path = `/${slug}`;
  return hasTranslation(locale, path)
    ? getMetadata(locale, path, COURSES[slug][locale])
    : {};
}

export function LocalizedCoursePage({ locale, slug }) {
  if (!hasTranslation(locale, `/${slug}`)) notFound();
  const { title, description, sharedFaqs, ...course } = COURSES[slug][locale];
  const { text, faqs } = COURSE_LAYOUT[locale];
  return (
    <TranslationProvider
      messages={{ text, course: { ...course, faqs: [...course.faqs, ...faqs.slice(0, sharedFaqs)] } }}
    >
      <CoursePage
        courseInfo={getCourseRouteBySeoSlug(slug)}
        locale={locale}
        translation={{ name: course.heroTitle.join(" "), description }}
      />
    </TranslationProvider>
  );
}
