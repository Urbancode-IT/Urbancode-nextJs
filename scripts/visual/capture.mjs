/**
 * Capture /college-programs at 1440px, scale 1, animations off.
 * Usage: node scripts/visual/capture.mjs [--out=actual-before.png]
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { chromium } from "@playwright/test";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const outDir = path.join(root, "visual-testing", "screenshots");
const base = process.env.VISUAL_BASE_URL || "http://localhost:3000";
const outName =
  process.argv.find((arg) => arg.startsWith("--out="))?.slice(6) || "actual-before.png";

fs.mkdirSync(outDir, { recursive: true });
console.log(`Capturing ${base}/college-programs -> ${outName}`);

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

await page.goto(`${base}/college-programs`, { waitUntil: "domcontentloaded", timeout: 90000 });
await page.waitForSelector(".cp-page", { timeout: 30000 });
await page.addStyleTag({
  content: `
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
    nextjs-portal { display: none !important; }
  `,
});

const metrics = await page.evaluate(async () => {
  await Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 8000)),
  ]);
  const images = [...document.querySelectorAll("img")];
  await Promise.all(
    images.map(
      (img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              const timer = setTimeout(resolve, 8000);
              img.addEventListener("load", () => { clearTimeout(timer); resolve(); }, { once: true });
              img.addEventListener("error", () => { clearTimeout(timer); resolve(); }, { once: true });
            })
    )
  );
  const height = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  );
  const step = Math.max(window.innerHeight, 800);
  for (let y = 0; y < height; y += step) {
    window.scrollTo(0, y);
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
  window.scrollTo(0, 0);
  await new Promise((resolve) => setTimeout(resolve, 80));
  const fonts = [...document.fonts].map((font) => ({
    family: font.family,
    weight: font.weight,
    status: font.status,
  }));
  return {
    scrollHeight: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight),
    fonts,
  };
});

const file = path.join(outDir, outName);
await page.screenshot({
  path: file,
  fullPage: true,
  animations: "disabled",
  scale: "css",
});

const metaPath = path.join(outDir, `${outName.replace(/\.png$/, "")}.json`);
fs.writeFileSync(
  metaPath,
  JSON.stringify(
    {
      url: `${base}/college-programs`,
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      browser: "chromium",
      zoom: "100%",
      scrollHeight: metrics.scrollHeight,
      figmaHeight: 5215,
      heightDifference: metrics.scrollHeight - 5215,
      screenshot: path.relative(root, file),
      capturedAt: new Date().toISOString(),
      loadedFonts: metrics.fonts.filter((font) => font.status === "loaded"),
    },
    null,
    2
  )
);

console.log(
  JSON.stringify({
    screenshot: path.relative(root, file),
    scrollHeight: metrics.scrollHeight,
    figmaHeight: 5215,
    heightDifference: metrics.scrollHeight - 5215,
  })
);

await browser.close();
