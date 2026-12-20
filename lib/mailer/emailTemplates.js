import { attributionRows } from "@/lib/leadAttribution.mjs";
/**
 * Unified Urbancode email design system.
 * One master layout + student / admin content builders.
 * Brand: Urbancode (lowercase c). Logo: production HTTPS asset.
 */

/** Plus Jakarta Sans where the mail app loads web fonts (Apple Mail, iOS, Outlook.com…); Arial elsewhere (Gmail). */
export const FONT = "'Plus Jakarta Sans',Arial,Helvetica,sans-serif";
const FONT_LINK =
  '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />';

export const EMAIL_BRAND = {
  name: "Urbancode",
  siteUrl: "https://www.urbancode.in",
  contactUrl: "https://www.urbancode.in/contact-us",
  adminEmail: "admin@urbancode.in",
  logoUrl: "https://www.urbancode.in/images/home/logo.png",
  gradient: "linear-gradient(179.32deg, #00b56f -23.31%, #004f30 99.42%)",
  colors: {
    primary: "#00b56f",
    dark: "#004f30",
    light: "#d8f5e8",
    pageBg: "#EEF2F0",
    cardBg: "#FFFFFF",
    text: "#202923",
    muted: "#68736D",
    border: "#CDE8DA",
    softBg: "#F3FAF6",
  },
};

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMPTY_VALUES = new Set(["", "n/a", "na", "none", "not specified", "not captured", "no message provided", "undefined", "null", "-", "—"]);

/** False for blanks and placeholder values such as "N/A" or "Not captured". */
export function hasValue(value) {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.some(hasValue);
  return !EMPTY_VALUES.has(String(value).trim().toLowerCase());
}

export function toDisplay(value, fallback = "N/A") {
  if (value === undefined || value === null) return fallback;
  if (Array.isArray(value)) return value.length ? value.join(", ") : fallback;
  const text = String(value).trim();
  return text || fallback;
}

function ctaButton(label, href) {
  const { primary } = EMAIL_BRAND.colors;
  const { gradient } = EMAIL_BRAND;
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="uc-cta" style="margin:24px auto 8px;">
      <tr>
        <td align="center" bgcolor="${primary}"
            style="border-radius:8px;background-color:${primary};background-image:${gradient};box-shadow:0 8px 18px rgba(0,79,48,0.22);">
          <a href="${escapeHtml(href)}" class="uc-cta-link"
             style="display:inline-block;padding:11px 22px;font-family:${FONT};font-size:14px;font-weight:700;line-height:18px;color:#ffffff;text-decoration:none;border-radius:8px;background-color:${primary};background-image:${gradient};">
            ${escapeHtml(label)}
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:8px 0 0;font-family:${FONT};font-size:12px;line-height:18px;color:${EMAIL_BRAND.colors.muted};text-align:center;">
      Or open: <a href="${escapeHtml(href)}" style="color:${EMAIL_BRAND.colors.dark};word-break:break-all;">${escapeHtml(href)}</a>
    </p>`;
}

function detailsTable(rows = []) {
  const { softBg, border, text, muted } = EMAIL_BRAND.colors;
  const body = rows
    .filter((r) => r && r.label && (r.html || hasValue(r.value)))
    .map((row, index) => {
      const bg = index % 2 === 0 ? softBg : "#FFFFFF";
      const safeLabel = escapeHtml(row.label);
      let valueHtml;
      if (row.href) {
        valueHtml = `<a href="${escapeHtml(row.href)}" style="color:${EMAIL_BRAND.colors.dark};font-weight:600;text-decoration:none;">${escapeHtml(toDisplay(row.value))}</a>`;
      } else if (row.html) {
        valueHtml = row.html;
      } else {
        valueHtml = escapeHtml(toDisplay(row.value));
      }
      return `
        <tr>
          <td style="padding:12px 14px;font-family:${FONT};font-size:13px;font-weight:700;color:${muted};background:${bg};border-bottom:1px solid ${border};width:38%;vertical-align:top;">${safeLabel}</td>
          <td style="padding:12px 14px;font-family:${FONT};font-size:14px;line-height:21px;color:${text};background:${bg};border-bottom:1px solid ${border};vertical-align:top;white-space:pre-wrap;">${valueHtml}</td>
        </tr>`;
    })
    .join("");

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
           style="border-collapse:collapse;border:1px solid ${border};border-radius:10px;overflow:hidden;">
      ${body}
    </table>`;
}

