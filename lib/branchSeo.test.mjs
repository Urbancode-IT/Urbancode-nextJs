import assert from "node:assert/strict";
import test from "node:test";
import {
  BRANCHES,
  getBranchAwarePath,
  getBranchBySlug,
  getBranchCourseRouteByPathSlug,
  getBranchCourseRouteRecords,
  getBranchSlugFromPath,
  getCourseBranchPath,
  localizeBranchCourseText,
} from "./branchSeo.mjs";
import { COURSE_SEO_ROUTES } from "./seoRoutesData.mjs";

test("generates a unique route for every course at every training branch", () => {
  const routes = getBranchCourseRouteRecords();
  const countsByBranch = Object.fromEntries(
    Object.keys(BRANCHES).map((branchSlug) => [
      branchSlug,
      routes.filter((route) => route.branchSlug === branchSlug).length,
    ])
  );

  assert.equal(routes.length, COURSE_SEO_ROUTES.length * 3);
  assert.deepEqual(countsByBranch, {
    velachery: COURSE_SEO_ROUTES.length,
    pallikaranai: COURSE_SEO_ROUTES.length,
    tirunelveli: COURSE_SEO_ROUTES.length,
  });
  assert.equal(
    getCourseBranchPath(
      "aws-devops-training-in-chennai",
      "velachery"
    ),
    "/aws-devops-training-in-velachery"
  );
  assert.equal(
    getCourseBranchPath(
      "aws-devops-training-in-chennai",
      "velachery-chennai"
    ),
    "/aws-devops-training-in-velachery"
  );
  assert.equal(getBranchBySlug("velachery-chennai"), BRANCHES.velachery);
  assert.equal(BRANCHES.velachery.fullName, "Velachery");
  assert.equal(BRANCHES.pallikaranai.fullName, "Pallikaranai");
  assert.equal(
    getCourseBranchPath(
      "aws-devops-training-in-chennai",
      "tirunelveli"
    ),
    "/aws-devops-training-in-tirunelveli"
  );
  assert.equal(
    getCourseBranchPath(
      "ai-powered-fullstack-training-in-chennai",
      "velachery"
    ),
    "/ai-powered-fullstack-training-in-velachery"
  );
  assert.equal(
    getCourseBranchPath("data-analytics-training-in-chennai", "velachery"),
    "/data-analytics-training-in-velachery"
  );
  assert.equal(
    getCourseBranchPath(
      "python-full-stack-training-in-chennai",
      "pallikaranai"
    ),
    "/python-full-stack-training-in-pallikaranai"
  );
  assert.equal(
    getBranchCourseRouteByPathSlug("data-analytics-training-in-velachery")
      ?.branchSlug,
    "velachery"
  );
  assert.equal(
    getBranchSlugFromPath("/data-analytics-training-in-velachery"),
    "velachery"
  );
  assert.ok(routes.every((route) => !route.path.startsWith("/courses/")));
  assert.ok(routes.every((route) => !route.path.startsWith("/training/")));
  assert.equal(new Set(routes.map((route) => route.path)).size, routes.length);
});

test("keeps navigation links within the selected branch", () => {
  assert.equal(
    getBranchSlugFromPath("/it-training-institute-in-pallikaranai"),
    "pallikaranai"
  );
  assert.equal(getBranchSlugFromPath("/pallikaranai-chennai"), "pallikaranai");
  assert.equal(
    getBranchAwarePath(
      "/courses/fullstack-development/mern-stack/velachery-chennai",
      "velachery"
    ),
    "/mern-stack-training-in-velachery"
  );
  assert.equal(
    getBranchAwarePath("/courses-categories", "tirunelveli"),
    "/courses/tirunelveli"
  );
  assert.equal(
    getBranchAwarePath(
      "/software-testing-course-in-chennai",
      "tirunelveli"
    ),
    "/courses/tirunelveli"
  );
  assert.equal(
    getBranchAwarePath("/mern-stack-training-in-chennai", "tirunelveli"),
    "/mern-stack-training-in-tirunelveli"
  );
  assert.equal(
    getBranchAwarePath("/contact-us?course=Python", "velachery"),
    "/contact-us/velachery?course=Python"
  );
  assert.equal(
    getBranchAwarePath(
      "/courses/fullstack-development/mern-stack/velachery",
      "tirunelveli"
    ),
    "/mern-stack-training-in-tirunelveli"
  );
  assert.equal(
    getBranchAwarePath(
      "/data-analytics-training-in-chennai",
      "velachery"
    ),
    "/data-analytics-training-in-velachery"
  );
  assert.equal(
    getBranchAwarePath("/courses/velachery", "tirunelveli"),
    "/courses/tirunelveli"
  );
  assert.equal(
    getBranchAwarePath("/study-abroad", "pallikaranai-chennai"),
    "/study-abroad"
  );
  assert.equal(
    getBranchAwarePath(
      "/study-abroad/velachery",
      "tirunelveli"
    ),
    "/study-abroad"
  );
});

test("localizes course availability statements but preserves unrelated city references", () => {
  const branch = BRANCHES.pallikaranai;
  const copy =
    "Classroom batches in Velachery, Pallikaranai and Tirunelveli. " +
    "Prepare for interviews with employers in Chennai.";

  assert.equal(
    localizeBranchCourseText(copy, branch),
    "Classroom batches in Pallikaranai. " +
      "Prepare for interviews with employers in Chennai."
  );
});

test("does not append a branch to pages without a branch version", () => {
  for (const path of [
    "/about-us",
    "/privacy-policy",
    "/jobs",
    "/interview-questions/angular",
    "/blogs/some-post",
    "/study-abroad/canada",
  ]) {
    assert.equal(getBranchAwarePath(path, "velachery"), path);
  }
  assert.equal(
    getBranchAwarePath("/about-us/pallikaranai", "pallikaranai"),
    "/about-us"
  );
  assert.equal(
    getBranchAwarePath("/jobs/tirunelveli?ref=footer", "velachery"),
    "/jobs?ref=footer"
  );
  assert.equal(
    getBranchAwarePath("/interview-questions/angular/velachery", "velachery"),
    "/interview-questions/angular"
  );
});

test("keeps the real branch versions", () => {
  assert.equal(getBranchAwarePath("/", "velachery"), "/velachery");
  assert.equal(getBranchAwarePath("/velachery", "velachery"), "/velachery");
  assert.equal(
    getBranchAwarePath("/contact-us/velachery", "velachery"),
    "/contact-us/velachery"
  );
  assert.equal(
    getBranchAwarePath("/courses/tirunelveli", "tirunelveli"),
    "/courses/tirunelveli"
  );
  assert.equal(
    getBranchAwarePath("/study-abroad", "velachery"),
    "/study-abroad/velachery"
  );
  assert.equal(
    getBranchAwarePath("/study-abroad/velachery", "velachery"),
    "/study-abroad/velachery"
  );
  assert.equal(
    getBranchAwarePath("/mern-stack-training-in-velachery", "velachery"),
    "/mern-stack-training-in-velachery"
  );
});
