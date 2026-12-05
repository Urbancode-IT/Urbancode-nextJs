import {
  CATEGORY_SEO_ROUTES,
  COURSE_SEO_ROUTES,
} from "./seoRoutesData.mjs";

export const BRANCHES = Object.freeze({
  velachery: Object.freeze({
    slug: "velachery",
    id: "velachery",
    name: "Velachery",
    fullName: "Velachery",
    city: "Chennai",
    address:
      "52/159, Velachery Rd, next to Guru Nanak College, near Phoenix Marketcity, Anna Garden, Velachery, Chennai, Tamil Nadu 600042",
    streetAddress:
      "52/159, Velachery Rd, next to Guru Nanak College, near Phoenix Marketcity, Anna Garden, Velachery",
    postalCode: "600042",
    phoneDisplay: "+91 98787 98797",
    phoneHref: "+919878798797",
    studyAbroadPhoneDisplay: "+91 85980 95980",
    studyAbroadPhoneHref: "+918598095980",
    mapUrl: "https://www.google.com/maps?cid=9830790481062909186",
    services: Object.freeze({ training: true, studyAbroad: true }),
    geo: Object.freeze({ latitude: 12.9419, longitude: 80.2076 }),
  }),
  pallikaranai: Object.freeze({
    slug: "pallikaranai",
    id: "pallikaranai",
    name: "Pallikaranai",
    fullName: "Pallikaranai",
    city: "Chennai",
    address:
      "9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100",
    streetAddress: "9/29, 5th St, Kamakoti Nagar, Pallikaranai",
    postalCode: "600100",
    phoneDisplay: "+91 98787 98797",
    phoneHref: "+919878798797",
    mapUrl: "https://www.google.com/maps?cid=3800681766627067121",
    services: Object.freeze({ training: true, studyAbroad: false }),
    geo: Object.freeze({ latitude: 12.9377, longitude: 80.2154 }),
  }),
  tirunelveli: Object.freeze({
    slug: "tirunelveli",
    id: "tirunelveli",
    name: "Tirunelveli",
    fullName: "Tirunelveli",
    city: "Tirunelveli",
    address:
      "Fab Sapphire Towers, No.29/5, 4th Floor, South Bye Pass Road, Tirunelveli, Tamil Nadu 627005",
    streetAddress:
      "Fab Sapphire Towers, No.29/5, 4th Floor, South Bye Pass Road",
    postalCode: "627005",
    phoneDisplay: "+91 99676 99674",
    phoneHref: "+919967699674",
    mapUrl: "https://maps.app.goo.gl/6VQpva4Me3jy1QpY6",
    services: Object.freeze({ training: true, studyAbroad: false }),
    geo: Object.freeze({ latitude: 8.6988, longitude: 77.727 }),
  }),
});

export const LEGACY_BRANCH_SLUGS = Object.freeze({
  "velachery-chennai": "velachery",
  "pallikaranai-chennai": "pallikaranai",
});

const courseBySeoSlug = new Map(
  COURSE_SEO_ROUTES.map((course) => [course.seoSlug, course])
);
const trainingBranchSlugs = Object.freeze(Object.keys(BRANCHES));

export const COURSE_BRANCH_AVAILABILITY = Object.freeze(
  Object.fromEntries(
    COURSE_SEO_ROUTES.map((course) => [
      course.seoSlug,
      trainingBranchSlugs,
    ])
  )
);

function getCourseBasePath(course) {
  const legacyCourseSlug = course.oldCourseSlugs?.[0];
  if (legacyCourseSlug) {
    return `/courses/${course.oldCategorySlug}/${legacyCourseSlug}`;
  }
  if (course.trainingSlug) {
    return `/training/${course.trainingSlug}`;
  }
  return null;
}

for (const [seoSlug, branchSlugs] of Object.entries(
  COURSE_BRANCH_AVAILABILITY
)) {
  const course = courseBySeoSlug.get(seoSlug);
  if (
    !course ||
    !getCourseBasePath(course) ||
    !course.seoSlug.endsWith("-in-chennai")
  ) {
    throw new Error(`Branch availability references an unknown route: ${seoSlug}`);
  }
  for (const branchSlug of branchSlugs) {
    if (!BRANCHES[branchSlug]?.services.training) {
      throw new Error(
        `Branch availability references an unavailable training branch: ${branchSlug}`
      );
    }
  }
}

export function getBranchBySlug(branchSlug) {
  return BRANCHES[LEGACY_BRANCH_SLUGS[branchSlug] || branchSlug] || null;
}

