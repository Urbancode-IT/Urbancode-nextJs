import assert from "node:assert/strict";
import test from "node:test";
import {
  COURSE_OFFERINGS,
  durationToIso,
  formatBatchDate,
  formatFeeInr,
  getCourseDuration,
  getCourseOffering,
  getCourseOfferingSchema,
  getUpcomingBatchDates,
} from "./courseOfferings.mjs";
import { BRANCHES } from "./branchSeo.mjs";
import { COURSE_SEO_ROUTES } from "./seoRoutesData.mjs";

const SITE = "https://www.urbancode.in";

test("every offering key is a real course page with valid values", () => {
  const slugs = new Set(COURSE_SEO_ROUTES.map((c) => c.seoSlug));
  for (const [slug, entry] of Object.entries(COURSE_OFFERINGS)) {
    assert.ok(slugs.has(slug), `unknown course slug: ${slug}`);
    if (entry.feeInr != null) {
      assert.ok(Number.isInteger(entry.feeInr) && entry.feeInr > 0, slug);
    }
    for (const d of entry.nextBatchDates || []) {
      assert.match(d, /^\d{4}-\d{2}-\d{2}$/, slug);
    }
  }
});

test("a course without data shows no fee and no dates", () => {
  assert.deepEqual(getCourseOffering("not-a-course"), {
    feeInr: null,
    nextBatchDates: [],
  });
  assert.equal(formatFeeInr(null), null);
});

test("past batch dates are hidden", () => {
  const offering = { nextBatchDates: ["2026-12-01", "2026-12-19", "2027-01-05"] };
  assert.deepEqual(getUpcomingBatchDates(offering, "2026-12-19"), [
    "2026-12-19",
    "2027-01-05",
  ]);
});

test("fees and dates are formatted for Indian readers", () => {
  assert.equal(formatFeeInr(125000), "₹1,25,000");
  assert.equal(formatBatchDate("2027-01-05"), "5 Jan 2027");
});

test("durations convert only when unambiguous", () => {
  assert.equal(durationToIso("3 months"), "P3M");
  assert.equal(durationToIso("3 Months"), "P3M");
  assert.equal(durationToIso("1.5 months"), "P6W");
  assert.equal(durationToIso("6 weeks"), "P6W");
  assert.equal(durationToIso("3–4 Weeks"), null);
  assert.equal(durationToIso("16 to 20 weeks"), null);
  assert.equal(durationToIso(undefined), null);
});

test("duration is read from either course data shape", () => {
  assert.equal(getCourseDuration({ duration: "1 month" }), "1 month");
  assert.equal(
    getCourseDuration({ highlightsData: [{ label: "Duration", value: "3 Months" }] }),
    "3 Months"
  );
  assert.equal(getCourseDuration({}), null);
});

test("course schema without a fee has a paid offer but no price", () => {
  const schema = getCourseOfferingSchema({
    siteUrl: SITE,
    seoSlug: "not-a-course",
    url: `${SITE}/x`,
    duration: "3 months",
  });
  assert.deepEqual(schema.offers, {
    "@type": "Offer",
    category: "Paid",
    url: `${SITE}/x`,
  });
  assert.equal(schema.timeRequired, "P3M");
  const trainingBranches = Object.values(BRANCHES).filter((b) => b.services.training);
  assert.equal(schema.hasCourseInstance.length, trainingBranches.length + 1);
  assert.deepEqual(schema.hasCourseInstance.at(-1), {
    "@type": "CourseInstance",
    courseMode: "Online",
  });
  for (const instance of schema.hasCourseInstance) {
    assert.equal(instance.startDate, undefined);
  }
});

test("a branch page lists only that branch plus online", () => {
  const schema = getCourseOfferingSchema({
    siteUrl: SITE,
    seoSlug: "not-a-course",
    url: `${SITE}/x`,
    branch: BRANCHES.tirunelveli,
  });
  assert.deepEqual(
    schema.hasCourseInstance.map((i) => i.location?.["@id"] || i.courseMode),
    [`${SITE}/#tirunelveli`, "Online"]
  );
  assert.equal(schema.timeRequired, undefined);
});
