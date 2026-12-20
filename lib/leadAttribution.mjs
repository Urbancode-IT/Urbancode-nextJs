/**
 * Where a website lead came from (marketing attribution).
 *
 * The browser keeps the visitor's last non-direct arrival in the first-party
 * cookie `uc_attr` (see app/components/common/LeadAttributionTracker.jsx).
 * Form submissions go to same-origin /api/send-email/* routes, so the cookie
 * reaches the server with no change to individual forms.
 */

export const ATTRIBUTION_COOKIE = 'uc_attr';
export const ATTRIBUTION_MAX_AGE_DAYS = 30;

const MAX_TEXT = 300;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const CLICK_ID_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'];
const OWN_HOSTS = /(^|\.)urbancode\.in$/i;

const clip = (value, max = MAX_TEXT) => String(value ?? '').trim().slice(0, max);

function safeUrl(href, base = 'https://www.urbancode.in') {
  try {
    return new URL(href, base);
  } catch {
    return null;
  }
}

function hostOf(href) {
  if (!href || !/^https?:\/\//i.test(String(href))) return '';
  const url = safeUrl(href);
  return url && /^https?:$/.test(url.protocol) ? url.hostname.replace(/^www\./, '').toLowerCase() : '';
}

/**
 * Builds one "touch" from a page URL and the browser referrer.
 * Returns null for an unusable URL.
 */
export function touchFromUrl(pageHref, referrer = '', now = new Date()) {
  const url = safeUrl(pageHref);
  if (!url) return null;
  const touch = { lp: clip(url.pathname + url.search, MAX_TEXT), ts: now.toISOString() };
  for (const key of UTM_KEYS) {
    const v = url.searchParams.get(key);
    if (v) touch[key] = clip(v, 150);
  }
  for (const key of CLICK_ID_KEYS) {
    const v = url.searchParams.get(key);
    if (v) {
      touch.click_type = key;
      touch.click_id = clip(v, 200);
      break;
    }
  }
  const refHost = hostOf(referrer);
  if (refHost && !OWN_HOSTS.test(refHost)) touch.ref = clip(referrer);
  return touch;
}

/** True when the touch says something beyond "typed the address". */
export function isMeaningfulTouch(touch) {
  if (!touch) return false;
  return Boolean(touch.ref || touch.click_type || UTM_KEYS.some((k) => touch[k]));
}

export function encodeTouch(touch) {
  return encodeURIComponent(JSON.stringify(touch));
}

export function decodeTouch(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const out = {};
    for (const key of ['lp', 'ts', 'ref', 'click_type', 'click_id', ...UTM_KEYS]) {
      if (parsed[key]) out[key] = clip(parsed[key], key === 'click_id' ? 200 : MAX_TEXT);
    }
    if (out.click_type && !CLICK_ID_KEYS.includes(out.click_type)) {
      delete out.click_type;
      delete out.click_id;
    }
    return out;
  } catch {
    return null;
  }
}

export function readCookie(cookieHeader, name) {
  for (const part of String(cookieHeader || '').split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    if (part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim();
  }
  return '';
}

const SEARCH_ENGINES = [
  [/(^|\.)google\./, 'Google'],
  [/(^|\.)bing\.com$/, 'Bing'],
  [/(^|\.)duckduckgo\.com$/, 'DuckDuckGo'],
  [/(^|\.)search\.yahoo\.com$|(^|\.)yahoo\.com$/, 'Yahoo'],
  [/(^|\.)yandex\./, 'Yandex'],
  [/(^|\.)ecosia\.org$/, 'Ecosia'],
];
const AI_ASSISTANTS = [
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$/, 'Perplexity'],
  [/(^|\.)gemini\.google\.com$/, 'Gemini'],
  [/(^|\.)copilot\.microsoft\.com$/, 'Copilot'],
  [/(^|\.)claude\.ai$/, 'Claude'],
];
const SOCIAL = [
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)m\.facebook\.com$/, 'Facebook'],
  [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/, 'LinkedIn'],
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$/, 'YouTube'],
  [/(^|\.)t\.co$|(^|\.)x\.com$|(^|\.)twitter\.com$/, 'X (Twitter)'],
  [/(^|\.)whatsapp\.com$|(^|\.)wa\.me$/, 'WhatsApp'],
];
const PAID_MEDIUM = /^(cpc|ppc|paid|paidsearch|paid_search|paid-social|paid_social|paidsocial|cpm|display|ads?)$/i;