export function getBranchSlugFromPath(pathname) {
  const path = String(pathname || "/").split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  const branchCourseRoute = getBranchCourseRouteRecords().find(
    (route) => route.path === path
  );
  if (branchCourseRoute) return branchCourseRoute.branchSlug;

  const pathBranch = path.split("/").pop();
  if (BRANCHES[pathBranch]) return pathBranch;
  if (LEGACY_BRANCH_SLUGS[pathBranch]) return LEGACY_BRANCH_SLUGS[pathBranch];

  const branchLandingPaths = {
    "/it-training-institute-in-velachery": "velachery",
    "/it-training-institute-in-pallikaranai": "pallikaranai",
    "/it-training-institute-in-tirunelveli": "tirunelveli",
  };
  return branchLandingPaths[path] || null;
}

export function getBranchAwarePath(path, branchSlug) {
  const canonicalBranchSlug = LEGACY_BRANCH_SLUGS[branchSlug] || branchSlug;
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    !BRANCHES[canonicalBranchSlug]
  ) {
    return path;
  }

  const suffixIndex = path.search(/[?#]/);
  const basePath = suffixIndex < 0 ? path : path.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : path.slice(suffixIndex);
  let normalizedPath = basePath.replace(/\/+$/, "") || "/";
  const existingBranch = normalizedPath.split("/").pop();
  const existingBranchSlug =
    LEGACY_BRANCH_SLUGS[existingBranch] ||
    (BRANCHES[existingBranch] ? existingBranch : null);
  const existingCourseRoute = getBranchCourseRouteRecords().find(
    (route) => route.path === normalizedPath
  );
  if (existingCourseRoute) {
    return `${getCourseBranchPath(
      existingCourseRoute.seoSlug,
      canonicalBranchSlug
    )}${suffix}`;
  }
  if (
    existingBranchSlug &&
    normalizedPath.startsWith("/study-abroad/") &&
    !BRANCHES[canonicalBranchSlug].services.studyAbroad
  ) {
    normalizedPath =
      normalizedPath.slice(0, -(existingBranch.length + 1)) || "/";
    return `${normalizedPath}${suffix}`;
  }
  if (existingBranch === canonicalBranchSlug) return path;
  if (existingBranchSlug) {
    normalizedPath =
      normalizedPath.slice(0, -(existingBranch.length + 1)) || "/";
  }
  if (
    normalizedPath === "/study-abroad" &&
    !BRANCHES[canonicalBranchSlug].services.studyAbroad
  ) {
    return `${normalizedPath}${suffix}`;
  }
  if (normalizedPath === "/") return `/${canonicalBranchSlug}${suffix}`;
  if (
    normalizedPath === "/courses" ||
    normalizedPath === "/courses-categories"
  ) {
    return `/courses/${canonicalBranchSlug}${suffix}`;
  }

  const course = COURSE_SEO_ROUTES.find(
    (item) =>
      normalizedPath === `/${item.seoSlug}` ||
      normalizedPath === getCourseBasePath(item)
  );
  if (course) {
    return `${getCourseBranchPath(course.seoSlug, canonicalBranchSlug)}${suffix}`;
  }

  const category = CATEGORY_SEO_ROUTES.find(
    (item) => normalizedPath === `/${item.seoSlug}`
  );
  if (category) {
    return `/courses/${canonicalBranchSlug}${suffix}`;
  }

  return `${normalizedPath}/${canonicalBranchSlug}${suffix}`;
}

export function getCourseBranchPath(seoSlug, branchSlug) {
  const canonicalBranchSlug = LEGACY_BRANCH_SLUGS[branchSlug] || branchSlug;
  const course = courseBySeoSlug.get(seoSlug);
  if (
    !course ||
    !BRANCHES[canonicalBranchSlug]?.services.training ||
    !COURSE_BRANCH_AVAILABILITY[seoSlug]?.includes(canonicalBranchSlug)
  ) {
    return null;
  }
  return course.seoSlug.endsWith("-in-chennai")
    ? `/${course.seoSlug.replace(/-in-chennai$/, `-in-${canonicalBranchSlug}`)}`
    : null;
}

export function getBranchCourseRouteRecords() {
  return Object.entries(COURSE_BRANCH_AVAILABILITY).flatMap(
    ([seoSlug, branchSlugs]) => {
      const course = courseBySeoSlug.get(seoSlug);
      return branchSlugs.map((branchSlug) => {
        const path = getCourseBranchPath(seoSlug, branchSlug);
        const route = {
          seoSlug,
          branchSeoSlug: path.slice(1),
          branchSlug,
          path,
          legacyPath: `${getCourseBasePath(course)}/${branchSlug}`,
          course,
        };
        if (course.oldCourseSlugs?.[0]) {
          route.params = {
            categorySlug: course.oldCategorySlug,
            courseSlug: course.oldCourseSlugs[0],
            branchSlug,
          };
          route.routeType = "course";
        } else {
          route.params = { slug: course.trainingSlug, branchSlug };
          route.routeType = "training";
        }
        return route;
      });
    }
  );
}

export function getCourseBranchRoute(seoSlug, branchSlug) {
  return (
    getBranchCourseRouteRecords().find(
      (route) =>
        route.seoSlug === seoSlug && route.branchSlug === branchSlug
    ) || null
  );
}

export function getBranchCourseRouteByPathSlug(branchSeoSlug) {
  return (
    getBranchCourseRouteRecords().find(
      (route) => route.branchSeoSlug === branchSeoSlug
    ) || null
  );
}

export function getBranchCourseRouteByLegacyPath(categorySlug, courseSlug, branchSlug) {
  const route = getBranchCourseRouteRecords().find(
    (candidate) =>
      candidate.routeType === "course" &&
      candidate.params.categorySlug === categorySlug &&
      candidate.params.courseSlug === courseSlug &&
      candidate.branchSlug === branchSlug
  );
  return route || null;
}

export function getBranchCourseRouteByTrainingSlug(trainingSlug, branchSlug) {
  const route = getBranchCourseRouteRecords().find(
    (candidate) =>
      candidate.routeType === "training" &&
      candidate.params.slug === trainingSlug &&
      candidate.branchSlug === branchSlug
  );
  return route || null;
}

export function getBranchOrganizationSchemas(siteUrl) {
  return Object.values(BRANCHES).map((branch) => ({
    "@type": "EducationalOrganization",
    "@id": `${siteUrl}/#${branch.id}`,
    name: `Urbancode - ${branch.name} Branch`,
    parentOrganization: { "@id": `${siteUrl}/#organization` },
    url: siteUrl,
    telephone: branch.phoneDisplay,
    priceRange: "₹₹",
    areaServed: [branch.city, "Tamil Nadu"],
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.streetAddress,
      addressLocality: branch.city,
      addressRegion: "Tamil Nadu",
      postalCode: branch.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.geo.latitude,
      longitude: branch.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    hasMap: branch.mapUrl,
  }));
}

export function localizeBranchCourseText(value, branch) {
  if (typeof value !== "string" || !branch) return value;
  let localized = value
    .replace(
      /Velachery,\s*Pallikaranai\s*\(Chennai\)\s*(?:,\s*)?and\s*Tirunelveli/gi,
      branch.fullName
    )
    .replace(
      /Velachery,\s*Pallikaranai\s*(?:,\s*)?and\s*Tirunelveli/gi,
      branch.fullName
    )
    .replace(
      /Velachery,\s*Pallikaranai\s*\(Chennai\)\s*or\s*Tirunelveli/gi,
      branch.fullName
    )
    .replace(/Velachery\s+and\s+Pallikaranai\s*\(Chennai\)/gi, branch.fullName)
    .replace(/Velachery\s+and\s+Pallikaranai/gi, branch.fullName)
    .replace(/Velachery,\s*Pallikaranai,\s*Tirunelveli/gi, branch.fullName)
    .replace(
      /offline\s*\(Velachery,\s*Pallikaranai,\s*Tirunelveli\)/gi,
      `offline (${branch.fullName})`
    );

  const courseLocationPattern =
    /\b((?:course|training|classes|classroom|batch(?:es)?|program(?:me)?)\b[^.!?]{0,100}?)\bin Chennai\b/i;
  if (courseLocationPattern.test(localized)) {
    localized = localized.replace(
      courseLocationPattern,
      `$1in ${branch.fullName}`
    );
  }

  return localized;
}

export function localizeBranchCourseData(value, branch) {
  if (typeof value === "string") {
    return localizeBranchCourseText(value, branch);
  }
  if (Array.isArray(value)) {
    return value.map((item) => localizeBranchCourseData(item, branch));
  }
  if (!value || typeof value !== "object" || value.$$typeof) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [
      key,
      localizeBranchCourseData(child, branch),
    ])
  );
}
