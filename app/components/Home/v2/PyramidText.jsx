"use client";

import { useLayoutEffect, useRef, useState } from "react";

function createMeasurer(host) {
  const probe = document.createElement("span");
  const styles = getComputedStyle(host);
  probe.style.cssText = [
    "position:absolute",
    "visibility:hidden",
    "white-space:pre",
    "left:-9999px",
    "top:0",
    `font-weight:${styles.fontWeight}`,
    `font-size:${styles.fontSize}`,
    `font-family:${styles.fontFamily}`,
    `letter-spacing:${styles.letterSpacing}`,
  ].join(";");
  document.body.appendChild(probe);

  const measure = (text) => {
    probe.textContent = text;
    return probe.getBoundingClientRect().width;
  };

  return {
    measure,
    cleanup: () => probe.remove(),
  };
}

function measureLine(words, measure) {
  return measure(words.join(" "));
}

function packLines(words, widths, measure) {
  const lines = [];
  let index = 0;

  for (let lineIndex = 0; lineIndex < widths.length; lineIndex += 1) {
    const maxWidth = widths[lineIndex];
    const lineWords = [];

    while (index < words.length) {
      const word = words[index];
      const nextWords = [...lineWords, word];
      const nextWidth = measureLine(nextWords, measure);
      const pairWidth =
        word === "Study" && words[index + 1] === "Abroad"
          ? measureLine([...nextWords, "Abroad"], measure)
          : nextWidth;
      if (
        lineWords.length > 0 &&
        (nextWidth > maxWidth || pairWidth > maxWidth)
      ) {
        break;
      }
      lineWords.push(word);
      index += 1;
    }

    if (lineWords.length) lines.push(lineWords);
    if (index >= words.length) break;
  }

  return { lines, leftover: words.length - index };
}

function rebalanceShortLastLine(lines, measure, containerWidth) {
  if (lines.length < 2) return lines;

  const next = lines.map((line) => [...line]);

  while (next.length >= 2) {
    const last = next[next.length - 1];
    const prev = next[next.length - 2];
    const firstWidth = measureLine(next[0], measure);
    const lastWidth = measureLine(last, measure);

    if (last.length >= 3 && lastWidth >= firstWidth * 0.32) break;
    if (prev.length <= 2) break;

    const moved = prev[prev.length - 1];
    const candidateLast = [moved, ...last];
    const candidateLastWidth = measureLine(candidateLast, measure);
    const candidatePrevWidth = measureLine(prev.slice(0, -1), measure);

    if (candidateLastWidth > containerWidth) break;
    if (candidateLastWidth >= candidatePrevWidth) break;

    prev.pop();
    last.unshift(moved);
  }

  return next;
}

function repairIncreasingLines(lines, measure, containerWidth) {
  const next = lines.map((line) => [...line]);

  for (let i = 1; i < next.length; i += 1) {
    while (
      next[i].length > 2 &&
      measureLine(next[i], measure) > measureLine(next[i - 1], measure)
    ) {
      if (i === next.length - 1) break;
      const moved = next[i][next[i].length - 1];
      const candidateNext = [moved, ...next[i + 1]];
      if (measureLine(candidateNext, measure) > containerWidth) break;
      next[i].pop();
      next[i + 1].unshift(moved);
    }
  }

  return next;
}

function toMeasuredLines(lines, measure) {
  return lines.map((words) => ({
    text: words.join(" "),
    width: measureLine(words, measure),
    wordCount: words.length,
  }));
}

function scoreLayout(widths, isMobile) {
  if (widths.length < 3) return Number.NEGATIVE_INFINITY;

  const minDrop = isMobile ? 12 : 36;
  let score = 0;

  for (let i = 1; i < widths.length; i += 1) {
    const drop = widths[i - 1] - widths[i];
    if (drop < -8) score -= 90;
    else if (drop < minDrop) score -= 45;
    else score += drop;
  }

  const lastRatio = widths[widths.length - 1] / widths[0];
  if (lastRatio < 0.28) score -= 55;
  if (lastRatio > 0.78) score -= 35;

  const drops = [];
  for (let i = 1; i < widths.length; i += 1) {
    drops.push(widths[i - 1] - widths[i]);
  }
  const avgDrop = drops.reduce((sum, drop) => sum + drop, 0) / drops.length;
  const variance =
    drops.reduce((sum, drop) => sum + (drop - avgDrop) ** 2, 0) / drops.length;
  score -= variance / 18;

  return score;
}

const WEAK_LINE_END = new Set(["and", "with", "in", "our", "are", "the", "a"]);

function splitsStudyAbroad(words, breakIndex) {
  return words[breakIndex - 1] === "Study" && words[breakIndex] === "Abroad";
}