function leadSourceRows(leadSource) {
  if (!leadSource) return [];
  return [
    ...attributionRows(leadSource.attribution),
    { label: "Submitted on page", value: leadSource.page, href: /^https?:\/\//.test(String(leadSource.page || "")) ? leadSource.page : undefined },
    { label: "Section", value: leadSource.section },
    { label: "Form", value: leadSource.form },
    { label: "Button", value: leadSource.button },
  ];
}

function sectionBlock(title, rows) {
  const { dark, text } = EMAIL_BRAND.colors;
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 18px;">
      <tr>
        <td style="padding:0 0 10px;">
          <p style="margin:0;font-family:${FONT};font-size:16px;line-height:22px;font-weight:700;color:${dark};">${escapeHtml(title)}</p>
        </td>
      </tr>
      <tr>
        <td>${detailsTable(rows)}</td>
      </tr>
    </table>`;
}

/**
 * Master layout — green hero, centered logo, 600px card, shared footer.
 * Motion is progressive (Apple Mail / iOS / some webmail); others fall back static.
 * @param {'student'|'admin'} footerVariant
 */
export function renderMasterEmail({
  documentTitle = "Urbancode",
  preheader = "",
  heading = "",
  heroTitle = "",
  heroSubtitle = "",
  bodyHtml = "",
  footerVariant = "student",
}) {
  const { name, siteUrl, adminEmail, logoUrl, colors, gradient } = EMAIL_BRAND;
  const year = new Date().getFullYear();
  const showHeroCopy = Boolean(heroTitle || heroSubtitle);

  const footerInner =
    footerVariant === "admin"
      ? `
        <p style="margin:0 0 8px;font-family:${FONT};font-size:13px;line-height:20px;color:${colors.muted};text-align:center;">
          Urbancode Website Notifications
        </p>
        <p style="margin:0 0 8px;font-family:${FONT};font-size:13px;line-height:20px;text-align:center;">
          <a href="${siteUrl}" style="color:${colors.dark};font-weight:700;text-decoration:none;">www.urbancode.in</a>
        </p>
        <p style="margin:0;font-family:${FONT};font-size:12px;line-height:18px;color:${colors.muted};text-align:center;">
          &copy; ${year} Urbancode. All rights reserved.
        </p>`
      : `
        <p style="margin:0 0 6px;font-family:${FONT};font-size:14px;line-height:20px;font-weight:700;color:${colors.text};text-align:center;">
          Urbancode
        </p>
        <p style="margin:0 0 12px;font-family:${FONT};font-size:12px;line-height:18px;color:${colors.muted};text-align:center;">
          Professional training and career development
        </p>
        <p style="margin:0 0 4px;font-family:${FONT};font-size:12px;line-height:18px;text-align:center;">
          <a href="${siteUrl}" style="color:${colors.dark};font-weight:700;text-decoration:none;">www.urbancode.in</a>
        </p>
        <p style="margin:0 0 12px;font-family:${FONT};font-size:12px;line-height:18px;text-align:center;">
          <a href="mailto:${adminEmail}" style="color:${colors.dark};font-weight:700;text-decoration:none;">${adminEmail}</a>
        </p>
        <p style="margin:0;font-family:${FONT};font-size:12px;line-height:18px;color:${colors.muted};text-align:center;">
          &copy; ${year} Urbancode. All rights reserved.
        </p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${escapeHtml(documentTitle)}</title>
  ${FONT_LINK}
  <style type="text/css">
    body, table, td, p, a, h1 { font-family: ${FONT}; }
    @keyframes ucFadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes ucSoftPulse {
      0%, 100% { box-shadow: 0 12px 28px rgba(0, 79, 48, 0.28); transform: translateY(0); }
      50% { box-shadow: 0 16px 34px rgba(0, 181, 111, 0.4); transform: translateY(-2px); }
    }
    .uc-card { animation: ucFadeUp 0.55s ease-out both; }
    .uc-hero-copy { animation: ucFadeUp 0.55s ease-out both; }
    .uc-body { animation: ucFadeUp 0.65s ease-out 0.14s both; }
    .uc-cta { animation: ucFadeUp 0.55s ease-out 0.22s both, ucSoftPulse 2.8s ease-in-out 0.9s infinite; }
    .uc-cta-link:hover { filter: brightness(1.06); }
    @media only screen and (max-width: 620px) {
      .uc-card { width: 100% !important; }
      .uc-body-pad { padding: 22px 18px 8px !important; }
      .uc-header-pad { padding: 24px 18px 22px !important; }
      .uc-hero-title { font-size: 28px !important; line-height: 34px !important; }
    }
    @media (prefers-reduced-motion: reduce) {
      .uc-card, .uc-hero-copy, .uc-body, .uc-cta {
        animation: none !important;
      }
    }
  </style>
  <!--[if mso]>
  <style type="text/css">
    body, table, td { font-family: Arial, Helvetica, sans-serif !important; }
  </style>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:${colors.pageBg};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">
    ${escapeHtml(preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background-color:${colors.pageBg};padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="uc-card"
               style="width:100%;max-width:600px;background:${colors.cardBg};border-radius:18px;overflow:hidden;border:1px solid ${colors.border};box-shadow:0 18px 40px rgba(0,79,48,0.14);">

          <!-- Green hero -->
          <tr>
            <td class="uc-header-pad" align="center" bgcolor="${colors.dark}"
                style="background-color:${colors.dark};background-image:${gradient};padding:28px 28px 26px;text-align:center;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="padding:0 0 ${showHeroCopy ? "18px" : "0"};">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" bgcolor="#FFFFFF"
                            style="background:#FFFFFF;border-radius:12px;padding:10px 16px;box-shadow:0 8px 18px rgba(0,0,0,0.12);">
                          <img src="${logoUrl}" alt="${name}" width="150" height="auto"
                               style="display:block;margin:0 auto;max-width:150px;height:auto;border:0;" />
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ${
                  showHeroCopy
                    ? `<tr>
                  <td align="center" class="uc-hero-copy" style="padding:0 8px 0;">
                    ${
                      heroTitle
                        ? `<p class="uc-hero-title" style="margin:0 0 10px;font-family:${FONT};font-size:28px;line-height:34px;font-weight:800;color:#ffffff;letter-spacing:-0.4px;">
                      ${escapeHtml(heroTitle)}
                    </p>`
                        : ""
                    }
                    ${
                      heroSubtitle
                        ? `<p style="margin:0 auto;max-width:440px;font-family:${FONT};font-size:15px;line-height:23px;color:rgba(255,255,255,0.92);">
                      ${escapeHtml(heroSubtitle)}
                    </p>`
                        : ""
                    }
                  </td>
                </tr>`
                    : ""
                }
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="uc-body uc-body-pad" style="padding:28px 28px 8px;font-family:${FONT};color:${colors.text};">
              ${
                heading
                  ? `<h1 style="margin:0 0 16px;font-family:${FONT};font-size:24px;line-height:32px;font-weight:700;color:${colors.text};">${escapeHtml(heading)}</h1>`
                  : ""
              }
              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:22px 28px 26px;background:${colors.softBg};border-top:1px solid ${colors.border};text-align:center;">
              ${footerInner}
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function studentSignOff() {
  const { colors } = EMAIL_BRAND;
  return `
    <p style="margin:28px 0 0;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      Regards,
    </p>
    <p style="margin:4px 0 0;font-family:${FONT};font-size:15px;line-height:23px;font-weight:700;color:${colors.text};">
      Team Urbancode
    </p>`;
}

/* ───────────── 1. Course Enquiry – Student ───────────── */
export function buildStudentCourseEnquiryEmail({ name, course }) {
  const displayName = toDisplay(name, "there");
  const displayCourse = toDisplay(course, "our program");
  const safeName = escapeHtml(displayName);
  const safeCourse = escapeHtml(displayCourse);
  const { colors, contactUrl } = EMAIL_BRAND;

  const bodyHtml = `
    <p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      Hi ${safeName},
    </p>
    <p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      Thank you for your interest in the <strong>${safeCourse}</strong> program at Urbancode. We have successfully received your enquiry.
    </p>
    <p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      Our team will review your requirements and contact you shortly with details about the curriculum, training formats and available schedules.
    </p>
    <p style="margin:0 0 8px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      If you would like to speak with us sooner, you can book a free consultation to discuss your goals and identify the right learning path.
    </p>
    ${ctaButton("Book a Free Consultation", contactUrl)}
    <p style="margin:22px 0 0;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      We look forward to supporting your learning journey.
    </p>
    ${studentSignOff()}`;

  return {
    subject: `Thank you for your ${displayCourse} enquiry | Urbancode`,
    text: `Hi ${displayName},\n\nThank you for your interest in the ${displayCourse} program at Urbancode. We have successfully received your enquiry.\n\nOur team will review your requirements and contact you shortly.\n\nBook a free consultation: ${contactUrl}\n\nRegards,\nTeam Urbancode\nwww.urbancode.in`,
    html: renderMasterEmail({
      documentTitle: "Course enquiry received",
      preheader: `We received your ${displayCourse} enquiry.`,
      heroTitle: `Hello ${displayName}`,
      heroSubtitle:
        "Our advisors are ready to help you choose the right learning path.",
      bodyHtml,
      footerVariant: "student",
    }),
  };
}

/* ───────────── 2. Curriculum / Brochure – Student ───────────── */
export function buildStudentCurriculumEmail({
  name,
  course,
  hasAttachment = false,
  isLanguageCourse = false,
}) {
  const safeName = escapeHtml(toDisplay(name, "there"));
  const safeCourse = escapeHtml(toDisplay(course, "our program"));
  const { colors, contactUrl, adminEmail } = EMAIL_BRAND;

  const attachmentCopy = hasAttachment
    ? `The course curriculum is attached to this email. It outlines the modules, topics and practical skills covered throughout the program.`
    : `We will send you the detailed curriculum shortly, along with further information about the program.`;

  const whyItems = isLanguageCourse
    ? [
        ["Structured curriculum", "Complete coverage of every language skill and exam component."],
        ["Personalised guidance", "Individual assessment and targeted improvement plans."],
        ["Mock tests and feedback", "Regular practice under exam conditions, with detailed review."],
        ["Communication skills", "Stronger grammar, vocabulary and fluency for academic, professional and everyday use."],
        ["Flexible formats", "Online and offline classes to suit your schedule."],
      ]
    : [
        ["Industry-aligned curriculum", "Content that reflects the skills employers currently look for."],
        ["Project-based learning", "Hands-on experience through real-world projects and assignments."],
        ["Experienced mentors", "Technical guidance and constructive feedback from working professionals."],
        ["Career support", "Resume preparation, mock interviews and placement assistance."],
        ["Flexible formats", "Online and offline training options to suit your schedule."],
      ];

  const whyHtml = whyItems
    .map(
      ([title, desc]) => `
      <tr>
        <td valign="top" width="18" style="padding:0 0 12px;font-family:${FONT};font-size:16px;line-height:22px;color:${colors.primary};font-weight:700;">•</td>
        <td style="padding:0 0 12px;font-family:${FONT};font-size:14px;line-height:21px;color:${colors.text};">
          <strong style="color:${colors.dark};">${escapeHtml(title)}:</strong> ${escapeHtml(desc)}
        </td>
      </tr>`
    )
    .join("");

  const bodyHtml = `
    <p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      Hi ${safeName},
    </p>
    <p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      Thank you for your interest in <strong>${safeCourse}</strong> at Urbancode.
    </p>
    <p style="margin:0 0 18px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      ${escapeHtml(attachmentCopy)}
    </p>
    <p style="margin:0 0 10px;font-family:${FONT};font-size:17px;line-height:24px;font-weight:700;color:${colors.text};">
      Why learners choose Urbancode
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 18px;">
      ${whyHtml}
    </table>
    <p style="margin:0 0 6px;font-family:${FONT};font-size:16px;line-height:22px;font-weight:700;color:${colors.text};">
      Your Next Step
    </p>
    <p style="margin:0 0 8px;font-family:${FONT};font-size:15px;line-height:23px;color:${colors.text};">
      Book a free one-to-one demo session to experience our teaching approach and discuss which program best fits your goals.
    </p>
    ${ctaButton("Book Your Free Demo", contactUrl)}
    ${studentSignOff()}`;

  return {
    subject: `Your ${toDisplay(course, "course")} curriculum | Urbancode`,
    text: `Hi ${toDisplay(name, "there")},\n\nThank you for your interest in ${toDisplay(course, "our program")} at Urbancode.\n\n${attachmentCopy}\n\nBook your free demo: ${contactUrl}\n\nRegards,\nTeam Urbancode\n${adminEmail}\nwww.urbancode.in`,
    html: renderMasterEmail({
      documentTitle: "Your curriculum",
      preheader: `Your ${toDisplay(course, "course")} curriculum from Urbancode.`,
      heroTitle: "Your curriculum",
      heroSubtitle:
        "Explore the modules, projects and skills covered in your program.",
      bodyHtml,
      footerVariant: "student",
    }),
  };
}

/* ───────────── Admin notification builder ───────────── */

/** Keys every route handles itself or that carry no information for the team. */
const META_KEYS = new Set([
  "name", "firstName", "lastName", "email", "phone", "mobile", "mobileNumber", "phoneNumber",
  "honeypot", "leadSource", "leadPlace", "source_page", "source_form", "source_button",
  "source_section", "card_type", "course_id", "courseId", "body",
]);

function humanizeKey(key) {
  return String(key)
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^./, (c) => c.toUpperCase());
}

function flattenValue(value) {
  if (Array.isArray(value)) return value.map(flattenValue).filter(Boolean).join(", ");
  if (value && typeof value === "object") {
    return Object.entries(value)
      .filter(([, v]) => hasValue(v))
      .map(([k, v]) => `${humanizeKey(k)}: ${flattenValue(v)}`)
      .join(" | ");
  }
  return value === undefined || value === null ? "" : String(value);
}

/**
 * Rows for submitted fields a template does not show explicitly, so a new
 * dropdown or question on a form is never lost from the email.
 */
export function extraFieldRows(rawBody, handledKeys = []) {
  if (!rawBody || typeof rawBody !== "object") return [];
  const skip = new Set([...META_KEYS, ...handledKeys]);
  return Object.entries(rawBody)
    .filter(([key, value]) => !skip.has(key) && hasValue(flattenValue(value)))
    .slice(0, 40)
    .map(([key, value]) => ({ label: humanizeKey(key), value: flattenValue(value).slice(0, 2000) }));
}

function istTimestamp(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date) + " IST";
  } catch {
    return date.toISOString();
  }
}

function digitsForWhatsApp(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function sectionTitle(title) {
  const { dark } = EMAIL_BRAND.colors;
  return `<p style="margin:26px 0 10px;font-family:${FONT};font-size:12px;line-height:16px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${dark};">${escapeHtml(title)}</p>`;
}

function actionButton(label, href, filled) {
  const { primary, dark } = EMAIL_BRAND.colors;
  const bg = filled ? primary : "#FFFFFF";
  const color = filled ? "#FFFFFF" : dark;
  return `
    <td style="padding:0 6px 8px 0;">
      <a href="${escapeHtml(href)}"
         style="display:inline-block;padding:10px 16px;border-radius:999px;border:1px solid ${filled ? primary : EMAIL_BRAND.colors.border};background:${bg};font-family:${FONT};font-size:13px;line-height:16px;font-weight:700;color:${color};text-decoration:none;">${escapeHtml(label)}</a>
    </td>`;
}

function chip(label, value) {
  if (!hasValue(value)) return "";
  const { light, dark } = EMAIL_BRAND.colors;
  return `<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 10px;border-radius:999px;background:${light};font-family:${FONT};font-size:12px;line-height:16px;color:${dark};"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(toDisplay(value))}</span>`;
}

function leadCard({ name, email, phone, chips = [] }) {
  const { colors } = EMAIL_BRAND;
  const wa = digitsForWhatsApp(phone);
  const contactLine = [
    hasValue(phone) ? `<a href="tel:${escapeHtml(String(phone).replace(/\s+/g, ""))}" style="color:${colors.dark};text-decoration:none;font-weight:600;">${escapeHtml(phone)}</a>` : "",
    hasValue(email) ? `<a href="mailto:${escapeHtml(email)}" style="color:${colors.dark};text-decoration:none;font-weight:600;">${escapeHtml(email)}</a>` : "",
  ].filter(Boolean).join(`<span style="color:${colors.muted};">&nbsp;&nbsp;·&nbsp;&nbsp;</span>`);
  const chipHtml = chips.map(([l, v]) => chip(l, v)).join("");
  const buttons = [
    hasValue(phone) ? actionButton("Call now", `tel:${String(phone).replace(/\s+/g, "")}`, true) : "",
    wa.length >= 10 ? actionButton("WhatsApp", `https://wa.me/${wa}`, false) : "",
    hasValue(email) ? actionButton("Reply by email", `mailto:${email}`, false) : "",
  ].join("");
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
           style="border:1px solid ${colors.border};border-radius:14px;background:${colors.softBg};">
      <tr>
        <td style="padding:18px 20px 12px;">
          <p style="margin:0 0 4px;font-family:${FONT};font-size:12px;line-height:16px;font-weight:600;color:${colors.muted};text-transform:uppercase;letter-spacing:1px;">Lead</p>
          <p style="margin:0 0 6px;font-family:${FONT};font-size:22px;line-height:28px;font-weight:800;color:${colors.text};">${escapeHtml(toDisplay(name, "Not given"))}</p>
          <p style="margin:0 0 12px;font-family:${FONT};font-size:14px;line-height:20px;color:${colors.text};">${contactLine}</p>
          ${chipHtml ? `<div style="margin:0 0 6px;">${chipHtml}</div>` : ""}
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:6px;"><tr>${buttons}</tr></table>
        </td>
      </tr>
    </table>`;
}

const CONTACT_LABEL = {
  name: /^(full )?name$/i,
  email: /^email( address)?$/i,
  phone: /^(phone|mobile)( number)?$/i,
};

export function buildAdminNotificationEmail({
  subject,
  heading,
  intro,
  introHtml,
  detailsHeading = "Enquiry details",
  detailRows = [],
  leadSource,
  actionText,
  replyEmail,
  replyName,
  replySubject,
  sections,
  rawBody,
  handledKeys = [],
  chips = [],
}) {
  const { colors } = EMAIL_BRAND;

  // Contact details go to the lead card at the top; the rest stay in the table.
  const pick = (re) => detailRows.find((r) => re.test(r.label))?.value;
  const sectionRows = (sections || []).flatMap((sct) => sct.rows || []);
  const pickAny = (re) => pick(re) ?? sectionRows.find((r) => re.test(r.label))?.value;
  const contact = {
    name: pickAny(CONTACT_LABEL.name) ?? replyName,
    email: pickAny(CONTACT_LABEL.email) ?? replyEmail,
    phone: pickAny(CONTACT_LABEL.phone),
  };
  const isContactRow = (r) => Object.values(CONTACT_LABEL).some((re) => re.test(r.label));
  const tableRows = detailRows.filter((r) => !isContactRow(r));
  const extras = extraFieldRows(rawBody, handledKeys);
  const attribution = leadSource?.attribution;
  const channel = attribution?.channel;

  const detailsHtml = sections?.length
    ? sections
        .map((sct) => {
          const rows = (sct.rows || []).filter((r) => !isContactRow(r));
          return rows.some((r) => hasValue(r.value)) ? sectionTitle(sct.title) + detailsTable(rows) : "";
        })
        .join("")
    : tableRows.some((r) => hasValue(r.value))
      ? sectionTitle(detailsHeading) + detailsTable(tableRows)
      : "";

  const extrasHtml = extras.length ? sectionTitle("Other answers") + detailsTable(extras) : "";
  const sourceRows = leadSourceRows(leadSource);
  const sourceHtml = sourceRows.some((r) => hasValue(r.value))
    ? sectionTitle("Where this lead came from") + detailsTable(sourceRows)
    : "";
  const introContent = introHtml || escapeHtml(intro || "");
  const submittedAt = istTimestamp();

  const bodyHtml = `
    <p style="margin:0 0 18px;font-family:${FONT};font-size:14px;line-height:22px;color:${colors.muted};">
      ${introContent}
    </p>
    ${leadCard({ ...contact, chips: [["Came from", channel], ...chips] })}
    ${detailsHtml}
    ${extrasHtml}
    ${sourceHtml}
    ${
      actionText
        ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 8px;">
      <tr>
        <td style="border-left:4px solid ${colors.primary};background:${colors.softBg};border-radius:0 10px 10px 0;padding:14px 16px;">
          <p style="margin:0 0 4px;font-family:${FONT};font-size:13px;line-height:18px;font-weight:700;color:${colors.dark};">Next step</p>
          <p style="margin:0;font-family:${FONT};font-size:14px;line-height:21px;color:${colors.text};">${escapeHtml(actionText)}</p>
        </td>
      </tr>
    </table>`
        : ""
    }
    <p style="margin:14px 0 18px;font-family:${FONT};font-size:12px;line-height:18px;color:${colors.muted};">
      Received ${escapeHtml(submittedAt)}
    </p>`;

  return {
    subject,
    html: renderMasterEmail({
      documentTitle: heading,
      preheader: [contact.name, channel ? `came from ${channel}` : "", intro].filter(hasValue).join(" · "),
      heroTitle: heading,
      heroSubtitle: [channel ? `Came from ${channel}` : "Website enquiry", submittedAt].join(" · "),
      bodyHtml,
      footerVariant: "admin",
    }),
  };
}

/* Convenience admin templates */

export function buildAdminCourseEnquiryEmail(data) {
  const course = toDisplay(data.course, "Course Enquiry");
  const name = toDisplay(data.name, "Student");
  return buildAdminNotificationEmail({
    subject: `New enquiry: ${course} | ${name}`,
    heading: "New Enquiry",
    intro:
      `Someone has asked about ${course} on the Urbancode website.`,
    detailRows: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email, href: `mailto:${data.email}` },
      { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
      { label: "Interested in", value: course },
      { label: "Mode", value: data.mode },
      { label: "PIN code", value: data.pin },
      { label: "Message", value: data.message },
    ],
    leadSource: data.leadSource,
    rawBody: data.rawBody,
    handledKeys: ["course", "courseName", "program", "mode", "pin", "message"],
    actionText:
      "Contact the student with course information, available formats and next steps.",
    replyEmail: data.email,
    replyName: name,
    replySubject: `Re: Your enquiry for ${course} at Urbancode`,
  });
}

export function buildAdminContactEmail(data) {
  const name = toDisplay(data.name, "Visitor");
  return buildAdminNotificationEmail({
    subject: `New ${hasValue(data.interest) ? `${data.interest} enquiry` : "contact message"} | ${name}`,
    heading: hasValue(data.interest) ? `New ${data.interest} Enquiry` : "New Contact Message",
    intro:
      "A visitor has sent a message through a contact form on the Urbancode website.",
    detailRows: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email, href: `mailto:${data.email}` },
      { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
      { label: "Interest", value: data.interest },
      { label: "Course", value: data.selectedCourse },
      { label: "Best time to call", value: data.convenientTime },
      { label: "Message", value: data.message },
    ],
    leadSource: data.leadSource,
    rawBody: data.rawBody,
    handledKeys: ["interest", "convenientTime", "message", "selectedCourse"],
    actionText:
      "Review the message and respond using the contact details provided.",
    replyEmail: data.email,
    replyName: name,
    replySubject: "Re: Your contact message at Urbancode",
  });
}

export function buildAdminProjectEnquiryEmail(data) {
  const subject = toDisplay(data.subject, "Project Enquiry");
  const name = toDisplay(data.name, "Client");
  return buildAdminNotificationEmail({
    subject: `New project enquiry: ${subject} | ${name}`,
    heading: "New Project Enquiry",
    intro:
      "A prospective client has submitted a project enquiry on the Urbancode website.",
    detailRows: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email, href: `mailto:${data.email}` },
      { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
      { label: "Subject", value: subject },
      { label: "Message", value: data.message },
    ],
    leadSource: data.leadSource,
    rawBody: data.rawBody,
    handledKeys: ["subject", "message"],
    actionText:
      "Review the requirements and contact the client to discuss scope, technical needs and next steps.",
    replyEmail: data.email,
    replyName: name,
    replySubject: `Re: Your project enquiry (${subject}) at Urbancode`,
  });
}

