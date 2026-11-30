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

/** Search + AI crawlers — allow public pages; keep admin/API private. */
const AI_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "Google-Extended",
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "ClaudeBot",
  "Anthropic-AI",
  "PerplexityBot",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "FacebookBot",
  "Bytespider",
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt", "/llms-full.txt", "/sitemap.xml"],
        disallow: DISALLOW_PRIVATE,
      },
      ...AI_USER_AGENTS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/llms.txt", "/llms-full.txt", "/sitemap.xml", "/courses/", "/blogs/", "/study-abroad/"],
        disallow: DISALLOW_PRIVATE,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
