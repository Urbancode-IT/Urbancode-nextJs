import { NextResponse } from "next/server";
import {
  getBranchAwarePath,
  getBranchBySlug,
  getCourseBranchRoute,
  getBranchCourseRouteRecords,
  LEGACY_BRANCH_SLUGS,
} from "@/lib/branchSeo.mjs";
import { COURSE_SEO_ROUTES } from "@/lib/seoRoutesData.mjs";

const branchCourseRoutes = getBranchCourseRouteRecords();
const legacyCourseBranchPaths = new Map(
  branchCourseRoutes.map((route) => [route.legacyPath, route.path])
);
const courseSeoSlugs = new Set(COURSE_SEO_ROUTES.map((course) => course.seoSlug));

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const canonicalCourseBranchPath = legacyCourseBranchPaths.get(pathname);
  if (canonicalCourseBranchPath) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.pathname = canonicalCourseBranchPath;
    return NextResponse.redirect(canonicalUrl, 308);
  }

  const segments = pathname.split("/").filter(Boolean);
  const branchSlug = segments[segments.length - 1];
  const canonicalBranchSlug = LEGACY_BRANCH_SLUGS[branchSlug];
  if (canonicalBranchSlug) {
    const canonicalUrl = request.nextUrl.clone();
    segments[segments.length - 1] = canonicalBranchSlug;
    canonicalUrl.pathname = `/${segments.join("/")}`;
    return NextResponse.redirect(canonicalUrl, 308);
  }

  const branch = getBranchBySlug(branchSlug);

  if (!branch) return NextResponse.next();

  const baseSegments = segments.slice(0, -1);
  const basePath = baseSegments.length ? `/${baseSegments.join("/")}` : "/";

  if (basePath === "/study-abroad" && branch.services.studyAbroad) {
    return NextResponse.next();
  }

  if (
    baseSegments.length === 1 &&
    courseSeoSlugs.has(baseSegments[0])
  ) {
    const courseBranchRoute = getCourseBranchRoute(
      baseSegments[0],
      branchSlug
    );
    if (!courseBranchRoute) return NextResponse.next();
    return NextResponse.redirect(
      new URL(courseBranchRoute.path, request.url),
      308
    );
  }

  if (
    (baseSegments[0] === "courses" && baseSegments.length >= 3) ||
    (baseSegments[0] === "training" && baseSegments.length >= 2)
  ) {
    return NextResponse.next();
  }

  // Branch thank-you pages are form redirect targets (noindexed); keep them.
  if (basePath === "/thankyou") {
    return rewriteWithBranch(request, basePath, branchSlug);
  }

  // Only pages with a real branch version (home, course catalog, contact,
  // branch course pages) may carry a branch suffix. Any other
  // /<page>/<branch> URL is a duplicate of /<page>: send it permanently to
  // the page it copies so it drops out of Google's index.
  const branchVariantPath = getBranchAwarePath(basePath, branchSlug);
  if (branchVariantPath !== pathname.replace(/\/+$/, "")) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.pathname = branchVariantPath;
    return NextResponse.redirect(canonicalUrl, 308);
  }

  return rewriteWithBranch(request, basePath, branchSlug);
}

function rewriteWithBranch(request, basePath, branchSlug) {
  const rewrittenUrl = request.nextUrl.clone();
  rewrittenUrl.pathname = basePath;
  rewrittenUrl.searchParams.set("branchSlug", branchSlug);
  return NextResponse.rewrite(rewrittenUrl);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|home-admin|lead-admin|feedback/admin).*)",
  ],
};