function match(list, host) {
  const hit = list.find(([re]) => re.test(host));
  return hit ? hit[1] : '';
}

function titleCase(s) {
  const text = String(s);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Turns a touch into a human-readable channel, e.g. "Google Ads",
 * "Google organic search", "AI assistant (ChatGPT)", "Direct".
 */
export function deriveChannel(touch) {
  if (!touch) return 'Not captured';
  const source = String(touch.utm_source || '').toLowerCase();
  const medium = String(touch.utm_medium || '').toLowerCase();
  const refHost = hostOf(touch.ref);

  if (['gclid', 'gbraid', 'wbraid'].includes(touch.click_type)) return 'Google Ads';
  if (touch.click_type === 'msclkid') return 'Microsoft Ads';
  if (/google/.test(source) && PAID_MEDIUM.test(medium)) return 'Google Ads';
  if (/(facebook|instagram|meta|^fb$|^ig$)/.test(source) && PAID_MEDIUM.test(medium)) return 'Meta Ads';

  const sourceAi = match(AI_ASSISTANTS, source.replace(/^www\./, ''));
  if (sourceAi) return `AI assistant (${sourceAi})`;
  if (source) {
    if (PAID_MEDIUM.test(medium)) return `Paid campaign (${titleCase(source)})`;
    if (medium === 'email') return `Email (${titleCase(source)})`;
    return `Campaign (${titleCase(source)}${medium ? ` / ${medium}` : ''})`;
  }
  if (touch.click_type === 'fbclid') {
    const social = match(SOCIAL, refHost);
    return social === 'Instagram' ? 'Instagram' : 'Facebook';
  }
  if (refHost) {
    const engine = match(SEARCH_ENGINES, refHost);
    if (engine) return `${engine} organic search`;
    const ai = match(AI_ASSISTANTS, refHost);
    if (ai) return `AI assistant (${ai})`;
    const social = match(SOCIAL, refHost);
    if (social) return `Social (${social})`;
    return `Referral (${refHost})`;
  }
  return 'Direct';
}

/**
 * Attribution for one submission. Prefers the cookie; if it is missing
 * (cookies blocked, first page), falls back to the submit page URL.
 */
export function resolveAttribution({ cookieHeader, sourcePage }) {
  let touch = decodeTouch(readCookie(cookieHeader, ATTRIBUTION_COOKIE));
  let basis = 'cookie';
  if (!touch) {
    const fromPage = sourcePage && sourcePage !== 'Not captured' ? touchFromUrl(sourcePage) : null;
    touch = fromPage;
    basis = fromPage ? 'submit-page' : 'none';
  }
  const channel = deriveChannel(touch);
  return {
    channel,
    landing_page: touch?.lp || '',
    referrer: touch?.ref || '',
    utm_source: touch?.utm_source || '',
    utm_medium: touch?.utm_medium || '',
    utm_campaign: touch?.utm_campaign || '',
    utm_term: touch?.utm_term || '',
    utm_content: touch?.utm_content || '',
    click_id_type: touch?.click_type || '',
    click_id: touch?.click_id || '',
    first_seen_at: touch?.ts || '',
    basis,
  };
}

/** Rows for notification emails. Empty values are left out. */
export function attributionRows(attribution) {
  if (!attribution) return [];
  const a = attribution;
  const campaign = [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(' / ');
  return [
    { label: 'Came from', value: a.channel || 'Not captured' },
    a.landing_page ? { label: 'Landing page', value: a.landing_page } : null,
    a.referrer ? { label: 'Referrer', value: a.referrer } : null,
    campaign ? { label: 'Campaign (UTM)', value: campaign } : null,
    a.utm_term ? { label: 'Keyword (UTM)', value: a.utm_term } : null,
  ].filter(Boolean);
}
