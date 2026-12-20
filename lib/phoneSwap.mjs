// Google Ads "calls from website" (GTM tag, number "+91 9878798797") swaps our
// number for an Indian toll-free forwarding number for visitors who came from
// an ad. Google matches only the digits "91 9878798797", so:
//   - the visible text keeps our leading "+" and becomes "+1800 208 3049",
//     which reads (and dials, if typed) as a US number;
//   - the link becomes "tel:" + whatever Google returns, which can be in
//     +1 / +91 form. Indian 1800/1860 numbers only connect when dialled as
//     plain 1800XXXXXXX, so the tap fails.
// These helpers turn both back into the form that works in India.

const TOLL_FREE_DIGITS = /^(?:91|1)?0?(18[06]0\d{7})$/;
const SWAPPED_TEXT = /\+\s*(18[06]0[\s-]?\d{3}[\s-]?\d{4})(?!\d)/g;

/** Returns the corrected tel: href, or null if the href needs no change. */
export function normalizeTelHref(href) {
  if (typeof href !== "string" || !href.toLowerCase().startsWith("tel:")) return null;
  const digits = href.slice(4).replace(/\D/g, "");
  const match = digits.match(TOLL_FREE_DIGITS);
  if (!match) return null;
  const fixed = `tel:${match[1]}`;
  return fixed === href ? null : fixed;
}

/** Returns the text with the stray "+" removed from a swapped toll-free number, or null if unchanged. */
export function normalizeSwappedText(text) {
  if (typeof text !== "string" || !text.includes("+")) return null;
  const fixed = text.replace(SWAPPED_TEXT, "$1");
  return fixed === text ? null : fixed;
}
