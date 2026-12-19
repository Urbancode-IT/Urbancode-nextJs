import { notFound } from "next/navigation";
import NewInternalCourse from "@/app/components/CourseLayout/NewInternalCourse";
import {
  getBranchBySlug,
  getBranchCourseRouteByTrainingSlug,
  getBranchCourseRouteRecords,
  localizeBranchCourseData,
} from "@/lib/branchSeo.mjs";
import {
  getBranchCourseMetadata,
  getBranchCourseStructuredData,
  getCourseDataForBranchRoute,
} from "@/lib/branchCoursePages";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBranchCourseRouteRecords()
    .filter((route) => route.routeType === "training")
    .map((route) => route.params);
}

async function getPageDetails(params) {
  const { slug, branchSlug } = await params;
  const route = getBranchCourseRouteByTrainingSlug(slug, branchSlug);
  const branch = getBranchBySlug(branchSlug);
  if (!route || !branch) return null;

  const courseData = getCourseDataForBranchRoute(route.course);
  if (!courseData) return null;
  return { route, branch, courseData };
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
    details.courseData,
    details.branch,
    url
  );
}

export default async function BranchTrainingPage({ params }) {
  const details = await getPageDetails(params);
  if (!details) notFound();

  const { route, branch, courseData } = details;
  const schema = getBranchCourseStructuredData(
    route.course,
    courseData,
    branch,
    `${SITE_URL}${route.path}`
  );
  const localizedData = localizeBranchCourseData(
    {
      ...courseData,
      seoSlug: route.course.seoSlug,
      interviewHref: `/interview-questions/${route.course.seoSlug.replace(
        /-training-in-chennai$/,
        ""
      )}/${branch.slug}`,
    },
    branch
  );

  return (
    <>
      {schema.map((item) => (
        <script
          key={item["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <NewInternalCourse
        data={localizedData}
        branch={branch}
        parentCourseHref={`/courses/${branch.slug}`}
      />
    </>
  );
}
