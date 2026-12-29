import { SITE_URL } from "../lib/siteConfig";

const DISALLOW_PRIVATE = [
  "/api/",
  "/feedback/admin",
  "/home-admin",
  "/lead-admin",
  "/thankyou",
  "/study-abroad-thankyou",
  "/study-abroad-redirect",
  "/study-abroad/evaluation-form",
  "/form",
];

/**
 * One shared group for every crawler, including search and AI bots (Googlebot,
 * Bingbot, GPTBot, ClaudeBot, PerplexityBot...). A bot that gets its own group
 * ignores this one, so any new group must repeat DISALLOW_PRIVATE.
 */
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: DISALLOW_PRIVATE,
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
