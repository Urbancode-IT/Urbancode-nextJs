import coursesData from "../app/courses/[categorySlug]/coursesData.js";
import { newCourseData } from "../app/data/newCourseData.js";
import {
  findCategoryEntry,
  findCourseBySlug,
} from "./courseSlugs.js";
import {
  localizeBranchCourseText,
} from "./branchSeo.mjs";
import { SITE_URL, DEFAULT_OG_IMAGE } from "./siteConfig.js";
import { DESCRIPTION_MAX, fitDescription, fitTitle } from "./seoText.mjs";
import {
  getCourseDuration,
  getCourseOfferingSchema,
} from "./courseOfferings.mjs";

export function getCourseDataForBranchRoute(courseInfo) {
  if (!courseInfo) return null;
  if (courseInfo.trainingOnly && courseInfo.trainingSlug) {
    return newCourseData[courseInfo.trainingSlug] || null;
  }
  const categoryEntry = findCategoryEntry(
    coursesData,
    courseInfo.oldCategorySlug
  );
  const category = categoryEntry?.[1] || null;
  const oldCourseSlug = courseInfo.oldCourseSlugs?.[0];
  return category && oldCourseSlug
    ? findCourseBySlug(category, oldCourseSlug)
    : null;
}

// Branch course pages reuse the Chennai course content, so their canonical
// points at the Chennai course page. The branch URL stays live for visitors,
// branch hubs and ads; only the search-engine signal is consolidated.
// To make a branch page self-canonical again (e.g. once it has its own local
// content), return the page's own URL from this function instead.
export function getBranchCourseCanonicalUrl(courseInfo) {
  return `${SITE_URL}/${courseInfo.seoSlug}`;
}

export function getBranchCourseMetadata(courseInfo, courseData, branch) {
  const displayName = courseInfo.displayName;
  const url = getBranchCourseCanonicalUrl(courseInfo);
  const sourceDescription =
    courseData?.shortDesc ||
    courseData?.heroData?.subtitle ||
    courseData?.desc ||
    `${displayName} course with practical projects and placement assistance.`;
  const localizedDescription = localizeBranchCourseText(
    sourceDescription,
    branch
  );
  const firstDescriptionSentence =
    localizedDescription.split(/(?<=[.!?])\s+/)[0] || localizedDescription;
  const mentionsBranch = firstDescriptionSentence.includes(branch.fullName);
  const lead = mentionsBranch
    ? firstDescriptionSentence
    : `${displayName} training at Urbancode ${branch.fullName}. ${firstDescriptionSentence}`;
  const withBrand = `${lead} Classroom batches at Urbancode ${branch.fullName}.`;
  const description =
    mentionsBranch && withBrand.length <= DESCRIPTION_MAX
      ? withBrand
      : fitDescription(lead);
  const title = fitTitle([
    `${displayName} Training in ${branch.fullName} | Urbancode`,
    `${displayName} Training in ${branch.fullName}`,
    `${displayName} Course in ${branch.fullName}`,
    `${displayName} in ${branch.fullName}`,
  ]);
  const imagePath = courseData?.img || courseData?.heroData?.image;
  const image = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `${SITE_URL}${imagePath}`
    : DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    keywords: [
      `${displayName} training in ${branch.fullName}`,
      `${displayName} course ${branch.fullName}`,
      `${displayName} ${branch.name}`,
      "Urbancode Edutech",
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Urbancode Edutech",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: "en_IN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export function getBranchCourseStructuredData(courseInfo, courseData, branch, url) {
  const displayName = courseInfo.displayName;
  const sourceDescription =
    courseData?.shortDesc ||
    courseData?.heroData?.subtitle ||
    courseData?.desc ||
    `${displayName} training with practical projects and placement assistance.`;
  const description = localizeBranchCourseText(sourceDescription, branch);
  const courseUrl = `${SITE_URL}/${courseInfo.seoSlug}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: `${displayName} Training in ${branch.fullName}`,
      description,
      url,
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Urbancode Edutech",
        sameAs: SITE_URL,
      },
      ...getCourseOfferingSchema({
        siteUrl: SITE_URL,
        seoSlug: courseInfo.seoSlug,
        url,
        duration: getCourseDuration(courseData),
        branch,
      }),
      areaServed: branch.fullName,
      inLanguage: ["en", "ta"],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: displayName,
          item: courseUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${displayName} in ${branch.fullName}`,
          item: url,
        },
      ],
    },
  ];
}
