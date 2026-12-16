import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { chromium } from "@playwright/test";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const reportDir = path.join(root, "visual-testing", "reports");
const base = process.env.VISUAL_BASE_URL || "http://localhost:3000";

const CHECKS = [
  { selector: ".cp-hero", component: "CollegeProgramsClient hero", figma: "Frame 2147229774", box: { height: 737 } },
  { selector: ".cp-hero-title", component: "Hero title", figma: "Empowering students through", font: { family: "Satoshi", weight: 500, size: 80, lineHeight: 90, letterSpacing: -4 } },
  { selector: ".cp-hero-sub", component: "Hero subtitle", figma: "Hero paragraph", font: { family: "Satoshi", weight: 500, size: 18, lineHeight: 26, letterSpacing: -0.5 } },
  { selector: ".cp-programs-head h2", component: "Programs heading", figma: "Explore Our College Programs", font: { family: "Satoshi", weight: 400, size: 48, lineHeight: 66, letterSpacing: -2 } },
  { selector: ".cp-programs-head p", component: "Programs intro", figma: "Paragraph", font: { family: "Satoshi", weight: 400, size: 18 } },
  { selector: ".cp-programs-tall .cp-program-card:nth-child(1)", component: "ProgramCard 1-day", figma: "Link", box: { height: 478, width: 286 } },
  { selector: ".cp-programs-tall .cp-program-card:nth-child(4)", component: "ProgramCard 1-month", figma: "Link", box: { height: 624, width: 286 } },
  { selector: ".cp-program-card--tall .cp-program-duration-num", component: "Card numeral", figma: "Satoshi 900 112", font: { family: "Satoshi", weight: 900, size: 112 }, multiple: true },
  { selector: ".cp-hl-step-num", component: "Highlight step number", figma: "Space Grotesk 700 52", font: { family: "Space Grotesk", weight: 700, size: 52 }, multiple: true },
  { selector: ".cp-contact-headline", component: "Contact headline", figma: "Let us train your students .", font: { family: "Switzer", weight: 400, size: 50, lineHeight: 69 } },
  { selector: ".cp-contact-right h2", component: "Contact heading", figma: "Contact us now !", font: { family: "Inter", weight: 700, size: 43, letterSpacing: -2.5 } },
  { selector: ".cp-footer-tagline", component: "Footer tagline", figma: "Footer paragraph", font: { family: "Satoshi", weight: 500, size: 28 } },
  { selector: ".cp-footer-bottom", component: "Footer legal row", figma: "Poppins 400 18", font: { family: "Poppins", weight: 400, size: 18 } },
  { selector: ".cp-contact-panel", component: "Contact panel", figma: "Section", box: { width: 1280, height: 672 } },
  { selector: ".cp-placement-banner", component: "Placement banner", figma: "Group 1000001928", box: { height: 256 } },
];