function buildThreeLinePyramid(words, width, measure) {
  if (words.length < 9 || width <= 0) return null;

  const minDrop = width < 640 ? 10 : width < 860 ? 18 : 28;
  let best = null;

  for (let firstBreak = 4; firstBreak <= words.length - 6; firstBreak += 1) {
    if (splitsStudyAbroad(words, firstBreak)) continue;

    for (let secondBreak = firstBreak + 3; secondBreak <= words.length - 3; secondBreak += 1) {
      if (splitsStudyAbroad(words, secondBreak)) continue;

      const line1 = words.slice(0, firstBreak);
      const line2 = words.slice(firstBreak, secondBreak);
      const line3 = words.slice(secondBreak);
      const w1 = measureLine(line1, measure);
      const w2 = measureLine(line2, measure);
      const w3 = measureLine(line3, measure);

      if (w1 > width || w2 > width || w3 > width) continue;

      const drop1 = w1 - w2;
      const drop2 = w2 - w3;
      if (drop1 < minDrop || drop2 < minDrop) continue;
      if (w3 < w1 * 0.42 || w3 > w1 * 0.86) continue;

      let score = drop1 + drop2;
      score -= Math.abs(drop1 - drop2) * 1.6;
      score -= Math.abs(w1 - width * 0.94) * 0.18;
      if (line3.length < 4) score -= 40;
      if (WEAK_LINE_END.has(line1[line1.length - 1])) score -= 25;
      if (WEAK_LINE_END.has(line2[line2.length - 1])) score -= 18;

      if (!best || score > best.score) {
        best = {
          score,
          lines: [line1.join(" "), line2.join(" "), line3.join(" ")],
        };
      }
    }
  }

  return best?.lines ?? null;
}

function buildPyramidLines(text, width, host, viewportWidth) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length || width <= 0) return null;

  const measurer = createMeasurer(host);
  const { measure } = measurer;

  const threeLines = buildThreeLinePyramid(words, width, measure);
  if (threeLines) {
    measurer.cleanup();
    return threeLines;
  }

  const isMobile = viewportWidth <= 640 || width < 420;
  const minLines = 3;
  const maxLines = isMobile ? 9 : 7;
  const minRatios = isMobile
    ? [0.58, 0.62, 0.66, 0.7, 0.74, 0.78]
    : [0.46, 0.5, 0.54, 0.58, 0.62, 0.66, 0.7];
  const firstLineRatios = isMobile ? [1, 0.96] : [1, 0.94, 0.9];

  let best = null;

  for (let lineCount = minLines; lineCount <= maxLines; lineCount += 1) {
    for (const minRatio of minRatios) {
      for (const firstLineRatio of firstLineRatios) {
        const startWidth = width * firstLineRatio;
        const endWidth = width * minRatio;
        const widths = Array.from({ length: lineCount }, (_, index) => {
          const t = lineCount === 1 ? 0 : index / (lineCount - 1);
          return startWidth + (endWidth - startWidth) * t;
        });
        const packed = packLines(words, widths, measure);
        if (packed.leftover > 0 || packed.lines.length < 3) continue;

        const balanced = repairIncreasingLines(
          rebalanceShortLastLine(packed.lines, measure, width),
          measure,
          width
        );
        const measured = toMeasuredLines(balanced, measure);
        if (measured.some((line) => line.wordCount < 2)) continue;

        const widthsUsed = measured.map((line) => line.width);
        let score = scoreLayout(widthsUsed, isMobile);
        if (measured[measured.length - 1].wordCount < 3) score -= 140;
        const tapered = widthsUsed.every(
          (lineWidth, index) => index === 0 || lineWidth <= widthsUsed[index - 1] + 2
        );
        if (!tapered) score -= 80;
        if (!best || score > best.score) {
          best = { score, lines: measured.map((line) => line.text) };
        }
      }
    }
  }

  measurer.cleanup();
  return best?.lines ?? null;
}

export default function PyramidText({ text, className = "" }) {
  const ref = useRef(null);
  const [lines, setLines] = useState(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let cancelled = false;

    const layout = () => {
      if (cancelled || !ref.current) return;
      const node = ref.current;
      const styles = getComputedStyle(node);
      const contentWidth =
        node.clientWidth -
        parseFloat(styles.paddingLeft || "0") -
        parseFloat(styles.paddingRight || "0");
      const next = buildPyramidLines(
        text,
        contentWidth,
        node,
        window.innerWidth
      );
      setLines((prev) => {
        if (!next) return null;
        if (
          prev &&
          prev.length === next.length &&
          prev.every((line, index) => line === next[index])
        ) {
          return prev;
        }
        return next;
      });
    };

    layout();

    const onResize = () => layout();
    window.addEventListener("resize", onResize);

    const observer = new ResizeObserver(onResize);
    observer.observe(el);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {lines ? (
        <>
          <span className="home-v2-hero-desc-sr">{text}</span>
          {lines.map((line, index) => (
            <span
              aria-hidden="true"
              className="home-v2-hero-desc-line"
              key={`${index}-${line}`}
            >
              {line}
            </span>
          ))}
        </>
      ) : (
        text
      )}
    </p>
  );
}
