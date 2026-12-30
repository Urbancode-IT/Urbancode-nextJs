import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import homeTa from "./content/home.ta.mjs";
import homeHi from "./content/home.hi.mjs";
import courseLayout from "./content/courseLayout.mjs";
import COURSES from "./content/courses/index.mjs";
import { FORM_LABELS, SHELL_MESSAGES } from "./content/shell.mjs";
import {
  TRANSLATED_PAGES,
  getHreflang,
  getLanguageMenu,
  getPublishedLocalizedRoutes,
  getTranslatedPaths,
  localizeHref,
  shouldShowDrafts,
  splitLocale,
} from "./locales.mjs";

const HOME = { ta: homeTa, hi: homeHi };
const PAGE = "/it-training-institute-in-velachery";
const root = new URL("../../", import.meta.url);

/** Tests run on "/" in both languages plus one Tamil page, whatever is live. */
function setup(t, { published = {}, drafts = "" }) {
  const env = process.env.SHOW_DRAFT_TRANSLATIONS;
  const saved = structuredClone(TRANSLATED_PAGES);
  t.after(() => {
    process.env.SHOW_DRAFT_TRANSLATIONS = env ?? "";
    Object.assign(TRANSLATED_PAGES, saved);
  });
  process.env.SHOW_DRAFT_TRANSLATIONS = drafts;
  TRANSLATED_PAGES.ta = { "/": false, [PAGE]: false };
  TRANSLATED_PAGES.hi = { "/": false };
  for (const [locale, paths] of Object.entries(published)) {
    for (const path of paths) TRANSLATED_PAGES[locale][path] = true;
  }
}

test("drafts show only in development, on previews or when asked for", () => {
  assert.equal(shouldShowDrafts({ NODE_ENV: "production" }), false);
  assert.equal(shouldShowDrafts({ NODE_ENV: "production", VERCEL_ENV: "production" }), false);
  assert.equal(shouldShowDrafts({ NODE_ENV: "production", VERCEL_ENV: "preview" }), true);
  assert.equal(shouldShowDrafts({ NODE_ENV: "development" }), true);
});

test("the live site shows nothing of a draft", (t) => {
  setup(t, {});
  assert.deepEqual(getTranslatedPaths("ta"), []);
  assert.deepEqual(getLanguageMenu(PAGE), []);
  assert.deepEqual(getPublishedLocalizedRoutes(), []);
  assert.equal(getHreflang(PAGE), undefined);
  assert.equal(localizeHref(PAGE, "ta"), PAGE);
});

test("previews can open drafts, but hreflang and sitemap still leave them out", (t) => {
  setup(t, { drafts: "1" });
  assert.deepEqual(getLanguageMenu(PAGE).map((l) => l.href), [PAGE, `/ta${PAGE}`, "/hi"]);
  assert.equal(getHreflang(PAGE), undefined);
  assert.deepEqual(getPublishedLocalizedRoutes(), []);
});

test("published pages join the menu, links, sitemap and hreflang", (t) => {
  setup(t, { published: { ta: ["/", PAGE] } });
  assert.deepEqual(getLanguageMenu(`/ta${PAGE}`).map((l) => l.href), [PAGE, `/ta${PAGE}`]);
  assert.deepEqual(getLanguageMenu("/about-us").map((l) => l.href), ["/about-us", "/ta"]);
  assert.deepEqual(getPublishedLocalizedRoutes().map((r) => r.path), ["/ta", `/ta${PAGE}`]);
  const site = "https://www.urbancode.in";
  assert.deepEqual(getHreflang(PAGE), {
    en: site + PAGE,
    ta: `${site}/ta${PAGE}`,
    "x-default": site + PAGE,
  });
  assert.equal(localizeHref(`${PAGE}?a=1#b`, "ta"), `/ta${PAGE}?a=1#b`);
  assert.equal(localizeHref("/about-us", "ta"), "/about-us");
  assert.equal(localizeHref("https://wa.me/1", "ta"), "https://wa.me/1");
});

