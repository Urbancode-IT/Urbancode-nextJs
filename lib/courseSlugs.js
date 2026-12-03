import {
  CATEGORY_SEO_ROUTES,
  COURSE_SEO_ROUTES,
  getCategoryRouteInfo,
  getCategoryDisplayName,
  getCategoryPath,
  getCourseRouteByOldSlugs,
  getCourseRouteBySeoSlug,
  getCourseRouteByTrainingSlug,
} from "./seoRoutesData.mjs";

export {
  CATEGORY_SEO_ROUTES,
  COURSE_SEO_ROUTES,
  getCategoryRouteInfo,
  getCategoryDisplayName,
  getCategoryPath,
  getCourseRouteByOldSlugs,
  getCourseRouteBySeoSlug,
  getCourseRouteByTrainingSlug,
};

/**
 * Stable course URL slugs — keeps legacy behaviour except C++ titles
 * ("C and C++ Programming" -> c-and-cpp-programming, not c-and-c++-programming).
 */
export function slugifyCourseTitle(title = "") {
  return String(title)
    .toLowerCase()
    .trim()
    .replace(/c\+\+/gi, "cpp")
    .replace(/\+\+/g, "cpp")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Previous slug logic (used for redirects from old links). */
export function legacyCourseSlug(title = "") {
  return String(title)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function slugifyCategoryName(name = "") {
  const matched = CATEGORY_SEO_ROUTES.find(
    (c) => c.key === name || c.displayName === name
  );
  if (matched) return matched.oldSlug;
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getCourseDisplayName(courseTitle = "", categoryKeyOrSlug = "") {
  const catInfo = getCategoryRouteInfo(categoryKeyOrSlug);
  const oldCatSlug = catInfo?.oldSlug || slugifyCategoryName(categoryKeyOrSlug);
  const oldCourseSlug = slugifyCourseTitle(courseTitle);
  const byOld = getCourseRouteByOldSlugs(oldCatSlug, oldCourseSlug);
  return byOld?.displayName || courseTitle;
}

export function getCourseSeoSlug(courseTitle = "", categoryKeyOrSlug = "") {
  const catInfo = getCategoryRouteInfo(categoryKeyOrSlug);
  const oldCatSlug = catInfo?.oldSlug || slugifyCategoryName(categoryKeyOrSlug);
  const oldCourseSlug = slugifyCourseTitle(courseTitle);
  const byOld = getCourseRouteByOldSlugs(oldCatSlug, oldCourseSlug);
  if (byOld) return byOld.seoSlug;
  return `${oldCourseSlug.replace(/[().]/g, "")}-training-in-chennai`;
}

export function getCoursePath(categoryKeyOrSlug = "", courseTitle = "") {
  return `/${getCourseSeoSlug(courseTitle, categoryKeyOrSlug)}`;
}

export function getTrainingPath(trainingSlug = "") {
  const route = getCourseRouteByTrainingSlug(trainingSlug);
  return route ? `/${route.seoSlug}` : `/training/${trainingSlug}`;
}

export function findCourseBySlug(category, courseSlug) {
  if (!category?.courses || !courseSlug) return null;
  const target = String(courseSlug).trim().toLowerCase();

  // First try direct title/legacy slug match
  const direct = category.courses.find((course) => {
    if (!course?.title) return false;
    const slug = slugifyCourseTitle(course.title);
    const legacy = legacyCourseSlug(course.title);
    return slug === target || legacy === target;
  });
  if (direct) return direct;

  // Next match via SEO route alias (handles renamed titles / clean SEO slugs)
  const bySeo = COURSE_SEO_ROUTES.find(
    (r) => r.seoSlug === target || r.oldCourseSlugs.includes(target)
  );
  if (!bySeo) return null;
  return category.courses.find((course) => {
    if (!course?.title) return false;
    const s = slugifyCourseTitle(course.title);
    return bySeo.oldCourseSlugs.includes(s) || s === bySeo.seoSlug;
  }) || null;
}

export function findCategoryEntry(coursesData, categorySlug) {
  const info = getCategoryRouteInfo(categorySlug);
  if (info && coursesData[info.key]) {
    return [info.key, coursesData[info.key]];
  }
  return Object.entries(coursesData).find(
    ([categoryName]) => slugifyCategoryName(categoryName) === categorySlug
  );
}

/** Redirect targets for outdated course slugs. */
export const LEGACY_COURSE_SLUG_REDIRECTS = {
  "c-and-c++-programming": "c-and-cpp-programming",
};