export function buildAdminInternshipEmail(data) {
  const program = toDisplay(data.program, "Internship");
  const name = toDisplay(data.name, "Candidate");
  return buildAdminNotificationEmail({
    subject: `New internship application: ${program} | ${name}`,
    heading: "New Internship Application",
    intro:
      "A candidate has applied for an internship program on the Urbancode website.",
    detailsHeading: "Application Details",
    detailRows: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email, href: `mailto:${data.email}` },
      { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
      { label: "Program", value: program },
      { label: "Experience", value: data.experience },
      { label: "Interest / Message", value: data.interest },
      { label: "Portfolio", value: data.portfolio },
    ],
    leadSource: data.leadSource,
    rawBody: data.rawBody,
    handledKeys: ["program", "course", "courseName", "experience", "interest", "portfolio"],
    actionText:
      "Review the candidate's qualifications and program preferences, then proceed with the appropriate follow-up.",
    replyEmail: data.email,
    replyName: name,
    replySubject: `Re: Your internship application at Urbancode`,
  });
}

export function buildAdminMentorEmail(data) {
  const name = toDisplay(data.name, "Applicant");
  return buildAdminNotificationEmail({
    subject: `New mentor application | ${name}`,
    heading: "New Mentor Application",
    intro: "A professional has applied to become a mentor at Urbancode.",
    detailsHeading: "Application Details",
    detailRows: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email, href: `mailto:${data.email}` },
      { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
      { label: "Experience", value: data.experience },
      { label: "Interest / Message", value: data.interest },
    ],
    leadSource: data.leadSource,
    rawBody: data.rawBody,
    handledKeys: ["experience", "interest"],
    actionText:
      "Review the applicant's background, expertise and mentoring interests, then contact them to discuss the next steps in the selection process.",
    replyEmail: data.email,
    replyName: name,
    replySubject: "Re: Your mentor application at Urbancode",
  });
}

