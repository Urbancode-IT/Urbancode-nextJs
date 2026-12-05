import Courses from "./[categorySlug]/Courses";
import { SITE_URL, DEFAULT_OG_IMAGE } from "../../lib/siteConfig";
import { getBranchBySlug, getBranchCourseRouteRecords } from "@/lib/branchSeo.mjs";

const defaultMetadata = {
 title: "IT & Coding Courses in Chennai, Tamil Nadu | Urbancode",
 description:
 "Browse Full Stack, AI, Data Engineering, Software Testing, Cloud and more at Urbancode - Velachery & Pallikaranai campuses, Tirunelveli and live online batches with placement assistance.",
 keywords: [
 "IT courses Chennai",
 "coding courses Tamil Nadu",
 "full stack course Chennai",
 "AI course Chennai",
 "data engineering course Chennai",
 "software testing course Chennai",
 "Urbancode Edutech courses",
 ],
 openGraph: {
 title: "IT & Coding Courses in Chennai | Urbancode Edutech",
 description:
 "Compare job-oriented programmes with live projects and placement assistance in Chennai and across Tamil Nadu.",
 url: `${SITE_URL}/courses`,
 siteName: "Urbancode Edutech",
 images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
 type: "website",
 locale: "en_IN",
 },
 twitter: {
 card: "summary_large_image",
 title: "IT & Coding Courses in Chennai | Urbancode",
 images: [DEFAULT_OG_IMAGE],
 },
 alternates: {
 canonical: `${SITE_URL}/courses`,
 },
};

export async function generateMetadata({ searchParams }) {
 const { branchSlug } = await searchParams;
 const branch = getBranchBySlug(branchSlug);
 if (!branch) return defaultMetadata;

 const title = `IT & Coding Courses in ${branch.fullName} | Urbancode`;
 const description =
 `Browse job-oriented IT courses available at Urbancode ${branch.fullName}, ` +
 "with live projects, mentoring, and placement assistance.";
 const url = `${SITE_URL}/courses/${branch.slug}`;

 return {
 ...defaultMetadata,
 title,
 description,
 alternates: { canonical: url },
 openGraph: {
  ...defaultMetadata.openGraph,
  title,
  description,
  url,
 },
 twitter: { ...defaultMetadata.twitter, title },
 };
}

export default async function Page({ searchParams }) {
 const { branchSlug } = await searchParams;
 const branch = getBranchBySlug(branchSlug);
 const branchCourses = branch
 ? getBranchCourseRouteRecords()
    .filter((route) => route.branchSlug === branch.slug)
    .map((route) => ({
     categorySlug: route.params.categorySlug || null,
     courseSlug: route.params.courseSlug || null,
     displayName: route.course.displayName,
     href: route.path,
    }))
 : [];

 return <Courses branch={branch} branchCourses={branchCourses} />;
}