function near(actual, expected, tolerance) {
  return Math.abs(actual - expected) <= tolerance;
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(`${base}/college-programs`, { waitUntil: "domcontentloaded", timeout: 90000 });
await page.waitForSelector(".cp-footer", { timeout: 30000 });
await page.evaluate(async () => { await document.fonts.ready; });

const measured = await page.evaluate((checks) => checks.map((check) => {
  const nodes = [...document.querySelectorAll(check.selector)];
  if (nodes.length === 0) return { selector: check.selector, status: "missing", count: 0 };
  if (!check.multiple && nodes.length !== 1) return { selector: check.selector, status: "ambiguous", count: nodes.length };
  const node = nodes[0];
  const style = getComputedStyle(node);
  const rect = node.getBoundingClientRect();
  return {
    selector: check.selector,
    status: "measured",
    count: nodes.length,
    fontFamily: style.fontFamily,
    fontWeight: style.fontWeight,
    fontSize: style.fontSize,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    width: rect.width,
    height: rect.height,
    x: rect.left + window.scrollX,
    y: rect.top + window.scrollY,
  };
}), CHECKS);

const mismatches = [];
const fontAudit = [];
for (let i = 0; i < CHECKS.length; i += 1) {
  const check = CHECKS[i];
  const actual = measured[i];
  if (actual.status !== "measured") {
    mismatches.push({
      figmaNode: check.figma,
      component: check.component,
      selector: check.selector,
      expected: "one matching element",
      actual: `${actual.status} (${actual.count})`,
      difference: "Selector did not map cleanly",
      correction: "Map this Figma node by hand instead of guessing.",
    });
    continue;
  }
  if (check.font) {
    const size = parseFloat(actual.fontSize);
    const weight = Number(actual.fontWeight);
    const lineHeight = actual.lineHeight === "normal" ? null : parseFloat(actual.lineHeight);
    const letterSpacing = actual.letterSpacing === "normal" ? 0 : parseFloat(actual.letterSpacing);
    const familyOk = actual.fontFamily.toLowerCase().includes(check.font.family.toLowerCase());
    fontAudit.push({
      figmaNode: check.figma,
      component: check.component,
      selector: check.selector,
      expected: check.font,
      actual: { family: actual.fontFamily, weight, size, lineHeight, letterSpacing },
      familyLoaded: familyOk,
    });
    if (!familyOk || weight !== check.font.weight || !near(size, check.font.size, 1)) {
      mismatches.push({
        figmaNode: check.figma,
        component: check.component,
        selector: check.selector,
        expected: `${check.font.family} ${check.font.weight} ${check.font.size}px`,
        actual: `${actual.fontFamily} ${weight} ${size}px`,
        difference: familyOk ? "weight or size" : "font family is not loaded",
        correction: familyOk ? "Match the Figma size and weight." : `Load ${check.font.family}. Do not substitute another family.`,
      });
    }
    if (check.font.lineHeight && lineHeight != null && !near(lineHeight, check.font.lineHeight, 1.5)) {
      mismatches.push({
        figmaNode: check.figma,
        component: check.component,
        selector: check.selector,
        expected: `line-height ${check.font.lineHeight}px`,
        actual: `line-height ${lineHeight}px`,
        difference: `${(lineHeight - check.font.lineHeight).toFixed(2)}px`,
        correction: "Set line-height to the Figma value.",
      });
    }
    if (check.font.letterSpacing != null && !near(letterSpacing, check.font.letterSpacing, 0.6)) {
      mismatches.push({
        figmaNode: check.figma,
        component: check.component,
        selector: check.selector,
        expected: `letter-spacing ${check.font.letterSpacing}px`,
        actual: `letter-spacing ${letterSpacing}px`,
        difference: `${(letterSpacing - check.font.letterSpacing).toFixed(2)}px`,
        correction: "Set letter-spacing to the Figma value.",
      });
    }
  }
  if (check.box?.height && !near(actual.height, check.box.height, 2)) {
    mismatches.push({
      figmaNode: check.figma,
      component: check.component,
      selector: check.selector,
      expected: `height ${check.box.height}px`,
      actual: `height ${actual.height.toFixed(1)}px`,
      difference: `${(actual.height - check.box.height).toFixed(1)}px`,
      correction: "Set the element height to the Figma frame.",
    });
  }
  if (check.box?.width && !near(actual.width, check.box.width, 4)) {
    mismatches.push({
      figmaNode: check.figma,
      component: check.component,
      selector: check.selector,
      expected: `width ${check.box.width}px`,
      actual: `width ${actual.width.toFixed(1)}px`,
      difference: `${(actual.width - check.box.width).toFixed(1)}px`,
      correction: "Set the element width to the Figma frame.",
    });
  }
}

fs.mkdirSync(reportDir, { recursive: true });
fs.writeFileSync(path.join(reportDir, "font-audit.json"), `${JSON.stringify({ generatedAt: new Date().toISOString(), fonts: fontAudit }, null, 2)}\n`);
fs.writeFileSync(path.join(reportDir, "dom-mismatch.json"), `${JSON.stringify({ generatedAt: new Date().toISOString(), mismatches }, null, 2)}\n`);
console.log(JSON.stringify({ fontChecks: fontAudit.length, mismatches: mismatches.length }, null, 2));
await browser.close();
