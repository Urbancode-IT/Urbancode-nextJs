/**
 * Which source files make up each kind of page in the sitemap.
 *
 * `scripts/generate-sitemap-lastmod.mjs` looks up the last git commit that
 * touched each of these paths and stores the dates in
 * `lib/data/sitemapLastmod.json`. `app/sitemap.js` then gives every URL the
 * newest date among its sources, so <lastmod> changes only when the page's
 * content or template really changed.
 *
 * Paths are relative to the repository root and may be files or folders.
 */
import { getPublishedLocalizedRoutes } from "./i18n/locales.mjs";

const COURSE_TEMPLATE = [
  "app/[slug]/page.jsx",
  "app/courses/[categorySlug]/coursesData.js",
  "app/courses/[categorySlug]/[courseSlug]/SingleCoursepage.jsx",
  "app/data/newCourseData.js",
  "app/data/seoCourseFaqs.js",
  "app/components/CourseLayout",
];

export const SITEMAP_SOURCES = Object.freeze({
  home: ["app/page.js", "app/components/Home"],
  category: [
    "app/[slug]/page.jsx",
    "app/courses/[categorySlug]/Courses.jsx",
    "app/courses/[categorySlug]/coursesData.js",
    "app/courses/categoryMetaData.js",
  ],
  course: COURSE_TEMPLATE,
  branchCourse: [...COURSE_TEMPLATE, "lib/branchSeo.mjs", "lib/branchCoursePages.js"],
  branchHome: ["app/page.js", "app/components/Home", "lib/branchSeo.mjs"],
  branchCourses: ["app/courses", "lib/branchSeo.mjs"],
  branchContact: ["app/contact-us", "app/components/contact", "lib/branchSeo.mjs"],
  interviewHub: ["app/interview-questions", "app/data/interviewQuestions"],
  interview: ["app/interview-questions/[slug]", "app/interview-questions/InterviewDetailClient.jsx", "app/data/interviewQuestions"],
  certification: ["app/certifications", "app/data/certificationData.js"],
  studyAbroadHub: ["app/study-abroad/page.jsx", "app/study-abroad/layout.js", "app/components/StudyAbroad/v2"],
  studyAbroadCountry: ["app/study-abroad/countryMeta.js", "app/study-abroad/destinationImages.js"],
  studyAbroadBranch: ["app/study-abroad/[branchSlug]", "app/components/StudyAbroad/v2"],
});

/**
 * Source folder for a plain route such as "/about-us" → "app/about-us".
 * Routes served by a dynamic folder (for example /college-programs/1-day-bootcamp
 * from app/college-programs/[slug]) fall back to the nearest parent folder
 * that has a date.
 */
export function staticRouteSources(manifest, path) {
  if (path === "/") return SITEMAP_SOURCES.home;
  const parts = path.split("/").filter(Boolean);
  while (parts.length > 0) {
    const dir = `app/${parts.join("/")}`;
    if (manifest?.[dir]) return [dir];
    parts.pop();
  }
  return [];
}

/** Every grouped source path the generator script needs to look up. */
export function allSitemapSourcePaths() {
  const paths = new Set();
  for (const list of Object.values(SITEMAP_SOURCES)) {
    list.forEach((p) => paths.add(p));
  }
  getPublishedLocalizedRoutes().forEach(({ sources }) => sources.forEach((p) => paths.add(p)));
  return [...paths].sort();
}

/**
 * Newest date among `sources` in `manifest` (path → ISO date), or undefined
 * when none of them is known. Undefined leaves <lastmod> out, which is better
 * than a date that is not true.
 */
export function newestDate(manifest, sources) {
  let newest;
  for (const source of sources) {
    const value = manifest?.[source];
    if (!value) continue;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) continue;
    if (!newest || date > newest) newest = date;
  }
  return newest;
}
