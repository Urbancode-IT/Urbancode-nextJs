import coursesData from "../coursesData";
import { permanentRedirect } from "next/navigation";
import {
  slugifyCategoryName,
  slugifyCourseTitle,
  findCategoryEntry,
  findCourseBySlug,
  getCoursePath,
  LEGACY_COURSE_SLUG_REDIRECTS,
} from "@/lib/courseSlugs";

// Legacy nested course routes permanently redirect to canonical root SEO URLs.
export async function generateStaticParams() {
  const params = [];

  Object.entries(coursesData).forEach(([categoryName, category]) => {
    const categorySlug = slugifyCategoryName(categoryName);
    category.courses.forEach((course) => {
      params.push({ categorySlug, courseSlug: slugifyCourseTitle(course.title) });
    });
  });

  return params;
}

export default async function Coursepage({ params }) {
  const { categorySlug, courseSlug } = await params;
  const legacyTarget = LEGACY_COURSE_SLUG_REDIRECTS[courseSlug] || courseSlug;
  const categoryEntry = findCategoryEntry(coursesData, categorySlug);
  const category = categoryEntry?.[1] || null;
  const course = category ? findCourseBySlug(category, legacyTarget) : null;
  permanentRedirect(getCoursePath(categorySlug, course?.title || legacyTarget));
}