test("splitLocale only reads whole language prefixes", () => {
  assert.deepEqual(splitLocale("/ta"), { locale: "ta", path: "/" });
  assert.deepEqual(splitLocale("/ta/about-us/"), { locale: "ta", path: "/about-us" });
  assert.deepEqual(splitLocale("/tableau-training-in-chennai").locale, "en");
  assert.deepEqual(splitLocale("/constructor").locale, "en");
});

test("Tamil and Hindi translate the same labels", () => {
  const same = (a, b) => assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
  same(SHELL_MESSAGES.ta, SHELL_MESSAGES.hi);
  same(FORM_LABELS.ta, FORM_LABELS.hi);
  same(homeTa.text, homeHi.text);
});

test("every home page translation still matches English text in the components", () => {
  const dir = new URL("app/components/Home/v2/", root);
  const source = readdirSync(dir)
    .filter((file) => file.endsWith(".jsx"))
    .map((file) => readFileSync(new URL(file, dir), "utf8"))
    .join("\n");
  const patterns = source
    .replaceAll("${locationName}", "Chennai")
    .replaceAll("${total}", "7");
  for (const key of Object.keys(homeTa.text)) assert.ok(patterns.includes(key), key);
});

for (const [locale, page] of Object.entries(HOME)) {
  test(`${locale}: home title and description fit in search results`, () => {
    assert.ok(page.title.length <= 60, page.title);
    assert.ok(page.description.length <= 155, String(page.description.length));
  });
}

test("the language menu on a branch course page opens the same course", () => {
  const visible = process.env.SHOW_DRAFT_TRANSLATIONS;
  process.env.SHOW_DRAFT_TRANSLATIONS = "1";
  try {
    assert.deepEqual(
      getLanguageMenu("/aws-training-in-velachery").map((l) => l.href),
      ["/aws-training-in-velachery", "/ta/aws-training-in-chennai", "/hi/aws-training-in-chennai"],
    );
  } finally {
    if (visible === undefined) delete process.env.SHOW_DRAFT_TRANSLATIONS;
    else process.env.SHOW_DRAFT_TRANSLATIONS = visible;
  }
});

test("every course page in the registry has Tamil and Hindi text, and the other way round", () => {
  for (const locale of ["ta", "hi"]) {
    const listed = Object.keys(TRANSLATED_PAGES[locale]).filter((path) => COURSES[path.slice(1)]);
    assert.deepEqual(
      listed.map((path) => path.slice(1)).sort(),
      Object.keys(COURSES).sort(),
    );
  }
});

test("course layout labels still match English text in the components", () => {
  assert.deepEqual(Object.keys(courseLayout.ta.text), Object.keys(courseLayout.hi.text));
  const source = [
    "app/components/CourseLayout/NewInternalCourse.jsx",
    "app/components/CourseLayout/KidsMascot.jsx",
    "app/components/CourseLayout/ProgramCohorts.jsx",
    "app/components/CourseLayout/CourseEnquiryPanel.jsx",
    "app/courses/[categorySlug]/[courseSlug]/SingleCoursepage.jsx",
    "app/courses/[categorySlug]/coursesData.js",
  ]
    .map((file) => readFileSync(new URL(file, root), "utf8"))
    .join("\n");
  for (const key of Object.keys(courseLayout.ta.text)) {
    if (key.startsWith("Classroom at ")) continue; // built from the branch names
    assert.ok(source.includes(key), key);
  }
});

for (const [slug, course] of Object.entries(COURSES)) {
  test(`${slug}: Tamil and Hindi are complete and fit in search results`, () => {
    const shape = ({ curriculum, faqs, sharedFaqs, subCourses = [] }) => [
      curriculum.map((m) => m.items.length),
      faqs.length,
      sharedFaqs,
      subCourses.map((s) => s.features.length),
    ];
    assert.deepEqual(shape(course.ta), shape(course.hi));
    for (const page of [course.ta, course.hi]) {
      assert.ok(page.title.length <= 60, page.title);
      assert.ok(page.description.length <= 155, String(page.description.length));
    }
  });
}
