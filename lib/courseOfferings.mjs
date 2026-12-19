/**
 * Course fees and batch start dates shown on course pages and in Course
 * structured data.
 *
 * Only add real, confirmed values here. A course without an entry (or with
 * `feeInr: null`) shows "Fees on request", and a course without upcoming
 * dates asks the visitor to enquire for the next batch date. Past dates are
 * hidden automatically.
 *
 * Key: the course SEO slug from lib/seoRoutesData.mjs, e.g.
 *   "mern-stack-development-training-in-chennai": {
 *     feeInr: 35000,                       // whole rupees, or null
 *     nextBatchDates: ["2027-01-12"],      // YYYY-MM-DD, any order
 *   },
 */
import { BRANCHES } from "./branchSeo.mjs";

export const COURSE_OFFERINGS = Object.freeze({});

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function getCourseOffering(seoSlug) {
  const entry = (seoSlug && COURSE_OFFERINGS[seoSlug]) || {};
  const feeInr =
    Number.isFinite(entry.feeInr) && entry.feeInr > 0 ? entry.feeInr : null;
  const nextBatchDates = Array.isArray(entry.nextBatchDates)
    ? entry.nextBatchDates.filter((d) => ISO_DATE.test(d)).sort()
    : [];
  return { feeInr, nextBatchDates };
}

/** "YYYY-MM-DD" for today in India, where every batch runs. */
export function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function getUpcomingBatchDates(offering, today = todayInIndia()) {
  return (offering?.nextBatchDates || []).filter((d) => d >= today);
}

export function formatFeeInr(feeInr) {
  if (!feeInr) return null;
  return `₹${new Intl.NumberFormat("en-IN").format(feeInr)}`;
}

export function formatBatchDate(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/**
 * "3 months" -> "P3M", "1.5 months" -> "P6W", "6 weeks" -> "P6W".
 * Returns null for anything else (ranges, free text) rather than guessing.
 */
export function durationToIso(duration) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(month|week)s?\s*$/i.exec(
    String(duration || "")
  );
  if (!match) return null;
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  if (unit === "week") {
    return Number.isInteger(amount) ? `P${amount}W` : null;
  }
  if (Number.isInteger(amount)) return `P${amount}M`;
  const weeks = amount * 4;
  return Number.isInteger(weeks) ? `P${weeks}W` : null;
}

/**
 * The parts of a schema.org Course built from real offering data:
 * where and how it runs (each classroom branch plus live online), the
 * typical duration, and a paid offer that carries a price only when one
 * is set above.
 */
export function getCourseOfferingSchema({
  siteUrl,
  seoSlug,
  url,
  duration,
  branch = null,
  today = todayInIndia(),
}) {
  const offering = getCourseOffering(seoSlug);
  const startDate = getUpcomingBatchDates(offering, today)[0];
  const branches = branch ? [branch] : Object.values(BRANCHES).filter(
    (b) => b.services?.training
  );

  const instance = (fields) => ({
    "@type": "CourseInstance",
    ...fields,
    ...(startDate ? { startDate } : {}),
  });

  const hasCourseInstance = [
    ...branches.map((b) =>
      instance({
        courseMode: "Onsite",
        location: { "@id": `${siteUrl}/#${b.id}` },
      })
    ),
    instance({ courseMode: "Online" }),
  ];

  const offers = {
    "@type": "Offer",
    category: "Paid",
    url,
    ...(offering.feeInr
      ? { price: offering.feeInr, priceCurrency: "INR" }
      : {}),
  };

  const timeRequired = durationToIso(duration);

  return {
    hasCourseInstance,
    offers,
    ...(timeRequired ? { timeRequired } : {}),
  };
}

/** Duration text from either course data shape (coursesData or newCourseData). */
export function getCourseDuration(courseData) {
  if (!courseData) return null;
  if (courseData.duration) return courseData.duration;
  const item = (courseData.highlightsData || []).find(
    (h) => h?.label === "Duration" && typeof h.value === "string"
  );
  return item?.value || null;
}
