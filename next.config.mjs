import { getAllSeoRedirects } from "./lib/seoRoutesData.mjs";
import { shouldShowDrafts } from "./lib/i18n/locales.mjs";

/*
 * Content Security Policy — shipped as REPORT-ONLY first.
 * Browsers log anything the policy would block (and POST it to
 * /api/csp-report, visible in the Vercel function logs) without breaking the
 * page. Once the logs stay quiet for a couple of weeks across GTM, GA4,
 * Google Ads, the chatbot, the compiler and Instagram/YouTube embeds, switch
 * the header key to `Content-Security-Policy` to enforce it.
 */
const CSP_DIRECTIVES = {
  "default-src": ["'self'"],
  "base-uri": ["'self'"],
  "object-src": ["'none'"],
  "frame-ancestors": ["'self'"],
  "form-action": ["'self'", "https://script.google.com", "https://wa.me", "https://api.whatsapp.com"],
  // Inline scripts are required by the GTM snippet, JSON-LD and Next's own
  // bootstrap; 'unsafe-eval' by GTM custom templates and the in-browser
  // compiler (Monaco, sql.js).
  "script-src": [
    "'self'", "'unsafe-inline'", "'unsafe-eval'", "'wasm-unsafe-eval'", "blob:",
    "https://www.googletagmanager.com", "https://*.googletagmanager.com",
    "https://www.google-analytics.com", "https://*.google-analytics.com",
    "https://www.gstatic.com", "https://www.google.com",
    "https://googleads.g.doubleclick.net", "https://www.googleadservices.com",
    "https://connect.facebook.net",
    "https://cdn.jsdelivr.net", "https://unpkg.com", "https://cdnjs.cloudflare.com",
    "https://esm.sh", "https://ajax.googleapis.com", "https://maps.googleapis.com",
    "https://www.instagram.com",
  ],
  "style-src": [
    "'self'", "'unsafe-inline'",
    "https://fonts.googleapis.com", "https://cdn.jsdelivr.net",
    "https://cdnjs.cloudflare.com", "https://unpkg.com", "https://www.googletagmanager.com",
  ],
  "font-src": [
    "'self'", "data:",
    "https://fonts.gstatic.com", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com",
  ],
  // Course pages pull logos/photos from many CDNs; images can't run code.
  "img-src": ["'self'", "data:", "blob:", "https:"],
  "media-src": ["'self'", "blob:", "https://res.cloudinary.com"],
  "connect-src": [
    "'self'",
    "https://www.googletagmanager.com", "https://*.googletagmanager.com",
    "https://www.google-analytics.com", "https://*.google-analytics.com",
    "https://*.analytics.google.com", "https://analytics.google.com",
    "https://www.google.com", "https://www.google.co.in",
    "https://*.doubleclick.net", "https://www.googleadservices.com",
    "https://api.zen-urbancode.in", "https://*.onrender.com",
    "https://uccompiler.urbancode.in", "https://script.google.com",
    "https://api.emailjs.com", "https://res.cloudinary.com",
    "https://cdn.jsdelivr.net", "https://unpkg.com", "https://esm.sh",
    "https://raw.githubusercontent.com", "https://maps.googleapis.com",
  ],
  "frame-src": [
    "'self'",
    "https://www.googletagmanager.com", "https://td.doubleclick.net", "https://*.doubleclick.net",
    "https://www.google.com", "https://maps.google.com",
    "https://www.youtube.com", "https://www.youtube-nocookie.com",
    "https://www.instagram.com", "https://uc-chatbot.netlify.app",
    "https://uccompiler.urbancode.in",
  ],
  "worker-src": ["'self'", "blob:"],
  "manifest-src": ["'self'"],
  "report-uri": ["/api/csp-report"],
};

const CSP_REPORT_ONLY = Object.entries(CSP_DIRECTIVES)
  .map(([directive, sources]) => `${directive} ${sources.join(" ")}`)
  .join("; ");

const SECURITY_HEADERS = [
  // HTTPS-only for two years. Subdomains are left out on purpose until every
  // *.urbancode.in host is confirmed to serve HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  // Stop other sites framing our pages (clickjacking on enquiry forms).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Content-Security-Policy-Report-Only", value: CSP_REPORT_ONLY },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Unreviewed translations open on previews and locally, never on the live site.
  env: { SHOW_DRAFT_TRANSLATIONS: shouldShowDrafts(process.env) ? "1" : "" },

  outputFileTracingExcludes: {
    '/api/send-email/send-curriculum': ['./public/**/*'],
  },

  // output: 'export', // 👈 this replaces `next export`

  // Drop the "X-Powered-By: Next.js" banner.
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.jsdelivr.net' },
      { protocol: 'https', hostname: 'cdn.simpleicons.org' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: SECURITY_HEADERS,
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, must-revalidate' },
        ],
      },
      {
        // Testimonial clips are replaced in place, so revalidate like /images.
        source: '/videos/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, must-revalidate' },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: process.env.NODE_ENV === 'production'
              ? 'public, max-age=31536000, immutable'
              : 'no-store, no-cache, must-revalidate',
          },
        ],
      },
    ];
  },

  async redirects() {
    return getAllSeoRedirects();
  },

  // Proxy compiler backend through same origin in dev — avoids browser CORS to onrender.com
  async rewrites() {
    return [
      {
        source: '/compiler-remote-api/:path*',
        destination: 'https://urbancode-nextjs.onrender.com/api/:path*',
      },
    ];
  },
};

export default nextConfig;
