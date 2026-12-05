import { CATEGORY_SEO_ROUTES, COURSE_SEO_ROUTES } from "./lib/seoRoutesData.mjs";
import {
  BRANCHES,
  getBranchCourseRouteRecords,
} from "./lib/branchSeo.mjs";
const baseUrl = "https://www.urbancode.in";

function generateDynamicPaths() {
  return [
    ...CATEGORY_SEO_ROUTES.map((category) => `${baseUrl}/${category.seoSlug}`),
    ...COURSE_SEO_ROUTES.map((course) => `${baseUrl}/${course.seoSlug}`),
    ...getBranchCourseRouteRecords().map(
      (route) => `${baseUrl}${route.path}`
    ),
    ...Object.values(BRANCHES).flatMap((branch) => [
      `${baseUrl}/${branch.slug}`,
      `${baseUrl}/courses/${branch.slug}`,
      `${baseUrl}/contact-us/${branch.slug}`,
    ]),
    `${baseUrl}/study-abroad/velachery`,
  ];
}

export default {
  siteUrl: baseUrl,
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 7000,
  exclude: ["/admin/*", "/api/*"],

  additionalPaths: async () => {
    const dynamicPaths = generateDynamicPaths();

    const staticPaths = [
      `${baseUrl}/`,
      `${baseUrl}/about-us`,
      `${baseUrl}/contact-us`,
      `${baseUrl}/courses-categories`,
      `${baseUrl}/internship`,
      `${baseUrl}/be-our-mentor`,
      `${baseUrl}/projects`,
      `${baseUrl}/kids-courses`,
    ];

    return [...staticPaths, ...dynamicPaths].map((url) => ({
      loc: url,
      changefreq: "weekly",
      priority: 0.8,
    }));
  },
};