export function buildAdminEnglishIntakeEmail(data) {
  const name = toDisplay(data.name, "Student");
  const englishLevel = toDisplay(data.englishLevel, "N/A");
  return buildAdminNotificationEmail({
    subject: `New English intake form: ${name} | ${englishLevel}`,
    heading: "New English Language Intake",
    intro:
      "A prospective student has completed the English Language Intake Form on the Urbancode website.",
    detailsHeading: "Intake Details",
    detailRows: [
      { label: "Full Name", value: data.name },
      { label: "Age", value: data.age },
      { label: "Email", value: data.email, href: `mailto:${data.email}` },
      { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
      { label: "Occupation", value: data.occupation },
      { label: "English Level", value: englishLevel },
      { label: "Reasons for Improvement", value: data.reasons },
      { label: "Focus Area", value: data.focusArea },
      { label: "Attended Course Before", value: data.attendedBefore },
      { label: "Comfort Level", value: data.comfortLevel },
      { label: "Hours per Week", value: data.hoursPerWeek },
      { label: "Preferred Mode", value: data.learningMode },
      { label: "Goals", value: data.goals },
    ],
    leadSource: data.leadSource,
    rawBody: data.rawBody,
    handledKeys: ["age", "occupation", "englishLevel", "reasons", "focusArea", "attendedBefore", "comfortLevel", "hoursPerWeek", "learningMode", "goals"],
    actionText:
      "Review the student's current level, goals and preferences to identify the most suitable program, then follow up to discuss the recommended learning path.",
    replyEmail: data.email,
    replyName: name,
    replySubject: "Re: Your English language intake at Urbancode",
  });
}

export function buildAdminEnglishProficiencyEmail(data) {
  const name = toDisplay(data.name, "Student");
  const firstName = name.split(" ")[0] || name;
  const course = toDisplay(data.course, "English Proficiency");
  return buildAdminNotificationEmail({
    subject: `New English proficiency enquiry: ${name} | ${course}`,
    heading: "New English Proficiency Enquiry",
    intro: `A user has submitted the English Proficiency Form on the Urbancode website and expressed interest in the ${course} program.`,
    introHtml: `A user has submitted the English Proficiency Form on the Urbancode website and expressed interest in the <strong>${escapeHtml(course)}</strong> program.`,
    detailsHeading: "Submission Details",
    detailRows: [
      { label: "Full Name", value: data.name },
      { label: "Email", value: data.email, href: `mailto:${data.email}` },
      { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
      { label: "Pin Code", value: data.pinCode },
      { label: "Course", value: course },
      { label: "Mode", value: data.mode },
      { label: "Requirements", value: data.requirements },
    ],
    leadSource: data.leadSource,
    rawBody: data.rawBody,
    handledKeys: ["pinCode", "course", "mode", "requirements"],
    actionText:
      "Review the submission and contact the student to discuss their current proficiency, learning requirements and suitable training options.",
    replyEmail: data.email,
    replyName: firstName,
    replySubject: `Re: Your ${course} enquiry at Urbancode`,
  });
}

export function buildAdminIeltsEvaluationEmail(data) {
  const name = toDisplay(data.name, "Student");
  const body = data.body || {};
  const section1 = [
    { label: "Full Name", value: name },
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
    { label: "Date of Birth", value: body.dateOfBirth },
    { label: "Educational Qualification", value: body.qualification },
  ];
  const section2 = [
    { label: "IELTS Test Type", value: body.ieltsTestType },
    { label: "Purpose", value: body.ieltsPurpose },
    { label: "Taken IELTS Before", value: body.takenIeltsBefore },
    ...(body.takenIeltsBefore === "Yes"
      ? [
          { label: "Previous Attempt Date", value: body.previousAttemptDate },
          { label: "Overall Band Score", value: body.overallBandScore },
          { label: "Listening Score", value: body.listeningScore },
          { label: "Reading Score", value: body.readingScore },
          { label: "Writing Score", value: body.writingScore },
          { label: "Speaking Score", value: body.speakingScore },
          { label: "Target Band Score", value: body.targetBandScore },
          { label: "Preferred Test Date", value: body.preferredTestDate },
        ]
      : []),
  ];
  const section3 = [
    { label: "English Proficiency", value: body.englishProficiency },
    { label: "Challenging Areas", value: body.challengingAreas },
    { label: "Strengths", value: body.englishStrengths },
    { label: "Formal English Study", value: body.formalEnglishStudy },
    { label: "English Usage Frequency", value: body.englishUsageFrequency },
  ];
  const section4 = [
    { label: "Training Type", value: body.trainingType },
    { label: "Attended Coaching Before", value: body.attendedCoachingBefore },
    { label: "Previous Training Feedback", value: body.previousTrainingFeedback },
    { label: "Training Expectations", value: body.trainingExpectations },
    { label: "Hours Per Week", value: body.hoursPerWeek },
    {
      label: "Preferred Timing",
      value:
        body.preferredTiming === "Other"
          ? `Other (${toDisplay(body.preferredTimingOther, "Not specified")})`
          : body.preferredTiming,
    },
    { label: "Preferred Format", value: body.preferredFormat },
  ];
  const section5 = [
    { label: "About Paragraph", value: body.aboutParagraph },
    { label: "Writing Task Response", value: body.writingResponse },
  ];

  return buildAdminNotificationEmail({
    subject: `New IELTS / PTE evaluation request | ${name}`,
    heading: "New IELTS / PTE Evaluation Request",
    intro:
      "A student has submitted an evaluation request through the Study Abroad section of the Urbancode website. The details are organised into five sections below.",
    leadSource: data.leadSource,
    rawBody: data.body,
    handledKeys: [
      "dateOfBirth", "qualification", "ieltsTestType", "ieltsPurpose", "takenIeltsBefore",
      "previousAttemptDate", "overallBandScore", "listeningScore", "readingScore", "writingScore",
      "speakingScore", "targetBandScore", "preferredTestDate", "englishProficiency", "challengingAreas",
      "englishStrengths", "formalEnglishStudy", "englishUsageFrequency", "trainingType",
      "attendedCoachingBefore", "previousTrainingFeedback", "trainingExpectations", "hoursPerWeek",
      "preferredTiming", "preferredTimingOther", "preferredFormat", "aboutParagraph", "writingResponse",
    ],
    sections: [
      { title: "Section 1 — Student Details", rows: section1 },
      { title: "Section 2 — IELTS Goal & Background", rows: section2 },
      { title: "Section 3 — English Language Profile", rows: section3 },
      { title: "Section 4 — Learning Requirements", rows: section4 },
      { title: "Section 5 — Diagnostics", rows: section5 },
    ],
    actionText:
      "Assess the student's current proficiency and areas for improvement, then contact them to discuss preparation strategies and suitable training options.",
    replyEmail: data.email,
    replyName: name,
    replySubject: "Re: Your IELTS / PTE evaluation at Urbancode",
  });
}
