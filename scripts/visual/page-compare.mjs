import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const reportDir = path.join(root, "visual-testing", "reports");
const referencePath = path.join(root, "visual-testing", "figma-reference", "frame-1638-2507@1x.png");
const actualName = process.argv.find((arg) => arg.startsWith("--actual="))?.slice(9) || "actual-after.png";
const actualPath = path.join(root, "visual-testing", "screenshots", actualName);

const SECTIONS = [
  { name: "Navigation", y: 0, height: 70 },
  { name: "Hero", y: 70, height: 737 },
  { name: "Program intro", y: 807, height: 212 },
  { name: "Program cards", y: 1019, height: 624 },
  { name: "Wide cards and placement banner", y: 1643, height: 578 },
  { name: "Trainers", y: 2333, height: 558 },
  { name: "Training highlights", y: 2937, height: 1003 },
  { name: "Contact", y: 3978, height: 672 },
  { name: "Footer", y: 4687, height: 528 },
];

function readPng(file) {
  return PNG.sync.read(fs.readFileSync(file));
}

function blank(width, height) {
  const png = new PNG({ width, height });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = 255;
    png.data[i + 1] = 255;
    png.data[i + 2] = 255;
    png.data[i + 3] = 255;
  }
  return png;
}

function blit(src, dest) {
  PNG.bitblt(src, dest, 0, 0, Math.min(src.width, dest.width), Math.min(src.height, dest.height), 0, 0);
}

if (!fs.existsSync(actualPath)) {
  console.error(`Missing screenshot: ${actualPath}`);
  process.exit(1);
}

fs.mkdirSync(reportDir, { recursive: true });
const reference = readPng(referencePath);
const actual = readPng(actualPath);
const width = Math.max(reference.width, actual.width);
const height = Math.max(reference.height, actual.height);
const refCanvas = blank(width, height);
const actualCanvas = blank(width, height);
blit(reference, refCanvas);
blit(actual, actualCanvas);

const diff = new PNG({ width, height });
const mismatchedPixels = pixelmatch(refCanvas.data, actualCanvas.data, diff.data, width, height, {
  threshold: 0.1,
  includeAA: true,
});
const comparedPixels = width * height;
const similarity = Number((((comparedPixels - mismatchedPixels) / comparedPixels) * 100).toFixed(2));
const overlay = blank(width, height);
for (let i = 0; i < overlay.data.length; i += 4) {
  overlay.data[i] = Math.round((refCanvas.data[i] + actualCanvas.data[i]) / 2);
  overlay.data[i + 1] = Math.round((refCanvas.data[i + 1] + actualCanvas.data[i + 1]) / 2);
  overlay.data[i + 2] = Math.round((refCanvas.data[i + 2] + actualCanvas.data[i + 2]) / 2);
  overlay.data[i + 3] = 255;
}

fs.writeFileSync(path.join(reportDir, "pixel-diff.png"), PNG.sync.write(diff));
fs.writeFileSync(path.join(reportDir, "overlay.png"), PNG.sync.write(overlay));
fs.copyFileSync(referencePath, path.join(reportDir, "figma-reference.png"));

const sections = SECTIONS.map((section) => {
  const y0 = section.y;
  const y1 = Math.min(section.y + section.height, height);
  if (y1 <= y0) return { ...section, comparedPixels: 0, mismatchedPixels: 0, similarity: null };
  let mismatched = 0;
  let compared = 0;
  for (let y = y0; y < y1; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      compared += 1;
      if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) mismatched += 1;
    }
  }
  return {
    ...section,
    comparedPixels: compared,
    mismatchedPixels: mismatched,
    similarity: Number((((compared - mismatched) / compared) * 100).toFixed(2)),
  };
});

const report = {
  generatedAt: new Date().toISOString(),
  method: "Top-left placement on a shared canvas. Images are not scaled or cropped.",
  threshold: 0.1,
  includeAntiAliasing: true,
  reference: { width: reference.width, height: reference.height },
  actual: { file: actualName, width: actual.width, height: actual.height },
  dimensionMismatch: reference.width !== actual.width || reference.height !== actual.height,
  pageHeightDifference: actual.height - reference.height,
  canvas: { width, height },
  comparedPixels,
  mismatchedPixels,
  similarity,
  sections,
};
fs.writeFileSync(path.join(reportDir, "comparison.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ similarity, comparedPixels, mismatchedPixels, pageHeightDifference: report.pageHeightDifference, actual: `${actual.width}x${actual.height}` }, null, 2));
