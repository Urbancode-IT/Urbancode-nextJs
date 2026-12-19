/**
 * Helpers that keep <title> and meta descriptions inside the length Google
 * shows in search results, so the course name and location are never cut off.
 *
 * Titles: about 60 characters. Descriptions: about 155 characters.
 */

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;

/**
 * Returns the first candidate that fits within `max` characters.
 * Pass candidates from most to least descriptive. If none fits, the shortest
 * candidate is returned (better slightly long than empty).
 */
export function fitTitle(candidates, max = TITLE_MAX) {
  const list = (Array.isArray(candidates) ? candidates : [candidates])
    .map((c) => (typeof c === "string" ? c.replace(/\s+/g, " ").trim() : ""))
    .filter(Boolean);
  if (list.length === 0) return "";
  const fit = list.find((c) => c.length <= max);
  if (fit) return fit;
  return list.reduce((a, b) => (b.length < a.length ? b : a));
}

const TRAILING_JOINERS =
  /(?:[\s,;:–—-]+|\s+(?:and|with|or|for|in|at|of|to|the|a|an|&|plus|including))+$/i;

function splitSentences(text) {
  return text.split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/);
}

/**
 * Shortens one sentence to at most `room` characters at a natural break
 * (comma, "with", "through", dash) or, failing that, a word boundary, and ends it
 * with a full stop.
 */
function trimClause(sentence, room) {
  const base = sentence.replace(/[.!?]+$/, "").trim();
  if (base.length + 1 <= room) return `${base}.`;

  const limit = room - 1; // leave space for the full stop
  const breakRe = /,\s|\s(?:with|plus|including|through|across)\s|\s[–—-]\s|;\s|:\s/gi;
  let best = -1;
  let bestIsComma = false;
  let match;
  while ((match = breakRe.exec(base)) !== null) {
    if (match.index <= limit) {
      best = match.index;
      bestIsComma = match[0].startsWith(",");
    } else break;
  }

  let cut;
  if (best >= Math.min(60, limit * 0.5)) {
    cut = base.slice(0, best);
    // Cutting a list ("arrays, hashing, recursion, trees, graphs") leaves
    // "arrays, hashing, recursion, trees": close it as "recursion and trees".
    const lastComma = cut.lastIndexOf(", ");
    if (
      bestIsComma &&
      lastComma > 0 &&
      !/\sand\s/.test(cut.slice(lastComma)) &&
      cut.slice(lastComma + 2).split(/\s+/).length <= 4 &&
      cut.length + 3 <= limit
    ) {
      cut = `${cut.slice(0, lastComma)} and ${cut.slice(lastComma + 2)}`;
    }
  } else {
    cut = base.slice(0, limit + 1);
    const lastSpace = cut.lastIndexOf(" ");
    cut = lastSpace > 0 ? cut.slice(0, lastSpace) : cut.slice(0, limit);
  }
  cut = cut.replace(TRAILING_JOINERS, "").trim();
  return cut ? `${cut}.` : "";
}

/**
 * Fits a description within `max` characters. Whole sentences are kept where
 * possible; if a sentence does not fit it is shortened at a natural break.
 */
export function fitDescription(text, max = DESCRIPTION_MAX) {
  if (typeof text !== "string") return "";
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  let out = "";
  for (const sentence of splitSentences(clean)) {
    const candidate = out ? `${out} ${sentence}` : sentence;
    if (candidate.length <= max) {
      out = candidate;
      continue;
    }
    const room = max - (out ? out.length + 1 : 0);
    if (room >= 50 || !out) {
      const clause = trimClause(sentence, room);
      if (clause) out = out ? `${out} ${clause}` : clause;
    }
    break;
  }
  return out || trimClause(clean, max);
}
