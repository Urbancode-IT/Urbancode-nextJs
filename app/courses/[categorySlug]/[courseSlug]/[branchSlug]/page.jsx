import { notFound } from "next/navigation";
import coursesData from "../../coursesData";
import SingleCoursepage from "../SingleCoursepage";
import {
  getBranchBySlug,
  getBranchCourseRouteByLegacyPath,
  getBranchCourseRouteRecords,
} from "@/lib/branchSeo.mjs";
import {
  getBranchCourseMetadata,
  getBranchCourseStructuredData,
} from "@/lib/branchCoursePages";
import { findCategoryEntry, findCourseBySlug } from "@/lib/courseSlugs";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBranchCourseRouteRecords()
    .filter((route) => route.routeType === "course")
    .map((route) => route.params);
}

async function getPageDetails(params) {
  const { categorySlug, courseSlug, branchSlug } = await params;
  const route = getBranchCourseRouteByLegacyPath(
    categorySlug,
    courseSlug,
    branchSlug
  );
  const branch = getBranchBySlug(branchSlug);
  if (!route || !branch) return null;

  const category = findCategoryEntry(coursesData, categorySlug)?.[1];
  const course =
    category && findCourseBySlug(category, courseSlug);
  if (!course) return null;

  return { route, branch, course };
}

export async function generateMetadata({ params }) {
  const details = await getPageDetails(params);
  if (!details) {
    return {
      title: "Course not found | Urbancode",
      robots: { index: false, follow: false },
    };
  }
  const url = `${SITE_URL}${details.route.path}`;
  return getBranchCourseMetadata(
    details.route.course,
    details.course,
    details.branch,
    url
  );
}

export default async function BranchCoursePage({ params }) {
  const details = await getPageDetails(params);
  if (!details) notFound();

  const { route, branch, course } = details;
  const schema = getBranchCourseStructuredData(
    route.course,
    course,
    branch,
    `${SITE_URL}${route.path}`
  );
  const interviewHref = `/interview-questions/${route.course.seoSlug.replace(
    /-training-in-chennai$/,
    ""
  )}/${branch.slug}`;

  return (
    <>
      {schema.map((item, index) => (
        <script
          key={item["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <SingleCoursepage
        params={{
          categorySlug: route.course.oldCategorySlug,
          courseSlug: route.course.oldCourseSlugs[0],
        }}
        course={course}
        interviewHref={interviewHref}
        branch={branch}
        parentCourseHref={`/courses/${branch.slug}`}
      />
    </>
  );
}
