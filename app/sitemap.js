import blogsData from "../lib/data/blogsData.json";
import { certifications } from "./data/certificationData";
import { SITE_URL } from "../lib/siteConfig";
import {
  CATEGORY_SEO_ROUTES,
  COURSE_SEO_ROUTES,
} from "../lib/seoRoutesData.mjs";
import { ALL_INTERVIEW_ENTRIES } from "./data/interviewQuestions";
import { BRANCHES } from "../lib/branchSeo.mjs";
import { getPublishedLocalizedRoutes } from "../lib/i18n/locales.mjs";
import lastmodManifest from "../lib/data/sitemapLastmod.json";
import {
  SITEMAP_SOURCES,
  newestDate,
  staticRouteSources,
} from "../lib/sitemapSources.mjs";

const STUDY_ABROAD_COUNTRIES = [
  "usa",
  "uk",
  "canada",
  "australia",
  "germany",
  "ireland",
  "new-zealand",
  "singapore",
];

const ENGLISH_PROFICIENCY_PAGES = [
  "/ielts-coaching-in-chennai",
  "/pte-coaching-in-chennai",
  "/duolingo-coaching-in-chennai",
];

const SEO_LANDING_PAGES = [
  "/it-training-institute-in-velachery",
  "/it-training-institute-in-pallikaranai",
  "/it-training-institute-in-tirunelveli",
  "/study-abroad-consultants-in-chennai",
  "/100-percent-job-guaranteed-courses-in-chennai",
  "/software-training-institute-in-chennai",
];

/**
 * One sitemap URL. `lastModified` is the real last-edited date of the page's
 * sources (see lib/sitemapSources.mjs), or a date passed in directly (blog
 * posts). When no date is known it is left out rather than faked.
 */
function entry(path, priority = 0.7, changeFrequency = "weekly", sources) {
  const lastModified =
    sources instanceof Date
      ? sources
      : newestDate(
          lastmodManifest,
          sources || staticRouteSources(lastmodManifest, path)
        );
  return {
    url: `${SITE_URL}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  };
}

/** Blog dates are stored as "26 Nov 2026". */
function blogDate(blog) {
  const date = blog?.date ? new Date(`${blog.date} 00:00:00 UTC`) : null;
  return date && !Number.isNaN(date.getTime()) ? date : undefined;
}

export default function sitemap() {
  const staticRoutes = [
    entry("/", 1, "daily"),
    entry("/about-us", 0.8),
    entry("/contact-us", 0.8),
    entry("/courses", 0.9, "daily"),
    entry("/courses-categories", 0.85),
    entry("/study-abroad", 0.9, "weekly", SITEMAP_SOURCES.studyAbroadHub),
    entry("/kids-courses", 0.8),
    entry("/college-programs", 0.85),
    entry("/college-programs/1-day-bootcamp", 0.8),
    entry("/college-programs/2-day-bootcamp", 0.8),
    entry("/college-programs/1-week-workshop", 0.8),
    entry("/college-programs/1-month-developer-program", 0.8),
    entry("/college-programs/3-month-full-stack", 0.8),
    entry("/college-programs/6-month-ai-product", 0.8),
    entry("/college-programs/1-year-placement-program", 0.8),
    entry("/college-programs/1-month-placement-curriculum", 0.8),
    entry("/college-programs/1-month-placement-curriculum/coding-problems", 0.7),
    entry("/college-programs/1-month-placement-curriculum/aptitude", 0.7),
    entry("/college-programs/1-month-placement-curriculum/technical-interview", 0.7),
    entry("/college-programs/1-month-placement-curriculum/student-outcomes", 0.7),
    entry("/internship", 0.8),
    entry("/be-our-mentor", 0.6),
    entry("/blogs", 0.8, "daily"),
    entry("/book-demo", 0.7),
    entry("/compiler", 0.5),
    entry("/software-solutions", 0.6),
    entry("/jobs", 0.6),
    entry("/privacy-policy", 0.3, "yearly"),
    entry("/terms-and-conditions", 0.3, "yearly"),
    entry("/policies", 0.3, "yearly"),
    entry("/disclaimer", 0.3, "yearly"),
    entry("/cookie-policy", 0.3, "yearly"),
  ];

  const categoryRoutes = CATEGORY_SEO_ROUTES.map((cat) =>
    entry(`/${cat.seoSlug}`, 0.85, "weekly", SITEMAP_SOURCES.category)
  );

  const courseRoutes = COURSE_SEO_ROUTES.map((course) =>
    entry(`/${course.seoSlug}`, 0.9, "weekly", SITEMAP_SOURCES.course)
  );

  // Branch course pages (/<course>-training-in-<branch>) are left out on
  // purpose: they canonicalise to the Chennai course page, and a sitemap
  // should only list canonical URLs. Branch hubs below stay listed.
  const branchHomeRoutes = Object.values(BRANCHES).flatMap((branch) => [
    entry(`/${branch.slug}`, 0.85, "weekly", SITEMAP_SOURCES.branchHome),
    entry(`/courses/${branch.slug}`, 0.85, "weekly", SITEMAP_SOURCES.branchCourses),
    entry(`/contact-us/${branch.slug}`, 0.85, "weekly", SITEMAP_SOURCES.branchContact),
  ]);

  const blogRoutes = (Array.isArray(blogsData) ? blogsData : [])
    .filter((blog) => blog?.slug)
    .map((blog) =>
      entry(`/blogs/${blog.slug}`, 0.7, "monthly", blogDate(blog) || [])
    );

  const studyAbroadRoutes = [
    ...STUDY_ABROAD_COUNTRIES.map((country) =>
      entry(`/study-abroad/${country}`, 0.8, "weekly", [
        `app/study-abroad/${country}`,
        ...SITEMAP_SOURCES.studyAbroadCountry,
      ])
    ),
    entry("/study-abroad/velachery", 0.85, "weekly", SITEMAP_SOURCES.studyAbroadBranch),
    ...ENGLISH_PROFICIENCY_PAGES.map((ep) => entry(ep, 0.85)),
  ];

  const certificationRoutes = Object.keys(certifications || {}).map((slug) =>
    entry(`/certifications/${slug}`, 0.7, "weekly", SITEMAP_SOURCES.certification)
  );

  const seoLandingRoutes = SEO_LANDING_PAGES.map((path) =>
    entry(path, 0.85, "weekly")
  );

  const localizedRoutes = getPublishedLocalizedRoutes().map(({ path, sources }) =>
    entry(path, 0.8, "weekly", sources)
  );

  const interviewRoutes = [
    entry("/interview-questions", 0.85, "weekly", SITEMAP_SOURCES.interviewHub),
    ...ALL_INTERVIEW_ENTRIES.map((item) =>
      entry(item.href, 0.8, "weekly", SITEMAP_SOURCES.interview)
    ),
  ];

  return [
    ...staticRoutes,
    ...seoLandingRoutes,
    ...localizedRoutes,
    ...categoryRoutes,
    ...courseRoutes,
    ...branchHomeRoutes,
    ...interviewRoutes,
    ...blogRoutes,
    ...studyAbroadRoutes,
    ...certificationRoutes,
  ];
}
