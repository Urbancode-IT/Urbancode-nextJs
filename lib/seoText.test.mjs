import test from "node:test";
import assert from "node:assert/strict";
import { fitDescription, fitTitle, DESCRIPTION_MAX, TITLE_MAX } from "./seoText.mjs";
import { newestDate, staticRouteSources } from "./sitemapSources.mjs";

test("fitTitle picks the first candidate that fits", () => {
  assert.equal(
    fitTitle([
      "Advanced Java Training in Chennai | Course & Certification | Urbancode",
      "Advanced Java Training in Chennai | Urbancode",
    ]),
    "Advanced Java Training in Chennai | Urbancode"
  );
});

test("fitTitle falls back to the shortest candidate and skips empties", () => {
  const long = "x".repeat(TITLE_MAX + 10);
  assert.equal(fitTitle([undefined, long, `${long}yy`]), long);
  assert.equal(fitTitle([]), "");
});

test("fitDescription keeps short text unchanged", () => {
  assert.equal(fitDescription("  Short   text. "), "Short text.");
});

test("fitDescription keeps whole sentences when they fit", () => {
  const text =
    "Learn Angular in Chennai with live projects and mentor support from working developers. " +
    "Classroom batches run in Velachery, Pallikaranai and Tirunelveli, with live online options for every learner.";
  const out = fitDescription(text);
  assert.ok(out.length <= DESCRIPTION_MAX);
  assert.ok(out.startsWith("Learn Angular in Chennai"));
  assert.ok(out.endsWith("."));
});

test("fitDescription shortens a long sentence at a comma, not mid-phrase", () => {
  const text =
    "AI and ML course for kids in Velachery introducing machine learning, image and voice concepts through beginner-friendly interactive projects and games for young learners.";
  const out = fitDescription(text);
  assert.ok(out.length <= DESCRIPTION_MAX);
  assert.ok(out.endsWith("."));
  assert.ok(!/\b(and|with|the)\.$/.test(out));
});

test("newestDate returns the latest known date or undefined", () => {
  const manifest = { a: "2026-01-01T00:00:00Z", b: "2026-03-01T00:00:00Z" };
  assert.equal(newestDate(manifest, ["a", "b", "c"]).toISOString(), "2026-03-01T00:00:00.000Z");
  assert.equal(newestDate(manifest, ["c"]), undefined);
});

test("staticRouteSources walks up to the nearest folder with a date", () => {
  const manifest = { "app/college-programs": "2026-01-01T00:00:00Z" };
  assert.deepEqual(staticRouteSources(manifest, "/college-programs/1-day-bootcamp"), [
    "app/college-programs",
  ]);
  assert.deepEqual(staticRouteSources(manifest, "/unknown"), []);
});

test("fitDescription closes a cut list with 'and'", () => {
  const text =
    "Data Structures and Algorithms (DSA) course in Chennai covering arrays, hashing, recursion, trees, graphs, dynamic programming, greedy algorithms and interview problem solving.";
  const out = fitDescription(text);
  assert.ok(out.length <= DESCRIPTION_MAX);
  assert.match(out, / and [^,]+\.$/);
});
